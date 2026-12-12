"""Short 041: same bank, more than three times the rate: Capitec everyday savings 2% vs 32-day notice deposit 6.45%
(under R25,000, rates effective 3 Jul 2026). R10,000 for a year: about R200 vs about R660. Built from main17.
Bright flat look: deep grounds, vivid rounded shapes, glow, gold accent, motion in every frame, no split-flap tiles,
nothing cut by an edge. Capitec logo only to identify the bank whose rates are quoted."""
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


class MFZ_NOTICE(Scene):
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

    def hook_layout(self):
        B = bank(CYAN, 1.15).move_to([-0.9, 3.55, 0])
        Bg = glow(B.get_center(), 2.9, CYAN, peak=0.28)
        cp = self.cal_page(0.95, MINT).move_to([2.55, 4.35, 0])
        cn = bold("32", NAVY, 0.95).move_to(cp[0].get_center() + DOWN * 0.25)
        cl = label("days' notice", CREAM, 0.3).next_to(cp, DOWN, buff=0.12)
        cg = glow(cp.get_center(), 1.8, MINT, peak=0.3)
        hero = VGroup(Bg, B, cg, cp, cn, cl)
        l1 = VGroup(bold("2%", CORAL, 1.45), Arrow(LEFT, RIGHT, color=GOLD, stroke_width=14, buff=0,
                                                    max_tip_length_to_length_ratio=0.45).scale(0.9),
                    bold("6.45%", MINT, 1.45)).arrange(RIGHT, buff=0.3)
        fitw(l1, 7.8).move_to([0, 0.05, 0])
        l2 = fitw(bold("SAME BANK. OVER 3x THE RATE", CREAM, 0.7), 7.8).move_to([0, -1.2, 0])
        sub = pill("R10 000 A YEAR: R200 → R660", GOLD, 7.6, 0.9).move_to([0, -2.4, 0])
        return hero, l1, l2, sub

    def construct(self):
        random.seed(41)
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
        for i, (c, x, y, r) in enumerate([(MINT, 3.0, 5.0, 3.2), (CYAN, -3.2, -0.5, 3.0), (PINK, 2.6, -5.5, 3.4),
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
            d = Dot(radius=random.uniform(0.025, 0.06), color=random.choice([CREAM, GOLD_L, CYAN, MINT]))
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
        self.bob(hero[:2], 0.08, 0.5, rot=0.01); self.bob(hero[2:], 0.1, 0.65, rot=0.03)
        self.bob(l1, 0.05, 0.5); self.bob(sub, 0.04, 0.4)
        self.W(0.25)
        self.P(Indicate(l1[2], scale_factor=1.15, color=MINT), rt=0.6)
        self.at(wt("hook", "three") - 0.1)
        self.P(Indicate(l2, scale_factor=1.08, color=GOLD_L), Wiggle(hero[3:5], scale_value=1.1), rt=0.6)

        # ---------- SAV: Capitec everyday savings under R25,000 = 2% ----------
        self.at("sav")
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(hero, l1, l2, sub, rt=0.3)
        cap = logo_card(os.path.join(HERE_IMG, "capitec.png"), 3.4).move_to([0, 5.0, 0])
        capg = glow(cap.get_center(), 2.4, CYAN, peak=0.28)
        self.P(sg, FadeIn(capg), FadeIn(cap, scale=0.7), rt=0.4)
        self.bob(cap, 0.05, 0.45)
        base_y = -2.35
        axis = RoundedRectangle(corner_radius=0.05, width=7.4, height=0.1, stroke_width=0, fill_color=CREAM,
                                fill_opacity=0.6).move_to([0, base_y, 0])
        sc = 0.6  # units per percent
        b1 = RoundedRectangle(corner_radius=0.25, width=2.3, height=2.0 * sc, stroke_width=0, fill_color=CORAL, fill_opacity=1)
        b1.move_to([-1.9, base_y + b1.height / 2 + 0.05, 0])
        n1 = label("EVERYDAY SAVINGS", CREAM, 0.3).move_to([-1.9, base_y - 0.42, 0])
        self.at(wt("sav", "capitec") + 0.25)
        self.P(FadeIn(axis), GrowFromEdge(b1, DOWN), FadeIn(n1), rt=0.45)
        u = label("balance under R25 000", CREAM, 0.3).set_opacity(0.85).move_to([0, 3.05, 0])
        self.at(wt("sav", "under") - 0.1)
        self.P(FadeIn(u, shift=UP * 0.2), rt=0.3)
        self.at(wt("sav", "2") - 0.15)
        p1 = bold("2%", CORAL, 0.95).next_to(b1, UP, buff=0.2)
        self.P(FadeIn(p1, scale=1.6), rt=0.35)
        self.bob(p1, 0.04, 0.7)

        # ---------- NOTICE: 32-day notice deposit = 6.45% ----------
        self.at(wt("notice", "32-day") - 0.1)
        b2 = RoundedRectangle(corner_radius=0.25, width=2.3, height=6.45 * sc, stroke_width=0, fill_color=MINT, fill_opacity=1)
        b2.move_to([1.9, base_y + b2.height / 2 + 0.05, 0])
        b2g = glow(b2.get_center(), 2.4, MINT, peak=0.28)
        n2 = label("32-DAY NOTICE", CREAM, 0.3).move_to([1.9, base_y - 0.42, 0])
        self.P(FadeIn(b2g), GrowFromEdge(b2, DOWN), FadeIn(n2), rt=0.9, rate_func=smooth)
        self.at(wt("notice", "6.45") - 0.15)
        p2 = bold("6.45%", MINT, 0.95).next_to(b2, UP, buff=0.2)
        self.P(FadeIn(p2, scale=1.6), rt=0.35)
        self.bob(p2, 0.04, 0.7)
        x3 = VGroup(Circle(radius=0.62, stroke_width=0, fill_color=GOLD, fill_opacity=1), bold("3.2x", NAVY, 0.42))
        x3[1].move_to(x3[0]); x3.move_to([-1.9, 0.95, 0])
        src = label("Capitec rates effective 3 Jul 2026, balances under R25 000", CREAM, 0.24).set_opacity(0.75)
        fitw(src, 8.3).move_to([0, -6.3, 0])
        self.P(FadeIn(x3, scale=0.4), FadeIn(src), rt=0.35)
        self.bob(x3, 0.06, 0.8, rot=0.04)

        # ---------- DIFF: tell the bank 32 days before ----------
        self.at("diff")
        old = Group(cap, capg, u, axis, b1, n1, p1, b2, b2g, n2, p2, x3)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.25)
        q = fitw(bold("THE ONLY DIFFERENCE?", GOLD, 0.85), 7.6).move_to([0, 5.8, 0])
        self.bob(q, 0.03, 0.45)
        ph = RoundedRectangle(corner_radius=0.4, width=3.3, height=5.6, stroke_width=0, fill_color="#1C1450", fill_opacity=1)
        scr = RoundedRectangle(corner_radius=0.25, width=2.9, height=5.0, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        phone = VGroup(ph, scr).move_to([-2.25, 1.75, 0])
        pg = glow(phone.get_center(), 2.8, CYAN, peak=0.25)
        bub = RoundedRectangle(corner_radius=0.3, width=2.6, height=1.6, stroke_width=0, fill_color=VIOLET, fill_opacity=1)
        bt = VGroup(*[Text(x, font="Barlow", weight=SEMIBOLD, font_size=80, color=CREAM) for x in ("Notice:", "I'll withdraw", "in 32 days")]).arrange(DOWN, buff=0.12)
        bt.scale_to_fit_width(2.1)
        bubble = VGroup(bub, bt.move_to(bub)).move_to(scr.get_center() + UP * 0.6)
        self.P(sg, FadeIn(q, shift=DOWN * 0.3), FadeIn(pg), FadeIn(phone, shift=UP * 0.4), rt=0.35)
        self.at(wt("diff", "tell") - 0.15)
        self.P(FadeIn(bubble, scale=0.5, shift=UP * 0.3), rt=0.3)
        self.bob(phone, 0.04, 0.55, rot=0.01)
        tickm = VGroup(Circle(radius=0.32, stroke_width=0, fill_color=MINT, fill_opacity=1),
                       VMobject(stroke_width=9, color=NAVY).set_points_as_corners([[-0.15, 0, 0], [-0.03, -0.13, 0], [0.17, 0.12, 0]]))
        tickm.move_to(scr.get_center() + DOWN * 1.0)
        cpg = self.cal_page(1.25, MINT).move_to([2.2, 2.4, 0])
        cgl = glow(cpg.get_center(), 2.3, MINT, peak=0.3)
        days = ValueTracker(32)
        num = always_redraw(lambda: bold(str(int(round(days.get_value()))), NAVY, 1.15).move_to(cpg[0].get_center() + DOWN * 0.3))
        dl = label("days to go", CREAM, 0.32).move_to([2.2, 0.4, 0])
        self.at(wt("diff", "32") - 0.15)
        num.set_z_index(5)
        self.add(num)
        self.P(FadeIn(cgl), FadeIn(cpg, scale=0.6), FadeIn(tickm, scale=0.4), FadeIn(dl), rt=0.3)
        self.bob(cpg, 0.05, 0.6, rot=0.02)
        self.P(days.animate.set_value(0), rt=1.1, rate_func=linear)
        coins = stack(4, 0.45).move_to([-1.2, -1.75, 0])
        mo = pill("MONEY OUT", MINT, 3.0, 0.8).move_to([1.9, -1.75, 0])
        self.at(wt("diff", "money") - 0.2)
        self.P(FadeIn(coins, shift=RIGHT * 1.2), FadeIn(mo, scale=1.3), rt=0.35)
        self.bob(VGroup(coins, mo), 0.04, 0.7)
        num.clear_updaters()

        # ---------- MONEY: R10,000 for a year: about R660 vs about R200 ----------
        self.at("money")
        old = Group(q, phone, pg, bubble, tickm, cpg, cgl, num, dl, coins, mo)
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(old, rt=0.25)
        tenk = VGroup(stack(6, 0.7), ).move_to([0, 4.6, 0])
        tg = glow(tenk.get_center(), 2.3, GOLD, peak=0.3)
        tp = pill("R10 000 FOR ONE YEAR", GOLD, 6.4, 0.9).move_to([0, 2.95, 0])
        self.P(sg, FadeIn(tg), FadeIn(tenk, shift=DOWN * 0.5), FadeIn(tp, scale=1.2), rt=0.4)
        self.bob(tenk, 0.06, 0.55, rot=0.02)
        x0, full = -3.9, 5.0
        tr_n, tr_s = ValueTracker(0), ValueTracker(0)
        lab_n = label("32-day notice, 6.45%", CREAM, 0.32).move_to([x0, 1.75, 0], aligned_edge=LEFT)
        lab_s = label("Everyday savings, 2%", CREAM, 0.32).move_to([x0, -0.15, 0], aligned_edge=LEFT)
        bar_n = always_redraw(lambda: RoundedRectangle(corner_radius=0.3, width=max(0.6, full * tr_n.get_value() / 664), height=0.75,
                                                       stroke_width=0, fill_color=MINT, fill_opacity=1).move_to([x0, 0.95, 0], aligned_edge=LEFT))
        bar_s = always_redraw(lambda: RoundedRectangle(corner_radius=0.3, width=max(0.6, full * tr_s.get_value() / 664), height=0.75,
                                                       stroke_width=0, fill_color=CORAL, fill_opacity=1).move_to([x0, -0.95, 0], aligned_edge=LEFT))
        c_n = always_redraw(lambda: bold(f"+R{int(round(tr_n.get_value()))}", MINT, 0.8).next_to(bar_n, RIGHT, buff=0.25))
        c_s = always_redraw(lambda: bold(f"+R{int(round(tr_s.get_value()))}", CORAL, 0.8).next_to(bar_s, RIGHT, buff=0.25))
        self.at(wt("money", "year") - 0.2)
        self.add(bar_n, c_n, bar_s); self.P(FadeIn(lab_n), FadeIn(lab_s), rt=0.3)
        self.at(wt("money", "660") - 0.7)
        self.P(tr_n.animate.set_value(660), rt=0.9, rate_func=smooth)
        self.at(wt("money", "200") - 0.6)
        self.add(c_s)
        self.P(tr_s.animate.set_value(200), rt=0.6, rate_func=smooth)
        ab = label("about, after one year", CREAM, 0.32).set_opacity(0.85).move_to([0, -2.1, 0])
        self.P(FadeIn(ab), Indicate(c_n, scale_factor=1.15, color=MINT), rt=0.4)
        for m in (bar_n, bar_s, c_n, c_s):
            m.clear_updaters()
        self.bob(VGroup(bar_n, c_n, lab_n), 0.03, 0.6); self.bob(VGroup(bar_s, c_s, lab_s), 0.03, 0.55)

        # ---------- PLAN: money you can plan a month ahead ----------
        self.at("plan")
        old = Group(tenk, tg, tp, lab_n, lab_s, bar_n, bar_s, c_n, c_s, ab, src)
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(old, rt=0.25)
        h1 = fitw(bold("MONEY YOU CAN PLAN", CREAM, 0.9), 7.6).move_to([0, 5.9, 0])
        h2 = fitw(bold("A MONTH AHEAD", GOLD, 0.9), 7.6).move_to([0, 4.85, 0])
        self.bob(VGroup(h1, h2), 0.03, 0.45)
        pc = self.cal_page(1.5, GOLD).move_to([0, 1.7, 0])
        pcn = bold("+1", NAVY, 1.1).move_to(pc[0].get_center() + DOWN * 0.35)
        pcl = label("month", CREAM, 0.34).next_to(pc, DOWN, buff=0.15)
        pcg = glow(pc.get_center(), 2.6, GOLD, peak=0.3)
        pcal = VGroup(pcg, pc, pcn, pcl)
        self.P(sg, FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2, shift=DOWN * 0.3), FadeIn(pcal, scale=0.5), rt=0.4)
        self.bob(pcal, 0.06, 0.6, rot=0.03)
        self.at(wt("plan", "school") - 0.3)
        pcal.clear_updaters()
        self.P(FadeOut(pcal, scale=0.6), rt=0.25)
        # school: book stack; trip: suitcase; bills: envelope
        book = VGroup(*[RoundedRectangle(corner_radius=0.08, width=1.5 - 0.15 * i, height=0.34, stroke_width=0, fill_color=c,
                                         fill_opacity=1).shift(UP * 0.38 * i + RIGHT * 0.06 * i) for i, c in enumerate((CORAL, CYAN, GOLD))])
        case = VGroup(RoundedRectangle(corner_radius=0.2, width=1.6, height=1.15, stroke_width=0, fill_color=ORANGE, fill_opacity=1),
                      RoundedRectangle(corner_radius=0.1, width=0.6, height=0.4, stroke_width=10, color=ORANGE_D, fill_opacity=0).shift(UP * 0.7),
                      Line([-0.45, -0.55, 0], [-0.45, 0.55, 0], stroke_width=8, color=ORANGE_D),
                      Line([0.45, -0.55, 0], [0.45, 0.55, 0], stroke_width=8, color=ORANGE_D))
        env = VGroup(RoundedRectangle(corner_radius=0.12, width=1.7, height=1.15, stroke_width=0, fill_color=CREAM, fill_opacity=1),
                     VMobject(stroke_width=8, color=VIOLET_D).set_points_as_corners([[-0.8, 0.5, 0], [0, -0.1, 0], [0.8, 0.5, 0]]),
                     pill("R", CORAL, 0.55, 0.42, CREAM).move_to([0.55, -0.3, 0]))
        badges = []
        for (ic, txt, col, word), x in zip(((book, "SCHOOL FEES", CYAN, "school"), (case, "A TRIP", ORANGE, "trip"),
                                            (env, "NEXT YEAR'S BILLS", PINK, "bills")), (-2.85, 0, 2.85)):
            disc = Circle(radius=1.25, stroke_width=0, fill_color=PANEL, fill_opacity=0.95)
            g = glow([0, 0, 0], 1.7, col, peak=0.3)
            ic2 = ic.copy().move_to(disc)
            lb = fitw(label(txt, CREAM, 0.3), 2.7).next_to(disc, DOWN, buff=0.22)
            grp = VGroup(g, disc, ic2, lb).move_to([x, 1.6, 0], aligned_edge=ORIGIN)
            grp.shift([x - disc.get_center()[0], 1.6 - disc.get_center()[1], 0])
            badges.append((grp, word))
        for grp, word in badges:
            self.at(wt("plan", word) - 0.15)
            self.P(FadeIn(grp, scale=0.5, shift=UP * 0.3), rt=0.3)
            self.bob(grp, 0.06, 0.6 + random.random() * 0.3, rot=0.02)
        arrow_p = pill("PLAN AHEAD, EARN MORE", MINT, 6.6, 0.85).move_to([0, -1.75, 0])
        self.P(FadeIn(arrow_p, shift=UP * 0.3), rt=0.3)
        self.bob(arrow_p, 0.03, 0.5)

        # ---------- EMERG: not emergency money ----------
        self.at("emerg")
        old = Group(h1, h2, *[g for g, _ in badges], arrow_p)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(old, rt=0.25)
        nh = fitw(bold("NOT YOUR EMERGENCY MONEY", CORAL, 0.8), 7.8).move_to([0, 5.9, 0])
        self.P(sg, FadeIn(nh, shift=DOWN * 0.3), rt=0.35)
        tank = VGroup(RoundedRectangle(corner_radius=0.9, width=4.6, height=1.9, stroke_width=0, fill_color="#C9D3E8", fill_opacity=1),
                      RoundedRectangle(corner_radius=0.2, width=3.6, height=0.25, stroke_width=0, fill_color="#9AA8C7", fill_opacity=1).shift(UP * 0.55),
                      Circle(radius=0.28, stroke_width=0, fill_color=CORAL, fill_opacity=1).shift(RIGHT * 1.5 + DOWN * 0.2))
        pipe = VGroup(RoundedRectangle(corner_radius=0.1, width=0.3, height=1.3, stroke_width=0, fill_color="#9AA8C7", fill_opacity=1).shift(LEFT * 1.4 + DOWN * 1.5))
        geyser = VGroup(pipe, tank).move_to([0, 2.6, 0])
        gg = glow(geyser.get_center(), 3.0, CORAL, peak=0.25)
        self.P(FadeIn(gg), FadeIn(geyser, shift=DOWN * 0.4), rt=0.35)
        self.bob(geyser, 0.04, 0.5)
        self.at(wt("emerg", "burst") - 0.2)
        tc = tank.get_center()
        crack = VMobject(stroke_width=10, color=NAVY).set_points_as_corners([tc + np.array(p) for p in ([0.2, 0.7, 0], [0.45, 0.2, 0], [0.15, -0.2, 0], [0.5, -0.7, 0])])
        drops = VGroup()
        for i in range(14):
            d = Ellipse(width=0.16, height=0.26, stroke_width=0, fill_color=CYAN, fill_opacity=0.95)
            d.ph = i / 14; d.ang = random.uniform(-0.9, 0.9)
            d.add_updater(lambda m: m.move_to([0.35 + 2.6 * ((clock.get_value() * 0.9 + m.ph) % 1) * math.sin(m.ang),
                                               2.9 + 1.6 * ((clock.get_value() * 0.9 + m.ph) % 1) * math.cos(m.ang)
                                               - 3.2 * ((clock.get_value() * 0.9 + m.ph) % 1) ** 2, 0]))
            drops.add(d)
        self.P(Create(crack), Wiggle(geyser, scale_value=1.04, rotation_angle=0.02 * TAU), rt=0.35)
        geyser.add(crack)
        self.add(drops)
        self.at(wt("emerg", "wait") - 0.15)
        cpx = self.cal_page(0.75, CORAL).move_to([-2.6, -1.4, 0])
        cnx = bold("32", NAVY, 0.7).move_to(cpx[0].get_center() + DOWN * 0.18)
        xx = VGroup(Line([-0.75, 0.75, 0], [0.75, -0.75, 0], stroke_width=18, color=CORAL),
                    Line([-0.75, -0.75, 0], [0.75, 0.75, 0], stroke_width=18, color=CORAL)).move_to(cpx)
        ww = fitw(bold("IT WON'T WAIT", CREAM, 0.75), 4.4).move_to([1.3, -1.0, 0])
        kr = fitw(label("keep it where you can reach it fast", CREAM, 0.28), 4.6).set_opacity(0.85).move_to([1.3, -1.85, 0])
        self.P(FadeIn(VGroup(cpx, cnx), scale=0.6), FadeIn(ww, shift=LEFT * 0.3), FadeIn(kr), rt=0.3)
        self.P(Create(xx), rt=0.25)
        self.bob(VGroup(cpx, cnx, xx), 0.05, 0.8, rot=0.03)

        # ---------- CHECK: rates move with the market ----------
        self.at("check")
        for d in drops:
            d.clear_updaters()
        old = Group(nh, geyser, gg, drops, cpx, cnx, xx, ww, kr)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.25)
        wave = always_redraw(lambda: FunctionGraph(lambda x: 4.6 + 0.45 * math.sin(1.3 * x + clock.get_value() * 2.0)
                                                   + 0.2 * math.sin(3.1 * x - clock.get_value()), x_range=[-4.3, 4.3],
                                                   color=CYAN, stroke_width=10))
        ml = label("the market", CREAM, 0.3).set_opacity(0.8).move_to([0, 3.55, 0])
        card = RoundedRectangle(corner_radius=0.4, width=6.4, height=3.4, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([0, 0.9, 0])
        cg2 = glow(card.get_center(), 3.4, GOLD, peak=0.25)
        ct = label("32-day notice rate", NAVY, 0.36).move_to(card.get_top() + DOWN * 0.6)
        rv = ValueTracker(6.45)
        rate = always_redraw(lambda: bold(f"{rv.get_value():.2f}%", VIOLET_D, 1.3).move_to(card.get_center() + DOWN * 0.35))
        self.P(sg, FadeIn(cg2), FadeIn(card, shift=UP * 0.4), FadeIn(ct), FadeIn(ml), rt=0.35)
        self.add(wave, rate, rv)
        rv.add_updater(lambda m, dt: m.set_value(6.45 + 0.3 * math.sin(clock.get_value() * 2.0)))
        mag = VGroup(Circle(radius=0.85, stroke_width=22, color=GOLD, fill_color=CREAM, fill_opacity=0.15),
                     Line([0.6, -0.6, 0], [1.4, -1.4, 0], stroke_width=30, color=GOLD))
        mag.move_to([2.4, 0.2, 0])
        mag.add_updater(lambda m: m.move_to([1.6 + 0.9 * math.sin(clock.get_value() * 1.4), 0.3 + 0.3 * math.cos(clock.get_value() * 1.9), 0]))
        self.at(wt("check", "check") - 0.15)
        self.add(mag); self.P(FadeIn(mag, scale=0.5), rt=0.25)
        tp2 = pill("CHECK ON THE DAY YOU OPEN ONE", GOLD, 7.8, 0.85).move_to([0, -1.75, 0])
        self.P(FadeIn(tp2, shift=UP * 0.3), rt=0.3)
        self.bob(tp2, 0.03, 0.6); self.bob(card, 0.03, 0.5)

        # ---------- GUIDE: three steps, full guide ----------
        self.at("guide")
        rv.clear_updaters(); rate.clear_updaters(); wave.clear_updaters(); mag.clear_updaters()
        old = Group(wave, ml, card, cg2, ct, rate, mag, tp2)
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(old, rt=0.25)
        steps = []
        for i, (txt, col, word, h) in enumerate((("SAVINGS", CORAL, "savings", 1.3), ("NOTICE", CYAN, "notice", 2.4),
                                                 ("FIXED DEPOSIT", MINT, "fixed", 3.5))):
            blk = RoundedRectangle(corner_radius=0.25, width=2.55, height=h, stroke_width=0, fill_color=col, fill_opacity=1)
            blk.move_to([-2.75 + i * 2.75, -1.6 + h / 2, 0])
            tx = fitw(bold(txt, CREAM, 0.48), 2.6).next_to(blk, UP, buff=0.18)
            steps.append((VGroup(blk, tx), word))
        for s, word in steps:
            self.at(wt("guide", word) - 0.15)
            self.P(FadeIn(s, shift=UP * 0.6), rt=0.28)
        coin = coin_disc(0.42)
        tops = [s[1].get_top() + UP * 0.3 for s, _ in steps]
        coin.add_updater(lambda m: m.move_to(tops[int(clock.get_value() * 1.5) % 3] + UP * 0.6 * abs(math.sin(clock.get_value() * 1.5 * PI))))
        self.add(coin)
        self.at(wt("guide", "full") - 0.15)
        gp = pill("FULL GUIDE ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 5.0, 0])
        lnote = label("Capitec logo shown only to identify the bank", CREAM, 0.27).set_opacity(0.8).move_to([0, -2.15, 0])
        disc = label("General information, not financial advice", CREAM, 0.27).set_opacity(0.8).move_to([0, -2.6, 0])
        self.P(FadeIn(gp, scale=1.3), FadeIn(lnote), FadeIn(disc), rt=0.35)
        self.bob(gp, 0.04, 0.6)

        # ---------- LOOP: rebuild the title frame ----------
        self.at("loop")
        coin.clear_updaters()
        old = Group(*[s for s, _ in steps], coin, gp, lnote, disc)
        hero, l1, l2, sub = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(hero, shift=DOWN * 0.4),
               FadeIn(l1, scale=0.8), FadeIn(l2, shift=UP * 0.3), FadeIn(sub, shift=UP * 0.2), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        self.bob(hero[:2], 0.08, 0.5, rot=0.01); self.bob(hero[2:], 0.1, 0.65, rot=0.03)
        self.bob(l1, 0.05, 0.5); self.bob(sub, 0.04, 0.4)
        self.at(END - 0.02)
