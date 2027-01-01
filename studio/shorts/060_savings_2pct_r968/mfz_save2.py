"""Short 060: Same R1,000 saved: R968 or R1,012 of buying power a year later. From main24 (Inflation in South Africa: why bread went
from R2.95 to R19.69) and main17: Stats SA CPI 5.4% (Nov 2026); Capitec access-anytime savings 2.00% vs 32-day notice 6.45% (R0-R24,999,
NACM, effective 3 Jul 2026). R1,000 at 2% -> R1,020.18, real R967.92; at 6.45% -> R1,066.44, real R1,011.80. New in this Short: rate-banded
savings jars (one with a padlock), shopping basket with a growing +5.4% price tag, year-later calendar, rate-minus-inflation equation,
bread-story book; floating price-tag texture."""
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
        # texture new to this Short: small price tags floating up, slowly swinging, at three depths
        cs = VGroup()
        for i in range(16):
            depth = random.choice([0.5, 0.8, 1.2])
            col = random.choice([GOLD, GOLD_L, CYAN, MINT, PINK])
            tag = Polygon([-0.5, 0.25, 0], [0.3, 0.25, 0], [0.55, 0, 0], [0.3, -0.25, 0], [-0.5, -0.25, 0], stroke_width=0,
                          fill_color=col, fill_opacity=1).round_corners(0.06)
            hole = Circle(radius=0.06, stroke_width=0, fill_color=NAVY_B, fill_opacity=1).move_to([0.3, 0, 0])
            c = VGroup(tag, hole).scale(0.75 * depth).rotate(random.uniform(-0.6, 0.6))
            c.set_opacity(0.08 + 0.10 * depth)
            c.x0, c.y0, c.v, c.f = random.uniform(-4.4, 4.4), random.uniform(-8.0, 8.0), 0.13 * depth + 0.05, random.uniform(0.4, 0.9)
            c.a = 0.0
            def upd(m, dt):
                a = 0.25 * math.sin(now() * m.f + m.y0)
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


def coin_grid(n_red=26, r=0.22, gap=0.56):
    g = VGroup()
    for k in range(100):
        row, col = divmod(k, 10)
        red = k < n_red
        c = VGroup(Circle(radius=r, stroke_width=0, fill_color=CORAL_D if red else MINT_D, fill_opacity=1).shift(DOWN * 0.04),
                   Circle(radius=r, stroke_width=0, fill_color=CORAL if red else MINT, fill_opacity=1),
                   Circle(radius=r * 0.6, stroke_width=3, color=CREAM, stroke_opacity=0.55))
        c.move_to([(col - 4.5) * gap, (4.5 - row) * gap, 0])
        c.red = red
        g.add(c)
    return g


def briefcase(s=1.0, col=ORANGE):
    handle = RoundedRectangle(corner_radius=0.18 * s, width=1.2 * s, height=0.7 * s, stroke_width=16 * s, color=ORANGE_D).move_to([0, 1.15 * s, 0])
    body = RoundedRectangle(corner_radius=0.3 * s, width=3.0 * s, height=2.1 * s, stroke_width=0, fill_color=col, fill_opacity=1)
    band = Rectangle(width=3.0 * s, height=0.22 * s, stroke_width=0, fill_color=ORANGE_D, fill_opacity=1).move_to([0, 0.25 * s, 0])
    clasp = RoundedRectangle(corner_radius=0.06 * s, width=0.5 * s, height=0.4 * s, stroke_width=0, fill_color=GOLD_L, fill_opacity=1).move_to([0, 0.25 * s, 0])
    return VGroup(handle, body, band, clasp)


def laptop(s=1.0, txt1="CLIENT PAID", txt2="R1 000", scol=CYAN_D):
    lid = RoundedRectangle(corner_radius=0.2 * s, width=3.2 * s, height=2.1 * s, stroke_width=0, fill_color="#2B2F6B", fill_opacity=1)
    scr = RoundedRectangle(corner_radius=0.12 * s, width=2.85 * s, height=1.75 * s, stroke_width=0, fill_color=scol, fill_opacity=1)
    t1 = fitw(label(txt1, CREAM, 0.3 * s), 2.5 * s).move_to([0, 0.35 * s, 0])
    t2 = fitw(bold(txt2, GOLD_L, 0.62 * s), 2.5 * s).move_to([0, -0.3 * s, 0])
    base = Polygon([-1.85 * s, -1.05 * s, 0], [1.85 * s, -1.05 * s, 0], [2.1 * s, -1.4 * s, 0], [-2.1 * s, -1.4 * s, 0],
                   stroke_width=0, fill_color="#C9C1E0", fill_opacity=1).round_corners(0.06 * s)
    g = VGroup(base, lid, scr, t1, t2)
    g.scr = scr
    return g


