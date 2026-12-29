/* Money From Zero main25: Provisional Tax for Side Hustles: R60,000 Extra, R15,600 Tax (how-to, Look v5 bright flat 2D).
   Shape: one person's tax year on a calendar (August, January, February, September), worked through with Kagiso (an illustration),
   not main23's comparison or main24's map journey.
   No real people drawn (generic figures), no real banknotes (stylised notes), generic offices, phones and forms (our drawings,
   labelled; SARS's own screens appear only as crops of SARS's own guides).
   Real logo only while the voice names the body (identify only): SARS (Rodney's Drive folder, sars_logo_wide.png).
   Real documents: SARS GEN-PT-01-G01 Guide for Provisional Tax 2027 (cover, para 27 penalty), GEN-PT-01-G02 How to eFile your
   Provisional Tax Return (cover, the Returns Issued screen, the Payments menu). Receipts quote SARS and Parliament word for word.
   Photos: Unsplash License, credited on the card and in the description (SOURCES.md).
   New in engine/look5.js for this video: camera (the side hustle: flash(q)), taxStairs (the recurring diagram: brackets as steps,
   salary and side income poured along the floor), wallCal (a wall calendar page with a ringed date). */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main25_provisional_tax/';
const IMG = BASE + 'img/';
const WORDS = C.loadJSON(BASE + 'words_all.json');
const VW = WORDS.map(w => ({ w: w[0].toLowerCase().replace(/[^a-z0-9]/g, ''), a: w[1], b: w[2] }));
function N(phrase, near = 0, min = -1) {
  const k = phrase.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean); let best = null;
  for (let i = 0; i < VW.length; i++) { if (VW[i].a < min) continue; let ok = true; for (let j = 0; j < k.length; j++) if (!VW[i + j] || VW[i + j].w !== k[j]) { ok = false; break; } if (ok && (!best || Math.abs(VW[i].a - near) < Math.abs(best.a - near))) best = VW[i]; }
  if (!best) { console.warn('word not found: ' + phrase + ' near ' + near); return near; } return best.a;
}
C.initFX({ grain: .06, vignette: .32 });
const GOLD = L5.accent(); const RED = '#ff3d5a', GREEN = '#3fe68a', CYAN = '#47e3ff', PINK = '#ff5fa2', ORANGE = '#ff8f3a', YEL = '#ffd84a', LILAC = '#b48aff', BLUE = '#3a8ad8', TEAL = '#3fe6c8', SARSB = '#1f5aa6';
const CUTS = [];
function cut(a, pal, so, build, upd, opts = {}) { CUTS.push({ a, pal, so, build, upd, opts }); }
const tk = (o, t, ...r) => o && o.tick && o.tick(t, ...r);
const chip = (S, text, x, y, bg, size = 60) => L5.tag(S.ui, text, { x, y, size, bg });
const small = (S, text, x, y) => L5.tag(S.ui, text, { x, y, size: 30, bg: 'rgba(255,255,255,.9)' });
const big = (S, html, o) => L5.big(S.ui, html, o);
const rec = (S, o) => L5.receipt(S.ui, o);
const FLAG = (S, code, x, y, r = 40) => { const g = L5.grp(S.sub, x, y, 1); C.flag(g, S.sub.defs, code, { r }); return g; };
const LOGO = { sars: [IMG + 'logo_sars.png', 560, 220] };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k][0], Object.assign({ w: LOGO[k][1], h: LOGO[k][2], bg: '#ffffff' }, o));
const PH = {
  cbd: ['ph_cbd.jpg', 'Johannesburg. Photo: Jacques Nel / Unsplash'], houses: ['ph_houses.jpg', 'Homes in Gauteng. Photo: Zakhele Soldat / Unsplash'],
  lens: ['ph_lens.jpg', 'Photo: Manuel Pappacena / Unsplash'], rings: ['ph_rings2.jpg', 'Photo: Micah & Sammie Chaffin / Unsplash'], rings3: ['ph_rings3.jpg', 'Photo: Thomas Beaman / Unsplash'],
  papers: ['ph_papers.jpg', 'Photo: Camilo Rueda López / Unsplash'], pen: ['ph_pen.jpg', 'Photo: Ashraf Ali / Unsplash'], cal: ['ph_cal.jpg', 'Photo: Maddi Bazzocco / Unsplash'],
  tap: ['ph_tap.jpg', 'Photo: SumUp / Unsplash'], lock: ['ph_lock.jpg', 'Photo: Oxa Roxa / Unsplash'] };
const photo = (S, k, o = {}) => L5.photo(S.ui, IMG + PH[k][0], Object.assign({ credit: PH[k][1] }, o));
const DOCS = { g01: ['doc_g01_cover.png', 'SARS, Guide for Provisional Tax 2027 (GEN-PT-01-G01)'], pen: ['doc_g01_penalty.png', 'SARS, Guide for Provisional Tax, rev. 28, 16 Oct 2026'],
  g02: ['doc_g02_cover.png', 'SARS, How to eFile your Provisional Tax Return (GEN-PT-01-G02)'], req: ['doc_g02_request.png', 'SARS eFiling guide GEN-PT-01-G02, section 2.3'], pay: ['doc_g02_pay.png', 'SARS eFiling guide GEN-PT-01-G02, section 4'] };
const docImg = (S, k, o = {}) => L5.photo(S.ui, IMG + DOCS[k][0], Object.assign({ border: '#ffffff', credit: DOCS[k][1] }, o));
// ---------- people ----------
const kagiso = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#6b4429', shirt: '#ff8f3a', pants: '#22305e', hairC: '#140c08', seed: 4 }, o));
const person = (L, seed, shirt, o = {}) => L5.figure(L, Object.assign({ seed, shirt, pants: ['#22305e', '#3a1f5a', '#1f4f5a'][seed % 3] }, o));
const R = v => 'R' + Math.round(v).toLocaleString('en-ZA').replace(/[,\u00a0]/g, ' ');
const STEPS = [{ to: 245100, rate: 18 }, { to: 383100, rate: 26 }, { to: 530200, rate: 31 }, { to: 695800, rate: 36 }];
const stairs = (S, o = {}) => L5.taxStairs(S.sub, Object.assign({ x: 960, y: 840, W: 1500, k: 13, steps: STEPS }, o));
// ---------- local helpers ----------
/** a big number that counts between two values (HTML) */
function counter(S, { x = 960, y = 540, size = 160, color = '#fff', from = 0, to = 100, fmt = v => Math.round(v), width = 1200 } = {}) {
  const b = big(S, fmt(from), { x, y, size, color, width }); b.run = (lt, a, d = 1.2) => { const q = E.ioC(clamp((lt - a) / d)); b.innerHTML = fmt(lerp(from, to, q)); }; return b;
}
/** a payslip card (our drawing): rows [[label, value, colour]]; g.hl(i) highlights a row */
function payslip(L, { x = 960, y = 540, s = 1, w = 560, h = 640, title = 'PAYSLIP', name = 'K. MOLOI', rows = [], col = '#3a4fd0' } = {}) {
  const g = L5.grp(L, x, y, s); const d = L.defs; L5.longShadow(g, d, -w / 2, -h / 2, w, h, { len: 220, a: .22 });
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 28, fill: L5.fill(d, '#f6f4ff', { k: .06 }) }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: 120, rx: 28, fill: L5.fill(d, col) }, g); sv('rect', { x: -w / 2, y: -h / 2 + 80, width: w, height: 40, fill: col }, g);
  L5.txt(g, title, { x: 0, y: -h / 2 + 80, 'font-size': 56, fill: '#fff', 'letter-spacing': 4 }); L5.txt(g, name, { x: -w / 2 + 40, y: -h / 2 + 175, 'font-size': 32, fill: '#6a6488', 'text-anchor': 'start' });
  const hls = rows.map((r, i) => { const yy = -h / 2 + 260 + i * 100; const hb = sv('rect', { x: -w / 2 + 20, y: yy - 62, width: w - 40, height: 86, rx: 16, fill: GOLD, opacity: 0 }, g);
    L5.txt(g, r[0], { x: -w / 2 + 44, y: yy, 'font-size': 36, fill: '#3a3550', 'text-anchor': 'start' }); L5.txt(g, r[1], { x: w / 2 - 44, y: yy, 'font-size': 44, fill: r[2] || '#1b1533', 'text-anchor': 'end' }); return hb; });
  g.hl = (i, q = 1) => hls.forEach((hb, j) => hb.setAttribute('opacity', j === i ? (.55 * q).toFixed(2) : 0)); return g;
}
/** an IRP6-style form (our drawing, labelled): rows [[label, value]]; g.val(i, text), g.hl(i) */
function form(L, { x = 960, y = 540, s = 1, w = 760, h = 700, title = 'IRP6 · PROVISIONAL TAX', rows = [], col = SARSB, note = 'OUR DRAWING, NOT A SARS SCREEN' } = {}) {
  const g = L5.grp(L, x, y, s); const d = L.defs; L5.longShadow(g, d, -w / 2, -h / 2, w, h, { len: 220, a: .22 });
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 28, fill: L5.fill(d, '#f6f8ff', { k: .05 }) }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: 110, rx: 28, fill: L5.fill(d, col) }, g); sv('rect', { x: -w / 2, y: -h / 2 + 70, width: w, height: 40, fill: col }, g);
  L5.txt(g, title, { x: 0, y: -h / 2 + 74, 'font-size': 48, fill: '#fff', 'letter-spacing': 2 });
  if (note) L5.txt(g, note, { x: 0, y: h / 2 - 26, 'font-size': 22, fill: '#8a84a8' });
  const els = rows.map((r, i) => { const yy = -h / 2 + 200 + i * 118; L5.txt(g, r[0], { x: -w / 2 + 40, y: yy - 20, 'font-size': 28, fill: '#5a5478', 'text-anchor': 'start' });
    const hb = sv('rect', { x: -w / 2 + 34, y: yy - 6, width: w - 68, height: 64, rx: 12, fill: '#e6eaff', stroke: '#c4cbef', 'stroke-width': 3 }, g);
    const v = L5.txt(g, r[1] || '', { x: w / 2 - 56, y: yy + 42, 'font-size': 44, fill: r[2] || '#1b1533', 'text-anchor': 'end' }); return { hb, v }; });
  g.val = (i, text) => { els[i].v.textContent = text; }; g.hl = i => els.forEach((e, j) => { e.hb.setAttribute('fill', j === i ? '#fff1c4' : '#e6eaff'); e.hb.setAttribute('stroke', j === i ? GOLD : '#c4cbef'); }); return g;
}
/** the tax-year bar: 12 month tiles (MAR..FEB); marks [{i, label, col}]; g.lit(q) lights months, g.mark(j, q) pops marker j */
function yearBar(L, { x = 960, y = 560, s = 1, months = ['MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB'], marks = [], col = '#5a6ad8', tw = 118, gap = 12, title = '' } = {}) {
  const g = L5.grp(L, x, y, s); const d = L.defs; const n = months.length; const tot = n * tw + (n - 1) * gap;
  if (title) L5.txt(g, title, { x: 0, y: -150, 'font-size': 44, fill: '#ffffff', 'letter-spacing': 3 });
  const tiles = months.map((m, i) => { const xx = -tot / 2 + i * (tw + gap); const r = sv('rect', { x: xx, y: -50, width: tw, height: 100, rx: 18, fill: L5.fill(d, col), opacity: .35 }, g); L5.txt(g, m, { x: xx + tw / 2, y: 16, 'font-size': 36, fill: '#ffffff' }); return r; });
  const mk = marks.map(m => { const xx = -tot / 2 + m.i * (tw + gap) + tw / 2; const e = sv('g', {}, g); sv('path', { d: `M${xx},62 L${xx - 22},104 L${xx + 22},104Z`, fill: m.col || GOLD }, e);
    sv('rect', { x: xx - 120, y: 104, width: 240, height: 74, rx: 18, fill: m.col || GOLD }, e); L5.txt(e, m.label, { x: xx, y: 156, 'font-size': 36, fill: '#1b1533' }); if (m.dash) e.setAttribute('stroke-dasharray', '8 8'); return e; });
  g.lit = q => tiles.forEach((r, i) => r.setAttribute('opacity', q * n >= i + .5 ? 1 : .35)); g.mark = (j, q) => { const k = E.outB(clamp(q)); mk[j].setAttribute('opacity', clamp(q * 3)); mk[j].setAttribute('transform', `translate(0,${((1 - k) * 40).toFixed(1)})`); };
  g.lit(0); mk.forEach((_, j) => g.mark(j, 0)); return g;
}
/** an R1 coin that splits into the part you keep and the tax part */
function coinSplit(L, { x = 960, y = 540, s = 1, keep = '74c', tax = '26c', r = 170 } = {}) {
  const g = L5.grp(L, x, y, s); const d = L.defs; const a = sv('g', {}, g), b = sv('g', {}, g);
  const cpA = C.uid('cs'), cpB = C.uid('cs'); const ca = sv('clipPath', { id: cpA }, d), cb = sv('clipPath', { id: cpB }, d);
  sv('path', { d: `M0,0 L0,${-r - 20} A${r + 20},${r + 20} 0 1,0 ${((r + 20) * Math.sin(.26 * 2 * Math.PI)).toFixed(1)},${(-(r + 20) * Math.cos(.26 * 2 * Math.PI)).toFixed(1)} Z`, }, ca);
  sv('path', { d: `M0,0 L0,${-r - 20} A${r + 20},${r + 20} 0 0,1 ${((r + 20) * Math.sin(.26 * 2 * Math.PI)).toFixed(1)},${(-(r + 20) * Math.cos(.26 * 2 * Math.PI)).toFixed(1)} Z` }, cb);
  [a, b].forEach((e, i) => { const inner = sv('g', { 'clip-path': `url(#${i ? cpB : cpA})` }, e); sv('circle', { r, fill: L5.ballFill(d, i ? RED : GOLD) }, inner); sv('circle', { r: r * .8, fill: 'none', stroke: '#ffffff', 'stroke-width': 6, opacity: .35 }, inner); });
  L5.txt(g, 'R1', { x: 0, y: 30, 'font-size': 110, fill: '#2a1a05' }).setAttribute('class', 'r1');
  const ta = L5.txt(a, keep, { x: -60, y: 110, 'font-size': 64, fill: '#2a1a05' }); const tb = L5.txt(b, tax, { x: 70, y: -40, 'font-size': 64, fill: '#ffffff' });
  const lab = g.querySelector('.r1');
  g.split = q => { const k = E.ioC(clamp(q)); a.setAttribute('transform', `translate(${(-k * 60).toFixed(1)},${(k * 20).toFixed(1)})`); b.setAttribute('transform', `translate(${(k * 110).toFixed(1)},${(-k * 50).toFixed(1)})`); lab.setAttribute('opacity', (1 - k).toFixed(2)); ta.setAttribute('opacity', k.toFixed(2)); tb.setAttribute('opacity', k.toFixed(2)); };
  g.split(0); return g;
}
/** a laptop (generic, no brand) with a screen callback like L5.phone */
function laptop(L, { x = 960, y = 640, s = 1, w = 760, h = 470, screen = null, glow = CYAN } = {}) {
  const g = L5.grp(L, x, y, s); const d = L.defs; sv('circle', { cx: 0, cy: -h / 2, r: w * .7, fill: L5.orbFill(d, glow, .25) }, g);
  sv('rect', { x: -w / 2 - 20, y: -h - 20, width: w + 40, height: h + 40, rx: 26, fill: L5.fill(d, '#2a2f4a') }, g);
  const sc = sv('g', {}, g); L5.T(sc, -w / 2, -h); const cp = C.uid('lp'); const cl = sv('clipPath', { id: cp }, d); sv('rect', { x: 0, y: 0, width: w, height: h, rx: 10 }, cl); sc.setAttribute('clip-path', `url(#${cp})`);
  sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#f4f7ff' }, sc); const tick = screen ? screen(sc, d, w, h) : null;
  sv('path', { d: `M${-w / 2 - 90},34 L${w / 2 + 90},34 L${w / 2 + 40},6 L${-w / 2 - 40},6Z`, fill: L5.fill(d, '#9aa6c8') }, g); sv('rect', { x: -60, y: 14, width: 120, height: 10, rx: 5, fill: '#6a7298' }, g);
  g.tick = t => tick && tick(t); return g;
}
/** a phone with a simple list screen (our own drawing) */
function listPhone(L, { x = 960, y = 560, s = 1, title = 'SAVINGS', rows = [], col = '#0a7a8c', w = 440, h = 780, foot = '' } = {}) {
  return L5.phone(L, { x, y, s, w, h, glow: col, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#f6f8ff' }, g); sv('rect', { x: 0, y: 0, width: W, height: 120, fill: col }, g);
    L5.txt(g, title, { x: W / 2, y: 82, 'font-size': 40, fill: '#ffffff' });
    rows.forEach((r, i) => { const yy = 210 + i * 120; sv('rect', { x: 18, y: yy - 64, width: W - 36, height: 100, rx: 16, fill: r[2] || '#e9ecff' }, g); L5.txt(g, r[0], { x: 36, y: yy, 'font-size': 30, fill: '#3a3550', 'text-anchor': 'start' }); L5.txt(g, r[1], { x: W - 36, y: yy, 'font-size': 40, fill: r[3] || '#1b1533', 'text-anchor': 'end' }); });
    if (foot) L5.txt(g, foot, { x: W / 2, y: H - 40, 'font-size': 22, fill: '#6a6488' }); return null; } });
}
/** a question mark bubble */
function qmark(L, { x = 960, y = 300, s = 1, col = '#ffffff', text = '?' } = {}) { const g = L5.grp(L, x, y, s); sv('circle', { r: 80, fill: L5.ballFill(L.defs, col) }, g); sv('path', { d: 'M-20,60 L-50,110 L20,70Z', fill: col }, g); L5.txt(g, text, { x: 0, y: 34, 'font-size': 100, fill: '#1b1533' }); return g; }
/** an equation line built from chips: parts appear one by one at times */
function eq(S, parts, { y = 540, size = 110, gap = 40 } = {}) {
  const els = parts.map(p => big(S, p.t, { x: 0, y, size: p.size || size, color: p.c || '#fff', width: 900 })); return { els, place(xs) { els.forEach((e, i) => { e.style.left = xs[i] + 'px'; }); } };
}

