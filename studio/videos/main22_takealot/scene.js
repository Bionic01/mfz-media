/* Money From Zero main22: How Takealot makes money (story, Look v5 bright flat 2D). One cut() per shot, timed with N(phrase, near).
   Lesson: free delivery is a price, not a gift (the minimum spend, the checkout default and the membership are where it is paid).
   Ayanda is an illustration. No real people drawn (Takealot's CEO is an empty chair with a nameplate), no real banknotes,
   generic phones, vans, warehouses and shops (no company names or logos drawn). Checkout screens are our own generic drawing, never Takealot's app.
   Real logos (identify only, on clean cards while the voice names the company): Takealot and Amazon (Rodney's Drive folder),
   Takealot Group (its own site file on mrd.com), Naspers (cropped from its own HY2027 results booklet cover). Real documents: the Naspers booklet cover
   and two paragraphs from it. Photos: Unsplash licence ids checked in earlier runs (SOURCES.md), credited on the card and in the description.
   Receipts: MyBroadband 1 Sep 2026, IOL 2 Sep 2026, ITWeb 27 Nov 2026, TechCentral 3 Jun 2026, Takealot help centre (fulfilment fees, Apr 2026).
   New in engine/look5.js for this video: parcel, van, pump, doorstep, progress (the free-delivery bar). */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv, el } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main22_takealot/';
const IMG = BASE + 'img/';
const WORDS = C.loadJSON(BASE + 'words_all.json');
const VW = WORDS.map(w => ({ w: w[0].toLowerCase().replace(/[^a-z0-9]/g, ''), a: w[1], b: w[2] }));
function N(phrase, near = 0, min = -1) {
  const k = phrase.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean); let best = null;
  for (let i = 0; i < VW.length; i++) { if (VW[i].a < min) continue; let ok = true; for (let j = 0; j < k.length; j++) if (!VW[i + j] || VW[i + j].w !== k[j]) { ok = false; break; } if (ok && (!best || Math.abs(VW[i].a - near) < Math.abs(best.a - near))) best = VW[i]; }
  if (!best) { console.warn('word not found: ' + phrase + ' near ' + near); return near; } return best.a;
}
C.initFX({ grain: .06, vignette: .32 });
const GOLD = L5.accent(); const RED = '#ff3d5a', GREEN = '#3fe68a', CYAN = '#47e3ff', PINK = '#ff5fa2', ORANGE = '#ff8f3a', YEL = '#ffd84a', LILAC = '#b48aff', BLUE = '#3a4fd0', TEAL = '#3fe6c8';
const BOX = '#d9a066';
const CUTS = [];
function cut(a, pal, so, build, upd, opts = {}) { CUTS.push({ a, pal, so, build, upd, opts }); }
const chip = (S, text, x, y, bg, size = 60) => L5.tag(S.ui, text, { x, y, size, bg });
const small = (S, text, x, y) => L5.tag(S.ui, text, { x, y, size: 30, bg: 'rgba(255,255,255,.9)' });
const big = (S, html, o) => L5.big(S.ui, html, o);
const rec = (S, o) => L5.receipt(S.ui, o);
const FLAG = (S, code, x, y, r = 40) => { const g = L5.grp(S.sub, x, y, 1); C.flag(g, S.sub.defs, code, { r }); return g; };
const LOGO = { tk: [IMG + 'logo_takealot.png', 330, 330, '#0b6fc0'], tkg: [IMG + 'logo_takealot_group.png', 560, 170, '#ffffff'], nas: [IMG + 'logo_naspers_tile.png', 420, 252, '#4a0a7a'], amz: [IMG + 'logo_amazon.png', 480, 270, '#ffffff'] };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k][0], Object.assign({ w: LOGO[k][1], h: LOGO[k][2], bg: LOGO[k][3] }, o));
const PH = {
  phone: ['ph_phone.jpg', 'Photo: Gilles Lambert / Unsplash'], tap: ['ph_tap.jpg', 'Photo: SumUp / Unsplash'], chapmans: ['ph_chapmans.jpg', 'Cape Town. Photo: Jonas Stolle / Unsplash'],
  bird: ['ph_bird.jpg', 'Photo: David Kristianto / Unsplash'], houses: ['ph_houses.jpg', 'Homes in Gauteng. Photo: Zakhele Soldat / Unsplash'], karoo: ['ph_karoo.jpg', 'Photo: Savannah Koomen / Unsplash'],
  cal: ['ph_cal.jpg', 'Photo: Maddi Bazzocco / Unsplash'], pen: ['ph_pen.jpg', 'Photo: Ashraf Ali / Unsplash'], store: ['ph_store.jpg', 'A supermarket, not in South Africa. Photo: Annie Vo / Unsplash'],
  carts: ['ph_carts.jpg', 'Photo: ERIC ZHU / Unsplash'], jhb: ['ph_jhb.jpg', 'Johannesburg. Photo: Simon Hurry / Unsplash'], road: ['ph_road.jpg', 'Near Franschhoek. Photo: Devon Janse van Rensburg / Unsplash'],
  hwy: ['ph_highway.jpg', 'Johannesburg. Photo: Tembinkosi Sikupela / Unsplash'], aisle: ['ph_aisle.jpg', 'Photo: Spencer Plouzek / Unsplash'] };
const photo = (S, k, o = {}) => L5.photo(S.ui, IMG + PH[k][0], Object.assign({ credit: PH[k][1] }, o));
const docImg = (S, file, o = {}) => L5.photo(S.ui, IMG + file, Object.assign({ border: '#ffffff', credit: o.credit || 'Naspers interim results, six months to 30 Sep 2026' }, o));
// ---------- people ----------
const ayanda = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#6b4429', shirt: '#ff5fa2', pants: '#22305e', female: true, hair: 'bun', hairC: '#140c08', seed: 6 }, o));
const mother = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#5a3824', shirt: '#3fe6c8', pants: '#3a1f5a', female: true, elder: true, hairC: '#d9d4ee', seed: 13 }, o));
const driver = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#8a5a3c', shirt: '#2a2f55', pants: '#1b1533', build: 'broad', vest: CYAN, cap: true, seed: 9 }, o));
const person = (L, seed, shirt, o = {}) => L5.figure(L, Object.assign({ seed, shirt, pants: ['#22305e', '#3a1f5a', '#1f4f5a'][seed % 3] }, o));
// ---------- local props ----------
/** a generic blender (the hero item) */
function blender(L, { x = 960, y = 800, s = 1, col = '#ff8f3a' } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 0, 160, 20, .35);
  sv('path', { d: 'M-130,0 L-110,-150 L110,-150 L130,0Z', fill: L5.fill(d, col) }, g); sv('circle', { cx: 0, cy: -76, r: 26, fill: '#1b1533' }, g);
  const jarG = sv('g', {}, g); sv('path', { d: 'M-100,-160 L-120,-470 L120,-470 L100,-160Z', fill: '#bfe9ff', opacity: .55 }, jarG); sv('path', { d: 'M-100,-160 L-112,-330 L112,-330 L100,-160Z', fill: '#ff5fa2', opacity: .75 }, jarG);
  sv('rect', { x: -132, y: -500, width: 264, height: 40, rx: 14, fill: L5.fill(d, '#2a2f55') }, jarG); sv('path', { d: 'M120,-440 Q200,-420 190,-320 Q185,-260 112,-250', fill: 'none', stroke: '#2a2f55', 'stroke-width': 22 }, jarG);
  const bl = sv('g', { transform: 'translate(0,-190)' }, jarG); sv('rect', { x: -70, y: -6, width: 140, height: 12, rx: 6, fill: '#e9e4ff' }, bl);
  g.tick = (t, on = 0) => { bl.setAttribute('transform', `translate(0,-190) scale(${Math.cos(t * (on ? 40 : 2)).toFixed(3)},1)`); jarG.setAttribute('transform', `translate(${(on ? Math.sin(t * 60) * 2 : 0).toFixed(1)},0)`); }; return g; }
/** a generic phone cover (the add-on) */
function cover(L, { x = 960, y = 700, s = 1, col = '#b48aff' } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 160, 130, 16, .3);
  sv('rect', { x: -120, y: -230, width: 240, height: 460, rx: 46, fill: L5.fill(d, col) }, g); sv('rect', { x: -96, y: -206, width: 92, height: 120, rx: 26, fill: '#1b1533', opacity: .8 }, g);
  sv('circle', { cx: -72, cy: -176, r: 18, fill: '#47e3ff' }, g); sv('circle', { cx: -30, cy: -120, r: 18, fill: '#47e3ff' }, g); for (let i = 0; i < 3; i++) sv('circle', { cx: -40 + i * 40, cy: 80, r: 10, fill: '#fff', opacity: .5 }, g); return g; }
/** a generic kettle */
function kettle(L, { x = 960, y = 800, s = 1, col = '#47e3ff' } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 0, 170, 20, .35);
  sv('path', { d: 'M-150,0 Q-170,-260 -100,-330 L100,-330 Q170,-260 150,0Z', fill: L5.fill(d, col) }, g); sv('path', { d: 'M150,-260 Q260,-250 240,-120 Q230,-60 150,-60', fill: 'none', stroke: L5.dk(col, .3), 'stroke-width': 34, 'stroke-linecap': 'round' }, g);
  sv('path', { d: 'M-130,-250 L-240,-330 L-230,-300 L-140,-200Z', fill: L5.dk(col, .1) }, g); sv('rect', { x: -60, y: -360, width: 120, height: 34, rx: 14, fill: '#1b1533' }, g);
  const st = [0, 1, 2].map(i => sv('circle', { cx: -250, cy: -360, r: 14 + i * 4, fill: '#ffffff', opacity: .4 }, g)); g.tick = t => st.forEach((c, i) => { const u = (t * .7 + i / 3) % 1; c.setAttribute('cy', (-360 - u * 160).toFixed(1)); c.setAttribute('cx', (-250 - u * 40).toFixed(1)); c.setAttribute('opacity', (.45 * (1 - u)).toFixed(2)); }); return g; }
/** a generic phone charger */
function charger(L, { x = 960, y = 800, s = 1 } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 0, 100, 14, .35);
  sv('rect', { x: -70, y: -170, width: 140, height: 170, rx: 26, fill: L5.fill(d, '#f4f1ff') }, g); sv('rect', { x: -30, y: -230, width: 14, height: 70, rx: 4, fill: '#9aa6c8' }, g); sv('rect', { x: 16, y: -230, width: 14, height: 70, rx: 4, fill: '#9aa6c8' }, g);
  sv('path', { d: 'M0,0 Q20,120 160,110 Q260,100 280,40', fill: 'none', stroke: '#f4f1ff', 'stroke-width': 16, 'stroke-linecap': 'round' }, g); return g; }
/** a phone showing a generic checkout (our own drawing, no shop name): rows [[label, value, col]], an on-screen free-delivery bar (cart/line) */
function cartPhone(L, { x = 960, y = 560, s = 1, rows = [], total = '', cart = 620, line = 750, w = 440, h = 800, col = '#0a7a8c', title = 'YOUR CART', btn = 'PAY NOW' } = {}) {
  let bar = null, lab = null, rr = [], totE = null;
  const g = L5.phone(L, { x, y, s, w, h, glow: col, screen: (gg, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#f6f8ff' }, gg); sv('rect', { x: 0, y: 0, width: W, height: 120, fill: col }, gg);
    L5.txt(gg, title, { x: W / 2, y: 82, 'font-size': 40, fill: '#ffffff' });
    rr = rows.map((r, i) => { const yy = 200 + i * 100; const bg = sv('rect', { x: 18, y: yy - 58, width: W - 36, height: 86, rx: 16, fill: r[3] || '#e9ecff' }, gg);
      L5.txt(gg, r[0], { x: 38, y: yy, 'font-size': 34, fill: '#3a3550', 'text-anchor': 'start' }); L5.txt(gg, r[1], { x: W - 38, y: yy, 'font-size': 38, fill: r[2] || '#1b1533', 'text-anchor': 'end' }); return bg; });
    const by = 200 + rows.length * 100 + 10; sv('rect', { x: 30, y: by, width: W - 60, height: 26, rx: 13, fill: '#d6dcff' }, gg); bar = sv('rect', { x: 30, y: by, width: 0, height: 26, rx: 13, fill: ORANGE }, gg);
    sv('rect', { x: W - 32, y: by - 14, width: 6, height: 54, fill: '#1b1533' }, gg); lab = L5.txt(gg, '', { x: W / 2, y: by + 64, 'font-size': 30, fill: '#3a3550' });
    if (total) { L5.txt(gg, 'TOTAL', { x: 38, y: H - 148, 'font-size': 38, fill: '#3a3550', 'text-anchor': 'start' }); totE = L5.txt(gg, total, { x: W - 38, y: H - 148, 'font-size': 56, fill: '#1b1533', 'text-anchor': 'end' }); }
    sv('rect', { x: 30, y: H - 120, width: W - 60, height: 86, rx: 43, fill: '#1a9a5a' }, gg); L5.txt(gg, btn, { x: W / 2, y: H - 64, 'font-size': 38, fill: '#fff' });
    return null; } });
  g.cart = v => { const k = clamp(v / line); bar.setAttribute('width', ((w - 60) * k).toFixed(1)); bar.setAttribute('fill', v >= line ? '#1a9a5a' : ORANGE); lab.textContent = v >= line ? 'FREE DELIVERY UNLOCKED' : `ADD R${Math.max(0, line - Math.round(v))} FOR FREE DELIVERY`; };
  g.rows = rr; g.tot = totE; g.cart(cart); return g;
}
/** the four tills (the recurring diagram, first form): drawn faint from frame 0 (placeholders) and lit on their words */
function tills4(S, { x = 960, y = 860, s = .62, gap = 430, labels = ['OWN STOCK', 'SELLERS’ FEES', 'DELIVERY + MEMBERSHIP', 'ADVERTISING'], cols = [ORANGE, PINK, CYAN, YEL] } = {}) {
  const ts = labels.map((l, i) => L5.till(S.sub, { x: x + (i - 1.5) * gap, y, s, col: cols[i], screen: String(i + 1) }));
  const cs = labels.map((l, i) => L5.tag(S.ui, l, { x: x + (i - 1.5) * gap, y: y + 70, size: 34, bg: '#fff' }));
  return { ts, cs, set: (lt, ks) => ts.forEach((t, i) => { const on = lt >= ks[i]; t.setAttribute('opacity', on ? 1 : .28); L5.pop(t, lt, on ? ks[i] : -9, { bob: on ? 3 : 0, s, dur: .45 }); t.setAttribute('opacity', on ? 1 : .28); t.open(on ? clamp((lt - ks[i]) / .6) : 0); cs[i].set(lt, ks[i] - .1); }) };
}
/** a little seller shop icon grid (25,000+ small businesses) */
function shopGrid(L, { x0 = 300, y0 = 420, cols = 9, rows = 3, dx = 170, dy = 190, s = .26 } = {}) { const out = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push(L5.shop(L, { x: x0 + c * dx + (r % 2) * dx / 2, y: y0 + r * dy, s, col: [ORANGE, PINK, CYAN, YEL, GREEN, LILAC][(r * 5 + c) % 6], sign: '' })); return out; }
function seesaw(L, { x = 960, y = 860, s = 1, w = 1200, col = ORANGE } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 20, 300, 26, .35);
  sv('path', { d: 'M-120,0 L0,-200 L120,0Z', fill: L5.fill(d, '#c9cbe8') }, g); const beam = sv('g', { transform: 'translate(0,-210)' }, g);
  sv('rect', { x: -w / 2, y: -24, width: w, height: 48, rx: 24, fill: L5.fill(d, col) }, beam);
  g.left = sv('g', { transform: `translate(${-w / 2 + 170},-30)` }, beam); g.right = sv('g', { transform: `translate(${w / 2 - 170},-30)` }, beam);
  g.tilt = k => beam.setAttribute('transform', `translate(0,-210) rotate(${(k * 9).toFixed(2)})`); return g;
}
/** threshold history bars: [[year, value]] growing on their keys */
function steps(S, items, { x = 560, base = 920, w = 220, gap = 330, max = 800, hmax = 600, col = ORANGE } = {}) {
  const L = S.sub; const out = items.map((it, i) => { const xx = x + i * gap; const r = sv('rect', { x: xx - w / 2, y: base, width: w, height: 0, rx: 22, fill: L5.fill(L.defs, it[2] || col) }, L.svg);
    sv('rect', { x: xx - w / 2, y: base - hmax * it[1] / max, width: w, height: hmax * it[1] / max, rx: 22, fill: 'none', stroke: 'rgba(255,255,255,.25)', 'stroke-width': 4, 'stroke-dasharray': '14 10' }, L.svg);
    const v = L5.txt(L.svg, 'R' + it[1], { x: xx, y: base - 30, 'font-size': 70, fill: '#fff' }); const yr = L5.tag(S.ui, it[0], { x: xx, y: base + 60, size: 40, bg: '#fff' }); return { r, v, yr, it }; });
  return { set: (lt, ks) => out.forEach((o, i) => { const q = E.outB(clamp((lt - ks[i]) / .8)); const hh = hmax * o.it[1] / max * q; o.r.setAttribute('y', base - hh); o.r.setAttribute('height', Math.max(0, hh)); o.v.setAttribute('y', base - hh - 24); o.v.setAttribute('opacity', q > .1 ? 1 : 0); o.yr.set(lt, ks[i] - .3); }) };
}
/** a membership card (generic, our own drawing; never Takealot's design) */
function member(L, { x = 960, y = 540, s = 1, col = '#5a24a8', label = 'MEMBERSHIP', price = 'R39 / MONTH', w = 560, h = 340 } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); sv('rect', { x: -w / 2 + 14, y: -h / 2 + 22, width: w, height: h, rx: 34, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 34, fill: L5.fill(d, col, { k: .3 }) }, g); sv('circle', { cx: w / 2 - 70, cy: -h / 2 + 70, r: 34, fill: '#ffd84a', opacity: .9 }, g);
  L5.txt(g, label, { x: 0, y: -10, 'font-size': label.length > 10 ? 58 : 70, fill: '#ffffff', 'letter-spacing': 3 }); L5.txt(g, price, { x: 0, y: 95, 'font-size': 60, fill: '#ffd84a' });
  const sh = sv('rect', { x: -w / 2, y: -h / 2, width: 60, height: h, fill: '#fff', opacity: .1 }, g); g.tick = t => sh.setAttribute('x', (-w / 2 + ((t * 160) % w)).toFixed(1)); return g;
}
/** a stopwatch-like "TOMORROW" clock badge for faster delivery */
function clockB(L, { x = 960, y = 540, s = 1, col = CYAN } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); sv('circle', { cx: 12, cy: 16, r: 150, fill: '#000', opacity: .28 }, g); sv('circle', { cx: 0, cy: 0, r: 150, fill: L5.fill(d, col) }, g); sv('circle', { cx: 0, cy: 0, r: 118, fill: '#fffdf6' }, g);
  sv('rect', { x: -20, y: -190, width: 40, height: 40, rx: 10, fill: L5.fill(d, col) }, g); const h = sv('rect', { x: -7, y: -95, width: 14, height: 100, rx: 7, fill: '#1b1533' }, g); sv('circle', { cx: 0, cy: 0, r: 12, fill: '#1b1533' }, g); g.tick = t => h.setAttribute('transform', `rotate(${(t * 90) % 360})`); return g; }
