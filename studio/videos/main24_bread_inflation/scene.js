/* Money From Zero main24: Inflation in South Africa: why bread went from R2.95 to R19.69 (story, Look v5 bright flat 2D).
   Shape: a map journey (one loaf from the wheat field to the shelf, then 26 years of prices), not main22's investigation or main23's comparison.
   Thembi is an illustration. No real people drawn (generic figures; the Grain SA CEO and Agbiz's chief economist are empty chairs with
   nameplates), no real banknotes (stylised R100 notes), generic shops, mills, bakeries and trucks (no brands).
   Real logos only while the voice names the body (identify only): Grain SA and Agbiz (their own site SVGs), SARS and Capitec (Rodney's Drive
   folder), Stats SA (cropped from its own P0141 release), NAMC (cropped from its own Food Basket report cover).
   Real documents: Stats SA CPI November 2026 (cover and key findings), NAMC Food Basket November 2026 (bread rows of Table 2).
   Photos: Unsplash License, credited on the card and in the description (SOURCES.md).
   New in engine/look5.js for this video: loaf (keep(q) = what money still buys), tin, wheat, mill, oven, priceStack (the recurring
   diagram: the loaf's price stop by stop), rateBars (interest vs inflation, with negative bars). */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main24_bread_inflation/';
const IMG = BASE + 'img/';
const WORDS = C.loadJSON(BASE + 'words_all.json');
const VW = WORDS.map(w => ({ w: w[0].toLowerCase().replace(/[^a-z0-9]/g, ''), a: w[1], b: w[2] }));
function N(phrase, near = 0, min = -1) {
  const k = phrase.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean); let best = null;
  for (let i = 0; i < VW.length; i++) { if (VW[i].a < min) continue; let ok = true; for (let j = 0; j < k.length; j++) if (!VW[i + j] || VW[i + j].w !== k[j]) { ok = false; break; } if (ok && (!best || Math.abs(VW[i].a - near) < Math.abs(best.a - near))) best = VW[i]; }
  if (!best) { console.warn('word not found: ' + phrase + ' near ' + near); return near; } return best.a;
}
C.initFX({ grain: .06, vignette: .32 });
const GOLD = L5.accent(); const RED = '#ff3d5a', GREEN = '#3fe68a', CYAN = '#47e3ff', PINK = '#ff5fa2', ORANGE = '#ff8f3a', YEL = '#ffd84a', LILAC = '#b48aff', BLUE = '#3a8ad8', TEAL = '#3fe6c8', WHEAT = '#f2c14e', CRUST = '#d9903f';
const CUTS = [];
function cut(a, pal, so, build, upd, opts = {}) { CUTS.push({ a, pal, so, build, upd, opts }); }
const tk = (o, t, ...r) => o && o.tick && o.tick(t, ...r);
const chip = (S, text, x, y, bg, size = 60) => L5.tag(S.ui, text, { x, y, size, bg });
const small = (S, text, x, y) => L5.tag(S.ui, text, { x, y, size: 30, bg: 'rgba(255,255,255,.9)' });
const big = (S, html, o) => L5.big(S.ui, html, o);
const rec = (S, o) => L5.receipt(S.ui, o);
const FLAG = (S, code, x, y, r = 40) => { const g = L5.grp(S.sub, x, y, 1); C.flag(g, S.sub.defs, code, { r }); return g; };
const LOGO = { grain: [IMG + 'logo_grainsa.png', 440, 270], agbiz: [IMG + 'logo_agbiz.png', 420, 270], sars: [IMG + 'logo_sars.png', 520, 220], stats: [IMG + 'logo_statssa.png', 520, 220], namc: [IMG + 'logo_namc.png', 520, 220], cap: [IMG + 'logo_capitec.png', 380, 260] };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k][0], Object.assign({ w: LOGO[k][1], h: LOGO[k][2], bg: '#ffffff' }, o));
const PH = {
  cbd: ['ph_cbd.jpg', 'Johannesburg. Photo: Jacques Nel / Unsplash'], houses: ['ph_houses.jpg', 'Homes in Gauteng. Photo: Zakhele Soldat / Unsplash'],
  road: ['ph_road.jpg', 'Near Franschhoek, Western Cape. Photo: Devon Janse van Rensburg / Unsplash'], wheat1: ['ph_wheat1.jpg', 'A wheat field. Photo: Tanya Chuvpylova / Unsplash'],
  wheat2: ['ph_wheat2.jpg', 'A wheat field (Germany). Photo: Kai Pilger / Unsplash'], wheat3: ['ph_wheat3.jpg', 'Wheat (Switzerland). Photo: Marc Wieland / Unsplash'],
  flour: ['ph_flour.jpg', 'Flour. Photo: Tatev Ayvazyan / Unsplash'], loaves: ['ph_loaves.jpg', 'Fresh loaves. Photo: Jeremy Yap / Unsplash'],
  bread1: ['ph_bread1.jpg', 'Photo: Tommaso Urli / Unsplash'], bread2: ['ph_bread2.jpg', 'Photo: Louise Lyshøj / Unsplash'], brown: ['ph_brown.jpg', 'Brown bread. Photo: Mike Kenneally / Unsplash'],
  store: ['ph_store.jpg', 'A supermarket (not in SA). Photo: Annie Vo / Unsplash'], carts: ['ph_carts.jpg', 'Photo: ERIC ZHU / Unsplash'], aisle: ['ph_aisle.jpg', 'Photo: Spencer Plouzek / Unsplash'],
  pen: ['ph_pen.jpg', 'Photo: Ashraf Ali / Unsplash'], lock: ['ph_lock.jpg', 'Photo: Oxa Roxa / Unsplash'], cal: ['ph_cal.jpg', 'Photo: Maddi Bazzocco / Unsplash'], tap: ['ph_tap.jpg', 'Photo: SumUp / Unsplash'] };
const photo = (S, k, o = {}) => L5.photo(S.ui, IMG + PH[k][0], Object.assign({ credit: PH[k][1] }, o));
const docImg = (S, file, credit, o = {}) => L5.photo(S.ui, IMG + file, Object.assign({ border: '#ffffff', credit }, o));
// ---------- people ----------
const thembi = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#5a3822', shirt: '#ff5fa2', pants: '#2a2f6a', female: true, elder: true, hair: 'bun', hairC: '#d8d0c8', glasses: true, seed: 12 }, o));
const thembiYoung = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#5a3822', shirt: '#ff8f3a', pants: '#2a2f6a', female: true, hair: 'bun', hairC: '#140c08', seed: 12 }, o));
const baker = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#7a4a2c', shirt: '#f4f6ff', pants: '#2a3a6a', build: 'broad', cap: '#ffffff', seed: 9 }, o));
const person = (L, seed, shirt, o = {}) => L5.figure(L, Object.assign({ seed, shirt, pants: ['#22305e', '#3a1f5a', '#1f4f5a'][seed % 3] }, o));
const R = v => 'R' + v.toLocaleString('en-ZA', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }).replace(/[,\u00a0]/g, ' ').replace(/ (\d\d)$/, '.$1');
const RS = (v, d = 2) => 'R' + v.toFixed(d);
// ---------- local helpers ----------
/** a row/grid of small loaves; g.lit(n) keeps n bright and fades the rest */
function loafGrid(L, { x = 960, y = 620, n = 33, cols = 11, gap = 120, s = .2, kind = 'white' } = {}) {
  const g = L5.grp(L, x, y, 1); const rows = Math.ceil(n / cols); const ls = [];
  for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols); const l = L5.loaf({ svg: g, defs: L.defs }, { x: 0, y: 0, s, kind, slices: 6, bag: false });
    l.setAttribute('transform', `translate(${((c - (cols - 1) / 2) * gap).toFixed(1)},${((r - (rows - 1) / 2) * gap * .9 + 40).toFixed(1)}) scale(${s})`); ls.push(l); }
  g.lit = (k, dim = .14) => ls.forEach((l, i) => l.setAttribute('opacity', i < k ? 1 : dim)); g.show = q => ls.forEach((l, i) => l.style.display = i < q * n ? '' : 'none'); return g;
}
/** a big number that counts between two values (HTML) */
function counter(S, { x = 960, y = 540, size = 160, color = '#fff', from = 0, to = 100, fmt = v => Math.round(v), width = 1200 } = {}) {
  const b = big(S, fmt(from), { x, y, size, color, width }); b.run = (lt, a, d = 1.2) => { const q = E.ioC(clamp((lt - a) / d)); b.innerHTML = fmt(lerp(from, to, q)); }; return b;
}
/** the journey map: a winding dotted road with 6 stops (field, port, mill, bakery, truck, shop); a loaf travels along; g.go(q) */
function journey(L, { x = 960, y = 560, s = 1, stops = ['FIELD', 'PORT', 'MILL', 'BAKERY', 'TRUCK', 'SHOP'] } = {}) {
  const g = L5.grp(L, x, y, s); const P = [[-760, 220], [-470, -120], [-160, 160], [150, -140], [460, 150], [760, -120]];
  let d = `M${P[0][0]},${P[0][1]}`; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i]; d += ` C${a + 160},${b} ${c - 160},${e} ${c},${e}`; }
  sv('path', { d, fill: 'none', stroke: '#000', 'stroke-width': 30, opacity: .2, transform: 'translate(0,14)' }, g);
  const road = sv('path', { d, fill: 'none', stroke: '#ffffff', 'stroke-width': 14, 'stroke-dasharray': '2 30', 'stroke-linecap': 'round', opacity: .85 }, g);
  const cols = [WHEAT, CYAN, LILAC, ORANGE, PINK, GREEN]; const dots = P.map((p, i) => { const e = sv('g', { transform: `translate(${p[0]},${p[1]})` }, g); sv('circle', { r: 62, fill: L5.ballFill(L.defs, cols[i]) }, e); L5.txt(e, String(i + 1), { x: 0, y: 20, 'font-size': 56, fill: '#1b1533' }); L5.txt(e, stops[i], { x: 0, y: 120, 'font-size': 40, fill: '#ffffff' }); return e; });
  const lf = L5.loaf({ svg: g, defs: L.defs }, { x: 0, y: 0, s: .16, slices: 6, bag: false }); const len = road.getTotalLength();
  g.go = q => { const pt = road.getPointAtLength(len * clamp(q)); lf.setAttribute('transform', `translate(${pt.x.toFixed(1)},${(pt.y - 80).toFixed(1)}) scale(.16)`); dots.forEach((e, i) => e.setAttribute('opacity', q * 5.2 >= i - .2 ? 1 : .35)); };
  g.go(0); return g;
}
/** the loaf price stack used across the video (wheat at the bottom, VAT on top) */
const STACK = [{ label: 'WHEAT', val: 'LESS THAN R4', col: WHEAT, h: 1.6 }, { label: 'MILL', col: LILAC, h: 1.2 }, { label: 'BAKERY + ELECTRICITY', col: ORANGE, h: 1.7 }, { label: 'PACKAGING + TRUCK', col: PINK, h: 1.3 }, { label: 'SHOP', col: CYAN, h: 1.4 }, { label: 'VAT (WHITE BREAD)', val: 'R2.57', col: '#ffffff', h: 1.05 }];
const stack = (S, o = {}) => L5.priceStack(S.sub, Object.assign({ x: 700, y: 980, s: 1, H: 760, w: 250, parts: STACK, total: 'R19.69' }, o));
/** a phone with a simple list screen (our own drawing; never a bank's app) */
function listPhone(L, { x = 960, y = 560, s = 1, title = 'SAVINGS', rows = [], col = '#0a7a8c', w = 440, h = 780, foot = '' } = {}) {
  return L5.phone(L, { x, y, s, w, h, glow: col, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#f6f8ff' }, g); sv('rect', { x: 0, y: 0, width: W, height: 120, fill: col }, g);
    L5.txt(g, title, { x: W / 2, y: 82, 'font-size': 40, fill: '#ffffff' });
    rows.forEach((r, i) => { const yy = 210 + i * 120; sv('rect', { x: 18, y: yy - 64, width: W - 36, height: 100, rx: 16, fill: r[2] || '#e9ecff' }, g); L5.txt(g, r[0], { x: 36, y: yy, 'font-size': 30, fill: '#3a3550', 'text-anchor': 'start' }); L5.txt(g, r[1], { x: W - 36, y: yy, 'font-size': 40, fill: r[3] || '#1b1533', 'text-anchor': 'end' }); });
    if (foot) L5.txt(g, foot, { x: W / 2, y: H - 40, 'font-size': 22, fill: '#6a6488' }); return null; } });
}
/** a bar chart with year labels (the loaf's price over time); g.grow(q) */
function priceBars(L, { x = 960, y = 900, s = 1, data = [], max = 22, H = 560, w = 170, gap = 110, col = CRUST } = {}) {
  const g = L5.grp(L, x, y, s); const n = data.length; const tot = n * w + (n - 1) * gap; const els = [];
  sv('rect', { x: -tot / 2 - 40, y: -4, width: tot + 80, height: 10, rx: 5, fill: '#ffffff', opacity: .5 }, g);
  data.forEach((d, i) => { const xx = -tot / 2 + i * (w + gap); const hh = H * d.v / max; const r = sv('rect', { x: xx, y: 0, width: w, height: 0, rx: 20, fill: L5.fill(L.defs, d.col || col) }, g);
    const v = L5.txt(g, d.t || RS(d.v), { x: xx + w / 2, y: -20, 'font-size': 54, fill: '#ffffff' }); L5.txt(g, d.label, { x: xx + w / 2, y: 64, 'font-size': 34, fill: '#ffffff' }); els.push({ r, v, hh }); });
  g.grow = q => els.forEach((e, i) => { const k = E.outC(clamp(q * 1.4 - i * .4 / Math.max(1, n - 1) * 1.0)); const hh = e.hh * k; e.r.setAttribute('y', (-hh).toFixed(1)); e.r.setAttribute('height', hh.toFixed(1)); e.v.setAttribute('y', (-hh - 24).toFixed(1)); e.v.setAttribute('opacity', k.toFixed(2)); });
  g.grow(1); return g;
}
/** two coins on a see-saw: rand vs dollar */
function seesaw(L, { x = 960, y = 760, s = 1 } = {}) {
  const g = L5.grp(L, x, y, s); sv('path', { d: 'M-70,160 L0,20 L70,160Z', fill: L5.fill(L.defs, '#9aa6c8') }, g); const beam = sv('g', {}, g); sv('rect', { x: -520, y: -10, width: 1040, height: 30, rx: 15, fill: L5.fill(L.defs, '#e9e4ff') }, beam);
  const a = L5.coin(L, { parent: beam, x: -420, y: -110, r: 100, label: 'R' }); const b = L5.coin(L, { parent: beam, x: 420, y: -110, r: 100, label: '$', col: GREEN });
  g.tick = t => beam.setAttribute('transform', `rotate(${(Math.sin(t * 1.1) * 9).toFixed(2)})`); return g;
}

