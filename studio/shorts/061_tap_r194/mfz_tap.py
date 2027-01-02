"""Short 061: You tap R200, the shop gets R194.71. Built as a Short from main26 (Tap to Pay: your R200 takes seconds, the shop pays R5.29).
Yoco Core plan: 2.30% on in-person local debit cards up to R50k a month, excl. VAT (yoco.com/za/fees, read 2 Jan 2027). R200 x 2.30% = R4.60,
x 1.15 = R5.29, shop keeps R194.71. SARB debit card-present interchange 0.44% = 88c to the cardholder's bank (table last updated 5 Feb 2026);
the other R3.72 to the machine company and partners. R20,000 a month: R460 + VAT = R529, R6,348 a year. New in this Short: bank card with chip
and contactless waves, card machine with a live screen, split fee bar (88c peel-off), shop front with awning, month and year fan; floating
contactless-wave texture."""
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
config.background_color = "#0A1640"

STOP = float(os.environ["STOP"]) if os.environ.get("STOP") else None
HERE = os.path.dirname(os.path.abspath(__file__))
TIM = json.load(open(os.path.join(HERE, "timings.json")))
CUE = {x["key"]: (x["start"], x["end"]) for x in TIM["lines"]}
END = TIM["duration"] + 0.5
WORDS = json.load(open(os.path.join(HERE, "words_raw.json")))
HERE_IMG = os.path.join(HERE, "img")

NAVY_T, NAVY_B = "#16307A", "#0A1640"
VIOLET_T, VIOLET_B = "#3B1F8F", "#12093F"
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





def coin(txt, r=1.0, col=GOLD, dark=GOLD_D, tc=NAVY):
    c = Circle(radius=r, stroke_width=0, fill_color=dark, fill_opacity=1).shift(DOWN * 0.08 * r)
    top = Circle(radius=r, stroke_width=0, fill_color=col, fill_opacity=1)
    ring = Circle(radius=r * 0.82, stroke_width=6 * r, color=GOLD_L if col == GOLD else CREAM, stroke_opacity=0.8)
    t = fitw(bold(txt, tc, r * 0.55), r * 1.45)
    return VGroup(c, top, ring, t)


