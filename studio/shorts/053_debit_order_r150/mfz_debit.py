"""Short 053: a forgotten R150 debit order = R1,800 a year (three = R5,400); check every debit order in the first week of January,
cancel what you no longer use, dispute ones you never agreed to within 60 days (PASA rule from 13 April 2026); a DebiCheck order
collected as agreed usually cannot be reversed. Built from main21 (50/30/20 budget). New layout and props for this Short."""
import os, json, math, random
from manim import *
from manim.utils.exceptions import EndSceneEarlyException

PREVIEW = os.environ.get("PREVIEW") == "1"
LOW = os.environ.get("LOW") == "1"
config.pixel_width = 540 if LOW else 1080 if PREVIEW else 2160
config.pixel_height = 960 if LOW else 1920 if PREVIEW else 3840
config.frame_rate = 15 if LOW else 30 if PREVIEW else 60
config.frame_height = 16
config.frame_width = 9
config.background_color = "#0B2A3A"

STOP = float(os.environ["STOP"]) if os.environ.get("STOP") else None
HERE = os.path.dirname(os.path.abspath(__file__))
TIM = json.load(open(os.path.join(HERE, "timings.json")))
CUE = {x["key"]: (x["start"], x["end"]) for x in TIM["lines"]}
END = TIM["duration"] + 0.5
WORDS = json.load(open(os.path.join(HERE, "words_raw.json")))
HERE_IMG = os.path.join(HERE, "img")

NAVY_T, NAVY_B = "#16307A", "#0A1640"
TEAL_T, TEAL_B = "#0B5E73", "#0A2347"
PLUM_T, PLUM_B = "#5A1A78", "#1A1150"
MAG_T, MAG_B = "#7A1B6E", "#1E0F4F"
GREEN_T, GREEN_B = "#0E6E6A", "#0A2546"
CREAM = "#FFF6E5"
GOLD, GOLD_D, GOLD_L = "#F7BE33", "#D99A12", "#FFE08A"
CORAL, CORAL_D = "#FF6B5E", "#D9473B"
MINT, MINT_D = "#3BE8A0", "#1FB77A"
CYAN, CYAN_D = "#4DE1FF", "#22B3D6"
PINK = "#FF5FA2"
VIOLET, VIOLET_D = "#8C6BFF", "#5F43D1"
ORANGE, ORANGE_D = "#FF9F43", "#E07A1A"
NAVY = "#120B3A"
PANEL = "#241A6B"


def bold(txt, color=CREAM, h=None):
    t = Text(txt, font="Barlow Condensed", weight=BOLD, font_size=120, color=color)
    if h:
        t.scale_to_fit_height(h)
    return t


def label(txt, color=CREAM, h=None):
    t = Text(txt, font="Barlow", weight=SEMIBOLD, font_size=80, color=color)
    if h:
        t.scale_to_fit_height(h)
    return t


def fitw(m, w):
    if m.width > w:
        m.scale_to_fit_width(w)
    return m


def glow(center, r, color, layers=14, peak=0.22):
    g = VGroup(*[Circle(radius=r * (0.35 + 0.65 * (i + 1) / layers), stroke_width=0, fill_color=color,
                        fill_opacity=peak / layers * 1.6) for i in range(layers)][::-1])
    return g.move_to(center)


def pill(txt, color, w, h=0.9, tc=NAVY):
    r = RoundedRectangle(corner_radius=h / 2, width=w, height=h, stroke_width=0, fill_color=color, fill_opacity=1)
    t = fitw(bold(txt, tc, h * 0.58), w - 0.5)
    return VGroup(r, t.move_to(r))


def coin_disc(r=0.55):
    """A coin seen from the side-top: an ellipse with a darker rim, for stacks."""
    rim = Ellipse(width=2 * r, height=0.62 * r, stroke_width=0, fill_color=GOLD_D, fill_opacity=1).shift(DOWN * 0.09 * r)
    top = Ellipse(width=2 * r, height=0.62 * r, stroke_width=0, fill_color=GOLD, fill_opacity=1)
    shine = Ellipse(width=1.1 * r, height=0.22 * r, stroke_width=0, fill_color=GOLD_L, fill_opacity=0.8).shift(LEFT * 0.25 * r)
    return VGroup(rim, top, shine)


def stack(n, r=0.55, gap=0.17):
    return VGroup(*[coin_disc(r).shift(UP * i * gap) for i in range(n)])


def jar(color, s=1.0):
    """An open savings jar (no lid): money can come and go."""
    body = RoundedRectangle(corner_radius=0.5 * s, width=2.6 * s, height=3.0 * s, stroke_width=0, fill_color=color,
                            fill_opacity=0.35)
    neck = RoundedRectangle(corner_radius=0.15 * s, width=2.0 * s, height=0.4 * s, stroke_width=0, fill_color=color,
                            fill_opacity=0.6).move_to(body.get_top() + DOWN * 0.05 * s)
    shine = RoundedRectangle(corner_radius=0.1 * s, width=0.22 * s, height=1.8 * s, stroke_width=0, fill_color=CREAM,
                             fill_opacity=0.35).move_to(body.get_center() + LEFT * 0.85 * s)
    return VGroup(body, neck, shine)


def padlock(color=GOLD, s=1.0, open_=False):
    shackle = Arc(radius=0.55 * s, start_angle=0, angle=PI, stroke_width=26 * s, color=CREAM)
    legs = VGroup(Line([-0.55 * s, 0, 0], [-0.55 * s, -0.35 * s, 0], stroke_width=26 * s, color=CREAM),
                  Line([0.55 * s, 0, 0], [0.55 * s, -0.35 * s, 0], stroke_width=26 * s, color=CREAM))
    sh = VGroup(shackle, legs)
    if open_:
        sh.shift(UP * 0.35 * s)
    body = RoundedRectangle(corner_radius=0.25 * s, width=1.7 * s, height=1.35 * s, stroke_width=0, fill_color=color,
                            fill_opacity=1).move_to([0, -0.85 * s, 0])
    hole = VGroup(Circle(radius=0.15 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1),
                  RoundedRectangle(corner_radius=0.04 * s, width=0.1 * s, height=0.35 * s, stroke_width=0, fill_color=NAVY,
                                   fill_opacity=1).shift(DOWN * 0.15 * s)).move_to(body.get_center() + DOWN * 0.05 * s)
    return VGroup(sh, body, hole)


