"""Short 043: African Bank, Aug 2014: savers got every rand back, borrowers still owed every rand (SARB Governor 10 Aug 2014);
today CODI covers up to R100,000 per person per bank. Built from main18 (African Bank story). Bright flat look; African Bank logo
(Rodney's Drive file, gitignored img/) on a white card only where the voice names the bank.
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


class MFZ_AFBANK(Scene):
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

    def cracked_bank(self, color=CYAN, s=1.0):
        b = bank(color, s)
        crack = VMobject(stroke_width=14 * s, color=NAVY).set_points_as_corners(
            [[0.15 * s, 1.75 * s, 0], [-0.15 * s, 1.1 * s, 0], [0.25 * s, 0.5 * s, 0], [-0.2 * s, -0.2 * s, 0],
             [0.2 * s, -0.9 * s, 0], [-0.05 * s, -1.35 * s, 0]])
        return VGroup(b, crack)

    def paper(self, title, amt, col=CORAL, s=1.0):
        sheet = RoundedRectangle(corner_radius=0.25 * s, width=3.2 * s, height=4.0 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        bar = RoundedRectangle(corner_radius=0.25 * s, width=3.2 * s, height=0.75 * s, stroke_width=0, fill_color=col,
                               fill_opacity=1).align_to(sheet, UP)
        t = fitw(bold(title, CREAM, 0.42 * s), 2.8 * s).move_to(bar)
        a = fitw(bold(amt, NAVY, 0.75 * s), 2.8 * s).move_to(sheet.get_center() + UP * 0.45 * s)
        lines = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=w * s, height=0.13 * s, stroke_width=0, fill_color="#C9C3E0",
                                          fill_opacity=1).move_to(sheet.get_center() + DOWN * (0.35 + 0.33 * i) * s + LEFT * (2.5 - w) * s / 2)
                         for i, w in enumerate((2.5, 2.0, 2.3))])
        sig = VMobject(stroke_width=6 * s, color=VIOLET_D).set_points_smoothly(
            [[-1.0 * s, -1.45 * s, 0], [-0.6 * s, -1.25 * s, 0], [-0.3 * s, -1.55 * s, 0], [0.1 * s, -1.3 * s, 0], [0.5 * s, -1.5 * s, 0]])
        return VGroup(sheet, bar, t, a, lines, sig)

    def stamp(self, txt, col, w=3.6, h=1.1, rot=0.2):
        r = RoundedRectangle(corner_radius=0.2, width=w, height=h, stroke_width=12, color=col, fill_color=col, fill_opacity=0.18)
        t = fitw(bold(txt, col, h * 0.6), w - 0.4).move_to(r)
        return VGroup(r, t).rotate(rot)

    def umbrella(self, s=1.0):
        canopy = Sector(radius=1.4 * s, angle=PI, start_angle=0, stroke_width=0, fill_color=ORANGE, fill_opacity=1)
        stripes = VGroup(*[Sector(radius=1.4 * s, angle=PI / 6, start_angle=a, stroke_width=0, fill_color=CREAM, fill_opacity=1)
                           for a in (PI / 6, PI / 2, 5 * PI / 6)])
        pole = Line(ORIGIN, DOWN * 2.2 * s, stroke_width=12 * s, color=CREAM)
        sand = Ellipse(width=3.6 * s, height=0.6 * s, stroke_width=0, fill_color=GOLD_L, fill_opacity=0.9).move_to(DOWN * 2.25 * s)
        return VGroup(sand, pole, canopy, stripes)

    def person2(self, col=PINK, s=1.0):
        head = Circle(radius=0.5 * s, stroke_width=0, fill_color="#8D5A3B", fill_opacity=1)
        hair = Sector(radius=0.53 * s, angle=PI, start_angle=0, stroke_width=0, fill_color="#1A1030", fill_opacity=1).shift(UP * 0.08 * s)
        body = RoundedRectangle(corner_radius=0.6 * s, width=1.9 * s, height=1.8 * s, stroke_width=0, fill_color=col,
                                fill_opacity=1).next_to(head, DOWN, buff=0.1 * s)
        return VGroup(body, head, hair)

    def hook_layout(self):
        bk = self.cracked_bank(CYAN, 1.15).rotate(-0.12).move_to([0, 3.0, 0])
        bgl = glow(bk.get_center(), 3.0, CORAL, peak=0.3)
        hero = VGroup(bgl, bk)
        l2 = fitw(bold("THE BANK COLLAPSED.", CREAM, 0.85), 7.8).move_to([0, 5.75, 0])
        l1 = fitw(bold("THE LOANS DIDN'T.", GOLD, 1.35), 7.9).move_to([0, 0.15, 0])
        p1 = pill("R8 000 SAVED: BACK IN FULL", MINT, 7.6, 0.95).move_to([0, -1.35, 0])
        p2 = pill("R20 000 LOAN: STILL OWED", CORAL, 7.6, 0.95, CREAM).move_to([0, -2.5, 0])
        return hero, l1, l2, VGroup(p1, p2)

    def construct(self):
        random.seed(43)
        self.t = 0.0

        def ground(c1, c2):
            r = Rectangle(width=9.4, height=16.4, stroke_width=0)
            r.set_fill(color=[c2, c1], opacity=1)
            r.set_sheen_direction(UP)
            return r
        bg = ground(PLUM_T, PLUM_B).set_z_index(-20)
        self.add(bg)
        clock = ValueTracker(0)
        clock.add_updater(lambda m, dt: m.increment_value(dt))
        self.add(clock)
        blobs = VGroup()
        for i, (c, x, y, r) in enumerate([(CORAL, 3.0, 5.0, 3.2), (CYAN, -3.2, -0.5, 3.0), (VIOLET, 2.6, -5.5, 3.4),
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
        LOGO = os.path.join(HERE_IMG, "logo_africanbank.png")

        # ---------- HOOK: full title frame at frame 0 ----------
        hero, l1, l2, pills = self.hook_layout()
        self.add(hero, l1, l2, pills)
        self.bob(hero[1], 0.07, 0.5, rot=0.015); self.bob(l1, 0.05, 0.5); self.bob(pills, 0.04, 0.4)
        self.W(0.25)
        self.P(Wiggle(hero[1], scale_value=1.06, rotation_angle=0.04 * TAU), rt=0.7)
        self.at(wt("hook", "loans") - 0.1)
        self.P(Indicate(l1, scale_factor=1.1, color=GOLD_L), Indicate(pills[1], scale_factor=1.06), rt=0.6)

        # ---------- WHEN: August 2014, African Bank placed under curatorship ----------
        self.at("when")
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(hero, l1, l2, pills, rt=0.3)
        cp = self.cal_page(1.5, CORAL).move_to([-2.0, 4.4, 0])
        cm = bold("AUG", CREAM, 0.45).move_to(cp[1])
        cy = bold("2014", NAVY, 0.9).move_to(cp[0].get_center() + DOWN * 0.25)
        cal = VGroup(cp, cm, cy)
        cgl = glow(cal.get_center(), 2.4, CORAL, peak=0.3)
        self.P(sg, FadeIn(cgl), FadeIn(cal, shift=DOWN * 0.4, scale=0.8), rt=0.4)
        self.bob(cal, 0.05, 0.55, rot=0.02)
        bk2 = self.cracked_bank(CYAN, 0.9).move_to([2.2, 4.4, 0])
        self.P(FadeIn(bk2, shift=UP * 0.3), rt=0.3)
        bk2.add_updater(lambda m: m.rotate(0.05 * math.cos(clock.get_value() * 3.2) * 0.03))
        self.at(wt("when", "african") - 0.15)
        lc = logo_card(LOGO, 6.2).move_to([0, 0.9, 0])
        lgl = glow(lc.get_center(), 3.2, CYAN, peak=0.25)
        self.P(FadeIn(lgl), FadeIn(lc, scale=0.7, shift=UP * 0.3), rt=0.4)
        self.bob(lc, 0.04, 0.45)
        self.at(wt("when", "curatorship") - 0.15)
        st = self.stamp("CURATORSHIP", GOLD, 5.6, 1.1, 0.08).move_to([0, -1.55, 0])
        sl = fitw(label("a curator was put in charge of the bank", CREAM, 0.28), 7.6).set_opacity(0.85).move_to([0, -2.65, 0])
        self.P(FadeIn(st, scale=2.0), FadeIn(sl), rt=0.3)
        self.bob(st, 0.03, 0.8, rot=0.02)

        # ---------- SAVERS: every rand back, moved to a new bank at full value ----------
        self.at("savers")
        bk2.clear_updaters()
        old = Group(cal, cgl, bk2, lc, lgl, st, sl)
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(old, rt=0.25)
        jr = jar(MINT, 1.0).move_to([0, 3.4, 0])
        jg = glow(jr.get_center(), 2.6, MINT, peak=0.3)
        jc = stack(5, 0.6).move_to(jr.get_center() + DOWN * 0.6)
        sv = fitw(bold("YOUR SAVINGS", CREAM, 0.6), 6).move_to([0, 5.65, 0])
        self.P(sg, FadeIn(jg), FadeIn(VGroup(jr, jc), shift=UP * 0.4), FadeIn(sv), rt=0.35)
        self.bob(VGroup(jr, jc), 0.05, 0.55, rot=0.015)
        self.at(wt("savers", "every") - 0.15)
        er = fitw(bold("EVERY RAND BACK", MINT, 1.0), 7.8).move_to([0, 0.75, 0])
        self.P(FadeIn(er, scale=1.4), rt=0.35)
        self.bob(er, 0.04, 0.6)
        self.at(wt("savers", "deposits") - 0.1)
        ob = self.cracked_bank(CYAN, 0.55).move_to([-2.6, -1.3, 0])
        nb = bank(MINT, 0.55).move_to([2.6, -1.3, 0])
        ol = label("old bank", CREAM, 0.26).set_opacity(0.85).next_to(ob, DOWN, buff=0.15)
        nl = label("new bank", CREAM, 0.26).set_opacity(0.85).next_to(nb, DOWN, buff=0.15)
        self.P(FadeIn(ob, shift=UP * 0.3), FadeIn(nb, shift=UP * 0.3), FadeIn(ol), FadeIn(nl), rt=0.3)
        flyers = VGroup(*[coin_disc(0.32) for _ in range(5)])
        for k, c in enumerate(flyers):
            c.k = k
            c.add_updater(lambda m: m.move_to([-1.6 + 3.2 * ((clock.get_value() * 0.55 + m.k / 5) % 1),
                                               -1.1 + 0.9 * math.sin(PI * ((clock.get_value() * 0.55 + m.k / 5) % 1)), 0]))
        self.add(flyers)
        self.at(wt("savers", "full") - 0.15)
        fv = pill("FULL VALUE", GOLD, 3.6, 0.8).move_to([0, -2.7, 0])
        src1 = fitw(label("SARB Governor, 10 Aug 2014: retail deposits moved \"at full value\"", CREAM, 0.22), 8.3).set_opacity(0.75).move_to([0, -6.35, 0])
        self.P(FadeIn(fv, scale=1.3), FadeIn(src1), rt=0.3)
        self.bob(fv, 0.03, 0.7)

        # ---------- BORROW: still owed every rand, no payment holiday ----------
        self.at("borrow")
        flyers.clear_updaters()
        old = Group(jr, jg, jc, sv, er, ob, nb, ol, nl, flyers, fv, src1)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(old, rt=0.25)
        lp = self.paper("LOAN", "R ...", CORAL, 0.95).move_to([0, 3.0, 0]).rotate(-0.05)
        lg = glow(lp.get_center(), 2.7, CORAL, peak=0.3)
        yl = fitw(bold("YOUR LOAN", CREAM, 0.6), 6).move_to([0, 6.0, 0])
        self.P(sg, FadeIn(lg), FadeIn(lp, shift=DOWN * 0.4), FadeIn(yl), rt=0.35)
        self.bob(lp, 0.05, 0.55, rot=0.015)
        self.at(wt("borrow", "still") - 0.15)
        so = self.stamp("STILL OWED", CORAL, 4.6, 1.15, 0.18).move_to([0.6, 2.2, 0])
        self.P(FadeIn(so, scale=2.2), rt=0.3)
        self.bob(so, 0.03, 0.9, rot=0.02)
        self.at(wt("borrow", "reserve") - 0.1)
        um = self.umbrella(0.75).move_to([0, -0.85, 0])
        x1 = Line([-1.5, 0.9, 0], [1.5, -1.9, 0], stroke_width=26, color=CORAL).shift(DOWN * 0.95)
        x2 = Line([1.5, 0.9, 0], [-1.5, -1.9, 0], stroke_width=26, color=CORAL).shift(DOWN * 0.95)
        self.P(FadeIn(um, shift=UP * 0.3), rt=0.3)
        self.bob(um, 0.03, 0.5, rot=0.02)
        self.at(wt("borrow", "no") - 0.1)
        nph = fitw(bold("NO PAYMENT HOLIDAY", GOLD, 0.8), 7.8).move_to([0, -2.85, 0])
        src2 = fitw(label("SARB Governor, 10 Aug 2014: \"no payment holiday for anyone owing on a loan\"", CREAM, 0.22), 8.3).set_opacity(0.75).move_to([0, -6.35, 0])
        self.P(Create(x1), Create(x2), FadeIn(nph, shift=UP * 0.2), FadeIn(src2), rt=0.45)

        # ---------- EXAMPLE: R8,000 saved kept, R20,000 loan still repaid ----------
        self.at("example")
        old = Group(lp, lg, yl, so, um, x1, x2, nph, src2)
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(old, rt=0.25)
        sp = self.person2(PINK, 0.9).move_to([0, 5.3, 0])
        self.P(sg, FadeIn(sp, shift=UP * 0.3), rt=0.3)
        self.bob(sp, 0.04, 0.5)
        jr2 = jar(MINT, 0.85).move_to([-2.1, 1.6, 0])
        jc2 = stack(4, 0.5).move_to(jr2.get_center() + DOWN * 0.5)
        sav = VGroup(jr2, jc2)
        sg2 = glow(sav.get_center(), 2.0, MINT, peak=0.3)
        t8 = ValueTracker(0)
        a8 = always_redraw(lambda: bold(f"R{int(round(t8.get_value())):,}".replace(",", " "), MINT, 0.7).move_to([-2.1, -0.5, 0]))
        l8 = label("saved", CREAM, 0.28).set_opacity(0.85).move_to([-2.1, -1.15, 0])
        self.at(wt("example", "8,000") - 0.15)
        self.add(a8)
        self.P(FadeIn(sg2), FadeIn(sav, shift=UP * 0.3), FadeIn(l8), t8.animate.set_value(8000), rt=0.6)
        self.bob(sav, 0.04, 0.6, rot=0.015)
        lp2 = self.paper("LOAN", "R20 000", CORAL, 0.68).move_to([2.1, 1.6, 0])
        lg2 = glow(lp2.get_center(), 2.0, CORAL, peak=0.3)
        t20 = ValueTracker(0)
        a20 = always_redraw(lambda: bold(f"R{int(round(t20.get_value())):,}".replace(",", " "), CORAL, 0.7).move_to([2.1, -0.5, 0]))
        l20 = label("loan", CREAM, 0.28).set_opacity(0.85).move_to([2.1, -1.15, 0])
        self.at(wt("example", "20,000") - 0.15)
        self.add(a20)
        self.P(FadeIn(lg2), FadeIn(lp2, shift=UP * 0.3), FadeIn(l20), t20.animate.set_value(20000), rt=0.6)
        self.bob(lp2, 0.04, 0.55, rot=0.02)
        a8.clear_updaters(); a20.clear_updaters()
        self.at(wt("example", "keep") - 0.1)
        kp = pill("YOU KEEP IT", MINT, 3.5, 0.75).move_to([-2.1, -2.0, 0])
        self.P(FadeIn(kp, scale=1.3), Indicate(a8, color=GOLD_L), rt=0.35)
        self.at(wt("example", "repay") - 0.1)
        rp = pill("YOU REPAY IT", CORAL, 3.5, 0.75, CREAM).move_to([2.1, -2.0, 0])
        self.P(FadeIn(rp, scale=1.3), Indicate(a20, color=GOLD_L), rt=0.35)
        self.at(wt("example", "interest") - 0.15)
        pi_ = pill("+ INTEREST", GOLD, 3.0, 0.7).move_to([2.1, -2.95, 0])
        exn = fitw(label("Example: an illustration", CREAM, 0.24), 6).set_opacity(0.75).move_to([0, -6.35, 0])
        self.P(FadeIn(pi_, shift=UP * 0.3), FadeIn(exn), rt=0.3)
        self.bob(VGroup(kp, rp, pi_), 0.03, 0.7)

        # ---------- TODAY: deposit insurance up to R100,000 per person, per bank ----------
        self.at("today")
        old = Group(sp, sav, sg2, a8, l8, lp2, lg2, a20, l20, kp, rp, pi_, exn)
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(old, rt=0.25)
        sh = shield(MINT, 1.35).move_to([0, 3.6, 0])
        shg = glow(sh.get_center(), 3.0, MINT, peak=0.32)
        tdy = fitw(bold("TODAY", CREAM, 0.55), 4).move_to([0, 6.0, 0])
        self.P(sg, FadeIn(shg), FadeIn(sh, scale=0.6), FadeIn(tdy), rt=0.35)
        self.bob(sh, 0.05, 0.55, rot=0.015)
        di = fitw(label("deposit insurance (CODI)", CREAM, 0.34), 7).move_to([0, 1.0, 0])
        self.P(FadeIn(di, shift=UP * 0.2), rt=0.25)
        self.at(wt("today", "100,000") - 0.15)
        t100 = ValueTracker(0)
        a100 = always_redraw(lambda: bold("UP TO R" + f"{int(round(t100.get_value())):,}".replace(",", " "), GOLD, 1.0).move_to([0, -0.2, 0]))
        self.add(a100)
        self.P(t100.animate.set_value(100000), rt=0.8, rate_func=smooth)
        a100.clear_updaters()
        self.at(wt("today", "person") - 0.15)
        pp = pill("PER PERSON, PER BANK", CYAN, 6.4, 0.85).move_to([0, -1.45, 0])
        self.P(FadeIn(pp, shift=UP * 0.2), rt=0.25)
        self.at(wt("today", "every") - 0.1)
        bks = VGroup(*[bank(c, 0.38).move_to([x, -2.75, 0]) for c, x in ((CYAN, -2.6), (PINK, -0.85), (ORANGE, 0.85), (VIOLET, 2.6))])
        mini = VGroup(*[shield(MINT, 0.22).move_to(b.get_top() + UP * 0.25 + RIGHT * 0.35) for b in bks])
        src3 = fitw(label("CODI FAQ (SARB): R100 000 per depositor per bank; all registered banks are members", CREAM, 0.22), 8.3).set_opacity(0.75).move_to([0, -6.35, 0])
        self.P(LaggedStart(*[FadeIn(b, shift=UP * 0.3) for b in bks], lag_ratio=0.15), FadeIn(src3), rt=0.4)
        self.P(LaggedStart(*[FadeIn(m, scale=1.8) for m in mini], lag_ratio=0.15), rt=0.35)
        self.bob(bks, 0.03, 0.7); self.bob(mini, 0.04, 0.9)

        # ---------- LESSON: savings protected (to the limit); debt stays ----------
        self.at("lesson")
        old = Group(sh, shg, tdy, di, a100, pp, bks, mini, src3)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.25)
        jr3 = jar(MINT, 0.8).move_to([-2.1, 3.0, 0])
        jc3 = stack(4, 0.48).move_to(jr3.get_center() + DOWN * 0.45)
        sh3 = shield(MINT, 0.55).move_to(jr3.get_center() + UP * 1.6 + RIGHT * 0.9)
        sav3 = VGroup(jr3, jc3, sh3)
        sg3 = glow(jr3.get_center(), 2.2, MINT, peak=0.3)
        pr = pill("PROTECTED", MINT, 3.5, 0.75).move_to([-2.1, 0.45, 0])
        lim = fitw(label("up to R100 000", CREAM, 0.28), 3.6).set_opacity(0.85).move_to([-2.1, -0.3, 0])
        self.P(sg, FadeIn(sg3), FadeIn(sav3, shift=UP * 0.3), rt=0.3)
        self.bob(sav3, 0.04, 0.55, rot=0.015)
        self.at(wt("lesson", "protected") - 0.15)
        self.P(FadeIn(pr, scale=1.3), FadeIn(lim), rt=0.3)
        self.at(wt("lesson", "debt") - 0.15)
        bk4 = self.cracked_bank(CYAN, 0.55).move_to([2.1, 5.15, 0])
        lp4 = self.paper("LOAN", "R20 000", CORAL, 0.6).move_to([2.1, 2.2, 0])
        lg4 = glow(lp4.get_center(), 2.0, CORAL, peak=0.3)
        self.P(FadeIn(bk4), FadeIn(lg4), FadeIn(lp4, shift=UP * 0.3), rt=0.3)
        self.bob(lp4, 0.04, 0.6, rot=0.02)
        self.at(wt("lesson", "disappear") - 0.2)
        stays = pill("IT STAYS", CORAL, 3.5, 0.75, CREAM).move_to([2.1, 0.45, 0])
        self.P(FadeOut(bk4, shift=DOWN * 0.6, scale=0.6), FadeIn(stays, scale=1.3), Wiggle(lp4), rt=0.6)

        # ---------- RISK: a loan you can't afford ----------
        self.at("risk")
        old = Group(sav3, sg3, pr, lim, lp4, lg4, stays)
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(old, rt=0.25)
        rd = fitw(bold("THE REAL DANGER", CREAM, 0.75), 7.6).move_to([0, 5.9, 0])
        warn = VGroup(Polygon([-1.25, -1.0, 0], [1.25, -1.0, 0], [0, 1.2, 0], fill_color=GOLD, fill_opacity=1, stroke_width=0),
                      bold("!", NAVY, 1.1).shift(DOWN * 0.2))
        warn.move_to([0, 3.7, 0])
        wg = glow(warn.get_center(), 2.4, GOLD, peak=0.35)
        self.P(sg, FadeIn(rd, shift=DOWN * 0.2), FadeIn(wg), FadeIn(warn, scale=0.5), rt=0.35)
        wg.add_updater(lambda m: m.set_width(4.8 * (1 + 0.08 * math.sin(clock.get_value() * 4))))
        self.bob(warn, 0.04, 0.8, rot=0.03)
        self.at(wt("risk", "loan") - 0.15)
        pz = self.person2(PINK, 1.0).move_to([-2.0, -1.0, 0])
        pile = VGroup(*[self.paper("LOAN", "", CORAL, 0.5).move_to([1.8 + 0.12 * (i % 2), -1.6 + 0.5 * i, 0]).rotate(0.08 * (-1) ** i)
                        for i in range(4)])
        af = fitw(bold("A LOAN YOU CAN'T AFFORD", CORAL, 0.75), 7.8).move_to([0, 1.25, 0])
        self.P(FadeIn(pz, shift=UP * 0.3), LaggedStart(*[FadeIn(p, shift=DOWN * 1.0) for p in pile], lag_ratio=0.2), FadeIn(af, scale=1.2), rt=0.6)
        pile.add_updater(lambda m: m.rotate(0.02 * math.cos(clock.get_value() * 2.6) * 0.05, about_point=[1.7, -1.6, 0]))
        self.bob(pz, 0.05, 0.7)

        # ---------- GUIDE: the full story on the channel ----------
        self.at("guide")
        wg.clear_updaters(); pile.clear_updaters()
        old = Group(rd, warn, wg, pz, pile, af)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(old, rt=0.2)
        lc2 = logo_card(LOGO, 6.0).move_to([0, 3.6, 0])
        lg5 = glow(lc2.get_center(), 3.2, CYAN, peak=0.25)
        gp = pill("FULL STORY ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 0.9, 0])
        disc = fitw(label("General information, not financial advice", CREAM, 0.26), 7.6).set_opacity(0.8).move_to([0, -0.4, 0])
        nsp = fitw(label("Logo shown only to identify the bank. Not sponsored.", CREAM, 0.22), 7.6).set_opacity(0.7).move_to([0, -0.95, 0])
        self.P(sg, FadeIn(lg5), FadeIn(lc2, scale=0.7), FadeIn(gp, shift=UP * 0.3), FadeIn(disc), FadeIn(nsp), rt=0.35)
        self.bob(lc2, 0.04, 0.5); self.bob(gp, 0.04, 0.6)

        # ---------- LOOP: rebuild the title frame ----------
        self.at("loop")
        old = Group(lc2, lg5, gp, disc, nsp)
        hero, l1, l2, pills = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(hero, shift=DOWN * 0.4),
               FadeIn(l1, scale=0.8), FadeIn(l2, shift=UP * 0.3), FadeIn(pills, shift=UP * 0.2), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        self.bob(hero[1], 0.07, 0.5, rot=0.015); self.bob(l1, 0.05, 0.5); self.bob(pills, 0.04, 0.4)
        self.at(END - 0.02)
