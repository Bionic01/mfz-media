/* Money From Zero main16: How PEP and Mr Price sell so cheap (story, Look v5 bright flat 2D). One cut() per shot, timed with N(phrase, near).
   Zanele and her kids are illustrations. No real people (founders = empty chairs), no real banknotes. Real logos (PEP, Pepkor, Ackermans, Mr Price,
   from Rodney's Drive folder) appear on clean cards only while the voice names that company; NKD and PlusB are name cards (no logo file).
   Real photos (Unsplash / Pixabay licences, credited in the description): clothes rail, folded shirts, textile mill, hands at work, port, warehouses,
   fabric, Johannesburg street, shoe shelf, shopping bags. New props for this video in engine/look5.js: tee, priceTag, rack, truck, ship, till, shelf. */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv, el } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main16_pep_mrprice/';
const IMG = BASE + 'img/';
const WORDS = C.loadJSON(BASE + 'words_all.json');
const VW = WORDS.map(w => ({ w: w[0].toLowerCase().replace(/[^a-z0-9]/g, ''), a: w[1], b: w[2] }));
function N(phrase, near = 0, min = -1) {
  const k = phrase.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean); let best = null;
  for (let i = 0; i < VW.length; i++) { if (VW[i].a < min) continue; let ok = true; for (let j = 0; j < k.length; j++) if (!VW[i + j] || VW[i + j].w !== k[j]) { ok = false; break; } if (ok && (!best || Math.abs(VW[i].a - near) < Math.abs(best.a - near))) best = VW[i]; }
  if (!best) { console.warn('word not found: ' + phrase + ' near ' + near); return near; } return best.a;
}
C.initFX({ grain: .06, vignette: .32 });
const GOLD = L5.accent(); const RED = '#ff3d5a', GREEN = '#3fe68a', CYAN = '#47e3ff', PINK = '#ff5fa2', ORANGE = '#ff8f3a', YEL = '#ffd84a', LILAC = '#b48aff';
const CUTS = [];
function cut(a, pal, so, build, upd, opts = {}) { CUTS.push({ a, pal, so, build, upd, opts }); }
const fmt = n => 'R' + Math.round(n).toLocaleString('en-ZA').replace(/[,  ]/g, ' ');
function nameCard(S, name, { x = 960, y = 540, w = 520, h = 220, from = 'up', caption = '', size = 92 } = {}) {
  const box = el('div', { class: 'abs' }, S.ui); box.style.cssText += `left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:30px;background:#fff;box-shadow:0 28px 70px rgba(0,0,0,.45), 0 0 0 8px rgba(255,255,255,.14);display:grid;place-items:center;font:800 ${size}px/1 'Barlow Condensed';letter-spacing:.04em;color:#1d2152;`;
  box.innerHTML = name; let cap = null; if (caption) { cap = el('div', { class: 'abs' }, box, caption); cap.style.cssText += `left:0;top:${h + 22}px;width:${w}px;text-align:center;font:800 34px/1 'Barlow Condensed';letter-spacing:.06em;color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.5);white-space:nowrap;`; }
  const dx = from === 'left' ? -700 : from === 'right' ? 700 : 0, dy = from === 'up' ? 120 : 0;
  box.set = (lt, a) => { const k = clamp((lt - a) / .55); const kk = E.outB(k); box.style.opacity = Math.min(k * 2.5, 1); box.style.transform = `translate(-50%,-50%) translate(${((1 - kk) * dx).toFixed(1)}px,${((1 - kk) * dy + Math.sin(lt * 1.4) * 5).toFixed(1)}px) rotate(${(-1.2 + Math.sin(lt * .8) * .6).toFixed(2)}deg) scale(${(.88 + .12 * kk).toFixed(4)})`; };
  box.style.opacity = 0; return box;
}
const DOC = { cbm: [IMG + 'doc_cbm.png', 'NCR Credit Bureau Monitor, June 2025 · ncr.org.za'], r144: [IMG + 'doc_r144.png', 'Government Gazette 37386, 26 Feb 2014 · gov.za'] };
const docPhoto = (S, k, o = {}) => L5.photo(S.ui, DOC[k][0], Object.assign({ credit: DOC[k][1] }, o));
const ZA = (S, x, y, r = 40) => { const g = L5.grp(S.sub, x, y, 1); C.flag(g, S.sub.defs, 'za', { r }); return g; };
/** a calendar page */
function cal(L, { x = 960, y = 540, s = 1, top = 'MONTH', big = '1', sub = '', col = '#e0245e' } = {}) {
  const g = L5.grp(L, x, y, s); sv('rect', { x: -230 + 14, y: -260 + 20, width: 460, height: 520, rx: 40, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -230, y: -260, width: 460, height: 520, rx: 40, fill: '#fff8ec' }, g); sv('rect', { x: -230, y: -260, width: 460, height: 130, rx: 40, fill: col }, g); sv('rect', { x: -230, y: -170, width: 460, height: 40, fill: col }, g);
  g.top = L5.txt(g, top, { x: 0, y: -180, 'font-size': 56, fill: '#fff', 'letter-spacing': 3 }); g.big = L5.txt(g, big, { x: 0, y: 130, 'font-size': 260, fill: '#1b1533' }); g.sub = L5.txt(g, sub, { x: 0, y: 215, 'font-size': 46, fill: '#7a6bb0', 'letter-spacing': 5 });
  [-120, 120].forEach(dx => sv('rect', { x: dx - 16, y: -290, width: 32, height: 70, rx: 16, fill: '#c9cbe8' }, g)); return g;
}
function dots(L, { x = 960, y = 560, n = 36, on = RED, off = '#3fe6c8', r = 24, gap = 64 } = {}) { const ds = []; for (let i = 0; i < 100; i++) { const c = i % 10, rw = Math.floor(i / 10); ds.push(sv('circle', { cx: x + (c - 4.5) * gap, cy: y + (rw - 4.5) * gap, r, fill: i < n ? on : off }, L.svg)); } return ds; }
const dotsSet = (ds, lt, a = 0) => ds.forEach((d, i) => { const q = E.outB(clamp((lt - a - i * .012) / .3)); const cx = d.getAttribute('cx'), cy = d.getAttribute('cy'); d.setAttribute('transform', `translate(${cx},${cy}) scale(${Math.max(.001, q).toFixed(3)}) translate(${-cx},${-cy})`); });
/** grid of small generic people popping in */
function crowd(L, { n = 20, cols = 10, x0 = 260, y0 = 640, dx = 150, dy = 170, s = .32, seed = 1, shirts = [ORANGE, CYAN, PINK, '#ffd84a', GREEN, '#b48aff'] } = {}) {
  const r = C.rnd(seed); const fs = []; for (let i = 0; i < n; i++) { const c = i % cols, rw = Math.floor(i / cols); fs.push({ F: L5.figure(L, { x: x0 + c * dx + (rw % 2) * dx * .5, y: y0 + rw * dy, s, seed: 1 + Math.floor(r() * 9), shirt: shirts[i % shirts.length], female: r() < .5, elder: r() < .2 }), d: r() * .6 + i * .02 }); }
  return fs;
}
const crowdSet = (fs, lt, t, a = 0, o = {}) => fs.forEach(({ F, d }, i) => { const q = E.outB(clamp((lt - a - d) / .35)); F.set(t + d * 3, Object.assign({ s: F.g._s * Math.max(.001, q), o: q > 0 ? 1 : 0 }, typeof o === 'function' ? o(F, i) : o)); });
/** horizontal money bar */
function bar(L, { x = 260, y = 560, w = 1400, h = 120, max = 100 } = {}) { const g = L5.grp(L, 0, 0, 1); sv('rect', { x: x - 10, y: y - 10, width: w + 20, height: h + 20, rx: 30, fill: '#0d1b52', opacity: .6 }, g); const segs = [];
  g.seg = (v0, v1, col) => { const r = sv('rect', { x: x + w * v0 / max, y, width: 0, height: h, rx: 18, fill: L5.fill(L.defs, col) }, g); segs.push({ r, v0, v1 }); return r; };
  g.grow = (i, q) => { const s = segs[i]; s.r.setAttribute('width', Math.max(0, w * (s.v1 - s.v0) / max * q - 4)); }; return g; }
/** vertical money column (stack) of height for value v of max */
function column(L, { x = 960, y = 900, w = 260, hmax = 640, col = RED } = {}) { const g = L5.grp(L, x, y, 1); const r = sv('rect', { x: -w / 2, y: 0, width: w, height: 0, rx: 22, fill: L5.fill(L.defs, col) }, g);
  const cap = sv('rect', { x: -w / 2, y: 0, width: w, height: 16, rx: 8, fill: L5.lit(col, .45), opacity: .7 }, g); g.h = (q) => { const hh = hmax * q; r.setAttribute('y', -hh); r.setAttribute('height', hh); cap.setAttribute('y', -hh); }; return g; }
/** phone screen: a credit report list */
const chip = (S, text, x, y, bg, size = 70) => L5.tag(S.ui, text, { x, y, size, bg });
// ---------- shared pieces ----------
const zan = (L, o = {}) => L5.figure(L, Object.assign({ female: true, hair: 'bun', hairC: '#2a1a12', skin: '#7a4a2c', shirt: '#ff8f3a', pants: '#3a2a6a', seed: 5 }, o));
const kidA = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#6b4429', shirt: CYAN, pants: '#22305e', seed: 2, s: .62 }, o));
const kidB = (L, o = {}) => L5.figure(L, Object.assign({ female: true, skin: '#7a4a2c', shirt: PINK, pants: '#3a2a6a', seed: 7, s: .58 }, o));
const LOGO = { pep: [IMG + 'logo_pep.png', 520, 220], pepkor: [IMG + 'logo_pepkor.png', 500, 250], ack: [IMG + 'logo_ackermans.png', 620, 160], mrp: [IMG + 'logo_mrprice.png', 420, 280] };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k][0], Object.assign({ w: LOGO[k][1], h: LOGO[k][2] }, o));
const PH = {
  rail: ['ph_rail.jpg', 'Photo: Megan Lee / Unsplash'], folded: ['ph_folded.jpg', 'Photo: Gowtham AGM / Unsplash'], stack: ['ph_stack.jpg', 'Photo: Jonathan Adams / Unsplash'],
  mill: ['ph_mill.jpg', 'Photo: Lalit Kumar / Unsplash'], hands: ['ph_hands.jpg', 'Photo: Activedia / Pixabay'], port: ['ph_port2.jpg', 'Photo: Albert Stoynov / Unsplash'],
  wh: ['ph_wh.jpg', 'Photo: Alberto Rodríguez / Unsplash'], boxes: ['ph_boxes.jpg', 'Photo: CHUTTERSNAP / Unsplash'], fabric: ['ph_fabric.jpg', 'Photo: Logan Voss / Unsplash'],
  jhb: ['ph_jhb.jpg', 'Johannesburg. Photo: Keenan Constance / Unsplash'], shoes: ['ph_shoes.jpg', 'Photo: Syed Hussaini / Unsplash'], bags: ['ph_bags.jpg', 'Photo: Iuliia Pilipeichenko / Unsplash'] };
const photo = (S, k, o = {}) => L5.photo(S.ui, IMG + PH[k][0], Object.assign({ credit: PH[k][1] }, o));
const FLAG = (S, code, x, y, r = 40) => { const g = L5.grp(S.sub, x, y, 1); C.flag(g, S.sub.defs, code, { r }); return g; };
/** a stopwatch: ring fills with q, hand turns */
function watch(L, { x = 960, y = 560, s = 1, r = 230, col = GOLD, label = '10s' } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); sv('circle', { cx: 16, cy: 24, r: r + 30, fill: '#000', opacity: .28 }, g);
  sv('rect', { x: -40, y: -r - 90, width: 80, height: 70, rx: 16, fill: L5.fill(d, '#c9cbe8') }, g); sv('circle', { cx: 0, cy: 0, r: r + 30, fill: L5.fill(d, '#3a4fd0') }, g);
  sv('circle', { cx: 0, cy: 0, r, fill: '#f6f4ff' }, g); const ring = sv('circle', { cx: 0, cy: 0, r: r - 26, fill: 'none', stroke: col, 'stroke-width': 30, 'stroke-dasharray': `${2 * Math.PI * (r - 26)}`, 'stroke-dashoffset': `${2 * Math.PI * (r - 26)}`, transform: 'rotate(-90)' }, g);
  const hand = sv('rect', { x: -7, y: -r + 50, width: 14, height: r - 50, rx: 7, fill: '#1b1533' }, g); sv('circle', { cx: 0, cy: 0, r: 22, fill: RED }, g);
  g.lab = L5.txt(g, label, { x: 0, y: r * .55, 'font-size': r * .36, fill: '#1b1533' });
  g.set = q => { ring.setAttribute('stroke-dashoffset', (2 * Math.PI * (r - 26) * (1 - clamp(q))).toFixed(1)); hand.setAttribute('transform', `rotate(${(360 * q).toFixed(1)})`); }; g.set(0); return g;
}
/** a simple shoe (generic, no brand) */
function shoe(L, { x = 960, y = 700, s = 1, col = '#1b1533', sole = '#f4f1ff' } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 10, 200, 20, .35);
  sv('path', { d: 'M-180,-10 L-180,-120 Q-180,-150 -150,-150 L-60,-150 Q-30,-100 40,-90 L150,-70 Q200,-60 200,-20 L200,-10Z', fill: L5.fill(d, col) }, g); sv('rect', { x: -190, y: -14, width: 400, height: 30, rx: 14, fill: sole }, g);
  [0, 1, 2].forEach(i => sv('path', { d: `M${-110 + i * 30},-140 l40,0`, stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .8 }, g)); return g; }
/** a shopping trolley (generic) */
function trolley(L, { x = 960, y = 880, s = 1, col = '#c9cbe8' } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 0, 260, 24, .35);
  sv('path', { d: 'M-300,-420 L-240,-420 L-180,-120 L220,-120 L270,-340 L-200,-340', stroke: col, 'stroke-width': 18, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
  for (let i = 0; i < 6; i++) sv('path', { d: `M${-170 + i * 74},-330 L${-150 + i * 66},-130`, stroke: col, 'stroke-width': 6, opacity: .7 }, g);
  [-150, 180].forEach(wx => sv('circle', { cx: wx, cy: -50, r: 34, fill: '#1b1533' }, g)); sv('path', { d: 'M-180,-120 L-160,-80 L200,-80', stroke: col, 'stroke-width': 14, fill: 'none' }, g); return g; }
/** small stack of folded clothes (second form of the tee hero) */
function folded(L, { x = 960, y = 800, s = 1, cols = [PINK, CYAN, YEL, GREEN] } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 0, 260, 22, .35);
  cols.forEach((c, i) => { sv('rect', { x: -230, y: -80 - i * 78, width: 460, height: 74, rx: 20, fill: L5.fill(d, c) }, g); sv('path', { d: `M-150,${-80 - i * 78 + 8} Q0,${-80 - i * 78 + 40} 150,${-80 - i * 78 + 8}`, stroke: L5.dk(c, .25), 'stroke-width': 6, fill: 'none' }, g); }); return g; }
/** a row of tally marks (wears), draws on to n of total */
function tally(L, { x = 960, y = 560, n = 10, gap = 34, h = 110, col = '#fff' } = {}) { const g = L5.grp(L, x, y, 1); const ms = []; for (let i = 0; i < n; i++) { const g5 = (i % 5 === 4);
  const m = g5 ? sv('path', { d: `M${(i - 4) * gap - gap * n / 2 - 10},${h * .7} L${i * gap - gap * n / 2 + 10},${-h * .1}`, stroke: GOLD, 'stroke-width': 12, 'stroke-linecap': 'round' }, g) : sv('path', { d: `M${i * gap - gap * n / 2},0 l0,${h}`, stroke: col, 'stroke-width': 12, 'stroke-linecap': 'round' }, g); ms.push(m); }
  g.set = q => ms.forEach((m, i) => m.setAttribute('opacity', i < q * n ? 1 : 0)); g.set(0); return g; }
