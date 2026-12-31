"""Short 059: Made R1,000 on the side? R260 goes to SARS. From main25 (Provisional Tax for Side Hustles): with a salary of R300,000
(SARS 2027 tables: 26% bracket R245,101-R383,100) each extra R1,000 of side profit carries R260 of tax; R5,000 a month -> R1,300;
PAYE only covers the salary; paid as provisional tax in two halves (31 Aug, last business day of Feb). Habit: 26c of every rand into a
tax pocket. New in this Short: 100-coin grid, briefcase + laptop, bracket staircase with a figure, splitting coin, R5,000 bar with a coral
slice, envelope + timeline flags, phone notification + filling tax jar, three rate discs, guide book; rising percent-sign texture."""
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
        # texture new to this Short: small percent signs rising slowly and swaying, at three depths
        cs = VGroup()
        for i in range(18):
            depth = random.choice([0.5, 0.8, 1.2])
            c = Text("%", font="Barlow Condensed", weight=BOLD, font_size=60,
                     color=random.choice([GOLD, GOLD_L, CYAN, MINT, PINK])).scale_to_fit_height(0.42 * depth)
            c.set_opacity(0.09 + 0.10 * depth)
            c.x0, c.y0, c.v, c.f = random.uniform(-4.4, 4.4), random.uniform(-8.0, 8.0), 0.14 * depth + 0.05, random.uniform(0.4, 0.9)
            c.add_updater(lambda m: m.move_to([m.x0 + 0.3 * math.sin(now() * m.f + m.y0), (m.y0 + m.v * now() + 8.3) % 16.6 - 8.3, 0]))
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


