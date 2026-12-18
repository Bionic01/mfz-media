"""Short 047: the same R500 in cash costs R26 at another bank's ATM or R3 at a till point (BusinessTech 5 Aug 2026,
FNB Gold Aspire as listed); 4 times a month = R1,248 vs R144 a year. Built from main20 (GoTyme Bank story).
Bright flat look; GoTyme logo (Rodney's Drive file, gitignored img/) on a card only where the voice names the bank."""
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


class MFZ_CASH47(Scene):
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


    def stamp(self, txt, col, w=3.6, h=1.1, rot=0.2):
        r = RoundedRectangle(corner_radius=0.2, width=w, height=h, stroke_width=12, color=col, fill_color=col, fill_opacity=0.18)
        t = fitw(bold(txt, col, h * 0.6), w - 0.4).move_to(r)
        return VGroup(r, t).rotate(rot)

    # ---------- props new to this Short ----------
    def atm(self, col=CORAL, dark=CORAL_D, s=1.0, scr="R500", tag="OTHER BANK"):
        body = RoundedRectangle(corner_radius=0.35 * s, width=3.2 * s, height=4.6 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        side = RoundedRectangle(corner_radius=0.35 * s, width=0.5 * s, height=4.6 * s, stroke_width=0, fill_color=dark,
                                fill_opacity=1).align_to(body, RIGHT)
        head = RoundedRectangle(corner_radius=0.2 * s, width=2.7 * s, height=0.6 * s, stroke_width=0, fill_color=NAVY,
                                fill_opacity=1).move_to(body.get_top() + DOWN * 0.55 * s)
        ht = fitw(bold(tag, GOLD, 0.34 * s), 2.4 * s).move_to(head)
        screen = RoundedRectangle(corner_radius=0.15 * s, width=2.3 * s, height=1.4 * s, stroke_width=0, fill_color=CYAN,
                                  fill_opacity=1).move_to(body.get_center() + UP * 0.55 * s)
        st = fitw(bold(scr, NAVY, 0.6 * s), 2.0 * s).move_to(screen)
        keys = VGroup(*[RoundedRectangle(corner_radius=0.05 * s, width=0.42 * s, height=0.26 * s, stroke_width=0, fill_color=CREAM,
                                         fill_opacity=0.9).move_to(body.get_center() + DOWN * (0.75 + 0.36 * r) * s + RIGHT * (c - 1) * 0.55 * s)
                        for r in range(3) for c in range(3)])
        slot = RoundedRectangle(corner_radius=0.05 * s, width=2.0 * s, height=0.16 * s, stroke_width=0, fill_color=NAVY,
                                fill_opacity=1).move_to(body.get_bottom() + UP * 0.45 * s)
        g = VGroup(body, side, head, ht, screen, st, keys, slot)
        g.screen, g.slot = screen, slot
        return g

    def till(self, col=MINT, dark=MINT_D, s=1.0, scr="R500"):
        counter = RoundedRectangle(corner_radius=0.25 * s, width=4.4 * s, height=1.5 * s, stroke_width=0, fill_color=dark,
                                   fill_opacity=1).move_to([0, -1.2 * s, 0])
        top = RoundedRectangle(corner_radius=0.12 * s, width=4.6 * s, height=0.3 * s, stroke_width=0, fill_color=col,
                               fill_opacity=1).move_to(counter.get_top())
        reg = RoundedRectangle(corner_radius=0.2 * s, width=2.0 * s, height=1.2 * s, stroke_width=0, fill_color=col,
                               fill_opacity=1).move_to([0.6 * s, 0.25 * s, 0])
        drawer = RoundedRectangle(corner_radius=0.08 * s, width=2.2 * s, height=0.35 * s, stroke_width=0, fill_color=CREAM,
                                  fill_opacity=1).move_to(reg.get_bottom() + DOWN * 0.1 * s)
        disp = RoundedRectangle(corner_radius=0.1 * s, width=1.5 * s, height=0.7 * s, stroke_width=0, fill_color=NAVY,
                                fill_opacity=1).move_to(reg.get_top() + UP * 0.45 * s)
        dt_ = fitw(bold(scr, MINT, 0.38 * s), 1.3 * s).move_to(disp)
        pole = RoundedRectangle(corner_radius=0.04 * s, width=0.12 * s, height=0.4 * s, stroke_width=0, fill_color=CREAM,
                                fill_opacity=1).next_to(disp, DOWN, buff=0)
        card = RoundedRectangle(corner_radius=0.08 * s, width=0.9 * s, height=1.3 * s, stroke_width=0, fill_color=NAVY,
                                fill_opacity=1).move_to([-1.3 * s, 0.05 * s, 0])
        cscr = RoundedRectangle(corner_radius=0.05 * s, width=0.65 * s, height=0.45 * s, stroke_width=0, fill_color=CYAN,
                                fill_opacity=1).move_to(card.get_center() + UP * 0.3 * s)
        bags = VGroup(*[RoundedRectangle(corner_radius=0.12 * s, width=0.8 * s, height=1.0 * s, stroke_width=0, fill_color=c,
                                         fill_opacity=1).move_to([x * s, -0.05 * s, 0]) for c, x in ((ORANGE, -2.3), (PINK, 2.25))])
        return VGroup(bags, counter, top, pole, disp, dt_, reg, drawer, card, cscr)

    def note(self, s=1.0, col="#2FBF71", txt="R"):
        """A stylised note (never a real banknote): rounded rectangle, a gold ring, a big R."""
        r = RoundedRectangle(corner_radius=0.12 * s, width=2.0 * s, height=1.0 * s, stroke_width=0, fill_color=col, fill_opacity=1)
        inner = RoundedRectangle(corner_radius=0.08 * s, width=1.75 * s, height=0.78 * s, stroke_width=4 * s, color=CREAM,
                                 fill_opacity=0).set_stroke(opacity=0.5)
        ring = Circle(radius=0.27 * s, stroke_width=0, fill_color=GOLD, fill_opacity=1)
        t = bold(txt, NAVY, 0.3 * s).move_to(ring)
        return VGroup(r, inner, ring, t)

    def bundle(self, n=4, s=1.0, col="#2FBF71"):
        return VGroup(*[self.note(s, col).shift(UP * 0.09 * s * i + RIGHT * 0.05 * s * (i % 2)) for i in range(n)])

    def person(self, col=PINK, s=1.0, skin="#8D5A3B"):
        head = Circle(radius=0.5 * s, stroke_width=0, fill_color=skin, fill_opacity=1)
        hair = Sector(radius=0.53 * s, angle=PI, start_angle=0, stroke_width=0, fill_color="#1A1030", fill_opacity=1).shift(UP * 0.08 * s)
        body = RoundedRectangle(corner_radius=0.6 * s, width=1.9 * s, height=1.8 * s, stroke_width=0, fill_color=col,
                                fill_opacity=1).next_to(head, DOWN, buff=0.1 * s)
        return VGroup(body, head, hair)

    def doc(self, s=1.0):
        sheet = RoundedRectangle(corner_radius=0.25 * s, width=4.6 * s, height=5.6 * s, stroke_width=0, fill_color=CREAM, fill_opacity=1)
        bar = RoundedRectangle(corner_radius=0.25 * s, width=4.6 * s, height=0.9 * s, stroke_width=0, fill_color=VIOLET,
                               fill_opacity=1).align_to(sheet, UP)
        tt = fitw(bold("FEE GUIDE 2026", CREAM, 0.48 * s), 4.0 * s).move_to(bar)
        rows = VGroup()
        for i in range(7):
            y = sheet.get_top()[1] - (1.45 + 0.55 * i) * s
            a = RoundedRectangle(corner_radius=0.05 * s, width=2.3 * s, height=0.16 * s, stroke_width=0, fill_color="#C9C3E0",
                                 fill_opacity=1).move_to([sheet.get_left()[0] + 1.55 * s, y, 0])
            b = RoundedRectangle(corner_radius=0.05 * s, width=0.8 * s, height=0.16 * s, stroke_width=0, fill_color="#C9C3E0",
                                 fill_opacity=1).move_to([sheet.get_right()[0] - 0.85 * s, y, 0])
            rows.add(VGroup(a, b))
        return VGroup(sheet, bar, tt, rows)

    def magnifier(self, s=1.0):
        ring = Circle(radius=0.75 * s, stroke_width=22 * s, color=GOLD)
        glass = Circle(radius=0.68 * s, stroke_width=0, fill_color=CYAN, fill_opacity=0.25)
        handle = RoundedRectangle(corner_radius=0.1 * s, width=0.3 * s, height=1.3 * s, stroke_width=0, fill_color=GOLD_D,
                                  fill_opacity=1).rotate(PI / 4).move_to([0.95 * s, -0.95 * s, 0])
        return VGroup(handle, glass, ring)

    def hook_layout(self):
        at = self.atm(CORAL, CORAL_D, 0.82).move_to([-2.15, 2.5, 0])
        tl = self.till(MINT, MINT_D, 0.72).move_to([2.2, 1.85, 0])
        ag = glow(at.get_center(), 2.4, CORAL, peak=0.3)
        tg = glow(tl.get_center(), 2.4, MINT, peak=0.3)
        r26 = pill("R26", CORAL, 2.4, 1.15, CREAM).move_to([-2.1, -0.75, 0])
        r3 = pill("R3", MINT, 2.4, 1.15).move_to([2.15, -0.75, 0])
        l2 = fitw(bold("SAME R500 OUT", CREAM, 0.95), 7.8).move_to([0, 5.65, 0])
        l1 = fitw(bold("R26 OR R3?", GOLD, 1.55), 7.9).move_to([0, -2.45, 0])
        sub = fitw(label("it depends where you take it out", CREAM, 0.34), 7.6).set_opacity(0.9).move_to([0, -3.55, 0])
        return VGroup(ag, tg, at, tl), VGroup(r26, r3), l1, l2, sub

    def construct(self):
        random.seed(47)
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

        def src(txt, y=-6.35):
            return fitw(label(txt, CREAM, 0.22), 8.3).set_opacity(0.75).move_to([0, y, 0])

        def counter(tr, fmt, col, h, pos):
            return always_redraw(lambda: bold(fmt(tr.get_value()), col, h).move_to(pos))

        def rr(v):
            return "R" + f"{int(round(v)):,}".replace(",", " ")

        zero = VGroup(Circle(radius=0.36, stroke_width=0, fill_color=GOLD, fill_opacity=1), bold("0", NAVY, 0.45))
        zero[1].move_to(zero[0])
        brand = VGroup(zero, bold("MONEY FROM ZERO", CREAM, 0.42)).arrange(RIGHT, buff=0.2).move_to([0, 7.15, 0])
        self.add(brand)
        self.bob(brand, amp=0.03, freq=0.3)
        LOGO = os.path.join(HERE_IMG, "logo_gotyme.png")

        # ---------- HOOK: full title frame at frame 0 ----------
        hero, tags, l1, l2, sub = self.hook_layout()
        self.add(hero, tags, l1, l2, sub)
        self.bob(hero[2], 0.06, 0.5, rot=0.012); self.bob(hero[3], 0.06, 0.45, rot=0.012)
        self.bob(l1, 0.05, 0.5); self.bob(tags, 0.04, 0.4)
        self.W(0.2)
        self.P(Wiggle(hero[2], scale_value=1.05, rotation_angle=0.03 * TAU), rt=0.6)
        self.at(wt("hook", "26") - 0.1)
        self.P(Indicate(tags[0], scale_factor=1.15, color=GOLD_L), rt=0.5)
        self.at(wt("hook", "3") - 0.1)
        self.P(Indicate(tags[1], scale_factor=1.15, color=GOLD_L), rt=0.5)

        # ---------- WHERE: one person, two places ----------
        self.at("where")
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(hero, tags, l1, l2, sub, rt=0.3)
        pz = self.person(PINK, 1.1).move_to([0, 3.3, 0])
        pg = glow(pz.get_center(), 2.4, PINK, peak=0.28)
        nb = self.bundle(3, 0.55).move_to([1.0, 2.2, 0]).rotate(0.15)
        q = bold("?", GOLD, 1.3).move_to([1.6, 5.0, 0])
        self.P(sg, FadeIn(pg), FadeIn(pz, shift=UP * 0.3), FadeIn(nb, shift=UP * 0.2), FadeIn(q, scale=1.6), rt=0.35)
        self.bob(pz, 0.05, 0.6); self.bob(q, 0.08, 0.9, rot=0.05); self.bob(nb, 0.04, 0.7, rot=0.03)
        a2 = self.atm(CORAL, CORAL_D, 0.5, "", "ATM").move_to([-2.4, -1.6, 0])
        t2 = self.till(MINT, MINT_D, 0.45, "").move_to([2.3, -2.0, 0])
        ar1 = Arrow([-0.6, 1.4, 0], [-1.9, 0.2, 0], stroke_width=10, color=CORAL, buff=0, max_tip_length_to_length_ratio=0.25)
        ar2 = Arrow([0.6, 1.4, 0], [1.9, 0.2, 0], stroke_width=10, color=MINT, buff=0, max_tip_length_to_length_ratio=0.25)
        la = label("ATM", CREAM, 0.34).move_to([-2.4, -3.6, 0])
        lt = label("till point", CREAM, 0.34).move_to([2.3, -3.6, 0])
        self.P(GrowArrow(ar1), GrowArrow(ar2), FadeIn(a2, shift=UP * 0.3), FadeIn(t2, shift=UP * 0.3), FadeIn(la), FadeIn(lt), rt=0.45)
        self.bob(a2, 0.04, 0.55, rot=0.01); self.bob(t2, 0.04, 0.5, rot=0.01)

        # ---------- ATM: another bank's ATM, R12 + R2.80 per R100 = R26 ----------
        self.at("atm")
        old = Group(pz, pg, nb, q, a2, t2, ar1, ar2, la, lt)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.25)
        bigatm = self.atm(CORAL, CORAL_D, 1.05).move_to([0, 3.45, 0])
        bgl = glow(bigatm.get_center(), 3.3, CORAL, peak=0.3)
        ob = fitw(bold("ANOTHER BANK'S ATM", CREAM, 0.6), 7.6).move_to([0, 6.25, 0])
        self.P(sg, FadeIn(bgl), FadeIn(bigatm, shift=UP * 0.4, scale=0.9), rt=0.4)
        self.bob(bigatm, 0.05, 0.5, rot=0.01)
        self.at(wt("atm", "another") - 0.1)
        self.P(FadeIn(ob, shift=DOWN * 0.2), rt=0.3)
        self.at(wt("atm", "12") - 0.12)
        f12 = pill("R12", GOLD, 2.1, 0.9).move_to([-2.5, -0.55, 0])
        fl = label("per withdrawal", CREAM, 0.26).set_opacity(0.85).next_to(f12, DOWN, buff=0.15)
        self.P(FadeIn(f12, scale=1.5), FadeIn(fl), rt=0.3)
        self.bob(f12, 0.03, 0.7)
        self.at(wt("atm", "plus") - 0.1)
        notes5 = VGroup(*[self.note(0.42).move_to([0.35 + 0.95 * (i % 3), -0.3 - 0.62 * (i // 3), 0]) for i in range(5)])
        chips = VGroup(*[pill("R2.80", CORAL, 1.05, 0.38, CREAM).move_to(n.get_center() + UP * 0.32 + RIGHT * 0.2) for n in notes5])
        nl = label("R2.80 for every R100", CREAM, 0.28).set_opacity(0.9).move_to([1.3, -1.95, 0])
        self.P(LaggedStart(*[FadeIn(n, shift=DOWN * 0.3) for n in notes5], lag_ratio=0.12), FadeIn(nl), rt=0.6)
        self.P(LaggedStart(*[FadeIn(c, scale=1.5) for c in chips], lag_ratio=0.12), rt=0.5)
        self.bob(VGroup(notes5, chips), 0.03, 0.6)
        self.at(wt("atm", "26") - 0.25)
        tr = ValueTracker(0)
        tot = counter(tr, lambda v: "= " + rr(v), CORAL, 1.3, [0, -3.3, 0])
        self.add(tot)
        s1 = src("BusinessTech, 5 Aug 2026, R500 at other banks' ATMs: FNB Gold Aspire \"R12.00 + R2.80 per R100\" = R26.00")
        self.P(tr.animate.set_value(26), FadeIn(s1), rt=0.6, rate_func=smooth)
        tot.clear_updaters()
        self.P(Indicate(tot, color=GOLD_L, scale_factor=1.12), rt=0.45)

        # ---------- TILL: R3, on some accounts nothing ----------
        self.at("till")
        old = Group(bigatm, bgl, ob, f12, fl, notes5, chips, nl, tot, s1)
        sg = swap_ground(GREEN_T, GREEN_B)
        self.clear(old, rt=0.25)
        bt = self.till(MINT, MINT_D, 1.2, "R500").move_to([0, 3.0, 0])
        tgl = glow(bt.get_center(), 3.3, MINT, peak=0.3)
        tp = fitw(bold("A SHOP'S TILL POINT", CREAM, 0.6), 7.6).move_to([0, 6.25, 0])
        self.P(sg, FadeIn(tgl), FadeIn(bt, shift=UP * 0.4), FadeIn(tp, shift=DOWN * 0.2), rt=0.4)
        self.bob(bt, 0.04, 0.5, rot=0.008)
        nb2 = self.bundle(3, 0.6).move_to([2.6, 0.2, 0])
        self.P(FadeIn(nb2, shift=UP * 0.6), rt=0.3)
        nb2.add_updater(lambda m: m.move_to([2.6, 0.2 + 0.12 * math.sin(clock.get_value() * 2.2), 0]))
        self.at(wt("till", "3") - 0.15)
        r3 = pill("R3", MINT, 3.0, 1.35).move_to([0, -1.0, 0])
        self.P(FadeIn(r3, scale=1.8), rt=0.35)
        self.bob(r3, 0.04, 0.7)
        self.at(wt("till", "some") - 0.15)
        r0 = pill("R0 ON SOME ACCOUNTS", GOLD, 6.4, 0.9).move_to([0, -2.45, 0])
        s2 = src("BusinessTech, 5 Aug 2026, R500 at till points: FNB Gold Aspire R3.00; Standard Bank MyMo plus and Absa Gold Value: free")
        self.P(FadeIn(r0, shift=UP * 0.3), FadeIn(s2), rt=0.35)
        self.bob(r0, 0.03, 0.6)

        # ---------- YEAR: 4 times a month -> R1,248 vs R144 ----------
        self.at("year")
        nb2.clear_updaters()
        old = Group(bt, tgl, tp, nb2, r3, r0, s2)
        sg = swap_ground(MAG_T, MAG_B)
        self.clear(old, rt=0.25)
        cal = calendar(0.9, "4x").move_to([0, 5.35, 0])
        cl = fitw(bold("R500, FOUR TIMES A MONTH", CREAM, 0.5), 7.6).move_to([0, 3.15, 0])
        self.P(sg, FadeIn(cal, shift=DOWN * 0.4), FadeIn(cl), rt=0.35)
        self.bob(cal, 0.05, 0.55, rot=0.02)
        base_y = -2.55
        ba = Rectangle(width=2.4, height=0.01, stroke_width=0, fill_color=CORAL, fill_opacity=1).move_to([-2.0, base_y, 0], aligned_edge=DOWN)
        bb = Rectangle(width=2.4, height=0.01, stroke_width=0, fill_color=MINT, fill_opacity=1).move_to([2.0, base_y, 0], aligned_edge=DOWN)
        lab_a = label("ATM, a year", CREAM, 0.32).move_to([-2.0, base_y - 0.45, 0])
        lab_b = label("till, a year", CREAM, 0.32).move_to([2.0, base_y - 0.45, 0])
        ex = src("Example: R26 x 4 x 12 = R1 248; R3 x 4 x 12 = R144 (fees as listed by BusinessTech)")
        self.add(ba, bb)
        self.P(FadeIn(lab_a), FadeIn(lab_b), FadeIn(ex), rt=0.3)
        self.at(wt("year", "four") - 0.1)
        chips4 = VGroup(*[pill("R26", CORAL, 1.6, 0.75, CREAM).move_to([-2.85 + 1.9 * i, 0.4, 0]) for i in range(4)])
        x4 = label("x 12 months", CREAM, 0.34).set_opacity(0.9).move_to([0, -0.6, 0])
        self.P(LaggedStart(*[FadeIn(c, scale=1.5) for c in chips4], lag_ratio=0.18), rt=0.6)
        self.bob(chips4, 0.04, 0.7)
        self.at(wt("year", "ATM") - 0.1)
        self.P(FadeIn(x4, shift=UP * 0.2), Indicate(chips4, color=GOLD_L, scale_factor=1.06), rt=0.4)
        self.at(wt("year", "1,248") - 0.2)
        chips4.clear_updaters()
        self.P(FadeOut(chips4, shift=UP * 0.3), FadeOut(x4), rt=0.2)
        ta = ValueTracker(0)
        ca = always_redraw(lambda: bold(rr(ta.get_value()), CORAL, 0.75).next_to(ba, UP, buff=0.2))
        self.add(ca)
        ba.add_updater(lambda m: m.stretch_to_fit_height(max(0.01, 4.0 * ta.get_value() / 1248)).move_to([-2.0, base_y, 0], aligned_edge=DOWN))
        self.P(ta.animate.set_value(1248), rt=0.9, rate_func=smooth)
        self.at(wt("year", "144") - 0.2)
        tb = ValueTracker(0)
        cb = always_redraw(lambda: bold(rr(tb.get_value()), MINT, 0.75).next_to(bb, UP, buff=0.2))
        self.add(cb)
        bb.add_updater(lambda m: m.stretch_to_fit_height(max(0.01, 4.0 * tb.get_value() / 1248)).move_to([2.0, base_y, 0], aligned_edge=DOWN))
        self.P(tb.animate.set_value(144), rt=0.6, rate_func=smooth)
        ba.clear_updaters(); bb.clear_updaters(); ca.clear_updaters(); cb.clear_updaters()
        self.bob(VGroup(ba, ca), 0.03, 0.5); self.bob(VGroup(bb, cb), 0.03, 0.6)

        # ---------- GAP: same cash, R1,104 a year apart ----------
        self.at("gap")
        old = Group(cal, cl, ba, bb, lab_a, lab_b, ex, ca, cb)
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(old, rt=0.25)
        jr = jar(GOLD, 1.15).move_to([0, 3.1, 0])
        jg = glow(jr.get_center(), 3.0, GOLD, peak=0.3)
        sc = fitw(bold("SAME CASH", CREAM, 0.7), 6).move_to([0, 6.15, 0])
        self.P(sg, FadeIn(jg), FadeIn(jr, shift=UP * 0.3), FadeIn(sc), rt=0.35)
        self.bob(jr, 0.04, 0.5, rot=0.01)
        falls = VGroup(*[coin_disc(0.45) for _ in range(6)])
        for k, c in enumerate(falls):
            c.k = k
            c.add_updater(lambda m: m.move_to([-0.6 + 0.24 * m.k, 5.0 - 2.6 * ((clock.get_value() * 0.7 + m.k / 6) % 1), 0]).set_opacity(
                1 - ((clock.get_value() * 0.7 + m.k / 6) % 1) ** 3))
        self.add(falls)
        self.at(wt("gap", "1,104") - 0.25)
        tg2 = ValueTracker(0)
        cg2 = counter(tg2, rr, GOLD, 1.6, [0, -0.25, 0])
        self.add(cg2)
        self.P(tg2.animate.set_value(1104), rt=0.8, rate_func=smooth)
        cg2.clear_updaters()
        ap = pill("A YEAR APART", CORAL, 5.2, 0.95, CREAM).move_to([0, -1.8, 0])
        self.P(FadeIn(ap, scale=1.4), rt=0.3)
        self.bob(VGroup(cg2, ap), 0.04, 0.55)

        # ---------- TIP: R2,000 once, not R500 four times ----------
        self.at("tip")
        falls.clear_updaters()
        old = Group(jr, jg, sc, falls, cg2, ap)
        sg = swap_ground(NAVY_T, NAVY_B)
        self.clear(old, rt=0.25)
        a3 = self.atm(CORAL, CORAL_D, 0.6).move_to([0, 4.6, 0])
        a3g = glow(a3.get_center(), 2.2, CORAL, peak=0.28)
        stk = fitw(bold("STUCK WITH THAT ATM?", CREAM, 0.55), 7.6).move_to([0, 1.95, 0])
        self.P(sg, FadeIn(a3g), FadeIn(a3, shift=DOWN * 0.3), FadeIn(stk), rt=0.35)
        self.bob(a3, 0.04, 0.6, rot=0.01)
        self.at(wt("tip", "2,000") - 0.15)
        one = self.bundle(6, 0.8).move_to([2.1, -0.2, 0])
        onl = bold("R2 000 x 1", GOLD, 0.55).move_to([2.1, -1.4, 0])
        self.P(FadeIn(one, shift=UP * 0.4), FadeIn(onl), rt=0.35)
        self.bob(one, 0.04, 0.6, rot=0.02)
        self.at(wt("tip", "500") - 0.15)
        four = VGroup(*[self.bundle(2, 0.5).move_to([-3.05 + 1.2 * (i % 2), 0.3 - 0.85 * (i // 2), 0]) for i in range(4)])
        fol = bold("R500 x 4", CREAM, 0.55).move_to([-2.45, -1.4, 0])
        self.P(LaggedStart(*[FadeIn(b, shift=UP * 0.3) for b in four], lag_ratio=0.15), FadeIn(fol), rt=0.45)
        self.bob(four, 0.03, 0.7)
        self.at(wt("tip", "68") - 0.15)
        p68 = pill("R68 A MONTH", MINT, 3.6, 0.9).move_to([2.1, -2.55, 0])
        f68 = label("R12 + R2.80 x 20", CREAM, 0.26).set_opacity(0.85).move_to([2.1, -3.35, 0])
        self.P(FadeIn(p68, scale=1.5), FadeIn(f68), rt=0.3)
        self.at(wt("tip", "104") - 0.15)
        p104 = pill("R104", CORAL, 2.6, 0.9, CREAM).move_to([-2.45, -2.55, 0])
        f104 = label("4 x R26", CREAM, 0.26).set_opacity(0.85).move_to([-2.45, -3.35, 0])
        x1 = Line([-3.6, -2.15, 0], [-1.3, -2.95, 0], stroke_width=16, color=CREAM)
        self.P(FadeIn(p104, scale=1.3), FadeIn(f104), rt=0.3)
        self.P(Create(x1), Indicate(p68, scale_factor=1.12, color=GOLD_L), rt=0.4)

        # ---------- RULE: fees change, check your fee guide ----------
        self.at("rule")
        old = Group(a3, a3g, stk, one, onl, four, fol, p68, f68, p104, f104, x1)
        sg = swap_ground(PLUM_T, PLUM_B)
        self.clear(old, rt=0.25)
        dc = self.doc(0.88).move_to([0, 2.0, 0]).rotate(-0.04)
        dg = glow(dc.get_center(), 3.4, VIOLET, peak=0.3)
        fc = self.stamp("FEES CHANGE", CORAL, 4.4, 1.0, 0.12).move_to([0.9, 5.75, 0])
        self.P(sg, FadeIn(dg), FadeIn(dc, shift=UP * 0.4), rt=0.35)
        self.bob(dc, 0.04, 0.5, rot=0.01)
        self.P(FadeIn(fc, scale=2.0), rt=0.3)
        self.bob(fc, 0.03, 0.8, rot=0.02)
        self.at(wt("rule", "line") - 0.2)
        row = dc[3][3]
        hl = RoundedRectangle(corner_radius=0.1, width=3.8, height=0.45, stroke_width=0, fill_color=GOLD, fill_opacity=0.85)
        hl.rotate(-0.04).move_to(row.get_center()).stretch_to_fit_width(0.05).align_to(dc[0], LEFT).shift(RIGHT * 0.15)
        hl_full = hl.copy().stretch_to_fit_width(3.8).align_to(dc[0], LEFT).shift(RIGHT * 0.15)
        self.add(hl)
        self.P(Transform(hl, hl_full), rt=0.45)
        cw = pill("CASH WITHDRAWALS", GOLD, 6.2, 1.0).move_to([0, -1.8, 0])
        mg = self.magnifier(0.9).move_to([2.4, 0.9, 0])
        self.at(wt("rule", "cash") - 0.15)
        self.P(FadeIn(cw, shift=UP * 0.3, scale=1.2), FadeIn(mg, shift=LEFT * 0.4), rt=0.35)
        self.bob(cw, 0.03, 0.6); self.bob(mg, 0.08, 0.7, rot=0.04)

        # ---------- GUIDE: GoTyme Bank story on the channel ----------
        self.at("guide")
        old = Group(dc, dg, fc, hl, cw, mg)
        sg = swap_ground(TEAL_T, TEAL_B)
        self.clear(old, rt=0.2)
        lc = logo_card(LOGO, 6.0).move_to([0, 3.6, 0])
        lg5 = glow(lc.get_center(), 3.2, CYAN, peak=0.25)
        gp = pill("FULL STORY ON THE CHANNEL", GOLD, 7.4, 0.9).move_to([0, 0.8, 0])
        disc = fitw(label("General information, not financial advice", CREAM, 0.26), 7.6).set_opacity(0.8).move_to([0, -0.5, 0])
        nsp = fitw(label("Logo shown only to identify the bank. Not sponsored.", CREAM, 0.22), 7.6).set_opacity(0.7).move_to([0, -1.05, 0])
        self.P(sg, FadeIn(lg5), FadeIn(lc, scale=0.7), FadeIn(gp, shift=UP * 0.3), FadeIn(disc), FadeIn(nsp), rt=0.35)
        self.bob(lc, 0.04, 0.5); self.bob(gp, 0.04, 0.6)

        # ---------- LOOP: rebuild the title frame ----------
        self.at("loop")
        old = Group(lc, lg5, gp, disc, nsp)
        hero, tags, l1, l2, sub = self.hook_layout()
        self.P(FadeOut(old, scale=0.85), *[FadeOut(g) for g in grounds], FadeIn(hero, shift=DOWN * 0.4),
               FadeIn(tags, scale=0.8), FadeIn(l1, scale=0.8), FadeIn(l2, shift=UP * 0.3), FadeIn(sub), rt=0.45)
        self.remove(*old.get_family(), *grounds)
        self.bob(hero[2], 0.06, 0.5, rot=0.012); self.bob(hero[3], 0.06, 0.45, rot=0.012)
        self.bob(l1, 0.05, 0.5); self.bob(tags, 0.04, 0.4)
        self.at(END - 0.02)
