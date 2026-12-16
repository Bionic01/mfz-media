"""Short 045: same R500,000 in a TFSA, start at 25 vs 35: about R2.7 million vs R1.7 million at 65 (5% a year above
inflation, after fees; main01's illustration). SARS limits R46,000 a year (from 1 Mar 2026), R500,000 for life. Bright flat look; no brand named, no logo."""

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


class MFZ_TFSA45(Scene):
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
    def tree(self, s=1.0, leaf=GOLD, n=26, seed=1):
        """A money tree in a pot: flat trunk, a canopy of gold coin-leaves (never banknotes)."""
        rng = random.Random(seed)
        pot = Polygon([-0.9 * s, 0, 0], [0.9 * s, 0, 0], [0.65 * s, -1.0 * s, 0], [-0.65 * s, -1.0 * s, 0], stroke_width=0,
                      fill_color=CORAL, fill_opacity=1).round_corners(0.1 * s)
        rim = RoundedRectangle(corner_radius=0.1 * s, width=2.0 * s, height=0.32 * s, stroke_width=0, fill_color=CORAL_D,
                               fill_opacity=1).move_to([0, 0.05 * s, 0])
        trunk = RoundedRectangle(corner_radius=0.12 * s, width=0.36 * s, height=2.2 * s, stroke_width=0, fill_color="#8A5A2B",
                                 fill_opacity=1).move_to([0, 1.2 * s, 0])
        br1 = Line([0, 1.4 * s, 0], [-0.8 * s, 2.3 * s, 0], stroke_width=16 * s, color="#8A5A2B")
        br2 = Line([0, 1.7 * s, 0], [0.75 * s, 2.5 * s, 0], stroke_width=16 * s, color="#8A5A2B")
        canopy = VGroup(*[Circle(radius=r * s, stroke_width=0, fill_color=c, fill_opacity=1).move_to([x * s, y * s, 0])
                          for c, x, y, r in [(MINT_D, 0, 3.1, 1.35), (MINT, -0.7, 2.9, 1.0), (MINT, 0.75, 3.0, 1.05),
                                             (MINT, 0.05, 3.7, 1.0)]])
        coins = VGroup()
        for i in range(n):
            a, rr = rng.uniform(0, TAU), 1.45 * math.sqrt(rng.uniform(0.05, 1))
            c = VGroup(Circle(radius=0.2 * s, stroke_width=0, fill_color=GOLD_D, fill_opacity=1),
                       Circle(radius=0.15 * s, stroke_width=0, fill_color=leaf, fill_opacity=1))
            c.move_to([rr * math.cos(a) * s, (3.15 + 0.9 * rr * math.sin(a)) * s, 0])
            coins.add(c)
        g = VGroup(trunk, br1, br2, canopy, coins, rim, pot)
        g.coins = coins
        return g

    def tfsa_box(self, s=1.0):
        box = RoundedRectangle(corner_radius=0.35 * s, width=3.6 * s, height=2.6 * s, stroke_width=0, fill_color=VIOLET, fill_opacity=1)
        lid = RoundedRectangle(corner_radius=0.2 * s, width=3.9 * s, height=0.5 * s, stroke_width=0, fill_color=VIOLET_D,
                               fill_opacity=1).move_to(box.get_top())
        slot = RoundedRectangle(corner_radius=0.06 * s, width=1.3 * s, height=0.14 * s, stroke_width=0, fill_color=NAVY,
                                fill_opacity=1).move_to(lid)
        t = bold("TFSA", CREAM, 0.8 * s).move_to(box.get_center() + UP * 0.2 * s)
        tf = pill("TAX-FREE", MINT, 2.4 * s, 0.5 * s).move_to(box.get_center() + DOWN * 0.75 * s)
        g = VGroup(box, lid, slot, t, tf)
        g.slot = slot
        return g

    def person(self, col=ORANGE, s=1.0, skin="#6B4226"):
        head = Circle(radius=0.5 * s, stroke_width=0, fill_color=skin, fill_opacity=1)
        hair = Sector(radius=0.52 * s, angle=PI, start_angle=0, stroke_width=0, fill_color="#140C26", fill_opacity=1).shift(UP * 0.1 * s)
        body = RoundedRectangle(corner_radius=0.6 * s, width=1.9 * s, height=1.9 * s, stroke_width=0, fill_color=col,
                                fill_opacity=1).next_to(head, DOWN, buff=0.1 * s)
        return VGroup(body, head, hair)

    def hourglass(self, s=1.0):
        top = RoundedRectangle(corner_radius=0.1 * s, width=2.4 * s, height=0.3 * s, stroke_width=0, fill_color=ORANGE_D, fill_opacity=1).move_to([0, 1.9 * s, 0])
        bot = top.copy().move_to([0, -1.9 * s, 0])
        glass = VGroup(Polygon([-1.0 * s, 1.75 * s, 0], [1.0 * s, 1.75 * s, 0], [0.12 * s, 0, 0], [-0.12 * s, 0, 0], stroke_width=0,
                               fill_color=CYAN, fill_opacity=0.3),
                       Polygon([-0.12 * s, 0, 0], [0.12 * s, 0, 0], [1.0 * s, -1.75 * s, 0], [-1.0 * s, -1.75 * s, 0], stroke_width=0,
                               fill_color=CYAN, fill_opacity=0.3))
        sand_t = Polygon([-0.6 * s, 0.75 * s, 0], [0.6 * s, 0.75 * s, 0], [0.1 * s, 0.1 * s, 0], [-0.1 * s, 0.1 * s, 0], stroke_width=0,
                         fill_color=GOLD, fill_opacity=1)
        sand_b = Polygon([-0.95 * s, -1.72 * s, 0], [0.95 * s, -1.72 * s, 0], [0, -0.7 * s, 0], stroke_width=0, fill_color=GOLD, fill_opacity=1)
        stream = Line([0, 0.1 * s, 0], [0, -1.0 * s, 0], stroke_width=8 * s, color=GOLD_L)
        pillars = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=0.16 * s, height=3.8 * s, stroke_width=0, fill_color=ORANGE,
                                            fill_opacity=1).move_to([x * s, 0, 0]) for x in (-1.15, 1.15)])
        return VGroup(glass, sand_t, sand_b, stream, pillars, top, bot)

    def stop_sign(self, s=1.0):
        o = RegularPolygon(8, radius=1.1 * s, stroke_width=0, fill_color=CORAL, fill_opacity=1).rotate(PI / 8)
        i = RegularPolygon(8, radius=0.95 * s, stroke_width=8 * s, color=CREAM, fill_opacity=0).rotate(PI / 8)
        return VGroup(o, i, bold("STOP", CREAM, 0.55 * s))

    def hook_layout(self):
        tA = self.tree(0.9, GOLD, 34, 3).move_to([-2.1, 0, 0]).align_to([0, -0.95, 0], DOWN)
        tB = self.tree(0.66, GOLD, 20, 7).move_to([2.2, 0, 0]).align_to([0, -0.95, 0], DOWN)
        gA = glow(tA.canopy_c if hasattr(tA, "canopy_c") else tA[3].get_center(), 2.8, GOLD, peak=0.14)
        lA = VGroup(pill("START AT 25", GOLD, 3.6, 0.6), bold("R2.7 MILLION", GOLD, 0.58)).arrange(DOWN, buff=0.12).move_to([-2.1, -1.85, 0])
        lB = VGroup(pill("START AT 35", CYAN, 3.6, 0.6), bold("R1.7 MILLION", CYAN, 0.58)).arrange(DOWN, buff=0.12).move_to([2.2, -1.85, 0])
        hero = Group(gA, tA, tB, lA, lB)
        h1 = fitw(bold("SAME R500 000 IN.", CREAM, 0.95), 8.0).move_to([0, 6.2, 0])
        h2 = fitw(bold("R1 MILLION APART.", GOLD, 1.3), 8.2).move_to([0, 5.1, 0])
        sub = pill("TAX-FREE SAVINGS ACCOUNT", MINT, 6.6, 0.75).move_to([0, -3.1, 0])
        return hero, h1, h2, sub

    def construct(self):
        random.seed(45)
        self.t = 0.0

        def ground(c1, c2):
            r = Rectangle(width=9.4, height=16.4, stroke_width=0)
            r.set_fill(color=[c2, c1], opacity=1)
            r.set_sheen_direction(UP)
            return r
        bg = ground(TEAL_T, TEAL_B).set_z_index(-20)
        self.add(bg)
        clock = ValueTracker(0)
        clock.add_updater(lambda m, dt: m.increment_value(dt))
        self.add(clock)
        blobs = VGroup()
        for i, (c, x, y, r) in enumerate([(GOLD, -3.0, 5.2, 2.8), (MINT, 3.2, 0.5, 3.0), (PINK, -2.8, -5.0, 3.2),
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

        def src(txt, y=-6.35):
            return fitw(label(txt, CREAM, 0.22), 8.3).set_opacity(0.75).move_to([0, y, 0])

        def counter(tr, fmt, col, h, pos):
            return always_redraw(lambda: bold(fmt(tr.get_value()), col, h).move_to(pos))
        rnd = lambda v: f"{int(round(v)):,}".replace(",", " ")

        def shimmer(tr):
            for i, c in enumerate(tr.coins):
                c.k = i
                c.add_updater(lambda m: m.set_opacity(0.75 + 0.25 * math.sin(clock.get_value() * 3 + m.k * 0.7)))

        def start_hook(hero, h2, sub):
            self.bob(hero[1], 0.04, 0.45, rot=0.01); self.bob(hero[2], 0.04, 0.5, rot=0.01)
            shimmer(hero[1]); shimmer(hero[2])
            self.bob(hero[3], 0.03, 0.6); self.bob(hero[4], 0.03, 0.55)
            self.bob(h2, 0.05, 0.5); self.bob(sub, 0.03, 0.4)
            hero[0].w0 = hero[0].width
            hero[0].add_updater(lambda m: m.scale_to_fit_width(m.w0 * (1 + 0.07 * math.sin(clock.get_value() * 4))))

        # ---------- HOOK: the full title frame at frame 0 ----------
        hero, h1, h2, sub = self.hook_layout()
        self.add(hero, h1, h2, sub)
        start_hook(hero, h2, sub)
        self.W(0.3)
        self.P(Indicate(h1, scale_factor=1.06, color=GOLD_L), rt=0.6)
        self.at(wt("hook", "million") - 0.1)
        self.P(Indicate(h2, scale_factor=1.12, color=GOLD_L), Wiggle(hero[3][1]), rt=0.7)

        # ---------- SETUP: two people, R500,000 each into a TFSA, the lifetime limit ----------
        self.at("setup")
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(hero, h1, h2, sub, rt=0.3)
        pA = self.person(ORANGE, 1.0).move_to([-2.6, 3.6, 0])
        pB = self.person(CYAN, 1.0, "#8B5A3C").move_to([2.6, 3.6, 0])
        bx = self.tfsa_box(1.0).move_to([0, -0.05, 0])
        bxg = glow(bx.get_center(), 3.0, VIOLET, peak=0.35)
        self.P(sg, FadeIn(pA, shift=UP * 0.4), FadeIn(pB, shift=UP * 0.4), FadeIn(bxg), FadeIn(bx, scale=0.8), rt=0.45)
        self.bob(pA, 0.05, 0.55); self.bob(pB, 0.05, 0.5); self.bob(bx, 0.03, 0.4)
        # coins arc from each person into the box slot, on a loop
        flyers = VGroup()
        for i in range(10):
            c = coin_disc(0.22); c.k = i; c.side = -1 if i % 2 == 0 else 1
            def fly(m):
                ph = (clock.get_value() * 0.7 + m.k * 0.1) % 1
                x0 = 2.6 * m.side
                p = np.array([x0 * (1 - ph), 2.5 * (1 - ph) + 1.75 * ph + 1.4 * math.sin(PI * ph), 0])
                m.move_to(p).set_opacity(min(1, 4 * (1 - ph)))
            c.add_updater(fly)
            flyers.add(c)
        flyers.set_z_index(2)
        self.at(wt("setup", "put") - 0.1)
        self.add(flyers)
        self.at(wt("setup", "500,000") - 0.15)
        cA = pill("R500 000", GOLD, 2.6, 0.7).next_to(pA, DOWN, buff=0.25)
        cB = pill("R500 000", GOLD, 2.6, 0.7).next_to(pB, DOWN, buff=0.25)
        self.P(FadeIn(cA, scale=1.3), FadeIn(cB, scale=1.3), rt=0.35)
        self.at(wt("setup", "lifetime") - 0.15)
        track = RoundedRectangle(corner_radius=0.3, width=7.4, height=0.6, stroke_width=0, fill_color=PANEL, fill_opacity=1).move_to([0, -2.1, 0])
        fw = ValueTracker(0.6)
        fill = always_redraw(lambda: RoundedRectangle(corner_radius=0.3, width=fw.get_value(), height=0.6, stroke_width=0, fill_color=GOLD,
                                                      fill_opacity=1).align_to(track, LEFT).align_to(track, UP))
        capl = pill("LIFETIME LIMIT: R500 000", CREAM, 6.4, 0.7).move_to([0, -2.95, 0])
        s1 = src("SARS: R46 000 a year (from 1 March 2026), R500 000 for life, per person")
        self.P(FadeIn(track), FadeIn(fill), FadeIn(s1), rt=0.2)
        self.P(fw.animate.set_value(7.4), FadeIn(capl, shift=UP * 0.2), rt=0.7)
        self.P(Flash(track.get_right(), color=GOLD, line_length=0.4), rt=0.3)

        # ---------- PAY: R46,000 a year, about R3,833 a month, for about 11 years, then stop ----------
        self.at("pay")
        flyers.clear_updaters()
        old = Group(pA, pB, bx, bxg, flyers, cA, cB, track, fill, capl, s1)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.25)
        ring = VGroup(*[AnnularSector(inner_radius=1.6, outer_radius=2.15, angle=TAU / 12 - 0.06, start_angle=PI / 2 - (i + 1) * TAU / 12 + 0.03,
                                      stroke_width=0, fill_color=MINT, fill_opacity=1) for i in range(12)]).move_to([0, 3.4, 0])
        rc = VGroup(bold("R46 000", GOLD, 0.62), label("A YEAR", CREAM, 0.34)).arrange(DOWN, buff=0.12).move_to(ring)
        self.P(sg, FadeIn(rc, scale=0.8), rt=0.3)
        self.at(wt("pay", "46,000") - 0.2)
        self.P(LaggedStart(*[FadeIn(q, scale=0.5) for q in ring], lag_ratio=0.12), rt=1.3)
        ring.add_updater(lambda m: [q.set_opacity(0.7 + 0.3 * math.sin(clock.get_value() * 3 - i * 0.5)) for i, q in enumerate(m)])
        self.bob(rc, 0.03, 0.6)
        self.at(wt("pay", "3,833") - 0.15)
        mp = pill("≈ R3 833 A MONTH", GOLD, 5.4, 0.95).move_to([0, 0.55, 0])
        self.P(FadeIn(mp, scale=1.3), rt=0.35)
        self.bob(mp, 0.03, 0.6)
        self.at(wt("pay", "eleven") - 0.2)
        yrs = VGroup(*[calendar(0.42, str(i + 1)) for i in range(11)]).arrange_in_grid(rows=2, cols=6, buff=0.16).move_to([0, -1.45, 0])
        ylab = fitw(label("about 11 years to reach R500 000", CREAM, 0.32), 7.6).move_to([0, -2.85, 0])
        self.P(LaggedStart(*[FadeIn(c, shift=UP * 0.3, scale=0.6) for c in yrs], lag_ratio=0.12), FadeIn(ylab), rt=1.0)
        yrs.add_updater(lambda m: [c.set_y(c.get_y() + 0.004 * math.sin(clock.get_value() * 4 + i)) for i, c in enumerate(m)])
        self.at(wt("pay", "stop") - 0.15)
        stp = self.stop_sign(1.2).move_to([0, -1.45, 0]).rotate(0.15)
        self.P(FadeIn(stp, scale=2.2), rt=0.3)
        self.P(Wiggle(stp), rt=0.4)

        # ---------- EARLY: start at 25 -> about R2.7 million at 65 ----------
        self.at("early")
        ring.clear_updaters(); yrs.clear_updaters()
        old = Group(ring, rc, mp, yrs, ylab, stp)
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(old, rt=0.25)
        ox, oy, W_, H_ = -3.7, -2.55, 7.0, 7.0

        def X(age):
            return ox + W_ * (age - 25) / 40

        def Y(v):
            return oy + H_ * v / 2.9e6

        def series(start):
            r = (1 + 0.05) ** (1 / 12) - 1
            bal = contrib = 0.0
            pts = [[X(start), Y(0), 0]]
            for k in range(12 * (65 - start)):
                c = min(46000 / 12, 500000 - contrib) if contrib < 500000 - 1e-6 else 0.0
                bal = bal * (1 + r) + c; contrib += c
                if (k + 1) % 6 == 0:
                    pts.append([X(start + (k + 1) / 12), Y(bal), 0])
            return pts, bal
        axis = VGroup(Line([ox, oy, 0], [ox + W_, oy, 0], stroke_width=6, color=CREAM),
                      Line([ox, oy, 0], [ox, oy + H_, 0], stroke_width=6, color=CREAM)).set_opacity(0.8)
        ticks = VGroup(*[label(str(a), CREAM, 0.34).move_to([X(a), oy - 0.38, 0]) for a in (25, 35, 45, 55, 65)])
        agel = label("AGE", CREAM, 0.26).set_opacity(0.7).move_to([ox + W_ - 0.2, oy - 0.85, 0])
        lim = DashedLine([ox, Y(5e5), 0], [ox + W_, Y(5e5), 0], stroke_width=4, color=CREAM).set_opacity(0.5)
        liml = label("R500 000 paid in", CREAM, 0.32).set_opacity(0.85).move_to([ox + 5.3, Y(5e5) + 0.3, 0])
        ttl = pill("START AT 25", GOLD, 4.0, 0.85).move_to([0, 6.0, 0])
        self.P(sg, Create(axis), FadeIn(ticks), FadeIn(agel), FadeIn(ttl, shift=DOWN * 0.2), rt=0.4)
        self.P(Create(lim), FadeIn(liml), rt=0.3)
        pA_, balA = series(25)
        cA_ = VMobject(stroke_width=14, color=GOLD).set_points_smoothly(pA_)
        aA = VMobject(stroke_width=0, fill_color=GOLD, fill_opacity=0.18).set_points_as_corners(pA_ + [[X(65), oy, 0], [X(25), oy, 0]])
        self.at(wt("early", "5") - 0.15)
        rate = fitw(label("5% a year above inflation, after fees (an illustration)", CREAM, 0.34), 8.2).move_to([0, 5.1, 0])
        self.P(FadeIn(rate, shift=DOWN * 0.15), rt=0.3)
        trA = ValueTracker(0)
        dotA = always_redraw(lambda: Dot(cA_.point_from_proportion(max(1e-4, min(1, trA.get_value()))), radius=0.17, color=GOLD_L))
        partA = always_redraw(lambda: cA_.copy().pointwise_become_partial(cA_, 0, max(1e-4, trA.get_value())))
        amtA = always_redraw(lambda: bold("R" + rnd(min(balA, max(0, (dotA.get_center()[1] - oy) / H_ * 2.9e6))), GOLD, 0.62)
                             .move_to([X(25) + 1.9, oy + H_ - 0.6, 0]))
        self.add(partA, dotA, amtA)
        self.P(trA.animate.set_value(1), rt=wt("early", "2.7") - self.t - 0.1, rate_func=smooth)
        self.remove(partA, amtA)
        self.add(cA_)
        endA = pill("≈ R2.7 MILLION", GOLD, 3.9, 0.8).move_to([X(65) - 2.1, Y(balA) + 0.2, 0])
        self.P(FadeIn(aA), FadeIn(endA, scale=1.3), Flash(dotA.get_center(), color=GOLD, line_length=0.35), rt=0.4)
        self.bob(endA, 0.03, 0.6)

        # ---------- LATE: start at 35 -> about R1.7 million ----------
        self.at("late")
        ttl2 = pill("START AT 35", CYAN, 4.0, 0.85).move_to([0, 6.0, 0])
        self.P(FadeOut(ttl, shift=UP * 0.2), FadeIn(ttl2, shift=DOWN * 0.2), rt=0.3)
        self.at(wt("late", "ten") - 0.15)
        arr = Arrow([X(25), Y(2.15e6), 0], [X(35), Y(2.15e6), 0], buff=0, stroke_width=10, color=CORAL, max_tip_length_to_length_ratio=0.3)
        arrl = label("10 YEARS LATER", CORAL, 0.36).next_to(arr, UP, buff=0.1).align_to(arr, LEFT).shift(RIGHT * 0.1)
        self.P(GrowArrow(arr), FadeIn(arrl), rt=0.4)
        pB_, balB = series(35)
        cB_ = VMobject(stroke_width=14, color=CYAN).set_points_smoothly(pB_)
        aB = VMobject(stroke_width=0, fill_color=CYAN, fill_opacity=0.22).set_points_as_corners(pB_ + [[X(65), oy, 0], [X(35), oy, 0]])
        self.at(wt("late", "same") - 0.15)
        trB = ValueTracker(0)
        dotB = always_redraw(lambda: Dot(cB_.point_from_proportion(max(1e-4, min(1, trB.get_value()))), radius=0.17, color=CYAN))
        partB = always_redraw(lambda: cB_.copy().pointwise_become_partial(cB_, 0, max(1e-4, trB.get_value())))
        self.add(partB, dotB)
        self.P(trB.animate.set_value(1), rt=wt("late", "1.7") - self.t - 0.1, rate_func=smooth)
        self.remove(partB)
        self.add(cB_)
        endB = pill("≈ R1.7 MILLION", CYAN, 3.9, 0.8).move_to([X(65) - 2.1, Y(balB) + 0.55, 0])
        self.P(FadeIn(aB), FadeIn(endB, scale=1.3), Flash(dotB.get_center(), color=CYAN, line_length=0.35), rt=0.4)
        self.bob(endB, 0.03, 0.6)

        # ---------- DIFF: about R1 million less; ten fewer years to grow ----------
        self.at("diff")
        br = DoubleArrow([X(65) + 0.5, Y(balB), 0], [X(65) + 0.5, Y(balA), 0], buff=0, stroke_width=10, color=CORAL, tip_length=0.25)
        dl = pill("≈ R1 MILLION LESS", CORAL, 5.2, 0.9, CREAM).move_to([0, 5.3, 0])
        self.P(FadeOut(rate), FadeIn(br), FadeIn(dl, scale=1.3), Indicate(endB, color=CORAL), rt=0.45)
        self.bob(dl, 0.04, 0.6)
        self.at(wt("diff", "not") - 0.1)
        old = Group(axis, ticks, agel, lim, liml, cA_, aA, dotA, endA, ttl2, arr, arrl, cB_, aB, dotB, endB, br, dl)
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(old, rt=0.25)
        sA = stack(12, 0.6).move_to([-2.0, 3.7, 0])
        sB = stack(12, 0.6).move_to([2.0, 3.7, 0])
        eq = bold("=", CREAM, 0.9).move_to([0, 3.7, 0])
        same = pill("SAVED: THE SAME", MINT, 5.0, 0.8).move_to([0, 1.65, 0])
        self.P(sg, FadeIn(sA, shift=UP * 0.4), FadeIn(sB, shift=UP * 0.4), FadeIn(eq), FadeIn(same, scale=1.2), rt=0.4)
        self.bob(sA, 0.04, 0.5); self.bob(sB, 0.04, 0.55)
        self.at(wt("diff", "ten") - 0.25)
        hg = self.hourglass(0.68).move_to([0, -0.45, 0])
        fy = pill("10 FEWER YEARS TO GROW", GOLD, 6.6, 0.85).move_to([0, -2.6, 0])
        self.P(same.animate.shift(UP * 0.0).set_opacity(0.5), FadeIn(hg, scale=0.7), FadeIn(fy, shift=UP * 0.2), rt=0.4)
        hg.add_updater(lambda m: m[3].set_opacity(0.5 + 0.5 * abs(math.sin(clock.get_value() * 6))))
        self.P(Rotate(hg, angle=PI, rate_func=there_and_back_with_pause), rt=1.0)
        self.bob(fy, 0.03, 0.6)

        # ---------- TAX: all of that growth is yours, no tax on it ----------
        self.at("tax")
        hg.clear_updaters()
        old = Group(sA, sB, eq, same, hg, fy)
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(old, rt=0.25)
        tot = 2726313
        bw, bh = 7.4, 1.1
        barIn = RoundedRectangle(corner_radius=0.2, width=bw * 500000 / tot, height=bh, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        barG = RoundedRectangle(corner_radius=0.2, width=bw * (1 - 500000 / tot), height=bh, stroke_width=0, fill_color=GOLD, fill_opacity=1)
        bars = VGroup(barIn, barG).arrange(RIGHT, buff=0.06).move_to([0, 3.2, 0])
        lIn = VGroup(label("YOU PUT IN", CREAM, 0.32), bold("R500 000", CREAM, 0.5)).arrange(DOWN, buff=0.08).next_to(barIn, DOWN, buff=0.2)
        lG = VGroup(label("GROWTH: ABOUT 82%", GOLD, 0.32), bold("≈ R2.2 MILLION", GOLD, 0.6)).arrange(DOWN, buff=0.08).next_to(barG, UP, buff=0.2)
        lIn.align_to(barIn, LEFT)
        hdr = fitw(bold("START AT 25: ≈ R2.7 MILLION AT 65", CREAM, 0.42), 7.6).move_to([0, 5.6, 0])
        self.P(sg, FadeIn(hdr, shift=DOWN * 0.2), FadeIn(barIn), FadeIn(lIn), rt=0.35)
        self.P(GrowFromEdge(barG, LEFT), FadeIn(lG), rt=0.6)
        self.bob(bars, 0.03, 0.5)
        self.at(wt("tax", "growth") - 0.2)
        sh = shield(MINT, 0.9).move_to([0, -0.55, 0])
        shg = glow(sh.get_center(), 2.6, MINT, peak=0.3)
        self.P(FadeIn(shg), FadeIn(sh, scale=0.6), Indicate(barG, color=GOLD_L), rt=0.4)
        self.bob(sh, 0.05, 0.5, rot=0.02)
        self.at(wt("tax", "no") - 0.15)
        nt = pill("R0 TAX ON THE GROWTH", GOLD, 6.4, 0.95).move_to([0, -2.85, 0]).rotate(-0.04)
        s2 = src("No income tax, dividends tax or capital gains tax on the returns (SARS)")
        self.P(FadeIn(nt, scale=1.8), FadeIn(s2), rt=0.3)
        self.bob(nt, 0.03, 0.7)

        # ---------- NOTE: an illustration, not a promise ----------
        self.at("note")
        old = Group(hdr, bars, lIn, lG, sh, shg, nt, s2)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(old, rt=0.25)
        card = RoundedRectangle(corner_radius=0.35, width=7.0, height=3.6, stroke_width=0, fill_color=CREAM, fill_opacity=1).move_to([0, 2.6, 0])
        pinb = Circle(radius=0.25, stroke_width=0, fill_color=CORAL, fill_opacity=1).move_to(card.get_top() + DOWN * 0.3)
        ct1 = bold("AN ILLUSTRATION,", VIOLET_D, 0.7).move_to(card.get_center() + UP * 0.55)
        ct2 = bold("NOT A PROMISE", CORAL_D, 0.85).move_to(card.get_center() + DOWN * 0.55)
        nc = VGroup(card, pinb, ct1, ct2).rotate(0.03)
        disc = fitw(label("Markets go up and down. General information, not financial advice.", CREAM, 0.27), 7.8).move_to([0, -0.15, 0])
        self.P(sg, FadeIn(nc, shift=DOWN * 0.5, scale=0.9), FadeIn(disc), rt=0.4)
        self.bob(nc, 0.04, 0.5, rot=0.02)
        wav = VMobject(stroke_width=10, color=MINT).set_points_smoothly([[x, -1.9 + 0.5 * math.sin(x * 1.6) + 0.18 * x, 0] for x in np.linspace(-3.6, 3.6, 30)])
        self.P(Create(wav), rt=0.8)
        wav.add_updater(lambda m: m.set_opacity(0.6 + 0.4 * math.sin(clock.get_value() * 3)))

        # ---------- RULE: start as early as you can, even with a little ----------
        self.at("rule")
        wav.clear_updaters()
        old = Group(nc, disc, wav)
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(old, rt=0.25)
        sprout = self.tree(1.1, GOLD, 26, 11).move_to([0, 3.05, 0])
        sprout.scale(0.25, about_point=sprout.get_bottom())
        sg2 = glow([0, 3.0, 0], 3.0, GOLD, peak=0.25)
        r1 = bold("START EARLY.", GOLD, 1.0).move_to([0, -1.25, 0])
        r2 = fitw(bold("EVEN WITH A LITTLE.", CREAM, 0.7), 7.6).move_to([0, -2.4, 0])
        self.P(sg, FadeIn(sg2), FadeIn(sprout), rt=0.3)
        self.P(sprout.animate.scale(4.0, about_point=sprout.get_bottom()), FadeIn(r1, shift=UP * 0.2), rt=1.2)
        shimmer(sprout); self.bob(r1, 0.04, 0.6)
        self.at(wt("rule", "even") - 0.1)
        self.P(FadeIn(r2, shift=UP * 0.2), rt=0.3)

        # ---------- GUIDE: the full guide on the channel ----------
        self.at("guide")
        old = Group(sprout, sg2, r1, r2)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.2)
        lp_ = RoundedRectangle(corner_radius=0.2, width=2.3, height=3.0, stroke_width=0, fill_color=VIOLET, fill_opacity=1).rotate(0.12).shift(LEFT * 1.1)
        rp_ = RoundedRectangle(corner_radius=0.2, width=2.3, height=3.0, stroke_width=0, fill_color=VIOLET_D, fill_opacity=1).rotate(-0.12).shift(RIGHT * 1.1)
        lines_ = VGroup(*[RoundedRectangle(corner_radius=0.04, width=1.5, height=0.12, stroke_width=0, fill_color=CREAM, fill_opacity=0.85)
                          .move_to([sx * 1.1, 0.8 - 0.4 * i, 0]) for sx in (-1, 1) for i in range(5)])
        bk = VGroup(lp_, rp_, lines_, bold("TFSA", GOLD, 0.6).move_to([1.1, -1.05, 0]))
        bk.move_to([0, 3.4, 0])
        bkg = glow(bk.get_center(), 3.0, VIOLET, peak=0.3)
        gp = pill("FULL TFSA GUIDE ON THE CHANNEL", GOLD, 7.8, 0.9).move_to([0, 0.9, 0])
        disc = fitw(label("General information, not financial advice", CREAM, 0.26), 7.6).set_opacity(0.8).move_to([0, -0.35, 0])
        self.P(sg, FadeIn(bkg), FadeIn(bk, scale=0.7), FadeIn(gp, shift=UP * 0.3), FadeIn(disc), rt=0.35)
        self.bob(bk, 0.05, 0.5); self.bob(gp, 0.04, 0.6)

        # ---------- LOOP: rebuild the title frame ----------
        self.at("loop")
        old = Group(bk, bkg, gp, disc)
        hero, h1, h2, sub = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(hero, shift=UP * 0.4),
               FadeIn(h1, shift=DOWN * 0.3), FadeIn(h2, scale=0.8), FadeIn(sub, shift=UP * 0.2), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        start_hook(hero, h2, sub)
        self.at(END - 0.02)
