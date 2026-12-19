"""Short 048: the 7-year car loan. R300,000 car, no deposit, prime 10.75% (SAnews 19 Nov 2026): 5 years R6,485 a month vs
7 years R5,097, interest R89,123 vs R128,180, about R39,000 more (calc.py). 89% of financed vehicles signed for 6+ years in 2025
(Lightstone, Engineering News 29 Aug 2025). No company named in the voice, so no logo."""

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



class MFZ_Car48(Scene):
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


    # ---------- props new to this Short ----------
    def year_block(self, n, col, w=0.98, h=0.95):
        r = RoundedRectangle(corner_radius=0.16, width=w, height=h, stroke_width=0, fill_color=col, fill_opacity=1)
        t = bold(f"Y{n}", NAVY, h * 0.42).move_to(r)
        return VGroup(r, t)

    def tag(self, txt, col=GOLD, w=3.4, h=1.0, tc=NAVY):
        body = RoundedRectangle(corner_radius=0.2, width=w, height=h, stroke_width=0, fill_color=col, fill_opacity=1)
        hole = Circle(radius=0.1, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to(body.get_left() + RIGHT * 0.3)
        t = fitw(bold(txt, tc, h * 0.6), w - 0.8).move_to(body.get_center() + RIGHT * 0.2)
        return VGroup(body, hole, t)

    def receipt(self, w=5.4):
        paper = RoundedRectangle(corner_radius=0.18, width=w, height=0.6, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        return paper

    def phone(self, s=1.0):
        body = RoundedRectangle(corner_radius=0.5 * s, width=3.8 * s, height=7.0 * s, stroke_width=0, fill_color="#1B1240", fill_opacity=1)
        scr = RoundedRectangle(corner_radius=0.35 * s, width=3.4 * s, height=6.4 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        notch = RoundedRectangle(corner_radius=0.1 * s, width=1.0 * s, height=0.2 * s, stroke_width=0, fill_color="#1B1240",
                                 fill_opacity=1).move_to(scr.get_top() + DOWN * 0.22 * s)
        return VGroup(body, scr, notch)

    def magnifier(self, s=1.0):
        ring = Circle(radius=0.75 * s, stroke_width=18 * s, color=GOLD)
        glass = Circle(radius=0.7 * s, stroke_width=0, fill_color=CYAN, fill_opacity=0.18)
        handle = RoundedRectangle(corner_radius=0.12 * s, width=0.3 * s, height=1.4 * s, stroke_width=0, fill_color=GOLD_D,
                                  fill_opacity=1).rotate(0.75).move_to([0.95 * s, -0.95 * s, 0])
        return VGroup(glass, ring, handle)

    def hook_layout(self):
        h1 = fitw(bold("SAME CAR.", CREAM, 1.25), 8.2).move_to([0, 6.15, 0])
        h2 = fitw(bold("7-YEAR LOAN:", CREAM, 0.95), 8.2).move_to([0, 4.85, 0])
        h3 = fitw(bold("R39 000 MORE.", GOLD, 1.35), 8.3).move_to([0, 3.6, 0])
        c = self.car(VIOLET, VIOLET_D, 1.05).move_to([0, 1.15, 0])
        gl = glow(c.get_center(), 3.2, GOLD, peak=0.22)
        road = RoundedRectangle(corner_radius=0.12, width=8.6, height=0.24, stroke_width=0, fill_color=PANEL, fill_opacity=1)
        road.move_to([0, c.get_bottom()[1] - 0.1, 0])
        yrs = VGroup(*[self.year_block(i + 1, CYAN if i < 5 else CORAL, 1.02, 0.85) for i in range(7)]).arrange(RIGHT, buff=0.12)
        yrs.move_to([0, -1.05, 0])
        sub = pill("5 YEARS → 7 YEARS  ·  R300 000 CAR", MINT, 7.4, 0.7).move_to([0, -2.25, 0])
        return h1, h2, h3, c, gl, road, yrs, sub

    def construct(self):
        random.seed(48)
        self.t = 0.0

        def ground(c1, c2):
            r = Rectangle(width=9.4, height=16.4, stroke_width=0)
            r.set_fill(color=[c2, c1], opacity=1)
            r.set_sheen_direction(UP)
            return r
        bg = ground(TEAL_T, TEAL_B).set_z_index(-20)
        self.add(bg)
        clock = ValueTracker(0)
        clock.add_updater(lambda m, dt: m.increment_value(dt))
        self.add(clock)
        blobs = VGroup()
        for i, (c, x, y, r) in enumerate([(GOLD, 3.0, 5.0, 2.8), (PINK, -3.2, 0.8, 3.0), (CYAN, 2.8, -5.0, 3.2),
                                          (VIOLET, -3.0, 6.8, 2.2)]):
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
        sky = VGroup()
        x = -4.6
        while x < 4.6:
            w = random.uniform(0.7, 1.3); h = random.uniform(0.9, 1.9)
            b = RoundedRectangle(corner_radius=0.08, width=w, height=h, stroke_width=0, fill_color=PANEL, fill_opacity=0.85)
            b.move_to([x + w / 2, -8.0 + h / 2 + 0.2, 0])
            sky.add(b)
            for wy in np.arange(-7.6, -8.0 + h, 0.42):
                for wx in (x + w * 0.3, x + w * 0.7):
                    if random.random() < 0.55:
                        sky.add(RoundedRectangle(corner_radius=0.03, width=0.16, height=0.18, stroke_width=0, fill_color=GOLD_L,
                                                 fill_opacity=0.7).move_to([wx, wy, 0]))
                        win = sky[-1]; win.k = random.random() * TAU
                        win.add_updater(lambda m: m.set_fill(opacity=0.45 + 0.35 * math.sin(clock.get_value() * 1.3 + m.k)))
            x += w + 0.08
        sky.set_z_index(-13)
        self.add(sky)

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

        def src(txt, y=-5.45):
            return fitw(label(txt, CREAM, 0.22), 8.3).set_opacity(0.75).move_to([0, y, 0])
        rnd = lambda v: f"{int(round(v)):,}".replace(",", " ")

        def start_hook(h1, h2, h3, c, gl, road, yrs, sub):
            self.bob(c, 0.035, 0.9)
            self.spin(c, clock, 3.0)
            gl.w0 = gl.width
            gl.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(clock.get_value() * 4))).move_to(c[3]))
            self.bob(h3, 0.06, 0.5)
            for k, y in enumerate(yrs):
                y.k = k; y.y0 = y.get_y()
                y.add_updater(lambda m: m.set_y(m.y0 + (0.09 if m.k >= 5 else 0.03) * math.sin(clock.get_value() * 3 + m.k * 0.7)))
            self.bob(sub, 0.03, 0.4)

        # ---------- HOOK: the full title frame at frame 0 ----------
        H = self.hook_layout()
        h1, h2, h3, c, gl, road, yrs, sub = H
        self.add(gl, road, c, yrs, h1, h2, h3, sub)
        start_hook(*H)
        self.W(0.3)
        self.P(Indicate(h1, scale_factor=1.06, color=GOLD_L), rt=0.55)
        self.at(wt("hook", "seven") - 0.1)
        self.P(Indicate(VGroup(yrs[5], yrs[6]), scale_factor=1.25, color=GOLD_L), rt=0.6)
        self.at(wt("hook", "39,000") - 0.1)
        self.P(Indicate(h3, scale_factor=1.12, color=GOLD_L), Flash(h3.get_right() + LEFT * 0.3, color=GOLD, line_length=0.4), rt=0.6)

        # ---------- TREND: nearly 9 in 10 financed cars signed for 6+ years ----------
        self.at("trend")
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(*H, rt=0.3)
        minis = VGroup(*[self.car(PANEL, PANEL, 0.36) for _ in range(10)]).arrange_in_grid(rows=5, cols=2, buff=(0.35, 0.55))
        minis.move_to([-2.35, 1.6, 0])
        self.P(sg, LaggedStart(*[FadeIn(m, shift=UP * 0.2) for m in minis], lag_ratio=0.08), rt=0.7)
        for m in minis:
            self.bob(m, 0.025, random.uniform(0.6, 1.0))
        cnt = ValueTracker(0)
        big = always_redraw(lambda: fitw(bold(f"{int(cnt.get_value())} IN 10", GOLD, 1.1), 3.9).move_to([2.35, 2.6, 0]))
        cap = VGroup(label("financed cars", CREAM, 0.34), label("signed for", CREAM, 0.34)).arrange(DOWN, buff=0.1).move_to([2.35, 1.1, 0])
        sixp = pill("6 YEARS +", CORAL, 3.0, 0.85).move_to([2.35, -0.2, 0])
        self.add(big)
        self.at(wt("trend", "nine") - 0.15)
        lit = []
        for i in range(9):
            lit.append(minis[i].animate.set_fill(GOLD if i % 2 == 0 else ORANGE, 1))
        self.P(LaggedStart(*lit, lag_ratio=0.12), cnt.animate.set_value(9), FadeIn(cap), rt=1.1)
        self.at(wt("trend", "six") - 0.15)
        s1 = src("89% of financed vehicles in 2025 (to Aug): 6+ years. Lightstone, Engineering News 29 Aug 2025")
        self.P(FadeIn(sixp, scale=1.4), FadeIn(s1), rt=0.4)
        self.bob(sixp, 0.05, 0.6)

        # ---------- SETUP: R300,000 car, prime 10.75%, no deposit ----------
        self.at("setup")
        old = Group(minis, big, cap, sixp, s1)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.25)
        car1 = self.car(CORAL, CORAL_D, 1.25).move_to([0, 2.1, 0])
        cg = glow(car1.get_center(), 3.0, CORAL, peak=0.18)
        self.P(sg, FadeIn(cg), FadeIn(car1, shift=RIGHT * 1.5), rt=0.4)
        self.spin(car1, clock, 1.5); self.bob(car1, 0.03, 0.8)
        t1 = self.tag("R300 000", GOLD, 3.8, 1.05)
        string = Line(ORIGIN, UP * 1.0, stroke_width=5, color=CREAM)
        hang = VGroup(string, t1)
        t1.next_to(string, DOWN, buff=0)
        hang.move_to([1.6, 5.0, 0])
        piv = string.get_top()
        hang.ph = 0.0
        self.at(wt("setup", "300,000") - 0.12)
        self.P(FadeIn(hang, shift=DOWN * 0.6), rt=0.35)
        hang.ang = 0.0
        def swing(m):
            a = 0.12 * math.sin(clock.get_value() * 2.4)
            m.rotate(a - m.ang, about_point=piv); m.ang = a
        hang.add_updater(swing)
        self.at(wt("setup", "prime") - 0.12)
        ring = Circle(radius=1.15, stroke_width=14, color=GOLD).move_to([-2.2, -1.1, 0])
        arc = Arc(radius=1.15, start_angle=PI / 2, angle=-TAU * 0.1075 * 3, stroke_width=14, color=CORAL).move_arc_center_to(ring.get_center())
        rt_ = VGroup(fitw(bold("10.75%", CREAM, 0.6), 1.65), label("PRIME", GOLD, 0.26)).arrange(DOWN, buff=0.08).move_to(ring)
        self.P(Create(ring), Create(arc), FadeIn(rt_, scale=1.3), rt=0.5)
        ring.add_updater(lambda m, dt: m.rotate(0.6 * dt))
        s2 = src("Prime 10.75%, repo 7.25%: SARB decision 19 Nov 2026 (SAnews); next decision 28 Jan 2027")
        self.P(FadeIn(s2), rt=0.2)
        self.at(wt("setup", "deposit") - 0.2)
        dep = pill("R0 DEPOSIT", MINT, 3.4, 0.9).move_to([2.0, -1.1, 0])
        self.P(FadeIn(dep, scale=1.5), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(dep, 0.04, 0.6)

        # ---------- FIVE: 5 years, about R6,485 a month ----------
        self.at("five")
        old = Group(car1, cg, hang, ring, arc, rt_, s2, dep)
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(old, rt=0.25)
        ex = src("Example: R300 000, no deposit, 10.75%, monthly. Interest only; fees and credit life add more.")
        rowA = VGroup(*[self.year_block(i + 1, CYAN) for i in range(5)]).arrange(RIGHT, buff=0.12)
        rowA.move_to([-3.9, 3.0, 0], aligned_edge=LEFT)
        lA = label("5 YEARS", CYAN, 0.36).move_to([-3.9, 4.0, 0], aligned_edge=LEFT)
        vA = ValueTracker(0)
        nA = always_redraw(lambda: bold("R" + rnd(vA.get_value()), CREAM, 0.95).move_to([-3.9, 1.6, 0], aligned_edge=LEFT))
        pmA = label("a month", CREAM, 0.3).move_to([-0.6, 1.5, 0], aligned_edge=LEFT)
        self.P(sg, FadeIn(lA), FadeIn(ex), rt=0.25)
        self.P(LaggedStart(*[FadeIn(b, shift=RIGHT * 0.5, scale=0.6) for b in rowA], lag_ratio=0.18), rt=0.9)
        self.bob(rowA, 0.03, 0.7)
        self.at(wt("five", "6,485") - 0.3)
        self.add(nA)
        self.P(vA.animate.set_value(6485), FadeIn(pmA), rt=0.9, rate_func=rate_functions.ease_out_cubic)

        # ---------- SEVEN: 7 years, about R5,097; almost R1,400 less a month ----------
        self.at("seven")
        rowB = VGroup(*[self.year_block(i + 1, CYAN if i < 5 else CORAL) for i in range(7)]).arrange(RIGHT, buff=0.12)
        rowB.move_to([-3.9, -0.5, 0], aligned_edge=LEFT)
        lB = label("7 YEARS", CORAL, 0.36).move_to([-3.9, 0.5, 0], aligned_edge=LEFT)
        vB = ValueTracker(6485)
        nB = always_redraw(lambda: bold("R" + rnd(vB.get_value()), CREAM, 0.95).move_to([-3.9, -1.9, 0], aligned_edge=LEFT))
        pmB = label("a month", CREAM, 0.3).move_to([-0.6, -2.0, 0], aligned_edge=LEFT)
        self.P(FadeIn(lB), LaggedStart(*[FadeIn(b, shift=RIGHT * 0.5, scale=0.6) for b in rowB], lag_ratio=0.1), rt=0.8)
        self.bob(rowB, 0.03, 0.8)
        self.at(wt("seven", "5,097") - 0.3)
        self.add(nB)
        self.P(vB.animate.set_value(5097), FadeIn(pmB), rt=0.9, rate_func=rate_functions.ease_in_out_cubic)
        self.at(wt("seven", "1,400") - 0.25)
        less = pill("ALMOST R1 400 LESS A MONTH", MINT, 7.4, 0.9).move_to([0, 5.4, 0])
        self.P(FadeIn(less, scale=1.4), Flash(less.get_center(), color=MINT, line_length=0.5, flash_radius=3.8), rt=0.45)
        self.bob(less, 0.05, 0.6)

        # ---------- CATCH: 24 more months; interest R89,000 -> R128,000 ----------
        self.at("catch")
        old = Group(rowA, lA, nA, pmA, rowB, lB, nB, pmB, less, ex)
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(old, rt=0.25)
        tiles = VGroup(*[RoundedRectangle(corner_radius=0.08, width=0.62, height=0.62, stroke_width=0, fill_color=CORAL, fill_opacity=1)
                         for _ in range(24)]).arrange_in_grid(rows=3, cols=8, buff=0.16).move_to([0, 4.05, 0])
        tl = bold("+24 MONTHS", CORAL, 0.8).move_to([0, 5.75, 0])
        self.P(sg, FadeIn(tl, scale=1.3), rt=0.25)
        self.at(wt("catch", "twenty-four") - 0.2)
        self.P(LaggedStart(*[FadeIn(t_, shift=DOWN * 1.2) for t_ in tiles], lag_ratio=0.04), rt=0.9)
        for k, t_ in enumerate(tiles):
            t_.k = k; t_.y0 = t_.get_y()
            t_.add_updater(lambda m: m.set_y(m.y0 + 0.05 * math.sin(clock.get_value() * 3 + m.k * 0.5)))
        # receipt printing out of a slot
        slot = RoundedRectangle(corner_radius=0.2, width=6.2, height=0.55, stroke_width=0, fill_color="#1B1240", fill_opacity=1).move_to([0, 1.6, 0])
        L = ValueTracker(0.3)
        paper = always_redraw(lambda: RoundedRectangle(corner_radius=0.12, width=5.6, height=L.get_value(), stroke_width=0, fill_color=CREAM,
                                                       fill_opacity=1).move_to(slot.get_center() + DOWN * 0.1, aligned_edge=UP))
        self.at(wt("catch", "interest") - 0.15)
        self.add(paper)
        self.add_foreground_mobjects(slot)
        self.P(FadeIn(slot), L.animate.set_value(2.1), rt=0.5)
        hd = bold("INTEREST PAID", VIOLET_D, 0.42).move_to([0, 0.95, 0])
        i5 = VGroup(label("5 YEARS", NAVY, 0.32), bold("R89 123", CYAN_D, 0.55)).arrange(RIGHT, buff=0.9).move_to([0, 0.15, 0])
        self.P(FadeIn(hd), rt=0.2)
        self.at(wt("catch", "89,000") - 0.2)
        self.P(FadeIn(i5, shift=DOWN * 0.15), rt=0.3)
        self.at(wt("catch", "128,000") - 0.35)
        dash = DashedLine([-2.6, -0.35, 0], [2.6, -0.35, 0], stroke_width=4, color="#B9B2CF")
        i7 = VGroup(label("7 YEARS", NAVY, 0.32), bold("R128 180", CORAL_D, 0.7)).arrange(RIGHT, buff=0.7).move_to([0, -1.05, 0])
        self.P(L.animate.set_value(3.6), FadeIn(dash), rt=0.35)
        self.P(FadeIn(i7, shift=DOWN * 0.2, scale=1.2), rt=0.35)
        s3 = src("Interest at 10.75%, no deposit: 60 months R89 123; 84 months R128 180 (calc). Illustration.")
        self.P(FadeIn(s3), Indicate(i7[1], scale_factor=1.15, color=CORAL), rt=0.5)

        # ---------- TOTAL: about R39,000 more, for exactly the same car ----------
        self.at("total")
        self.remove_foreground_mobjects(slot)
        old = Group(tiles, tl, slot, paper, hd, i5, dash, i7, s3)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.25)
        cA = self.car(GOLD, GOLD_D, 0.78).move_to([-2.2, 2.0, 0])
        cB = self.car(GOLD, GOLD_D, 0.78).move_to([2.2, 2.0, 0])
        same = pill("SAME CAR", CREAM, 3.0, 0.7).move_to([0, 4.1, 0])
        tA = VGroup(label("5 YEARS: TOTAL", CREAM, 0.28), bold("R389 123", CYAN, 0.62)).arrange(DOWN, buff=0.1).move_to([-2.2, 0.2, 0])
        tB = VGroup(label("7 YEARS: TOTAL", CREAM, 0.28), bold("R428 180", CORAL, 0.62)).arrange(DOWN, buff=0.1).move_to([2.2, 0.2, 0])
        self.P(sg, FadeIn(cA, shift=UP * 0.3), FadeIn(cB, shift=UP * 0.3), FadeIn(same, scale=1.2), FadeIn(tA), FadeIn(tB), rt=0.4)
        self.spin(cA, clock, 2.5); self.spin(cB, clock, 2.5)
        self.bob(cA, 0.03, 0.9); self.bob(cB, 0.03, 0.9); self.bob(same, 0.03, 0.5)
        self.at(wt("total", "39,000") - 0.25)
        stamp = VGroup(RoundedRectangle(corner_radius=0.3, width=6.6, height=1.5, stroke_width=0, fill_color=CORAL, fill_opacity=1),
                       bold("+R39 000", CREAM, 1.0))
        stamp[1].move_to(stamp[0])
        stamp.move_to([0, 5.7, 0]).rotate(-0.06)
        self.P(FadeIn(stamp, scale=2.0), rt=0.3, rate_func=rate_functions.ease_in_quad)
        self.P(Flash(stamp.get_center(), color=GOLD, line_length=0.6, flash_radius=3.6), Wiggle(stamp, scale_value=1.05), rt=0.5)
        self.bob(stamp, 0.04, 0.6)
        s4 = src("R428 180 − R389 123 = R39 057 more, for the same R300 000 car (calc). Illustration.")
        self.P(FadeIn(s4), rt=0.2)

        # ---------- RULE: compare the total, not just the instalment ----------
        self.at("rule")
        old = Group(cA, cB, same, tA, tB, stamp, s4)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(old, rt=0.25)
        doc = RoundedRectangle(corner_radius=0.3, width=7.0, height=5.4, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([0, 2.6, 0])
        dh = bold("FINANCE QUOTE", VIOLET_D, 0.48).move_to(doc.get_top() + DOWN * 0.6)
        r1 = VGroup(label("Instalment", NAVY, 0.32), bold("R5 097", NAVY, 0.48)).arrange(RIGHT, buff=2.2).move_to([0, 3.2, 0])
        r2 = VGroup(label("Term", NAVY, 0.32), bold("84 months", NAVY, 0.48)).arrange(RIGHT, buff=2.2).move_to([0, 2.3, 0])
        r3 = VGroup(label("Total you pay", NAVY, 0.36), bold("R428 180", CORAL_D, 0.62)).arrange(RIGHT, buff=1.3).move_to([0, 1.2, 0])
        for r in (r1, r2):
            r[1].align_to(r3[1], RIGHT); r[0].align_to(r3[0], LEFT)
        self.P(sg, FadeIn(doc, shift=UP * 0.4), FadeIn(dh), FadeIn(r1), FadeIn(r2), FadeIn(r3), rt=0.4)
        self.bob(VGroup(doc, dh, r1, r2, r3), 0.03, 0.4)
        hlw = ValueTracker(0.01)
        hl = always_redraw(lambda: RoundedRectangle(corner_radius=0.1, width=max(0.02, hlw.get_value()), height=0.8, stroke_width=0,
                                                    fill_color=GOLD, fill_opacity=0.55).move_to([-3.2, r3.get_y(), 0], aligned_edge=LEFT))
        hl.set_z_index(-1)
        self.at(wt("rule", "total") - 0.2)
        self.add(hl)
        self.P(hlw.animate.set_value(6.4), r1.animate.set_opacity(0.45), rt=0.55)
        mg = self.magnifier(0.75).move_to([3.0, -0.45, 0])
        self.P(FadeIn(mg, scale=0.6), rt=0.3)
        mg.base = mg.get_center()
        mg.add_updater(lambda m: m.move_to(m.base + np.array([0.3 * math.sin(clock.get_value() * 1.8), 0.08 * math.cos(clock.get_value() * 2.3), 0])))
        cmp_ = pill("COMPARE THE TOTAL", GOLD, 6.0, 0.95).move_to([0, -1.2, 0])
        self.at(wt("rule", "not") - 0.2)
        nj = label("not just the instalment", CREAM, 0.36).move_to([0, -2.2, 0])
        self.P(FadeIn(cmp_, scale=1.3), FadeIn(nj, shift=UP * 0.2), rt=0.35)
        self.bob(cmp_, 0.04, 0.6)

        # ---------- GUIDE: the full car finance guide on the channel ----------
        self.at("guide")
        mg.clear_updaters()
        old = Group(doc, dh, r1, r2, r3, hl, mg, cmp_, nj)
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(old, rt=0.2)
        ph = self.phone(0.8).move_to([0, 2.6, 0])
        thumb = RoundedRectangle(corner_radius=0.18, width=2.5, height=1.5, stroke_width=0, fill_color=MAG_T, fill_opacity=1).move_to(ph.get_center() + UP * 1.2)
        mc = self.car(CORAL, CORAL_D, 0.32).move_to(thumb.get_center() + DOWN * 0.15)
        play = Triangle(stroke_width=0, fill_color=CREAM, fill_opacity=1).rotate(-PI / 2).scale(0.22).move_to(thumb.get_center() + UP * 0.35 + RIGHT * 0.8)
        tl1 = bold("CAR FINANCE", VIOLET_D, 0.36).move_to(ph.get_center() + DOWN * 0.1)
        tl2 = label("Full guide", NAVY, 0.26).move_to(ph.get_center() + DOWN * 0.6)
        bars = VGroup(*[RoundedRectangle(corner_radius=0.04, width=w, height=0.12, stroke_width=0, fill_color="#B9B2CF", fill_opacity=1)
                        .move_to(ph.get_center() + DOWN * (1.15 + 0.35 * i)) for i, w in enumerate([2.2, 1.7, 2.0])])
        pg = glow(ph.get_center(), 3.3, GOLD, peak=0.22)
        gp = pill("FULL GUIDE ON THE CHANNEL", GOLD, 7.0, 0.9).move_to([0, -1.75, 0])
        disc = fitw(label("General information, not financial advice", CREAM, 0.26), 7.6).set_opacity(0.8).move_to([0, -5.45, 0])
        self.P(sg, FadeIn(pg), FadeIn(Group(ph, thumb, mc, play, tl1, tl2, bars), shift=UP * 0.5), FadeIn(gp, scale=1.2), FadeIn(disc), rt=0.35)
        self.spin(mc, clock, 3)
        play.add_updater(lambda m: m.set_opacity(0.6 + 0.4 * math.sin(clock.get_value() * 6)))
        self.bob(gp, 0.04, 0.6)
        ph_all = VGroup(ph, thumb, tl1, tl2, bars)
        self.bob(ph_all, 0.04, 0.45)

        # ---------- LOOP: rebuild the title frame ----------
        self.at("loop")
        old = Group(pg, ph, thumb, mc, play, tl1, tl2, bars, gp, disc)
        H = self.hook_layout()
        h1, h2, h3, c, gl, road, yrs, sub = H
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(c, shift=UP * 0.4), FadeIn(gl), FadeIn(road),
               FadeIn(yrs, shift=UP * 0.2), FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2), FadeIn(h3, scale=0.8), FadeIn(sub, shift=UP * 0.2), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        start_hook(*H)
        self.at(END - 0.02)
