"""Short 058: Same R7,800 tax, pay it late and SARS adds R780. Kagiso-style example from main25 (Provisional Tax for Side Hustles):
salary R300,000 + side profit R60,000, both in the 26% bracket (SARS 2027 tables: R245,101-R383,100) -> R15,600 extra tax, paid in two
halves of R7,800 (31 Aug 2026; last business day of Feb = Fri 26 Feb 2027). Para 27 penalty: 10% of a late first/second payment = R780,
plus interest (SARS GEN-PT-01-G01 rev. 28). New in this Short: payslip + camera side hustle, bracket ladder, splitting coin to two
calendar pages, February month grid, penalty stamp, three-step chips; drifting date-tile texture."""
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
        # texture new to this Short: small rounded date tiles drifting sideways and tilting slowly, at three depths
        cs = VGroup()
        for i in range(20):
            depth = random.choice([0.5, 0.8, 1.2])
            c = RoundedRectangle(corner_radius=0.06 * depth, width=0.42 * depth, height=0.42 * depth, stroke_width=0,
                                 fill_color=random.choice([GOLD, GOLD_L, CYAN, MINT, PINK]), fill_opacity=1)
            c.set_opacity(0.10 + 0.11 * depth)
            c.x0, c.y0, c.v, c.f, c.d = random.uniform(-4.8, 4.8), random.uniform(-8.0, 8.0), 0.16 * depth + 0.05, random.uniform(0.4, 0.9), depth
            c.ang = 0.0
            def upd(m, dt):
                da = 0.35 * math.sin(now() * m.f + m.y0) * dt
                m.rotate(da); m.ang += da
                m.move_to([(m.x0 + m.v * now() + 4.8) % 9.6 - 4.8, m.y0 + 0.35 * math.sin(now() * 0.6 + m.x0), 0])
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