def safe(color=VIOLET, dark=VIOLET_D, s=1.0):
    box = RoundedRectangle(corner_radius=0.35 * s, width=3.0 * s, height=2.8 * s, stroke_width=0, fill_color=color, fill_opacity=1)
    door = RoundedRectangle(corner_radius=0.25 * s, width=2.4 * s, height=2.2 * s, stroke_width=0, fill_color=dark, fill_opacity=1)
    dial = VGroup(Circle(radius=0.5 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1),
                  Circle(radius=0.36 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1))
    ticks = VGroup(*[Line(UP * 0.36 * s, UP * 0.24 * s, stroke_width=6 * s, color=NAVY).rotate(a, about_point=ORIGIN)
                     for a in np.linspace(0, TAU, 8, endpoint=False)])
    dial.add(ticks)
    handle = RoundedRectangle(corner_radius=0.06 * s, width=0.16 * s, height=0.8 * s, stroke_width=0, fill_color=CREAM,
                              fill_opacity=1).move_to([0.85 * s, 0, 0])
    feet = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=0.5 * s, height=0.2 * s, stroke_width=0, fill_color=dark,
                                     fill_opacity=1).move_to([x * s, -1.5 * s, 0]) for x in (-1.0, 1.0)])
    g = VGroup(feet, box, door, dial, handle)
    g.dial = dial
    return g


def bank(color=CYAN, s=1.0):
    roof = Polygon([-1.6 * s, 0.9 * s, 0], [1.6 * s, 0.9 * s, 0], [0, 1.85 * s, 0], stroke_width=0, fill_color=color,
                   fill_opacity=1).round_corners(0.1 * s)
    beam = RoundedRectangle(corner_radius=0.06 * s, width=3.2 * s, height=0.3 * s, stroke_width=0, fill_color=color,
                            fill_opacity=1).move_to([0, 0.75 * s, 0])
    cols = VGroup(*[RoundedRectangle(corner_radius=0.06 * s, width=0.36 * s, height=1.6 * s, stroke_width=0, fill_color=CREAM,
                                     fill_opacity=1).move_to([x * s, -0.25 * s, 0]) for x in (-1.1, -0.37, 0.37, 1.1)])
    base = RoundedRectangle(corner_radius=0.06 * s, width=3.5 * s, height=0.35 * s, stroke_width=0, fill_color=color,
                            fill_opacity=1).move_to([0, -1.2 * s, 0])
    return VGroup(roof, beam, cols, base)


def shield(color=MINT, s=1.0):
    pts = [[-1.3, 1.3], [0, 1.75], [1.3, 1.3], [1.2, -0.2], [0, -1.75], [-1.2, -0.2]]
    sh = Polygon(*[[x * s, y * s, 0] for x, y in pts], stroke_width=0, fill_color=color, fill_opacity=1).round_corners(0.25 * s)
    inner = sh.copy().scale(0.82).set_fill(MINT_D, 1)
    tick = VMobject(stroke_width=24 * s, color=CREAM).set_points_as_corners([[-0.5 * s, 0.05 * s, 0], [-0.1 * s, -0.4 * s, 0],
                                                                               [0.6 * s, 0.55 * s, 0]])
    return VGroup(sh, inner, tick)


