"""Short 039: cost per wear. R60 shirt worn 10 times = R6 a wear; R150 shirt worn 60 times = R2.50 a wear (illustration).
From main16 (How PEP and Mr Price sell so cheap). Bright flat look: deep grounds, vivid rounded shapes, glow, gold accent,
motion in every frame, no split-flap tiles, nothing cut by an edge. PEP and Mr Price logos only to identify the companies."""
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

# palette: deep rich grounds, vivid flat foregrounds, the channel's gold as the accent
INDIGO_T, INDIGO_B = "#2A1B78", "#0B1F4D"
TEAL_T, TEAL_B = "#0B5E73", "#0A2347"
PLUM_T, PLUM_B = "#5A1A78", "#1A1150"
CREAM = "#FFF6E5"
GOLD = "#F7BE33"
GOLD_D = "#D99A12"
GOLD_L = "#FFE08A"
CORAL = "#FF6B5E"
CORAL_D = "#D9473B"
MINT = "#3BE8A0"
MINT_D = "#1FB77A"
CYAN = "#4DE1FF"
PINK = "#FF5FA2"
VIOLET = "#8C6BFF"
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


def coin(r=0.45, txt="R"):
    rim = Circle(radius=r, stroke_width=0, fill_color=GOLD_D, fill_opacity=1)
    face = Circle(radius=r * 0.84, stroke_width=0, fill_color=GOLD, fill_opacity=1)
    shine = Arc(radius=r * 0.62, start_angle=PI * 0.55, angle=PI * 0.5, stroke_width=r * 9, color=GOLD_L)
    t = fitw(bold(txt, "#7A4A00", r * 0.75), r * 1.4)
    return VGroup(rim, face, shine, t.move_to(face))


def wt(key, word, nth=1):
    s, e = CUE[key]
    k = 0
    for w in WORDS:
        tok = w[0].lower().strip(".,'?:")
        ok = (tok == word.lower()) if word[0].isdigit() else tok.startswith(word.lower())
        if s - 0.01 <= w[1] <= e + 0.01 and ok:
            k += 1
            if k == nth:
                return w[1]
    raise KeyError((key, word))


def rnd(v):
    return "R" + f"{int(round(v)):,}".replace(",", " ")


GREEN_T, GREEN_B = "#0E6E6A", "#0A2546"
MAG_T, MAG_B = "#7A1B6E", "#1E0F4F"
ORANGE = "#FF9F43"
ORANGE_D = "#E07A1A"
CYAN_D = "#22B3D6"
HERE_IMG = os.path.join(HERE, "img")


def tshirt(color, dark, s=1.0):
    pts = [[-0.75, 1.55], [-0.25, 1.55], [0, 1.25], [0.25, 1.55], [0.75, 1.55], [1.95, 0.85], [1.45, 0.0],
           [1.05, 0.25], [1.05, -1.65], [-1.05, -1.65], [-1.05, 0.25], [-1.45, 0.0], [-1.95, 0.85]]
    body = Polygon(*[[x * s, y * s, 0] for x, y in pts], stroke_width=0, fill_color=color,
                   fill_opacity=1).round_corners(0.16 * s)
    shade = Polygon(*[[x * s, y * s, 0] for x, y in [[0.45, 1.5], [0.75, 1.55], [1.05, 1.3], [1.05, -1.65], [0.45, -1.65]]],
                    stroke_width=0, fill_color=dark, fill_opacity=0.55).round_corners(0.1 * s)
    collar = Arc(radius=0.36 * s, start_angle=PI * 1.12, angle=PI * 0.76, stroke_width=10 * s, color=dark).move_to([0, 1.38 * s, 0])
    shine = RoundedRectangle(corner_radius=0.1 * s, width=0.22 * s, height=1.6 * s, stroke_width=0, fill_color=CREAM,
                             fill_opacity=0.25).move_to([-0.6 * s, -0.25 * s, 0])
    return VGroup(body, shade, collar, shine)


