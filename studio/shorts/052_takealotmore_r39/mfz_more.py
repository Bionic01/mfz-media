"""Short 052: TakealotMORE Standard is R39 a month = R468 a year; free delivery already starts at R750 (R75 below it),
so the plan only pays back on orders under R750: R468 / R75 = 6.24, so 7 such orders a year to break even (calc.py). Built from main22."""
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





class MFZ_MORE(Scene):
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

    def van(self, s=1.0):
        box = RoundedRectangle(corner_radius=0.25 * s, width=2.8 * s, height=1.7 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([-0.5 * s, 0.25 * s, 0])
        cab = RoundedRectangle(corner_radius=0.3 * s, width=1.3 * s, height=1.25 * s, stroke_width=0, fill_color=ORANGE, fill_opacity=1).move_to([1.45 * s, 0.03 * s, 0])
        win = RoundedRectangle(corner_radius=0.12 * s, width=0.6 * s, height=0.5 * s, stroke_width=0, fill_color=NAVY, fill_opacity=0.8).move_to([1.6 * s, 0.28 * s, 0])
        stripe = RoundedRectangle(corner_radius=0.05 * s, width=2.8 * s, height=0.18 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to([-0.5 * s, -0.25 * s, 0])
        wh = VGroup(*[VGroup(Circle(radius=0.36 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1),
                             Circle(radius=0.15 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1),
                             Line(ORIGIN, UP * 0.15 * s, stroke_width=6 * s, color=NAVY)).move_to([x * s, -0.68 * s, 0]) for x in (-1.2, 1.3)])
        g = VGroup(box, cab, win, stripe, wh)
        g.wheels = wh
        return g

    def parcel(self, s=1.0, col=ORANGE, dark=ORANGE_D):
        b = RoundedRectangle(corner_radius=0.12 * s, width=1.6 * s, height=1.25 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        lid = RoundedRectangle(corner_radius=0.08 * s, width=1.7 * s, height=0.3 * s, stroke_width=0, fill_color=dark, fill_opacity=1).move_to(b.get_top())
        tape = RoundedRectangle(corner_radius=0.03 * s, width=0.26 * s, height=1.4 * s, stroke_width=0, fill_color=GOLD_L, fill_opacity=0.9).move_to(b)
        lab = RoundedRectangle(corner_radius=0.05 * s, width=0.55 * s, height=0.35 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to(b.get_center() + RIGHT * 0.45 * s + DOWN * 0.3 * s)
        return VGroup(b, tape, lid, lab)

    def member_card(self, s=1.0):
        c = RoundedRectangle(corner_radius=0.4 * s, width=5.6 * s, height=3.4 * s, stroke_width=0, fill_color=VIOLET, fill_opacity=1)
        band = RoundedRectangle(corner_radius=0.2 * s, width=5.6 * s, height=0.6 * s, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).move_to(c.get_center() + UP * 0.55 * s)
        chip = RoundedRectangle(corner_radius=0.12 * s, width=0.85 * s, height=0.65 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to(c.get_corner(UL) + RIGHT * 0.85 * s + DOWN * 0.55 * s)
        t1 = label("DELIVERY PLAN", CREAM, 0.32 * s).move_to(c.get_corner(UR) + LEFT * 1.6 * s + DOWN * 0.48 * s)
        price = bold("R39", GOLD, 1.25 * s).move_to(c.get_center() + DOWN * 0.35 * s + LEFT * 1.3 * s)
        per = label("a month", CREAM, 0.4 * s).next_to(price, DOWN, buff=0.12 * s)
        v = self.van(0.5 * s).move_to(c.get_corner(DR) + LEFT * 1.15 * s + UP * 0.85 * s)
        g = VGroup(c, band, chip, t1, price, per, v)
        g.van_ = v
        return g

    def hook_layout(self):
        h1 = fitw(bold("R39 A MONTH.", GOLD, 1.35), 7.9).move_to([0, 5.85, 0])
        h2 = fitw(bold("IS IT WORTH IT?", CREAM, 1.05), 7.6).move_to([0, 4.45, 0])
        card = self.member_card(1.15).move_to([0, 0.2, 0]).rotate(0.06)
        gl = glow(card.get_center(), 3.6, VIOLET, peak=0.3)
        ring = VGroup()
        for k in range(12):
            if k in (5, 6, 7):
                continue
            a = PI / 2 - k * TAU / 12
            cn = self.coin(0.3).move_to(card.get_center() + np.array([4.0 * math.cos(a), 2.95 * math.sin(a), 0]))
            ring.add(cn)
        sub = fitw(label("free-delivery plan vs the R75 fee: we did the maths", CREAM, 0.34), 8.2).move_to([0, -3.5, 0])
        return h1, h2, card, gl, ring, sub

    def construct(self):
        random.seed(52)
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
        for i, (c, x, y, r) in enumerate([(GOLD, -3.0, 5.4, 2.6), (CYAN, 3.2, 1.0, 3.0), (PINK, -2.8, -4.4, 3.2), (MINT, 3.0, 6.8, 2.2)]):
            b = glow([x, y, 0], r, c, layers=14, peak=0.16)
            b.base = np.array([x, y, 0.0]); b.k = i
            b.add_updater(lambda m: m.move_to(m.base + np.array([0.9 * math.sin(now() * 0.29 + m.k * 1.7), 0.7 * math.cos(now() * 0.23 + m.k), 0])))
            blobs.add(b)
        blobs.set_z_index(-15)
        self.add(blobs)
        # texture new to this Short: slowly rising rings (like tick marks of a calendar)
        floats = VGroup()
        for i in range(16):
            rr = random.uniform(0.12, 0.28)
            p = Circle(radius=rr, stroke_width=5, stroke_color=random.choice([GOLD_L, CYAN, PINK, MINT]), fill_opacity=0)
            p.set_stroke(opacity=random.uniform(0.25, 0.5))
            p.x0, p.y0, p.v = random.uniform(-4.3, 4.3), random.uniform(-8, 8), random.uniform(0.18, 0.4)
            p.add_updater(lambda m: m.move_to([m.x0 + 0.35 * math.sin(now() * 0.5 + m.y0), (m.y0 + m.v * now() + 8) % 16.4 - 8.2, 0]))
            floats.add(p)
        floats.set_z_index(-14)
        self.add(floats)
        # slow light beams sweeping at the top
        beams = VGroup(*[Rectangle(width=1.3, height=22, stroke_width=0, fill_color=CREAM, fill_opacity=0.035).rotate(0.35) for _ in range(3)])
        for k, bm in enumerate(beams):
            bm.k = k
            bm.add_updater(lambda m: m.move_to([((m.k * 4.0 + now() * 0.5) % 12) - 6, 0, 0]))
        beams.set_z_index(-13)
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

        def start_hook(h1, h2, card, gl, ring, sub):
            gl.w0 = gl.width
            gl.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(now() * 3.0))))
            c0 = card.get_center()
            ring.add_updater(lambda m, dt: m.rotate(-0.35 * dt, about_point=c0))
            for cn in ring:
                cn.add_updater(lambda m, dt: m.rotate(0.35 * dt))
            card.van_.wheels.add_updater(lambda m, dt: [w.rotate(-5 * dt) for w in m])
            self.bob(card, 0.07, 0.45, 0.012)
            self.bob(h1, 0.05, 0.5)
            self.bob(sub, 0.03, 0.4)

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        h1, h2, card, gl, ring, sub = H
        self.add(gl, ring, card, h1, h2, sub)
        start_hook(*H)
        self.W(0.2)
        self.P(Indicate(h1, scale_factor=1.06, color=GOLD_L), rt=0.6)
        self.at(wt("hook", "worth") - 0.1)
        self.P(Indicate(h2, scale_factor=1.06, color=CYAN), rt=0.6)

        # ---------- PLAN: the real logo, the plan ----------
        self.at("plan")
        sg = swap_ground(NAVY_T, NAVY_B)
        for m in Group(*H).get_family():
            m.clear_updaters()
        self.P(sg, FadeOut(Group(*H), scale=0.85), rt=0.3)
        self.remove(*Group(*H).get_family())
        logo = logo_card(os.path.join(HERE_IMG, "takealot.png"), 3.0).move_to([0, 4.5, 0])
        self.P(FadeIn(logo, scale=0.7), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(logo, 0.03, 0.4)
        pn = fitw(bold("TAKEALOTMORE STANDARD", CREAM, 0.75), 7.8).move_to([0, 1.65, 0])
        v1 = self.van(1.0).move_to([-6.5, -1.9, 0])
        road = RoundedRectangle(corner_radius=0.1, width=9.6, height=0.2, stroke_width=0, fill_color=CREAM, fill_opacity=0.25).move_to([0, -2.85, 0])
        self.P(FadeIn(pn, shift=UP * 0.3), FadeIn(road), v1.animate.move_to([-1.2, -1.9, 0]), rt=0.4)
        v1.wheels.add_updater(lambda m, dt: [w.rotate(-5 * dt) for w in m])
        v1.c0 = v1.get_center()
        v1.add_updater(lambda m, dt: m.shift(RIGHT * 0.25 * dt))
        pr = pill("R39 A MONTH", GOLD, 5.0, 1.0).move_to([0, 0.35, 0])
        self.at(wt("plan", "39") - 0.15)
        self.P(FadeIn(pr, scale=1.5), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(pr, 0.03, 0.6)
        fd = pill("FREE DELIVERY", MINT, 4.4, 0.75).move_to([0, -0.85, 0])
        self.at(wt("plan", "free") - 0.2)
        self.P(FadeIn(fd, scale=1.3), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(fd, 0.03, 0.7)
        s0 = src("TakealotMORE Standard R39 a month, Premium R99 (TechCentral, 19 Nov 2026; TimesLIVE, 17 Jul 2026)")
        self.P(FadeIn(s0), rt=0.2)

        # ---------- YEAR: 12 months of R39 = R468 ----------
        self.at("year")
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(logo, pn, pr, v1, road, fd, s0, rt=0.25)
        self.P(sg, rt=0.1)
        months = "JFMAMJJASOND"
        tiles = VGroup()
        for k in range(12):
            t_ = VGroup(RoundedRectangle(corner_radius=0.15, width=1.55, height=1.25, stroke_width=0, fill_color=CREAM, fill_opacity=1),
                        bold(months[k], NAVY, 0.55))
            t_.move_to([-2.7 + (k % 4) * 1.8, 5.0 - (k // 4) * 1.4, 0])
            tiles.add(t_)
        self.P(LaggedStart(*[FadeIn(t_, scale=0.6) for t_ in tiles], lag_ratio=0.06), rt=0.6)
        jarb = jar(GOLD, 0.95).move_to([0, -0.4, 0])
        self.P(FadeIn(jarb), rt=0.2)
        cnt = ValueTracker(0)
        num = always_redraw(lambda: bold("R" + str(int(round(cnt.get_value()))), GOLD, 1.1).move_to([-1.0, -2.75, 0]))
        self.add(num)
        cs = VGroup(*[self.coin(0.3).move_to(t_.get_center()) for t_ in tiles])
        anims = [Succession(FadeIn(c, run_time=0.01), c.animate(run_time=0.5, rate_func=rate_functions.ease_in_quad).move_to(jarb.get_center() + np.array([random.uniform(-0.6, 0.6), -0.6 + 0.08 * k, 0])))
                 for k, c in enumerate(cs)]
        self.P(LaggedStart(*anims, lag_ratio=0.12), cnt.animate.set_value(468), *[t_[0].animate.set_fill(GOLD_L) for t_ in tiles], rt=1.6)
        num.clear_updaters()
        yr = pill("A YEAR", MINT, 2.4, 0.7).move_to([2.2, -2.75, 0])
        self.P(FadeIn(yr, scale=1.3), Flash(num.get_center(), color=GOLD, flash_radius=1.5, line_length=0.35), rt=0.3)
        self.bob(VGroup(jarb, cs), 0.03, 0.5)
        sy = src("R39 x 12 months = R468 (calc)")
        self.P(FadeIn(sy), rt=0.2)

        # ---------- RULE: without the plan, free from R750, R75 below ----------
        self.at("rule")
        sg = swap_ground(MAG_T, MAG_B)
        for m in Group(jarb, cs).get_family(): m.clear_updaters()
        self.clear(tiles, jarb, cs, num, yr, sy, rt=0.25)
        self.P(sg, rt=0.1)
        wo = fitw(bold("WITHOUT THE PLAN", CREAM, 0.85), 7.6).move_to([0, 6.0, 0])
        self.P(FadeIn(wo, shift=DOWN * 0.3), rt=0.3)
        # a tall price ruler with the R750 line
        RX, RY0, RY1 = -2.6, -2.9, 4.4
        yv = lambda r: RY0 + (RY1 - RY0) * r / 1200
        ruler = RoundedRectangle(corner_radius=0.3, width=0.6, height=RY1 - RY0 + 0.4, stroke_width=0, fill_color="#1B1240", fill_opacity=0.9).move_to([RX, (RY0 + RY1) / 2, 0])
        ticks = VGroup(*[VGroup(Line([RX - 0.3, yv(r), 0], [RX + 0.3, yv(r), 0], stroke_width=5, color=CREAM).set_opacity(0.5),
                                label("R" + str(r), CREAM, 0.26).set_opacity(0.7).move_to([RX - 0.95, yv(r), 0])) for r in (0, 250, 500, 1000)])
        line750 = DashedLine([RX - 0.4, yv(750), 0], [4.3, yv(750), 0], dash_length=0.25, stroke_width=8, color=GOLD)
        l750 = bold("R750", GOLD, 0.55).move_to([RX - 0.95, yv(750), 0])
        top = Rectangle(width=6.9, height=yv(1200) - yv(750), stroke_width=0, fill_color=MINT, fill_opacity=0.14).move_to([0.85, (yv(1200) + yv(750)) / 2, 0])
        bot = Rectangle(width=6.9, height=yv(750) - yv(0), stroke_width=0, fill_color=CORAL, fill_opacity=0.14).move_to([0.85, (yv(750) + yv(0)) / 2, 0])
        self.P(FadeIn(ruler), FadeIn(ticks), rt=0.3)
        self.at(wt("rule", "free") - 0.2)
        fz = pill("FREE DELIVERY", MINT, 4.0, 0.75).move_to([0.6, yv(1110), 0])
        self.P(Create(line750), FadeIn(l750, scale=1.4), FadeIn(top), FadeIn(fz, scale=1.3), rt=0.45)
        self.bob(fz, 0.03, 0.7)
        bigp = self.parcel(1.0, CYAN, CYAN_D).move_to([2.7, yv(880), 0])
        self.P(FadeIn(bigp, shift=DOWN * 0.5), rt=0.25)
        self.bob(bigp, 0.05, 0.6, 0.02)
        self.at(wt("rule", "75") - 0.25)
        fz2 = pill("+ R75 DELIVERY", CORAL, 4.2, 0.75).move_to([1.4, yv(250) - 0.4, 0])
        smp = self.parcel(0.75).move_to([0.6, yv(450), 0])
        self.P(FadeIn(bot), FadeIn(fz2, scale=1.4), FadeIn(smp, shift=DOWN * 0.4), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(fz2, 0.03, 0.8); self.bob(smp, 0.05, 0.7, 0.02)
        s1 = src("Free standard delivery from R750, R75 below it (EWN, 2 Sep 2026)")
        self.P(FadeIn(s1), rt=0.2)

        # ---------- CATCH: big orders are free anyway ----------
        self.at("catch")
        sg = swap_ground(PLUM_T, PLUM_B)
        for m in Group(bigp, smp).get_family(): m.clear_updaters()
        self.clear(wo, ruler, ticks, line750, l750, top, bot, fz, fz2, s1, rt=0.2)
        self.P(sg, bigp.animate.scale(1.25).move_to([-2.1, 2.3, 0]), smp.animate.scale(1.25).move_to([2.1, 2.3, 0]), rt=0.4)
        ct = fitw(bold("THE CATCH", GOLD, 1.1), 6.0).move_to([0, 5.9, 0])
        self.P(FadeIn(ct, scale=1.4), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(ct, 0.04, 0.5)
        lb = VGroup(label("order over R750", CREAM, 0.34), bold("FREE ANYWAY", MINT, 0.62)).arrange(DOWN, buff=0.12).move_to([-2.1, 0.2, 0])
        self.at(wt("catch", "big") - 0.15)
        self.P(FadeIn(lb, shift=UP * 0.3), Indicate(bigp, scale_factor=1.08, color=MINT), rt=0.4)
        pz = VGroup(label("plan saves", CREAM, 0.34), bold("R0", CORAL, 1.0)).arrange(DOWN, buff=0.1).move_to([-2.1, -2.0, 0])
        self.at(wt("catch", "anyway") - 0.05)
        self.P(FadeIn(pz, scale=1.4), rt=0.3)
        rb = VGroup(label("order under R750", CREAM, 0.34), bold("+R75 FEE", CORAL, 0.62)).arrange(DOWN, buff=0.12).move_to([2.1, 0.2, 0])
        ps = VGroup(label("plan saves", CREAM, 0.34), bold("R75", MINT, 1.0)).arrange(DOWN, buff=0.1).move_to([2.1, -2.0, 0])
        self.at(wt("catch", "plan") - 0.2)
        self.P(FadeIn(rb, shift=UP * 0.3), FadeIn(ps, scale=1.4), Indicate(smp, scale_factor=1.1, color=GOLD), rt=0.45)
        self.bob(bigp, 0.05, 0.5, 0.02); self.bob(smp, 0.06, 0.7, 0.03)
        self.bob(ps, 0.03, 0.6)

        # ---------- MATHS: R468 / R75 ----------
        self.at("maths")
        sg = swap_ground(NAVY_T, NAVY_B)
        for m in Group(bigp, smp).get_family(): m.clear_updaters()
        self.clear(ct, bigp, smp, lb, pz, rb, ps, rt=0.2)
        self.P(sg, rt=0.1)
        calc = RoundedRectangle(corner_radius=0.5, width=6.6, height=8.6, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).move_to([0, 1.7, 0])
        scr = RoundedRectangle(corner_radius=0.3, width=5.6, height=3.0, stroke_width=0, fill_color="#C8F7E1", fill_opacity=1).move_to([0, 4.1, 0])
        keys = VGroup(*[RoundedRectangle(corner_radius=0.18, width=1.1, height=0.8, stroke_width=0, fill_color=VIOLET if (i % 4) < 3 else GOLD, fill_opacity=1)
                        .move_to([-1.95 + (i % 4) * 1.3, 1.75 - (i // 4) * 1.05, 0]) for i in range(16)])
        self.P(FadeIn(calc, shift=UP * 0.6), FadeIn(scr, shift=UP * 0.6), FadeIn(keys, shift=UP * 0.6), rt=0.35)
        self.bob(VGroup(calc, scr, keys), 0.03, 0.4)
        e1 = bold("R468", NAVY, 0.9).move_to([-1.3, 4.75, 0])
        self.P(FadeIn(e1, shift=RIGHT * 0.3), Indicate(keys[0], color=CREAM), rt=0.3)
        self.at(wt("maths", "divided") - 0.05)
        e2 = VGroup(bold("÷", VIOLET_D, 0.8), bold("R75", NAVY, 0.9)).arrange(RIGHT, buff=0.25).move_to([1.3, 4.75, 0])
        self.P(FadeIn(e2, shift=RIGHT * 0.3), Indicate(keys[3], color=CREAM), rt=0.3)
        self.at(wt("maths", "more") - 0.25)
        e3 = bold("= 6.24", "#0E8F5E", 1.0).move_to([0, 3.45, 0])
        self.P(FadeIn(e3, scale=1.4), Indicate(keys[15], color=CREAM), rt=0.3)
        m6 = pill("MORE THAN 6 FEES", GOLD, 6.2, 0.95).move_to([0, -3.05, 0])
        self.P(FadeIn(m6, scale=1.3), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(m6, 0.03, 0.6)
        s2 = src("R39 x 12 = R468; R468 / R75 = 6.24 (calc)")
        self.P(FadeIn(s2), rt=0.2)

        # ---------- SEVEN: balance scale tips at 7 small orders ----------
        self.at("seven")
        sg = swap_ground(GREEN_T, GREEN_B)
        for m in Group(calc, scr, keys).get_family(): m.clear_updaters()
        self.clear(calc, scr, keys, e1, e2, e3, m6, s2, rt=0.2)
        self.P(sg, rt=0.1)
        PIV = np.array([0, 2.1, 0])
        post = RoundedRectangle(corner_radius=0.15, width=0.4, height=4.2, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to(PIV + DOWN * 2.1)
        foot = RoundedRectangle(corner_radius=0.2, width=3.0, height=0.45, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to(PIV + DOWN * 4.2)
        knob = Circle(radius=0.3, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to(PIV)
        ang = ValueTracker(-0.22)  # >0 tips the right (fees) side down
        L = 2.85
        def side(sgn):
            a = ang.get_value()
            return PIV + np.array([sgn * L * math.cos(a), -sgn * L * math.sin(a), 0])
        beam = always_redraw(lambda: Line(side(-1), side(1), stroke_width=22, color=CREAM))
        def pan(sgn, col):
            def mk():
                p = side(sgn) + DOWN * 1.5
                strings = VGroup(Line(side(sgn), p + LEFT * 1.1 + UP * 0.15, stroke_width=4, color=CREAM), Line(side(sgn), p + RIGHT * 1.1 + UP * 0.15, stroke_width=4, color=CREAM))
                dish = ArcBetweenPoints(p + LEFT * 1.15, p + RIGHT * 1.15, angle=PI * 0.75, stroke_width=0, fill_color=col, fill_opacity=1)
                return VGroup(strings, dish)
            return always_redraw(mk)
        panL, panR = pan(-1, VIOLET), pan(1, MINT)
        plan_w = always_redraw(lambda: VGroup(label("plan", CREAM, 0.3), bold("R468", GOLD, 0.6)).arrange(DOWN, buff=0.05).move_to(side(-1) + DOWN * 2.45))
        nv = ValueTracker(0)
        fee_w = always_redraw(lambda: VGroup(label("fees saved", CREAM, 0.3), bold("R" + str(75 * int(round(nv.get_value()))), MINT, 0.6)).arrange(DOWN, buff=0.05).move_to(side(1) + DOWN * 2.45))
        self.P(FadeIn(post), FadeIn(foot), FadeIn(knob), rt=0.25)
        self.add(beam, panL, panR, plan_w, fee_w)
        # seven small parcels drop into the right pan
        ps7 = VGroup(*[self.parcel(0.42).move_to([-3.6 + k * 1.2, -2.85, 0]) for k in range(7)])
        tally = VGroup(*[bold(str(k + 1), CREAM, 0.42).move_to([-3.6 + k * 1.2, -3.38, 0]) for k in range(7)])
        hd7 = fitw(bold("7 ORDERS UNDER R750", GOLD, 0.85), 7.8).move_to([0, 6.15, 0])
        self.at(wt("seven", "seven") - 0.15)
        self.P(FadeIn(hd7, shift=DOWN * 0.3), rt=0.3)
        self.bob(hd7, 0.03, 0.5)
        t0 = wt("seven", "even") + 0.1
        step = max(0.25, (t0 - self.t - 0.6) / 7)
        for k in range(7):
            tgt = 0.22 if k == 6 else -0.22 + 0.06 * (k + 1)
            self.P(FadeIn(ps7[k], shift=DOWN * 0.5), FadeIn(tally[k], scale=1.4), nv.animate.set_value(k + 1), ang.animate.set_value(tgt), rt=step)
        be = pill("BREAK EVEN AT 7", MINT, 5.6, 0.85).move_to([0, 4.85, 0])
        self.P(FadeIn(be, scale=1.4), Flash(side(1), color=MINT, flash_radius=1.2, line_length=0.35), rt=0.3)
        self.bob(be, 0.03, 0.6)
        s3 = src("7 x R75 = R525, more than the R468 plan (calc)")
        self.P(FadeIn(s3), rt=0.2)

        # ---------- LESS: six or fewer ----------
        self.at("less")
        self.P(FadeOut(ps7[6], shift=DOWN * 0.5), FadeOut(tally[6]), FadeOut(be), FadeOut(s3), nv.animate.set_value(6), ang.animate.set_value(-0.1), rt=0.45)
        six = pill("6 ORDERS: R450 < R468", CORAL, 7.0, 0.85).move_to([0, 4.85, 0])
        self.P(FadeIn(six, scale=1.3), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(six, 0.03, 0.6)
        self.at(wt("less", "more") - 0.2)
        pm = fitw(bold("THE PLAN COSTS MORE", CORAL, 0.75), 7.6).move_to([0, -5.45, 0])
        self.P(FadeIn(pm, shift=UP * 0.3), Wiggle(panL), rt=0.45)

        # ---------- COUNT: count last year's small orders ----------
        self.at("count")
        sg = swap_ground(MAG_T, MAG_B)
        for m in Group(beam, panL, panR, plan_w, fee_w).get_family(): m.clear_updaters()
        self.clear(post, foot, knob, beam, panL, panR, plan_w, fee_w, ps7[:6], tally[:6], hd7, six, pm, rt=0.22)
        self.P(sg, rt=0.1)
        hist = RoundedRectangle(corner_radius=0.4, width=7.2, height=8.6, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([0, 1.75, 0])
        hh = bold("MY ORDERS, LAST YEAR", NAVY, 0.5).move_to([0, 5.5, 0])
        vals = [1240, 380, 615, 890, 260, 540, 1460, 330]
        rows = VGroup()
        for k, v in enumerate(vals):
            y = 4.6 - k * 0.95
            r = VGroup(RoundedRectangle(corner_radius=0.15, width=6.4, height=0.78, stroke_width=0, fill_color="#EFE6F7", fill_opacity=1).move_to([0, y, 0]),
                       self.parcel(0.3, ORANGE if v < 750 else CYAN, ORANGE_D if v < 750 else CYAN_D).move_to([-2.65, y, 0]),
                       label("order " + str(k + 1), VIOLET_D, 0.3).move_to([-1.9, y, 0], aligned_edge=LEFT),
                       bold("R" + str(v), NAVY, 0.45).move_to([2.85, y, 0], aligned_edge=RIGHT))
            r.small = v < 750
            rows.add(r)
        self.P(FadeIn(hist, shift=UP * 0.5), FadeIn(hh), LaggedStart(*[FadeIn(r, shift=LEFT * 0.3) for r in rows], lag_ratio=0.08), rt=0.8)
        self.bob(VGroup(hist, hh, rows), 0.025, 0.35)
        mag = VGroup(Circle(radius=0.75, stroke_width=16, stroke_color=GOLD, fill_color=CYAN, fill_opacity=0.15),
                     Line([0.53, -0.53, 0], [1.3, -1.3, 0], stroke_width=26, color=GOLD))
        mag.move_to([5.2, 4.0, 0])
        self.add(mag)
        cnum = ValueTracker(0)
        cl = always_redraw(lambda: VGroup(label("under R750:", CREAM, 0.42), bold(str(int(round(cnum.get_value()))), GOLD, 0.9)).arrange(RIGHT, buff=0.25).move_to([0, -3.15, 0]))
        self.add(cl)
        self.at(wt("count", "under") - 0.4)
        k_ = 0
        for r in rows:
            if r.small:
                k_ += 1
                self.P(mag.animate.move_to(r[1].get_center() + RIGHT * 0.3 + DOWN * 0.1), r[0].animate.set_fill(GOLD_L), cnum.animate.set_value(k_), rt=0.22)
        exo = src("Example orders: an illustration")
        self.P(FadeIn(exo), rt=0.15)

        # ---------- CHECK: what the plan covers ----------
        self.at("check")
        sg = swap_ground(TEAL_T, TEAL_B)
        cl.clear_updaters()
        for m in Group(hist, hh, rows).get_family(): m.clear_updaters()
        self.P(sg, FadeOut(Group(hist, hh, rows, cl, exo), scale=0.85), mag.animate.move_to([2.6, 0.2, 0]).scale(1.3), rt=0.3)
        self.remove(*Group(hist, hh, rows, cl, exo).get_family())
        ph = RoundedRectangle(corner_radius=0.5, width=4.8, height=8.2, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([-0.6, 1.4, 0])
        sc = RoundedRectangle(corner_radius=0.32, width=4.3, height=7.6, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to(ph)
        ttl = bold("WHAT'S COVERED?", VIOLET_D, 0.42).move_to(sc.get_top() + DOWN * 0.7)
        lines = VGroup(*[VGroup(RoundedRectangle(corner_radius=0.1, width=0.45, height=0.45, stroke_width=6, stroke_color=VIOLET_D, fill_opacity=0),
                                RoundedRectangle(corner_radius=0.08, width=2.6, height=0.25, stroke_width=0, fill_color="#D9CFEA", fill_opacity=1)).arrange(RIGHT, buff=0.3)
                         .move_to(sc.get_top() + DOWN * (1.8 + 1.0 * i)) for i in range(5)])
        self.P(FadeIn(ph, shift=UP * 0.6), FadeIn(sc, shift=UP * 0.6), FadeIn(ttl), FadeIn(lines), rt=0.35)
        self.bob(VGroup(ph, sc, ttl, lines), 0.03, 0.4)
        mag.add_updater(lambda m: m.move_to([2.2 + 0.6 * math.sin(now() * 1.6), 1.6 + 1.4 * math.sin(now() * 0.9), 0]))
        ck = fitw(bold("CHECK THE PLAN", GOLD, 0.85), 7.0).move_to([0, 6.3, 0])
        self.P(FadeIn(ck, scale=1.3), rt=0.3)
        ticks2 = VGroup(*[VMobject(stroke_width=10, color="#0E8F5E").set_points_as_corners([l[0].get_center() + np.array([-0.15, 0, 0]), l[0].get_center() + np.array([-0.03, -0.14, 0]), l[0].get_center() + np.array([0.2, 0.17, 0])]) for l in lines])
        self.P(LaggedStart(*[Create(t) for t in ticks2], lag_ratio=0.2), rt=0.8)
        s4 = src("Our drawing, not Takealot's app. Plan rules can change: check them before you sign up.")
        self.P(FadeIn(s4), rt=0.2)

        # ---------- GUIDE ----------
        self.at("guide")
        sg = swap_ground(PLUM_T, PLUM_B)
        mag.clear_updaters()
        for m in Group(ph, sc, ttl, lines).get_family(): m.clear_updaters()
        self.clear(ph, sc, ttl, lines, ticks2, mag, ck, s4, rt=0.2)
        lg = logo_card(os.path.join(HERE_IMG, "takealot.png"), 2.6).move_to([0, 3.9, 0])
        t_ = VGroup(bold("HOW TAKEALOT", CREAM, 0.8), bold("MAKES MONEY", GOLD, 0.8)).arrange(DOWN, buff=0.18).move_to([0, 1.0, 0])
        v2 = self.van(0.9).move_to([0, -1.3, 0])
        gp = pill("FULL STORY ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 6.3, 0])
        disc = src("General information, not financial advice. Not sponsored by Takealot.")
        self.P(sg, FadeIn(lg, scale=0.7), FadeIn(t_), FadeIn(v2, shift=RIGHT * 1.0), FadeIn(gp, scale=1.2), FadeIn(disc), rt=0.4)
        v2.wheels.add_updater(lambda m, dt: [w.rotate(-5 * dt) for w in m])
        self.bob(gp, 0.04, 0.6); self.bob(lg, 0.03, 0.4); self.bob(t_, 0.03, 0.5)

        # ---------- LOOP ----------
        self.at("loop")
        old = Group(lg, t_, v2, gp, disc)
        for m in old.get_family(): m.clear_updaters()
        H = self.hook_layout()
        h1, h2, card, gl, ring, sub = H
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(gl), FadeIn(card, scale=0.8), FadeIn(ring),
               FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2, scale=0.8), FadeIn(sub), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        start_hook(*H)
        self.at(END - 0.02)