def clock_icon(color=CORAL, s=1.0):
    face = Circle(radius=0.8 * s, stroke_width=0, fill_color=color, fill_opacity=1)
    inner = Circle(radius=0.62 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
    hm = Line(ORIGIN, UP * 0.42 * s, stroke_width=12 * s, color=NAVY)
    mn = Line(ORIGIN, RIGHT * 0.3 * s, stroke_width=12 * s, color=NAVY)
    g = VGroup(face, inner, hm, mn)
    g.hand = hm
    return g


def calendar(s=1.0, txt="12"):
    cal = RoundedRectangle(corner_radius=0.3 * s, width=2.4 * s, height=2.3 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
    top = RoundedRectangle(corner_radius=0.3 * s, width=2.4 * s, height=0.65 * s, stroke_width=0, fill_color=CORAL,
                           fill_opacity=1).align_to(cal, UP)
    num = bold(txt, NAVY, 0.95 * s).move_to(cal.get_center() + DOWN * 0.25 * s)
    return VGroup(cal, top, num)


def logo_card(path, w):
    img = ImageMobject(path)
    img.scale_to_fit_width(w * 0.72)
    card = RoundedRectangle(corner_radius=0.3, width=w, height=img.height + w * 0.3, stroke_width=0,
                            fill_color="#FFFFFF", fill_opacity=1)
    img.move_to(card)
    return Group(card, img)


def wt(key, word, nth=1):
    s, e = CUE[key]
    k = 0
    for w in WORDS:
        tok = w[0].lower().strip(".,'?:!")
        ok = (tok == word.lower() or tok.replace(",", "") == word.lower()) if word[0].isdigit() else tok.startswith(word.lower())
        if s - 0.01 <= w[1] <= e + 0.01 and ok:
            k += 1
            if k == nth:
                return w[1]
    raise KeyError((key, word))




class MFZ_DEBIT(Scene):
    def P(self, *anims, rt=1.0, **kw):
        self.play(*anims, run_time=rt, **kw)
        self.t = self.renderer.time

    def W(self, dt):
        if dt > 1e-3:
            self.wait(dt)
            self.t = self.renderer.time

    def at(self, target):
        if isinstance(target, str):
            target = CUE[target][0]
        if STOP is not None and target >= STOP:
            self.W(STOP - self.t)
            raise EndSceneEarlyException()
        self.W(target - self.t)

    def bob(self, m, amp=0.08, freq=0.6, rot=0.0):
        ph = random.random() * TAU
        st = {"t": 0.0}

        def up(mob, dt):
            st["t"] += dt
            w = TAU * freq
            mob.shift(UP * amp * w * math.cos(w * st["t"] + ph) * dt)
            if rot:
                mob.rotate(rot * w * math.cos(w * st["t"] + ph + 1) * dt)
        m.add_updater(up)
        return m

    def clear(self, *grps, rt=0.35):
        g = Group(*grps)
        for m in g.get_family():
            m.clear_updaters()
        self.P(FadeOut(g, scale=0.85), rt=rt)
        self.remove(*g.get_family())

    # ---------- props new to this Short ----------
    def coin(self, r=0.4):
        return VGroup(Circle(radius=r, stroke_width=0, fill_color=GOLD_D, fill_opacity=1),
                      Circle(radius=r * 0.82, stroke_width=0, fill_color=GOLD, fill_opacity=1), bold("R", NAVY, r * 0.85))

    def wallet(self, s=1.0):
        back = RoundedRectangle(corner_radius=0.45 * s, width=5.2 * s, height=3.5 * s, stroke_width=0, fill_color=ORANGE_D, fill_opacity=1)
        notes = VGroup(*[RoundedRectangle(corner_radius=0.1 * s, width=3.8 * s, height=1.4 * s, stroke_width=0, fill_color=c, fill_opacity=1)
                         .move_to([(-0.3 + 0.25 * k) * s, (1.35 + 0.12 * k) * s, 0]).rotate(0.05 * (k - 1)) for k, c in enumerate([MINT_D, MINT, "#7BF5C0"])])
        front = RoundedRectangle(corner_radius=0.45 * s, width=5.2 * s, height=2.7 * s, stroke_width=0, fill_color=ORANGE, fill_opacity=1).move_to([0, -0.4 * s, 0])
        flap = RoundedRectangle(corner_radius=0.3 * s, width=1.8 * s, height=1.1 * s, stroke_width=0, fill_color=ORANGE_D, fill_opacity=1).move_to([1.7 * s, -0.25 * s, 0])
        snap = Circle(radius=0.17 * s, stroke_width=0, fill_color=GOLD_L, fill_opacity=1).move_to([1.4 * s, -0.25 * s, 0])
        hole = Ellipse(width=0.9 * s, height=0.32 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([-1.2 * s, -1.68 * s, 0])
        g = VGroup(notes, back, front, flap, snap, hole)
        g.hole = hole
        return g

    def phone(self, s=1.0, title="DEBIT ORDERS"):
        body = RoundedRectangle(corner_radius=0.55 * s, width=5.6 * s, height=9.6 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1)
        scr = RoundedRectangle(corner_radius=0.38 * s, width=5.1 * s, height=9.0 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        bar = RoundedRectangle(corner_radius=0.38 * s, width=5.1 * s, height=1.1 * s, stroke_width=0, fill_color=CYAN_D, fill_opacity=1).align_to(scr, UP)
        tt = bold(title, CREAM, 0.42 * s).move_to(bar)
        cam = Circle(radius=0.08 * s, stroke_width=0, fill_color=CREAM, fill_opacity=0.5).move_to(body.get_top() + DOWN * 0.15 * s)
        g = VGroup(body, scr, bar, tt, cam)
        g.scr = scr
        return g

    def row(self, name, amt, w=4.6, col=CORAL):
        r = RoundedRectangle(corner_radius=0.15, width=w, height=0.85, stroke_width=0, fill_color="#EEE5F7", fill_opacity=1)
        n = Text(name, font="Barlow", weight=SEMIBOLD, font_size=80, color=VIOLET_D)
        n.scale(0.3 / Text("Hg", font="Barlow", weight=SEMIBOLD, font_size=80).height)
        n.move_to(r.get_left() + RIGHT * 0.3, aligned_edge=LEFT)
        a = bold(amt, col, 0.45).move_to(r.get_right() + LEFT * 0.25, aligned_edge=RIGHT)
        return VGroup(r, n, a)

    def dumbbell(self, s=1.0, col=CYAN):
        bar = RoundedRectangle(corner_radius=0.08 * s, width=3.0 * s, height=0.22 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        ps = VGroup(*[RoundedRectangle(corner_radius=0.12 * s, width=0.42 * s, height=h * s, stroke_width=0, fill_color=col, fill_opacity=1).move_to([x * s, 0, 0])
                      for x, h in ((-1.2, 1.5), (-0.8, 1.1), (0.8, 1.1), (1.2, 1.5))])
        return VGroup(bar, ps)

    def screen_play(self, s=1.0, col=PINK):
        tv = RoundedRectangle(corner_radius=0.25 * s, width=3.0 * s, height=2.0 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        sc = RoundedRectangle(corner_radius=0.15 * s, width=2.6 * s, height=1.6 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1)
        tri = Triangle(stroke_width=0, fill_color=CREAM, fill_opacity=1).scale(0.38 * s).rotate(-PI / 2)
        stand = RoundedRectangle(corner_radius=0.05 * s, width=1.2 * s, height=0.15 * s, stroke_width=0, fill_color=col, fill_opacity=1).move_to([0, -1.2 * s, 0])
        return VGroup(tv, sc, tri, stand)

    def umbrella(self, s=1.0, col=VIOLET):
        canopy = Sector(radius=1.4 * s, angle=PI, start_angle=0, stroke_width=0, fill_color=col, fill_opacity=1)
        scal = VGroup(*[Circle(radius=0.35 * s, stroke_width=0, fill_color=col, fill_opacity=1).move_to([x * s, 0, 0]) for x in (-1.05, -0.35, 0.35, 1.05)])
        cut = VGroup(*[Circle(radius=0.35 * s, stroke_width=0, fill_color=CREAM, fill_opacity=0.0).move_to([x * s, -0.05 * s, 0]) for x in (-1.05, 1.05)])
        pole = Line([0, 0, 0], [0, -1.5 * s, 0], stroke_width=12 * s, color=CREAM)
        hook = Arc(radius=0.25 * s, start_angle=PI, angle=PI, stroke_width=12 * s, color=CREAM).move_to([0.25 * s, -1.6 * s, 0])
        return VGroup(pole, hook, canopy, scal, cut)

    def envelope(self, s=1.0):
        b = RoundedRectangle(corner_radius=0.2 * s, width=3.4 * s, height=2.2 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        fl = Polygon([-1.7 * s, 1.1 * s, 0], [1.7 * s, 1.1 * s, 0], [0, -0.1 * s, 0], stroke_width=0, fill_color="#E3D7F2", fill_opacity=1).round_corners(0.1 * s)
        t = bold("CANCEL", CORAL, 0.42 * s).move_to([0, -0.55 * s, 0])
        return VGroup(b, fl, t)

    def receipt(self, s=1.0):
        pts = [[-1.2, 1.7]] + [[-1.2 + 0.3 * k, -1.7 + (0.15 if k % 2 else 0)] for k in range(9)] + [[1.2, 1.7]]
        p = Polygon(*[[x * s, y * s, 0] for x, y in pts], stroke_width=0, fill_color=CREAM, fill_opacity=1)
        ls = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=w * s, height=0.15 * s, stroke_width=0, fill_color="#CFC3E3", fill_opacity=1)
                      .move_to([(-1.2 + 0.25 + w / 2) * s, (1.25 - 0.4 * k) * s, 0]) for k, w in enumerate([1.6, 1.2, 1.8, 1.0, 1.4])])
        return VGroup(p, ls)

    def hook_layout(self):
        h1 = fitw(bold("FORGOT A R150", GOLD, 1.35), 7.9).move_to([0, 5.85, 0])
        h2 = fitw(bold("DEBIT ORDER?", CREAM, 1.2), 7.6).move_to([0, 4.45, 0])
        wal = self.wallet(1.0).move_to([0, 1.0, 0]).rotate(-0.04)
        gl = glow(wal.get_center(), 3.8, ORANGE, peak=0.32)
        tag = pill("-R150 EVERY MONTH", CORAL, 5.2, 0.8, CREAM).move_to([0, 3.2, 0])
        yr = pill("= R1 800 A YEAR", GOLD, 6.4, 1.15).move_to([0, -2.85, 0])
        return h1, h2, wal, gl, tag, yr

    def construct(self):
        random.seed(53)
        self.t = 0.0

        def ground(c1, c2):
            r = Rectangle(width=9.4, height=16.4, stroke_width=0)
            r.set_fill(color=[c2, c1], opacity=1)
            r.set_sheen_direction(UP)
            return r
        self.add(ground(TEAL_T, TEAL_B).set_z_index(-20))
        clock = ValueTracker(0)
        clock.add_updater(lambda m, dt: m.increment_value(dt))
        self.add(clock)
        now = clock.get_value
        blobs = VGroup()
        for i, (c, x, y, r) in enumerate([(GOLD, 3.0, 5.8, 2.6), (PINK, -3.2, 0.6, 3.0), (CYAN, 2.8, -4.6, 3.2), (VIOLET, -3.0, 6.9, 2.2)]):
            b = glow([x, y, 0], r, c, layers=14, peak=0.16)
            b.base = np.array([x, y, 0.0]); b.k = i
            b.add_updater(lambda m: m.move_to(m.base + np.array([0.8 * math.sin(now() * 0.27 + m.k * 1.9), 0.7 * math.cos(now() * 0.21 + m.k), 0])))
            blobs.add(b)
        blobs.set_z_index(-15)
        self.add(blobs)
        # texture new to this Short: small rounded squares tumbling slowly downwards (like days off a calendar)
        tiles_bg = VGroup()
        for i in range(18):
            sz = random.uniform(0.22, 0.42)
            p = RoundedRectangle(corner_radius=sz * 0.25, width=sz, height=sz, stroke_width=5, stroke_color=random.choice([GOLD_L, CYAN, PINK, MINT]), fill_opacity=0)
            p.set_stroke(opacity=random.uniform(0.22, 0.45))
            p.x0, p.y0, p.v, p.w = random.uniform(-4.3, 4.3), random.uniform(-8, 8), random.uniform(0.15, 0.35), random.uniform(-0.6, 0.6)
            p.add_updater(lambda m, dt: m.rotate(m.w * dt).move_to([m.x0 + 0.3 * math.sin(now() * 0.45 + m.y0), (m.y0 - m.v * now() + 8.2) % 16.4 - 8.2, 0]))
            tiles_bg.add(p)
        tiles_bg.set_z_index(-14)
        self.add(tiles_bg)
        # slow light beams sweeping the other way
        beams = VGroup(*[Rectangle(width=1.2, height=22, stroke_width=0, fill_color=CREAM, fill_opacity=0.035).rotate(-0.35) for _ in range(3)])
        for k, bm in enumerate(beams):
            bm.k = k
            bm.add_updater(lambda m: m.move_to([6 - ((m.k * 4.0 + now() * 0.45) % 12), 0, 0]))
        beams.set_z_index(-13)
        self.add(beams)

        grounds = []
        def swap_ground(c1, c2):
            nb = ground(c1, c2).set_z_index(-19 + len(grounds) * 0.01).set_opacity(0)
            self.add(nb); grounds.append(nb)
            return nb.animate.set_opacity(1)

        zero = VGroup(Circle(radius=0.36, stroke_width=0, fill_color=GOLD, fill_opacity=1), bold("0", NAVY, 0.45))
        zero[1].move_to(zero[0])
        brand = VGroup(zero, bold("MONEY FROM ZERO", CREAM, 0.42)).arrange(RIGHT, buff=0.2).move_to([0, 7.3, 0])
        self.add(brand)
        self.bob(brand, amp=0.03, freq=0.3)
        def src(txt, y=-5.45):
            return fitw(label(txt, CREAM, 0.22), 8.3).set_opacity(0.8).move_to([0, y, 0])

        drips = []
        def start_hook(h1, h2, wal, gl, tag, yr):
            gl.w0 = gl.width
            gl.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(now() * 3.0))))
            self.bob(wal, 0.07, 0.45, 0.01)
            self.bob(h1, 0.05, 0.5)
            self.bob(tag, 0.04, 0.7)
            self.bob(yr, 0.04, 0.55)
            # coins keep dripping out of the hole in the wallet (one every 0.6 s)
            for k in range(4):
                c = self.coin(0.3)
                c.k = k
                def drip(m, wal=wal):
                    ph = ((now() + m.k * 0.6) % 2.4) / 2.4
                    base = wal.hole.get_center()
                    m.move_to(base + np.array([0.15 * math.sin(m.k * 2), -0.2 - 1.5 * ph * ph, 0]))
                    m.set_opacity(max(0.0, min(1.0, 4 * ph, 3.2 * (1 - ph))))
                c.add_updater(drip)
                c.set_z_index(-2)
                drips.append(c)
                self.add(c)
            return drips

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        h1, h2, wal, gl, tag, yr = H
        self.add(gl, wal, tag, h1, h2, yr)
        wal.set_z_index(-1)
        D = start_hook(*H)
        self.W(0.2)
        self.P(Indicate(h1, scale_factor=1.06, color=GOLD_L), rt=0.6)
        self.at(wt("hook", "1,800") - 0.1)
        self.P(Indicate(yr, scale_factor=1.08, color=GOLD_L), Flash(yr.get_center(), color=GOLD, flash_radius=3.4, line_length=0.4), rt=0.6)
        s_h = src("R150 x 12 months = R1 800 (calc). An illustration.")
        self.P(FadeIn(s_h), rt=0.2)

        # ---------- WHAT: three kinds of forgotten debit order ----------
        self.at("what")
        sg = swap_ground(PLUM_T, PLUM_B)
        for c in D: c.clear_updaters()
        self.clear(*H, *D, s_h, rt=0.25)
        drips.clear()
        self.P(sg, rt=0.1)
        hd = fitw(bold("FORGOTTEN ORDERS", CREAM, 0.85), 7.6).move_to([0, 6.15, 0])
        self.P(FadeIn(hd, shift=DOWN * 0.3), rt=0.25)
        self.bob(hd, 0.03, 0.45)
        items = [("gym", self.dumbbell(1.0, CYAN), "OLD GYM CONTRACT", CYAN_D),
                 ("free", self.screen_play(1.0, PINK), "FREE TRIAL, NOW PAID", PINK),
                 ("cover", self.umbrella(0.95, VIOLET), "OLD COVER, NEVER CANCELLED", VIOLET_D)]
        cards = []
        for k, (wd, icon, txt, col) in enumerate(items):
            y = 3.6 - k * 3.0
            card = RoundedRectangle(corner_radius=0.4, width=8.0, height=2.6, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([0, y, 0])
            disc = Circle(radius=1.05, stroke_width=0, fill_color=col, fill_opacity=0.22).move_to([-2.65, y, 0])
            icon.scale_to_fit_width(1.9 if k != 2 else 1.7).move_to([-2.65, y + (0.15 if k == 2 else 0), 0])
            t = fitw(bold(txt, NAVY, 0.48), 4.6).move_to([1.25, y + 0.45, 0])
            a = pill("-R150 / MONTH", CORAL, 3.4, 0.62, CREAM).move_to([1.25, y - 0.5, 0])
            g = VGroup(card, disc, icon, t, a)
            g.icon = icon
            cards.append(g)
        for k, (wd, *_r) in enumerate(items):
            w0 = wt("what", "old") if k == 0 else wt("what", "free") if k == 1 else wt("what", "cover")
            self.at(w0 - 0.15)
            self.P(FadeIn(cards[k], shift=LEFT * 1.2), rt=0.35, rate_func=rate_functions.ease_out_back)
            self.bob(cards[k].icon, 0.06, 0.7 + 0.15 * k, 0.03)
        ex = src("Examples only: an illustration")
        self.P(FadeIn(ex), rt=0.2)

        # ---------- THREE: R5 400 a year ----------
        self.at("three")
        sg = swap_ground(MAG_T, MAG_B)
        for c in cards:
            for m in c.get_family(): m.clear_updaters()
        self.P(sg, FadeOut(hd), FadeOut(ex), *[FadeOut(VGroup(c[0], c[3], c[4])) for c in cards], *[VGroup(c[1], c[2]).animate.scale(0.62).move_to([-2.85 + 2.85 * k, 5.2, 0]) for k, c in enumerate(cards)], rt=0.45)
        for c in cards: self.remove(c[0], c[3], c[4])
        drain = VGroup(Ellipse(width=4.6, height=1.2, stroke_width=0, fill_color=NAVY, fill_opacity=0.9),
                       Ellipse(width=3.6, height=0.8, stroke_width=0, fill_color="#05031A", fill_opacity=1)).move_to([0, -2.0, 0])
        self.P(FadeIn(drain, scale=0.6), rt=0.2)
        cnt = ValueTracker(0)
        num = always_redraw(lambda: bold("R" + format(int(round(cnt.get_value())), ",").replace(",", " "), GOLD, 1.7).move_to([0, 1.0, 0]).set_z_index(2))
        self.add(num)
        flow = VGroup()
        for k in range(18):
            c = self.coin(0.3)
            c.k = k
            c.sg = -1 if k % 2 else 1
            c.add_updater(lambda m: m.move_to([m.sg * 3.7 * (1 - ((now() * 0.9 + m.k * 0.11) % 1.0) ** 6),
                                               4.5 - 6.3 * ((now() * 0.9 + m.k * 0.11) % 1.0) ** 1.6, 0]).set_opacity(0.75))
            flow.add(c)
        flow.set_z_index(-3)
        num.set_z_index(2)
        self.add(flow)
        self.at(wt("three", "5,400") - 0.3)
        self.P(cnt.animate.set_value(5400), rt=0.9, rate_func=rate_functions.ease_out_cubic)
        num.clear_updaters()
        ay = pill("A YEAR, GONE", CORAL, 4.6, 0.9, CREAM).move_to([0, -0.5, 0])
        self.P(FadeIn(ay, scale=1.4), Flash(num.get_center(), color=GOLD, flash_radius=2.4, line_length=0.4), rt=0.35)
        self.bob(ay, 0.03, 0.6)
        s3 = src("3 x R150 x 12 = R5 400 (calc)")
        self.P(FadeIn(s3), rt=0.2)

        # ---------- CHECK: first week of January, list every debit order ----------
        self.at("check")
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(*cards, drain, num, flow, ay, s3, rt=0.25)
        self.P(sg, rt=0.1)
        cal = RoundedRectangle(corner_radius=0.35, width=4.2, height=3.6, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([0, 3.0, 0])
        ctop = RoundedRectangle(corner_radius=0.35, width=4.2, height=0.95, stroke_width=0, fill_color=CORAL, fill_opacity=1).align_to(cal, UP)
        cjan = bold("JANUARY", CREAM, 0.5).move_to(ctop)
        days = VGroup(*[RoundedRectangle(corner_radius=0.08, width=0.42, height=0.42, stroke_width=0, fill_color="#E3D7F2", fill_opacity=1)
                        .move_to([-1.5 + (d % 7) * 0.5, 2.1 - (d // 7) * 0.55, 0]) for d in range(28)])
        wk = RoundedRectangle(corner_radius=0.15, width=3.65, height=0.58, stroke_width=8, stroke_color=GOLD_D, fill_color=GOLD, fill_opacity=0.25).move_to([0, 2.1, 0])
        self.P(FadeIn(VGroup(cal, ctop, cjan, days), shift=DOWN * 0.5), rt=0.35)
        calg = VGroup(cal, ctop, cjan, days)
        self.at(wt("check", "first") - 0.1)
        w1 = fitw(bold("WEEK 1", GOLD, 0.7), 3).move_to([0, 5.65, 0])
        self.P(Create(wk), FadeIn(w1, scale=1.3), *[days[d].animate.set_fill(GOLD) for d in range(7)], rt=0.45)
        self.bob(VGroup(calg, wk), 0.03, 0.4)
        self.bob(w1, 0.04, 0.6)
        self.at(wt("check", "open") - 0.2)
        ph = self.phone(0.72).move_to([0, -1.0, 0])
        calg.clear_updaters(); VGroup(calg, wk).clear_updaters(); w1.clear_updaters()
        self.P(VGroup(calg, wk).animate.scale(0.55).move_to([-2.65, 5.35, 0]), w1.animate.move_to([1.3, 5.35, 0]),
               FadeIn(ph, shift=UP * 1.5), rt=0.45)
        rows = VGroup(*[self.row(n, a, 3.4).scale(1.0) for n, a in
                        [("Rent", "-R4 500"), ("Gym", "-R150"), ("App trial", "-R150"), ("Old cover", "-R150"), ("Phone", "-R299")]])
        for k, r in enumerate(rows):
            r.move_to(ph.scr.get_top() + DOWN * (1.55 + 0.95 * k))
        self.P(LaggedStart(*[FadeIn(r, shift=LEFT * 0.4) for r in rows], lag_ratio=0.15), rt=0.9)
        self.at(wt("check", "list") - 0.1)
        self.P(Indicate(rows, color=GOLD_D, scale_factor=1.03), rt=0.5)
        self.bob(VGroup(ph, rows), 0.03, 0.4)
        s4 = src("Example list, our own drawing")
        self.P(FadeIn(s4), rt=0.2)

        # ---------- ASK: do I still use this? ----------
        self.at("ask")
        sg = swap_ground(GREEN_T, GREEN_B)
        VGroup(ph, rows).clear_updaters()
        self.P(sg, FadeOut(VGroup(calg, wk, w1, s4)), rt=0.25)
        self.remove(calg, wk, w1, s4)
        q = fitw(bold("STILL USE THIS?", GOLD, 0.95), 7.6).move_to([0, 5.6, 0])
        self.P(FadeIn(q, scale=1.3), VGroup(ph, rows).animate.shift(DOWN * 0.2), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(q, 0.04, 0.55)
        marks = VGroup()
        for k, r in enumerate(rows):
            yes = k in (0, 4)
            d = Circle(radius=0.36, stroke_width=0, fill_color=MINT if yes else CORAL, fill_opacity=1).move_to(r.get_right() + RIGHT * 0.75)
            if yes:
                s = VMobject(stroke_width=10, color=CREAM).set_points_as_corners([d.get_center() + np.array([-0.16, 0, 0]), d.get_center() + np.array([-0.04, -0.14, 0]), d.get_center() + np.array([0.18, 0.15, 0])])
            else:
                s = VGroup(Line(d.get_center() + np.array([-0.14, -0.14, 0]), d.get_center() + np.array([0.14, 0.14, 0]), stroke_width=10, color=CREAM),
                           Line(d.get_center() + np.array([-0.14, 0.14, 0]), d.get_center() + np.array([0.14, -0.14, 0]), stroke_width=10, color=CREAM))
            marks.add(VGroup(d, s))
        self.at(wt("ask", "still") - 0.2)
        self.P(LaggedStart(*[FadeIn(m, scale=1.6) for m in marks], lag_ratio=0.18), rt=0.8)
        for k in (1, 2, 3):
            rows[k][2].set_color(CORAL)
        self.P(*[Indicate(rows[k], color=CORAL_D, scale_factor=1.04) for k in (1, 2, 3)], rt=0.4)

        # ---------- CANCEL: contact the company, keep proof ----------
        self.at("cancel")
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(ph, rows, marks, q, rt=0.25)
        self.P(sg, rt=0.1)
        office = VGroup(RoundedRectangle(corner_radius=0.3, width=3.2, height=4.2, stroke_width=0, fill_color=CYAN_D, fill_opacity=1),
                        *[RoundedRectangle(corner_radius=0.08, width=0.6, height=0.6, stroke_width=0, fill_color=GOLD_L, fill_opacity=0.85)
                          .move_to([-0.8 + 0.8 * (k % 3), 1.2 - 0.85 * (k // 3), 0]) for k in range(9)],
                        RoundedRectangle(corner_radius=0.1, width=0.9, height=1.0, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([0, -1.6, 0]))
        office.move_to([2.2, 2.4, 0])
        olab = label("the company", CREAM, 0.34).next_to(office, DOWN, buff=0.2)
        person = VGroup(Circle(radius=0.55, stroke_width=0, fill_color="#C98A5E", fill_opacity=1).move_to([0, 0.9, 0]),
                        RoundedRectangle(corner_radius=0.6, width=1.7, height=1.9, stroke_width=0, fill_color=MINT, fill_opacity=1).move_to([0, -0.6, 0])).move_to([-2.6, 1.6, 0])
        self.P(FadeIn(office, shift=LEFT * 0.6), FadeIn(olab), FadeIn(person, shift=RIGHT * 0.6), rt=0.35)
        self.bob(person, 0.06, 0.8)
        env = self.envelope(0.75).move_to([-2.6, 3.3, 0])
        self.at(wt("cancel", "cancel") - 0.3)
        self.P(FadeIn(env, scale=0.5), rt=0.2)
        self.P(env.animate.move_to([2.2, 2.6, 0]).scale(0.8), rt=0.55, path_arc=-0.9)
        self.P(Flash(office.get_center(), color=GOLD, flash_radius=2.2, line_length=0.35), FadeOut(env, scale=0.4), rt=0.3)
        self.at(wt("cancel", "proof") - 0.3)
        rc = self.receipt(1.0).move_to([0, -1.9, 0]).rotate(0.05)
        st = VGroup(RoundedRectangle(corner_radius=0.2, width=2.8, height=1.0, stroke_width=10, stroke_color=MINT, fill_opacity=0),
                    bold("PROOF", MINT, 0.6)).rotate(-0.2).move_to(rc.get_center() + DOWN * 0.2)
        self.P(FadeIn(rc, shift=UP * 0.8), rt=0.3)
        self.P(FadeIn(st, scale=2.2), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(VGroup(rc, st), 0.03, 0.5, 0.01)
        kp = src("Keep the email, message or reference number.")
        self.P(FadeIn(kp), rt=0.2)

        # ---------- DISPUTE: never agreed? dispute it with your bank ----------
        self.at("dispute")
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(office, olab, person, rc, st, kp, rt=0.25)
        self.P(sg, rt=0.1)
        bad = self.row("Unknown company", "-R150", 6.4, CORAL).scale(1.15).move_to([0, 5.3, 0])
        nv = pill("NEVER AGREED", CORAL, 3.8, 0.7, CREAM).move_to([0, 4.2, 0])
        bk = bank(CYAN, 1.25).move_to([0, 0.4, 0])
        sh = shield(MINT, 0.6).move_to([2.6, 1.6, 0])
        self.P(FadeIn(bad, shift=DOWN * 0.4), FadeIn(bk, shift=UP * 0.6), rt=0.35)
        self.bob(bk, 0.04, 0.45); self.bob(bad, 0.03, 0.6)
        self.at(wt("dispute", "never") - 0.15)
        self.P(FadeIn(nv, scale=1.4), Wiggle(bad), rt=0.45)
        self.at(wt("dispute", "dispute") - 0.2)
        self.P(FadeIn(sh, scale=0.5), Indicate(bk, color=MINT, scale_factor=1.05), rt=0.35)
        self.bob(sh, 0.06, 0.7, 0.03)
        back = self.coin(0.45).move_to(bk.get_center())
        self.add(back)
        self.P(back.animate.move_to([-2.9, 4.6, 0]), rt=0.6, path_arc=0.8)
        self.bob(back, 0.05, 0.8)
        dl = fitw(bold("DISPUTE IT WITH YOUR BANK", GOLD, 0.62), 7.8).move_to([0, -2.6, 0])
        self.P(FadeIn(dl, shift=UP * 0.3), rt=0.3)

        # ---------- DAYS: 60 days since 13 April 2026 ----------
        self.at("days")
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(bad, nv, bk, sh, back, dl, rt=0.25)
        self.P(sg, rt=0.1)
        C0 = np.array([0, 1.6, 0])
        track = Circle(radius=2.7, stroke_width=46, color="#2A1460").move_to(C0)
        prog = ValueTracker(0.001)
        arc = always_redraw(lambda: Arc(radius=2.7, start_angle=PI / 2, angle=-TAU * prog.get_value(), arc_center=C0, stroke_width=46, color=GOLD))
        dn = always_redraw(lambda: bold(str(int(round(60 * prog.get_value()))), CREAM, 2.0).move_to(C0 + UP * 0.25))
        dlab = bold("DAYS", GOLD, 0.6).move_to(C0 + DOWN * 1.25)
        since = pill("SINCE 13 APRIL 2026", CYAN, 6.0, 0.85).move_to([0, 6.0, 0])
        self.P(FadeIn(since, shift=DOWN * 0.3), FadeIn(track), FadeIn(dlab), rt=0.3)
        self.add(arc, dn)
        self.bob(since, 0.03, 0.5)
        self.at(wt("days", "60") - 0.25)
        self.P(prog.animate.set_value(1.0), rt=1.0, rate_func=rate_functions.ease_out_cubic)
        arc.clear_updaters(); dn.clear_updaters()
        dot = Circle(radius=0.3, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to(C0 + UP * 2.7)
        dot.add_updater(lambda m: m.move_to(C0 + 2.7 * np.array([math.sin(now() * 1.6), math.cos(now() * 1.6), 0])))
        self.add(dot)
        fr = fitw(label("from the day it went off", CREAM, 0.45), 7.4).move_to([0, -2.1, 0])
        self.P(FadeIn(fr, shift=UP * 0.3), rt=0.3)
        s6 = src("Source: PASA debit order dispute FAQ, 2026", y=-5.6)
        self.P(FadeIn(s6), rt=0.2)

        # ---------- DEBI: DebiCheck you approved, collected as agreed ----------
        self.at("debi")
        sg = swap_ground(NAVY_T, NAVY_B)
        dot.clear_updaters()
        self.clear(track, arc, dn, dlab, since, dot, fr, s6, rt=0.25)
        self.P(sg, rt=0.1)
        ctc = fitw(bold("ONE CATCH", GOLD, 0.95), 6).move_to([0, 6.1, 0])
        self.P(FadeIn(ctc, scale=1.4), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(ctc, 0.04, 0.5)
        ph2 = self.phone(0.62, "APPROVE?").move_to([-1.6, 1.2, 0])
        dc = bold("DEBICHECK", VIOLET_D, 0.5).move_to(ph2.scr.get_top() + DOWN * 1.6)
        amt = bold("R150 / month", NAVY, 0.42).move_to(ph2.scr.get_top() + DOWN * 2.4)
        okb = pill("APPROVE", MINT, 2.4, 0.7).move_to(ph2.scr.get_center() + DOWN * 0.9)
        self.at(wt("debi", "Debi-Check") - 0.2)
        self.P(FadeIn(VGroup(ph2, dc, amt, okb), shift=UP * 0.8), rt=0.35)
        self.bob(VGroup(ph2, dc, amt, okb), 0.03, 0.45)
        self.at(wt("debi", "approved") - 0.15)
        tap = Circle(radius=0.3, stroke_width=8, color=CREAM).move_to(okb)
        self.P(okb[0].animate.set_fill(MINT_D), Flash(okb.get_center(), color=MINT, flash_radius=0.9), FadeIn(tap, scale=0.4), rt=0.35)
        self.P(FadeOut(tap, scale=1.8), rt=0.2)
        lk = padlock(GOLD, 1.0).move_to([2.4, 1.6, 0])
        self.at(wt("debi", "taken") - 0.15)
        self.P(FadeIn(lk, scale=0.5), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(lk, 0.06, 0.7, 0.04)
        aa = label("taken as agreed", CREAM, 0.4).move_to([2.4, -0.6, 0])
        self.P(FadeIn(aa), rt=0.2)
        self.at(wt("debi", "usually") - 0.15)
        nr = fitw(bold("USUALLY CAN'T BE REVERSED", CORAL, 0.62), 7.8).move_to([0, -2.85, 0])
        self.P(FadeIn(nr, shift=UP * 0.3), rt=0.3)
        s7 = src("Source: BusinessTech, 12 Mar 2026", y=-5.6)
        self.P(FadeIn(s7), rt=0.2)

        # ---------- GUIDE: 50/30/20 ----------
        self.at("guide")
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(ctc, ph2, dc, amt, okb, lk, aa, nr, s7, rt=0.22)
        DC = np.array([0, 1.4, 0])
        donut = VGroup()
        a0 = PI / 2
        for frac, col in ((0.5, CYAN), (0.3, PINK), (0.2, GOLD)):
            donut.add(AnnularSector(inner_radius=1.4, outer_radius=2.5, angle=-TAU * frac + 0.04, start_angle=a0 - 0.02, stroke_width=0, fill_color=col, fill_opacity=1))
            a0 -= TAU * frac
        donut.move_to(DC)
        lab = VGroup(bold("50/30/20", CREAM, 0.55)).move_to(DC)
        t_ = VGroup(bold("THE 50/30/20 BUDGET", CREAM, 0.7), bold("IN RAND", GOLD, 0.7)).arrange(DOWN, buff=0.15).move_to([0, -2.1, 0])
        gp = pill("FULL GUIDE ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 6.15, 0])
        disc = src("General information, not financial advice.")
        self.P(sg, FadeIn(donut, scale=0.6), FadeIn(lab), FadeIn(t_), FadeIn(gp, scale=1.2), FadeIn(disc), rt=0.4)
        donut.add_updater(lambda m, dt: m.rotate(0.35 * dt, about_point=DC))
        self.bob(gp, 0.04, 0.6); self.bob(t_, 0.03, 0.5)

        # ---------- LOOP ----------
        self.at("loop")
        old = Group(donut, lab, t_, gp, disc)
        for m in old.get_family(): m.clear_updaters()
        H = self.hook_layout()
        h1, h2, wal, gl, tag, yr = H
        wal.set_z_index(-1)
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(gl), FadeIn(wal, scale=0.8),
               FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2, scale=0.8), FadeIn(tag), FadeIn(yr), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        start_hook(*H)
        self.at(END - 0.02)