/** a tick box (delivery option) */
function optBox(S, { x = 960, y = 540, label = 'NEXT-DAY  +R75', on = false, col = '#fff' } = {}) { const e = L5.tag(S.ui, (on ? '☑ ' : '☐ ') + label, { x, y, size: 54, bg: col }); return e; }

// =====================================================================================================================
// COLD OPEN (night): the checkout line
cut(0, 'night', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ph = cartPhone(S.sub, { x: 700, y: 560, s: 1.0, rows: [['BLENDER', 'R620'], ['DELIVERY', 'R75', RED, '#ffe1e6']], total: 'R695', cart: 620 });
  const b = big(S, 'FREE FROM R750', { x: 1380, y: 420, size: 120, color: GREEN }); const b2 = big(S, 'OR PAY R75', { x: 1380, y: 600, size: 110, color: RED });
  return { ph, b, b2, k1: at('750'), k2: at('75 rand that') };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.b.set(lt, Math.max(.2, s.k1 - .3)); s.b2.set(lt, s.k2 - .2); });

cut(N('that one line at the bottom', 8), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const ph = cartPhone(S.sub, { x: 760, y: 560, s: 1.15, rows: [['BLENDER', 'R620'], ['DELIVERY', 'R75', RED, '#ffe1e6']], total: 'R695', cart: 620 });
  const l = L5.lens(S.sub, { x: 1120, y: 470, s: .75, col: GOLD }); const c = chip(S, 'ONE LINE', 1500, 380, GOLD, 70); const c2 = chip(S, 'AT THE BOTTOM OF YOUR CART', 1500, 700, '#fff', 44); return { ph, l, c, c2 };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 2 }); L5.pop(s.l, lt, .2, { bob: 5, sway: 3 }); s.c.set(lt, .3); s.c2.set(lt, .7); });

cut(N('tells you how takealot makes money', 10.5), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const lg = logo(S, 'tk', { x: 640, y: 500, from: 'left' }); const cs = [0, 1, 2, 3, 4].map(i => L5.coin(S.sub, { x: 0, y: 0, r: 56 })); const c = chip(S, 'HOW IT MAKES MONEY', 1300, 420, '#fff', 56); const c2 = chip(S, '…AND GETS YOU TO SPEND MORE', 1300, 560, GOLD, 48);
  return { lg, cs, c, c2, k: at('spend') };
}, (s, lt, t) => { s.lg.set(lt, 0); s.cs.forEach((c, i) => { const u = ((lt * .5 + i / 5) % 1); L5.T(c, 900 + u * 900, 900 - Math.sin(u * Math.PI) * 220, u * 360, .9); }); s.c.set(lt, .3); s.c2.set(lt, s.k - .2); });

cut(N('meet ayanda', 17.6), 'sunset', { ground: 'waves', cam: { z0: 1.04, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ph = L5.house(S.sub, { x: 1400, y: 640, s: .9, col: '#3fe6c8', roof: '#0a7a8c' }); const f = ayanda(S.sub, { x: 640, y: 1000, s: 1.4 }); const c = chip(S, 'AYANDA · GQEBERHA', 1400, 720, '#fff', 54); const fl = FLAG(S, 'za', 1110, 720, 34);
  const n = small(S, 'AN ILLUSTRATION, NOT A REAL PERSON', 1400, 820); return { ph, f, c, fl, n };
}, (s, lt, t) => { L5.pop(s.ph, lt, .1, { bob: 1 }); s.f.set(t, { pose: 'wave', expr: 'smile' }); s.c.set(lt, .4); L5.pop(s.fl, lt, .5, { bob: 2 }); s.n.set(lt, .9); });

cut(N('a blender for her mother', 22), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.07 }, stars: 30 }, (S, at, a) => {
  const m = mother(S.sub, { x: 1420, y: 1000, s: 1.25 }); const bl = blender(S.sub, { x: 900, y: 900, s: 1.0 }); const f = ayanda(S.sub, { x: 440, y: 1000, s: 1.25 }); const h = big(S, '♥', { x: 1420, y: 360, size: 120, color: PINK });
  return { m, bl, f, h, k: at('mother') };
}, (s, lt, t) => { L5.pop(s.bl, lt, 0, { bob: 4 }); s.bl.tick(t); s.f.set(t, { pose: 'present', expr: 'smile' }); s.m.set(t, { pose: lt > s.k ? 'cheer' : 'stand', expr: 'happy' }); s.h.set(lt, s.k); });

cut(N('it costs 620 rand', 24.5), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const bl = blender(S.sub, { x: 700, y: 960, s: 1.35 }); const pt = L5.priceTag(S.sub, { x: 1280, y: 300, s: 1.6, text: 'R620', col: YEL }); return { bl, pt };
}, (s, lt, t) => { L5.pop(s.bl, lt, 0, { bob: 3 }); s.bl.tick(t); L5.pop(s.pt, lt, .2, { bob: 4, sway: 4 }); s.pt.tick(t); });

cut(N('she gets to the checkout', 26.5), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.08, y0: 0, y1: -40 }, stars: 40 }, (S, at, a) => {
  const ph = cartPhone(S.sub, { x: 960, y: 560, s: 1.05, rows: [['BLENDER', 'R620'], ['DELIVERY', 'R75', RED, '#ffe1e6']], total: 'R695', cart: 620 });
  const st = L5.stamp(S.ui, 'R75', { x: 1460, y: 520, size: 130, col: RED, rot: -8, bg: 'rgba(20,10,40,.5)' }); const p = photo(S, 'phone', { x: 400, y: 400, w: 440, h: 330, rot: -3 }); return { ph, st, p, k: at('75 rand or') };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.st.set(lt, s.k - 1.2); s.p.set(lt, .2); }, { in: 'zoom' });

cut(N('add 130 rand more', 32.5), 'navy', { ground: 'city', cam: { z0: 1.2, z1: 1.3, y0: 80, y1: 60 }, stars: 40 }, (S, at, a) => {
  const pr = L5.progress(S.sub, { x: 960, y: 560, s: 1, w: 1400, max: 900, line: 750 }); const b = big(S, '+R130 = FREE', { x: 960, y: 300, size: 120, color: GREEN }); return { pr, b };
}, (s, lt) => { L5.pop(s.pr, lt, 0, { bob: 2 }); s.pr.set(620 + 130 * E.ioC(clamp((lt - .8) / 1.6))); s.b.set(lt, .3); });

cut(N('so what should she do', 36), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const f = ayanda(S.sub, { x: 960, y: 1000, s: 1.45 }); const c1 = chip(S, 'PAY R75?', 520, 420, RED, 70); const c2 = chip(S, 'ADD SOMETHING?', 1420, 420, GREEN, 70);
  return { f, c1, c2, k1: at('pay the'), k2: at('or find') };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'focus', look: Math.sin(lt * 1.5) }); s.c1.set(lt, s.k1 - .2); s.c2.set(lt, s.k2 - .2); });

cut(N('most of us pick the second', 41.5), 'purple', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ps = [0, 1, 2, 3, 4].map(i => person(S.sub, 20 + i, [PINK, CYAN, YEL, ORANGE, GREEN][i], { x: 360 + i * 300, y: 1000, s: .95 })); const ph = ps.map((p, i) => L5.phone(S.sub, { x: 0, y: 0, s: .22, glow: GREEN }));
  ps.forEach((p, i) => p.hold(1, ph[i])); const c = chip(S, 'WITHOUT EVEN THINKING', 960, 300, GOLD, 64); return { ps, c, k: at('without') };
}, (s, lt, t) => { s.ps.forEach((p, i) => p.set(t + i, { pose: 'phone', expr: 'smile' })); s.c.set(lt, s.k - .3); });

cut(N('and thats exactly the choice', 45.5), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 50 }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 900, s: 1.0, w: 1300, col: GOLD }); const ch = L5.coin(S.sub, { x: 0, y: 0, r: 110, label: 'R75' }); ss.left.appendChild(ch); L5.T(ch, 0, -110, 0, 1);
  const cv = cover(S.sub, { x: 0, y: 0, s: .5 }); ss.right.appendChild(cv); L5.T(cv, 0, -120, 0, .5); const b = big(S, 'THE CHOICE', { x: 960, y: 260, size: 120 }); return { ss, b };
}, (s, lt) => { L5.pop(s.ss, lt, 0, { bob: 1 }); s.ss.tilt(Math.sin(lt * 1.6) * .8); s.b.set(lt, .2); });

cut(N('by the end youll know', 49.5), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const t = tills4(S, { x: 960, y: 760, s: .55, gap: 420 }); const b = big(S, '4 TILLS', { x: 960, y: 220, size: 120, color: GOLD }); return { t, b, k: at('four ways') };
}, (s, lt) => { s.t.set(lt, [s.k, s.k + .25, s.k + .5, s.k + .75]); s.b.set(lt, s.k - .2); });

cut(N('why delivery costs what it does', 53.5), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.06, x0: -40, x1: 40 }, stars: 30 }, (S, at, a) => {
  const v = L5.van(S.sub, { x: 0, y: 960, s: 1.0 }); const c = chip(S, 'WHY DELIVERY COSTS WHAT IT DOES', 960, 260, '#fff', 54); return { v, c };
}, (s, lt, t) => { s.v.tick(t, 1); L5.T(s.v, lerp(300, 1500, clamp(lt / 4)), 960, 0, 1); s.c.set(lt, .2); });

cut(N('and four simple checks', 56), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const items = ['ADD-ON TEST', 'DELIVERY BOX', 'MEMBERSHIP MATHS', 'SALE PRICE']; const cs = items.map((t, i) => L5.tag(S.ui, '✓ ' + t, { x: 960, y: 330 + i * 130, size: 58, bg: '#fff' }));
  const ph = items.map((t, i) => L5.tag(S.ui, '☐ ' + t, { x: 960, y: 330 + i * 130, size: 58, bg: 'rgba(255,255,255,.25)' })); return { cs, ph };
}, (s, lt) => { s.ph.forEach((c, i) => c.set(lt, 0)); s.cs.forEach((c, i) => c.set(lt, .5 + i * .45)); });

cut(N('lets start from zero', 61.5), 'night', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 960, y: 480, r: 220, label: '0' }); const b = big(S, 'LET’S START FROM ZERO', { x: 960, y: 820, size: 110, color: GOLD }); cue(a, 'whoosh', .2); return { co, b };
}, (s, lt) => { L5.T(s.co, 960, 480 + Math.sin(lt * 2) * 10, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.4))); s.b.set(lt, .2); }, { chap: 1 });

// =====================================================================================================================
// CH1 (purple): Ayanda's sums
cut(N('lets do ayandas sums', 64), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'pen', { x: 1380, y: 470, w: 680, h: 460, rot: 2 }); const f = ayanda(S.sub, { x: 560, y: 1000, s: 1.35 }); const c = chip(S, 'AYANDA’S SUMS', 1380, 800, GOLD, 60); cue(a, 'whoosh', .18);
  return { p, f, c };
}, (s, lt, t) => { s.p.set(lt, .1); s.f.set(t, { pose: 'think', expr: 'focus' }); s.c.set(lt, .4); }, { chap: 1 });

cut(N('option one she pays the fee', 66.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const bl = blender(S.sub, { x: 420, y: 900, s: .9 }); const v = L5.van(S.sub, { x: 1000, y: 920, s: .6 }); const b = big(S, 'R620 + R75', { x: 1240, y: 340, size: 120 }); const b2 = big(S, '= R695', { x: 1240, y: 500, size: 140, color: GOLD });
  const c = chip(S, 'OPTION 1: PAY THE FEE', 760, 170, '#fff', 50); return { bl, v, b, b2, c, k: at('695') };
}, (s, lt, t) => { L5.pop(s.bl, lt, 0); s.bl.tick(t); L5.pop(s.v, lt, .2, { bob: 1 }); s.v.tick(t); s.c.set(lt, 0); s.b.set(lt, .3); s.b2.set(lt, s.k - .2); });