/** a drawn divide sign (font-independent) */
function divSign(L, { x = 960, y = 540, s = 1, col = GOLD } = {}) { const g = L5.grp(L, x, y, s); sv('rect', { x: -110, y: -18, width: 220, height: 36, rx: 18, fill: L5.fill(L.defs, col) }, g); [-80, 80].forEach(dy => sv('circle', { cx: 0, cy: dy, r: 30, fill: L5.ballFill(L.defs, col) }, g)); return g; }
const swing = (g, lt, k = 1) => g.setAttribute('transform', (g.getAttribute('transform') || '').replace(/ rotate\([^)]*\)$/, '') + ` rotate(${(Math.sin(lt * 1.5) * 3 * k).toFixed(2)})`);

// =====================================================================================================
// COLD OPEN: the answer first (three reasons), the hook (R60 vs R150), Zanele, the promise
// =====================================================================================================
cut(0, 'night', { ground: 'city', cam: { z0: 1.12, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const l1 = logo(S, 'pep', { x: 520, y: 330, from: 'left' }); const l2 = logo(S, 'mrp', { x: 1400, y: 340, from: 'right' });
  const t = priceTag(S.sub, { x: 960, y: 420, s: 1.2, text: 'R60' }); const q = L5.big(S.ui, 'HOW DO THEY SELL SO CHEAP?', { x: 960, y: 880, size: 92, color: '#fff' }); return { l1, l2, t, q, k: at('mr price') };
}, (s, lt, t) => { s.l1.set(lt, 0); s.l2.set(lt, s.k - .2); s.t.tick(t); L5.pop(s.t, lt, .2); s.q.set(lt, .3); });
function priceTag(L, o) { return L5.priceTag(L, o); }

cut(N('they buy in giant volumes', 3.9), 'teal', { ground: 'waves', cam: { z0: 1.0, z1: 1.08, x0: -40, x1: 40 } }, (S, at, a) => {
  const sh = L5.ship(S.sub, { x: 900, y: 760, s: .95 }); const c = chip(S, '1 · GIANT VOLUMES', 960, 190, GOLD, 74); cue(a + .1, 'pop', .3); return { sh, c };
}, (s, lt, t) => { s.sh.tick(t); L5.pop(s.sh, lt, 0, { bob: 0, x: 860 + lt * 30 }); s.c.set(lt, .1); }, { in: 'whip' });

cut(N('they sell almost only for cash', 5.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const ti = L5.till(S.sub, { x: 960, y: 880, s: 1.0, screen: 'CASH' }); const c = chip(S, '2 · MOSTLY CASH', 960, 190, GOLD, 74); cue(a + .6, 'coins', .3); return { ti, c };
}, (s, lt) => { L5.pop(s.ti, lt, 0, { bob: 2 }); s.ti.open(clamp((lt - .5) / .5)); s.c.set(lt, .1); });

cut(N('and they run some of the lowest costs', 7.8), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.07 } }, (S, at, a) => {
  const p = photo(S, 'wh', { x: 620, y: 560, w: 760, h: 520, rot: -2 }); const c = chip(S, '3 · LOW COSTS', 1380, 430, GOLD, 74); const c2 = L5.tag(S.ui, 'SOME OF THE LOWEST IN SA RETAIL', { x: 1380, y: 560, size: 40, bg: '#fff' }); const f = FLAG(S, 'za', 1380, 700, 50); return { p, c, c2, f, k: at('south african') };
}, (s, lt) => { s.p.set(lt, 0); s.c.set(lt, .15); s.c2.set(lt, s.k - .3); L5.pop(s.f, lt, s.k - .2); });

cut(N('but heres what they wont put', 11.9), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 80 }, (S, at, a) => {
  const t = L5.priceTag(S.sub, { x: 960, y: 160, s: 2.2, text: '?', len: 60 }); const w = L5.big(S.ui, 'NOT ON THE PRICE TAG', { x: 960, y: 900, size: 88, color: GOLD }); return { t, w, k: at('price tag') };
}, (s, lt, t) => { s.t.tick(t * 1.4); L5.pop(s.t, lt, 0, { bob: 0 }); s.w.set(lt, s.k - .2); }, { in: 'zoom' });

cut(N('a 60 rand tshirt can cost', 14.4), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const A = L5.tee(S.sub, { x: 560, y: 560, s: 1.05, col: PINK }); const B = L5.tee(S.sub, { x: 1360, y: 560, s: 1.05, col: CYAN });
  const tA = L5.big(S.ui, 'R60', { x: 560, y: 880, size: 140, color: '#fff' }); const tB = L5.big(S.ui, 'R150', { x: 1360, y: 880, size: 140, color: '#fff' });
  const st = L5.stamp(S.ui, 'CAN COST MORE', { x: 960, y: 200, size: 64, col: RED, rot: -6 }); cue(a + at('more'), 'stamp', .4); return { A, B, tA, tB, st, kB: at('150'), km: at('more') };
}, (s, lt) => { L5.pop(s.A, lt, 0, { sway: 2 }); L5.pop(s.B, lt, s.kB - .4, { sway: 2, ph: 1 }); s.tA.set(lt, .1); s.tB.set(lt, s.kB - .2); s.st.set(lt, s.km); }, { in: 'flash' });

cut(N('meet zanele', 19.0), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.1, x0: -30, x1: 30 } }, (S, at, a) => {
  const z = zan(S.sub, { x: 860, y: 990, s: 1.45 }); const t = chip(S, 'ZANELE', 860, 170, GOLD, 64); const t2 = L5.tag(S.ui, 'AN ILLUSTRATION', { x: 860, y: 250, size: 30, bg: 'rgba(255,255,255,.85)' }); cue(a + .2, 'pop', .3); return { z, t, t2 };
}, (s, lt, t) => { s.z.set(t, { pose: lt > .2 && lt < 1.1 ? 'wave' : 'stand', expr: 'smile' }); s.t.set(lt, .1); s.t2.set(lt, .3); });

cut(N('she lives in mthatha', 20.2), 'sunset', { ground: 'city', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const z = zan(S.sub, { x: 520, y: 990, s: 1.05 }); const k1 = kidA(S.sub, { x: 700, y: 990 }); const k2 = kidB(S.sub, { x: 820, y: 990 }); const f = FLAG(S, 'za', 1420, 400, 70); const t = chip(S, 'MTHATHA, EASTERN CAPE', 1420, 540, GOLD, 52); const t2 = chip(S, '2 KIDS', 760, 560, '#fff', 50); return { z, k1, k2, f, t, t2, kk: at('two kids') };
}, (s, lt, t) => { const dx = lt * 50; s.z.set(t, { x: 520 + dx, walk: t * 6 }); s.k1.set(t + .3, { x: 700 + dx, walk: t * 7 }); s.k2.set(t + .6, { x: 820 + dx, walk: t * 7 }); L5.pop(s.f, lt, 0); s.t.set(lt, .15); s.t2.set(lt, s.kk - .1); }, { in: 'whip' });

cut(N('and she has 1000 rand', 22.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const ns = []; for (let i = 0; i < 10; i++) ns.push(L5.note(S.sub, { x: 960, y: 560, w: 300, val: 'R100', col: ['#2fd27f', '#47e3ff', '#ff8f3a'][i % 3] }));
  const n = L5.big(S.ui, 'R1 000', { x: 960, y: 230, size: 170, color: GOLD }); const t = chip(S, 'SCHOOL CLOTHES BEFORE JANUARY', 960, 900, '#fff', 54); cue(a + at('1000') , 'coins', .35); return { ns, n, t, ks: at('school') };
}, (s, lt) => { s.ns.forEach((g, i) => { const q = E.outB(clamp((lt - .2 - i * .06) / .4)); const ang = (i - 4.5) * 9 * q; L5.T(g, 960 + (i - 4.5) * 40 * q, 600 - Math.cos(ang / 57) * 30 * q, ang, .9); }); s.n.set(lt, .1); s.t.set(lt, s.ks - .2); });

cut(N('every rand has to work', 26.5), 'navy', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 470, r: 210, label: 'R' }); const b = L5.big(S.ui, 'EVERY RAND HAS TO WORK', { x: 960, y: 860, size: 96, color: '#fff' }); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 470 + Math.sin(lt * 2) * 8, 0, 1, .6 + .4 * Math.cos(lt * 2.4)); s.b.set(lt, .1); }, { in: 'zoom' });

cut(N('tonight shell stand in front', 28.3), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.08, x0: 40, x1: -20 }, stars: 40 }, (S, at, a) => {
  const r = L5.rack(S.sub, { x: 1120, y: 920, s: .95, w: 1000 }); const z = zan(S.sub, { x: 420, y: 990, s: 1.15 }); const t = chip(S, 'TONIGHT', 420, 180, GOLD, 56); return { r, z, t };
}, (s, lt, t) => { s.r.tick(t); s.z.set(t, { pose: 'think', look: 1, expr: 'focus' }); s.t.set(lt, .2); });

cut(N('one for 60 rand and one', 30.6), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 40 }, (S, at, a) => {
  const A = L5.tee(S.sub, { x: 620, y: 620, s: .95, col: PINK }); const B = L5.tee(S.sub, { x: 1300, y: 620, s: .95, col: CYAN });
  const pA = L5.priceTag(S.sub, { x: 760, y: 300, s: .9, text: 'R60' }); const pB = L5.priceTag(S.sub, { x: 1440, y: 300, s: .9, text: 'R150', col: '#8affea' }); return { A, B, pA, pB, kB: at('150') };
}, (s, lt, t) => { L5.pop(s.A, lt, 0, { sway: 2 }); L5.pop(s.B, lt, s.kB - .5, { sway: 2, ph: 1 }); s.pA.tick(t); s.pB.tick(t + 1); L5.pop(s.pA, lt, .1, { bob: 0 }); L5.pop(s.pB, lt, s.kB - .3, { bob: 0 }); });

cut(N('which one is cheaper', 34.2), 'purple', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const z = zan(S.sub, { x: 960, y: 1010, s: 1.25 }); const b = L5.big(S.ui, 'WHICH IS CHEAPER?', { x: 960, y: 220, size: 130, color: GOLD }); return { z, b };
}, (s, lt, t) => { s.z.set(t, { pose: 'shrug', expr: 'focus' }); s.b.set(lt, 0); }, { in: 'zoom' });

cut(N('the answer isnt on the tag', 35.6), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 60 }, (S, at, a) => {
  const t = L5.priceTag(S.sub, { x: 760, y: 180, s: 1.8, text: 'R60' }); const st = L5.stamp(S.ui, 'NOT THE ANSWER', { x: 1280, y: 640, size: 80, col: RED, rot: -10 }); cue(a + at('tag'), 'stamp', .3); return { t, st, k: at('tag') };
}, (s, lt, t) => { s.t.tick(t); L5.pop(s.t, lt, 0, { bob: 0 }); s.st.set(lt, s.k); });

cut(N('by the end of this video', 37.8), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const w = watch(S.sub, { x: 620, y: 580, s: 1.0 }); const b = L5.big(S.ui, 'A 10-SECOND TEST', { x: 1330, y: 460, size: 110, color: '#fff', width: 900 }); const c = chip(S, 'CHEAP OR GOOD VALUE?', 1330, 640, GOLD, 60); return { w, b, c, k: at('tell cheap') };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 3 }); s.w.set(clamp((lt - .3) / 3.5)); s.b.set(lt, .5); s.c.set(lt, s.k - .2); });

cut(N('and youll know exactly how', 42.0), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const t1 = L5.tower(S.sub, { x: 620, y: 960, s: .85, col: '#3a4fd0' }); const t2 = L5.tower(S.sub, { x: 1300, y: 960, s: .85, col: '#7a0f63' });
  const l1 = logo(S, 'pep', { x: 620, y: 260, w: 400, h: 170, from: 'left' }); const l2 = logo(S, 'mrp', { x: 1300, y: 260, w: 330, h: 220, from: 'right' }); const c = chip(S, 'TWO GIANTS', 960, 980, GOLD, 56); return { t1, t2, l1, l2, c };
}, (s, lt, t) => { s.t1.tick(t); s.t2.tick(t); L5.pop(s.t1, lt, 0); L5.pop(s.t2, lt, .15); s.l1.set(lt, .2); s.l2.set(lt, .4); s.c.set(lt, .6); });

cut(N('lets start from zero', 46.8), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 120 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 450, r: 190, label: '0' }); const b = L5.big(S.ui, 'LET’S START FROM ZERO', { x: 960, y: 820, size: 110, color: '#fff' }); cue(a, 'whoosh', .3); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 450 + Math.sin(lt * 2) * 8, 0, 1, .6 + .4 * Math.cos(lt * 3)); s.b.set(lt, .15); }, { in: 'zoom' });

// =====================================================================================================
// CH1 THE GIANTS (navy / purple)
// =====================================================================================================
cut(N('first how big are they', 48.6), 'navy', { ground: 'city', cam: { z0: 1.1, z1: 1.0 } }, (S, at, a) => {
  const shops = []; for (let i = 0; i < 12; i++) shops.push(L5.shop(S.sub, { x: 230 + (i % 6) * 292, y: 640 + Math.floor(i / 6) * 330, s: .4, col: [ORANGE, PINK, CYAN, LILAC, GREEN, YEL][i % 6], sign: 'SHOP' }));
  const b = L5.big(S.ui, 'BIGGER THAN YOU THINK', { x: 960, y: 140, size: 96, color: GOLD }); return { shops, b, k: at('bigger') };
}, (s, lt, t) => { s.shops.forEach((g, i) => { g.tick(t); L5.pop(g, lt, i * .1, { bob: 2 }); }); s.b.set(lt, s.k - .2); }, { chap: 1, in: 'zoom' });

cut(N('pep started with one shop', 52.0), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.1, x0: -40, x1: 20 } }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 640, y: 900, s: 1.0, col: '#2f56c8', aw: [YEL, '#fff'], sign: 'SHOP' }); const l = logo(S, 'pep', { x: 1380, y: 330, w: 460, h: 190, from: 'right' });
  const f = FLAG(S, 'za', 1130, 600, 46); const c = chip(S, 'DE AAR · 1965', 1440, 600, GOLD, 66); return { sh, l, f, c, k: at('de aar') };
}, (s, lt, t) => { s.sh.tick(t); L5.pop(s.sh, lt, 0, { bob: 1 }); s.l.set(lt, .1); L5.pop(s.f, lt, s.k - .3); s.c.set(lt, s.k - .2); }, { in: 'fade' });

cut(N('its founder had a simple idea', 56.6), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ch = L5.chair(S.sub, { x: 760, y: 960, s: 1.0, name: 'PEP’S FOUNDER' }); const b = L5.big(S.ui, 'A SIMPLE IDEA', { x: 1380, y: 440, size: 110, color: GOLD, width: 800 }); const lb = L5.lens(S.sub, { x: 1380, y: 700, r: 90, col: YEL }); return { ch, b, lb };
}, (s, lt) => { L5.pop(s.ch, lt, 0, { bob: 1 }); s.b.set(lt, .4); L5.pop(s.lb, lt, .7, { r: Math.sin(lt * 2) * 8 }); });