// =====================================================================================================================
// COLD OPEN (night / sunset): the answer, then Kagiso
cut(0, 'night', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cm = L5.camera(S.sub, { x: 640, y: 600, s: 1.05 }); const b = big(S, 'R60 000', { x: 1360, y: 400, size: 190, color: GOLD, width: 900 }); const c = chip(S, 'EXTRA FROM A SIDE HUSTLE', 1360, 580, '#fff', 50);
  return { cm, b, c, k: at('side hustle') };
}, (s, lt, t) => { L5.pop(s.cm, lt, 0, { bob: 4 }); tk(s.cm, t); s.cm.flash((lt - .4) / .5); s.b.set(lt, .1); s.c.set(lt, s.k - .2); });

cut(N('and about 15600 rand', 4.4), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.07 }, stars: 60 }, (S, at, a) => {
  const cs = coinSplit(S.sub, { x: 620, y: 560, s: 1.25 }); const b = big(S, 'R15 600', { x: 1360, y: 360, size: 180, color: RED, width: 900 }); const lg = logo(S, 'sars', { x: 1360, y: 640, w: 520, h: 205, caption: 'GOES TO SARS' });
  return { cs, b, lg, k: at('belongs to sars') };
}, (s, lt) => { L5.pop(s.cs, lt, 0, { bob: 3, s: 1.25 }); s.cs.split((lt - .4) / .9); s.b.set(lt, .1); s.lg.set(lt, s.k - .2); });

cut(N('your payslip tax doesnt cover it', 8.4), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = payslip(S.sub, { x: 640, y: 560, s: .95, rows: [['SALARY', 'R25 000'], ['TAX (PAYE)', '- R3 381', RED], ['SIDE HUSTLE TAX', '?', RED]] }); const st = L5.stamp(S.ui, "DOESN'T COVER IT", { x: 1360, y: 520, size: 90, col: RED, rot: -6 });
  return { p, st, k: at('doesnt') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 3, s: .95 }); s.p.hl(2, clamp((lt - .5) / .4)); s.st.set(lt, s.k); });

cut(N('you have to pay it yourself', 10.6), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 620, y: 1000, s: 1.3 }); const hg = L5.hourglass(S.sub, { x: 1340, y: 560, s: 1.0 }); const c = chip(S, 'YOU PAY IT YOURSELF', 1340, 220, GOLD, 52); const c2 = chip(S, 'IN ADVANCE', 1340, 920, '#fff', 52);
  return { f, hg, c, c2, k: at('in advance') };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'worried' }); L5.pop(s.hg, lt, .2, { bob: 3 }); s.hg.set(clamp(lt / 3)); tk(s.hg, t); s.c.set(lt, .1); s.c2.set(lt, s.k - .2); });

cut(N('and the next deadline', 13.4), 'navy', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const w = L5.wallCal(S.sub, { x: 960, y: 560, s: 1.15, month: 'FEBRUARY', day: '26', wd: 'FRIDAY', note: 'NEXT DEADLINE' }); return { w, k: at('26th') };
}, (s, lt, t) => { L5.pop(s.w, lt, 0, { bob: 2, s: 1.15 }); tk(s.w, t); s.w.circle((lt - s.k) / .8); });

cut(N('meet kagiso', 16.4), 'sunset', { ground: 'city', cam: { z0: 1.04, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 520, y: 1010, s: 1.45 }); const p = photo(S, 'cbd', { x: 1300, y: 420, w: 720, h: 480, rot: 2 }); const c = chip(S, 'KAGISO · JOHANNESBURG', 1300, 760, '#fff', 50); const fl = FLAG(S, 'za', 960, 760, 34);
  const n = small(S, 'AN ILLUSTRATION, NOT A REAL PERSON', 1300, 860); return { f, p, c, fl, n };
}, (s, lt, t) => { s.f.set(t, { pose: 'wave', expr: 'smile' }); s.p.set(lt, .1); s.c.set(lt, .5); L5.pop(s.fl, lt, .7, { bob: 2 }); s.n.set(lt, 1); });

cut(N('he works in an office', 19.5), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.06, x0: 40, x1: -40 }, stars: 30 }, (S, at, a) => {
  const tw = L5.tower(S.sub, { x: 520, y: 980, s: .95, col: BLUE }); const p = payslip(S.sub, { x: 1300, y: 560, s: .85, rows: [['SALARY', 'R25 000'], ['A YEAR', 'R300 000']] }); const c = chip(S, 'R25 000 A MONTH', 1300, 170, GOLD, 56);
  return { tw, p, c, k: at('25000') };
}, (s, lt, t) => { L5.pop(s.tw, lt, 0, { bob: 1, s: .95 }); tk(s.tw, t); L5.pop(s.p, lt, .3, { bob: 3, s: .85 }); s.p.hl(0, clamp((lt - s.k) / .4)); s.c.set(lt, s.k - .1); });

cut(N('on weekends he photographs', 23.8), 'magenta', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 560, y: 1010, s: 1.4 }); const cm = L5.camera(S.sub, { x: 0, y: 0, s: .22 }); f.hold(1, cm); const p = photo(S, 'rings', { x: 1340, y: 470, w: 680, h: 520, rot: -2 }); const c = chip(S, 'WEDDINGS · BIRTHDAYS', 1340, 800, '#fff', 48);
  return { f, cm, p, c, k: at('weddings') };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'smile' }); tk(s.cm, t); s.cm.flash(((lt - s.k) % 1.6) / .4); s.p.set(lt, s.k - .3); s.c.set(lt, s.k); });

cut(N('this year that camera brought in', 27.3), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const cm = L5.camera(S.sub, { x: 560, y: 470, s: .8 }); const j = L5.jar(S.sub, { x: 560, y: 960, s: .8, col: GOLD }); const ct = counter(S, { x: 1340, y: 480, size: 190, color: GOLD, from: 0, to: 80000, fmt: R, width: 900 }); const c = chip(S, 'THIS YEAR, FROM THE CAMERA', 1340, 680, '#fff', 44); const p = photo(S, 'lens', { x: 1340, y: 890, w: 420, h: 250, rot: -2 });
  return { cm, j, ct, c, p, k: at('80000') };
}, (s, lt, t) => { s.p.set(lt, .8); L5.pop(s.cm, lt, 0, { bob: 3, s: .8 }); tk(s.cm, t); L5.pop(s.j, lt, .2, { bob: 2, s: .8 }); s.j.level(clamp((lt - .3) / 2.4)); tk(s.j, t); s.ct.set(lt, .2); s.ct.run(lt, .2, Math.max(.6, s.k - .1)); s.c.set(lt, .6); });

cut(N('hes proud of it', 30.6), 'magenta', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 960, y: 1010, s: 1.5 }); const st = L5.stamp(S.ui, 'PROUD', { x: 1460, y: 360, size: 110, col: GOLD, rot: -6 }); return { f, st };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'smile' }); s.st.set(lt, .4); });

cut(N('but in august a deadline', 33.0), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const w = L5.wallCal(S.sub, { x: 760, y: 560, s: 1.05, month: 'AUGUST', day: '31', wd: 'MONDAY', col: '#5a6ad8', ring: RED }); const st = L5.stamp(S.ui, 'WENT PAST', { x: 1420, y: 560, size: 100, col: RED, rot: -6 });
  return { w, st, k: at('went past') };
}, (s, lt, t) => { L5.pop(s.w, lt, 0, { bob: 2, s: 1.05 }); tk(s.w, t); s.w.circle((lt - .4) / .7); s.st.set(lt, s.k); });

cut(N('and kagiso had no idea', 36.0), 'night', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 820, y: 1010, s: 1.45 }); const q = qmark(S.sub, { x: 1160, y: 380, s: 1.1 }); return { f, q };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'o' }); L5.pop(s.q, lt, .3, { bob: 6, s: 1.1, sway: 4 }); });

cut(N('so what does he owe', 38.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 420, y: 1010, s: 1.3 }); const cs = ['WHAT DOES HE OWE?', 'WHEN DOES HE PAY?', 'A PENALTY ALREADY?'].map((w, i) => chip(S, w, 1200, 330 + i * 190, [GOLD, CYAN, RED][i], 62));
  return { f, cs, ks: [0, at('when does he pay'), at('and is there already')] };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'worried' }); s.cs.forEach((c, i) => c.set(lt, s.ks[i])); });

cut(N('by the end of this video', 43.6), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const items = [['ARE YOU A PROVISIONAL TAXPAYER?', 'provisional taxpayer'], ['YOUR AMOUNT IN 2 MINUTES', 'work out your own'], ['2 DATES IN 8 WEEKS', 'the two dates'], ['NO PENALTIES', 'avoid the penalties']];
  const cs = items.map((w, i) => L5.tag(S.ui, (i + 1) + ' · ' + w[0], { x: 960, y: 270 + i * 170, size: 58, bg: [GOLD, '#fff', CYAN, GREEN][i] })); return { cs, ks: items.map(w => at(w[1])) };
}, (s, lt) => { s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .3)); });

cut(N('lets start from zero', 54.8), 'night', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 960, y: 480, r: 190, label: '0' }); const b = big(S, "LET'S START FROM ZERO", { x: 960, y: 800, size: 96, color: GOLD }); cue(a + .1, 'whoosh', .25); return { co, b };
}, (s, lt) => { L5.T(s.co, 960, 480 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.2))); s.b.set(lt, .2); }, { chap: 1, in: 'zoom' });

// ===================== CH1: who pays (teal) =====================
cut(N('first provisional tax is not a new tax', 56.9), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const dc = L5.doc(S.sub, { x: 640, y: 560, s: 1.3, title: 'INCOME TAX', col: '#f4f1ff' }); const st = L5.stamp(S.ui, 'NOT A NEW TAX', { x: 1340, y: 480, size: 100, col: GOLD, rot: -6 }); cue(a, 'whoosh', .22);
  return { dc, st, k: at('not a new tax') };
}, (s, lt) => { L5.pop(s.dc, lt, 0, { bob: 3, s: 1.3, sway: 1 }); s.st.set(lt, s.k + .2); }, { chap: 1 });

