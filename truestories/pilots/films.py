import json, os, sys, math
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0, '/tmp/pilots')
from engine import *

A = '/tmp/pilots/assets/'
C = '/tmp/pilots/clips/'
OUT = '/tmp/pilots/out/'
os.makedirs(OUT, exist_ok=True)
OFF = 0.8  # narration starts 0.8 s into the film


def words(film):
    w = json.load(open(f'/tmp/pilots/words_{film}.json'))['words']
    return [x for x in w if x.get('type', 'word') == 'word']


def wt(film, phrase, nth=0, end=False):
    """Film time (s) at which `phrase` (space separated words) starts (or ends)."""
    ws = words(film); toks = [t.lower().strip('.,?!:;"“”…') for t in phrase.split()]
    hits = []
    for i in range(len(ws) - len(toks) + 1):
        if all(ws[i + k]['text'].lower().strip('.,?!:;"“”…') == toks[k] for k in range(len(toks))):
            hits.append(i)
    i = hits[nth]
    return (ws[i + len(toks) - 1]['end'] if end else ws[i]['start']) + OFF


def src(name, kb=None, flicker=0.0, fit='stretch', vz=(1.0, 1.04), vstart=0.0):
    """Use the AI video clip if it exists, else the still with a Ken Burns move."""
    clip = C + name + '.mp4'
    if os.path.exists(clip):
        return lambda n: video_frames(clip, n, start=vstart, fit=fit, z0=vz[0], z1=vz[1])
    kb = kb or {}
    path = A + name + '.png'
    return lambda n: still_frames(path, n, kb.get('z0', 1.0), kb.get('z1', 1.08), kb.get('c0', (0.5, 0.5)),
                                  kb.get('c1', (0.5, 0.5)), flicker=flicker)


def darkened(path, k=0.35, blur=12):
    im = Image.open(path).convert('RGB').resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(blur))
    a = np.asarray(im).astype(np.float32) * k
    return a.astype(np.uint8)