def tag(txt, color=GOLD, tc=NAVY, h=0.95):
    t = bold(txt, tc, h * 0.62)
    w = t.width + 0.9
    r = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_width=0, fill_color=color, fill_opacity=1)
    hole = Circle(radius=h * 0.12, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to(r.get_left() + RIGHT * 0.25)
    t.move_to(r.get_center() + RIGHT * 0.15)
    return VGroup(r, hole, t)


def shoe(color, s=1.0):
    upper = RoundedRectangle(corner_radius=0.55 * s, width=2.6 * s, height=1.3 * s, stroke_width=0, fill_color=color,
                             fill_opacity=1).move_to([-0.15 * s, 0.25 * s, 0])
    toe = Ellipse(width=1.9 * s, height=1.0 * s, stroke_width=0, fill_color=color, fill_opacity=1).move_to([0.75 * s, -0.05 * s, 0])
    sole = RoundedRectangle(corner_radius=0.18 * s, width=3.5 * s, height=0.38 * s, stroke_width=0, fill_color=CREAM,
                            fill_opacity=1).move_to([0.2 * s, -0.5 * s, 0])
    lace = VGroup(*[Line([(x - 0.25) * s, 0.75 * s, 0], [(x + 0.25) * s, 0.55 * s, 0], stroke_width=7 * s, color=CREAM)
                    for x in (0.0, 0.45, 0.9)])
    return VGroup(upper, toe, sole, lace)


def jacket(color, dark, s=1.0):
    j = tshirt(color, dark, s)
    sl = VGroup(*[RoundedRectangle(corner_radius=0.25 * s, width=0.6 * s, height=2.3 * s, stroke_width=0, fill_color=color,
                                   fill_opacity=1).rotate(a).move_to([x * s, -0.25 * s, 0]) for x, a in ((-1.55, -0.25), (1.55, 0.25))])
    zip_ = Line([0, 1.2 * s, 0], [0, -1.6 * s, 0], stroke_width=8 * s, color=GOLD)
    pk = VGroup(*[RoundedRectangle(corner_radius=0.08 * s, width=0.55 * s, height=0.12 * s, stroke_width=0, fill_color=dark,
                                   fill_opacity=1).move_to([x * s, -0.7 * s, 0]) for x in (-0.55, 0.55)])
    return VGroup(sl, j, zip_, pk)


def partyhat(s=1.0):
    h = Polygon([-0.8 * s, -0.9 * s, 0], [0.8 * s, -0.9 * s, 0], [0, 1.1 * s, 0], stroke_width=0, fill_color=PINK,
                fill_opacity=1).round_corners(0.12 * s)
    stripes = VGroup(*[Line([-0.55 * s + d * s, -0.9 * s + 0.1 * s, 0], [-0.1 * s + d * s * 0.4, 0.55 * s, 0],
                            stroke_width=9 * s, color=GOLD) for d in (0.25, 0.75)])
    pom = Circle(radius=0.22 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to([0, 1.15 * s, 0])
    return VGroup(h, stripes, pom)


def logo_card(path, w):
    img = ImageMobject(path)
    img.scale_to_fit_width(w * 0.78)
    card = RoundedRectangle(corner_radius=0.3, width=w, height=img.height + w * 0.22 * 1.2, stroke_width=0,
                            fill_color="#FFFFFF", fill_opacity=1)
    img.move_to(card)
    return Group(card, img)


class MFZ_COST_PER_WEAR(Scene):
    def P(self, *anims, rt=1.0, **kw):
        self.play(*anims, run_time=rt, **kw)
        self.t += rt

    def W(self, dt):
        if dt > 1e-3:
            self.wait(dt)
            self.t += dt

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

    def hook_layout(self):
        a = tshirt(CORAL, CORAL_D, 0.95).move_to([-2.1, 3.1, 0]).rotate(0.06)
        b = tshirt(CYAN, CYAN_D, 0.95).move_to([2.1, 3.1, 0]).rotate(-0.06)
        ga = glow(a.get_center(), 2.2, CORAL, peak=0.3)
        gb = glow(b.get_center(), 2.2, CYAN, peak=0.3)
        ta = tag("R60", GOLD).move_to(a.get_center() + DOWN * 1.95 + LEFT * 0.1)
        tb = tag("R150", GOLD).move_to(b.get_center() + DOWN * 1.95 + RIGHT * 0.1)
        sh = VGroup(VGroup(ga, a, ta), VGroup(gb, b, tb))
        l1 = VGroup(bold("R6", CORAL, 1.45), bold("vs", CREAM, 0.8), bold("R2.50", MINT, 1.45)).arrange(RIGHT, buff=0.35)
        fitw(l1, 7.6).move_to([0, -0.65, 0])
        l2 = fitw(bold("A WEAR", CREAM, 0.95), 7.0).move_to([0, -1.9, 0])
        sub = pill("THE CHEAP SHIRT COSTS MORE", GOLD, 7.6, 0.85).move_to([0, -3.1, 0])
        return sh, l1, l2, sub

    def construct(self):
        random.seed(39)
        self.t = 0.0

        def ground(c1, c2):
            r = Rectangle(width=9.4, height=16.4, stroke_width=0)
            r.set_fill(color=[c2, c1], opacity=1)
            r.set_sheen_direction(UP)
            return r
        bg = ground(INDIGO_T, INDIGO_B).set_z_index(-20)
        self.add(bg)
        clock = ValueTracker(0)
        clock.add_updater(lambda m, dt: m.increment_value(dt))
        self.add(clock)
        blobs = VGroup()
        for i, (c, x, y, r) in enumerate([(PINK, -3.0, 5.0, 3.2), (CYAN, 3.2, -1.0, 3.0), (VIOLET, -2.6, -5.5, 3.4),
                                          (GOLD, 3.0, 6.5, 2.2)]):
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
        sh, l1, l2, sub = self.hook_layout()
        self.add(sh, l1, l2, sub)
        self.bob(sh[0], 0.1, 0.5, rot=0.02); self.bob(sh[1], 0.1, 0.55, rot=0.02)
        self.bob(l1, 0.05, 0.5); self.bob(sub, 0.04, 0.4)
        self.W(0.25)
        self.P(Indicate(l1[0], scale_factor=1.15, color=CORAL), rt=0.6)
        self.at(wt("hook", "cost") - 0.1)
        self.P(Indicate(sub, scale_factor=1.08), rt=0.6)

        # ---------- SHIRT A: R60, 10 wears, R6 a wear ----------
        self.at("shirtA")
        self.clear(sh, l1, l2, sub, rt=0.3)
        A = tshirt(CORAL, CORAL_D, 1.3).move_to([-0.3, 3.65, 0])
        ag = glow(A.get_center(), 3.3, CORAL, peak=0.3)
        lab = pill("SHIRT A", CREAM, 3.0, 0.75).move_to([0, 6.3, 0])
        ex = label("Example: an illustration", CREAM, 0.3).set_opacity(0.8).move_to([0, -3.2, 0])
        self.P(FadeIn(ag), FadeIn(A, scale=0.6, shift=UP * 0.5), FadeIn(lab, shift=DOWN * 0.3), FadeIn(ex), rt=0.45)
        self.bob(A, 0.08, 0.5, rot=0.015); self.bob(lab, 0.03, 0.4)
        self.at(wt("shirtA", "60") - 0.15)
        ta = tag("R60", GOLD, h=1.2).move_to([2.75, 3.0, 0]).rotate(-0.15)
        self.P(FadeIn(ta, scale=1.6), rt=0.35)
        self.bob(ta, 0.06, 0.7, rot=0.03)
        self.at(wt("shirtA", "10") - 0.25)
        ticks = VGroup(*[RoundedRectangle(corner_radius=0.12, width=0.62, height=0.62, stroke_width=0, fill_color="#3A2E8A",
                                          fill_opacity=1) for _ in range(10)]).arrange_in_grid(2, 5, buff=0.22).move_to([0, -0.15, 0])
        hdr = label("WEARS", GOLD_L, 0.36).next_to(ticks, UP, buff=0.22)
        self.add(ticks, hdr)
        fills = [t.animate.set_fill(GOLD) for t in ticks]
        self.P(FadeIn(hdr), LaggedStart(*fills, lag_ratio=0.12), rt=0.8)
        # wear and tear: holes and a frayed hem appear
        holes = VGroup(*[Circle(radius=r, stroke_width=0, fill_color=INDIGO_B, fill_opacity=1).move_to(A.get_center() + v)
                         for r, v in ((0.22, [0.55, -0.6, 0]), (0.14, [-0.35, -1.25, 0]), (0.1, [0.2, 0.5, 0]))])
        holes.set_z_index(3)
        self.P(LaggedStart(*[GrowFromCenter(h) for h in holes], lag_ratio=0.3), rt=0.6)
        A.add(holes)
        self.at(wt("shirtA", "6") - 0.3)
        eq = VGroup(bold("R60", GOLD, 0.95), bold("÷", CREAM, 0.8), bold("10", CREAM, 0.95), bold("=", CREAM, 0.8),
                    bold("R6", CORAL, 1.3)).arrange(RIGHT, buff=0.28).move_to([0, -1.75, 0])
        aw = label("a wear", CREAM, 0.42).next_to(eq, DOWN, buff=0.12)
        egl = glow(eq[-1].get_center(), 1.3, CORAL, peak=0.4)
        self.P(FadeIn(eq, shift=UP * 0.3), FadeIn(aw), FadeIn(egl), rt=0.45)
        self.P(Indicate(eq[-1], scale_factor=1.25, color=CORAL), rt=0.5)
        self.bob(eq, 0.03, 0.6)

        # ---------- SHIRT B: R150, 60 wears, R2.50 a wear ----------
        self.at("shirtB")
        old = Group(A, ag, lab, ta, ticks, hdr, eq, aw, egl)
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(old, rt=0.25)
        B = tshirt(CYAN, CYAN_D, 1.3).move_to([-0.3, 3.65, 0])
        bg2 = glow(B.get_center(), 3.3, CYAN, peak=0.3)
        labb = pill("SHIRT B", CREAM, 3.0, 0.75).move_to([0, 6.3, 0])
        self.P(sg, FadeIn(bg2), FadeIn(B, scale=0.6, shift=UP * 0.5), FadeIn(labb, shift=DOWN * 0.3), rt=0.45)
        self.bob(B, 0.08, 0.5, rot=0.015); self.bob(labb, 0.03, 0.4)
        self.at(wt("shirtB", "150") - 0.15)
        tb = tag("R150", GOLD, h=1.2).move_to([2.65, 3.0, 0]).rotate(-0.15)
        self.P(FadeIn(tb, scale=1.6), rt=0.35)
        self.bob(tb, 0.06, 0.7, rot=0.03)
        self.at(wt("shirtB", "60") - 0.3)
        grid = VGroup(*[RoundedRectangle(corner_radius=0.06, width=0.36, height=0.36, stroke_width=0, fill_color="#0F4A66",
                                         fill_opacity=1) for _ in range(60)]).arrange_in_grid(4, 15, buff=0.1).move_to([0, -0.2, 0])
        fitw(grid, 7.6)
        hdr2 = label("60 WEARS", GOLD_L, 0.36).next_to(grid, UP, buff=0.2)
        self.add(grid, hdr2)
        self.P(FadeIn(hdr2), LaggedStart(*[g.animate.set_fill(MINT) for g in grid], lag_ratio=0.03), rt=1.0)
        self.at(wt("shirtB", "2") - 0.3)
        eqb = VGroup(bold("R150", GOLD, 0.95), bold("÷", CREAM, 0.8), bold("60", CREAM, 0.95), bold("=", CREAM, 0.8),
                     bold("R2.50", MINT, 1.3)).arrange(RIGHT, buff=0.26).move_to([0, -1.75, 0])
        fitw(eqb, 8.2)
        awb = label("a wear", CREAM, 0.42).next_to(eqb, DOWN, buff=0.12)
        eglb = glow(eqb[-1].get_center(), 1.3, MINT, peak=0.4)
        self.P(FadeIn(eqb, shift=UP * 0.3), FadeIn(awb), FadeIn(eglb), rt=0.45)
        self.P(Indicate(eqb[-1], scale_factor=1.2, color=MINT), rt=0.5)
        self.bob(eqb, 0.03, 0.6)

        # ---------- RULE: price / wears ----------
        self.at("rule")
        old = Group(B, bg2, labb, tb, grid, hdr2, eqb, awb, eglb, ex)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(old, rt=0.25)
        hang = VGroup(Arc(radius=0.35, start_angle=-PI * 0.2, angle=PI * 1.3, stroke_width=12, color=CREAM).move_to([0, 5.0, 0]),
                      Polygon([0, 4.6, 0], [-2.4, 3.2, 0], [2.4, 3.2, 0], stroke_width=12, color=CREAM, fill_opacity=0))
        mini = VGroup(tshirt(CORAL, CORAL_D, 0.7).move_to([-1.3, 2.3, 0]), tshirt(CYAN, CYAN_D, 0.7).move_to([1.3, 2.3, 0]))
        hdr3 = fitw(bold("BEFORE YOU BUY", GOLD, 0.9), 7.4).move_to([0, 6.05, 0])
        self.P(sg, FadeIn(hang, shift=DOWN * 0.4), FadeIn(mini, shift=DOWN * 0.4), FadeIn(hdr3, scale=0.8), rt=0.45)
        sway = VGroup(hang, mini)
        sway.add_updater(lambda m, dt: m.rotate(0.12 * math.cos(clock.get_value() * 1.6) * dt, about_point=[0, 5.3, 0]))
        self.bob(hdr3, 0.04, 0.5)
        self.at(wt("rule", "divide") - 0.1)
        frac_t = pill("PRICE", GOLD, 4.2, 1.1).move_to([0, 0.15, 0])
        barl = RoundedRectangle(corner_radius=0.06, width=5.0, height=0.14, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([0, -0.75, 0])
        self.P(FadeIn(frac_t, shift=DOWN * 0.3), GrowFromCenter(barl), rt=0.4)
        self.at(wt("rule", "times") - 0.25)
        frac_b = pill("TIMES YOU'LL WEAR IT", MINT, 6.4, 1.0).move_to([0, -1.65, 0])
        self.P(FadeIn(frac_b, shift=UP * 0.3), rt=0.4)
        self.at(wt("rule", "really") - 0.1)
        res = VGroup(bold("=", CREAM, 0.7), bold("COST PER WEAR", CORAL, 0.8)).arrange(RIGHT, buff=0.25).move_to([0, -2.85, 0])
        self.P(FadeIn(res, scale=1.3), rt=0.4)
        self.bob(VGroup(frac_t, barl, frac_b), 0.04, 0.45)

        # ---------- BASICS / DAILY: two cards ----------
        self.at("basics")
        sway.clear_updaters()
        old = Group(hang, mini, hdr3, frac_t, barl, frac_b, res)
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(old, rt=0.25)
        cardL = RoundedRectangle(corner_radius=0.4, width=8.0, height=4.3, stroke_width=0, fill_color=PANEL, fill_opacity=0.92).move_to([0, 3.55, 0])
        hat = partyhat(0.95).move_to(cardL.get_center() + LEFT * 2.3 + UP * 0.2)
        hg = glow(hat.get_center(), 1.6, PINK, peak=0.35)
        lt = fitw(bold("HARDLY USED?", CREAM, 0.72), 4.4).move_to(cardL.get_center() + RIGHT * 1.35 + UP * 0.7)
        lp = pill("BUY CHEAP", GOLD, 3.9, 0.9).move_to(cardL.get_center() + RIGHT * 1.35 + DOWN * 0.55)
        self.P(sg, FadeIn(cardL, shift=DOWN * 0.3), FadeIn(hg), FadeIn(hat, scale=0.5), FadeIn(lt), rt=0.45)
        self.bob(hat, 0.1, 0.7, rot=0.05)
        self.at(wt("basics", "buy") - 0.15)
        self.P(FadeIn(lp, scale=1.5), rt=0.35)
        self.bob(lp, 0.04, 0.6)
        self.at("daily")
        cardR = RoundedRectangle(corner_radius=0.4, width=8.0, height=4.6, stroke_width=0, fill_color=PANEL, fill_opacity=0.92).move_to([0, -1.25, 0])
        rt_ = fitw(bold("EVERY DAY?", CREAM, 0.72), 6.0).move_to(cardR.get_top() + DOWN * 0.6)
        self.P(FadeIn(cardR, shift=UP * 0.3), FadeIn(rt_), rt=0.4)
        self.at(wt("daily", "school") - 0.15)
        sho = shoe(VIOLET, 0.85).move_to(cardR.get_center() + LEFT * 1.9 + DOWN * 0.35)
        shg = glow(sho.get_center(), 1.5, VIOLET, peak=0.35)
        self.P(FadeIn(shg), FadeIn(sho, shift=RIGHT * 0.6), rt=0.35)
        self.bob(sho, 0.06, 0.8, rot=0.02)
        self.at(wt("daily", "jacket") - 0.2)
        jk = jacket(ORANGE, ORANGE_D, 0.62).move_to(cardR.get_center() + RIGHT * 1.9 + DOWN * 0.3)
        jg = glow(jk.get_center(), 1.5, ORANGE, peak=0.35)
        self.P(FadeIn(jg), FadeIn(jk, shift=LEFT * 0.6), rt=0.35)
        self.bob(jk, 0.06, 0.6, rot=0.02)
        self.at(wt("daily", "quality") - 0.25)
        qp = pill("PAY FOR QUALITY", MINT, 5.6, 0.9).move_to(cardR.get_bottom() + UP * 0.15)
        st = Star(5, outer_radius=0.5, inner_radius=0.22, stroke_width=0, fill_color=GOLD, fill_opacity=1).next_to(qp, RIGHT, buff=-0.35).shift(UP * 0.45)
        self.P(FadeIn(qp, scale=1.5), FadeIn(st, scale=0.3), rt=0.4)
        st.add_updater(lambda m, dt: m.rotate(0.8 * dt))
        self.bob(qp, 0.04, 0.6)

        # ---------- LAW: 6 months, repair / replace / refund ----------
        self.at("law")
        st.clear_updaters()
        old = Group(cardL, hat, hg, lt, lp, cardR, rt_, sho, shg, jk, jg, qp, st)
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(old, rt=0.25)
        cal = RoundedRectangle(corner_radius=0.35, width=4.4, height=4.0, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([0, 3.6, 0])
        ctop = RoundedRectangle(corner_radius=0.35, width=4.4, height=1.1, stroke_width=0, fill_color=CORAL, fill_opacity=1).align_to(cal, UP)
        rings = VGroup(*[RoundedRectangle(corner_radius=0.1, width=0.22, height=0.7, stroke_width=0, fill_color=NAVY,
                                          fill_opacity=1).move_to(ctop.get_top() + [x, 0, 0]) for x in (-1.2, 1.2)])
        num = bold("6", NAVY, 1.8).move_to(cal.get_center() + DOWN * 0.45)
        mo = label("MONTHS", NAVY, 0.36).next_to(num, DOWN, buff=0.08)
        ctitle = bold("FAULTY?", CREAM, 0.55).move_to(ctop)
        calg = glow(cal.get_center(), 3.2, MINT, peak=0.28)
        calv = VGroup(cal, ctop, rings, ctitle, num, mo)
        self.P(sg, FadeIn(calg), FadeIn(calv, scale=0.6, shift=UP * 0.4), rt=0.45)
        self.bob(calv, 0.07, 0.55, rot=0.012)
        self.at(wt("law", "law") - 0.15)
        src = pill("CONSUMER PROTECTION ACT, s56", CYAN, 7.2, 0.72).move_to([0, 0.95, 0])
        self.P(FadeIn(src, shift=DOWN * 0.3), rt=0.35)
        chips = []
        for i, (w, c, key) in enumerate((("REPAIR", GOLD, "repair"), ("REPLACE", CORAL, "replacement"), ("REFUND", MINT, "refund"))):
            ch = pill(w, c, 4.6, 0.95).move_to([0, -0.35 - i * 1.15, 0])
            chips.append((ch, key))
        for ch, key in chips:
            self.at(wt("law", key) - 0.15)
            self.P(FadeIn(ch, shift=LEFT * 0.8, scale=1.2), rt=0.3)
            self.bob(ch, 0.03, 0.6)


        # ---------- GUIDE: PEP and Mr Price logos (identify only) ----------
        self.at("guide")
        old = Group(cal, calg, calv, src, *[c for c, _ in chips])
        sg = swap_ground(INDIGO_T, INDIGO_B)
        self.clear(old, rt=0.25)
        q1 = fitw(bold("HOW DO THEY SELL", CREAM, 0.85), 7.6).move_to([0, 6.0, 0])
        q2 = fitw(bold("SO CHEAP?", GOLD, 1.05), 7.0).move_to([0, 4.95, 0])
        self.P(sg, FadeIn(q1, shift=DOWN * 0.3), FadeIn(q2, scale=0.8), rt=0.35)
        self.bob(VGroup(q1, q2), 0.04, 0.5)
        self.at(wt("guide", "pep") - 0.15)
        pep = logo_card(os.path.join(HERE_IMG, "logo_pep.png"), 3.9).move_to([-2.05, 2.55, 0])
        pg = glow(pep.get_center(), 2.4, CYAN, peak=0.3)
        self.P(FadeIn(pg), FadeIn(pep, scale=0.7), rt=0.3)
        self.at(wt("guide", "mr") - 0.15)
        mrp = logo_card(os.path.join(HERE_IMG, "logo_mrprice.png"), 3.3).move_to([2.15, 2.55, 0])
        mg = glow(mrp.get_center(), 2.4, PINK, peak=0.3)
        self.P(FadeIn(mg), FadeIn(mrp, scale=0.7), rt=0.3)
        lg = Group(pep, mrp)
        lg.add_updater(lambda m, dt: m.shift(UP * 0.05 * math.cos(clock.get_value() * 2.4) * dt * 2.4))
        self.at(wt("guide", "full") - 0.15)
        gp = pill("FULL STORY ON THE CHANNEL", MINT, 7.4, 0.9).move_to([0, -0.05, 0])
        pl = VGroup(Circle(radius=0.55, stroke_width=0, fill_color=CORAL, fill_opacity=1),
                    Triangle(stroke_width=0, fill_color=CREAM, fill_opacity=1).rotate(-PI / 2).scale(0.28).shift(RIGHT * 0.05))
        pl.move_to([0, -1.35, 0])
        note = label("Logos shown only to identify the companies", CREAM, 0.27).set_opacity(0.8).move_to([0, -2.35, 0])
        disc = label("General information, not financial advice", CREAM, 0.27).set_opacity(0.8).move_to([0, -2.8, 0])
        self.P(FadeIn(gp, scale=1.3), FadeIn(pl, scale=0.4), FadeIn(note), FadeIn(disc), rt=0.4)
        pl.add_updater(lambda m: m.set_width(1.1 * (1 + 0.08 * math.sin(clock.get_value() * 6))))

        # ---------- LOOP: rebuild the title frame ----------
        self.at("loop")
        lg.clear_updaters(); pl.clear_updaters()
        old = Group(q1, q2, pep, pg, mrp, mg, gp, pl, note, disc)
        sh, l1, l2, sub = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(sh, shift=DOWN * 0.4), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        self.bob(sh[0], 0.1, 0.5, rot=0.02); self.bob(sh[1], 0.1, 0.55, rot=0.02)
        self.at(wt("loop", "remember") - 0.35)
        self.P(FadeIn(l1, scale=0.8), FadeIn(l2, shift=UP * 0.3), FadeIn(sub, shift=UP * 0.2), rt=0.5)
        self.bob(l1, 0.05, 0.5); self.bob(sub, 0.04, 0.4)
        self.at(END - 0.02)
