"""Short 044: same R20,000 loan, 3 years R29,879 vs 5 years R37,544 at the NCA reg 42 cap for unsecured credit
(repo 7.25% + 21% = 28.25%), interest only. Built from main18 (African Bank story, the worked example). Bright flat look; no brand named, no logo.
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


class MFZ_LOANTERM(Scene):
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
    def brick(self, col=MINT, dark=MINT_D, s=1.0):
        """A stylised bundle of notes seen from the side (never a real banknote)."""
        b = RoundedRectangle(corner_radius=0.08 * s, width=2.2 * s, height=0.34 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        band = RoundedRectangle(corner_radius=0.04 * s, width=0.5 * s, height=0.36 * s, stroke_width=0, fill_color=CREAM,
                                fill_opacity=0.9)
        edge = RoundedRectangle(corner_radius=0.04 * s, width=2.1 * s, height=0.07 * s, stroke_width=0, fill_color=dark,
                                fill_opacity=1).move_to(b.get_bottom() + UP * 0.06 * s)
        return VGroup(b, edge, band)

    def tower(self, n, col=MINT, dark=MINT_D, s=1.0):
        return VGroup(*[self.brick(col, dark, s).shift(UP * i * 0.36 * s + RIGHT * 0.04 * s * ((-1) ** i)) for i in range(n)])

    def contract(self, s=1.0):
        board = RoundedRectangle(corner_radius=0.3 * s, width=4.2 * s, height=5.2 * s, stroke_width=0, fill_color="#8A5A2B", fill_opacity=1)
        sheet = RoundedRectangle(corner_radius=0.18 * s, width=3.6 * s, height=4.5 * s, stroke_width=0, fill_color=CREAM,
                                 fill_opacity=1).move_to(board.get_center() + DOWN * 0.15 * s)
        clip = RoundedRectangle(corner_radius=0.12 * s, width=1.6 * s, height=0.5 * s, stroke_width=0, fill_color="#C9CCD6",
                                fill_opacity=1).move_to(board.get_top() + DOWN * 0.1 * s)
        head = fitw(bold("LOAN AGREEMENT", VIOLET_D, 0.36 * s), 3.2 * s).move_to(sheet.get_top() + DOWN * 0.55 * s)
        rows = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=w * s, height=0.13 * s, stroke_width=0, fill_color="#C9C3E0",
                                         fill_opacity=1).move_to(sheet.get_center() + UP * (0.55 - 0.38 * i) * s + LEFT * (2.9 - w) * s / 2)
                        for i, w in enumerate((2.9, 2.2, 2.6, 1.8, 2.4))])
        line = Line(sheet.get_bottom() + UP * 0.6 * s + LEFT * 1.3 * s, sheet.get_bottom() + UP * 0.6 * s + RIGHT * 0.3 * s,
                    stroke_width=5 * s, color=NAVY)
        g = VGroup(board, sheet, clip, head, rows, line)
        g.sheet = sheet; g.line = line
        return g

    def pen(self, s=1.0):
        body = RoundedRectangle(corner_radius=0.12 * s, width=0.28 * s, height=2.4 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1)
        tip = Polygon([-0.14 * s, -1.2 * s, 0], [0.14 * s, -1.2 * s, 0], [0, -1.6 * s, 0], stroke_width=0, fill_color=NAVY, fill_opacity=1)
        cap = RoundedRectangle(corner_radius=0.1 * s, width=0.3 * s, height=0.6 * s, stroke_width=0, fill_color=GOLD_D,
                               fill_opacity=1).move_to(UP * 0.95 * s)
        return VGroup(body, cap, tip).rotate(-0.5)

    def month_grid(self, n, cols, cell=0.52, col=CYAN):
        sq = VGroup(*[RoundedRectangle(corner_radius=0.08, width=cell * 0.82, height=cell * 0.82, stroke_width=0, fill_color=col,
                                       fill_opacity=1) for _ in range(n)])
        sq.arrange_in_grid(cols=cols, buff=cell * 0.18)
        return sq

    def person(self, col=ORANGE, s=1.0):
        head = Circle(radius=0.5 * s, stroke_width=0, fill_color="#6B4226", fill_opacity=1)
        hair = Sector(radius=0.52 * s, angle=PI, start_angle=0, stroke_width=0, fill_color="#140C26", fill_opacity=1).shift(UP * 0.1 * s)
        body = RoundedRectangle(corner_radius=0.6 * s, width=1.9 * s, height=1.9 * s, stroke_width=0, fill_color=col,
                                fill_opacity=1).next_to(head, DOWN, buff=0.1 * s)
        return VGroup(body, head, hair)

    def bubble(self, txt, col, tc=NAVY, w=6.4, h=1.1, tail_left=True):
        r = RoundedRectangle(corner_radius=0.45, width=w, height=h, stroke_width=0, fill_color=col, fill_opacity=1)
        x = -w / 2 + 0.9 if tail_left else w / 2 - 0.9
        tail = Polygon([x - 0.3, -h / 2 + 0.05, 0], [x + 0.3, -h / 2 + 0.05, 0], [x - 0.5, -h / 2 - 0.45, 0], stroke_width=0,
                       fill_color=col, fill_opacity=1)
        t = fitw(bold(txt, tc, h * 0.55), w - 0.6)
        return VGroup(r, tail, t.move_to(r))

    def hook_layout(self):
        t3 = self.tower(8, MINT, MINT_D, 1.1)
        t5 = self.tower(10, CORAL, CORAL_D, 1.1)
        t3.move_to([-2.05, 0, 0]).align_to([0, -1.35, 0], DOWN)
        t5.move_to([2.05, 0, 0]).align_to([0, -1.35, 0], DOWN)
        top5 = t5[8:]
        gl5 = glow(top5.get_center(), 2.4, GOLD, peak=0.12)
        badge = pill("+R7 665", GOLD, 2.9, 0.9).move_to(t5.get_top() + UP * 0.65)
        lab3 = pill("3 YEARS: R29 879", MINT, 3.9, 0.72).move_to([-2.05, -1.95, 0])
        lab5 = pill("5 YEARS: R37 544", CORAL, 3.9, 0.72, CREAM).move_to([2.05, -1.95, 0])
        hero = VGroup(gl5, t3, t5, badge, lab3, lab5)
        h1 = fitw(bold("SMALLER INSTALMENT.", CREAM, 0.95), 8.0).move_to([0, 6.05, 0])
        h2 = fitw(bold("BIGGER BILL.", GOLD, 1.45), 8.0).move_to([0, 4.85, 0])
        sub = pill("SAME R20 000 LOAN", CYAN, 5.6, 0.85).move_to([0, -2.95, 0])
        return hero, h1, h2, sub

    def construct(self):
        random.seed(44)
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

        def src(txt):
            return fitw(label(txt, CREAM, 0.22), 8.3).set_opacity(0.75).move_to([0, -6.35, 0])

        def counter(tr, fmt, col, h, pos):
            return always_redraw(lambda: bold(fmt(tr.get_value()), col, h).move_to(pos))
        rnd = lambda v: f"{int(round(v)):,}".replace(",", " ")

        # ---------- HOOK: the full title frame at frame 0 ----------
        hero, h1, h2, sub = self.hook_layout()
        self.add(hero, h1, h2, sub)
        self.bob(hero[1], 0.05, 0.5); self.bob(hero[2], 0.05, 0.45); self.bob(hero[3], 0.06, 0.8, rot=0.02)
        self.bob(h2, 0.05, 0.5); self.bob(sub, 0.03, 0.4)
        hero[0].w0 = hero[0].width
        hero[0].add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(clock.get_value() * 4))))
        self.W(0.3)
        self.P(Indicate(h1, scale_factor=1.06, color=GOLD_L), rt=0.6)
        self.at(wt("hook", "bigger") - 0.1)
        self.P(Indicate(h2, scale_factor=1.12, color=GOLD_L), Wiggle(hero[3]), rt=0.7)

        # ---------- LOAN: R20,000 at 28.25%, the legal maximum on unsecured credit ----------
        self.at("loan")
        hero[0].clear_updaters()
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(hero, h1, h2, sub, rt=0.3)
        ct = self.contract(1.0).move_to([0, 3.0, 0]).rotate(-0.04)
        cg = glow(ct.get_center(), 3.2, VIOLET, peak=0.3)
        pn = self.pen(1.0).move_to(ct.line.get_end() + UP * 1.0 + RIGHT * 0.5)
        self.P(sg, FadeIn(cg), FadeIn(ct, shift=UP * 0.5, scale=0.9), rt=0.4)
        self.bob(ct, 0.04, 0.5, rot=0.01)
        self.at(wt("loan", "20,000") - 0.15)
        t20 = ValueTracker(0)
        a20 = counter(t20, lambda v: "R" + rnd(v), NAVY, 0.75, ct.sheet.get_center() + UP * 1.15)
        self.add(a20)
        self.P(t20.animate.set_value(20000), FadeIn(pn, shift=LEFT * 0.4), rt=0.6)
        a20.clear_updaters()
        self.add(VGroup(a20)); ct.add(a20)
        pn.add_updater(lambda m: m.move_to(ct.line.get_start() + RIGHT * (0.8 + 0.7 * math.sin(clock.get_value() * 5)) + UP * 0.95))
        self.at(wt("loan", "28.25") - 0.15)
        rp = pill("28.25% A YEAR", GOLD, 5.2, 1.0).move_to([0, -0.45, 0])
        self.P(FadeIn(rp, scale=1.4), rt=0.35)
        self.bob(rp, 0.03, 0.6)
        self.at(wt("loan", "legal") - 0.1)
        # a rate gauge filling to the legal ceiling
        track = RoundedRectangle(corner_radius=0.3, width=7.4, height=0.6, stroke_width=0, fill_color=PANEL, fill_opacity=1).move_to([0, -1.8, 0])
        fill = RoundedRectangle(corner_radius=0.3, width=0.6, height=0.6, stroke_width=0, fill_color=CORAL, fill_opacity=1).align_to(track, LEFT).align_to(track, UP)
        cap = Line(track.get_right() + UP * 0.55 + LEFT * 0.05, track.get_right() + DOWN * 0.55 + LEFT * 0.05, stroke_width=12, color=GOLD)
        capl = fitw(label("legal maximum: repo 7.25% + 21%", CREAM, 0.3), 7.4).move_to([0, -2.7, 0])
        self.P(FadeIn(track), FadeIn(fill), FadeIn(cap), rt=0.2)
        self.P(fill.animate.stretch_to_fit_width(7.4).align_to(track, LEFT), FadeIn(capl), rt=0.8)
        self.at(wt("loan", "unsecured") - 0.15)
        ul = pill("UNSECURED LOAN", CORAL, 4.6, 0.7, CREAM).move_to([0, -3.35, 0])
        s1 = src("National Credit Act reg 42: unsecured credit max = repo rate + 21% a year. Repo 7.25% (SARB, 19 Nov 2026)")
        self.P(FadeIn(ul, shift=UP * 0.2), FadeIn(s1), Flash(cap.get_center(), color=GOLD, line_length=0.4), rt=0.4)

        # ---------- THREE: 36 months, R830 a month, R29,879 in total ----------
        self.at("three")
        pn.clear_updaters()
        old = Group(ct, cg, pn, rp, track, fill, cap, capl, ul, s1)
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(old, rt=0.25)
        yrs = fitw(bold("3 YEARS = 36 MONTHS", CREAM, 0.62), 7.6).move_to([0, 6.1, 0])
        g36 = self.month_grid(36, 12, 0.6, MINT).move_to([0, 4.3, 0])
        self.P(sg, FadeIn(yrs, shift=DOWN * 0.2), rt=0.3)
        self.P(LaggedStart(*[FadeIn(q, scale=0.3) for q in g36], lag_ratio=0.04), rt=0.9)
        g36.add_updater(lambda m: [q.set_opacity(0.75 + 0.25 * math.sin(clock.get_value() * 3 - i * 0.25)) for i, q in enumerate(m)])
        self.at(wt("three", "830") - 0.15)
        inst = pill("R830 A MONTH", MINT, 5.0, 1.0).move_to([0, 2.05, 0])
        self.P(FadeIn(inst, scale=1.3), rt=0.35)
        self.bob(inst, 0.03, 0.6)
        self.at(wt("three", "29,879") - 0.15)
        tw3 = self.tower(8, MINT, MINT_D, 0.9).move_to([0, 0, 0]).align_to([0, -3.1, 0], DOWN)
        t29 = ValueTracker(0)
        a29 = counter(t29, lambda v: "R" + rnd(v), GOLD, 0.95, [0, 1.0, 0])
        tl = label("in total", CREAM, 0.32).set_opacity(0.85).move_to([2.6, -1.6, 0])
        self.add(a29)
        self.P(LaggedStart(*[FadeIn(b, shift=DOWN * 1.2) for b in tw3], lag_ratio=0.12), t29.animate.set_value(29879), FadeIn(tl), rt=1.1)
        a29.clear_updaters()
        self.bob(tw3, 0.03, 0.5)
        s2 = src("Example: R20 000 at 28.25% a year, 36 monthly payments, interest only, no fees")
        self.P(FadeIn(s2), rt=0.2)

        # ---------- FIVE: stretch to 60 months, instalment drops to R626 ----------
        self.at("five")
        g36.clear_updaters()
        old = Group(yrs, inst, tw3, a29, tl, s2)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.P(FadeOut(old, scale=0.85), g36.animate.set_opacity(1).set_fill(MINT), sg, rt=0.3)
        self.remove(*old.get_family())
        g60 = self.month_grid(60, 12, 0.6, MINT).move_to([0, 3.7, 0])
        yrs5 = fitw(bold("5 YEARS = 60 MONTHS", CREAM, 0.62), 7.6).move_to([0, 6.1, 0])
        self.P(Transform(g36, g60[:36]), FadeIn(yrs5, shift=DOWN * 0.2), rt=0.4)
        extra = g60[36:].set_fill(CORAL)
        self.P(LaggedStart(*[FadeIn(q, scale=0.3) for q in extra], lag_ratio=0.05), rt=0.8)
        self.at(wt("five", "drops") - 0.15)
        ti = ValueTracker(830)
        ai = counter(ti, lambda v: "R" + rnd(v) + " A MONTH", CREAM, 0.85, [-0.5, 0.55, 0])
        arr = Arrow([3.85, 1.3, 0], [3.85, -0.4, 0], stroke_width=14, color=MINT, buff=0, max_tip_length_to_length_ratio=0.35)
        self.add(ai)
        self.P(FadeIn(arr, shift=DOWN * 0.3), rt=0.3)
        self.P(ti.animate.set_value(626), rt=0.9, rate_func=smooth)
        ai.clear_updaters()
        self.bob(arr, 0.06, 0.9)
        self.at(wt("five", "easier") - 0.1)
        pz = self.person(ORANGE, 0.9).move_to([-1.6, -2.0, 0])
        smile = Arc(radius=0.22, start_angle=PI + 0.4, angle=PI - 0.8, stroke_width=8, color=CREAM).move_to(pz[1].get_center() + DOWN * 0.12)
        eb = self.bubble("EASIER?", MINT, NAVY, 3.0, 0.95).move_to([1.6, -0.95, 0])
        self.P(FadeIn(VGroup(pz, smile), shift=UP * 0.3), FadeIn(eb, scale=1.3), rt=0.35)
        self.bob(VGroup(pz, smile), 0.04, 0.6); self.bob(eb, 0.05, 0.8, rot=0.03)

        # ---------- TOTAL: 24 more months, R37,544 in total ----------
        self.at("total")
        old = Group(yrs5, ai, arr, pz, smile, eb)
        self.clear(old, rt=0.25)
        plus = pill("+24 MORE MONTHS", CORAL, 5.2, 0.95, CREAM).move_to([0, 0.95, 0])
        self.P(FadeIn(plus, scale=1.3), Indicate(extra, color=GOLD, scale_factor=1.15), rt=0.5)
        extra.add_updater(lambda m: [q.set_opacity(0.7 + 0.3 * math.sin(clock.get_value() * 5 - i * 0.4)) for i, q in enumerate(m)])
        self.at(wt("total", "37,544") - 0.2)
        tw5 = self.tower(10, CORAL, CORAL_D, 0.75).move_to([2.4, 0, 0]).align_to([0, -3.2, 0], DOWN)
        t37 = ValueTracker(0)
        a37 = counter(t37, lambda v: "R" + rnd(v), GOLD, 0.95, [-1.4, -1.0, 0])
        tl5 = label("in total", CREAM, 0.32).set_opacity(0.85).move_to([-1.4, -1.85, 0])
        self.add(a37)
        self.P(LaggedStart(*[FadeIn(b, shift=DOWN * 1.2) for b in tw5], lag_ratio=0.1), t37.animate.set_value(37544), FadeIn(tl5), rt=1.2)
        a37.clear_updaters()
        self.bob(tw5, 0.03, 0.5)
        s3 = src("Example: same loan, 60 monthly payments of R625.74; interest only, no fees")
        self.P(FadeIn(s3), rt=0.2)

        # ---------- DIFF: R7,665 more for the same R20,000 ----------
        self.at("diff")
        extra.clear_updaters()
        old = Group(g36, extra, plus, tw5, a37, tl5, s3)
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(old, rt=0.25)
        L = self.tower(8, MINT, MINT_D, 1.0).move_to([-2.1, 0, 0]).align_to([0, -2.4, 0], DOWN)
        R = self.tower(10, CORAL, CORAL_D, 1.0).move_to([2.1, 0, 0]).align_to([0, -2.4, 0], DOWN)
        lL = pill("3 YEARS", MINT, 3.0, 0.7).move_to([-2.1, -3.0, 0])
        lR = pill("5 YEARS", CORAL, 3.0, 0.7, CREAM).move_to([2.1, -3.0, 0])
        self.P(sg, LaggedStart(*[FadeIn(b, shift=UP * 0.6) for b in [*L, *R]], lag_ratio=0.03), FadeIn(lL), FadeIn(lR), rt=0.6)
        self.bob(L, 0.03, 0.5); self.bob(R, 0.03, 0.45)
        self.at(wt("diff", "7,665") - 0.15)
        topR = R[8:]
        tg = glow(topR.get_center(), 2.4, GOLD, peak=0.12)
        tg.w0 = tg.width
        tg.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.08 * math.sin(clock.get_value() * 5))))
        brace = Brace(topR, LEFT, color=GOLD, buff=0.15)
        t76 = ValueTracker(0)
        a76 = counter(t76, lambda v: "+R" + rnd(v), GOLD, 1.25, [0, 4.0, 0])
        self.add(tg, a76)
        self.P(FadeIn(brace), topR.animate.set_fill(GOLD), t76.animate.set_value(7665), rt=0.9)
        a76.clear_updaters()
        self.bob(a76, 0.05, 0.6)
        self.at(wt("diff", "same") - 0.15)
        sm = pill("SAME R20 000 LOAN", CYAN, 6.0, 0.9).move_to([0, 5.6, 0])
        s4 = src("R37 544.18 - R29 879.11 = R7 665.07 (python check)")
        self.P(FadeIn(sm, shift=DOWN * 0.3), FadeIn(s4), rt=0.35)

        # ---------- WHY: interest on what you still owe, every month ----------
        self.at("why")
        tg.clear_updaters()
        old = Group(L, R, lL, lR, tg, brace, a76, sm, s4)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.25)
        ttl = fitw(bold("WHAT YOU STILL OWE", CREAM, 0.6), 7.6).move_to([0, 6.1, 0])
        ox, oy, W_, H_ = -3.6, -1.6, 7.2, 6.4
        axis = VGroup(Line([ox, oy, 0], [ox + W_, oy, 0], stroke_width=6, color=CREAM).set_opacity(0.6),
                      Line([ox, oy, 0], [ox, oy + H_, 0], stroke_width=6, color=CREAM).set_opacity(0.6))
        r = 0.2825 / 12

        def bal(n, k):
            m = 20000 * r / (1 - (1 + r) ** -n)
            return 20000 * (1 + r) ** k - m * ((1 + r) ** k - 1) / r

        def pts(n):
            return [[ox + W_ * k / 60, oy + H_ * bal(n, k) / 20000 * 0.92, 0] for k in range(n + 1)]
        c5 = VMobject(stroke_width=12, color=CORAL).set_points_smoothly(pts(60))
        c3 = VMobject(stroke_width=12, color=MINT).set_points_smoothly(pts(36))
        a5 = VMobject(stroke_width=0, fill_color=CORAL, fill_opacity=0.28).set_points_as_corners(pts(60) + [[ox + W_, oy, 0], [ox, oy, 0]])
        a3 = VMobject(stroke_width=0, fill_color=MINT, fill_opacity=0.35).set_points_as_corners(pts(36) + [[ox + W_ * 36 / 60, oy, 0], [ox, oy, 0]])
        x3 = label("36", MINT, 0.3).move_to([ox + W_ * 36 / 60, oy - 0.35, 0])
        x5 = label("60 months", CORAL, 0.3).move_to([ox + W_ - 0.6, oy - 0.35, 0])
        top = label("R20 000", CREAM, 0.3).set_opacity(0.85).next_to([ox, oy + H_ * 0.92, 0], RIGHT, buff=0.15).shift(UP * 0.25)
        self.P(sg, FadeIn(ttl, shift=DOWN * 0.2), Create(axis), FadeIn(top), rt=0.35)
        self.P(Create(c3), Create(c5), FadeIn(x3), FadeIn(x5), rt=1.2)
        dot5 = Dot(radius=0.16, color=GOLD)
        dot5.add_updater(lambda m: m.move_to(c5.point_from_proportion((clock.get_value() * 0.18) % 1)))
        self.add(dot5)
        self.at(wt("why", "every") - 0.15)
        ib = pill("+ INTEREST EVERY MONTH", GOLD, 6.4, 0.85).move_to([0, -2.95, 0])
        self.P(FadeIn(ib, shift=UP * 0.2), rt=0.3)
        self.bob(ib, 0.03, 0.7)
        self.at(wt("why", "owe", 2) - 0.1)
        self.P(FadeIn(a3), FadeIn(a5), rt=0.5)
        i3 = pill("INTEREST R9 879", MINT, 4.1, 0.65).move_to([-2.0, 0.1, 0])
        i5 = pill("INTEREST R17 544", CORAL, 4.1, 0.65, CREAM).move_to([2.1, 2.0, 0])
        self.at(wt("why", "more") - 0.15)
        self.P(FadeIn(i3, scale=1.2), FadeIn(i5, scale=1.2), rt=0.35)
        self.bob(VGroup(i3, i5), 0.03, 0.6)

        # ---------- RULE: ask how much in total ----------
        self.at("rule")
        dot5.clear_updaters()
        old = Group(ttl, axis, c3, c5, a3, a5, x3, x5, top, dot5, ib, i3, i5)
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(old, rt=0.25)
        pz2 = self.person(VIOLET, 1.0).move_to([-2.3, -1.2, 0])
        desk = RoundedRectangle(corner_radius=0.2, width=8.6, height=0.5, stroke_width=0, fill_color=ORANGE_D, fill_opacity=1).move_to([0, -2.75, 0])
        ct2 = self.contract(0.55).move_to([1.6, -1.3, 0]).rotate(0.12)
        pn2 = self.pen(0.6).move_to([2.6, -0.9, 0])
        self.P(sg, FadeIn(desk), FadeIn(pz2, shift=UP * 0.3), FadeIn(ct2, shift=UP * 0.3), FadeIn(pn2), rt=0.35)
        self.bob(pz2, 0.04, 0.55); self.bob(pn2, 0.05, 1.2, rot=0.04)
        self.at(wt("rule", "how") - 0.15)
        q1 = self.bubble("HOW MUCH A MONTH?", CREAM, NAVY, 6.6, 1.05).move_to([0.3, 4.9, 0])
        self.P(FadeIn(q1, scale=1.2, shift=DOWN * 0.2), rt=0.35)
        self.bob(q1, 0.04, 0.7)
        self.at(wt("rule", "ask", 2) - 0.1)
        q1.clear_updaters()
        q2 = self.bubble("HOW MUCH IN TOTAL?", GOLD, NAVY, 7.4, 1.3).move_to([0.2, 2.6, 0])
        q2g = glow(q2.get_center(), 3.0, GOLD, peak=0.35)
        self.P(q1.animate.set_opacity(0.45).scale(0.88), FadeIn(q2g), FadeIn(q2, scale=1.4), rt=0.4)
        self.bob(q2, 0.05, 0.7, rot=0.02)

        # ---------- GUIDE: the full guide on the channel ----------
        self.at("guide")
        old = Group(pz2, desk, ct2, pn2, q1, q2, q2g)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(old, rt=0.2)
        lp_ = RoundedRectangle(corner_radius=0.2, width=2.3, height=3.0, stroke_width=0, fill_color=CYAN, fill_opacity=1).rotate(0.12).shift(LEFT * 1.1)
        rp_ = RoundedRectangle(corner_radius=0.2, width=2.3, height=3.0, stroke_width=0, fill_color=CYAN_D, fill_opacity=1).rotate(-0.12).shift(RIGHT * 1.1)
        lines_ = VGroup(*[RoundedRectangle(corner_radius=0.04, width=1.5, height=0.12, stroke_width=0, fill_color=CREAM, fill_opacity=0.85)
                          .move_to([sx * 1.1, 0.8 - 0.4 * i, 0]) for sx in (-1, 1) for i in range(5)])
        bk = VGroup(lp_, rp_, lines_, bold("R", GOLD, 0.9).move_to([1.1, -1.05, 0]))
        bk.move_to([0, 3.4, 0])
        bkg = glow(bk.get_center(), 3.0, CYAN, peak=0.3)
        gp = pill("FULL GUIDE ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 0.9, 0])
        disc = fitw(label("General information, not financial advice", CREAM, 0.26), 7.6).set_opacity(0.8).move_to([0, -0.35, 0])
        ex = fitw(label("Example: interest only; fees and credit life add more", CREAM, 0.24), 7.6).set_opacity(0.75).move_to([0, -0.95, 0])
        self.P(sg, FadeIn(bkg), FadeIn(bk, scale=0.7), FadeIn(gp, shift=UP * 0.3), FadeIn(disc), FadeIn(ex), rt=0.35)
        self.bob(bk, 0.05, 0.5); self.bob(gp, 0.04, 0.6)

        # ---------- LOOP: rebuild the title frame ----------
        self.at("loop")
        old = Group(bk, bkg, gp, disc, ex)
        hero, h1, h2, sub = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(hero, shift=UP * 0.4),
               FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2, scale=0.8), FadeIn(sub, shift=UP * 0.2), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        self.bob(hero[1], 0.05, 0.5); self.bob(hero[2], 0.05, 0.45); self.bob(hero[3], 0.06, 0.8, rot=0.02)
        self.bob(h2, 0.05, 0.5); self.bob(sub, 0.03, 0.4)
        self.at(END - 0.02)