cut(N('its your normal income tax paid early', 59.8), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const yb = yearBar(S.sub, { x: 960, y: 520, s: 1.0, marks: [{ i: 5, label: 'PART 1' }, { i: 11, label: 'PART 2' }], col: '#0fa3a8', title: 'PAID DURING THE YEAR' }); const b = big(S, 'NORMAL INCOME TAX, <span style="color:' + GOLD + '">PAID EARLY</span>', { x: 960, y: 220, size: 76, color: '#fff' });
  return { yb, b, k: at('paid early') };
}, (s, lt) => { L5.pop(s.yb, lt, 0, { bob: 2 }); s.yb.lit(clamp(lt / 2.2)); s.yb.mark(0, (lt - 1) / .5); s.yb.mark(1, (lt - 1.8) / .5); s.b.set(lt, s.k - .3); });

cut(N('when you have a job', 62.7), 'teal', { ground: 'city', cam: { z0: 1.04, z1: 1.0, x0: 30, x1: -30 }, stars: 30 }, (S, at, a) => {
  const tw = L5.tower(S.sub, { x: 380, y: 960, s: .8, col: BLUE }); const p = payslip(S.sub, { x: 900, y: 540, s: .7, rows: [['SALARY', 'R25 000'], ['TAX (PAYE)', '- R3 381', RED]] });
  const hl = L5.hall(S.sub, { x: 1520, y: 960, s: .62, col: '#e9e4ff', roof: SARSB, label: '' }); const lk = L5.link(S.sub, 1060, 600, 1450, 650, { col: GOLD, bend: -120 }); const lg = logo(S, 'sars', { x: 1520, y: 330, w: 420, h: 165 });
  return { tw, p, hl, lk, lg, k: at('sends it to sars') };
}, (s, lt, t) => { L5.pop(s.tw, lt, 0, { bob: 1, s: .8 }); tk(s.tw, t); L5.pop(s.p, lt, .3, { bob: 3, s: .7 }); s.p.hl(1, clamp((lt - 1.2) / .4)); L5.pop(s.hl, lt, .5, { bob: 1, s: .62 }); s.lk.set(t, clamp((lt - 1.4) / .4)); s.lg.set(lt, s.k - .2); });

cut(N('thats called paye', 67.6), 'teal', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'PAYE', { x: 960, y: 400, size: 240, color: GOLD }); const c = chip(S, 'PAY AS YOU EARN: TAKEN OFF YOUR PAYSLIP', 960, 640, '#fff', 50); const co = [0, 1, 2].map(i => L5.coin(S.sub, { x: 700 + i * 260, y: 870, r: 60 }));
  return { b, c, co };
}, (s, lt) => { s.b.set(lt, 0); s.c.set(lt, .5); s.co.forEach((c, i) => L5.T(c, 700 + i * 260, 870 + Math.sin(lt * 2 + i) * 10, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.2 + i)))); });

cut(N('but nobody does that for your side hustle', 70.1), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const cm = L5.camera(S.sub, { x: 700, y: 560, s: .95 }); const st = L5.stamp(S.ui, 'NO PAYE HERE', { x: 1400, y: 520, size: 96, col: RED, rot: -6 }); return { cm, st, k: at('nobody') };
}, (s, lt, t) => { L5.pop(s.cm, lt, 0, { bob: 4, s: .95 }); tk(s.cm, t); s.st.set(lt, s.k + .3); });

cut(N('so sars asks you to pay that part', 72.6), 'teal', { ground: 'hills', cam: { z0: 1.04, z1: 1.0, x0: -40, x1: 40 }, stars: 30 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 500, y: 1000, s: 1.2 }); const co = L5.coin(S.sub, { x: 0, y: 0, r: 46 }); f.hold(1, co); const hl = L5.hall(S.sub, { x: 1450, y: 980, s: .7, col: '#e9e4ff', roof: SARSB }); const lg = logo(S, 'sars', { x: 1450, y: 300, w: 440, h: 170 });
  const c = chip(S, 'IN INSTALMENTS, DURING THE YEAR', 960, 160, GOLD, 48); return { f, co, hl, lg, c, k: at('in instalments') };
}, (s, lt, t) => { s.f.set(t, { pose: 'give', expr: 'smile', walk: lt * 5, x: 500 + clamp(lt / 4) * 300 }); L5.pop(s.hl, lt, 0, { bob: 1, s: .7 }); s.lg.set(lt, .1); s.c.set(lt, s.k - .2); });

cut(N('thats provisional tax', 77.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const d = docImg(S, 'g01', { x: 620, y: 520, w: 640, h: 368, rot: -2 }); const b = big(S, 'PROVISIONAL<br>TAX', { x: 1380, y: 480, size: 130, color: GOLD, width: 800 }); return { d, b };
}, (s, lt) => { s.d.set(lt, 0); s.b.set(lt, .2); });

cut(N('who has to pay it', 79.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 560, w: 1400, source: 'SARS, Provisional Tax page', date: '2026', quote: 'Any person who receives income ... other than remuneration, is a provisional taxpayer.', hl: ['other than remuneration'] });
  const c = chip(S, 'REMUNERATION = SALARY', 960, 900, GOLD, 46); return { r, c, k: at('other than a salary') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k - .2] }); s.c.set(lt, s.k + .3); });

cut(N('freelance work selling things', 85.5), 'teal', { ground: 'city', cam: { z0: 1.04, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const lp = laptop(S.sub, { x: 330, y: 720, s: .42, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: 90, fill: '#3a4fd0' }, g); L5.txt(g, 'INVOICE', { x: W / 2, y: 64, 'font-size': 52, fill: '#fff' }); for (let i = 0; i < 4; i++) { sv('rect', { x: 60, y: 140 + i * 70, width: W - 260, height: 26, rx: 13, fill: '#c9d0f0' }, g); sv('rect', { x: W - 170, y: 140 + i * 70, width: 110, height: 26, rx: 13, fill: '#ffd84a' }, g); } return null; } }); const sh = L5.shop(S.sub, { x: 760, y: 820, s: .5, col: PINK, sign: 'MY STALL' }); const cr = L5.car(S.sub, { x: 1190, y: 790, s: .6, col: YEL }); const hs = L5.house(S.sub, { x: 1610, y: 820, s: .62, col: ORANGE });
  const labs = ['FREELANCE', 'SELLING', 'APP DRIVING', 'RENTING A ROOM'].map((w, i) => chip(S, w, 330 + i * 427, 920, '#fff', 40)); return { lp, sh, cr, hs, labs, ks: [0, at('selling'), at('driving'), at('renting')] };
}, (s, lt, t) => { const o = [s.lp, s.sh, s.cr, s.hs]; const sc = [.42, .5, .6, .62]; o.forEach((e, i) => L5.pop(e, lt, s.ks[i] - .2, { bob: 2, s: sc[i] })); tk(s.sh, t); tk(s.cr, t, .3); s.labs.forEach((c, i) => c.set(lt, s.ks[i])); });

cut(N('if you run a business on the side', 90.2), 'teal', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 600, y: 1000, s: 1.35 }); const cm = L5.camera(S.sub, { x: 0, y: 0, s: .2 }); f.hold(1, cm); const st = L5.stamp(S.ui, "YOU'RE A PROVISIONAL TAXPAYER", { x: 1270, y: 480, size: 52, col: GOLD, rot: -4 }); const c = chip(S, 'EVEN A SMALL ONE', 1300, 680, '#fff', 50);
  return { f, cm, st, c, k: at('youre a provisional'), k2: at('even a small') };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'smile' }); tk(s.cm, t); s.c.set(lt, s.k2); s.st.set(lt, s.k); });

cut(N('there are exceptions', 95.2), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const cs = ['INTEREST UNDER R23 800', 'TAX-FREE SAVINGS', 'NO BUSINESS + UNDER R30 000'].map((w, i) => L5.tag(S.ui, w, { x: 960, y: 330 + i * 190, size: 56, bg: 'rgba(255,255,255,.35)' })); const b = big(S, '3 EXCEPTIONS', { x: 960, y: 150, size: 80, color: GOLD });
  return { cs, b };
}, (s, lt) => { s.b.set(lt, 0); s.cs.forEach((c, i) => c.set(lt, .2 + i * .25)); });

cut(N('interest from a bank account', 96.8), 'mint', { ground: 'city', cam: { z0: 1.04, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const bf = L5.bankFront(S.sub, { x: 560, y: 960, s: .75 }); const tp = L5.tap(S.sub, { x: 560, y: 250, s: .7 }); const b = big(S, 'UNDER R23 800<br>A YEAR', { x: 1380, y: 400, size: 96, color: GOLD, width: 900 }); const c = chip(S, 'AND UNDER 65: DOESN\'T COUNT', 1380, 660, '#fff', 46);
  return { bf, tp, b, c, k: at('23800'), k2: at('under sixtyfive') };
}, (s, lt, t) => { L5.pop(s.bf, lt, 0, { bob: 1, s: .75 }); tk(s.bf, t); tk(s.tp, t, 2); s.b.set(lt, s.k - .2); s.c.set(lt, s.k2 - .2); });

cut(N('money from a taxfree savings account', 103.8), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 640, y: 760, s: .95, col: BLUE, label: 'TAX-FREE' }); const st = L5.stamp(S.ui, "DOESN'T COUNT", { x: 1360, y: 420, size: 100, col: GREEN, rot: -6 }); const p = photo(S, 'lock', { x: 1360, y: 780, w: 440, h: 280, rot: 2 }); return { lb, st, p, k: at('doesnt count') };
}, (s, lt, t) => { s.p.set(lt, .3); L5.pop(s.lb, lt, 0, { bob: 2, s: .95 }); s.lb.lock(clamp(lt / .8)); s.lb.months(clamp(lt / 2)); tk(s.lb, t); s.st.set(lt, s.k); });

cut(N('and if you dont run a business', 106.6), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'houses', { x: 600, y: 470, w: 700, h: 470, rot: -2 }); const b = big(S, 'R30 000 A YEAR<br>OR LESS', { x: 1380, y: 400, size: 92, color: GOLD, width: 900 }); const c1 = chip(S, 'NO BUSINESS', 1380, 160, '#fff', 50); const c2 = chip(S, 'RENT OR INTEREST', 1380, 660, '#fff', 46); const c3 = chip(S, 'LEFT OUT', 1380, 820, GREEN, 60);
  return { p, b, c1, c2, c3, k: at('30000'), k2: at('like rent'), k3: at('left out') };
}, (s, lt) => { s.p.set(lt, 0); s.c1.set(lt, .2); s.c2.set(lt, s.k2); s.b.set(lt, s.k - .2); s.c3.set(lt, s.k3 - .2); });

cut(N('but kagiso runs a business', 114.8), 'magenta', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 520, y: 1010, s: 1.4 }); const cm = L5.camera(S.sub, { x: 0, y: 0, s: .22 }); f.hold(1, cm); const p = photo(S, 'rings3', { x: 1320, y: 460, w: 720, h: 480, rot: 2 }); const c = chip(S, 'EVERY WEDDING = BUSINESS INCOME', 1320, 790, GOLD, 46);
  return { f, cm, p, c, k: at('business income') };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'smile' }); tk(s.cm, t); s.cm.flash((lt - .6) / .4); s.p.set(lt, .3); s.c.set(lt, s.k - .3); });

cut(N('so hes in', 119.4), 'magenta', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 960, y: 520, s: 1.0, col: GOLD, label: 'IN', tc: '#2a1a05' }); const c = chip(S, 'PROVISIONAL TAXPAYER', 960, 880, '#fff', 56); return { sh, c };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4 }); s.c.set(lt, .2); });

cut(N('now how much is his share', 120.6), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const cs = coinSplit(S.sub, { x: 760, y: 540, s: 1.2, keep: 'HIS', tax: '?' }); const p = photo(S, 'pen', { x: 1440, y: 520, w: 560, h: 380, rot: 3 }); const c = chip(S, "IT'S LESS SCARY THAN IT SOUNDS", 960, 930, '#fff', 48);
  return { cs, p, c, k: at('its less scary') };
}, (s, lt) => { L5.pop(s.cs, lt, 0, { bob: 3, s: 1.2 }); s.cs.split((lt - .5) / .8); s.p.set(lt, .4); s.c.set(lt, s.k); });

// ===================== CH2: work out the amount (purple) =====================
cut(N('step one tax is on profit', 125.6), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const c = chip(S, 'STEP 1', 960, 240, GOLD, 70); const b = big(S, 'TAX IS ON <span style="color:' + GOLD + '">PROFIT</span>,<br>NOT ON WHAT YOU TAKE IN', { x: 960, y: 560, size: 96, color: '#fff' }); cue(a, 'whoosh', .22); return { c, b, k: at('profit') };
}, (s, lt) => { s.c.set(lt, 0); s.b.set(lt, s.k - .3); }, { chap: 1 });

cut(N('kagisos clients paid him', 130.2), 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 600, y: 900, s: 1.0, col: GREEN }); const ct = counter(S, { x: 1360, y: 460, size: 170, color: GREEN, from: 0, to: 80000, fmt: R, width: 900 }); const c = chip(S, 'CLIENTS PAID HIM', 1360, 650, '#fff', 50); const p = photo(S, 'rings', { x: 1360, y: 880, w: 440, h: 260, rot: 2 });
  return { j, ct, c, p, k: at('80000') };
}, (s, lt, t) => { s.p.set(lt, .6); L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / 2.6)); tk(s.j, t); s.ct.set(lt, .1); s.ct.run(lt, .1, Math.max(.6, s.k - .1)); s.c.set(lt, .3); });

cut(N('but he spent 20000 rand', 133.3), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 600, y: 900, s: 1.0, col: GREEN }); const b = big(S, '- R20 000', { x: 1380, y: 400, size: 160, color: RED, width: 800 }); const c = chip(S, 'SPENT ON THE BUSINESS', 1380, 600, '#fff', 52);
  return { j, b, c, k: at('20000') };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(1 - .25 * clamp((lt - s.k) / 1.2)); tk(s.j, t); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('so his profit is 60000', 140.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const rb = L5.rateBars(S.sub, { x: 960, y: 820, H: 560, max: 80, w: 260, gap: 160, bars: [{ label: 'TAKEN IN', val: 80, text: 'R80 000', col: GREEN }, { label: 'COSTS', val: 20, text: 'R20 000', col: RED }, { label: 'PROFIT', val: 60, text: 'R60 000', col: GOLD }] });
  return { rb, k: at('60000') };
}, (s, lt, t) => { L5.pop(s.rb, lt, 0, { bob: 1 }); s.rb.set(clamp((lt - .1) / (s.k + .4))); });