cut(N('option two she scrolls', 72.2), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const ph = L5.phone(S.sub, { x: 700, y: 560, s: 1.0, w: 420, h: 760, glow: LILAC, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#f6f8ff' }, g); const items = []; for (let i = 0; i < 8; i++) { const it = sv('g', {}, g); sv('rect', { x: 20 + (i % 2) * 200, y: 30 + Math.floor(i / 2) * 230, width: 180, height: 210, rx: 18, fill: ['#ffe1e6', '#e1f5ff', '#efe1ff', '#fff3cf'][i % 4] }, it); sv('rect', { x: 60 + (i % 2) * 200, y: 60 + Math.floor(i / 2) * 230, width: 100, height: 110, rx: 14, fill: [PINK, CYAN, LILAC, YEL][i % 4], opacity: .7 }, it); items.push(it); } return t => items.forEach(it => it.setAttribute('transform', `translate(0,${(-((t * 90) % 460)).toFixed(1)})`)); } });
  const cv = cover(S.sub, { x: 1360, y: 560, s: 1.0 }); const pt = L5.priceTag(S.sub, { x: 1560, y: 300, s: 1.1, text: 'R140', col: LILAC }); return { ph, cv, pt, k: at('phone cover') };
}, (s, lt, t) => { L5.pop(s.ph, lt, 0, { bob: 2 }); s.ph.tick(lt); L5.pop(s.cv, lt, s.k - .3, { bob: 5, sway: 4 }); L5.pop(s.pt, lt, s.k, { bob: 4 }); s.pt.tick(t); });

cut(N('now her cart is 760', 77), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = cartPhone(S.sub, { x: 700, y: 560, s: 1.0, rows: [['BLENDER', 'R620'], ['PHONE COVER', 'R140'], ['DELIVERY', 'FREE', '#1a9a5a', '#dff8ea']], total: 'R760', cart: 760 });
  const st = L5.stamp(S.ui, 'OVER THE LINE', { x: 1360, y: 420, size: 90, col: GREEN, rot: -6, bg: 'rgba(10,40,40,.5)' }); const b = big(S, 'DELIVERY: FREE', { x: 1360, y: 640, size: 100, color: '#fff' }); cue(a + at('over'), 'ding', .12);
  return { ph, st, b, k1: at('over'), k2: at('free') };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.st.set(lt, s.k1); s.b.set(lt, s.k2 - .2); });

cut(N('but look at what happened', 82), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const l = L5.lens(S.sub, { x: 960, y: 520, s: 1.8, col: GOLD }); const b = big(S, 'LOOK AGAIN', { x: 960, y: 880, size: 110, color: GOLD }); return { l, b };
}, (s, lt) => { L5.pop(s.l, lt, 0, { bob: 6, sway: 6, x: 960 + Math.sin(lt * 1.5) * 120 }); s.b.set(lt, .3); });

cut(N('to avoid paying 75 rand', 84.5), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 960, s: .9, w: 1400, col: RED }); const ch = L5.coin(S.sub, { x: 0, y: 0, r: 110, label: 'R75' }); ss.left.appendChild(ch); L5.T(ch, 0, -110, 0, 1);
  const cs = [0, 1].map(i => L5.coin(S.sub, { x: 0, y: 0, r: 110, label: i ? 'R65' : 'R75', col: i ? RED : GOLD })); cs.forEach((c, i) => { ss.right.appendChild(c); L5.T(c, i ? 0 : 0, -110 - i * 140, 0, 1); });
  const c1 = chip(S, 'SAVED: R75', 400, 220, GOLD, 56); const c2 = chip(S, 'SPENT: R140', 1520, 220, RED, 56); return { ss, cs, c1, c2, k: at('she spent') };
}, (s, lt) => { L5.pop(s.ss, lt, 0, { bob: 1 }); s.ss.tilt(-E.ioC(clamp((lt - s.k) / .8)) * 1.2); s.c1.set(lt, .3); s.c2.set(lt, s.k); s.cs[1].setAttribute('opacity', lt > s.k ? 1 : 0); });

cut(N('shes paying 65 rand more', 87.5), 'ember', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'R760 − R695', { x: 960, y: 330, size: 120 }); const b2 = big(S, '= R65 MORE', { x: 960, y: 520, size: 170, color: RED }); const cv = cover(S.sub, { x: 960, y: 890, s: .55 }); cue(a + at('65'), 'stamp', .14);
  return { b, b2, cv, k: at('65') };
}, (s, lt) => { s.b.set(lt, .1); s.b2.set(lt, s.k - .1); L5.pop(s.cv, lt, .6, { bob: 4, sway: 5 }); });

cut(N('and she now owns a phone cover', 91.5), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const f = ayanda(S.sub, { x: 700, y: 1000, s: 1.4 }); const cv = cover(S.sub, { x: 0, y: 0, s: .3 }); f.hold(1, cv); const c = chip(S, 'DIDN’T PLAN TO BUY IT', 1360, 440, '#fff', 56); const q = big(S, '?', { x: 1360, y: 700, size: 220, color: GOLD });
  return { f, c, q, k: at('didnt') };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'worried' }); s.c.set(lt, s.k - .2); s.q.set(lt, s.k); });

cut(N('now if she needed that cover', 96.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cv = cover(S.sub, { x: 560, y: 600, s: 1.0 }); const st = L5.stamp(S.ui, 'GOOD DEAL', { x: 1320, y: 520, size: 110, col: GREEN, rot: -6, bg: 'rgba(10,40,40,.45)' }); const c = chip(S, 'IF SHE NEEDED IT ANYWAY', 1320, 760, '#fff', 50);
  return { cv, st, c, k: at('good deal') };
}, (s, lt) => { L5.pop(s.cv, lt, 0, { bob: 5, sway: 4 }); s.c.set(lt, .2); s.st.set(lt, s.k - .1); });

cut(N('but if she didnt', 101.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 40 }, (S, at, a) => {
  const pr = L5.progress(S.sub, { x: 960, y: 640, s: 1, w: 1400, max: 900, line: 750 }); const st = L5.stamp(S.ui, 'NOT FREE', { x: 960, y: 330, size: 150, col: RED, rot: -6, bg: 'rgba(40,10,20,.5)' }); cue(a + at('wasnt'), 'stamp', .16);
  return { pr, st, k: at('wasnt') };
}, (s, lt) => { L5.pop(s.pr, lt, 0); s.pr.set(760); s.st.set(lt, s.k); });

cut(N('she just paid for it', 105.4), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const w = L5.coin(S.sub, { x: 560, y: 560, r: 170, label: 'R75' }); const ar = big(S, '→', { x: 960, y: 560, size: 200 }); const cv = cover(S.sub, { x: 1360, y: 600, s: .8 }); const c = chip(S, 'PAID IN A DIFFERENT WAY', 960, 880, GOLD, 56);
  return { w, ar, cv, c };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 5 }); s.ar.set(lt, .4); L5.pop(s.cv, lt, .7, { bob: 4, sway: 3 }); s.c.set(lt, .9); });

cut(N('and thats the lesson of this', 108.5), 'night', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 120 }, (S, at, a) => {
  const pc = L5.parcel(S.sub, { x: 960, y: 760, s: 1.6, label: 'FREE?' }); const b = big(S, 'FREE DELIVERY IS NEVER A GIFT', { x: 960, y: 230, size: 96, color: GOLD }); cue(a + at('never'), 'impact', .14);
  return { pc, b, k: at('free delivery is') };
}, (s, lt, t) => { L5.pop(s.pc, lt, 0, { bob: 6 }); s.pc.tick(t); s.pc.open(clamp((lt - 1) / 1)); s.b.set(lt, s.k - .1); });

cut(N('somebody always pays for the trip', 114.5), 'navy', { ground: 'hills', cam: { z0: 1.0, z1: 1.08, x0: -60, x1: 60 }, stars: 30 }, (S, at, a) => {
  const sh = L5.shelf(S.sub, { x: 420, y: 960, s: .45, w: 900 }); const v = L5.van(S.sub, { x: 960, y: 960, s: .65 }); const ds = L5.doorstep(S.sub, { x: 1560, y: 1000, s: .55 }); const pc = L5.parcel(S.sub, { x: 0, y: 0, s: .5 });
  const l = L5.link(S.sub, 560, 560, 1500, 560, { col: GOLD, bend: -160 }); const c = chip(S, 'WAREHOUSE → YOUR DOOR', 960, 240, '#fff', 56); return { sh, v, ds, pc, l, c };
}, (s, lt, t) => { s.v.tick(t, 1); s.ds.tick(t); const u = clamp(lt / 4); L5.T(s.pc, lerp(420, 1560, u), 560 + Math.sin(u * Math.PI) * -200 + (u > .95 ? 380 : 0), 0, .5); s.c.set(lt, .3); });

cut(N('the only question is how', 119), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const pc = L5.parcel(S.sub, { x: 960, y: 760, s: 1.3 }); const q = ['HOW?', 'WHO PAYS?'].map((t, i) => chip(S, t, 560 + i * 800, 380, i ? GOLD : '#fff', 70)); return { pc, q, k: at('whether') };
}, (s, lt, t) => { L5.pop(s.pc, lt, 0, { bob: 5 }); s.pc.tick(t); s.q[0].set(lt, .2); s.q[1].set(lt, s.k - .2); });

cut(N('to see who pays', 123), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'tk', { x: 960, y: 470, from: 'up' }); const c = chip(S, 'HOW DOES IT MAKE MONEY?', 960, 820, GOLD, 60); return { lg, c };
}, (s, lt) => { s.lg.set(lt, 0); s.c.set(lt, .5); });

// =====================================================================================================================
// CH2 (navy / teal): four tills
cut(N('takealot started in 2011', 127.5), 'navy', { ground: 'mountains', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'chapmans', { x: 640, y: 500, w: 820, h: 520, rot: -2 }); const b = big(S, '2011', { x: 1420, y: 400, size: 200, color: GOLD }); const c = chip(S, 'CAPE TOWN', 1420, 620, '#fff', 60); const fl = FLAG(S, 'za', 1220, 620, 36); cue(a, 'whoosh', .18);
  return { p, b, c, fl, k: at('cape') };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .3); s.c.set(lt, s.k - .2); L5.pop(s.fl, lt, s.k - .2, { bob: 2 }); }, { chap: 1 });

cut(N('today it belongs to naspers', 131.5), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const tw = L5.tower(S.sub, { x: 560, y: 980, s: .9, col: '#5a24a8' }); const lg = logo(S, 'nas', { x: 1300, y: 460, from: 'right' }); const c = chip(S, 'OWNER', 1300, 720, GOLD, 56); return { tw, lg, c };
}, (s, lt) => { L5.pop(s.tw, lt, 0, { bob: 1 }); s.lg.set(lt, .1); s.c.set(lt, .5); });

cut(N('and for most of its life', 135.5), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [0.1, .3, .25, .5, .45, .7, .8, .95], { x: 360, y: 800, w: 1200, h: 460, col: CYAN }); const b = big(S, 'NO PROFIT', { x: 1300, y: 280, size: 120, color: RED });
  const c = chip(S, 'GREW AND GREW', 640, 240, '#fff', 54); return { ch, b, c, k1: at('profit'), k2: at('grew') };
}, (s, lt) => { s.ch.draw(E.ioC(clamp(lt / 3))); s.b.set(lt, s.k1 - .2); s.c.set(lt, s.k2 - .2); });

cut(N('but it spent more than it earned', 141.5), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 920, s: 1.0, w: 1300, col: RED }); const out = [0, 1, 2].map(i => L5.coin(S.sub, { x: 0, y: 0, r: 80, col: RED, label: '−' })); out.forEach((c, i) => { ss.right.appendChild(c); L5.T(c, (i - 1) * 90, -90 - (i % 2) * 90, 0, 1); });
  const inn = L5.coin(S.sub, { x: 0, y: 0, r: 80, col: GREEN, label: '+' }); ss.left.appendChild(inn); L5.T(inn, 0, -90, 0, 1); const c1 = chip(S, 'EARNED', 420, 330, GREEN, 56); const c2 = chip(S, 'SPENT', 1500, 330, RED, 56); return { ss, c1, c2 };
}, (s, lt) => { L5.pop(s.ss, lt, 0); s.ss.tilt(-E.ioC(clamp(lt / 1))); s.c1.set(lt, .2); s.c2.set(lt, .4); });

cut(N('that changed this year', 143.8), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 60 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [-.6, -.5, -.45, -.3, -.15, 0, .2, .45], { x: 360, y: 840, w: 1200, h: 520, col: GREEN, min: -.7, max: .5 }); const b = big(S, 'THIS YEAR', { x: 960, y: 230, size: 110, color: GOLD }); return { ch, b };
}, (s, lt) => { s.ch.draw(E.ioC(clamp(lt / 2))); s.b.set(lt, .2); });

cut(N('in the six months to september', 145.8), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const d = docImg(S, 'doc_naspers_cover.png', { x: 600, y: 540, w: 520, h: 740, rot: -3, credit: 'Naspers HY2027 interim results, cover' }); const lg = logo(S, 'tkg', { x: 1360, y: 360, from: 'right' });
  const b = big(S, 'R9 BILLION+', { x: 1360, y: 620, size: 140, color: GOLD }); const c = chip(S, 'IN SIX MONTHS', 1360, 780, '#fff', 50); cue(a + at('9'), 'coin', .12); return { d, lg, b, c, k: at('more than 9') };
}, (s, lt) => { s.d.set(lt, 0); s.lg.set(lt, .2); s.b.set(lt, s.k); s.c.set(lt, s.k + .3); });

cut(N('thats about sixteen percent more', 152), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const d = docImg(S, 'doc_naspers_takealot.png', { x: 960, y: 420, w: 1260, h: 400, rot: -1 }); const b = big(S, '+16% IN RAND', { x: 960, y: 800, size: 130, color: GREEN });
  const c = small(S, 'BRACKETS = GROWTH IN LOCAL CURRENCY', 960, 920); return { d, b, c };
}, (s, lt) => { s.d.set(lt, 0); s.b.set(lt, .4); s.c.set(lt, .8); });

cut(N('and its chief executive', 156), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ch = L5.chair(S.sub, { x: 560, y: 960, s: 1.1, name: 'F. ZIETSMAN · CEO' }); const r = rec(S, { x: 1260, y: 480, w: 940, source: 'ITWeb', date: '27 Nov 2026', quote: 'Achieving our first profitable half-year is an important milestone for Takealot Group.', hl: ['first profitable half-year'] });
  return { ch, r, k: at('first') };
}, (s, lt) => { L5.pop(s.ch, lt, 0, { bob: 1 }); s.r.set(lt, .3, { hlAt: [s.k] }); });

cut(N('so where does that money come from', 163), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const cs = [0, 1, 2, 3, 4, 5].map(i => L5.coin(S.sub, { x: 0, y: 0, r: 70 })); const q = big(S, 'WHERE FROM?', { x: 960, y: 280, size: 120, color: GOLD }); return { cs, q };
}, (s, lt) => { s.cs.forEach((c, i) => { const ang = lt * .8 + i / 6 * Math.PI * 2; L5.T(c, 960 + Math.cos(ang) * 420, 680 + Math.sin(ang) * 160, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2 + i))); }); s.q.set(lt, .2); });

cut(N('think of four tills', 166), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const t = tills4(S, { x: 960, y: 820, s: .62, gap: 440 }); const b = big(S, 'FOUR TILLS', { x: 960, y: 220, size: 130, color: GOLD }); return { t, b, k: at('tills') };
}, (s, lt) => { s.t.set(lt, [.2, .45, .7, .95]); s.b.set(lt, s.k - .2); });

