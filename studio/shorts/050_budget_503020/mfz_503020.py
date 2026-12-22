"""Short 050: the 50/30/20 rule on R15,000 take-home: R7,500 needs, R4,500 wants, R3,000 future. When needs cost R9,783 (65%,
main21 example), keep the R3,000 and take it from wants: R2,217, about R72 a day over 31 days (calc.py)."""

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





class MFZ_503020(Scene):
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

    def house(self, s=1.0, col=CYAN):
        roof = Polygon([-1.2 * s, 0.2 * s, 0], [1.2 * s, 0.2 * s, 0], [0, 1.25 * s, 0], stroke_width=0, fill_color=CORAL, fill_opacity=1).round_corners(0.12 * s)
        body = RoundedRectangle(corner_radius=0.15 * s, width=1.9 * s, height=1.5 * s, stroke_width=0, fill_color=col, fill_opacity=1).move_to([0, -0.5 * s, 0])
        door = RoundedRectangle(corner_radius=0.12 * s, width=0.5 * s, height=0.8 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([0.35 * s, -0.85 * s, 0])
        win = RoundedRectangle(corner_radius=0.06 * s, width=0.45 * s, height=0.42 * s, stroke_width=0, fill_color=GOLD_L, fill_opacity=1).move_to([-0.45 * s, -0.35 * s, 0])
        return VGroup(roof, body, door, win)

    def taxi(self, s=1.0):
        body = RoundedRectangle(corner_radius=0.35 * s, width=2.6 * s, height=1.25 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        stripe = RoundedRectangle(corner_radius=0.05 * s, width=2.6 * s, height=0.18 * s, stroke_width=0, fill_color=ORANGE, fill_opacity=1).shift(DOWN * 0.2 * s)
        wins = VGroup(*[RoundedRectangle(corner_radius=0.08 * s, width=0.5 * s, height=0.38 * s, stroke_width=0, fill_color=CYAN_D, fill_opacity=1)
                        .move_to([x * s, 0.25 * s, 0]) for x in (-0.85, -0.25, 0.35)])
        front = RoundedRectangle(corner_radius=0.08 * s, width=0.35 * s, height=0.38 * s, stroke_width=0, fill_color=CYAN_D, fill_opacity=1).move_to([0.95 * s, 0.25 * s, 0])
        wh = VGroup(*[VGroup(Circle(radius=0.3 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1),
                             Circle(radius=0.12 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)).move_to([x * s, -0.62 * s, 0]) for x in (-0.8, 0.8)])
        return VGroup(body, stripe, wins, front, wh)

    def plate(self, s=1.0):
        p = Circle(radius=0.95 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        p2 = Circle(radius=0.72 * s, stroke_width=0, fill_color="#F3E3C3", fill_opacity=1)
        pap = Ellipse(width=0.9 * s, height=0.6 * s, stroke_width=0, fill_color="#FFFFFF", fill_opacity=1).shift(LEFT * 0.2 * s + UP * 0.08 * s)
        veg = VGroup(*[Circle(radius=0.13 * s, stroke_width=0, fill_color=MINT_D, fill_opacity=1).move_to([(0.25 + 0.17 * i) * s, (-0.2 + 0.12 * (i % 2)) * s, 0]) for i in range(3)])
        meat = Ellipse(width=0.5 * s, height=0.32 * s, stroke_width=0, fill_color=ORANGE_D, fill_opacity=1).move_to([0.3 * s, 0.25 * s, 0])
        return VGroup(p, p2, pap, veg, meat)

    def bulb(self, s=1.0):
        g = Circle(radius=0.7 * s, stroke_width=0, fill_color=GOLD_L, fill_opacity=1).shift(UP * 0.25 * s)
        neck = RoundedRectangle(corner_radius=0.08 * s, width=0.6 * s, height=0.5 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1).shift(DOWN * 0.6 * s)
        base = RoundedRectangle(corner_radius=0.1 * s, width=0.45 * s, height=0.25 * s, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).shift(DOWN * 0.95 * s)
        rays = VGroup(*[Line(UP * 0.95 * s, UP * 1.25 * s, stroke_width=10 * s, color=GOLD).rotate(a, about_point=UP * 0.25 * s) for a in np.linspace(-1.2, 1.2, 5)])
        return VGroup(rays, g, neck, base)

    def bag(self, s=1.0, col=PINK):
        b = RoundedRectangle(corner_radius=0.2 * s, width=1.8 * s, height=1.9 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        h = Arc(radius=0.45 * s, start_angle=0, angle=PI, stroke_width=14 * s, color=CREAM).move_to(b.get_top() + UP * 0.22 * s)
        tag = Circle(radius=0.22 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1).shift(DOWN * 0.1 * s)
        return VGroup(h, b, tag)

    def takeaway(self, s=1.0):
        box = Polygon([-0.9 * s, 0.6 * s, 0], [0.9 * s, 0.6 * s, 0], [0.65 * s, -0.8 * s, 0], [-0.65 * s, -0.8 * s, 0], stroke_width=0, fill_color=CORAL, fill_opacity=1).round_corners(0.1 * s)
        fries = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=0.16 * s, height=0.9 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1)
                         .move_to([x * s, (0.85 + 0.12 * ((i * 7) % 3)) * s, 0]).rotate(0.15 * (i - 2)) for i, x in enumerate(np.linspace(-0.6, 0.6, 5))])
        return VGroup(fries, box)

    def ticket(self, s=1.0):
        t = RoundedRectangle(corner_radius=0.18 * s, width=2.2 * s, height=1.1 * s, stroke_width=0, fill_color=VIOLET, fill_opacity=1)
        notch = VGroup(*[Circle(radius=0.18 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([x * s, 0, 0]) for x in (-1.1, 1.1)])
        star = Star(5, outer_radius=0.3 * s, inner_radius=0.13 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1)
        return VGroup(t, notch, star)

    def shirt(self, s=1.0, col=MINT):
        pts = [[-0.45, 0.9], [-1.1, 0.55], [-0.85, 0.05], [-0.6, 0.2], [-0.6, -0.95], [0.6, -0.95], [0.6, 0.2], [0.85, 0.05], [1.1, 0.55], [0.45, 0.9], [0, 0.65]]
        return Polygon(*[[x * s, y * s, 0] for x, y in pts], stroke_width=0, fill_color=col, fill_opacity=1).round_corners(0.08 * s)

    def safe(self, s=1.0):
        return safe(VIOLET, VIOLET_D, s)

    def donut(self, r=2.4, w=0.9):
        segs = VGroup()
        a0 = PI / 2
        for frac, col in ((0.5, CYAN), (0.3, PINK), (0.2, GOLD)):
            segs.add(AnnularSector(inner_radius=r - w, outer_radius=r, angle=-frac * TAU + 0.05, start_angle=a0 - 0.025,
                                   stroke_width=0, fill_color=col, fill_opacity=1))
            a0 -= frac * TAU
        return segs

    def hook_layout(self):
        h1 = fitw(bold("R15 000 TAKE-HOME?", CREAM, 1.05), 8.3).move_to([0, 6.2, 0])
        h2 = fitw(bold("SPLIT IT 50/30/20", GOLD, 1.25), 8.3).move_to([0, 4.85, 0])
        d = self.donut(2.05, 0.8).move_to([0, 1.35, 0])
        gl = glow(d.get_center(), 3.2, GOLD, peak=0.2)
        c = self.coin(0.75).move_to(d.get_center())
        rows = VGroup()
        for nm, amt, col in (("NEEDS", "R7 500", CYAN), ("WANTS", "R4 500", PINK), ("FUTURE", "R3 000", GOLD)):
            dot = Circle(radius=0.2, stroke_width=0, fill_color=col, fill_opacity=1)
            a = label(nm, CREAM, 0.36)
            b = bold(amt, col, 0.62)
            rows.add(VGroup(dot, a, b))
        for r in rows:
            r[1].next_to(r[0], RIGHT, buff=0.2)
            r[2].next_to(r[1], RIGHT, buff=0.3)
        rows.arrange(DOWN, buff=0.22, aligned_edge=LEFT).move_to([0, -2.55, 0])
        return h1, h2, d, gl, c, rows

    def construct(self):
        random.seed(50)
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
        for i, (c, x, y, r) in enumerate([(GOLD, -3.0, 5.4, 2.6), (CYAN, 3.2, 1.0, 3.0), (PINK, -2.8, -4.8, 3.2), (VIOLET, 3.0, 6.8, 2.2)]):
            b = glow([x, y, 0], r, c, layers=14, peak=0.16)
            b.base = np.array([x, y, 0.0]); b.k = i
            b.add_updater(lambda m: m.move_to(m.base + np.array([0.9 * math.sin(now() * 0.31 + m.k * 1.7), 0.7 * math.cos(now() * 0.25 + m.k), 0])))
            blobs.add(b)
        blobs.set_z_index(-15)
        self.add(blobs)
        # floating ring shapes drifting up (new texture vs 049's sparks + hills)
        floats = VGroup()
        for i in range(22):
            rr = random.uniform(0.06, 0.18)
            d = Circle(radius=rr, stroke_width=random.choice([0, 5]), stroke_color=random.choice([CYAN, PINK, GOLD_L]),
                       fill_color=random.choice([CREAM, GOLD_L, CYAN, PINK]), fill_opacity=random.choice([0, 0.5]))
            d.set_opacity(random.uniform(0.3, 0.7))
            d.x0, d.y0, d.v = random.uniform(-4.3, 4.3), random.uniform(-8, 8), random.uniform(0.2, 0.5)
            d.add_updater(lambda m: m.move_to([m.x0 + 0.25 * math.sin(now() * 0.7 + m.y0), (m.y0 + m.v * now() + 8) % 16.4 - 8.2, 0]))
            floats.add(d)
        floats.set_z_index(-14)
        self.add(floats)
        # slow diagonal light beams
        beams = VGroup(*[Rectangle(width=1.2, height=22, stroke_width=0, fill_color=CREAM, fill_opacity=0.035).rotate(0.5).move_to([x, 0, 0]) for x in (-3, 0.5, 4)])
        beams.add_updater(lambda m: m.move_to([0.8 * math.sin(now() * 0.2), 0, 0]))
        beams.set_z_index(-16)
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
        rnd = lambda v: f"{int(round(v)):,}".replace(",", " ")

        def start_hook(h1, h2, d, gl, c, rows):
            d.add_updater(lambda m, dt: m.rotate(-0.25 * dt))
            gl.w0 = gl.width
            gl.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(now() * 3.5))))
            c.add_updater(lambda m, dt: m.stretch(1, 0))
            c.c0 = c.get_center(); c.w0 = c.width
            c.add_updater(lambda m: m.stretch_to_fit_width(max(0.05, m.w0 * abs(math.cos(now() * 2.2)))).move_to(m.c0 + UP * 0.08 * math.sin(now() * 2)))
            self.bob(h2, 0.05, 0.5)
            for k, r in enumerate(rows):
                self.bob(r, 0.03, 0.6 + 0.1 * k)

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        h1, h2, d, gl, c, rows = H
        self.add(gl, d, c, h1, h2, rows)
        start_hook(*H)
        self.W(0.25)
        self.P(Indicate(h1, scale_factor=1.05, color=GOLD_L), rt=0.6)
        self.at(wt("hook", "Split") - 0.1)
        self.P(Indicate(h2, scale_factor=1.08, color=GOLD_L), Flash(d.get_center(), color=GOLD, line_length=0.5, flash_radius=2.4), rt=0.7)

        # ---------- RULE: the donut becomes a big stamp ----------
        self.at("rule")
        sg = swap_ground(NAVY_T, NAVY_B)
        for m in (h1, h2, rows, c):
            m.clear_updaters()
        self.P(sg, FadeOut(Group(h1, h2, rows, c), scale=0.85), d.animate.scale(1.35).move_to([0, 0.9, 0]), gl.animate.move_to([0, 0.9, 0]), rt=0.4)
        self.remove(h1, h2, rows, c)
        pcts = VGroup()
        for frac, a_mid, col in ((50, PI / 2 - 0.5 * PI, CYAN), (30, PI / 2 - 1.0 * TAU * 0.5 - 0.3 * PI, PINK), (20, PI / 2 - 0.8 * TAU - 0.2 * PI, GOLD)):
            pcts.add(bold(f"{frac}%", col, 0.85))
        name = fitw(bold("THE 50/30/20 RULE", CREAM, 1.05), 8.2).move_to([0, 5.7, 0])
        self.P(FadeIn(name, scale=1.4), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(name, 0.04, 0.5)
        word = VGroup(label("of your", CREAM, 0.36), fitw(bold("TAKE-HOME PAY", GOLD, 0.62), 2.7)).arrange(DOWN, buff=0.12).move_to([0, 0.9, 0])
        num = [wt("rule", "fifty"), wt("rule", "thirty"), wt("rule", "twenty")]
        pos = [[3.0, -2.2, 0], [-3.15, -1.1, 0], [-2.55, 3.4, 0]]
        d.clear_updaters()
        for i in range(3):
            self.at(num[i] - 0.1)
            dv = d[i].get_center() - d.get_center()
            pcts[i].move_to(d.get_center() + dv / np.linalg.norm(dv) * (d.width / 2 + 0.75))
            self.P(FadeIn(pcts[i], scale=1.6), Indicate(d[i], scale_factor=1.06, color=[CYAN, PINK, GOLD][i]), rt=0.35)
            self.bob(pcts[i], 0.05, 0.7)
        self.P(FadeIn(word, scale=0.8), rt=0.3)
        s0 = src("The 50/30/20 split of after-tax pay: Elizabeth Warren & Amelia Warren Tyagi, 'All Your Worth' (2005)")
        self.P(FadeIn(s0), rt=0.2)

        # ---------- the PAY BAR, kept for needs / wants / future / problem / fix ----------
        fN, fW, fF = ValueTracker(0), ValueTracker(0), ValueTracker(0)
        BX, BW, BY0, BH = -2.55, 2.5, -3.2, 8.4
        def seg(lo_fn, hi_fn, col, tag):
            def mk():
                lo, hi = lo_fn(), hi_fn()
                h = max(0.02, (hi - lo) * BH - 0.08)
                r = RoundedRectangle(corner_radius=min(0.25, h / 2.2), width=BW, height=h, stroke_width=0, fill_color=col, fill_opacity=1 if h > 0.06 else 0)
                r.move_to([BX, BY0 + lo * BH + 0.04 + h / 2, 0])
                sh = RoundedRectangle(corner_radius=0.05, width=0.18, height=max(0.01, h - 0.4), stroke_width=0, fill_color=CREAM, fill_opacity=0.3 if h > 0.5 else 0).move_to(r.get_center() + LEFT * (BW / 2 - 0.3))
                g = VGroup(r, sh)
                if h > 0.9:
                    g.add(bold(f"{int(round((hi - lo) * 100))}%", NAVY, 0.6).move_to(r))
                return g
            return always_redraw(mk)
        SN = seg(lambda: 0, lambda: fN.get_value(), CYAN, "N")
        SW = seg(lambda: fN.get_value(), lambda: fN.get_value() + fW.get_value(), PINK, "W")
        SF = seg(lambda: fN.get_value() + fW.get_value(), lambda: fN.get_value() + fW.get_value() + fF.get_value(), GOLD, "F")
        frame = RoundedRectangle(corner_radius=0.35, width=BW + 0.36, height=BH + 0.36, stroke_width=0, fill_color="#1B1240", fill_opacity=0.85).move_to([BX, BY0 + BH / 2, 0]).set_z_index(-2)
        cap = bold("R15 000", GOLD, 0.6).move_to([BX, BY0 + BH + 0.65, 0])
        capl = label("take-home", CREAM, 0.28).next_to(cap, RIGHT, buff=0.15)
        capg = VGroup(cap, capl).move_to([BX + 0.5, BY0 + BH + 0.65, 0])

        RX = 1.85  # right column centre
        def amount_block(pct, amt, nm, col):
            a = bold(amt, col, 1.15)
            b = VGroup(bold(pct, CREAM, 0.55), label(nm, col, 0.42)).arrange(RIGHT, buff=0.22)
            return VGroup(a, b).arrange(DOWN, buff=0.2).move_to([RX, 4.6, 0])

        # ---------- NEEDS ----------
        self.at("needs")
        sg = swap_ground(TEAL_T, TEAL_B)
        d.clear_updaters(); gl.clear_updaters()
        self.add(SN, SW, SF)
        self.P(sg, FadeOut(Group(d, gl, pcts, word, name, s0), scale=0.85), FadeIn(frame), FadeIn(capg, shift=DOWN * 0.3), rt=0.4)
        self.remove(d, gl, pcts, word, name, s0)
        self.bob(capg, 0.03, 0.5)
        self.at(wt("needs", "7,500") - 0.3)
        A1 = amount_block("50%", "R7 500", "NEEDS", CYAN)
        self.P(fN.animate.set_value(0.5), FadeIn(A1, shift=LEFT * 0.4), rt=0.8, rate_func=rate_functions.ease_out_cubic)
        self.bob(A1, 0.035, 0.55)
        icons = [self.house(0.95), self.taxi(0.85), self.plate(0.9), self.bulb(0.95)]
        spots = [[0.75, 1.75, 0], [3.05, 1.75, 0], [0.75, -0.85, 0], [3.05, -0.85, 0]]
        tiles = VGroup()
        for ic, sp in zip(icons, spots):
            t = RoundedRectangle(corner_radius=0.35, width=2.1, height=2.25, stroke_width=0, fill_color=CYAN_D, fill_opacity=0.45).move_to(sp)
            ic.move_to(sp)
            tiles.add(VGroup(t, ic))
        for i, w_ in enumerate(("rent", "transport", "food", "electricity")):
            self.at(wt("needs", w_) - 0.15)
            self.P(FadeIn(tiles[i], scale=0.5), rt=0.3, rate_func=rate_functions.ease_out_back)
            self.bob(tiles[i], 0.05, 0.6 + 0.1 * i, 0.01)
        icons[1][4].add_updater(lambda m, dt: [w.rotate(-4 * dt) for w in m])
        icons[3][0].add_updater(lambda m: m.set_opacity(0.5 + 0.5 * abs(math.sin(now() * 3))))

        # ---------- WANTS ----------
        self.at("wants")
        sg = swap_ground(MAG_T, MAG_B)
        icons[1][4].clear_updaters(); icons[3][0].clear_updaters()
        self.clear(tiles, A1, rt=0.25)
        self.P(sg, rt=0.15)
        A2 = amount_block("30%", "R4 500", "WANTS", PINK)
        self.at(wt("wants", "4,500") - 0.35)
        self.P(fW.animate.set_value(0.3), FadeIn(A2, shift=LEFT * 0.4), rt=0.75, rate_func=rate_functions.ease_out_cubic)
        self.bob(A2, 0.035, 0.55)
        wi = [(self.takeaway(0.95), "takeaways", [1.0, 1.6, 0]), (self.ticket(0.95), "outings", [2.9, 0.35, 0]), (self.shirt(0.95, MINT), "clothes", [1.05, -1.25, 0])]
        bagm = self.bag(0.8).move_to([3.15, -1.85, 0])
        wg = VGroup()
        for i, (ic, w_, sp) in enumerate(wi):
            ic.move_to(sp)
            self.at(wt("wants", w_) - 0.15)
            self.P(FadeIn(ic, shift=UP * 0.6, scale=0.6), *( [FadeIn(bagm, scale=0.5)] if i == 0 else []), rt=0.3, rate_func=rate_functions.ease_out_back)
            self.bob(ic, 0.06, 0.7 + 0.1 * i, 0.03)
            wg.add(ic)
        self.bob(bagm, 0.04, 0.5, 0.02)
        wg.add(bagm)

        # ---------- FUTURE ----------
        self.at("future")
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(wg, A2, rt=0.25)
        self.P(sg, rt=0.15)
        A3 = amount_block("20%", "R3 000", "FUTURE", GOLD)
        self.at(wt("future", "3,000") - 0.35)
        self.P(fF.animate.set_value(0.2), FadeIn(A3, shift=LEFT * 0.4), rt=0.75, rate_func=rate_functions.ease_out_cubic)
        self.bob(A3, 0.035, 0.55)
        sf = self.safe(0.85).move_to([1.9, 0.95, 0])
        sfg = glow(sf.get_center(), 2.4, GOLD, peak=0.22)
        self.P(FadeIn(sfg), FadeIn(sf, scale=0.6), rt=0.3, rate_func=rate_functions.ease_out_back)
        sf.dial.add_updater(lambda m, dt: m.rotate(1.2 * dt))
        drops = VGroup()
        t0 = now()
        for i in range(5):
            cn = self.coin(0.26); cn.k = i / 5; cn.x0 = random.uniform(1.4, 2.4)
            cn.add_updater(lambda m: m.move_to([m.x0, 3.2 - 1.4 * (((now() - t0) * 0.8 + m.k) % 1.0), 0]).set_opacity(1 - ((now() - t0) * 0.8 + m.k) % 1.0))
            drops.add(cn)
        drops.set_z_index(-1)
        self.add(drops)
        p1 = pill("SAVINGS", MINT, 3.6, 0.78).move_to([1.9, -1.5, 0])
        p2 = pill("PAY OFF DEBT FASTER", CORAL, 4.6, 0.78).move_to([1.9, -2.5, 0])
        self.at(wt("future", "savings") - 0.1)
        self.P(FadeIn(p1, scale=1.3), rt=0.3)
        self.bob(p1, 0.03, 0.7)
        self.at(wt("future", "paying") - 0.1)
        self.P(FadeIn(p2, scale=1.3), rt=0.3)
        self.bob(p2, 0.03, 0.8)
        s1 = src("Debt payments above the minimum count in the 20% (All Your Worth, 2005; Experian 2026)")
        self.P(FadeIn(s1), rt=0.2)

        # ---------- PROBLEM: needs grow to 65% ----------
        self.at("problem")
        sg = swap_ground(PLUM_T, PLUM_B)
        sf.dial.clear_updaters()
        self.clear(A3, sf, sfg, drops, p1, p2, s1, rt=0.25)
        self.P(sg, rt=0.12)
        v = ValueTracker(7500)
        big = always_redraw(lambda: bold("R" + rnd(v.get_value()), CYAN if v.get_value() < 7600 else CORAL, 1.15).move_to([RX, 4.6, 0]))
        nl = label("NEEDS, THIS MONTH", CREAM, 0.38).move_to([RX, 3.55, 0])
        self.add(big)
        self.P(FadeIn(nl), rt=0.25)
        bills = VGroup()
        for i, (txt, col) in enumerate((("RENT", CYAN), ("TAXIS", ORANGE), ("FOOD", MINT), ("POWER", GOLD))):
            b = RoundedRectangle(corner_radius=0.18, width=2.9, height=0.85, stroke_width=0, fill_color=col, fill_opacity=1)
            bills.add(VGroup(b, bold(txt, NAVY, 0.45).move_to(b)))
        bills.arrange(DOWN, buff=0.18).move_to([RX, 0.9, 0])
        self.P(LaggedStart(*[FadeIn(b, shift=LEFT * 0.5) for b in bills], lag_ratio=0.15), rt=0.6)
        for k, b in enumerate(bills):
            self.bob(b, 0.03, 0.7 + 0.1 * k)
        self.at(wt("problem", "9,783") - 0.2)
        # needs push up, the 20% gets squeezed for now (the fix decides where it comes from)
        self.P(v.animate.set_value(9783), fN.animate.set_value(0.652), fW.animate.set_value(0.148 + 0.0), fF.animate.set_value(0.2), rt=1.3,
               rate_func=rate_functions.ease_in_out_cubic)
        ov = VGroup(fitw(bold("65%", CORAL, 1.4), 3.5)).move_to([RX, -2.05, 0])
        s2 = src("Example (main21): rent R4 000 + taxis R1 920 + power R1 263 + food R2 600 = R9 783. Illustration.")
        self.at(wt("problem", "sixty-five") - 0.1)
        self.P(FadeIn(ov, scale=1.8), FadeIn(s2), Flash([RX, -2.05, 0], color=CORAL, line_length=0.5, flash_radius=1.6), rt=0.45)
        self.P(Wiggle(ov, scale_value=1.1), rt=0.5)

        # ---------- FIX: lock the 20%, squeeze the wants ----------
        self.at("fix")
        big.clear_updaters()
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(bills, ov, nl, big, s2, rt=0.22)
        self.P(sg, rt=0.1)
        lk = padlock(GOLD, 0.7)
        ytop = BY0 + (0.652 + 0.148 + 0.1) * BH
        lk.move_to([BX, ytop + 0.25, 0]).set_z_index(5)
        dt_ = fitw(bold("DON'T TOUCH", GOLD, 0.8), 4.4).move_to([RX, 4.4, 0])
        dt2 = bold("THE R3 000", CREAM, 0.8).move_to([RX, 3.4, 0])
        self.at(wt("fix", "touch") - 0.15)
        self.P(FadeIn(lk, shift=DOWN * 0.8), FadeIn(dt_, scale=1.3), FadeIn(dt2), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(lk, 0.04, 0.7)
        self.bob(dt_, 0.03, 0.5)
        arrow = Arrow([RX - 1.3, 1.55, 0], [BX + BW / 2 + 0.15, BY0 + (0.652 + 0.074) * BH, 0], buff=0, stroke_width=14, color=PINK, max_tip_length_to_length_ratio=0.18)
        tk = VGroup(bold("TAKE IT FROM", CREAM, 0.6), bold("THE WANTS", PINK, 0.85)).arrange(DOWN, buff=0.15).move_to([RX + 0.2, 0.6, 0])
        self.at(wt("fix", "Take") - 0.1)
        self.P(FadeIn(tk, shift=UP * 0.3), GrowArrow(arrow), rt=0.4)
        self.bob(tk, 0.03, 0.6)
        self.P(Indicate(SW, scale_factor=1.04, color=PINK), rt=0.5)

        # ---------- MATH: the sum, then R72 a day ----------
        self.at("math")
        frame_parts = Group(frame, capg, SN, SW, SF, lk)
        for m in Group(*frame_parts, dt_, tk).get_family():
            m.clear_updaters()
        sg = swap_ground(NAVY_T, NAVY_B)
        self.P(sg, FadeOut(Group(frame_parts, dt_, dt2, tk, arrow), scale=0.85), rt=0.35)
        self.remove(*Group(frame_parts, dt_, dt2, tk, arrow).get_family())
        card = RoundedRectangle(corner_radius=0.5, width=8.0, height=5.7, stroke_width=0, fill_color="#FFF6E5", fill_opacity=1).move_to([0, 3.15, 0])
        cardg = glow(card.get_center(), 5, GOLD, peak=0.2)
        tape = RoundedRectangle(corner_radius=0.06, width=2.2, height=0.5, stroke_width=0, fill_color=GOLD, fill_opacity=0.85).move_to(card.get_top() + DOWN * 0.05).rotate(-0.05)
        self.P(FadeIn(cardg), FadeIn(card, shift=UP * 0.5), FadeIn(tape), rt=0.3)
        def line(lbl, amt, y, col):
            a = label(lbl, VIOLET_D, 0.4).move_to([-3.4, y, 0], aligned_edge=LEFT)
            b = bold(amt, col, 0.8).move_to([3.4, y, 0], aligned_edge=RIGHT)
            return VGroup(a, b)
        L1 = line("Take-home", "R15 000", 5.35, NAVY)
        L2 = line("Needs", "− R9 783", 4.35, "#0E7C93")
        L3 = line("Future (locked)", "− R3 000", 3.35, GOLD_D)
        rule = Line([-3.4, 2.7, 0], [3.4, 2.7, 0], stroke_width=8, color=VIOLET_D)
        L4 = line("Wants", "R2 217", 1.6, "#D63A86")
        L4[1].scale(1.3, about_edge=RIGHT)
        for L, wd, n in ((L1, "15,000,", 1), (L2, "9,783,", 1), (L3, "3,000,", 1)):
            self.at(wt("math", wd.rstrip(",")) - 0.1)
            self.P(FadeIn(L, shift=LEFT * 0.4), rt=0.3)
        self.at(wt("math", "2,217") - 0.15)
        self.P(Create(rule), FadeIn(L4, scale=1.2), rt=0.4)
        self.P(Circumscribe(L4[1], color=PINK, buff=0.15, stroke_width=8), rt=0.6)
        strip = VGroup(*[RoundedRectangle(corner_radius=0.06, width=0.2, height=0.55, stroke_width=0, fill_color=PINK, fill_opacity=1) for _ in range(31)])
        strip.arrange(RIGHT, buff=0.045).move_to([0, -1.75, 0])
        dl = VGroup(bold("≈ R72", GOLD, 1.0), bold("A DAY", CREAM, 0.6)).arrange(RIGHT, buff=0.3).move_to([0, -0.55, 0])
        s3 = src("Example: R15 000 − R9 783 − R3 000 = R2 217 for wants; ÷ 31 days = R71.52 (calc). Illustration.")
        self.at(wt("math", "About") - 0.15)
        self.P(LaggedStart(*[FadeIn(x, scale=0.3) for x in strip], lag_ratio=0.04), FadeIn(dl, scale=1.3), FadeIn(s3), rt=0.7)
        for k, x in enumerate(strip):
            x.k = k; x.y0 = x.get_y()
            x.add_updater(lambda m: m.set_y(m.y0 + 0.07 * math.sin(now() * 4.5 - m.k * 0.35)))
        self.bob(dl, 0.04, 0.6)
        self.bob(card, 0.02, 0.4)

        # ---------- WHY: payday -> safety net first ----------
        self.at("why")
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(card, cardg, tape, L1, L2, L3, L4, rule, strip, dl, s3, rt=0.25)
        self.P(sg, rt=0.1)
        # a safety net held between two posts, catching coins
        post = lambda x: RoundedRectangle(corner_radius=0.12, width=0.3, height=3.6, stroke_width=0, fill_color=VIOLET, fill_opacity=1).move_to([x, 0.2, 0])
        posts = VGroup(post(-3.3), post(3.3))
        def net():
            sag = 1.0 + 0.15 * math.sin(now() * 2.5)
            top = [[x, 1.6 - sag * (1 - (x / 3.3) ** 2), 0] for x in np.linspace(-3.3, 3.3, 30)]
            ln = VMobject(stroke_width=12, color=GOLD).set_points_smoothly(top)
            mesh = VGroup(ln)
            for x in np.linspace(-2.7, 2.7, 9):
                y = 1.6 - sag * (1 - (x / 3.3) ** 2)
                mesh.add(Line([x, y, 0], [x * 0.92, y - 0.45, 0], stroke_width=5, color=GOLD_L).set_opacity(0.7))
            return mesh
        N = always_redraw(net)
        sn = fitw(bold("YOUR SAFETY NET", GOLD, 1.0), 8.0).move_to([0, 5.6, 0])
        self.P(FadeIn(posts, shift=UP * 0.4), FadeIn(sn, scale=1.3), rt=0.35)
        self.add(N)
        self.bob(sn, 0.04, 0.5)
        fall = VGroup()
        t1 = now()
        for i in range(6):
            cn = self.coin(0.3); cn.k = i / 6; cn.x0 = random.uniform(-2.2, 2.2)
            cn.add_updater(lambda m: m.move_to([m.x0, 3.2 - 2.3 * min(1, ((now() - t1) * 0.7 + m.k) % 1.0 * 1.2), 0]))
            fall.add(cn)
        self.P(FadeIn(fall), rt=0.2)
        self.at(wt("why", "Pay") - 0.15)
        cal = calendar(1.0, "25").move_to([0, -2.1, 0])
        pf = pill("20% FIRST, ON PAYDAY", GOLD, 6.2, 0.85).move_to([0, 3.9, 0])
        self.P(FadeIn(pf, scale=1.3), FadeIn(cal, shift=UP * 0.4), rt=0.35)
        self.bob(pf, 0.03, 0.6); self.bob(cal, 0.04, 0.7, 0.02)

        # ---------- GUIDE ----------
        self.at("guide")
        N.clear_updaters()
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(posts, N, sn, fall, pf, cal, rt=0.2)
        ph = RoundedRectangle(corner_radius=0.5, width=4.4, height=8.0, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([0, 1.3, 0])
        scr = RoundedRectangle(corner_radius=0.35, width=3.9, height=7.3, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).move_to(ph)
        mini = self.donut(1.15, 0.45).move_to([0, 2.9, 0])
        t_ = VGroup(bold("50/30/20", GOLD, 0.6), bold("IN RAND", CREAM, 0.45), label("full worked budget", CREAM, 0.26)).arrange(DOWN, buff=0.15).move_to([0, 0.3, 0])
        play = VGroup(Circle(radius=0.45, stroke_width=0, fill_color=CORAL, fill_opacity=1),
                      Triangle(stroke_width=0, fill_color=CREAM, fill_opacity=1).rotate(-PI / 2).scale(0.2).shift(RIGHT * 0.04)).move_to([0, -1.25, 0])
        gp = pill("FULL GUIDE ON THE CHANNEL", GOLD, 7.6, 0.9).move_to([0, 6.2, 0])
        disc = src("General information, not financial advice")
        self.P(sg, FadeIn(ph, shift=UP * 0.6), FadeIn(scr, shift=UP * 0.6), FadeIn(mini), FadeIn(t_), FadeIn(play), FadeIn(gp, scale=1.2), FadeIn(disc), rt=0.45)
        mini.add_updater(lambda m, dt: m.rotate(-0.6 * dt))
        play.w0 = play.width
        play.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.1 * math.sin(now() * 5))))
        self.bob(gp, 0.04, 0.6)
        self.bob(VGroup(ph), 0.03, 0.4)

        # ---------- LOOP ----------
        self.at("loop")
        old = Group(ph, scr, mini, t_, play, gp, disc)
        for m in old.get_family(): m.clear_updaters()
        H = self.hook_layout()
        h1, h2, d, gl, c, rows = H
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(gl), FadeIn(d, scale=0.8), FadeIn(c),
               FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2, scale=0.8), FadeIn(rows, shift=UP * 0.2), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        start_hook(*H)
        self.at(END - 0.02)