def payslip(s=1.0):
    p = RoundedRectangle(corner_radius=0.18 * s, width=3.0 * s, height=3.8 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
    hd = RoundedRectangle(corner_radius=0.18 * s, width=3.0 * s, height=0.75 * s, stroke_width=0, fill_color=CYAN_D, fill_opacity=1).align_to(p, UP)
    ht = bold("PAYSLIP", CREAM, 0.38 * s).move_to(hd)
    rows = VGroup()
    for k, w in enumerate((1.6, 1.2, 1.8, 1.0)):
        y = 0.65 * s - 0.5 * k * s
        rows.add(RoundedRectangle(corner_radius=0.05, width=w * s, height=0.16 * s, stroke_width=0, fill_color="#C9C1B0", fill_opacity=1).move_to([-1.3 * s + w * s / 2, y, 0]),
                 RoundedRectangle(corner_radius=0.05, width=0.55 * s, height=0.16 * s, stroke_width=0, fill_color="#C9C1B0", fill_opacity=1).move_to([0.95 * s, y, 0]))
    tot = label("PAYE: SALARY", NAVY, 0.26 * s).move_to([0, -1.45 * s, 0])
    return VGroup(p, hd, ht, rows, tot)


def camera(s=1.0, col=PINK):
    body = RoundedRectangle(corner_radius=0.35 * s, width=3.2 * s, height=2.1 * s, stroke_width=0, fill_color=col, fill_opacity=1)
    bump = RoundedRectangle(corner_radius=0.15 * s, width=1.1 * s, height=0.5 * s, stroke_width=0, fill_color=col, fill_opacity=1).move_to([-0.6 * s, 1.15 * s, 0])
    lens_o = Circle(radius=0.78 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1)
    lens_m = Circle(radius=0.58 * s, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1)
    lens_i = Circle(radius=0.32 * s, stroke_width=0, fill_color=CYAN, fill_opacity=1)
    glint = Circle(radius=0.1 * s, stroke_width=0, fill_color=CREAM, fill_opacity=0.9).move_to([-0.15 * s, 0.15 * s, 0])
    flash = RoundedRectangle(corner_radius=0.08 * s, width=0.45 * s, height=0.28 * s, stroke_width=0, fill_color=GOLD_L, fill_opacity=1).move_to([1.05 * s, 0.65 * s, 0])
    g = VGroup(bump, body, lens_o, lens_m, lens_i, glint, flash)
    g.flash = flash
    return g


def cal_page(mon, day, s=1.0, col=CORAL):
    page = RoundedRectangle(corner_radius=0.3 * s, width=2.8 * s, height=3.0 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
    top = RoundedRectangle(corner_radius=0.3 * s, width=2.8 * s, height=0.85 * s, stroke_width=0, fill_color=col, fill_opacity=1).align_to(page, UP)
    rings = VGroup(*[RoundedRectangle(corner_radius=0.06 * s, width=0.16 * s, height=0.45 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1)
                     .move_to([x * s, 1.5 * s, 0]) for x in (-0.8, 0.8)])
    m = bold(mon, CREAM, 0.5 * s).move_to(top)
    d = fitw(bold(day, NAVY, 1.35 * s), 2.35 * s).move_to(page.get_center() + DOWN * 0.4 * s)
    return VGroup(page, top, rings, m, d)


def stamp(txt, col=CORAL, w=4.6, h=1.3):
    r = RoundedRectangle(corner_radius=0.2, width=w, height=h, stroke_width=12, color=col, fill_color=col, fill_opacity=0.18)
    r2 = RoundedRectangle(corner_radius=0.14, width=w - 0.3, height=h - 0.3, stroke_width=4, color=col)
    t = fitw(bold(txt, col, h * 0.55), w - 0.6)
    return VGroup(r, r2, t)


class MFZ_BASE(Scene):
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

    def out(self, *mobs, extra=(), rt=0.3):
        g = Group(*mobs)
        for m in g.get_family():
            m.clear_updaters()
        self.P(*extra, FadeOut(g, scale=0.85), rt=rt)
        self.remove(*g.get_family())

    def setup_world(self):
        def ground(c1, c2):
            r = Rectangle(width=9.4, height=16.4, stroke_width=0)
            r.set_fill(color=[c2, c1], opacity=1)
            r.set_sheen_direction(UP)
            return r
        self.add(ground(NAVY_T, NAVY_B).set_z_index(-20))
        clock = ValueTracker(0)
        clock.add_updater(lambda m, dt: m.increment_value(dt))
        self.add(clock)
        now = clock.get_value
        blobs = VGroup()
        for i, (c, x, y, r) in enumerate([(GOLD, -2.8, 5.4, 2.6), (CORAL, 3.2, 1.5, 3.0), (MINT, -2.6, -4.0, 3.0), (VIOLET, 3.0, 7.0, 2.2)]):
            b = glow([x, y, 0], r, c, layers=14, peak=0.15)
            b.base = np.array([x, y, 0.0]); b.k = i
            b.add_updater(lambda m: m.move_to(m.base + np.array([0.8 * math.sin(now() * 0.25 + m.k * 1.7), 0.7 * math.cos(now() * 0.2 + m.k), 0])))
            blobs.add(b)
        blobs.set_z_index(-15)
        self.add(blobs)
        # texture new to this Short: small contactless-wave symbols (three arcs) drifting up and pulsing, at three depths
        cs = VGroup()
        for i in range(16):
            depth = random.choice([0.5, 0.8, 1.2])
            col = random.choice([GOLD, GOLD_L, CYAN, MINT, PINK])
            c = VGroup(*[Arc(radius=0.18 + 0.17 * k, start_angle=-0.75, angle=1.5, stroke_width=7 * depth, color=col) for k in range(3)])
            c.scale(0.9 * depth).rotate(random.uniform(-0.5, 0.5))
            c.set_stroke(opacity=0.10 + 0.12 * depth)
            c.x0, c.y0, c.v, c.f = random.uniform(-4.4, 4.4), random.uniform(-8.0, 8.0), 0.13 * depth + 0.05, random.uniform(0.6, 1.2)
            c.a = 0.0
            def upd(m, dt):
                a = 0.2 * math.sin(now() * m.f + m.y0)
                m.rotate(a - m.a); m.a = a
                m.move_to([m.x0 + 0.3 * math.sin(now() * m.f + m.y0), (m.y0 + m.v * now() + 8.3) % 16.6 - 8.3, 0])
            c.add_updater(upd)
            cs.add(c)
        cs.set_z_index(-14)
        self.add(cs)
        dots = VGroup()
        for i in range(24):
            d = Dot(radius=random.uniform(0.03, 0.06), color=random.choice([GOLD_L, CREAM, PINK]))
            d.move_to([random.uniform(-4.4, 4.4), random.uniform(-8, 8), 0]); d.k = random.uniform(0, TAU); d.f = random.uniform(1.2, 2.6)
            d.add_updater(lambda m: m.set_opacity(0.15 + 0.45 * (0.5 + 0.5 * math.sin(now() * m.f + m.k))))
            dots.add(d)
        dots.set_z_index(-13)
        self.add(dots)
        self.grounds = []

        def swap_ground(c1, c2):
            nb = ground(c1, c2).set_z_index(-19 + len(self.grounds) * 0.01).set_opacity(0)
            self.add(nb); self.grounds.append(nb)
            return nb.animate.set_opacity(1)

        zero = VGroup(Circle(radius=0.36, stroke_width=0, fill_color=GOLD, fill_opacity=1), bold("0", NAVY, 0.45))
        zero[1].move_to(zero[0])
        brand = VGroup(zero, bold("MONEY FROM ZERO", CREAM, 0.42)).arrange(RIGHT, buff=0.2).move_to([0, 7.3, 0])
        self.add(brand)
        self.bob(brand, amp=0.03, freq=0.3)

        def src(txt, y=-5.45):
            t = Text(txt, font="Barlow", weight=SEMIBOLD, font_size=30, color=CREAM).scale_to_fit_height(0.28)
            return fitw(t, 8.3).set_opacity(0.85).move_to([0, y, 0])

        def tracker_text(vt, fmt, color, h, pos, w=7.5):
            return always_redraw(lambda: fitw(bold(fmt(vt.get_value()), color, h), w).move_to(pos))
        return now, swap_ground, src, tracker_text



def figure(col=PINK, s=1.0):
    body = RoundedRectangle(corner_radius=0.45 * s, width=0.95 * s, height=1.15 * s, stroke_width=0, fill_color=col, fill_opacity=1).move_to([0, 0.58 * s, 0])
    head = Circle(radius=0.36 * s, stroke_width=0, fill_color="#F2B58C", fill_opacity=1).move_to([0, 1.55 * s, 0])
    hair = Arc(radius=0.36 * s, start_angle=0.15, angle=PI - 0.3, stroke_width=0, fill_color="#3A2418", fill_opacity=1).move_to([0, 1.76 * s, 0])
    return VGroup(body, head, hair)


def waves(col=CREAM, s=1.0, sw=10):
    return VGroup(*[Arc(radius=(0.22 + 0.2 * k) * s, start_angle=-0.75, angle=1.5, stroke_width=sw * s, color=col) for k in range(3)])


def bank_card(s=1.0, col=CYAN_D, col2=VIOLET):
    c = RoundedRectangle(corner_radius=0.28 * s, width=3.4 * s, height=2.15 * s, stroke_width=0, fill_color=col, fill_opacity=1)
    band = RoundedRectangle(corner_radius=0.28 * s, width=3.4 * s, height=0.9 * s, stroke_width=0, fill_color=col2, fill_opacity=0.55).align_to(c, DOWN)
    chip = RoundedRectangle(corner_radius=0.08 * s, width=0.62 * s, height=0.48 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to([-1.05 * s, 0.25 * s, 0])
    lines = VGroup(Line([-1.36 * s, 0.25 * s, 0], [-0.74 * s, 0.25 * s, 0], stroke_width=3 * s, color=GOLD_D),
                   Line([-1.05 * s, 0.49 * s, 0], [-1.05 * s, 0.01 * s, 0], stroke_width=3 * s, color=GOLD_D))
    wv = waves(CREAM, 0.55 * s, 9).move_to([-0.35 * s, 0.25 * s, 0])
    dots = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=0.55 * s, height=0.12 * s, stroke_width=0, fill_color=CREAM, fill_opacity=0.85)
                    .move_to([(-1.05 + 0.68 * k) * s, -0.45 * s, 0]) for k in range(4)])
    shine = RoundedRectangle(corner_radius=0.1 * s, width=2.6 * s, height=0.12 * s, stroke_width=0, fill_color=CREAM, fill_opacity=0.25).move_to([0.1 * s, 0.82 * s, 0])
    return VGroup(c, band, chip, lines, wv, dots, shine)