// =====================================================================================================================
// COLD OPEN: the loaf, R2.95 -> R19.69, 33 loaves -> 5
cut(0, 'night', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const l = L5.loaf(S.sub, { x: 960, y: 820, s: 1.05 }); const pt = L5.priceTag(S.sub, { x: 1350, y: 380, s: 1.3, text: 'R2.95' }); const b = big(S, '2000', { x: 560, y: 260, size: 170, color: GOLD });
  const c = small(S, 'AVERAGE WHITE LOAF, 700 g', 960, 960); return { l, pt, b, c, k: at('2 rand 95') };
}, (s, lt, t) => { L5.pop(s.l, lt, 0, { bob: 3 }); tk(s.l, t); L5.pop(s.pt, lt, .15, { bob: 2, s: 1.3 }); tk(s.pt, t); s.b.set(lt, .05); s.c.set(lt, .6); });

cut(N('today it costs', 7.2), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const l = L5.loaf(S.sub, { x: 960, y: 820, s: 1.05 }); const pt = L5.priceTag(S.sub, { x: 1350, y: 380, s: 1.3, text: 'R19.69', col: RED, tc: '#fff' }); const b = big(S, 'TODAY', { x: 560, y: 260, size: 170, color: '#fff' });
  return { l, pt, b, k: at('19 rand 69') };
}, (s, lt, t) => { L5.pop(s.l, lt, 0, { bob: 3 }); tk(s.l, t); L5.pop(s.pt, lt, s.k - .3, { bob: 2, s: 1.3 }); tk(s.pt, t); s.b.set(lt, .05); }, { in: 'iris' });

cut(N('so a 100 rand note', 10.5), 'night', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const n = L5.note(S.sub, { x: 960, y: 230, s: 1.1, w: 300, val: 'R100' }); const gr = loafGrid(S.sub, { x: 960, y: 640, n: 33, cols: 11, gap: 140, s: .19 }); const b = big(S, '2000: 33 LOAVES', { x: 960, y: 980, size: 72, color: GOLD });
  return { n, gr, b, k: at('33 loaves') };
}, (s, lt, t) => { L5.pop(s.n, lt, 0, { bob: 3, s: 1.1 }); s.gr.show(clamp((lt - .5) / (s.k - .2))); s.gr.lit(33); s.b.set(lt, s.k); });

cut(N('buys just five today', 14.1), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const n = L5.note(S.sub, { x: 960, y: 230, s: 1.1, w: 300, val: 'R100' }); const gr = loafGrid(S.sub, { x: 960, y: 640, n: 33, cols: 11, gap: 140, s: .19 }); const b = big(S, 'TODAY: 5 LOAVES', { x: 960, y: 980, size: 72, color: RED });
  return { n, gr, b };
}, (s, lt) => { L5.pop(s.n, lt, 0, { bob: 3, s: 1.1 }); s.gr.lit(Math.round(lerp(33, 5, E.ioC(clamp((lt - .3) / 1.2))))); s.b.set(lt, .9); });

cut(N('the note didnt change', 16.7), 'purple', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const n = L5.note(S.sub, { x: 960, y: 560, s: 2.2, w: 300, val: 'R100' }); const st = L5.stamp(S.ui, 'SAME NOTE', { x: 960, y: 860, size: 80, col: GOLD, rot: -5 }); return { n, st };
}, (s, lt) => { L5.pop(s.n, lt, 0, { bob: 6, s: 2.2, sway: 2 }); s.st.set(lt, .5); });

cut(N('what it buys did', 18.1), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const l = L5.loaf(S.sub, { x: 960, y: 800, s: 1.2, slices: 10 }); const c = chip(S, 'WHAT R100 BUYS', 960, 260, '#fff', 56); return { l, c };
}, (s, lt, t) => { L5.pop(s.l, lt, 0, { bob: 2, s: 1.2 }); s.l.keep(1 - .85 * E.ioC(clamp((lt - .3) / 1.2))); tk(s.l, t); s.c.set(lt, .1); });

cut(N('thats inflation and right now', 19.8), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [2, 2.4, 3, 3.3, 4.2, 5, 5.6, 6.6, 8, 9.5, 11], { x: 260, y: 900, w: 1400, h: 560, col: RED, max: 12 }); const st = L5.stamp(S.ui, 'INFLATION', { x: 960, y: 300, size: 120, col: YEL, rot: -6 }); return { ch, st };
}, (s, lt) => { s.ch.draw(clamp(lt / 1.4)); s.st.set(lt, .2); });

cut(N('the same thing to the money', 22.1), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 760, y: 960, s: 1.2, col: GOLD }); const c = chip(S, 'YOUR SAVINGS', 1350, 420, GOLD, 60); const c2 = chip(S, 'BUY A LITTLE LESS EVERY YEAR', 1350, 560, '#fff', 40); return { j, c, c2 };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2, s: 1.2 }); s.j.level(1 - .5 * clamp((lt - .6) / 2)); tk(s.j, t); s.c.set(lt, .2); s.c2.set(lt, .9); });

cut(N('meet thembi', 25.6), 'sunset', { ground: 'city', cam: { z0: 1.04, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = thembi(S.sub, { x: 520, y: 1010, s: 1.45 }); const p = photo(S, 'cbd', { x: 1300, y: 420, w: 720, h: 480, rot: 2 }); const c = chip(S, 'THEMBI · JOHANNESBURG', 1300, 760, '#fff', 50); const fl = FLAG(S, 'za', 930, 760, 34);
  const n = small(S, 'AN ILLUSTRATION, NOT A REAL PERSON', 1300, 860); return { f, p, c, fl, n };
}, (s, lt, t) => { s.f.set(t, { pose: 'wave', expr: 'smile' }); s.p.set(lt, .1); s.c.set(lt, .5); L5.pop(s.fl, lt, .7, { bob: 2 }); s.n.set(lt, 1); });

cut(N('in the year 2000 she put', 28.3), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.07 }, stars: 70 }, (S, at, a) => {
  const f = thembiYoung(S.sub, { x: 560, y: 1010, s: 1.3 }); const tn = L5.tin(S.sub, { x: 1250, y: 940, s: 1.0, col: BLUE }); const n = L5.note(S.sub, { x: 0, y: 0, parent: tn.inside, w: 300, val: 'R100' });
  const b = big(S, '2000', { x: 1250, y: 240, size: 120, color: GOLD }); return { f, tn, n, b, k: at('biscuit tin') };
}, (s, lt, t) => { s.f.set(t, { pose: 'give', expr: 'smile' }); s.tn.open(1 - clamp((lt - s.k - .8) / .6)); tk(s.tn, t); L5.T(s.n, 0, lerp(-260, 40, E.ioC(clamp((lt - .5) / 1.4))), 0, 1); s.b.set(lt, .1); });

cut(N('her emergency money', 33.7), 'night', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const tn = L5.tin(S.sub, { x: 960, y: 900, s: 1.3, col: BLUE }); const c = chip(S, 'EMERGENCY MONEY', 960, 260, GOLD, 64); return { tn, c };
}, (s, lt, t) => { L5.pop(s.tn, lt, 0, { bob: 2, s: 1.3 }); tk(s.tn, t); s.c.set(lt, .2); });

cut(N('safe she thought', 35.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const tn = L5.tin(S.sub, { x: 600, y: 920, s: .9, col: BLUE }); const y = counter(S, { x: 1300, y: 520, size: 220, color: '#fff', from: 2000, to: 2026, width: 800 }); const c = chip(S, 'THE YEARS PASS', 1300, 760, '#fff', 44); return { tn, y, c };
}, (s, lt, t) => { L5.pop(s.tn, lt, 0, { bob: 2, s: .9 }); tk(s.tn, t); s.y.set(lt, 0); s.y.run(lt, .2, 1.4); s.c.set(lt, .4); });

cut(N('this year she opened the tin', 36.9), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const f = thembi(S.sub, { x: 560, y: 1010, s: 1.3 }); const tn = L5.tin(S.sub, { x: 1250, y: 940, s: 1.0, col: BLUE }); const n = L5.note(S.sub, { x: 0, y: 0, parent: tn.inside, w: 300, val: 'R100' });
  const b = big(S, '2026', { x: 1250, y: 240, size: 120, color: GOLD }); return { f, tn, n, b };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'smile' }); s.tn.open(clamp((lt - .3) / .6)); tk(s.tn, t); L5.T(s.n, 0, lerp(40, -230, E.outB(clamp((lt - .8) / .8))), Math.sin(lt * 2) * 4, 1); s.b.set(lt, .1); });

cut(N('the 100 rand was still there', 38.8), 'sunset', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const n = L5.note(S.sub, { x: 960, y: 520, s: 2.1, w: 300, val: 'R100' }); const c = chip(S, 'STILL R100 ✓', 960, 840, GREEN, 64); return { n, c };
}, (s, lt) => { L5.pop(s.n, lt, 0, { bob: 6, s: 2.1, sway: 3 }); s.c.set(lt, .6); });

cut(N('she took it to the shop', 42.6), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.05, x0: 40, x1: -40 }, stars: 20 }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 1300, y: 960, s: 1.05, sign: 'SHOP', col: ORANGE }); const f = thembi(S.sub, { x: 500, y: 1010, s: 1.2 }); return { sh, f };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 1, s: 1.05 }); tk(s.sh, t); s.f.set(t, { pose: 'stand', walk: lt, x: 420 + lt * 140 }); });

cut(N('came home with five loaves', 44.2), 'teal', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 20 }, (S, at, a) => {
  const gr = loafGrid(S.sub, { x: 960, y: 560, n: 5, cols: 5, gap: 300, s: .42 }); const b = big(S, '5 LOAVES', { x: 960, y: 880, size: 110, color: GOLD }); return { gr, b };
}, (s, lt) => { s.gr.show(clamp((lt + .2) / .9)); s.b.set(lt, .5); });

cut(N('so where did the other 28', 46.0), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 70 }, (S, at, a) => {
  const gr = loafGrid(S.sub, { x: 960, y: 560, n: 33, cols: 11, gap: 140, s: .19 }); gr.lit(5, .18); const b = big(S, '28 LOAVES?', { x: 960, y: 960, size: 110, color: RED }); return { gr, b };
}, (s, lt) => { s.gr.lit(5, .1 + .12 * Math.abs(Math.sin(lt * 2.2))); s.b.set(lt, .4); });

cut(N('nobody stole them', 49.0), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const p = photo(S, 'lock', { x: 640, y: 520, w: 640, h: 440, rot: -2 }); const tn = L5.tin(S.sub, { x: 1400, y: 900, s: .8, col: BLUE }); const c = chip(S, 'NOBODY STOLE THEM', 1400, 300, '#fff', 50);
  const c2 = chip(S, 'NOBODY TOUCHED THE TIN', 1400, 420, GOLD, 44); return { p, tn, c, c2, k: at('nobody touched') };
}, (s, lt, t) => { s.p.set(lt, 0); L5.pop(s.tn, lt, .1, { bob: 2, s: .8 }); tk(s.tn, t); s.c.set(lt, .1); s.c2.set(lt, s.k); });

cut(N('and yet most of thembis money', 51.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 40 }, (S, at, a) => {
  const n = L5.note(S.sub, { x: 560, y: 480, s: 2.0, w: 300, val: 'R100' }); const l = L5.loaf(S.sub, { x: 1320, y: 760, s: .9, slices: 10 }); const b = big(S, 'BUYING POWER LEFT: 15%', { x: 960, y: 960, size: 74, color: RED, width: 1300 }); const st = L5.stamp(S.ui, 'MOST OF IT GONE', { x: 1300, y: 260, size: 70, col: YEL, rot: 6 });
  return { n, l, b, st };
}, (s, lt, t) => { const q = E.ioC(clamp((lt - .3) / 1.6)); L5.T(s.n, 560, 480, 0, lerp(2.0, 1.4, q), lerp(1, .6, q)); s.l.keep(1 - .85 * q); tk(s.l, t); s.b.set(lt, .9); s.st.set(lt, 1.6); });

cut(N('by the end of this video', 54.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const c1 = chip(S, '1 · WHERE IT WENT', 960, 300, '#fff', 60); const c2 = chip(S, '2 · WHY BREAD COSTS R19.69', 960, 480, GOLD, 60); const c3 = chip(S, '3 · THE ONE NUMBER FOR YOUR SAVINGS', 960, 660, PINK, 60);
  const l = L5.loaf(S.sub, { x: 1640, y: 960, s: .45 }); return { c1, c2, c3, l, ks: [at('where it went'), at('why bread costs'), at('the one number')] };
}, (s, lt, t) => { s.c1.set(lt, s.ks[0] - .2); s.c2.set(lt, s.ks[1] - .2); s.c3.set(lt, s.ks[2] - .2); L5.pop(s.l, lt, .4, { bob: 3, s: .45 }); tk(s.l, t); });

