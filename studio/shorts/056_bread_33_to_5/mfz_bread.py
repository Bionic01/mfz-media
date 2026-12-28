"""Short 056: Same R100, 33 loaves then, 5 now. White bread 700g averaged R2.95 in 2000 (Stats SA via BusinessTech) and R19.69 in
October 2026 (NAMC Food Basket, Stats SA urban prices): R100 bought 33 loaves, now 5. CPI 5.4% in November 2026 (Stats SA P0141).
R100 in 2000 = about R385 today (BusinessTech, CPI 2026 / CPI 2000). Built from main24 (bread and inflation).
New props for the Shorts: loaf, stylised R100 note (never a real banknote), price tag, biscuit tin, wheat, mill; drifting-grain texture."""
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
config.background_color = "#1A1150"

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


class MFZ_BREAD(Scene):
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

    def grid(self, n, cols, s, dx, dy, center):
        g = VGroup()
        rows = (n + cols - 1) // cols
        for k in range(n):
            r, c = divmod(k, cols)
            g.add(mini_loaf(s).move_to(np.array(center) + np.array([(c - (cols - 1) / 2) * dx, ((rows - 1) / 2 - r) * dy, 0])))
        return g

    def hook_layout(self):
        h1 = fitw(bold("SAME R100", GOLD, 1.45), 7.6).move_to([0, 6.0, 0])
        h2 = VGroup(bold("33 LOAVES", CREAM, 1.0), bold("➜", GOLD_L, 0.8), bold("5", CORAL, 1.15)).arrange(RIGHT, buff=0.3)
        fitw(h2, 7.6).move_to([0, 4.4, 0])
        gl = glow([0, 2.6, 0], 3.2, GOLD, peak=0.30)
        nt = note(0.85).move_to([0, 2.65, 0]).rotate(-0.05)
        many = self.grid(33, 6, 0.24, 0.66, 0.44, [-1.95, -1.1, 0])
        few = self.grid(5, 1, 0.46, 1.0, 0.78, [2.55, -1.1, 0])
        l1 = bold("2000", GOLD_L, 0.55).move_to([-1.95, 1.4, 0])
        l2 = bold("TODAY", CORAL, 0.55).move_to([2.55, 1.4, 0])
        return h1, h2, gl, nt, many, few, l1, l2

    def start_hook(self, H, now):
        h1, h2, gl, nt, many, few, l1, l2 = H
        gl.w0 = gl.width
        gl.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(now() * 2.6))))
        self.bob(nt, 0.07, 0.5, 0.01)
        self.bob(h1, 0.05, 0.5)
        self.bob(h2, 0.04, 0.6)
        for k, m in enumerate(many):
            m.k = k; m.c0 = m.get_center()
            m.add_updater(lambda x: x.move_to(x.c0 + UP * 0.05 * math.sin(now() * 3 + x.k * 0.5)))
        for k, m in enumerate(few):
            m.k = k; m.c0 = m.get_center()
            m.add_updater(lambda x: x.move_to(x.c0 + UP * 0.08 * math.sin(now() * 2.4 + x.k * 1.1)))

    def construct(self):
        random.seed(56)
        self.t = 0.0

        def ground(c1, c2):
            r = Rectangle(width=9.4, height=16.4, stroke_width=0)
            r.set_fill(color=[c2, c1], opacity=1)
            r.set_sheen_direction(UP)
            return r
        self.add(ground(PLUM_T, PLUM_B).set_z_index(-20))
        clock = ValueTracker(0)
        clock.add_updater(lambda m, dt: m.increment_value(dt))
        self.add(clock)
        now = clock.get_value
        blobs = VGroup()
        for i, (c, x, y, r) in enumerate([(GOLD, 2.8, 5.0, 2.6), (PINK, -3.2, 1.0, 3.0), (CYAN, 2.6, -4.4, 3.2), (ORANGE, -3.0, 7.0, 2.2)]):
            b = glow([x, y, 0], r, c, layers=14, peak=0.15)
            b.base = np.array([x, y, 0.0]); b.k = i
            b.add_updater(lambda m: m.move_to(m.base + np.array([0.8 * math.sin(now() * 0.25 + m.k * 1.7), 0.7 * math.cos(now() * 0.2 + m.k), 0])))
            blobs.add(b)
        blobs.set_z_index(-15)
        self.add(blobs)
        # texture new to this Short: wheat grains drifting down and tumbling, at three depths
        gr = VGroup()
        for i in range(26):
            depth = random.choice([0.5, 0.8, 1.2])
            g = Ellipse(width=0.16 * depth, height=0.32 * depth, stroke_width=0, fill_color=random.choice([GOLD, GOLD_L, CRUMB, CREAM]), fill_opacity=1)
            g.set_opacity(0.12 + 0.13 * depth)
            g.x0, g.y0, g.v, g.w = random.uniform(-4.4, 4.4), random.uniform(-8.2, 8.2), 0.22 * depth + 0.08, random.uniform(-1.2, 1.2)
            g.add_updater(lambda m, dt: (m.rotate(m.w * dt), m.move_to([m.x0 + 0.35 * math.sin(now() * 0.6 + m.y0), (m.y0 - m.v * now() + 8.2) % 16.4 - 8.2, 0])))
            gr.add(g)
        gr.set_z_index(-14)
        self.add(gr)
        dots = VGroup()
        for i in range(24):
            d = Dot(radius=random.uniform(0.03, 0.06), color=random.choice([GOLD_L, CREAM, PINK]))
            d.move_to([random.uniform(-4.4, 4.4), random.uniform(-8, 8), 0]); d.k = random.uniform(0, TAU); d.f = random.uniform(1.2, 2.6)
            d.add_updater(lambda m: m.set_opacity(0.15 + 0.45 * (0.5 + 0.5 * math.sin(now() * m.f + m.k))))
            dots.add(d)
        dots.set_z_index(-13)
        self.add(dots)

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
            return fitw(label(txt, CREAM, 0.28), 8.3).set_opacity(0.85).move_to([0, y, 0])

        def tracker_text(vt, fmt, color, h, pos, w=7.5):
            return always_redraw(lambda: fitw(bold(fmt(vt.get_value()), color, h), w).move_to(pos))

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        self.add(*H)
        self.start_hook(H, now)
        h1, h2, gl, nt, many, few, l1, l2 = H
        self.W(0.2)
        self.P(Indicate(h1, scale_factor=1.06, color=GOLD_L), rt=0.6)
        self.at(wt("hook", "33") - 0.1)
        self.P(Indicate(VGroup(many, l1), scale_factor=1.05, color=GOLD_L), rt=0.5)
        self.at(wt("hook", "five") - 0.1)
        self.P(Indicate(VGroup(few, l2), scale_factor=1.12, color=CORAL), Flash(few.get_center(), color=CORAL, flash_radius=1.8, line_length=0.35), rt=0.5)

        # ---------- THEN: 2000, R2.95 a loaf, R100 bought 33 ----------
        self.at("then")
        self.out(*H, extra=[swap_ground(NAVY_T, NAVY_B)])
        cal = calendar(1.0, "2000").move_to([-2.6, 5.4, 0])
        cal[2].scale_to_fit_width(1.6)
        hd = fitw(bold("WHITE LOAF", CREAM, 0.75), 4.4).move_to([1.6, 5.75, 0])
        hd2 = label("700 g, on average", CREAM, 0.36).move_to([1.6, 4.95, 0])
        self.P(FadeIn(cal, shift=DOWN * 0.4), FadeIn(hd, shift=DOWN * 0.3), FadeIn(hd2), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(cal, 0.05, 0.5, 0.01)
        lf = loaf(1.25).move_to([-0.6, 1.9, 0])
        self.at(wt("then", "white") - 0.15)
        self.P(FadeIn(lf, shift=UP * 0.6, scale=0.8), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(lf, 0.05, 0.55, 0.01)
        tag = price_tag("R2.95", 1.05).move_to([2.6, 2.6, 0])
        string = always_redraw(lambda: Line(lf.get_right() + LEFT * 0.3 + UP * 0.2, tag[1].get_center(), stroke_width=4, color=CREAM))
        self.at(wt("then", "2") - 0.2)
        self.add(string)
        self.P(FadeIn(tag, shift=LEFT * 0.5, scale=1.3), rt=0.35, rate_func=rate_functions.ease_out_back)
        tag.add_updater(lambda m, dt: m.rotate(0.12 * math.cos(now() * 2.2) * dt))
        s1 = src("2000: R2.95 a 700g white loaf (Stats SA via BusinessTech)")
        self.P(FadeIn(s1), rt=0.2)
        # R100 note -> 33 loaves
        self.at(wt("then", "100") - 0.3)
        string.clear_updaters()
        self.P(lf.animate.scale(0.5).move_to([-2.9, 3.2, 0]), FadeOut(string), tag.animate.scale(0.7).move_to([-0.6, 3.2, 0]), FadeOut(hd2), rt=0.4)
        self.remove(string)
        nt2 = note(0.7).move_to([2.3, 3.2, 0])
        self.P(FadeIn(nt2, shift=LEFT * 0.8, scale=0.8), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(nt2, 0.05, 0.6, 0.01)
        g33 = self.grid(33, 6, 0.34, 1.0, 0.58, [0, -1.0, 0])
        cnt = ValueTracker(0)
        ct = tracker_text(cnt, lambda v: f"{int(round(v))} LOAVES", GOLD, 0.9, [0, 1.85, 0], 6)
        self.add(ct)
        self.at(wt("then", "bought") - 0.1)
        self.P(LaggedStart(*[FadeIn(m, shift=DOWN * 0.6 + RIGHT * 0.3, scale=0.5) for m in g33], lag_ratio=0.06), cnt.animate.set_value(33), rt=1.5, rate_func=rate_functions.linear)
        self.P(Flash([0, 1.85, 0], color=GOLD, flash_radius=2.6, line_length=0.4), rt=0.35)
        for k, m in enumerate(g33):
            m.k = k; m.c0 = m.get_center()
            m.add_updater(lambda x: x.move_to(x.c0 + UP * 0.05 * math.sin(now() * 3 + x.k * 0.5)))
        s1b = src("R100 / R2.95 = 33.9, so 33 whole loaves")
        self.P(FadeTransform(s1, s1b), rt=0.2)

        # ---------- NOW: the average is R19.69; the same R100 buys 5 ----------
        self.at("now")
        self.out(cal, hd, lf, tag, nt2, g33, ct, s1b, extra=[swap_ground(TEAL_T, TEAL_B)])
        cal2 = calendar(1.0, "2026").move_to([-2.6, 5.4, 0])
        cal2[2].scale_to_fit_width(1.6)
        hd3 = fitw(bold("TODAY", CREAM, 0.8), 4.4).move_to([1.6, 5.75, 0])
        hd4 = label("Oct 2026, urban average", CREAM, 0.34).move_to([1.6, 4.95, 0])
        lf2 = loaf(1.4).move_to([-0.4, 1.8, 0])
        self.P(FadeIn(cal2, shift=DOWN * 0.4), FadeIn(hd3, shift=DOWN * 0.3), FadeIn(hd4), FadeIn(lf2, shift=UP * 0.5), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(cal2, 0.05, 0.5, 0.01)
        self.bob(lf2, 0.05, 0.55, 0.01)
        pv = ValueTracker(2.95)
        tg = always_redraw(lambda: price_tag(f"R{pv.get_value():.2f}", 1.15, GOLD if pv.get_value() < 10 else CORAL).move_to([2.55, 3.0, 0]))
        self.add(tg)
        self.at(wt("now", "19") - 0.35)
        self.P(pv.animate.set_value(19.69), rt=1.1, rate_func=rate_functions.ease_out_cubic)
        up = Arrow([2.55, 0.9, 0], [2.55, 2.2, 0], buff=0, stroke_width=14, color=CORAL, max_tip_length_to_length_ratio=0.4)
        x6 = bold("6.7x", CORAL, 0.6).next_to(up, RIGHT, buff=0.15)
        self.P(GrowArrow(up), FadeIn(x6, scale=1.3), Flash([2.55, 3.0, 0], color=CORAL, flash_radius=1.8, line_length=0.35), rt=0.4)
        self.bob(x6, 0.04, 0.7)
        s2 = src("Oct 2026: R19.69 (NAMC Food Basket, Stats SA prices)")
        self.P(FadeIn(s2), rt=0.2)
        self.at(wt("now", "same") - 0.2)
        tg.clear_updaters()
        self.P(FadeOut(lf2), FadeOut(up), FadeOut(x6), FadeOut(hd4), tg.animate.scale(0.7).move_to([-0.6, 3.2, 0]), rt=0.35)
        self.remove(lf2, up, x6)
        nt3 = note(0.7).move_to([2.3, 3.2, 0])
        self.P(FadeIn(nt3, shift=LEFT * 0.8, scale=0.8), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(nt3, 0.05, 0.6, 0.01)
        g5 = self.grid(5, 5, 0.5, 1.6, 0.8, [0, 0.35, 0])
        c5 = ValueTracker(0)
        ct5 = tracker_text(c5, lambda v: f"{int(round(v))} LOAVES", CORAL, 0.9, [0, 1.85, 0], 6)
        self.add(ct5)
        self.P(LaggedStart(*[FadeIn(m, shift=DOWN * 0.6, scale=0.5) for m in g5], lag_ratio=0.15), c5.animate.set_value(5), rt=0.8)
        for k, m in enumerate(g5):
            m.k = k; m.c0 = m.get_center()
            m.add_updater(lambda x: x.move_to(x.c0 + UP * 0.07 * math.sin(now() * 2.6 + x.k * 1.1)))
        self.at(wt("now", "five") - 0.05)
        self.P(Flash([0, 1.85, 0], color=CORAL, flash_radius=2.6, line_length=0.4), Indicate(g5, scale_factor=1.08, color=CORAL), rt=0.45)
        s2b = src("R100 / R19.69 = 5.08, so 5 whole loaves")
        self.P(FadeTransform(s2, s2b), rt=0.2)

        # ---------- LOST: 28 loaves gone; the note didn't change, the prices did ----------
        self.at("lost")
        self.out(cal2, hd3, tg, nt3, g5, ct5, s2b, extra=[swap_ground(MAG_T, MAG_B)])
        gl33 = self.grid(33, 6, 0.36, 1.05, 0.62, [0, 2.2, 0])
        self.P(LaggedStart(*[FadeIn(m, scale=0.6) for m in gl33], lag_ratio=0.02), rt=0.4)
        gone = gl33[5:]
        self.at(wt("lost", "28") - 0.15)
        self.P(*[m.animate.set_color(CORAL).set_opacity(0.2) for m in gone], *[m.animate.scale(1.12) for m in gl33[:5]], rt=0.6)
        t28 = VGroup(bold("28 LOAVES", CORAL, 0.95), bold("GONE", CREAM, 0.7)).arrange(DOWN, buff=0.1).move_to([0, 5.9, 0])
        self.P(FadeIn(t28, scale=1.3), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(t28, 0.04, 0.6)
        for k, m in enumerate(gone):
            m.k = k
            m.add_updater(lambda x: x.set_opacity(0.14 + 0.1 * (0.5 + 0.5 * math.sin(now() * 3 + x.k * 0.4))))
        nt4 = note(0.65).move_to([-2.0, -1.6, 0])
        sm = pill("SAME NOTE", MINT, 3.0, 0.65).move_to([-2.0, -0.15, 0])
        self.at(wt("lost", "note") - 0.2)
        self.P(FadeIn(nt4, shift=UP * 0.5), FadeIn(sm, scale=1.3), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(nt4, 0.05, 0.6, 0.01)
        tg4 = price_tag("R19.69", 0.85, CORAL).move_to([2.1, -1.9, 0])
        upa = Arrow([2.1, -1.2, 0], [2.1, 0.2, 0], buff=0, stroke_width=14, color=CORAL, max_tip_length_to_length_ratio=0.4)
        self.at(wt("lost", "prices") - 0.2)
        self.P(FadeIn(tg4, shift=UP * 0.8), GrowArrow(upa), rt=0.35, rate_func=rate_functions.ease_out_back)
        tg4.add_updater(lambda m, dt: m.rotate(0.14 * math.cos(now() * 2.5) * dt))
        s3 = src("33 - 5 = 28 loaves (our sum)")
        self.P(FadeIn(s3), rt=0.2)

        # ---------- WHY: inflation, prices rise a little every year ----------
        self.at("why")
        self.out(gl33, t28, nt4, sm, tg4, upa, s3, extra=[swap_ground(GREEN_T, GREEN_B)])
        ti = fitw(bold("INFLATION", GOLD, 1.3), 7.5).move_to([0, 5.8, 0])
        self.P(FadeIn(ti, scale=1.4), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(ti, 0.04, 0.55)
        bars = VGroup()
        for k in range(7):
            h = 0.9 + 0.55 * k
            b = RoundedRectangle(corner_radius=0.15, width=0.85, height=h, stroke_width=0, fill_color=interpolate_color(ManimColor(GOLD), ManimColor(CORAL), k / 6), fill_opacity=1)
            b.move_to([-3.3 + 1.1 * k, -2.0 + h / 2, 0])
            bars.add(b)
        flr = RoundedRectangle(corner_radius=0.06, width=8.2, height=0.12, stroke_width=0, fill_color=CREAM, fill_opacity=0.6).move_to([0, -2.06, 0])
        ml = mini_loaf(0.3).next_to(bars[0], UP, buff=0.1)
        self.at(wt("why", "prices") - 0.2)
        self.add(flr)
        self.P(LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.18), FadeIn(ml), rt=1.4)
        # the loaf climbs the steps
        step = {"k": 0.0}
        ml.add_updater(lambda m, dt: m.next_to(bars[min(6, int((now() * 1.4) % 7))], UP, buff=0.12 + 0.08 * abs(math.sin(now() * 4.4))))
        yl = label("every year, a little higher", CREAM, 0.36).move_to([0, -2.6, 0])
        self.P(FadeIn(yl), rt=0.25)
        coin = VGroup(Circle(radius=0.9, stroke_width=0, fill_color=GOLD, fill_opacity=1), Circle(radius=0.7, stroke_width=6, color=GOLD_D, fill_opacity=0), bold("R1", NAVY, 0.6))
        coin.move_to([0, 3.2, 0])
        self.at(wt("why", "each") - 0.2)
        self.P(FadeIn(coin, scale=1.3), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.P(coin.animate.scale(0.62), rt=1.2, rate_func=rate_functions.ease_in_out_sine)
        bl = label("buys a little less", CORAL, 0.38).next_to(coin, RIGHT, buff=0.3)
        self.P(FadeIn(bl, shift=LEFT * 0.2), rt=0.25)

        # ---------- CPI: Stats SA, 5.4% in November ----------
        self.at("cpi")
        self.out(ti, bars, flr, ml, yl, coin, bl, extra=[swap_ground(VIOLET_T, VIOLET_B)])
        lc = logo_card(os.path.join(HERE_IMG, "logo_statssa.png"), 5.2).move_to([0, 4.9, 0])
        self.P(FadeIn(lc, shift=UP * 0.5, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        lc.base = lc.get_center()
        lc.add_updater(lambda m: m.move_to(m.base + UP * 0.05 * math.sin(now() * 2.2)))
        # a shopping basket of our own drawing, items bobbing
        bk = VGroup(Polygon([-1.5, 0.3, 0], [1.5, 0.3, 0], [1.15, -1.0, 0], [-1.15, -1.0, 0], stroke_width=0, fill_color=ORANGE, fill_opacity=1).round_corners(0.12),
                    Arc(radius=1.2, start_angle=0, angle=PI, stroke_width=14, color=ORANGE_D).shift(UP * 0.3))
        items = VGroup(mini_loaf(0.3).move_to([-0.7, 0.6, 0]), RoundedRectangle(corner_radius=0.08, width=0.45, height=0.9, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([0.1, 0.7, 0]),
                       Circle(radius=0.3, stroke_width=0, fill_color=CORAL, fill_opacity=1).move_to([0.75, 0.55, 0]))
        basket = VGroup(items, bk).move_to([2.3, -1.5, 0])
        pct = ValueTracker(0)
        pt = tracker_text(pct, lambda v: f"{v:.1f}%", GOLD, 1.8, [-1.2, 1.3, 0], 5)
        self.at(wt("cpi", "5.4") - 0.3)
        self.add(pt)
        self.P(pct.animate.set_value(5.4), FadeIn(basket, shift=UP * 0.5), rt=0.8, rate_func=rate_functions.ease_out_cubic)
        self.bob(basket, 0.06, 0.6, 0.02)
        ny = label("prices, a year to November 2026", CREAM, 0.36).move_to([-0.9, -0.05, 0])
        self.P(FadeIn(ny), Flash([-1.2, 1.3, 0], color=GOLD, flash_radius=2.4, line_length=0.4), rt=0.35)
        s4 = src("Stats SA, CPI November 2026: 5.4% a year")
        self.P(FadeIn(s4), rt=0.2)

        # ---------- R385: what R100 bought in 2000 costs about R385 today ----------
        self.at("r385")
        pt.clear_updaters()
        self.out(lc, basket, pt, ny, s4, extra=[swap_ground(NAVY_T, NAVY_B)])
        hdr = VGroup(bold("WHAT R100 BOUGHT", CREAM, 0.7), bold("IN 2000 NOW COSTS", CREAM, 0.7)).arrange(DOWN, buff=0.1).move_to([0, 5.6, 0])
        self.P(FadeIn(hdr, shift=DOWN * 0.3), rt=0.35)
        self.bob(hdr, 0.03, 0.5)
        BASE = -2.3
        U = 4.2 / 385
        b1 = RoundedRectangle(corner_radius=0.2, width=2.2, height=100 * U * 1.0, stroke_width=0, fill_color=MINT, fill_opacity=1).move_to([-2.0, BASE + 50 * U, 0])
        l1b = bold("R100", MINT, 0.55).next_to(b1, UP, buff=0.15)
        y1 = label("2000", CREAM, 0.36).move_to([-2.0, BASE - 0.35, 0])
        fl2 = RoundedRectangle(corner_radius=0.06, width=8.0, height=0.12, stroke_width=0, fill_color=CREAM, fill_opacity=0.6).move_to([0, BASE - 0.06, 0])
        self.P(FadeIn(fl2), GrowFromEdge(b1, DOWN), FadeIn(l1b), FadeIn(y1), rt=0.4)
        rv = ValueTracker(100)
        b2 = always_redraw(lambda: RoundedRectangle(corner_radius=0.2, width=2.2, height=max(0.05, rv.get_value() * U), stroke_width=0, fill_color=GOLD, fill_opacity=1)
                           .move_to([2.0, BASE + rv.get_value() * U / 2, 0]))
        l2b = always_redraw(lambda: bold("R" + str(int(round(rv.get_value()))), GOLD, 0.75).move_to([2.0, BASE + rv.get_value() * U + 0.5, 0]))
        y2 = label("2026", CREAM, 0.36).move_to([2.0, BASE - 0.35, 0])
        self.add(b2, l2b, y2)
        self.at(wt("r385", "385") - 0.5)
        self.P(rv.animate.set_value(385), rt=1.2, rate_func=rate_functions.ease_out_cubic)
        self.P(Flash([2.0, BASE + 385 * U + 0.5, 0], color=GOLD, flash_radius=1.6, line_length=0.35), rt=0.35)
        ab = label("about", CREAM, 0.34).move_to([0.25, BASE + 385 * U + 0.5, 0])
        self.P(FadeIn(ab), rt=0.2)
        s5 = src("R100 in 2000 = about R385 in 2026 (BusinessTech, Stats SA CPI)")
        self.P(FadeIn(s5), rt=0.2)

        # ---------- LESSON: money that sits still shrinks; does your savings rate beat inflation? ----------
        self.at("lesson")
        b2.clear_updaters(); l2b.clear_updaters()
        self.out(hdr, b1, l1b, y1, fl2, b2, l2b, y2, ab, s5, extra=[swap_ground(PLUM_T, PLUM_B)])
        tn = tin(1.15).move_to([0, 1.2, 0])
        lid = tn.lid.copy().scale(1.15).move_to([0, 1.2 + 1.2 * 1.15, 0])
        nt5 = note(0.62).move_to([0, 1.25, 0])
        self.P(FadeIn(tn, shift=UP * 0.5), FadeIn(lid), rt=0.35)
        self.bob(tn, 0.04, 0.5)
        self.P(lid.animate.shift(UP * 0.9 + RIGHT * 1.2).rotate(-0.35), FadeIn(nt5, shift=UP * 0.9), nt5.animate.shift(UP * 2.4), rt=0.45)
        self.at(wt("lesson", "shrinks") - 0.35)
        sh = fitw(bold("MONEY THAT SITS STILL SHRINKS", CORAL, 0.6), 8.0).move_to([0, 6.0, 0])
        self.P(FadeIn(sh, shift=DOWN * 0.2), nt5.animate.scale(0.55).set_opacity(0.7), rt=0.6)
        self.bob(sh, 0.03, 0.55)
        self.at("lesson")
        self.at(wt("lesson", "Check") - 0.2)
        self.out(tn, lid, nt5)
        BASE = -2.2
        rb1 = RoundedRectangle(corner_radius=0.2, width=2.4, height=2.4, stroke_width=0, fill_color=MINT, fill_opacity=1).move_to([-2.0, BASE + 1.2, 0])
        qm = bold("?", NAVY, 1.4).move_to(rb1)
        rl1 = fitw(label("your savings rate", CREAM, 0.36), 3.6).move_to([-2.0, BASE - 0.4, 0])
        rb2 = RoundedRectangle(corner_radius=0.2, width=2.4, height=3.2, stroke_width=0, fill_color=CORAL, fill_opacity=1).move_to([2.0, BASE + 1.6, 0])
        r54 = bold("5.4%", NAVY, 0.7).move_to(rb2)
        rl2 = label("inflation", CREAM, 0.36).move_to([2.0, BASE - 0.4, 0])
        fl3 = RoundedRectangle(corner_radius=0.06, width=8.0, height=0.12, stroke_width=0, fill_color=CREAM, fill_opacity=0.6).move_to([0, BASE - 0.06, 0])
        line = DashedLine([-3.6, BASE + 3.2, 0], [3.6, BASE + 3.2, 0], dash_length=0.2, stroke_width=6, color=GOLD_L)
        self.P(FadeIn(fl3), GrowFromEdge(rb1, DOWN), GrowFromEdge(rb2, DOWN), FadeIn(rl1), FadeIn(rl2), FadeIn(r54), FadeIn(qm, scale=1.4), rt=0.45)
        self.at(wt("lesson", "beat") - 0.2)
        bt = pill("ABOVE THE LINE?", GOLD, 5.2, 0.85).move_to([0, 3.4, 0])
        self.P(Create(line), FadeIn(bt, scale=1.3), rt=0.4)
        self.bob(bt, 0.04, 0.6)
        rb1.add_updater(lambda m: m.stretch_to_fit_height(2.4 + 1.3 * (0.5 + 0.5 * math.sin(now() * 2.2))).align_to([0, BASE, 0], DOWN))
        qm.add_updater(lambda m: m.move_to(rb1))
        s6 = src("General information, not financial advice.")
        self.P(FadeIn(s6), rt=0.2)

        # ---------- GUIDE: the full story, field to shelf ----------
        self.at("guide")
        self.out(sh, rb1, qm, rl1, rb2, r54, rl2, fl3, line, bt, s6, extra=[swap_ground(TEAL_T, TEAL_B)])
        gp = pill("FULL STORY ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 6.1, 0])
        wh = wheat(1.0).move_to([-2.9, 2.6, 0])
        ml2 = mill(1.0).move_to([0, 2.7, 0])
        shelf = VGroup(RoundedRectangle(corner_radius=0.08, width=2.2, height=0.2, stroke_width=0, fill_color=CREAM, fill_opacity=0.9).move_to([2.9, 1.6, 0]),
                       mini_loaf(0.32).move_to([2.45, 2.05, 0]), mini_loaf(0.32).move_to([3.35, 2.05, 0]), price_tag("R19.69", 0.42).move_to([2.9, 1.25, 0]))
        path = DashedLine([-2.9, 0.8, 0], [2.9, 0.8, 0], dash_length=0.18, stroke_width=6, color=GOLD_L)
        t_ = VGroup(bold("WHY BREAD WENT FROM", CREAM, 0.6), bold("R2.95 TO R19.69", GOLD, 0.75)).arrange(DOWN, buff=0.12).move_to([0, -0.6, 0])
        disc = src("General information, not financial advice.")
        self.P(FadeIn(gp, scale=1.2), LaggedStart(FadeIn(wh, shift=UP * 0.4), FadeIn(ml2, shift=UP * 0.4), FadeIn(shelf, shift=UP * 0.4), lag_ratio=0.25),
               Create(path), FadeIn(t_), FadeIn(disc), rt=0.6)
        ml2.blades.add_updater(lambda m, dt: m.rotate(-1.6 * dt, about_point=ml2.blades.get_center()))
        self.bob(wh, 0.04, 0.6, 0.03)
        self.bob(shelf, 0.04, 0.5)
        self.bob(gp, 0.04, 0.6)
        runner = Dot(radius=0.14, color=GOLD)
        runner.add_updater(lambda m: m.move_to([-2.9 + 5.8 * ((now() * 0.45) % 1), 0.8, 0]))
        self.add(runner)

        # ---------- LOOP ----------
        self.at("loop")
        old = Group(gp, wh, ml2, shelf, path, t_, disc, runner)
        for m in old.get_family():
            m.clear_updaters()
        H = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], *[FadeIn(m, scale=0.9) for m in H], rt=0.45)
        self.remove(*old.get_family(), *grounds)
        self.start_hook(H, now)
        self.at(END - 0.02)