def card_machine(s=1.0, txt="R200.00", scol=CYAN, tcol=NAVY, body="#2A1D7A"):
    b = RoundedRectangle(corner_radius=0.4 * s, width=2.6 * s, height=4.4 * s, stroke_width=0, fill_color=body, fill_opacity=1)
    rim = RoundedRectangle(corner_radius=0.35 * s, width=2.35 * s, height=4.15 * s, stroke_width=0, fill_color="#3A2C9A", fill_opacity=1)
    scr = RoundedRectangle(corner_radius=0.2 * s, width=2.0 * s, height=1.35 * s, stroke_width=0, fill_color=scol, fill_opacity=1).move_to([0, 1.05 * s, 0])
    t = fitw(bold(txt, tcol, 0.55 * s), 1.75 * s).move_to(scr)
    keys = VGroup(*[RoundedRectangle(corner_radius=0.1 * s, width=0.5 * s, height=0.34 * s, stroke_width=0,
                                     fill_color=(MINT if (r, c) == (3, 2) else CORAL if (r, c) == (3, 0) else "#5A4BC0"), fill_opacity=1)
                    .move_to([(c - 1) * 0.62 * s, (-0.2 - 0.46 * r) * s, 0]) for r in range(4) for c in range(3)])
    wv = waves(CREAM, 0.5 * s, 8).rotate(PI / 2).move_to([0, 1.95 * s, 0])
    g = VGroup(b, rim, scr, t, keys, wv)
    g.scr, g.txt, g.wv = scr, t, wv
    return g


