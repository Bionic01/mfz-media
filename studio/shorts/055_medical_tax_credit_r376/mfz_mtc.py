"""Short 055: R376 a month less tax. The SARS medical scheme fees tax credit, 2027 tax year: R376 for you, R752 with one dependant,
R254 each extra; a family of four R1,260 a month = R15,120 a year; in your PAYE via payroll, else claim on your return; non-refundable.
Built from main23 (medical aid vs hospital plan vs gap cover). New props (payslip, laptop tax return, wallet) and a drifting-plus texture."""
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
config.background_color = "#1A1150"

STOP = float(os.environ["STOP"]) if os.environ.get("STOP") else None
HERE = os.path.dirname(os.path.abspath(__file__))
TIM = json.load(open(os.path.join(HERE, "timings.json")))
CUE = {x["key"]: (x["start"], x["end"]) for x in TIM["lines"]}
END = TIM["duration"] + 0.5
WORDS = json.load(open(os.path.join(HERE, "words_raw.json")))
HERE_IMG = os.path.join(HERE, "img")

NAVY_T, NAVY_B = "#16307A", "#0A1640"
VIOLET_T, VIOLET_B = "#3B1F8F", "#12093F"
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




class MFZ_MTC(Scene):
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
    def plus(self, s=1.0, col=MINT):
        a = RoundedRectangle(corner_radius=0.12 * s, width=1.0 * s, height=0.34 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        return VGroup(a, a.copy().rotate(PI / 2))

    def person(self, body=MINT, skin="#C98A5E", s=1.0):
        head = Circle(radius=0.55 * s, stroke_width=0, fill_color=skin, fill_opacity=1).move_to([0, 1.0 * s, 0])
        torso = RoundedRectangle(corner_radius=0.6 * s, width=1.8 * s, height=2.0 * s, stroke_width=0, fill_color=body, fill_opacity=1).move_to([0, -0.6 * s, 0])
        return VGroup(torso, head)

    def medcard(self, s=1.0, col=CYAN, dark=CYAN_D):
        c = RoundedRectangle(corner_radius=0.3 * s, width=3.4 * s, height=2.1 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        st = RoundedRectangle(corner_radius=0.1 * s, width=3.4 * s, height=0.4 * s, stroke_width=0, fill_color=dark, fill_opacity=1).move_to([0, 0.45 * s, 0])
        pl = self.plus(0.75 * s, CREAM).move_to([-0.95 * s, -0.35 * s, 0])
        l1 = RoundedRectangle(corner_radius=0.05 * s, width=1.4 * s, height=0.16 * s, stroke_width=0, fill_color=CREAM, fill_opacity=0.85).move_to([0.6 * s, -0.2 * s, 0])
        l2 = RoundedRectangle(corner_radius=0.05 * s, width=1.0 * s, height=0.16 * s, stroke_width=0, fill_color=CREAM, fill_opacity=0.6).move_to([0.4 * s, -0.55 * s, 0])
        return VGroup(c, st, pl, l1, l2)

    def payslip(self, s=1.0, credit="- R376"):
        p = RoundedRectangle(corner_radius=0.35 * s, width=5.6 * s, height=4.8 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        bar = RoundedRectangle(corner_radius=0.35 * s, width=5.6 * s, height=0.95 * s, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).align_to(p, UP)
        ht = bold("PAYSLIP", CREAM, 0.48 * s).move_to(bar)
        rows = VGroup()
        for k, (name, w) in enumerate([("Salary", 1.5), ("Medical aid", 1.1), ("Income tax", 1.3)]):
            y = (0.95 - 0.72 * k) * s
            t = label(name, NAVY, 0.3 * s).move_to([-2.4 * s, y, 0], aligned_edge=LEFT)
            b = RoundedRectangle(corner_radius=0.06 * s, width=w * s, height=0.2 * s, stroke_width=0, fill_color="#CFC3E6", fill_opacity=1).move_to([(2.3 - w / 2) * s, y, 0])
            rows.add(VGroup(t, b))
        hl = RoundedRectangle(corner_radius=0.3 * s, width=5.0 * s, height=0.95 * s, stroke_width=0, fill_color=MINT, fill_opacity=1).move_to([0, -1.55 * s, 0])
        ht2 = fitw(bold("MEDICAL TAX CREDIT", NAVY, 0.36 * s), 2.9 * s).move_to([-0.85 * s, -1.55 * s, 0])
        am = bold(credit, NAVY, 0.48 * s).move_to([1.6 * s, -1.55 * s, 0])
        g = VGroup(p, bar, ht, rows, hl, ht2, am)
        g.hl = VGroup(hl, ht2, am)
        return g

    def building(self, s=1.0, col=VIOLET, dark=VIOLET_D):
        b = RoundedRectangle(corner_radius=0.25 * s, width=2.8 * s, height=4.0 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        wins = VGroup(*[RoundedRectangle(corner_radius=0.06 * s, width=0.55 * s, height=0.45 * s, stroke_width=0, fill_color=GOLD_L, fill_opacity=0.9)
                        .move_to([x * s, y * s, 0]) for y in (1.3, 0.55, -0.2) for x in (-0.75, 0, 0.75)])
        door = RoundedRectangle(corner_radius=0.12 * s, width=0.8 * s, height=1.1 * s, stroke_width=0, fill_color=dark, fill_opacity=1).move_to([0, -1.45 * s, 0])
        g = VGroup(b, wins, door)
        g.wins = wins
        return g

    def laptop(self, s=1.0):
        scr = RoundedRectangle(corner_radius=0.25 * s, width=5.4 * s, height=3.6 * s, stroke_width=0, fill_color="#2B2F5E", fill_opacity=1)
        inner = RoundedRectangle(corner_radius=0.15 * s, width=5.0 * s, height=3.2 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        top = RoundedRectangle(corner_radius=0.15 * s, width=5.0 * s, height=0.7 * s, stroke_width=0, fill_color=CYAN_D, fill_opacity=1).align_to(inner, UP)
        tt = bold("TAX RETURN", CREAM, 0.38 * s).move_to(top)
        rows = VGroup(*[VGroup(RoundedRectangle(corner_radius=0.05 * s, width=1.6 * s, height=0.18 * s, stroke_width=0, fill_color="#CFC3E6", fill_opacity=1).move_to([-1.2 * s, y * s, 0]),
                               RoundedRectangle(corner_radius=0.08 * s, width=1.7 * s, height=0.42 * s, stroke_width=4 * s, color="#B9AEDA", fill_opacity=0).move_to([1.15 * s, y * s, 0]))
                        for y in (0.5, -0.2)])
        hl = RoundedRectangle(corner_radius=0.12 * s, width=4.4 * s, height=0.6 * s, stroke_width=0, fill_color=MINT, fill_opacity=1).move_to([0, -0.95 * s, 0])
        hlt = fitw(bold("MEDICAL SCHEME FEES", NAVY, 0.3 * s), 4.0 * s).move_to(hl)
        base = Polygon([-3.3 * s, -2.0 * s, 0], [3.3 * s, -2.0 * s, 0], [2.8 * s, -2.45 * s, 0], [-2.8 * s, -2.45 * s, 0], stroke_width=0, fill_color="#9AA0D6", fill_opacity=1)
        g = VGroup(base, scr, inner, top, tt, rows, hl, hlt)
        g.hl = VGroup(hl, hlt)
        return g

    def wallet(self, s=1.0):
        back = RoundedRectangle(corner_radius=0.35 * s, width=3.6 * s, height=2.5 * s, stroke_width=0, fill_color=ORANGE_D, fill_opacity=1)
        front = RoundedRectangle(corner_radius=0.35 * s, width=3.6 * s, height=1.7 * s, stroke_width=0, fill_color=ORANGE, fill_opacity=1).move_to([0, -0.4 * s, 0])
        clasp = RoundedRectangle(corner_radius=0.2 * s, width=1.0 * s, height=0.6 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to([1.3 * s, -0.25 * s, 0])
        return VGroup(back, front, clasp)

    def hook_layout(self):
        h1 = fitw(bold("R376 A MONTH", GOLD, 1.35), 8.0).move_to([0, 5.95, 0])
        h2 = fitw(bold("LESS TAX", MINT, 1.2), 7.0).move_to([0, 4.45, 0])
        gl = glow([0, 0.6, 0], 4.2, GOLD, peak=0.30)
        ps = self.payslip(0.95).move_to([-0.35, 0.75, 0]).rotate(0.04)
        mc = self.medcard(0.7).move_to([2.75, 2.75, 0]).rotate(-0.16)
        op = pill("IF YOU PAY MEDICAL AID", CREAM, 7.0, 0.95).move_to([0, -2.75, 0])
        return h1, h2, gl, ps, mc, op

    def construct(self):
        random.seed(55)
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
        for i, (c, x, y, r) in enumerate([(GOLD, 2.8, 5.2, 2.6), (CYAN, -3.2, 1.2, 3.0), (PINK, 2.6, -4.6, 3.2), (MINT, -3.0, 7.0, 2.2)]):
            b = glow([x, y, 0], r, c, layers=14, peak=0.15)
            b.base = np.array([x, y, 0.0]); b.k = i
            b.add_updater(lambda m: m.move_to(m.base + np.array([0.8 * math.sin(now() * 0.25 + m.k * 1.7), 0.7 * math.cos(now() * 0.2 + m.k), 0])))
            blobs.add(b)
        blobs.set_z_index(-15)
        self.add(blobs)
        # texture new to this Short: soft rounded plus signs drifting up and turning slowly, at three depths
        pl = VGroup()
        for i in range(22):
            depth = random.choice([0.5, 0.8, 1.2])
            p = self.plus(0.42 * depth, random.choice([MINT, CYAN, GOLD_L, CREAM]))
            p.set_opacity(0.10 + 0.12 * depth)
            p.x0, p.y0, p.v, p.w = random.uniform(-4.4, 4.4), random.uniform(-8.2, 8.2), 0.25 * depth + 0.1, random.uniform(-0.4, 0.4)
            p.add_updater(lambda m, dt: (m.rotate(m.w * dt), m.move_to([m.x0 + 0.3 * math.sin(now() * 0.5 + m.y0), (m.y0 + m.v * now() + 8.2) % 16.4 - 8.2, 0])))
            pl.add(p)
        pl.set_z_index(-14)
        self.add(pl)
        # twinkling dots
        dots = VGroup()
        for i in range(26):
            d = Dot(radius=random.uniform(0.03, 0.06), color=random.choice([GOLD_L, CREAM, CYAN]))
            d.move_to([random.uniform(-4.4, 4.4), random.uniform(-8, 8), 0]); d.k = random.uniform(0, TAU); d.f = random.uniform(1.2, 2.6)
            d.add_updater(lambda m: m.set_opacity(0.15 + 0.45 * (0.5 + 0.5 * math.sin(now() * m.f + m.k))))
            dots.add(d)
        dots.set_z_index(-13)
        self.add(dots)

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
            return fitw(label(txt, CREAM, 0.22), 8.3).set_opacity(0.85).move_to([0, y, 0])

        def start_hook(h1, h2, gl, ps, mc, op):
            gl.w0 = gl.width
            gl.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(now() * 2.6))))
            self.bob(ps, 0.06, 0.45, 0.008)
            self.bob(mc, 0.09, 0.6, 0.02)
            self.bob(h1, 0.05, 0.5)
            self.bob(h2, 0.04, 0.6)
            self.bob(op, 0.03, 0.55)
            hl = ps.hl[0]
            hl.add_updater(lambda m: m.set_fill(opacity=0.8 + 0.2 * math.sin(now() * 4)))

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        h1, h2, gl, ps, mc, op = H
        self.add(gl, ps, mc, h1, h2, op)
        start_hook(*H)
        self.W(0.2)
        self.P(Indicate(h1, scale_factor=1.06, color=GOLD_L), rt=0.6)
        self.at(wt("hook", "less") - 0.1)
        self.P(Indicate(h2, scale_factor=1.08, color=MINT_D), Flash(ps.hl.get_center(), color=MINT, flash_radius=2.6, line_length=0.4), rt=0.6)

        # ---------- WHAT: the medical tax credit; SARS takes R376 a month off your income tax ----------
        self.at("what")
        sg = swap_ground(NAVY_T, NAVY_B)
        for m in Group(*H).get_family(): m.clear_updaters()
        self.P(sg, FadeOut(Group(gl, ps, mc, h1, h2, op), scale=0.85), rt=0.35)
        self.remove(gl, ps, mc, h1, h2, op)
        t1 = VGroup(bold("THE MEDICAL", CREAM, 0.8), bold("TAX CREDIT", GOLD, 0.8)).arrange(DOWN, buff=0.12).move_to([0, 5.7, 0])
        self.P(FadeIn(t1, shift=DOWN * 0.4), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(t1, 0.04, 0.5)
        lc = logo_card(os.path.join(HERE_IMG, "sars_logo_wide.png"), 4.8).move_to([0, 3.0, 0])
        self.at(wt("what", "SARS") - 0.2)
        self.P(FadeIn(lc, shift=UP * 0.5, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        lc.base = lc.get_center()
        lc.add_updater(lambda m: m.move_to(m.base + UP * 0.05 * math.sin(now() * 2.2)))
        # tax bar with a mint chunk taken off the top
        U = 0.35
        BASE = -2.6
        taxb = RoundedRectangle(corner_radius=0.22, width=2.4, height=6 * U, stroke_width=0, fill_color=CORAL, fill_opacity=1).move_to([-2.0, BASE + 3 * U, 0])
        chunk = RoundedRectangle(corner_radius=0.22, width=2.4, height=2.2 * U, stroke_width=0, fill_color=MINT, fill_opacity=1).move_to([-2.0, BASE + 6 * U + 1.1 * U + 0.06, 0])
        tl = label("your income tax", CREAM, 0.32).move_to([-2.0, BASE - 0.35, 0])
        you = self.person(GOLD, "#8D5A3B", 0.85).move_to([2.0, BASE + 1.45, 0])
        card2 = self.medcard(0.42).move_to([2.95, BASE + 0.6, 0]).rotate(-0.2)
        self.at(wt("what", "376") - 0.3)
        self.P(GrowFromEdge(taxb, DOWN), FadeIn(tl), FadeIn(chunk), rt=0.35)
        ct = VGroup(bold("- R376", MINT, 0.7), bold("A MONTH", CREAM, 0.38)).arrange(DOWN, buff=0.06)
        ct.move_to([-2.0, BASE + 6 * U + 1.05, 0])
        self.P(chunk.animate.shift(UP * 1.0 + RIGHT * 0.3).rotate(0.15).set_opacity(0), FadeIn(ct, scale=1.4), rt=0.55, rate_func=rate_functions.ease_out_cubic)
        self.remove(chunk)
        self.bob(ct, 0.04, 0.6)
        self.at(wt("what", "medical", 1) - 0.2)
        self.P(FadeIn(you, shift=UP * 0.5), FadeIn(card2, shift=LEFT * 0.4), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(you, 0.05, 0.7)
        self.bob(card2, 0.06, 0.8, 0.02)
        s2 = src("Source: SARS, medical tax credit rates, 2027 tax year (1 Mar 2026 - 28 Feb 2027)")
        self.P(FadeIn(s2), rt=0.2)

        # ---------- DEP / EXTRA / FAMILY: one family row that grows ----------
        self.at("dep")
        sg = swap_ground(TEAL_T, TEAL_B)
        old = Group(t1, lc, taxb, tl, ct, you, card2, s2)
        for m in old.get_family(): m.clear_updaters()
        self.P(sg, FadeOut(old, scale=0.85), rt=0.35)
        self.remove(*old.get_family())
        FY = -0.4
        fam = [self.person(GOLD, "#8D5A3B", 0.95), self.person(PINK, "#C98A5E", 0.95), self.person(CYAN, "#6B4226", 0.65), self.person(VIOLET, "#E0A878", 0.65)]
        xs = [-3.05, -1.0, 1.1, 3.0]
        names = ["you", "partner", "child", "child"]
        for p, x in zip(fam, xs):
            p.move_to([x, FY, 0]); p.shift(UP * ((FY - 0.9) - p.get_bottom()[1]))
        nms = [label(n, CREAM, 0.34).move_to([x, FY - 1.35, 0]) for n, x in zip(names, xs)]
        chips = [pill(t, c, 1.7, 0.6) for t, c in (("R376", GOLD), ("R376", GOLD), ("+R254", MINT), ("+R254", MINT))]
        for c, p in zip(chips, fam):
            c.next_to(p, UP, buff=0.25)
        floor = RoundedRectangle(corner_radius=0.08, width=8.2, height=0.14, stroke_width=0, fill_color=CREAM, fill_opacity=0.6).move_to([0, FY - 0.95, 0])
        tot = ValueTracker(376)
        big = always_redraw(lambda: fitw(bold("R" + format(int(round(tot.get_value())), ",").replace(",", " "), GOLD, 1.5), 7.5).move_to([0, 5.6, 0]))
        am = bold("A MONTH", CREAM, 0.55).move_to([0, 4.35, 0])
        self.P(FadeIn(floor), FadeIn(fam[0], shift=UP * 0.5), FadeIn(nms[0]), FadeIn(chips[0], scale=1.3), FadeIn(big), FadeIn(am), rt=0.35)
        self.bob(fam[0], 0.05, 0.7)
        self.at(wt("dep", "dependant") - 0.2)
        self.P(FadeIn(fam[1], shift=UP * 0.5), FadeIn(nms[1]), FadeIn(chips[1], scale=1.3), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(fam[1], 0.05, 0.8)
        self.at(wt("dep", "752") - 0.25)
        self.P(tot.animate.set_value(752), Flash([0, 5.6, 0], color=GOLD, flash_radius=2.6, line_length=0.4), rt=0.6)
        s3 = src("SARS 2027 tax year: R376 you, R752 with one dependant, R254 each extra dependant")
        self.P(FadeIn(s3), rt=0.2)
        self.at("extra")
        sg = swap_ground(GREEN_T, GREEN_B)
        self.P(sg, FadeIn(fam[2], shift=UP * 0.5), FadeIn(nms[2]), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(fam[2], 0.07, 1.0)
        ex = pill("EACH EXTRA DEPENDANT +R254", MINT, 7.4, 0.8).move_to([0, 3.15, 0])
        self.at(wt("extra", "254") - 0.3)
        self.P(FadeIn(chips[2], scale=1.4), FadeIn(ex, shift=DOWN * 0.3), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(ex, 0.03, 0.6)
        self.at("family")
        sg = swap_ground(MAG_T, MAG_B)
        ex.clear_updaters()
        self.P(sg, FadeOut(ex), rt=0.3)
        self.remove(ex)
        self.at(wt("family", "two") - 0.15)
        self.P(FadeIn(fam[3], shift=UP * 0.5), FadeIn(nms[3]), FadeIn(chips[3], scale=1.4), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(fam[3], 0.07, 1.1)
        self.at(wt("family", "1,260") - 0.25)
        self.P(tot.animate.set_value(1260), rt=0.8, rate_func=rate_functions.ease_out_cubic)
        self.P(Flash([0, 5.6, 0], color=GOLD, flash_radius=2.8, line_length=0.45), *[Indicate(c, scale_factor=1.1) for c in chips], rt=0.4)
        sum_ = fitw(label("R752 + R254 + R254 = R1 260", CREAM, 0.4), 7.6).move_to([0, 3.3, 0])
        self.P(FadeIn(sum_, shift=UP * 0.2), rt=0.25)

        # ---------- YEAR: 12 months of the tax year (March to February) -> R15 120 ----------
        self.at("year")
        sg = swap_ground(VIOLET_T, VIOLET_B)
        big.clear_updaters()
        old = Group(*fam, *nms, *chips, floor, big, am, sum_, s3)
        for m in old.get_family(): m.clear_updaters()
        self.P(sg, FadeOut(old, scale=0.85), rt=0.3)
        self.remove(*old.get_family())
        months = "MAR APR MAY JUN JUL AUG SEP OCT NOV DEC JAN FEB".split()
        tiles = VGroup()
        for k, mo in enumerate(months):
            r, c = divmod(k, 4)
            t = RoundedRectangle(corner_radius=0.22, width=1.8, height=1.3, stroke_width=0, fill_color=PANEL, fill_opacity=1).set_z_index(1)
            tt = bold(mo, CREAM, 0.4).set_z_index(3)
            g = VGroup(t, tt.move_to(t)).move_to([-2.85 + 1.9 * c, 1.5 - 1.42 * r, 0])
            tiles.add(g)
        tot2 = ValueTracker(0)
        big2 = always_redraw(lambda: fitw(bold("R" + format(int(round(tot2.get_value())), ",").replace(",", " "), GOLD, 1.5), 7.5).move_to([0, 5.6, 0]))
        ay = bold("A YEAR LESS TAX", MINT, 0.62).move_to([0, 4.3, 0])
        self.P(LaggedStart(*[FadeIn(t, scale=0.6) for t in tiles], lag_ratio=0.04), FadeIn(big2), rt=0.5)
        self.P(LaggedStart(*[t[0].animate.set_fill(GOLD) for t in tiles], lag_ratio=0.12), *[t[1].animate.set_color(NAVY) for t in tiles],
               tot2.animate.set_value(15120), rt=1.6, rate_func=rate_functions.linear)
        self.P(FadeIn(ay, scale=1.3), Flash([0, 5.6, 0], color=GOLD, flash_radius=3.0, line_length=0.45), rt=0.4)
        self.bob(ay, 0.04, 0.6)
        for k, t in enumerate(tiles):
            t.k = k
            t.add_updater(lambda m: m[0].set_fill(opacity=0.8 + 0.2 * math.sin(now() * 3 + m.k * 0.6)))
        s4 = src("R1 260 x 12 = R15 120 (an illustration: you, a partner and two children)")
        self.P(FadeIn(s4), rt=0.2)

        # ---------- PAYROLL: already in your payslip ----------
        self.at("payroll")
        sg = swap_ground(TEAL_T, TEAL_B)
        big2.clear_updaters()
        old = Group(tiles, big2, ay, s4)
        for m in old.get_family(): m.clear_updaters()
        self.P(sg, FadeOut(old, scale=0.85), rt=0.3)
        self.remove(*old.get_family())
        bd = self.building(0.75).move_to([-2.7, 4.6, 0])
        bl = label("employer", CREAM, 0.34).next_to(bd, DOWN, buff=0.15)
        hd = fitw(bold("THROUGH PAYROLL?", CREAM, 0.7), 4.6).move_to([1.6, 5.0, 0])
        self.P(FadeIn(bd, shift=UP * 0.4), FadeIn(bl), FadeIn(hd, shift=DOWN * 0.3), rt=0.35)
        for k, wv in enumerate(bd.wins):
            wv.k = k
            wv.add_updater(lambda m: m.set_fill(opacity=0.55 + 0.4 * (0.5 + 0.5 * math.sin(now() * 2.2 + m.k * 1.3))))
        self.bob(hd, 0.04, 0.5)
        ps2 = self.payslip(0.9).move_to([0.5, 0.25, 0])
        self.at(wt("payroll", "payroll") - 0.4)
        self.P(FadeIn(ps2, shift=DOWN * 1.2 + LEFT * 0.6, scale=0.8), rt=0.45, rate_func=rate_functions.ease_out_back)
        self.bob(ps2, 0.05, 0.45, 0.008)
        al = pill("ALREADY IN YOUR PAYSLIP", MINT, 7.0, 0.85).move_to([0, -2.8, 0])
        self.at(wt("payroll", "already") - 0.2)
        tick = VMobject(stroke_width=22, color=GOLD).set_points_as_corners([[-0.35, 0.0, 0], [-0.05, -0.32, 0], [0.5, 0.4, 0]])
        tick.move_to(ps2.hl.get_right() + RIGHT * 0.45)
        self.P(Create(tick), Indicate(ps2.hl, scale_factor=1.06, color=MINT_D), FadeIn(al, scale=1.3), rt=0.45)
        self.bob(al, 0.03, 0.6)
        s5 = src("SARS: your employer takes the credit into account when it works out your PAYE")
        self.P(FadeIn(s5), rt=0.2)

        # ---------- CLAIM: self-employed? claim it on your tax return ----------
        self.at("claim")
        sg = swap_ground(PLUM_T, PLUM_B)
        old = Group(bd, bl, hd, ps2, tick, al, s5)
        for m in old.get_family(): m.clear_updaters()
        self.P(sg, FadeOut(old, scale=0.85), rt=0.3)
        self.remove(*old.get_family())
        lp = self.laptop(1.0).move_to([0, 0.6, 0])
        hd2 = fitw(bold("NOT ON YOUR PAYSLIP?", CREAM, 0.72), 7.8).move_to([0, 5.7, 0])
        self.P(FadeIn(hd2, shift=DOWN * 0.3), FadeIn(lp, shift=UP * 0.6), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(lp, 0.04, 0.45)
        self.bob(hd2, 0.04, 0.55)
        se = pill("SELF-EMPLOYED", ORANGE, 4.4, 0.8).move_to([0, 4.25, 0])
        self.at(wt("claim", "self") - 0.2)
        self.P(FadeIn(se, scale=1.4), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(se, 0.04, 0.7)
        self.at(wt("claim", "claim") - 0.2)
        cl = pill("CLAIM IT ON YOUR TAX RETURN", GOLD, 7.4, 0.85).move_to([0, -2.8, 0])
        self.P(Indicate(lp.hl, scale_factor=1.08, color=MINT_D), FadeIn(cl, shift=UP * 0.3), rt=0.4)
        cur = Triangle(stroke_width=0, fill_color=CREAM, fill_opacity=1).scale(0.22).rotate(-0.5).move_to(lp.hl.get_right() + DOWN * 0.3)
        cur.add_updater(lambda m: m.move_to(lp.hl.get_right() + np.array([-0.4 + 0.15 * math.sin(now() * 3), -0.35 + 0.08 * math.cos(now() * 3), 0])))
        self.add(cur)
        s6 = src("SARS: if your employer didn't apply it (e.g. self-employed or retired), claim it on assessment")
        self.P(FadeIn(s6), rt=0.2)

        # ---------- CATCH: only lowers tax you owe; no tax, no payout ----------
        self.at("catch")
        sg = swap_ground(MAG_T, MAG_B)
        old = Group(lp, hd2, se, cl, cur, s6)
        for m in old.get_family(): m.clear_updaters()
        self.P(sg, FadeOut(old, scale=0.85), rt=0.3)
        self.remove(*old.get_family())
        oc = fitw(bold("ONE CATCH", CORAL, 1.1), 6.5).move_to([0, 5.7, 0])
        self.P(FadeIn(oc, scale=1.4), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(oc, 0.04, 0.55)
        BASE = -2.4
        tax = RoundedRectangle(corner_radius=0.22, width=2.6, height=4.6, stroke_width=0, fill_color=CORAL, fill_opacity=1)
        tax.move_to([-1.9, BASE + 2.3, 0])
        txl = label("tax you owe", CREAM, 0.34).move_to([-1.9, BASE - 0.35, 0])
        cr = RoundedRectangle(corner_radius=0.22, width=2.6, height=1.6, stroke_width=0, fill_color=MINT, fill_opacity=1).move_to([1.9, BASE + 0.8, 0])
        crt = bold("CREDIT", NAVY, 0.45).move_to(cr)
        crg = VGroup(cr, crt)
        fl = RoundedRectangle(corner_radius=0.08, width=8.0, height=0.14, stroke_width=0, fill_color=CREAM, fill_opacity=0.6).move_to([0, BASE - 0.07, 0])
        self.P(FadeIn(fl), GrowFromEdge(tax, DOWN), FadeIn(txl), FadeIn(crg, shift=LEFT * 0.5), rt=0.4)
        self.at(wt("catch", "lowers") - 0.2)
        lw = fitw(bold("IT ONLY LOWERS TAX YOU OWE", GOLD, 0.5), 7.8).move_to([0, 4.35, 0])
        self.P(FadeIn(lw, shift=DOWN * 0.2), tax.animate.stretch_to_fit_height(3.0).align_to([0, BASE, 0], DOWN), rt=0.5)
        self.at(wt("catch", "no") - 0.2)
        self.P(tax.animate.stretch_to_fit_height(0.08).align_to([0, BASE, 0], DOWN), rt=0.4)
        r0 = bold("R0 TAX", CREAM, 0.6).move_to([-1.9, BASE + 0.6, 0])
        self.P(FadeIn(r0, scale=1.3), rt=0.25)
        wl = self.wallet(0.55).move_to([1.9, BASE + 0.65, 0])
        lc2 = logo_card(os.path.join(HERE_IMG, "sars_logo_wide.png"), 3.6).move_to([0, 2.5, 0])
        self.at(wt("catch", "SARS") - 0.2)
        self.P(FadeOut(crg, shift=UP * 0.5), FadeIn(wl, shift=UP * 0.4), FadeIn(lc2, scale=0.9), rt=0.35)
        self.bob(wl, 0.05, 0.7, 0.02)
        lc2.base = lc2.get_center()
        lc2.add_updater(lambda m: m.move_to(m.base + UP * 0.04 * math.sin(now() * 2.2)))
        np_ = pill("NO PAYOUT", CORAL, 3.6, 0.75, CREAM).move_to([1.9, BASE + 2.0, 0]).rotate(0.08)
        self.at(wt("catch", "pay", 2) - 0.1)
        self.P(FadeIn(np_, scale=1.6), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(np_, 0.04, 0.8, 0.02)
        s7 = src("SARS: the credit is non-refundable and can't be carried over to the next year")
        self.P(FadeIn(s7), rt=0.2)

        # ---------- GUIDE ----------
        self.at("guide")
        sg = swap_ground(TEAL_T, TEAL_B)
        old = Group(oc, tax, txl, fl, lw, r0, wl, lc2, np_, s7)
        for m in old.get_family(): m.clear_updaters()
        self.P(sg, FadeOut(old, scale=0.85), rt=0.3)
        self.remove(*old.get_family())
        gp = pill("FULL GUIDE ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 6.1, 0])
        ic = VGroup(self.medcard(0.55, VIOLET, VIOLET_D), self.building(0.42, CYAN, CYAN_D), self.medcard(0.55, GOLD, GOLD_D)).arrange(RIGHT, buff=0.35).move_to([0, 3.4, 0])
        hh = VGroup(RoundedRectangle(corner_radius=0.1, width=0.6, height=0.6, stroke_width=0, fill_color=CREAM, fill_opacity=1), bold("H", CYAN_D, 0.4))
        hh.move_to(ic[1].get_top() + DOWN * 0.45)
        ic[1].add(hh)
        t_ = VGroup(bold("MEDICAL AID VS", CREAM, 0.62), bold("HOSPITAL PLAN VS", CREAM, 0.62), bold("GAP COVER", GOLD, 0.62)).arrange(DOWN, buff=0.12).move_to([0, -0.2, 0])
        disc = src("General information, not financial advice.")
        self.P(sg, FadeIn(gp, scale=1.2), LaggedStart(*[FadeIn(u, shift=DOWN * 0.5) for u in ic], lag_ratio=0.2), FadeIn(t_), FadeIn(disc), rt=0.5)
        for k, u in enumerate(ic):
            self.bob(u, 0.06, 0.5 + 0.15 * k, 0.02)
        self.bob(gp, 0.04, 0.6)
        self.bob(t_, 0.03, 0.4)

        # ---------- LOOP ----------
        self.at("loop")
        old = Group(gp, ic, t_, disc)
        for m in old.get_family(): m.clear_updaters()
        H = self.hook_layout()
        h1, h2, gl, ps, mc, op = H
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(gl), FadeIn(ps, shift=UP * 0.5), FadeIn(mc, shift=LEFT * 0.4),
               FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2, scale=0.8), FadeIn(op), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        start_hook(*H)
        self.at(END - 0.02)