cut(N('keep every receipt', 143.3), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'papers', { x: 620, y: 500, w: 760, h: 500, rot: -2 }); const b = big(S, 'KEEP EVERY<br>RECEIPT', { x: 1400, y: 380, size: 110, color: GOLD, width: 800 }); const c = chip(S, 'REAL BUSINESS COSTS LOWER YOUR TAX', 1400, 640, '#fff', 40);
  return { p, b, c, k: at('because every real') };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .2); s.c.set(lt, s.k); });

cut(N('step two find your tax bracket', 148.4), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const st = stairs(S); const c = chip(S, 'STEP 2 · FIND YOUR TAX BRACKET', 960, 180, GOLD, 60); cue(a, 'whoosh', .2); return { st, c };
}, (s, lt, t) => { s.st.set(clamp(lt / 1.6)); tk(s.st, t); s.c.set(lt, 0); }, { chap: 1 });

cut(N('south africa taxes income in steps', 151.1), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06, x0: -60, x1: 60 }, stars: 50 }, (S, at, a) => {
  const st = stairs(S); const f = kagiso(S.sub, { x: 300, y: 790, s: .7 }); const c = chip(S, 'INCOME IS TAXED IN STEPS', 960, 180, '#fff', 56); const fl = FLAG(S, 'za', 1560, 180, 36);
  return { st, f, c, fl };
}, (s, lt, t) => { tk(s.st, t); s.f.set(t, { pose: 'point', expr: 'smile', look: 1 }); s.c.set(lt, .1); L5.pop(s.fl, lt, .3, { bob: 2 }); });

cut(N('in this tax year the first', 153.7), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const st = stairs(S); const c = chip(S, '2027 TAX YEAR: 1 MAR 2026 – 28 FEB 2027', 960, 150, '#fff', 44); const b = big(S, 'FIRST R245 100: <span style="color:' + GOLD + '">18%</span>', { x: 960, y: 290, size: 90, color: '#fff' });
  return { st, c, b, k: at('245100'), k2: at('18') };
}, (s, lt, t) => { s.st.hl(lt > s.k - .2 ? 0 : -1); tk(s.st, t); s.c.set(lt, 0); s.b.set(lt, s.k - .2); });

cut(N('from there up to 383100', 161.1), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05, x0: 30, x1: -30 }, stars: 50 }, (S, at, a) => {
  const st = stairs(S); const b = big(S, 'UP TO R383 100: <span style="color:' + GOLD + '">26%</span>', { x: 960, y: 260, size: 90, color: '#fff' }); return { st, b, k: at('383100') };
}, (s, lt, t) => { s.st.hl(1); tk(s.st, t); s.b.set(lt, s.k - .2); });

cut(N('every extra rand is taxed at 26', 164.3), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const cs = coinSplit(S.sub, { x: 960, y: 520, s: 1.4 }); const c = chip(S, 'EVERY EXTRA R1 IN THIS STEP', 960, 900, '#fff', 50); return { cs, c, k: at('26', 1) };
}, (s, lt) => { L5.pop(s.cs, lt, 0, { bob: 3, s: 1.4 }); s.cs.split((lt - s.k + .2) / .8); s.c.set(lt, .3); });

cut(N('kagisos salary is 300000', 168.4), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const st = stairs(S); const b = big(S, 'SALARY R300 000 A YEAR', { x: 960, y: 220, size: 84, color: CYAN }); return { st, b, k: at('300000') };
}, (s, lt, t) => { tk(s.st, t); s.st.fill(300000, 0, clamp((lt - .3) / 2.4)); s.b.set(lt, s.k - .2); });

cut(N('thats already inside the 26 step', 171.6), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08, x0: -80, x1: -140 }, stars: 50 }, (S, at, a) => {
  const st = stairs(S); const b = big(S, 'ALREADY IN THE <span style="color:' + GOLD + '">26%</span> STEP', { x: 960, y: 220, size: 84, color: '#fff' }); return { st, b };
}, (s, lt, t) => { s.st.fill(300000, 0, 1); s.st.hl(1); tk(s.st, t); s.b.set(lt, .2); });

cut(N('so every rand his camera earns', 174.8), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const cm = L5.camera(S.sub, { x: 560, y: 560, s: .8 }); const cs = coinSplit(S.sub, { x: 1340, y: 520, s: 1.1 }); const b = big(S, '26 CENTS IN EVERY RAND', { x: 1340, y: 880, size: 70, color: GOLD, width: 900 });
  return { cm, cs, b, k: at('26 cents') };
}, (s, lt, t) => { L5.pop(s.cm, lt, 0, { bob: 4, s: .8 }); tk(s.cm, t); s.cm.flash((lt - .3) / .4); L5.pop(s.cs, lt, .3, { bob: 3, s: 1.1 }); s.cs.split((lt - s.k + .3) / .8); s.b.set(lt, s.k - .1); });

cut(N('step three multiply', 179.7), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const c = chip(S, 'STEP 3 · MULTIPLY', 960, 170, GOLD, 64); const p = photo(S, 'pen', { x: 1560, y: 760, w: 440, h: 300, rot: 4 });
  const e1 = big(S, 'R60 000', { x: 520, y: 470, size: 130, color: GOLD, width: 700 }); const e2 = big(S, '× 26%', { x: 1100, y: 470, size: 130, color: '#fff', width: 600 }); const e3 = big(S, '= R15 600', { x: 820, y: 700, size: 150, color: RED, width: 900 });
  cue(a, 'whoosh', .2); return { c, p, e1, e2, e3, k1: at('60000'), k2: at('times 26'), k3: at('is 15600') };
}, (s, lt) => { s.c.set(lt, 0); s.p.set(lt, .6); s.e1.set(lt, .25); s.e2.set(lt, Math.min(s.k2 - .1, 1.0)); s.e3.set(lt, s.k3); }, { chap: 1 });

cut(N('we checked it with sarss full tables', 187.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 620, w: 1500, source: 'SARS, Rates of tax for individuals', date: '2027 tax year', quote: '245 101 – 383 100: 44 118 + 26% of taxable income above 245 100', hl: ['26%'] }); const lg = logo(S, 'sars', { x: 960, y: 230, w: 460, h: 180 });
  return { r, lg };
}, (s, lt) => { s.lg.set(lt, 0); s.r.set(lt, .4); });

cut(N('tax on his salary alone', 189.4), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const rb = L5.rateBars(S.sub, { x: 960, y: 860, H: 560, max: 60, w: 300, gap: 260, bars: [{ label: 'SALARY ONLY', val: 40.572, text: 'R40 572', col: CYAN }, { label: 'SALARY + PROFIT', val: 56.172, text: 'R56 172', col: GOLD }] });
  const c = chip(S, 'TAX FOR THE YEAR, AFTER THE R17 820 REBATE', 960, 150, '#fff', 44); return { rb, c, k1: at('40572'), k2: at('56172') };
}, (s, lt) => { L5.pop(s.rb, lt, 0, { bob: 1 }); s.rb.set(lt < s.k2 - .4 ? .5 * clamp((lt - s.k1 + .6) / .8) : .5 + .5 * clamp((lt - s.k2 + .4) / .8)); s.c.set(lt, .2); });

cut(N('the difference is exactly', 200.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const rb = L5.rateBars(S.sub, { x: 760, y: 860, H: 560, max: 60, w: 260, gap: 160, bars: [{ label: 'SALARY ONLY', val: 40.572, text: 'R40 572', col: CYAN }, { label: '+ PROFIT', val: 56.172, text: 'R56 172', col: GOLD }] });
  const b = big(S, 'R15 600', { x: 1500, y: 420, size: 150, color: GOLD, width: 700 }); const st = L5.stamp(S.ui, 'EXACTLY', { x: 1500, y: 640, size: 90, col: GREEN, rot: -6 }); return { rb, b, st, k: at('exactly') };
}, (s, lt) => { L5.pop(s.rb, lt, 0, { bob: 1 }); s.rb.set(1); s.b.set(lt, .3); s.st.set(lt, s.k + .2); });

cut(N('heres an easier way', 204.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const n = L5.note(S.sub, { x: 620, y: 520, s: 1.6, w: 300, val: 'R1 000' }); const j = L5.jar(S.sub, { x: 1300, y: 860, s: .8, col: RED }); const b = big(S, 'R260 OF EVERY R1 000', { x: 960, y: 200, size: 90, color: GOLD }); const p = photo(S, 'pen', { x: 1660, y: 800, w: 380, h: 250, rot: 3 });
  return { n, j, b, p, k: at('260') };
}, (s, lt, t) => { s.p.set(lt, .4); L5.pop(s.n, lt, 0, { bob: 4, s: 1.6, sway: 2 }); L5.pop(s.j, lt, .3, { bob: 2, s: .8 }); s.j.level(.26 * clamp((lt - s.k) / 1)); tk(s.j, t); s.b.set(lt, s.k - .2); });

cut(N('or 1300 rand a month', 210.6), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 960, y: 600, n: 12, cols: 12, dx: 130, dy: 100, col: GOLD, r: 46 }); const b = big(S, 'R1 300 A MONTH', { x: 960, y: 300, size: 110, color: GOLD }); const c = chip(S, 'ON R5 000 A MONTH OF PROFIT', 960, 820, '#fff', 50);
  return { mt, b, c, k: at('1300'), k2: at('5000') };
}, (s, lt) => { s.mt.set(clamp((lt - .2) / 2.4)); s.b.set(lt, s.k - .2); s.c.set(lt, s.k2 - .2); });

cut(N('his employers paye only covers', 216.5), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const p = payslip(S.sub, { x: 600, y: 560, s: .9, rows: [['PAYE A YEAR', 'R40 572'], ['SIDE HUSTLE TAX', 'R0 PAID', RED]] }); const b = big(S, 'R15 600', { x: 1380, y: 420, size: 150, color: GOLD, width: 700 }); const c = chip(S, 'HIS TO PAY', 1380, 620, '#fff', 60);
  return { p, b, c, k: at('the 15600 rand'), k2: at('is his to pay') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 3, s: .9 }); s.p.hl(lt < s.k - .2 ? 0 : 1); s.b.set(lt, s.k - .2); s.c.set(lt, s.k2); });

cut(N('and sars doesnt wait until the end', 225.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const hg = L5.hourglass(S.sub, { x: 640, y: 560, s: 1.1 }); const lg = logo(S, 'sars', { x: 1340, y: 380, w: 460, h: 180 }); const st = L5.stamp(S.ui, "DOESN'T WAIT", { x: 1340, y: 680, size: 90, col: RED, rot: -6 });
  return { hg, lg, st, k: at('doesnt wait') };
}, (s, lt, t) => { L5.pop(s.hg, lt, 0, { bob: 3, s: 1.1 }); s.hg.set(clamp(lt / 2.5)); tk(s.hg, t); s.lg.set(lt, 0); s.st.set(lt, s.k + .1); });

// ===================== CH3: the dates (navy / night) =====================
cut(N('provisional tax is paid in two parts', 228.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const yb = yearBar(S.sub, { x: 960, y: 520, marks: [{ i: 5, label: 'PART 1' }, { i: 11, label: 'PART 2' }], title: 'THE TAX YEAR' }); const c = chip(S, '+ AN OPTIONAL THIRD AFTER IT', 960, 860, '#fff', 46); cue(a, 'whoosh', .22);
  return { yb, c, k: at('two parts'), k2: at('optional third') };
}, (s, lt) => { L5.pop(s.yb, lt, 0, { bob: 2 }); s.yb.lit(clamp(lt / 1.6)); s.yb.mark(0, (lt - s.k) / .5); s.yb.mark(1, (lt - s.k - .3) / .5); s.c.set(lt, s.k2 - .2); }, { chap: 1 });

cut(N('the tax year runs from the 1st of march', 234.1), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 60 }, (S, at, a) => {
  const yb = yearBar(S.sub, { x: 960, y: 560, title: '1 MARCH → END OF FEBRUARY' }); const p = photo(S, 'cal', { x: 1640, y: 250, w: 360, h: 300, rot: 4 }); return { yb, p, k: at('1st of march'), k2: at('end of february') };
}, (s, lt) => { L5.pop(s.yb, lt, 0, { bob: 2 }); s.yb.lit(clamp((lt - s.k + .2) / (s.k2 - s.k + .6))); s.p.set(lt, .4); });

cut(N('the first payment is due by the end of august', 237.8), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const w = L5.wallCal(S.sub, { x: 640, y: 560, s: 1.0, month: 'AUGUST', day: '31', wd: 'MONDAY', col: '#0fa3a8', ring: GOLD, note: 'PAYMENT 1 · 2026' }); const b = big(S, 'HALF THE<br>YEAR\'S TAX', { x: 1360, y: 480, size: 110, color: GOLD, width: 800 });
  return { w, b, k: at('half') };
}, (s, lt, t) => { L5.pop(s.w, lt, 0, { bob: 2 }); tk(s.w, t); s.w.circle((lt - .8) / .7); s.b.set(lt, s.k - .2); });

cut(N('for kagiso that was 7800', 242.0), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const ja = L5.jar(S.sub, { x: 560, y: 900, s: .85, col: GOLD }); const jb = L5.jar(S.sub, { x: 960, y: 900, s: .85, col: GOLD }); const b = big(S, 'R7 800', { x: 1440, y: 420, size: 170, color: GOLD, width: 700 }); const c = chip(S, 'DUE 31 AUGUST', 1440, 620, '#fff', 54);
  const l1 = chip(S, 'HALF', 560, 470, '#fff', 40); const l2 = chip(S, 'HALF', 960, 470, 'rgba(255,255,255,.4)', 40); return { ja, jb, b, c, l1, l2, k: at('7800'), k2: at('31st') };
}, (s, lt, t) => { L5.pop(s.ja, lt, 0, { bob: 2, s: .85 }); L5.pop(s.jb, lt, .15, { bob: 2, s: .85 }); s.ja.level(clamp((lt - .3) / 1.4)); s.jb.level(0); tk(s.ja, t); tk(s.jb, t); s.l1.set(lt, .2); s.l2.set(lt, .3); s.b.set(lt, s.k - .2); s.c.set(lt, s.k2 - .2); });

