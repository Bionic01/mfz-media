"""Short 042: same R50,000 loan over 5 years, about R375 a month more with a bad credit record (15% example vs the NCA
reg 42 cap for unsecured credit, repo 7.25% + 21% = 28.25%). Built from main15 (credit score). Bright flat look, no brands named.
"""
import os, json, math, random
from manim import *
from manim.utils.exceptions import EndSceneEarlyException

PREVIEW = os.environ.get("PREVIEW") == "1"
config.pixel_width = 1080 if PREVIEW else 2160
config.pixel_height = 1920 if PREVIEW else 3840
config.frame_rate = 30 if PREVIEW else 60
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


class MFZ_CREDIT(Scene):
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
    def cal_page(self, s=1.0, top=CORAL):
        cal = RoundedRectangle(corner_radius=0.3 * s, width=2.4 * s, height=2.3 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        bar = RoundedRectangle(corner_radius=0.3 * s, width=2.4 * s, height=0.65 * s, stroke_width=0, fill_color=top,
                               fill_opacity=1).align_to(cal, UP)
        rings = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=0.14 * s, height=0.42 * s, stroke_width=0,
                                          fill_color=NAVY, fill_opacity=1).move_to(bar.get_top() + RIGHT * x * s)
                         for x in (-0.6, 0.6)])
        return VGroup(cal, bar, rings)

    def report(self, s=1.0, gcol=CORAL, needle=0.2, tag=None, tagcol=CORAL):
        """A credit report card: cream sheet, header bar, score gauge (needle 0 = low, 1 = high), text lines."""
        sheet = RoundedRectangle(corner_radius=0.3 * s, width=3.4 * s, height=4.3 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        bar = RoundedRectangle(corner_radius=0.3 * s, width=3.4 * s, height=0.7 * s, stroke_width=0, fill_color=VIOLET,
                               fill_opacity=1).align_to(sheet, UP)
        ht = fitw(bold("CREDIT REPORT", CREAM, 0.36 * s), 3.0 * s).move_to(bar)
        c = sheet.get_center() + UP * 0.2 * s
        segs = VGroup(*[Arc(radius=1.05 * s, start_angle=PI - i * PI / 3, angle=-PI / 3 + 0.04, stroke_width=26 * s, color=col).move_arc_center_to(c)
                        for i, col in enumerate((CORAL, GOLD, MINT))])
        ang = PI - needle * PI
        nd = Line(c, c + 0.85 * s * np.array([math.cos(ang), math.sin(ang), 0]), stroke_width=12 * s, color=NAVY)
        hub = Dot(c, radius=0.12 * s, color=NAVY)
        lines = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=w * s, height=0.14 * s, stroke_width=0, fill_color="#C9C3E0",
                                          fill_opacity=1).move_to(sheet.get_center() + DOWN * (0.65 + 0.35 * i) * s + LEFT * (2.6 - w) * s / 2)
                         for i, w in enumerate((2.6, 2.1, 2.4, 1.6))])
        g = VGroup(sheet, bar, ht, segs, nd, hub, lines)
        g.c, g.nd, g.s = c, nd, s
        if tag:
            t = pill(tag, tagcol, 2.8 * s, 0.6 * s, CREAM).rotate(0.12).move_to(sheet.get_center() + DOWN * 1.2 * s + RIGHT * 0.5 * s)
            g.add(t)
        return g

    def bag(self, s=1.0, txt="R50 000"):
        body = RoundedRectangle(corner_radius=1.0 * s, width=2.9 * s, height=2.6 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1)
        neck = RoundedRectangle(corner_radius=0.2 * s, width=1.2 * s, height=0.5 * s, stroke_width=0, fill_color=GOLD_D,
                                fill_opacity=1).move_to(body.get_top() + DOWN * 0.05 * s)
        tie = Polygon([-0.7 * s, 0, 0], [0, -0.35 * s, 0], [0.7 * s, 0, 0], [0, 0.35 * s, 0], stroke_width=0, fill_color=GOLD_L,
                      fill_opacity=1).move_to(neck.get_top() + UP * 0.25 * s)
        shine = Ellipse(width=0.5 * s, height=1.2 * s, stroke_width=0, fill_color=GOLD_L, fill_opacity=0.6).move_to(body.get_center() + LEFT * 0.85 * s + UP * 0.2 * s)
        t = fitw(bold(txt, NAVY, 0.7 * s), 2.4 * s).move_to(body.get_center() + DOWN * 0.15 * s)
        return VGroup(body, neck, tie, shine, t)

    def person(self, col=CYAN, s=1.0):
        head = Circle(radius=0.55 * s, stroke_width=0, fill_color="#F2B48C", fill_opacity=1)
        hair = Sector(radius=0.58 * s, angle=PI, start_angle=0, stroke_width=0, fill_color="#2A1B4A", fill_opacity=1).shift(UP * 0.08 * s)
        body = RoundedRectangle(corner_radius=0.6 * s, width=2.0 * s, height=1.9 * s, stroke_width=0, fill_color=col,
                                fill_opacity=1).next_to(head, DOWN, buff=0.1 * s)
        tie = Polygon([0, 0, 0], [-0.15 * s, -0.5 * s, 0], [0, -0.75 * s, 0], [0.15 * s, -0.5 * s, 0], stroke_width=0,
                      fill_color=GOLD, fill_opacity=1).move_to(body.get_top() + DOWN * 0.45 * s)
        return VGroup(body, tie, head, hair)

    def hook_layout(self):
        good = self.report(0.8, needle=0.85, tag="CLEAN", tagcol=MINT_D).move_to([-1.95, 3.9, 0]).rotate(0.06)
        badr = self.report(0.8, needle=0.12, tag="BAD", tagcol=CORAL_D).move_to([1.95, 3.9, 0]).rotate(-0.06)
        gg = glow(good.get_center(), 2.5, MINT, peak=0.3)
        bgw = glow(badr.get_center(), 2.5, CORAL, peak=0.32)
        hero = VGroup(gg, good, bgw, badr)
        l2 = fitw(bold("SAME R50 000 LOAN", CREAM, 0.8), 7.8).move_to([0, 0.75, 0])
        l1 = fitw(bold("+R375 A MONTH", GOLD, 1.6), 7.9).move_to([0, -0.75, 0])
        sub = pill("JUST FOR A BAD CREDIT RECORD", CORAL, 7.6, 0.95, CREAM).move_to([0, -2.3, 0])
        return hero, l1, l2, sub

    def construct(self):
        random.seed(42)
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
        for i, (c, x, y, r) in enumerate([(CORAL, 3.0, 5.0, 3.2), (VIOLET, -3.2, -0.5, 3.0), (CYAN, 2.6, -5.5, 3.4),
                                          (GOLD, -3.0, 6.5, 2.2)]):
            b = glow([x, y, 0], r, c, layers=14, peak=0.16)
            b.base = np.array([x, y, 0.0]); b.k = i
            b.add_updater(lambda m: m.move_to(m.base + np.array([0.9 * math.sin(clock.get_value() * 0.35 + m.k * 1.7),
                                                                   0.7 * math.cos(clock.get_value() * 0.28 + m.k), 0])))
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
        brand = VGroup(zero, bold("MONEY FROM ZERO", CREAM, 0.42)).arrange(RIGHT, buff=0.2).move_to([0, 7.15, 0])
        self.add(brand)
        self.bob(brand, amp=0.03, freq=0.3)

        # ---------- HOOK: full title frame at frame 0 ----------
        hero, l1, l2, sub = self.hook_layout()
        self.add(hero, l1, l2, sub)
        self.bob(hero[:2], 0.08, 0.5, rot=0.01); self.bob(hero[2:], 0.1, 0.65, rot=0.02)
        self.bob(l1, 0.05, 0.5); self.bob(sub, 0.04, 0.4)
        self.W(0.25)
        self.P(Indicate(l1, scale_factor=1.1, color=GOLD_L), rt=0.6)
        self.at(wt("hook", "every") - 0.1)
        self.P(Wiggle(hero[3], scale_value=1.08), Indicate(sub, scale_factor=1.06), rt=0.6)

        # ---------- LOAN: R50,000 over five years (60 months ring) ----------
        self.at("loan")
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(hero, l1, l2, sub, rt=0.3)
        bg_ = self.bag(1.25).move_to([0, 2.4, 0])
        bgl = glow(bg_.get_center(), 3.0, GOLD, peak=0.3)
        self.P(sg, FadeIn(bgl), FadeIn(bg_, scale=0.6, shift=DOWN * 0.3), rt=0.4)
        self.bob(bg_, 0.06, 0.55, rot=0.02)
        dots = VGroup(*[Dot(radius=0.11, color=CREAM).set_opacity(0.3).move_to(bg_.get_center() + 3.1 * np.array([math.sin(TAU * i / 60), math.cos(TAU * i / 60), 0]))
                        for i in range(60)])
        self.add(dots)
        self.at(wt("loan", "five") - 0.2)
        self.P(LaggedStart(*[d.animate.set_color(GOLD).set_opacity(1).scale(1.3) for d in dots], lag_ratio=0.03), rt=1.0)
        yp = pill("5 YEARS = 60 MONTHLY PAYMENTS", CYAN, 7.6, 0.85).move_to([0, -1.75, 0])
        self.P(FadeIn(yp, shift=UP * 0.3), rt=0.3)
        self.bob(yp, 0.03, 0.5)
        dots.add_updater(lambda m, dt: m.rotate(0.12 * dt, about_point=bg_.get_center()))

        # ---------- GOOD / BAD: two records, two rates, two instalments ----------
        self.at("good")
        dots.clear_updaters()
        old = Group(bg_, bgl, dots, yp)
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(old, rt=0.25)
        gr = self.report(0.72, needle=0.85, tag="CLEAN", tagcol=MINT_D).move_to([-2.05, 4.55, 0])
        ggl = glow(gr.get_center(), 2.2, MINT, peak=0.3)
        self.P(sg, FadeIn(ggl), FadeIn(gr, shift=DOWN * 0.4), rt=0.35)
        self.bob(gr, 0.05, 0.55, rot=0.015)
        r15 = bold("15%", MINT, 1.0).move_to([-2.05, 1.65, 0])
        ex = label("example rate", CREAM, 0.26).set_opacity(0.8).next_to(r15, DOWN, buff=0.1)
        self.at(wt("good", "15") - 0.15)
        self.P(FadeIn(r15, scale=1.6), FadeIn(ex), rt=0.35)
        self.bob(VGroup(r15, ex), 0.04, 0.7)
        base_y = -3.1
        sc = 1564.34 / 3.0
        axis = RoundedRectangle(corner_radius=0.05, width=7.6, height=0.1, stroke_width=0, fill_color=CREAM,
                                fill_opacity=0.6).move_to([0, base_y, 0])
        tg = ValueTracker(0.01)
        bar_g = always_redraw(lambda: RoundedRectangle(corner_radius=0.25, width=2.6, height=max(0.3, tg.get_value() / sc), stroke_width=0,
                                                       fill_color=MINT, fill_opacity=1).move_to([-2.05, base_y + max(0.3, tg.get_value() / sc) / 2 + 0.05, 0]))
        cg = always_redraw(lambda: bold(f"R{int(round(tg.get_value())):,}".replace(",", " "), MINT, 0.62).next_to(bar_g, UP, buff=0.15))
        self.at(wt("good", "about") - 0.1)
        self.add(bar_g, cg); self.P(FadeIn(axis), rt=0.2)
        pm1 = label("a month", CREAM, 0.28).set_opacity(0.85).move_to([-2.05, base_y - 0.35, 0])
        self.P(tg.animate.set_value(1190), FadeIn(pm1), rt=1.0, rate_func=smooth)

        self.at("bad")
        br = self.report(0.72, needle=0.12, tag="BAD", tagcol=CORAL_D).move_to([2.05, 4.55, 0])
        bgl2 = glow(br.get_center(), 2.2, CORAL, peak=0.34)
        self.P(FadeIn(bgl2), FadeIn(br, shift=DOWN * 0.4), rt=0.35)
        self.bob(br, 0.05, 0.6, rot=0.02)
        self.at(wt("bad", "legal") - 0.1)
        lm = pill("LEGAL MAXIMUM", CORAL, 3.4, 0.6, CREAM).move_to([2.05, 2.55, 0])
        self.P(FadeIn(lm, scale=1.3), rt=0.3)
        r28 = bold("28.25%", CORAL, 0.9).move_to([2.05, 1.65, 0])
        rr = label("repo 7.25% + 21%", CREAM, 0.26).set_opacity(0.85).next_to(r28, DOWN, buff=0.1)
        self.at(wt("bad", "28.25") - 0.15)
        self.P(FadeIn(r28, scale=1.6), FadeIn(rr), rt=0.35)
        self.bob(VGroup(r28, rr, lm), 0.04, 0.65)
        tb = ValueTracker(0.01)
        bar_b = always_redraw(lambda: RoundedRectangle(corner_radius=0.25, width=2.6, height=max(0.3, tb.get_value() / sc), stroke_width=0,
                                                       fill_color=CORAL, fill_opacity=1).move_to([2.05, base_y + max(0.3, tb.get_value() / sc) / 2 + 0.05, 0]))
        cb = always_redraw(lambda: bold(f"R{int(round(tb.get_value())):,}".replace(",", " "), CORAL, 0.62).next_to(bar_b, UP, buff=0.15))
        pm2 = label("a month", CREAM, 0.28).set_opacity(0.85).move_to([2.05, base_y - 0.35, 0])
        self.at(wt("bad", "about") - 0.1)
        self.add(bar_b, cb)
        self.P(tb.animate.set_value(1565), FadeIn(pm2), rt=1.0, rate_func=smooth)
        src = label("NCA reg 42: unsecured credit, repo + 21%. Example: interest only", CREAM, 0.22).set_opacity(0.75)
        fitw(src, 8.3).move_to([0, -6.35, 0])
        self.P(FadeIn(src), Indicate(cb, scale_factor=1.15, color=GOLD), rt=0.4)
        for m in (bar_g, bar_b, cg, cb):
            m.clear_updaters()

        # ---------- DIFF: R375 a month, R22,500 over five years ----------
        self.at("diff")
        old = Group(gr, ggl, r15, ex, axis, bar_g, cg, pm1, br, bgl2, lm, r28, rr, bar_b, cb, pm2, src)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(old, rt=0.25)
        big = bold("+R375", GOLD, 2.2).move_to([0, 4.9, 0])
        bgg = glow(big.get_center(), 3.0, GOLD, peak=0.3)
        em = fitw(bold("EVERY MONTH", CREAM, 0.7), 6).move_to([0, 3.35, 0])
        self.P(sg, FadeIn(bgg), FadeIn(big, scale=1.5), FadeIn(em, shift=UP * 0.2), rt=0.4)
        self.bob(VGroup(big, em), 0.05, 0.5)
        pile = VGroup()
        self.add(pile)
        tot = ValueTracker(0)
        tl = always_redraw(lambda: bold(f"R{int(round(tot.get_value())):,}".replace(",", " "), GOLD_L, 1.2).move_to([0, -1.75, 0]))
        fy = fitw(label("over five years, about", CREAM, 0.34), 7).set_opacity(0.9).move_to([0, -0.75, 0])
        self.at(wt("diff", "over") - 0.15)
        self.add(tl); self.P(FadeIn(fy), rt=0.25)
        cols = [-2.6, -1.3, 0, 1.3, 2.6]
        coins = VGroup(*[coin_disc(0.5).move_to([cols[i % 5], 0.9 + 0.17 * (i // 5), 0]) for i in range(30)])
        self.P(tot.animate.set_value(22500), LaggedStart(*[FadeIn(c, shift=DOWN * 1.5) for c in coins], lag_ratio=0.08),
               rt=1.6, rate_func=smooth)
        tl.clear_updaters()
        self.bob(coins, 0.03, 0.6)
        self.P(Indicate(tl, scale_factor=1.12, color=GOLD), rt=0.4)

        # ---------- WHY: lenders read your record to price the risk ----------
        self.at("why")
        old = Group(big, bgg, em, tl, fy, coins)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.25)
        desk = RoundedRectangle(corner_radius=0.2, width=7.4, height=0.45, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).move_to([0, 1.0, 0])
        lender = self.person(CYAN, 1.1).move_to([-2.2, 2.8, 0])
        lab = label("lender", CREAM, 0.3).set_opacity(0.85).move_to([-2.2, 0.35, 0])
        rep = self.report(0.6, needle=0.5).move_to([1.6, 3.4, 0])
        rg = glow(rep.get_center(), 1.9, VIOLET, peak=0.3)
        self.P(sg, FadeIn(desk), FadeIn(lender, shift=UP * 0.3), FadeIn(lab), FadeIn(rg), FadeIn(rep, shift=LEFT * 0.4), rt=0.35)
        self.bob(lender, 0.04, 0.5)
        self.bob(rep, 0.04, 0.6, rot=0.02)
        mag = VGroup(Circle(radius=0.6, stroke_width=18, color=GOLD, fill_color=CREAM, fill_opacity=0.15),
                     Line([0.42, -0.42, 0], [1.0, -1.0, 0], stroke_width=24, color=GOLD))
        mag.add_updater(lambda m: m.move_to([1.6 + 0.6 * math.sin(clock.get_value() * 1.5), 3.5 + 0.5 * math.cos(clock.get_value() * 1.9), 0]))
        self.at(wt("why", "read") - 0.15)
        self.add(mag); self.P(FadeIn(mag, scale=0.5), rt=0.25)
        rk = fitw(bold("HOW RISKY ARE YOU?", GOLD, 0.8), 7.6).move_to([0, 6.0, 0])
        meter = VGroup(*[RoundedRectangle(corner_radius=0.15, width=2.3, height=0.6, stroke_width=0, fill_color=c, fill_opacity=1).move_to([x, -1.0, 0])
                         for c, x in ((MINT, -2.5), (GOLD, 0), (CORAL, 2.5))])
        ml = VGroup(*[label(t, NAVY, 0.26).move_to(meter[i]) for i, t in enumerate(("low risk", "medium", "high risk"))])
        ptr = Triangle(fill_color=CREAM, fill_opacity=1, stroke_width=0).scale(0.28).rotate(PI)
        ptr.add_updater(lambda m: m.move_to([2.5 * math.sin(clock.get_value() * 1.2), -0.4, 0]))
        rate_l = always_redraw(lambda: bold(f"{15 + 13.25 * (0.5 + 0.5 * math.sin(clock.get_value() * 1.2)):.1f}%", CREAM, 0.8).move_to([0, -2.1, 0]))
        self.at(wt("why", "decide") - 0.15)
        self.add(ptr, rate_l)
        self.P(FadeIn(rk, shift=DOWN * 0.3), FadeIn(meter), FadeIn(ml), rt=0.3)
        rlab = label("your rate", CREAM, 0.26).set_opacity(0.8).move_to([0, -2.85, 0])
        self.P(FadeIn(rlab), rt=0.2)

        # ---------- FREE: check yours free, one report a year from every bureau ----------
        self.at("free")
        mag.clear_updaters(); ptr.clear_updaters(); rate_l.clear_updaters()
        old = Group(desk, lender, lab, rep, rg, mag, rk, meter, ml, ptr, rate_l, rlab)
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(old, rt=0.25)
        ph = RoundedRectangle(corner_radius=0.45, width=3.7, height=6.4, stroke_width=0, fill_color="#1C1450", fill_opacity=1)
        scr = RoundedRectangle(corner_radius=0.3, width=3.3, height=5.8, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1)
        rp = self.report(0.82, needle=0.7).move_to(scr.get_center() + UP * 0.3)
        phone = VGroup(ph, scr, rp).move_to([-1.85, 2.4, 0])
        pg = glow(phone.get_center(), 3.0, MINT, peak=0.28)
        self.P(sg, FadeIn(pg), FadeIn(phone, shift=UP * 0.5), rt=0.35)
        self.bob(phone, 0.04, 0.5, rot=0.01)
        stamp = VGroup(RoundedRectangle(corner_radius=0.2, width=2.5, height=1.1, stroke_width=12, color=MINT, fill_color=MINT, fill_opacity=0.2),
                       bold("FREE", MINT, 0.75)).rotate(0.25).move_to([-1.4, 1.0, 0])
        self.at(wt("free", "free") - 0.15)
        self.P(FadeIn(stamp, scale=2.2), rt=0.3)
        self.bob(stamp, 0.03, 0.9, rot=0.03)
        cp = self.cal_page(1.2, GOLD).move_to([2.35, 3.6, 0])
        cn = bold("1", NAVY, 0.95).move_to(cp[0].get_center() + DOWN * 0.25)
        cl = label("free report a year", CREAM, 0.28).next_to(cp, DOWN, buff=0.15)
        self.at(wt("free", "every") - 0.1)
        bur = VGroup()
        for i, c in enumerate((CYAN, PINK, ORANGE)):
            b = bank(c, 0.42).move_to([1.4 + 0.95 * i, 0.1, 0])
            bur.add(b)
        bl = fitw(label("every credit bureau", CREAM, 0.28), 3.6).move_to([2.35, -0.9, 0])
        self.P(LaggedStart(*[FadeIn(b, shift=UP * 0.4) for b in bur], lag_ratio=0.25), FadeIn(bl), rt=0.5)
        self.bob(bur, 0.04, 0.7)
        self.at(wt("free", "one") - 0.15)
        self.P(FadeIn(VGroup(cp, cn), scale=0.5), FadeIn(cl), rt=0.3)
        self.bob(VGroup(cp, cn, cl), 0.05, 0.6, rot=0.02)
        law = fitw(label("National Credit Act: free every 12 months", CREAM, 0.26), 8.0).set_opacity(0.8).move_to([0, -2.4, 0])
        self.P(FadeIn(law), rt=0.25)

        # ---------- GUIDE: check it, fix it, full guide ----------
        self.at("guide")
        old = Group(phone, pg, stamp, cp, cn, cl, bur, bl, law)
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(old, rt=0.2)
        rr2 = self.report(1.0, needle=0.15).move_to([0, 2.2, 0])
        rg2 = glow(rr2.get_center(), 2.8, GOLD, peak=0.3)
        ck = pill("CHECK IT", CYAN, 3.4, 0.85).move_to([-1.95, -1.0, 0])
        fx = pill("FIX IT", MINT, 3.4, 0.85).move_to([1.95, -1.0, 0])
        self.P(sg, FadeIn(rg2), FadeIn(rr2, scale=0.7), FadeIn(ck, shift=UP * 0.3), rt=0.3)
        self.bob(rr2, 0.05, 0.55, rot=0.015)
        self.at(wt("guide", "fix") - 0.15)
        self.P(FadeIn(fx, shift=UP * 0.3), Rotate(rr2.nd, angle=-0.65 * PI, about_point=rr2[5].get_center()), rt=0.6)
        self.at(wt("guide", "full") - 0.15)
        gp = pill("FULL GUIDE ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 5.6, 0])
        exn = label("Example: interest only, no fees", CREAM, 0.26).set_opacity(0.8).move_to([0, -2.3, 0])
        disc = label("General information, not financial advice", CREAM, 0.26).set_opacity(0.8).move_to([0, -2.75, 0])
        self.P(FadeIn(gp, scale=1.3), FadeIn(exn), FadeIn(disc), rt=0.3)
        self.bob(gp, 0.04, 0.6); self.bob(VGroup(ck, fx), 0.03, 0.7)

        # ---------- LOOP: rebuild the title frame ----------
        self.at("loop")
        old = Group(rr2, rg2, ck, fx, gp, exn, disc)
        hero, l1, l2, sub = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(hero, shift=DOWN * 0.4),
               FadeIn(l1, scale=0.8), FadeIn(l2, shift=UP * 0.3), FadeIn(sub, shift=UP * 0.2), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        self.bob(hero[:2], 0.08, 0.5, rot=0.01); self.bob(hero[2:], 0.1, 0.65, rot=0.02)
        self.bob(l1, 0.05, 0.5); self.bob(sub, 0.04, 0.4)
        self.at(END - 0.02)