cut(N('tells you whether your own savings', 59.8), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const ph = listPhone(S.sub, { x: 700, y: 560, s: .9, title: 'MY SAVINGS', rows: [['BALANCE', 'R10 000'], ['INTEREST', '?'], ['GROWING?', '?', '#fff1c4']], col: LILAC }); const ln = L5.lens(S.sub, { x: 1300, y: 520, s: 1.4 }); const q = big(S, '?', { x: 1300, y: 520, size: 200, color: GOLD });
  return { ph, ln, q };
}, (s, lt, t) => { L5.pop(s.ph, lt, 0, { bob: 3, s: .9 }); L5.pop(s.ln, lt, .2, { bob: 6, s: 1.4, sway: 4 }); s.q.set(lt, .5); });

cut(N('lets start from zero', 63.8), 'night', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 960, y: 480, r: 190, label: '0' }); const b = big(S, "LET'S START FROM ZERO", { x: 960, y: 800, size: 96, color: GOLD }); cue(a + .1, 'whoosh', .25); return { co, b };
}, (s, lt) => { L5.T(s.co, 960, 480 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.2))); s.b.set(lt, .2); }, { chap: 1, in: 'zoom' });

// ===================== CH1: the lesson (purple) =====================
cut(N('heres the lesson of this whole story', 65.4), 'purple', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const bk = L5.book(S.sub, { x: 700, y: 620, s: 1.0, col: LILAC, title: 'THE LESSON', sub: 'ONE MONEY RULE' }); const st = L5.stamp(S.ui, 'THE LESSON', { x: 1360, y: 420, size: 90, col: GOLD, rot: -6 }); cue(a, 'whoosh', .22); return { bk, st };
}, (s, lt, t) => { L5.pop(s.bk, lt, 0, { bob: 3 }); s.bk.open(0); tk(s.bk, t); s.st.set(lt, .6); }, { chap: 1 });

cut(N('money that sits still', 68.9), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const tn = L5.tin(S.sub, { x: 640, y: 920, s: 1.0, col: BLUE }); const zz = [0, 1, 2].map(i => big(S, 'z', { x: 760 + i * 70, y: 520 - i * 70, size: 70 + i * 20, color: '#fff', width: 200 }));
  const b = big(S, 'MONEY THAT<br>SITS STILL…', { x: 1360, y: 480, size: 100, color: '#fff', width: 900 }); return { tn, zz, b };
}, (s, lt, t) => { L5.pop(s.tn, lt, 0, { bob: 1 }); tk(s.tn, t); s.zz.forEach((z, i) => z.set(lt, .3 + i * .3)); s.b.set(lt, .2); });

cut(N('it shrinks', 71.8), 'ember', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const n = L5.note(S.sub, { x: 960, y: 520, s: 2.0, w: 300, val: 'R100' }); const st = L5.stamp(S.ui, 'SHRINKS', { x: 960, y: 860, size: 110, col: RED, rot: -4 }); return { n, st };
}, (s, lt) => { const q = E.ioC(clamp((lt - .1) / 1)); L5.T(s.n, 960, 520, 0, lerp(2.0, 1.1, q)); s.st.set(lt, .3); });

cut(N('every year prices go up', 73.0), 'purple', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const bs = L5.basket(S.sub, { x: 700, y: 900, s: 1.1, col: PINK }); const co = L5.coin(S.sub, { x: 1350, y: 520, r: 130, label: 'R1' }); const c = chip(S, 'EVERY RAND BUYS A LITTLE LESS', 1350, 820, '#fff', 44);
  const p = photo(S, 'aisle', { x: 1600, y: 300, w: 400, h: 270, rot: 4 }); return { bs, co, c, p, k: at('so every rand') };
}, (s, lt) => { L5.pop(s.bs, lt, 0, { bob: 2, s: 1.1 }); s.bs.keep(1 - .5 * clamp((lt - s.k) / 2)); L5.T(s.co, 1350, 520 + Math.sin(lt * 2) * 6, 0, lerp(1, .7, clamp((lt - s.k) / 2))); s.c.set(lt, s.k); s.p.set(lt, .3); });

cut(N('to protect your savings they have to grow', 77.7), 'mint', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const rb = L5.rateBars(S.sub, { x: 760, y: 860, s: 1, bars: [{ label: 'PRICES', val: 5, text: 'PRICES ↑', col: RED }, { label: 'YOUR SAVINGS', val: 5.6, text: 'AT LEAST ↑', col: GREEN }], max: 7, H: 500, w: 230, gap: 160 });
  const c = chip(S, 'GROW AT LEAST AS FAST AS PRICES', 1300, 220, GOLD, 48); return { rb, c };
}, (s, lt) => { s.rb.set(clamp((lt - .2) / 1.2)); s.c.set(lt, .5); });

cut(N('thembis tin grew at zero', 82.5), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const tn = L5.tin(S.sub, { x: 700, y: 920, s: 1.1, col: BLUE }); const b = big(S, '0%', { x: 1350, y: 520, size: 300, color: RED, width: 800 }); return { tn, b };
}, (s, lt, t) => { L5.pop(s.tn, lt, 0, { bob: 1, s: 1.1 }); tk(s.tn, t); s.b.set(lt, .3); });

cut(N('to see why prices keep rising', 84.7), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const j = journey(S.sub, { x: 960, y: 520, s: .95 }); const b = big(S, 'FROM THE FIELD TO THE SHELF', { x: 960, y: 960, size: 70, color: GOLD }); return { j, b, k: at('field to the shelf') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 1, s: .95 }); s.j.go(clamp((lt - .6) / 5.2)); s.b.set(lt, s.k - .6); }, { in: 'zoom' });

// ===================== CH2: the loaf's journey (sunset / teal) =====================
cut(N('our loaf starts as wheat', 91.3), 'sunset', { ground: 'hills', cam: { z0: 1.08, z1: 1.0, x0: 40, x1: -40 }, stars: 20 }, (S, at, a) => {
  const w = L5.wheat(S.sub, { x: 960, y: 1060, s: 1.1, n: 22, w: 1900, h: 520 }); const c = chip(S, 'STOP 1 · THE FIELD', 960, 200, WHEAT, 60); cue(a, 'whoosh', .22); return { w, c };
}, (s, lt, t) => { s.w.tick(t); s.c.set(lt, .3); }, { chap: 1 });

cut(N('a lot of south africas wheat', 93.1), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.05 }, stars: 20 }, (S, at, a) => {
  const p = photo(S, 'road', { x: 700, y: 480, w: 820, h: 540, rot: -2 }); const c = chip(S, 'WESTERN CAPE', 1440, 420, '#fff', 60); const fl = FLAG(S, 'za', 1440, 560, 46);
  const w = L5.wheat(S.sub, { x: 1440, y: 1060, s: .6, n: 10, w: 700, h: 400 }); return { p, c, fl, w };
}, (s, lt, t) => { s.p.set(lt, 0); s.c.set(lt, .5); L5.pop(s.fl, lt, .7, { bob: 2 }); s.w.tick(t); });

cut(N('but we dont grow enough', 96.1), 'sunset', { ground: 'hills', cam: { z0: 1.05, z1: 1.0 }, stars: 20 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 760, y: 960, s: 1.2, col: WHEAT }); const b = big(S, 'NOT ENOUGH', { x: 1350, y: 500, size: 120, color: '#fff', width: 900 }); return { j, b };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2, s: 1.2 }); s.j.level(.5); tk(s.j, t); s.b.set(lt, .3); });

cut(N('according to grain sa about half', 98.0), 'teal', { ground: 'waves', cam: { z0: 1.0, z1: 1.06 }, stars: 20 }, (S, at, a) => {
  const sh = L5.ship(S.sub, { x: 640, y: 760, s: .9, cols: [WHEAT, WHEAT, ORANGE, WHEAT, CYAN] }); const lg = logo(S, 'grain', { x: 1450, y: 320, from: 'right' }); const b = big(S, 'ABOUT HALF IS IMPORTED', { x: 1300, y: 720, size: 76, color: GOLD, width: 1000 });
  const c = chip(S, 'STOP 2 · THE PORT', 640, 200, CYAN, 50); return { sh, lg, b, c, k: at('about half') };
}, (s, lt, t) => { tk(s.sh, t); s.lg.set(lt, .1); s.b.set(lt, s.k); s.c.set(lt, .4); });

cut(N('so the price of your bread depends', 102.6), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const gl = L5.globe(S.sub, { x: 700, y: 560, s: 1.0, r: 300 }); const c = chip(S, 'WORLD WHEAT PRICES', 1380, 420, WHEAT, 54); const p = photo(S, 'wheat1', { x: 1400, y: 720, w: 520, h: 340, rot: 3 }); return { gl, c, p };
}, (s, lt, t) => { L5.pop(s.gl, lt, 0, { bob: 2 }); tk(s.gl, t); s.c.set(lt, .4); s.p.set(lt, .7); });

cut(N('and on how strong the rand', 106.0), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 700, s: 1.0 }); const c = chip(S, 'THE RAND vs THE DOLLAR', 960, 220, '#fff', 56); return { ss, c };
}, (s, lt, t) => { L5.pop(s.ss, lt, 0, { bob: 1 }); s.ss.tick(t); s.c.set(lt, .3); });

cut(N('heres the surprise', 109.6), 'magenta', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const p = photo(S, 'wheat3', { x: 700, y: 520, w: 640, h: 640, rot: -3 }); const st = L5.stamp(S.ui, 'THE SURPRISE', { x: 1380, y: 520, size: 90, col: GOLD, rot: 5 }); return { p, st };
}, (s, lt) => { s.p.set(lt, 0); s.st.set(lt, .3); });

cut(N('the wheat itself is a small part', 111.0), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const st = stack(S); const c = chip(S, 'THE WHEAT: A SMALL PART', 1380, 220, WHEAT, 50); return { st, c };
}, (s, lt, t) => { s.st.set(clamp(.17 + 0 * lt)); tk(s.st, t); s.c.set(lt, .4); });

cut(N('grain sas chief executive told', 113.9), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const ch = L5.chair(S.sub, { x: 700, y: 980, s: 1.0, col: LILAC, name: 'GRAIN SA CEO' }); const lg = logo(S, 'grain', { x: 1400, y: 380, from: 'right' }); const c = chip(S, 'AT THE SAHRC FOOD INQUIRY, JULY 2026', 1400, 700, '#fff', 40); return { ch, lg, c };
}, (s, lt) => { L5.pop(s.ch, lt, 0, { bob: 1 }); s.lg.set(lt, .2); s.c.set(lt, .9); });

cut(N('that wheat makes up less', 116.7), 'magenta', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const ch = L5.chair(S.sub, { x: 360, y: 980, s: .8, col: LILAC, name: 'GRAIN SA CEO' }); const r = rec(S, { x: 1150, y: 520, w: 1240, source: 'TimesLIVE', date: '7 Jul 2026 (SAHRC food inquiry)', quote: 'wheat accounts for less than 20% of the price of a loaf of bread', hl: ['less than 20%'] });
  return { ch, r, k: at('less than twenty') };
}, (s, lt) => { L5.pop(s.ch, lt, 0, { bob: 1, s: .8 }); s.r.set(lt, .2, { hlAt: [s.k] }); });

cut(N('on a loaf of almost 20 rand', 120.8), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const l = L5.loaf(S.sub, { x: 760, y: 820, s: 1.1, slices: 10 }); const hl = sv('rect', { x: 760 - 280 * 1.1, y: 820 - 330 * 1.1, width: 112 * 1.1, height: 340 * 1.1, rx: 20, fill: GOLD, opacity: .55 }, S.sub.svg);
  const b = big(S, 'LESS THAN R4', { x: 1430, y: 480, size: 100, color: GOLD, width: 900 }); const c = small(S, '20% OF R19.69 = R3.94', 1430, 640); return { l, hl, b, c, k: at('less than 4') };
}, (s, lt, t) => { L5.pop(s.l, lt, 0, { bob: 2, s: 1.1 }); tk(s.l, t); s.hl.setAttribute('opacity', (.55 * clamp((lt - .5) / .4) * (.8 + .2 * Math.sin(lt * 4))).toFixed(2)); s.b.set(lt, s.k - .4); s.c.set(lt, s.k + .4); });

cut(N('so where does the rest go', 124.6), 'sunset', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const st = stack(S); const q = big(S, 'THE OTHER R16?', { x: 1350, y: 480, size: 96, color: '#fff', width: 900 }); return { st, q };
}, (s, lt, t) => { s.st.set(.17); tk(s.st, t); s.q.set(lt, .3); });

cut(N('the wheat goes to a mill', 126.6), 'navy', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const m = L5.mill(S.sub, { x: 860, y: 990, s: 1.0, roof: BLUE }); const c = chip(S, 'STOP 3 · THE MILL', 960, 200, LILAC, 56); const p = photo(S, 'flour', { x: 1560, y: 520, w: 460, h: 320, rot: 4 }); return { m, c, p, k: at('into flour') };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.tick(t); s.c.set(lt, .2); s.p.set(lt, s.k - .2); });

cut(N('the flour goes to a bakery', 129.8), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 20 }, (S, at, a) => {
  const o = L5.oven(S.sub, { x: 960, y: 980, s: 1.0 }); const c = chip(S, 'STOP 4 · THE BAKERY', 960, 180, ORANGE, 56); const c2 = chip(S, '⚡ ELECTRICITY', 1600, 420, YEL, 50); return { o, c, c2, k: at('electricity') };
}, (s, lt, t) => { L5.pop(s.o, lt, 0, { bob: 1 }); s.o.tick(t); s.o.bake(clamp(lt / 3)); s.c.set(lt, .2); s.c2.set(lt, s.k - .2); });

cut(N('and people are paid to mix', 133.2), 'ember', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 20 }, (S, at, a) => {
  const b1 = baker(S.sub, { x: 420, y: 1010, s: 1.15 }); const b2 = baker(S.sub, { x: 760, y: 1010, s: 1.1, skin: '#c48a64', female: true, hair: 'bun', seed: 21 }); const p = photo(S, 'loaves', { x: 1380, y: 500, w: 620, h: 620, rot: 3 });
  const c = chip(S, 'WAGES', 600, 240, '#fff', 56); return { b1, b2, p, c };
}, (s, lt, t) => { s.b1.set(t, { pose: 'hold', expr: 'smile' }); s.b2.set(t + .4, { pose: 'present', expr: 'smile' }); s.p.set(lt, .1); s.c.set(lt, .4); });