cut(N('the second payment is due on the last business day', 247.4), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const yb = yearBar(S.sub, { x: 960, y: 520, marks: [{ i: 5, label: 'PART 1' }, { i: 11, label: 'PART 2' }] }); const c = chip(S, 'LAST BUSINESS DAY OF FEBRUARY', 960, 220, GOLD, 56);
  return { yb, c, k: at('last business day') };
}, (s, lt) => { L5.pop(s.yb, lt, 0, { bob: 2 }); s.yb.lit(1); s.yb.mark(0, 1); s.yb.mark(1, (lt - s.k + .2) / .5); s.c.set(lt, s.k); });

cut(N('in 2027 the 28th is a sunday', 251.2), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const w1 = L5.wallCal(S.sub, { x: 600, y: 560, s: .85, month: 'FEBRUARY', day: '28', wd: 'SUNDAY', col: '#5a6ad8', ring: RED }); const w2 = L5.wallCal(S.sub, { x: 1320, y: 560, s: .95, month: 'FEBRUARY', day: '26', wd: 'FRIDAY', col: RED, ring: GOLD, note: 'PAYMENT 2 · 2027' });
  const x = big(S, '✕', { x: 600, y: 600, size: 300, color: RED, width: 400 }); return { w1, w2, x, k: at('sunday'), k2: at('friday') };
}, (s, lt, t) => { L5.pop(s.w1, lt, 0, { bob: 2, s: .85 }); tk(s.w1, t); s.x.set(lt, s.k + .1); L5.pop(s.w2, lt, s.k2 - .6, { bob: 2, s: .95 }); tk(s.w2, t); s.w2.circle((lt - s.k2 - .3) / .7); });

cut(N('that payment brings him up', 257.1), 'teal', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ja = L5.jar(S.sub, { x: 560, y: 900, s: .85, col: GOLD }); const jb = L5.jar(S.sub, { x: 960, y: 900, s: .85, col: GOLD }); const b = big(S, '+ R7 800', { x: 1440, y: 380, size: 150, color: GOLD, width: 700 }); const c = chip(S, '= R15 600, THE WHOLE YEAR', 1440, 580, '#fff', 48);
  return { ja, jb, b, c, k: at('another') };
}, (s, lt, t) => { L5.pop(s.ja, lt, 0, { bob: 2, s: .85 }); L5.pop(s.jb, lt, 0, { bob: 2, s: .85 }); s.ja.level(1); s.jb.level(clamp((lt - s.k + .3) / 1.2)); tk(s.ja, t); tk(s.jb, t); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .8); });

cut(N('then theres a third voluntary topup', 262.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05, x0: -60, x1: 60 }, stars: 60 }, (S, at, a) => {
  const yb = yearBar(S.sub, { x: 960, y: 500, months: ['MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP'], tw: 80, gap: 10, marks: [{ i: 5, label: '1' }, { i: 11, label: '2' }, { i: 18, label: 'TOP-UP', col: CYAN }] });
  const c = chip(S, 'OPTIONAL · BY END OF SEPTEMBER', 960, 200, CYAN, 54); return { yb, c, k: at('topup') };
}, (s, lt) => { L5.pop(s.yb, lt, 0, { bob: 2 }); s.yb.lit(clamp(lt / 2)); s.yb.mark(0, 1); s.yb.mark(1, 1); s.yb.mark(2, (lt - s.k + .3) / .5); s.c.set(lt, s.k); });

cut(N('its for people whose income turned out higher', 266.7), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const rb = L5.rateBars(S.sub, { x: 960, y: 860, H: 560, max: 100, w: 300, gap: 260, bars: [{ label: 'GUESSED', val: 70, text: 'GUESS', col: '#7a86c8' }, { label: 'ACTUAL', val: 95, text: 'MORE', col: CYAN }] }); const c = chip(S, 'THE TOP-UP COVERS THE GAP', 960, 150, '#fff', 50);
  return { rb, c };
}, (s, lt) => { L5.pop(s.rb, lt, 0, { bob: 1 }); s.rb.set(clamp(lt / 1.6)); s.c.set(lt, .5); });

cut(N('so what about the august payment', 270.2), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 520, y: 1010, s: 1.35 }); const w = L5.wallCal(S.sub, { x: 1300, y: 520, s: .9, month: 'AUGUST', day: '31', wd: 'MONDAY', col: '#5a6ad8', ring: RED, note: 'MISSED' }); return { f, w };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'worried' }); L5.pop(s.w, lt, .2, { bob: 2, s: .9 }); tk(s.w, t); s.w.circle((lt - .6) / .6); });

cut(N('sarss guide is clear', 273.1), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const d = docImg(S, 'pen', { x: 960, y: 560, w: 1400, h: 213, rot: -1 }); const lg = logo(S, 'sars', { x: 960, y: 250, w: 420, h: 165 }); const b = big(S, '10% PENALTY', { x: 960, y: 850, size: 110, color: RED });
  return { d, lg, b, k: at('10') };
}, (s, lt) => { s.lg.set(lt, 0); s.d.set(lt, .3); s.b.set(lt, s.k - .2); });

cut(N('on 7800 rand thats 780', 277.7), 'ember', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const e1 = big(S, '10% × R7 800', { x: 960, y: 330, size: 120, color: '#fff' }); const e2 = big(S, '= R780', { x: 960, y: 540, size: 170, color: RED }); const cs = [0, 1, 2, 3].map(i => L5.coin(S.sub, { x: 760 + i * 130, y: 870, r: 46, col: RED }));
  const c = chip(S, '+ INTEREST ON TOP', 960, 730, YEL, 50); return { e1, e2, cs, c, k: at('780'), k2: at('interest on top') };
}, (s, lt) => { s.e1.set(lt, 0); s.e2.set(lt, s.k - .2); s.c.set(lt, s.k2 - .2); s.cs.forEach((c, i) => { const q = clamp((lt - s.k2 - i * .25) / .4); L5.T(c, 760 + i * 130, 870 - 30 * E.outB(q) + Math.sin(lt * 2 + i) * 6, 0, Math.max(.001, q)); }); });

cut(N('the penalty wont vanish', 283.7), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 960, y: 620, n: 6, cols: 6, dx: 190, dy: 100, col: RED, r: 60 }); const b = big(S, 'EVERY MONTH ADDS INTEREST', { x: 960, y: 300, size: 80, color: '#fff' }); const c = chip(S, 'SEP · OCT · NOV · DEC · JAN · FEB', 960, 820, '#fff', 40);
  return { mt, b, c, k: at('every month') };
}, (s, lt) => { s.mt.set(clamp((lt - s.k) / 2.4)); s.b.set(lt, s.k - .3); s.c.set(lt, .4); });

cut(N('so he pays it now', 288.3), 'mint', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 520, y: 1010, s: 1.35 }); const ph = listPhone(S.sub, { x: 1300, y: 560, s: .82, title: 'PAY NOW', col: '#108064', rows: [['MISSED AUGUST', 'R7 800'], ['PENALTY', 'R780', '#ffe2e6', RED], ['STATUS', 'PAID ✓', '#d9fbe6', '#108064']], foot: 'OUR DRAWING, NOT A SARS SCREEN' });
  const c = chip(S, "AND DON'T MISS FEBRUARY", 1300, 980, GOLD, 44); const d = docImg(S, 'pay', { x: 760, y: 210, w: 470, h: 214, rot: -2 }); return { f, ph, c, d, k: at('doesnt miss') };
}, (s, lt, t) => { s.d.set(lt, .4); s.f.set(t, { pose: 'phone', expr: 'smile' }); L5.pop(s.ph, lt, .2, { bob: 3, s: .82 }); s.c.set(lt, s.k - .3); });

cut(N('and theres one more date', 291.6), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 70 }, (S, at, a) => {
  const w = L5.wallCal(S.sub, { x: 960, y: 560, s: 1.1, month: 'JANUARY', day: '22', wd: 'FRIDAY', col: CYAN, ring: GOLD, note: 'CLOSER THAN FEBRUARY' }); return { w, k: at('closer') };
}, (s, lt, t) => { L5.pop(s.w, lt, 0, { bob: 2, s: 1.1 }); tk(s.w, t); s.w.circle((lt - s.k) / .7); });

cut(N('must file last years tax return', 297.9), 'night', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 600, w: 1500, source: 'SARS, Changes for Filing Season 2026', date: '29 June 2026', quote: 'Provisional taxpayers not auto-assessed: 13 July 2026 to 22 January 2027', hl: ['22 January 2027'] }); const lg = logo(S, 'sars', { x: 960, y: 230, w: 420, h: 165 });
  return { r, lg, k: at('22nd') };
}, (s, lt) => { s.lg.set(lt, 0); s.r.set(lt, .3, { hlAt: [s.k - .2] }); });

cut(N('that return covers march 2025', 303.2), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const yb = yearBar(S.sub, { x: 960, y: 520, col: '#7a86c8', title: 'LAST YEAR: MARCH 2025 → FEBRUARY 2026' }); const c = chip(S, 'THE 2026 TAX RETURN · FILE BY 22 JANUARY', 960, 820, GOLD, 50); const p = photo(S, 'cal', { x: 1630, y: 300, w: 330, h: 240, rot: 3 }); return { yb, c, p };
}, (s, lt) => { s.p.set(lt, .5); L5.pop(s.yb, lt, 0, { bob: 2 }); s.yb.lit(clamp(lt / 2.6)); s.c.set(lt, .8); });

cut(N('if you earned side income in that year', 308.1), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const fm = form(S.sub, { x: 700, y: 560, s: .85, title: 'TAX RETURN 2026', rows: [['SALARY (FROM YOUR EMPLOYER)', 'R'], ['SIDE INCOME (BUSINESS)', 'DECLARE IT', RED], ['BUSINESS COSTS', 'R']] }); const cm = L5.camera(S.sub, { x: 1450, y: 560, s: .7 });
  const c = chip(S, 'IT GOES ON THAT RETURN', 1450, 880, '#fff', 46); return { fm, cm, c, k: at('it goes on') };
}, (s, lt, t) => { L5.pop(s.fm, lt, 0, { bob: 3, s: .85 }); s.fm.hl(1); L5.pop(s.cm, lt, .3, { bob: 4, s: .7 }); tk(s.cm, t); s.c.set(lt, s.k - .2); });

cut(N('thats two dates in the next eight weeks', 311.9), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const w1 = L5.wallCal(S.sub, { x: 620, y: 600, s: .8, month: 'JANUARY', day: '22', wd: 'FRIDAY', col: CYAN, ring: GOLD, note: 'FILE' }); const w2 = L5.wallCal(S.sub, { x: 1300, y: 600, s: .8, month: 'FEBRUARY', day: '26', wd: 'FRIDAY', col: RED, ring: GOLD, note: 'PAY' });
  const b = big(S, '2 DATES · 8 WEEKS', { x: 960, y: 150, size: 90, color: GOLD }); return { w1, w2, b, k: at('22nd', 2) };
}, (s, lt, t) => { L5.pop(s.w1, lt, 0, { bob: 2, s: .8 }); L5.pop(s.w2, lt, .15, { bob: 2, s: .8 }); tk(s.w1, t); tk(s.w2, t); s.b.set(lt, .2); s.w1.circle((lt - s.k) / .6); });

cut(N('the 26th of february to pay', 317.0), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 70 }, (S, at, a) => {
  const w1 = L5.wallCal(S.sub, { x: 620, y: 600, s: .8, month: 'JANUARY', day: '22', wd: 'FRIDAY', col: CYAN, ring: GOLD, note: 'FILE' }); const w2 = L5.wallCal(S.sub, { x: 1300, y: 600, s: .8, month: 'FEBRUARY', day: '26', wd: 'FRIDAY', col: RED, ring: GOLD, note: 'PAY' });
  const b = big(S, '2 DATES · 8 WEEKS', { x: 960, y: 150, size: 90, color: GOLD }); return { w1, w2, b, k: at('26th') };
}, (s, lt, t) => { L5.pop(s.w1, lt, 0, { bob: 2, s: .8, dur: .01 }); L5.pop(s.w2, lt, 0, { bob: 2, s: .8, dur: .01 }); tk(s.w1, t); tk(s.w2, t); s.b.set(lt, 0); s.w1.circle(1); s.w2.circle((lt - s.k) / .6); }, { in: 'fade' });

// ===================== CH4: the traps (ember) =====================
cut(N('now the traps', 320.3), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ws = [1, 2, 3].map(i => L5.warn(S.sub, { x: 480 + (i - 1) * 480, y: 560, s: 1.0, label: String(i) })); const b = big(S, '3 TRAPS', { x: 960, y: 200, size: 110, color: YEL }); const c = chip(S, 'WHERE PEOPLE LOSE MONEY', 960, 900, '#fff', 50); cue(a, 'whoosh', .22);
  return { ws, b, c, k: at('lose money') };
}, (s, lt) => { s.ws.forEach((w, i) => L5.pop(w, lt, .2 + i * .25, { bob: 4 })); s.b.set(lt, 0); s.c.set(lt, s.k - .3); }, { chap: 1 });

cut(N('trap one guessing too low', 324.2), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const w = L5.warn(S.sub, { x: 520, y: 540, s: 1.3, label: '1' }); const b = big(S, 'GUESSING<br>TOO LOW', { x: 1340, y: 480, size: 130, color: YEL, width: 800 }); return { w, b, k: at('guessing') };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 4, s: 1.3 }); s.b.set(lt, s.k - .2); });

cut(N('each payment comes with an estimate', 327.0), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const fm = form(S.sub, { x: 760, y: 560, s: .95, rows: [['YEAR OF ASSESSMENT', '2027'], ['ESTIMATED TAXABLE INCOME', 'R ?'], ['EMPLOYEES\' TAX (PAYE)', 'R']] }); const b = big(S, 'IRP6', { x: 1500, y: 440, size: 170, color: GOLD, width: 600 }); const c = chip(S, 'YOUR ESTIMATE FOR THE YEAR', 1500, 620, '#fff', 40);
  return { fm, b, c, k: at('irp6'), k2: at('estimate') };
}, (s, lt) => { L5.pop(s.fm, lt, 0, { bob: 3, s: .95 }); s.fm.hl(lt > s.k2 ? 1 : -1); s.c.set(lt, s.k2); s.b.set(lt, s.k - .2); });