cut(N('till one its own stock', 168.5), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const t = L5.till(S.sub, { x: 1440, y: 900, s: .8, col: ORANGE, screen: '1' }); const sh = L5.shelf(S.sub, { x: 640, y: 960, s: .7, w: 1000 }); const c = chip(S, 'TILL 1: ITS OWN STOCK', 960, 200, ORANGE, 60); cue(a, 'tick', .14);
  return { t, sh, c };
}, (s, lt) => { L5.pop(s.t, lt, 0, { bob: 2 }); s.t.open(clamp((lt - .5) / .6)); L5.pop(s.sh, lt, .2, { bob: 0 }); s.c.set(lt, 0); });

cut(N('takealot buys products in bulk', 170.5), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0, x0: 60, x1: -60 }, stars: 30 }, (S, at, a) => {
  const tr = L5.truck(S.sub, { x: 0, y: 960, s: .8, col: ORANGE }); const sh = L5.shelf(S.sub, { x: 1300, y: 960, s: .55, w: 1000 }); const c = chip(S, 'BOUGHT IN BULK', 600, 240, '#fff', 56); const c2 = chip(S, 'STORED IN ITS WAREHOUSES', 1300, 240, '#fff', 50);
  return { tr, sh, c, c2, k: at('stores') };
}, (s, lt, t) => { s.tr.tick(t, clamp(1 - lt / 2.5)); L5.T(s.tr, lerp(-200, 520, E.outC(clamp(lt / 2.5))), 960, 0, .8); s.sh.set(clamp((lt - 1) / 2)); s.c.set(lt, .1); s.c2.set(lt, s.k - .2); });

cut(N('and sells them to you', 175), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 40 }, (S, at, a) => {
  const k = kettle(S.sub, { x: 560, y: 880, s: 1.0 }); const t1 = L5.priceTag(S.sub, { x: 1160, y: 330, s: 1.2, text: 'PAID', col: '#c9cbe8' }); const t2 = L5.priceTag(S.sub, { x: 1520, y: 330, s: 1.2, text: 'SELLS', col: GOLD });
  const b = big(S, 'THE GAP = MARGIN', { x: 1340, y: 820, size: 96, color: GOLD }); return { k, t1, t2, b, kk: at('gap') };
}, (s, lt, t) => { L5.pop(s.k, lt, 0, { bob: 3 }); s.k.tick(t); L5.pop(s.t1, lt, .3, { bob: 3, sway: 3 }); s.t1.tick(t); L5.pop(s.t2, lt, .6, { bob: 3, sway: 3 }); s.t2.tick(t + 1); s.b.set(lt, s.kk - .2); });

cut(N('till two other peoples stock', 180.5), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const t = L5.till(S.sub, { x: 1560, y: 960, s: .75, col: PINK, screen: '2' }); const sh = shopGrid(S.sub, { x0: 200, y0: 500, cols: 5, rows: 3, dx: 200, dy: 200, s: .3 }); const c = chip(S, 'TILL 2: OTHER PEOPLE’S STOCK', 960, 200, PINK, 56); cue(a, 'tick', .14);
  return { t, sh, c };
}, (s, lt) => { L5.pop(s.t, lt, 0, { bob: 2 }); s.t.open(clamp((lt - .5) / .6)); s.sh.forEach((g, i) => L5.pop(g, lt, .1 + i * .05, { bob: 2, s: .3 })); s.c.set(lt, 0); });

cut(N('more than 25000 small', 183), 'magenta', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const sh = shopGrid(S.sub, { x0: 170, y0: 520, cols: 10, rows: 3, dx: 170, dy: 190, s: .24 }); const b = big(S, '25 000+', { x: 960, y: 260, size: 180, color: GOLD }); const c = chip(S, 'SMALL BUSINESSES SELL ON THE MARKETPLACE', 960, 1000, '#fff', 42);
  return { sh, b, c };
}, (s, lt) => { s.sh.forEach((g, i) => L5.pop(g, lt, i * .03, { bob: 2, s: .24 })); s.b.set(lt, .2); s.c.set(lt, .8); });

cut(N('takealot doesnt own their products', 187), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const sp = L5.shop(S.sub, { x: 560, y: 960, s: 1.0, col: PINK, sign: 'SELLER' }); const pcs = [0, 1, 2].map(i => L5.parcel(S.sub, { x: 0, y: 0, s: .5 })); const st = L5.stamp(S.ui, 'FEES', { x: 1380, y: 520, size: 150, col: GOLD, rot: -6, bg: 'rgba(40,10,40,.45)' });
  const c = chip(S, 'NOT TAKEALOT’S GOODS', 560, 260, '#fff', 50); return { sp, pcs, st, c, k: at('charges') };
}, (s, lt, t) => { L5.pop(s.sp, lt, 0, { bob: 1 }); s.pcs.forEach((p, i) => { L5.T(p, 860 + i * 110, 900 - i * 10 + Math.sin(t * 2 + i) * 4, 0, .5); p.tick(t + i); }); s.c.set(lt, .2); s.st.set(lt, Math.min(1, s.k - .1)); });

cut(N('theres a fee on every item', 191.5), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cs = [0, 1, 2, 3].map(i => L5.coin(S.sub, { x: 0, y: 0, r: 60, col: PINK, label: 'FEE' })); const pcs = [0, 1, 2, 3].map(i => L5.parcel(S.sub, { x: 360 + i * 400, y: 900, s: .7 }));
  const c = chip(S, 'A FEE ON EVERY ITEM SOLD', 960, 260, '#fff', 56); return { cs, pcs, c };
}, (s, lt, t) => { s.pcs.forEach((p, i) => { L5.pop(p, lt, i * .25, { bob: 2, s: .7 }); p.tick(t + i); }); s.cs.forEach((c, i) => { const q = clamp((lt - .4 - i * .25) / .6); L5.T(c, 360 + i * 400, 700 - E.outB(q) * 220, q * 360, .9); c.setAttribute('opacity', q > 0 ? 1 : 0); }); s.c.set(lt, .1); });

cut(N('and if their goods sit', 195), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 40 }, (S, at, a) => {
  const sh = L5.shelf(S.sub, { x: 760, y: 960, s: .75, w: 1100 }); const r = rec(S, { x: 1360, y: 360, w: 860, source: 'Takealot help centre · fee estimator', date: 'sellers', quote: 'Fulfilment Fees are charged per item shipped from a Takealot warehouse to customers.', hl: ['per item shipped'], rot: 1.5 });
  const c = chip(S, 'FEES TO STORE + SHIP', 760, 250, PINK, 50); return { sh, r, c, k: at('store') };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 0 }); s.r.set(lt, .4, { hlAt: [s.k + .3] }); s.c.set(lt, s.k - .2); });

cut(N('in april this year', 201), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 1100, y: 420, w: 1200, source: 'Takealot help centre', date: 'effective 1 April 2026', quote: 'Fulfilment fees will increase by 7% across size and weight bands.', hl: ['increase by 7%'] });
  const b = big(S, '+7%', { x: 400, y: 820, size: 200, color: RED }); const v = L5.van(S.sub, { x: 1300, y: 1000, s: .45 }); return { r, b, v, k: at('seven') };
}, (s, lt, t) => { s.r.set(lt, 0, { hlAt: [s.k] }); s.b.set(lt, Math.min(.8, s.k - .1)); L5.pop(s.v, lt, .3, { bob: 1 }); s.v.tick(t); });

cut(N('and heres the part to remember', 207), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const cs = [0, 1, 2].map(i => L5.coin(S.sub, { x: 0, y: 0, r: 70, col: PINK, label: 'FEE' })); const pt = L5.priceTag(S.sub, { x: 1300, y: 330, s: 1.7, text: 'PRICE', col: GOLD });
  const b = big(S, 'IT’S IN THE PRICE', { x: 960, y: 880, size: 110, color: GOLD }); return { cs, pt, b, k: at('covered') };
}, (s, lt, t) => { L5.pop(s.pt, lt, 0, { bob: 4, sway: 4 }); s.pt.tick(t); s.cs.forEach((c, i) => { const q = E.ioC(clamp((lt - .3 - i * .35) / 1)); L5.T(c, lerp(360, 980 + i * 90, q), lerp(560 + i * 90, 820, q), 0, 1 - q * .2); }); s.b.set(lt, Math.min(2.2, s.k - .2)); });

cut(N('till three you for delivery', 213), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const t = L5.till(S.sub, { x: 1500, y: 900, s: .75, col: CYAN, screen: '3' }); const v = L5.van(S.sub, { x: 640, y: 960, s: .8 }); const c = chip(S, 'TILL 3: YOU, FOR DELIVERY', 960, 200, CYAN, 56); const c2 = chip(S, 'R75 FEE', 640, 470, RED, 56); cue(a, 'tick', .14);
  return { t, v, c, c2, k: at('fee') };
}, (s, lt, tt) => { L5.pop(s.t, lt, 0, { bob: 2 }); s.t.open(clamp((lt - .5) / .6)); s.v.tick(tt, .6); s.c.set(lt, 0); s.c2.set(lt, s.k - .2); });

cut(N('the faster delivery options', 218), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cl = clockB(S.sub, { x: 560, y: 540, s: 1.2 }); const c1 = chip(S, 'FASTER DELIVERY', 1320, 400, '#fff', 56); const m = member(S.sub, { x: 1320, y: 720, s: .8, label: 'MEMBERSHIP', price: 'PAID MONTHLY' });
  return { cl, c1, m, k: at('membership') };
}, (s, lt, t) => { L5.pop(s.cl, lt, 0, { bob: 4 }); s.cl.tick(t); s.c1.set(lt, .2); L5.pop(s.m, lt, s.k - .3, { bob: 4, sway: 2 }); });

cut(N('in those same six months', 222.5), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const d = docImg(S, 'doc_naspers_more.png', { x: 960, y: 420, w: 1140, h: 430, rot: -1 }); const b = big(S, 'MEMBERSHIP MONEY +66%', { x: 960, y: 820, size: 110, color: GREEN }); cue(a + at('sixtysix'), 'ding', .12);
  return { d, b, k: at('grew') };
}, (s, lt) => { s.d.set(lt, 0); s.b.set(lt, s.k); });

cut(N('till four advertising', 227), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const t = L5.till(S.sub, { x: 1500, y: 960, s: .75, col: YEL, screen: '4' }); const ph = L5.phone(S.sub, { x: 640, y: 600, s: .82, w: 420, h: 760, glow: YEL, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#f6f8ff' }, g); sv('rect', { x: 24, y: 30, width: W - 48, height: 70, rx: 35, fill: '#e1e6ff' }, g); L5.txt(g, 'SEARCH: KETTLE', { x: W / 2, y: 78, 'font-size': 32, fill: '#3a3550' });
    const rows = []; for (let i = 0; i < 4; i++) { const r = sv('g', {}, g); sv('rect', { x: 24, y: 130 + i * 150, width: W - 48, height: 130, rx: 18, fill: i === 0 ? '#fff3cf' : '#eef1ff' }, r); sv('rect', { x: 44, y: 150 + i * 150, width: 90, height: 90, rx: 14, fill: [YEL, CYAN, PINK, LILAC][i] }, r); if (i === 0) L5.txt(r, 'SPONSORED', { x: 270, y: 205, 'font-size': 30, fill: '#b07a00' }); rows.push(r); } return null; } });
  const c = chip(S, 'TILL 4: ADVERTISING', 1300, 260, YEL, 56); cue(a, 'tick', .14); return { t, ph, c };
}, (s, lt) => { L5.pop(s.t, lt, 0, { bob: 2 }); s.t.open(clamp((lt - .5) / .6)); L5.pop(s.ph, lt, .2, { bob: 3 }); s.c.set(lt, 0); });

cut(N('naspers calls this retail media', 232), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 1080, y: 480, w: 1200, source: 'Naspers interim results', date: 'six months to 30 Sep 2026', quote: 'Retail media is an emerging monetisation stream.', hl: ['emerging'] }); const lg = logo(S, 'nas', { x: 400, y: 840, w: 320, h: 192, from: 'left' });
  const c = chip(S, 'STILL SMALL AND NEW', 1080, 820, '#fff', 50); return { r, lg, c, k: at('small') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k - .6] }); s.lg.set(lt, .3); s.c.set(lt, s.k - .2); });

cut(N('so when delivery is free', 237.8), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const pc = L5.parcel(S.sub, { x: 960, y: 560, s: 1.1, label: 'FREE' }); const items = [['PRICES', ORANGE], ['SELLERS’ FEES', PINK], ['MEMBERSHIP', CYAN], ['MINIMUM ORDER', YEL]];
  const ph = items.map((it, i) => L5.tag(S.ui, it[0], { x: 300 + i * 440, y: 880, size: 46, bg: 'rgba(255,255,255,.22)' })); const cs = items.map((it, i) => L5.tag(S.ui, it[0], { x: 300 + i * 440, y: 880, size: 46, bg: it[1] }));
  const b = big(S, 'THE COST DOESN’T VANISH', { x: 960, y: 220, size: 90, color: '#fff' }); return { pc, ph, cs, b, ks: [at('prices'), at('sellers'), at('membership'), at('minimum')] };
}, (s, lt, t) => { L5.pop(s.pc, lt, 0, { bob: 5 }); s.pc.tick(t); s.pc.open(clamp((lt - 1) / .8)); s.b.set(lt, .3); s.ph.forEach(c => c.set(lt, 0)); s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .15)); });

// =====================================================================================================================
// CH3 (sunset / ember): why delivery costs so much
cut(N('but why is delivery so expensive', 248.5), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const v = L5.van(S.sub, { x: 900, y: 960, s: 1.1 }); const q = big(S, 'WHY SO EXPENSIVE?', { x: 960, y: 240, size: 120, color: GOLD }); cue(a, 'whoosh', .18); return { v, q };
}, (s, lt, t) => { L5.pop(s.v, lt, 0, { bob: 1 }); s.v.tick(t, .4); s.q.set(lt, .3); }, { chap: 1 });

cut(N('because the most costly part', 253.5), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'bird', { x: 640, y: 500, w: 820, h: 540, rot: -2, credit: 'A highway from above. Photo: David Kristianto / Unsplash' }); const b = big(S, 'THE LAST FEW KM', { x: 1420, y: 360, size: 110, color: GOLD }); const ds = L5.doorstep(S.sub, { x: 1420, y: 990, s: .42 });
  return { p, b, ds, k: at('last') };
}, (s, lt, t) => { s.p.set(lt, 0); s.b.set(lt, s.k - .2); L5.pop(s.ds, lt, .4, { bob: 1 }); s.ds.tick(t); });

cut(N('getting one parcel from a warehouse', 259.5), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.06, x0: -40, x1: 40 }, stars: 40 }, (S, at, a) => {
  const sh = L5.shelf(S.sub, { x: 300, y: 960, s: .38, w: 900 }); const ds = L5.doorstep(S.sub, { x: 1640, y: 1000, s: .5 }); const pc = L5.parcel(S.sub, { x: 0, y: 0, s: .55 });
  const c = chip(S, 'ONE PARCEL, ONE DOOR', 960, 230, '#fff', 56); return { sh, ds, pc, c };
}, (s, lt, t) => { s.ds.tick(t); const u = E.ioC(clamp(lt / 4)); L5.T(s.pc, lerp(300, 1640, u), 960 - 260 - Math.sin(u * Math.PI) * 220 + (u > .98 ? 220 : 0), u * 360 * (u < .98), .55); s.c.set(lt, .2); });