cut(N('the loaf is wrapped in plastic', 136.6), 'purple', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const l = L5.loaf(S.sub, { x: 960, y: 800, s: 1.3 }); const c = chip(S, 'PACKAGING', 960, 220, PINK, 56); return { l, c };
}, (s, lt, t) => { L5.pop(s.l, lt, 0, { bob: 3, s: 1.3 }); tk(s.l, t); s.c.set(lt, .2); });

cut(N('loaded onto a truck', 138.0), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.04, x0: 60, x1: -60 }, stars: 20 }, (S, at, a) => {
  const tr = L5.truck(S.sub, { x: 900, y: 960, s: 1.0, col: PINK, label: 'BREAD' }); const c = chip(S, 'STOP 5 · THE TRUCK', 960, 200, PINK, 56); return { tr, c };
}, (s, lt, t) => { s.tr.tick(t, 1.2); L5.T(s.tr, 600 + lt * 160, 960, 0, 1); s.c.set(lt, .2); });

cut(N('according to agbiz eighty', 141.2), 'sunset', { ground: 'hills', cam: { z0: 1.05, z1: 1.0 }, stars: 20 }, (S, at, a) => {
  const lg = logo(S, 'agbiz', { x: 520, y: 380, from: 'left' }); const b = big(S, '80-90% OF FOOD<br>TRAVELS BY ROAD', { x: 1300, y: 420, size: 84, color: GOLD, width: 1000 }); const tr = L5.truck(S.sub, { x: 1300, y: 960, s: .7, col: ORANGE });
  return { lg, b, tr, k: at('eighty') };
}, (s, lt, t) => { s.lg.set(lt, 0); s.b.set(lt, s.k); s.tr.tick(t, 1); });

cut(N('then the shop pays rent', 145.8), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 20 }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 700, y: 980, s: 1.0, sign: 'SHOP', col: CYAN }); const p = photo(S, 'store', { x: 1400, y: 440, w: 640, h: 420, rot: 2 }); const c = chip(S, 'STOP 6 · RENT · STAFF · POWER', 1400, 780, CYAN, 44);
  return { sh, p, c };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 1 }); tk(s.sh, t); s.p.set(lt, .2); s.c.set(lt, .6); });

cut(N('and adds its margin', 149.0), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ti = L5.till(S.sub, { x: 760, y: 860, s: 1.0, col: BLUE, screen: 'R19.69' }); const c = chip(S, 'MARGIN', 1350, 500, GOLD, 70); return { ti, c };
}, (s, lt) => { L5.pop(s.ti, lt, 0, { bob: 2 }); s.ti.open(clamp((lt - .3) / .6)); s.c.set(lt, .4); });

cut(N('and then theres tax', 150.9), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const lg = logo(S, 'sars', { x: 960, y: 420, from: 'up' }); const st = L5.stamp(S.ui, 'VAT', { x: 960, y: 780, size: 120, col: GOLD, rot: -5 }); return { lg, st };
}, (s, lt) => { s.lg.set(lt, 0); s.st.set(lt, .7); });

cut(N('brown bread is zerorated', 152.8), 'mint', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const l = L5.loaf(S.sub, { x: 700, y: 860, s: 1.0, kind: 'brown' }); const p = photo(S, 'brown', { x: 1400, y: 400, w: 560, h: 380, rot: 3 }); const b = big(S, 'BROWN: VAT 0%', { x: 1400, y: 760, size: 90, color: GREEN, width: 900 });
  return { l, p, b };
}, (s, lt, t) => { L5.pop(s.l, lt, 0, { bob: 2 }); tk(s.l, t); s.p.set(lt, .2); s.b.set(lt, .6); });

cut(N('white bread isnt', 157.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const l = L5.loaf(S.sub, { x: 760, y: 860, s: 1.0 }); const b = big(S, 'WHITE: VAT 15%', { x: 1380, y: 520, size: 96, color: YEL, width: 900 }); return { l, b };
}, (s, lt, t) => { L5.pop(s.l, lt, 0, { bob: 2 }); tk(s.l, t); s.b.set(lt, .2); });

cut(N('we worked it out', 159.0), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'pen', { x: 560, y: 520, w: 640, h: 440, rot: -3 }); const b1 = big(S, 'R19.69 × 15 ÷ 115', { x: 1340, y: 420, size: 80, color: '#fff', width: 1000 }); const b2 = big(S, '= R2.57 VAT', { x: 1340, y: 600, size: 110, color: GOLD, width: 1000 });
  const c = chip(S, 'WE CHECKED', 1340, 800, PINK, 44); return { p, b1, b2, c, k: at('2 rand 57') };
}, (s, lt) => { s.p.set(lt, 0); s.b1.set(lt, .6); s.b2.set(lt, s.k - .3); s.c.set(lt, .2); });

cut(N('about 2 rand 57 is vat', 162.9), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const l = L5.loaf(S.sub, { x: 760, y: 820, s: 1.1, slices: 10 }); const hl = sv('rect', { x: 760 + 280 * 1.1 - 73 * 1.1, y: 820 - 330 * 1.1, width: 73 * 1.1, height: 340 * 1.1, rx: 18, fill: '#ffffff', opacity: 0 }, S.sub.svg);
  const b = big(S, 'R2.57 = VAT', { x: 1450, y: 460, size: 110, color: GOLD, width: 900 }); const c = chip(S, 'ON A R19.69 WHITE LOAF', 1450, 640, '#fff', 44); return { l, hl, b, c };
}, (s, lt, t) => { L5.pop(s.l, lt, 0, { bob: 2, s: 1.1 }); tk(s.l, t); s.hl.setAttribute('opacity', (.6 * clamp((lt - .3) / .4) * (.8 + .2 * Math.sin(lt * 4))).toFixed(2)); s.b.set(lt, .2); s.c.set(lt, .6); });

cut(N('now think about every step', 166.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const st = stack(S, { x: 640 }); return { st };
}, (s, lt, t) => { s.st.set(clamp((lt - .1) / 2.4)); tk(s.st, t); });

cut(N('wages diesel electricity rent packaging', 169.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const ws = ['WAGES', 'DIESEL', 'ELECTRICITY', 'RENT', 'PACKAGING']; const cols = [ORANGE, PINK, YEL, CYAN, LILAC];
  const cs = ws.map((w, i) => L5.tag(S.ui, w + ' ↑', { x: 560 + (i % 3) * 400 + (i > 2 ? 200 : 0), y: i > 2 ? 640 : 400, size: 64, bg: cols[i] })); return { cs, ks: ['wages', 'diesel', 'electricity', 'rent', 'packaging'].map(w => at(w)) };
}, (s, lt) => { s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .15)); });

cut(N('when each of those costs a little more', 173.7), 'purple', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const st = stack(S, { x: 640, total: '' }); const pt = L5.priceTag(S.sub, { x: 1420, y: 300, s: 1.3, text: 'R19.14' }); const c = small(S, 'OCT 2025 → OCT 2026 (NAMC)', 1420, 760); return { st, pt, c, k: at('a little more too') };
}, (s, lt, t) => { s.st.set(1); tk(s.st, t); const g = 1 + .05 * E.ioC(clamp((lt - .5) / 2)); s.st.setAttribute('transform', `translate(640,980) scale(1,${g.toFixed(3)})`); L5.pop(s.pt, lt, 0, { bob: 2, s: 1.3 }); tk(s.pt, t); s.pt.label.textContent = lt > s.k - .4 ? 'R19.69' : 'R19.14'; s.c.set(lt, .6); });

cut(N('and when that happens across', 179.4), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const bs = L5.basket(S.sub, { x: 700, y: 920, s: 1.1, col: ORANGE }); const tags = ['R', 'R', 'R'].map((r, i) => L5.priceTag(S.sub, { x: 1180 + i * 220, y: 300 + i * 30, s: .9, text: ['FOOD ↑', 'RENT ↑', 'TAXI ↑'][i], col: [YEL, CYAN, PINK][i] }));
  const st = L5.stamp(S.ui, 'INFLATION', { x: 1400, y: 820, size: 100, col: YEL, rot: -5 }); return { bs, tags, st, k: at('what we call inflation') };
}, (s, lt, t) => { L5.pop(s.bs, lt, 0, { bob: 2, s: 1.1 }); s.tags.forEach((g, i) => { L5.pop(g, lt, .3 + i * .3, { bob: 2, s: .9 }); tk(g, t + i); }); s.st.set(lt, s.k); });

// ===================== CH3: inflation, measured (navy / magenta) =====================
cut(N('so how is inflation measured', 185.4), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ln = L5.lens(S.sub, { x: 700, y: 560, s: 1.6 }); const b = big(S, 'HOW IS IT MEASURED?', { x: 1300, y: 500, size: 84, color: '#fff', width: 1000 }); cue(a, 'whoosh', .22); return { ln, b };
}, (s, lt, t) => { L5.pop(s.ln, lt, 0, { bob: 6, s: 1.6, sway: 4 }); s.b.set(lt, .3); }, { chap: 1 });

cut(N('every month statistics south africa', 187.8), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'stats', { x: 1420, y: 300, from: 'right' }); const bs = L5.basket(S.sub, { x: 700, y: 900, s: 1.2, col: BLUE }); const c = chip(S, 'A BASKET OF PRICES, EVERY MONTH', 1380, 640, GOLD, 44); return { lg, bs, c, k: at('basket') };
}, (s, lt) => { s.lg.set(lt, 0); L5.pop(s.bs, lt, .2, { bob: 2, s: 1.2 }); s.c.set(lt, s.k); });

cut(N('food rent transport electricity', 193.8), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const bs = L5.basket(S.sub, { x: 960, y: 860, s: .9, col: BLUE }); const ws = ['FOOD', 'RENT', 'TRANSPORT', 'ELECTRICITY', 'SCHOOL FEES', 'INSURANCE']; const pos = [[380, 300], [960, 220], [1540, 300], [360, 620], [1560, 620], [960, 1000]];
  const cs = ws.map((w, i) => L5.tag(S.ui, w, { x: pos[i][0], y: pos[i][1], size: 54, bg: [YEL, CYAN, PINK, ORANGE, GREEN, LILAC][i] })); return { bs, cs, ks: ['food', 'rent', 'transport', 'electricity', 'school', 'insurance'].map(w => at(w)) };
}, (s, lt) => { L5.pop(s.bs, lt, 0, { bob: 2, s: .9 }); s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .15)); });

cut(N('then it compares the basket', 198.9), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const b1 = L5.basket(S.sub, { x: 560, y: 880, s: .85, col: LILAC }); const b2 = L5.basket(S.sub, { x: 1360, y: 880, s: .85, col: PINK }); const c1 = chip(S, 'NOV 2025', 560, 360, '#fff', 54); const c2 = chip(S, 'NOV 2026', 1360, 360, GOLD, 54);
  const arr = big(S, '→', { x: 960, y: 700, size: 160, color: '#fff', width: 300 }); return { b1, b2, c1, c2, arr };
}, (s, lt) => { L5.pop(s.b1, lt, 0, { bob: 2, s: .85 }); L5.pop(s.b2, lt, .5, { bob: 2, s: .85 }); s.c1.set(lt, .2); s.c2.set(lt, .7); s.arr.set(lt, .4); });

cut(N('in november 2026 the answer', 201.8), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const d = docImg(S, 'doc_cpi_key.png', 'Stats SA, CPI November 2026 (P0141), 15 Dec 2026', { x: 640, y: 540, w: 760, h: 233, rot: -2 }); const b = big(S, '5.4%', { x: 1420, y: 500, size: 260, color: GOLD, width: 800 }); const c = chip(S, 'INFLATION · NOV 2026', 1420, 720, '#fff', 44);
  return { d, b, c, k: at('54') };
}, (s, lt) => { s.d.set(lt, 0); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('that was the highest rate since', 206.2), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const data = [3.5, 3.0, 3.1, 4.0, 4.5, 5.0, 4.3, 4.4, 4.5, 5.2, 5.4]; const pb = priceBars(S.sub, { x: 960, y: 860, data: data.map((v, i) => ({ v, t: v.toFixed(1), label: 'JFMAMJJASON'[i], col: i === 10 ? GOLD : LILAC })), max: 6, H: 500, w: 100, gap: 34 });
  const c = chip(S, 'HIGHEST SINCE FEBRUARY 2024', 960, 200, GOLD, 50); const sm = small(S, 'STATS SA · 2026, MONTH BY MONTH', 960, 990); return { pb, c, sm };
}, (s, lt) => { s.pb.grow(clamp((lt + .2) / 1.6)); s.c.set(lt, .6); s.sm.set(lt, .3); });

cut(N('in simple terms things that cost', 209.5), 'navy', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pt = L5.priceTag(S.sub, { x: 960, y: 300, s: 2.0, text: 'R100' }); const c = chip(S, 'A YEAR AGO', 960, 900, '#fff', 50); const p = photo(S, 'carts', { x: 1620, y: 640, w: 380, h: 300, rot: 4 }); return { pt, c, p };
}, (s, lt, t) => { L5.pop(s.pt, lt, 0, { bob: 2, s: 2.0 }); tk(s.pt, t); s.c.set(lt, .4); s.p.set(lt, .2); });

cut(N('now cost about 105', 213.2), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const bs = L5.basket(S.sub, { x: 640, y: 920, s: 1.0, col: PINK }); const pt = L5.priceTag(S.sub, { x: 1300, y: 260, s: 1.8, text: 'R105.40', col: RED, tc: '#fff' }); const c = chip(S, '+5.4% ON AVERAGE', 1300, 820, GOLD, 50); return { bs, pt, c };
}, (s, lt, t) => { L5.pop(s.bs, lt, 0, { bob: 2 }); L5.pop(s.pt, lt, .2, { bob: 2, s: 1.8 }); tk(s.pt, t); s.c.set(lt, .8); });