def figure(col=PINK, s=1.0):
    body = RoundedRectangle(corner_radius=0.45 * s, width=0.95 * s, height=1.15 * s, stroke_width=0, fill_color=col, fill_opacity=1).move_to([0, 0.58 * s, 0])
    head = Circle(radius=0.36 * s, stroke_width=0, fill_color="#F2B58C", fill_opacity=1).move_to([0, 1.55 * s, 0])
    hair = Arc(radius=0.36 * s, start_angle=0.15, angle=PI - 0.3, stroke_width=0, fill_color="#3A2418", fill_opacity=1).move_to([0, 1.76 * s, 0])
    return VGroup(body, head, hair)


def envelope(s=1.0, txt="TAX BILL"):
    b = RoundedRectangle(corner_radius=0.2 * s, width=3.6 * s, height=2.3 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
    flap = Polygon([-1.8 * s, 1.15 * s, 0], [1.8 * s, 1.15 * s, 0], [0, -0.1 * s, 0], stroke_width=0, fill_color="#E9DDC4", fill_opacity=1).round_corners(0.08 * s)
    seal = Circle(radius=0.3 * s, stroke_width=0, fill_color=CORAL, fill_opacity=1).move_to([0, -0.1 * s, 0])
    t = bold(txt, NAVY, 0.4 * s).move_to([0, -0.75 * s, 0])
    return VGroup(b, flap, seal, t)


def flag_pin(txt, col, s=1.0):
    pole = Line([0, 0, 0], [0, 1.9 * s, 0], stroke_width=8 * s, color=CREAM)
    fl = Polygon([0, 1.9 * s, 0], [1.7 * s, 1.55 * s, 0], [0, 1.2 * s, 0], stroke_width=0, fill_color=col, fill_opacity=1).round_corners(0.05 * s)
    t = bold(txt, NAVY, 0.32 * s).move_to([0.62 * s, 1.55 * s, 0])
    dot = Circle(radius=0.16 * s, stroke_width=0, fill_color=col, fill_opacity=1)
    return VGroup(pole, fl, t, dot)


def phone(s=1.0):
    body = RoundedRectangle(corner_radius=0.4 * s, width=2.7 * s, height=5.0 * s, stroke_width=0, fill_color="#1B1F4F", fill_opacity=1)
    scr = RoundedRectangle(corner_radius=0.3 * s, width=2.4 * s, height=4.6 * s, stroke_width=0, fill_color="#2E5BD8", fill_opacity=1)
    notch = RoundedRectangle(corner_radius=0.08 * s, width=0.8 * s, height=0.16 * s, stroke_width=0, fill_color="#1B1F4F", fill_opacity=1).move_to([0, 2.15 * s, 0])
    return VGroup(body, scr, notch)


def book(s=1.0):
    back = RoundedRectangle(corner_radius=0.2 * s, width=4.4 * s, height=3.3 * s, stroke_width=0, fill_color=GOLD_D, fill_opacity=1).shift(RIGHT * 0.12 * s + DOWN * 0.12 * s)
    pages = RoundedRectangle(corner_radius=0.18 * s, width=4.3 * s, height=3.2 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1).shift(RIGHT * 0.06 * s + DOWN * 0.06 * s)
    cover = RoundedRectangle(corner_radius=0.2 * s, width=4.3 * s, height=3.2 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1)
    spine = Rectangle(width=0.3 * s, height=3.2 * s, stroke_width=0, fill_color=GOLD_D, fill_opacity=1).align_to(cover, LEFT)
    t = VGroup(bold("PROVISIONAL TAX", NAVY, 0.42 * s), bold("FOR SIDE HUSTLES", PLUM_B, 0.42 * s), label("Money From Zero guide", NAVY, 0.26 * s)).arrange(DOWN, buff=0.16 * s)
    fitw(t, 3.6 * s).move_to(cover.get_center() + RIGHT * 0.12 * s)
    return VGroup(back, pages, cover, spine, t)




def basket(s=1.0, col=ORANGE):
    handle = Arc(radius=1.05 * s, start_angle=0.15, angle=PI - 0.3, stroke_width=18 * s, color=ORANGE_D).move_to([0, 0.95 * s, 0])
    body = Polygon([-1.7 * s, 0.35 * s, 0], [1.7 * s, 0.35 * s, 0], [1.35 * s, -1.25 * s, 0], [-1.35 * s, -1.25 * s, 0],
                   stroke_width=0, fill_color=col, fill_opacity=1).round_corners(0.15 * s)
    rim = RoundedRectangle(corner_radius=0.12 * s, width=3.7 * s, height=0.35 * s, stroke_width=0, fill_color=ORANGE_D, fill_opacity=1).move_to([0, 0.38 * s, 0])
    slats = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=0.16 * s, height=1.1 * s, stroke_width=0, fill_color=ORANGE_D,
                                      fill_opacity=0.7).move_to([x * s, -0.45 * s, 0]) for x in (-0.9, -0.3, 0.3, 0.9)])
    # goods peeking out: a loaf, a milk carton, an apple
    loaf = VGroup(RoundedRectangle(corner_radius=0.35 * s, width=1.3 * s, height=0.75 * s, stroke_width=0, fill_color="#E0A050", fill_opacity=1),
                  RoundedRectangle(corner_radius=0.3 * s, width=1.1 * s, height=0.35 * s, stroke_width=0, fill_color="#F2C27A", fill_opacity=1).shift(UP * 0.12 * s)).move_to([-0.85 * s, 0.75 * s, 0])
    milk = VGroup(RoundedRectangle(corner_radius=0.08 * s, width=0.7 * s, height=1.2 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1),
                  RoundedRectangle(corner_radius=0.05 * s, width=0.7 * s, height=0.3 * s, stroke_width=0, fill_color=CYAN_D, fill_opacity=1).shift(DOWN * 0.15 * s)).move_to([0.15 * s, 0.95 * s, 0])
    apple = VGroup(Circle(radius=0.36 * s, stroke_width=0, fill_color=CORAL, fill_opacity=1),
                   Ellipse(width=0.25 * s, height=0.12 * s, stroke_width=0, fill_color=MINT, fill_opacity=1).move_to([0.1 * s, 0.4 * s, 0])).move_to([0.95 * s, 0.7 * s, 0])
    return VGroup(handle, loaf, milk, apple, body, rim, slats)