cut(N('takes a driver a van', 262.5), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const items = ['DRIVER', 'VAN', 'FUEL', 'TIME']; const dr = driver(S.sub, { x: 330, y: 1000, s: 1.05 }); const v = L5.van(S.sub, { x: 860, y: 1000, s: .55 }); const pu = L5.pump(S.sub, { x: 1320, y: 1000, s: .55 }); const cl = clockB(S.sub, { x: 1680, y: 700, s: .7 });
  const ks = [at('driver'), at('van'), at('fuel'), at('time')]; const ph = items.map((t, i) => L5.tag(S.ui, t, { x: [330, 860, 1320, 1680][i], y: 300, size: 50, bg: 'rgba(255,255,255,.22)' })); const cs = items.map((t, i) => L5.tag(S.ui, t, { x: [330, 860, 1320, 1680][i], y: 300, size: 50, bg: GOLD }));
  return { dr, v, pu, cl, ph, cs, ks };
}, (s, lt, t) => { s.dr.set(t, { pose: 'wave', expr: 'smile' }); s.v.tick(t); s.pu.tick(t); s.pu.set(lt * 120); s.cl.tick(t); s.ph.forEach(c => c.set(lt, 0)); s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .15)); });

cut(N('and in its results naspers', 265.5), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const d = docImg(S, 'doc_naspers_takealot.png', { x: 1060, y: 420, w: 1260, h: 400, rot: 1 }); const pu = L5.pump(S.sub, { x: 300, y: 1010, s: .55 }); const c = chip(S, '“A FUEL COST HEADWIND”', 1100, 800, GOLD, 56); return { d, pu, c, k: at('fuel cost') };
}, (s, lt, t) => { s.d.set(lt, 0); L5.pop(s.pu, lt, .2, { bob: 1 }); s.pu.tick(t); s.pu.set(lt * 90); s.c.set(lt, s.k - .2); });

cut(N('in plain words fuel got', 271.5), 'ember', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const pu = L5.pump(S.sub, { x: 600, y: 1000, s: 1.0 }); const b = big(S, 'FUEL ↑', { x: 1320, y: 400, size: 180, color: RED }); const c = chip(S, 'TAKEALOT CARRIED IT', 1320, 640, '#fff', 54); return { pu, b, c, k: at('carry') };
}, (s, lt, t) => { L5.pop(s.pu, lt, 0, { bob: 1 }); s.pu.tick(t); s.pu.set(200 + lt * 160); s.b.set(lt, .3); s.c.set(lt, s.k - .3); });

cut(N('now a driver costs about the same', 276), 'navy', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const dr = driver(S.sub, { x: 960, y: 1000, s: 1.3 }); const c1 = charger(S.sub, { x: 420, y: 860, s: 1.1 }); const k = kettle(S.sub, { x: 1520, y: 900, s: .9 }); const t1 = chip(S, 'R100 CHARGER', 420, 360, '#fff', 50); const t2 = chip(S, 'R1 000 KETTLE', 1520, 360, '#fff', 50);
  const b = big(S, 'SAME TRIP', { x: 960, y: 220, size: 100, color: GOLD }); return { dr, c1, k, t1, t2, b, k1: at('100'), k2: at('kettle') };
}, (s, lt, t) => { s.dr.set(t, { pose: 'shrug', expr: 'neutral' }); L5.pop(s.c1, lt, s.k1 - .3, { bob: 3 }); L5.pop(s.k, lt, s.k2 - .6, { bob: 3 }); s.k.tick(t); s.t1.set(lt, s.k1 - .2); s.t2.set(lt, s.k2 - .4); s.b.set(lt, .2); });

cut(N('so for takealot a bigger basket', 285), 'teal', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const v = L5.van(S.sub, { x: 760, y: 980, s: 1.0 }); const pcs = [0, 1, 2, 3, 4, 5].map(i => L5.parcel(S.sub, { x: 1350 + (i % 3) * 170, y: 1000 - Math.floor(i / 3) * 170, s: .55 })); const b = big(S, 'BIGGER BASKET = BETTER TRIP', { x: 960, y: 240, size: 90, color: GOLD });
  return { v, pcs, b };
}, (s, lt, t) => { L5.pop(s.v, lt, 0, { bob: 1 }); s.v.tick(t); s.v.door(clamp((lt - .3) / .8)); s.pcs.forEach((p, i) => { L5.pop(p, lt, .5 + i * .2, { bob: 2, s: .55 }); }); s.b.set(lt, .4); });

cut(N('thats what the minimum order does', 289), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 40 }, (S, at, a) => {
  const pr = L5.progress(S.sub, { x: 960, y: 620, s: 1, w: 1400, max: 900, line: 750, lineLabel: 'THE MINIMUM' }); const c = chip(S, 'NUDGES EVERY ORDER UP', 960, 300, GOLD, 60); return { pr, c, k: at('nudges') };
}, (s, lt) => { L5.pop(s.pr, lt, 0); s.pr.set(300 + 460 * E.ioC(clamp((lt - .5) / 3))); s.c.set(lt, s.k - .3); });

cut(N('and the line keeps moving up', 296.5), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const st = steps(S, [['2011', 250, CYAN], ['2024', 650, ORANGE], ['2026', 750, RED]], { x: 560, gap: 400, base: 900, max: 800, hmax: 560 }); const c = chip(S, 'FREE-DELIVERY MINIMUM', 1480, 250, '#fff', 46); cue(a, 'swoosh_up', .12);
  return { st, c, ks: [at('2011'), at('650'), at('750')] };
}, (s, lt) => { s.st.set(lt, [Math.min(.3, s.ks[0] - .3), s.ks[1] - .3, s.ks[2] - .3]); s.c.set(lt, .2); });

cut(N('according to mybroadband', 304), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 1060, y: 440, w: 1260, source: 'MyBroadband', date: '1 Sep 2026', quote: 'Takealot increases minimum order size for free delivery and changes checkout defaults', hl: ['minimum order size for free delivery'] });
  const st = steps(S, [['2011', 250, CYAN], ['2024', 650, ORANGE], ['2026', 750, RED]], { x: 1220, gap: 200, base: 930, max: 800, hmax: 200, w: 130 }); return { r, st };
}, (s, lt) => { s.r.set(lt, 0); s.st.set(lt, [0, 0, 0]); });

cut(N('in september this year', 306.5), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const pr = L5.progress(S.sub, { x: 960, y: 640, s: 1, w: 1400, max: 900, line: 750 }); const b = big(S, 'R650 → R750', { x: 960, y: 300, size: 150, color: GOLD }); const lg = logo(S, 'tk', { x: 300, y: 860, w: 220, h: 220, from: 'left' });
  return { pr, b, lg, k: at('750') };
}, (s, lt) => { L5.pop(s.pr, lt, 0); s.pr.set(650); s.b.set(lt, .3); s.lg.set(lt, .5); });

cut(N('three times higher', 311.5), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cs = [0, 1, 2].map(i => L5.coin(S.sub, { x: 560 + i * 400, y: 560, r: 160, label: 'R250' })); const b = big(S, '×3 SINCE 2011', { x: 960, y: 880, size: 130, color: GOLD }); return { cs, b };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, i * .25, { bob: 6 })); s.b.set(lt, .6); });

cut(N('there was a second change', 313.5), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 50 }, (S, at, a) => {
  const ph = cartPhone(S.sub, { x: 960, y: 560, s: 1.0, rows: [['BASKET', 'R1 298'], ['DELIVERY', '?']], cart: 1298 }); const c = chip(S, 'EASY TO MISS', 1480, 420, GOLD, 60); const l = L5.lens(S.sub, { x: 1080, y: 420, s: 1.0, col: GOLD }); return { ph, c, l, k: at('easy') };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.c.set(lt, s.k - .2); L5.pop(s.l, lt, s.k, { bob: 6, sway: 5 }); });

cut(N('mybroadband reported that', 317.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 1100, y: 480, w: 1200, source: 'MyBroadband', date: '1 Sep 2026', quote: 'It also selects premium delivery options at checkout by default.', hl: ['by default'] }); const cl = clockB(S.sub, { x: 330, y: 820, s: .9 });
  return { r, cl, k: at('default') };
}, (s, lt, t) => { s.r.set(lt, 0, { hlAt: [s.k] }); L5.pop(s.cl, lt, .2, { bob: 3 }); s.cl.tick(t); });

cut(N('in their test a basket of', 325), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const ph = cartPhone(S.sub, { x: 680, y: 560, s: 1.0, rows: [['BASKET', 'R1 298'], ['NEXT-DAY', '+R75', RED, '#ffe1e6'], ['STANDARD', 'FREE', '#1a9a5a', '#eef1ff']], total: 'R1 373', cart: 1298 });
  const o1 = optBox(S, { x: 1400, y: 420, label: 'NEXT-DAY  +R75', on: true, col: '#ffe1e6' }); const o2 = optBox(S, { x: 1400, y: 580, label: 'STANDARD  FREE', on: false, col: '#fff' }); const c = small(S, 'ALREADY TICKED FOR YOU', 1400, 720);
  return { ph, o1, o2, c, k: at('already') };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.o1.set(lt, .4); s.o2.set(lt, .8); s.c.set(lt, s.k - .2); });

cut(N('free delivery was still there', 334.5), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const o1 = optBox(S, { x: 960, y: 400, label: 'NEXT-DAY  +R75', on: false, col: 'rgba(255,255,255,.4)' }); const o2 = optBox(S, { x: 960, y: 580, label: 'STANDARD  FREE', on: true, col: '#dff8ea' });
  const f = ayanda(S.sub, { x: 360, y: 1000, s: 1.05 }); const c = chip(S, 'YOU HAVE TO CHOOSE IT', 1200, 800, GOLD, 56); return { o1, o2, f, c, k: at('choose') };
}, (s, lt, t) => { s.o1.set(lt, 0); s.o2.set(lt, .4); s.f.set(t, { pose: 'point', expr: 'smile' }); s.c.set(lt, s.k - .2); });

// =====================================================================================================================
// CH4 (magenta): rivals and the membership
cut(N('why squeeze harder now', 338), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'tk', { x: 960, y: 480, w: 300, h: 300 }); const b = big(S, 'NO LONGER ALONE', { x: 960, y: 820, size: 110, color: GOLD }); cue(a, 'whoosh', .18); return { lg, b, k: at('alone') };
}, (s, lt) => { s.lg.set(lt, 0); s.b.set(lt, s.k - .3); }, { chap: 1 });

cut(N('amazon opened its south african', 343), 'magenta', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'amz', { x: 640, y: 440, from: 'left' }); const b = big(S, 'MAY 2024', { x: 1360, y: 400, size: 150, color: '#fff' }); const c = chip(S, 'FREE DELIVERY FROM R500', 1360, 600, GOLD, 56); const fl = FLAG(S, 'za', 640, 720, 40);
  return { lg, b, c, fl, k: at('500') };
}, (s, lt) => { s.lg.set(lt, 0); s.b.set(lt, .4); s.c.set(lt, s.k - .3); L5.pop(s.fl, lt, .6, { bob: 2 }); });

cut(N('in june this year it launched prime', 351), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 1120, y: 460, w: 1160, source: 'TechCentral', date: '3 Jun 2026', quote: 'For R59/month, or R399/year, shoppers get free delivery, video and gaming.', hl: ['R59/month', 'R399/year'] }); const lg = logo(S, 'amz', { x: 330, y: 820, w: 320, h: 180, from: 'left' });
  return { r, lg, k1: at('59'), k2: at('399') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k1, s.k2] }); s.lg.set(lt, .3); });

cut(N('meanwhile overseas shopping apps', 359), 'magenta', { ground: 'waves', cam: { z0: 1.06, z1: 1.0, x0: 40, x1: -40 }, stars: 30 }, (S, at, a) => {
  const sh = L5.ship(S.sub, { x: 960, y: 820, s: .9 }); const g = L5.globe(S.sub, { x: 1480, y: 360, s: .45 }); const c = chip(S, 'CHEAP GOODS FROM OVERSEAS', 760, 240, '#fff', 54); return { sh, g, c };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 0 }); s.sh.tick(t); L5.pop(s.g, lt, .3, { bob: 3 }); s.g.tick && s.g.tick(t); s.c.set(lt, .3); });

cut(N('takealots answer is takealot more', 363.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const lg = logo(S, 'tk', { x: 560, y: 480, w: 300, h: 300, from: 'left' }); const m = member(S.sub, { x: 1340, y: 520, s: 1.1, label: 'MEMBERSHIP', price: 'PAID MONTHLY' }); const c = chip(S, 'TAKEALOTMORE', 1340, 820, '#fff', 52);
  return { lg, m, c };
}, (s, lt) => { s.lg.set(lt, 0); L5.pop(s.m, lt, .4, { bob: 5, sway: 3 }); s.c.set(lt, .8); });

cut(N('the standard plan is 39 rand', 367), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const m1 = member(S.sub, { x: 560, y: 520, s: 1.0, col: '#3a4fd0', label: 'STANDARD', price: 'R39 / MONTH' }); const m2 = member(S.sub, { x: 1360, y: 520, s: 1.0, col: '#c04ae0', label: 'PREMIUM', price: 'R99 / MONTH' });
  const c1 = chip(S, 'FREE STANDARD DELIVERY FROM R500', 560, 820, '#fff', 38); const c2 = chip(S, 'FREE FASTER DELIVERY TOO', 1360, 820, '#fff', 38); return { m1, m2, c1, c2, k1: at('500'), k2: at('premium') };
}, (s, lt) => { L5.pop(s.m1, lt, 0, { bob: 4 }); s.c1.set(lt, s.k1 - .5); s.m2.setAttribute('opacity', lt > s.k2 - .3 ? 1 : .25); L5.pop(s.m2, lt, s.k2 > 0 ? Math.min(.2, s.k2 - .3) : .2, { bob: 4 }); s.m2.setAttribute('opacity', lt > s.k2 - .3 ? 1 : .25); s.c2.set(lt, s.k2 + .6); });

cut(N('for takealot a membership is gold', 379), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 50 }, (S, at, a) => {
  const m = member(S.sub, { x: 760, y: 520, s: 1.1, col: '#c04ae0', label: 'MEMBERSHIP', price: 'EVERY MONTH' }); const cs = [0, 1, 2, 3, 4, 5].map(i => L5.coin(S.sub, { x: 0, y: 0, r: 46 })); const st = L5.stamp(S.ui, 'GOLD', { x: 1420, y: 360, size: 130, col: GOLD, rot: -6, bg: 'rgba(40,10,40,.45)' });
  const c = chip(S, 'SHOP OR NOT', 1420, 760, '#fff', 56); return { m, cs, st, c, k: at('gold'), k2: at('whether') };
}, (s, lt) => { L5.pop(s.m, lt, 0, { bob: 4 }); s.cs.forEach((c, i) => { const u = (lt * .6 + i / 6) % 1; L5.T(c, 1180 + Math.sin(u * 6.28) * 50, 960 - u * 420, 0, 1 - u * .5); c.setAttribute('opacity', (1 - u).toFixed(2)); }); s.st.set(lt, s.k - .1); s.c.set(lt, s.k2 - .2); });

cut(N('and naspers says it builds loyalty', 387.5), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const d = docImg(S, 'doc_naspers_more.png', { x: 1080, y: 420, w: 1140, h: 430, rot: 1 }); const f = ayanda(S.sub, { x: 300, y: 1000, s: .95 }); const c = chip(S, 'PAID ONCE → KEEP COMING BACK', 1100, 840, GOLD, 50); return { d, f, c, k: at('loyalty') };
}, (s, lt, t) => { s.d.set(lt, 0); s.f.set(t, { pose: 'phone', expr: 'smile' }); s.c.set(lt, s.k + .4); });

