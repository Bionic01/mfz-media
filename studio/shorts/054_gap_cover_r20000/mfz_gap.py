"""Short 054: R20,000 or R0? Same operation. A hospital plan pays 100% of the scheme rate (R10,000), the doctors charge R30,000,
so you owe R20,000; gap cover pays that shortfall up to its limits. One big provider from R58 / R295 a month; only 1 in 5 members has it;
it sits on top of a medical scheme. Built from main23 (medical aid vs hospital plan vs gap cover). New layout, props and rain texture."""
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




class MFZ_GAP(Scene):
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

    def hospital(self, s=1.0):
        """A generic hospital: plain 'H' tile, never a red cross or a group's name."""
        body = RoundedRectangle(corner_radius=0.35 * s, width=5.0 * s, height=4.4 * s, stroke_width=0, fill_color=CYAN_D, fill_opacity=1)
        wing = RoundedRectangle(corner_radius=0.3 * s, width=7.0 * s, height=2.2 * s, stroke_width=0, fill_color=CYAN, fill_opacity=1).move_to([0, -1.1 * s, 0])
        tile = RoundedRectangle(corner_radius=0.2 * s, width=1.5 * s, height=1.5 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([0, 1.25 * s, 0])
        hh = bold("H", CYAN_D, 1.0 * s).move_to(tile)
        wins = VGroup(*[RoundedRectangle(corner_radius=0.08 * s, width=0.62 * s, height=0.55 * s, stroke_width=0, fill_color=GOLD_L, fill_opacity=0.9)
                        .move_to([x * s, y * s, 0]) for y in (-0.75, -1.55) for x in (-2.75, -1.85, 1.85, 2.75)])
        door = RoundedRectangle(corner_radius=0.15 * s, width=1.3 * s, height=1.5 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([0, -1.45 * s, 0])
        g = VGroup(wing, body, tile, hh, wins, door)
        g.wins = wins
        return g

    def umbrella(self, s=1.0, col=GOLD, col2=GOLD_D):
        canopy = Sector(radius=2.0 * s, angle=PI, start_angle=0, stroke_width=0, fill_color=col, fill_opacity=1)
        ribs = VGroup(*[Sector(radius=2.0 * s, angle=PI / 6, start_angle=PI / 6 * (2 * k + 1), stroke_width=0, fill_color=col2, fill_opacity=1) for k in range(3)])
        scal = VGroup(*[Circle(radius=0.334 * s, stroke_width=0, fill_color=col if k % 2 == 0 else col2, fill_opacity=1).move_to([(-1.667 + 0.667 * k) * s, 0, 0]) for k in range(6)])
        pole = Line([0, 0, 0], [0, -2.2 * s, 0], stroke_width=14 * s, color=CREAM)
        hook = Arc(radius=0.28 * s, start_angle=PI, angle=PI, stroke_width=14 * s, color=CREAM).move_to([0.28 * s, -2.3 * s, 0])
        tip = Circle(radius=0.12 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([0, 2.05 * s, 0])
        return VGroup(pole, hook, canopy, ribs, scal, tip)

    def person(self, body=MINT, skin="#C98A5E", s=1.0, cap=None):
        head = Circle(radius=0.55 * s, stroke_width=0, fill_color=skin, fill_opacity=1).move_to([0, 1.0 * s, 0])
        torso = RoundedRectangle(corner_radius=0.6 * s, width=1.8 * s, height=2.0 * s, stroke_width=0, fill_color=body, fill_opacity=1).move_to([0, -0.6 * s, 0])
        g = VGroup(torso, head)
        if cap:
            g.add(Sector(radius=0.58 * s, angle=PI, start_angle=0, stroke_width=0, fill_color=cap, fill_opacity=1).move_to([0, 1.33 * s, 0]))
        return g

    def bill(self, amt, s=1.0, head="DOCTORS' BILL", col=CORAL):
        p = RoundedRectangle(corner_radius=0.3 * s, width=4.6 * s, height=3.0 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        bar = RoundedRectangle(corner_radius=0.3 * s, width=4.6 * s, height=0.8 * s, stroke_width=0, fill_color=col, fill_opacity=1).align_to(p, UP)
        ht = fitw(bold(head, CREAM, 0.42 * s), 4.0 * s).move_to(bar)
        ls = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=w * s, height=0.14 * s, stroke_width=0, fill_color="#D9CDEB", fill_opacity=1)
                      .move_to([(-1.9 + w / 2) * s, (0.35 - 0.33 * k) * s, 0]) for k, w in enumerate([2.6, 1.8, 2.2])])
        a = bold(amt, col, 0.72 * s).move_to([0.9 * s, -0.9 * s, 0])
        g = VGroup(p, bar, ht, ls, a)
        g.amt = a
        return g

    def tag(self, top, price, col, s=1.0):
        r = RoundedRectangle(corner_radius=0.35 * s, width=3.6 * s, height=2.6 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        hole = Circle(radius=0.16 * s, stroke_width=0, fill_color=NAVY, fill_opacity=1).move_to([0, 0.95 * s, 0])
        t1 = fitw(bold(top, NAVY, 0.36 * s), 3.2 * s).move_to([0, 0.45 * s, 0])
        t2 = fitw(bold(price, NAVY, 0.85 * s), 3.2 * s).move_to([0, -0.35 * s, 0])
        t3 = bold("A MONTH", NAVY, 0.3 * s).move_to([0, -0.95 * s, 0])
        string = Line([0, 1.1 * s, 0], [0, 2.3 * s, 0], stroke_width=6 * s, color=CREAM)
        return VGroup(string, r, hole, t1, t2, t3)

    def hook_layout(self):
        h1 = fitw(bold("R20 000", GOLD, 1.55), 7.6).move_to([0, 6.0, 0])
        h2 = fitw(bold("OR R0?", MINT, 1.3), 7.0).move_to([0, 4.4, 0])
        um = self.umbrella(1.0, GOLD, GOLD_D)
        um.shift(UP * (1.35 - um[2].get_bottom()[1]))
        hp = self.hospital(0.62).move_to([0, -0.45, 0])
        gl = glow([0, 1.0, 0], 4.0, GOLD, peak=0.30)
        op = pill("SAME OPERATION", CREAM, 6.0, 1.0).move_to([0, -2.75, 0])
        return h1, h2, gl, hp, um, op

    def construct(self):
        random.seed(54)
        self.t = 0.0

        def ground(c1, c2):
            r = Rectangle(width=9.4, height=16.4, stroke_width=0)
            r.set_fill(color=[c2, c1], opacity=1)
            r.set_sheen_direction(UP)
            return r
        self.add(ground(VIOLET_T, VIOLET_B).set_z_index(-20))
        clock = ValueTracker(0)
        clock.add_updater(lambda m, dt: m.increment_value(dt))
        self.add(clock)
        now = clock.get_value
        blobs = VGroup()
        for i, (c, x, y, r) in enumerate([(GOLD, -2.8, 5.4, 2.6), (CYAN, 3.2, 1.0, 3.0), (PINK, -2.6, -4.8, 3.2), (MINT, 3.0, 7.0, 2.2)]):
            b = glow([x, y, 0], r, c, layers=14, peak=0.15)
            b.base = np.array([x, y, 0.0]); b.k = i
            b.add_updater(lambda m: m.move_to(m.base + np.array([0.8 * math.sin(now() * 0.25 + m.k * 1.7), 0.7 * math.cos(now() * 0.2 + m.k), 0])))
            blobs.add(b)
        blobs.set_z_index(-15)
        self.add(blobs)
        # texture new to this Short: soft slanted rain streaks falling, at two speeds
        rain = VGroup()
        for i in range(34):
            ln = random.uniform(0.35, 0.8)
            d = Line(ORIGIN, np.array([-0.18 * ln, -ln, 0]), stroke_width=random.choice([5, 7]), color=random.choice([CYAN, CREAM, "#9FD8FF"]))
            d.set_stroke(opacity=random.uniform(0.18, 0.38))
            d.x0, d.y0, d.v = random.uniform(-4.6, 5.2), random.uniform(-8.2, 8.2), random.uniform(1.1, 2.2)
            d.add_updater(lambda m: m.move_to([((m.x0 - 0.18 * m.v * now() + 4.7) % 9.8) - 4.7, (m.y0 - m.v * now() + 8.2) % 16.4 - 8.2, 0]))
            rain.add(d)
        rain.set_z_index(-14)
        self.add(rain)
        # slow rising bubbles of light the other way
        bub = VGroup()
        for i in range(10):
            c = Circle(radius=random.uniform(0.12, 0.3), stroke_width=4, color=GOLD_L).set_stroke(opacity=0.3)
            c.x0, c.y0, c.v = random.uniform(-4.2, 4.2), random.uniform(-8, 8), random.uniform(0.2, 0.4)
            c.add_updater(lambda m: m.move_to([m.x0 + 0.25 * math.sin(now() * 0.6 + m.y0), (m.y0 + m.v * now() + 8.2) % 16.4 - 8.2, 0]))
            bub.add(c)
        bub.set_z_index(-13)
        self.add(bub)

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

        def start_hook(h1, h2, gl, hp, um, op):
            gl.w0 = gl.width
            gl.add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(now() * 2.6))))
            self.bob(um, 0.08, 0.45, 0.012)
            self.bob(h1, 0.05, 0.5)
            self.bob(h2, 0.04, 0.6)
            self.bob(op, 0.03, 0.55)
            for k, wv in enumerate(hp.wins):
                wv.k = k
                wv.add_updater(lambda m: m.set_fill(opacity=0.55 + 0.4 * (0.5 + 0.5 * math.sin(now() * 2.2 + m.k * 1.3))))

        # ---------- HOOK: full title frame at frame 0 ----------
        H = self.hook_layout()
        h1, h2, gl, hp, um, op = H
        self.add(gl, um, hp, h1, h2, op)
        start_hook(*H)
        self.W(0.2)
        self.P(Indicate(h1, scale_factor=1.06, color=GOLD_L), rt=0.6)
        self.at(wt("hook", "nothing") - 0.1)
        self.P(Indicate(h2, scale_factor=1.08, color=MINT_D), Flash(h2.get_center(), color=MINT, flash_radius=2.8, line_length=0.4), rt=0.6)
        self.at(wt("hook", "operation") - 0.2)
        self.P(Indicate(op, scale_factor=1.06, color=GOLD_L), rt=0.5)

        # ---------- BILL: surgeon + anaesthetist charge R30 000 ----------
        self.at("bill")
        sg = swap_ground(TEAL_T, TEAL_B)
        for m in Group(*H).get_family(): m.clear_updaters()
        self.P(sg, FadeOut(Group(gl, um, hp, h1, h2, op), scale=0.85), rt=0.35)
        self.remove(gl, um, hp, h1, h2, op)
        doc1 = self.person(CYAN, "#8D5A3B", 1.0, cap=CYAN_D).move_to([-2.2, 4.6, 0])
        doc2 = self.person(MINT, "#E0A878", 1.0, cap=MINT_D).move_to([2.2, 4.6, 0])
        l1 = label("surgeon", CREAM, 0.38).next_to(doc1, DOWN, buff=0.2)
        l2 = label("anaesthetist", CREAM, 0.38).next_to(doc2, DOWN, buff=0.2)
        self.P(FadeIn(doc1, shift=UP * 0.6), FadeIn(l1), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(doc1, 0.06, 0.7)
        self.at(wt("bill", "anaesthetist") - 0.1)
        self.P(FadeIn(doc2, shift=UP * 0.6), FadeIn(l2), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(doc2, 0.06, 0.8)
        bl = self.bill("R0", 1.25).move_to([0, -0.55, 0]).rotate(0.03)
        self.at(wt("bill", "charge") - 0.2)
        self.P(FadeIn(bl, shift=UP * 1.0), rt=0.3)
        cnt = ValueTracker(0)
        amt = always_redraw(lambda: bold("R" + format(int(round(cnt.get_value())), ",").replace(",", " "), CORAL, 0.9).move_to(bl.get_center() + np.array([1.05, -1.1, 0])))
        bl.remove(bl.amt); self.remove(bl.amt)
        self.add(amt)
        self.at(wt("bill", "30,000") - 0.25)
        self.P(cnt.animate.set_value(30000), rt=0.8, rate_func=rate_functions.ease_out_cubic)
        amt.clear_updaters()
        self.P(Flash(amt.get_center(), color=CORAL, flash_radius=1.8, line_length=0.35), rt=0.3)
        self.bob(VGroup(bl, amt), 0.03, 0.45, 0.01)
        s1 = src("An illustration: the doctors charge 3 x the scheme rate.")
        self.P(FadeIn(s1), rt=0.2)

        # ---------- PAYS: your hospital plan pays 100% ----------
        self.at("pays")
        sg = swap_ground(NAVY_T, NAVY_B)
        for m in Group(doc1, doc2, bl, amt).get_family(): m.clear_updaters()
        self.P(sg, FadeOut(Group(doc1, doc2, l1, l2, s1), scale=0.85), Group(bl, amt).animate.scale(0.6).move_to([2.2, 5.0, 0]), rt=0.35)
        self.remove(doc1, doc2, l1, l2, s1)
        card = RoundedRectangle(corner_radius=0.45, width=6.8, height=4.0, stroke_width=0, fill_color=VIOLET, fill_opacity=1).move_to([0, 0.2, 0])
        stripe = RoundedRectangle(corner_radius=0.2, width=6.8, height=0.7, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).move_to([0, 1.2, 0])
        chip = RoundedRectangle(corner_radius=0.12, width=0.9, height=0.7, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to([-2.5, 0.0, 0])
        ct = fitw(bold("HOSPITAL PLAN", CREAM, 0.62), 4.6).move_to([0.6, 0.0, 0])
        hh = VGroup(RoundedRectangle(corner_radius=0.12, width=0.75, height=0.75, stroke_width=0, fill_color=CREAM, fill_opacity=1), bold("H", VIOLET_D, 0.5)).move_to([2.6, -1.1, 0])
        plan = VGroup(card, stripe, chip, ct, hh)
        self.P(FadeIn(plan, shift=UP * 0.8, scale=0.9), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(plan, 0.04, 0.45, 0.01)
        self.at(wt("pays", "100") - 0.2)
        p100 = pill("PAYS 100%", MINT, 5.0, 1.15).move_to([0, -3.0, 0])
        self.P(FadeIn(p100, scale=1.5), rt=0.35, rate_func=rate_functions.ease_out_back)
        self.bob(p100, 0.04, 0.6)

        # ---------- RATE: 100% of the scheme's rate, not of the bill ----------
        self.at("rate")
        sg = swap_ground(PLUM_T, PLUM_B)
        for m in Group(plan, p100, bl, amt).get_family(): m.clear_updaters()
        self.P(sg, FadeOut(Group(plan, bl, amt), scale=0.85), p100.animate.scale(0.7).move_to([0, 6.15, 0]), rt=0.35)
        self.remove(plan, bl, amt)
        BASE = -2.4
        U = 0.2  # 1 unit = R1 000
        barL = RoundedRectangle(corner_radius=0.25, width=2.6, height=30 * U, stroke_width=0, fill_color=CORAL, fill_opacity=1).move_to([-1.9, BASE + 15 * U, 0])
        barR = RoundedRectangle(corner_radius=0.25, width=2.6, height=10 * U, stroke_width=0, fill_color=MINT, fill_opacity=1).move_to([1.9, BASE + 5 * U, 0])
        floor = RoundedRectangle(corner_radius=0.08, width=8.0, height=0.16, stroke_width=0, fill_color=CREAM, fill_opacity=0.7).move_to([0, BASE - 0.1, 0])
        tL = bold("R30 000", CORAL, 0.6).next_to(barL, UP, buff=0.18)
        tR = bold("R10 000", MINT, 0.6).next_to(barR, UP, buff=0.18)
        cL = label("the bill", CREAM, 0.36).move_to([-1.9, BASE - 0.6, 0])
        cR = label("the scheme's rate", CREAM, 0.36).move_to([1.9, BASE - 0.6, 0])
        self.P(FadeIn(floor), GrowFromEdge(barL, DOWN), FadeIn(tL), FadeIn(cL), rt=0.45)
        self.at(wt("rate", "scheme's") - 0.15)
        self.P(GrowFromEdge(barR, DOWN), FadeIn(cR), rt=0.4)
        self.at(wt("rate", "10,000") - 0.15)
        self.P(FadeIn(tR, scale=1.4), Indicate(barR, color=MINT_D, scale_factor=1.04), rt=0.4)
        self.at(wt("rate", "Not") - 0.15)
        nb = fitw(bold("100% OF THE RATE, NOT THE BILL", GOLD, 0.55), 8.0).move_to([0, 5.1, 0])
        self.P(FadeIn(nb, shift=DOWN * 0.3), Wiggle(barL, scale_value=1.03), rt=0.45)
        self.bob(nb, 0.03, 0.5)

        # ---------- OWE: you owe the doctors R20 000 ----------
        self.at("owe")
        sg = swap_ground(MAG_T, MAG_B)
        nb.clear_updaters()
        gap = DashedVMobject(RoundedRectangle(corner_radius=0.25, width=2.6, height=20 * U, stroke_width=8, color=CORAL), num_dashes=40).move_to([1.9, BASE + 20 * U, 0])
        self.P(sg, FadeOut(nb), FadeOut(p100), Create(gap), tR.animate.move_to(barR.get_center()).set_color(NAVY), rt=0.45)
        brace = Brace(gap, RIGHT, color=CORAL, buff=0.1, sharpness=1.2)
        self.remove(nb, p100)
        self.at(wt("owe", "doctors") - 0.2)
        ow = VGroup(bold("YOU OWE", CREAM, 0.6), bold("R20 000", CORAL, 1.0)).arrange(DOWN, buff=0.1).move_to([0, 5.4, 0])
        self.P(FadeIn(brace), FadeIn(ow, scale=1.4), Flash(gap.get_center(), color=CORAL, flash_radius=1.8, line_length=0.35), rt=0.45, rate_func=rate_functions.ease_out_back)
        self.bob(ow, 0.04, 0.6)
        gap.add_updater(lambda m: m.set_stroke(opacity=0.55 + 0.45 * math.sin(now() * 5) ** 2))

        # ---------- ADD: gap cover fills the shortfall ----------
        self.at("add")
        sg = swap_ground(GREEN_T, GREEN_B)
        ow.clear_updaters()
        self.P(sg, FadeOut(ow), FadeOut(brace), rt=0.25)
        self.remove(ow, brace)
        gc = RoundedRectangle(corner_radius=0.25, width=2.6, height=20 * U, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to([1.9, BASE + 20 * U + 8, 0])
        gct = VGroup(bold("GAP", NAVY, 0.55), bold("COVER", NAVY, 0.55)).arrange(DOWN, buff=0.08).move_to(gc)
        gcg = VGroup(gc, gct)
        um2 = self.umbrella(0.32, GOLD, GOLD_D)
        hd = fitw(bold("+ GAP COVER", GOLD, 0.9), 6).move_to([0, 6.0, 0])
        um2.next_to(hd, LEFT, buff=0.3)
        self.at(wt("add", "gap") - 0.25)
        self.P(FadeIn(hd, shift=DOWN * 0.3), FadeOut(tL), rt=0.3)
        self.at(wt("add", "pays") - 0.25)
        gap.clear_updaters()
        self.P(gcg.animate.move_to([1.9, BASE + 20 * U, 0]), rt=0.6, rate_func=rate_functions.ease_out_bounce)
        self.remove(gap)
        self.P(Flash(gc.get_top(), color=GOLD, flash_radius=1.5, line_length=0.35), rt=0.3)
        lim = fitw(label("up to its own limits", CREAM, 0.38), 3.9).move_to([1.95, 4.05, 0])
        self.at(wt("add", "limits") - 0.4)
        self.P(FadeIn(lim, shift=UP * 0.2), rt=0.25)
        self.at(wt("add", "nothing") - 0.4)
        r0 = VGroup(bold("YOU OWE", CREAM, 0.5), bold("R0", MINT, 0.95)).arrange(DOWN, buff=0.08).move_to([-1.9, 4.42, 0])
        self.P(FadeIn(r0, scale=1.5), barL.animate.set_fill(opacity=0.45), rt=0.4, rate_func=rate_functions.ease_out_back)
        self.bob(r0, 0.04, 0.6)
        s5 = src("In this example. Check your policy's limits.")
        self.P(FadeIn(s5), rt=0.2)

        # ---------- COST: from R58, fullest from R295 ----------
        self.at("cost")
        sg = swap_ground(TEAL_T, TEAL_B)
        old = VGroup(barL, barR, floor, tR, cL, cR, gcg, hd, lim, r0, s5)
        for m in old.get_family(): m.clear_updaters()
        self.clear(old, rt=0.25)
        self.P(sg, rt=0.1)
        bar_ = RoundedRectangle(corner_radius=0.1, width=8.0, height=0.22, stroke_width=0, fill_color=CREAM, fill_opacity=0.8).move_to([0, 4.6, 0])
        t1 = self.tag("BASIC FROM", "R58", MINT, 1.2)
        t2 = self.tag("FULLEST FROM", "R295", GOLD, 1.2)
        t1.shift([-1.95, 4.6 - t1[0].get_top()[1], 0]); t2.shift([1.95, 4.6 - t2[0].get_top()[1], 0])
        hd2 = fitw(bold("ONE BIG PROVIDER'S GAP COVER", CREAM, 0.5), 7.8).move_to([0, 5.6, 0])
        self.P(FadeIn(bar_), FadeIn(hd2, shift=DOWN * 0.3), rt=0.3)
        self.at(wt("cost", "58") - 0.25)
        self.P(FadeIn(t1, shift=DOWN * 1.0), rt=0.35, rate_func=rate_functions.ease_out_back)
        for t, piv, sp in ((t1, [-1.95, 4.6, 0], 1.3),):
            t.piv = np.array(piv); t.sp = sp; t.ph = 0.0
            t.add_updater(lambda m, dt: (setattr(m, "ph", m.ph + dt), m.rotate(0.10 * m.sp * math.cos(m.sp * m.ph) * dt, about_point=m.piv)))
        self.at(wt("cost", "295") - 0.25)
        self.P(FadeIn(t2, shift=DOWN * 1.0), rt=0.35, rate_func=rate_functions.ease_out_back)
        t2.piv = np.array([1.95, 4.6, 0]); t2.sp = 1.1; t2.ph = 0.0
        t2.add_updater(lambda m, dt: (setattr(m, "ph", m.ph + dt), m.rotate(0.10 * m.sp * math.cos(m.sp * m.ph) * dt, about_point=m.piv)))
        pers = label("single member, per month", CREAM, 0.36).move_to([0, -2.3, 0])
        self.P(FadeIn(pers), rt=0.2)
        sh = shield(MINT, 0.26).next_to(pers, LEFT, buff=0.3)
        self.P(FadeIn(sh, scale=0.5), rt=0.25)
        self.bob(sh, 0.06, 0.7, 0.03)
        s6 = src("Source: Discovery Gap Cover 2027 brochure")
        self.P(FadeIn(s6), rt=0.2)

        # ---------- FEW: only 1 in 5 has it ----------
        self.at("few")
        sg = swap_ground(NAVY_T, NAVY_B)
        for m in VGroup(t1, t2, sh).get_family(): m.clear_updaters()
        self.clear(bar_, t1, t2, hd2, pers, sh, s6, rt=0.22)
        self.P(sg, rt=0.08)
        f1 = fitw(bold("ONLY 1 IN 5", GOLD, 1.2), 7.6).move_to([0, 5.6, 0])
        self.P(FadeIn(f1, scale=1.4), rt=0.3, rate_func=rate_functions.ease_out_back)
        self.bob(f1, 0.04, 0.55)
        crowd = VGroup()
        skins = ["#8D5A3B", "#C98A5E", "#E0A878", "#6B4226", "#B07A52"]
        for k in range(5):
            p = self.person([PINK, CYAN, GOLD, VIOLET, ORANGE][k], skins[k], 0.62).move_to([-3.4 + 1.7 * k, -0.3, 0])
            crowd.add(p)
        self.P(LaggedStart(*[FadeIn(p, shift=UP * 0.5) for p in crowd], lag_ratio=0.12), rt=0.5)
        for k, p in enumerate(crowd):
            if k != 2:
                p.set_opacity(0.45)
            self.bob(p, 0.05, 0.6 + 0.1 * k)
        uu = self.umbrella(0.62, GOLD, GOLD_D).move_to([0, 1.6, 0])
        self.at(wt("few", "five") - 0.1)
        self.P(FadeIn(uu, shift=DOWN * 0.6), Flash(crowd[2].get_center(), color=GOLD, flash_radius=1.3, line_length=0.3), rt=0.35)
        self.bob(uu, 0.05, 0.6, 0.02)
        fl = fitw(label("medical aid members have gap cover", CREAM, 0.42), 7.8).move_to([0, -2.6, 0])
        self.P(FadeIn(fl, shift=UP * 0.2), rt=0.25)
        s7 = src("Source: Kaelo research, BusinessTech, 24 Nov 2026")
        self.P(FadeIn(s7), rt=0.2)

        # ---------- NOTE: on top of a medical scheme, not instead ----------
        self.at("note")
        sg = swap_ground(PLUM_T, PLUM_B)
        for m in VGroup(f1, crowd, uu).get_family(): m.clear_updaters()
        self.clear(f1, crowd, uu, fl, s7, rt=0.22)
        self.P(sg, rt=0.08)
        base = RoundedRectangle(corner_radius=0.45, width=7.0, height=2.8, stroke_width=0, fill_color=VIOLET, fill_opacity=1).move_to([0, -0.9, 0])
        bt = fitw(bold("MEDICAL SCHEME", CREAM, 0.7), 6.0).move_to(base)
        top_ = RoundedRectangle(corner_radius=0.4, width=5.0, height=1.8, stroke_width=0, fill_color=GOLD, fill_opacity=1).move_to([0, 6.5, 0])
        tt = bold("GAP COVER", NAVY, 0.6).move_to(top_)
        topg = VGroup(top_, tt)
        self.P(FadeIn(VGroup(base, bt), shift=UP * 0.8), rt=0.35)
        self.P(topg.animate.move_to([0, 1.45, 0]), rt=0.5, rate_func=rate_functions.ease_out_bounce)
        stackg = VGroup(base, bt, topg)
        self.bob(stackg, 0.04, 0.45)
        on = pill("ON TOP OF A SCHEME", MINT, 6.4, 0.95).move_to([0, 4.6, 0])
        self.at(wt("note", "top") - 0.3)
        self.P(FadeIn(on, scale=1.3), rt=0.3)
        self.bob(on, 0.03, 0.6)
        self.at(wt("note", "replace") - 0.3)
        nr = fitw(bold("IT DOESN'T REPLACE ONE", CORAL, 0.62), 7.8).move_to([0, -3.0, 0])
        self.P(FadeIn(nr, shift=UP * 0.3), rt=0.3)
        s8 = src("Source: COVER, 7 Jul 2026; Netcare GapCare page")
        self.P(FadeIn(s8), rt=0.2)

        # ---------- GUIDE: one operation, three ways, five checks ----------
        self.at("guide")
        sg = swap_ground(TEAL_T, TEAL_B)
        for m in VGroup(stackg, on).get_family(): m.clear_updaters()
        self.clear(stackg, on, nr, s8, rt=0.22)
        gp = pill("FULL GUIDE ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 6.1, 0])
        t_ = VGroup(bold("MEDICAL AID VS", CREAM, 0.62), bold("HOSPITAL PLAN VS", CREAM, 0.62), bold("GAP COVER", GOLD, 0.62)).arrange(DOWN, buff=0.12).move_to([0, -0.85, 0])
        ums = VGroup(self.umbrella(0.62, VIOLET, VIOLET_D), self.umbrella(0.5, CYAN, CYAN_D), self.umbrella(0.62, GOLD, GOLD_D)).arrange(RIGHT, buff=0.35).move_to([0, 2.6, 0])
        disc = src("General information, not financial advice.")
        self.P(sg, FadeIn(gp, scale=1.2), LaggedStart(*[FadeIn(u, shift=DOWN * 0.5) for u in ums], lag_ratio=0.2), FadeIn(t_), FadeIn(disc), rt=0.5)
        for k, u in enumerate(ums):
            self.bob(u, 0.06, 0.5 + 0.15 * k, 0.02)
        self.bob(gp, 0.04, 0.6)
        self.at(wt("guide", "five") - 0.2)
        ck = pill("5 CHECKS BEFORE YOU CHOOSE", MINT, 7.2, 0.85).move_to([0, -2.95, 0])
        self.P(FadeIn(ck, scale=1.3), rt=0.3)

        # ---------- LOOP ----------
        self.at("loop")
        old = Group(gp, t_, ums, disc, ck)
        for m in old.get_family(): m.clear_updaters()
        H = self.hook_layout()
        h1, h2, gl, hp, um, op = H
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(gl), FadeIn(um, shift=DOWN * 0.5), FadeIn(hp, shift=UP * 0.4),
               FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2, scale=0.8), FadeIn(op), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        start_hook(*H)
        self.at(END - 0.02)