# ----------------------------------------------------------------- graphics
def case_file_graphic(film_t0, times):
    """Case-file card for Thabo Bester. times: dict of field -> film time it types in."""
    bg = darkened(A + 'B6.png', 0.30, 14)
    fT = font('CourierPrime-Bold.ttf', 40); fL = font('CourierPrime.ttf', 30); fS = font('Oswald.ttf', 46, 600)
    card_w, card_h = 1240, 660; cx, cy = (W - card_w) // 2, (H - card_h) // 2 + 10
    # static card
    card = Image.new('RGBA', (card_w, card_h), (0, 0, 0, 0)); cd = ImageDraw.Draw(card)
    cd.rounded_rectangle([0, 0, card_w, card_h], 10, fill=(214, 196, 158, 255))
    noise = (np.random.default_rng(3).normal(0, 9, (card_h, card_w))).astype(np.int16)
    arr = np.asarray(card).astype(np.int16); arr[..., :3] = np.clip(arr[..., :3] + noise[..., None], 0, 255)
    card = Image.fromarray(arr.astype(np.uint8), 'RGBA'); cd = ImageDraw.Draw(card)
    cd.rectangle([0, 0, card_w, 86], fill=(196, 176, 136, 255))
    cd.text((44, 18), 'CASE FILE', font=font('CourierPrime-Bold.ttf', 34), fill=(60, 48, 30, 255))
    # photo box with silhouette (no face)
    px, py, pw, ph = 52, 130, 300, 380
    cd.rectangle([px, py, px + pw, py + ph], fill=(70, 66, 60, 255))
    cd.ellipse([px + 95, py + 70, px + 205, py + 190], fill=(36, 34, 31, 255))
    cd.rounded_rectangle([px + 45, py + 200, px + 255, py + 380], 60, fill=(36, 34, 31, 255))
    cd.text((px + 70, py + ph + 18), 'NO PHOTO SHOWN', font=font('CourierPrime.ttf', 22), fill=(90, 74, 50, 255))
    fields = [('NAME', 'THABO BESTER', 'name'), ('SENTENCE', 'LIFE', 'life'), ('CRIMES', 'RAPE AND MURDER', 'crimes'),
              ('IN PRISON', 'SINCE 2012', 'since'), ('PRISON', 'MANGAUNG CORRECTIONAL CENTRE', 'prison'),
              ('', 'BLOEMFONTEIN · RUN BY G4S', 'prison')]
    cA = np.asarray(card)

    def gen(n):
        for i in range(n):
            t = film_t0 + i / FPS
            fr = bg.copy()
            k = ease_out((t - film_t0) / 0.55)
            yoff = int((1 - k) * 60)
            layer = Image.fromarray(cA.copy(), 'RGBA'); d = ImageDraw.Draw(layer)
            y = 140
            for lab, val, key in fields:
                t0 = times[key]
                if t >= t0:
                    nchar = int((t - t0) * 38) + 1
                    if lab: d.text((400, y), lab + ':', font=fL, fill=(90, 74, 50, 255))
                    d.text((620, y - 4), val[:nchar], font=fT, fill=(30, 24, 16, 255))
                y += 70 if lab else 56
            if t >= times['life'] + 0.3:
                s = min(1, (t - times['life'] - 0.3) / 0.18)
                st = Image.new('RGBA', (360, 110), (0, 0, 0, 0)); sd = ImageDraw.Draw(st)
                sd.rounded_rectangle([4, 4, 356, 106], 8, outline=RED + (230,), width=6)
                sd.text((30, 18), 'LIFE SENTENCE', font=fS, fill=RED + (230,))
                st = st.rotate(-8, expand=True, resample=Image.BICUBIC)
                sc = 1.6 - 0.6 * s
                st = st.resize((int(st.width * sc), int(st.height * sc)), Image.LANCZOS)
                layer.alpha_composite(st, (card_w - st.width - 40, card_h - st.height - 30))
            base = Image.fromarray(fr).convert('RGBA')
            sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
            sd.rounded_rectangle([cx + 12, cy + yoff + 22, cx + card_w + 12, cy + card_h + yoff + 22], 10, fill=(0, 0, 0, int(160 * k)))
            sh = sh.filter(ImageFilter.GaussianBlur(18)); base.alpha_composite(sh)
            la = np.asarray(layer).astype(np.float32); la[..., 3] *= k
            base.alpha_composite(Image.fromarray(la.astype(np.uint8), 'RGBA'), (cx, cy + yoff))
            yield np.asarray(base.convert('RGB'))
    return gen