cut(N('so heres the picture', 394.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const t = tills4(S, { x: 960, y: 880, s: .58, gap: 440 }); const lg = logo(S, 'tkg', { x: 660, y: 250, w: 480, h: 150 }); const st = L5.stamp(S.ui, 'PROFIT', { x: 1300, y: 260, size: 100, col: GREEN, rot: -5, bg: 'rgba(10,40,30,.45)' });
  return { t, lg, st, k: at('profit') };
}, (s, lt) => { s.t.set(lt, [0, 0, 0, 0]); s.lg.set(lt, .1); s.st.set(lt, s.k - .1); });

cut(N('and the fee the minimum', 398.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const items = [['THE FEE', RED], ['THE MINIMUM', ORANGE], ['THE DEFAULT', CYAN], ['THE MEMBERSHIP', PINK]]; const ph = items.map((it, i) => L5.tag(S.ui, it[0], { x: 960, y: 290 + i * 150, size: 64, bg: 'rgba(255,255,255,.22)' }));
  const cs = items.map((it, i) => L5.tag(S.ui, it[0], { x: 960, y: 290 + i * 150, size: 64, bg: it[1] })); return { ph, cs, ks: [at('fee'), at('minimum'), at('default'), at('membership')] };
}, (s, lt) => { s.ph.forEach(c => c.set(lt, 0)); s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .15)); });

cut(N('none of that is wrong', 403.5), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const sp = L5.shop(S.sub, { x: 960, y: 980, s: 1.2, col: TEAL, sign: 'BUSINESS' }); const c = chip(S, 'IT’S A BUSINESS', 960, 260, '#fff', 64); return { sp, c };
}, (s, lt) => { L5.pop(s.sp, lt, 0, { bob: 1 }); s.c.set(lt, .4); });

cut(N('but it means the decisions', 407.5), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.14, y0: 0, y1: -80 }, stars: 70 }, (S, at, a) => {
  const ph = cartPhone(S.sub, { x: 960, y: 560, s: 1.05, rows: [['BLENDER', 'R620'], ['DELIVERY', 'R75', RED, '#ffe1e6']], total: 'R695', cart: 620 }); const c = chip(S, 'SLOW DOWN HERE', 1480, 780, GOLD, 56); return { ph, c, k: at('slowing') };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 2 }); s.c.set(lt, s.k - .3); });

// =====================================================================================================================
// CH5 (mint): what this means for you
cut(N('so what does this mean for you', 413.5), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const f = ayanda(S.sub, { x: 600, y: 1000, s: 1.35 }); const b = big(S, 'WHAT THIS MEANS FOR YOU', { x: 1240, y: 360, size: 90, color: GOLD }); const c = chip(S, '4 CHECKS', 1240, 560, '#fff', 70); cue(a, 'whoosh', .18);
  return { f, b, c, k: at('four') };
}, (s, lt, t) => { s.f.set(t, { pose: 'point', expr: 'smile' }); s.b.set(lt, .2); s.c.set(lt, s.k - .2); }, { chap: 1 });

cut(N('check one the addon test', 419.5), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = cartPhone(S.sub, { x: 640, y: 560, s: .95, rows: [['BLENDER', 'R620'], ['DELIVERY', 'R75', RED, '#ffe1e6']], cart: 620 }); const c = chip(S, 'CHECK 1: THE ADD-ON TEST', 1320, 260, GOLD, 52); const b = big(S, '“ADD R130”', { x: 1320, y: 500, size: 110, color: '#fff' });
  return { ph, c, b, k: at('130') };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 2 }); s.c.set(lt, 0); s.b.set(lt, s.k - .3); });

cut(N('would i buy this today', 426), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 40 }, (S, at, a) => {
  const cv = cover(S.sub, { x: 560, y: 600, s: .9 }); const q = big(S, 'WOULD I BUY THIS TODAY', { x: 1280, y: 380, size: 80, color: '#fff' }); const q2 = big(S, 'IF DELIVERY WERE FREE?', { x: 1280, y: 500, size: 80, color: GOLD });
  const y = chip(S, 'YES → ADD IT', 1080, 760, GREEN, 54); const n = chip(S, 'NO → PAY THE FEE', 1500, 760, RED, 54); return { cv, q, q2, y, n, ky: at('if yes'), kn: at('if no') };
}, (s, lt) => { L5.pop(s.cv, lt, 0, { bob: 4, sway: 4 }); s.q.set(lt, .1); s.q2.set(lt, .5); s.y.set(lt, s.ky - .2); s.n.set(lt, s.kn - .2); });

cut(N('75 rand is cheaper than 140', 433.5), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 920, s: 1.0, w: 1300, col: GREEN }); const c1 = L5.coin(S.sub, { x: 0, y: 0, r: 110, label: 'R75' }); ss.left.appendChild(c1); L5.T(c1, 0, -110, 0, 1); const cv = cover(S.sub, { x: 0, y: 0, s: .5 }); ss.right.appendChild(cv); L5.T(cv, 0, -130, 0, .5);
  const c2 = chip(S, 'R140 YOU DON’T NEED', 1420, 340, RED, 50); const c3 = chip(S, 'CHEAPER', 480, 340, GREEN, 56); return { ss, c2, c3 };
}, (s, lt) => { L5.pop(s.ss, lt, 0); s.ss.tilt(E.ioC(clamp(lt / 1.2)) * .9); s.c3.set(lt, .3); s.c2.set(lt, .7); });

cut(N('check two the delivery box', 440), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const c = chip(S, 'CHECK 2: THE DELIVERY BOX', 960, 220, GOLD, 56); const o1 = optBox(S, { x: 960, y: 480, label: 'NEXT-DAY  +R75', on: true, col: '#ffe1e6' }); const o2 = optBox(S, { x: 960, y: 640, label: 'STANDARD  FREE', on: false, col: '#fff' });
  const l = L5.lens(S.sub, { x: 1420, y: 520, s: 1.0, col: GOLD }); return { c, o1, o2, l };
}, (s, lt) => { s.c.set(lt, 0); s.o1.set(lt, .3); s.o2.set(lt, .6); L5.pop(s.l, lt, 1, { bob: 5, sway: 4 }); });

cut(N('if its a paid faster one', 446), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const o1 = optBox(S, { x: 760, y: 420, label: 'NEXT-DAY  +R75', on: false, col: 'rgba(255,255,255,.4)' }); const o2 = optBox(S, { x: 760, y: 580, label: 'STANDARD  FREE', on: true, col: '#dff8ea' });
  const p = photo(S, 'tap', { x: 1460, y: 480, w: 560, h: 420, rot: 2 }); const b = big(S, '+R75 BACK', { x: 960, y: 840, size: 130, color: GREEN }); cue(a + at('pocket'), 'coin', .12); return { o1, o2, p, b, k: at('back in') };
}, (s, lt) => { s.o1.set(lt, 0); s.o2.set(lt, .2); s.p.set(lt, .3); s.b.set(lt, s.k - .2); });

cut(N('check three the membership maths', 454.5), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const m = member(S.sub, { x: 640, y: 520, s: 1.0, col: '#3a4fd0', label: 'STANDARD', price: 'R39 / MONTH' }); const c = chip(S, 'CHECK 3: THE MEMBERSHIP MATHS', 960, 200, GOLD, 52); const b = big(S, 'R39 × 12', { x: 1380, y: 440, size: 130, color: '#fff' });
  const b2 = big(S, '= R468 A YEAR', { x: 1380, y: 620, size: 110, color: GOLD }); return { m, c, b, b2, k: at('468') };
}, (s, lt) => { L5.pop(s.m, lt, 0, { bob: 4 }); s.c.set(lt, 0); s.b.set(lt, .4); s.b2.set(lt, s.k - .2); });

cut(N('at 75 rand a delivery', 461.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const m = L5.monthTrack(S.sub, { x: 560, y: 480, n: 12, cols: 6, dx: 150, dy: 150, col: GOLD, r: 54 }); const b = big(S, 'R468 ÷ R75 = 6.2', { x: 1360, y: 420, size: 100, color: '#fff' }); const b2 = big(S, '7+ ORDERS A YEAR', { x: 1360, y: 600, size: 100, color: GOLD });
  const c = small(S, 'JUST TO BREAK EVEN', 1360, 740); return { m, b, b2, c, k: at('seven') };
}, (s, lt) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.set(clamp(lt / 2.2) * 7 / 12); s.b.set(lt, .2); s.b2.set(lt, s.k - .2); s.c.set(lt, s.k + .4); });

cut(N('and remember standard only covers', 469.5), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const pr = L5.progress(S.sub, { x: 960, y: 620, s: 1, w: 1400, max: 900, line: 500, lineLabel: 'R500 AND UP', col: RED }); const c = chip(S, 'SMALLER ORDERS STILL PAY', 960, 300, '#fff', 56); return { pr, c };
}, (s, lt) => { L5.pop(s.pr, lt, 0); s.pr.set(300 + Math.sin(lt * 1.2) * 60); s.c.set(lt, .4); });

cut(N('so look at how often you actually', 474), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'cal', { x: 640, y: 520, w: 700, h: 520, rot: -2 }); const f = ayanda(S.sub, { x: 1500, y: 1000, s: 1.1 }); const c = chip(S, 'COUNT LAST YEAR’S ORDERS', 1240, 300, GOLD, 50);
  const c2 = chip(S, 'SMALL NUMBER? PAY PER ORDER', 1240, 440, '#fff', 44); return { p, f, c, c2, k: at('small') };
}, (s, lt, t) => { s.p.set(lt, 0); s.f.set(t, { pose: 'think', expr: 'focus' }); s.c.set(lt, .3); s.c2.set(lt, s.k - .3); });

cut(N('check four the sale price', 484.5), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'carts', { x: 1400, y: 460, w: 680, h: 460, rot: 2 }); const pt = L5.priceTag(S.sub, { x: 600, y: 320, s: 1.7, text: '-50%', col: RED }); const c = chip(S, 'CHECK 4: THE SALE PRICE', 600, 800, GOLD, 52);
  const c2 = chip(S, 'BOXING DAY + JANUARY SALES', 1400, 800, '#fff', 44); return { p, pt, c, c2, k: at('boxing') };
}, (s, lt, t) => { s.p.set(lt, .2); L5.pop(s.pt, lt, 0, { bob: 4, sway: 5 }); s.pt.tick(t); s.c.set(lt, 0); s.c2.set(lt, s.k - .2); });

cut(N('a discount only saves you money', 490), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const k = kettle(S.sub, { x: 620, y: 1010, s: .95, col: PINK }); const pt = L5.priceTag(S.sub, { x: 640, y: 240, s: 1.2, text: '-50%', col: RED }); const b = big(S, 'ONLY IF YOU’D', { x: 1400, y: 460, size: 100 }); const b2 = big(S, 'BUY IT ANYWAY', { x: 1400, y: 600, size: 110, color: GOLD });
  return { k, pt, b, b2, kk: at('anyway') };
}, (s, lt, t) => { L5.pop(s.k, lt, 0, { bob: 3 }); s.k.tick(t); L5.pop(s.pt, lt, .2, { bob: 4 }); s.pt.tick(t); s.b.set(lt, .4); s.b2.set(lt, s.kk - .3); });

cut(N('half price on something', 496), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const pt = L5.priceTag(S.sub, { x: 600, y: 300, s: 1.6, text: '½ PRICE', col: YEL }); const out = [0, 1, 2, 3].map(i => L5.coin(S.sub, { x: 0, y: 0, r: 60 })); const st = L5.stamp(S.ui, 'IT’S SPENDING', { x: 1260, y: 560, size: 120, col: RED, rot: -6, bg: 'rgba(40,10,20,.5)' }); const c = chip(S, 'NOT A SAVING', 1260, 340, '#fff', 60); cue(a + at('spending'), 'stamp', .14);
  return { pt, st, c, out, k1: at('saving'), k2: at('spending') };
}, (s, lt, t) => { L5.pop(s.pt, lt, 0, { bob: 4, sway: 6 }); s.pt.tick(t); s.out.forEach((c, i) => { const u = (lt * .45 + i / 4) % 1; L5.T(c, 620 + u * 700, 760 + Math.sin(u * 3.14) * -160 + u * 200, u * 300, 1 - u * .4); c.setAttribute('opacity', (1 - u).toFixed(2)); }); s.c.set(lt, Math.min(.6, s.k1 - .3)); s.st.set(lt, s.k2 - .1); });

cut(N('ayanda by the way paid', 500.5), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const v = L5.van(S.sub, { x: 0, y: 1000, s: .7 }); const f = ayanda(S.sub, { x: 1180, y: 1000, s: 1.2 }); const c = chip(S, 'SHE PAID THE R75', 960, 260, GOLD, 60); return { v, f, c };
}, (s, lt, t) => { s.v.tick(t, 1); L5.T(s.v, lerp(-200, 640, E.outC(clamp(lt / 2.5))), 1000, 0, .7); s.f.set(t, { pose: 'wave', expr: 'happy' }); s.c.set(lt, .3); });

cut(N('she got the blender', 504.5), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const m = mother(S.sub, { x: 1300, y: 1000, s: 1.25 }); const f = ayanda(S.sub, { x: 600, y: 1000, s: 1.25 }); const bl = blender(S.sub, { x: 960, y: 960, s: .7 }); const b = big(S, 'R140 STAYED IN HER ACCOUNT', { x: 960, y: 240, size: 90, color: GREEN });
  return { m, f, bl, b, k: at('140') };
}, (s, lt, t) => { s.m.set(t, { pose: 'cheer', expr: 'happy' }); s.f.set(t, { pose: 'present', expr: 'happy' }); L5.pop(s.bl, lt, 0, { bob: 3 }); s.bl.tick(t, lt > 1.5 ? 1 : 0); s.b.set(lt, s.k - .3); });

// =====================================================================================================================
// CH6 (purple): recap and end
cut(N('lets recap', 512), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const t = tills4(S, { x: 960, y: 820, s: .62, gap: 440 }); const b = big(S, 'RECAP', { x: 960, y: 230, size: 130, color: GOLD }); cue(a, 'whoosh', .18);
  return { t, b, ks: [at('own stock'), at('fees from'), at('delivery and'), at('advertising')] };
}, (s, lt) => { s.t.set(lt, s.ks.map(k => k - .2)); s.b.set(lt, 0); }, { chap: 1 });

cut(N('free delivery is paid for somewhere', 519.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  // the four tills, second form: four coin streams pour into one parcel
  const pc = L5.parcel(S.sub, { x: 960, y: 900, s: 1.2, label: 'FREE' }); const cols = [ORANGE, PINK, CYAN, YEL]; const cs = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) cs.push({ c: L5.coin(S.sub, { x: 0, y: 0, r: 40, col: cols[i] }), i, j });
  const lab = ['PRICES', 'FEES', 'MINIMUM', 'MEMBERSHIP'].map((l, i) => L5.tag(S.ui, l, { x: 300 + i * 440, y: 240, size: 44, bg: cols[i] })); return { pc, cs, lab };
}, (s, lt, t) => { L5.pop(s.pc, lt, 0, { bob: 3 }); s.pc.tick(t); s.pc.open(1); s.cs.forEach(o => { const u = ((lt * .5 + o.j / 3) % 1); const x0 = 300 + o.i * 440; L5.T(o.c, lerp(x0, 960, E.ioC(u)), lerp(320, 760, u) - Math.sin(u * Math.PI) * 80, 0, 1 - u * .4); }); s.lab.forEach((l, i) => l.set(lt, .2 + i * .25)); });

cut(N('use the addon test', 526.5), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const items = ['ADD-ON TEST', 'DELIVERY BOX', 'MEMBERSHIP MATHS', 'BUY ON SALE ONLY WHAT YOU NEED']; const ph = items.map((t, i) => L5.tag(S.ui, '☐ ' + t, { x: 960, y: 300 + i * 140, size: 54, bg: 'rgba(255,255,255,.22)' }));
  const cs = items.map((t, i) => L5.tag(S.ui, '✓ ' + t, { x: 960, y: 300 + i * 140, size: 54, bg: '#fff' })); return { ph, cs, ks: [at('addon'), at('delivery box'), at('membership'), at('only buy')] };
}, (s, lt) => { s.ph.forEach(c => c.set(lt, 0)); s.cs.forEach((c, i) => { c.set(lt, s.ks[i] - .15); if (lt > s.ks[i]) cue; }); });