def shop_front(s=1.0):
    wall = RoundedRectangle(corner_radius=0.15 * s, width=4.6 * s, height=3.0 * s, stroke_width=0, fill_color=ORANGE, fill_opacity=1)
    sign = RoundedRectangle(corner_radius=0.15 * s, width=3.4 * s, height=0.7 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([0, 2.15 * s, 0])
    st = bold("CORNER SHOP", GOLD, 0.38 * s).move_to(sign)
    aw = VGroup()
    for k in range(6):
        x = (-2.0 + 0.8 * k) * s
        col = CORAL if k % 2 == 0 else CREAM
        aw.add(Rectangle(width=0.8 * s, height=0.55 * s, stroke_width=0, fill_color=col, fill_opacity=1).move_to([x, 1.35 * s, 0]))
        aw.add(Circle(radius=0.4 * s, stroke_width=0, fill_color=col, fill_opacity=1).move_to([x, 1.08 * s, 0]).scale([1, 0.5, 1]))
    door = RoundedRectangle(corner_radius=0.15 * s, width=1.1 * s, height=1.8 * s, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).move_to([-1.2 * s, -0.6 * s, 0])
    win = RoundedRectangle(corner_radius=0.15 * s, width=2.0 * s, height=1.2 * s, stroke_width=0, fill_color=CYAN, fill_opacity=0.9).move_to([0.9 * s, -0.2 * s, 0])
    shelf = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=0.3 * s, height=0.45 * s, stroke_width=0, fill_color=c, fill_opacity=1)
                     .move_to([(0.3 + 0.4 * k) * s, -0.35 * s, 0]) for k, c in enumerate((PINK, GOLD, MINT, CORAL))])
    return VGroup(wall, door, win, shelf, aw, sign, st)


def story_book(s=1.0):
    back = RoundedRectangle(corner_radius=0.2 * s, width=4.6 * s, height=3.3 * s, stroke_width=0, fill_color=GOLD_D, fill_opacity=1).shift(RIGHT * 0.12 * s + DOWN * 0.12 * s)
    pages = RoundedRectangle(corner_radius=0.18 * s, width=4.5 * s, height=3.2 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1).shift(RIGHT * 0.06 * s + DOWN * 0.06 * s)
    cover = RoundedRectangle(corner_radius=0.2 * s, width=4.5 * s, height=3.2 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1)
    spine = Rectangle(width=0.3 * s, height=3.2 * s, stroke_width=0, fill_color=GOLD_D, fill_opacity=1).align_to(cover, LEFT)
    t = VGroup(bold("TAP TO PAY", NAVY, 0.55 * s), bold("THE SHOP PAYS R5.29", PLUM_B, 0.4 * s), label("Money From Zero story", NAVY, 0.26 * s)).arrange(DOWN, buff=0.14 * s)
    fitw(t, 3.8 * s).move_to(cover.get_center() + RIGHT * 0.12 * s)
    return VGroup(back, pages, cover, spine, t)


def money(v, cents=True):
    return ("R{:,.2f}" if cents else "R{:,.0f}").format(v).replace(",", " ")