def map_graphic(film_t0, label_t):
    reg = json.load(open('/tmp/pilots/region.json'))
    S = 2  # supersample
    lon0, lon1, lat0, lat1 = 22.0, 36.5, -24.5, -14.0
    sx = lambda lon: (lon - lon0) / (lon1 - lon0)
    sy = lambda lat: (lat1 - lat) / (lat1 - lat0)
    MW, MH = W * S, H * S
    k = math.cos(math.radians(19.5))
    span = (lon1 - lon0) * k; scale = min(MW / span, MH / (lat1 - lat0)) * 0.98
    ox = (MW - span * scale) / 2; oy = (MH - (lat1 - lat0) * scale) / 2
    P = lambda lon, lat: (ox + (lon - lon0) * k * scale, oy + (lat1 - lat) * scale)
    im = Image.new('RGB', (MW, MH), (14, 16, 19)); d = ImageDraw.Draw(im)
    for x in range(0, MW, 80 * S): d.line([(x, 0), (x, MH)], fill=(20, 23, 27), width=S)
    for y in range(0, MH, 80 * S): d.line([(0, y), (MW, y)], fill=(20, 23, 27), width=S)

    def polys(g):
        if g['type'] == 'Polygon': return [g['coordinates']]
        return g['coordinates']
    for iso, g in reg.items():
        for poly in polys(g):
            ring = [P(x, y) for x, y in poly[0]]
            if iso == 'ZWE':
                d.polygon(ring, fill=(52, 56, 62), outline=CREAM, width=3 * S)
            else:
                d.polygon(ring, fill=(30, 33, 37), outline=(70, 74, 80), width=S)
    fC = font('Oswald.ttf', 30 * S, 500); fZ = font('Oswald.ttf', 64 * S, 700); fc = font('Inter.ttf', 26 * S, 500)
    for name, lon, lat in [('ZAMBIA', 26.2, -15.6), ('MOZAMBIQUE', 34.9, -17.2), ('BOTSWANA', 23.6, -21.9), ('SOUTH AFRICA', 27.0, -23.9)]:
        x, y = P(lon, lat); b = d.textbbox((0, 0), name, font=fC); d.text((x - (b[2] - b[0]) / 2, y), name, font=fC, fill=(110, 114, 120))
    x, y = P(28.6, -19.0); b = d.textbbox((0, 0), 'ZIMBABWE', font=fZ); d.text((x - (b[2] - b[0]) / 2, y - 40 * S), 'ZIMBABWE', font=fZ, fill=(150, 150, 150))
    for name, lon, lat, dx in [('Harare', 31.05, -17.83, 16), ('Mutare', 32.67, -18.97, 16)]:
        x, y = P(lon, lat); r = 7 * S
        d.ellipse([x - r, y - r, x + r, y + r], fill=CREAM); d.text((x + dx * S, y - 18 * S), name, font=fc, fill=CREAM)
    base = np.asarray(im)
    mx, my = P(32.352, -19.591)
    fL = font('Oswald.ttf', 46, 600); fQ = font('PlayfairItalic.ttf', 40, 500)

    def gen(n):
        for i in range(n):
            t = film_t0 + i / FPS; u = ease(i / max(1, n - 1))
            z = 1.0 + 0.55 * u
            cxm = MW / 2 + (mx - MW / 2) * u * 0.85; cym = MH / 2 + (my - MH / 2) * u * 0.85
            s = z / S
            M = np.array([[s, 0, W / 2 - s * cxm], [0, s, H / 2 - s * cym]], dtype=np.float32)
            fr = cv2.warpAffine(base, M, (W, H), flags=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC, borderValue=(14, 16, 19))
            px, py = W / 2 + s * (mx - cxm), H / 2 + s * (my - cym)
            layer = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ld = ImageDraw.Draw(layer)
            ap = ease_out((t - film_t0 - 0.4) / 0.5)
            if ap > 0:
                for ring in range(3):
                    ph = ((t * 0.8 + ring / 3) % 1.0)
                    rr = 14 + ph * 70
                    ld.ellipse([px - rr, py - rr, px + rr, py + rr], outline=GOLD + (int(200 * (1 - ph) * ap),), width=3)
                r = 14 * ap
                ld.polygon([(px, py - r * 1.3), (px + r, py), (px, py + r * 1.3), (px - r, py)], fill=GOLD + (255,))
                bL = ld.textbbox((0, 0), 'MARANGE', font=fL); bD = ld.textbbox((0, 0), 'diamond fields', font=font('Inter.ttf', 30, 500))
                ld.text((px + 44, py + 4), 'MARANGE', font=fL, fill=GOLD + (int(255 * ap),))
                ld.text((px + 44, py + 64), 'diamond fields', font=font('Inter.ttf', 30, 500), fill=CREAM + (int(255 * ap),))
            lq = ease_out((t - label_t) / 0.6)
            if lq > 0:
                q = '“The biggest diamond find in generations”'
                b = ld.textbbox((0, 0), q, font=fQ)
                ld.rectangle([0, 900, W, 1010], fill=(10, 11, 13, int(200 * lq)))
                ld.text(((W - (b[2] - b[0])) / 2, 925), q, font=fQ, fill=CREAM + (int(255 * lq),))
            out = Image.fromarray(fr).convert('RGBA'); out.alpha_composite(layer)
            yield np.asarray(out.convert('RGB'))
    return gen


