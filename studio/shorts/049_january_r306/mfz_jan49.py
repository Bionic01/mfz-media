"""Short 049: the 49-day January. R15,000 over 49 days (13 Dec to 31 Jan) = R306 a day, not R484 (31 days). Half gone in six days
(Standard Bank, 10 Dec 2024, entry-level customers) leaves R174 a day for 43 days. (R7,800 - R3,900) / 39 days = R100 (calc.py)."""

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



class MFZ_Jan49(Scene):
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
    def wallet(self, s=1.0, col=VIOLET, dark=VIOLET_D):
        back = RoundedRectangle(corner_radius=0.3 * s, width=3.6 * s, height=2.5 * s, stroke_width=0, fill_color=dark, fill_opacity=1).shift(UP * 0.2 * s)
        note = RoundedRectangle(corner_radius=0.12 * s, width=3.0 * s, height=1.4 * s, stroke_width=0, fill_color=MINT, fill_opacity=1).shift(UP * 0.95 * s)
        nd = Circle(radius=0.3 * s, stroke_width=0, fill_color=MINT_D, fill_opacity=1).shift(UP * 1.2 * s)
        body = RoundedRectangle(corner_radius=0.35 * s, width=3.9 * s, height=2.3 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        flap = RoundedRectangle(corner_radius=0.3 * s, width=1.35 * s, height=0.8 * s, stroke_width=0, fill_color=dark, fill_opacity=1).move_to([1.45 * s, 0, 0])
        btn = Circle(radius=0.2 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to([1.2 * s, 0, 0])
        sh = RoundedRectangle(corner_radius=0.05 * s, width=1.9 * s, height=0.1 * s, stroke_width=0, fill_color=CREAM, fill_opacity=0.3).move_to([-0.6 * s, 0.85 * s, 0])
        return VGroup(back, note, nd, body, flap, btn, sh)

    def coin(self, r=0.4):
        c = VGroup(Circle(radius=r, stroke_width=0, fill_color=GOLD_D, fill_opacity=1), Circle(radius=r * 0.82, stroke_width=0, fill_color=GOLD, fill_opacity=1),
                   bold("R", NAVY, r * 0.85))
        return c

    def cal(self, month, day, s=1.0, col=CORAL):
        b = RoundedRectangle(corner_radius=0.3 * s, width=2.7 * s, height=2.8 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        t = RoundedRectangle(corner_radius=0.3 * s, width=2.7 * s, height=0.95 * s, stroke_width=0, fill_color=col, fill_opacity=1).align_to(b, UP)
        m = bold(month, NAVY, 0.42 * s).move_to(t)
        d = bold(day, NAVY, 1.15 * s).move_to(b.get_center() + DOWN * 0.42 * s)
        rings = VGroup(*[RoundedRectangle(corner_radius=0.08 * s, width=0.17 * s, height=0.5 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1)
                         .move_to(b.get_top() + RIGHT * x * s) for x in (-0.7, 0.7)])
        return VGroup(b, t, m, d, rings)

    def flag(self, s=1.0):
        pole = RoundedRectangle(corner_radius=0.04 * s, width=0.1 * s, height=1.6 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        f = Polygon([0, 0.8 * s, 0], [1.25 * s, 0.45 * s, 0], [0, 0.1 * s, 0], stroke_width=0, fill_color=GOLD, fill_opacity=1).round_corners(0.06 * s)
        return VGroup(pole, f)

    def trail(self):
        """49 day-dots on three gentle waves: 31 cyan, 18 coral."""
        pts = []
        for k in range(49):
            row, i = divmod(k, 17)
            x = -3.75 + i * 0.468
            if row % 2 == 1:
                x = -x
            pts.append([x, 0.0 - row * 0.78 + 0.13 * math.sin(i * 0.75), 0])
        return VGroup(*[Dot(p, radius=0.155, color=CYAN if k < 31 else CORAL) for k, p in enumerate(pts)])

    def hook_layout(self):
        h1 = fitw(bold("SAME SALARY.", CREAM, 1.2), 8.2).move_to([0, 6.15, 0])
        h2 = fitw(bold("R306 A DAY,", GOLD, 1.45), 8.3).move_to([0, 4.7, 0])
        h3 = fitw(bold("NOT R484.", CORAL, 1.1), 8.0).move_to([0, 3.2, 0])
        w = self.wallet(0.62).move_to([0, 1.3, 0])
        gl = glow(w.get_center(), 2.9, GOLD, peak=0.24)
        tr = self.trail().shift(DOWN * 0.55)
        fl = self.flag(0.62).move_to(tr[48].get_center() + UP * 0.42 + RIGHT * 0.35)
        sub = pill("R15 000  ·  49 DAYS TO PAYDAY", MINT, 7.2, 0.78).move_to([0, -3.0, 0])
        return h1, h2, h3, w, gl, tr, fl, sub

    def construct(self):
        random.seed(49)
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
        for i, (c, x, y, r) in enumerate([(GOLD, 3.0, 5.0, 2.8), (PINK, -3.2, 0.8, 3.0), (CYAN, 2.8, -5.0, 3.2), (VIOLET, -3.0, 6.8, 2.2)]):
            b = glow([x, y, 0], r, c, layers=14, peak=0.16)
            b.base = np.array([x, y, 0.0]); b.k = i
            b.add_updater(lambda m: m.move_to(m.base + np.array([0.9 * math.sin(now() * 0.33 + m.k * 1.9), 0.7 * math.cos(now() * 0.27 + m.k), 0])))
            blobs.add(b)
        blobs.set_z_index(-15)
        self.add(blobs)
        sparks = VGroup()
        for i in range(30):
            d = Dot(radius=random.uniform(0.025, 0.065), color=random.choice([CREAM, GOLD_L, CYAN, PINK]))
            d.set_opacity(random.uniform(0.35, 0.8))
            d.x0, d.y0, d.v = random.uniform(-4.3, 4.3), random.uniform(-8, 8), random.uniform(0.25, 0.6)
            d.add_updater(lambda m: m.move_to([m.x0 + 0.15 * math.sin(now() + m.y0), (m.y0 + m.v * now() + 8) % 16.4 - 8.2, 0]))
            sparks.add(d)
        sparks.set_z_index(-14)
        self.add(sparks)
        # rolling hills that drift slowly (two layers)
        def hill(y, amp, k, sp, col, op):
            def mk():
                ph = now() * sp
                top = [[x, y + amp * math.sin(k * x + ph) + 0.4 * amp * math.sin(2.1 * k * x - ph), 0] for x in np.linspace(-4.7, 4.7, 40)]
                return Polygon(*top, [4.7, -8.3, 0], [-4.7, -8.3, 0], stroke_width=0, fill_color=col, fill_opacity=op).set_z_index(-13)
            return always_redraw(mk)
        self.add(hill(-6.3, 0.35, 0.8, 0.35, VIOLET_D, 0.45), hill(-6.9, 0.3, 1.1, -0.45, PANEL, 0.95))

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

        def start_hook(h1, h2, h3, w, gl, tr, fl, sub):
            self.bob(w, 0.05, 0.7, 0.012)
            gl.w0 = gl.width
            gl.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(now() * 4))))
            self.bob(h2, 0.05, 0.5)
            for k, d in enumerate(tr):
                d.k = k; d.y0 = d.get_y()
                d.add_updater(lambda m: m.set_y(m.y0 + 0.06 * math.sin(now() * 3.2 - m.k * 0.4)))
            self.bob(sub, 0.03, 0.4)
            self.bob(fl, 0.04, 0.8)
            tok = self.coin(0.3)
            t0 = now()
            tok.add_updater(lambda m: m.move_to(tr[int(((now() - t0) * 11) % 49)].get_center() + UP * 0.12))
            tok.set_z_index(5)
            self.add(tok)
            return tok

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        h1, h2, h3, w, gl, tr, fl, sub = H
        self.add(gl, w, tr, fl, h1, h2, h3, sub)
        tok = start_hook(*H)
        self.W(0.3)
        self.P(Indicate(h1, scale_factor=1.05, color=GOLD_L), rt=0.5)
        self.at(wt("hook", "306") - 0.1)
        self.P(Indicate(h2, scale_factor=1.08, color=GOLD_L), Flash(h2.get_right() + LEFT * 0.3, color=GOLD, line_length=0.4), rt=0.7)
        self.at(wt("hook", "484") - 0.1)
        self.P(Wiggle(h3, scale_value=1.08), rt=0.7)

        # ---------- EARLY: paid on 13 December ----------
        self.at("early")
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(*H, tok, rt=0.25)
        c1 = self.cal("DECEMBER", "13", 1.45).move_to([0, 3.6, 0])
        c1g = glow(c1.get_center(), 3.3, GOLD, peak=0.25)
        w1 = self.wallet(0.95, PINK, "#C93C78").move_to([0, -1.3, 0])
        pd = pill("PAID EARLY", GOLD, 4.2, 0.9)
        pd.move_to([0, 6.35, 0])
        self.P(sg, FadeIn(c1g), FadeIn(c1, shift=DOWN * 0.6), FadeIn(w1, shift=UP * 0.6), rt=0.45)
        self.bob(c1, 0.05, 0.6, 0.012); self.bob(w1, 0.04, 0.8)
        rain = VGroup()
        t0 = now()
        for i in range(7):
            cn = self.coin(0.34).set_z_index(-1); cn.k = i; cn.x0 = random.uniform(-1.0, 1.0)
            cn.add_updater(lambda m: m.move_to([m.x0, 1.6 - 2.4 * (((now() - t0) * 0.9 + m.k / 7) % 1.0), 0]))
            rain.add(cn)
        self.P(FadeIn(rain), rt=0.25)
        self.at(wt("early", "early") - 0.1)
        self.P(FadeIn(pd, scale=1.4), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(pd, 0.04, 0.6)
        s1 = src("Paid as early as 13 December: EWN 10 Dec 2026; The National 18 Dec 2026")
        self.P(FadeIn(s1), rt=0.2)
        self.at(wt("early", "thirteenth") - 0.05)
        self.P(Indicate(c1[3], scale_factor=1.25, color=CORAL_D), rt=0.6)

        # ---------- GAP: 13 Dec -> 31 Jan = 49 days, a bridge of dots ----------
        self.at("gap")
        rain.clear_updaters()
        old = Group(c1g, w1, rain, pd, s1)
        c1.clear_updaters()
        sg = swap_ground(PLUM_T, PLUM_B)
        for m in old.get_family():
            m.clear_updaters()
        self.P(sg, FadeOut(old), c1.animate.scale(0.68).move_to([-2.6, -0.3, 0]), rt=0.45)
        self.remove(*old.get_family())
        self.bob(c1, 0.04, 0.6)
        c2 = self.cal("JANUARY", "31", 0.99, CYAN).move_to([2.6, -0.3, 0])
        arc = VGroup()
        for k in range(49):
            a = PI - (k + 0.5) / 49 * PI
            arc.add(Dot([3.0 * math.cos(a), 1.75 + 2.5 * math.sin(a), 0], radius=0.1, color=CYAN if k < 31 else CORAL))
        self.at(wt("gap", "payday") - 0.2)
        n = ValueTracker(0)
        num = always_redraw(lambda: bold(f"{int(round(n.get_value()))}", GOLD, 1.6).move_to([0, 2.75, 0]))
        dl = bold("DAYS", CREAM, 0.7).move_to([0, 1.45, 0])
        self.add(num)
        self.P(FadeIn(c2, shift=UP * 0.4), rt=0.35)
        self.bob(c2, 0.04, 0.7)
        self.P(LaggedStart(*[FadeIn(d, scale=2) for d in arc], lag_ratio=0.05), n.animate.set_value(49), FadeIn(dl), rt=1.7)
        for k, d in enumerate(arc):
            d.k = k; d.y0 = d.get_y()
            d.add_updater(lambda m: m.set_y(m.y0 + 0.06 * math.sin(now() * 4 - m.k * 0.35)))
        self.at(wt("gap", "forty-nine") - 0.05)
        one = pill("ONE SALARY", GOLD, 4.0, 0.9).move_to([0, 5.7, 0])
        self.P(FadeIn(one, scale=1.4), Flash([0, 2.75, 0], color=GOLD, line_length=0.5, flash_radius=1.4), rt=0.5)
        self.bob(one, 0.04, 0.6)

        # ---------- MATH: two glasses, R484 vs R306 a day ----------
        self.at("math")
        num.clear_updaters()
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(c1, c2, arc, num, dl, one, rt=0.25)
        top = bold("R15 000", GOLD, 1.15).move_to([0, 6.0, 0])
        ex = src("Example: R15 000 take-home. R15 000 ÷ 31 = R484; R15 000 ÷ 49 = R306. Illustration.")
        self.P(sg, FadeIn(top, scale=1.4), FadeIn(ex), rt=0.35)
        self.bob(top, 0.04, 0.5)

        def glass(cx, frac, col, top_col):
            W0, H0, yb = 2.7, 4.6, -1.2
            shell = Polygon([cx - W0 / 2, yb + H0, 0], [cx + W0 / 2, yb + H0, 0], [cx + W0 * 0.36, yb, 0], [cx - W0 * 0.36, yb, 0], stroke_width=0,
                            fill_color=CREAM, fill_opacity=0.18).round_corners(0.2)
            def half(y):
                return W0 * (0.36 + 0.14 * (y - yb) / H0) - 0.14
            def liq():
                f = max(0.02, frac.get_value()); y = yb + 0.15 + f * (H0 - 0.55)
                hw = half(y)
                pts = [[cx + u * hw, y + 0.07 * math.sin(now() * 4 + u * 5 + cx), 0] for u in np.linspace(-1, 1, 24)]
                return Polygon(*pts, [cx + half(yb + 0.15), yb + 0.15, 0], [cx - half(yb + 0.15), yb + 0.15, 0], stroke_width=0, fill_color=col, fill_opacity=1)
            L = always_redraw(liq)
            shine = Line([cx - 0.95, yb + H0 - 0.7, 0], [cx - 0.78, yb + 1.0, 0], stroke_width=16, color=CREAM).set_opacity(0.35)
            bub = VGroup()
            for i in range(6):
                b = Circle(radius=random.uniform(0.05, 0.1), stroke_width=0, fill_color=top_col, fill_opacity=0.8)
                b.k = random.random(); b.x0 = cx + random.uniform(-0.6, 0.6)
                b.add_updater(lambda m: m.move_to([m.x0, yb + 0.35 + ((now() * 0.45 + m.k) % 1) * max(0.05, frac.get_value() * (H0 - 0.55) - 0.4), 0]))
                bub.add(b)
            return shell, L, shine, bub
        fA, fB = ValueTracker(0), ValueTracker(0)
        GA, GB = glass(-2.15, fA, CYAN, CREAM), glass(2.15, fB, GOLD, CREAM)
        lA = pill("31 DAYS", CYAN, 2.7, 0.75).move_to([-2.15, 4.3, 0])
        lB = pill("49 DAYS", CORAL, 2.7, 0.75).move_to([2.15, 4.3, 0])
        shelf = RoundedRectangle(corner_radius=0.12, width=8.2, height=0.26, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).move_to([0, -1.35, 0])
        self.at(wt("math", "Over") - 0.15)
        self.add(GA[1], GB[1])
        self.P(FadeIn(shelf), FadeIn(GA[0]), FadeIn(GB[0]), FadeIn(GA[2]), FadeIn(GB[2]), FadeIn(lA), FadeIn(lB), rt=0.35)
        nA = always_redraw(lambda: bold("R" + rnd(fA.get_value() / 0.95 * 484), CREAM, 0.95).move_to([-2.15, -2.15, 0]))
        nB = always_redraw(lambda: bold("R" + rnd(fB.get_value() / 0.6006 * 306), GOLD, 0.95).move_to([2.15, -2.15, 0]))
        aA = label("a day", CREAM, 0.3).move_to([-2.15, -2.95, 0]); aB = label("a day", CREAM, 0.3).move_to([2.15, -2.95, 0])
        self.at(wt("math", "about") - 0.1)
        self.add(nA); self.add(GA[3])
        self.P(fA.animate.set_value(0.95), FadeIn(aA), rt=1.1, rate_func=rate_functions.ease_in_out_cubic)
        self.at(wt("math", "Over", 2) + 0.1)
        self.P(Indicate(lB, scale_factor=1.15, color=CORAL), rt=0.5)
        self.at(wt("math", "only") - 0.3)
        self.add(nB); self.add(GB[3])
        self.P(fB.animate.set_value(0.6006), FadeIn(aB), rt=0.9, rate_func=rate_functions.ease_in_out_cubic)
        self.P(Flash([2.15, -2.15, 0], color=GOLD, line_length=0.4, flash_radius=1.5), rt=0.4)

        # ---------- FAST: battery drops to half in 6 days (Standard Bank, 2024) ----------
        self.at("fast")
        nA.clear_updaters(); nB.clear_updaters()
        old = Group(top, ex, *GA, *GB, lA, lB, shelf, nA, nB, aA, aB)
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(old, rt=0.22)
        lev = ValueTracker(1.0)
        shell = RoundedRectangle(corner_radius=0.45, width=6.6, height=2.9, stroke_width=0, fill_color="#1B1240", fill_opacity=1).move_to([-0.2, 1.4, 0])
        capb = RoundedRectangle(corner_radius=0.15, width=0.5, height=1.2, stroke_width=0, fill_color="#1B1240", fill_opacity=1).move_to([3.3, 1.4, 0])
        def charge():
            v = lev.get_value()
            r = RoundedRectangle(corner_radius=0.28, width=max(0.6, 6.1 * v), height=2.4, stroke_width=0,
                                 fill_color=interpolate_color(ManimColor(ORANGE), ManimColor(MINT), max(0, min(1, (v - 0.5) * 2))), fill_opacity=0.9 + 0.1 * math.sin(now() * 5))
            return r.move_to([-0.2 - 3.05, 1.4, 0], aligned_edge=LEFT)
        chg = always_redraw(charge)
        pay = always_redraw(lambda: bold("R" + rnd(15000 * lev.get_value()), NAVY if lev.get_value() > 0.75 else CREAM, 0.85)
                            .move_to([-0.2 if lev.get_value() > 0.75 else 1.35, 1.4, 0]))
        ttl = bold("DECEMBER PAY", CREAM, 0.6).move_to([0, 3.55, 0])
        self.add(shell, capb, chg, pay)
        self.P(sg, FadeIn(ttl), FadeIn(shell), FadeIn(capb), rt=0.3)
        streaks = VGroup()
        for i in range(8):
            q = self.coin(0.24); q.k = i / 8; q.y0 = random.uniform(-0.3, 0.3)
            q.add_updater(lambda m: m.move_to([-3.4 + 7.0 * ((now() * 0.6 + m.k) % 1), -0.75 + m.y0 * 0.4 + 0.25 * abs(math.sin(now() * 6 + m.k * 9)), 0]))
            streaks.add(q)
        self.P(FadeIn(streaks), rt=0.25)
        self.at(wt("fast", "Standard") - 0.25)
        lp = os.path.join(HERE_IMG, "standard_bank.png")
        if os.path.exists(lp):
            sb = logo_card(lp, 3.6)
        else:
            r = RoundedRectangle(corner_radius=0.3, width=6.0, height=1.25, stroke_width=0, fill_color=CREAM, fill_opacity=1)
            t_ = VGroup(label("Standard Bank", NAVY, 0.42), label("December 2024", VIOLET_D, 0.27)).arrange(DOWN, buff=0.12).move_to(r)
            sb = Group(r, t_)
        sb.move_to([0, 5.3, 0])
        s2 = src("Standard Bank newsroom, 10 Dec 2024: entry-level customers, half of December income")
        self.P(FadeIn(sb, shift=DOWN * 0.4), FadeIn(s2), rt=0.35)
        self.bob(sb, 0.03, 0.5)
        days = VGroup(*[VGroup(Circle(radius=0.5, stroke_width=0, fill_color=PANEL, fill_opacity=1), bold(str(i + 1), CREAM, 0.42)) for i in range(6)])
        for d in days: d[1].move_to(d[0])
        days.arrange(RIGHT, buff=0.24).move_to([0, -2.1, 0])
        self.at(wt("fast", "spent") - 0.5)
        self.P(LaggedStart(*[FadeIn(d, scale=0.6) for d in days], lag_ratio=0.08), rt=0.4)
        end = wt("fast", "six") + 0.25
        dur = max(1.0, end - self.t)
        self.P(LaggedStart(*[AnimationGroup(d[0].animate.set_fill(CORAL, 1), d[1].animate.set_color(NAVY)) for d in days], lag_ratio=0.75),
               lev.animate.set_value(0.5), rt=dur, rate_func=linear)
        for k, d in enumerate(days):
            d.k = k; d.y0 = d.get_y()
            d.add_updater(lambda m: m.set_y(m.y0 + 0.07 * math.sin(now() * 5 - m.k * 0.6)))
        self.P(Flash([1.35, 1.4, 0], color=CORAL, line_length=0.5, flash_radius=1.6), rt=0.4)

        # ---------- REST: 43 days on R174 a day ----------
        self.at("rest")
        for m in (chg, pay): m.clear_updaters()
        old = Group(shell, capb, chg, pay, ttl, streaks, sb, s2, days)
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(old, rt=0.25)
        grid = VGroup(*[Circle(radius=0.28, stroke_width=0, fill_color=CORAL if k < 6 else ORANGE, fill_opacity=0.3 if k < 6 else 1) for k in range(49)])
        grid.arrange_in_grid(rows=7, cols=7, buff=0.2).move_to([0, -0.15, 0])
        g43 = bold("43 DAYS TO GO", CREAM, 0.75).move_to([0, 3.4, 0])
        v = ValueTracker(484)
        big = always_redraw(lambda: bold("R" + rnd(v.get_value()), GOLD, 1.7).move_to([-0.9, 5.2, 0]))
        ad = bold("A DAY", CREAM, 0.6)
        self.add(big)
        ad.move_to([2.6, 4.75, 0])
        s3 = src("R15 000 example: half gone leaves R7 500 ÷ 43 days = R174 a day (calc). Illustration.")
        self.P(sg, LaggedStart(*[FadeIn(g, scale=0.4) for g in grid], lag_ratio=0.02), FadeIn(ad), FadeIn(s3), rt=0.8)
        for k, g in enumerate(grid):
            g.k = k; g.w0 = g.width
            g.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.12 * math.sin(now() * 4 - m.k * 0.45))))
        self.at(wt("rest", "forty-three") - 0.1)
        self.P(FadeIn(g43, scale=1.3), rt=0.3)
        self.bob(g43, 0.04, 0.5)
        self.at(wt("rest", "174") - 0.35)
        self.P(v.animate.set_value(174), rt=0.9, rate_func=rate_functions.ease_in_out_cubic)
        self.P(Flash([-0.9, 5.2, 0], color=GOLD, line_length=0.5, flash_radius=1.9), rt=0.45)

        # ---------- FIX: three steps climbing down ----------
        self.at("fix")
        big.clear_updaters()
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(grid, g43, big, ad, s3, rt=0.25)
        do = pill("DO THIS TODAY", GOLD, 5.6, 1.05).move_to([0, 5.95, 0])
        self.P(sg, FadeIn(do, scale=1.4), rt=0.35)
        self.bob(do, 0.05, 0.6)
        ys = [3.75, 1.2, -1.35]
        spine = Line([-2.75, ys[0], 0], [-2.75, ys[2], 0], stroke_width=16, color=PANEL)
        def step(i, icon, l1, l2, col):
            disc = Circle(radius=1.02, stroke_width=0, fill_color=col, fill_opacity=1).move_to([-2.75, ys[i], 0])
            icon.scale_to_fit_height(1.05)
            if icon.width > 1.4: icon.scale_to_fit_width(1.4)
            icon.move_to(disc)
            a = fitw(bold(l1, CREAM, 0.68), 5.4); b = fitw(label(l2, GOLD_L, 0.33), 5.4)
            tx = VGroup(a, b).arrange(DOWN, buff=0.18, aligned_edge=LEFT).move_to([-1.4, ys[i], 0], aligned_edge=LEFT)
            return VGroup(disc, icon, tx)
        env = VGroup(RoundedRectangle(corner_radius=0.15, width=2.2, height=1.5, stroke_width=0, fill_color=CREAM, fill_opacity=1),
                     Polygon([-1.05, 0.7, 0], [1.05, 0.7, 0], [0, -0.15, 0], stroke_width=0, fill_color=GOLD, fill_opacity=1).round_corners(0.08))
        S1 = step(0, self.wallet(0.4), "WHAT'S LEFT", "check your balance", CYAN)
        S2 = step(1, env, "− JANUARY BILLS", "rent, transport, school, debit orders", PINK)
        S3 = step(2, self.cal("JAN", "31", 0.5), "÷ DAYS TO PAYDAY", "= what you can spend a day", MINT)
        self.at(wt("fix", "Take") - 0.1)
        self.P(FadeIn(S1, shift=RIGHT * 0.6), rt=0.35)
        self.bob(S1, 0.03, 0.7)
        self.at(wt("fix", "Put") - 0.1)
        spine.set_z_index(-1)
        self.P(Create(spine), FadeIn(S2, shift=RIGHT * 0.6), rt=0.4)
        self.bob(S2, 0.03, 0.7)
        self.at(wt("fix", "first") - 0.1)
        self.P(Indicate(S2[2][0], scale_factor=1.12, color=GOLD), rt=0.5)
        self.at(wt("fix", "divide") - 0.1)
        self.P(FadeIn(S3, shift=RIGHT * 0.6), rt=0.4)
        self.bob(S3, 0.03, 0.7)
        self.at(wt("fix", "payday") - 0.1)
        self.P(Wiggle(S3[1], scale_value=1.2), rt=0.6)

        # ---------- EXAMPLE: a calculator ----------
        self.at("example")
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(do, spine, S1, S2, S3, rt=0.2)
        body = RoundedRectangle(corner_radius=0.5, width=6.6, height=9.0, stroke_width=0, fill_color=VIOLET, fill_opacity=1).move_to([0, 2.0, 0])
        scr = RoundedRectangle(corner_radius=0.28, width=5.9, height=4.15, stroke_width=0, fill_color="#120B3A", fill_opacity=1).move_to([0, 4.05, 0])
        cols = [CYAN, CYAN, CYAN, CORAL, CYAN, CYAN, CYAN, ORANGE, CYAN, CYAN, CYAN, GOLD]
        labs = ["7", "8", "9", "−", "4", "5", "6", "÷", "1", "2", "3", "="]
        keys = VGroup()
        for i in range(12):
            r = RoundedRectangle(corner_radius=0.25, width=1.3, height=1.05, stroke_width=0, fill_color=cols[i], fill_opacity=1)
            keys.add(VGroup(r, bold(labs[i], NAVY, 0.5 if labs[i].isdigit() else (0.12 if labs[i] == "−" else 0.32)).move_to(r)))
        keys.arrange_in_grid(rows=3, cols=4, buff=0.22).move_to([0, -0.35, 0])
        cg = glow([0, 2, 0], 4.2, VIOLET, peak=0.3)
        self.P(sg, FadeIn(cg), FadeIn(body, shift=UP * 0.5), FadeIn(scr, shift=UP * 0.5), FadeIn(keys, shift=UP * 0.5), rt=0.35)
        order = [0, 1, 11, 5, 2, 7, 9, 3, 8, 4, 10, 6]
        for i, k in enumerate(keys):
            k.ph = order.index(i); k.w0 = k.width
            k.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 - 0.14 * max(0, 1 - abs(((now() * 5) % 12) - m.ph)))))
        def row(a, b, y, col=CREAM):
            A = label(a, CREAM, 0.32).move_to([-2.65, y, 0], aligned_edge=LEFT)
            B = bold(b, col, 0.62).move_to([2.65, y, 0], aligned_edge=RIGHT)
            return VGroup(A, B)
        r1 = row("Left today", "R7 800", 5.55); r2 = row("January bills", "− R3 900", 4.65, PINK); r3 = row("Days to payday", "÷ 39", 3.75, CYAN)
        r4 = VGroup(bold("= R100 A DAY", GOLD, 0.72)).move_to([0, 2.7, 0])
        self.at(wt("example", "7,800") - 0.05 if wt("example", "7,800") > self.t else self.t)
        self.P(FadeIn(r1, shift=LEFT * 0.3), rt=0.3)
        self.at(wt("example", "3,900") - 0.1)
        self.P(FadeIn(r2, shift=LEFT * 0.3), rt=0.3)
        self.at(wt("example", "thirty-nine") - 0.1)
        s4 = src("Example: 23 Dec to 31 Jan = 39 days. (R7 800 − R3 900) ÷ 39 = R100. Illustration.")
        self.P(FadeIn(r3, shift=LEFT * 0.3), FadeIn(s4), rt=0.3)
        self.at(wt("example", "100") - 0.15)
        self.P(FadeIn(r4, scale=1.5), Flash([0, 2.7, 0], color=GOLD, line_length=0.5, flash_radius=2.6), rt=0.45)
        self.bob(r4, 0.03, 0.8)

        # ---------- GUIDE: three jars 50/30/20 ----------
        self.at("guide")
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(cg, body, scr, keys, r1, r2, r3, r4, s4, rt=0.2)
        lv = ValueTracker(0.0)
        jars, fills, txt = VGroup(), Group(), VGroup()
        for i, (p, c, x, nm) in enumerate([(50, CYAN, -2.75, "NEEDS"), (30, PINK, 0, "WANTS"), (20, GOLD, 2.75, "FUTURE")]):
            j = jar(CREAM, 0.92).move_to([x, 2.6, 0]); jars.add(j)
            def mk(c=c, x=x, p=p):
                hgt = max(0.35, 2.5 * lv.get_value() * p / 55)
                y0 = 2.6 - 1.5
                pts = [[x + u * 1.02, y0 + hgt + 0.06 * math.sin(now() * 4 + u * 4 + x), 0] for u in np.linspace(-1, 1, 20)]
                return Polygon(*pts, [x + 0.98, y0 + 0.02, 0], [x - 0.98, y0 + 0.02, 0], stroke_width=0, fill_color=c, fill_opacity=1)
            fills.add(always_redraw(mk))
            txt.add(VGroup(bold(f"{p}%", CREAM, 0.7), label(nm, c, 0.3)).arrange(DOWN, buff=0.15).move_to([x, 0.15, 0]))
        gp = pill("FULL BUDGET GUIDE ON THE CHANNEL", GOLD, 8.0, 0.95).move_to([0, 5.6, 0])
        disc = src("General information, not financial advice")
        self.add(fills)
        self.P(sg, FadeIn(jars), FadeIn(txt), FadeIn(gp, scale=1.2), FadeIn(disc), lv.animate.set_value(1), rt=0.7)
        self.bob(gp, 0.05, 0.6); self.bob(txt, 0.03, 0.6)

        # ---------- LOOP ----------
        self.at("loop")
        for f in fills: f.clear_updaters()
        old = Group(jars, fills, txt, gp, disc)
        for m in old.get_family(): m.clear_updaters()
        H = self.hook_layout()
        h1, h2, h3, w, gl, tr, fl, sub = H
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(gl), FadeIn(w, shift=UP * 0.3), FadeIn(tr), FadeIn(fl),
               FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2, scale=0.8), FadeIn(h3), FadeIn(sub, shift=UP * 0.2), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        start_hook(*H)
        self.at(END - 0.02)
