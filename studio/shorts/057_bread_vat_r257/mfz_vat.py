"""Short 057: R2.57 VAT on white bread, R0 on brown. White 700g R19.69, brown R17.56 (NAMC Food Basket Nov 2026, Oct 2026 Stats SA
prices). VAT 15% (SARS) inside the price: 19.69 x 15/115 = R2.57. Brown bread zero-rated (VAT Act Sch. 2 Part B; SARS BGR 46); white bread
wheat flour zero-rated from 1 April 2019 (National Treasury PQ 85, 2024). Built from main24 (bread and inflation).
New in this Short: stacked price bar, kinetic formula, SARS logo card, 52-week ring, flour bag, receipt; rising-coin texture."""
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
config.background_color = "#1E0F4F"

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




CRUST, CRUST_D, CRUMB = "#E39A45", "#B8682A", "#FFE2A8"


def loaf(s=1.0, col=CRUST, dark=CRUST_D):
    """A flat 2D loaf of white bread seen from the side: a tin body with a domed top and three score marks."""
    body = RoundedRectangle(corner_radius=0.22 * s, width=2.6 * s, height=1.25 * s, stroke_width=0, fill_color=dark, fill_opacity=1).shift(DOWN * 0.35 * s)
    dome = Ellipse(width=2.9 * s, height=1.5 * s, stroke_width=0, fill_color=col, fill_opacity=1).shift(UP * 0.25 * s)
    shine = Ellipse(width=1.3 * s, height=0.32 * s, stroke_width=0, fill_color=CRUMB, fill_opacity=0.55).shift(UP * 0.62 * s + LEFT * 0.45 * s)
    cuts = VGroup(*[Line([x * s - 0.18 * s, 0.05 * s, 0], [x * s + 0.18 * s, 0.6 * s, 0], stroke_width=9 * s, color=CRUMB, stroke_opacity=0.8)
                    for x in (-0.7, 0, 0.7)])
    return VGroup(body, dome, shine, cuts)


def mini_loaf(s=0.3, col=CRUST, dark=CRUST_D):
    body = RoundedRectangle(corner_radius=0.25 * s, width=2.6 * s, height=1.2 * s, stroke_width=0, fill_color=dark, fill_opacity=1).shift(DOWN * 0.35 * s)
    dome = Ellipse(width=2.9 * s, height=1.5 * s, stroke_width=0, fill_color=col, fill_opacity=1).shift(UP * 0.25 * s)
    cuts = VGroup(*[Line([x * s - 0.2 * s, 0.1 * s, 0], [x * s + 0.2 * s, 0.6 * s, 0], stroke_width=max(2, 14 * s), color=CRUMB, stroke_opacity=0.85)
                    for x in (-0.7, 0, 0.7)])
    return VGroup(body, dome, cuts)


def note(s=1.0, txt="R100"):
    """A stylised note of our own design (not a real banknote): mint card, gold seal, big value."""
    c = RoundedRectangle(corner_radius=0.3 * s, width=4.6 * s, height=2.3 * s, stroke_width=0, fill_color=MINT, fill_opacity=1)
    inner = RoundedRectangle(corner_radius=0.2 * s, width=4.1 * s, height=1.8 * s, stroke_width=5 * s, color=MINT_D, fill_opacity=0)
    seal = VGroup(Circle(radius=0.55 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1),
                  Circle(radius=0.38 * s, stroke_width=4 * s, color=GOLD_D, fill_opacity=0)).move_to([-1.35 * s, 0, 0])
    v = bold(txt, NAVY, 0.95 * s).move_to([0.6 * s, 0, 0])
    g = VGroup(c, inner, seal, v)
    return g