cut(N('but heres the twist', 217.0), 'magenta', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const p = photo(S, 'bread1', { x: 640, y: 540, w: 640, h: 460, rot: -2 }); const st = L5.stamp(S.ui, 'THE TWIST', { x: 1380, y: 480, size: 110, col: GOLD, rot: -6 }); return { p, st };
}, (s, lt) => { s.p.set(lt, 0); s.st.set(lt, .2); });

cut(N('food prices hardly moved', 218.4), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const bs = L5.basket(S.sub, { x: 700, y: 920, s: 1.1, col: GREEN }); const b = big(S, 'FOOD: HARDLY MOVED', { x: 1360, y: 440, size: 90, color: GREEN, width: 1000 }); return { bs, b };
}, (s, lt) => { L5.pop(s.bs, lt, 0, { bob: 2, s: 1.1 }); s.b.set(lt, .2); });

cut(N('food and drinks rose only', 220.6), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const rb = L5.rateBars(S.sub, { x: 860, y: 860, bars: [{ label: 'ALL PRICES', val: 5.4, col: RED }, { label: 'FOOD + DRINKS', val: 1.3, col: GREEN }], max: 6, H: 520, w: 240, gap: 180 });
  const sm = small(S, 'STATS SA · YEAR TO NOVEMBER 2026', 1560, 960); const p = photo(S, 'store', { x: 1560, y: 420, w: 480, h: 320, rot: 3 }); return { rb, sm, p };
}, (s, lt) => { s.rb.set(clamp(lt / 1.2)); s.sm.set(lt, .4); s.p.set(lt, .6); });

cut(N('and cereal products the group', 223.4), 'teal', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const rb = L5.rateBars(S.sub, { x: 760, y: 640, bars: [{ label: 'FOOD + DRINKS', val: 1.3, col: GREEN }, { label: 'CEREALS', val: -0.8, text: '−0.8%', col: CYAN }], max: 4, H: 380, w: 240, gap: 180 });
  const p = photo(S, 'flour', { x: 1450, y: 640, w: 480, h: 340, rot: 3 }); const c = chip(S, 'CHEAPER THAN A YEAR AGO', 1450, 300, CYAN, 46); return { rb, p, c, k: at('cheaper') };
}, (s, lt) => { s.rb.set(clamp(lt / 1.4)); s.p.set(lt, .3); s.c.set(lt, s.k - .3); });

cut(N('the white loaf itself rose', 229.0), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const pt = L5.priceTag(S.sub, { x: 700, y: 300, s: 1.9, text: 'WHITE LOAF', col: '#ffffff' }); const b = big(S, '+2.9%', { x: 1380, y: 440, size: 200, color: GOLD, width: 800 }); const c = chip(S, 'IN ONE YEAR', 1380, 660, '#fff', 46); return { pt, b, c };
}, (s, lt, t) => { L5.pop(s.pt, lt, 0, { bob: 2, s: 1.9 }); tk(s.pt, t); s.b.set(lt, .4); s.c.set(lt, .8); });

cut(N('from 19 rand 14 to', 232.9), 'mint', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const d = docImg(S, 'doc_namc_bread.png', 'NAMC Food Basket, Nov 2026 (Stats SA prices)', { x: 760, y: 420, w: 1080, h: 232, rot: -1.5 }); const lg = logo(S, 'namc', { x: 1560, y: 820, w: 420, h: 180, from: 'right' });
  const b = big(S, 'R19.14 → R19.69', { x: 700, y: 760, size: 100, color: GOLD, width: 1100 }); const c = chip(S, '+2.9% IN A YEAR', 700, 920, '#fff', 50); return { d, lg, b, c, k: at('19 rand 14') };
}, (s, lt) => { s.d.set(lt, 0); s.lg.set(lt, .5); s.b.set(lt, s.k - .3); s.c.set(lt, .4); });

cut(N('why so gentle', 236.5), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0, x0: -40, x1: 40 }, stars: 20 }, (S, at, a) => {
  const w = L5.wheat(S.sub, { x: 960, y: 1060, s: 1.0, n: 20, w: 1900, h: 460 }); const b = big(S, 'BIGGEST GRAIN CROP EVER', { x: 960, y: 300, size: 96, color: '#fff' });
  return { w, b };
}, (s, lt, t) => { s.w.tick(t); s.b.set(lt, 1.3); });

cut(N('almost 22 million tonnes', 241.4), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 20 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 960, s: 1.2, col: WHEAT }); const b2 = big(S, '≈ 22 MILLION TONNES', { x: 1340, y: 440, size: 96, color: GOLD, width: 1100 });
  const c = small(S, 'AGBIZ: 21.9 MILLION TONNES (EWN, 17 DEC 2026)', 1340, 600); return { j, b2, c };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2, s: 1.2 }); s.j.level(clamp(.4 + lt / 2)); tk(s.j, t); s.b2.set(lt, .1); s.c.set(lt, .6); });

cut(N('so what pushed inflation up', 244.1), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const pu = L5.pump(S.sub, { x: 700, y: 980, s: 1.1, col: RED }); const q = big(S, 'WHAT PUSHED IT UP?', { x: 1340, y: 380, size: 80, color: '#fff', width: 1000 }); const b = big(S, 'FUEL', { x: 1340, y: 600, size: 200, color: RED, width: 900 });
  return { pu, q, b, k: at('fuel') };
}, (s, lt, t) => { L5.pop(s.pu, lt, 0, { bob: 1, s: 1.1 }); s.pu.num.textContent = 'FUEL'; tk(s.pu, t); s.q.set(lt, .2); s.b.set(lt, s.k - .1); });

cut(N('fuel prices were 452 higher', 246.9), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pu = L5.pump(S.sub, { x: 600, y: 980, s: 1.0, col: RED }); const b = big(S, '+45.2%', { x: 1330, y: 460, size: 230, color: GOLD, width: 1000 }); const c = chip(S, 'FUEL · IN ONE YEAR', 1330, 680, '#fff', 50); const sm = small(S, 'STATS SA · NOVEMBER 2026', 1330, 790);
  return { pu, b, c, sm, k: at('452') };
}, (s, lt, t) => { L5.pop(s.pu, lt, 0, { bob: 1 }); s.pu.num.textContent = '+45%'; tk(s.pu, t); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); s.sm.set(lt, s.k + .6); });

cut(N('and remember the truck', 251.1), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.05, x0: 60, x1: -60 }, stars: 20 }, (S, at, a) => {
  const tr = L5.truck(S.sub, { x: 900, y: 960, s: 1.0, col: PINK, label: 'BREAD' }); const c = chip(S, 'REMEMBER THE TRUCK?', 960, 220, '#fff', 56); return { tr, c };
}, (s, lt, t) => { s.tr.tick(t, 1.1); L5.T(s.tr, 640 + lt * 140, 960, 0, 1); s.c.set(lt, .2); });

cut(N('fuel doesnt stay at the petrol', 253.5), 'teal', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const pu = L5.pump(S.sub, { x: 360, y: 980, s: .8, col: RED }); pu.num.textContent = 'FUEL'; const sh = L5.shop(S.sub, { x: 1500, y: 980, s: .8, col: CYAN, sign: 'SHOP' }); const ln = L5.link(S.sub, 520, 700, 1320, 700, { col: GOLD, bend: -200, n: 6, width: 12 });
  const c = chip(S, 'FUEL TRAVELS INTO PRICES', 960, 260, GOLD, 50); return { pu, sh, ln, c };
}, (s, lt, t) => { L5.pop(s.pu, lt, 0, { bob: 1, s: .8 }); tk(s.pu, t); L5.pop(s.sh, lt, .1, { bob: 1, s: .8 }); tk(s.sh, t); s.ln.set(t, clamp(lt / .8)); s.c.set(lt, .9); });

cut(N('it travels into the price of everything', 255.8), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const items = ['BREAD', 'MILK', 'MAIZE', 'FRUIT'].map((w, i) => L5.priceTag(S.sub, { x: 420 + i * 360, y: 360, s: 1.1, text: w + ' ↑', col: [CRUST, '#ffffff', WHEAT, GREEN][i] })); const p = photo(S, 'store', { x: 960, y: 800, w: 620, h: 360, rot: -2 });
  return { items, p };
}, (s, lt, t) => { s.items.forEach((g, i) => { L5.pop(g, lt, .1 + i * .3, { bob: 2, s: 1.1 }); tk(g, t + i); }); s.p.set(lt, .6); });

cut(N('wandile sihlobo agbizs chief', 259.2), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const ch = L5.chair(S.sub, { x: 700, y: 980, s: 1.0, col: BLUE, name: 'AGBIZ CHIEF ECONOMIST' }); const lg = logo(S, 'agbiz', { x: 1400, y: 420, from: 'right' }); return { ch, lg };
}, (s, lt) => { L5.pop(s.ch, lt, 0, { bob: 1 }); s.lg.set(lt, .2); });

cut(N('expects food inflation to tick', 261.9), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const ch = L5.chair(S.sub, { x: 330, y: 980, s: .8, col: BLUE, name: 'AGBIZ CHIEF ECONOMIST' }); const lg = logo(S, 'agbiz', { x: 330, y: 330, w: 340, h: 220, from: 'left' });
  const r = rec(S, { x: 1180, y: 520, w: 1140, source: 'EWN · Wandile Sihlobo, Agbiz', date: '17 Dec 2026', quote: 'tick up in the second quarter of 2027', hl: ['tick up', 'second quarter of 2027'] }); return { ch, lg, r, ks: [at('tick up'), at('second quarter')] };
}, (s, lt) => { L5.pop(s.ch, lt, 0, { bob: 1, s: .8 }); s.lg.set(lt, .2); s.r.set(lt, .4, { hlAt: s.ks }); });

cut(N('to an average of four to five', 266.9), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const p = photo(S, 'cal', { x: 600, y: 520, w: 500, h: 620, rot: -3 }); const b = big(S, '4-5%', { x: 1340, y: 460, size: 230, color: GOLD, width: 900 }); const c = chip(S, 'FOOD INFLATION 2027 · A FORECAST', 1340, 700, '#fff', 44); return { p, b, c };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .3); s.c.set(lt, .7); });

cut(N('now step back and look at the long run', 269.4), 'night', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const y = counter(S, { x: 960, y: 420, size: 220, color: GOLD, from: 2000, to: 2026, width: 900 }); const l = L5.loaf(S.sub, { x: 960, y: 900, s: .6 }); const c = chip(S, 'THE LONG RUN', 960, 640, '#fff', 50); return { y, l, c };
}, (s, lt, t) => { s.y.set(lt, 0); s.y.run(lt, .2, 1.8); L5.pop(s.l, lt, .2, { bob: 3, s: .6 }); tk(s.l, t); s.c.set(lt, .4); });

cut(N('over 26 years the white loaf', 271.7), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const pb = priceBars(S.sub, { x: 960, y: 860, data: [{ v: 2.95, label: '2000' }, { v: 13.51, label: 'DEC 2019' }, { v: 18.68, label: 'JUL 2024' }, { v: 19.69, label: 'OCT 2026', col: RED }], max: 22, H: 540, w: 200, gap: 140 });
  const c = chip(S, 'THE WHITE LOAF, 26 YEARS', 960, 180, GOLD, 50); const sm = small(S, 'STATS SA DATA VIA BUSINESSTECH (2000, 2019, 2024) · NAMC (2026)', 960, 990); return { pb, c, sm };
}, (s, lt) => { s.pb.grow(clamp(lt / 4)); s.c.set(lt, .2); s.sm.set(lt, .6); }, { in: 'zoom' });

cut(N('thats more than six and a half', 278.0), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const l1 = L5.loaf(S.sub, { x: 420, y: 900, s: .3 }); const l2 = L5.loaf(S.sub, { x: 1100, y: 900, s: 1.2 }); const b = big(S, '× 6.7', { x: 1560, y: 360, size: 200, color: GOLD, width: 700 }); const c1 = chip(S, 'R2.95', 420, 580, '#fff', 44); const c2 = chip(S, 'R19.69', 1100, 380, RED, 54);
  return { l1, l2, b, c1, c2 };
}, (s, lt, t) => { L5.pop(s.l1, lt, 0, { bob: 2, s: .3 }); L5.pop(s.l2, lt, .3, { bob: 3, s: 1.2 }); tk(s.l2, t); s.b.set(lt, .7); s.c1.set(lt, .2); s.c2.set(lt, .5); });

cut(N('prices in general rose less', 281.1), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const pb = priceBars(S.sub, { x: 760, y: 880, data: [{ v: 6.67, t: '× 6.7', label: 'WHITE BREAD', col: CRUST }, { v: 3.85, t: '× 3.85', label: 'ALL PRICES', col: LILAC }], max: 7.5, H: 540, w: 260, gap: 200 });
  const c = chip(S, 'PRICES IN GENERAL ROSE LESS', 1500, 400, '#fff', 46); return { pb, c };
}, (s, lt) => { s.pb.grow(clamp((lt + .1) / 1.4)); s.c.set(lt, .6); });

cut(N('what cost 100 rand in 2000', 283.0), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const pt = L5.priceTag(S.sub, { x: 760, y: 280, s: 1.8, text: 'R100' }); const p = photo(S, 'aisle', { x: 1440, y: 460, w: 560, h: 380, rot: 3 }); const c = chip(S, '2000 → 2026', 760, 860, '#fff', 50); const sm = small(S, 'BY CPI (BUSINESSTECH, 16 AUG 2026)', 1440, 780); return { pt, p, c, sm, k: at('385') };
}, (s, lt, t) => { L5.pop(s.pt, lt, 0, { bob: 2, s: 1.8 }); tk(s.pt, t); s.pt.label.textContent = lt > s.k - .2 ? 'R385' : 'R100'; s.p.set(lt, .2); s.c.set(lt, .4); s.sm.set(lt, .8); });