cut(N('those addons and sale buys', 534.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 960, s: 1.3, col: PINK }); const cv = cover(S.sub, { x: 0, y: 0, s: .3 }); const c = chip(S, 'YOUR WANTS MONEY', 640, 300, PINK, 56); const p = photo(S, 'pen', { x: 1400, y: 500, w: 640, h: 440, rot: 2 }); return { j, cv, c, p };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.45 + .1 * Math.sin(lt)); const u = clamp((lt - .5) / 1); L5.T(s.cv, 640, lerp(300, 760, E.inC(u)), 0, .3); s.cv.setAttribute('opacity', u < 1 ? 1 : 0); s.c.set(lt, .2); s.p.set(lt, .5); });

cut(N('watch our fifty thirty twenty', 544.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 120, s: .82, pay: 'YOUR PAY', parts: [{ pct: 50, label: 'NEEDS', val: '50%', col: CYAN }, { pct: 30, label: 'WANTS', val: '30%', col: PINK }, { pct: 20, label: 'FUTURE', val: '20%', col: GOLD }] });
  const c = chip(S, 'NEXT: THE 50/30/20 BUDGET GUIDE', 960, 1000, GOLD, 50); return { sp, c };
}, (s, lt, t) => { L5.pop(s.sp, lt, 0, { bob: 1 }); s.sp.flow(t, 1); s.sp.fill(clamp(lt / 2)); s.c.set(lt, .4); });

cut(N('this is general information', 553.5), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const b = big(S, 'GENERAL INFORMATION,', { x: 960, y: 400, size: 90 }); const b2 = big(S, 'NOT FINANCIAL ADVICE', { x: 960, y: 520, size: 90, color: GOLD }); const sh = L5.shield(S.sub, { x: 960, y: 820, s: .5, col: TEAL, label: 'i', fs: 120 }); return { b, b2, sh };
}, (s, lt) => { s.b.set(lt, 0); s.b2.set(lt, .2); L5.pop(s.sh, lt, .4, { bob: 4 }); });

cut(N('if this helped subscribe', 557.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 70 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 960, y: 420, r: 190, label: '0' }); const b = big(S, 'MONEY FROM ZERO', { x: 960, y: 720, size: 110, color: GOLD }); const c = chip(S, 'NEW SHORTS DAILY · A FULL GUIDE WEEKLY', 960, 880, '#fff', 44);
  return { co, b, c, k: at('new shorts') };
}, (s, lt) => { L5.T(s.co, 960, 420 + Math.sin(lt * 2) * 10, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.4))); s.b.set(lt, .2); s.c.set(lt, s.k - .2); });


// ---------- extra cuts so no picture runs over ~6 s ----------
cut(N('below that you pay 75 rand', 5.5), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const v = L5.van(S.sub, { x: 760, y: 980, s: .95 }); const pt = L5.priceTag(S.sub, { x: 1420, y: 330, s: 1.5, text: 'R75', col: RED }); const c = chip(S, 'ORDERS UNDER R750', 1420, 700, '#fff', 54); return { v, pt, c };
}, (s, lt, t) => { L5.pop(s.v, lt, 0, { bob: 1 }); s.v.tick(t, .3); L5.pop(s.pt, lt, .15, { bob: 4, sway: 5 }); s.pt.tick(t); s.c.set(lt, .4); });

cut(N('and how it can quietly', 15.5), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.07 }, stars: 50 }, (S, at, a) => {
  const f = ayanda(S.sub, { x: 640, y: 1000, s: 1.3 }); const b = L5.basket(S.sub, { x: 1100, y: 920, s: 1.0 }); const cs = [0, 1, 2, 3].map(i => L5.coin(S.sub, { x: 0, y: 0, r: 50 })); const c = chip(S, 'MORE THAN YOU PLANNED', 1300, 300, GOLD, 56);
  return { f, b, cs, c, k: at('spend') };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'smile' }); L5.pop(s.b, lt, .1, { bob: 2 }); s.cs.forEach((c, i) => { const u = (lt * .5 + i / 4) % 1; L5.T(c, 1100 + u * 500, 700 - Math.sin(u * 3.14) * 200, u * 360, .9); c.setAttribute('opacity', (1 - u).toFixed(2)); }); s.c.set(lt, s.k - .3); });

cut(N('delivery 75 rand or the site', 30), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'phone', { x: 640, y: 500, w: 780, h: 520, rot: -2 }); const b = big(S, 'DELIVERY: R75', { x: 1400, y: 420, size: 110, color: RED }); const c = chip(S, 'OR ADD R130 MORE…', 1400, 620, GOLD, 56); return { p, b, c, k: at('or the site') };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .1); s.c.set(lt, s.k - .2); });

cut(N('695 rand done', 70.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const st = L5.coin(S.sub, { x: 700, y: 560, r: 190, label: 'R695' }); const sp = L5.stamp(S.ui, 'DONE', { x: 1360, y: 640, size: 150, col: GREEN, rot: -7, bg: 'rgba(10,40,30,.45)' }); const c = chip(S, 'OPTION 1: TOTAL', 1360, 380, '#fff', 56); cue(a + at('done'), 'stamp', .14); return { st, sp, c, k: at('done') };
}, (s, lt) => { L5.pop(s.st, lt, 0, { bob: 6 }); s.c.set(lt, .2); s.sp.set(lt, s.k - .05); });

cut(N('more than 9 billion rand', 150.5), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'jhb', { x: 600, y: 480, w: 780, h: 500, rot: -2 }); const lg = logo(S, 'tkg', { x: 1380, y: 330, w: 520, h: 160, from: 'right' }); const b = big(S, 'R9 BILLION+', { x: 1380, y: 580, size: 140, color: GOLD }); const c = chip(S, 'REVENUE, 6 MONTHS TO SEP 2026', 1380, 760, '#fff', 40);
  cue(a + .2, 'coin', .12); return { p, lg, b, c };
}, (s, lt) => { s.p.set(lt, 0); s.lg.set(lt, .1); s.b.set(lt, .2); s.c.set(lt, .6); });

cut(N('said it was the groups', 160.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [-.5, -.42, -.3, -.2, -.08, .05, .18], { x: 360, y: 860, w: 1200, h: 420, col: GREEN, min: -.6, max: .3 }); const st = L5.stamp(S.ui, 'FIRST PROFITABLE HALF-YEAR', { x: 960, y: 270, size: 74, col: GREEN, rot: -4, bg: 'rgba(10,40,30,.5)' });
  const zl = L5.tag(S.ui, 'BREAK-EVEN LINE', { x: 1540, y: 640, size: 30, bg: 'rgba(255,255,255,.85)' }); cue(a + at('first'), 'stamp', .14); return { ch, st, zl, k: at('first') };
}, (s, lt) => { s.ch.draw(E.ioC(clamp(lt / 2))); s.st.set(lt, s.k - .1); s.zl.set(lt, .4); });

cut(N('there are fees to store', 199.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const sh = L5.shelf(S.sub, { x: 640, y: 960, s: .65, w: 1000 }); const v = L5.van(S.sub, { x: 1440, y: 980, s: .6 }); const c1 = chip(S, 'STORE: FEE', 640, 300, PINK, 54); const c2 = chip(S, 'SHIP: FEE', 1440, 300, PINK, 54);
  return { sh, v, c1, c2, k1: at('store'), k2: at('ship') };
}, (s, lt, t) => { s.v.tick(t, lt > s.k2 ? 1 : 0); s.c1.set(lt, s.k1 - .2); s.c2.set(lt, s.k2 - .2); });

cut(N('every one of those fees', 210), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const parts = [['PRODUCT', CYAN, 3], ['SELLER’S FEES', PINK, 1.2], ['STORAGE + SHIPPING', ORANGE, 1]]; let y = 860; const bs = parts.map((p, i) => { const h = p[2] * 110; y -= h; const r = sv('rect', { x: 560, y, width: 800, height: h - 10, rx: 22, fill: L5.fill(S.sub.defs, p[1]) }, S.sub.svg); const l = L5.tag(S.ui, p[0], { x: 960, y: y + h / 2 - 5, size: 44, bg: '#fff' }); return { r, l, y0: y }; });
  const b = big(S, '= THE PRICE YOU PAY', { x: 960, y: 960, size: 90, color: GOLD }); return { bs, b, k: at('price') };
}, (s, lt) => { s.bs.forEach((o, i) => { const q = E.outB(clamp((lt - i * .35) / .5)); o.r.setAttribute('opacity', q > 0 ? 1 : 0); o.r.setAttribute('transform', `translate(0,${((1 - q) * -200).toFixed(1)})`); o.l.set(lt, i * .35 + .2); }); s.b.set(lt, s.k - .3); });

cut(N('it sits in the prices', 242.2), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const items = [['PRICES', ORANGE], ['SELLERS’ FEES', PINK], ['MEMBERSHIP', CYAN], ['MINIMUM ORDER', YEL]]; const ps = items.map((it, i) => L5.parcel(S.sub, { x: 330 + i * 420, y: 800, s: .8 }));
  const ph = items.map((it, i) => L5.tag(S.ui, it[0], { x: 330 + i * 420, y: 880, size: 44, bg: 'rgba(255,255,255,.22)' })); const cs = items.map((it, i) => L5.tag(S.ui, it[0], { x: 330 + i * 420, y: 880, size: 44, bg: it[1] }));
  const b = big(S, 'WHERE IT SITS', { x: 960, y: 250, size: 110, color: GOLD }); return { ps, ph, cs, b, ks: [at('prices'), at('sellers'), at('membership'), at('minimum')] };
}, (s, lt, t) => { s.ps.forEach((p, i) => { L5.pop(p, lt, i * .1, { bob: 3, s: .8 }); p.tick(t + i); p.open(clamp((lt - s.ks[i]) / .5)); }); s.ph.forEach(c => c.set(lt, 0)); s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .15)); s.b.set(lt, .1); });

cut(N('or a 1000 rand kettle', 283.4), 'navy', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const k = kettle(S.sub, { x: 1240, y: 920, s: 1.3 }); const c = charger(S.sub, { x: 420, y: 880, s: .9 }); const t1 = chip(S, 'R100', 420, 420, '#fff', 60); const t2 = chip(S, 'R1 000', 1240, 380, GOLD, 70); const b = big(S, '=', { x: 820, y: 640, size: 200 }); const c2 = chip(S, 'SAME DRIVER, SAME FUEL', 820, 230, '#fff', 50);
  return { k, c, t1, t2, b, c2 };
}, (s, lt, t) => { L5.pop(s.k, lt, 0, { bob: 3 }); s.k.tick(t); L5.pop(s.c, lt, 0, { bob: 3 }); s.t1.set(lt, 0); s.t2.set(lt, .2); s.b.set(lt, .4); s.c2.set(lt, .7); });

cut(N('it nudges every order', 291.2), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 40 }, (S, at, a) => {
  const f = ayanda(S.sub, { x: 520, y: 1000, s: 1.25 }); const b = L5.basket(S.sub, { x: 1000, y: 900, s: 1.0 }); const its = [cover(S.sub, { x: 0, y: 0, s: .3 }), charger(S.sub, { x: 0, y: 0, s: .5 }), cover(S.sub, { x: 0, y: 0, s: .3, col: CYAN })];
  const c = chip(S, 'ONE MORE ITEM…', 1440, 380, GOLD, 60); const c2 = chip(S, 'UNTIL THE TRIP PAYS', 1440, 520, '#fff', 48); return { f, b, its, c, c2, k: at('trip') };
}, (s, lt, t) => { s.f.set(t, { pose: 'give', expr: 'smile' }); L5.pop(s.b, lt, 0, { bob: 2 }); s.its.forEach((g, i) => { const q = E.inC(clamp((lt - .4 - i * .9) / .6)); L5.T(g, lerp(700, 1000, q), lerp(560, 820, q), q * 40, g._s || .35); g.setAttribute('opacity', q > 0 && q < 1 ? 1 : 0); }); s.c.set(lt, .3); s.c2.set(lt, s.k - .3); });

cut(N('when takealot launched in 2011', 299.1), 'navy', { ground: 'mountains', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'chapmans', { x: 620, y: 480, w: 760, h: 500, rot: -2 }); const co = L5.coin(S.sub, { x: 1380, y: 480, r: 170, label: 'R250' }); const c = chip(S, '2011: FREE FROM R250', 1380, 760, '#fff', 54); const s2 = small(S, 'SOURCE: MYBROADBAND', 1380, 860);
  return { p, co, c, s2 };
}, (s, lt) => { s.p.set(lt, 0); L5.pop(s.co, lt, .2, { bob: 6 }); s.c.set(lt, .4); s.s2.set(lt, .7); });

cut(N('picks a premium paid', 321.3), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const v = L5.van(S.sub, { x: 760, y: 980, s: .95 }); const cl = clockB(S.sub, { x: 1440, y: 480, s: 1.0 }); const c = chip(S, 'FASTER, PAID, PRE-SELECTED', 1300, 800, GOLD, 50); return { v, cl, c, k: at('default') };
}, (s, lt, t) => { L5.pop(s.v, lt, 0, { bob: 1 }); s.v.tick(t, 1.2); L5.pop(s.cl, lt, .2, { bob: 4 }); s.cl.tick(t * 3); s.c.set(lt, Math.min(1, s.k - .2)); });

cut(N('for an extra 75 rand free', 333.2), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 640, y: 560, r: 190, label: '+R75' }); const o1 = optBox(S, { x: 1340, y: 480, label: 'NEXT-DAY  +R75', on: true, col: '#ffe1e6' }); const c = chip(S, 'TICKED FOR YOU', 1340, 660, '#fff', 50); return { co, o1, c };
}, (s, lt) => { L5.pop(s.co, lt, 0, { bob: 6 }); s.o1.set(lt, .2); s.c.set(lt, .5); });

cut(N('you just had to choose', 337.4), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'tap', { x: 640, y: 500, w: 760, h: 520, rot: -2 }); const o2 = optBox(S, { x: 1380, y: 460, label: 'STANDARD  FREE', on: true, col: '#dff8ea' }); const c = chip(S, 'CHOOSE IT YOURSELF', 1380, 640, GOLD, 54); return { p, o2, c };
}, (s, lt) => { s.p.set(lt, 0); s.o2.set(lt, .2); s.c.set(lt, .5); });

cut(N('with free delivery on orders from 500', 349), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const pr = L5.progress(S.sub, { x: 960, y: 640, s: 1, w: 1300, max: 900, line: 500, lineLabel: 'FREE FROM R500', col: ORANGE }); const lg = logo(S, 'amz', { x: 960, y: 300, w: 400, h: 225 }); return { pr, lg };
}, (s, lt) => { L5.pop(s.pr, lt, 0); s.pr.set(300 + 260 * E.ioC(clamp((lt - .4) / 2))); s.lg.set(lt, 0); });

cut(N('or 399 rand a year', 356), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c1 = L5.coin(S.sub, { x: 600, y: 520, r: 170, label: 'R59' }); const c2 = L5.coin(S.sub, { x: 1320, y: 520, r: 210, label: 'R399' }); const t1 = chip(S, 'A MONTH', 600, 780, '#fff', 54); const t2 = chip(S, 'OR A YEAR', 1320, 820, GOLD, 54);
  const s2 = small(S, 'AMAZON PRIME, SOUTH AFRICA, FROM JUNE 2026', 960, 960); return { c1, c2, t1, t2, s2 };
}, (s, lt) => { L5.pop(s.c1, lt, 0, { bob: 5 }); L5.pop(s.c2, lt, .3, { bob: 5 }); s.t1.set(lt, .1); s.t2.set(lt, .4); s.s2.set(lt, .8); });