def price_tag(txt, s=1.0, col=GOLD):
    body = Polygon([-1.2 * s, 0.55 * s, 0], [1.0 * s, 0.55 * s, 0], [1.45 * s, 0, 0], [1.0 * s, -0.55 * s, 0], [-1.2 * s, -0.55 * s, 0],
                   stroke_width=0, fill_color=col, fill_opacity=1).round_corners(0.12 * s)
    hole = Circle(radius=0.11 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([1.05 * s, 0, 0])
    t = fitw(bold(txt, NAVY, 0.62 * s), 1.95 * s).move_to([-0.12 * s, 0, 0])
    return VGroup(body, hole, t)


def tin(s=1.0):
    body = RoundedRectangle(corner_radius=0.3 * s, width=3.4 * s, height=2.2 * s, stroke_width=0, fill_color=CYAN_D, fill_opacity=1)
    band = RoundedRectangle(corner_radius=0.1 * s, width=3.4 * s, height=0.35 * s, stroke_width=0, fill_color=PINK, fill_opacity=1).shift(DOWN * 0.3 * s)
    dots = VGroup(*[Dot([x * s, 0.45 * s, 0], radius=0.09 * s, color=CREAM) for x in (-1.0, -0.5, 0, 0.5, 1.0)])
    lid = RoundedRectangle(corner_radius=0.2 * s, width=3.7 * s, height=0.45 * s, stroke_width=0, fill_color=CYAN, fill_opacity=1).move_to([0, 1.2 * s, 0])
    g = VGroup(body, band, dots)
    g.lid = lid
    return g


def wheat(s=1.0, col=GOLD):
    stem = Line([0, -1.3 * s, 0], [0, 0.9 * s, 0], stroke_width=8 * s, color=GOLD_D)
    grains = VGroup()
    for k in range(5):
        y = (0.75 - 0.33 * k) * s
        for side in (-1, 1):
            grains.add(Ellipse(width=0.26 * s, height=0.48 * s, stroke_width=0, fill_color=col, fill_opacity=1).rotate(-side * 0.5).move_to([side * 0.16 * s, y, 0]))
    grains.add(Ellipse(width=0.24 * s, height=0.46 * s, stroke_width=0, fill_color=col, fill_opacity=1).move_to([0, 1.05 * s, 0]))
    return VGroup(stem, grains)


def mill(s=1.0):
    house = Polygon([-0.8 * s, -1.2 * s, 0], [0.8 * s, -1.2 * s, 0], [0.55 * s, 0.6 * s, 0], [-0.55 * s, 0.6 * s, 0], stroke_width=0,
                    fill_color=VIOLET, fill_opacity=1).round_corners(0.1 * s)
    door = RoundedRectangle(corner_radius=0.1 * s, width=0.45 * s, height=0.6 * s, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).move_to([0, -0.9 * s, 0])
    blades = VGroup(*[RoundedRectangle(corner_radius=0.08 * s, width=0.28 * s, height=1.2 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
                      .shift(UP * 0.6 * s).rotate(a, about_point=ORIGIN) for a in (0, PI / 2, PI, 3 * PI / 2)]).move_to([0, 0.6 * s, 0])
    hub = Dot([0, 0.6 * s, 0], radius=0.12 * s, color=GOLD)
    g = VGroup(house, door, blades, hub)
    g.blades = blades
    return g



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
        self.add(ground(MAG_T, MAG_B).set_z_index(-20))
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
        # texture new to this Short: small coins rising and turning (a slow 'tax drift'), at three depths
        cs = VGroup()
        for i in range(22):
            depth = random.choice([0.5, 0.8, 1.2])
            c = Ellipse(width=0.34 * depth, height=0.34 * depth, stroke_width=0, fill_color=random.choice([GOLD, GOLD_L, CORAL, MINT]), fill_opacity=1)
            c.set_opacity(0.10 + 0.12 * depth)
            c.x0, c.y0, c.v, c.f, c.d = random.uniform(-4.4, 4.4), random.uniform(-8.2, 8.2), 0.2 * depth + 0.06, random.uniform(1.0, 2.2), depth
            c.add_updater(lambda m, dt: m.stretch_to_fit_width(0.34 * m.d * max(0.15, abs(math.cos(now() * m.f + m.y0))))
                          .move_to([m.x0 + 0.3 * math.sin(now() * 0.5 + m.y0), (m.y0 + m.v * now() + 8.2) % 16.4 - 8.2, 0]))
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
            return fitw(label(txt, CREAM, 0.28), 8.3).set_opacity(0.85).move_to([0, y, 0])

        def tracker_text(vt, fmt, color, h, pos, w=7.5):
            return always_redraw(lambda: fitw(bold(fmt(vt.get_value()), color, h), w).move_to(pos))
        return now, swap_ground, src, tracker_text


BROWN_C, BROWN_D = "#9A5A2E", "#6B3A1C"


def photo_card(path, w, cap):
    img = ImageMobject(path)
    img.scale_to_fit_width(w)
    fr = RoundedRectangle(corner_radius=0.18, width=w + 0.3, height=img.height + 0.85, stroke_width=0, fill_color="#FFFFFF", fill_opacity=1)
    img.move_to(fr.get_center() + UP * 0.25)
    t = fitw(label(cap, NAVY, 0.26), w).move_to(fr.get_bottom() + UP * 0.3)
    return Group(fr, img, t)


def badge(txt, color, r=0.95, tc=NAVY, sub=None):
    c = Circle(radius=r, stroke_width=0, fill_color=color, fill_opacity=1)
    ring = Circle(radius=r * 0.84, stroke_width=6, color=CREAM, stroke_opacity=0.7)
    t = fitw(bold(txt, tc, r * 0.62), r * 1.5).move_to(c.get_center() + (UP * 0.14 * r if sub else 0))
    g = VGroup(c, ring, t)
    if sub:
        g.add(fitw(label(sub, tc, r * 0.26), r * 1.3).move_to(c.get_center() + DOWN * 0.42 * r))
    return g


def flour_bag(s=1.0):
    sack = RoundedRectangle(corner_radius=0.45 * s, width=2.8 * s, height=3.4 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
    top = Polygon([-1.4 * s, 1.5 * s, 0], [1.4 * s, 1.5 * s, 0], [1.1 * s, 2.0 * s, 0], [-1.1 * s, 2.0 * s, 0], stroke_width=0,
                  fill_color="#E8DCC4", fill_opacity=1).round_corners(0.1 * s)
    band = RoundedRectangle(corner_radius=0.12 * s, width=2.8 * s, height=0.9 * s, stroke_width=0, fill_color=CYAN_D, fill_opacity=1).shift(DOWN * 0.1 * s)
    w = wheat(0.45 * s).move_to([0, 0.95 * s, 0])
    t1 = fitw(bold("WHITE BREAD", CREAM, 0.34 * s), 2.4 * s).move_to(band.get_center() + UP * 0.17 * s)
    t2 = fitw(bold("FLOUR", CREAM, 0.3 * s), 2.4 * s).move_to(band.get_center() + DOWN * 0.2 * s)
    dust = VGroup(*[Dot([x * s, -1.25 * s, 0], radius=0.05 * s, color="#E8DCC4") for x in (-0.8, -0.3, 0.3, 0.8)])
    return VGroup(top, sack, band, w, t1, t2, dust)


def receipt(s=1.0):
    p = RoundedRectangle(corner_radius=0.12 * s, width=3.4 * s, height=4.4 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
    rows = VGroup()
    for k, (a, b) in enumerate([("ITEM", "PRICE"), ("", ""), ("", ""), ("", "")]):
        y = 1.6 * s - 0.55 * k * s
        if k == 0:
            rows.add(label("TOTAL INCL. VAT", NAVY, 0.24 * s).move_to([0, y, 0]))
        else:
            rows.add(RoundedRectangle(corner_radius=0.05, width=1.6 * s, height=0.16 * s, stroke_width=0, fill_color="#C9C1B0", fill_opacity=1).move_to([-0.6 * s, y, 0]),
                     RoundedRectangle(corner_radius=0.05, width=0.7 * s, height=0.16 * s, stroke_width=0, fill_color="#C9C1B0", fill_opacity=1).move_to([1.0 * s, y, 0]))
    teeth = VGroup(*[Triangle(stroke_width=0, fill_color=CREAM, fill_opacity=1).scale(0.14 * s).rotate(PI).move_to([x * s, -2.28 * s, 0])
                     for x in np.linspace(-1.5, 1.5, 9)])
    return VGroup(p, teeth, rows)


class MFZ_VAT(MFZ_BASE):
    def hook_layout(self):
        h1 = fitw(bold("R2.57 VAT", GOLD, 1.6), 7.6).move_to([0, 5.6, 0])
        h2 = fitw(bold("ON WHITE BREAD", CREAM, 0.75), 7.4).move_to([0, 4.3, 0])
        gl = glow([0, 0.4, 0], 3.8, GOLD, peak=0.28)
        shelf = RoundedRectangle(corner_radius=0.1, width=8.0, height=0.28, stroke_width=0, fill_color=CREAM, fill_opacity=0.85).move_to([0, -0.95, 0])
        wl = loaf(1.3).move_to([-2.0, 0.25, 0])
        bl = loaf(1.3, BROWN_C, BROWN_D).move_to([2.0, 0.25, 0])
        b1 = badge("R2.57", CORAL, 1.0, CREAM, "VAT").move_to([-2.0, 2.7, 0])
        b2 = badge("R0", MINT, 1.0, NAVY, "VAT").move_to([2.0, 2.7, 0])
        l1 = bold("WHITE", CREAM, 0.55).move_to([-2.0, -1.75, 0])
        l2 = bold("BROWN", GOLD_L, 0.55).move_to([2.0, -1.75, 0])
        same = pill("SAME SHELF. DIFFERENT TAX.", GOLD, 7.0, 0.8).move_to([0, -2.85, 0])
        l2 = VGroup(l2, same)
        return h1, h2, gl, shelf, wl, bl, b1, b2, l1, l2

    def start_hook(self, H, now):
        h1, h2, gl, shelf, wl, bl, b1, b2, l1, l2 = H
        gl.w0 = gl.width
        gl.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(now() * 2.6))))
        self.bob(h1, 0.03, 0.5)
        self.bob(h2, 0.03, 0.6)
        self.bob(wl, 0.06, 0.55, 0.01)
        self.bob(bl, 0.06, 0.62, 0.01)
        for b, ph in ((b1, 0), (b2, 1.3)):
            b.c0 = b.get_center(); b.ph = ph
            b.add_updater(lambda m: m.move_to(m.c0 + UP * 0.09 * math.sin(now() * 2.4 + m.ph)))

    def construct(self):
        random.seed(57)
        self.t = 0.0
        now, swap_ground, src, tracker_text = self.setup_world()

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        self.add(*H)
        self.start_hook(H, now)
        h1, h2, gl, shelf, wl, bl, b1, b2, l1, l2 = H
        self.W(0.15)
        self.P(Indicate(VGroup(b1, wl), scale_factor=1.07, color=CORAL), rt=0.6)
        self.at(wt("hook", "Zero") - 0.1)
        self.P(Indicate(VGroup(b2, bl), scale_factor=1.12, color=MINT), Flash(b2.get_center(), color=MINT, flash_radius=1.5, line_length=0.35), rt=0.5)

        # ---------- PRICE: R19.69 on average; 15% VAT already inside ----------
        self.at("price")
        self.out(*H, extra=[swap_ground(TEAL_T, TEAL_B)])
        pc = photo_card(os.path.join(HERE_IMG, "ph_white_c.jpg"), 3.3, "PHOTO: WHITE BREAD").rotate(0.06).move_to([-2.3, 4.6, 0])
        lf = loaf(1.35).move_to([1.4, 3.3, 0])
        self.P(FadeIn(pc, shift=RIGHT * 0.6, scale=0.9), FadeIn(lf, shift=UP * 0.5), rt=0.4, rate_func=rate_functions.ease_out_back)
        pc.c0 = pc.get_center()
        pc.add_updater(lambda m: m.move_to(m.c0 + UP * 0.05 * math.sin(now() * 1.9)))
        self.bob(lf, 0.05, 0.55, 0.01)
        pv = ValueTracker(0)
        pt = tracker_text(pv, lambda v: f"R{v:.2f}", GOLD, 1.3, [1.4, 1.05, 0], 4.5)
        self.add(pt)
        self.at(wt("price", "19") - 0.3)
        self.P(pv.animate.set_value(19.69), rt=1.0, rate_func=rate_functions.ease_out_cubic)
        al = label("a 700 g white loaf, on average", CREAM, 0.34).move_to([0, -0.05, 0])
        self.P(FadeIn(al), Flash([1.4, 1.05, 0], color=GOLD, flash_radius=2.0, line_length=0.35), rt=0.3)
        s1 = src("Oct 2026 average: R19.69 (NAMC Food Basket, Stats SA prices)")
        self.P(FadeIn(s1), rt=0.2)
        # the stacked bar: price before VAT + the VAT inside
        BX, BY, BW = -3.6, -1.7, 7.2
        ex = 17.12 / 19.69 * BW
        bar_a = RoundedRectangle(corner_radius=0.2, width=ex, height=1.0, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to([BX + ex / 2, BY, 0])
        bar_b = RoundedRectangle(corner_radius=0.2, width=BW - ex, height=1.0, stroke_width=0, fill_color=CORAL, fill_opacity=1).move_to([BX + ex + (BW - ex) / 2, BY, 0])
        ta = bold("R17.12 BREAD", NAVY, 0.46).move_to(bar_a)
        tb = bold("VAT", CREAM, 0.4).move_to(bar_b)
        self.at(wt("price", "15") - 0.2)
        self.P(GrowFromEdge(bar_a, LEFT), FadeIn(ta), rt=0.45)
        self.at(wt("price", "inside") - 0.3)
        self.P(GrowFromEdge(bar_b, LEFT), FadeIn(tb, scale=1.4), rt=0.4, rate_func=rate_functions.ease_out_back)
        ins = pill("15% VAT IS INSIDE", CORAL, 5.4, 0.75, CREAM).move_to([0, -0.75, 0])
        self.P(FadeIn(ins, shift=UP * 0.2), rt=0.25)
        bar_b.add_updater(lambda m: m.set_fill(opacity=0.75 + 0.25 * math.sin(now() * 5)))
        self.bob(ins, 0.03, 0.7)

        # ---------- MATH: price x 15 / 115 = R2.57 for SARS ----------
        self.at("math")
        self.out(pc, lf, pt, al, s1, bar_a, bar_b, ta, tb, ins, extra=[swap_ground(NAVY_T, NAVY_B)])
        ww = bold("WE WORKED IT OUT", GOLD_L, 0.6).move_to([0, 6.1, 0])
        self.P(FadeIn(ww, shift=DOWN * 0.2), rt=0.3)
        self.bob(ww, 0.03, 0.5)
        f1 = bold("R19.69", CREAM, 1.0).move_to([0, 4.4, 0])
        f2 = bold("× 15", GOLD, 1.0).move_to([0, 3.0, 0])
        f3 = bold("÷ 115", GOLD, 1.0).move_to([0, 1.6, 0])
        self.at(wt("math", "price") - 0.15)
        self.P(FadeIn(f1, shift=UP * 0.6, scale=1.3), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.at(wt("math", "times") - 0.1)
        self.P(FadeIn(f2, shift=UP * 0.6, scale=1.3), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.at(wt("math", "divided") - 0.1)
        self.P(FadeIn(f3, shift=UP * 0.6, scale=1.3), rt=0.3, rate_func=rate_functions.ease_out_back)
        for k, m in enumerate((f1, f2, f3)):
            m.c0 = m.get_center(); m.k = k
            m.add_updater(lambda x: x.move_to(x.c0 + RIGHT * 0.06 * math.sin(now() * 2.2 + x.k)))
        ln = Line([-2.4, 0.75, 0], [2.4, 0.75, 0], stroke_width=10, color=CREAM)
        self.P(Create(ln), rt=0.25)
        rv = ValueTracker(0)
        rt_ = tracker_text(rv, lambda v: f"= R{v:.2f}", CORAL, 1.25, [0, -0.35, 0], 6)
        self.at(wt("math", "2") - 0.45)
        self.add(rt_)
        self.P(rv.animate.set_value(2.57), rt=0.7, rate_func=rate_functions.ease_out_cubic)
        self.P(Flash([0, -0.35, 0], color=CORAL, flash_radius=2.2, line_length=0.4), rt=0.3)
        lc = logo_card(os.path.join(HERE_IMG, "logo_sars.png"), 4.4).move_to([0, -2.3, 0])
        coin = VGroup(Circle(radius=0.38, stroke_width=0, fill_color=GOLD, fill_opacity=1), bold("R", NAVY, 0.4)).move_to([0, -0.35, 0])
        self.at(wt("math", "SARS") - 0.3)
        self.P(FadeIn(lc, shift=UP * 0.4, scale=0.9), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.add(coin)
        self.P(coin.animate.move_to(lc.get_center()).scale(0.5).set_opacity(0), rt=0.4, rate_func=rate_functions.ease_in_quad)
        lc.c0 = lc.get_center()
        lc.add_updater(lambda m: m.move_to(m.c0 + UP * 0.04 * math.sin(now() * 2.2)))
        s2 = src("Our sum: R19.69 x 15 / 115 = R2.568 (VAT 15%, SARS)")
        self.P(FadeIn(s2), rt=0.2)

        # ---------- BROWN: no VAT at all; the VAT Act zero-rates it ----------
        self.at("brown")
        rt_.clear_updaters()
        self.out(ww, f1, f2, f3, ln, rt_, lc, coin, s2, extra=[swap_ground(GREEN_T, GREEN_B)])
        bp = photo_card(os.path.join(HERE_IMG, "ph_brown_c.jpg"), 3.0, "PHOTO: BROWN BREAD").rotate(-0.05).move_to([2.25, 3.5, 0])
        bloaf = loaf(1.3, BROWN_C, BROWN_D).move_to([-1.9, 2.6, 0])
        self.P(FadeIn(bloaf, shift=UP * 0.5), FadeIn(bp, shift=LEFT * 0.6, scale=0.9), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(bloaf, 0.05, 0.6, 0.01)
        bp.c0 = bp.get_center()
        bp.add_updater(lambda m: m.move_to(m.c0 + UP * 0.05 * math.sin(now() * 1.8 + 1)))
        st = badge("R0", MINT, 1.15, NAVY, "VAT").move_to([-1.9, 5.4, 0])
        self.at(wt("brown", "no") - 0.2)
        self.P(FadeIn(st, scale=1.8), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.P(Flash(st.get_center(), color=MINT, flash_radius=1.7, line_length=0.35), rt=0.3)
        st.add_updater(lambda m, dt: m.rotate(0.15 * math.cos(now() * 2.0) * dt))
        zr = pill("ZERO-RATED BY THE VAT ACT", MINT, 7.2, 0.85).move_to([0, -0.4, 0])
        self.at(wt("brown", "Act") - 0.4)
        self.P(FadeIn(zr, shift=UP * 0.3, scale=1.2), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(zr, 0.03, 0.6)
        s3 = src("SARS BGR 46: brown bread is zero-rated (VAT Act, Sch. 2 Part B)")
        self.P(FadeIn(s3), rt=0.2)

        # ---------- CHEAPER: R17.56, R2.13 less a loaf ----------
        self.at("cheaper")
        self.out(bp, bloaf, st, zr, s3, extra=[swap_ground(VIOLET_T, VIOLET_B)])
        sh = fitw(bold("ON THE SHELF", CREAM, 0.75), 6).move_to([0, 6.2, 0])
        self.P(FadeIn(sh, shift=DOWN * 0.2), rt=0.3)
        self.bob(sh, 0.03, 0.5)
        BASE = -2.4
        U = 5.0 / 19.69
        fl = RoundedRectangle(corner_radius=0.06, width=8.0, height=0.12, stroke_width=0, fill_color=CREAM, fill_opacity=0.6).move_to([0, BASE - 0.06, 0])
        cw = RoundedRectangle(corner_radius=0.25, width=2.4, height=19.69 * U, stroke_width=0, fill_color=CORAL, fill_opacity=1).move_to([-2.0, BASE + 19.69 * U / 2, 0])
        mw = mini_loaf(0.42).move_to(cw.get_top() + DOWN * 0.7)
        tw = bold("R19.69", CREAM, 0.6).move_to(cw.get_center() + DOWN * 0.3)
        lw = label("white", CREAM, 0.36).move_to([-2.0, BASE - 0.4, 0])
        self.P(FadeIn(fl), GrowFromEdge(cw, DOWN), FadeIn(mw), FadeIn(tw), FadeIn(lw), rt=0.45)
        bv = ValueTracker(0.5)
        cb = always_redraw(lambda: RoundedRectangle(corner_radius=0.25, width=2.4, height=bv.get_value() * U, stroke_width=0, fill_color=MINT, fill_opacity=1)
                           .move_to([2.0, BASE + bv.get_value() * U / 2, 0]))
        tbv = always_redraw(lambda: bold(f"R{bv.get_value():.2f}", NAVY, 0.6).move_to([2.0, BASE + bv.get_value() * U / 2 - 0.3, 0]))
        lb = label("brown", CREAM, 0.36).move_to([2.0, BASE - 0.4, 0])
        self.add(cb, tbv, lb)
        self.at(wt("cheaper", "17") - 0.35)
        self.P(bv.animate.set_value(17.56), rt=0.9, rate_func=rate_functions.ease_out_cubic)
        mb = mini_loaf(0.42, BROWN_C, BROWN_D).move_to([2.0, BASE + 17.56 * U - 0.7, 0])
        self.P(FadeIn(mb, scale=1.3), rt=0.2)
        self.bob(mw, 0.05, 0.7); self.bob(mb, 0.05, 0.8)
        gap = DashedLine([2.0 - 1.4, BASE + 19.69 * U, 0], [2.0 + 1.3, BASE + 19.69 * U, 0], dash_length=0.15, stroke_width=6, color=GOLD_L)
        br = Arrow([3.5, BASE + 19.69 * U + 0.05, 0], [3.5, BASE + 17.56 * U - 0.05, 0], buff=0, stroke_width=10, color=GOLD, max_tip_length_to_length_ratio=0.35)
        tl = VGroup(bold("R2.13", GOLD, 0.8), bold("LESS", CREAM, 0.5)).arrange(DOWN, buff=0.05).move_to([1.2, BASE + 19.69 * U + 1.05, 0])
        self.at(wt("cheaper", "2") - 0.3)
        self.P(Create(gap), GrowArrow(br), FadeIn(tl, scale=1.4), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(tl, 0.04, 0.6)
        s4 = src("NAMC Food Basket, Oct 2026: brown 700g R17.56, white R19.69")
        self.P(FadeIn(s4), rt=0.2)

        # ---------- YEAR: one loaf a week, over R110 a year ----------
        self.at("year")
        cb.clear_updaters(); tbv.clear_updaters()
        self.out(sh, fl, cw, mw, tw, lw, cb, tbv, lb, mb, gap, br, tl, s4, extra=[swap_ground(MAG_T, MAG_B)])
        hd = fitw(bold("ONE LOAF A WEEK", CREAM, 0.8), 7.4).move_to([0, 6.2, 0])
        self.P(FadeIn(hd, shift=DOWN * 0.2), rt=0.3)
        self.bob(hd, 0.03, 0.5)
        C0 = np.array([0, 1.6, 0])
        ring = VGroup(*[Dot(C0 + 3.0 * np.array([math.sin(TAU * k / 52), math.cos(TAU * k / 52), 0]), radius=0.11, color=CREAM).set_opacity(0.3) for k in range(52)])
        self.P(LaggedStart(*[FadeIn(d, scale=0.3) for d in ring], lag_ratio=0.01), rt=0.4)
        wk = ValueTracker(0)
        yv = tracker_text(wk, lambda v: f"R{v * 2.13:.2f}", GOLD, 1.35, C0 + UP * 0.25, 4.2)
        yl = always_redraw(lambda: label(f"week {int(round(wk.get_value()))} of 52", CREAM, 0.34).move_to(C0 + DOWN * 0.9))
        self.add(yv, yl)

        def light(m):
            for k, d in enumerate(ring):
                if k < wk.get_value():
                    d.set_color(GOLD).set_opacity(1)
        ring.add_updater(light)
        self.at(wt("year", "White") - 0.3)
        self.P(wk.animate.set_value(52), rt=2.2, rate_func=rate_functions.ease_in_out_sine)
        ov = pill("OVER R110 A YEAR", GOLD, 6.0, 0.9).move_to([0, -2.2, 0])
        self.P(FadeIn(ov, scale=1.3), Flash(C0, color=GOLD, flash_radius=3.4, line_length=0.4), rt=0.35)
        self.bob(ov, 0.04, 0.6)
        ring.clear_updaters()
        ring.add_updater(lambda m, dt: m.rotate(0.25 * dt, about_point=C0))
        s5 = src("52 x R2.13 = R110.76 more for white (our sum)")
        self.P(FadeIn(s5), rt=0.2)

        # ---------- TWIST: white bread flour zero-rated since 2019; the flour, not the loaf ----------
        self.at("twist")
        yv.clear_updaters(); yl.clear_updaters()
        self.out(hd, ring, yv, yl, ov, s5, extra=[swap_ground(PLUM_T, PLUM_B)])
        tw2 = fitw(bold("THE TWIST", GOLD, 1.2), 7).move_to([0, 6.0, 0])
        self.P(FadeIn(tw2, scale=1.5), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(tw2, 0.04, 0.55)
        fb = flour_bag(1.0).move_to([-2.0, 2.0, 0])
        yr = pill("SINCE 2019", CYAN, 3.2, 0.7).move_to([-2.0, -0.6, 0])
        self.at(wt("twist", "2019") - 0.3)
        self.P(FadeIn(fb, shift=UP * 0.6), FadeIn(yr, scale=1.2), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(fb, 0.05, 0.5, 0.01)
        fz = badge("0%", MINT, 0.8, NAVY, "VAT").move_to([-0.6, 3.9, 0])
        self.at(wt("twist", "zero") - 0.2)
        self.P(FadeIn(fz, scale=1.8), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(fz, 0.06, 0.8)
        wl2 = loaf(1.05).move_to([2.2, 1.6, 0])
        wz = badge("15%", CORAL, 0.8, CREAM, "VAT").move_to([3.0, 3.5, 0])
        self.at(wt("twist", "Not") - 0.25)
        self.P(FadeIn(wl2, shift=LEFT * 0.8), FadeIn(wz, scale=1.8), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(wl2, 0.05, 0.6, 0.01)
        wz.add_updater(lambda m, dt: m.rotate(0.2 * math.cos(now() * 2.3) * dt))
        nl = label("the loaf", CREAM, 0.4).move_to([2.2, -0.6, 0])
        self.P(FadeIn(nl), rt=0.2)
        s6 = src("National Treasury, PQ 85 (2024): white bread wheat flour zero-rated from 1 April 2019")
        self.P(FadeIn(s6), rt=0.2)

        # ---------- RULE: works on any price with VAT ----------
        self.at("rule")
        self.out(tw2, fb, yr, fz, wl2, wz, nl, s6, extra=[swap_ground(NAVY_T, NAVY_B)])
        rc = receipt(1.0).move_to([-2.3, 3.0, 0]).rotate(0.05)
        self.P(FadeIn(rc, shift=UP * 0.8), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(rc, 0.05, 0.5, 0.01)
        ap = VGroup(bold("ANY PRICE", CREAM, 0.75), bold("WITH VAT", GOLD_L, 0.75)).arrange(DOWN, buff=0.1).move_to([2.0, 3.6, 0])
        self.at(wt("rule", "any") - 0.2)
        self.P(FadeIn(ap, shift=LEFT * 0.4), rt=0.3)
        self.bob(ap, 0.03, 0.5)
        fm = VGroup(bold("PRICE", CREAM, 0.8), bold("× 15 ÷ 115", GOLD, 0.8)).arrange(RIGHT, buff=0.3)
        fitw(fm, 7.6).move_to([0, -0.1, 0])
        fbg = RoundedRectangle(corner_radius=0.3, width=8.2, height=1.5, stroke_width=0, fill_color=PANEL, fill_opacity=1).move_to(fm)
        eq = fitw(bold("= THE VAT INSIDE", CORAL, 0.75), 7).move_to([0, -1.6, 0])
        self.at(wt("rule", "times") - 0.2)
        self.P(FadeIn(fbg, scale=0.9), FadeIn(fm, shift=UP * 0.3), rt=0.3)
        self.P(FadeIn(eq, shift=UP * 0.2), Flash(fm.get_center(), color=GOLD, flash_radius=3.6, line_length=0.4), rt=0.4)
        fm.add_updater(lambda m: m.set_opacity(1))
        self.bob(eq, 0.04, 0.6)
        s7 = src("General information, not financial advice.")
        self.P(FadeIn(s7), rt=0.2)

        # ---------- GUIDE: full story, field to shelf (vertical journey) ----------
        self.at("guide")
        self.out(rc, ap, fm, fbg, eq, s7, extra=[swap_ground(TEAL_T, TEAL_B)])
        gp = pill("FULL STORY ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 6.2, 0])
        wh = wheat(0.9).move_to([-2.6, 3.9, 0])
        ml2 = mill(0.9).move_to([0, 3.0, 0])
        lf3 = loaf(0.75).move_to([2.6, 2.3, 0])
        path = VMobject(stroke_width=6, color=GOLD_L).set_points_smoothly([[-2.6, 2.4, 0], [-1.3, 1.7, 0], [0, 1.3, 0], [1.3, 1.5, 0], [2.6, 1.3, 0]])
        t_ = VGroup(bold("WHY BREAD WENT FROM", CREAM, 0.58), bold("R2.95 TO R19.69", GOLD, 0.8)).arrange(DOWN, buff=0.12).move_to([0, -0.6, 0])
        disc = src("General information, not financial advice.")
        self.P(FadeIn(gp, scale=1.2), LaggedStart(FadeIn(wh, shift=DOWN * 0.4), FadeIn(ml2, shift=DOWN * 0.4), FadeIn(lf3, shift=DOWN * 0.4), lag_ratio=0.25),
               Create(path), FadeIn(t_), FadeIn(disc), rt=0.6)
        ml2.blades.add_updater(lambda m, dt: m.rotate(-1.6 * dt, about_point=ml2.blades.get_center()))
        self.bob(wh, 0.04, 0.6, 0.03)
        self.bob(lf3, 0.05, 0.5)
        self.bob(gp, 0.04, 0.6)
        runner = Dot(radius=0.14, color=GOLD)
        runner.add_updater(lambda m: m.move_to(path.point_from_proportion((now() * 0.45) % 1)))
        self.add(runner)

        # ---------- LOOP ----------
        self.at("loop")
        old = Group(gp, wh, ml2, lf3, path, t_, disc, runner)
        for m in old.get_family():
            m.clear_updaters()
        H = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in self.grounds], *[FadeIn(m, scale=0.9) for m in H], rt=0.45)
        self.remove(*old.get_family(), *self.grounds)
        self.start_hook(H, now)
        self.at(END - 0.02)