cut(N('sell more and make less', 58.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const cs = []; for (let i = 0; i < 14; i++) cs.push(L5.coin(S.sub, { x: 280 + (i % 7) * 90, y: 520 + Math.floor(i / 7) * 110, r: 40, label: 'R' }));
  const big1 = L5.coin(S.sub, { x: 1420, y: 560, r: 170, label: 'R' }); const t1 = chip(S, 'SELL MORE', 560, 820, GREEN, 64); const t2 = chip(S, 'LESS ON EACH ITEM', 1420, 820, ORANGE, 56); return { cs, big1, t1, t2, k: at('make less') };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, .1 + i * .07, { bob: 3, ph: i })); const q = clamp((lt - s.k) / .8); L5.T(s.big1, 1420, 560, 0, 1 - .45 * E.ioC(q)); s.t1.set(lt, .2); s.t2.set(lt, s.k); });

cut(N('today pep has 2772 stores', 61.4), 'navy', { ground: 'city', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const l = logo(S, 'pep', { x: 960, y: 230, w: 440, h: 180 }); const ds = dots(S.sub, { x: 960, y: 680, n: 100, on: '#2f8cff', off: '#2f8cff', r: 14, gap: 40 });
  const n = L5.big(S.ui, '2 772', { x: 960, y: 680, size: 200, color: '#fff' }); const c = chip(S, 'PEP STORES', 960, 960, GOLD, 50); cue(a + at('2772'), 'ding', .35); return { l, ds, n, c, k: at('2772') };
}, (s, lt) => { s.l.set(lt, 0); dotsSet(s.ds, lt, .1); s.n.set(lt, s.k - .1); s.n.innerHTML = String(Math.round(2772 * E.outC(clamp((lt - s.k + .1) / 1.2)))).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); s.c.set(lt, s.k + .4); });

cut(N('its owner pepkor runs', 65.6), 'purple', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const l = logo(S, 'pepkor', { x: 520, y: 330, w: 460, h: 230, from: 'left' }); const n = L5.big(S.ui, '6 744', { x: 1330, y: 360, size: 190, color: GOLD }); const c = chip(S, 'GROUP STORES', 1330, 530, '#fff', 50);
  const a2 = logo(S, 'ack', { x: 960, y: 820, w: 640, h: 170, from: 'up' }); cue(a + at('6744'), 'ding', .3); return { l, n, c, a2, k: at('6744'), ka: at('ackermans') };
}, (s, lt) => { s.l.set(lt, 0); s.n.set(lt, s.k - .1); s.c.set(lt, s.k + .4); s.a2.set(lt, s.ka - .3); });

cut(N('and in its latest financial year it brought', 71.1), 'ember', { ground: 'none', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const cs = []; for (let i = 0; i < 18; i++) cs.push(L5.coin(S.sub, { x: 160 + (i * 97) % 1600, y: -100, r: 46 + (i % 3) * 10, label: 'R' }));
  const n = L5.big(S.ui, 'R106 BILLION', { x: 960, y: 470, size: 190, color: GOLD }); const c = chip(S, 'PEPKOR REVENUE · YEAR TO SEPT 2026', 960, 660, '#fff', 46); cue(a + at('billion'), 'coins', .35); return { cs, n, c, k: at('106') };
}, (s, lt) => { s.cs.forEach((g, i) => L5.T(g, 160 + (i * 97) % 1600, -100 + ((lt * (260 + i * 13) + i * 90) % 1300), lt * 60 + i * 20, 1)); s.n.set(lt, s.k - .2); s.c.set(lt, s.k + .5); });

cut(N('pepkor calls pep', 76.6), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 500, w: 1320, source: 'Pepkor Integrated Report 2025', date: 'p. 37', quote: 'PEP is South Africa’s largest single-brand retailer', hl: ['largest single-brand retailer'] });
  const f = FLAG(S, 'za', 960, 880, 50); return { r, f, k: at('largest') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k] }); L5.pop(s.f, lt, .5); });

cut(N('and says it sells 32 items', 80.2), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const ts = []; for (let i = 0; i < 8; i++) ts.push(i % 2 ? shoe(S.sub, { x: -200, y: 560, s: .5, col: [PINK, CYAN, YEL, GREEN][i % 4] }) : folded(S.sub, { x: -200, y: 560, s: .4, cols: [[PINK, CYAN, YEL], [ORANGE, LILAC, GREEN]][(i / 2) % 2 | 0] }));
  const n = L5.big(S.ui, '32 ITEMS', { x: 960, y: 230, size: 150, color: GOLD }); const c = chip(S, 'EVERY SECOND', 960, 920, '#fff', 64); return { ts, n, c, k: at('every second') };
}, (s, lt) => { s.ts.forEach((g, i) => { const p = ((lt * .55 + i / 8) % 1); L5.T(g, -200 + p * 2320, 640 - Math.sin(p * Math.PI) * 160, p * 200, i % 2 ? .5 : .4); }); s.n.set(lt, 0); s.c.set(lt, s.k - .2); });

cut(N('every second', 83.9, 83), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.14 }, stars: 80 }, (S, at, a) => {
  const w = watch(S.sub, { x: 960, y: 560, s: 1.15, label: '1s' }); const n = L5.big(S.ui, '32', { x: 1520, y: 520, size: 220, color: GOLD }); cue(a + .1, 'tick', .25); return { w, n };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 2 }); s.w.set((lt % 1)); s.n.set(lt, .2); s.n.style.transform += ` scale(${(1 + .06 * Math.max(0, Math.sin(lt * Math.PI * 2))).toFixed(3)})`; }, { in: 'zoom' });

cut(N('thats more than two and a half million', 85.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.07 } }, (S, at, a) => {
  const p = photo(S, 'folded', { x: 640, y: 560, w: 780, h: 520, rot: -2 }); const n = L5.big(S.ui, '2.5 MILLION+', { x: 1390, y: 470, size: 120, color: GOLD, width: 760 }); const c = chip(S, 'ITEMS A DAY', 1390, 620, '#fff', 56); return { p, n, c, k: at('a day') };
}, (s, lt) => { s.p.set(lt, 0); s.n.set(lt, .3); s.c.set(lt, s.k - .2); });

cut(N('in its latest year pep even sold', 88.6), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const ps = []; for (let i = 0; i < 9; i++) ps.push(L5.phone(S.sub, { x: 300 + (i % 3) * 210, y: 300 + Math.floor(i / 3) * 260, s: .32, w: 300, h: 560, glow: [CYAN, PINK, YEL][i % 3], screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h, fill: ['#0a7a8c', '#7a0f63', '#3a4fd0'][i % 3] }, g); for (let k = 0; k < 8; k++) sv('rect', { x: 30 + (k % 2) * 130, y: 70 + Math.floor(k / 2) * 115, width: 110, height: 95, rx: 22, fill: [YEL, PINK, CYAN, GREEN, ORANGE, '#fff'][(k + i) % 6] }, g); return null; } }));
  const n = L5.big(S.ui, '9 MILLION', { x: 1350, y: 440, size: 150, color: GOLD, width: 900 }); const c = chip(S, 'CELLPHONES SOLD BY PEP', 1350, 610, '#fff', 52); return { ps, n, c, k: at('9 million') };
}, (s, lt, t) => { s.ps.forEach((p, i) => { p.tick && p.tick(t); L5.pop(p, lt, i * .08, { bob: 4, ph: i }); }); s.n.set(lt, s.k - .2); s.c.set(lt, s.k + .4); });

cut(N('mr price started twenty years later', 92.3), 'magenta', { ground: 'hills', cam: { z0: 1.0, z1: 1.1, x0: 30, x1: -30 } }, (S, at, a) => {
  const l = logo(S, 'mrp', { x: 560, y: 360, w: 420, h: 280, from: 'left' }); const sh = L5.shop(S.sub, { x: 1350, y: 920, s: .85, col: '#d6347e', aw: ['#fff', RED], sign: 'SHOP' });
  const f = FLAG(S, 'za', 330, 720, 46); const c = chip(S, 'KLERKSDORP · 1985', 640, 720, GOLD, 60); return { l, sh, f, c, k: at('1985') };
}, (s, lt, t) => { s.l.set(lt, 0); s.sh.tick(t); L5.pop(s.sh, lt, .2, { bob: 1 }); L5.pop(s.f, lt, s.k - .3); s.c.set(lt, s.k - .2); }, { in: 'whip' });

cut(N('two founders one idea', 97.4), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c1 = L5.chair(S.sub, { x: 640, y: 960, s: .85, name: 'CO-FOUNDER', col: '#d6347e' }); const c2 = L5.chair(S.sub, { x: 1280, y: 960, s: .85, name: 'CO-FOUNDER', col: '#3a4fd0' });
  const b = L5.big(S.ui, 'ONE IDEA', { x: 960, y: 200, size: 120, color: GOLD }); return { c1, c2, b, k: at('one idea') };
}, (s, lt) => { L5.pop(s.c1, lt, 0, { bob: 1 }); L5.pop(s.c2, lt, .2, { bob: 1, ph: 1 }); s.b.set(lt, s.k - .2); });

cut(N('goodquality clothing at prices', 100.4), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1300, source: 'Mr Price Group · The Mr Price story', date: 'mrpricegroup.com', quote: 'offer good-quality clothing at prices people could afford', hl: ['good-quality', 'prices people could afford'] }); return { r, k1: at('good'), k2: at('prices') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k1, s.k2] }); });

cut(N('this year it bought n k d', 104.0), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const n = nameCard(S, 'NKD', { x: 700, y: 480, w: 520, h: 230, size: 130, caption: 'NOW OWNED BY MR PRICE' }); const f = FLAG(S, 'eu', 1340, 460, 80); const c = chip(S, 'DISCOUNT CHAIN · EUROPE', 1340, 640, GOLD, 52); return { n, f, c, k: at('europe') };
}, (s, lt) => { s.n.set(lt, .1); L5.pop(s.f, lt, s.k - .5); s.c.set(lt, s.k - .3); });

cut(N('and now runs more than 5400', 107.0), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const gl = L5.globe(S.sub, { x: 600, y: 560, r: 300 }); const n = L5.big(S.ui, '5 400+ STORES', { x: 1380, y: 330, size: 110, color: GOLD, width: 860 });
  const fa = FLAG(S, 'za', 1150, 540, 40); const ca = chip(S, '3 248 IN AFRICA', 1430, 540, '#fff', 50); const fe = FLAG(S, 'eu', 1150, 700, 40); const ce = chip(S, '2 162 NKD, 7 COUNTRIES', 1470, 700, '#fff', 46); return { gl, n, fa, ca, fe, ce, ka: at('africa'), ke: at('seven') };
}, (s, lt, t) => { s.gl.tick(t); L5.pop(s.gl, lt, 0, { bob: 2 }); s.n.set(lt, .2); L5.pop(s.fa, lt, s.ka - .3); s.ca.set(lt, s.ka - .2); L5.pop(s.fe, lt, s.ke - .3); s.ce.set(lt, s.ke - .2); });

cut(N('so two companies selling to millions', 112.9), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'jhb', { x: 700, y: 520, w: 900, h: 510, rot: -2 }); const fs = crowd(S.sub, { n: 12, cols: 6, x0: 1200, y0: 760, dx: 110, dy: 160, s: .3, seed: 3 }); const c = chip(S, 'MILLIONS WHO COUNT EVERY RAND', 960, 960, GOLD, 50); return { p, fs, c };
}, (s, lt, t) => { s.p.set(lt, 0); crowdSet(s.fs, lt, t, .3); s.c.set(lt, .8); });

cut(N('like zanele', 117.6), 'sunset', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const z = zan(S.sub, { x: 860, y: 1000, s: 1.3 }); const k1 = kidA(S.sub, { x: 1120, y: 1000, s: .8 }); const k2 = kidB(S.sub, { x: 1280, y: 1000, s: .75 }); return { z, k1, k2 };
}, (s, lt, t) => { s.z.set(t, { pose: 'hips', expr: 'smile' }); s.k1.set(t + .4, { pose: 'cheer' }); s.k2.set(t + .8, { pose: 'wave' }); });

cut(N('and heres the lesson', 119.1), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 100 }, (S, at, a) => {
  const st = L5.stamp(S.ui, 'THE LESSON', { x: 960, y: 300, size: 140, col: GOLD, rot: -6 }); const A = folded(S.sub, { x: 640, y: 940, s: .6, cols: [PINK, PINK] }); const B = folded(S.sub, { x: 1280, y: 940, s: .6, cols: [CYAN, CYAN] }); const l = L5.lens(S.sub, { x: 960, y: 760, r: 110, col: GOLD }); cue(a + .3, 'stamp', .35); return { st, A, B, l };
}, (s, lt) => { s.st.set(lt, .3); L5.pop(s.A, lt, 0, { bob: 2 }); L5.pop(s.B, lt, .1, { bob: 2, ph: 1 }); L5.pop(s.l, lt, .2, { x: 960 + Math.sin(lt * 2) * 200 }); }, { in: 'zoom' });

cut(N('price is what you pay', 122.4), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const ti = L5.till(S.sub, { x: 580, y: 900, s: .9, screen: 'R60.00' }); const b = L5.big(S.ui, 'PRICE =<br>WHAT YOU PAY', { x: 1340, y: 520, size: 120, color: '#fff', width: 900 }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.05'; return { ti, b };
}, (s, lt) => { L5.pop(s.ti, lt, 0, { bob: 1 }); s.ti.open(clamp((lt - .6) / .4)); s.b.set(lt, .1); });

cut(N('value is what you get', 124.4), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const fd = folded(S.sub, { x: 520, y: 760, s: 1.0, cols: [CYAN, CYAN, PINK, YEL] }); const ta = tally(S.sub, { x: 520, y: 880, n: 10, gap: 34, h: 80 });
  const b = L5.big(S.ui, 'VALUE =<br>WHAT YOU GET<br>EACH TIME', { x: 1330, y: 520, size: 110, color: GOLD, width: 900 }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.05'; return { fd, ta, b };
}, (s, lt) => { L5.pop(s.fd, lt, 0, { bob: 2 }); s.ta.set(clamp((lt - .4) / 2.2)); s.b.set(lt, .1); });

cut(N('a cheap shop can be a great deal', 127.4), 'purple', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 960, y: 920, s: 1.05, col: ORANGE, sign: 'SHOP' }); const g = chip(S, '✓ A GREAT DEAL', 520, 300, GREEN, 70); const w = L5.warn(S.sub, { x: 1440, y: 330, s: .9, col: RED, label: '!' }); const wt = chip(S, 'OR A TRAP', 1440, 520, '#fff', 60);
  cue(a + at('trap'), 'stamp', .3); return { sh, g, w, wt, kg: at('great'), kt: at('trap') };
}, (s, lt, t) => { s.sh.tick(t); L5.pop(s.sh, lt, 0, { bob: 1 }); s.g.set(lt, s.kg - .2); L5.pop(s.w, lt, s.kt - .2, { r: Math.sin(lt * 5) * 4 }); s.wt.set(lt, s.kt); });

cut(N('so how do they actually do it', 131.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const ns = ['1', '2', '3'].map((n, i) => L5.node(S.sub, { x: 560 + i * 400, y: 560, col: [GOLD, CYAN, PINK][i], label: 'SECRET ' + n, w: 300, h: 220 })); const b = L5.big(S.ui, 'THREE SECRETS', { x: 960, y: 220, size: 120, color: '#fff' }); return { ns, b, k: at('three secrets') };
}, (s, lt) => { s.ns.forEach((c, i) => L5.pop(c, lt, .1 + i * .3, { bob: 6, ph: i })); s.b.set(lt, s.k - .2); });