cut(N('guess far too low', 333.5), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const fm = form(S.sub, { x: 700, y: 560, s: .9, rows: [['YEAR OF ASSESSMENT', '2027'], ['ESTIMATED TAXABLE INCOME', 'R360 000'], ['EMPLOYEES\' TAX (PAYE)', 'R40 572']] }); const st = L5.stamp(S.ui, 'UP TO 20% PENALTY', { x: 1420, y: 480, size: 80, col: RED, rot: -6 });
  const c = chip(S, 'ON THE TAX GAP', 1420, 680, '#fff', 50); return { fm, st, c, k: at('20') };
}, (s, lt) => { L5.pop(s.fm, lt, 0, { bob: 3, s: .9 }); s.fm.hl(1); const q = clamp((lt - .4) / 1.4); s.fm.val(1, R(lerp(360000, 120000, E.ioC(q)))); s.st.set(lt, s.k - .2); s.c.set(lt, s.k + .4); });

cut(N('if your taxable income is under a million', 339.1), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const rb = L5.rateBars(S.sub, { x: 960, y: 880, H: 600, max: 1000, w: 300, gap: 300, bars: [{ label: 'KAGISO', val: 360, text: 'R360 000', col: GOLD }, { label: 'THE LINE', val: 1000, text: 'R1 MILLION', col: '#7a86c8' }] }); const c = chip(S, 'UNDER R1 MILLION: A KINDER TEST', 960, 150, '#fff', 50);
  return { rb, c, k: at('kinder') };
}, (s, lt) => { L5.pop(s.rb, lt, 0, { bob: 1 }); s.rb.set(clamp(lt / 1.4)); s.c.set(lt, s.k - .3); });

cut(N('youre safe if your estimate is at least 90', 343.2), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 480, y: 560, s: .9, col: GREEN, label: 'SAFE', fs: 72 }); const c1 = chip(S, 'AT LEAST 90% OF WHAT YOU EARNED', 1260, 420, '#fff', 50); const or = big(S, 'OR', { x: 1260, y: 560, size: 70, color: GOLD, width: 300 });
  const c2 = chip(S, 'AT LEAST YOUR LAST ASSESSED INCOME', 1260, 700, '#fff', 50); return { sh, c1, or, c2, k: at('90'), k2: at('or at least'), k3: at('last assessed') };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4, s: .9 }); s.c1.set(lt, s.k - .2); s.or.set(lt, s.k2); s.c2.set(lt, s.k3 - .3); });

cut(N('for kagiso 90 of 360000', 351.3), 'mint', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const e1 = big(S, '90% × R360 000', { x: 960, y: 380, size: 120, color: '#fff' }); const e2 = big(S, '= R324 000', { x: 960, y: 580, size: 160, color: GOLD }); const c = chip(S, 'HIS SAFE ESTIMATE, AT THE LEAST', 960, 800, '#fff', 46);
  return { e1, e2, c, k: at('324000') };
}, (s, lt) => { s.e1.set(lt, .1); s.e2.set(lt, s.k - .2); s.c.set(lt, s.k + .4); });

cut(N('a bill passed by the national assembly', 357.6), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const r = rec(S, { x: 1040, y: 560, w: 1300, source: 'Parliament of South Africa, media statement', date: '3 December 2026', quote: 'It also raises the provisional tax penalty threshold to R1.8 million', hl: ['R1.8 million'] }); const gv = L5.gavel(S.sub, { x: 260, y: 640, s: .8 });
  return { r, gv, k: at('18 million') };
}, (s, lt, t) => { s.r.set(lt, 0, { hlAt: [s.k - .3] }); L5.pop(s.gv, lt, .2, { bob: 2, s: .8 }); s.gv.hit && s.gv.hit(lt, .8); });

cut(N('it still needs the provinces council', 364.1), 'purple', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const c1 = chip(S, '✓ NATIONAL ASSEMBLY', 960, 300, GREEN, 60); const c2 = chip(S, '… NATIONAL COUNCIL OF PROVINCES', 960, 470, '#fff', 56); const c3 = chip(S, 'NOT LAW YET: CHECK BEFORE YOU RELY ON IT', 960, 700, YEL, 50); const fl = FLAG(S, 'za', 960, 900, 46);
  return { c1, c2, c3, fl, k: at('check before') };
}, (s, lt) => { s.c1.set(lt, 0); s.c2.set(lt, .4); s.c3.set(lt, s.k - .3); L5.pop(s.fl, lt, .2, { bob: 3 }); });

cut(N('trap two not filing at all', 368.2), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const w = L5.warn(S.sub, { x: 520, y: 540, s: 1.3, label: '2' }); const b = big(S, 'NOT FILING<br>AT ALL', { x: 1340, y: 480, size: 130, color: YEL, width: 800 }); return { w, b, k: at('not filing') };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 4, s: 1.3 }); s.b.set(lt, s.k - .2); });

cut(N('if you dont submit your final provisional return', 371.1), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const yb = yearBar(S.sub, { x: 960, y: 500, months: ['MAR', 'APR', 'MAY', 'JUN'], tw: 220, gap: 30, col: RED, title: '4 MONTHS AFTER THE YEAR ENDS' }); const b = big(S, 'ESTIMATE = R0', { x: 960, y: 820, size: 120, color: RED });
  return { yb, b, k: at('zero') };
}, (s, lt) => { L5.pop(s.yb, lt, 0, { bob: 2 }); s.yb.lit(clamp((lt - .3) / 3)); s.b.set(lt, s.k - .3); });

cut(N('and sars can raise an estimate', 378.6), 'ember', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const fm = form(S.sub, { x: 700, y: 600, s: .8, rows: [['ESTIMATED TAXABLE INCOME', 'R120 000'], ['SARS\'S ESTIMATE', 'RAISED ↑', RED]] }); const lg = logo(S, 'sars', { x: 1400, y: 420, w: 460, h: 180 }); const c = chip(S, "IF IT DOESN'T BELIEVE YOURS", 1400, 640, '#fff', 44);
  return { fm, lg, c, k: at('doesnt believe') };
}, (s, lt) => { L5.pop(s.fm, lt, 0, { bob: 3, s: .8 }); s.fm.hl(1); s.lg.set(lt, 0); s.c.set(lt, s.k - .3); });

cut(N('trap three spending the tax', 381.9), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const w = L5.warn(S.sub, { x: 520, y: 540, s: 1.3, label: '3' }); const b = big(S, 'SPENDING<br>THE TAX', { x: 1340, y: 420, size: 130, color: YEL, width: 800 }); const st = L5.stamp(S.ui, 'THE REAL ONE', { x: 1340, y: 750, size: 80, col: RED, rot: -5 });
  return { w, b, st, k: at('spending'), k2: at('the real one') };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 4, s: 1.3 }); s.b.set(lt, s.k - .2); s.st.set(lt, s.k2); });

cut(N('the 15600 rand doesnt arrive as one bill', 386.1), 'night', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ev = L5.envelope(S.sub, { x: 960, y: 760, s: 1.0, title: 'ONE BILL IN MARCH?', amount: 'R15 600', amtCol: RED }); const x = big(S, '✕', { x: 1380, y: 360, size: 260, color: RED, width: 400 }); return { ev, x, k: at('doesnt arrive') };
}, (s, lt) => { L5.pop(s.ev, lt, 0, { bob: 3 }); s.ev.open(clamp((lt - .2) / .8)); s.x.set(lt, s.k + .6); });

cut(N('it arrives as 1300 rand hidden', 390.7), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 960, y: 620, n: 12, cols: 12, dx: 130, dy: 100, col: GOLD, r: 48 }); const b = big(S, 'R1 300 HIDDEN IN EVERY MONTH', { x: 960, y: 300, size: 84, color: GOLD }); const c = chip(S, 'OF SIDE INCOME', 960, 820, '#fff', 50);
  return { mt, b, c, k: at('1300') };
}, (s, lt) => { s.mt.set(clamp((lt - .2) / 3)); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .6); });

cut(N('if you spend it february hurts', 396.1), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 520, y: 1010, s: 1.35 }); const w = L5.wallCal(S.sub, { x: 1320, y: 520, s: .85, month: 'FEBRUARY', day: '26', wd: 'FRIDAY', col: RED, ring: RED, note: 'R15 600 DUE' }); const st = L5.stamp(S.ui, 'HURTS', { x: 1320, y: 930, size: 80, col: RED, rot: -5 });
  return { f, w, st, k: at('hurts') };
}, (s, lt, t) => { s.f.set(t, { pose: 'sad', expr: 'sad' }); L5.pop(s.w, lt, .1, { bob: 2, s: .85 }); tk(s.w, t); s.w.circle((lt - .4) / .6); s.st.set(lt, s.k - .1); });

// ===================== CH5: how to fix it (mint) =====================
cut(N('so how does kagiso fix all of this', 398.9), 'mint', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 480, y: 1010, s: 1.3 }); const lp = laptop(S.sub, { x: 1250, y: 820, s: .85, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: 90, fill: SARSB }, g); L5.txt(g, 'STARTING THIS WEEK', { x: W / 2, y: 260, 'font-size': 64, fill: '#1b1533' }); L5.txt(g, 'OUR DRAWING', { x: W / 2, y: H - 30, 'font-size': 24, fill: '#8a84a8' }); return null; } });
  cue(a, 'whoosh', .22); return { f, lp };
}, (s, lt, t) => { s.f.set(t, { pose: 'point', expr: 'smile' }); L5.pop(s.lp, lt, .2, { bob: 2, s: .85 }); }, { chap: 1 });

cut(N('on sars efiling he adds provisional tax', 403.3), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const d = docImg(S, 'g02', { x: 640, y: 520, w: 760, h: 414, rot: -2 }); const lg = logo(S, 'sars', { x: 1440, y: 360, w: 460, h: 180 }); const c = chip(S, 'ADD PROVISIONAL TAX TO YOUR PROFILE, ONCE', 1300, 800, GOLD, 42);
  return { d, lg, c, k: at('adds provisional') };
}, (s, lt) => { s.d.set(lt, 0); s.lg.set(lt, .2); s.c.set(lt, s.k); });

cut(N('then he goes to returns', 408.0), 'mint', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const d = docImg(S, 'req', { x: 700, y: 560, w: 980, h: 507, rot: -1 }); const items = [['RETURNS', 'returns'], ['RETURNS ISSUED', 'returns issued'], ['PROVISIONAL TAX (IRP6)', 'provisional tax irp6']];
  const cs = items.map((w, i) => chip(S, (i + 1) + ' · ' + w[0], 1530, 330 + i * 170, [GOLD, '#fff', CYAN][i], 42)); return { d, cs, ks: items.map(w => at(w[1])) };
}, (s, lt) => { s.d.set(lt, 0); s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .15)); });

cut(N('he picks the tax year and the period', 414.4), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const lp = laptop(S.sub, { x: 960, y: 860, s: 1.0, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: 80, fill: SARSB }, g); L5.txt(g, 'PROVISIONAL TAX (IRP6)', { x: W / 2, y: 56, 'font-size': 40, fill: '#fff' });
    sv('rect', { x: 60, y: 140, width: 380, height: 80, rx: 12, fill: '#e6eaff', stroke: '#c4cbef', 'stroke-width': 3 }, g); L5.txt(g, 'TAX YEAR 2027 · PERIOD 2  ▾', { x: 250, y: 194, 'font-size': 32, fill: '#1b1533' });
    const bt = sv('rect', { x: 470, y: 140, width: 230, height: 80, rx: 12, fill: GOLD }, g); L5.txt(g, 'REQUEST RETURN', { x: 585, y: 194, 'font-size': 30, fill: '#2a1a05' }); L5.txt(g, 'OUR DRAWING, NOT A SARS SCREEN', { x: W / 2, y: H - 30, 'font-size': 24, fill: '#8a84a8' });
    return t => bt.setAttribute('opacity', (.75 + .25 * Math.sin(t * 5)).toFixed(2)); } }); const c = chip(S, 'CLICK REQUEST RETURN', 960, 150, GOLD, 56);
  return { lp, c, k: at('request return') };
}, (s, lt, t) => { L5.pop(s.lp, lt, 0, { bob: 2 }); tk(s.lp, t); s.c.set(lt, s.k - .2); });

cut(N('he fills in his estimated taxable income', 418.6), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const fm = form(S.sub, { x: 700, y: 560, s: .95, rows: [['SALARY', ''], ['SIDE-HUSTLE PROFIT', ''], ['ESTIMATED TAXABLE INCOME', '']] }); const b = big(S, 'R360 000', { x: 1480, y: 480, size: 140, color: GOLD, width: 700 });
  return { fm, b, k1: at('300000'), k2: at('60000'), k3: at('so 360000') };
}, (s, lt) => { L5.pop(s.fm, lt, 0, { bob: 3, s: .95 }); s.fm.val(0, lt > s.k1 ? 'R300 000' : ''); s.fm.val(1, lt > s.k2 ? 'R60 000' : ''); s.fm.val(2, lt > s.k3 ? 'R360 000' : ''); s.fm.hl(lt > s.k3 ? 2 : lt > s.k2 ? 1 : 0); s.b.set(lt, s.k3); });

cut(N('he adds the paye his employer', 428.5), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const fm = form(S.sub, { x: 700, y: 560, s: .95, rows: [['ESTIMATED TAXABLE INCOME', 'R360 000'], ['EMPLOYEES\' TAX (PAYE)', ''], ['TAX FOR THE YEAR', '']] }); const p = payslip(S.sub, { x: 1480, y: 560, s: .6, rows: [['PAYE A YEAR', 'R40 572']] });
  return { fm, p, k: at('took off') };
}, (s, lt) => { L5.pop(s.fm, lt, 0, { bob: 3, s: .95 }); s.fm.val(1, lt > s.k - .4 ? 'R40 572' : ''); s.fm.hl(1); L5.pop(s.p, lt, .2, { bob: 3, s: .6 }); s.p.hl(0); });

cut(N('efiling works out the tax for the year', 432.6), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const fm = form(S.sub, { x: 700, y: 560, s: .95, rows: [['TAX FOR THE YEAR', ''], ['LESS PAYE', '- R40 572'], ['STILL OWES', '', RED]] }); const b = big(S, 'R15 600', { x: 1480, y: 480, size: 150, color: RED, width: 700 }); const c = chip(S, 'STILL OWED', 1480, 660, '#fff', 54);
  return { fm, b, c, k: at('still owes') };
}, (s, lt) => { L5.pop(s.fm, lt, 0, { bob: 3, s: .95 }); s.fm.val(0, R(lerp(0, 56172, E.ioC(clamp((lt - .3) / 1.2))))); s.fm.val(2, lt > s.k - .2 ? 'R15 600' : ''); s.fm.hl(lt > s.k - .2 ? 2 : 0); s.b.set(lt, s.k); s.c.set(lt, s.k + .2); });