class MFZ_PTAX(MFZ_BASE):
    def hook_layout(self):
        h1 = fitw(bold("SAME R7 800 TAX", GOLD, 1.25), 7.8).move_to([0, 5.7, 0])
        h2 = fitw(bold("PAY IT LATE:", CREAM, 0.7), 7.4).move_to([0, 4.45, 0])
        gl = glow([1.9, 1.2, 0], 3.4, CORAL, peak=0.3)
        gl2 = glow([-1.9, 1.2, 0], 2.8, MINT, peak=0.22)
        c1 = cal_page("ON TIME", "R7 800", 0.95, MINT_D).move_to([-2.05, 1.5, 0])
        c2 = cal_page("LATE", "R8 580", 0.95, CORAL).move_to([2.05, 1.5, 0])
        tick = VMobject(stroke_width=22, color=MINT).set_points_as_corners([[-0.45, 0.0, 0], [-0.1, -0.35, 0], [0.5, 0.35, 0]]).move_to([-2.05, -0.65, 0])
        plus = fitw(bold("+ INTEREST", CORAL, 0.5), 2.6).move_to([2.05, -0.55, 0])
        big = fitw(bold("R780 MORE", CORAL, 1.5), 7.4).move_to([0, -2.3, 0])
        return h1, h2, gl, gl2, c1, c2, tick, plus, big

    def start_hook(self, H, now):
        h1, h2, gl, gl2, c1, c2, tick, plus, big = H
        for g, f in ((gl, 2.4), (gl2, 1.9)):
            g.w0 = g.width; g.f = f
            g.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.08 * math.sin(now() * m.f))))
        self.bob(h1, 0.03, 0.5)
        self.bob(h2, 0.03, 0.6)
        self.bob(c1, 0.06, 0.55, 0.012)
        self.bob(c2, 0.07, 0.65, 0.015)
        self.bob(tick, 0.05, 0.55)
        self.bob(plus, 0.05, 0.65)
        big.w0 = big.width
        big.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.03 * math.sin(now() * 3.0))))

    def construct(self):
        random.seed(58)
        self.t = 0.0
        now, swap_ground, src, tracker_text = self.setup_world()

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        self.add(*H)
        self.start_hook(H, now)
        h1, h2, gl, gl2, c1, c2, tick, plus, big = H
        self.W(0.15)
        self.P(Indicate(c1, scale_factor=1.06, color=MINT), rt=0.6)
        self.at(wt("hook", "780") - 0.15)
        self.P(Indicate(VGroup(c2, plus), scale_factor=1.1, color=CORAL), Flash(big.get_center(), color=CORAL, flash_radius=2.6, line_length=0.4), rt=0.5)

        # ---------- WHO: salary + side money -> SARS: provisional taxpayer ----------
        self.at("who")
        self.out(*H, extra=[swap_ground(TEAL_T, TEAL_B)])
        ps = payslip(1.0).rotate(-0.05).move_to([-2.3, 3.6, 0])
        cam = camera(0.95).move_to([2.2, 3.6, 0])
        pl = bold("+", GOLD, 1.3).move_to([0, 3.6, 0])
        self.P(FadeIn(ps, shift=RIGHT * 0.6, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(ps, 0.05, 0.5, 0.01)
        sl = label("salary", CREAM, 0.4).move_to([-2.3, 1.15, 0])
        self.P(FadeIn(sl), rt=0.2)
        self.at(wt("who", "side") - 0.3)
        self.P(FadeIn(pl, scale=1.6), FadeIn(cam, shift=LEFT * 0.6, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(cam, 0.06, 0.6, 0.015)
        cam.flash.add_updater(lambda m: m.set_opacity(0.4 + 0.6 * (math.sin(now() * 4.0) > 0.6)))
        sh_ = label("side hustle", CREAM, 0.4).move_to([2.2, 1.15, 0])
        self.P(FadeIn(sh_), rt=0.2)
        lc = logo_card(os.path.join(HERE_IMG, "logo_sars.png"), 4.6).move_to([0, -0.7, 0])
        self.at(wt("who", "SARS") - 0.3)
        self.P(FadeIn(lc, shift=UP * 0.4, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        lc.c0 = lc.get_center()
        lc.add_updater(lambda m: m.move_to(m.c0 + UP * 0.04 * math.sin(now() * 2.2)))
        pt = pill("PROVISIONAL TAXPAYER", GOLD, 7.0, 0.95).move_to([0, -2.75, 0])
        self.at(wt("who", "provisional") - 0.25)
        self.P(FadeIn(pt, shift=UP * 0.3, scale=1.2), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(pt, 0.03, 0.6)
        s1 = src("SARS: income other than a salary = provisional taxpayer (usually)")
        self.P(FadeIn(s1), rt=0.2)

        # ---------- EXAMPLE: R300,000 salary + R60,000 profit (stacked tower) ----------
        self.at("example")
        self.out(ps, cam, pl, sl, sh_, lc, pt, s1, extra=[swap_ground(NAVY_T, NAVY_B)])
        ex = fitw(bold("AN EXAMPLE", GOLD_L, 0.6), 6).move_to([0, 6.2, 0])
        self.P(FadeIn(ex, shift=DOWN * 0.2), rt=0.3)
        self.bob(ex, 0.03, 0.5)
        BASE, U = -2.9, 7.2 / 360000
        fl = RoundedRectangle(corner_radius=0.06, width=7.6, height=0.12, stroke_width=0, fill_color=CREAM, fill_opacity=0.6).move_to([0, BASE - 0.08, 0])
        sv = ValueTracker(0.01)
        sb = always_redraw(lambda: RoundedRectangle(corner_radius=0.25, width=3.4, height=max(0.05, sv.get_value() * U), stroke_width=0,
                                                    fill_color=CYAN_D, fill_opacity=1).move_to([-1.2, BASE + sv.get_value() * U / 2, 0]))
        st_ = always_redraw(lambda: bold(f"R{int(sv.get_value()):,}".replace(",", " "), CREAM, 0.62).move_to([-1.2, BASE + max(0.5, sv.get_value() * U / 2), 0]))
        self.P(FadeIn(fl), rt=0.2)
        self.add(sb, st_)
        self.at(wt("example", "300000") - 0.35)
        self.P(sv.animate.set_value(300000), rt=0.9, rate_func=rate_functions.ease_out_cubic)
        sal = label("salary a year", CREAM, 0.36).move_to([2.3, BASE + 150000 * U, 0])
        self.P(FadeIn(sal, shift=LEFT * 0.3), rt=0.2)
        self.bob(sal, 0.03, 0.6)
        top = BASE + 300000 * U
        pb = RoundedRectangle(corner_radius=0.25, width=3.4, height=60000 * U, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to([-1.2, top + 60000 * U / 2 + 0.06, 0])
        ptx = bold("R60 000", NAVY, 0.6).move_to(pb)
        mc = camera(0.42).move_to([2.2, top + 0.7, 0])
        prl = label("side profit", GOLD_L, 0.36).move_to([2.2, top - 0.25, 0])
        self.at(wt("example", "60000") - 0.4)
        self.P(FadeIn(pb, shift=DOWN * 1.2), FadeIn(ptx, shift=DOWN * 1.2), FadeIn(mc, scale=1.3), FadeIn(prl), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(mc, 0.05, 0.7, 0.02)
        pb.add_updater(lambda m: m.set_fill(opacity=0.85 + 0.15 * math.sin(now() * 4)))
        s2 = src("An illustration: R300,000 salary + R60,000 side profit")
        self.P(FadeIn(s2), rt=0.2)

        # ---------- TAX: still the 26% bracket -> R15,600 extra; payslip doesn't cover it ----------
        self.at("tax")
        sb.clear_updaters(); st_.clear_updaters()
        self.out(ex, fl, sb, st_, sal, pb, ptx, mc, prl, s2, extra=[swap_ground(VIOLET_T, VIOLET_B)])
        hd = fitw(bold("SARS TAX BRACKETS", CREAM, 0.6), 7).move_to([0, 6.2, 0])
        self.P(FadeIn(hd, shift=DOWN * 0.2), rt=0.25)
        self.bob(hd, 0.03, 0.5)
        rungs = VGroup()
        for k, (pc, rng, col) in enumerate([("18%", "up to R245 100", VIOLET_D), ("26%", "R245 101 - R383 100", GOLD), ("31%", "R383 101 - R530 200", VIOLET_D)]):
            y = 1.75 + 1.8 * k
            r = RoundedRectangle(corner_radius=0.25, width=7.6, height=1.2, stroke_width=0, fill_color=col, fill_opacity=1 if k == 1 else 0.55).move_to([0, y, 0])
            tc = NAVY if k == 1 else CREAM
            rungs.add(VGroup(r, bold(pc, tc, 0.7).move_to([-2.85, y, 0]), fitw(label(rng, tc, 0.36), 4.6).move_to([1.0, y, 0])))
        self.P(LaggedStart(*[FadeIn(r, shift=UP * 0.3) for r in rungs], lag_ratio=0.15), rt=0.45)
        rungs[0].set_opacity(0.6); rungs[2].set_opacity(0.6)
        self.at(wt("tax", "26") - 0.2)
        mark = VGroup(Triangle(stroke_width=0, fill_color=CORAL, fill_opacity=1).scale(0.25).rotate(-PI / 2), label("R300 000 → R360 000", CREAM, 0.3)).arrange(RIGHT, buff=0.15)
        mark.next_to(rungs[1], DOWN, buff=0.18)
        self.P(Indicate(rungs[1], scale_factor=1.06, color=GOLD_L), FadeIn(mark, shift=UP * 0.2), rt=0.5)
        rungs[1][0].add_updater(lambda m: m.set_fill(opacity=0.85 + 0.15 * math.sin(now() * 4)))
        tv = ValueTracker(0)
        tt = tracker_text(tv, lambda v: f"R{int(v):,}".replace(",", " "), CORAL, 1.4, [0, -0.7, 0], 6)
        xl = label("extra tax: 26% of R60 000", CREAM, 0.36).move_to([0, -1.75, 0])
        self.at(wt("tax", "15600") - 0.3)
        self.add(tt)
        self.P(tv.animate.set_value(15600), FadeIn(xl), rt=0.9, rate_func=rate_functions.ease_out_cubic)
        self.P(Flash([0, -0.7, 0], color=CORAL, flash_radius=2.4, line_length=0.4), rt=0.3)
        nc = pill("NOT ON YOUR PAYSLIP", CORAL, 6.4, 0.85, CREAM).move_to([0, -2.85, 0])
        self.at(wt("tax", "payslip") - 0.3)
        self.P(FadeIn(nc, scale=1.25), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(nc, 0.03, 0.7)
        s3 = src("SARS 2027 tables: tax on R360,000 - tax on R300,000 = R15,600")
        self.P(FadeIn(s3), rt=0.2)

        # ---------- SPLIT: one R15,600 coin splits into two R7,800 coins -> August and February ----------
        self.at("split")
        tt.clear_updaters()
        self.out(hd, rungs, mark, tt, xl, nc, s3, extra=[swap_ground(GREEN_T, GREEN_B)])
        ad = fitw(bold("PAID IN ADVANCE", GOLD_L, 0.65), 7).move_to([0, 6.2, 0])
        big_c = coin("R15 600", 1.5).move_to([0, 3.2, 0])
        self.P(FadeIn(ad, shift=DOWN * 0.2), FadeIn(big_c, scale=0.6), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(ad, 0.03, 0.5)
        big_c.add_updater(lambda m, dt: m.rotate(0.12 * math.cos(now() * 2.0) * dt))
        cA = coin("R7 800", 1.05).move_to([0, 3.2, 0])
        cB = coin("R7 800", 1.05).move_to([0, 3.2, 0])
        pA = cal_page("AUG", "31", 0.9, CYAN_D).move_to([-2.1, -0.6, 0])
        pB = cal_page("FEB", "26", 0.9, CORAL).move_to([2.1, -0.6, 0])
        self.at(wt("split", "halves") - 0.4)
        big_c.clear_updaters()
        self.P(FadeOut(big_c, scale=1.2), cA.animate.move_to([-2.1, 3.0, 0]), cB.animate.move_to([2.1, 3.0, 0]), rt=0.45, rate_func=rate_functions.ease_out_back)
        self.bob(cA, 0.06, 0.6); self.bob(cB, 0.06, 0.7)
        self.at(wt("split", "August") - 0.35)
        self.P(FadeIn(pA, shift=UP * 0.6), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(pA, 0.04, 0.55, 0.01)
        self.at(wt("split", "February") - 0.4)
        self.P(FadeIn(pB, shift=UP * 0.6), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(pB, 0.04, 0.62, 0.01)
        hl = label("half + half", CREAM, 0.4).move_to([0, -2.9, 0])
        self.P(FadeIn(hl), rt=0.2)
        s4 = src("SARS: by 31 August and the last business day of February")
        self.P(FadeIn(s4), rt=0.2)

        # ---------- DATE: February 2027 month grid, Friday 26 circled ----------
        self.at("date")
        self.out(ad, cA, cB, pA, pB, hl, s4, extra=[swap_ground(PLUM_T, PLUM_B)])
        mh = fitw(bold("FEBRUARY 2027", CREAM, 0.75), 7).move_to([0, 6.0, 0])
        grid = VGroup()
        days = "MTWTFSS"
        CW, CH, X0, Y0 = 1.05, 0.95, -3.15, 4.6
        for i, d in enumerate(days):
            grid.add(bold(d, GOLD_L, 0.36).move_to([X0 + i * CW, Y0, 0]))
        cells = {}
        for n in range(1, 29):
            idx = n - 1  # 1 Feb 2027 is a Monday
            r, c = divmod(idx, 7)
            pos = [X0 + c * CW, Y0 - 0.85 - r * CH, 0]
            col = CREAM if c < 5 else PINK
            t = bold(str(n), col, 0.42).move_to(pos)
            if c >= 5:
                t.set_opacity(0.55)
            cells[n] = t
            grid.add(t)
        self.P(FadeIn(mh, shift=DOWN * 0.2), LaggedStart(*[FadeIn(g, scale=0.6) for g in grid], lag_ratio=0.01), rt=0.5)
        self.bob(mh, 0.03, 0.5)
        ring = Circle(radius=0.42, stroke_width=10, color=GOLD).move_to(cells[26])
        dl = pill("FRIDAY 26 FEB", GOLD, 5.2, 0.95).move_to([0, -1.6, 0])
        self.at(wt("date", "Friday") - 0.25)
        self.P(Create(ring), FadeIn(dl, shift=UP * 0.3), rt=0.4)
        ring.add_updater(lambda m: m.set_stroke(width=8 + 4 * math.sin(now() * 5)))
        self.bob(dl, 0.04, 0.7)
        wk = label("28 Feb is a Sunday", CREAM, 0.34).move_to([0, -2.6, 0])
        self.P(Indicate(cells[26], scale_factor=1.5, color=GOLD), FadeIn(wk), rt=0.4)

        # ---------- PENALTY: 10% of a late R7,800 = R780, plus interest ----------
        self.at("penalty")
        self.out(mh, grid, ring, dl, wk, extra=[swap_ground(MAG_T, MAG_B)])
        cP = coin("R7 800", 1.1).move_to([-1.9, 4.1, 0])
        lt = label("missed payment", CREAM, 0.36).move_to([-1.9, 2.65, 0])
        self.P(FadeIn(cP, shift=DOWN * 0.6), FadeIn(lt), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(cP, 0.06, 0.6)
        lc2 = logo_card(os.path.join(HERE_IMG, "logo_sars.png"), 3.3).move_to([2.0, 4.1, 0])
        self.at(wt("penalty", "SARS") - 0.3)
        self.P(FadeIn(lc2, shift=LEFT * 0.3, scale=0.9), rt=0.3)
        lc2.c0 = lc2.get_center()
        lc2.add_updater(lambda m: m.move_to(m.c0 + UP * 0.03 * math.sin(now() * 2.0)))
        sp = stamp("10% PENALTY", CORAL, 5.6, 1.25).rotate(0.08).move_to([0, 1.35, 0])
        self.at(wt("penalty", "10") - 0.2)
        self.P(FadeIn(sp, scale=2.2), rt=0.25, rate_func=rate_functions.ease_in_quad)
        self.P(Wiggle(cP, scale_value=1.05, rotation_angle=0.05 * TAU), rt=0.3)
        pv = ValueTracker(0)
        pt2 = tracker_text(pv, lambda v: f"+ R{int(v)}", CORAL, 1.5, [0, -0.5, 0], 6)
        self.at(wt("penalty", "780") - 0.35)
        self.add(pt2)
        self.P(pv.animate.set_value(780), rt=0.7, rate_func=rate_functions.ease_out_cubic)
        self.P(Flash([0, -0.5, 0], color=CORAL, flash_radius=2.2, line_length=0.4), rt=0.3)
        pi = pill("PLUS INTEREST", GOLD, 5.0, 0.85).move_to([0, -2.1, 0])
        self.at(wt("penalty", "interest") - 0.35)
        self.P(FadeIn(pi, scale=1.3), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(pi, 0.03, 0.7)
        sp.add_updater(lambda m, dt: m.rotate(0.12 * math.cos(now() * 2.2) * dt))
        s5 = src("SARS provisional tax guide: 10% penalty on a late payment")
        self.P(FadeIn(s5), rt=0.2)

        # ---------- GUIDE: three steps, full guide on the channel ----------
        self.at("guide")
        pt2.clear_updaters()
        self.out(cP, lt, lc2, sp, pt2, pi, s5, extra=[swap_ground(TEAL_T, TEAL_B)])
        gp = pill("FULL GUIDE ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 6.1, 0])
        steps = VGroup()
        for k, (n, t_, col) in enumerate([("1", "PROFIT", CYAN), ("2", "BRACKET", PINK), ("3", "MULTIPLY", MINT)]):
            y = 4.2 - 1.45 * k
            chip = RoundedRectangle(corner_radius=0.55, width=6.6, height=1.15, stroke_width=0, fill_color=PANEL, fill_opacity=1).move_to([0, y, 0])
            num = VGroup(Circle(radius=0.42, stroke_width=0, fill_color=col, fill_opacity=1), bold(n, NAVY, 0.5)).move_to([-2.65, y, 0])
            num[1].move_to(num[0])
            steps.add(VGroup(chip, num, bold(t_, CREAM, 0.55).move_to([0.4, y, 0])))
        ttl = VGroup(bold("PROVISIONAL TAX", CREAM, 0.62), bold("FOR SIDE HUSTLES", GOLD, 0.62)).arrange(DOWN, buff=0.12).move_to([0, -0.6, 0])
        disc = src("General information, not financial advice.")
        self.P(FadeIn(gp, scale=1.2), FadeIn(ttl), FadeIn(disc), rt=0.4)
        self.bob(gp, 0.04, 0.6)
        self.bob(ttl, 0.03, 0.5)
        self.at(wt("guide", "work") - 0.2)
        self.P(LaggedStart(*[FadeIn(s_, shift=RIGHT * 0.6) for s_ in steps], lag_ratio=0.35), rt=0.9)
        for k, s_ in enumerate(steps):
            s_.c0 = s_.get_center(); s_.k = k
            s_.add_updater(lambda m: m.move_to(m.c0 + RIGHT * 0.07 * math.sin(now() * 2.0 + m.k * 1.2)))

        # ---------- LOOP ----------
        self.at("loop")
        old = Group(gp, steps, ttl, disc)
        for m in old.get_family():
            m.clear_updaters()
        H = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in self.grounds], *[FadeIn(m, scale=0.9) for m in H], rt=0.45)
        self.remove(*old.get_family(), *self.grounds)
        self.start_hook(H, now)
        self.at(END - 0.02)