// =====================================================================================================
// CH2 SECRET 1: VOLUME (teal)
// =====================================================================================================
cut(N('secret number one', 136.6), 'teal', { ground: 'none', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const sf = L5.shelf(S.sub, { x: 960, y: 1000, s: .9, rows: 3, cols: 8 }); const n = L5.big(S.ui, 'SECRET 1', { x: 960, y: 200, size: 90, color: '#fff' }); const b = L5.big(S.ui, 'VOLUME', { x: 960, y: 340, size: 190, color: GOLD }); return { sf, n, b, k: at('volume') };
}, (s, lt) => { L5.pop(s.sf, lt, 0, { bob: 0 }); s.sf.set(clamp((lt - .3) / 2)); s.n.set(lt, 0); s.b.set(lt, s.k - .2); }, { chap: 1, in: 'zoom' });

cut(N('when you buy one tshirt', 139.4), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const te = L5.tee(S.sub, { x: 960, y: 560, s: 1.1, col: ORANGE }); const t = chip(S, 'ONE T-SHIRT = FULL PRICE', 960, 920, '#fff', 64); return { te, t, k: at('full price') };
}, (s, lt) => { L5.pop(s.te, lt, 0, { sway: 2 }); s.t.set(lt, s.k - .4); });

cut(N('when you buy a million', 142.6), 'teal', { ground: 'none', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const fs = []; for (let i = 0; i < 40; i++) fs.push(folded(S.sub, { x: 185 + (i % 10) * 172, y: 400 + Math.floor(i / 10) * 170, s: .26, cols: [[PINK, CYAN, YEL, GREEN], [ORANGE, LILAC, CYAN, PINK]][i % 2] }));
  const n = L5.big(S.ui, '× 1 000 000', { x: 960, y: 200, size: 150, color: GOLD }); return { fs, n };
}, (s, lt) => { s.fs.forEach((g, i) => L5.pop(g, lt, .05 + i * .025, { bob: 2, ph: i })); s.n.set(lt, .1); });

cut(N('the factory gives you a much better price', 145.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'mill', { x: 700, y: 500, w: 940, h: 470, rot: -1.5 }); const b = L5.big(S.ui, 'PRICE ↓', { x: 1560, y: 470, size: 130, color: GREEN, width: 500 }); const c = chip(S, 'A MUCH BETTER PRICE', 960, 900, GOLD, 62); return { p, b, c, k: at('better') };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, s.k - .4); s.c.set(lt, s.k - .2); });

cut(N('because its machines its workers', 147.7), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'hands', { x: 640, y: 520, w: 800, h: 530, rot: 2 }); const ws = ['MACHINES', 'WORKERS', 'FABRIC ORDERS'].map((w, i) => chip(S, w, 1430, 300 + i * 140, [CYAN, PINK, YEL][i], 58));
  const c = chip(S, 'BUSY FOR MONTHS', 1430, 760, GOLD, 64); return { p, ws, c, ks: [at('machines'), at('workers'), at('fabric')], km: at('months') };
}, (s, lt) => { s.p.set(lt, 0); s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); s.c.set(lt, s.km - .3); });

cut(N('pepkor buys on a huge scale', 151.9), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const l = logo(S, 'pepkor', { x: 960, y: 220, w: 420, h: 210 }); const sf = L5.shelf(S.sub, { x: 960, y: 1000, s: .8, rows: 3, cols: 10, col: '#e0a060' }); const b = chip(S, 'A HUGE SCALE', 960, 430, GOLD, 70); return { l, sf, b, k: at('huge') };
}, (s, lt) => { s.l.set(lt, 0); L5.pop(s.sf, lt, .1, { bob: 0 }); s.sf.set(clamp((lt - .1) / 1.6)); s.b.set(lt, s.k - .2); });

cut(N('it has its own buying office in shanghai', 154.4), 'magenta', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const tw = L5.tower(S.sub, { x: 640, y: 980, s: .95, col: '#c2364a' }); const f = FLAG(S, 'cn', 1320, 400, 95); const c = chip(S, 'BUYING OFFICE · SHANGHAI', 1320, 580, GOLD, 56); return { tw, f, c, k: at('shanghai') };
}, (s, lt, t) => { s.tw.tick(t); L5.pop(s.tw, lt, 0); L5.pop(s.f, lt, s.k - .4); s.c.set(lt, s.k - .2); }, { in: 'whip' });

cut(N('it owns pepclo', 156.8), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const n = nameCard(S, 'PEPCLO', { x: 960, y: 420, w: 560, h: 210, size: 110, caption: 'PEPKOR’S CLOTHING FACTORY' }); const f = FLAG(S, 'za', 960, 780, 60); return { n, f };
}, (s, lt) => { s.n.set(lt, 0); L5.pop(s.f, lt, .5); });

cut(N('a clothing factory that makes', 159.6), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const bx = []; for (let i = 0; i < 8; i++) { const g = L5.grp(S.sub, 0, 820, 1); sv('rect', { x: -90, y: -120, width: 180, height: 120, rx: 14, fill: L5.fill(S.sub.defs, '#e0a060') }, g); sv('rect', { x: -16, y: -120, width: 32, height: 120, fill: '#f4d09a', opacity: .7 }, g); bx.push(g); }
  sv('rect', { x: 0, y: 820, width: 1920, height: 40, rx: 20, fill: '#2a3a8a' }, S.sub.svg); const n = L5.big(S.ui, '12 MILLION+', { x: 960, y: 260, size: 170, color: GOLD }); const c = chip(S, 'GARMENTS A YEAR', 960, 440, '#fff', 60); return { bx, n, c, k: at('12 million') };
}, (s, lt) => { s.bx.forEach((g, i) => L5.T(g, ((lt * 260 + i * 280) % 2240) - 160, 820, 0, 1)); s.n.set(lt, s.k - .2); s.c.set(lt, s.k + .5); });

cut(N('and it says it sourced 235', 162.8), 'mint', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const n = L5.big(S.ui, '235 MILLION', { x: 960, y: 380, size: 190, color: GOLD }); const f = FLAG(S, 'za', 960, 640, 70); const c = chip(S, 'ITEMS FROM SOUTH AFRICAN SUPPLIERS', 960, 830, '#fff', 54); cue(a + at('235'), 'ding', .3); return { n, f, c, k: at('235'), ks: at('south african') };
}, (s, lt) => { s.n.set(lt, s.k - .2); L5.pop(s.f, lt, s.k + .6); s.c.set(lt, s.k + .8); });

cut(N('suppliers in one year', 165.9), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'stack', { x: 700, y: 540, w: 860, h: 560, rot: -2 }); const c = chip(S, 'IN ONE YEAR', 1440, 480, GOLD, 66); const c2 = L5.tag(S.ui, 'Pepkor Integrated Report 2025', { x: 1440, y: 600, size: 34, bg: '#fff' }); return { p, c, c2 };
}, (s, lt) => { s.p.set(lt, 0); s.c.set(lt, .3); s.c2.set(lt, .6); });

cut(N('a big buyer can also keep things simple', 169.8), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const fd = folded(S.sub, { x: 960, y: 860, s: 1.25, cols: [CYAN, CYAN, PINK, PINK, YEL] }); const b = L5.big(S.ui, 'KEEP IT SIMPLE', { x: 960, y: 200, size: 130, color: GOLD }); return { fd, b, k: at('simple') };
}, (s, lt) => { L5.pop(s.fd, lt, 0, { bob: 2 }); s.b.set(lt, s.k - .3); });

cut(N('the same basic tshirt in a few colours', 172.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.08, x0: -30, x1: 30 } }, (S, at, a) => {
  const r = L5.rack(S.sub, { x: 960, y: 960, s: 1.0, w: 1300, cols: [CYAN, CYAN, PINK, PINK, YEL, YEL] }); const c = chip(S, 'SAME T-SHIRT · FEW COLOURS · HUGE NUMBERS', 960, 140, '#fff', 48); return { r, c };
}, (s, lt, t) => { s.r.tick(t); s.c.set(lt, .2); });

cut(N('then all of it has to move', 176.8), 'navy', { ground: 'waves', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'port', { x: 960, y: 470, w: 1100, h: 620, rot: -1 }); const c = chip(S, 'IT ALL HAS TO MOVE', 960, 930, GOLD, 64); return { p, c };
}, (s, lt) => { s.p.set(lt, 0); s.c.set(lt, .4); }, { in: 'whip' });

cut(N('pepkors own logistics business', 179.0), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.04, x0: -60, x1: 60 } }, (S, at, a) => {
  const tr = L5.truck(S.sub, { x: 700, y: 930, s: .95, col: ORANGE }); const l = logo(S, 'pepkor', { x: 1430, y: 250, w: 380, h: 190, from: 'right' }); const n = L5.big(S.ui, '5 000+ STORES', { x: 1400, y: 480, size: 100, color: GOLD, width: 800 }); return { tr, l, n, k: at('5000') };
}, (s, lt, t) => { s.tr.tick(t, 1.4); L5.T(s.tr, 600 + lt * 90, 930, 0, .95); s.l.set(lt, 0); s.n.set(lt, s.k - .2); });

cut(N('the fewer times a box is handled', 183.6), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'boxes', { x: 640, y: 520, w: 820, h: 540, rot: 2 }); const b = L5.big(S.ui, 'FEWER HANDS', { x: 1420, y: 420, size: 110, color: '#fff', width: 800 }); const c = chip(S, '= LESS PER SHIRT', 1420, 580, GOLD, 62); return { p, b, c, k: at('less') };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .3); s.c.set(lt, s.k - .3); });

cut(N('pepkor puts it in one line', 187.9), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1340, source: 'Pepkor Integrated Report 2025', date: 'p. 48', quote: 'Leverage and efficiency are Pepkor’s competitive edge – the mechanism that turns scale into value.', hl: ['turns scale into value'] }); return { r, k: at('scale') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k - .2] }); });

cut(N('but volume only works', 192.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const r = L5.rack(S.sub, { x: 960, y: 960, s: .95, w: 1300 }); const c = chip(S, 'ONLY IF THE SHIRTS KEEP SELLING', 960, 150, GOLD, 56); return { r, c };
}, (s, lt, t) => { s.r.tick(t); s.r.tees.forEach((g, i) => { const q = clamp((lt - .8 - i * .3) / .3); g.setAttribute('opacity', (1 - q).toFixed(2)); }); s.c.set(lt, .2); });

cut(N('and thats where secret number two', 195.6), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 80 }, (S, at, a) => {
  const b = L5.big(S.ui, '2', { x: 960, y: 520, size: 420, color: CYAN }); const c = chip(S, 'SECRET NUMBER TWO…', 960, 860, '#fff', 56); return { b, c };
}, (s, lt) => { s.b.set(lt, 0); s.b.style.textShadow = `0 0 ${(30 + 20 * Math.sin(lt * 3)).toFixed(0)}px rgba(71,227,255,.7)`; s.c.set(lt, .4); }, { in: 'zoom' });

// =====================================================================================================
// CH3 SECRET 2: CASH (purple)
// =====================================================================================================
cut(N('secret number two cash', 198.4), 'purple', { ground: 'none', cam: { z0: 1.1, z1: 1.0 } }, (S, at, a) => {
  const ti = L5.till(S.sub, { x: 960, y: 960, s: .9, screen: 'R60.00' }); const n = L5.big(S.ui, 'SECRET 2', { x: 960, y: 170, size: 90, color: '#fff' }); const b = L5.big(S.ui, 'CASH', { x: 960, y: 310, size: 190, color: GOLD }); cue(a + at('cash') + .3, 'coins', .3); return { ti, n, b, k: at('cash') };
}, (s, lt) => { L5.pop(s.ti, lt, 0, { bob: 1 }); s.ti.open(clamp((lt - s.k) / .5)); s.n.set(lt, 0); s.b.set(lt, s.k - .2); }, { chap: 1, in: 'zoom' });

cut(N('out of every 100 rand', 201.1), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const ds = dots(S.sub, { x: 700, y: 560, n: 0, off: '#c9cbe8', r: 22, gap: 60 }); const l = logo(S, 'pepkor', { x: 1460, y: 300, w: 380, h: 190, from: 'right' }); const b = L5.big(S.ui, 'R100', { x: 1460, y: 560, size: 150, color: '#fff' }); const c = chip(S, 'SPENT BY CUSTOMERS', 1460, 720, GOLD, 46); return { ds, l, b, c };
}, (s, lt) => { dotsSet(s.ds, lt, 0); s.l.set(lt, .2); s.b.set(lt, .4); s.c.set(lt, .8); });

cut(N('about 82 rand is paid in cash', 205.0), 'purple', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ds = dots(S.sub, { x: 700, y: 560, n: 100, on: '#c9cbe8', off: '#c9cbe8', r: 22, gap: 60 }); const b = L5.big(S.ui, 'R82', { x: 1460, y: 460, size: 200, color: GREEN }); const c = chip(S, 'PAID IN CASH', 1460, 640, '#fff', 56); cue(a + at('82'), 'ding', .3); return { ds, b, c, k: at('82') };
}, (s, lt) => { s.ds.forEach((d, i) => d.setAttribute('fill', i < 82 * clamp((lt - s.k + .2) / 1.2) ? GREEN : '#c9cbe8')); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); }, { in: 'fade' });

cut(N('at mr price its even higher', 207.9), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const l = logo(S, 'mrp', { x: 760, y: 480, w: 460, h: 300, from: 'left' }); const b = L5.big(S.ui, 'EVEN HIGHER', { x: 1380, y: 480, size: 110, color: GOLD, width: 800 }); return { l, b, k: at('higher') };
}, (s, lt) => { s.l.set(lt, 0); s.b.set(lt, s.k - .3); });

cut(N('about 89 rand of every', 210.1), 'magenta', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ds = dots(S.sub, { x: 700, y: 560, n: 100, on: '#c9cbe8', off: '#c9cbe8', r: 22, gap: 60 }); const b = L5.big(S.ui, 'R89', { x: 1460, y: 460, size: 200, color: GREEN }); const c = chip(S, 'OF EVERY R100 · CASH', 1460, 640, '#fff', 50); cue(a + at('89'), 'ding', .3); return { ds, b, c, k: at('89') };
}, (s, lt) => { s.ds.forEach((d, i) => d.setAttribute('fill', i < 89 * clamp((lt - s.k + .2) / 1.2) ? GREEN : '#c9cbe8')); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('mr price describes itself', 213.3), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1340, source: 'Mr Price Group', date: 'mrpricegroup.com', quote: 'a cash-based, omni-channel business obsessed with providing fashion-value offerings', hl: ['cash-based'] }); return { r, k: at('cashbased') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k - .1] }); });

cut(N('why does that matter for prices', 217.2), 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const z = zan(S.sub, { x: 700, y: 1000, s: 1.2 }); const b = L5.big(S.ui, 'WHY DOES CASH<br>MATTER?', { x: 1350, y: 420, size: 110, color: GOLD, width: 900 }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.05'; return { z, b };
}, (s, lt, t) => { s.z.set(t, { pose: 'think', expr: 'focus' }); s.b.set(lt, .1); });

cut(N('think about a shop that sells on credit', 219.4), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 700, y: 930, s: 1.0, col: '#7a2a63', aw: [ORANGE, '#fff'], sign: 'CREDIT' }); const cd = L5.card(S.sub, { x: 1420, y: 520, s: .9, col: PINK, label: 'STORE ACCOUNT' }); return { sh, cd };
}, (s, lt, t) => { s.sh.tick(t); L5.pop(s.sh, lt, 0, { bob: 1 }); L5.pop(s.cd, lt, .4, { r: -6, sway: 2 }); });