class MFZ_SIDE26(MFZ_BASE):
    def hook_layout(self):
        h1 = fitw(bold("R1 000 ON THE SIDE?", GOLD, 1.05), 8.0).move_to([0, 5.85, 0])
        h2 = fitw(bold("R260 ISN'T YOURS", CORAL, 1.05), 7.6).move_to([0, 4.6, 0])
        gl = glow([0, 0.95, 0], 3.6, CORAL, peak=0.26)
        grid = coin_grid().move_to([0, 0.95, 0])
        c1 = pill("R260  TAX", CORAL, 3.6, 0.85, CREAM).move_to([-1.95, -2.6, 0])
        c2 = pill("R740  YOURS", MINT, 3.6, 0.85).move_to([1.95, -2.6, 0])
        return h1, h2, gl, grid, c1, c2

    def start_hook(self, H, now):
        h1, h2, gl, grid, c1, c2 = H
        gl.w0 = gl.width
        gl.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.08 * math.sin(now() * 2.2))))
        self.bob(h1, 0.03, 0.5)
        self.bob(h2, 0.035, 0.6)
        self.bob(c1, 0.05, 0.6)
        self.bob(c2, 0.05, 0.7)
        for k, c in enumerate(grid):
            c.c0 = c.get_center(); c.k = k
            if c.red:
                c.add_updater(lambda m: m.move_to(m.c0 + UP * 0.07 * max(0, math.sin(now() * 3.2 - m.k * 0.25))))
            else:
                c.add_updater(lambda m: m.move_to(m.c0 + UP * 0.025 * math.sin(now() * 1.4 + m.k * 0.4)))

    def construct(self):
        random.seed(59)
        self.t = 0.0
        now, swap_ground, src, tracker_text = self.setup_world()

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        self.add(*H)
        self.start_hook(H, now)
        h1, h2, gl, grid, c1, c2 = H
        self.W(0.15)
        self.at(wt("hook", "260") - 0.15)
        self.P(Indicate(c1, scale_factor=1.12, color=GOLD_L), Flash(h2.get_center(), color=CORAL, flash_radius=3.2, line_length=0.4), rt=0.5)
        s0 = src("26% bracket: R260 of every R1,000 of side profit (SARS 2027 tables)")
        self.P(FadeIn(s0), rt=0.25)

        # ---------- SALARY: briefcase + laptop -> SARS -> top rate ----------
        self.at("salary")
        self.out(*H, s0, extra=[swap_ground(TEAL_T, TEAL_B)])
        bc = briefcase(0.95).move_to([-2.25, 3.5, 0])
        bl = label("salary", CREAM, 0.4).move_to([-2.25, 1.75, 0])
        self.P(FadeIn(bc, shift=RIGHT * 0.6, scale=0.9), FadeIn(bl), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(bc, 0.05, 0.5, 0.01)
        lp = laptop(0.95).move_to([2.2, 3.55, 0])
        pl = bold("+", GOLD, 1.2).move_to([0, 3.5, 0])
        ll = label("side hustle", CREAM, 0.4).move_to([2.2, 1.75, 0])
        self.at(wt("salary", "salary") + 0.0)
        self.P(FadeIn(pl, scale=1.6), FadeIn(lp, shift=LEFT * 0.6, scale=0.9), FadeIn(ll), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(lp, 0.06, 0.6, 0.012)
        lp.scr.add_updater(lambda m: m.set_fill(opacity=0.85 + 0.15 * math.sin(now() * 3.5)))
        lc = logo_card(os.path.join(HERE_IMG, "sars_logo.png"), 4.6).move_to([0, -0.15, 0])
        self.at(wt("salary", "SARS") - 0.3)
        self.P(FadeIn(lc, shift=UP * 0.4, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        lc.c0 = lc.get_center()
        lc.add_updater(lambda m: m.move_to(m.c0 + UP * 0.04 * math.sin(now() * 2.2)))
        tr = pill("TAXED AT YOUR TOP RATE", GOLD, 7.2, 0.95).move_to([0, -2.35, 0])
        self.at(wt("salary", "top") - 0.3)
        self.P(FadeIn(tr, shift=UP * 0.3, scale=1.2), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(tr, 0.03, 0.6)

        # ---------- EXAMPLE: bracket staircase, figure on the 26% step ----------
        self.at("example")
        lp.scr.clear_updaters()
        self.out(bc, bl, lp, pl, ll, lc, tr, extra=[swap_ground(NAVY_T, NAVY_B)])
        hd = fitw(bold("FIND YOUR STEP", GOLD_L, 0.62), 7).move_to([0, 6.25, 0])
        steps = VGroup()
        BASE = -2.55
        for k, (pc, rng, col) in enumerate([("18%", "up to R245 100", VIOLET_D), ("26%", "R245 101 - R383 100", GOLD), ("31%", "R383 101 - R530 200", PINK)]):
            hgt = 1.3 + 1.25 * k
            x = -2.85 + 2.85 * k
            blk = RoundedRectangle(corner_radius=0.2, width=2.7, height=hgt, stroke_width=0, fill_color=col, fill_opacity=1).move_to([x, BASE + hgt / 2, 0])
            tc = NAVY if k == 1 else CREAM
            pt_ = bold(pc, tc, 0.62).move_to([x, BASE + hgt - 0.5, 0])
            rg = fitw(label(rng, CREAM, 0.28), 2.7).move_to([x, BASE - 0.32, 0])
            steps.add(VGroup(blk, pt_, rg))
        fg = figure(CYAN, 0.9).move_to([-2.85, BASE + 1.3 + 0.9, 0])
        self.P(FadeIn(hd, shift=DOWN * 0.2), LaggedStart(*[FadeIn(s_, shift=UP * 0.5) for s_ in steps], lag_ratio=0.12), FadeIn(fg, shift=DOWN * 0.4),
               rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(hd, 0.03, 0.5)
        self.at(wt("example", "300000") - 0.35)
        top26 = BASE + 2.55
        self.P(fg.animate.move_to([0, top26 + 0.9, 0]), rt=0.5, rate_func=rate_functions.ease_out_back)
        fg.c0 = fg.get_center()
        fg.add_updater(lambda m: m.move_to(m.c0 + UP * 0.08 * abs(math.sin(now() * 3.0))))
        sp = pill("R300 000 A YEAR", CREAM, 4.6, 0.8).move_to([0, top26 + 2.55, 0])
        self.P(FadeIn(sp, shift=DOWN * 0.3), rt=0.3)
        self.bob(sp, 0.04, 0.6)
        self.at(wt("example", "26") - 0.2)
        self.P(Indicate(steps[1], scale_factor=1.06, color=GOLD_L), Flash(steps[1][1].get_center(), color=GOLD, flash_radius=1.3, line_length=0.3), rt=0.5)
        steps[1][0].add_updater(lambda m: m.set_stroke(GOLD_L, width=6 + 6 * (0.5 + 0.5 * math.sin(now() * 4)), opacity=0.9))
        s2 = src("SARS 2027 tax year: 26% on taxable income R245,101 - R383,100")
        self.P(FadeIn(s2), rt=0.2)

        # ---------- RULE: R1,000 profit coin splits into R740 + R260 ----------
        self.at("rule")
        fg.clear_updaters(); steps[1][0].clear_updaters()
        self.out(hd, steps, fg, sp, s2, extra=[swap_ground(VIOLET_T, VIOLET_B)])
        rh = fitw(bold("EVERY R1 000 OF PROFIT", CREAM, 0.62), 7.6).move_to([0, 6.2, 0])
        bigc = coin("R1 000", 1.55).move_to([0, 3.4, 0])
        self.P(FadeIn(rh, shift=DOWN * 0.2), FadeIn(bigc, scale=0.6), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(rh, 0.03, 0.5)
        bigc.add_updater(lambda m, dt: m.rotate(0.12 * math.cos(now() * 2.0) * dt))
        pf = pill("PROFIT = MONEY IN - COSTS", CYAN, 7.0, 0.85).move_to([0, 0.95, 0])
        self.at(wt("rule", "after") - 0.25)
        self.P(FadeIn(pf, shift=UP * 0.3, scale=1.15), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(pf, 0.03, 0.7)
        cA = coin("R740", 1.15, MINT, MINT_D).move_to([0, 3.4, 0])
        cB = coin("R260", 1.15, CORAL, CORAL_D, CREAM).move_to([0, 3.4, 0])
        self.at(wt("rule", "260") - 0.45)
        bigc.clear_updaters()
        self.P(FadeOut(bigc, scale=1.2), cA.animate.move_to([-2.0, 3.65, 0]), cB.animate.move_to([2.0, 3.65, 0]), rt=0.45, rate_func=rate_functions.ease_out_back)
        self.bob(cA, 0.05, 0.6); self.bob(cB, 0.07, 0.8, 0.02)
        yl = VGroup(label("yours", MINT, 0.36).move_to([-2.0, 2.05, 0]), label("tax", CORAL, 0.36).move_to([2.0, 2.05, 0]))
        rv = ValueTracker(0)
        rt_ = tracker_text(rv, lambda v: f"R{int(v)} TAX", CORAL, 1.35, [0, -0.85, 0], 6.5)
        self.add(rt_)
        self.P(FadeIn(yl), rv.animate.set_value(260), rt=0.7, rate_func=rate_functions.ease_out_cubic)
        fm = label("26% x R1 000 = R260", CREAM, 0.4).move_to([0, -2.2, 0])
        self.P(FadeIn(fm), Flash([0, -0.85, 0], color=CORAL, flash_radius=2.3, line_length=0.35), rt=0.35)

        # ---------- MONTH: R5,000 a month bar, coral slice R1,300 -> SARS ----------
        self.at("month")
        rt_.clear_updaters()
        self.out(rh, pf, cA, cB, yl, rt_, fm, extra=[swap_ground(PLUM_T, PLUM_B)])
        mh = fitw(bold("R5 000 A MONTH ON THE SIDE", GOLD_L, 0.62), 7.8).move_to([0, 6.2, 0])
        self.P(FadeIn(mh, shift=DOWN * 0.2), rt=0.25)
        self.bob(mh, 0.03, 0.5)
        BX, BB, BH = -2.0, -2.6, 7.0
        bv = ValueTracker(0.01)
        bar = always_redraw(lambda: RoundedRectangle(corner_radius=0.35, width=2.6, height=max(0.08, BH * bv.get_value()), stroke_width=0,
                                                     fill_color=MINT, fill_opacity=1).move_to([BX, BB + BH * bv.get_value() / 2, 0]))
        bl2 = always_redraw(lambda: bold(f"R{int(5000 * bv.get_value()):,}".replace(",", " "), NAVY, 0.6).move_to([BX, BB + max(0.45, BH * bv.get_value() * 0.35), 0]))
        self.add(bar, bl2)
        self.at(wt("month", "5000") - 0.3)
        self.P(bv.animate.set_value(1.0), rt=0.8, rate_func=rate_functions.ease_out_cubic)
        sl_h = BH * 0.26
        slc = RoundedRectangle(corner_radius=0.35, width=2.6, height=sl_h, stroke_width=0, fill_color=CORAL, fill_opacity=1).move_to([BX, BB + BH - sl_h / 2, 0])
        mv = ValueTracker(0)
        mt = tracker_text(mv, lambda v: f"R{int(v):,}".replace(",", " "), CORAL, 1.3, [1.9, 2.4, 0], 4.4)
        ml = label("of it, every month", CREAM, 0.36).move_to([1.9, 1.3, 0])
        self.at(wt("month", "1300") - 0.35)
        self.add(mt)
        self.P(FadeIn(slc, scale=1.08), mv.animate.set_value(1300), FadeIn(ml), rt=0.8, rate_func=rate_functions.ease_out_cubic)
        slc.add_updater(lambda m: m.set_stroke(GOLD_L, width=6 + 6 * (0.5 + 0.5 * math.sin(now() * 4)), opacity=0.9))
        lc2 = logo_card(os.path.join(HERE_IMG, "sars_logo.png"), 3.7).move_to([1.9, -0.6, 0])
        self.at(wt("month", "SARS") - 0.3)
        self.P(FadeIn(lc2, shift=LEFT * 0.3, scale=0.9), rt=0.3, rate_func=rate_functions.ease_out_back)
        lc2.c0 = lc2.get_center()
        lc2.add_updater(lambda m: m.move_to(m.c0 + UP * 0.03 * math.sin(now() * 2.0)))
        s3 = src("An illustration: R60,000 a year of side profit at 26% = R15,600 (R1,300 a month)")
        self.P(FadeIn(s3), rt=0.2)

        # ---------- CATCH: payslip taxes the salary, side money untaxed ----------
        self.at("catch")
        bar.clear_updaters(); bl2.clear_updaters(); mt.clear_updaters()
        self.out(mh, bar, bl2, slc, mt, ml, lc2, s3, extra=[swap_ground(MAG_T, MAG_B)])
        ps = payslip(0.95).rotate(-0.05).move_to([-2.25, 3.3, 0])
        lp2 = laptop(0.85, "SIDE MONEY", "R5 000", VIOLET_D).move_to([2.25, 3.6, 0])
        self.P(FadeIn(ps, shift=RIGHT * 0.5), FadeIn(lp2, shift=LEFT * 0.5), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(ps, 0.05, 0.5, 0.01); self.bob(lp2, 0.06, 0.6, 0.01)
        tk = VGroup(Circle(radius=0.45, stroke_width=0, fill_color=MINT, fill_opacity=1),
                    VMobject(stroke_width=16, color=NAVY).set_points_as_corners([[-0.22, 0.0, 0], [-0.05, -0.18, 0], [0.25, 0.18, 0]])).move_to([-0.95, 4.75, 0])
        st2 = stamp("NO TAX TAKEN", CORAL, 3.9, 0.95).rotate(0.1).move_to([2.25, 1.35, 0])
        self.at(wt("catch", "doesn't") - 0.2)
        self.P(FadeIn(tk, scale=1.5), FadeIn(st2, scale=2.0), rt=0.3, rate_func=rate_functions.ease_in_quad)
        self.bob(tk, 0.04, 0.8)
        st2.add_updater(lambda m, dt: m.rotate(0.1 * math.cos(now() * 2.2) * dt))
        el = VGroup(label("employer: PAYE", CREAM, 0.34), label("on the salary only", CREAM, 0.34)).arrange(DOWN, buff=0.12).move_to([-2.25, 0.3, 0])
        self.at(wt("catch", "employer") - 0.2)
        self.P(FadeIn(el, shift=UP * 0.2), rt=0.3)
        nb = pill("NOBODY TAKES IT FOR YOU", GOLD, 7.4, 0.95).move_to([0, -1.6, 0])
        self.at(wt("catch", "only") - 0.1)
        self.P(FadeIn(nb, scale=1.2), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(nb, 0.03, 0.7)

        # ---------- LATER: envelope arrives; timeline with AUG and FEB flags ----------
        self.at("later")
        self.out(ps, lp2, tk, st2, el, nb, extra=[swap_ground(GREEN_T, GREEN_B)])
        ev = envelope(1.0).move_to([0, 3.9, 0])
        self.at(wt("later", "bill") - 0.2)
        self.P(FadeIn(ev, shift=LEFT * 2.5, scale=0.8), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(ev, 0.06, 0.6, 0.015)
        pv = pill("PROVISIONAL TAX", GOLD, 5.6, 0.9).move_to([0, 1.65, 0])
        self.at(wt("later", "provisional") - 0.2)
        self.P(FadeIn(pv, scale=1.2), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(pv, 0.03, 0.6)
        tl = Line([-3.8, -1.7, 0], [3.8, -1.7, 0], stroke_width=10, color=CREAM).set_opacity(0.8)
        hv = label("two halves", CREAM, 0.36).move_to([0, -2.4, 0])
        self.at(wt("later", "halves") - 0.35)
        self.P(Create(tl), FadeIn(hv), rt=0.35)
        fA = flag_pin("AUG", CYAN, 1.0).move_to([-1.6, -0.8, 0])
        fB = flag_pin("FEB", CORAL, 1.0).move_to([2.0, -0.8, 0])
        fA.shift(UP * (-1.7 - fA[3].get_center()[1])); fB.shift(UP * (-1.7 - fB[3].get_center()[1]))
        self.at(wt("later", "August") - 0.3)
        self.P(FadeIn(fA, shift=DOWN * 0.6), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.at(wt("later", "February") - 0.3)
        self.P(FadeIn(fB, shift=DOWN * 0.6), rt=0.3, rate_func=rate_functions.ease_out_back)
        for f_ in (fA, fB):
            f_[1].add_updater(lambda m, dt: m.stretch(1 + 0.25 * math.sin(now() * 6) * dt, 0, about_edge=LEFT))
        s4 = src("SARS: by 31 August and by the last business day of February")
        self.P(FadeIn(s4), rt=0.2)

        # ---------- HABIT: phone notification -> tax pocket jar fills, 26c of every R1 ----------
        self.at("habit")
        for f_ in (fA, fB):
            f_[1].clear_updaters()
        self.out(ev, pv, tl, hv, fA, fB, s4, extra=[swap_ground(VIOLET_T, VIOLET_B)])
        hb = fitw(bold("THE HABIT", GOLD, 0.7), 6).move_to([0, 6.2, 0])
        ph = phone(0.95).move_to([-2.0, 2.4, 0])
        self.P(FadeIn(hb, shift=DOWN * 0.2), FadeIn(ph, shift=UP * 0.6), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(hb, 0.03, 0.5); self.bob(ph, 0.05, 0.5, 0.01)
        nt = VGroup(RoundedRectangle(corner_radius=0.2, width=2.15, height=1.15, stroke_width=0, fill_color=CREAM, fill_opacity=1),
                    fitw(label("Client paid", NAVY, 0.26), 1.9).shift(UP * 0.22), fitw(bold("R1 000", MINT_D, 0.45), 1.9).shift(DOWN * 0.2)).move_to([-2.0, 3.6, 0])
        self.at(wt("habit", "client") - 0.2)
        self.P(FadeIn(nt, shift=DOWN * 0.5, scale=0.9), rt=0.3, rate_func=rate_functions.ease_out_back)
        nt.c0 = nt.get_center()
        nt.add_updater(lambda m: m.move_to(ph.get_center() + UP * 1.2 + UP * 0.03 * math.sin(now() * 3)))
        jr = jar(CYAN, 0.95).move_to([2.2, 2.2, 0])
        jl = pill("TAX POCKET", CYAN, 3.2, 0.7).move_to([2.2, 4.3, 0])
        jv = ValueTracker(0.02)
        fill = always_redraw(lambda: RoundedRectangle(corner_radius=0.35, width=2.2, height=max(0.06, 2.5 * jv.get_value()), stroke_width=0,
                                                      fill_color=GOLD, fill_opacity=0.95).move_to([2.2, 2.2 - 1.35 + 2.5 * jv.get_value() / 2, 0]))
        self.P(FadeIn(jr, scale=0.9), FadeIn(jl), rt=0.3)
        self.add(fill)
        self.bob(jl, 0.03, 0.7)
        self.at(wt("habit", "move") - 0.15)
        drops = VGroup(*[coin_disc(0.3).move_to([-0.4, 3.6, 0]) for _ in range(4)])
        self.add(drops)
        self.P(LaggedStart(*[d.animate(rate_func=rate_functions.ease_in_quad).move_to([2.2, 1.6, 0]).set_opacity(0) for d in drops], lag_ratio=0.25),
               jv.animate.set_value(0.6), rt=1.0)
        self.remove(drops)
        bigt = VGroup(bold("26c", GOLD, 1.35), label("of every R1", CREAM, 0.55)).arrange(RIGHT, buff=0.3).move_to([0, -1.25, 0])
        self.at(wt("habit", "26") - 0.25)
        self.P(FadeIn(bigt, scale=1.3), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(bigt, 0.035, 0.6)
        sv = pill("SEPARATE SAVINGS POCKET", MINT, 6.8, 0.8).move_to([0, -2.55, 0])
        self.at(wt("habit", "separate") - 0.2)
        self.P(FadeIn(sv, shift=UP * 0.3), jv.animate.set_value(0.75), rt=0.35)

        # ---------- BRACKET: three rate discs, SARS tax tables ----------
        self.at("bracket")
        nt.clear_updaters(); fill.clear_updaters()
        self.out(hb, ph, nt, jr, jl, fill, bigt, sv, extra=[swap_ground(TEAL_T, TEAL_B)])
        bh = fitw(bold("YOUR RATE MAY DIFFER", CREAM, 0.62), 7.4).move_to([0, 6.2, 0])
        self.P(FadeIn(bh, shift=DOWN * 0.2), rt=0.25)
        self.bob(bh, 0.03, 0.5)

        def disc(pc, sub, col, tc, x):
            d = VGroup(Circle(radius=1.25, stroke_width=0, fill_color=col, fill_opacity=1), bold(pc, tc, 0.75))
            d[1].move_to(d[0])
            s_ = Text(sub, font="Barlow", weight=SEMIBOLD, font_size=80, color=CREAM)
            s_.scale(0.42 / Text("Ag", font="Barlow", weight=SEMIBOLD, font_size=80).height).next_to(d[0], DOWN, buff=0.25)
            g_ = VGroup(d, s_)
            g_.shift(np.array([x, 3.4, 0]) - d[0].get_center())
            return g_
        d26 = disc("26%", "the example", GOLD, NAVY, 0)
        d18 = disc("18%", "earn less", VIOLET, CREAM, -2.9)
        d31 = disc("31%+", "earn more", PINK, NAVY, 2.9)
        self.P(FadeIn(d26, scale=0.8), rt=0.3)
        d26[0].w0 = d26[0].width; d26[0].add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.04 * math.sin(now() * 2.0))))
        self.at(wt("bracket", "18") - 0.3)
        self.P(FadeIn(d18, shift=RIGHT * 0.6, scale=0.8), rt=0.35, rate_func=rate_functions.ease_out_back)
        d18[0].w0 = d18[0].width; d18[0].add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.04 * math.sin(now() * 1.7))))
        self.at(wt("bracket", "31") - 0.3)
        self.P(FadeIn(d31, shift=LEFT * 0.6, scale=0.8), rt=0.35, rate_func=rate_functions.ease_out_back)
        d31[0].w0 = d31[0].width; d31[0].add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.04 * math.sin(now() * 2.3))))
        lc3 = logo_card(os.path.join(HERE_IMG, "sars_logo.png"), 4.2).move_to([0, -0.55, 0])
        tt_ = label("tax tables, 2027 tax year", CREAM, 0.38).move_to([0, -2.1, 0])
        self.at(wt("bracket", "SARS") - 0.3)
        self.P(FadeIn(lc3, shift=UP * 0.4, scale=0.9), FadeIn(tt_), rt=0.35, rate_func=rate_functions.ease_out_back)
        lc3.c0 = lc3.get_center()
        lc3.add_updater(lambda m: m.move_to(m.c0 + UP * 0.04 * math.sin(now() * 2.1)))

        # ---------- GUIDE: the book on the channel ----------
        self.at("guide")
        self.out(bh, d26, d18, d31, lc3, tt_, extra=[swap_ground(PLUM_T, PLUM_B)])
        gp = pill("FULL GUIDE ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 6.1, 0])
        bk = book(1.25).move_to([0, 2.6, 0])
        disc_ = src("General information, not financial advice.")
        self.P(FadeIn(gp, scale=1.2), FadeIn(bk, shift=UP * 0.6, scale=0.9), FadeIn(disc_), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(gp, 0.04, 0.6); self.bob(bk, 0.06, 0.5, 0.015)
        chips = VGroup(*[pill(t_, col, 2.5, 0.8) for t_, col in (("PROFIT", CYAN), ("BRACKET", PINK), ("MULTIPLY", MINT))]).arrange(RIGHT, buff=0.2).move_to([0, -1.2, 0])
        self.at(wt("guide", "three") - 0.3)
        self.P(LaggedStart(*[FadeIn(c_, shift=UP * 0.4) for c_ in chips], lag_ratio=0.3), rt=0.7)
        for k, c_ in enumerate(chips):
            c_.c0 = c_.get_center(); c_.k = k
            c_.add_updater(lambda m: m.move_to(m.c0 + UP * 0.07 * math.sin(now() * 2.4 + m.k * 1.3)))

        # ---------- LOOP ----------
        self.at("loop")
        old = Group(gp, bk, disc_, chips)
        for m in old.get_family():
            m.clear_updaters()
        H = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in self.grounds], *[FadeIn(m, scale=0.9) for m in H], rt=0.45)
        self.remove(*old.get_family(), *self.grounds)
        self.start_hook(H, now)
        self.at(END - 0.02)