cut(N('and gives you free standard', 370), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const pr = L5.progress(S.sub, { x: 960, y: 700, s: 1, w: 1300, max: 900, line: 500, lineLabel: 'FREE FROM R500', col: '#3a4fd0' }); const m = member(S.sub, { x: 960, y: 330, s: .7, col: '#3a4fd0', label: 'STANDARD', price: 'R39 / MONTH' }); return { pr, m };
}, (s, lt) => { L5.pop(s.pr, lt, 0); s.pr.set(320 + 260 * E.ioC(clamp((lt - .5) / 2))); L5.pop(s.m, lt, 0, { bob: 3 }); });

cut(N('the premium plan is', 375), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const m = member(S.sub, { x: 640, y: 540, s: 1.1, col: '#c04ae0', label: 'PREMIUM', price: 'R99 / MONTH' }); const cl = clockB(S.sub, { x: 1400, y: 480, s: .9, col: PINK }); const c = chip(S, 'FASTER DELIVERY, FREE', 1400, 760, '#fff', 50); return { m, cl, c, k: at('faster') };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 4 }); L5.pop(s.cl, lt, .3, { bob: 3 }); s.cl.tick(t * 2); s.c.set(lt, Math.min(1, s.k - .2)); });

cut(N('its money that arrives', 384), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const m = L5.monthTrack(S.sub, { x: 600, y: 460, n: 12, cols: 6, dx: 150, dy: 150, col: GOLD, r: 56 }); const c = chip(S, 'EVERY MONTH', 1460, 420, GOLD, 60); const c2 = chip(S, 'SHOP OR NOT', 1460, 560, '#fff', 54); return { m, c, c2, k: at('whether') };
}, (s, lt) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.set(clamp(lt / 3)); s.c.set(lt, .3); s.c2.set(lt, s.k - .2); });

cut(N('once youve paid for the membership', 391), 'sunset', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = ayanda(S.sub, { x: 560, y: 1000, s: 1.25 }); const m = member(S.sub, { x: 1320, y: 460, s: .8, col: '#c04ae0', label: 'MEMBERSHIP', price: 'PAID' }); const c = chip(S, '…SO YOU KEEP COMING BACK', 1320, 760, '#fff', 48); return { f, m, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'smile' }); L5.pop(s.m, lt, 0, { bob: 4 }); s.c.set(lt, .5); });

cut(N('are worth slowing down', 411), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const p = photo(S, 'phone', { x: 960, y: 480, w: 900, h: 560, rot: -1 }); const b = big(S, 'SLOW DOWN HERE', { x: 960, y: 900, size: 110, color: GOLD }); return { p, b };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .3); });

cut(N('ask one question', 425), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = ayanda(S.sub, { x: 760, y: 1000, s: 1.35 }); const q = big(S, '?', { x: 1300, y: 460, size: 300, color: GOLD }); const c = chip(S, 'ONE QUESTION', 1300, 760, '#fff', 56); return { f, q, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'o' }); s.q.set(lt, .1); s.c.set(lt, .3); });

cut(N('if yes add it', 431), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const cv = cover(S.sub, { x: 560, y: 580, s: .8 }); const co = L5.coin(S.sub, { x: 1360, y: 560, r: 150, label: 'R75' }); const y = chip(S, 'YES → ADD IT', 560, 260, GREEN, 60); const n = chip(S, 'NO → PAY THE R75', 1360, 260, RED, 60);
  return { cv, co, y, n, kn: at('if no') };
}, (s, lt) => { L5.pop(s.cv, lt, 0, { bob: 4, sway: 3 }); L5.pop(s.co, lt, s.kn - .4, { bob: 5 }); s.y.set(lt, 0); s.n.set(lt, s.kn - .2); });

cut(N('before you pay look at', 442), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = cartPhone(S.sub, { x: 700, y: 560, s: 1.0, rows: [['BASKET', 'R1 298'], ['NEXT-DAY', '+R75', RED, '#ffe1e6'], ['STANDARD', 'FREE', '#1a9a5a', '#eef1ff']], total: 'R1 373', cart: 1298 });
  const l = L5.lens(S.sub, { x: 1010, y: 520, s: .7, col: GOLD }); const c = chip(S, 'WHICH ONE IS TICKED?', 1420, 420, GOLD, 54); return { ph, l, c };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 2 }); L5.pop(s.l, lt, .4, { bob: 5, sway: 4 }); s.c.set(lt, .5); });

cut(N('thats 75 rand back', 451), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 700, y: 960, s: 1.2, col: GREEN }); const co = L5.coin(S.sub, { x: 0, y: 0, r: 80, label: 'R75' }); const b = big(S, '+R75', { x: 1340, y: 420, size: 200, color: GREEN }); const c = chip(S, 'IN ONE TAP', 1340, 640, '#fff', 60);
  cue(a + .6, 'coin', .12); return { j, co, b, c };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.3 + .15 * clamp((lt - .8) / .5)); const q = E.inC(clamp((lt - .2) / .6)); L5.T(s.co, 700, lerp(200, 760, q), 0, 1); s.co.setAttribute('opacity', q < 1 ? 1 : 0); s.b.set(lt, .4); s.c.set(lt, .8); });

cut(N('thats 468 rand a year', 460), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const cs = []; for (let i = 0; i < 12; i++) cs.push(L5.coin(S.sub, { x: 330 + (i % 6) * 170, y: 440 + Math.floor(i / 6) * 190, r: 72, label: 'R39' })); const b = big(S, '= R468 A YEAR', { x: 1500, y: 520, size: 100, color: GOLD, width: 800 }); return { cs, b };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, i * .08, { bob: 3 })); s.b.set(lt, 1); });

cut(N('youd need to pay the fee', 465), 'navy', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const ps = []; for (let i = 0; i < 7; i++) ps.push(L5.parcel(S.sub, { x: 300 + i * 220, y: 860, s: .55, label: 'R75' })); const b = big(S, '7 DELIVERIES', { x: 960, y: 300, size: 130, color: GOLD }); const c = chip(S, 'TO BREAK EVEN ON R39 A MONTH', 960, 460, '#fff', 46);
  return { ps, b, c, k: at('seven') };
}, (s, lt, t) => { s.ps.forEach((p, i) => { L5.pop(p, lt, i * .2, { bob: 2, s: .55 }); p.tick(t + i); }); s.b.set(lt, Math.min(1.4, s.k - .2)); s.c.set(lt, Math.min(1.8, s.k + .3)); });

cut(N('if the number is small', 481), 'navy', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const v = L5.van(S.sub, { x: 760, y: 980, s: .9 }); const co = L5.coin(S.sub, { x: 1440, y: 480, r: 150, label: 'R75' }); const c = chip(S, 'PAY PER ORDER', 1440, 740, GOLD, 60); return { v, co, c };
}, (s, lt, t) => { L5.pop(s.v, lt, 0, { bob: 1 }); s.v.tick(t, .5); L5.pop(s.co, lt, .2, { bob: 5 }); s.c.set(lt, .4); });

cut(N('and the 140 rand stayed', 508.4), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = L5.phone(S.sub, { x: 700, y: 560, s: 1.0, w: 420, h: 760, glow: GREEN, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#f6f8ff' }, g); sv('rect', { x: 0, y: 0, width: W, height: 120, fill: '#0a7a8c' }, g); L5.txt(g, 'MY ACCOUNT', { x: W / 2, y: 80, 'font-size': 38, fill: '#fff' });
    L5.txt(g, 'STILL HERE', { x: W / 2, y: 260, 'font-size': 40, fill: '#3a3550' }); L5.txt(g, 'R140', { x: W / 2, y: 380, 'font-size': 120, fill: '#1a9a5a' }); return null; } });
  const b = big(S, 'NOT SPENT', { x: 1400, y: 460, size: 130, color: GREEN }); const sh = L5.shield(S.sub, { x: 1400, y: 760, s: .45, col: GREEN, label: '✓', fs: 120 }); return { ph, b, sh };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.b.set(lt, .3); L5.pop(s.sh, lt, .6, { bob: 4 }); });

cut(N('delivery and memberships and advertising', 518), 'purple', { ground: 'none', cam: { z0: 1.25, z1: 1.32, x0: -300, x1: -340, y0: 80, y1: 70 }, stars: 60 }, (S, at, a) => {
  const t = tills4(S, { x: 960, y: 820, s: .62, gap: 440 }); return { t, ks: [-1, -1, at('delivery'), at('advertising')] };
}, (s, lt) => { s.t.set(lt, s.ks.map(k => k - .2)); });

cut(N('in the minimum order and in the membership', 524), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const pr = L5.progress(S.sub, { x: 760, y: 640, s: .8, w: 1100, max: 900, line: 750, lineLabel: 'THE MINIMUM' }); const m = member(S.sub, { x: 1500, y: 420, s: .7, col: '#3a4fd0', label: 'MEMBERSHIP', price: 'MONTHLY' }); return { pr, m, k: at('membership') };
}, (s, lt) => { L5.pop(s.pr, lt, 0); s.pr.set(650 + 100 * Math.sin(lt)); L5.pop(s.m, lt, Math.min(.8, s.k - .3), { bob: 3 }); });

cut(N('and only buy on sale', 532), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'aisle', { x: 1380, y: 480, w: 680, h: 460, rot: 2 }); const pt = L5.priceTag(S.sub, { x: 600, y: 320, s: 1.5, text: 'SALE', col: RED }); const c = chip(S, 'ONLY WHAT YOU’D BUY ANYWAY', 960, 900, GOLD, 54); return { p, pt, c };
}, (s, lt, t) => { s.p.set(lt, 0); L5.pop(s.pt, lt, .1, { bob: 4, sway: 5 }); s.pt.tick(t); s.c.set(lt, .4); });

cut(N('if you want a simple way', 540), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const js = [[CYAN, 'NEEDS'], [PINK, 'WANTS'], [GOLD, 'FUTURE']].map((c, i) => L5.jar(S.sub, { x: 520 + i * 440, y: 940, s: .85, col: c[0] })); const ls = ['NEEDS', 'WANTS', 'FUTURE'].map((l, i) => L5.tag(S.ui, l, { x: 520 + i * 440, y: 960, size: 44, bg: '#fff' }));
  const b = big(S, 'SET THE LIMIT FIRST', { x: 960, y: 260, size: 100, color: GOLD }); return { js, ls, b };
}, (s, lt) => { s.js.forEach((j, i) => { L5.pop(j, lt, i * .15, { bob: 2 }); j.level([.5, .3, .2][i]); }); s.ls.forEach((l, i) => l.set(lt, .3 + i * .15)); s.b.set(lt, .2); });

cut(N('it shows exactly how much', 549.7), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 120, s: .82, pay: 'R15 000', parts: [{ pct: 50, label: 'NEEDS', val: 'R7 500', col: CYAN }, { pct: 30, label: 'WANTS', val: 'R4 500', col: PINK }, { pct: 20, label: 'FUTURE', val: 'R3 000', col: GOLD }] });
  const c = chip(S, 'WORKED OUT IN RAND', 960, 1000, '#fff', 48); return { sp, c };
}, (s, lt, t) => { s.sp.flow(t, 1); s.sp.fill(1); s.c.set(lt, .4); });

cut(N('new shorts every day', 562), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const ph = L5.phone(S.sub, { x: 640, y: 560, s: .9, w: 420, h: 760, glow: GOLD, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#1b1533' }, g); sv('path', { d: `M${W / 2 - 60},${H / 2 - 80} L${W / 2 + 80},${H / 2} L${W / 2 - 60},${H / 2 + 80}Z`, fill: '#fff' }, g); return null; } });
  const co = L5.coin(S.sub, { x: 1360, y: 420, r: 150, label: '0' }); const b = big(S, 'MONEY FROM ZERO', { x: 1360, y: 680, size: 90, color: GOLD, width: 900 }); const c = chip(S, 'SUBSCRIBE', 1360, 840, RED, 56); return { ph, co, b, c };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); L5.T(s.co, 1360, 420 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.4))); s.b.set(lt, .2); s.c.set(lt, .5); });


cut(N('comes to 750 rand or more', 4.1), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const pr = L5.progress(S.sub, { x: 960, y: 640, s: 1, w: 1400, max: 900, line: 750 }); const b = big(S, 'R750', { x: 960, y: 300, size: 200, color: GREEN }); const pc = L5.parcel(S.sub, { x: 1600, y: 1000, s: .6 }); return { pr, b, pc };
}, (s, lt, t) => { L5.pop(s.pr, lt, 0); s.pr.set(560 + 190 * E.ioC(clamp(lt / 1.6))); s.b.set(lt, 0); L5.pop(s.pc, lt, .3, { bob: 3 }); s.pc.tick(t); });

cut(N('well over the line came', 306), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pr = L5.progress(S.sub, { x: 960, y: 600, s: 1, w: 1400, max: 1400, line: 750 }); const c = chip(S, 'R1 298: FREE DELIVERY ALREADY', 960, 300, GREEN, 52); const c2 = chip(S, 'BUT NEXT-DAY +R75 WAS TICKED', 960, 860, RED, 52);
  return { pr, c, c2, k: at('already') };
}, (s, lt) => { L5.pop(s.pr, lt, 0); s.pr.set(1298 * E.ioC(clamp(lt / 1.2))); s.c.set(lt, .3); s.c2.set(lt, s.k - .3); });

// ---------- build the shots from the cut list ----------
CUTS.sort((x, y) => x.a - y.a);
const END = WORDS[WORDS.length - 1][2] + 3.6;
CUTS.forEach((c, i) => {
  const next = CUTS[i + 1]; const b = next ? next.a + .35 : END; const a = c.a;
  const opts = Object.assign({ tin: .45, in: ['fade', 'zoom', 'fade', 'whip', 'fade', 'iris'][i % 6] }, c.opts); if (i === 0) { opts.in = 'cut'; opts.tin = 0; }
  // sound (Rodney 18 Nov: Kurzgesagt-quiet): whooshes only on chapter changes (cued in those shots); most cuts silent, every third a soft pop
  if (i > 0 && !c.opts.chap && i % 3 === 0) cue(a, 'pop', .14);
  C.shot(a, b, ctx => { const S = L5.set(ctx, c.pal, Object.assign({ seed: i * 7 + 3 }, c.so)); const at = (p, off = 0) => N(p, a + off + .5, a - .2) - a; const st = c.build(S, at, a) || {}; st.S = S; return st; },
    (st, lt, t, k) => { st.S.tick(lt, t, k); if (c.upd) c.upd(st, lt, t, k); }, opts);
});
window.__SHOTLIST = CUTS.map((c, i) => [c.a, CUTS[i + 1] ? CUTS[i + 1].a : END]);
const T_END_A = N('this is general information', 553.5);
const T_FOR_YOU = N('so what does this mean for you', 413.5);
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 63 || (t > T_FOR_YOU && t < T_END_A)) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
const CH = ['lets do ayandas sums', 'takealot started in 2011', 'but why is delivery so expensive', 'why squeeze harder now', 'so what does this mean for you', 'lets recap'].map((p, i) => N(p, [64, 127.5, 248.5, 338, 413.5, 512][i]));
window.META = { music: { style: 'doc', drop: N('lets start from zero', 61.5), end: END, breaks: [[CH[1], CH[1] + 1.6], [CH[2], CH[2] + 1.6], [CH[4], CH[4] + 1.4]] } };