cut(N('it has to check every customer', 221.8), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 900, y: 560, s: 1.1, title: 'APPLICATION', accentC: '#c2364a' }); const l = L5.lens(S.sub, { x: 1000, y: 520, r: 150, col: GOLD }); const c = chip(S, 'CHECK EVERY CUSTOMER', 960, 920, '#fff', 58); return { d, l, c };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -2 }); L5.pop(s.l, lt, .2, { x: 900 + Math.sin(lt * 2.2) * 160, y: 520 + Math.cos(lt * 1.7) * 90 }); s.c.set(lt, .2); });

cut(N('send statements', 223.9), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const ds = [0, 1, 2, 3].map(i => L5.doc(S.sub, { x: 960, y: 560, s: .6, title: 'STATEMENT', accentC: '#3a4fd0' })); const c = chip(S, 'SEND STATEMENTS', 960, 940, '#fff', 58); return { ds, c };
}, (s, lt) => { s.ds.forEach((d, i) => { const q = E.outC(clamp((lt - i * .25) / .7)); L5.T(d, 960 + (i - 1.5) * 330 * q, 520 - Math.sin(q * Math.PI) * 60, (i - 1.5) * 8 * q, .6); }); s.c.set(lt, .1); });

cut(N('chase late payments', 225.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 760, y: 560, s: 1.0, w: 300, h: 560, glow: RED, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#2a0f2a' }, g); L5.txt(g, 'LATE', { x: w / 2, y: h * .45, 'font-size': 90, fill: RED }); L5.txt(g, 'PAYMENT', { x: w / 2, y: h * .58, 'font-size': 46, fill: '#fff' }); return null; } });
  const c = chip(S, 'CHASE LATE PAYMENTS', 1380, 540, '#fff', 58); cue(a + .2, 'ding', .2); return { p, c };
}, (s, lt, t) => { s.p.tick && s.p.tick(t); L5.pop(s.p, lt, 0, { r: Math.sin(lt * 30) * 3 * Math.max(0, Math.sin(lt * 3)) }); s.c.set(lt, .1); });

cut(N('and cover the people who never pay', 227.0), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 760, y: 560, s: 1.1, title: 'ACCOUNT', accentC: '#7a2a63' }); const st = L5.stamp(S.ui, 'NEVER PAID', { x: 760, y: 560, size: 90, col: RED, rot: -12 }); const c = chip(S, 'THE SHOP COVERS IT', 1420, 560, GOLD, 56); cue(a + at('never'), 'stamp', .3); return { d, st, c, k: at('never') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: 2 }); s.st.set(lt, s.k); s.c.set(lt, s.k + .3); });

cut(N('all of that costs money', 228.7), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const t = L5.priceTag(S.sub, { x: 640, y: 160, s: 1.5, text: 'PRICE' }); const ws = ['+ CHECKS', '+ STATEMENTS', '+ CHASING', '+ BAD DEBTS'].map((w, i) => chip(S, w, 1380, 280 + i * 150, ['#fff', '#fff', '#fff', RED][i], 56));
  return { t, ws, k: at('ends up') };
}, (s, lt, t) => { s.t.tick(t); L5.pop(s.t, lt, 0, { bob: 0, s: 1.5 + .25 * E.ioC(clamp((lt - s.k) / 1)) }); s.ws.forEach((w, i) => w.set(lt, .2 + i * .35)); });

cut(N('a cash shop skips most of that', 232.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ws = ['CHECKS', 'STATEMENTS', 'CHASING', 'BAD DEBTS'].map((w, i) => chip(S, w, 960, 260 + i * 150, '#fff', 56)); const st = L5.stamp(S.ui, 'SKIPPED', { x: 960, y: 520, size: 130, col: GREEN, rot: -8 }); cue(a + at('skips'), 'stamp', .3); return { ws, st, k: at('skips') };
}, (s, lt) => { s.ws.forEach((w, i) => { w.set(lt, 0); w.style.opacity = (1 - .75 * clamp((lt - s.k) / .4)).toFixed(2); }); s.st.set(lt, s.k + .1); });

cut(N('the money is in the till', 234.9), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const ti = L5.till(S.sub, { x: 640, y: 930, s: .9, screen: 'PAID' }); const p = photo(S, 'bags', { x: 1380, y: 480, w: 720, h: 480, rot: 2 }); const c = chip(S, 'PAID THE MOMENT IT LEAVES', 1380, 820, GOLD, 48); cue(a + .4, 'coins', .3); return { ti, p, c, k: at('leaves') };
}, (s, lt) => { L5.pop(s.ti, lt, 0, { bob: 1 }); s.ti.open(clamp((lt - .3) / .5)); s.p.set(lt, s.k - .5); s.c.set(lt, s.k - .2); });

cut(N('so it can sell cheaper', 238.5), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const cs = []; for (let i = 0; i < 6; i++) cs.push(L5.coin(S.sub, { x: 500, y: 760 - i * 46, r: 90, label: 'R' })); const c1 = chip(S, '✓ SELLS CHEAPER', 1340, 420, GREEN, 66); const c2 = chip(S, '✓ STILL GETS PAID', 1340, 580, GOLD, 66); return { cs, c1, c2, k: at('still') };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, i * .12, { bob: 0, y: 760 - i * 46 })); s.c1.set(lt, .1); s.c2.set(lt, s.k - .2); });

cut(N('now hold on to that word credit', 241.7), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 100 }, (S, at, a) => {
  const b = L5.big(S.ui, 'CREDIT', { x: 960, y: 500, size: 260, color: GOLD }); const c = chip(S, 'HOLD ON TO THIS WORD', 960, 720, '#fff', 56); return { b, c, k: at('credit') };
}, (s, lt) => { s.b.set(lt, s.k - .3); s.c.set(lt, .1); s.b.style.textShadow = `0 0 ${(30 + 20 * Math.sin(lt * 3)).toFixed(0)}px rgba(247,190,51,.7)`; }, { in: 'zoom' });

cut(N('because these cash shops are quietly', 244.3), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 600, y: 930, s: .9, col: ORANGE, sign: 'SHOP' }); const bf = L5.bankFront(S.sub, { x: 1360, y: 960, s: .8 }); const lk = L5.link(S.sub, 820, 620, 1180, 600, { col: GOLD, bend: -140 });
  const c = chip(S, 'INTO THE MONEY BUSINESS', 960, 160, GOLD, 58); return { sh, bf, lk, c, k: at('money business') };
}, (s, lt, t) => { s.sh.tick(t); s.bf.tick(t); L5.pop(s.sh, lt, 0, { bob: 1 }); L5.pop(s.bf, lt, .3, { bob: 1 }); s.lk.set(t, clamp((lt - .6) / .8)); s.c.set(lt, s.k - .4); });

cut(N('well come back to that', 248.2), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const cd = L5.card(S.sub, { x: 960, y: 520, s: 1.0, col: PINK, label: 'CREDIT' }); const c = chip(S, 'WE’LL COME BACK TO THIS', 960, 860, '#fff', 54); return { cd, c };
}, (s, lt) => { L5.pop(s.cd, lt, 0, { r: -4, sway: 2, x: 960 + E.ioC(clamp((lt - 1.2) / .8)) * 600, s: 1 - .5 * E.ioC(clamp((lt - 1.2) / .8)) }); s.c.set(lt, .2); });

// =====================================================================================================
// CH4 SECRET 3: LOW COSTS (magenta)
// =====================================================================================================
cut(N('secret number three', 250.3), 'magenta', { ground: 'city', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 960, y: 950, s: .9, col: '#2f56c8', aw: [YEL, '#fff'], sign: 'SHOP' }); const n = L5.big(S.ui, 'SECRET 3', { x: 960, y: 170, size: 90, color: '#fff' }); const b = L5.big(S.ui, 'LOW COSTS', { x: 960, y: 320, size: 170, color: GOLD }); return { sh, n, b, k: at('low costs') };
}, (s, lt, t) => { s.sh.tick(t); L5.pop(s.sh, lt, 0, { bob: 1 }); s.n.set(lt, 0); s.b.set(lt, s.k - .2); }, { chap: 1, in: 'zoom' });

cut(N('peps founder built the first stores', 253.1), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const ch = L5.chair(S.sub, { x: 600, y: 960, s: .9, name: 'PEP’S FOUNDER', col: '#2f56c8' }); const d = L5.doc(S.sub, { x: 1340, y: 560, s: 1.1, title: 'THE RECIPE', accentC: '#d6347e' }); return { ch, d, k: at('recipe') };
}, (s, lt) => { L5.pop(s.ch, lt, 0, { bob: 1 }); L5.pop(s.d, lt, s.k - .5, { r: 3, sway: 1 }); });

cut(N('low rent low prices', 257.0), 'magenta', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 600, y: 930, s: .9, col: '#2f56c8', aw: [YEL, '#fff'], sign: 'SHOP' }); const ws = ['LOW RENT', 'LOW PRICES', 'LITTLE ADVERTISING'].map((w, i) => chip(S, '✓ ' + w, 1360, 320 + i * 170, [GOLD, '#fff', CYAN][i], 64));
  return { sh, ws, ks: [at('low rent'), at('low prices'), at('little')] };
}, (s, lt, t) => { s.sh.tick(t); L5.pop(s.sh, lt, 0, { bob: 1 }); s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); });

cut(N('selfservice and lots of stock', 260.2), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'rail', { x: 680, y: 520, w: 860, h: 570, rot: -2 }); const ws = ['SELF-SERVICE', 'LOTS OF STOCK ON DISPLAY'].map((w, i) => chip(S, '✓ ' + w, 1440, 420 + i * 170, [GREEN, PINK][i], 54)); return { p, ws, ks: [at('selfservice'), at('lots')] };
}, (s, lt) => { s.p.set(lt, 0); s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); });

cut(N('sixty years later', 263.6), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c1 = cal(S.sub, { x: 640, y: 560, s: .8, top: 'FIRST PEP', big: '1965', sub: 'DE AAR', col: '#2f56c8' }); const c2 = cal(S.sub, { x: 1280, y: 560, s: .8, top: '60 YEARS ON', big: '2025', sub: 'PEPKOR REPORT', col: '#d6347e' });
  [c1, c2].forEach(c => c.big.setAttribute('font-size', 170)); const b = L5.big(S.ui, 'SIXTY YEARS LATER', { x: 960, y: 150, size: 100, color: GOLD }); return { c1, c2, b };
}, (s, lt) => { L5.pop(s.c1, lt, 0, { r: -3 }); L5.pop(s.c2, lt, .4, { r: 3 }); s.b.set(lt, .2); });

cut(N('pepkor says it has one of the lowest', 266.3), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1340, source: 'Pepkor Integrated Report 2025', date: 'p. 48', quote: 'Pepkor achieves one of the lowest costs of doing business in South African retail', hl: ['one of the lowest costs'] }); return { r, k: at('lowest') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k - .3] }); });

cut(N('heres how thin the margin is', 269.7), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 520, r: 220, label: 'R' }); const b = L5.big(S.ui, 'HOW THIN?', { x: 960, y: 880, size: 120, color: GOLD }); return { c, b };
}, (s, lt) => { const q = E.ioC(clamp((lt - .3) / 1.2)); L5.T(s.c, 960, 520, 0, 1, Math.max(.05, 1 - .95 * q)); s.b.set(lt, .2); }, { in: 'zoom' });

cut(N('for every 100 rand of sales', 271.6), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.04 } }, (S, at, a) => {
  const br = bar(S.sub, { x: 260, y: 520, w: 1400, h: 150 }); br.seg(0, 100, '#c9cbe8'); const b = L5.big(S.ui, 'R100 OF SALES', { x: 960, y: 300, size: 110, color: '#fff' }); return { br, b };
}, (s, lt) => { s.br.grow(0, E.ioC(clamp((lt - .1) / .9))); s.b.set(lt, 0); });

cut(N('both groups keep about 41', 274.8), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.04 } }, (S, at, a) => {
  const br = bar(S.sub, { x: 260, y: 520, w: 1400, h: 150 }); br.seg(0, 59, '#8a8fb8'); br.seg(59, 100, GOLD); const t1 = chip(S, 'R59 · THE GOODS', 674, 780, '#fff', 54); const t2 = chip(S, 'R41 KEPT', 1373, 780, GOLD, 60);
  const l1 = logo(S, 'pep', { x: 640, y: 220, w: 300, h: 130 }); const l2 = logo(S, 'mrp', { x: 1280, y: 220, w: 240, h: 160 }); cue(a + at('41'), 'ding', .3); return { br, t1, t2, l1, l2, k: at('41') };
}, (s, lt) => { s.br.grow(0, 1); s.br.grow(1, E.ioC(clamp((lt - s.k + .3) / .7))); s.t1.set(lt, .1); s.t2.set(lt, s.k); s.l1.set(lt, 0); s.l2.set(lt, .15); });

cut(N('out of that 41 rand comes', 278.3), 'magenta', { ground: 'none', cam: { z0: 1.04, z1: 1.0 } }, (S, at, a) => {
  const br = bar(S.sub, { x: 260, y: 460, w: 1400, h: 150, max: 41 }); br.seg(0, 41, GOLD); const ws = ['RENT', 'STAFF', 'TRUCKS', 'ELECTRICITY'].map((w, i) => chip(S, w, 380 + i * 400, 760, [PINK, CYAN, ORANGE, LILAC][i], 56));
  const b = L5.big(S.ui, 'THE R41', { x: 960, y: 250, size: 110, color: GOLD }); return { br, ws, b, ks: [at('rent'), at('staff'), at('trucks'), at('electricity')] };
}, (s, lt) => { s.br.grow(0, 1 - .22 * s.ks.filter(k => lt > k).length); s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); s.b.set(lt, 0); });

cut(N('and only then the profit', 282.9), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 40 }, (S, at, a) => {
  const br = bar(S.sub, { x: 260, y: 460, w: 1400, h: 150, max: 41 }); br.seg(0, 5, GOLD); const b = L5.big(S.ui, 'THEN PROFIT', { x: 960, y: 760, size: 120, color: GOLD }); cue(a + at('profit'), 'ding', .25); return { br, b, k: at('profit') };
}, (s, lt) => { s.br.grow(0, .4 + .6 * Math.abs(Math.sin(lt * 2))); s.b.set(lt, s.k - .2); });

cut(N('thats thin', 285.5), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const r = L5.rack(S.sub, { x: 640, y: 900, s: .62, w: 900, cols: [ORANGE, ORANGE, YEL, YEL] }); const cs = []; for (let i = 0; i < 5; i++) cs.push(L5.coin(S.sub, { x: 640, y: 760, r: 40, label: 'R' }));
  const st = L5.stamp(S.ui, 'LOW PRICES GONE', { x: 1360, y: 640, size: 80, col: RED, rot: -8 }); const th = L5.big(S.ui, 'THAT’S THIN', { x: 1360, y: 360, size: 130, color: GOLD, width: 900 }); cue(a + at('gone'), 'stamp', .3); return { r, cs, st, th, k: at('gone') };
}, (s, lt, t) => { s.th.set(lt, 0); s.r.tick(t); s.cs.forEach((c, i) => { const q = clamp((lt - .8 - i * .3) / .8); L5.T(c, 640 + (i - 2) * 60, 760 + q * 500, q * 200, q > 0 ? 1 : 0.001); }); s.st.set(lt, s.k); });