cut(N('but either way the direction', 288.2), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [1, 1.5, 2.2, 2.9, 3.8, 5, 6.3, 7.7, 9.4, 11.2], { x: 300, y: 920, w: 1320, h: 620, col: GOLD, max: 12 }); const st = L5.stamp(S.ui, 'UP', { x: 1460, y: 300, size: 160, col: RED, rot: -8 }); return { ch, st, k: at('up') };
}, (s, lt) => { s.ch.draw(clamp(lt / 2)); s.st.set(lt, s.k - .05); });

cut(N('heres a handy rule', 291.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const bk = L5.book(S.sub, { x: 700, y: 600, s: 1.0, col: PINK, title: 'RULE OF 72', sub: 'PRICES DOUBLE IN…' }); const p = photo(S, 'pen', { x: 1450, y: 520, w: 520, h: 360, rot: 3 }); return { bk, p };
}, (s, lt, t) => { L5.pop(s.bk, lt, 0, { bob: 3 }); s.bk.open(0); tk(s.bk, t); s.p.set(lt, .3); });

cut(N('divide 72 by the inflation rate', 292.8), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const b1 = big(S, '72 ÷ INFLATION', { x: 960, y: 380, size: 120, color: '#fff' }); const b2 = big(S, '= YEARS FOR PRICES TO DOUBLE', { x: 960, y: 580, size: 70, color: GOLD }); const hg = L5.hourglass(S.sub, { x: 960, y: 880, s: .45 });
  return { b1, b2, hg, k: at('years it takes') };
}, (s, lt, t) => { s.b1.set(lt, .2); s.b2.set(lt, s.k - .3); L5.pop(s.hg, lt, .4, { bob: 3, s: .45 }); s.hg.set(clamp(lt / 5)); s.hg.tick(t); });

cut(N('at 54 thats about thirteen years', 298.8), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const b1 = big(S, '72 ÷ 5.4 ≈ 13', { x: 1300, y: 420, size: 140, color: '#fff', width: 1000 }); const b2 = big(S, '13 YEARS', { x: 1300, y: 640, size: 120, color: GOLD, width: 900 }); const hg = L5.hourglass(S.sub, { x: 560, y: 560, s: .9 });
  return { b1, b2, hg, k: at('thirteen') };
}, (s, lt, t) => { s.b1.set(lt, .2); s.b2.set(lt, s.k - .2); L5.pop(s.hg, lt, 0, { bob: 3, s: .9 }); s.hg.set(clamp(lt / 3)); s.hg.tick(t); });

cut(N('money that earns nothing loses half', 302.3), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const l = L5.loaf(S.sub, { x: 700, y: 820, s: 1.1, slices: 10 }); const b = big(S, 'HALF', { x: 1400, y: 460, size: 200, color: RED, width: 800 }); const c = chip(S, 'OF WHAT IT CAN BUY · ~13 YEARS', 1400, 680, '#fff', 44); return { l, b, c, k: at('loses half') };
}, (s, lt, t) => { L5.pop(s.l, lt, 0, { bob: 2, s: 1.1 }); s.l.keep(1 - .5 * E.ioC(clamp((lt - s.k + .3) / 1.2))); tk(s.l, t); s.b.set(lt, s.k); s.c.set(lt, s.k + .6); });

// ===================== CH4: the one number (purple / ember) =====================
cut(N('so lets go back to thembis biscuit tin', 308.1), 'purple', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = thembi(S.sub, { x: 560, y: 1010, s: 1.3 }); const tn = L5.tin(S.sub, { x: 1300, y: 940, s: 1.0, col: BLUE }); const c = chip(S, 'THE NUMBER THAT MATTERS', 1300, 260, GOLD, 50); cue(a, 'whoosh', .22); return { f, tn, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'point', expr: 'smile' }); L5.pop(s.tn, lt, .1, { bob: 2 }); tk(s.tn, t); s.c.set(lt, .5); }, { chap: 1 });

cut(N('say you put 1000 rand away', 313.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const tn = L5.tin(S.sub, { x: 760, y: 960, s: 1.0, col: BLUE }); const ns = [0, 1, 2, 3, 4].map(i => L5.note(S.sub, { x: 760, y: 300, s: .8, w: 300, val: 'R200', col: ['#2fd27f', '#47e3ff', '#ff8f3a', '#ff5fa2', '#b48aff'][i] }));
  const b = big(S, 'R1 000', { x: 1400, y: 500, size: 180, color: GOLD, width: 800 }); return { tn, ns, b };
}, (s, lt, t) => { tk(s.tn, t); s.tn.open(1); s.ns.forEach((n, i) => { const q = E.ioC(clamp((lt - .2 - i * .3) / .7)); L5.T(n, 760, lerp(300, 720, q), 0, .8, 1 - clamp((q - .9) / .1)); }); s.b.set(lt, .3); });

cut(N('if prices keep rising at 54', 316.4), 'ember', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const bs = L5.basket(S.sub, { x: 640, y: 900, s: 1.0, col: ORANGE }); const pt = L5.priceTag(S.sub, { x: 1000, y: 300, s: 1.2, text: '+5.4%', col: RED, tc: '#fff' }); const c = chip(S, 'PRICES +5.4% A YEAR', 1440, 520, '#fff', 50); return { bs, pt, c };
}, (s, lt, t) => { L5.pop(s.bs, lt, 0, { bob: 2 }); L5.pop(s.pt, lt, .3, { bob: 2, s: 1.2 }); tk(s.pt, t); s.c.set(lt, .8); });

cut(N('then after one year your', 320.5), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const n = L5.note(S.sub, { x: 640, y: 560, s: 1.8, w: 300, val: 'R1 000' }); const b1 = big(S, 'AFTER 1 YEAR:', { x: 1400, y: 380, size: 70, color: '#fff', width: 800 });
  const b2 = big(S, 'IT BUYS WHAT<br>R949 BUYS TODAY', { x: 1400, y: 580, size: 84, color: GOLD, width: 900 }); return { n, b1, b2, k: at('949') };
}, (s, lt) => { L5.T(s.n, 640, 560 + Math.sin(lt * 2) * 6, 0, lerp(1.8, 1.65, E.ioC(clamp((lt - s.k + .5) / 1)))); s.b1.set(lt, .1); s.b2.set(lt, s.k - .5); });

cut(N('you lost about 51 rand', 326.6), 'ember', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const tn = L5.tin(S.sub, { x: 640, y: 940, s: 1.0, col: BLUE }); const st = L5.stamp(S.ui, '−R51', { x: 1360, y: 420, size: 150, col: RED, rot: -6 }); const c = chip(S, 'WITHOUT SPENDING A CENT', 1360, 700, '#fff', 50); return { tn, st, c, k: at('without spending') };
}, (s, lt, t) => { L5.pop(s.tn, lt, 0, { bob: 2 }); tk(s.tn, t); s.st.set(lt, .4); s.c.set(lt, s.k - .1); });

cut(N('what about a bank', 331.1), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const bk = L5.bankFront(S.sub, { x: 960, y: 980, s: 1.0, roof: BLUE }); const q = big(S, 'WHAT ABOUT A BANK?', { x: 960, y: 220, size: 90, color: '#fff' }); return { bk, q };
}, (s, lt, t) => { L5.pop(s.bk, lt, 0, { bob: 1 }); tk(s.bk, t); s.q.set(lt, .2); });

cut(N('we checked one big banks rates', 332.5), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ln = L5.lens(S.sub, { x: 1400, y: 560, s: 1.4 }); const ph = listPhone(S.sub, { x: 700, y: 560, s: .9, title: 'SAVINGS RATES', rows: [['EVERYDAY', '?'], ['32-DAY NOTICE', '?'], ['FIXED', '?']], col: BLUE }); const c = chip(S, 'WE CHECKED', 1400, 860, PINK, 50);
  return { ln, ph, c };
}, (s, lt, t) => { L5.pop(s.ln, lt, .2, { bob: 6, s: 1.4, sway: 4 }); L5.pop(s.ph, lt, 0, { bob: 3, s: .9 }); s.c.set(lt, .5); });

cut(N('at capitec an everyday savings plan', 334.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'cap', { x: 1420, y: 330, from: 'right' }); const ph = listPhone(S.sub, { x: 640, y: 560, s: .92, title: 'SAVINGS RATES', rows: [['UNDER R25 000', ''], ['EVERYDAY', '2.00%', '#fff1c4'], ['32-DAY NOTICE', '6.45%']], col: BLUE, foot: 'RATES EFFECTIVE 3 JULY 2026 · NOMINAL' });
  const b = big(S, '2% A YEAR', { x: 1420, y: 720, size: 110, color: GOLD, width: 800 }); return { lg, ph, b, k: at('pays 2') };
}, (s, lt) => { s.lg.set(lt, .1); L5.pop(s.ph, lt, 0, { bob: 3, s: .92 }); s.b.set(lt, s.k - .2); });

cut(N('after a year your 1000 rand becomes about 1020', 341.6), 'teal', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 700, y: 960, s: 1.2, col: GOLD }); const b = counter(S, { x: 1360, y: 520, size: 180, color: GOLD, from: 1000, to: 1020, fmt: v => 'R' + Math.round(v).toLocaleString('en-ZA').replace(/[,\u00a0]/g, ' '), width: 900 });
  return { j, b, k: at('1020') };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2, s: 1.2 }); s.j.level(.55 + .03 * clamp((lt - s.k + .5))); tk(s.j, t); s.b.set(lt, .1); s.b.run(lt, s.k - 1.2, 1.2); });

cut(N('that feels like growth', 346.3), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const f = person(S.sub, 4, GREEN, { x: 760, y: 1010, s: 1.3 }); const b = big(S, 'FEELS LIKE GROWTH…', { x: 1380, y: 420, size: 90, color: '#fff', width: 1000 }); return { f, b };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'smile' }); s.b.set(lt, .2); });

cut(N('but prices grew 54', 347.9), 'ember', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const rb = L5.rateBars(S.sub, { x: 760, y: 860, bars: [{ label: 'YOUR INTEREST', val: 2, text: '2%', col: GREEN }, { label: 'PRICES', val: 5.4, col: RED }], max: 6, H: 500, w: 240, gap: 160 }); const c = chip(S, 'PRICES WON', 1450, 420, RED, 64);
  return { rb, c };
}, (s, lt) => { s.rb.set(clamp((lt - .1) / 1.2)); s.c.set(lt, 1.2); });

cut(N('so in what it can buy your money still shrank', 350.7), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 700, y: 560, r: 220, label: 'R' }); const st = L5.stamp(S.ui, 'ABOUT −3%', { x: 1360, y: 440, size: 110, col: RED, rot: -6 }); const c = chip(S, 'IN WHAT IT CAN BUY', 1360, 680, '#fff', 50); return { co, st, c, k: at('three percent') };
}, (s, lt) => { const q = E.ioC(clamp((lt - .4) / 1.4)); L5.T(s.co, 700, 560, 0, lerp(1, .84, q)); s.st.set(lt, s.k - .3); s.c.set(lt, .5); });

cut(N('now the same banks 32day notice', 356.0), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 760, y: 720, s: 1.0, col: TEAL, label: '32 DAYS', dots: 12 }); const c = chip(S, '32-DAY NOTICE DEPOSIT', 1400, 360, GOLD, 50); return { lb, c };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.lock(clamp((lt - .5) / .5)); s.lb.months(clamp(lt / 2.5)); tk(s.lb, t); s.c.set(lt, .3); });

cut(N('you give 32 days notice', 359.3), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const f = person(S.sub, 7, ORANGE, { x: 560, y: 1010, s: 1.25 }); const ph = listPhone(S.sub, { x: 0, y: 0, s: .3, title: 'NOTICE', rows: [], col: TEAL }); f.hold(1, ph); const p = photo(S, 'cal', { x: 1300, y: 400, w: 420, h: 520, rot: 3 });
  const c = chip(S, 'GIVE 32 DAYS NOTICE', 1300, 820, GOLD, 50); return { f, p, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'smile' }); s.p.set(lt, .1); s.c.set(lt, .5); });

cut(N('and for that wait it pays', 362.8), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'cap', { x: 480, y: 360, w: 300, h: 210, from: 'left' }); const b = big(S, '6.45%', { x: 1180, y: 480, size: 260, color: GOLD, width: 1000 }); const c = chip(S, 'A YEAR · UNDER R25 000 · NOMINAL', 1180, 720, '#fff', 42); return { lg, b, c, k: at('645') };
}, (s, lt) => { s.lg.set(lt, 0); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .4); });

cut(N('after a year your 1000 rand becomes about 1066', 366.3), 'mint', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 700, y: 960, s: 1.2, col: GOLD }); const b = counter(S, { x: 1360, y: 520, size: 180, color: GREEN, from: 1000, to: 1066, fmt: v => 'R' + Math.round(v).toLocaleString('en-ZA').replace(/[,\u00a0]/g, ' '), width: 900 });
  return { j, b, k: at('1066') };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2, s: 1.2 }); s.j.level(.55 + .12 * clamp((lt - s.k + 1))); tk(s.j, t); s.b.set(lt, .1); s.b.run(lt, s.k - 1.2, 1.2); });

cut(N('thats more than prices rose', 371.3), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const rb = L5.rateBars(S.sub, { x: 760, y: 860, bars: [{ label: 'NOTICE DEPOSIT', val: 6.45, col: GREEN }, { label: 'PRICES', val: 5.4, col: RED }], max: 7, H: 500, w: 240, gap: 160 }); const st = L5.stamp(S.ui, 'ABOUT +1%', { x: 1450, y: 440, size: 100, col: GREEN, rot: -6 });
  return { rb, st, k: at('one percent ahead') };
}, (s, lt) => { s.rb.set(clamp((lt - .1) / 1.2)); s.st.set(lt, s.k - .3); });

cut(N('thats the one number', 376.9), 'night', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const ln = L5.lens(S.sub, { x: 960, y: 520, s: 2.0 }); const b = big(S, 'THE ONE NUMBER', { x: 960, y: 880, size: 110, color: GOLD }); cue(a + .1, 'ding', .2); return { ln, b };
}, (s, lt, t) => { L5.pop(s.ln, lt, 0, { bob: 6, s: 2.0, sway: 4 }); s.b.set(lt, .3); });

