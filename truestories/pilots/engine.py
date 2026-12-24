"""True-stories pilot compositor.

Builds a 1920x1080 30 fps film from a shot list:
  - 'still'  : 2K still with a smooth Ken Burns move (subpixel, eased)
  - 'video'  : AI video clip (decoded, scaled, retimed to fit)
  - 'graphic': a function drawing frames with Pillow
plus overlays (lower thirds, punch text, title cards), a grade (vignette + grain)
and an audio mix (narration, music with ducking, sound effects, loudness).
"""
import math, os, subprocess, json
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1920, 1080, 30
FONTS = '/tmp/pilots/fonts/'
RED = (215, 50, 43); CREAM = (242, 238, 230); MUTED = (207, 200, 188); GOLD = (201, 164, 92)


def font(name, size, weight=None):
    f = ImageFont.truetype(FONTS + name, size)
    if weight is not None:
        try:
            f.set_variation_by_axes([weight] if name != 'Inter.ttf' else [14, weight])
        except Exception:
            try: f.set_variation_by_axes([weight])
            except Exception: pass
    return f


def ease(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


def ease_out(t):
    t = max(0.0, min(1.0, t)); return 1 - (1 - t) ** 3


# ---------------------------------------------------------------- sources
def still_frames(path, n, z0=1.0, z1=1.08, c0=(0.5, 0.5), c1=(0.5, 0.5), flicker=0.0, seed=0):
    """Ken Burns over a still. z = zoom (1 = full frame fit), c = centre in 0..1 of the source."""
    src = cv2.cvtColor(cv2.imread(path, cv2.IMREAD_COLOR), cv2.COLOR_BGR2RGB)
    sh, sw = src.shape[:2]
    base = max(W / sw, H / sh)
    rng = np.random.default_rng(seed)
    fl = np.cumsum(rng.normal(0, 1, n)); fl = (fl - fl.mean()) / (fl.std() + 1e-6)
    for i in range(n):
        t = ease(i / max(1, n - 1))
        z = z0 + (z1 - z0) * t
        cx = (c0[0] + (c1[0] - c0[0]) * t) * sw
        cy = (c0[1] + (c1[1] - c0[1]) * t) * sh
        s = base * z
        # clamp so the frame never shows outside the image
        half_w, half_h = W / (2 * s), H / (2 * s)
        cx = min(max(cx, half_w), sw - half_w); cy = min(max(cy, half_h), sh - half_h)
        M = np.array([[s, 0, W / 2 - s * cx], [0, s, H / 2 - s * cy]], dtype=np.float32)
        fr = cv2.warpAffine(src, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
        if flicker:
            k = 1.0 + flicker * (0.6 * math.sin(i * 0.9) + 0.4 * fl[i] / 3)
            fr = cv2.convertScaleAbs(fr, alpha=k, beta=0)
        yield fr


def video_frames(path, n, start=0.0, fit='stretch', z0=1.0, z1=1.0):
    """Decode a clip to exactly n frames at 30 fps. fit='stretch' retimes the clip to n frames;
    fit='trim' plays at normal speed and freezes the last frame if short."""
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                               capture_output=True, text=True).stdout.strip() or 0)
    vf = f'scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H}'
    if fit == 'stretch' and dur > 0:
        factor = (n / FPS) / max(0.1, dur - start)
        vf = f'setpts={factor:.5f}*(PTS-STARTPTS),' + vf + f',fps={FPS}'
    else:
        vf = vf + f',fps={FPS}'
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(start), '-i', path, '-vf', vf, '-f', 'rawvideo',
                          '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    last = None
    for i in range(n):
        buf = p.stdout.read(W * H * 3)
        if len(buf) == W * H * 3:
            last = np.frombuffer(buf, np.uint8).reshape(H, W, 3).copy()
        if last is None:
            last = np.zeros((H, W, 3), np.uint8)
        fr = last
        if z1 != z0 or z0 != 1.0:
            z = z0 + (z1 - z0) * ease(i / max(1, n - 1))
            M = cv2.getRotationMatrix2D((W / 2, H / 2), 0, z)
            fr = cv2.warpAffine(fr, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
        yield fr
    p.stdout.close(); p.wait()


# ---------------------------------------------------------------- overlays (RGBA Pillow layers)
def text_layer(draws):
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for fn in draws:
        fn(im, d)
    return im


def lower_third(title, sub=None, x=110, y=880, accent=RED):
    def fn(im, d):
        f1 = font('Oswald.ttf', 50, 600); f2 = font('Inter.ttf', 30, 400)
        d.rectangle([x - 28, y + 6, x - 21, y + (100 if sub else 56)], fill=accent + (255,))
        # soft shadow
        sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
        sd.text((x + 2, y + 3), title.upper(), font=f1, fill=(0, 0, 0, 170))
        if sub: sd.text((x + 2, y + 66), sub, font=f2, fill=(0, 0, 0, 170))
        sh = sh.filter(ImageFilter.GaussianBlur(4)); im.alpha_composite(sh)
        d.text((x, y), title.upper(), font=f1, fill=CREAM + (255,))
        if sub: d.text((x, y + 63), sub, font=f2, fill=MUTED + (255,))
    return fn


def disclaimer(text):
    def fn(im, d):
        f = font('Inter.ttf', 24, 400)
        d.text((70, 52), text, font=f, fill=(235, 230, 222, 150))
    return fn


def center_text(lines, y=None, size=92, color=CREAM, fontname='Oswald.ttf', weight=600, underline=None, spacing=14, shadow=True):
    def fn(im, d):
        f = font(fontname, size, weight)
        hs = [d.textbbox((0, 0), l, font=f) for l in lines]
        th = sum(b[3] - b[1] for b in hs) + spacing * (len(lines) - 1)
        yy = (H - th) // 2 if y is None else y
        if shadow:
            sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh); y2 = yy
            for l, b in zip(lines, hs):
                w = b[2] - b[0]; sd.text(((W - w) // 2 + 3, y2 + 4 - b[1]), l, font=f, fill=(0, 0, 0, 200)); y2 += b[3] - b[1] + spacing
            sh = sh.filter(ImageFilter.GaussianBlur(8)); im.alpha_composite(sh)
        for l, b in zip(lines, hs):
            w = b[2] - b[0]
            d.text(((W - w) // 2, yy - b[1]), l, font=f, fill=color + (255,))
            yy += b[3] - b[1] + spacing
        if underline:
            d.rectangle([(W - underline) // 2, yy + 18, (W + underline) // 2, yy + 26], fill=RED + (255,))
    return fn


def title_card(title, kicker=None):
    def fn(im, d):
        f = font('Oswald.ttf', 132, 700); fk = font('Inter.ttf', 30, 500)
        b = d.textbbox((0, 0), title, font=f); w = b[2] - b[0]; h = b[3] - b[1]
        y = (H - h) // 2 - 20
        sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
        sd.text(((W - w) // 2 + 4, y - b[1] + 6), title, font=f, fill=(0, 0, 0, 220))
        sh = sh.filter(ImageFilter.GaussianBlur(12)); im.alpha_composite(sh)
        d.text(((W - w) // 2, y - b[1]), title, font=f, fill=CREAM + (255,))
        d.rectangle([(W - 160) // 2, y + h + 34, (W + 160) // 2, y + h + 42], fill=RED + (255,))
        if kicker:
            bk = d.textbbox((0, 0), kicker, font=fk)
            d.text(((W - (bk[2] - bk[0])) // 2, y + h + 66), kicker, font=fk, fill=MUTED + (255,))
    return fn


def layer_np(layer):
    a = np.asarray(layer, dtype=np.uint8)
    return a[..., :3].astype(np.float32), (a[..., 3:4].astype(np.float32) / 255.0)


class Overlay:
    """An RGBA layer shown from t0 to t1 (film seconds) with fade/slide in and out."""
    def __init__(self, t0, t1, layer, fade=0.45, slide=18, fade_out=None):
        self.t0, self.t1, self.fade, self.slide = t0, t1, fade, slide
        self.fade_out = fade if fade_out is None else fade_out
        self.rgb, self.a = layer_np(layer)

    def apply(self, fr, t):
        if t < self.t0 or t > self.t1:
            return fr
        k_in = ease_out((t - self.t0) / self.fade) if self.fade > 0 else 1
        k_out = ease((self.t1 - t) / self.fade_out) if self.fade_out > 0 else 1
        k = min(k_in, k_out)
        if k <= 0: return fr
        dy = int(round((1 - k_in) * self.slide))
        a = self.a * k; rgb = self.rgb
        if dy:
            a = np.roll(a, dy, axis=0); rgb = np.roll(rgb, dy, axis=0)
        out = fr.astype(np.float32) * (1 - a) + rgb * a
        return out.astype(np.uint8)


# ---------------------------------------------------------------- grade
_VIG = None; _GRAIN = None
def grade(fr, i, strength=1.0):
    global _VIG, _GRAIN
    if _VIG is None:
        yy, xx = np.mgrid[0:H, 0:W]
        r = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
        _VIG = (1 - 0.32 * np.clip(r - 0.35, 0, 1) ** 1.6).astype(np.float32)[..., None]
        rng = np.random.default_rng(7)
        _GRAIN = [cv2.GaussianBlur(rng.normal(0, 3.2, (H, W)).astype(np.float32), (0, 0), 0.7)[..., None] for _ in range(6)]
    f = fr.astype(np.float32) * _VIG + _GRAIN[i % 6] * strength
    return np.clip(f, 0, 255).astype(np.uint8)


# ---------------------------------------------------------------- render
def render(shots, overlays, out_path, total, dip=None):
    """shots: list of dict(t0, t1, gen=callable(n) -> frames iterator, xfade=seconds into this shot)."""
    n_total = int(round(total * FPS))
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
                           '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-tune', 'film', '-maxrate', '24M', '-bufsize', '48M', '-pix_fmt', 'yuv420p', out_path],
                          stdin=subprocess.PIPE)
    i = 0; prev_tail = None
    for si, s in enumerate(shots):
        f0 = int(round(s['t0'] * FPS)); f1 = int(round(s['t1'] * FPS)) if si < len(shots) - 1 else n_total
        n = f1 - f0
        xf = int(round(s.get('xfade', 0) * FPS))
        for k, fr in enumerate(s['gen'](n)):
            if k >= n: break
            if xf and prev_tail is not None and k < xf:
                a = ease((k + 1) / (xf + 1))
                fr = cv2.addWeighted(prev_tail, 1 - a, fr, a, 0)
            t = (f0 + k) / FPS
            for o in overlays:
                fr = o.apply(fr, t)
            if dip:
                for (d0, d1) in dip:
                    if d0 <= t <= d1:
                        m = 1 - math.sin(math.pi * (t - d0) / (d1 - d0))
                        fr = (fr.astype(np.float32) * m).astype(np.uint8)
            fr = grade(fr, f0 + k)
            ff.stdin.write(fr.tobytes()); i += 1
            last = fr
        prev_tail = last
    ff.stdin.close(); ff.wait()
    return i


def mix_audio(vo, vo_offset, music, sfx, out_wav, total, music_db=-17, duck_db=-9, music_fade_out=2.5):
    """sfx: list of (path, start_seconds, gain_db, [trim_seconds], [fade_out_seconds])."""
    inputs = ['-i', vo, '-i', music]
    for s in sfx: inputs += ['-i', s[0]]
    fc = []
    fc.append(f'[0:a]aresample=48000,adelay={int(vo_offset*1000)}|{int(vo_offset*1000)},apad,atrim=0:{total},volume=1.0,asplit=2[vo][vosc]')
    fc.append(f'[1:a]aresample=48000,atrim=0:{total},volume={music_db}dB,afade=t=out:st={total-music_fade_out}:d={music_fade_out},apad,atrim=0:{total}[mus]')
    fc.append(f'[mus][vosc]sidechaincompress=threshold=0.03:ratio=4:attack=60:release=450:makeup=1[musd]')
    labels = ['[vo]', '[musd]']
    for k, s in enumerate(sfx):
        path, st, g = s[0], s[1], s[2]
        trim = s[3] if len(s) > 3 and s[3] else None; fo = s[4] if len(s) > 4 and s[4] else 0.6
        chain = f'[{k+2}:a]aresample=48000'
        if trim: chain += f',atrim=0:{trim},afade=t=out:st={max(0,trim-fo)}:d={fo}'
        chain += f',afade=t=in:d=0.15,volume={g}dB,adelay={int(st*1000)}|{int(st*1000)},apad,atrim=0:{total}[s{k}]'
        fc.append(chain); labels.append(f'[s{k}]')
    fc.append(''.join(labels) + f'amix=inputs={len(labels)}:normalize=0,alimiter=limit=0.95[mix]')
    cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-filter_complex', ';'.join(fc), '-map', '[mix]', '-ac', '2', '-ar', '48000', out_wav]
    subprocess.run(cmd, check=True)
    # loudness to about -14 LUFS for YouTube
    tmp = out_wav.replace('.wav', '_n.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', out_wav, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', tmp], check=True)
    os.replace(tmp, out_wav)


def mux(video, audio, out):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-i', audio, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k',
                    '-movflags', '+faststart', '-shortest', out], check=True)