cut(N('then he pays', 436.8), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const d = docImg(S, 'pay', { x: 700, y: 540, w: 960, h: 438, rot: 1 }); const c = chip(S, 'PAYMENTS → PROVISIONAL TAX PAYMENT', 1300, 900, GOLD, 44); return { d, c, k: at('under payments') };
}, (s, lt) => { s.d.set(lt, 0); s.c.set(lt, s.k - .2); });

cut(N('he creates a provisional tax payment', 439.4), 'mint', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ph = listPhone(S.sub, { x: 700, y: 560, s: .85, title: 'PAYMENT', col: '#108064', rows: [['TYPE', 'PROVISIONAL TAX'], ['PERIOD', '2027 · 2'], ['AMOUNT', 'R15 600', '#fff1c4'], ['FROM', 'MY BANK']], foot: 'OUR DRAWING, NOT A SARS SCREEN' });
  const f = kagiso(S.sub, { x: 1380, y: 1010, s: 1.25 }); return { ph, f, k: at('from his bank') };
}, (s, lt, t) => { L5.pop(s.ph, lt, 0, { bob: 3, s: .85 }); s.f.set(t, { pose: lt > s.k ? 'cheer' : 'point', expr: 'smile', flip: true }); });

cut(N('do that before the 26th of february', 443.3), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const w = L5.wallCal(S.sub, { x: 700, y: 560, s: 1.0, month: 'FEBRUARY', day: '26', wd: 'FRIDAY', col: '#108064', ring: GREEN, note: 'PAYMENT 2' }); const st = L5.stamp(S.ui, 'PART TWO DONE', { x: 1400, y: 520, size: 90, col: GREEN, rot: -6 });
  return { w, st, k: at('part two') };
}, (s, lt, t) => { L5.pop(s.w, lt, 0, { bob: 2 }); tk(s.w, t); s.w.circle((lt - .4) / .6); s.st.set(lt, s.k); });

cut(N('and so this never happens again one habit', 447.5), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const cm = L5.camera(S.sub, { x: 560, y: 560, s: .85 }); const j = L5.jar(S.sub, { x: 1360, y: 900, s: .85, col: GOLD }); const b = big(S, 'ONE HABIT', { x: 1360, y: 300, size: 140, color: GOLD, width: 800 }); return { cm, j, b, k: at('one habit') };
}, (s, lt, t) => { L5.pop(s.cm, lt, 0, { bob: 4, s: .85 }); tk(s.cm, t); L5.pop(s.j, lt, .2, { bob: 2, s: .85 }); s.j.level(.2); tk(s.j, t); s.b.set(lt, s.k - .2); });

cut(N('every time a client pays him', 450.9), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const ph = listPhone(S.sub, { x: 620, y: 560, s: .82, title: 'MY BANK', col: '#9c1a72', rows: [['CLIENT PAID', '+ R4 000', '#d9fbe6', '#108064'], ['TO TAX POT (26%)', '- R1 040', '#fff1c4'], ['SPENDABLE', 'R2 960']], foot: 'OUR DRAWING' });
  const lk = L5.link(S.sub, 860, 500, 1250, 700, { col: GOLD, bend: -120 }); const j = L5.jar(S.sub, { x: 1400, y: 940, s: .8, col: GOLD }); const c = chip(S, 'TAX POT · A SEPARATE ACCOUNT', 1400, 200, GOLD, 44); const p = photo(S, 'tap', { x: 1420, y: 460, w: 400, h: 250, rot: 2 });
  return { ph, lk, j, c, p, k: at('26') };
}, (s, lt, t) => { s.p.set(lt, .2); L5.pop(s.ph, lt, 0, { bob: 3, s: .82 }); s.lk.set(t, clamp((lt - s.k + .3) / .4)); L5.pop(s.j, lt, .3, { bob: 2, s: .8 }); s.j.level(.2 + .3 * clamp((lt - s.k) / 2)); tk(s.j, t); s.c.set(lt, s.k); });

cut(N('on a 4000 rand wedding', 457.0), 'magenta', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const p = photo(S, 'rings3', { x: 560, y: 500, w: 680, h: 460, rot: -2 }); const e1 = big(S, 'R4 000 × 26%', { x: 1400, y: 380, size: 110, color: '#fff', width: 900 }); const e2 = big(S, '= R1 040', { x: 1400, y: 580, size: 150, color: GOLD, width: 900 });
  return { p, e1, e2, k: at('1040') };
}, (s, lt) => { s.p.set(lt, 0); s.e1.set(lt, .2); s.e2.set(lt, s.k - .2); });

cut(N('in august and february the money is already there', 460.9), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 760, y: 920, s: 1.0, col: GOLD }); const tp = L5.tap(S.sub, { x: 760, y: 230, s: .7 }); const c1 = chip(S, 'AUGUST ✓', 1400, 380, GREEN, 56); const c2 = chip(S, 'FEBRUARY ✓', 1400, 540, GREEN, 56); const c3 = chip(S, 'EARNING INTEREST', 1400, 720, GOLD, 50);
  return { j, tp, c1, c2, c3, k: at('earning interest') };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.4 + .5 * clamp(lt / 4)); tk(s.j, t); tk(s.tp, t, 2); s.c1.set(lt, .2); s.c2.set(lt, .6); s.c3.set(lt, s.k - .3); });

cut(N('your own number is different', 466.1), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const st = stairs(S); const c = chip(S, 'YOUR OWN NUMBER: FIND YOUR STEP', 960, 180, GOLD, 56); return { st, c };
}, (s, lt, t) => { s.st.set(clamp(lt / 1.2)); tk(s.st, t); s.c.set(lt, .1); });

cut(N('if your salary sits in the 18', 467.8), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06, x0: 120, x1: 180 }, stars: 50 }, (S, at, a) => {
  const st = stairs(S); const b = big(S, '18c OF EVERY R1', { x: 960, y: 230, size: 96, color: GOLD }); return { st, b, k: at('18 cents') };
}, (s, lt, t) => { s.st.hl(0); tk(s.st, t); s.b.set(lt, s.k - .2); });

cut(N('higher up its 31 36 or more', 472.5), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06, x0: -100, x1: -160 }, stars: 50 }, (S, at, a) => {
  const st = stairs(S); const b = big(S, '31c · 36c · OR MORE', { x: 960, y: 230, size: 96, color: GOLD }); return { st, b, k1: at('31'), k2: at('36') };
}, (s, lt, t) => { s.st.hl(lt > s.k2 - .1 ? 3 : 2); tk(s.st, t); s.b.set(lt, s.k1 - .2); });

cut(N('find your step first', 475.9), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const st = stairs(S); const f = kagiso(S.sub, { x: 0, y: 0, s: .55 }); const sp = L5.stamp(S.ui, 'FIND YOUR STEP FIRST', { x: 1320, y: 230, size: 64, col: GOLD, rot: -4 }); return { st, f, sp };
}, (s, lt, t) => { tk(s.st, t); s.st.hl(1); const q = clamp(lt / 1.6); s.f.set(t, { pose: 'cheer', expr: 'smile', walk: lt * 6, x: lerp(300, 820, q), y: 840 - (q > .5 ? 26 * 13 : 18 * 13) }); s.sp.set(lt, .2); });

// ===================== CH6: recap (magenta) =====================
cut(N('lets recap', 478.0), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const c = chip(S, 'RECAP', 960, 160, GOLD, 64); const b = big(S, 'YOUR NORMAL INCOME TAX,<br>PAID EARLY', { x: 960, y: 450, size: 96, color: '#fff' }); const c2 = chip(S, 'ON INCOME YOUR EMPLOYER DOESN\'T TAX', 960, 760, '#fff', 48); cue(a, 'whoosh', .22);
  return { c, b, c2, k: at('provisional tax is'), k2: at('on income') };
}, (s, lt) => { s.c.set(lt, 0); s.b.set(lt, s.k); s.c2.set(lt, s.k2 - .2); }, { chap: 1 });

cut(N('work out your profit find your bracket multiply', 485.3), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const items = [['1 · PROFIT', 'work out'], ['2 · BRACKET', 'find your bracket'], ['3 · MULTIPLY', 'multiply']]; const cs = items.map((w, i) => chip(S, w[0], 420 + i * 540, 540, [GREEN, CYAN, GOLD][i], 64));
  const ar = [0, 1].map(i => big(S, '→', { x: 690 + i * 540, y: 540, size: 90, color: '#fff', width: 200 })); return { cs, ar, ks: items.map(w => at(w[1])) };
}, (s, lt) => { s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .2)); s.ar.forEach((e, i) => e.set(lt, s.ks[i + 1] - .3)); });

cut(N('pay half by the end of august', 488.6), 'magenta', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const yb = yearBar(S.sub, { x: 960, y: 500, marks: [{ i: 5, label: 'HALF' }, { i: 11, label: 'THE REST' }], col: '#d6347e' }); return { yb, k: at('half'), k2: at('the rest') };
}, (s, lt) => { L5.pop(s.yb, lt, 0, { bob: 2 }); s.yb.lit(1); s.yb.mark(0, (lt - s.k) / .5); s.yb.mark(1, (lt - s.k2) / .5); });

cut(N('and file last years return by the 22nd', 492.5), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 70 }, (S, at, a) => {
  const w = L5.wallCal(S.sub, { x: 960, y: 560, s: 1.05, month: 'JANUARY', day: '22', wd: 'FRIDAY', col: CYAN, ring: GOLD, note: 'FILE LAST YEAR\'S RETURN' }); return { w, k: at('22nd') };
}, (s, lt, t) => { L5.pop(s.w, lt, 0, { bob: 2, s: 1.05 }); tk(s.w, t); s.w.circle((lt - s.k) / .6); });

cut(N('for kagiso thats 15600', 496.3), 'magenta', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 460, y: 1010, s: 1.3 }); const b1 = big(S, 'R15 600 TAX', { x: 1300, y: 320, size: 100, color: GOLD, width: 900 }); const b2 = big(S, 'ON R60 000 PROFIT', { x: 1300, y: 470, size: 70, color: '#fff', width: 900 });
  const b3 = big(S, 'R780 LOST TO A MISSED DATE', { x: 1300, y: 680, size: 64, color: RED, width: 900 }); return { f, b1, b2, b3, k: at('60000'), k2: at('780') };
}, (s, lt, t) => { s.f.set(t, { pose: 'present', expr: 'smile' }); s.b1.set(lt, 0); s.b2.set(lt, s.k - .2); s.b3.set(lt, s.k2 - .2); });

cut(N('and a habit that means he never loses it again', 503.9), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const cm = L5.camera(S.sub, { x: 600, y: 520, s: .7 }); const j = L5.jar(S.sub, { x: 1300, y: 900, s: .9, col: GOLD }); const c = chip(S, '26% TO THE TAX POT, EVERY TIME', 1300, 300, GOLD, 48); return { cm, j, c };
}, (s, lt, t) => { L5.pop(s.cm, lt, 0, { bob: 4, s: .7 }); tk(s.cm, t); s.cm.flash((lt - .5) / .4); L5.pop(s.j, lt, .2, { bob: 2, s: .9 }); s.j.level(clamp(lt / 3.5)); tk(s.j, t); s.c.set(lt, .3); });

cut(N('this is general information', 507.8), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const b = big(S, 'GENERAL INFORMATION,<br>NOT FINANCIAL ADVICE', { x: 960, y: 360, size: 90, color: '#fff' }); const co = L5.coin(S.sub, { x: 960, y: 820, r: 130, label: 'R' }); return { b, co };
}, (s, lt) => { s.b.set(lt, .1); L5.T(s.co, 960, 820 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.2))); });

cut(N('if your situation is complicated', 511.2), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const pr = person(S.sub, 6, '#3fe6c8', { x: 640, y: 1010, s: 1.3, build: 'broad', badge: GOLD, glasses: true }); const dc = L5.doc(S.sub, { x: 0, y: 0, s: .35, title: 'TAX' }); pr.hold(1, dc);
  const c = chip(S, 'A REGISTERED TAX PRACTITIONER', 1300, 420, GOLD, 50); const c2 = chip(S, 'CAN CHECK YOUR NUMBERS', 1300, 580, '#fff', 50); const p = photo(S, 'papers', { x: 1300, y: 830, w: 460, h: 270, rot: -2 }); return { pr, c, c2, p, k: at('can check') };
}, (s, lt, t) => { s.p.set(lt, .3); s.pr.set(t, { pose: 'present', expr: 'smile' }); s.c.set(lt, .4); s.c2.set(lt, s.k - .2); });

cut(N('where should that 26 sit', 516.2), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 760, y: 900, s: 1.0, col: GOLD }); const q = qmark(S.sub, { x: 1200, y: 360, s: 1.0 }); const c = chip(S, 'WHERE SHOULD THE 26% SIT?', 1300, 640, '#fff', 50); return { j, q, c };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.6); tk(s.j, t); L5.pop(s.q, lt, .3, { bob: 6, sway: 4 }); s.c.set(lt, .5); });

cut(N('our guide to savings accounts', 519.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 420, y: 900, s: .75, col: GOLD }); const pl = L5.pool(S.sub, { x: 960, y: 860, s: .7 }); const lb = L5.lockbox(S.sub, { x: 1500, y: 760, s: .7, col: BLUE, label: 'FIXED' });
  const cs = ['SAVINGS', 'MONEY MARKET', 'FIXED DEPOSIT'].map((w, i) => L5.tag(S.ui, w, { x: 420 + i * 540, y: 300, size: 46, bg: [GOLD, CYAN, '#fff'][i] })); const b = big(S, 'NEXT: WHERE YOUR CASH EARNS MOST', { x: 960, y: 160, size: 60, color: '#fff' });
  return { j, pl, lb, cs, b };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2, s: .75 }); s.j.level(.6); tk(s.j, t); L5.pop(s.pl, lt, .2, { bob: 1, s: .7 }); tk(s.pl, t); s.pl.fill && s.pl.fill(.7); L5.pop(s.lb, lt, .4, { bob: 2, s: .7 }); s.lb.lock(1); s.lb.months(1); tk(s.lb, t); s.cs.forEach((c, i) => c.set(lt, .3 + i * .3)); s.b.set(lt, .1); });