cut(N('your interest rate minus inflation', 378.5), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 70 }, (S, at, a) => {
  const b1 = chip(S, 'YOUR INTEREST RATE', 600, 440, GREEN, 70); const b2 = chip(S, '− INFLATION', 1380, 440, RED, 70); const b3 = big(S, '= YOUR REAL RATE', { x: 960, y: 700, size: 120, color: GOLD });
  return { b1, b2, b3, ks: [at('minus'), at('economists')] };
}, (s, lt) => { s.b1.set(lt, .1); s.b2.set(lt, s.ks[0] - .1); s.b3.set(lt, s.ks[0] + .6); });

cut(N('economists call it your real', 381.3), 'night', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const bk = L5.book(S.sub, { x: 640, y: 600, s: .9, col: GOLD, title: 'REAL INTEREST RATE', sub: 'INTEREST − INFLATION' }); const b = big(S, 'WHAT YOU REALLY EARN', { x: 1360, y: 480, size: 90, color: '#fff', width: 1000 }); return { bk, b };
}, (s, lt, t) => { L5.pop(s.bk, lt, 0, { bob: 3, s: .9 }); s.bk.open(0); tk(s.bk, t); s.b.set(lt, .4); });

cut(N('if its below zero', 384.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const rb = L5.rateBars(S.sub, { x: 900, y: 500, bars: [{ label: 'TIN', val: -5.1, text: '−5.1%', col: RED }, { label: 'EVERYDAY 2%', val: -3.2, text: '−3.2%', col: ORANGE }, { label: 'NOTICE 6.45%', val: 1.2, text: '+1.2%', col: GREEN }], max: 6, H: 330, w: 220, gap: 150 });
  const c = chip(S, 'BELOW ZERO = SHRINKING', 1520, 200, RED, 46); const sm = small(S, 'IN WHAT IT CAN BUY, PRICES +5.4%', 1520, 300); return { rb, c, sm, k: at('even while') };
}, (s, lt) => { s.rb.set(clamp((lt - .1) / 1.4)); s.c.set(lt, .4); s.sm.set(lt, .8); });

cut(N('over ten years the difference', 389.3), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const hg = L5.hourglass(S.sub, { x: 700, y: 560, s: .95 }); const b = big(S, '10 YEARS', { x: 1350, y: 500, size: 170, color: GOLD, width: 900 }); return { hg, b };
}, (s, lt, t) => { L5.pop(s.hg, lt, 0, { bob: 3, s: .95 }); s.hg.set(clamp(lt / 3)); s.hg.tick(t); s.b.set(lt, .3); });

cut(N('if prices rose 54 every year 1000', 392.4), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [1, 1.054, 1.111, 1.171, 1.234, 1.301, 1.371, 1.445, 1.523, 1.605, 1.692], { x: 300, y: 900, w: 1100, h: 520, col: RED, max: 1.8, min: .8 }); const c = chip(S, 'PRICES +5.4% EVERY YEAR', 1500, 300, '#fff', 46); const b = big(S, '× 1.69', { x: 1560, y: 520, size: 140, color: RED, width: 600 });
  return { ch, c, b };
}, (s, lt) => { s.ch.draw(clamp(lt / 3.5)); s.c.set(lt, .2); s.b.set(lt, 3.2); });

cut(N('would buy only what 591', 397.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const tn = L5.tin(S.sub, { x: 640, y: 940, s: 1.0, col: BLUE }); const n = L5.note(S.sub, { x: 0, y: 0, parent: tn.inside, w: 300, val: 'R1 000' }); const b = big(S, 'R591', { x: 1380, y: 480, size: 220, color: RED, width: 800 });
  const c = chip(S, "OF TODAY'S BUYING POWER", 1380, 700, '#fff', 46); return { tn, n, b, c, k: at('591') };
}, (s, lt, t) => { tk(s.tn, t); s.tn.open(1); L5.T(s.n, 0, -120, 0, lerp(1, .6, E.ioC(clamp((lt - s.k + 1) / 1.4)))); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .3); });

cut(N('in that notice deposit with interest', 401.3), 'mint', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 640, y: 720, s: 1.0, col: TEAL, label: 'NOTICE' }); const b = big(S, '6.64% A YEAR', { x: 1360, y: 480, size: 110, color: GREEN, width: 900 }); const c = small(S, '6.45% NOMINAL, INTEREST ADDED MONTHLY', 1360, 640);
  return { lb, b, c };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.lock(1); s.lb.months(clamp(lt / 3)); tk(s.lb, t); s.b.set(lt, 2.0); s.c.set(lt, 2.6); });

cut(N('if rates and prices stayed', 407.9), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const pb = priceBars(S.sub, { x: 760, y: 880, data: [{ v: 591, t: 'R591', label: 'TIN', col: RED }, { v: 1124, t: 'R1 124', label: 'NOTICE DEPOSIT', col: GREEN }], max: 1250, H: 560, w: 260, gap: 200 });
  const c = chip(S, "IN TODAY'S MONEY · 10 YEARS", 1450, 360, GOLD, 46); const sm = small(S, 'IF RATES AND PRICES STAYED THE SAME', 1450, 470); return { pb, c, sm };
}, (s, lt) => { s.pb.grow(clamp((lt - .2) / 3.5)); s.c.set(lt, .3); s.sm.set(lt, .6); });

cut(N('rand in todays money', 412.9), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const l1 = L5.loaf(S.sub, { x: 560, y: 820, s: .9, slices: 10 }); const l2 = L5.loaf(S.sub, { x: 1360, y: 820, s: .9, slices: 10 }); const c1 = chip(S, 'TIN', 560, 300, RED, 56); const c2 = chip(S, 'NOTICE DEPOSIT', 1360, 300, GREEN, 56);
  const sm = small(S, 'WHAT R1 000 STILL BUYS AFTER 10 YEARS', 960, 980); return { l1, l2, c1, c2, sm };
}, (s, lt, t) => { L5.pop(s.l1, lt, 0, { bob: 2, s: .9 }); L5.pop(s.l2, lt, .1, { bob: 2, s: .9 }); s.l1.keep(1 - .41 * E.ioC(clamp((lt - .4) / 1.2))); s.l2.keep(1); tk(s.l1, t); tk(s.l2, t); s.c1.set(lt, .2); s.c2.set(lt, .3); s.sm.set(lt, .6); });

// ===================== CH5: what this means for you (mint) =====================
cut(N('so what does this mean for you', 416.0), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const cs = [1, 2, 3, 4].map((n, i) => L5.tag(S.ui, String(n), { x: 480 + i * 320, y: 560, size: 110, bg: [GOLD, '#fff', GOLD, '#fff'][i] })); const b = big(S, 'WHAT THIS MEANS FOR YOU', { x: 960, y: 280, size: 90, color: '#fff' });
  cue(a, 'whoosh', .22); return { cs, b };
}, (s, lt) => { s.b.set(lt, .1); s.cs.forEach((c, i) => c.set(lt, 1.6 + i * .2)); }, { chap: 1 });

cut(N('one find your real rate', 420.2), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ln = L5.lens(S.sub, { x: 700, y: 560, s: 1.4 }); const b = big(S, '1 · FIND YOUR REAL RATE', { x: 1300, y: 520, size: 80, color: GOLD, width: 1000 }); return { ln, b };
}, (s, lt) => { L5.pop(s.ln, lt, 0, { bob: 5, s: 1.4, sway: 3 }); s.b.set(lt, .2); });

cut(N('open your banking app', 422.7), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const ph = listPhone(S.sub, { x: 640, y: 560, s: .92, title: 'MY SAVINGS', rows: [['INTEREST RATE', 'YOUR %', '#fff1c4'], ['− INFLATION', '5.4%'], ['= REAL RATE', '?', '#d9ffe9']], col: TEAL }); const c = chip(S, 'YOUR RATE − INFLATION', 1380, 300, GOLD, 54);
  const p = photo(S, 'tap', { x: 1400, y: 680, w: 440, h: 400, rot: 3 }); return { ph, c, p };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3, s: .92 }); s.c.set(lt, .4); s.p.set(lt, .9); });

cut(N('today thats 54', 427.7), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'stats', { x: 1400, y: 760, w: 440, h: 190, from: 'right' }); const b = big(S, '5.4%', { x: 800, y: 480, size: 240, color: GOLD, width: 800 }); const c = chip(S, 'INFLATION · NOVEMBER 2026', 800, 700, '#fff', 44);
  const sm = small(S, 'NEXT FIGURE: 20 JANUARY 2027', 800, 800); return { lg, b, c, sm };
}, (s, lt) => { s.lg.set(lt, .3); s.b.set(lt, .1); s.c.set(lt, .5); s.sm.set(lt, .9); });

cut(N('if the answer is negative', 430.2), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 700, y: 560, r: 200, label: 'R' }); const st = L5.stamp(S.ui, 'BELOW ZERO = SHRINKING', { x: 1340, y: 520, size: 64, col: RED, rot: -5 }); return { co, st };
}, (s, lt) => { const q = E.ioC(clamp((lt - .2) / 2)); L5.T(s.co, 700, 560, 0, lerp(1, .7, q)); s.st.set(lt, .5); });

cut(N('two match your money', 433.6), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const js = [GOLD, TEAL, PINK].map((c, i) => L5.jar(S.sub, { x: 480 + i * 480, y: 900, s: .8, col: c })); const cs = ['TONIGHT', 'A MONTH OR MORE', 'YEARS AWAY'].map((w, i) => L5.tag(S.ui, w, { x: 480 + i * 480, y: 420, size: 46, bg: ['#fff', TEAL, PINK][i] }));
  const c = chip(S, '2 · MATCH IT TO WHEN YOU NEED IT', 960, 180, GOLD, 50); return { js, cs, c };
}, (s, lt, t) => { s.js.forEach((j, i) => { L5.pop(j, lt, .2 + i * .25, { bob: 2, s: .8 }); j.level(.3 + i * .25); tk(j, t); }); s.cs.forEach((c, i) => c.set(lt, .6 + i * .3)); s.c.set(lt, 0); });

cut(N('emergency money has to be there tonight', 436.7), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 70 }, (S, at, a) => {
  const hs = L5.house(S.sub, { x: 640, y: 960, s: 1.0, col: '#3a4fd0', roof: '#1b1f5a' }); const ph = listPhone(S.sub, { x: 1380, y: 560, s: .85, title: 'EMERGENCY', rows: [['READY', 'TONIGHT', '#d9ffe9'], ['RATE', 'LOWER']], col: GOLD });
  return { hs, ph };
}, (s, lt, t) => { L5.pop(s.hs, lt, 0, { bob: 1 }); L5.pop(s.ph, lt, .3, { bob: 3, s: .85 }); });

cut(N('but money you wont touch for a month', 442.7), 'teal', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 640, y: 720, s: 1.0, col: TEAL, label: 'NOTICE' }); const c1 = chip(S, 'NOTICE DEPOSIT', 1380, 380, '#fff', 54); const c2 = chip(S, 'MONEY MARKET ACCOUNT', 1380, 520, CYAN, 54); const c3 = chip(S, 'EARNS MORE', 1380, 700, GOLD, 60);
  return { lb, c1, c2, c3, ks: [at('notice deposit'), at('money market'), at('earns more')] };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.lock(1); s.lb.months(clamp(lt / 3)); tk(s.lb, t); s.c1.set(lt, s.ks[0] - .2); s.c2.set(lt, s.ks[1] - .2); s.c3.set(lt, s.ks[2] - .2); });

cut(N('and money for years from now', 449.4), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const tp = L5.tap(S.sub, { x: 760, y: 300, s: 1.0 }); const j = L5.jar(S.sub, { x: 760, y: 980, s: 1.0, col: PINK }); const c = chip(S, 'TAX-FREE SAVINGS ACCOUNT', 1400, 420, PINK, 50); const c2 = chip(S, 'GROWTH NEVER TAXED', 1400, 560, '#fff', 46);
  return { tp, j, c, c2, k: at('never taxed') };
}, (s, lt, t) => { tk(s.tp, t, 3); L5.pop(s.j, lt, 0, { bob: 1 }); s.j.level(.3 + .4 * clamp(lt / 5)); tk(s.j, t); s.c.set(lt, .4); s.c2.set(lt, s.k - .3); });

cut(N('three dont keep big savings at home', 455.7), 'ember', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'houses', { x: 640, y: 520, w: 700, h: 470, rot: -2 }); const c = chip(S, "3 · DON'T KEEP BIG SAVINGS AT HOME", 1360, 300, GOLD, 44); const tn = L5.tin(S.sub, { x: 1400, y: 900, s: .7, col: BLUE });
  return { p, c, tn };
}, (s, lt, t) => { s.p.set(lt, 0); s.c.set(lt, .2); L5.pop(s.tn, lt, .4, { bob: 1, s: .7 }); tk(s.tn, t); });

cut(N('a tin or a mattress pays zero', 458.7), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const tn = L5.tin(S.sub, { x: 640, y: 940, s: 1.0, col: BLUE }); const b = big(S, 'PAYS 0%', { x: 1360, y: 400, size: 150, color: RED, width: 800 }); const c = chip(S, 'INFLATION EATS IT EVERY YEAR', 1360, 620, '#fff', 44); return { tn, b, c, k: at('inflation eats') };
}, (s, lt, t) => { L5.pop(s.tn, lt, 0, { bob: 1 }); tk(s.tn, t); s.b.set(lt, .3); s.c.set(lt, s.k - .2); });

cut(N('and it can be stolen or burned', 463.8), 'night', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const w = L5.warn(S.sub, { x: 700, y: 600, s: 1.3, col: YEL, label: '!' }); const c = chip(S, 'STOLEN · BURNED', 1340, 520, '#fff', 60); return { w, c };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 4, s: 1.3, sway: 2 }); s.c.set(lt, .3); });

