"""Short 046: balloon payment. R300,000 car, 60 months at prime 10.75% (SAnews 19 Nov 2026): R6,485 a month with no balloon,
R5,080 with a 37% balloon (WesBank average, TopAuto 7 Nov 2026), then R111,000 at month 60. calc.py. No logo (no company named in the voice)."""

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



class MFZ_Balloon46(Scene):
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
    def car(self, col=CORAL, dark=CORAL_D, s=1.0):
        """A generic flat hatchback (no real model, no badge)."""
        body = RoundedRectangle(corner_radius=0.4 * s, width=4.6 * s, height=1.15 * s, stroke_width=0, fill_color=col,
                                fill_opacity=1).move_to([0, 0.2 * s, 0])
        skirt = RoundedRectangle(corner_radius=0.2 * s, width=4.4 * s, height=0.35 * s, stroke_width=0, fill_color=dark,
                                 fill_opacity=1).move_to([0, -0.3 * s, 0])
        cabin = Polygon([-1.7 * s, 0.7 * s, 0], [1.1 * s, 0.7 * s, 0], [0.55 * s, 1.65 * s, 0], [-1.35 * s, 1.65 * s, 0],
                        stroke_width=0, fill_color=col, fill_opacity=1).round_corners(0.22 * s)
        w1 = Polygon([-1.45 * s, 0.8 * s, 0], [-0.35 * s, 0.8 * s, 0], [-0.35 * s, 1.5 * s, 0], [-1.2 * s, 1.5 * s, 0],
                     stroke_width=0, fill_color=CYAN, fill_opacity=0.9).round_corners(0.08 * s)
        w2 = Polygon([-0.2 * s, 0.8 * s, 0], [0.85 * s, 0.8 * s, 0], [0.45 * s, 1.5 * s, 0], [-0.2 * s, 1.5 * s, 0],
                     stroke_width=0, fill_color=CYAN, fill_opacity=0.9).round_corners(0.08 * s)
        shine = RoundedRectangle(corner_radius=0.05 * s, width=2.6 * s, height=0.1 * s, stroke_width=0, fill_color=CREAM,
                                 fill_opacity=0.35).move_to([-0.3 * s, 0.55 * s, 0])
        lamp = Circle(radius=0.16 * s, stroke_width=0, fill_color=GOLD_L, fill_opacity=1).move_to([2.15 * s, 0.35 * s, 0])
        tail = RoundedRectangle(corner_radius=0.06 * s, width=0.14 * s, height=0.35 * s, stroke_width=0, fill_color=PINK,
                                fill_opacity=1).move_to([-2.25 * s, 0.35 * s, 0])
        wheels = VGroup()
        for x in (-1.35, 1.35):
            t = Circle(radius=0.6 * s, stroke_width=0, fill_color="#140C26", fill_opacity=1)
            hub = Circle(radius=0.28 * s, stroke_width=0, fill_color="#C9C3DA", fill_opacity=1)
            sp = VGroup(*[Line(ORIGIN, UP * 0.26 * s, stroke_width=7 * s, color="#7A7391").rotate(a, about_point=ORIGIN)
                          for a in np.linspace(0, TAU, 5, endpoint=False)])
            wh = VGroup(t, hub, sp).move_to([x * s, -0.45 * s, 0])
            wheels.add(wh)
        g = VGroup(cabin, w1, w2, body, skirt, shine, lamp, tail, wheels)
        g.wheels = wheels
        return g

    def spin(self, car, clock, speed=3.0):
        for wh in car.wheels:
            wh.last = 0.0
            def up(m, dt):
                m[2].rotate(-speed * dt, about_point=m[1].get_center())
            wh.add_updater(up)

    def balloon(self, txt="R111 000", col=GOLD, s=1.0, tc=NAVY):
        b = Ellipse(width=2.6 * s, height=3.1 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        hl = Ellipse(width=0.55 * s, height=0.9 * s, stroke_width=0, fill_color=CREAM, fill_opacity=0.45).move_to(
            [-0.65 * s, 0.7 * s, 0]).rotate(0.4)
        knot = Triangle(stroke_width=0, fill_color=GOLD_D if col == GOLD else col, fill_opacity=1).scale(0.2 * s).rotate(PI).move_to(
            b.get_bottom() + DOWN * 0.1 * s)
        g = VGroup(b, hl, knot)
        if txt:
            g.add(fitw(bold(txt, tc, 0.62 * s), 2.2 * s).move_to(b.get_center() + DOWN * 0.1 * s))
        g.knot = knot
        return g

    def bill(self, s=1.0):
        paper = RoundedRectangle(corner_radius=0.25 * s, width=4.6 * s, height=5.4 * s, stroke_width=0, fill_color=CREAM,
                                 fill_opacity=1)
        band = RoundedRectangle(corner_radius=0.25 * s, width=4.6 * s, height=0.9 * s, stroke_width=0, fill_color=CORAL,
                                fill_opacity=1).align_to(paper, UP)
        hd = bold("FINAL PAYMENT", CREAM, 0.48 * s).move_to(band)
        lines = VGroup(*[RoundedRectangle(corner_radius=0.04 * s, width=w * s, height=0.14 * s, stroke_width=0, fill_color="#B9B2CF",
                                          fill_opacity=1).move_to([(-1.75 + w / 2) * s, (1.3 - 0.42 * i) * s, 0])
                         for i, w in enumerate([3.0, 2.2, 2.8, 1.6])])
        due = label("MONTH 60  ·  DUE", VIOLET_D, 0.34 * s).move_to([0, -0.6 * s, 0])
        amt = bold("R111 000", CORAL_D, 0.95 * s).move_to([0, -1.6 * s, 0])
        return VGroup(paper, band, hd, lines, due, amt)

    def clipboard(self, s=1.0):
        board = RoundedRectangle(corner_radius=0.3 * s, width=4.4 * s, height=5.6 * s, stroke_width=0, fill_color="#8A5A2B",
                                 fill_opacity=1)
        paper = RoundedRectangle(corner_radius=0.18 * s, width=3.8 * s, height=4.9 * s, stroke_width=0, fill_color=CREAM,
                                 fill_opacity=1).shift(DOWN * 0.2 * s)
        clip = RoundedRectangle(corner_radius=0.12 * s, width=1.6 * s, height=0.5 * s, stroke_width=0, fill_color="#C9C3DA",
                                fill_opacity=1).move_to(board.get_top() + DOWN * 0.1 * s)
        t = bold("CAR FINANCE", VIOLET_D, 0.42 * s).move_to(paper.get_top() + DOWN * 0.55 * s)
        lines = VGroup(*[RoundedRectangle(corner_radius=0.04 * s, width=w * s, height=0.13 * s, stroke_width=0, fill_color="#B9B2CF",
                                          fill_opacity=1).move_to([(-1.5 + w / 2) * s, (1.0 - 0.4 * i) * s, 0])
                         for i, w in enumerate([3.0, 2.4, 2.8, 2.0, 2.6])])
        sig = Line([-1.4 * s, -1.85 * s, 0], [0.6 * s, -1.85 * s, 0], stroke_width=5 * s, color=VIOLET_D)
        x = label("x", VIOLET_D, 0.3 * s).next_to(sig, LEFT, buff=0.1 * s).shift(UP * 0.12 * s)
        g = VGroup(board, paper, clip, t, lines, sig, x)
        g.sig = sig
        return g

    def pen(self, s=1.0):
        body = RoundedRectangle(corner_radius=0.1 * s, width=0.28 * s, height=2.4 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1)
        tip = Triangle(stroke_width=0, fill_color=NAVY, fill_opacity=1).scale(0.17 * s).rotate(PI).next_to(body, DOWN, buff=0)
        cap = RoundedRectangle(corner_radius=0.08 * s, width=0.3 * s, height=0.5 * s, stroke_width=0, fill_color=GOLD_D,
                               fill_opacity=1).align_to(body, UP)
        return VGroup(body, tip, cap).rotate(-0.5)

    def keys(self, s=1.0):
        ring = Circle(radius=0.45 * s, stroke_width=14 * s, color="#C9C3DA")
        k = VGroup(RoundedRectangle(corner_radius=0.2 * s, width=1.0 * s, height=1.2 * s, stroke_width=0, fill_color=VIOLET, fill_opacity=1),
                   Circle(radius=0.15 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1),
                   RoundedRectangle(corner_radius=0.05 * s, width=0.3 * s, height=1.5 * s, stroke_width=0, fill_color="#C9C3DA",
                                    fill_opacity=1).shift(DOWN * 1.2 * s)).shift(DOWN * 1.0 * s + RIGHT * 0.1 * s)
        return VGroup(ring, k)

    def lock(self, s=1.0):
        shackle = Arc(radius=0.5 * s, start_angle=0, angle=PI, stroke_width=22 * s, color=CREAM)
        legs = VGroup(Line([-0.5 * s, 0, 0], [-0.5 * s, -0.3 * s, 0], stroke_width=22 * s, color=CREAM),
                      Line([0.5 * s, 0, 0], [0.5 * s, -0.3 * s, 0], stroke_width=22 * s, color=CREAM))
        body = RoundedRectangle(corner_radius=0.22 * s, width=1.6 * s, height=1.25 * s, stroke_width=0, fill_color=CORAL,
                                fill_opacity=1).move_to([0, -0.8 * s, 0])
        hole = Circle(radius=0.14 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to(body)
        return VGroup(VGroup(shackle, legs), body, hole)

    def hook_layout(self):
        c = self.car(CORAL, CORAL_D, 0.95).move_to([0.2, -1.2, 0])
        bl = self.balloon("R111 000", GOLD, 1.05).move_to([0.4, 2.55, 0])
        gl = glow(bl.get_center(), 2.9, GOLD, peak=0.2)
        h1 = fitw(bold("R1 400 LESS A MONTH.", CREAM, 0.95), 8.2).move_to([0, 6.25, 0])
        h2 = fitw(bold("THEN A R111 000 BILL.", GOLD, 1.2), 8.3).move_to([0, 5.05, 0])
        tagA = VGroup(pill("R6 485", CYAN, 1.9, 0.62), bold("→", CREAM, 0.5), pill("R5 080 A MONTH", MINT, 3.5, 0.62)).arrange(RIGHT, buff=0.18)
        tagA.move_to([0, -3.05, 0])
        sub = pill("CAR FINANCE BALLOON PAYMENT", VIOLET, 6.6, 0.62).move_to([0, -5.45, 0])
        return c, bl, gl, h1, h2, tagA, sub

    def construct(self):
        random.seed(46)
        self.t = 0.0

        def ground(c1, c2):
            r = Rectangle(width=9.4, height=16.4, stroke_width=0)
            r.set_fill(color=[c2, c1], opacity=1)
            r.set_sheen_direction(UP)
            return r
        bg = ground(MAG_T, MAG_B).set_z_index(-20)
        self.add(bg)
        clock = ValueTracker(0)
        clock.add_updater(lambda m, dt: m.increment_value(dt))
        self.add(clock)
        blobs = VGroup()
        for i, (c, x, y, r) in enumerate([(GOLD, -3.0, 5.2, 2.8), (CYAN, 3.2, 0.5, 3.0), (PINK, -2.8, -5.0, 3.2),
                                          (VIOLET, 3.0, 6.8, 2.2)]):
            b = glow([x, y, 0], r, c, layers=14, peak=0.16)
            b.base = np.array([x, y, 0.0]); b.k = i
            b.add_updater(lambda m: m.move_to(m.base + np.array([0.9 * math.sin(clock.get_value() * 0.33 + m.k * 1.9),
                                                                   0.7 * math.cos(clock.get_value() * 0.27 + m.k), 0])))
            blobs.add(b)
        blobs.set_z_index(-15)
        self.add(blobs)
        sparks = VGroup()
        for i in range(26):
            d = Dot(radius=random.uniform(0.025, 0.06), color=random.choice([CREAM, GOLD_L, CYAN, PINK]))
            d.set_opacity(random.uniform(0.35, 0.8))
            d.x0, d.y0, d.v = random.uniform(-4.3, 4.3), random.uniform(-8, 8), random.uniform(0.25, 0.6)
            d.add_updater(lambda m: m.move_to([m.x0 + 0.15 * math.sin(clock.get_value() + m.y0),
                                               (m.y0 + m.v * clock.get_value() + 8) % 16.4 - 8.2, 0]))
            sparks.add(d)
        sparks.set_z_index(-14)
        self.add(sparks)
        grounds = []

        def swap_ground(c1, c2):
            nb = ground(c1, c2).set_z_index(-19 + len(grounds) * 0.01).set_opacity(0)
            self.add(nb)
            grounds.append(nb)
            return nb.animate.set_opacity(1)

        zero = VGroup(Circle(radius=0.36, stroke_width=0, fill_color=GOLD, fill_opacity=1), bold("0", NAVY, 0.45))
        zero[1].move_to(zero[0])
        brand = VGroup(zero, bold("MONEY FROM ZERO", CREAM, 0.42)).arrange(RIGHT, buff=0.2).move_to([0, 7.3, 0])
        self.add(brand)
        self.bob(brand, amp=0.03, freq=0.3)

        def src(txt, y=-6.35):
            return fitw(label(txt, CREAM, 0.22), 8.3).set_opacity(0.75).move_to([0, y, 0])

        def counter(tr, fmt, col, h, pos):
            return always_redraw(lambda: bold(fmt(tr.get_value()), col, h).move_to(pos))
        rnd = lambda v: f"{int(round(v)):,}".replace(",", " ")

        def tether(bl, anchor_fn):
            return always_redraw(lambda: Line(bl.knot.get_bottom(), anchor_fn(), stroke_width=5, color=CREAM).set_opacity(0.85))

        def start_hook(c, bl, gl, h2, tagA, sub):
            self.bob(c, 0.03, 0.9)
            self.spin(c, clock, 2.5)
            self.bob(bl, 0.12, 0.45, rot=0.03)
            gl.w0 = gl.width
            gl.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(clock.get_value() * 4))).move_to(bl[0]))
            self.bob(h2, 0.05, 0.5); self.bob(tagA, 0.03, 0.6); self.bob(sub, 0.03, 0.4)

        # ---------- HOOK: the full title frame at frame 0 ----------
        c, bl, gl, h1, h2, tagA, sub = self.hook_layout()
        st = tether(bl, lambda: c[0].get_top() + DOWN * 0.05)
        self.add(gl, st, c, bl, h1, h2, tagA, sub)
        start_hook(c, bl, gl, h2, tagA, sub)
        self.W(0.3)
        self.P(Indicate(h1, scale_factor=1.06, color=GOLD_L), rt=0.6)
        self.at(wt("hook", "bigger") - 0.1)
        self.P(Indicate(h2, scale_factor=1.12, color=GOLD_L), bl.animate.scale(1.12), rt=0.6)

        # ---------- SETUP: R300,000 car, 60 months, prime 10.75% ----------
        self.at("setup")
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(c, bl, gl, st, h1, h2, tagA, sub, rt=0.3)
        car1 = self.car(CORAL, CORAL_D, 1.15).move_to([-6.5, 2.6, 0])
        road = RoundedRectangle(corner_radius=0.1, width=9.6, height=0.22, stroke_width=0, fill_color=PANEL, fill_opacity=1).move_to([0, 1.25, 0])
        dashes = VGroup(*[RoundedRectangle(corner_radius=0.04, width=0.7, height=0.08, stroke_width=0, fill_color=CREAM, fill_opacity=0.6)
                          .move_to([-4.5 + 1.3 * i, 1.25, 0]) for i in range(8)])
        def roll(m, dt):
            for d in m:
                d.shift(LEFT * 2.0 * dt)
                if d.get_x() < -4.9:
                    d.shift(RIGHT * 10.4)
        dashes.add_updater(roll)
        self.P(sg, FadeIn(road), FadeIn(dashes), rt=0.25)
        self.spin(car1, clock, 5)
        self.P(car1.animate.move_to([0, 2.6, 0]), rt=0.7, rate_func=rate_functions.ease_out_cubic)
        self.bob(car1, 0.03, 1.0)
        tag = VGroup(RoundedRectangle(corner_radius=0.2, width=3.6, height=1.0, stroke_width=0, fill_color=GOLD, fill_opacity=1),
                     bold("R300 000", NAVY, 0.6))
        tag[1].move_to(tag[0])
        tag.move_to([1.6, 5.0, 0]).rotate(-0.08)
        self.at(wt("setup", "300,000") - 0.12)
        self.P(FadeIn(tag, shift=DOWN * 0.4, scale=1.3), rt=0.35)
        self.bob(tag, 0.04, 0.5, rot=0.02)
        self.at(wt("setup", "five") - 0.12)
        mt = ValueTracker(0)
        grid = VGroup(*[Circle(radius=0.16, stroke_width=0, fill_color=PANEL, fill_opacity=1) for _ in range(60)])
        grid.arrange_in_grid(rows=4, cols=15, buff=0.2).move_to([0, -0.35, 0])
        lit = always_redraw(lambda: VGroup(*[Circle(radius=0.16, stroke_width=0, fill_color=CYAN, fill_opacity=1).move_to(grid[i])
                                             for i in range(int(mt.get_value()))]))
        yl = pill("5 YEARS = 60 MONTHS", CYAN, 5.2, 0.62).move_to([0, -1.7, 0])
        lit.set_z_index(1)
        self.add(lit)
        self.P(FadeIn(grid), FadeIn(yl, shift=UP * 0.2), mt.animate.set_value(60), rt=1.0)
        self.at(wt("setup", "prime") - 0.12)
        rate = pill("PRIME RATE 10.75%", GOLD, 5.6, 0.85).move_to([0, -2.75, 0])
        s1 = src("Prime 10.75%, repo 7.25%: SARB decision 19 Nov 2026 (SAnews)")
        self.P(FadeIn(rate, scale=1.3), FadeIn(s1), rt=0.35)
        self.bob(rate, 0.04, 0.6)

        # ---------- NONE: no balloon, about R6,485 a month ----------
        self.at("none")
        old = Group(car1, road, dashes, tag, grid, lit, yl, rate, s1)
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(old, rt=0.25)
        base = Line([-3.6, -2.4, 0], [3.6, -2.4, 0], stroke_width=6, color=CREAM).set_opacity(0.6)
        hA = ValueTracker(0.05)
        barA = always_redraw(lambda: RoundedRectangle(corner_radius=0.2, width=2.4, height=max(0.1, hA.get_value()), stroke_width=0,
                                                      fill_color=CYAN, fill_opacity=1).move_to([-1.7, -2.4, 0], aligned_edge=DOWN))
        vA = ValueTracker(0)
        numA = always_redraw(lambda: bold("R" + rnd(vA.get_value()), CYAN, 0.7).next_to(barA, UP, buff=0.2))
        labA = VGroup(label("NO BALLOON", CREAM, 0.32), label("a month", CREAM, 0.26)).arrange(DOWN, buff=0.08).move_to([-1.7, -3.05, 0])
        smallc = self.car(CYAN, CYAN_D, 0.5).move_to([-1.7, 5.1, 0])
        ex = src("Example: R300 000, 60 months, 10.75%, no deposit. Interest only; fees and credit life add more.")
        self.P(sg, FadeIn(base), FadeIn(barA), FadeIn(numA), FadeIn(labA), FadeIn(smallc, shift=DOWN * 0.3), FadeIn(ex), rt=0.3)
        self.spin(smallc, clock, 3); self.bob(smallc, 0.04, 0.8)
        self.at(wt("none", "6,485") - 0.3)
        self.P(hA.animate.set_value(6.485 * 0.92), vA.animate.set_value(6485), rt=0.9, rate_func=rate_functions.ease_out_cubic)
        self.P(Flash(numA.get_top(), color=CYAN, line_length=0.35), rt=0.3)

        # ---------- BALLOON: 37% balloon, about R5,080, about R1,400 less ----------
        self.at("balloon")
        hB = ValueTracker(0.05)
        barB = always_redraw(lambda: RoundedRectangle(corner_radius=0.2, width=2.4, height=max(0.1, hB.get_value()), stroke_width=0,
                                                      fill_color=MINT, fill_opacity=1).move_to([1.7, -2.4, 0], aligned_edge=DOWN))
        vB = ValueTracker(6485)
        numB = always_redraw(lambda: bold("R" + rnd(vB.get_value()), MINT, 0.7).next_to(barB, UP, buff=0.2))
        labB = VGroup(label("37% BALLOON", CREAM, 0.32), label("a month", CREAM, 0.26)).arrange(DOWN, buff=0.08).move_to([1.7, -3.05, 0])
        carB = self.car(CORAL, CORAL_D, 0.5).move_to([1.7, 4.4, 0])
        blB = self.balloon("37%", GOLD, 0.55).move_to([2.0, 6.0, 0])
        stB = tether(blB, lambda: carB[0].get_top())
        s2 = src("37% = WesBank's average balloon (TopAuto, 7 Nov 2026). Example: interest only.")
        self.P(FadeIn(carB, shift=DOWN * 0.3), FadeIn(labB), FadeOut(ex), FadeIn(s2), rt=0.3)
        self.spin(carB, clock, 3); self.bob(carB, 0.04, 0.8)
        self.add(stB)
        blB.scale(0.2)
        self.add(blB)
        self.P(blB.animate.scale(5), rt=0.6, rate_func=rate_functions.ease_out_back)
        self.bob(blB, 0.08, 0.5, rot=0.03)
        self.at(wt("balloon", "drops") - 0.15)
        self.add(barB, numB)
        hB.set_value(6.485 * 0.92)
        self.P(hB.animate.set_value(5.080 * 0.92), vB.animate.set_value(5080), rt=1.0, rate_func=rate_functions.ease_in_out_cubic)
        self.at(wt("balloon", "1,400") - 0.2)
        less = pill("−R1 400 A MONTH", MINT, 5.0, 0.9).move_to([0, 5.95, 0])
        for m in Group(smallc, carB, blB).get_family():
            m.clear_updaters()
        self.P(FadeOut(Group(smallc, carB, blB, stB), shift=UP * 0.5), FadeIn(less, scale=1.4), Flash(less.get_center(), color=MINT, line_length=0.5, flash_radius=2.6), rt=0.45)
        self.bob(less, 0.05, 0.6)

        # ---------- BILL: month 60, one bill R111,000; not fully yours until paid ----------
        self.at("bill")
        old = Group(base, barA, numA, labA, smallc, barB, numB, labB, carB, blB, stB, less, s2)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(old, rt=0.25)
        m2 = ValueTracker(0)
        grid2 = VGroup(*[RoundedRectangle(corner_radius=0.06, width=0.42, height=0.42, stroke_width=0, fill_color=PANEL, fill_opacity=1)
                         for _ in range(60)]).arrange_in_grid(rows=5, cols=12, buff=0.14).move_to([0, 4.4, 0])
        lit2 = always_redraw(lambda: VGroup(*[RoundedRectangle(corner_radius=0.06, width=0.42, height=0.42, stroke_width=0,
                                                               fill_color=(GOLD if i == 59 else MINT), fill_opacity=1).move_to(grid2[i])
                                              for i in range(int(m2.get_value()))]))
        mc = always_redraw(lambda: bold(f"MONTH {max(1, int(m2.get_value()))}", CREAM, 0.6).move_to([0, 2.55, 0]))
        lit2.set_z_index(1)
        self.add(lit2)
        self.P(sg, FadeIn(grid2), FadeIn(mc), rt=0.25)
        self.P(m2.animate.set_value(60), rt=0.95, rate_func=rate_functions.ease_in_quad)
        self.at(wt("bill", "one") - 0.1)
        bil = self.bill(0.82).move_to([0, -0.9, 0])
        bg_ = glow(bil.get_center(), 3.2, CORAL, peak=0.3)
        self.P(FadeIn(bg_), FadeIn(bil, shift=DOWN * 1.2), rt=0.45, rate_func=rate_functions.ease_out_back)
        self.bob(bil, 0.04, 0.55, rot=0.015)
        self.at(wt("bill", "111,000") - 0.1)
        self.P(Indicate(bil[5], scale_factor=1.25, color=CORAL), Wiggle(bil), rt=0.7)
        self.at(wt("bill", "car") - 0.15)
        kk = self.keys(0.7).move_to([-2.7, -1.0, 0])
        lk = self.lock(0.75).move_to([2.75, -0.7, 0])
        own = pill("NOT FULLY YOURS UNTIL IT'S PAID", CORAL, 7.6, 0.72).move_to([0, -3.25, 0])
        self.P(bil.animate.scale(0.82).shift(UP * 0.1), FadeIn(kk, shift=RIGHT * 0.3), FadeIn(lk, scale=1.4), FadeIn(own, shift=UP * 0.2), rt=0.4)
        self.bob(kk, 0.05, 0.7, rot=0.05); self.bob(lk, 0.04, 0.6)
        s3 = src("The balloon must be settled (or refinanced) before you fully own the car.")
        self.P(FadeIn(s3), rt=0.2)

        # ---------- INTEREST: about R26,700 more ----------
        self.at("interest")
        old = Group(grid2, lit2, mc, bil, bg_, kk, lk, own, s3)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.25)
        hd = bold("INTEREST PAID", CREAM, 0.7).move_to([0, 5.3, 0])
        st1 = stack(1, 0.75).move_to([-2.0, -1.9, 0])
        st2 = stack(1, 0.75).move_to([2.0, -1.9, 0])
        n1, n2 = ValueTracker(1), ValueTracker(1)
        sA = always_redraw(lambda: stack(int(n1.get_value()), 0.75).align_to([0, -2.4, 0], DOWN).set_x(-2.0))
        sB = always_redraw(lambda: stack(int(n2.get_value()), 0.75).align_to([0, -2.4, 0], DOWN).set_x(2.0))
        iA = ValueTracker(0); iB = ValueTracker(0)
        tA = always_redraw(lambda: bold("R" + rnd(iA.get_value()), CYAN, 0.62).move_to([-2.0, 3.5, 0]))
        tB = always_redraw(lambda: bold("R" + rnd(iB.get_value()), GOLD, 0.62).move_to([2.0, 3.5, 0]))
        lA = label("NO BALLOON", CREAM, 0.3).move_to([-2.0, -2.95, 0])
        lB = label("37% BALLOON", CREAM, 0.3).move_to([2.0, -2.95, 0])
        self.P(sg, FadeIn(hd), FadeIn(sA), FadeIn(sB), FadeIn(tA), FadeIn(tB), FadeIn(lA), FadeIn(lB), rt=0.3)
        self.P(n1.animate.set_value(20), n2.animate.set_value(26), iA.animate.set_value(89123), iB.animate.set_value(115810),
               rt=1.6, rate_func=rate_functions.ease_out_cubic)
        self.at(wt("interest", "more") - 0.2)
        plus = pill("+R26 700 MORE INTEREST", CORAL, 6.4, 0.9).move_to([0, 5.0, 0])
        self.P(FadeOut(hd), FadeIn(plus, scale=1.4), rt=0.4)
        self.bob(plus, 0.05, 0.6)
        self.at(wt("interest", "owed") - 0.15)
        ow = label("You owe more, for longer", CREAM, 0.36).move_to([0, 6.0, 0])
        s4 = src("Interest over 60 months at 10.75%: R89 123 vs R115 810 (calc). Illustration.")
        self.P(FadeIn(ow, shift=DOWN * 0.2), FadeIn(s4), rt=0.3)

        # ---------- SAVE: R111,000 / 60 = R1,850 a month, more than the R1,400 saved ----------
        self.at("save")
        old = Group(sA, sB, tA, tB, lA, lB, plus, ow, s4)
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(old, rt=0.25)
        jb = RoundedRectangle(corner_radius=0.5, width=3.0, height=3.6, stroke_width=0, fill_color=CYAN, fill_opacity=0.28).move_to([0, 3.6, 0])
        jn = RoundedRectangle(corner_radius=0.15, width=2.3, height=0.42, stroke_width=0, fill_color=CYAN, fill_opacity=0.55).move_to(jb.get_top())
        lv = ValueTracker(0.05)
        jf = always_redraw(lambda: RoundedRectangle(corner_radius=0.4, width=2.7, height=max(0.1, lv.get_value()), stroke_width=0,
                                                    fill_color=GOLD, fill_opacity=1).move_to(jb.get_bottom() + UP * 0.15, aligned_edge=DOWN))
        goal = pill("GOAL R111 000", GOLD, 3.6, 0.6).move_to([0, 6.0, 0])
        self.P(sg, FadeIn(jb), FadeIn(jn), FadeIn(jf), FadeIn(goal, shift=DOWN * 0.2), rt=0.3)
        self.P(lv.animate.set_value(3.3), rt=1.0)
        self.at(wt("save", "1,850") - 0.25)
        need = VGroup(label("NEEDED", CREAM, 0.3), bold("R1 850", GOLD, 0.95), label("a month (R111 000 ÷ 60)", CREAM, 0.26)).arrange(DOWN, buff=0.12)
        need.move_to([-2.1, -0.85, 0])
        self.P(FadeIn(need, shift=UP * 0.3), rt=0.4)
        self.bob(need, 0.04, 0.55)
        self.at(wt("save", "more") - 0.15)
        have = VGroup(label("YOU SAVED", CREAM, 0.3), bold("R1 400", MINT, 0.95), label("a month", CREAM, 0.26)).arrange(DOWN, buff=0.12)
        have.move_to([2.1, -0.85, 0])
        vs = bold(">", CORAL, 1.0).move_to([0, -0.8, 0])
        self.P(FadeIn(have, shift=UP * 0.3), FadeIn(vs, scale=1.5), rt=0.4)
        self.bob(have, 0.04, 0.5)
        self.at(wt("save", "saved") - 0.2)
        gap = pill("STILL ABOUT R445 SHORT A MONTH", CORAL, 6.4, 0.72).move_to([0, -2.85, 0])
        s5 = src("R111 000 ÷ 60 = R1 850; R6 485 − R5 080 = R1 405 a month (no interest on savings).")
        self.P(FadeIn(gap, scale=1.3), FadeIn(s5), lv.animate.set_value(2.3), rt=0.4)
        self.bob(gap, 0.04, 0.6)

        # ---------- RULE: before you sign, ask how you will pay the balloon ----------
        self.at("rule")
        old = Group(jb, jn, jf, goal, need, have, vs, gap, s5)
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(old, rt=0.25)
        cb = self.clipboard(0.95).move_to([0, 2.7, 0])
        pn = self.pen(1.0).move_to(cb.sig.get_left() + UP * 0.9 + RIGHT * 0.3)
        self.P(sg, FadeIn(cb, shift=UP * 0.4), FadeIn(pn), rt=0.35)
        self.bob(cb, 0.03, 0.4)
        pn.base = pn.get_center()
        pn.add_updater(lambda m: m.move_to(m.base + np.array([0.6 * math.sin(clock.get_value() * 2.2), 0.12 * math.sin(clock.get_value() * 7), 0])))
        self.at(wt("rule", "how") - 0.15)
        bub = VGroup(RoundedRectangle(corner_radius=0.5, width=8.0, height=1.9, stroke_width=0, fill_color=CREAM, fill_opacity=1),
                     Triangle(stroke_width=0, fill_color=CREAM, fill_opacity=1).scale(0.35).rotate(PI).shift(DOWN * 1.05 + RIGHT * 1.5))
        bt = VGroup(bold("HOW WILL I PAY", VIOLET_D, 0.62), bold("THE BALLOON?", CORAL_D, 0.72)).arrange(DOWN, buff=0.1).move_to(bub[0])
        q = VGroup(bub, bt).move_to([0, -1.55, 0])
        self.P(FadeIn(q, scale=0.7, shift=UP * 0.3), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(q, 0.04, 0.5)

        # ---------- GUIDE: the full guide on the channel ----------
        self.at("guide")
        pn.clear_updaters()
        old = Group(cb, pn, q)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.2)
        lp_ = RoundedRectangle(corner_radius=0.2, width=2.3, height=3.0, stroke_width=0, fill_color=CORAL, fill_opacity=1).rotate(0.12).shift(LEFT * 1.1)
        rp_ = RoundedRectangle(corner_radius=0.2, width=2.3, height=3.0, stroke_width=0, fill_color=CORAL_D, fill_opacity=1).rotate(-0.12).shift(RIGHT * 1.1)
        lines_ = VGroup(*[RoundedRectangle(corner_radius=0.04, width=1.5, height=0.12, stroke_width=0, fill_color=CREAM, fill_opacity=0.85)
                          .move_to([sx * 1.1, 0.8 - 0.4 * i, 0]) for sx in (-1, 1) for i in range(4)])
        mini = self.balloon("", GOLD, 0.32).move_to([1.1, -0.85, 0])
        bk = VGroup(lp_, rp_, lines_, mini).move_to([0, 3.4, 0])
        bkg = glow(bk.get_center(), 3.0, CORAL, peak=0.3)
        gp = pill("FULL BALLOON PAYMENT GUIDE", GOLD, 7.4, 0.9).move_to([0, 0.95, 0])
        gp2 = label("on the Money From Zero channel", CREAM, 0.34).move_to([0, 0.0, 0])
        disc = fitw(label("General information, not financial advice", CREAM, 0.26), 7.6).set_opacity(0.8).move_to([0, -0.75, 0])
        self.P(sg, FadeIn(bkg), FadeIn(bk, scale=0.7), FadeIn(gp, shift=UP * 0.3), FadeIn(gp2), FadeIn(disc), rt=0.35)
        self.bob(bk, 0.05, 0.5); self.bob(gp, 0.04, 0.6)

        # ---------- LOOP: rebuild the title frame ----------
        self.at("loop")
        old = Group(bk, bkg, gp, gp2, disc)
        c, bl, gl, h1, h2, tagA, sub = self.hook_layout()
        st = tether(bl, lambda: c[0].get_top() + DOWN * 0.05)
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(c, shift=UP * 0.4), FadeIn(bl, shift=UP * 0.6), FadeIn(gl),
               FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2, scale=0.8), FadeIn(tagA, shift=UP * 0.2), FadeIn(sub, shift=UP * 0.2), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        self.add(st)
        start_hook(c, bl, gl, h2, tagA, sub)
        self.at(END - 0.02)