def price_tag(txt, s=1.0, col=GOLD, tc=NAVY):
    tag = Polygon([-1.3 * s, 0.55 * s, 0], [0.9 * s, 0.55 * s, 0], [1.45 * s, 0, 0], [0.9 * s, -0.55 * s, 0], [-1.3 * s, -0.55 * s, 0],
                  stroke_width=0, fill_color=col, fill_opacity=1).round_corners(0.12 * s)
    hole = Circle(radius=0.12 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([0.9 * s, 0, 0])
    t = fitw(bold(txt, tc, 0.6 * s), 1.9 * s).move_to([-0.25 * s, 0, 0])
    return VGroup(tag, hole, t)


def sjar(rate, col, dark, s=1.0, lock=False):
    """Savings jar with a rate band; lock=True adds a small padlock (notice account)."""
    j = jar(col, s)
    band = RoundedRectangle(corner_radius=0.2 * s, width=2.2 * s, height=0.75 * s, stroke_width=0, fill_color=dark, fill_opacity=1).move_to(j.get_center() + DOWN * 0.55 * s)
    t = fitw(bold(rate, CREAM, 0.5 * s), 2.0 * s).move_to(band)
    g = VGroup(j, band, t)
    if lock:
        g.add(padlock(GOLD, 0.42 * s).move_to(j.get_top() + UP * 0.35 * s + RIGHT * 0.9 * s))
    return g


def loaf_book(s=1.0):
    back = RoundedRectangle(corner_radius=0.2 * s, width=4.6 * s, height=3.3 * s, stroke_width=0, fill_color=GOLD_D, fill_opacity=1).shift(RIGHT * 0.12 * s + DOWN * 0.12 * s)
    pages = RoundedRectangle(corner_radius=0.18 * s, width=4.5 * s, height=3.2 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1).shift(RIGHT * 0.06 * s + DOWN * 0.06 * s)
    cover = RoundedRectangle(corner_radius=0.2 * s, width=4.5 * s, height=3.2 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1)
    spine = Rectangle(width=0.3 * s, height=3.2 * s, stroke_width=0, fill_color=GOLD_D, fill_opacity=1).align_to(cover, LEFT)
    t = VGroup(bold("WHY BREAD COSTS", NAVY, 0.42 * s), bold("R19.69", PLUM_B, 0.6 * s), label("Money From Zero story", NAVY, 0.26 * s)).arrange(DOWN, buff=0.14 * s)
    fitw(t, 3.8 * s).move_to(cover.get_center() + RIGHT * 0.12 * s)
    return VGroup(back, pages, cover, spine, t)


class MFZ_SAVE2(MFZ_BASE):
    def hook_layout(self):
        h1 = fitw(bold("SAME R1 000 SAVED", GOLD, 1.0), 7.8).move_to([0, 5.9, 0])
        h2 = fitw(bold("R968 OR R1 012?", CREAM, 1.15), 7.8).move_to([0, 4.6, 0])
        glA = glow([-2.1, 0.9, 0], 2.4, CORAL, peak=0.28)
        glB = glow([2.1, 0.9, 0], 2.4, MINT, peak=0.28)
        jA = sjar("2%", CORAL, CORAL_D, 0.95).move_to([-2.1, 1.0, 0])
        jB = sjar("6.45%", MINT, MINT_D, 0.95, lock=True).move_to([2.1, 1.0, 0])
        cA = pill("R968", CORAL, 3.4, 1.0, CREAM).move_to([-2.1, -1.55, 0])
        cB = pill("R1 012", MINT, 3.4, 1.0).move_to([2.1, -1.55, 0])
        sub = fitw(label("what it buys after one year", CREAM, 0.42), 7.2).move_to([0, -2.75, 0])
        return h1, h2, glA, glB, jA, jB, cA, cB, sub

    def start_hook(self, H, now):
        h1, h2, glA, glB, jA, jB, cA, cB, sub = H
        for g, ph in ((glA, 0), (glB, 1.6)):
            g.w0 = g.width; g.ph = ph
            g.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.1 * math.sin(now() * 2.2 + m.ph))))
        self.bob(h1, 0.03, 0.5); self.bob(h2, 0.035, 0.6)
        # the 2% jar slowly shrinks and grows back (buying power), the 6.45% jar bobs up
        jA.w0 = jA.width; jA.c0 = jA.get_center()
        jA.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (0.94 + 0.05 * math.cos(now() * 1.8))).move_to(m.c0))
        jB.c0 = jB.get_center()
        jB.add_updater(lambda m: m.move_to(m.c0 + UP * 0.12 * abs(math.sin(now() * 1.6))))
        self.bob(cA, 0.05, 0.6); self.bob(cB, 0.05, 0.75); self.bob(sub, 0.02, 0.4)

    def construct(self):
        random.seed(60)
        self.t = 0.0
        now, swap_ground, src, tracker_text = self.setup_world()

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        self.add(*H)
        self.start_hook(H, now)
        h1, h2, glA, glB, jA, jB, cA, cB, sub = H
        self.W(0.15)
        self.at(wt("hook", "shrinking") - 0.1)
        self.P(Indicate(cA, scale_factor=1.12, color=GOLD_L), Flash(cA.get_center(), color=CORAL, flash_radius=2.0, line_length=0.35), rt=0.5)

        # ---------- PRICES: Stats SA, basket price tag +5.4% ----------
        self.at("prices")
        self.out(*H, extra=[swap_ground(TEAL_T, TEAL_B)])
        lc = logo_card(os.path.join(HERE_IMG, "statssa.png"), 6.8).move_to([0, 4.7, 0])
        self.P(FadeIn(lc, shift=DOWN * 0.4, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        lc.c0 = lc.get_center()
        lc.add_updater(lambda m: m.move_to(m.c0 + UP * 0.04 * math.sin(now() * 2.2)))
        bk = basket(1.15).move_to([0, 0.6, 0])
        self.at(wt("prices", "prices") - 0.3)
        self.P(FadeIn(bk, shift=UP * 0.5, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(bk, 0.05, 0.55, 0.01)
        pv = ValueTracker(0)
        ptag = always_redraw(lambda: price_tag(f"+{pv.get_value():.1f}%", 1.25, CORAL, CREAM).move_to([1.4, -2.35, 0]).rotate(-0.08))
        self.add(ptag)
        self.at(wt("prices", "5.4") - 0.3)
        self.P(pv.animate.set_value(5.4), rt=0.9, rate_func=rate_functions.ease_out_cubic)
        s1 = src("Stats SA: CPI inflation 5.4% in the year to November 2026")
        self.P(FadeIn(s1), Flash([1.2, -2.35, 0], color=CORAL, flash_radius=1.9, line_length=0.3), rt=0.3)

        # ---------- SAVE: Capitec, R1,000 coin into the 2% jar ----------
        self.at("save")
        ptag.clear_updaters()
        self.out(lc, bk, ptag, s1, extra=[swap_ground(NAVY_T, NAVY_B)])
        coin1 = coin("R1 000", 1.15).move_to([0, 5.2, 0])
        self.P(FadeIn(coin1, shift=DOWN * 0.6, scale=0.7), rt=0.35, rate_func=rate_functions.ease_out_back)
        coin1.add_updater(lambda m, dt: m.rotate(0.1 * math.cos(now() * 2.0) * dt))
        lc2 = logo_card(os.path.join(HERE_IMG, "capitec.png"), 3.6).move_to([-2.3, 1.2, 0])
        self.at(wt("save", "Capitec") - 0.3)
        self.P(FadeIn(lc2, shift=RIGHT * 0.4, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        lc2.c0 = lc2.get_center()
        lc2.add_updater(lambda m: m.move_to(m.c0 + UP * 0.04 * math.sin(now() * 2.0)))
        j1 = sjar("2%", CORAL, CORAL_D, 1.15).move_to([1.9, 0.6, 0])
        jl = label("savings account", CREAM, 0.38).move_to([1.9, -1.55, 0])
        self.P(FadeIn(j1, shift=UP * 0.4, scale=0.9), FadeIn(jl), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(j1, 0.04, 0.5, 0.008)
        self.at(wt("save", "2") - 0.2)
        coin1.clear_updaters()
        self.P(coin1.animate.scale(0.55).move_to(j1.get_center() + UP * 0.5), rt=0.5, rate_func=rate_functions.ease_in_out_sine)
        self.P(Flash(j1.get_center(), color=GOLD, flash_radius=1.6, line_length=0.3), rt=0.3)
        self.bob(coin1, 0.05, 0.9)
        s2 = src("Capitec savings, R0-R24,999: 2.00% a year (rates effective 3 July 2026)")
        self.P(FadeIn(s2), rt=0.2)

        # ---------- LATER: one year later, R1,000 -> R1,020 ----------
        self.at("later")
        self.out(lc2, jl, s2, extra=[])
        cp = cal_page("1 YEAR", "LATER", 1.0, VIOLET).move_to([-2.2, 4.0, 0])
        self.P(FadeIn(cp, shift=DOWN * 0.4), j1.animate.move_to([1.9, 2.6, 0]), coin1.animate.move_to([1.9, 3.1, 0]),
               rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(cp, 0.05, 0.6, 0.01)
        v1 = ValueTracker(1000)
        big = tracker_text(v1, lambda v: f"R{int(round(v)):,}".replace(",", " "), GOLD, 1.6, [0, -1.0, 0], 7.0)
        self.add(big)
        self.at(wt("later", "1020") - 0.35)
        self.P(v1.animate.set_value(1020), rt=0.8, rate_func=rate_functions.ease_out_cubic)
        up_ = pill("+R20 INTEREST", MINT, 4.6, 0.85).move_to([0, -2.6, 0])
        self.P(FadeIn(up_, shift=UP * 0.3, scale=1.15), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(up_, 0.04, 0.6)

        # ---------- BUYS: but it buys only R968 of today's basket ----------
        self.at("buys")
        big.clear_updaters()
        self.out(cp, j1, coin1, up_, big, extra=[swap_ground(PLUM_T, PLUM_B)])
        bh = fitw(bold("IN TODAY'S PRICES, IT BUYS...", GOLD_L, 0.6), 7.8).move_to([0, 6.2, 0])
        bk2 = basket(1.05).move_to([0, 3.0, 0])
        self.P(FadeIn(bh, shift=DOWN * 0.2), FadeIn(bk2, scale=0.9), rt=0.35)
        self.bob(bh, 0.03, 0.5)
        bk2.w0 = bk2.width; bk2.c0 = bk2.get_center()
        v2 = ValueTracker(1020)
        big2 = tracker_text(v2, lambda v: f"R{int(round(v)):,}".replace(",", " "), CORAL, 1.9, [0, -0.6, 0], 7.0)
        self.add(big2)
        self.at(wt("buys", "968") - 0.4)
        self.P(v2.animate.set_value(968), bk2.animate.scale(0.9), rt=1.0, rate_func=rate_functions.ease_in_out_cubic)
        self.bob(bk2, 0.05, 0.6)
        s3 = src("R1,020.18 / 1.054 = R967.92 (interest monthly; prices up 5.4% a year)")
        self.P(FadeIn(s3), Flash([0, -0.6, 0], color=CORAL, flash_radius=2.4, line_length=0.35), rt=0.3)

        # ---------- LOST: earned R20, lost about 3% ----------
        self.at("lost")
        big2.clear_updaters()
        self.out(bh, bk2, big2, s3, extra=[swap_ground(MAG_T, MAG_B)])
        e1 = pill("EARNED +R20", MINT, 5.6, 1.1).move_to([0, 4.4, 0])
        self.P(FadeIn(e1, shift=DOWN * 0.3, scale=1.1), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(e1, 0.04, 0.6)
        arrow = Arrow([0, 2.9, 0], [0, 0.9, 0], buff=0, stroke_width=18, color=CORAL, max_tip_length_to_length_ratio=0.35)
        st = stamp("LOST ABOUT 3%", CORAL, 7.0, 1.7).move_to([0, -0.5, 0]).rotate(0.06)
        self.at(wt("lost", "lost") - 0.35)
        self.P(GrowArrow(arrow), FadeIn(st, scale=1.5), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(st, 0.04, 0.7, 0.01)
        arrow.c0 = arrow.get_center()
        arrow.add_updater(lambda m: m.move_to(m.c0 + DOWN * 0.1 * abs(math.sin(now() * 3.0))))
        bp = label("of your buying power", CREAM, 0.42).move_to([0, -2.0, 0])
        self.P(FadeIn(bp), rt=0.25)

        # ---------- SAME: same R1,000, same bank, 32-day notice at 6.45% ----------
        self.at("same")
        self.out(e1, arrow, st, bp, extra=[swap_ground(GREEN_T, GREEN_B)])
        coin2 = coin("R1 000", 1.15).move_to([0, 5.2, 0])
        self.P(FadeIn(coin2, shift=DOWN * 0.6, scale=0.7), rt=0.35, rate_func=rate_functions.ease_out_back)
        coin2.add_updater(lambda m, dt: m.rotate(0.1 * math.cos(now() * 2.0) * dt))
        lc3 = logo_card(os.path.join(HERE_IMG, "capitec.png"), 3.2).move_to([-2.4, 1.6, 0])
        sb = label("same bank", CREAM, 0.38).move_to([-2.4, -0.1, 0])
        self.at(wt("same", "bank") - 0.35)
        self.P(FadeIn(lc3, shift=RIGHT * 0.4, scale=0.9), FadeIn(sb), rt=0.35, rate_func=rate_functions.ease_out_back)
        lc3.c0 = lc3.get_center()
        lc3.add_updater(lambda m: m.move_to(m.c0 + UP * 0.04 * math.sin(now() * 2.0)))
        j2 = sjar("6.45%", MINT, MINT_D, 1.15, lock=True).move_to([1.9, 0.6, 0])
        nl = label("32-day notice", CREAM, 0.38).move_to([1.9, -1.55, 0])
        self.at(wt("same", "32-day") - 0.3)
        self.P(FadeIn(j2, shift=UP * 0.4, scale=0.9), FadeIn(nl), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(j2, 0.04, 0.5, 0.008)
        self.at(wt("same", "6.45") - 0.3)
        coin2.clear_updaters()
        self.P(coin2.animate.scale(0.55).move_to(j2.get_center() + UP * 0.5), Indicate(j2[2], scale_factor=1.3, color=GOLD_L), rt=0.5)
        self.bob(coin2, 0.05, 0.9)
        s4 = src("Capitec 32-day notice, R0-R24,999: 6.45% a year (effective 3 July 2026)")
        self.P(FadeIn(s4), rt=0.2)

        # ---------- NOTICE: R1,066, buys R1,012, ahead ----------
        self.at("notice")
        self.out(lc3, sb, nl, s4)
        self.P(j2.animate.move_to([1.9, 3.4, 0]), coin2.animate.move_to([1.9, 3.9, 0]), rt=0.35)
        cp2 = cal_page("1 YEAR", "LATER", 0.9, VIOLET).move_to([-2.2, 4.1, 0])
        self.P(FadeIn(cp2, shift=DOWN * 0.4), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(cp2, 0.05, 0.6, 0.01)
        v3 = ValueTracker(1000)
        big3 = tracker_text(v3, lambda v: f"R{int(round(v)):,}".replace(",", " "), GOLD, 1.5, [0, 0.4, 0], 7.0)
        self.add(big3)
        self.at(wt("notice", "1066") - 0.35)
        self.P(v3.animate.set_value(1066), rt=0.8, rate_func=rate_functions.ease_out_cubic)
        v4 = ValueTracker(1066)
        big4 = tracker_text(v4, lambda v: f"BUYS R{int(round(v)):,}".replace(",", " "), MINT, 1.2, [0, -1.35, 0], 7.4)
        self.at(wt("notice", "1012") - 0.4)
        self.add(big4)
        self.P(v4.animate.set_value(1012), rt=0.8, rate_func=rate_functions.ease_in_out_cubic)
        ah = stamp("AHEAD", MINT, 4.0, 1.3).move_to([0, -3.0, 0]).rotate(-0.06)
        self.at(wt("notice", "ahead") - 0.35)
        self.P(FadeIn(ah, scale=1.5), Flash([0, -3.0, 0], color=MINT, flash_radius=2.2, line_length=0.3), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(ah, 0.04, 0.7, 0.01)

        # ---------- DIFF: side by side, the only difference is 32 days ----------
        self.at("diff")
        big3.clear_updaters(); big4.clear_updaters()
        self.out(j2, coin2, cp2, big3, big4, ah, extra=[swap_ground(VIOLET_T, VIOLET_B)])
        dh = fitw(bold("THE ONLY DIFFERENCE", GOLD_L, 0.65), 7.6).move_to([0, 6.2, 0])
        jA2 = sjar("2%", CORAL, CORAL_D, 0.9).move_to([-2.1, 3.3, 0])
        jB2 = sjar("6.45%", MINT, MINT_D, 0.9, lock=True).move_to([2.1, 3.3, 0])
        la = label("take it out any time", CREAM, 0.32).move_to([-2.1, 1.35, 0])
        lb = label("give notice first", CREAM, 0.32).move_to([2.1, 1.35, 0])
        self.P(FadeIn(dh, shift=DOWN * 0.2), FadeIn(jA2, shift=RIGHT * 0.4), FadeIn(jB2, shift=LEFT * 0.4), FadeIn(la), FadeIn(lb), rt=0.4,
               rate_func=rate_functions.ease_out_back)
        self.bob(dh, 0.03, 0.5); self.bob(jA2, 0.05, 0.5); self.bob(jB2, 0.05, 0.6)
        ck = clock_icon(CORAL, 1.1).move_to([-2.7, -1.4, 0])
        dd = fitw(bold("32 DAYS", GOLD, 1.2), 4.6).move_to([1.0, -1.4, 0])
        self.at(wt("diff", "32") - 0.3)
        self.P(FadeIn(ck, scale=0.6), FadeIn(dd, shift=LEFT * 0.3), rt=0.35, rate_func=rate_functions.ease_out_back)
        ck.hand.add_updater(lambda m, dt: m.rotate(-2.5 * dt, about_point=ck[0].get_center()))
        self.bob(dd, 0.04, 0.6)
        nt = fitw(label("not for money you may need tomorrow", CREAM, 0.34), 7.6).move_to([0, -3.0, 0])
        self.at(wt("diff", "before") - 0.2)
        self.P(FadeIn(nt), rt=0.3)

        # ---------- RULE: rate minus inflation ----------
        self.at("rule")
        ck.hand.clear_updaters()
        self.out(dh, jA2, jB2, la, lb, ck, dd, nt, extra=[swap_ground(NAVY_T, NAVY_B)])
        rh = fitw(bold("CHECK ONE NUMBER", GOLD, 0.7), 7.6).move_to([0, 6.2, 0])
        eq = VGroup(pill("YOUR RATE", CYAN, 3.4, 1.0), RoundedRectangle(corner_radius=0.06, width=0.55, height=0.16, stroke_width=0, fill_color=CREAM, fill_opacity=1), pill("INFLATION", CORAL, 3.4, 1.0, CREAM)).arrange(RIGHT, buff=0.25)
        fitw(eq, 8.2).move_to([0, 4.4, 0])
        self.P(FadeIn(rh, shift=DOWN * 0.2), rt=0.25)
        self.bob(rh, 0.03, 0.5)
        self.at(wt("rule", "interest") - 0.2)
        self.P(LaggedStart(*[FadeIn(e_, shift=UP * 0.3) for e_ in eq], lag_ratio=0.25), rt=0.6)
        self.bob(eq, 0.03, 0.55)
        rowA = VGroup(bold("2% - 5.4%", CREAM, 0.85), bold("BELOW 0", CORAL, 0.85)).arrange(RIGHT, buff=0.6).move_to([0, 2.0, 0])
        rowB = VGroup(bold("6.45% - 5.4%", CREAM, 0.85), bold("ABOVE 0", MINT, 0.85)).arrange(RIGHT, buff=0.6).move_to([0, 0.6, 0])
        fitw(rowA, 7.8); fitw(rowB, 7.8)
        self.at(wt("rule", "Below") - 0.3)
        self.P(FadeIn(rowA, shift=RIGHT * 0.4), FadeIn(rowB, shift=RIGHT * 0.4), rt=0.4)
        self.bob(rowA, 0.03, 0.6); self.bob(rowB, 0.03, 0.7)
        sj = sjar("2%", CORAL, CORAL_D, 0.85).move_to([0, -2.4, 0])
        sst = stamp("SHRINKING", CORAL, 4.4, 1.1).move_to([0, -4.3, 0]).rotate(0.05)
        self.at(wt("rule", "shrinking") - 0.35)
        self.P(FadeIn(sj, scale=0.8), FadeIn(sst, scale=1.4), rt=0.35, rate_func=rate_functions.ease_out_back)
        sj.w0 = sj.width; sj.c0 = sj.get_center()
        sj.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (0.88 + 0.08 * math.cos(now() * 2.2))).move_to(m.c0))
        self.bob(sst, 0.03, 0.7, 0.01)

        # ---------- GUIDE: the bread story on the channel ----------
        self.at("guide")
        sj.clear_updaters()
        self.out(rh, eq, rowA, rowB, sj, sst, extra=[swap_ground(PLUM_T, PLUM_B)])
        gp = pill("FULL STORY ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 6.1, 0])
        bb = loaf_book(1.25).move_to([0, 2.7, 0])
        disc_ = src("Rates change: check yours. General information, not financial advice.")
        self.P(FadeIn(gp, scale=1.2), FadeIn(bb, shift=UP * 0.6, scale=0.9), FadeIn(disc_), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(gp, 0.04, 0.6); self.bob(bb, 0.06, 0.5, 0.015)
        chips = VGroup(*[pill(t_, col, 2.5, 0.8) for t_, col in (("PRICES", CORAL), ("CPI", CYAN), ("REAL RATE", MINT))]).arrange(RIGHT, buff=0.2).move_to([0, -0.9, 0])
        self.at(wt("guide", "inflation") - 0.3)
        self.P(LaggedStart(*[FadeIn(c_, shift=UP * 0.4) for c_ in chips], lag_ratio=0.3), rt=0.7)
        for k, c_ in enumerate(chips):
            c_.c0 = c_.get_center(); c_.k = k
            c_.add_updater(lambda m: m.move_to(m.c0 + UP * 0.07 * math.sin(now() * 2.4 + m.k * 1.3)))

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
