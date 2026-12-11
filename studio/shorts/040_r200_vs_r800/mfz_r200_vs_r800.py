"""Short 040: same R10,000 for a year: about R200 in everyday savings (Capitec 2.00%) vs about R800 in a 12-month fixed
deposit at about 8% (example rate). Built from main17 (savings vs money market vs fixed deposit).
Bright flat look: deep grounds, vivid rounded shapes, glow, gold accent, motion in every frame, no split-flap tiles,
nothing cut by an edge. Capitec logo only to identify the bank whose rate is quoted."""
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


class MFZ_R200_VS_R800(Scene):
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
        j = jar(CORAL, 0.95).move_to([-2.1, 3.5, 0])
        js = stack(2, 0.5).move_to(j[0].get_bottom() + UP * 0.45)
        gj = glow(j.get_center(), 2.1, CORAL, peak=0.28)
        sf = safe(VIOLET, VIOLET_D, 0.95).move_to([2.1, 3.35, 0])
        ss = stack(8, 0.5).move_to(sf.get_top() + UP * 0.75)
        gs = glow(sf.get_center(), 2.3, MINT, peak=0.28)
        lj = pill("SAVINGS", CORAL, 2.9, 0.62).move_to([-2.1, 1.45, 0])
        ls = pill("FIXED DEPOSIT", MINT, 3.3, 0.62).move_to([2.1, 1.45, 0])
        left = VGroup(gj, j, js, lj)
        right = VGroup(gs, sf, ss, ls)
        l1 = VGroup(bold("R200", CORAL, 1.55), bold("vs", CREAM, 0.8), bold("R800", MINT, 1.55)).arrange(RIGHT, buff=0.35)
        fitw(l1, 7.8).move_to([0, -0.35, 0])
        l2 = fitw(bold("SAME R10 000, ONE YEAR", CREAM, 0.78), 7.6).move_to([0, -1.6, 0])
        sub = pill("WHERE YOU KEEP IT MATTERS", GOLD, 7.6, 0.85).move_to([0, -2.8, 0])
        return VGroup(left, right), l1, l2, sub

    def counter(self, tracker, color, h, pos, prefix="+R"):
        return always_redraw(lambda: bold(f"{prefix}{int(round(tracker.get_value()))}", color, h).move_to(pos))

    def construct(self):
        random.seed(40)
        self.t = 0.0

        def ground(c1, c2):
            r = Rectangle(width=9.4, height=16.4, stroke_width=0)
            r.set_fill(color=[c2, c1], opacity=1)
            r.set_sheen_direction(UP)
            return r
        bg = ground(NAVY_T, NAVY_B).set_z_index(-20)
        self.add(bg)
        clock = ValueTracker(0)
        clock.add_updater(lambda m, dt: m.increment_value(dt))
        self.add(clock)
        blobs = VGroup()
        for i, (c, x, y, r) in enumerate([(CYAN, -3.0, 5.2, 3.2), (PINK, 3.2, -0.5, 3.0), (MINT, -2.6, -5.5, 3.4),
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
        sh, l1, l2, sub = self.hook_layout()
        self.add(sh, l1, l2, sub)
        self.bob(sh[0], 0.1, 0.5, rot=0.015); self.bob(sh[1], 0.1, 0.55, rot=0.015)
        self.bob(l1, 0.05, 0.5); self.bob(sub, 0.04, 0.4)
        self.W(0.25)
        self.P(Indicate(l1[2], scale_factor=1.15, color=MINT), rt=0.6)
        self.at(wt("hook", "four") - 0.1)
        self.P(Indicate(sub, scale_factor=1.08), Indicate(sh[1][2], scale_factor=1.1), rt=0.6)

        # ---------- SAVINGS: Capitec everyday savings, 2%, about R200 ----------
        self.at("savings")
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(sh, l1, l2, sub, rt=0.3)
        cap = logo_card(os.path.join(HERE_IMG, "logo_capitec.png"), 3.6).move_to([0, 5.15, 0])
        capg = glow(cap.get_center(), 2.4, CYAN, peak=0.28)
        capn = label("Everyday savings, under R25 000", CREAM, 0.3).set_opacity(0.85).move_to([0, 3.45, 0])
        self.P(sg, FadeIn(capg), FadeIn(cap, scale=0.7), FadeIn(capn), rt=0.4)
        self.bob(cap, 0.05, 0.45)
        J = jar(CORAL, 1.25).move_to([-1.5, 1.15, 0])
        jg = glow(J.get_center(), 2.6, CORAL, peak=0.28)
        base = stack(4, 0.62).move_to(J[0].get_bottom() + UP * 0.75)
        tenk = pill("R10 000", GOLD, 2.6, 0.75).move_to(J.get_center() + UP * 0.1)
        self.at(wt("savings", "everyday") - 0.1)
        self.P(FadeIn(jg), FadeIn(J, shift=UP * 0.4), FadeIn(base, shift=DOWN * 0.6), FadeIn(tenk, scale=0.6), rt=0.45)
        self.bob(VGroup(J, base, tenk), 0.06, 0.5, rot=0.01)
        self.at(wt("savings", "2") - 0.15)
        pct = VGroup(Circle(radius=1.05, stroke_width=0, fill_color=CORAL, fill_opacity=1), bold("2%", CREAM, 0.95))
        pct[1].move_to(pct[0]); pct.move_to([2.15, 1.85, 0])
        pl = label("a year", CREAM, 0.34).next_to(pct, DOWN, buff=0.15)
        self.P(FadeIn(pct, scale=1.6), FadeIn(pl), rt=0.35)
        self.bob(pct, 0.06, 0.7, rot=0.03)
        self.at(wt("savings", "year") - 0.1)
        cal = VGroup()
        self.P(Indicate(pl, scale_factor=1.3, color=GOLD_L), rt=0.35)
        self.at(wt("savings", "200") - 0.6)
        tv = ValueTracker(0)
        ctr = self.counter(tv, CORAL, 1.5, [0, -1.75, 0])
        cg = glow([0, -1.75, 0], 1.9, CORAL, peak=0.35)
        drop = stack(1, 0.62).move_to(J[0].get_top() + UP * 1.2)
        self.add(cg, ctr, drop)
        self.P(tv.animate.set_value(200), drop.animate.move_to(base.get_top() + UP * 0.1), rt=0.6,
               rate_func=smooth)
        ab = label("about, after one year", CREAM, 0.32).set_opacity(0.85).move_to([0, -2.75, 0])
        src1 = label("Capitec rate effective 3 Jul 2026", CREAM, 0.26).set_opacity(0.7).move_to([0, -6.3, 0])
        self.P(FadeIn(ab), FadeIn(src1), Indicate(ctr, scale_factor=1.15, color=CORAL), rt=0.45)
        ctr.clear_updaters()

        # ---------- FIXED: 12-month fixed deposit, about 8%, about R800 ----------
        self.at("fixed")
        old = Group(cap, capg, capn, J, jg, base, tenk, pct, pl, cal, ctr, cg, drop, ab, src1)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(old, rt=0.25)
        S = safe(VIOLET, VIOLET_D, 1.2).move_to([0, 3.3, 0])
        sgl = glow(S.get_center(), 3.2, MINT, peak=0.3)
        hdr = fitw(bold("12-MONTH FIXED DEPOSIT", GOLD, 0.7), 7.6).move_to([0, 6.3, 0])
        self.P(sg, FadeIn(sgl), FadeIn(S, scale=0.6, shift=UP * 0.4), FadeIn(hdr, shift=DOWN * 0.3), rt=0.45)
        self.bob(S, 0.06, 0.5, rot=0.01)
        S.dial.add_updater(lambda m, dt: m.rotate(0.9 * dt))
        months = VGroup(*[Circle(radius=0.2, stroke_width=0, fill_color="#3A2E8A", fill_opacity=1).move_to(
            S.get_center() + 2.3 * np.array([math.sin(TAU * k / 12), math.cos(TAU * k / 12), 0])) for k in range(12)])
        self.add(months)
        self.P(LaggedStart(*[m.animate.set_fill(GOLD) for m in months], lag_ratio=0.1), rt=1.0)
        self.at(wt("fixed", "8") - 0.15)
        pct8 = VGroup(Circle(radius=1.05, stroke_width=0, fill_color=MINT, fill_opacity=1), bold("~8%", NAVY, 0.85))
        pct8[1].move_to(pct8[0]); pct8.move_to([3.05, 0.85, 0])
        self.P(FadeIn(pct8, scale=1.6), rt=0.35)
        self.bob(pct8, 0.06, 0.7, rot=0.03)
        self.at(wt("fixed", "800") - 0.7)
        tv2 = ValueTracker(0)
        ctr2 = self.counter(tv2, MINT, 1.6, [-0.2, -1.4, 0])
        cg2 = glow([-0.2, -1.4, 0], 2.0, MINT, peak=0.35)
        big = stack(8, 0.58).move_to([-3.25, -1.0, 0])
        self.add(cg2, ctr2)
        self.P(tv2.animate.set_value(800), LaggedStart(*[FadeIn(c, shift=DOWN * 0.8) for c in big], lag_ratio=0.08), rt=0.8,
               rate_func=smooth)
        ab2 = label("about, after one year", CREAM, 0.32).set_opacity(0.85).move_to([0, -2.6, 0])
        note = VGroup(label("Example rate: about 8% effective at some banks this month.", CREAM, 0.25),
                      label("Smaller deposits can earn less.", CREAM, 0.25)).arrange(DOWN, buff=0.1)
        note.set_opacity(0.75).move_to([0, -6.1, 0])
        fitw(note, 8.2)
        self.P(FadeIn(ab2), FadeIn(note), Indicate(ctr2, scale_factor=1.15, color=MINT), rt=0.45)
        ctr2.clear_updaters()
        self.bob(big, 0.04, 0.6)

        # ---------- CATCH: locked until the year is up ----------
        self.at("catch")
        old = Group(sgl, hdr, months, pct8, ctr2, cg2, big, ab2)
        self.clear(old, rt=0.25)
        lock = padlock(GOLD, 1.5, open_=True).move_to(S.get_center() + DOWN * 0.1)
        lg = glow(lock.get_center(), 2.4, GOLD, peak=0.35)
        q = fitw(bold("THE CATCH?", CORAL, 1.0), 6.0).move_to([0, 0.05, 0])
        self.P(S.animate.set_opacity(0.55), FadeIn(lg), FadeIn(lock, scale=0.5), FadeIn(q, scale=1.3), rt=0.4)
        self.at(wt("catch", "locked") - 0.1)
        self.P(lock[0].animate.shift(DOWN * 0.52), rt=0.25, rate_func=rush_into)
        self.P(Wiggle(lock, scale_value=1.08, rotation_angle=0.06 * TAU), rt=0.5)
        lp = pill("LOCKED FOR 12 MONTHS", GOLD, 7.0, 1.0).move_to([0, -1.25, 0])
        self.P(FadeIn(lp, shift=UP * 0.3), rt=0.3)
        self.bob(lock, 0.05, 0.9, rot=0.02); self.bob(lp, 0.03, 0.5)
        self.at(wt("catch", "year") - 0.1)
        nope = VGroup(stack(3, 0.4), Line([-0.55, 0.65, 0], [0.55, -0.35, 0], stroke_width=16, color=CORAL))
        nope.move_to([-2.9, -2.45, 0])
        nl = label("paid out on the maturity date", CREAM, 0.3).set_opacity(0.85).move_to([0.9, -2.45, 0])
        self.P(FadeIn(nope, scale=0.6), FadeIn(nl), rt=0.35)
        self.bob(nope, 0.05, 0.8, rot=0.03)

        # ---------- RULE + SPLIT: match money to when you'll need it ----------
        self.at("rule")
        S.dial.clear_updaters()
        old = Group(S, lock, lg, q, lp, nope, nl, note)
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(old, rt=0.25)
        h1 = fitw(bold("MATCH YOUR MONEY", CREAM, 0.95), 7.6).move_to([0, 5.9, 0])
        h2 = fitw(bold("TO WHEN YOU NEED IT", GOLD, 0.95), 7.6).move_to([0, 4.8, 0])
        ck = clock_icon(CORAL, 2.0).move_to([0, 0.6, 0])
        ckg = glow(ck.get_center(), 3.0, CORAL, peak=0.32)
        self.P(sg, FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2, shift=DOWN * 0.3), FadeIn(ckg), FadeIn(ck, scale=0.5), rt=0.45)
        ck.hand.add_updater(lambda m, dt: m.rotate(-2.2 * dt, about_point=ck[1].get_center()))
        self.bob(VGroup(h1, h2), 0.03, 0.45)
        self.at("split")
        ck.hand.clear_updaters()
        ck2 = clock_icon(CORAL, 1.0).move_to([0, 3.2, 0])
        ckg2 = glow(ck2.get_center(), 1.6, CORAL, peak=0.32)
        self.P(FadeOut(ck, scale=0.5, target_position=ck2.get_center()), FadeOut(ckg), FadeIn(ckg2), FadeIn(ck2), rt=0.3)
        self.remove(ck, ckg)
        ck, ckg = ck2, ckg2
        ck.hand.add_updater(lambda m, dt: m.rotate(-2.2 * dt, about_point=ck2[1].get_center()))
        cardL = RoundedRectangle(corner_radius=0.4, width=3.95, height=4.6, stroke_width=0, fill_color=PANEL, fill_opacity=0.92).move_to([-2.1, -0.25, 0])
        cardR = cardL.copy().move_to([2.1, -0.25, 0])
        um = VGroup(Arc(radius=0.9, start_angle=0, angle=PI, stroke_width=0, fill_color=CYAN, fill_opacity=1).close_path(),
                    Line([0, 0, 0], [0, -0.95, 0], stroke_width=12, color=CREAM),
                    Arc(radius=0.2, start_angle=PI, angle=PI, stroke_width=12, color=CREAM).move_to([0.2, -1.0, 0]))
        um.move_to(cardL.get_center() + UP * 1.2)
        tl = fitw(bold("EMERGENCY", CREAM, 0.6), 3.5).move_to(cardL.get_center() + DOWN * 0.2)
        dl = pill("SAVINGS / NOTICE", CORAL, 3.6, 0.7).move_to(cardL.get_center() + DOWN * 1.2)
        al = label("reach it fast", CREAM, 0.3).set_opacity(0.85).next_to(dl, DOWN, buff=0.15)
        self.P(FadeIn(cardL, shift=UP * 0.3), FadeIn(um, scale=0.5), FadeIn(tl), rt=0.4)
        self.bob(um, 0.06, 0.8, rot=0.03)
        self.at(wt("split", "reach") - 0.1)
        self.P(FadeIn(dl, scale=1.4), FadeIn(al), rt=0.35)
        self.at(wt("split", "next") - 0.25)
        c2 = calendar(0.65, "2028").move_to(cardR.get_center() + UP * 1.2)
        tr = fitw(bold("NEXT YEAR", CREAM, 0.6), 3.5).move_to(cardR.get_center() + DOWN * 0.2)
        self.P(FadeIn(cardR, shift=UP * 0.3), FadeIn(c2, scale=0.5), FadeIn(tr), rt=0.4)
        self.bob(c2, 0.06, 0.7, rot=0.03)
        self.at(wt("split", "harder") - 0.3)
        dr = pill("FIXED DEPOSIT", MINT, 3.6, 0.7).move_to(cardR.get_center() + DOWN * 1.2)
        ar = label("earns more", CREAM, 0.3).set_opacity(0.85).next_to(dr, DOWN, buff=0.15)
        self.P(FadeIn(dr, scale=1.4), FadeIn(ar), rt=0.35)
        self.bob(VGroup(dl, dr), 0.03, 0.6)

        # ---------- CODI: insured up to R100,000 per bank ----------
        self.at("codi")
        ck.hand.clear_updaters()
        old = Group(h1, h2, ck, ckg, cardL, cardR, um, tl, dl, al, c2, tr, dr, ar)
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(old, rt=0.25)
        B = bank(CYAN, 1.05).move_to([0, 4.95, 0])
        Bg = glow(B.get_center(), 3.0, CYAN, peak=0.28)
        bl = fitw(bold("BANK DEPOSITS", CREAM, 0.7), 6.0).move_to([0, 2.55, 0])
        self.P(sg, FadeIn(Bg), FadeIn(B, shift=UP * 0.4), FadeIn(bl), rt=0.4)
        self.bob(B, 0.05, 0.5)
        self.at(wt("codi", "insured") - 0.15)
        shd = shield(MINT, 0.8).move_to([0, 0.55, 0])
        shg = glow(shd.get_center(), 2.2, MINT, peak=0.35)
        self.P(FadeIn(shg), GrowFromCenter(shd), rt=0.35)
        self.bob(shd, 0.06, 0.7, rot=0.02)
        self.at(wt("codi", "100,000") - 0.2)
        amt = fitw(bold("R100 000", GOLD, 1.3), 6.5).move_to([0, -1.5, 0])
        pb = pill("PER BANK", CREAM, 3.2, 0.8).move_to([0, -2.65, 0])
        cs = label("Deposit insurance: CODI (SARB)", CREAM, 0.3).set_opacity(0.8).move_to([0, -6.2, 0])
        self.P(FadeIn(amt, scale=1.4), rt=0.35)
        self.at(wt("codi", "bank", 2) - 0.2)
        self.P(FadeIn(pb, shift=UP * 0.3), FadeIn(cs), rt=0.3)
        self.bob(amt, 0.04, 0.6)

        # ---------- CHECK: rates change ----------
        self.at("check")
        old = Group(B, Bg, bl, shd, shg, amt, pb, cs)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.25)
        ph = RoundedRectangle(corner_radius=0.5, width=4.2, height=7.4, stroke_width=0, fill_color="#1C1450", fill_opacity=1)
        scr = RoundedRectangle(corner_radius=0.3, width=3.7, height=6.6, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        phone = VGroup(ph, scr).move_to([0, 2.4, 0])
        pg = glow(phone.get_center(), 3.6, CYAN, peak=0.25)
        rt_l = label("12-month rate", NAVY, 0.36).move_to(scr.get_top() + DOWN * 0.8)
        rv = ValueTracker(7.4)
        rate = always_redraw(lambda: bold(f"{rv.get_value():.2f}%", VIOLET_D, 1.0).move_to(scr.get_center() + UP * 0.6))
        self.P(sg, FadeIn(pg), FadeIn(phone, shift=UP * 0.5), FadeIn(rt_l), rt=0.4)
        self.add(rate, rv)
        rv.add_updater(lambda m, dt: m.set_value(7.6 + 0.35 * math.sin(clock.get_value() * 3.1)))
        self.bob(phone, 0.04, 0.5)
        self.at(wt("check", "day") - 0.25)
        cal3 = calendar(0.55, "TODAY").move_to(scr.get_center() + DOWN * 1.65)
        self.P(FadeIn(cal3, scale=0.5), rt=0.3)
        tick = pill("CHECK THE DAY YOU SIGN", GOLD, 7.4, 0.9).move_to([0, -2.35, 0])
        self.P(FadeIn(tick, shift=UP * 0.3), rt=0.3)
        self.bob(tick, 0.03, 0.6)

        # ---------- GUIDE: three options, full guide ----------
        self.at("guide")
        rv.clear_updaters(); rate.clear_updaters()
        old = Group(phone, pg, rt_l, rate, cal3, tick)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(old, rt=0.25)
        opts = []
        for i, (w, c, word) in enumerate((("SAVINGS", CORAL, "savings"), ("MONEY MARKET", CYAN, "money"),
                                          ("FIXED DEPOSIT", MINT, "fixed"))):
            opts.append((pill(w, c, 6.0, 1.05).move_to([0, 5.2 - i * 1.4, 0]), word))
        for o, word in opts:
            self.at(wt("guide", word) - 0.15)
            self.P(FadeIn(o, shift=RIGHT * 0.8, scale=1.2), rt=0.28)
            self.bob(o, 0.03, 0.6)
        qm = bold("?", GOLD, 1.3).move_to([3.6, 3.8, 0])
        self.P(FadeIn(qm, scale=0.4), rt=0.25)
        qm.add_updater(lambda m, dt: m.rotate(0.6 * math.cos(clock.get_value() * 3) * dt))
        self.at(wt("guide", "full") - 0.15)
        gp = pill("FULL GUIDE ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 0.55, 0])
        pl2 = VGroup(Circle(radius=0.55, stroke_width=0, fill_color=CORAL, fill_opacity=1),
                     Triangle(stroke_width=0, fill_color=CREAM, fill_opacity=1).rotate(-PI / 2).scale(0.28).shift(RIGHT * 0.05))
        pl2.move_to([0, -0.85, 0])
        lnote = label("Capitec logo shown only to identify the bank", CREAM, 0.27).set_opacity(0.8).move_to([0, -2.0, 0])
        disc = label("General information, not financial advice", CREAM, 0.27).set_opacity(0.8).move_to([0, -2.45, 0])
        self.P(FadeIn(gp, scale=1.3), FadeIn(pl2, scale=0.4), FadeIn(lnote), FadeIn(disc), rt=0.35)
        pl2.add_updater(lambda m: m.set_width(1.1 * (1 + 0.08 * math.sin(clock.get_value() * 6))))

        # ---------- LOOP: rebuild the title frame ----------
        self.at("loop")
        qm.clear_updaters(); pl2.clear_updaters()
        old = Group(*[o for o, _ in opts], qm, gp, pl2, lnote, disc)
        sh, l1, l2, sub = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(sh, shift=DOWN * 0.4), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        self.bob(sh[0], 0.1, 0.5, rot=0.015); self.bob(sh[1], 0.1, 0.55, rot=0.015)
        self.at(wt("loop", "earn") - 0.35)
        self.P(FadeIn(l1, scale=0.8), FadeIn(l2, shift=UP * 0.3), FadeIn(sub, shift=UP * 0.2), rt=0.5)
        self.bob(l1, 0.05, 0.5); self.bob(sub, 0.04, 0.4)
        self.at(END - 0.02)