cut(N('so every cent matters', 290.2), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 100 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 470, r: 160, label: '1c', col: '#e0a060' }); const b = L5.big(S.ui, 'EVERY CENT MATTERS', { x: 960, y: 820, size: 110, color: GOLD }); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 470 + Math.sin(lt * 2) * 8, 0, 1, .6 + .4 * Math.cos(lt * 2.6)); s.b.set(lt, .1); }, { in: 'zoom' });

cut(N('plain stores close to where', 292.4), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.06, x0: -40, x1: 40 } }, (S, at, a) => {
  const hs = [260, 560, 1460, 1720].map((x, i) => L5.house(S.sub, { x, y: 920, s: .55, col: [ORANGE, CYAN, PINK, YEL][i] })); const sh = L5.shop(S.sub, { x: 1000, y: 930, s: .8, col: '#2f56c8', sign: 'SHOP' });
  const fs = crowd(S.sub, { n: 5, cols: 5, x0: 760, y0: 1000, dx: 120, s: .35, seed: 9 }); const c = chip(S, 'CLOSE TO WHERE PEOPLE LIVE', 960, 160, GOLD, 56); return { hs, sh, fs, c };
}, (s, lt, t) => { s.hs.forEach((h, i) => L5.pop(h, lt, i * .08, { bob: 0 })); s.sh.tick(t); L5.pop(s.sh, lt, .2, { bob: 0 }); crowdSet(s.fs, lt, t, .4, F => ({ walk: t * 5 })); s.c.set(lt, .3); });

cut(N('packed with everyday basics', 294.6), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'shoes', { x: 700, y: 520, w: 960, h: 470, rot: -1.5 }); const c = chip(S, 'EVERYDAY BASICS', 1460, 820, GOLD, 64); return { p, c };
}, (s, lt) => { s.p.set(lt, 0); s.c.set(lt, .4); });

cut(N('and notice what that recipe says', 296.8), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const ns = ['VOLUME', 'CASH', 'LOW COSTS'].map((w, i) => L5.node(S.sub, { x: 360 + i * 420, y: 520, col: [CYAN, PINK, ORANGE][i], label: w, w: 300, h: 170 })); const nf = L5.node(S.sub, { x: 1620, y: 520, col: GOLD, label: 'LOW PRICE', w: 300, h: 170 });
  const ls = [0, 1, 2].map(i => L5.link(S.sub, 520 + i * 420, 520, 620 + i * 420, 520, { col: '#fff', bend: -40 })); const b = L5.big(S.ui, 'CHEAP = A SYSTEM', { x: 960, y: 200, size: 110, color: GOLD }); return { ns, nf, ls, b, k: at('system') };
}, (s, lt, t) => { s.ns.forEach((n, i) => L5.pop(n, lt, i * .3, { bob: 3, ph: i })); L5.pop(s.nf, lt, 1.0, { bob: 3 }); s.ls.forEach((l, i) => l.set(t, clamp((lt - .3 - i * .3) / .4))); s.b.set(lt, s.k - .3); });

cut(N('not from magic', 301.0), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const s1 = L5.stamp(S.ui, 'NOT MAGIC', { x: 620, y: 420, size: 100, col: RED, rot: -8 }); const s2 = L5.stamp(S.ui, 'NOT ALWAYS CHEAP QUALITY', { x: 1200, y: 700, size: 70, col: GOLD, rot: 6 }); cue(a + .2, 'stamp', .25); return { s1, s2, k: at('not always') };
}, (s, lt) => { s.s1.set(lt, .1); s.s2.set(lt, s.k); });

cut(N('which brings us back to zanele', 304.3), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const z = zan(S.sub, { x: 960, y: 1000, s: 1.3 }); const A = folded(S.sub, { x: 480, y: 760, s: .7, cols: [PINK, PINK] }); const B = folded(S.sub, { x: 1440, y: 760, s: .7, cols: [CYAN, CYAN] }); const tA = chip(S, 'R60', 480, 380, '#fff', 64); const tB = chip(S, 'R150', 1440, 380, '#fff', 64); return { z, A, B, tA, tB };
}, (s, lt, t) => { s.z.set(t, { pose: 'shrug', expr: 'focus' }); L5.pop(s.A, lt, .3, { bob: 2 }); L5.pop(s.B, lt, .5, { bob: 2, ph: 1 }); s.tA.set(lt, .5); s.tB.set(lt, .7); });

// =====================================================================================================
// CH5 THE TWIST: CREDIT (ember)
// =====================================================================================================
cut(N('but first that word', 307.4), 'ember', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cd = L5.card(S.sub, { x: 960, y: 640, s: 1.2, col: PINK, label: 'CREDIT' }); const b = L5.big(S.ui, 'CREDIT', { x: 960, y: 230, size: 200, color: GOLD }); return { cd, b, k: at('credit') };
}, (s, lt) => { L5.pop(s.cd, lt, 0, { r: -5, sway: 2 }); s.b.set(lt, s.k - .3); }, { chap: 1, in: 'zoom' });

cut(N('pepkors credit sales grew', 311.3), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const l = logo(S, 'pepkor', { x: 520, y: 300, w: 420, h: 210, from: 'left' }); const c1 = column(S.sub, { x: 1180, y: 920, w: 220, hmax: 420, col: '#8a8fb8' }); const c2 = column(S.sub, { x: 1500, y: 920, w: 220, hmax: 504, col: RED });
  const n = L5.big(S.ui, '+20%', { x: 1500, y: 300, size: 150, color: GOLD }); const t = chip(S, 'CREDIT SALES', 560, 560, '#fff', 56); const t2 = L5.tag(S.ui, 'NOW 18% OF SALES', { x: 560, y: 680, size: 40, bg: GOLD }); return { l, c1, c2, n, t, t2, k: at('20') };
}, (s, lt) => { s.l.set(lt, 0); s.c1.h(E.ioC(clamp((lt - .2) / .7))); s.c2.h(E.ioC(clamp((lt - s.k + .2) / .8))); s.n.set(lt, s.k); s.t.set(lt, .2); s.t2.set(lt, .8); });

cut(N('and it has applied for a banking licence', 314.6), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 760, y: 560, s: 1.2, title: 'BANKING LICENCE', accentC: '#3a4fd0' }); const st = L5.stamp(S.ui, 'FINAL STAGE', { x: 760, y: 640, size: 80, col: GOLD, rot: -10 }); const c = L5.tag(S.ui, 'Pepkor results, 24 Nov 2026', { x: 1420, y: 560, size: 38, bg: '#fff' }); return { d, st, c, k: at('licence') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -2 }); s.st.set(lt, s.k + .2); s.c.set(lt, .6); });

cut(N('it plans to launch a bank called', 317.3), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const bf = L5.bankFront(S.sub, { x: 640, y: 960, s: .9 }); const n = nameCard(S, 'PlusB', { x: 1350, y: 440, w: 520, h: 220, size: 120, caption: 'PEPKOR’S PLANNED BANK' }); return { bf, n, k: at('plus b') };
}, (s, lt, t) => { s.bf.tick(t); L5.pop(s.bf, lt, 0, { bob: 1 }); s.n.set(lt, s.k - .3); }, { in: 'whip' });

cut(N('in the second half of its 2027', 320.8), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 30 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 470, w: 1360, source: 'Pepkor results SENS', date: '24 Nov 2026', quote: 'execute the commercial launch of PlusB (subject to regulatory approval) in H2FY27', hl: ['subject to regulatory approval', 'H2FY27'] });
  const c = chip(S, 'IF REGULATORS APPROVE IT', 960, 860, GOLD, 56); return { r, c, k1: at('2027'), k2: at('if regulators') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k2 - .2, s.k1] }); s.c.set(lt, s.k2); });

cut(N('mr price already offers', 325.0), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const l = logo(S, 'mrp', { x: 500, y: 420, w: 400, h: 270, from: 'left' }); const cd = L5.card(S.sub, { x: 1150, y: 520, s: .75, col: '#d6347e', label: 'MONEY PRODUCTS' }); const p = L5.phone(S.sub, { x: 1600, y: 560, s: .7, w: 300, h: 560, glow: PINK });
  const c = chip(S, 'MONEY PRODUCTS · CELLPHONE DEALS', 1200, 900, '#fff', 48); return { l, cd, p, c, kc: at('cellphone') };
}, (s, lt, t) => { s.l.set(lt, 0); L5.pop(s.cd, lt, .5, { r: -4 }); s.p.tick && s.p.tick(t); L5.pop(s.p, lt, s.kc - .3, { bob: 4 }); s.c.set(lt, s.kc - .1); });

cut(N('theres nothing wrong with that', 328.9), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const c = chip(S, '✓ NOTHING WRONG WITH THAT', 960, 380, GREEN, 72); const b = L5.big(S.ui, 'BUT WHY ARE<br>THE SHIRTS CHEAP?', { x: 960, y: 700, size: 110, color: GOLD }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.05'; return { c, b, k: at('but remember') };
}, (s, lt) => { s.c.set(lt, .1); s.b.set(lt, s.k - .1); });

cut(N('cash', 332.6, 332), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 60 }, (S, at, a) => {
  const ti = L5.till(S.sub, { x: 960, y: 940, s: .85, screen: 'CASH' }); const b = L5.big(S.ui, 'CASH', { x: 960, y: 260, size: 230, color: GREEN }); cue(a + .2, 'coins', .3); return { ti, b };
}, (s, lt) => { L5.pop(s.ti, lt, 0, { bob: 1 }); s.ti.open(clamp((lt - .1) / .4)); s.b.set(lt, 0); }, { in: 'zoom' });

cut(N('the moment you buy a cheap shirt on credit', 333.4), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const sh = shoe(S.sub, { x: 600, y: 700, s: 1.2, col: PINK }); const cd = L5.card(S.sub, { x: 1300, y: 560, s: .9, col: '#7a2a63', label: 'ON CREDIT' }); const c = chip(S, 'CHEAP… ON CREDIT', 960, 900, '#fff', 56); return { sh, cd, c, k: at('on credit') };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { r: Math.sin(lt * 2) * 3 }); L5.pop(s.cd, lt, s.k - .4, { r: 6 }); s.c.set(lt, s.k); });

cut(N('you add interest and fees', 335.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const t = L5.priceTag(S.sub, { x: 620, y: 140, s: 1.4, text: 'R60' }); const c1 = chip(S, '+ INTEREST', 1360, 330, RED, 70); const c2 = chip(S, '+ FEES', 1360, 490, RED, 70);
  const st = L5.stamp(S.ui, 'NOT CHEAP ANY MORE', { x: 1300, y: 760, size: 72, col: GOLD, rot: -6 }); cue(a + at('isnt cheap'), 'stamp', .3); return { t, c1, c2, st, ki: at('interest'), kf: at('fees'), ks: at('isnt cheap') };
}, (s, lt, t) => { s.t.tick(t); L5.pop(s.t, lt, 0, { bob: 0, s: 1.4 + .3 * E.ioC(clamp((lt - s.kf) / 1)) }); s.c1.set(lt, s.ki - .1); s.c2.set(lt, s.kf - .1); s.st.set(lt, s.ks); });

cut(N('we showed how fast that adds up', 339.2), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 700, y: 560, s: 1.05, w: 330, h: 600, glow: GOLD, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h * .55, fill: '#2a0f5c' }, g); L5.txt(g, 'STORE', { x: w / 2, y: h * .25, 'font-size': 64, fill: GOLD }); L5.txt(g, 'CARDS', { x: w / 2, y: h * .37, 'font-size': 64, fill: GOLD }); L5.txt(g, 'MONEY FROM ZERO', { x: w / 2, y: h * .64, 'font-size': 26, fill: '#1b1533' }); sv('circle', { cx: w / 2, cy: h * .8, r: 44, fill: RED }, g); sv('path', { d: `M${w / 2 - 14},${h * .8 - 22} L${w / 2 + 22},${h * .8} L${w / 2 - 14},${h * .8 + 22}Z`, fill: '#fff' }, g); return null; } });
  const c = chip(S, 'OUR STORE CARD GUIDE', 1360, 540, GOLD, 60); return { p, c };
}, (s, lt, t) => { s.p.tick && s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 4 }); s.c.set(lt, .3); });

// =====================================================================================================
// CH6 WHAT THIS MEANS FOR YOU (mint)
// =====================================================================================================
cut(N('so what does all this mean for you', 342.6), 'mint', { ground: 'hills', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const b = L5.big(S.ui, 'WHAT THIS<br>MEANS FOR YOU', { x: 960, y: 450, size: 150, color: '#fff' }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.0'; const f = folded(S.sub, { x: 960, y: 1000, s: .8 }); return { b, f };
}, (s, lt) => { s.b.set(lt, 0); L5.pop(s.f, lt, .3, { bob: 2 }); }, { chap: 1, in: 'zoom' });

cut(N('heres the tensecond test', 344.8), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 30 }, (S, at, a) => {
  const w = watch(S.sub, { x: 960, y: 560, s: 1.1 }); return { w };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 3 }); s.w.set(clamp(lt / 1.8)); });

cut(N('before you buy divide the price', 346.6), 'mint', { ground: 'none', cam: { z0: 1.04, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const t = L5.priceTag(S.sub, { x: 420, y: 250, s: 1.2, text: 'PRICE' }); const d = divSign(S.sub, { x: 900, y: 540, s: 1 }); const ta = tally(S.sub, { x: 1440, y: 480, n: 15, gap: 34, h: 120 });
  const c = chip(S, 'TIMES YOU’LL USE IT', 1440, 720, '#fff', 54); return { t, d, ta, c, kd: at('divide'), kn: at('number of times') };
}, (s, lt, t) => { s.t.tick(t); L5.pop(s.t, lt, 0, { bob: 0 }); L5.pop(s.d, lt, s.kd - .2, { bob: 3 }); s.ta.set(clamp((lt - s.kn + .2) / 1.5)); s.c.set(lt, s.kn); });

cut(N('thats the cost per wear', 351.1), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 100 }, (S, at, a) => {
  const st = L5.stamp(S.ui, 'COST PER WEAR', { x: 960, y: 540, size: 150, col: GOLD, rot: -5 }); cue(a + at('cost per'), 'stamp', .35); return { st, k: at('cost per') };
}, (s, lt) => { s.st.set(lt, s.k - .1); }, { in: 'zoom' });

cut(N('back to zanele', 352.8), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const z = zan(S.sub, { x: 700, y: 1000, s: 1.2 }); const A = L5.tee(S.sub, { x: 1350, y: 540, s: .95, col: PINK }); const pt = L5.priceTag(S.sub, { x: 1520, y: 180, s: .9, text: 'R60' }); const c = chip(S, 'T-SHIRT A', 1350, 900, '#fff', 60); return { z, A, pt, c, k: at('60') };
}, (s, lt, t) => { s.z.set(t, { pose: 'point', expr: 'smile' }); L5.pop(s.A, lt, .4, { sway: 2 }); s.pt.tick(t); L5.pop(s.pt, lt, s.k - .3, { bob: 0 }); s.c.set(lt, .9); });

cut(N('after ten washes', 356.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const A = L5.tee(S.sub, { x: 700, y: 540, s: 1.25, col: PINK }); const n = L5.big(S.ui, 'WASH 1', { x: 1430, y: 420, size: 110, color: '#fff', width: 700 }); const ws = ['SEAMS PULL', 'COLOUR FADES'].map((w, i) => chip(S, w, 1430, 600 + i * 140, [RED, ORANGE][i], 56));
  return { A, n, ws, ks: [at('seams'), at('colour')] };
}, (s, lt) => { L5.pop(s.A, lt, 0, { sway: 2 }); const q = clamp(lt / 3.2); s.A.wear(q); s.n.set(lt, 0); s.n.innerHTML = 'WASH ' + Math.max(1, Math.ceil(q * 10)); s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); });