cut(N('if this helped subscribe', 525.6), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const ph = L5.phone(S.sub, { x: 640, y: 560, s: .9, w: 420, h: 760, glow: GOLD, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#1b1533' }, g); sv('path', { d: `M${W / 2 - 60},${H / 2 - 80} L${W / 2 + 80},${H / 2} L${W / 2 - 60},${H / 2 + 80}Z`, fill: '#fff' }, g); return null; } });
  const co = L5.coin(S.sub, { x: 1360, y: 420, r: 150, label: '0' }); const b = big(S, 'MONEY FROM ZERO', { x: 1360, y: 680, size: 90, color: GOLD, width: 900 }); const c = chip(S, 'SUBSCRIBE', 1360, 840, RED, 56); return { ph, co, b, c };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); L5.T(s.co, 1360, 420 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.4))); s.b.set(lt, .2); s.c.set(lt, .5); });

cut(N('new shorts every day', 528.6), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 70 }, (S, at, a) => {
  const ph = L5.phone(S.sub, { x: 700, y: 560, s: .85, w: 420, h: 760, glow: PINK, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#2a1a4a' }, g); for (let i = 0; i < 3; i++) sv('rect', { x: 30, y: 60 + i * 230, width: W - 60, height: 200, rx: 20, fill: [PINK, CYAN, GOLD][i], opacity: .85 }, g); return null; } });
  const c1 = chip(S, 'NEW SHORTS EVERY DAY', 1360, 400, PINK, 50); const c2 = chip(S, 'A FULL GUIDE EVERY WEEK', 1360, 560, GOLD, 50); return { ph, c1, c2, k: at('and a full guide') };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.c1.set(lt, .1); s.c2.set(lt, s.k - .1); });


// ---------- splits added after the first still check (no shot over ~6.5 s) ----------
cut(N('the two dates that matter', 49.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const w1 = L5.wallCal(S.sub, { x: 560, y: 600, s: .75, month: 'JANUARY', day: '22', wd: 'FRIDAY', col: CYAN, ring: GOLD }); const w2 = L5.wallCal(S.sub, { x: 1060, y: 600, s: .75, month: 'FEBRUARY', day: '26', wd: 'FRIDAY', col: RED, ring: GOLD });
  const sh = L5.shield(S.sub, { x: 1540, y: 560, s: .7, col: GREEN, label: 'NO', fs: 72 }); const c = chip(S, '2 DATES IN 8 WEEKS', 810, 180, CYAN, 56); const c2 = chip(S, 'NO PENALTIES', 1540, 880, GREEN, 50);
  return { w1, w2, sh, c, c2, k: at('avoid the penalties') };
}, (s, lt, t) => { L5.pop(s.w1, lt, 0, { bob: 2, s: .75 }); L5.pop(s.w2, lt, .15, { bob: 2, s: .75 }); tk(s.w1, t); tk(s.w2, t); s.w1.circle((lt - .5) / .6); s.w2.circle((lt - .9) / .6); s.c.set(lt, 0); L5.pop(s.sh, lt, s.k - .3, { bob: 3, s: .7 }); s.c2.set(lt, s.k - .1); });

cut(N('and youre under sixtyfive', 101.4), 'mint', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = person(S.sub, 3, '#ff5fa2', { x: 620, y: 1010, s: 1.3, female: true, hair: 'bun' }); const b = big(S, 'UNDER 65', { x: 1340, y: 420, size: 150, color: GOLD, width: 800 }); const c = chip(S, 'INTEREST UNDER R23 800 A YEAR: NOT COUNTED', 1340, 620, '#fff', 40);
  return { f, b, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'wave', expr: 'smile' }); s.b.set(lt, .1); s.c.set(lt, .4); });

cut(N('30000 rand a year or less', 111.0), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const hs = L5.house(S.sub, { x: 560, y: 880, s: .9, col: ORANGE }); const b = big(S, 'R30 000 A YEAR<br>OR LESS', { x: 1340, y: 400, size: 100, color: GOLD, width: 900 }); const c3 = chip(S, 'LEFT OUT', 1340, 680, GREEN, 64);
  return { hs, b, c3, k3: at('left out') };
}, (s, lt, t) => { L5.pop(s.hs, lt, 0, { bob: 2, s: .9 }); s.b.set(lt, .1); s.c3.set(lt, s.k3 - .2); });

cut(N('a new lens data petrol', 136.0), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'lens', { x: 560, y: 440, w: 640, h: 420, rot: -2 }); const items = [['NEW LENS', 'lens'], ['DATA', 'data'], ['PETROL', 'petrol'], ['EDITING SOFTWARE', 'editing software']];
  const cs = items.map((w, i) => chip(S, w[0], 1380, 300 + i * 150, '#fff', 52)); const c = chip(S, 'BUSINESS COSTS: - R20 000', 560, 800, RED, 46); return { p, cs, c, ks: items.map(w => at(w[1])) };
}, (s, lt) => { s.p.set(lt, 0); s.c.set(lt, .3); s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .15)); });

cut(N('is taxed at 18', 158.6), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const cs = coinSplit(S.sub, { x: 760, y: 540, s: 1.25, keep: '82c', tax: '18c' }); const b = big(S, '18c OF EVERY R1', { x: 1440, y: 460, size: 100, color: GOLD, width: 800 }); const c = chip(S, 'IN THE FIRST STEP', 1440, 640, '#fff', 50);
  return { cs, b, c };
}, (s, lt) => { L5.pop(s.cs, lt, 0, { bob: 3, s: 1.25 }); s.cs.split((lt - .3) / .8); s.b.set(lt, .4); s.c.set(lt, .8); });

cut(N('is 15600 rand', 184.6), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const st = stairs(S); const b = big(S, '+ R60 000 → <span style="color:' + GOLD + '">R15 600 TAX</span>', { x: 960, y: 220, size: 84, color: '#fff' }); return { st, b };
}, (s, lt, t) => { s.st.fill(300000, 60000, clamp(.5 + lt / 1.6)); s.st.hl(1); tk(s.st, t); s.b.set(lt, .1); });

cut(N('tax on salary plus profit', 195.2), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const rb = L5.rateBars(S.sub, { x: 960, y: 860, H: 560, max: 60, w: 300, gap: 260, bars: [{ label: 'SALARY ONLY', val: 40.572, text: 'R40 572', col: CYAN }, { label: 'SALARY + PROFIT', val: 56.172, text: 'R56 172', col: GOLD }] });
  const c = chip(S, 'SALARY R300 000 + PROFIT R60 000 = R360 000', 960, 150, '#fff', 44); return { rb, c, k2: at('56172') };
}, (s, lt) => { L5.pop(s.rb, lt, 0, { bob: 1, dur: .01 }); s.rb.set(.5 + .5 * clamp((lt - s.k2 + .5) / .8)); s.c.set(lt, .1); }, { in: 'fade' });

cut(N('the 15600 rand is his to pay', 222.1), 'magenta', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 600, y: 1010, s: 1.35 }); const co = L5.coin(S.sub, { x: 0, y: 0, r: 50 }); f.hold(1, co); const b = big(S, 'R15 600', { x: 1340, y: 420, size: 160, color: GOLD, width: 800 }); const c = chip(S, 'HIS TO PAY', 1340, 620, '#fff', 60);
  return { f, co, b, c, k: at('his to pay') };
}, (s, lt, t) => { s.f.set(t, { pose: 'give', expr: 'worried' }); s.b.set(lt, 0); s.c.set(lt, s.k - .2); });

cut(N('provisional taxpayers who werent autoassessed', 294.9), 'night', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const lp = laptop(S.sub, { x: 1250, y: 800, s: .8, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: 90, fill: SARSB }, g); L5.txt(g, 'TAX RETURN 2026', { x: W / 2, y: 64, 'font-size': 48, fill: '#fff' }); L5.txt(g, 'DUE 22 JANUARY 2027', { x: W / 2, y: 260, 'font-size': 60, fill: RED }); L5.txt(g, 'OUR DRAWING', { x: W / 2, y: H - 30, 'font-size': 24, fill: '#8a84a8' }); return null; } });
  const f = kagiso(S.sub, { x: 480, y: 1010, s: 1.3 }); const c = chip(S, 'NOT AUTO-ASSESSED? FILE IT YOURSELF', 960, 170, CYAN, 50); return { lp, f, c };
}, (s, lt, t) => { L5.pop(s.lp, lt, 0, { bob: 2, s: .8 }); s.f.set(t, { pose: 'point', expr: 'smile' }); s.c.set(lt, .2); });

cut(N('or at least the taxable income sars last assessed', 346.6), 'mint', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const dc = L5.doc(S.sub, { x: 620, y: 560, s: 1.3, title: 'ASSESSMENT', col: '#f4f1ff' }); const lg = logo(S, 'sars', { x: 1360, y: 380, w: 460, h: 180 }); const c = chip(S, 'YOUR LAST ASSESSED TAXABLE INCOME', 1360, 620, '#fff', 44);
  const n = small(S, 'OUR DRAWING OF A NOTICE', 620, 900); return { dc, lg, c, n, k: at('sars last') };
}, (s, lt) => { L5.pop(s.dc, lt, 0, { bob: 3, s: 1.3, sway: 1 }); s.lg.set(lt, s.k - .3); s.c.set(lt, .5); s.n.set(lt, .3); });

cut(N('sars treats your estimate as zero', 375.6), 'ember', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const fm = form(S.sub, { x: 640, y: 560, s: .85, rows: [['ESTIMATED TAXABLE INCOME', 'R0', RED]] , h: 420 }); const b = big(S, 'R0', { x: 1400, y: 460, size: 260, color: RED, width: 600 }); const lg = logo(S, 'sars', { x: 1400, y: 760, w: 380, h: 150 });
  return { fm, b, lg, k: at('zero') };
}, (s, lt) => { L5.pop(s.fm, lt, 0, { bob: 3, s: .85 }); s.fm.hl(0); s.b.set(lt, s.k - .2); s.lg.set(lt, 0); });

cut(N('300000 rand of salary plus', 422.1), 'navy', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const f = kagiso(S.sub, { x: 420, y: 1010, s: 1.2 }); const lp = laptop(S.sub, { x: 1200, y: 820, s: .85, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: 90, fill: SARSB }, g); L5.txt(g, 'ESTIMATED TAXABLE INCOME', { x: W / 2, y: 62, 'font-size': 40, fill: '#fff' });
    const tv = L5.txt(g, '', { x: W / 2, y: 280, 'font-size': 110, fill: '#1b1533' }); L5.txt(g, 'OUR DRAWING, NOT A SARS SCREEN', { x: W / 2, y: H - 30, 'font-size': 24, fill: '#8a84a8' }); g._tv = tv; return null; } });
  const tv = lp.querySelector('text:nth-of-type(2)'); return { f, lp, k1: at('300000'), k2: at('60000'), k3: at('so 360000') };
}, (s, lt, t) => { s.f.set(t, { pose: 'point', expr: 'smile' }); L5.pop(s.lp, lt, 0, { bob: 2, s: .85 }); const tx = s.lp.querySelectorAll('text'); const v = tx[1]; if (v) v.textContent = lt > s.k3 ? 'R360 000' : lt > s.k2 ? 'R300 000 + R60 000' : 'R300 000'; if (v) v.setAttribute('font-size', lt > s.k2 && lt < s.k3 ? 72 : 110); });

cut(N('on income your employer doesnt tax', 482.6), 'magenta', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const p = payslip(S.sub, { x: 560, y: 560, s: .75, rows: [['SALARY', 'TAXED ✓', '#108064']] }); const cm = L5.camera(S.sub, { x: 1360, y: 520, s: .75 }); const c1 = chip(S, 'PAYE', 560, 920, '#fff', 50); const c2 = chip(S, 'PROVISIONAL TAX', 1360, 920, GOLD, 50);
  return { p, cm, c1, c2 };
}, (s, lt, t) => { L5.pop(s.p, lt, 0, { bob: 3, s: .75 }); L5.pop(s.cm, lt, .2, { bob: 4, s: .75 }); tk(s.cm, t); s.c1.set(lt, .3); s.c2.set(lt, .6); });

cut(N('780 rand already lost', 500.6), 'ember', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const w = L5.wallCal(S.sub, { x: 620, y: 560, s: .95, month: 'AUGUST', day: '31', wd: 'MONDAY', col: '#5a6ad8', ring: RED, note: 'MISSED' }); const b = big(S, 'R780 LOST', { x: 1360, y: 460, size: 130, color: RED, width: 800 }); const c = chip(S, 'TO ONE MISSED DATE', 1360, 640, '#fff', 50);
  return { w, b, c };
}, (s, lt, t) => { L5.pop(s.w, lt, 0, { bob: 2, s: .95 }); tk(s.w, t); s.w.circle((lt - .3) / .6); s.b.set(lt, .2); s.c.set(lt, .5); });

cut(N('and a full guide like this', 531.6), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 960, y: 440, r: 170, label: '0' }); const b = big(S, 'A FULL GUIDE EVERY WEEK', { x: 960, y: 740, size: 86, color: GOLD }); const c = chip(S, 'SUBSCRIBE', 960, 880, RED, 56); return { co, b, c };
}, (s, lt) => { L5.T(s.co, 960, 440 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.4))); s.b.set(lt, 0); s.c.set(lt, .3); });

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
const T_END_A = N('this is general information', 507.8);
const T_MINE = N('your own number is different', 466.1);
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 56 || (t > T_MINE && t < T_END_A)) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
const CH = ['first provisional tax is not', 'step one tax is', 'provisional tax is paid in two', 'now the traps', 'so how does kagiso', 'lets recap'].map((p, i) => N(p, [56.9, 125.6, 228.5, 320.3, 398.9, 478.0][i]));
window.META = { music: { style: 'doc', drop: N('lets start from zero', 54.8), end: END, breaks: [[CH[1], CH[1] + 1.4], [CH[2], CH[2] + 1.6], [CH[3], CH[3] + 1.6], [CH[4], CH[4] + 1.4]] } };