def quote_graphic(film_t0, line_times, bgpath):
    bg = darkened(bgpath, 0.22, 16)
    fq = font('PlayfairItalic.ttf', 66, 500); fa = font('Inter.ttf', 30, 500)
    lines = [('“I don’t think we have exceeded', None), ('$2 billion,', None), ('yet we think more than', None), ('$15 billion has been earned.”', '$15 billion')]

    def gen(n):
        for i in range(n):
            t = film_t0 + i / FPS
            layer = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(layer)
            y = 250
            d.rectangle([W // 2 - 60, 190, W // 2 + 60, 196], fill=RED + (int(255 * ease_out((t - film_t0) / 0.5)),))
            for (txt, hl), lt in zip(lines, line_times):
                a = ease_out((t - lt) / 0.5)
                if a > 0:
                    b = d.textbbox((0, 0), txt, font=fq); x = (W - (b[2] - b[0])) // 2
                    dy = int((1 - a) * 16)
                    if hl and txt.startswith(hl):
                        bh = d.textbbox((0, 0), hl, font=fq)
                        d.text((x, y + dy), hl, font=fq, fill=GOLD + (int(255 * a),))
                        d.text((x + bh[2] - bh[0], y + dy), txt[len(hl):], font=fq, fill=CREAM + (int(255 * a),))
                    else:
                        d.text((x, y + dy), txt, font=fq, fill=CREAM + (int(255 * a),))
                y += 104
            aa = ease_out((t - line_times[-1] - 0.8) / 0.6)
            if aa > 0:
                at = '— Robert Mugabe, state television, March 2016'
                b = d.textbbox((0, 0), at, font=fa); d.text(((W - (b[2] - b[0])) // 2, y + 40), at, font=fa, fill=MUTED + (int(255 * aa),))
            out = Image.fromarray(bg).convert('RGBA'); out.alpha_composite(layer)
            yield np.asarray(out.convert('RGB'))
    return gen


def counter_graphic(film_t0, compare_t):
    fN = font('Oswald.ttf', 170, 700); fl = font('Inter.ttf', 34, 500); fx = font('Oswald.ttf', 90, 700)

    def gen(n):
        for i in range(n):
            t = film_t0 + i / FPS
            im = Image.new('RGB', (W, H), (12, 13, 16)); d = ImageDraw.Draw(im)
            u = ease_out((t - film_t0 - 0.1) / 1.6)
            val = int(15_000_000_000 * u)
            s = '$' + f'{val:,}'
            b = d.textbbox((0, 0), '$15,000,000,000', font=fN)
            ytop = 190 if t < compare_t else int(190 - 110 * ease((t - compare_t) / 0.6))
            d.text(((W - (b[2] - b[0])) // 2, ytop), s, font=fN, fill=GOLD)
            if t >= compare_t:
                a = ease_out((t - compare_t) / 0.8)
                base_y = 900; bw = 230
                x1 = W // 2 - 330; x2 = W // 2 + 100
                h1 = int(520 * a); h2 = int(65 * a)
                d.rectangle([x1, base_y - h1, x1 + bw, base_y], fill=GOLD)
                d.rectangle([x2, base_y - h2, x2 + bw, base_y], fill=(110, 114, 120))
                d.text((x1, base_y + 18), 'Missing diamond money', font=fl, fill=CREAM)
                d.text((x2, base_y + 18), 'Food-aid appeal', font=fl, fill=MUTED)
                if a > 0.6:
                    aa = (a - 0.6) / 0.4
                    d.text((x2 + 40, base_y - h2 - 150), '≈ ×8', font=fx, fill=tuple(int(c * aa + 12 * (1 - aa)) for c in RED))
            yield np.asarray(im)
    return gen


def list_overlay(items):
    """items: list of (film_time, text). Returns Overlay objects for a left panel list."""
    res = []
    return res


# ----------------------------------------------------------------- films
def build_bester():
    f = 'bester'
    T = lambda p, n=0, e=False: wt(f, p, n, e)
    total = 68.0
    shots = [
        dict(t0=0.0, t1=5.0, gen=src('B1', dict(z0=1.0, z1=1.14, c0=(0.5, 0.55), c1=(0.56, 0.5)))),
        dict(t0=5.0, t1=10.04, gen=src('B2', dict(z0=1.0, z1=1.12, c0=(0.55, 0.5), c1=(0.6, 0.45)), flicker=0.04)),
        dict(t0=10.04, t1=12.88, gen=src('B3', dict(z0=1.0, z1=1.14, c0=(0.47, 0.45), c1=(0.44, 0.38)), flicker=0.07)),
        dict(t0=12.88, t1=19.62, gen=src('B4', dict(z0=1.1, z1=1.0, c0=(0.55, 0.55), c1=(0.5, 0.5)))),
        dict(t0=19.62, t1=25.44, gen=case_file_graphic(19.62, dict(name=T('Thabo Bester'), life=T('serving life'), crimes=T('rape and murder') - 0.25,
                                                                   since=T('rape and murder') + 0.45, prison=T('rape and murder') + 0.85))),
        dict(t0=25.44, t1=31.32, gen=src('B6', dict(z0=1.0, z1=1.1, c0=(0.45, 0.5), c1=(0.5, 0.48)))),
        dict(t0=31.32, t1=38.66, gen=src('B7', dict(z0=1.0, z1=1.1, c0=(0.6, 0.35), c1=(0.66, 0.3)))),
        dict(t0=38.66, t1=48.44, gen=src('B8', dict(z0=1.0, z1=1.12, c0=(0.5, 0.45), c1=(0.6, 0.38)))),
        dict(t0=48.44, t1=54.04, gen=src('B9', dict(z0=1.05, z1=1.22, c0=(0.42, 0.55), c1=(0.42, 0.5)))),
        dict(t0=54.04, t1=59.16, gen=src('B10', dict(z0=1.0, z1=1.14, c0=(0.5, 0.6), c1=(0.55, 0.66)))),
        dict(t0=59.16, t1=total, gen=src('B11', dict(z0=1.0, z1=1.2, c0=(0.5, 0.5), c1=(0.58, 0.48)))),
    ]
    ov = [
        Overlay(0.3, 4.7, text_layer([disclaimer('Dramatised reconstruction · based on Parliament records, official statements and news reports')]), fade=0.6),
        Overlay(0.7, 4.7, text_layer([lower_third('Bloemfontein, South Africa', '3 May 2022 · early hours')])),
        Overlay(10.3, 12.7, text_layer([lower_third('Cell 35', 'Mangaung Correctional Centre')])),
        Overlay(25.9, 31.0, text_layer([lower_third('30 April 2022', 'Moved to a single cell, at his own request')])),
        Overlay(31.7, 38.4, text_layer([lower_third('3 May 2022', 'Prisons department: Bester “found dead in his cell” · reported as suicide')])),
        Overlay(39.0, 43.2, text_layer([lower_third('4 May 2022', 'Post-mortem')])),
        Overlay(T('was already dead') , 48.3, text_layer([center_text(['DEAD BEFORE', 'THE FIRE STARTED'], size=104, underline=260)]), fade=0.35),
        Overlay(48.9, 53.9, text_layer([lower_third('March 2023', 'GroundUp publishes photos taken in June 2022')])),
        Overlay(54.4, 59.0, text_layer([lower_third('Sandton, Johannesburg', 'June 2022 · one month after the fire')])),
        Overlay(65.3, total, text_layer([title_card('THE BODY IN CELL 35')]), fade=0.5, slide=0, fade_out=0.01),
    ]
    sfx = [(A + 'sfx_prison_amb.mp3', 0.0, -24, 14), (A + 'sfx_fire.mp3', 4.8, -17, 8.5, 1.5), (A + 'sfx_running.mp3', 5.1, -15, 4.5),
           (A + 'sfx_prison_amb.mp3', 13.0, -26, 6.6), (A + 'sfx_whoosh.mp3', 19.4, -18), (A + 'sfx_file_drop.mp3', 19.75, -12),
           (A + 'sfx_prison_amb.mp3', 25.4, -27, 6), (A + 'sfx_tv_room.mp3', 31.3, -25, 7.3), (A + 'sfx_whoosh.mp3', T('was already dead') - 0.3, -20),
           (A + 'sfx_shutter.mp3', 49.0, -16), (A + 'sfx_mall.mp3', 54.0, -24, 5.2), (A + 'sfx_prison_amb.mp3', 59.1, -24, 9, 2),
           (A + 'sfx_boom.mp3', 65.15, -7)]
    return f, total, shots, ov, sfx, A + 'music_bester.mp3', A + 'vo_bester.mp3', [(64.95, 65.35)]


def build_diesel():
    f = 'diesel'
    T = lambda p, n=0, e=False: wt(f, p, n, e)
    total = 59.6
    ministers_t = T('the ministers of')
    shots = [
        dict(t0=0.0, t1=7.20, gen=src('D1', dict(z0=1.0, z1=1.1, c0=(0.45, 0.55), c1=(0.52, 0.5)))),
        dict(t0=7.20, t1=12.88, gen=src('D3', dict(z0=1.0, z1=1.14, c0=(0.5, 0.5), c1=(0.56, 0.45)))),
        dict(t0=12.88, t1=17.70, gen=src('D4', dict(z0=1.06, z1=1.0, c0=(0.6, 0.45), c1=(0.6, 0.45)))),
        dict(t0=17.70, t1=23.86, gen=src('D5', dict(z0=1.0, z1=1.12, c0=(0.4, 0.55), c1=(0.35, 0.6)))),
        dict(t0=23.86, t1=31.34, gen=src('D6', dict(z0=1.0, z1=1.12, c0=(0.55, 0.55), c1=(0.6, 0.55)))),
        dict(t0=31.34, t1=34.36, gen=src('D7', dict(z0=1.12, z1=1.2, c0=(0.42, 0.62), c1=(0.38, 0.62)))),
        dict(t0=34.36, t1=38.62, gen=src('style_diesel', dict(z0=1.0, z1=1.1, c0=(0.4, 0.5), c1=(0.3, 0.45)))),
        dict(t0=38.62, t1=43.24, gen=src('D9', dict(z0=1.0, z1=1.1, c0=(0.4, 0.55), c1=(0.36, 0.6)))),
        dict(t0=43.24, t1=49.10, gen=src('D10', dict(z0=1.0, z1=1.08, c0=(0.6, 0.5), c1=(0.62, 0.48)))),
        dict(t0=49.10, t1=total, gen=src('D11', dict(z0=1.0, z1=1.16, c0=(0.4, 0.5), c1=(0.33, 0.45)))),
    ]
    tf = [(T('A task force'), 'A TASK FORCE IS SET UP', 'head'), (T('money'), 'MONEY', 'item'), (T('a farm'), 'A FARM', 'item'), (T('an armed guard'), 'AN ARMED GUARD', 'item')]

    def tf_layer(k):
        def fn(im, d):
            x, y = 110, 330
            hbox = 120 + 86 * max(0, k - 1)
            d.rectangle([x - 30, y - 30, x + 760, y + hbox], fill=(10, 10, 12, 170))
            for j, (_, txt, kind) in enumerate(tf[:k]):
                if kind == 'head':
                    d.text((x, y), txt, font=font('Oswald.ttf', 58, 600), fill=CREAM + (255,)); y += 120
                else:
                    d.rectangle([x, y + 22, x + 16, y + 38], fill=RED + (255,))
                    d.text((x + 40, y), txt, font=font('Oswald.ttf', 60, 500), fill=CREAM + (255,)); y += 86
        return fn
    ov = [
        Overlay(0.3, 4.7, text_layer([disclaimer('Dramatised reconstruction · based on news reports and court coverage from the time')]), fade=0.6),
        Overlay(0.7, 6.8, text_layer([lower_third('Zimbabwe, 2007', 'Years of fuel shortages')])),
        Overlay(7.6, 12.6, text_layer([lower_third('Maningwa Hills', 'near Chinhoyi, northern Zimbabwe')])),
        Overlay(T('Refined diesel') - 0.1, 23.6, text_layer([center_text(['HER CLAIM:', 'REFINED DIESEL FROM A ROCK'], size=78, y=760)]), fade=0.35),
    ]
    for j, (wd, txt) in enumerate([(T('defence'), 'DEFENCE'), (T('home affairs'), 'HOME AFFAIRS'), (T('national security'), 'NATIONAL SECURITY')]):
        def mk(j=j):
            def fn(im, d):
                f1 = font('Inter.ttf', 30, 500); f2 = font('Oswald.ttf', 62, 600)
                x = 1180; y = 300
                d.rectangle([x - 40, y - 40, x + 640, y + 360], fill=(10, 10, 12, 150))
                d.text((x, y), 'THE MINISTERS OF', font=f1, fill=MUTED + (255,))
                for k2, t2 in enumerate(['DEFENCE', 'HOME AFFAIRS', 'NATIONAL SECURITY'][:j + 1]):
                    d.text((x, y + 60 + k2 * 86), t2, font=f2, fill=CREAM + (255,))
            return fn
        nxt = [T('home affairs'), T('national security'), 31.2][j]
        ov.append(Overlay(wd - 0.05, nxt if j < 2 else 31.2, text_layer([mk()]), fade=0.3 if j == 0 else 0.01, slide=0 if j else 14, fade_out=0.01 if j < 2 else 0.3))
    for k in range(1, 5):
        t0 = tf[k - 1][0] - 0.05; t1 = tf[k][0] - 0.05 if k < 4 else 48.95
        ov.append(Overlay(t0, t1, text_layer([tf_layer(k)]), fade=0.3 if k == 1 else 0.01, slide=0, fade_out=0.01 if k < 4 else 0.3))
    ov.append(Overlay(56.5, total, text_layer([title_card('DIESEL FROM A ROCK')]), fade=0.5, slide=0, fade_out=0.01))
    sfx = [(A + 'sfx_hill_amb.mp3', 7.2, -26, 20), (A + 'sfx_hill_amb.mp3', 27.0, -28, 20), (A + 'sfx_hill_amb.mp3', 46.5, -27, 13),
           (A + 'sfx_liquid.mp3', 17.7, -18, 6), (A + 'sfx_convoy.mp3', 23.9, -17, 7.2), (A + 'sfx_liquid.mp3', 34.6, -17, 4),
           (A + 'sfx_whoosh.mp3', 43.1, -20), (A + 'sfx_tap.mp3', T('with a hand') - 0.3, -10, 4.5), (A + 'sfx_boom.mp3', 56.4, -7)]
    return f, total, shots, ov, sfx, A + 'music_diesel.mp3', A + 'vo_diesel.mp3', [(56.25, 56.65)]


def build_marange():
    f = 'marange'
    T = lambda p, n=0, e=False: wt(f, p, n, e)
    total = 66.0
    q_times = [T("I don't think"), T('two billion'), T('Yet we think'), T('more than fifteen') + 0.35]
    shots = [
        dict(t0=0.0, t1=8.40, gen=src('style_marange', dict(z0=1.0, z1=1.12, c0=(0.4, 0.4), c1=(0.33, 0.3)))),
        dict(t0=8.40, t1=12.44, gen=map_graphic(8.40, T('It was touted') + 0.3)),
        dict(t0=12.44, t1=16.62, gen=src('M3', dict(z0=1.0, z1=1.12, c0=(0.5, 0.55), c1=(0.55, 0.6)))),
        dict(t0=16.62, t1=18.40, gen=src('M4', dict(z0=1.0, z1=1.06, c0=(0.6, 0.4), c1=(0.62, 0.38)))),
        dict(t0=18.40, t1=19.90, gen=src('M5', dict(z0=1.0, z1=1.06, c0=(0.6, 0.35), c1=(0.62, 0.33)))),
        dict(t0=19.90, t1=22.40, gen=src('M6', dict(z0=1.0, z1=1.07, c0=(0.5, 0.5), c1=(0.52, 0.48)))),
        dict(t0=22.40, t1=33.40, gen=src('M7', dict(z0=1.0, z1=1.14, c0=(0.6, 0.45), c1=(0.72, 0.35)))),
        dict(t0=33.40, t1=41.40, gen=quote_graphic(33.40, q_times, A + 'M7.png')),
        dict(t0=41.40, t1=48.40, gen=counter_graphic(41.40, T('About eight times'))),
        dict(t0=48.40, t1=56.40, gen=src('M10', dict(z0=1.0, z1=1.12, c0=(0.6, 0.55), c1=(0.66, 0.55)))),
        dict(t0=56.40, t1=total, gen=src('M11', dict(z0=1.0, z1=1.22, c0=(0.3, 0.7), c1=(0.15, 0.78)))),
    ]
    ov = [
        Overlay(0.3, 4.7, text_layer([disclaimer('Dramatised reconstruction · based on official statements, Human Rights Watch and Global Witness reports')]), fade=0.6),
        Overlay(0.7, 7.9, text_layer([lower_third('Marange, eastern Zimbabwe', 'June 2006 · diamonds found in the soil')])),
        Overlay(12.8, 16.3, text_layer([lower_third('Tens of thousands digging', '2006')])),
        Overlay(16.7, 18.3, text_layer([lower_third('November 2006', 'Police operation')]), fade=0.25),
        Overlay(18.45, 19.85, text_layer([lower_third('October 2008', 'The army takes over')]), fade=0.25),
        Overlay(19.95, 22.3, text_layer([lower_third('Then', 'The mining companies')]), fade=0.25),
        Overlay(22.8, 33.1, text_layer([lower_third('March 2016', '92nd-birthday interview · state television')])),
        Overlay(48.8, 56.1, text_layer([lower_third('April 2018', 'Mugabe changes his answer')])),
        Overlay(T('an urban legend') - 0.05, 56.2, text_layer([center_text(['“an urban legend”'], size=110, fontname='PlayfairItalic.ttf', weight=500)]), fade=0.4),
        Overlay(63.0, total, text_layer([title_card('THE MISSING $15 BILLION')]), fade=0.5, slide=0, fade_out=0.01),
    ]
    sfx = [(A + 'sfx_digging.mp3', 0.0, -26, 8.4), (A + 'sfx_whoosh.mp3', 8.3, -20), (A + 'sfx_digging.mp3', 12.4, -21, 4.2),
           (A + 'sfx_heli.mp3', 18.2, -15, 2.4), (A + 'sfx_convoy.mp3', 19.9, -24, 2.6), (A + 'sfx_tv_room.mp3', 22.4, -25, 11),
           (A + 'sfx_whoosh.mp3', 33.3, -22), (A + 'sfx_boom.mp3', 41.45, -13), (A + 'sfx_whoosh.mp3', 48.3, -22),
           (A + 'sfx_boom.mp3', 62.95, -7)]
    return f, total, shots, ov, sfx, A + 'music_marange.mp3', A + 'vo_marange.mp3', [(62.8, 63.2)]


def make(builder, tag=''):
    f, total, shots, ov, sfx, music, vo, dip = builder()
    vid = OUT + f'{f}_video{tag}.mp4'; wav = OUT + f'{f}_mix.wav'; final = OUT + f'{f}{tag}.mp4'
    render(shots, ov, vid, total, dip=dip)
    mix_audio(vo, OFF, music, sfx, wav, total)
    mux(vid, wav, final)
    os.remove(vid)
    return final


if __name__ == '__main__':
    which = sys.argv[1:] or ['bester', 'diesel', 'marange']
    tag = os.environ.get('TAG', '')
    for w in which:
        print(make({'bester': build_bester, 'diesel': build_diesel, 'marange': build_marange}[w], tag), flush=True)