cut(N('so she wears it ten times', 359.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const ta = tally(S.sub, { x: 960, y: 420, n: 10, gap: 70, h: 200 }); const b = L5.big(S.ui, '10 WEARS', { x: 960, y: 820, size: 150, color: '#fff' }); return { ta, b };
}, (s, lt) => { s.ta.set(clamp(lt / 1.4)); s.b.set(lt, .5); });

cut(N('thats 6 rand a wear', 361.7), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = L5.big(S.ui, 'R60 ÷ 10', { x: 960, y: 330, size: 140, color: '#fff' }); const b = L5.big(S.ui, 'R6 A WEAR', { x: 960, y: 620, size: 200, color: RED }); cue(a + at('6'), 'stamp', .3); return { f, b, k: at('6') };
}, (s, lt) => { s.f.set(lt, 0); s.b.set(lt, s.k - .1); });

cut(N('tshirt b costs 150', 363.3), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const B = L5.tee(S.sub, { x: 760, y: 540, s: 1.05, col: CYAN }); const pt = L5.priceTag(S.sub, { x: 960, y: 140, s: .95, text: 'R150', col: '#8affea' }); const c = chip(S, 'T-SHIRT B', 1400, 560, '#fff', 64); return { B, pt, c, k: at('150') };
}, (s, lt, t) => { L5.pop(s.B, lt, 0, { sway: 2 }); s.pt.tick(t); L5.pop(s.pt, lt, s.k - .4, { bob: 0 }); s.c.set(lt, .2); });

cut(N('it lasts sixty wears', 366.1), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const ds = dots(S.sub, { x: 760, y: 560, n: 60, on: CYAN, off: 'rgba(255,255,255,.12)', r: 20, gap: 52 }); const b = L5.big(S.ui, '60 WEARS', { x: 1500, y: 540, size: 130, color: '#fff', width: 600 }); return { ds, b };
}, (s, lt) => { dotsSet(s.ds, lt, 0); s.b.set(lt, .4); });

cut(N('thats 2 rand 50 a wear', 368.0), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = L5.big(S.ui, 'R150 ÷ 60', { x: 960, y: 330, size: 140, color: '#fff' }); const b = L5.big(S.ui, 'R2.50 A WEAR', { x: 960, y: 620, size: 190, color: GREEN }); cue(a + at('2'), 'ding', .3); return { f, b, k: at('2') };
}, (s, lt) => { s.f.set(lt, 0); s.b.set(lt, s.k - .1); });

cut(N('the more expensive shirt is less', 369.9), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 } }, (S, at, a) => {
  const c1 = column(S.sub, { x: 700, y: 900, w: 260, hmax: 600, col: RED }); const c2 = column(S.sub, { x: 1220, y: 900, w: 260, hmax: 250, col: GREEN });
  const t1 = chip(S, 'A · R6', 700, 980, '#fff', 54); const t2 = chip(S, 'B · R2.50', 1220, 980, '#fff', 54); const b = L5.big(S.ui, 'LESS THAN HALF', { x: 960, y: 170, size: 110, color: GOLD }); return { c1, c2, t1, t2, b, k: at('less than half') };
}, (s, lt) => { s.c1.h(E.ioC(clamp(lt / .8))); s.c2.h(E.ioC(clamp((lt - .3) / .8))); s.t1.set(lt, .2); s.t2.set(lt, .5); s.b.set(lt, s.k - .2); });

cut(N('think about that zanele could pay more', 373.5), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const ti = L5.till(S.sub, { x: 1350, y: 960, s: .75, screen: 'R150' }); const z = zan(S.sub, { x: 560, y: 1000, s: 1.2 }); const c = chip(S, 'PAY MORE TODAY', 960, 170, '#fff', 60); const c2 = chip(S, 'SPEND LESS THIS YEAR', 960, 290, GOLD, 60); return { ti, z, c, c2, k: at('still spend') };
}, (s, lt, t) => { L5.pop(s.ti, lt, 0, { bob: 1 }); s.ti.open(clamp((lt - 1.2) / .5)); s.z.set(t, { pose: lt > s.k ? 'cheer' : 'give', expr: 'smile' }); s.c.set(lt, .3); s.c2.set(lt, s.k - .1); });

cut(N('that doesnt mean always buy expensive', 378.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 60 }, (S, at, a) => {
  const st = L5.stamp(S.ui, 'NOT ALWAYS EXPENSIVE', { x: 960, y: 300, size: 100, col: ORANGE, rot: -6 }); const A = folded(S.sub, { x: 640, y: 900, s: .8, cols: [PINK, PINK, PINK] }); const B = folded(S.sub, { x: 1280, y: 900, s: .8, cols: [CYAN, CYAN, CYAN, CYAN] }); cue(a + .3, 'stamp', .25); return { st, A, B };
}, (s, lt) => { s.st.set(lt, .3); L5.pop(s.A, lt, 0, { bob: 2 }); L5.pop(s.B, lt, .15, { bob: 2, ph: 1 }); }, { in: 'zoom' });

cut(N('sometimes the 60 rand shirt lasts', 380.9), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const r = L5.rack(S.sub, { x: 600, y: 900, s: .62, w: 700, cols: [PINK, PINK, PINK] }); const ta = tally(S.sub, { x: 1350, y: 480, n: 20, gap: 30, h: 110 }); const c = chip(S, 'THE R60 SHIRT · JUST AS LONG', 1350, 720, '#fff', 52); return { r, ta, c };
}, (s, lt, t) => { s.r.tick(t); s.ta.set(clamp(lt / 2.2)); s.c.set(lt, 1.2); });

cut(N('and then its the best deal', 383.6), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 60 }, (S, at, a) => {
  const fd = folded(S.sub, { x: 960, y: 640, s: 1.0, cols: [PINK, PINK, PINK, PINK] }); const b = L5.big(S.ui, 'THE BEST DEAL IN THE SHOP', { x: 960, y: 820, size: 96, color: GOLD }); cue(a + at('best'), 'ding', .3); return { fd, b, k: at('best') };
}, (s, lt) => { L5.pop(s.fd, lt, 0, { bob: 3 }); s.b.set(lt, s.k - .2); });

cut(N('the point is', 386.3), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const b1 = L5.big(S.ui, 'NOT A PRICE', { x: 960, y: 380, size: 140, color: 'rgba(255,255,255,.55)' }); const b2 = L5.big(S.ui, 'YOU’RE BUYING WEARS', { x: 960, y: 640, size: 130, color: GOLD }); return { b1, b2, k: at('buying wears') };
}, (s, lt) => { s.b1.set(lt, .2); s.b1.style.textDecoration = lt > s.k - .4 ? 'line-through' : 'none'; s.b2.set(lt, s.k - .3); });

cut(N('so here are four habits', 390.3), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const ns = ['SEAMS', 'LIGHT', 'BASICS', 'CASH'].map((w, i) => L5.node(S.sub, { x: 330 + i * 420, y: 600, col: [GOLD, CYAN, PINK, GREEN][i], label: (i + 1) + ' · ' + w, w: 340, h: 200 })); const b = L5.big(S.ui, '4 HABITS', { x: 960, y: 220, size: 130, color: '#fff' }); return { ns, b };
}, (s, lt) => { s.ns.forEach((c, i) => L5.pop(c, lt, .3 + i * .2, { bob: 5, ph: i })); s.b.set(lt, .1); });

cut(N('one check the seams', 393.2), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const A = L5.tee(S.sub, { x: 760, y: 560, s: 1.3, col: LILAC }); const ln = L5.lens(S.sub, { x: 980, y: 700, r: 130, col: GOLD }); const c = chip(S, '1 · CHECK THE SEAMS', 1420, 300, GOLD, 60); const c2 = chip(S, 'PULL GENTLY', 1420, 440, '#fff', 54); return { A, ln, c, c2, k: at('pull') };
}, (s, lt) => { L5.pop(s.A, lt, 0, { sway: 1 }); L5.pop(s.ln, lt, .3, { x: 900 + Math.sin(lt * 1.6) * 120 }); s.c.set(lt, .1); s.c2.set(lt, s.k - .1); });

cut(N('if the stitches open', 396.1), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const A = L5.tee(S.sub, { x: 760, y: 500, s: 1.2, col: LILAC }); const cs = []; for (let i = 0; i < 6; i++) cs.push(L5.coin(S.sub, { x: 760, y: 700, r: 36, label: 'R' }));
  const b = L5.big(S.ui, 'SO WILL<br>YOUR MONEY', { x: 1450, y: 480, size: 110, color: GOLD, width: 800 }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.05'; return { A, cs, b, k: at('so will') };
}, (s, lt) => { L5.pop(s.A, lt, 0, { sway: 1 }); s.A.wear(clamp(lt / 1.6) * .8); s.cs.forEach((c, i) => { const q = clamp((lt - s.k - i * .15) / .9); L5.T(c, 760 + (i - 2.5) * 50, 700 + q * 500, q * 220, q > 0 ? 1 : .001); }); s.b.set(lt, s.k - .2); });

cut(N('two hold the fabric up', 398.8), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const glow = sv('circle', { cx: 700, cy: 480, r: 420, fill: L5.orbFill(S.sub.defs, '#fff2b0', .8) }, S.sub.svg); const p = photo(S, 'fabric', { x: 700, y: 520, w: 820, h: 460, rot: -2 });
  const c = chip(S, '2 · HOLD IT TO THE LIGHT', 1440, 520, GOLD, 52); return { glow, p, c };
}, (s, lt) => { s.glow.setAttribute('opacity', (.6 + .3 * Math.sin(lt * 2)).toFixed(2)); s.p.set(lt, 0); s.c.set(lt, .2); });

cut(N('very thin fabric usually means', 401.1), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const A = L5.tee(S.sub, { x: 560, y: 560, s: .95, col: '#fff6c2' }); const B = L5.tee(S.sub, { x: 1050, y: 560, s: .95, col: YEL });
  const t1 = chip(S, 'THIN', 560, 880, '#fff', 54); const t2 = chip(S, 'THICKER', 1050, 880, '#fff', 54); const b = chip(S, 'THIN = FEWER WASHES', 1560, 520, RED, 50); return { A, B, t1, t2, b, k: at('fewer') };
}, (s, lt) => { L5.pop(s.A, lt, 0, { sway: 2 }); L5.pop(s.B, lt, .2, { sway: 2, ph: 1 }); s.t1.set(lt, .3); s.t2.set(lt, .5); s.b.set(lt, s.k - .3); });

cut(N('three buy basics cheap', 404.2), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06, x0: 30, x1: -30 } }, (S, at, a) => {
  const p = photo(S, 'stack', { x: 640, y: 520, w: 780, h: 520, rot: -2 }); const c = chip(S, '3 · BASICS: BUY CHEAP', 1420, 520, GOLD, 56); return { p, c };
}, (s, lt) => { s.p.set(lt, 0); s.c.set(lt, .2); });

cut(N('and spend more only on what you use', 406.6), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const c = cal(S.sub, { x: 640, y: 560, s: .85, top: 'EVERY DAY', big: '✓', sub: 'USED DAILY', col: '#0a7a8c' }); const b = chip(S, 'SPEND MORE HERE', 1380, 520, GREEN, 64); return { c, b, k: at('spend more') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { r: -3 }); s.b.set(lt, .3); });

cut(N('school shoes and a jersey', 409.8), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.04, x0: -40, x1: 40 } }, (S, at, a) => {
  const k1 = kidA(S.sub, { x: 600, y: 1000, s: .95, shirt: '#2a3a8a' }); const k2 = kidB(S.sub, { x: 820, y: 1000, s: .9, shirt: '#2a3a8a' }); const sh = shoe(S.sub, { x: 1420, y: 760, s: 1.0 });
  const c = chip(S, 'WORN EVERY SINGLE DAY', 1420, 300, GOLD, 56); return { k1, k2, sh, c, k: at('every single') };
}, (s, lt, t) => { s.k1.set(t, { x: 600 + lt * 70, walk: t * 7 }); s.k2.set(t + .5, { x: 820 + lt * 70, walk: t * 7 }); L5.pop(s.sh, lt, .2, { r: Math.sin(lt * 2) * 3 }); s.c.set(lt, s.k - .3); });

cut(N('a party top doesnt', 413.2), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 120 }, (S, at, a) => {
  const P = L5.tee(S.sub, { x: 700, y: 540, s: 1.0, col: '#ff3dbe', print: '★' }); const c = cal(S.sub, { x: 1350, y: 560, s: .6, top: 'WORN', big: '2×', sub: 'A YEAR?', col: '#d6347e' }); return { P, c };
}, (s, lt) => { L5.pop(s.P, lt, 0, { sway: 3 }); L5.pop(s.c, lt, .3, { r: 4 }); });

cut(N('four pay cash and keep your slip', 415.2), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const ti = L5.till(S.sub, { x: 640, y: 930, s: .8, screen: 'R150' }); const slip = L5.doc(S.sub, { x: 1300, y: 540, s: .8, title: 'SLIP', accentC: '#0a7a8c', lines: 6 }); const c = chip(S, '4 · PAY CASH, KEEP THE SLIP', 960, 150, GOLD, 58); return { ti, slip, c, k: at('slip') };
}, (s, lt) => { L5.pop(s.ti, lt, 0, { bob: 1 }); s.ti.open(clamp((lt - .5) / .4)); L5.pop(s.slip, lt, s.k - .4, { r: 4, y: 540 - E.outC(clamp((lt - s.k + .4) / .8)) * 60 }); s.c.set(lt, .1); });

cut(N('under the consumer protection act', 418.2), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 30 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 480, w: 1360, source: 'Consumer Protection Act 68 of 2008, s 56(2)', date: 'acts.co.za', quote: 'Within six months after the delivery of any goods to a consumer, the consumer may return the goods to the supplier', hl: ['six months'] });
  const c = chip(S, 'IF THE GOODS ARE DEFECTIVE', 960, 870, GOLD, 54); return { r, c, k: at('six months'), kd: at('defective') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k - .1] }); s.c.set(lt, s.kd - .1); });

cut(N('and you choose', 422.9), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const z = zan(S.sub, { x: 560, y: 1000, s: 1.15 }); const ws = ['REPAIR', 'REPLACEMENT', 'REFUND'].map((w, i) => chip(S, w, 1360, 320 + i * 170, [CYAN, PINK, GOLD][i], 72)); const b = L5.big(S.ui, 'YOU CHOOSE', { x: 560, y: 180, size: 90, color: '#fff' });
  return { z, ws, b, ks: [at('repair'), at('replacement'), at('refund')] };
}, (s, lt, t) => { s.z.set(t, { pose: 'point', expr: 'focus' }); s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); s.b.set(lt, 0); });

cut(N('zanele did the test', 427.7), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const z = zan(S.sub, { x: 760, y: 1000, s: 1.25 }); const p = L5.phone(S.sub, { x: 1380, y: 540, s: .85, w: 300, h: 560, glow: GOLD, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h * .3, fill: '#063f34' }, g); L5.txt(g, 'R150 ÷ 60', { x: w / 2, y: h * .2, 'font-size': 40, fill: '#fff' }); L5.txt(g, '= 2.50', { x: w / 2, y: h * .45, 'font-size': 64, fill: '#1b1533' }); for (let i = 0; i < 9; i++) sv('rect', { x: 24 + (i % 3) * (w - 48) / 3, y: h * .55 + Math.floor(i / 3) * 70, width: (w - 48) / 3 - 14, height: 56, rx: 12, fill: '#dfe8ff' }, g); return null; } });
  return { z, p };
}, (s, lt, t) => { s.z.set(t, { pose: 'phone', expr: 'focus' }); s.p.tick && s.p.tick(t); L5.pop(s.p, lt, .2, { bob: 4 }); });