class MFZ_TAP(MFZ_BASE):
    def hook_layout(self):
        h1 = fitw(bold("YOU TAP R200", GOLD, 1.15), 7.8).move_to([0, 5.9, 0])
        h2 = fitw(bold("THE SHOP GETS R194.71", CREAM, 0.95), 7.8).move_to([0, 4.6, 0])
        gl = glow([1.7, 0.5, 0], 2.9, CYAN, peak=0.3)
        m = card_machine(1.0).move_to([1.75, 0.35, 0])
        c = bank_card(1.05).rotate(0.35).move_to([-1.85, 1.5, 0])
        pA = pill("SHOP: R194.71", MINT, 4.1, 1.05).move_to([-2.2, -2.55, 0])
        pB = pill("FEES: R5.29", CORAL, 3.7, 1.05, CREAM).move_to([2.3, -2.55, 0])
        s0 = fitw(label("a R200 debit-card tap, Yoco Core plan", CREAM, 0.34), 7.6).set_opacity(0.9).move_to([0, -3.45, 0])
        return h1, h2, gl, m, c, pA, pB, s0

    def start_hook(self, H, now):
        h1, h2, gl, m, c, pA, pB, s0 = H
        gl.w0 = gl.width; gl.c0 = gl.get_center()
        gl.add_updater(lambda g: g.scale_to_fit_width(g.w0 * (1 + 0.1 * math.sin(now() * 2.4))).move_to(g.c0))
        self.bob(h1, 0.03, 0.5); self.bob(h2, 0.035, 0.6)
        c.c0 = c.get_center()
        c.add_updater(lambda g: g.move_to(g.c0 + np.array([0.45, -0.12, 0]) * (0.5 + 0.5 * math.sin(now() * 2.2))))
        m.wv.add_updater(lambda g: g.set_stroke(opacity=0.35 + 0.65 * (0.5 + 0.5 * math.sin(now() * 4.4))))
        self.bob(m, 0.04, 0.45)
        self.bob(pA, 0.05, 0.6); self.bob(pB, 0.05, 0.75)

    def construct(self):
        random.seed(61)
        self.t = 0.0
        now, swap_ground, src, tracker_text = self.setup_world()

        def hover(m, amp=0.04, f=2.0):
            m.c0 = m.get_center()
            m.add_updater(lambda g: g.move_to(g.c0 + UP * amp * math.sin(now() * f)))

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        self.add(*H)
        self.start_hook(H, now)
        h1, h2, gl, mh, ch, pA, pB, s0 = H
        self.W(0.15)
        self.at(wt("hook", "194") - 0.2)
        self.P(Indicate(pA, scale_factor=1.12, color=GOLD_L), Flash(pA.get_center(), color=MINT, flash_radius=2.2, line_length=0.35), rt=0.5)
        self.at(wt("hook", "71") - 0.1)
        self.P(Indicate(pB, scale_factor=1.12, color=GOLD_L), rt=0.45)

        # ---------- FREE: free for you, not for the shop ----------
        self.at("free")
        self.out(*H, extra=[swap_ground(TEAL_T, TEAL_B)])
        fg = figure(PINK, 1.5).move_to([-2.2, 3.0, 0])
        cd = bank_card(0.5).rotate(0.2).move_to([-1.2, 2.6, 0])
        yl = bold("YOU", CREAM, 0.6).move_to([-2.2, 0.7, 0])
        self.P(FadeIn(fg, shift=UP * 0.4), FadeIn(cd, shift=LEFT * 0.3), FadeIn(yl), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(fg, 0.05, 0.6); self.bob(cd, 0.06, 0.9, 0.02)
        p0 = pill("R0 TO TAP", MINT, 3.6, 0.95).move_to([-2.2, -0.6, 0])
        self.at(wt("free", "free") - 0.25)
        self.P(FadeIn(p0, scale=1.3), Flash([-2.2, -0.6, 0], color=MINT, flash_radius=1.8, line_length=0.3), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(p0, 0.04, 0.7)
        sh = shop_front(0.78).move_to([2.2, 2.9, 0])
        self.at(wt("free", "shop") - 0.3)
        self.P(FadeIn(sh, shift=UP * 0.4, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(sh, 0.04, 0.5)
        p1 = pill("PAYS R5.29", CORAL, 3.6, 0.95, CREAM).move_to([2.2, -0.6, 0])
        self.at(wt("free", "isn't") - 0.2)
        self.P(FadeIn(p1, scale=1.3), Flash([2.2, -0.6, 0], color=CORAL, flash_radius=1.8, line_length=0.3), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(p1, 0.04, 0.8)
        s1 = src("Banks don't charge you to tap a card for a purchase; the shop pays the card fee.")
        self.P(FadeIn(s1), rt=0.2)

        # ---------- YOCO: Core plan 2.3% on a local debit card ----------
        self.at("yoco")
        self.out(fg, cd, yl, p0, sh, p1, s1, extra=[swap_ground(VIOLET_T, VIOLET_B)])
        lc = logo_card(os.path.join(HERE_IMG, "logo_yoco.png"), 4.6).move_to([0, 4.7, 0])
        self.P(FadeIn(lc, shift=DOWN * 0.4, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        hover(lc)
        mm = card_machine(0.72, "R200.00").move_to([-2.2, 0.2, 0])
        self.at(wt("yoco", "small") - 0.3)
        self.P(FadeIn(mm, shift=UP * 0.5, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(mm, 0.04, 0.5)
        mm.wv.add_updater(lambda g: g.set_stroke(opacity=0.35 + 0.65 * (0.5 + 0.5 * math.sin(now() * 4.4))))
        pv = ValueTracker(0)
        pc = tracker_text(pv, lambda v: f"{v:.1f}%", GOLD, 1.8, [1.75, 0.9, 0], 4.4)
        self.add(pc)
        self.at(wt("yoco", "2.3") - 0.3)
        self.P(pv.animate.set_value(2.3), rt=0.8, rate_func=rate_functions.ease_out_cubic)
        dl = VGroup(label("local debit card", CREAM, 0.36), label("+ VAT on top", GOLD_L, 0.36)).arrange(DOWN, buff=0.18).move_to([1.75, -0.8, 0])
        self.at(wt("yoco", "debit") - 0.25)
        self.P(FadeIn(dl, shift=UP * 0.2), rt=0.3)
        self.bob(dl, 0.03, 0.5)
        s2 = src("Yoco fees (read 2 Jan 2027): Core plan, in-person local debit, up to R50k a month: 2.30% excl. VAT")
        self.P(FadeIn(s2), rt=0.2)

        # ---------- FEE: R4.60, with VAT R5.29 ----------
        self.at("fee")
        pc.clear_updaters()
        self.out(lc, mm, pc, dl, s2, extra=[swap_ground(PLUM_T, PLUM_B)])
        cn = coin("R200", 1.2).move_to([0, 4.6, 0])
        self.P(FadeIn(cn, shift=DOWN * 0.6, scale=0.7), rt=0.35, rate_func=rate_functions.ease_out_back)
        cn.add_updater(lambda m, dt: m.rotate(0.12 * math.cos(now() * 2.0) * dt))
        x1 = label("x 2.3%", CREAM, 0.5).move_to([0, 2.85, 0])
        self.P(FadeIn(x1), rt=0.2)
        fv = ValueTracker(0)
        fc = tracker_text(fv, lambda v: money(v), CORAL, 1.7, [0, 1.3, 0], 6.0)
        self.at(wt("fee", "4") - 0.3)
        self.add(fc)
        self.P(fv.animate.set_value(4.60), rt=0.7, rate_func=rate_functions.ease_out_cubic)
        vp = pill("+ 15% VAT", CYAN, 3.6, 0.9).move_to([0, -0.2, 0])
        self.at(wt("fee", "VAT") - 0.3)
        self.P(FadeIn(vp, scale=1.3), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(vp, 0.04, 0.7)
        self.at(wt("fee", "5") - 0.2)
        self.P(fv.animate.set_value(5.29), fc.animate.set_color(GOLD), rt=0.6, rate_func=rate_functions.ease_out_cubic)
        kp = pill("SHOP KEEPS R194.71", MINT, 6.4, 0.95).move_to([0, -1.75, 0])
        self.P(FadeIn(kp, shift=UP * 0.3, scale=1.1), Flash([0, 1.3, 0], color=GOLD, flash_radius=2.2, line_length=0.3), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(kp, 0.04, 0.6)
        s3 = src("R200 x 2.30% = R4.60; + 15% VAT = R5.29; R200 - R5.29 = R194.71")
        self.P(FadeIn(s3), rt=0.2)

        # ---------- BANK: 88c of the R4.60 goes to your bank ----------
        self.at("bank")
        fc.clear_updaters()
        self.out(cn, x1, fc, vp, kp, s3, extra=[swap_ground(GREEN_T, GREEN_B)])
        bh = fitw(bold("WHERE THE R4.60 GOES", GOLD_L, 0.7), 7.6).move_to([0, 6.2, 0])
        BW = 7.6
        wA = BW * 0.88 / 4.60
        segA = RoundedRectangle(corner_radius=0.2, width=wA, height=1.1, stroke_width=0, fill_color=CYAN, fill_opacity=1)
        segB = RoundedRectangle(corner_radius=0.2, width=BW - wA - 0.08, height=1.1, stroke_width=0, fill_color=ORANGE, fill_opacity=1)
        bar = VGroup(segA, segB).arrange(RIGHT, buff=0.08).move_to([0, 4.5, 0])
        tA = bold("88c", NAVY, 0.55).move_to(segA)
        tB = bold("R3.72", NAVY, 0.6).move_to(segB)
        self.P(FadeIn(bh, shift=DOWN * 0.2), GrowFromEdge(bar, LEFT), rt=0.45)
        self.P(FadeIn(tA), FadeIn(tB), rt=0.2)
        self.bob(bh, 0.03, 0.5)
        bk = bank(CYAN, 0.8).move_to([-2.2, 0.6, 0])
        bl = bold("YOUR BANK", CREAM, 0.5).move_to([-2.2, -1.0, 0])
        self.at(wt("bank", "88") - 0.3)
        chip_ = VGroup(segA.copy(), tA.copy())
        self.add(chip_)
        self.P(chip_.animate.scale(1.2).move_to([-2.2, 2.95, 0]), FadeIn(bk, shift=UP * 0.4), FadeIn(bl), segA.animate.set_fill(opacity=0.25), tA.animate.set_opacity(0.3),
               rt=0.6, rate_func=rate_functions.ease_in_out_sine)
        self.P(Flash([-2.2, 2.95, 0], color=CYAN, flash_radius=1.5, line_length=0.3), rt=0.3)
        self.bob(chip_, 0.05, 0.9); self.bob(bk, 0.04, 0.5)

        # ---------- SARB: the Reserve Bank's debit rate 0.44% ----------
        self.at("sarb")
        lcs = logo_card(os.path.join(HERE_IMG, "logo_sarb_t.png"), 4.1).move_to([2.15, 0.75, 0])
        self.at(wt("sarb", "Reserve") - 0.3)
        self.P(FadeIn(lcs, shift=LEFT * 0.4, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        hover(lcs, 0.04, 1.8)
        r44 = bold("0.44%", GOLD, 1.0).move_to([2.1, -1.75, 0])
        self.at(wt("sarb", "0.44") - 0.3)
        self.P(FadeIn(r44, scale=1.4), Flash([2.1, -1.75, 0], color=GOLD, flash_radius=1.6, line_length=0.3), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(r44, 0.04, 0.7)
        s4 = src("SARB interchange, debit card present: 0.44% (R200 = 88c), table last updated 5 Feb 2026")
        self.P(FadeIn(s4), rt=0.2)

        # ---------- REST: machine company and partners, Visa or Mastercard ----------
        self.at("rest")
        self.out(chip_, bk, bl, lcs, r44, s4, extra=[segB.animate.set_fill(GOLD), tB.animate.scale(1.15)])
        mc = card_machine(0.5, "R200.00").move_to([-2.5, 1.7, 0])
        ml = VGroup(bold("MACHINE COMPANY", CREAM, 0.5), bold("+ PARTNERS", GOLD_L, 0.5)).arrange(DOWN, buff=0.15).move_to([1.2, 1.7, 0])
        fitw(ml, 5.0)
        self.at(wt("rest", "machine") - 0.35)
        self.P(FadeIn(mc, shift=UP * 0.3, scale=0.9), FadeIn(ml, shift=LEFT * 0.3), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(mc, 0.04, 0.6); self.bob(ml, 0.03, 0.5)
        mc.wv.add_updater(lambda g: g.set_stroke(opacity=0.35 + 0.65 * (0.5 + 0.5 * math.sin(now() * 4.4))))
        lv = logo_card(os.path.join(HERE_IMG, "logo_visa.png"), 3.6).move_to([-2.15, -1.1, 0])
        self.at(wt("rest", "Visa") - 0.3)
        self.P(FadeIn(lv, shift=UP * 0.3, scale=0.9), rt=0.3, rate_func=rate_functions.ease_out_back)
        hover(lv, 0.04, 2.1)
        lm = logo_card(os.path.join(HERE_IMG, "logo_mastercard_t.png"), 3.0).move_to([2.2, -1.1, 0])
        self.at(wt("rest", "Mastercard") - 0.3)
        self.P(FadeIn(lm, shift=UP * 0.3, scale=0.9), rt=0.3, rate_func=rate_functions.ease_out_back)
        hover(lm, 0.04, 1.7)
        s5 = src("R4.60 - R0.88 = R3.72 to the card-machine company and its partners, incl. the card network")
        self.P(FadeIn(s5), rt=0.2)

        # ---------- MONTH: R20,000 on cards = R529 a month ----------
        self.at("month")
        self.out(bh, bar, tA, tB, mc, ml, lv, lm, s5, extra=[swap_ground(MAG_T, MAG_B)])
        sh2 = shop_front(0.95).move_to([0, 3.9, 0])
        self.P(FadeIn(sh2, shift=UP * 0.5, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(sh2, 0.04, 0.5)
        sp = pill("R20 000 A MONTH ON CARDS", CYAN, 7.4, 0.9).move_to([0, 1.3, 0])
        self.at(wt("month", "20000") - 0.3)
        self.P(FadeIn(sp, scale=1.2), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(sp, 0.04, 0.6)
        mv = ValueTracker(0)
        mcn = tracker_text(mv, lambda v: money(v, False), CORAL, 1.7, [0, -0.25, 0], 6.0)
        self.at(wt("month", "529") - 0.4)
        self.add(mcn)
        self.P(mv.animate.set_value(529), rt=0.8, rate_func=rate_functions.ease_out_cubic)
        mlb = bold("IN FEES, EVERY MONTH", CREAM, 0.5).move_to([0, -1.7, 0])
        self.P(FadeIn(mlb, shift=UP * 0.2), rt=0.25)
        self.bob(mlb, 0.03, 0.6)
        s6 = src("R20,000 x 2.30% = R460 + 15% VAT = R529 (Yoco Core, local debit)")
        self.P(FadeIn(s6), rt=0.2)

        # ---------- YEAR: over R6,300 a year ----------
        self.at("year")
        mcn.clear_updaters()
        self.out(sp, mcn, mlb, s6, extra=[sh2.animate.scale(0.8).move_to([0, 4.4, 0])])
        pages = VGroup()
        for k, mo in enumerate("JFMAMJJASOND"):
            pg = VGroup(RoundedRectangle(corner_radius=0.12, width=1.05, height=1.05, stroke_width=0, fill_color=CREAM, fill_opacity=1),
                        RoundedRectangle(corner_radius=0.12, width=1.05, height=0.3, stroke_width=0, fill_color=CORAL, fill_opacity=1).shift(UP * 0.375),
                        bold(mo, NAVY, 0.4).shift(DOWN * 0.1))
            pages.add(pg)
        pages.arrange_in_grid(rows=2, cols=6, buff=0.22).move_to([0, 1.5, 0])
        self.P(LaggedStart(*[FadeIn(p_, shift=DOWN * 0.3, scale=0.7) for p_ in pages], lag_ratio=0.07), rt=0.9)
        for k, p_ in enumerate(pages):
            p_.c0 = p_.get_center(); p_.k = k
            p_.add_updater(lambda g: g.move_to(g.c0 + UP * 0.05 * math.sin(now() * 2.6 + g.k * 0.5)))
        yv = ValueTracker(529)
        yc = tracker_text(yv, lambda v: "OVER " + money(v, False) if v > 6299 else money(v, False), GOLD, 1.3, [0, -0.6, 0], 7.6)
        self.add(yc)
        self.at(wt("year", "6300") - 0.45)
        self.P(yv.animate.set_value(6300), rt=0.8, rate_func=rate_functions.ease_out_cubic)
        ay = bold("A YEAR", CREAM, 0.6).move_to([0, -1.9, 0])
        self.P(FadeIn(ay, scale=1.2), Flash([0, -0.6, 0], color=GOLD, flash_radius=2.6, line_length=0.35), rt=0.3)
        self.bob(ay, 0.03, 0.6)
        s7 = src("R529 x 12 = R6,348 a year")
        self.P(FadeIn(s7), rt=0.2)

        # ---------- OTHER: other machines, other rates; no tap is free ----------
        self.at("other")
        yc.clear_updaters()
        self.out(sh2, pages, yc, ay, s7, extra=[swap_ground(NAVY_T, NAVY_B)])
        ms = VGroup(card_machine(0.55, "?%", MINT), card_machine(0.55, "?%", PINK, body="#1F3A8A"), card_machine(0.55, "?%", GOLD, body="#5A1A78")).arrange(RIGHT, buff=0.55).move_to([0, 3.0, 0])
        self.P(LaggedStart(*[FadeIn(m_, shift=UP * 0.4, scale=0.9) for m_ in ms], lag_ratio=0.2), rt=0.6)
        for k, m_ in enumerate(ms):
            self.bob(m_, 0.06, 0.5 + 0.15 * k)
            m_.wv.add_updater(lambda g, k=k: g.set_stroke(opacity=0.35 + 0.65 * (0.5 + 0.5 * math.sin(now() * 4.0 + k))))
        dr = fitw(label("different machines, different rates", CREAM, 0.42), 7.6).move_to([0, 0.5, 0])
        self.at(wt("other", "different") - 0.2)
        self.P(FadeIn(dr, shift=UP * 0.2), rt=0.3)
        st_ = stamp("NO TAP IS FREE", CORAL, 7.2, 1.6).move_to([0, -1.2, 0]).rotate(0.05)
        self.at(wt("other", "no") - 0.3)
        self.P(FadeIn(st_, scale=1.5), Flash([0, -1.2, 0], color=CORAL, flash_radius=3.0, line_length=0.4), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(st_, 0.04, 0.7, 0.01)
        sf = bold("FOR THE SHOP", GOLD_L, 0.5).move_to([0, -2.55, 0])
        self.P(FadeIn(sf), rt=0.2)
        self.bob(sf, 0.03, 0.5)

        # ---------- GUIDE: the full story on the channel ----------
        self.at("guide")
        self.out(ms, dr, st_, sf, extra=[swap_ground(PLUM_T, PLUM_B)])
        gp = pill("FULL STORY ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 6.1, 0])
        bb = story_book(1.25).move_to([0, 2.8, 0])
        disc_ = src("Rates differ by provider and plan. General information, not financial advice.")
        self.P(FadeIn(gp, scale=1.2), FadeIn(bb, shift=UP * 0.6, scale=0.9), FadeIn(disc_), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(gp, 0.04, 0.6); self.bob(bb, 0.06, 0.5, 0.015)
        chips = VGroup(*[pill(t_, col, 2.6, 0.8) for t_, col in (("ONE TAP", CYAN), ("STOP BY STOP", MINT), ("SLOW MOTION", CORAL))]).arrange(RIGHT, buff=0.2)
        fitw(chips, 8.4).move_to([0, -0.8, 0])
        self.at(wt("guide", "stop") - 0.3)
        self.P(LaggedStart(*[FadeIn(c_, shift=UP * 0.4) for c_ in chips], lag_ratio=0.3), rt=0.7)
        for k, c_ in enumerate(chips):
            c_.c0 = c_.get_center(); c_.k = k
            c_.add_updater(lambda m, k=k: m.move_to(m.c0 + UP * 0.07 * math.sin(now() * 2.4 + m.k * 1.3)))

        # ---------- LOOP ----------
        self.at("loop")
        old = Group(gp, bb, disc_, chips)
        for m in old.get_family():
            m.clear_updaters()
        H = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in self.grounds], *[FadeIn(m, scale=0.9) for m in H], rt=0.45)
        self.remove(*old.get_family(), *self.grounds)
        self.start_hook(H, now)
        self.at(END - 0.02)