cut(N('four watch your own inflation', 466.5), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const bs = L5.basket(S.sub, { x: 760, y: 900, s: 1.0, col: TEAL }); const ln = L5.lens(S.sub, { x: 860, y: 480, s: 1.0 }); const c = chip(S, '4 · WATCH YOUR OWN INFLATION', 1380, 300, GOLD, 48);
  const b = big(S, '5.4% = AN AVERAGE', { x: 1380, y: 600, size: 80, color: '#fff', width: 900 }); return { bs, ln, c, b, k: at('is an average') };
}, (s, lt, t) => { L5.pop(s.bs, lt, 0, { bob: 2 }); L5.pop(s.ln, lt, .2, { bob: 5, sway: 3 }); s.c.set(lt, .1); s.b.set(lt, s.k - .5); });

cut(N('if you drive your costs', 471.7), 'ember', { ground: 'hills', cam: { z0: 1.0, z1: 1.04, x0: 40, x1: -40 }, stars: 20 }, (S, at, a) => {
  const car = L5.car(S.sub, { x: 760, y: 960, s: .9, col: ORANGE }); const b = big(S, 'FUEL +45.2%', { x: 1400, y: 420, size: 110, color: RED, width: 900 }); return { car, b };
}, (s, lt, t) => { s.car.tick(t, 1); L5.T(s.car, 600 + lt * 60, 960, 0, .9); s.b.set(lt, .5); });

cut(N('if most of your money goes on food', 476.1), 'mint', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const bs = L5.basket(S.sub, { x: 700, y: 920, s: 1.1, col: GREEN }); const b = big(S, 'FOOD +1.3%', { x: 1400, y: 420, size: 110, color: GREEN, width: 900 }); const p = photo(S, 'carts', { x: 1400, y: 720, w: 460, h: 320, rot: -3 }); return { bs, b, p };
}, (s, lt) => { L5.pop(s.bs, lt, 0, { bob: 2, s: 1.1 }); s.b.set(lt, .4); s.p.set(lt, .9); });

cut(N('and small switches add up', 479.7), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const l1 = L5.loaf(S.sub, { x: 600, y: 860, s: .9, kind: 'brown' }); const l2 = L5.loaf(S.sub, { x: 1320, y: 860, s: .9 }); const c = chip(S, 'SMALL SWITCHES ADD UP', 960, 220, GOLD, 54); return { l1, l2, c };
}, (s, lt, t) => { L5.pop(s.l1, lt, 0, { bob: 2, s: .9 }); L5.pop(s.l2, lt, .2, { bob: 2, s: .9 }); tk(s.l1, t); tk(s.l2, t); s.c.set(lt, .3); });

cut(N('on average a brown loaf costs', 482.1), 'sunset', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const l1 = L5.loaf(S.sub, { x: 560, y: 880, s: .8, kind: 'brown' }); const l2 = L5.loaf(S.sub, { x: 1360, y: 880, s: .8 }); const c1 = chip(S, 'BROWN R17.56', 560, 460, CRUST, 54); const c2 = chip(S, 'WHITE R19.69', 1360, 460, '#fff', 54);
  const b = big(S, 'R2.13 LESS', { x: 960, y: 230, size: 110, color: GREEN }); const sm = small(S, 'NAMC · URBAN AVERAGES, OCTOBER 2026', 960, 1000); return { l1, l2, c1, c2, b, sm, k: at('2 rand 13') };
}, (s, lt, t) => { L5.pop(s.l1, lt, 0, { bob: 2, s: .8 }); L5.pop(s.l2, lt, .1, { bob: 2, s: .8 }); s.c1.set(lt, .3); s.c2.set(lt, .5); s.b.set(lt, s.k - .2); s.sm.set(lt, .8); });

cut(N('partly because theres no vat', 485.4), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'bread2', { x: 640, y: 520, w: 520, h: 600, rot: -2 }); const b = big(S, 'NO VAT ON BROWN BREAD', { x: 1360, y: 480, size: 80, color: GREEN, width: 1000 }); const c = chip(S, 'VAT 0%', 1360, 680, '#fff', 60); return { p, b, c };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .3); s.c.set(lt, .7); });

cut(N('buy one loaf a day for a month', 489.5), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'cal', { x: 560, y: 520, w: 480, h: 600, rot: -3 }); const gr = loafGrid(S.sub, { x: 1350, y: 520, n: 30, cols: 6, gap: 130, s: .17, kind: 'brown' }); const b = big(S, '30 × R2.13 ≈ R64', { x: 1350, y: 960, size: 90, color: GOLD, width: 1000 });
  return { p, gr, b, k: at('64') };
}, (s, lt) => { s.p.set(lt, 0); s.gr.show(clamp(lt / 2)); s.gr.lit(30); s.b.set(lt, s.k - .5); });

cut(N('and thembi', 493.7), 'sunset', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = thembi(S.sub, { x: 480, y: 1010, s: 1.3 }); const bk = L5.bankFront(S.sub, { x: 1380, y: 980, s: .85, roof: TEAL }); const tn = L5.tin(S.sub, { x: 850, y: 980, s: .45, col: BLUE }); const c = chip(S, 'OUT OF THE TIN, INTO THE BANK', 1100, 220, GOLD, 50);
  return { f, bk, tn, c, k: at('into the bank') };
}, (s, lt, t) => { s.f.set(t, { pose: 'point', expr: 'smile', flip: false }); L5.pop(s.bk, lt, .2, { bob: 1, s: .85 }); tk(s.bk, t); L5.pop(s.tn, lt, 0, { bob: 1, s: .45 }); s.tn.open(1); tk(s.tn, t); s.c.set(lt, s.k - .3); });

cut(N('her lesson came late', 499.7), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const p = photo(S, 'cbd', { x: 620, y: 520, w: 700, h: 470, rot: -2 }); const b1 = big(S, 'HER LESSON CAME LATE.', { x: 1360, y: 420, size: 70, color: '#fff', width: 1000 }); const b2 = big(S, "YOURS DOESN'T HAVE TO.", { x: 1360, y: 580, size: 80, color: GOLD, width: 1000 });
  return { p, b1, b2, k: at('yours') };
}, (s, lt) => { s.p.set(lt, 0); s.b1.set(lt, .2); s.b2.set(lt, s.k - .1); });

// ===================== RECAP (navy) =====================
cut(N('lets recap', 503.6), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const j = journey(S.sub, { x: 960, y: 540, s: .95 }); const c = chip(S, 'RECAP', 960, 160, GOLD, 60); cue(a, 'whoosh', .22); return { j, c };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 1, s: .95 }); s.j.go(clamp((lt - .2) / 6)); s.c.set(lt, .1); }, { chap: 1 });

cut(N('imported wheat milling baking', 510.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const st = stack(S, { x: 700 }); const p = photo(S, 'bread1', { x: 1560, y: 360, w: 440, h: 300, rot: 3 }); return { st, p };
}, (s, lt, t) => { s.st.set(clamp(lt / 7)); tk(s.st, t); s.p.set(lt, .5); });

cut(N('transport the shop and', 514.9), 'navy', { ground: 'hills', cam: { z0: 1.0, z1: 1.04, x0: 50, x1: -50 }, stars: 40 }, (S, at, a) => {
  const tr = L5.truck(S.sub, { x: 600, y: 960, s: .8, col: PINK, label: 'BREAD' }); const sh = L5.shop(S.sub, { x: 1450, y: 960, s: .85, col: CYAN, sign: 'SHOP' }); const c = chip(S, '+ VAT ON WHITE BREAD', 1450, 300, GOLD, 50); return { tr, sh, c, k: at('vat') };
}, (s, lt, t) => { s.tr.tick(t, 1); L5.T(s.tr, 500 + lt * 80, 960, 0, .8); L5.pop(s.sh, lt, .2, { bob: 1, s: .85 }); tk(s.sh, t); s.c.set(lt, s.k - .3); });

cut(N('when those costs rise prices rise', 518.6), 'ember', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [3.5, 3.0, 3.1, 4.0, 4.5, 5.0, 4.3, 4.4, 4.5, 5.2, 5.4], { x: 300, y: 880, w: 1000, h: 480, col: GOLD, max: 6 }); const b = big(S, '5.4%', { x: 1560, y: 420, size: 200, color: GOLD, width: 600 }); const c = chip(S, 'NOVEMBER 2026', 1560, 620, '#fff', 44);
  return { ch, b, c, k: at('54') };
}, (s, lt) => { s.ch.draw(clamp(lt / 3)); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .2); });

cut(N('money that earns less than inflation', 525.2), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const tn = L5.tin(S.sub, { x: 700, y: 940, s: 1.0, col: BLUE }); const n = L5.note(S.sub, { x: 0, y: 0, parent: tn.inside, w: 300, val: 'R100' }); const st = L5.stamp(S.ui, 'SHRINKS', { x: 1400, y: 480, size: 110, col: RED, rot: -6 }); return { tn, n, st, k: at('shrinks') };
}, (s, lt, t) => { tk(s.tn, t); s.tn.open(1); L5.T(s.n, 0, -120, 0, lerp(1, .55, E.ioC(clamp(lt / 2.4)))); s.st.set(lt, s.k - .1); });

cut(N('so find your real rate match', 528.2), 'mint', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const cs = ['FIND YOUR REAL RATE', 'MATCH MONEY TO WHEN YOU NEED IT', "DON'T LET IT SIT STILL"].map((w, i) => L5.tag(S.ui, (i + 1) + ' · ' + w, { x: 960, y: 340 + i * 180, size: 60, bg: [GOLD, '#fff', GREEN][i] }));
  return { cs, ks: [at('find your real'), at('match your money'), at('dont let it')] };
}, (s, lt) => { s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .2)); });

cut(N('next watch our guide', 533.6), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = listPhone(S.sub, { x: 700, y: 560, s: .9, title: 'NEXT GUIDE', rows: [['SAVINGS ACCOUNT', '✓'], ['MONEY MARKET', '✓'], ['FIXED DEPOSIT', '✓']], col: TEAL }); const b = big(S, 'WHERE YOUR CASH EARNS MOST', { x: 1360, y: 480, size: 70, color: '#fff', width: 900 });
  return { ph, b };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3, s: .9 }); s.b.set(lt, .5); });

cut(N('it shows exactly where your cash', 538.3), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 420, y: 900, s: .75, col: GOLD }); const pl = L5.pool(S.sub, { x: 960, y: 860, s: .7 }); const lb = L5.lockbox(S.sub, { x: 1500, y: 760, s: .7, col: BLUE, label: 'FIXED' });
  const cs = ['SAVINGS', 'MONEY MARKET', 'FIXED DEPOSIT'].map((w, i) => L5.tag(S.ui, w, { x: 420 + i * 540, y: 300, size: 46, bg: [GOLD, CYAN, '#fff'][i] })); return { j, pl, lb, cs };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2, s: .75 }); s.j.level(.6); tk(s.j, t); L5.pop(s.pl, lt, .2, { bob: 1, s: .7 }); tk(s.pl, t); s.pl.fill && s.pl.fill(.7); L5.pop(s.lb, lt, .4, { bob: 2, s: .7 }); s.lb.lock(1); s.lb.months(1); tk(s.lb, t); s.cs.forEach((c, i) => c.set(lt, .3 + i * .3)); });

cut(N('this is general information', 542.9), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const b = big(S, 'GENERAL INFORMATION,<br>NOT FINANCIAL ADVICE', { x: 960, y: 360, size: 90, color: '#fff' }); const co = L5.coin(S.sub, { x: 960, y: 820, r: 130, label: 'R' }); return { b, co };
}, (s, lt) => { s.b.set(lt, .1); L5.T(s.co, 960, 820 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.2))); });

cut(N('if this helped subscribe', 546.0), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const ph = L5.phone(S.sub, { x: 640, y: 560, s: .9, w: 420, h: 760, glow: GOLD, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#1b1533' }, g); sv('path', { d: `M${W / 2 - 60},${H / 2 - 80} L${W / 2 + 80},${H / 2} L${W / 2 - 60},${H / 2 + 80}Z`, fill: '#fff' }, g); return null; } });
  const co = L5.coin(S.sub, { x: 1360, y: 420, r: 150, label: '0' }); const b = big(S, 'MONEY FROM ZERO', { x: 1360, y: 680, size: 90, color: GOLD, width: 900 }); const c = chip(S, 'SUBSCRIBE', 1360, 840, RED, 56); return { ph, co, b, c };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); L5.T(s.co, 1360, 420 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.4))); s.b.set(lt, .2); s.c.set(lt, .5); });

cut(N('new shorts every day', 548.8), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 70 }, (S, at, a) => {
  const ph = L5.phone(S.sub, { x: 700, y: 560, s: .85, w: 420, h: 760, glow: PINK, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#2a1a4a' }, g); for (let i = 0; i < 3; i++) sv('rect', { x: 30, y: 60 + i * 230, width: W - 60, height: 200, rx: 20, fill: [PINK, CYAN, GOLD][i], opacity: .85 }, g); return null; } });
  const c1 = chip(S, 'NEW SHORTS EVERY DAY', 1360, 400, PINK, 50); const c2 = chip(S, 'A FULL GUIDE EVERY WEEK', 1360, 560, GOLD, 50); return { ph, c1, c2, k: at('and a full guide') };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.c1.set(lt, .1); s.c2.set(lt, s.k - .1); });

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
const T_END_A = N('this is general information', 542.9);
const T_FOR_YOU = N('so what does this mean for you', 416.0);
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 63 || (t > T_FOR_YOU && t < T_END_A)) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
const CH = ['heres the lesson of this whole story', 'our loaf starts as wheat', 'so how is inflation measured', 'so lets go back to thembis', 'so what does this mean for you', 'lets recap'].map((p, i) => N(p, [65.4, 91.3, 185.4, 308.1, 416.0, 503.6][i]));
window.META = { music: { style: 'doc', drop: N('lets start from zero', 63.8), end: END, breaks: [[CH[2], CH[2] + 1.6], [CH[3], CH[3] + 1.6], [CH[4], CH[4] + 1.4]] } };