cut(N('she bought fewer better items', 429.3), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const k1 = kidA(S.sub, { x: 700, y: 1000, s: 1.0, shirt: '#2a3a8a' }); const k2 = kidB(S.sub, { x: 1000, y: 1000, s: .95, shirt: '#2a3a8a' }); const sh = shoe(S.sub, { x: 1500, y: 780, s: .8 });
  const c = chip(S, 'BETTER: WHAT THEY WEAR EVERY DAY', 960, 170, GOLD, 52); return { k1, k2, sh, c };
}, (s, lt, t) => { s.k1.set(t, { pose: 'cheer' }); s.k2.set(t + .4, { pose: 'wave' }); L5.pop(s.sh, lt, .3); s.c.set(lt, .2); });

cut(N('and cheap ones for the rest', 432.6), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'bags', { x: 700, y: 520, w: 820, h: 540, rot: -2 }); const c = chip(S, 'CHEAP: FOR THE REST', 1460, 520, GREEN, 56); return { p, c };
}, (s, lt) => { s.p.set(lt, 0); s.c.set(lt, .3); });

cut(N('same 1000 rand', 435.1), 'night', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 }, stars: 140 }, (S, at, a) => {
  const z = zan(S.sub, { x: 700, y: 1000, s: 1.1, shirt: '#ff8f3a' }); const k1 = kidA(S.sub, { x: 920, y: 1000, s: .75, shirt: '#2a3a8a' }); const b = L5.big(S.ui, 'SAME R1 000', { x: 1350, y: 380, size: 120, color: GOLD, width: 900 }); const c = chip(S, 'LASTS INTO WINTER', 1350, 540, '#fff', 56);
  return { z, k1, b, c, k: at('winter') };
}, (s, lt, t) => { s.z.set(t, { pose: 'hips', expr: 'smile' }); s.k1.set(t + .3, { pose: 'cheer' }); s.b.set(lt, 0); s.c.set(lt, s.k - .3); });

// =====================================================================================================
// CH6b TRY IT THIS WEEK (sunset)
// =====================================================================================================
cut(N('try it this week', 439.4), 'sunset', { ground: 'hills', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const c = cal(S.sub, { x: 700, y: 580, s: .9, top: 'JANUARY', big: '13', sub: 'SCHOOLS OPEN', col: '#c2364a' }); const b = L5.big(S.ui, 'TRY IT<br>THIS WEEK', { x: 1380, y: 460, size: 130, color: GOLD, width: 800 }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.0'; return { c, b };
}, (s, lt) => { L5.pop(s.c, lt, 0, { r: -3 }); s.b.set(lt, .2); }, { chap: 1, in: 'zoom' });

cut(N('take one thing you bought last year', 442.4), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const r = L5.rack(S.sub, { x: 960, y: 960, s: .9, w: 1200, cols: ['#2a3a8a', GREEN, '#fff', ORANGE] }); const c = chip(S, 'ONE THING FROM LAST YEAR', 960, 150, '#fff', 56); return { r, c };
}, (s, lt, t) => { s.r.tick(t); s.c.set(lt, .2); });

cut(N('a school jersey a pair of takkies', 444.6), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const j = folded(S.sub, { x: 420, y: 700, s: .7, cols: ['#2a3a8a', '#2a3a8a', '#2a3a8a'] }); const sh = shoe(S.sub, { x: 960, y: 640, s: .9, col: '#fff', sole: '#1b1533' }); const w = L5.tee(S.sub, { x: 1500, y: 520, s: .8, col: '#e8eaff' });
  const ls = ['SCHOOL JERSEY', 'TAKKIES', 'WORK SHIRT'].map((x, i) => chip(S, x, 420 + i * 540, 860, '#fff', 50)); return { j, sh, w, ls, ks: [at('jersey'), at('takkies'), at('work shirt')] };
}, (s, lt) => { L5.pop(s.j, lt, s.ks[0] - .3, { bob: 2 }); L5.pop(s.sh, lt, s.ks[1] - .3); L5.pop(s.w, lt, s.ks[2] - .3, { sway: 2 }); s.ls.forEach((l, i) => l.set(lt, s.ks[i] - .1)); });

cut(N('what did it cost', 448.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const pt = L5.priceTag(S.sub, { x: 520, y: 180, s: 1.3, text: 'R ?' }); const ta = tally(S.sub, { x: 1340, y: 480, n: 12, gap: 40, h: 120 }); const q = L5.big(S.ui, 'HOW MANY WEARS?', { x: 1340, y: 760, size: 80, color: GOLD, width: 900 }); return { pt, ta, q, k: at('how many') };
}, (s, lt, t) => { s.pt.tick(t); L5.pop(s.pt, lt, 0, { bob: 0 }); s.ta.set(clamp((lt - s.k) / 1.6)); s.q.set(lt, s.k - .1); });

cut(N('divide one by the other', 452.2), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 100 }, (S, at, a) => {
  const pt = L5.big(S.ui, 'COST', { x: 460, y: 540, size: 150, color: '#fff' }); const d = divSign(S.sub, { x: 960, y: 540, s: 1.6 }); const ta = tally(S.sub, { x: 1480, y: 480, n: 10, gap: 40, h: 120 }); const c = chip(S, 'WEARS', 1480, 700, '#fff', 56); return { pt, d, ta, c };
}, (s, lt, t) => { s.pt.set(lt, 0); L5.pop(s.d, lt, .2, { bob: 4 }); s.ta.set(clamp((lt - .3) / 1)); s.c.set(lt, .5); }, { in: 'zoom' });

cut(N('the lower the answer', 454.1), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const cs = [[RED, 1, 'R8'], [ORANGE, .6, 'R4'], [GREEN, .22, 'R1.20']].map(([c, h, l], i) => { const col = column(S.sub, { x: 520 + i * 420, y: 900, w: 240, hmax: 560 * h, col: c }); return col; });
  const ls = ['HIGH', 'LOWER', 'LOWEST'].map((l, i) => chip(S, l + ' COST PER WEAR', 520 + i * 420, 980, '#fff', 40)); const b = L5.big(S.ui, 'LOWER = BETTER BUY', { x: 960, y: 170, size: 110, color: GOLD }); const c = chip(S, 'WHEREVER YOU BOUGHT IT', 960, 300, '#fff', 46);
  return { cs, ls, b, c, k: at('wherever') };
}, (s, lt) => { s.cs.forEach((c, i) => c.h(E.ioC(clamp((lt - i * .2) / .8)))); s.ls.forEach((l, i) => l.set(lt, .3 + i * .2)); s.b.set(lt, .2); s.c.set(lt, s.k - .1); });

cut(N('do that for the things your family', 458.2), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 760, y: 560, s: 1.3, title: 'SHOPPING LIST', accentC: '#c2364a', lines: 7 }); const c = chip(S, 'WRITE IT ON YOUR LIST', 1460, 520, GOLD, 56); return { d, c, k: at('write') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -2, sway: 1 }); s.c.set(lt, s.k - .2); });

cut(N('it takes ten seconds', 462.9), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const w = watch(S.sub, { x: 640, y: 560, s: .9 }); const b = L5.big(S.ui, '10 SECONDS', { x: 1360, y: 420, size: 120, color: '#fff', width: 800 }); const c = chip(S, 'COSTS NOTHING · R0', 1360, 600, GREEN, 60); return { w, b, c, k: at('costs nothing') };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 3 }); s.w.set(clamp(lt / 2.5)); s.b.set(lt, .1); s.c.set(lt, s.k - .1); });

cut(N('and it changes what goes into the trolley', 465.4), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.08, x0: -60, x1: 60 } }, (S, at, a) => {
  const tr = trolley(S.sub, { x: 900, y: 940, s: 1.0 }); const fd = folded(S.sub, { x: 940, y: 820, s: .55, cols: ['#2a3a8a', GREEN, '#fff'] }); const sh = shoe(S.sub, { x: 1100, y: 700, s: .45 }); const z = zan(S.sub, { x: 420, y: 1000, s: 1.05 });
  const c = chip(S, 'A SMARTER TROLLEY', 960, 170, GOLD, 60); return { tr, fd, sh, z, c };
}, (s, lt, t) => { const dx = lt * 60; L5.T(s.tr, 900 + dx, 940, 0, 1); L5.T(s.fd, 940 + dx, 820, 0, .55); L5.T(s.sh, 1100 + dx, 700, 0, .45); s.z.set(t, { x: 420 + dx, walk: t * 5, pose: 'give' }); s.c.set(lt, .3); });

// =====================================================================================================
// RECAP + END (navy)
// =====================================================================================================
cut(N('so how do pep and mr price sell so cheap', 468.9), 'navy', { ground: 'city', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const l1 = logo(S, 'pep', { x: 560, y: 420, w: 460, h: 190, from: 'left' }); const l2 = logo(S, 'mrp', { x: 1360, y: 420, w: 400, h: 270, from: 'right' }); const t = chip(S, 'RECAP', 960, 160, GOLD, 64); return { l1, l2, t };
}, (s, lt) => { s.l1.set(lt, 0); s.l2.set(lt, .2); s.t.set(lt, .1); }, { chap: 1, in: 'zoom' });

cut(N('giant volumes', 472.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const sh = L5.ship(S.sub, { x: 400, y: 640, s: .42, sea: false }); const ti = L5.till(S.sub, { x: 960, y: 800, s: .5, screen: 'CASH' }); const sf = L5.shelf(S.sub, { x: 1520, y: 820, s: .4, rows: 3, cols: 5 });
  const ws = ['GIANT VOLUMES', 'MOSTLY CASH', 'LOW COSTS'].map((w, i) => chip(S, w, 400 + i * 560, 300, [CYAN, GREEN, PINK][i], 54)); return { sh, ti, sf, ws, ks: [at('giant'), at('mostly'), at('lowest')] };
}, (s, lt, t) => { s.sh.tick(t); L5.pop(s.sh, lt, s.ks[0] - .3, { bob: 0 }); L5.pop(s.ti, lt, s.ks[1] - .3, { bob: 1 }); s.ti.open(clamp((lt - s.ks[1]) / .4)); L5.pop(s.sf, lt, s.ks[2] - .3, { bob: 0 }); s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); });

cut(N('and how do you tell cheap', 478.2), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pt = L5.big(S.ui, 'PRICE', { x: 560, y: 480, size: 170, color: '#fff' }); const d = L5.big(S.ui, '÷ WEARS', { x: 1260, y: 480, size: 170, color: GOLD, width: 1000 }); const c = chip(S, 'CHEAP OR GOOD VALUE?', 960, 860, '#fff', 56); return { pt, d, c, k: at('divide') };
}, (s, lt) => { s.pt.set(lt, 0); s.c.set(lt, 0); s.d.set(lt, s.k - .1); });

cut(N('next watch our guide to store cards', 483.2), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const cd = L5.card(S.sub, { x: 680, y: 540, s: 1.1, col: PINK, label: 'STORE CARD' }); const b = L5.big(S.ui, 'NEXT:', { x: 1380, y: 380, size: 100, color: '#fff' }); const b2 = L5.big(S.ui, 'STORE CARDS<br>EXPLAINED', { x: 1380, y: 580, size: 100, color: GOLD, width: 800 }); b2.style.whiteSpace = 'normal'; b2.style.lineHeight = '1.0';
  return { cd, b, b2 };
}, (s, lt) => { L5.pop(s.cd, lt, 0, { r: -5, sway: 2 }); s.b.set(lt, .1); s.b2.set(lt, .4); });

cut(N('this is general information', 488.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 360, r: 150, label: '0' }); const w = L5.big(S.ui, 'GENERAL INFORMATION,<br>NOT FINANCIAL ADVICE', { x: 960, y: 700, size: 90, color: '#fff' }); w.style.whiteSpace = 'normal'; w.style.lineHeight = '1.05'; return { c, w };
}, (s, lt) => { L5.T(s.c, 960, 360 + Math.sin(lt * 2) * 8, 0, 1, .6 + .4 * Math.cos(lt * 2)); s.w.set(lt, .1); }, { in: 'fade' });

cut(N('if this helped subscribe', 491.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 420, r: 170, label: '0' }); const b = L5.big(S.ui, 'SUBSCRIBE TO MONEY FROM ZERO', { x: 960, y: 780, size: 100, color: '#fff' }); cue(a + .3, 'pop', .4); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 420 + Math.sin(lt * 2) * 10, 0, 1, .6 + .4 * Math.cos(lt * 2.5)); s.b.set(lt, .1); });

cut(N('new shorts every day', 493.9), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 560, s: 1.1, w: 330, h: 600, screen: (g, d, w, h) => { for (let i = 0; i < 3; i++) { sv('rect', { x: 24, y: 40 + i * 185, width: w - 48, height: 165, rx: 22, fill: ['#ffd84a', '#8affea', '#ff8fc5'][i] }, g); L5.txt(g, ['R6 A WEAR', 'R82 IN CASH', 'R41 OF R100'][i], { x: w / 2, y: 140 + i * 185, 'font-size': 44, fill: '#1b1533' }); } return null; } });
  const b1 = L5.big(S.ui, 'SHORTS EVERY DAY', { x: 1360, y: 420, size: 110, color: '#fff' }); const b2 = L5.big(S.ui, 'A FULL GUIDE EVERY WEEK', { x: 1380, y: 620, size: 84, color: GOLD }); return { p, b1, b2, k: at('a full') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { s: 1.1, bob: 4 }); s.b1.set(lt, .1); s.b2.set(lt, s.k - .2); });

// ---------- build the shots from the cut list ----------
CUTS.sort((x, y) => x.a - y.a);
const END = WORDS[WORDS.length - 1][2] + 2.2;
CUTS.forEach((c, i) => {
  const next = CUTS[i + 1]; const b = next ? next.a + .35 : END; const a = c.a;
  const opts = Object.assign({ tin: .45, in: ['fade', 'zoom', 'fade', 'whip', 'fade', 'iris'][i % 6] }, c.opts); if (i === 0) { opts.in = 'cut'; opts.tin = 0; }
  // sound (Rodney 18 Nov: Kurzgesagt-quiet): whooshes only on chapter changes; most cuts silent, every third a soft pop
  if (i > 0 && c.opts.chap) cue(a, 'whoosh', .35); else if (i > 0 && i % 3 === 0) cue(a, 'pop', .18);
  C.shot(a, b, ctx => { const S = L5.set(ctx, c.pal, Object.assign({ seed: i * 7 + 3 }, c.so)); const at = (p, off = 0) => N(p, a + off + .5, a - .2) - a; const st = c.build(S, at, a) || {}; st.S = S; return st; },
    (st, lt, t, k) => { st.S.tick(lt, t, k); if (c.upd) c.upd(st, lt, t, k); }, opts);
});
window.__SHOTLIST = CUTS.map((c, i) => [c.a, CUTS[i + 1] ? CUTS[i + 1].a : END]);
const T_END_A = N('this is general information', 488.5);
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 46 || (t > N('so what does all this mean', 342.6) && t < N('back to zanele', 352.8)) || (t > N('so how do pep and mr price', 468.9) && t < T_END_A)) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
window.META = { music: { style: 'doc', drop: N('lets start from zero', 46.8), end: END, breaks: [[N('secret number two', 198.4), N('secret number two', 198.4) + 1.6], [N('so what does all this mean', 342.6), N('so what does all this mean', 342.6) + 1.8]] } };
