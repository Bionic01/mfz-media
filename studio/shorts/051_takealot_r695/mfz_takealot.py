"""Short 051: same R620 blender, pay the R75 delivery fee (R695) or add a R140 cover to reach Takealot's R750 free-delivery line (R760):
R65 more spent to avoid a R75 fee (calc.py). Built from main22 (Takealot story, live 25 Dec 16:00)."""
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





class MFZ_TAKEALOT(Scene):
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

    def blender(self, s=1.0):
        base = RoundedRectangle(corner_radius=0.3 * s, width=2.2 * s, height=1.3 * s, stroke_width=0, fill_color=VIOLET, fill_opacity=1).move_to([0, -1.75 * s, 0])
        knob = Circle(radius=0.22 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to([0, -1.75 * s, 0])
        feet = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=0.45 * s, height=0.16 * s, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).move_to([x * s, -2.45 * s, 0]) for x in (-0.7, 0.7)])
        jar_ = Polygon([-1.0 * s, 1.5 * s, 0], [1.0 * s, 1.5 * s, 0], [0.75 * s, -1.05 * s, 0], [-0.75 * s, -1.05 * s, 0], stroke_width=0, fill_color=CYAN, fill_opacity=0.35).round_corners(0.15 * s)
        handle = RoundedRectangle(corner_radius=0.2 * s, width=0.5 * s, height=1.7 * s, stroke_width=14 * s, stroke_color=CYAN_D, fill_opacity=0).move_to([1.15 * s, 0.3 * s, 0])
        lid = RoundedRectangle(corner_radius=0.15 * s, width=2.2 * s, height=0.4 * s, stroke_width=0, fill_color=CORAL, fill_opacity=1).move_to([0, 1.65 * s, 0])
        cap = RoundedRectangle(corner_radius=0.08 * s, width=0.6 * s, height=0.3 * s, stroke_width=0, fill_color=CORAL_D, fill_opacity=1).move_to([0, 1.95 * s, 0])
        fruit = VGroup(*[Circle(radius=r * s, stroke_width=0, fill_color=c, fill_opacity=1).move_to([x * s, y * s, 0])
                         for r, c, x, y in ((0.28, PINK, -0.3, -0.55), (0.24, MINT, 0.3, -0.6), (0.22, ORANGE, 0.0, -0.2), (0.2, GOLD_L, -0.35, 0.15), (0.22, PINK, 0.35, 0.1))])
        shine = RoundedRectangle(corner_radius=0.08 * s, width=0.16 * s, height=1.8 * s, stroke_width=0, fill_color=CREAM, fill_opacity=0.4).move_to([-0.6 * s, 0.3 * s, 0])
        g = VGroup(handle, feet, base, knob, fruit, jar_, shine, lid, cap)
        g.fruit = fruit
        return g

    def tag(self, txt, col, s=1.0):
        body = RoundedRectangle(corner_radius=0.25 * s, width=2.7 * s, height=1.3 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        hole = Circle(radius=0.12 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to(body.get_left() + RIGHT * 0.32 * s)
        t = fitw(bold(txt, NAVY, 0.75 * s), 1.9 * s).move_to(body.get_center() + RIGHT * 0.15 * s)
        return VGroup(body, hole, t)

    def van(self, s=1.0):
        box = RoundedRectangle(corner_radius=0.25 * s, width=2.8 * s, height=1.7 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([-0.5 * s, 0.25 * s, 0])
        cab = RoundedRectangle(corner_radius=0.3 * s, width=1.3 * s, height=1.25 * s, stroke_width=0, fill_color=CYAN, fill_opacity=1).move_to([1.45 * s, 0.03 * s, 0])
        win = RoundedRectangle(corner_radius=0.12 * s, width=0.6 * s, height=0.5 * s, stroke_width=0, fill_color=NAVY, fill_opacity=0.8).move_to([1.6 * s, 0.28 * s, 0])
        stripe = RoundedRectangle(corner_radius=0.05 * s, width=2.8 * s, height=0.18 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to([-0.5 * s, -0.25 * s, 0])
        parcel = VGroup(RoundedRectangle(corner_radius=0.06 * s, width=0.8 * s, height=0.6 * s, stroke_width=0, fill_color=ORANGE, fill_opacity=1),
                        Line(UP * 0.3 * s, DOWN * 0.3 * s, stroke_width=8 * s, color=ORANGE_D)).move_to([-0.5 * s, 0.45 * s, 0])
        wh = VGroup(*[VGroup(Circle(radius=0.36 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1),
                             Circle(radius=0.15 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1),
                             Line(ORIGIN, UP * 0.15 * s, stroke_width=6 * s, color=NAVY)).move_to([x * s, -0.68 * s, 0]) for x in (-1.2, 1.3)])
        g = VGroup(box, cab, win, stripe, parcel, wh)
        g.wheels = wh
        return g

    def cart(self, s=1.0):
        bask = Polygon([-1.6 * s, 0.9 * s, 0], [1.6 * s, 0.9 * s, 0], [1.25 * s, -0.7 * s, 0], [-1.25 * s, -0.7 * s, 0], stroke_width=0, fill_color=CORAL, fill_opacity=1).round_corners(0.15 * s)
        slats = VGroup(*[Line([x * s, 0.75 * s, 0], [x * 0.8 * s, -0.55 * s, 0], stroke_width=7 * s, color=CORAL_D) for x in np.linspace(-1.1, 1.1, 6)])
        hd = VMobject(stroke_width=14 * s, color=CREAM).set_points_as_corners([[-1.6 * s, 0.9 * s, 0], [-2.0 * s, 1.5 * s, 0], [-2.5 * s, 1.5 * s, 0]])
        frame_ = Line([-1.2 * s, -0.95 * s, 0], [1.2 * s, -0.95 * s, 0], stroke_width=12 * s, color=CREAM)
        wh = VGroup(*[Circle(radius=0.25 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([x * s, -1.25 * s, 0]) for x in (-0.9, 0.9)])
        return VGroup(hd, bask, slats, frame_, wh)

    def cover(self, s=1.0):
        c = RoundedRectangle(corner_radius=0.3 * s, width=1.2 * s, height=2.3 * s, stroke_width=0, fill_color=PINK, fill_opacity=1)
        cam = RoundedRectangle(corner_radius=0.12 * s, width=0.5 * s, height=0.5 * s, stroke_width=0, fill_color=NAVY, fill_opacity=0.85).move_to(c.get_corner(UL) + RIGHT * 0.38 * s + DOWN * 0.38 * s)
        dots = VGroup(*[Circle(radius=0.07 * s, stroke_width=0, fill_color=CREAM, fill_opacity=0.6).move_to([x * s, y * s, 0]) for x, y in ((0.2, -0.2), (-0.2, 0.2), (0.25, 0.55), (-0.25, -0.6))])
        return VGroup(c, cam, dots)

    def receipt(self, rows, total, tcol, w=3.6):
        n = len(rows)
        h = 1.0 + 0.62 * n + 1.1
        paper = RoundedRectangle(corner_radius=0.12, width=w, height=h, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        zz = VMobject(stroke_width=0, fill_color=CREAM, fill_opacity=1)
        xs = np.linspace(-w / 2, w / 2, 13)
        pts = [[xs[0], 0, 0]] + [[x, -0.18 if i % 2 else 0, 0] for i, x in enumerate(xs)] + [[xs[-1], 0.1, 0], [xs[0], 0.1, 0]]
        zz.set_points_as_corners(pts).move_to(paper.get_bottom() + DOWN * 0.05)
        g = VGroup(paper, zz)
        y = h / 2 - 0.65
        for a, b in rows:
            g.add(label(a, VIOLET_D, 0.34).move_to([-w / 2 + 0.3, y, 0], aligned_edge=LEFT))
            g.add(bold(b, NAVY, 0.5).move_to([w / 2 - 0.3, y, 0], aligned_edge=RIGHT))
            y -= 0.62
        g.add(Line([-w / 2 + 0.3, y + 0.25, 0], [w / 2 - 0.3, y + 0.25, 0], stroke_width=5, color=VIOLET_D))
        tot = fitw(bold(total, tcol, 0.85), w - 0.6).move_to([0, y - 0.35, 0])
        g.add(tot)
        g.tot = tot
        return g

    def hook_layout(self):
        h1 = fitw(bold("SAME BLENDER.", CREAM, 1.15), 7.8).move_to([0, 6.05, 0])
        h2 = fitw(bold("R695 OR R760?", GOLD, 1.35), 7.9).move_to([0, 4.65, 0])
        b = self.blender(1.3).move_to([0, -0.2, 0])
        gl = glow(b.get_center(), 3.3, GOLD, peak=0.22)
        t1 = self.tag("R695", MINT, 1.0).move_to([-2.65, -3.0, 0]).rotate(0.12)
        t2 = self.tag("R760", CORAL, 1.0).move_to([2.65, -3.0, 0]).rotate(-0.12)
        sub = fitw(label("pay the delivery fee, or add something?", CREAM, 0.36), 8.0).move_to([0, 3.55, 0])
        return h1, h2, b, gl, t1, t2, sub

    def construct(self):
        random.seed(51)
        self.t = 0.0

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
        for i, (c, x, y, r) in enumerate([(GOLD, 3.0, 5.2, 2.6), (CYAN, -3.2, 0.8, 3.0), (PINK, 2.8, -4.6, 3.2), (VIOLET, -3.0, 6.8, 2.2)]):
            b = glow([x, y, 0], r, c, layers=14, peak=0.16)
            b.base = np.array([x, y, 0.0]); b.k = i
            b.add_updater(lambda m: m.move_to(m.base + np.array([0.9 * math.sin(now() * 0.31 + m.k * 1.7), 0.7 * math.cos(now() * 0.25 + m.k), 0])))
            blobs.add(b)
        blobs.set_z_index(-15)
        self.add(blobs)
        # drifting little parcels (texture new to this Short)
        floats = VGroup()
        for i in range(18):
            sz = random.uniform(0.14, 0.3)
            p = RoundedRectangle(corner_radius=0.04, width=sz, height=sz * 0.8, stroke_width=0, fill_color=random.choice([ORANGE, GOLD_L, CYAN, PINK]), fill_opacity=1)
            p.set_opacity(random.uniform(0.25, 0.55))
            p.x0, p.y0, p.v, p.sp = random.uniform(-4.3, 4.3), random.uniform(-8, 8), random.uniform(0.2, 0.45), random.uniform(-0.6, 0.6)
            p.add_updater(lambda m, dt: m.rotate(m.sp * dt))
            p.add_updater(lambda m: m.move_to([m.x0 + 0.3 * math.sin(now() * 0.6 + m.y0), (m.y0 + m.v * now() + 8) % 16.4 - 8.2, 0]))
            floats.add(p)
        floats.set_z_index(-14)
        self.add(floats)
        # soft road lines streaming at the very bottom
        dashes = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.9, height=0.12, stroke_width=0, fill_color=CREAM, fill_opacity=0.12) for _ in range(7)])
        for k, dsh in enumerate(dashes):
            dsh.k = k
            dsh.add_updater(lambda m: m.move_to([((m.k * 1.5 - now() * 1.2) % 10.5) - 5.25, -7.55, 0]))
        dashes.set_z_index(-13)
        self.add(dashes)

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

        def start_hook(h1, h2, b, gl, t1, t2, sub):
            gl.w0 = gl.width
            gl.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(now() * 3.5))))
            b.fruit.add_updater(lambda m, dt: m.rotate(2.5 * dt))
            b.c0 = b.get_center()
            b.add_updater(lambda m: m.move_to(m.c0 + np.array([0.03 * math.sin(now() * 40), 0.02 * math.sin(now() * 33), 0])))
            self.bob(h2, 0.05, 0.5)
            self.bob(t1, 0.07, 0.6, 0.02); self.bob(t2, 0.07, 0.7, 0.02)
            self.bob(sub, 0.03, 0.4)

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        h1, h2, b, gl, t1, t2, sub = H
        self.add(gl, b, t1, t2, h1, h2, sub)
        start_hook(*H)
        self.W(0.25)
        self.P(Indicate(h1, scale_factor=1.05, color=GOLD_L), rt=0.6)
        self.at(wt("hook", "695") - 0.1)
        self.P(Indicate(t1, scale_factor=1.12, color=MINT), rt=0.6)
        self.at(wt("hook", "760") - 0.1)
        self.P(Indicate(t2, scale_factor=1.12, color=CORAL), Flash(t2.get_center(), color=CORAL, line_length=0.4, flash_radius=1.6), rt=0.6)

        # ---------- RULE: Takealot logo, van, the R750 line ----------
        self.at("rule")
        sg = swap_ground(NAVY_T, NAVY_B)
        for m in Group(*H).get_family():
            m.clear_updaters()
        self.P(sg, FadeOut(Group(h1, h2, b, gl, t1, t2, sub), scale=0.85), rt=0.3)
        self.remove(*Group(h1, h2, b, gl, t1, t2, sub).get_family())
        logo = logo_card(os.path.join(HERE_IMG, "takealot.png"), 2.6).move_to([0, 5.15, 0])
        self.at(wt("rule", "Takealot") - 0.15)
        self.P(FadeIn(logo, scale=0.7), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(logo, 0.03, 0.4)
        # threshold bar, kept through blender / pay / add
        TX0, TX1, TY = -3.7, 3.7, -2.95
        RMAX = 900.0
        xr = lambda r: TX0 + (TX1 - TX0) * r / RMAX
        fill = ValueTracker(0)
        track = RoundedRectangle(corner_radius=0.35, width=TX1 - TX0 + 0.2, height=0.75, stroke_width=0, fill_color="#1B1240", fill_opacity=0.9).move_to([0, TY, 0])
        def mkfill():
            v = fill.get_value()
            w = max(0.02, xr(v) - TX0)
            col = MINT if v >= 750 else CYAN
            r = RoundedRectangle(corner_radius=min(0.27, w / 2), width=w, height=0.55, stroke_width=0, fill_color=col, fill_opacity=1 if v > 1 else 0)
            return r.move_to([TX0 + w / 2, TY, 0])
        bar = always_redraw(mkfill)
        mk = Line([xr(750), TY - 0.55, 0], [xr(750), TY + 0.55, 0], stroke_width=10, color=GOLD)
        mkl = VGroup(bold("R750", GOLD, 0.5), label("free delivery", CREAM, 0.27)).arrange(DOWN, buff=0.06).move_to([xr(750) - 0.25, TY + 1.05, 0])
        totv = ValueTracker(0)
        totl = always_redraw(lambda: VGroup(label("cart", CREAM, 0.3), bold("R" + str(int(round(totv.get_value()))), CREAM, 0.5)).arrange(RIGHT, buff=0.15).move_to([-2.5, TY + 0.85, 0]))
        barg = VGroup(track, mk, mkl)
        v1 = self.van(1.0).move_to([-6.5, 1.6, 0])
        free = pill("FREE DELIVERY FROM R750", MINT, 7.0, 0.85).move_to([0, 3.35, 0])
        self.at(wt("rule", "free") - 0.15)
        self.P(FadeIn(barg, shift=UP * 0.3), FadeIn(free, scale=1.3), v1.animate.move_to([0, 1.3, 0]), rt=0.6, rate_func=rate_functions.ease_out_cubic)
        self.add(bar)
        v1.wheels.add_updater(lambda m, dt: [w.rotate(-5 * dt) for w in m])
        v1.c0 = v1.get_center()
        v1.add_updater(lambda m: m.move_to(m.c0 + UP * 0.04 * abs(math.sin(now() * 6))))
        self.bob(free, 0.03, 0.5)
        s0 = src("Takealot: free standard delivery from R750, R75 below it (EWN, 2 Sep 2026; MyBroadband, 1 Sep 2026)")
        self.P(FadeIn(s0), rt=0.2)
        fee = pill("UNDER R750: + R75", CORAL, 5.6, 0.8).move_to([0, -0.35, 0])
        self.at(wt("rule", "75") - 0.2)
        self.P(FadeIn(fee, scale=1.4), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(fee, 0.03, 0.7)

        # ---------- BLENDER: R620 in the cart ----------
        self.at("blender")
        sg = swap_ground(TEAL_T, TEAL_B)
        for m in Group(logo, free, fee, v1).get_family():
            m.clear_updaters()
        self.P(sg, FadeOut(Group(logo, free, fee, v1, s0), scale=0.85), rt=0.3)
        self.remove(*Group(logo, free, fee, v1, s0).get_family())
        ct = self.cart(1.15).move_to([0.3, 1.0, 0])
        self.P(FadeIn(ct, shift=LEFT * 1.2), rt=0.3)
        self.bob(ct, 0.03, 0.5)
        bl = self.blender(0.6).move_to([0.4, 5.5, 0])
        self.add(totl)
        self.at(wt("blender", "620") - 0.45)
        self.P(bl.animate.move_to([0.4, 2.25, 0]), totv.animate.set_value(620), fill.animate.set_value(620), rt=0.6, rate_func=rate_functions.ease_in_quad)
        bl.fruit.add_updater(lambda m, dt: m.rotate(2 * dt))
        tg = self.tag("R620", GOLD, 0.8).move_to([2.6, 4.1, 0]).rotate(-0.1)
        self.P(FadeIn(tg, scale=1.4), Flash(bl.get_center(), color=GOLD, flash_radius=1.6, line_length=0.35), rt=0.35)
        self.bob(tg, 0.05, 0.6, 0.02)
        short = pill("R130 SHORT OF FREE DELIVERY", CYAN, 6.4, 0.7).move_to([0, -0.85, 0])
        self.P(FadeIn(short), rt=0.25)
        exs = src("Example: an illustration (prices made up to show the maths)")
        self.P(FadeIn(exs), rt=0.2)

        # ---------- PAY: option 1, pay the fee ----------
        self.at("pay")
        sg = swap_ground(PLUM_T, PLUM_B)
        bl.fruit.clear_updaters()
        self.clear(ct, bl, tg, short, rt=0.2)
        self.P(sg, rt=0.1)
        o1 = pill("OPTION 1: PAY THE FEE", MINT, 6.6, 0.85).move_to([0, 5.6, 0])
        r1 = self.receipt([("Blender", "R620"), ("Delivery", "R75")], "R695", "#0E8F5E").move_to([0, 2.15, 0])
        self.P(FadeIn(o1, scale=1.3), FadeIn(r1, shift=UP * 0.8), rt=0.4)
        self.bob(o1, 0.03, 0.6); self.bob(r1, 0.03, 0.4, 0.01)
        self.at(wt("pay", "695") - 0.15)
        self.P(Circumscribe(r1.tot, color=MINT_D, buff=0.12, stroke_width=8), rt=0.7)

        # ---------- ADD: option 2, a R140 cover reaches R750 ----------
        self.at("add")
        sg = swap_ground(MAG_T, MAG_B)
        for m in Group(o1, r1).get_family():
            m.clear_updaters()
        self.P(sg, FadeOut(Group(o1, r1), scale=0.85), rt=0.25)
        self.remove(*Group(o1, r1).get_family())
        o2 = pill("OPTION 2: ADD SOMETHING", CORAL, 6.8, 0.85).move_to([0, 5.6, 0])
        ct2 = self.cart(1.15).move_to([0.3, 1.0, 0])
        bl2 = self.blender(0.6).move_to([-0.3, 2.25, 0])
        self.P(FadeIn(o2, scale=1.3), FadeIn(ct2), FadeIn(bl2), rt=0.3)
        self.bob(o2, 0.03, 0.6); self.bob(ct2, 0.03, 0.5)
        cv = self.cover(0.75).move_to([3.0, 5.4, 0]).rotate(0.4)
        ctag = self.tag("+R140", PINK, 0.7).move_to([2.7, 3.9, 0])
        self.at(wt("add", "140") - 0.2)
        self.P(FadeIn(cv, scale=0.5), FadeIn(ctag, scale=1.3), rt=0.3)
        self.bob(ctag, 0.05, 0.7, 0.02)
        self.at(wt("add", "reach") - 0.2)
        self.P(cv.animate.rotate(-0.4).move_to([1.05, 2.2, 0]), totv.animate.set_value(760), fill.animate.set_value(760), rt=0.7, rate_func=rate_functions.ease_in_out_cubic)
        ok = pill("FREE DELIVERY", MINT, 4.4, 0.8).move_to([1.6, -0.75, 0])
        self.P(FadeIn(ok, scale=1.5), Flash([xr(750), TY, 0], color=MINT, flash_radius=0.9, line_length=0.35), rt=0.35)
        self.bob(ok, 0.03, 0.8)
        self.at(wt("add", "760") - 0.15)
        t760 = self.tag("R760", GOLD, 0.8).move_to([-2.7, 3.9, 0]).rotate(0.1)
        self.P(FadeIn(t760, scale=1.4), rt=0.3)
        self.bob(t760, 0.05, 0.6, 0.02)

        # ---------- DIFF: R695 vs R760, +R65 ----------
        self.at("diff")
        sg = swap_ground(NAVY_T, NAVY_B)
        totl.clear_updaters(); bar.clear_updaters()
        self.clear(o2, ct2, bl2, cv, ctag, ok, t760, barg, bar, totl, exs, rt=0.25)
        self.P(sg, rt=0.1)
        ra = self.receipt([("Blender", "R620"), ("Delivery", "R75")], "R695", "#0E8F5E", w=3.7).scale(0.95).move_to([-2.05, 2.6, 0])
        rb = self.receipt([("Blender", "R620"), ("Cover", "R140"), ("Delivery", "R0")], "R760", CORAL_D, w=3.7).scale(0.95).move_to([2.05, 2.25, 0])
        self.P(FadeIn(ra, shift=RIGHT * 0.6), FadeIn(rb, shift=LEFT * 0.6), rt=0.35)
        self.bob(ra, 0.03, 0.45, 0.01); self.bob(rb, 0.03, 0.5, 0.01)
        stamp = VGroup(RoundedRectangle(corner_radius=0.3, width=5.4, height=1.6, stroke_width=12, stroke_color=CORAL, fill_color=NAVY, fill_opacity=0.85),
                       bold("+R65 SPENT", CORAL, 0.95)).rotate(-0.06).move_to([0, -1.2, 0])
        self.at(wt("diff", "65") - 0.15)
        self.P(FadeIn(stamp, scale=1.8), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.P(Wiggle(stamp, scale_value=1.06), rt=0.4)
        self.bob(stamp, 0.03, 0.6)
        av = VGroup(label("to avoid a", CREAM, 0.42), bold("R75 FEE", GOLD, 0.7)).arrange(RIGHT, buff=0.25).move_to([0, -2.85, 0])
        self.at(wt("diff", "avoid") - 0.15)
        self.P(FadeIn(av, shift=UP * 0.3), rt=0.3)
        s1 = src("Example: R620 + R75 = R695; R620 + R140 = R760 (free delivery); R760 − R695 = R65 (calc)")
        self.P(FadeIn(s1), rt=0.2)

        # ---------- ASK: would I buy it anyway? ----------
        self.at("ask")
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(ra, rb, stamp, av, s1, rt=0.22)
        self.P(sg, rt=0.1)
        q1 = fitw(bold("ONE QUESTION", GOLD, 0.95), 7.0).move_to([0, 5.7, 0])
        bub = VGroup(Ellipse(width=7.4, height=3.4, stroke_width=0, fill_color=CREAM, fill_opacity=1),
                     *[Circle(radius=r, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([x, y, 0]) for r, x, y in ((0.32, -2.2, -2.0), (0.2, -2.7, -2.6))]).move_to([0, 2.4, 0])
        qt = VGroup(bold("WOULD I BUY", NAVY, 0.75), bold("THE COVER ANYWAY?", VIOLET_D, 0.75)).arrange(DOWN, buff=0.2).move_to(bub[0])
        fitw(qt, 6.4)
        cv2 = self.cover(0.85).move_to([0, -1.4, 0])
        qm = VGroup(*[bold("?", GOLD, 0.9).move_to([x, -1.2 + 0.3 * (i % 2), 0]) for i, x in enumerate((-2.2, 2.2))])
        self.P(FadeIn(q1, scale=1.3), FadeIn(bub, scale=0.6), FadeIn(qt), FadeIn(cv2, shift=UP * 0.4), FadeIn(qm), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(q1, 0.03, 0.5); self.bob(VGroup(bub, qt), 0.04, 0.4); self.bob(cv2, 0.06, 0.7, 0.05)
        for k, m in enumerate(qm):
            self.bob(m, 0.12, 0.9 + 0.2 * k, 0.08)

        # ---------- YES: add it ----------
        self.at("yes")
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(q1, bub, qt, qm, rt=0.2)
        self.P(sg, cv2.animate.move_to([-2.0, 2.0, 0]).scale(0.85), rt=0.25)
        yes = VGroup(Circle(radius=1.0, stroke_width=0, fill_color=MINT, fill_opacity=1),
                     VMobject(stroke_width=26, color=CREAM).set_points_as_corners([[-0.45, 0.0, 0], [-0.1, -0.38, 0], [0.5, 0.4, 0]])).move_to([1.8, 2.0, 0])
        yt = VGroup(bold("YES?", MINT, 1.1), bold("ADD IT", CREAM, 0.95)).arrange(DOWN, buff=0.2).move_to([0, -1.0, 0])
        self.P(FadeIn(yes, scale=1.6), FadeIn(yt, shift=UP * 0.3), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(yes, 0.05, 0.7); self.bob(yt, 0.03, 0.5)

        # ---------- NO: free delivery cost you R65 ----------
        self.at("no")
        cv2.clear_updaters()
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(yes, yt, cv2, rt=0.2)
        self.P(sg, rt=0.1)
        no = VGroup(Circle(radius=1.0, stroke_width=0, fill_color=CORAL, fill_opacity=1),
                    Line([-0.42, -0.42, 0], [0.42, 0.42, 0], stroke_width=26, color=CREAM), Line([-0.42, 0.42, 0], [0.42, -0.42, 0], stroke_width=26, color=CREAM)).move_to([0, 4.4, 0])
        nt = VGroup(bold("NOT?", CORAL, 1.1), label("that free delivery cost you", CREAM, 0.42), bold("R65", GOLD, 1.6)).arrange(DOWN, buff=0.25).move_to([0, 0.9, 0])
        self.P(FadeIn(no, scale=1.6), FadeIn(nt[0], shift=UP * 0.3), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(no, 0.05, 0.7)
        self.at(wt("no", "free") - 0.15)
        self.P(FadeIn(nt[1]), rt=0.25)
        self.at(wt("no", "65") - 0.2)
        self.P(FadeIn(nt[2], scale=1.6), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(nt, 0.03, 0.5)
        drip = VGroup()
        t1_ = now()
        for i in range(6):
            cn = self.coin(0.28); cn.k = i / 6; cn.x0 = random.uniform(-3.2, 3.2)
            cn.add_updater(lambda m: m.move_to([m.x0, -1.4 - 2.2 * (((now() - t1_) * 0.7 + m.k) % 1.0), 0]).set_opacity(1 - ((now() - t1_) * 0.7 + m.k) % 1.0))
            drip.add(cn)
        self.add(drip)

        # ---------- BOX: check the delivery option (generic drawing) ----------
        self.at("box")
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(no, nt, drip, rt=0.2)
        self.P(sg, rt=0.1)
        ph = RoundedRectangle(corner_radius=0.5, width=5.6, height=9.0, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([0, 1.3, 0])
        scr = RoundedRectangle(corner_radius=0.35, width=5.1, height=8.4, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to(ph)
        hd = bold("DELIVERY", NAVY, 0.55).move_to([0, 4.7, 0])
        def opt(t, p, y, col):
            r = RoundedRectangle(corner_radius=0.25, width=4.5, height=1.25, stroke_width=6, stroke_color="#C9BFD9", fill_color="#FFFFFF", fill_opacity=1).move_to([0, y, 0])
            dot = Circle(radius=0.22, stroke_width=6, stroke_color=VIOLET_D, fill_opacity=0).move_to([-1.85, y, 0])
            a = label(t, NAVY, 0.36).move_to([-1.45, y, 0], aligned_edge=LEFT)
            b = bold(p, col, 0.5).move_to([2.0, y, 0], aligned_edge=RIGHT)
            return VGroup(r, dot, a, b)
        A = opt("Next-day", "+R75", 3.2, CORAL_D)
        B = opt("Standard", "FREE", 1.65, "#0E8F5E")
        sel = Circle(radius=0.13, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).move_to(A[1])
        hlA = A[0].copy().set_fill(opacity=0).set_stroke(CORAL, 10)
        self.P(FadeIn(ph, shift=UP * 0.6), FadeIn(scr, shift=UP * 0.6), FadeIn(hd), FadeIn(A), FadeIn(B), FadeIn(sel), rt=0.4)
        self.bob(VGroup(ph), 0.02, 0.35)
        cb = fitw(bold("CHECK THE BOX", GOLD, 0.9), 7.0).move_to([0, 6.4, 0])
        self.at(wt("box", "box") - 0.2)
        self.P(FadeIn(cb, scale=1.3), Create(hlA), rt=0.35)
        self.bob(cb, 0.03, 0.5)
        tick = Text("✓", font="DejaVu Sans", color=CORAL_D).scale_to_fit_height(0.5)
        note = VGroup(label("picked for you?", CORAL_D, 0.34)).move_to([0, 0.25, 0])
        self.at(wt("box", "picked") - 0.3)
        self.P(FadeIn(note, shift=UP * 0.2), Indicate(A, color=CORAL, scale_factor=1.04), rt=0.4)
        fing = VGroup(Circle(radius=0.42, stroke_width=0, fill_color=GOLD_L, fill_opacity=1), RoundedRectangle(corner_radius=0.2, width=0.55, height=1.5, stroke_width=0, fill_color=GOLD_L, fill_opacity=1).shift(DOWN * 0.7)).move_to([2.6, -1.2, 0])
        self.P(FadeIn(fing, shift=UP * 0.5), rt=0.25)
        self.P(fing.animate.move_to(B[1].get_center() + DOWN * 1.0 + RIGHT * 0.05), rt=0.45)
        self.P(sel.animate.move_to(B[1]), hlA.animate.move_to(B[0]).set_stroke(MINT_D, 10), rt=0.3)
        s2 = src("EWN, 2 Sep 2026: faster paid delivery 'can now be selected by default'. Our drawing, not Takealot's app.")
        self.P(FadeIn(s2), rt=0.2)

        # ---------- GUIDE ----------
        self.at("guide")
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(ph, scr, hd, A, B, sel, hlA, cb, note, fing, s2, rt=0.2)
        lg = logo_card(os.path.join(HERE_IMG, "takealot.png"), 2.4).move_to([0, 4.3, 0])
        t_ = VGroup(bold("HOW TAKEALOT", CREAM, 0.8), bold("MAKES MONEY", GOLD, 0.8)).arrange(DOWN, buff=0.18).move_to([0, 1.7, 0])
        v2 = self.van(0.9).move_to([0, -0.6, 0])
        gp = pill("FULL STORY ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 6.3, 0])
        disc = src("General information, not financial advice")
        self.P(sg, FadeIn(lg, scale=0.7), FadeIn(t_), FadeIn(v2, shift=RIGHT * 1.0), FadeIn(gp, scale=1.2), FadeIn(disc), rt=0.4)
        v2.wheels.add_updater(lambda m, dt: [w.rotate(-5 * dt) for w in m])
        self.bob(gp, 0.04, 0.6); self.bob(lg, 0.03, 0.4); self.bob(t_, 0.03, 0.5)

        # ---------- LOOP ----------
        self.at("loop")
        old = Group(lg, t_, v2, gp, disc)
        for m in old.get_family(): m.clear_updaters()
        H = self.hook_layout()
        h1, h2, b, gl, t1, t2, sub = H
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(gl), FadeIn(b, scale=0.8), FadeIn(t1), FadeIn(t2),
               FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2, scale=0.8), FadeIn(sub), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        start_hook(*H)
        self.at(END - 0.02)
