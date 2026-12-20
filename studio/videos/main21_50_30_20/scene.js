/* Money From Zero main21: the 50/30/20 budget in rand (how-to, Look v5 bright flat 2D). One cut() per shot, timed with N(phrase, near).
   Worked example: Palesa (an illustration, not a real person), R15,000 take-home pay (calc.py). No real people drawn (the book's authors are
   empty chairs with nameplates), no real banknotes (stylised notes and coins only), generic taxis, meters, shops, banks and phones (no brand drawn).
   Real logos (identify only, on clean cards while the voice names the body): SARS (Rodney's Drive), Stats SA (from its own P0141 release),
   PMBEJD (pmbejd.org.za), DebtBusters (debtbusters.co.za). Real photos: Unsplash licence, credited on the card and in the description.
   Source receipts: EWN 10 Dec 2026, MONEY/CNN 1 Aug 2005, SARS tax tables (2027 year), SARS UIF page, PMBEJD Nov 2026 (taxi + electricity),
   Stats SA CPI Nov 2026, IOL 11 Nov 2026 (DebtBusters Q3 2026), SARS tax-free investments page.
   New in engine/look5.js for this video: taxi, meter, splitter (the moving budget diagram), fence, book. */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv, el } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main21_50_30_20/';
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
const NEED = '#47e3ff', WANT = '#ff5fa2', FUT = '#f7be33'; // the three jars, same colours all video
const CUTS = [];
function cut(a, pal, so, build, upd, opts = {}) { CUTS.push({ a, pal, so, build, upd, opts }); }
const chip = (S, text, x, y, bg, size = 60) => L5.tag(S.ui, text, { x, y, size, bg });
const small = (S, text, x, y) => L5.tag(S.ui, text, { x, y, size: 28, bg: 'rgba(255,255,255,.88)' });
const big = (S, html, o) => L5.big(S.ui, html, o);
const FLAG = (S, code, x, y, r = 40) => { const g = L5.grp(S.sub, x, y, 1); C.flag(g, S.sub.defs, code, { r }); return g; };
const LOGO = { sars: [IMG + 'logo_sars.png', 560, 230], statssa: [IMG + 'logo_statssa.png', 620, 290], pmbejd: [IMG + 'logo_pmbejd.png', 720, 260], debt: [IMG + 'logo_debtbusters.png', 560, 310] };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k][0], Object.assign({ w: LOGO[k][1], h: LOGO[k][2], bg: '#ffffff' }, o));
const PH = {
  cal: ['ph_cal.jpg', 'Photo: Maddi Bazzocco / Unsplash'], houses: ['ph_houses.jpg', 'Homes in Gauteng. Photo: Zakhele Soldat / Unsplash'], carts: ['ph_carts.jpg', 'Photo: ERIC ZHU / Unsplash'],
  aisle: ['ph_aisle.jpg', 'Photo: Spencer Plouzek / Unsplash'], tap: ['ph_tap.jpg', 'Photo: SumUp / Unsplash'], phone: ['ph_phone.jpg', 'Photo: Gilles Lambert / Unsplash'],
  cbd: ['ph_cbd.jpg', 'Johannesburg. Photo: Jacques Nel / Unsplash'], jhb: ['ph_jhb.jpg', 'Johannesburg. Photo: Simon Hurry / Unsplash'], pen: ['ph_pen.jpg', 'Photo: Ashraf Ali / Unsplash'],
  lock: ['ph_lock.jpg', 'Photo: Oxa Roxa / Unsplash'], road: ['ph_road.jpg', 'Near Franschhoek. Photo: Devon Janse van Rensburg / Unsplash'], store: ['ph_store.jpg', 'A supermarket (not in SA). Photo: Annie Vo / Unsplash'], hwy: ['ph_hwy.jpg', 'Johannesburg. Photo: Tembinkosi Sikupela / Unsplash'] };
const photo = (S, k, o = {}) => L5.photo(S.ui, IMG + PH[k][0], Object.assign({ credit: PH[k][1] }, o));
const rec = (S, o) => L5.receipt(S.ui, o);
// ---------- people ----------
const palesa = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#6b4429', shirt: '#ff5fa2', pants: '#22305e', female: true, hairC: '#140c08', seed: 5 }, o));
const daughter = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#7a4c2e', shirt: '#47e3ff', pants: '#3a1f5a', female: true, hairC: '#140c08', seed: 11 }, o));
const person = (L, seed, shirt, o = {}) => L5.figure(L, Object.assign({ seed, shirt, pants: ['#22305e', '#3a1f5a', '#1f4f5a'][seed % 3] }, o));
// ---------- helpers ----------
function cal(L, { x = 960, y = 540, s = 1, top = 'JANUARY', bigT = '31', sub = 'PAYDAY', col = '#e0245e' } = {}) {
  const g = L5.grp(L, x, y, s); sv('rect', { x: -230 + 14, y: -260 + 20, width: 460, height: 520, rx: 40, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -230, y: -260, width: 460, height: 520, rx: 40, fill: '#fff8ec' }, g); sv('rect', { x: -230, y: -260, width: 460, height: 130, rx: 40, fill: col }, g); sv('rect', { x: -230, y: -170, width: 460, height: 40, fill: col }, g);
  L5.txt(g, top, { x: 0, y: -180, 'font-size': 56, fill: '#fff', 'letter-spacing': 3 }); g.big = L5.txt(g, bigT, { x: 0, y: 130, 'font-size': 230, fill: '#1b1533' }); L5.txt(g, sub, { x: 0, y: 215, 'font-size': 44, fill: '#7a6bb0', 'letter-spacing': 4 });
  [-120, 120].forEach(dx => sv('rect', { x: dx - 16, y: -290, width: 32, height: 70, rx: 16, fill: '#c9cbe8' }, g));
  const ring = sv('circle', { cx: 0, cy: 60, r: 150, fill: 'none', stroke: RED, 'stroke-width': 14, opacity: 0 }, g); ring.style.strokeDasharray = 950; g.circle = q => { ring.setAttribute('opacity', q > 0 ? 1 : 0); ring.style.strokeDashoffset = 950 * (1 - clamp(q)); }; return g;
}
function clip(L, { x = 960, y = 560, s = 1, items = ['ONE', 'TWO', 'THREE'], col = '#3a4fd0' } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); sv('rect', { x: -330 + 16, y: -400 + 22, width: 660, height: 800, rx: 40, fill: '#000', opacity: .28 }, g);
  sv('rect', { x: -330, y: -400, width: 660, height: 800, rx: 40, fill: L5.fill(d, '#c98a4a') }, g); sv('rect', { x: -290, y: -350, width: 580, height: 720, rx: 24, fill: '#fffdf6' }, g);
  sv('rect', { x: -110, y: -430, width: 220, height: 80, rx: 22, fill: L5.fill(d, '#9aa6c8') }, g);
  const sp = items.length > 3 ? 160 : 200, y0 = items.length > 3 ? -240 : -220; g.ticks = items.map((t, i) => { const yy = y0 + i * sp; sv('rect', { x: -240, y: yy - 50, width: 100, height: 100, rx: 20, fill: 'none', stroke: col, 'stroke-width': 10 }, g);
    L5.txt(g, t, { x: -110, y: yy + 22, 'font-size': 52, fill: '#1b1533', 'text-anchor': 'start' });
    const tk = sv('path', { d: `M-225,${yy} L-195,${yy + 32} L-140,${yy - 34}`, fill: 'none', stroke: GREEN, 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); tk.style.strokeDasharray = 140; tk.style.strokeDashoffset = 140; return tk; });
  g.tick = (i, q) => { g.ticks[i].style.strokeDashoffset = 140 * (1 - clamp(q)); }; return g;
}
/** a phone with a banking-app list screen: rows [[label, value, col]] */
function app(L, { x = 960, y = 560, s = 1, title = 'MY ACCOUNT', rows = [], big: bigT = '', col = TEAL, w = 420, h = 700 } = {}) {
  return L5.phone(L, { x, y, s, w, h, glow: col, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#f6f8ff' }, g); sv('rect', { x: 0, y: 0, width: W, height: 120, fill: col }, g);
    L5.txt(g, title, { x: W / 2, y: 78, 'font-size': 36, fill: '#08243a' }); if (bigT) L5.txt(g, bigT, { x: W / 2, y: 220, 'font-size': 76, fill: '#1b1533' });
    const y0 = bigT ? 310 : 190; const rr = rows.map((r, i) => { const yy = y0 + i * 96; const bg = sv('rect', { x: 18, y: yy - 54, width: W - 36, height: 80, rx: 16, fill: '#e9ecff' }, g);
      L5.txt(g, r[0], { x: 36, y: yy, 'font-size': 31, fill: '#3a3550', 'text-anchor': 'start' }); L5.txt(g, r[1], { x: W - 36, y: yy, 'font-size': 33, fill: r[2] || '#1b1533', 'text-anchor': 'end' }); return bg; });
    return t => rr.forEach((b, i) => b.setAttribute('fill', Math.floor(t * 1.2) % Math.max(1, rr.length) === i ? '#d6dcff' : '#e9ecff')); } });
}
function stack(L, { x = 960, y = 900, n = 10, r = 56, col = GOLD, label = 'R' } = {}) { const g = L5.grp(L, x, y, 1); const cs = []; for (let i = 0; i < n; i++) cs.push(L5.coin(L, { parent: g, x: 0, y: -i * r * .42, r, col, label })); g.show = q => cs.forEach((c, i) => c.setAttribute('opacity', i < q * n ? 1 : 0)); return g; }
function seesaw(L, { x = 960, y = 860, s = 1, w = 1200, col = ORANGE } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 20, 300, 26, .35);
  sv('path', { d: 'M-120,0 L0,-200 L120,0Z', fill: L5.fill(d, '#c9cbe8') }, g); const beam = sv('g', { transform: 'translate(0,-210)' }, g);
  sv('rect', { x: -w / 2, y: -24, width: w, height: 48, rx: 24, fill: L5.fill(d, col) }, beam);
  g.left = sv('g', { transform: `translate(${-w / 2 + 150},-30)` }, beam); g.right = sv('g', { transform: `translate(${w / 2 - 150},-30)` }, beam);
  g.tilt = k => beam.setAttribute('transform', `translate(0,-210) rotate(${(k * 9).toFixed(2)})`); return g;
}
function door(L, { x = 960, y = 900, s = 1, col = '#5a24a8', label = '1', glow = YEL } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 0, 200, 22, .35);
  sv('rect', { x: -170, y: -560, width: 340, height: 560, rx: 26, fill: L5.fill(d, '#e9e4ff') }, g); const lightR = sv('rect', { x: -140, y: -530, width: 280, height: 530, rx: 14, fill: L5.orbFill(d, glow, .9) }, g);
  g.inside = sv('g', { transform: 'translate(0,-250)' }, g);
  const leaf = sv('g', {}, g); sv('rect', { x: -140, y: -530, width: 280, height: 530, rx: 14, fill: L5.fill(d, col) }, leaf); sv('circle', { cx: 100, cy: -260, r: 16, fill: GOLD }, leaf);
  L5.txt(leaf, label, { x: 0, y: -330, 'font-size': 150, fill: '#fff' });
  g.open = q => { leaf.setAttribute('transform', `translate(-140,0) scale(${(1 - .85 * E.ioC(clamp(q))).toFixed(3)},1) translate(140,0)`); lightR.setAttribute('opacity', .4 + .6 * clamp(q)); }; g.open(0); return g;
}
/** a numbered step coin */
const num = (S, n, x = 300, y = 300, r = 110) => L5.coin(S.sub, { x, y, r, label: String(n) });
/** a simple generic takeaway box */
function takeaway(L, { x = 960, y = 700, s = 1, col = '#fff3d6' } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 10, 150, 20, .35);
  sv('path', { d: 'M-130,0 L-160,-220 L160,-220 L130,0Z', fill: L5.fill(d, col) }, g); sv('path', { d: 'M-160,-220 L-120,-290 L0,-250 L120,-290 L160,-220Z', fill: L5.fill(d, '#e8d6b0') }, g);
  sv('path', { d: 'M-70,-250 Q0,-360 70,-250', stroke: '#9aa6c8', 'stroke-width': 12, fill: 'none' }, g); sv('rect', { x: -60, y: -150, width: 120, height: 60, rx: 14, fill: ORANGE }, g); return g; }
/** a generic hot-water geyser (cylinder) */
function geyser(L, { x = 960, y = 700, s = 1 } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 10, 220, 24, .35);
  sv('rect', { x: -260, y: -260, width: 520, height: 240, rx: 120, fill: L5.fill(d, '#e9e4ff') }, g); sv('rect', { x: -260, y: -200, width: 520, height: 14, fill: '#c9cbe8' }, g);
  sv('rect', { x: 120, y: -330, width: 30, height: 80, rx: 10, fill: '#9aa6c8' }, g); const drip = sv('circle', { cx: 0, cy: 0, r: 14, fill: CYAN }, g); g.tick = t => { const u = (t * 1.3) % 1; drip.setAttribute('cy', (-10 + u * 160).toFixed(1)); drip.setAttribute('opacity', (1 - u).toFixed(2)); }; return g; }
/** a generic school shoe */
function shoe(L, { x = 960, y = 700, s = 1, col = '#1b1533' } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 6, 190, 20, .35);
  sv('path', { d: 'M-190,0 L-190,-120 Q-190,-150 -150,-150 L-40,-150 Q0,-90 90,-80 Q190,-70 200,-20 L200,0Z', fill: L5.fill(d, col) }, g); sv('rect', { x: -200, y: -16, width: 410, height: 22, rx: 10, fill: '#3a3f6a' }, g);
  sv('path', { d: 'M-80,-130 L-10,-100 M-60,-148 L10,-118', stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round' }, g); return g; }
/** string of party lights (going out) */
function lights(L, { x = 960, y = 200, w = 1400 } = {}) { const g = L5.grp(L, x, y, 1); sv('path', { d: `M${-w / 2},0 Q0,140 ${w / 2},0`, stroke: '#2a2f55', 'stroke-width': 6, fill: 'none' }, g);
  const bs = []; for (let i = 0; i < 14; i++) { const u = i / 13; const bx = -w / 2 + u * w, by = 4 * 140 * u * (1 - u) * .5 * 2; bs.push(sv('circle', { cx: bx, cy: by + 18, r: 20, fill: [PINK, YEL, CYAN, GREEN][i % 4] }, g)); }
  g.tick = t => bs.forEach((b, i) => b.setAttribute('opacity', (.45 + .55 * (Math.sin(t * 4 + i) > 0 ? 1 : .2)).toFixed(2))); return g; }
/** a small sprouting plant (the habit stays alive): g.grow(q) */
function plant(L, { x = 960, y = 900, s = 1 } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); sv('path', { d: 'M-90,0 L-110,-120 L110,-120 L90,0Z', fill: L5.fill(d, ORANGE) }, g);
  const st = sv('g', {}, g); sv('rect', { x: -8, y: -330, width: 16, height: 220, rx: 8, fill: '#2fd27f' }, st); sv('ellipse', { cx: -60, cy: -250, rx: 70, ry: 34, fill: L5.fill(d, '#3fe68a'), transform: 'rotate(-25 -60 -250)' }, st);
  sv('ellipse', { cx: 60, cy: -300, rx: 70, ry: 34, fill: L5.fill(d, '#3fe68a'), transform: 'rotate(25 60 -300)' }, st);
  g.grow = q => st.setAttribute('transform', `translate(0,-120) scale(${Math.max(.001, E.outB(clamp(q))).toFixed(3)}) translate(0,120)`); g.grow(1); return g; }
/** a payslip (doc with labelled rows) */
function payslip(L, { x = 960, y = 540, s = 1, rows = [], total = '', col = BLUE } = {}) {
  return L5.statement(L, { x, y, s, title: 'PAYSLIP', col, rows }); }
/** a three-step ladder of icons (emergency fund, debt, saving) */
const STD = { pay: 'R15 000' };
const jarSet = (S, x, y, s, label, val, col, pct) => { const j = L5.jar(S.sub, { x, y, s, col }); const c = chip(S, label, x, y + 70 * s + 30, col, 46); const v = big(S, val, { x, y: y - 470 * s, size: 96, color: col }); return { j, c, v, pct }; };
// =====================================================================================================
// COLD OPEN (sunset): the answer in the first sentence, Palesa, 49 days, 65%
// =====================================================================================================
cut(0, 'sunset', { ground: 'city', cam: { z0: 1.12, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = app(S.sub, { x: 620, y: 560, s: 1.05, title: 'MY ACCOUNT', big: 'R15 000', rows: [['SALARY IN', '+R15 000', '#1a9a5a'], ['TAKE-HOME', 'R15 000']] });
  const b = big(S, '50/30/20', { x: 1330, y: 420, size: 200, color: GOLD }); const c = chip(S, 'THE BUDGET RULE', 1330, 620, '#fff', 56);
  const cs = [0, 1, 2, 3, 4].map(i => L5.coin(S.sub, { x: [120, 230, 1640, 1760, 1850][i], y: -100, r: 44 })); return { ph, b, c, cs, k: at('fiftythirtytwenty') };
}, (s, lt, t) => { L5.pop(s.ph, lt, 0, { bob: 4 }); s.ph.tick(t); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .4); s.cs.forEach((c, i) => L5.T(c, [120, 230, 1640, 1760, 1850][i], -100 + ((lt * 380 + i * 170) % 1200), lt * 90 + i * 30, 1)); });

cut(N('7500 rand for needs', 5.4), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 90, s: .9, pay: 'R15 000', parts: [{ pct: 50, label: 'NEEDS', val: 'R7 500', col: NEED }, { pct: 30, label: 'WANTS', val: 'R4 500', col: WANT }, { pct: 20, label: 'SAVE / DEBT', val: 'R3 000', col: FUT }] });
  sp.vals.forEach(v => v.setAttribute('opacity', 0)); return { sp, k1: at('7500'), k2: at('4500') };
}, (s, lt, t) => { L5.pop(s.sp, lt, 0, { bob: 2 }); s.sp.flow(t, 1); s.sp.fill(clamp(lt / 3)); s.sp.vals[0].setAttribute('opacity', clamp((lt - s.k1 + .2) / .3)); s.sp.vals[1].setAttribute('opacity', clamp((lt - s.k2 + .2) / .3)); s.sp.vals[2].setAttribute('opacity', 0); });

cut(N('and 3000 rand to save', 10.6), 'sunset', { ground: 'city', cam: { z0: 1.25, z1: 1.32, x0: 260, x1: 300, y0: -10, y1: 10 } }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 90, s: .9, pay: 'R15 000', parts: [{ pct: 50, label: 'NEEDS', val: 'R7 500', col: NEED }, { pct: 30, label: 'WANTS', val: 'R4 500', col: WANT }, { pct: 20, label: 'SAVE / DEBT', val: 'R3 000', col: FUT }] });
  return { sp, k: at('3000') };
}, (s, lt, t) => { s.sp.flow(t, 1); s.sp.fill(1); s.sp.vals[2].setAttribute('opacity', clamp((lt - s.k + .2) / .3)); });

cut(N('thats the whole rule', 13.9), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cs = [['50%', NEED], ['30%', WANT], ['20%', FUT]].map((c, i) => L5.coin(S.sub, { x: 520 + i * 440, y: 520, r: 170, col: c[1], label: c[0] })); const b = big(S, 'THREE NUMBERS', { x: 960, y: 860, size: 110, color: '#fff' });
  return { cs, b, k: at('three') };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, i * .18, { bob: 6, sway: 3 })); s.b.set(lt, s.k - .2); });

cut(N('but this january', 16.5), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'cal', { x: 760, y: 520, w: 760, h: 560, rot: -2 }); const st = L5.stamp(S.ui, 'THE CATCH', { x: 1420, y: 520, size: 110, col: GOLD, rot: -7, bg: 'rgba(20,10,40,.5)' }); cue(a + at('catch'), 'stamp', .18);
  return { p, st, k: at('catch') };
}, (s, lt) => { s.p.set(lt, 0); s.st.set(lt, s.k - .1); });

cut(N('meet palesa', 19.1), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.1, x0: -30, x1: 30 }, stars: 30 }, (S, at, a) => {
  const f = palesa(S.sub, { x: 860, y: 1000, s: 1.45 }); const d = daughter(S.sub, { x: 1160, y: 1000, s: .95 }); const t = chip(S, 'PALESA', 860, 170, GOLD, 64); const t2 = small(S, 'AN ILLUSTRATION', 860, 250); cue(a + .2, 'pop', .16);
  return { f, d, t, t2 };
}, (s, lt, t) => { s.f.set(t, { pose: lt > .2 && lt < 1.2 ? 'wave' : 'stand', expr: 'smile' }); s.d.set(t + 1, { pose: lt > .5 ? 'wave' : 'stand', expr: 'smile' }); s.t.set(lt, .1); s.t2.set(lt, .3); });

cut(N('she works in pietermaritzburg', 20.5), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 20 }, (S, at, a) => {
  const h = L5.house(S.sub, { x: 1500, y: 900, s: .8 }); const f = palesa(S.sub, { x: 600, y: 1000, s: 1.15 }); const d = daughter(S.sub, { x: 760, y: 1000, s: .75 });
  const c = chip(S, 'PIETERMARITZBURG', 760, 180, '#fff', 56); const fl = FLAG(S, 'za', 1080, 180, 34); const c2 = chip(S, 'DAUGHTER, 7', 760, 520, CYAN, 40); return { h, f, d, c, fl, c2, k: at('daughter') };
}, (s, lt, t) => { L5.pop(s.h, lt, 0, { bob: 1 }); s.f.set(t, { walk: t * 6, x: 520 + lt * 40, expr: 'smile' }); s.d.set(t, { walk: t * 7, x: 690 + lt * 40, expr: 'smile' }); s.c.set(lt, .1); L5.pop(s.fl, lt, .3, { bob: 3 }); s.c2.set(lt, s.k - .2); });

cut(N('her december salary came early', 24.0), 'sunset', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = cal(S.sub, { x: 620, y: 560, s: 1.0, top: 'DECEMBER', bigT: '13', sub: 'PAYDAY', col: '#2fa04f' });
  const r = rec(S, { x: 1300, y: 560, w: 880, source: 'EWN', date: '10 Dec 2026', quote: 'some employers get paid as early as 13 December', hl: ['as early as 13 December'], rot: 1.5 });
  return { c, r, k: at('thirteenth') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); s.c.circle((lt - s.k + .3) / .6); s.r.set(lt, .5, { hlAt: [s.k - .1] }); });

cut(N('her next payday is', 27.4), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const c = cal(S.sub, { x: 960, y: 560, s: 1.1, top: 'JANUARY', bigT: '31', sub: 'NEXT PAYDAY', col: '#e0245e' }); const f = palesa(S.sub, { x: 1500, y: 1000, s: 1.0 }); return { c, f, k: at('thirtyfirst') };
}, (s, lt, t) => { L5.pop(s.c, lt, 0, { bob: 3 }); s.c.circle((lt - s.k) / .6); s.f.set(t, { pose: 'think', expr: 'o' }); });

cut(N('thats fortynine days', 30.6), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const m = L5.monthTrack(S.sub, { x: 760, y: 560, n: 49, cols: 7, dx: 96, dy: 96, col: GOLD, lastCol: GREEN, r: 32 }); const b = big(S, '49 DAYS', { x: 1500, y: 450, size: 150, color: GOLD }); const c = chip(S, 'ON ONE SALARY', 1500, 620, '#fff', 50);
  const hg = L5.hourglass(S.sub, { x: 1500, y: 900, s: .45 }); return { m, b, c, hg };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.set(clamp(lt / 2.4)); s.m.last(clamp((lt - 2.4) / .4)); s.b.set(lt, .1); s.c.set(lt, .6); L5.pop(s.hg, lt, .3, { bob: 3 }); s.hg.set(clamp(lt / 3)); s.hg.tick(t); });

cut(N('when she adds up what', 33.5), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const f = palesa(S.sub, { x: 420, y: 1000, s: 1.15 }); const items = [['RENT', 'rent', ORANGE], ['TAXIS', 'taxis', YEL], ['ELECTRICITY', 'electricity', CYAN], ['FOOD', 'food', GREEN]];
  const ts = items.map((it, i) => L5.priceTag(S.sub, { x: 860 + (i % 2) * 560, y: 330 + Math.floor(i / 2) * 360, s: 1.0, text: it[0], col: it[2] })); return { f, ts, ks: items.map(it => at(it[1])) };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'o' }); s.ts.forEach((p, i) => { L5.pop(p, lt, s.ks[i] - .15, { bob: 4, sway: 4 }); p.tick(t + i); }); });

cut(N('it isnt fifty percent', 38.6), 'ember', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 960, s: 1.45, col: NEED }); const ln = sv('rect', { x: 380, y: 680, width: 520, height: 10, rx: 5, fill: '#fff' }, S.sub.svg); const l1 = chip(S, '50% LINE', 1010, 685, '#fff', 36);
  const b1 = big(S, '<s>50%</s>', { x: 1420, y: 380, size: 150, color: '#c9cbe8' }); const b2 = big(S, '65%', { x: 1420, y: 640, size: 240, color: RED }); const c = chip(S, 'OF HER PAY ON NEEDS', 1420, 860, '#fff', 44);
  return { j, l1, b1, b2, c, k: at('sixtyfive') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / (s.k + .3)) * .85); s.l1.set(lt, .3); s.b1.set(lt, .2); s.b2.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('so does the rule still', 43.1), 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 }, stars: 50 }, (S, at, a) => {
  const f = palesa(S.sub, { x: 700, y: 1000, s: 1.3 }); const b = big(S, '?', { x: 1300, y: 460, size: 360, color: GOLD }); const sp = L5.coin(S.sub, { x: 1300, y: 820, r: 90, label: '50' }); return { f, b, sp };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'o' }); s.b.set(lt, .1); L5.pop(s.sp, lt, .3, { bob: 6, sway: 8 }); });

cut(N('or is it just advice', 45.4), 'purple', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const gl = L5.globe(S.sub, { x: 760, y: 560, r: 300 }); const bk = L5.book(S.sub, { x: 1380, y: 560, s: .8, title: 'ADVICE', sub: 'FROM ELSEWHERE', col: '#3a4fd0' }); return { gl, bk };
}, (s, lt, t) => { L5.pop(s.gl, lt, 0, { bob: 3 }); if (s.gl.tick) s.gl.tick(t); L5.pop(s.bk, lt, .3, { bob: 5, sway: 3 }); s.bk.tick(t); });

cut(N('by the end of this video', 47.9), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cl = clip(S.sub, { x: 1240, y: 560, s: .92, items: ['YOUR 3 NUMBERS', 'NEEDS OVER 50%?', 'WHERE THE 20% GOES', '4 STEPS'] }); const f = palesa(S.sub, { x: 520, y: 1000, s: 1.15 });
  return { cl, f, ks: [at('your own three'), at('what to do when'), at('where the twenty'), at('four steps')] };
}, (s, lt, t) => { L5.pop(s.cl, lt, 0, { bob: 3 }); s.ks.forEach((k, i) => s.cl.tick(i, (lt - k) / .4)); s.f.set(t, { pose: 'point', expr: 'smile' }); });

cut(N('before january runs you over', 59.1), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 20 }, (S, at, a) => {
  const c = cal(S.sub, { x: 1500, y: 520, s: .7, top: 'JANUARY', bigT: '1', sub: 'HERE IT COMES', col: '#e0245e' }); const tx = L5.taxi(S.sub, { x: 600, y: 960, s: .95 }); return { c, tx };
}, (s, lt, t) => { L5.pop(s.c, lt, 0, { bob: 4, sway: 3 }); s.tx.tick(t, 1.4); L5.T(s.tx, -300 + lt * 700, 960, 0, .95); });

cut(N('lets start from zero', 61.6), 'navy', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 470, r: 190, label: '0' }); const b = big(S, 'LET’S START FROM ZERO', { x: 960, y: 820, size: 110, color: GOLD }); cue(a + .2, 'chime', .2); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 470 + Math.sin(lt * 2) * 10, 0, 1, .6 + .4 * Math.cos(lt * 3)); s.b.set(lt, .1); }, { in: 'iris', chap: true });

// =====================================================================================================
// CH1 THE RULE (navy / purple): the book, take-home pay, the three parts, the test, other salaries
// =====================================================================================================
cut(N('the fiftythirtytwenty rule comes from', 63.3), 'purple', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const bk = L5.book(S.sub, { x: 760, y: 560, s: 1.05, title: 'ALL YOUR WORTH', sub: 'A MONEY BOOK', year: '2005', col: '#3a4fd0' }); const c = chip(S, 'A 2005 AMERICAN BOOK', 1400, 420, '#fff', 50); const fl = FLAG(S, 'us', 1400, 560, 46);
  const t2 = small(S, 'TITLE AS NAMED IN MONEY MAGAZINE, AUG 2005 (NOT THE REAL COVER)', 960, 1010); return { bk, c, fl, t2, k: at('book') };
}, (s, lt, t) => { L5.pop(s.bk, lt, 0, { bob: 4, sway: 2 }); s.bk.tick(t); s.c.set(lt, s.k - .3); L5.pop(s.fl, lt, s.k - .1, { bob: 3 }); s.t2.set(lt, .5); });

cut(N('by elizabeth warren', 68.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const c1 = L5.chair(S.sub, { x: 620, y: 900, s: .95, col: '#5a3ad0', name: 'ELIZABETH WARREN' }); const c2 = L5.chair(S.sub, { x: 1300, y: 900, s: .95, col: '#c04ae0', name: 'AMELIA WARREN TYAGI' });
  const c = chip(S, 'THE AUTHORS: MOTHER AND DAUGHTER', 960, 180, GOLD, 48); return { c1, c2, c, k: at('amelia') };
}, (s, lt) => { L5.pop(s.c1, lt, 0, { bob: 2 }); L5.pop(s.c2, lt, s.k - .3, { bob: 2 }); s.c.set(lt, .3); });

cut(N('the idea is simple', 72.4), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const L = S.sub; const g = L5.grp(L, 960, 560, 1); const parts = [[50, NEED, 'NEEDS'], [30, WANT, 'WANTS'], [20, FUT, 'FUTURE']]; let acc = 0;
  const segs = parts.map(p => { const sg = sv('g', {}, g); const a0 = acc / 100 * Math.PI * 2, a1 = (acc + p[0]) / 100 * Math.PI * 2; acc += p[0]; const r = 300; const P = q => [Math.sin(q) * r, -Math.cos(q) * r];
    sv('path', { d: `M0,0 L${P(a0)[0]},${P(a0)[1]} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${P(a1)[0]},${P(a1)[1]}Z`, fill: L5.fill(L.defs, p[1]) }, sg); const m = (a0 + a1) / 2; L5.txt(sg, p[2], { x: Math.sin(m) * 180, y: -Math.cos(m) * 180 + 16, 'font-size': 48, fill: '#1b1533' }); sg.m = m; return sg; });
  const b = big(S, 'SPLIT INTO 3', { x: 960, y: 160, size: 100, color: '#fff' }); return { g, segs, b, k: at('split') };
}, (s, lt) => { L5.pop(s.g, lt, 0, { bob: 2 }); const q = E.ioC(clamp((lt - s.k) / .8)); s.segs.forEach(sg => sg.setAttribute('transform', `translate(${(Math.sin(sg.m) * 70 * q).toFixed(1)},${(-Math.cos(sg.m) * 70 * q).toFixed(1)})`)); s.b.set(lt, s.k - .2); });

cut(N('takehome pay is the key word', 76.8), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const k = L5.keys(S.sub, { x: 560, y: 560, s: 1.6, col: GOLD }); const b = big(S, 'TAKE-HOME PAY', { x: 1260, y: 480, size: 130, color: '#fff' }); const c = chip(S, 'THE KEY WORD', 1260, 650, GOLD, 50); return { k, b, c };
}, (s, lt, t) => { L5.pop(s.k, lt, 0, { bob: 5, sway: 3 }); s.k.tick(t); s.b.set(lt, .1); s.c.set(lt, .5); });

cut(N('its not the salary on', 78.9), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 760, y: 560, s: 1.3, title: 'CONTRACT', lines: 8, accentC: '#5a3ad0' }); const b = big(S, 'SALARY R16 700', { x: 760, y: 560, size: 70, color: '#1b1533', glow: '#ffffff' });
  const x1 = sv('path', { d: 'M480,560 L1040,560', stroke: RED, 'stroke-width': 16, 'stroke-linecap': 'round', fill: 'none' }, S.sub.svg); x1.style.strokeDasharray = 600; const c = chip(S, 'NOT THIS NUMBER', 1440, 560, RED, 50);
  return { d, b, x1, c, k: at('contract') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 3 }); s.b.set(lt, .2); s.x1.style.strokeDashoffset = 600 * (1 - clamp((lt - s.k) / .5)); s.c.set(lt, s.k); });

cut(N('its what actually lands', 81.0), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const ph = app(S.sub, { x: 760, y: 560, s: 1.05, title: 'MY ACCOUNT', big: 'R15 000', rows: [['SALARY PAID IN', '+R15 000', '#1a9a5a']] }); const cs = [0, 1, 2].map(i => L5.coin(S.sub, { x: 960, y: -100, r: 50 })); const p = photo(S, 'phone', { x: 1440, y: 520, w: 520, h: 560, rot: 2 });
  return { ph, cs, p };
}, (s, lt, t) => { s.p.set(lt, .2); L5.pop(s.ph, lt, 0, { bob: 4 }); s.ph.tick(t); s.cs.forEach((c, i) => { const u = clamp((lt - .3 - i * .35) / .8); L5.T(c, 300 + i * 90, -100 + E.inC(u) * 900, 0, u >= 1 ? .001 : 1); }); });

cut(N('palesas salary is about', 83.4), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = palesa(S.sub, { x: 480, y: 1000, s: 1.2 }); const ps = payslip(S.sub, { x: 1240, y: 560, s: .95, rows: [{ label: 'SALARY', amt: 'R16 685' }] }); ps.total('GROSS ≈ R16 700');
  return { f, ps };
}, (s, lt, t) => { s.f.set(t, { pose: 'hold', expr: 'smile' }); L5.pop(s.ps, lt, .1, { bob: 3 }); });

cut(N('sars takes paye', 87.5), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'sars', { x: 620, y: 420, from: 'left' }); const ps = payslip(S.sub, { x: 1360, y: 560, s: .9, rows: [{ label: 'SALARY', amt: 'R16 685' }, { label: 'PAYE (TAX)', amt: '-R1 518', fee: true }] });
  const c = chip(S, 'PAYE = TAX TAKEN FROM YOUR PAY', 620, 720, '#fff', 42); return { lg, ps, c, k: at('paye') };
}, (s, lt) => { s.lg.set(lt, 0); L5.pop(s.ps, lt, .2, { bob: 3 }); s.ps.hl(clamp((lt - s.k) / .6)); s.c.set(lt, s.k + .3); });

cut(N('on this years tax tables', 91.4), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 1140, y: 500, w: 1180, source: 'SARS · rates of tax, 2027 tax year', date: '1 Mar 2026 – 28 Feb 2027', quote: 'Not exceeding R245 100: 18% of taxable income · Primary rebate R17 820', hl: ['18% of taxable income', 'R17 820'] });
  const pt = L5.priceTag(S.sub, { x: 300, y: 500, s: 1.1, text: '-R1 518', col: RED, tc: '#fff' }); const c = small(S, 'R16 685 × 12 × 18% − R17 820 = R21 060 A YEAR = R1 518 A MONTH', 1140, 900);
  return { r, pt, c, k: at('1518') };
}, (s, lt, t) => { s.r.set(lt, 0); L5.pop(s.pt, lt, s.k - .2, { bob: 4, sway: 4 }); s.pt.tick(t); s.c.set(lt, s.k); });

cut(N('then theres uif', 96.2), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const r = rec(S, { x: 1120, y: 480, w: 1150, source: 'SARS · Unemployment Insurance Fund', date: 'updated 19 Aug 2026', quote: 'The amount of the contribution due by an employee, must be 1% of the remuneration…', hl: ['1% of the remuneration'] });
  const pt = L5.priceTag(S.sub, { x: 300, y: 520, s: 1.1, text: '-R167', col: RED, tc: '#fff' }); const sh = L5.shield(S.sub, { x: 300, y: 870, s: .35, label: 'UIF', fs: 90 }); return { r, pt, sh, k: at('167') };
}, (s, lt, t) => { s.r.set(lt, 0); L5.pop(s.pt, lt, s.k - .2, { bob: 4, sway: 4 }); s.pt.tick(t); L5.pop(s.sh, lt, .3, { bob: 3 }); });

cut(N('whats left is 15000', 101.8), 'mint', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ps = payslip(S.sub, { x: 760, y: 560, s: 1.0, col: '#1a9a5a', rows: [{ label: 'SALARY', amt: 'R16 685' }, { label: 'PAYE', amt: '-R1 518', fee: true }, { label: 'UIF', amt: '-R167', fee: true }] });
  const b = big(S, 'R15 000', { x: 1420, y: 480, size: 170, color: GOLD }); const c = chip(S, 'TAKE-HOME PAY', 1420, 640, '#fff', 54); return { ps, b, c, k: at('15000') };
}, (s, lt) => { L5.pop(s.ps, lt, 0, { bob: 3 }); s.ps.hl(1); s.ps.total(lt > s.k ? 'TAKE-HOME R15 000' : ''); s.b.set(lt, s.k - .1); s.c.set(lt, s.k + .4); });

cut(N('thats the number we split', 104.5), 'navy', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 90, s: .9, pay: 'R15 000', parts: [{ pct: 50, label: 'NEEDS', val: '', col: NEED }, { pct: 30, label: 'WANTS', val: '', col: WANT }, { pct: 20, label: 'FUTURE', val: '', col: FUT }] }); return { sp };
}, (s, lt, t) => { L5.pop(s.sp, lt, 0, { bob: 2 }); s.sp.flow(t, clamp(lt / 1.2)); s.sp.fill(0); });

cut(N('fifty percent 7500', 106.2), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 960, s: 1.5, col: NEED }); const b = big(S, '50%', { x: 1340, y: 360, size: 200, color: NEED }); const v = big(S, 'R7 500', { x: 1340, y: 580, size: 140, color: '#fff' }); const c = chip(S, 'NEEDS', 1340, 760, NEED, 64);
  return { j, b, v, c, k: at('7500') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / 2) * .5); s.b.set(lt, .1); s.v.set(lt, s.k - .2); s.c.set(lt, s.k + .5); });

cut(N('a need is something where', 110.2), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = palesa(S.sub, { x: 700, y: 1000, s: 1.3 }); const w = L5.warn(S.sub, { x: 1340, y: 520, s: 1.3, label: '!' }); const c = chip(S, 'STOP PAYING = TROUBLE THIS MONTH', 1340, 820, '#fff', 44); return { f, w, c, k: at('something bad') };
}, (s, lt, t) => { s.f.set(t, { pose: lt > s.k ? 'shock' : 'think', expr: lt > s.k ? 'o' : 'smile' }); L5.pop(s.w, lt, s.k - .3, { bob: 4, sway: 4 }); s.c.set(lt, s.k); });

cut(N('rent', 115.4), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.05 } }, (S, at, a) => {
  const h = L5.house(S.sub, { x: 380, y: 900, s: .75 }); const tx = L5.taxi(S.sub, { x: 1000, y: 920, s: .62 }); const m = L5.meter(S.sub, { x: 1580, y: 620, s: .62, units: '350.0' });
  const cs = [chip(S, 'RENT', 380, 300, '#fff', 50), chip(S, 'GETTING TO WORK', 1000, 520, '#fff', 50), chip(S, 'ELECTRICITY', 1580, 230, '#fff', 50)]; return { h, tx, m, cs, ks: [0, at('getting to work'), at('electricity')] };
}, (s, lt, t) => { L5.pop(s.h, lt, s.ks[0], { bob: 1 }); L5.pop(s.tx, lt, s.ks[1] - .2, { bob: 1 }); s.tx.tick(t, .3); L5.pop(s.m, lt, s.ks[2] - .2, { bob: 3 }); s.m.tick(t); s.cs.forEach((c, i) => c.set(lt, s.ks[i])); });

cut(N('basic food', 118.3), 'teal', { ground: 'city', cam: { z0: 1.05, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'store', { x: 600, y: 330, w: 560, h: 330, rot: -2 }); const b = L5.basket(S.sub, { x: 600, y: 900, s: 1.0 }); const d = L5.statement(S.sub, { x: 1320, y: 560, s: .8, title: 'STORE CARD', col: '#c04ae0', rows: [{ label: 'BALANCE', amt: 'R6 200' }, { label: 'MINIMUM DUE', amt: 'R450', fee: true }] });
  const c1 = chip(S, 'BASIC FOOD', 600, 560, '#fff', 50); const c2 = chip(S, 'MINIMUM DEBT PAYMENTS', 1320, 140, '#fff', 46); return { p, b, d, c1, c2, k: at('minimum') };
}, (s, lt) => { s.p.set(lt, 0); L5.pop(s.b, lt, 0, { bob: 2 }); L5.pop(s.d, lt, s.k - .3, { bob: 3 }); s.d.hl(clamp((lt - s.k) / .5)); s.c1.set(lt, .1); s.c2.set(lt, s.k); });

cut(N('thirty percent 4500', 121.6), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 960, s: 1.5, col: WANT }); const b = big(S, '30%', { x: 1340, y: 360, size: 200, color: WANT }); const v = big(S, 'R4 500', { x: 1340, y: 580, size: 140, color: '#fff' }); const c = chip(S, 'WANTS', 1340, 760, WANT, 64);
  return { j, b, v, c, k: at('4500') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / 2) * .3); s.b.set(lt, .1); s.v.set(lt, s.k - .2); s.c.set(lt, s.k + .5); });

cut(N('takeaways', 125.6), 'magenta', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const tk = takeaway(S.sub, { x: 330, y: 820, s: .9 }); const ph = L5.phone(S.sub, { x: 760, y: 600, s: .55, w: 420, h: 700, glow: PINK, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#1b1533' }, g); sv('path', { d: `M${W / 2 - 50},${H / 2 - 70} L${W / 2 + 70},${H / 2} L${W / 2 - 50},${H / 2 + 70}Z`, fill: '#fff' }, g); return null; } });
  const te = L5.tee(S.sub, { x: 1200, y: 600, s: .9, col: CYAN }); const lt2 = lights(S.sub, { x: 1620, y: 300, w: 520 }); const f = person(S.sub, 21, YEL, { x: 1620, y: 1000, s: .9 });
  const cs = [chip(S, 'TAKEAWAYS', 330, 430, '#fff', 40), chip(S, 'STREAMING', 760, 330, '#fff', 40), chip(S, 'NEW CLOTHES', 1200, 330, '#fff', 40), chip(S, 'GOING OUT', 1620, 520, '#fff', 40)];
  return { tk, ph, te, lt2, f, cs, ks: [0, at('streaming'), at('new clothes'), at('going out')] };
}, (s, lt, t) => { L5.pop(s.tk, lt, s.ks[0], { bob: 3 }); L5.pop(s.ph, lt, s.ks[1] - .2, { bob: 4 }); L5.pop(s.te, lt, s.ks[2] - .2, { bob: 4, sway: 4 }); s.lt2.tick(t); s.lt2.setAttribute('opacity', lt > s.ks[3] - .2 ? 1 : 0); s.f.set(t, { pose: 'cheer', expr: 'smile', o: lt > s.ks[3] - .2 ? 1 : 0 }); s.cs.forEach((c, i) => c.set(lt, s.ks[i])); });

cut(N('wants arent bad', 130.1), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 }, stars: 20 }, (S, at, a) => {
  const f = palesa(S.sub, { x: 820, y: 1000, s: 1.3 }); const d = daughter(S.sub, { x: 1120, y: 1000, s: .85 }); const b = big(S, 'WANTS AREN’T BAD', { x: 960, y: 200, size: 110, color: '#fff' });
  const cf = [...Array(18)].map((_, i) => L5.coin(S.sub, { x: 0, y: 0, r: 16 + (i % 3) * 6, col: [PINK, YEL, CYAN][i % 3], label: '' })); return { f, d, b, cf };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'smile' }); s.d.set(t + 1, { pose: 'cheer', expr: 'smile' }); s.b.set(lt, .1); s.cf.forEach((c, i) => L5.T(c, 300 + i * 80 + Math.sin(t + i) * 30, ((lt * 260 + i * 97) % 1100) - 60, lt * 120 + i * 20, 1)); });

cut(N('the rule just puts a fence', 133.8), 'magenta', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 20 }, (S, at, a) => {
  const tk = takeaway(S.sub, { x: 760, y: 820, s: .7 }); const te = L5.tee(S.sub, { x: 1160, y: 640, s: .7, col: CYAN }); const fe = L5.fence(S.sub, { x: 960, y: 960, s: 1.0, w: 1100, n: 11 }); const c = chip(S, 'WANTS: R4 500, NO MORE', 960, 200, WANT, 52);
  return { tk, te, fe, c, k: at('fence') };
}, (s, lt, t) => { L5.pop(s.tk, lt, 0, { bob: 3 }); L5.pop(s.te, lt, .1, { bob: 4, sway: 4 }); s.fe.build(clamp((lt - s.k + .3) / 1.0)); s.c.set(lt, s.k + .4); });

cut(N('and twenty percent 3000', 136.2), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 960, s: 1.5, col: FUT }); const b = big(S, '20%', { x: 1340, y: 360, size: 200, color: FUT }); const v = big(S, 'R3 000', { x: 1340, y: 580, size: 140, color: '#fff' }); const c = chip(S, 'YOUR FUTURE', 1340, 760, FUT, 64);
  return { j, b, v, c, k: at('3000') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / 2) * .2); s.b.set(lt, .1); s.v.set(lt, s.k - .2); s.c.set(lt, s.k + .5); });

cut(N('savings yes', 140.1), 'night', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 560, y: 820, s: 1.3, label: 'SAVINGS' }); const bc = L5.ballChain(S.sub, { x: 1100, y: 880, s: 2.0, label: 'DEBT' }); const c1 = chip(S, 'SAVINGS', 560, 250, FUT, 50); const c2 = chip(S, 'PAYING OFF DEBT', 1360, 250, '#fff', 50);
  return { lb, bc, c1, c2, k: at('but the authors') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 3 }); s.lb.tick(t); s.lb.lock(clamp(lt / 1)); L5.pop(s.bc, lt, s.k - .2, { bob: 2 }); s.bc.tick(t); s.c1.set(lt, .1); s.c2.set(lt, s.k + .3); });

cut(N('paying off debt counts here too', 143.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 1100, y: 520, w: 1240, source: 'MONEY magazine (CNN Money)', date: '1 Aug 2005, the authors on their split', quote: 'We also include paying off debt in this category.', hl: ['paying off debt'] });
  const j = L5.jar(S.sub, { x: 240, y: 900, s: .65, col: FUT }); return { r, j, k: at('paying off debt') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k + .2] }); L5.pop(s.j, lt, .2, { bob: 3 }); s.j.level(.4); });

cut(N('heres a quick test', 145.1), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'pen', { x: 760, y: 540, w: 820, h: 540, rot: -2 }); const b = big(S, 'THE QUICK TEST', { x: 1480, y: 470, size: 100, color: GOLD }); const c = chip(S, 'FOR ANY EXPENSE', 1480, 620, '#fff', 46);
  return { p, b, c };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .2); s.c.set(lt, .7); });

cut(N('ask yourself', 148.0), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 }, stars: 20 }, (S, at, a) => {
  const f = palesa(S.sub, { x: 560, y: 1000, s: 1.25 }); const c = cal(S.sub, { x: 1300, y: 540, s: .85, top: 'SKIP IT', bigT: '1', sub: 'MONTH', col: TEAL }); const b = big(S, 'WHAT WOULD HAPPEN?', { x: 1300, y: 140, size: 80, color: '#fff' });
  return { f, c, b, k: at('what would') };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'o' }); L5.pop(s.c, lt, .2, { bob: 4, sway: 2 }); s.b.set(lt, s.k - .2); });

cut(N('if the answer is the lights', 152.8), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const h = L5.house(S.sub, { x: 620, y: 920, s: 1.0, window: '#ffd84a' }); const m = L5.meter(S.sub, { x: 1180, y: 560, s: .7, units: '0.0' }); const st = L5.stamp(S.ui, 'NEED', { x: 1600, y: 520, size: 120, col: NEED, rot: -6 });
  const dark = sv('rect', { x: 300, y: 500, width: 640, height: 460, fill: '#050b24', opacity: 0 }, S.sub.svg); cue(a + at('need'), 'stamp', .16); return { h, m, st, dark, k: at('off'), k2: at('need') };
}, (s, lt, t) => { L5.pop(s.h, lt, 0, { bob: 1 }); L5.pop(s.m, lt, .2, { bob: 3 }); s.m.tick(t); s.dark.setAttribute('opacity', (.6 * clamp((lt - s.k) / .3)).toFixed(2)); s.st.set(lt, s.k2 - .1); });

cut(N('id be a bit sad', 156.9), 'magenta', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 20 }, (S, at, a) => {
  const f = palesa(S.sub, { x: 640, y: 1000, s: 1.25 }); const tk = takeaway(S.sub, { x: 1060, y: 860, s: .6 }); const st = L5.stamp(S.ui, 'WANT', { x: 1520, y: 520, size: 120, col: WANT, rot: 6 }); cue(a + at('want'), 'stamp', .16);
  return { f, tk, st, k: at('want') };
}, (s, lt, t) => { s.f.set(t, { pose: 'sad', expr: 'o' }); L5.pop(s.tk, lt, .1, { bob: 3 }); s.st.set(lt, s.k - .1); });

cut(N('the rule grows with your pay', 159.7), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const st = [[8, 'R8 000', 320], [15, 'R15 000', 620], [25, 'R25 000', 920]].map(v => stack(S.sub, { x: v[2], y: 920, n: v[0], r: 60 })); const cs = ['R8 000', 'R15 000', 'R25 000'].map((v, i) => chip(S, v, 320 + i * 300, 200, '#fff', 44));
  const p = photo(S, 'jhb', { x: 1450, y: 480, w: 700, h: 460, rot: 2 }); return { st, cs, p };
}, (s, lt) => { s.p.set(lt, .2); s.st.forEach((g, i) => { g.show(clamp((lt - i * .3) / 1.2)); L5.T(g, g._x, g._y + Math.sin(lt * 2 + i) * 3, 0, 1); }); s.cs.forEach((c, i) => c.set(lt, .2 + i * .3)); });

cut(N('on 8000 rand takehome', 161.7), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 90, s: .9, pay: 'R8 000', parts: [{ pct: 50, label: 'NEEDS', val: 'R4 000', col: NEED }, { pct: 30, label: 'WANTS', val: 'R2 400', col: WANT }, { pct: 20, label: 'FUTURE', val: 'R1 600', col: FUT }] });
  return { sp, ks: [at('4000'), at('2400'), at('1600')] };
}, (s, lt, t) => { L5.pop(s.sp, lt, 0, { bob: 2 }); s.sp.flow(t, 1); s.sp.fill(clamp(lt / 2)); s.sp.vals.forEach((v, i) => v.setAttribute('opacity', clamp((lt - s.ks[i] + .2) / .3))); });

cut(N('on 25000 rand', 169.0), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 90, s: .9, pay: 'R25 000', parts: [{ pct: 50, label: 'NEEDS', val: 'R12 500', col: NEED }, { pct: 30, label: 'WANTS', val: 'R7 500', col: WANT }, { pct: 20, label: 'FUTURE', val: 'R5 000', col: FUT }] });
  return { sp, ks: [at('12500'), at('7500'), at('5000')] };
}, (s, lt, t) => { L5.pop(s.sp, lt, 0, { bob: 2 }); s.sp.flow(t, 1); s.sp.fill(clamp(lt / 2)); s.sp.vals.forEach((v, i) => v.setAttribute('opacity', clamp((lt - s.ks[i] + .2) / .3))); });

cut(N('the percentages stay the same', 176.7), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const cs = [[60, 'R8 000'], [95, 'R15 000'], [135, 'R25 000']].map((v, i) => L5.coin(S.sub, { x: 480 + i * 480, y: 560, r: v[0], label: 'R' })); const lb = ['R8 000', 'R15 000', 'R25 000'].map((v, i) => chip(S, v, 480 + i * 480, 790, '#fff', 44));
  const b = big(S, 'SAME 50 · 30 · 20', { x: 960, y: 200, size: 100, color: GOLD }); const b2 = chip(S, 'ONLY THE RANDS CHANGE', 960, 950, GOLD, 48); return { cs, lb, b, b2, k: at('only the rands') };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, i * .15, { bob: 5, sway: 3 })); s.lb.forEach((c, i) => c.set(lt, .3 + i * .15)); s.b.set(lt, 0); s.b2.set(lt, s.k - .2); });

cut(N('but heres the honest part', 180.2), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 900, s: 1.0, w: 1300, col: ORANGE }); const ja = L5.jar(S.sub, { x: 0, y: 0, s: .6, col: NEED }); ss.left.appendChild(ja); L5.T(ja, 0, 0, 0, .6);
  const co = L5.coin(S.sub, { x: 0, y: 0, r: 70, label: 'R' }); ss.right.appendChild(co); L5.T(co, 0, -70, 0, 1); const c1 = chip(S, 'NEEDS', 470, 300, NEED, 50); const c2 = chip(S, 'LOWER PAY', 1450, 300, '#fff', 50);
  const b = big(S, 'HARDER TO KEEP AT 50%', { x: 960, y: 130, size: 80, color: '#fff' }); return { ss, c1, c2, b, k: at('lower') };
}, (s, lt) => { L5.pop(s.ss, lt, 0, { bob: 1 }); s.ss.tilt(-E.ioC(clamp((lt - s.k) / 1.2))); s.c1.set(lt, .2); s.c2.set(lt, s.k); s.b.set(lt, s.k + .6); });

cut(N('and thats exactly palesas problem', 186.0), 'ember', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 }, stars: 20 }, (S, at, a) => {
  const f = palesa(S.sub, { x: 700, y: 1000, s: 1.3 }); const j = L5.jar(S.sub, { x: 1300, y: 960, s: 1.2, col: NEED }); const c = chip(S, 'NEEDS: 65%', 1300, 300, RED, 56); return { f, j, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'sad', expr: 'o' }); L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.95); s.c.set(lt, .4); });

// =====================================================================================================
// CH2 PALESA'S JANUARY (teal / ember): real prices, 65%, CPI, the move: take it from wants, never from the 20
// =====================================================================================================
cut(N('now lets do palesas january', 189.7), 'teal', { ground: 'hills', cam: { z0: 1.12, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const c = cal(S.sub, { x: 620, y: 560, s: .95, top: 'JANUARY', bigT: '2027', sub: 'PALESA’S MONTH', col: '#e0245e' }); c.big.setAttribute('font-size', 150);
  const b = big(S, 'REAL SA PRICES', { x: 1360, y: 480, size: 110, color: '#fff' }); const fl = FLAG(S, 'za', 1360, 640, 44); cue(a, 'whoosh', .3); return { c, b, fl };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); s.b.set(lt, .2); L5.pop(s.fl, lt, .5, { bob: 3 }); }, { chap: true });

cut(N('rent for a small flat', 194.4), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'houses', { x: 700, y: 520, w: 860, h: 560, rot: -1.5 }); const pt = L5.priceTag(S.sub, { x: 1480, y: 420, s: 1.4, text: 'R4 000', col: ORANGE }); const c = chip(S, 'RENT: A SMALL FLAT', 1480, 760, '#fff', 46);
  const il = small(S, 'AN ILLUSTRATION', 1480, 840); return { p, pt, c, il, k: at('4000') };
}, (s, lt, t) => { s.p.set(lt, 0); L5.pop(s.pt, lt, s.k - .3, { bob: 4, sway: 4 }); s.pt.tick(t); s.c.set(lt, .3); s.il.set(lt, s.k); });

cut(N('then taxis', 197.4), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.05, x0: -40, x1: 40 } }, (S, at, a) => {
  const p = photo(S, 'hwy', { x: 1380, y: 330, w: 640, h: 380, rot: 2 }); const t1 = L5.taxi(S.sub, { x: 0, y: 940, s: 1.0 }); const t2 = L5.taxi(S.sub, { x: 0, y: 820, s: .6, stripe: CYAN, flip: true }); return { p, t1, t2 };
}, (s, lt, t) => { s.p.set(lt, 0); s.t1.tick(t, 1.2); L5.T(s.t1, -400 + lt * 900, 940, 0, 1); s.t2.tick(t, 1); L5.T(s.t2, 2300 - lt * 700, 800, 0, .6); });

cut(N('the pietermaritzburg economic justice', 198.8), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const lg = logo(S, 'pmbejd', { x: 960, y: 420, from: 'up' }); const c = chip(S, 'TRACKS REAL PRICES EVERY MONTH', 960, 700, GOLD, 50); const tx = L5.taxi(S.sub, { x: 600, y: 990, s: .38 }); const m = L5.meter(S.sub, { x: 1300, y: 900, s: .3 });
  return { lg, c, tx, m, k: at('tracks') };
}, (s, lt, t) => { s.lg.set(lt, 0); s.c.set(lt, s.k - .2); L5.pop(s.tx, lt, s.k, { bob: 1 }); s.tx.tick(t, .4); L5.pop(s.m, lt, s.k + .2, { bob: 2 }); s.m.tick(t); });

cut(N('two taxis to work', 204.3), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.05 }, stars: 20 }, (S, at, a) => {
  const L = S.sub; const h = L5.house(L, { x: 260, y: 760, s: .45 }); const w = L5.tower(L, { x: 1680, y: 760, s: .45, col: BLUE });
  const pth = sv('path', { d: 'M330,700 C700,520 1200,520 1620,700', stroke: '#fff', 'stroke-width': 10, 'stroke-dasharray': '4 22', 'stroke-linecap': 'round', fill: 'none', opacity: .8 }, L.svg);
  const rk = chip(S, 'TAXI RANK', 960, 520, '#fff', 36); const ts = [0, 1, 2, 3].map(i => L5.taxi(L, { x: 0, y: 0, s: .2, stripe: [ORANGE, CYAN, YEL, PINK][i] }));
  const pt = L5.priceTag(L, { x: 960, y: 640, s: 1.0, text: '4 × R24 = R96', col: GOLD }); const c = chip(S, 'EVERY WORKING DAY', 960, 330, '#fff', 40); return { h, w, pth, rk, ts, pt, c, k: at('96') };
}, (s, lt, t) => { L5.pop(s.h, lt, 0, { bob: 1 }); L5.pop(s.w, lt, .1, { bob: 1 }); s.pth.setAttribute('stroke-dashoffset', (-t * 40).toFixed(1)); s.rk.set(lt, .3); const len = s.pth.getTotalLength();
  s.ts.forEach((tx, i) => { const u = ((lt * .35 + i / 4) % 1); const back = i % 2; const P = s.pth.getPointAtLength((back ? 1 - u : u) * len); L5.T(tx, P.x, P.y - 10, 0, .2); tx.tick(t, 1); }); L5.pop(s.pt, lt, s.k - .3, { bob: 4, sway: 3 }); s.pt.tick(t); s.c.set(lt, s.k); });

cut(N('over twenty working days', 209.1), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const m = L5.monthTrack(S.sub, { x: 420, y: 600, n: 20, cols: 5, dx: 100, dy: 110, col: YEL, r: 38 });
  const lg = logo(S, 'pmbejd', { x: 1290, y: 900, w: 460, h: 166, from: 'right' }); const r = rec(S, { x: 1290, y: 380, w: 860, source: 'PMBEJD · Nov 2026', date: 'transport to work', quote: '2 taxi, return … R1 920,00', hl: ['R1 920,00'], rot: 1.5 }); const b = big(S, 'R1 920 A MONTH', { x: 1290, y: 650, size: 100, color: GOLD }); return { m, r, b, lg, k: at('1920') };
}, (s, lt) => { s.lg.set(lt, .3); L5.pop(s.m, lt, 0, { bob: 1 }); s.m.set(clamp(lt / 2)); s.r.set(lt, .2, { hlAt: [s.k] }); s.b.set(lt, s.k - .1); });

cut(N('electricity the same group', 213.3), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const m = L5.meter(S.sub, { x: 700, y: 560, s: 1.05, units: '0.0' }); const c = chip(S, 'PREPAID POWER', 1380, 380, '#fff', 50); const pt = L5.priceTag(S.sub, { x: 1380, y: 640, s: 1.3, text: 'R1 263', col: CYAN }); return { m, c, pt, k: at('350'), k2: at('1263') };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 3 }); s.m.tick(t); s.m.set((350 * clamp((lt - s.k + .3) / 1.2)).toFixed(1)); s.c.set(lt, .3); L5.pop(s.pt, lt, s.k2 - .3, { bob: 4, sway: 3 }); s.pt.tick(t); });

cut(N('at 1263 rand', 218.3), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 1100, y: 520, w: 1180, source: 'PMBEJD · Household Affordability Index, Nov 2026', date: 'Msunduzi prepaid tariff', quote: 'R3,60985 per kWh = R1263,45 for 350kWh', hl: ['R1263,45', '350kWh'] });
  const m = L5.meter(S.sub, { x: 240, y: 620, s: .42, units: '350.0' }); const lg = logo(S, 'pmbejd', { x: 1100, y: 880, w: 460, h: 166, from: 'right' }); return { r, m, lg };
}, (s, lt, t) => { s.lg.set(lt, .3); s.r.set(lt, 0); L5.pop(s.m, lt, .2, { bob: 3 }); s.m.tick(t); });

cut(N('and food for palesa', 221.2), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'aisle', { x: 1380, y: 470, w: 720, h: 480, rot: 2 }); const f = palesa(S.sub, { x: 420, y: 1000, s: 1.15 }); const d = daughter(S.sub, { x: 620, y: 1000, s: .75 }); const b = L5.basket(S.sub, { x: 860, y: 900, s: .8 });
  const pt = L5.priceTag(S.sub, { x: 1380, y: 720, s: 1.0, text: 'R2 600', col: GREEN }); return { p, f, d, b, pt, k: at('2600') };
}, (s, lt, t) => { s.p.set(lt, 0); s.f.set(t, { pose: 'hold', expr: 'smile' }); s.d.set(t + 1, { pose: 'stand', expr: 'smile' }); L5.pop(s.b, lt, .2, { bob: 2 }); L5.pop(s.pt, lt, s.k - .3, { bob: 4, sway: 4 }); s.pt.tick(t); });

cut(N('add it up', 225.6), 'teal', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const st = L5.statement(S.sub, { x: 800, y: 560, s: 1.0, title: 'JANUARY NEEDS', col: '#0a7a8c', rows: [{ label: 'RENT', amt: 'R4 000' }, { label: 'TAXIS', amt: 'R1 920' }, { label: 'ELECTRICITY', amt: 'R1 263' }, { label: 'FOOD', amt: 'R2 600' }] });
  const b = big(S, 'R9 783', { x: 1480, y: 520, size: 170, color: GOLD }); return { st, b, k: at('9783') };
}, (s, lt) => { L5.pop(s.st, lt, 0, { bob: 3 }); s.st.rows.forEach((r, i) => { const o = clamp((lt - i * .25) / .3); r.lb.setAttribute('opacity', o); r.am.setAttribute('opacity', o); }); s.st.total(lt > s.k ? 'TOTAL R9 783' : ''); s.b.set(lt, s.k - .1); });

cut(N('thats sixtyfive percent of her pay', 229.5), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const L = S.sub; const bx = 360, by = 400, bw = 1200, bh = 160; sv('rect', { x: bx, y: by, width: bw, height: bh, rx: 30, fill: '#000', opacity: .25 }, L.svg);
  const fillR = sv('rect', { x: bx, y: by, width: 0, height: bh, rx: 30, fill: L5.fill(L.defs, NEED) }, L.svg); const half = sv('rect', { x: bx + bw * .5 - 5, y: by - 40, width: 10, height: bh + 80, rx: 5, fill: '#fff' }, L.svg);
  const c1 = chip(S, '50%', bx + bw * .5, by - 70, '#fff', 44); const b = big(S, '65% ON NEEDS', { x: 960, y: 780, size: 130, color: RED }); const c2 = chip(S, 'NOT 50%', 960, 930, '#fff', 50);
  return { fillR, c1, b, c2, bx, bw };
}, (s, lt) => { s.fillR.setAttribute('width', (s.bw * .652 * E.ioC(clamp(lt / 1.4))).toFixed(1)); s.c1.set(lt, .1); s.b.set(lt, .9); s.c2.set(lt, 1.6); });

cut(N('and shes not unusual', 232.8), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'cbd', { x: 960, y: 470, w: 1000, h: 600, rot: -1 }); const c = chip(S, 'MILLIONS ON THE SAME SQUEEZE', 960, 900, GOLD, 50); return { p, c };
}, (s, lt) => { s.p.set(lt, 0); s.c.set(lt, .4); });

cut(N('in november stats sa', 234.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'statssa', { x: 620, y: 520, from: 'left' }); const b = big(S, '5.4%', { x: 1400, y: 440, size: 220, color: GOLD }); const c = chip(S, 'PRICES VS A YEAR BEFORE (CPI)', 1400, 640, '#fff', 40); const c2 = small(S, 'STATS SA, NOVEMBER 2026', 1400, 720);
  return { lg, b, c, c2, k: at('54') };
}, (s, lt) => { s.lg.set(lt, 0); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); s.c2.set(lt, s.k + .6); });

cut(N('but transport was up', 240.0), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 20 }, (S, at, a) => {
  const L = S.sub; const items = [['ALL PRICES', 5.4, GOLD], ['TRANSPORT', 15.6, RED], ['FOOD', 1.2, GREEN]]; const x0 = 620, w = 1000, max = 16;
  const rows = items.map((it, i) => { const y = 330 + i * 200; sv('rect', { x: x0, y, width: w, height: 110, rx: 55, fill: '#000', opacity: .22 }, L.svg); const r = sv('rect', { x: x0, y, width: 0, height: 110, rx: 55, fill: L5.fill(L.defs, it[2]) }, L.svg);
    const lb = chip(S, it[0], x0 - 180, y + 55, '#fff', 40); const v = L5.txt(L.svg, '', { x: x0 + 30, y: y + 78, 'font-size': 66, fill: '#fff', 'text-anchor': 'start' }); return { r, lb, v, it, y }; });
  const tx = L5.taxi(L, { x: 1720, y: 250, s: .3 }); return { rows, tx, x0, w, max, ks: [0, at('transport'), at('food')] };
}, (s, lt, t) => { s.rows.forEach((o, i) => { const q = E.ioC(clamp((lt - s.ks[i]) / .8)); const ww = s.w * o.it[1] / s.max * q; o.r.setAttribute('width', Math.max(0, ww)); o.v.setAttribute('x', s.x0 + Math.max(ww, 0) + 24); o.v.textContent = q > .05 ? o.it[1] + '%' : ''; o.lb.set(lt, s.ks[i] - .2); });
  L5.pop(s.tx, lt, s.ks[1], { bob: 2 }); s.tx.tick(t, .5); });

cut(N('food on the other hand', 243.6), 'mint', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const b = L5.basket(S.sub, { x: 620, y: 880, s: 1.4 }); const p = photo(S, 'carts', { x: 1380, y: 420, w: 640, h: 420, rot: 2 }); const bg = big(S, 'FOOD +1.2%', { x: 1380, y: 800, size: 110, color: GREEN }); return { b, p, bg, k: at('12') };
}, (s, lt) => { L5.pop(s.b, lt, 0, { bob: 2 }); s.p.set(lt, .1); s.bg.set(lt, s.k - .2); });

cut(N('the things you cant skip', 246.9), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 1080, y: 520, w: 1240, source: 'Stats SA · Consumer Price Index, November 2026', date: 'released 15 Dec 2026', quote: 'Annual consumer price inflation was 5,4% in November 2026 … transport (15,6% …)', hl: ['5,4%', 'transport (15,6%'] });
  const tx = L5.taxi(S.sub, { x: 230, y: 980, s: .3 }); const lg = logo(S, 'statssa', { x: 1080, y: 900, w: 420, h: 196, from: 'right' }); return { r, tx, lg };
}, (s, lt, t) => { s.r.set(lt, 0); s.lg.set(lt, .3); L5.pop(s.tx, lt, .3, { bob: 1 }); s.tx.tick(t, .6); });

cut(N('so palesa is 2283', 250.3), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 700, y: 960, s: 1.45, col: NEED }); sv('rect', { x: 440, y: 650, width: 520, height: 10, rx: 5, fill: '#fff' }, S.sub.svg); const l = chip(S, 'R7 500 LINE', 1060, 655, '#fff', 36);
  const pt = L5.priceTag(S.sub, { x: 1420, y: 420, s: 1.5, text: '+R2 283', col: RED, tc: '#fff' }); const c = chip(S, 'OVER THE LINE', 1420, 760, '#fff', 50); return { j, l, pt, c, k: at('2283') };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.95); s.l.set(lt, .2); L5.pop(s.pt, lt, s.k - .2, { bob: 4, sway: 4 }); s.pt.tick(t); s.c.set(lt, s.k + .4); });

cut(N('what now', 255.4), 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const f = palesa(S.sub, { x: 760, y: 1000, s: 1.35 }); const b = big(S, 'WHAT NOW?', { x: 1340, y: 440, size: 150, color: GOLD }); return { f, b };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'o' }); s.b.set(lt, .1); });

cut(N('this is where most people give up', 256.4), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 760, y: 500, s: 1.2, title: 'BUDGET', lines: 6 }); const st = L5.stamp(S.ui, 'DON’T', { x: 1380, y: 520, size: 160, col: GOLD, rot: -8, bg: 'rgba(20,10,40,.5)' }); cue(a + at('dont'), 'stamp', .18);
  return { d, st, k: at('give up'), k2: at('dont') };
}, (s, lt) => { const q = clamp((lt - s.k) / 1.2) * (1 - clamp((lt - s.k2) / .4)); L5.T(s.d, 760 + q * 60, 500 + q * 260, q * 40, 1.2 * (1 - q * .3)); s.st.set(lt, s.k2 - .1); });

cut(N('fifty thirty and twenty are a starting', 259.6), 'navy', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const cs = [['50', NEED], ['30', WANT], ['20', FUT]].map((c, i) => L5.coin(S.sub, { x: 420 + i * 240, y: 560, r: 100, col: c[1], label: c[0] })); const c1 = chip(S, 'A STARTING POINT', 660, 800, GOLD, 50);
  const gv = L5.gavel(S.sub, { x: 1440, y: 600, s: .9 }); const x1 = sv('path', { d: 'M1240,380 L1640,780 M1640,380 L1240,780', stroke: RED, 'stroke-width': 22, 'stroke-linecap': 'round', fill: 'none' }, S.sub.svg); x1.style.strokeDasharray = 1200;
  const c2 = chip(S, 'NOT A LAW', 1440, 870, '#fff', 50); return { cs, c1, gv, x1, c2, k: at('not a law') };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, i * .15, { bob: 5 })); s.c1.set(lt, .5); L5.pop(s.gv, lt, .3, { bob: 2 }); s.x1.style.strokeDashoffset = 1200 * (1 - clamp((lt - s.k) / .5)); s.c2.set(lt, s.k); });

cut(N('what matters is the order', 263.7), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const items = [['NEEDS', NEED], ['THE 20%', FUT], ['WANTS GET THE REST', WANT]]; const cs = items.map((it, i) => L5.coin(S.sub, { x: 360, y: 300 + i * 230, r: 80, col: it[1], label: String(i + 1) }));
  const ls = items.map((it, i) => chip(S, it[0], 820, 300 + i * 230, '#fff', 56)); return { cs, ls };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, .1 + i * .35, { bob: 4 })); s.ls.forEach((c, i) => c.set(lt, .2 + i * .35)); });

cut(N('heres the move', 265.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 30 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 90, s: .9, pay: 'R15 000', parts: [{ pct: 50, label: 'NEEDS', val: 'R7 500', col: NEED }, { pct: 30, label: 'WANTS', val: 'R4 500', col: WANT }, { pct: 20, label: 'FUTURE', val: 'R3 000', col: FUT }] });
  const ar = sv('path', { d: 'M1000,760 Q760,600 520,760', stroke: '#fff', 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round', 'marker-end': '' }, S.sub.svg); ar.style.strokeDasharray = 700;
  const c = chip(S, 'TAKE IT FROM WANTS', 760, 560, GOLD, 48); return { sp, ar, c, k: at('comes out of wants') };
}, (s, lt, t) => { L5.pop(s.sp, lt, 0, { bob: 2 }); s.sp.flow(t, 1); const q = clamp((lt - s.k) / 1.0); s.sp.setPct(0, 50 + 15 * q, q > .9 ? 'R9 783' : 'R7 500'); s.sp.setPct(1, 30 - 15 * q, q > .9 ? 'R2 217' : 'R4 500'); s.sp.fill(1); s.ar.style.strokeDashoffset = 700 * (1 - clamp((lt - s.k) / .6)); s.c.set(lt, s.k); });

cut(N('not out of the twenty', 270.6), 'night', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 760, y: 960, s: 1.4, col: FUT }); const sh = L5.shield(S.sub, { x: 1360, y: 520, s: .8, col: GOLD, label: '20%', fs: 110 }); return { j, sh };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.6); L5.pop(s.sh, lt, .2, { bob: 4 }); });

cut(N('so palesas budget becomes', 272.0), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 90, s: .9, pay: 'R15 000', parts: [{ pct: 65, label: 'NEEDS', val: '', col: NEED }, { pct: 15, label: 'WANTS', val: '', col: WANT }, { pct: 20, label: 'FUTURE', val: '', col: FUT }] });
  sp.jars.forEach(j => j.pc.setAttribute('opacity', 0)); return { sp, ks: [at('sixtyfive'), at('fifteen'), at('twenty')] };
}, (s, lt, t) => { L5.pop(s.sp, lt, 0, { bob: 2 }); s.sp.flow(t, 1); s.sp.fill(1); s.sp.jars.forEach((j, i) => j.pc.setAttribute('opacity', clamp((lt - s.ks[i] + .2) / .3))); });

cut(N('needs 9783 rand', 276.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const t1 = L5.priceTag(S.sub, { x: 620, y: 380, s: 1.4, text: 'R9 783', col: NEED }); const t2 = L5.priceTag(S.sub, { x: 1300, y: 380, s: 1.4, text: 'R3 000', col: FUT }); const c1 = chip(S, 'NEEDS', 620, 760, NEED, 52); const c2 = chip(S, 'SAVINGS + DEBT', 1300, 760, FUT, 52);
  const sh = L5.shield(S.sub, { x: 1300, y: 940, s: .3, col: GOLD, label: '✓', fs: 120 }); const st = L5.stamp(S.ui, 'UNTOUCHED', { x: 1300, y: 900, size: 70, col: GREEN, rot: -6 }); return { t1, t2, c1, c2, sh, st, k: at('3000'), k2: at('untouched') };
}, (s, lt, t) => { L5.pop(s.t1, lt, 0, { bob: 4, sway: 3 }); s.t1.tick(t); L5.pop(s.t2, lt, s.k - .2, { bob: 4, sway: 3 }); s.t2.tick(t + 1); s.c1.set(lt, .2); s.c2.set(lt, s.k); s.st.set(lt, s.k2 - .1); });

cut(N('and wants', 282.8), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 960, s: 1.4, col: WANT }); const b = big(S, 'R2 217', { x: 1340, y: 460, size: 170, color: WANT }); const c = chip(S, 'WANTS: WHAT’S LEFT', 1340, 660, '#fff', 50); const st = L5.stamp(S.ui, 'TIGHT', { x: 1340, y: 860, size: 90, col: GOLD, rot: -6 });
  return { j, b, c, st, k: at('2217'), k2: at('tight') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.15); s.b.set(lt, s.k - .2); s.c.set(lt, .3); s.st.set(lt, s.k2 - .1); });

cut(N('over the thirtyone days', 288.6), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const m = L5.monthTrack(S.sub, { x: 640, y: 560, n: 31, cols: 7, dx: 100, dy: 100, col: WANT, r: 34 }); const c = L5.coin(S.sub, { x: 1420, y: 480, r: 170, col: WANT, label: 'R72' }); const ch = chip(S, 'A DAY FOR WANTS', 1420, 740, '#fff', 50);
  return { m, c, ch, k: at('72') };
}, (s, lt) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.set(clamp(lt / 2)); L5.pop(s.c, lt, s.k - .3, { bob: 5, sway: 3 }); s.ch.set(lt, s.k + .2); });

cut(N('but its honest', 294.6), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 760, y: 780, s: 1.0, label: 'FUTURE', dots: 12 }); const b = big(S, 'R3 000 EVERY MONTH', { x: 1360, y: 400, size: 90, color: GOLD }); const f = palesa(S.sub, { x: 1500, y: 1000, s: .95 });
  return { lb, b, f, k: at('every single') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 3 }); s.lb.tick(t); s.lb.lock(1); s.lb.months(clamp((lt - s.k) / 2.5)); s.b.set(lt, s.k + .2); s.f.set(t, { pose: 'hips', expr: 'smile' }); });

cut(N('in a moment youll see', 300.8), 'night', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 760, y: 1010, s: 1.2, col: FUT }); const b = big(S, '?', { x: 760, y: 280, size: 240, color: '#fff' }); const hg = L5.hourglass(S.sub, { x: 1400, y: 560, s: .9 }); const c = chip(S, 'AFTER ONE YEAR', 1400, 900, GOLD, 50);
  return { j, b, hg, c };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.3); s.b.set(lt, .2); L5.pop(s.hg, lt, .3, { bob: 3 }); s.hg.set(clamp(lt / 3)); s.hg.tick(t); s.c.set(lt, .8); });

cut(N('if your needs are even bigger', 304.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 90, s: .9, pay: 'NEEDS 75%?', parts: [{ pct: 75, label: 'NEEDS', val: '75%', col: NEED }, { pct: 15, label: 'WANTS', val: '15%', col: WANT }, { pct: 20, label: 'FUTURE', val: '20% → 10%', col: FUT }] });
  sp.jars.forEach(j => j.pc.setAttribute('opacity', 0)); return { sp, k: at('down to ten') };
}, (s, lt, t) => { L5.pop(s.sp, lt, 0, { bob: 2 }); s.sp.flow(t, 1); s.sp.fill(1); s.sp.setPct(2, lt > s.k ? 10 : 20); s.sp.vals[2].textContent = lt > s.k ? '10% FOR A WHILE' : '20%'; });

cut(N('but never to zero', 310.7), 'navy', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pl = L5.coin(S.sub, { x: 560, y: 520, r: 160, col: '#c9cbe8', label: '0' }); const x1 = sv('path', { d: 'M400,360 L720,680', stroke: RED, 'stroke-width': 26, 'stroke-linecap': 'round' }, S.sub.svg);
  const p = plant(S.sub, { x: 1340, y: 960, s: 1.2 }); const c = chip(S, 'EVEN R200 A MONTH', 1340, 260, GOLD, 52); return { pl, x1, p, c, k: at('even 200') };
}, (s, lt) => { L5.pop(s.pl, lt, 0, { bob: 4 }); s.x1.setAttribute('opacity', clamp(lt / .4)); L5.pop(s.p, lt, s.k - .3, { bob: 2, sway: 2 }); s.p.grow(clamp((lt - s.k + .2) / 1.2)); s.c.set(lt, s.k); });

cut(N('and keep looking at the needs line', 315.5), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const st = L5.statement(S.sub, { x: 820, y: 560, s: .95, title: 'NEEDS', col: '#0a7a8c', rows: [{ label: 'RENT', amt: 'R4 000', fee: true }, { label: 'TAXIS', amt: 'R1 920', fee: true }, { label: 'ELECTRICITY', amt: 'R1 263' }, { label: 'FOOD', amt: 'R2 600', fee: true }] });
  const ln = L5.lens(S.sub, { x: 1400, y: 520, s: 1.2 }); return { st, ln };
}, (s, lt) => { L5.pop(s.st, lt, 0, { bob: 3 }); s.st.hl(clamp((lt - .4) / 1.4)); L5.pop(s.ln, lt, .2, { bob: 6, sway: 5 }); });

cut(N('a cheaper flat when', 317.5), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'houses', { x: 640, y: 470, w: 760, h: 500, rot: -2 }); const pt = L5.priceTag(S.sub, { x: 1380, y: 400, s: 1.3, text: 'RENT ↓', col: GREEN }); const c = chip(S, 'WHEN THE LEASE ENDS', 1380, 760, '#fff', 46); const h = L5.house(S.sub, { x: 1380, y: 1060, s: .4, col: '#3fe6c8', roof: '#0a7a8c' }); return { h, pt, c, p };
}, (s, lt, t) => { s.p.set(lt, 0); L5.pop(s.h, lt, 0, { bob: 1 }); L5.pop(s.pt, lt, .3, { bob: 4, sway: 4 }); s.pt.tick(t); s.c.set(lt, .6); });

cut(N('a lift club instead', 319.4), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.05, x0: -30, x1: 30 } }, (S, at, a) => {
  const car = L5.car(S.sub, { x: 0, y: 960, s: 1.0, col: TEAL }); const hs = [0, 1, 2, 3].map(i => L5.coin(S.sub, { x: 0, y: 0, r: 30, col: ['#6b4429', '#8a5a3c', '#b07a52', '#4e3020'][i], label: '' })); const c = chip(S, 'A LIFT CLUB', 640, 200, GOLD, 56); const p = photo(S, 'road', { x: 1420, y: 360, w: 640, h: 420, rot: 2 });
  return { car, hs, c, p };
}, (s, lt, t) => { s.p.set(lt, 0); const x = 300 + lt * 260; L5.T(s.car, x, 960, 0, 1); s.car.tick(t, 1); s.hs.forEach((h, i) => L5.T(h, x - 80 + i * 62, 960 - 232 + Math.sin(t * 9 + i) * 3, 0, .75)); s.c.set(lt, .2); });

cut(N('buying food in bulk', 321.4), 'mint', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'carts', { x: 700, y: 500, w: 820, h: 540, rot: -2 }); const b = L5.basket(S.sub, { x: 1440, y: 820, s: 1.1 }); const c = chip(S, 'IN BULK, ON PAYDAY', 1440, 380, '#fff', 46); return { p, b, c };
}, (s, lt) => { s.p.set(lt, 0); L5.pop(s.b, lt, .2, { bob: 2 }); s.c.set(lt, .4); });

cut(N('every rand you take out of needs', 323.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const ja = L5.jar(S.sub, { x: 420, y: 900, s: 1.0, col: NEED }); const jb = L5.jar(S.sub, { x: 1500, y: 560, s: .7, col: WANT }); const jc = L5.jar(S.sub, { x: 1500, y: 980, s: .7, col: FUT });
  const p1 = sv('path', { d: 'M520,560 C800,300 1200,300 1440,420', stroke: '#fff', 'stroke-width': 8, 'stroke-dasharray': '4 20', fill: 'none', opacity: .7 }, S.sub.svg); const p2 = sv('path', { d: 'M520,640 C800,760 1200,860 1440,880', stroke: '#fff', 'stroke-width': 8, 'stroke-dasharray': '4 20', fill: 'none', opacity: .7 }, S.sub.svg);
  const cs = [...Array(6)].map((_, i) => L5.coin(S.sub, { x: 0, y: 0, r: 30, col: i % 2 ? WANT : FUT })); const c1 = chip(S, 'WANTS', 1500, 260, WANT, 40); const c2 = chip(S, 'FUTURE', 1720, 880, FUT, 40); return { ja, jb, jc, p1, p2, cs, c1, c2 };
}, (s, lt, t) => { L5.pop(s.ja, lt, 0, { bob: 2 }); s.ja.level(.9 - .2 * clamp(lt / 4)); L5.pop(s.jb, lt, .1, { bob: 2 }); s.jb.level(.2 + .2 * clamp(lt / 4)); L5.pop(s.jc, lt, .2, { bob: 2 }); s.jc.level(.3 + .2 * clamp(lt / 4));
  const l1 = s.p1.getTotalLength(), l2 = s.p2.getTotalLength(); s.cs.forEach((c, i) => { const u = (lt * .5 + i / 6) % 1; const P = (i % 2 ? s.p1 : s.p2).getPointAtLength(u * (i % 2 ? l1 : l2)); L5.T(c, P.x, P.y, 0, lt > .4 ? 1 : .001); }); s.c1.set(lt, .5); s.c2.set(lt, .7); });

// =====================================================================================================
// CH3 THE 20% (magenta / purple): emergency fund, expensive debt (DebtBusters 65%), then saving (TFSA)
// =====================================================================================================
cut(N('so what should palesas 3000', 329.6), 'magenta', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const st = stack(S.sub, { x: 760, y: 900, n: 12, r: 80, col: FUT }); const b = big(S, 'R3 000?', { x: 1360, y: 480, size: 170, color: GOLD }); const c = chip(S, 'WHERE THE 20% GOES', 1360, 660, '#fff', 50); cue(a, 'whoosh', .3);
  return { st, b, c };
}, (s, lt) => { s.st.show(clamp(lt / 1.2)); s.b.set(lt, .2); s.c.set(lt, .6); }, { chap: true });

cut(N('the order matters here too', 333.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const ds = [1, 2, 3].map(i => door(S.sub, { x: 460 + (i - 1) * 500, y: 980, s: .85, col: ['#5a24a8', '#c0203a', '#1a7a5a'][i - 1], label: String(i) })); return { ds };
}, (s, lt) => { s.ds.forEach((d, i) => L5.pop(d, lt, i * .15, { bob: 1 })); });

cut(N('first a small emergency fund', 335.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.12, x0: -200, x1: -260 }, stars: 50 }, (S, at, a) => {
  const ds = [1, 2, 3].map(i => door(S.sub, { x: 460 + (i - 1) * 500, y: 980, s: .85, col: ['#5a24a8', '#c0203a', '#1a7a5a'][i - 1], label: String(i) }));
  const sh = L5.shield(S.sub, { x: 0, y: 0, s: .55, label: 'SOS', fs: 90 }); ds[0].inside.appendChild(sh); L5.T(sh, 0, 0, 0, .55); const c = chip(S, 'EMERGENCY FUND', 460, 220, GOLD, 50); return { ds, c, k: at('emergency') };
}, (s, lt) => { s.ds[0].open(clamp((lt - .2) / .8)); s.c.set(lt, s.k - .2); });

cut(N('something always breaks', 337.6), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 20 }, (S, at, a) => {
  const gz = geyser(S.sub, { x: 420, y: 760, s: .8 }); const sh = shoe(S.sub, { x: 960, y: 820, s: 1.0 }); const tx = L5.taxi(S.sub, { x: 1520, y: 880, s: .55, sign: '' }); const ws = L5.warn(S.sub, { x: 1520, y: 450, s: .6, label: '!' });
  const cs = [chip(S, 'GEYSER', 420, 330, '#fff', 44), chip(S, 'SCHOOL SHOES', 960, 520, '#fff', 44), chip(S, 'TAXI STRIKE', 1520, 250, '#fff', 44)]; return { gz, sh, tx, ws, cs, ks: [at('geyser'), at('school'), at('taxi strike')] };
}, (s, lt, t) => { L5.pop(s.gz, lt, s.ks[0] - .3, { bob: 2 }); s.gz.tick(t); L5.pop(s.sh, lt, s.ks[1] - .2, { bob: 3, sway: 3 }); L5.pop(s.tx, lt, s.ks[2] - .2, { bob: 1 }); s.tx.tick(t, 0); L5.pop(s.ws, lt, s.ks[2], { bob: 4, sway: 5 }); s.cs.forEach((c, i) => c.set(lt, s.ks[i])); });

cut(N('without a cushion', 342.9), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const cd = L5.card(S.sub, { x: 620, y: 480, s: 1.0, col: RED, label: 'CREDIT CARD' }); const d = L5.doc(S.sub, { x: 1300, y: 480, s: .9, title: 'PAYDAY LOAN', accentC: '#c0203a' }); const bc = L5.ballChain(S.sub, { x: 760, y: 960, s: 1.0, label: 'DEBT' });
  return { cd, d, bc, k: at('payday loan') };
}, (s, lt, t) => { L5.pop(s.cd, lt, 0, { bob: 4, sway: 3 }); L5.pop(s.d, lt, s.k - .3, { bob: 3, sway: 2 }); L5.pop(s.bc, lt, .6, { bob: 1 }); s.bc.tick(t); });

cut(N('how big should it be', 346.8), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const c = cal(S.sub, { x: 620, y: 560, s: .9, top: 'TARGET', bigT: '1', sub: 'MONTH OF NEEDS', col: TEAL }); const j = L5.jar(S.sub, { x: 1360, y: 960, s: 1.2, col: FUT }); const b = big(S, '≈ R9 800', { x: 1360, y: 400, size: 120, color: GOLD });
  return { c, j, b, k: at('9800') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); L5.pop(s.j, lt, .2, { bob: 2 }); s.j.level(0); s.b.set(lt, s.k - .2); });

cut(N('she puts 1500 rand a month', 353.7), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 960, s: 1.4, col: FUT }); const m = L5.monthTrack(S.sub, { x: 1380, y: 420, n: 7, cols: 7, dx: 110, dy: 100, col: FUT, r: 40 });
  const b = big(S, '+R1 500 A MONTH', { x: 1380, y: 640, size: 90, color: '#fff' }); const c = chip(S, 'FULL IN UNDER 7 MONTHS', 1380, 800, GOLD, 46); return { j, m, b, c, k: at('under seven') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); const q = clamp(lt / 5.5); s.j.level(q * .55); s.m.set(q); s.b.set(lt, .2); s.c.set(lt, s.k - .2); });

cut(N('and after twelve months', 360.2), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 980, s: 1.6, col: FUT }); const b = big(S, 'R18 000', { x: 1360, y: 440, size: 190, color: GOLD }); const c = chip(S, '12 × R1 500', 1360, 640, '#fff', 50); cue(a + at('18000'), 'coin', .16);
  return { j, b, c, k: at('18000') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.55 + .45 * clamp(lt / 2)); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .4); });

cut(N('almost two months of needs', 363.7), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const c1 = cal(S.sub, { x: 520, y: 520, s: .7, top: 'MONTH', bigT: '1', sub: 'OF NEEDS', col: TEAL }); const c2 = cal(S.sub, { x: 940, y: 540, s: .7, top: 'MONTH', bigT: '2', sub: 'ALMOST', col: TEAL }); const sh = L5.shield(S.sub, { x: 1460, y: 520, s: .7, label: 'R18K', fs: 80 });
  const c = chip(S, 'WAITING FOR THE NEXT EMERGENCY', 960, 940, GOLD, 44); return { c1, c2, sh, c };
}, (s, lt) => { L5.pop(s.c1, lt, 0, { bob: 3 }); L5.pop(s.c2, lt, .25, { bob: 3 }); L5.pop(s.sh, lt, .5, { bob: 4 }); s.c.set(lt, 1.0); });

cut(N('second expensive debt', 367.8), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.12, x0: 0, x1: 0 }, stars: 40 }, (S, at, a) => {
  const ds = [1, 2, 3].map(i => door(S.sub, { x: 460 + (i - 1) * 500, y: 980, s: .85, col: ['#5a24a8', '#c0203a', '#1a7a5a'][i - 1], label: String(i) })); ds[0].open(1);
  const bc = L5.ballChain(S.sub, { x: 0, y: 0, s: .9, label: 'DEBT' }); ds[1].inside.appendChild(bc); L5.T(bc, -110, 150, 0, .9); const c = chip(S, 'EXPENSIVE DEBT', 960, 220, RED, 50); return { ds, bc, c };
}, (s, lt, t) => { s.ds[1].open(clamp((lt - .2) / .8)); s.bc.tick(t); s.c.set(lt, .4); });

cut(N('store cards credit cards personal', 369.9), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const c1 = L5.card(S.sub, { x: 460, y: 540, s: .8, col: '#c04ae0', label: 'STORE CARD' }); const c2 = L5.card(S.sub, { x: 1000, y: 540, s: .8, col: RED, label: 'CREDIT CARD' }); const d = L5.doc(S.sub, { x: 1520, y: 540, s: .8, title: 'LOAN', accentC: '#c0203a' });
  return { c1, c2, d, ks: [at('store'), at('credit'), at('personal')] };
}, (s, lt) => { L5.pop(s.c1, lt, s.ks[0] - .2, { bob: 4, sway: 3 }); L5.pop(s.c2, lt, s.ks[1] - .2, { bob: 4, sway: 3 }); L5.pop(s.d, lt, s.ks[2] - .2, { bob: 3, sway: 2 }); });

cut(N('if a debt charges you', 372.9), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const cd = L5.card(S.sub, { x: 420, y: 300, s: .75, col: RED, label: 'STORE CARD' }); const tp = L5.tap(S.sub, { x: 800, y: 520, s: 1.2, drop: GOLD, fall: 380 }); const b = big(S, '20% INTEREST', { x: 1360, y: 440, size: 120, color: RED });
  const c = chip(S, 'COSTING YOU EVERY MONTH', 1360, 620, '#fff', 46); return { cd, tp, b, c };
}, (s, lt, t) => { L5.pop(s.cd, lt, 0, { bob: 3 }); L5.pop(s.tp, lt, .1, { bob: 1 }); s.tp.tick(t, 2); s.b.set(lt, .3); s.c.set(lt, 1.0); });

cut(N('every extra rand you pay off', 376.0), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const bc = L5.ballChain(S.sub, { x: 560, y: 920, s: 2.2, label: 'DEBT' }); const c = L5.coin(S.sub, { x: 0, y: 0, r: 70, label: 'R' }); const b = big(S, 'STOPS COSTING 20%', { x: 1360, y: 420, size: 100, color: GREEN }); const ch = chip(S, 'EVERY EXTRA RAND', 1360, 600, '#fff', 48); return { bc, c, b, ch, k: at('stops') };
}, (s, lt, t) => { L5.pop(s.bc, lt, 0, { bob: 1 }); s.bc.tick(t); const u = clamp((lt - .3) / .9); L5.T(s.c, 1100 - 300 * u, 300 + 560 * E.inC(u), u * 200, u >= 1 ? .001 : 1); L5.T(s.bc, 560, 920, 0, 2.2 - .5 * clamp((lt - 1.2) / 1)); s.b.set(lt, s.k - .2); s.ch.set(lt, .2); });

cut(N('palesa puts the other 1500', 380.3), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const f = palesa(S.sub, { x: 480, y: 1000, s: 1.2 }); const st = L5.statement(S.sub, { x: 1300, y: 540, s: .85, title: 'STORE CARD', col: '#c04ae0', rows: [{ label: 'MINIMUM', amt: 'R450' }, { label: 'EXTRA', amt: '+R1 500', fee: true }] });
  st.rows[1].am.setAttribute('fill', '#1a9a5a'); const c = small(S, 'AN ILLUSTRATION', 1300, 990); return { f, st, c, k: at('1500') };
}, (s, lt, t) => { s.f.set(t, { pose: 'give', expr: 'smile' }); L5.pop(s.st, lt, .1, { bob: 3 }); s.st.hl(clamp((lt - s.k) / .5)); s.st.total(lt > s.k + .8 ? 'BALANCE FALLS FASTER' : ''); s.c.set(lt, .4); });

cut(N('why does this matter so much', 385.5), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'debt', { x: 960, y: 540, from: 'up' }); const c = chip(S, 'A DEBT COUNSELLING COMPANY', 960, 820, '#fff', 48); const q = big(S, 'WHY DOES IT MATTER?', { x: 960, y: 200, size: 100, color: GOLD }); const bc = L5.ballChain(S.sub, { x: 300, y: 980, s: .8, label: 'DEBT' }); return { lg, c, q, bc, k: at('debtbusters') };
}, (s, lt, t) => { s.q.set(lt, 0); L5.pop(s.bc, lt, 0, { bob: 1 }); s.bc.tick(t); s.lg.set(lt, s.k - .4); s.c.set(lt, s.k + .5); });

cut(N('says the people who applied', 390.0), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 1100, y: 480, w: 1240, source: 'IOL · DebtBusters Q3 2026 Debt Index', date: '11 Nov 2026', quote: 'consumers who applied for debt counselling needed 65% of their take-home pay to service debt', hl: ['65% of their take-home pay'] });
  const bc = L5.ballChain(S.sub, { x: 240, y: 960, s: .6, label: '' }); const lg = logo(S, 'debt', { x: 1100, y: 870, w: 360, h: 200, from: 'right' }); return { r, bc, lg, k: at('sixtyfive') };
}, (s, lt, t) => { s.lg.set(lt, .3); s.r.set(lt, 0, { hlAt: [s.k] }); L5.pop(s.bc, lt, .2, { bob: 1 }); s.bc.tick(t); });

cut(N('sixtyfive percent on a', 398.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const L = S.sub; const bx = 360, by = 400, bw = 1200, bh = 160; sv('rect', { x: bx, y: by, width: bw, height: bh, rx: 30, fill: '#000', opacity: .25 }, L.svg);
  const fillR = sv('rect', { x: bx, y: by, width: 0, height: bh, rx: 30, fill: L5.fill(L.defs, RED) }, L.svg); sv('rect', { x: bx + bw * .5 - 5, y: by - 40, width: 10, height: bh + 80, rx: 5, fill: NEED }, L.svg);
  const c1 = chip(S, 'ALL OF THE 50% FOR NEEDS', bx + bw * .5, by - 70, NEED, 40); const b = big(S, '65% ON DEBT', { x: 960, y: 760, size: 130, color: RED }); const c2 = chip(S, 'TAKE-HOME PAY', 960, 900, '#fff', 44);
  return { fillR, c1, b, c2, bw, k: at('more than everything') };
}, (s, lt) => { s.fillR.setAttribute('width', (s.bw * .65 * E.ioC(clamp(lt / 1.2))).toFixed(1)); s.b.set(lt, .1); s.c2.set(lt, .5); s.c1.set(lt, s.k - .2); });

cut(N('thats the trap', 404.9), 'ember', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 20 }, (S, at, a) => {
  const f = person(S.sub, 33, ORANGE, { x: 800, y: 1000, s: 1.25 }); const bc = L5.ballChain(S.sub, { x: 830, y: 1000, s: 1.2, label: 'DEBT' }); const st = L5.stamp(S.ui, 'THE TRAP', { x: 1420, y: 480, size: 110, col: RED, rot: -6 }); cue(a + .3, 'stamp', .16);
  return { f, bc, st };
}, (s, lt, t) => { s.f.set(t, { pose: 'sad', expr: 'o', walk: t * 2 }); s.bc.tick(t, Math.sin(t * 2) * 10); s.st.set(lt, .3); });

cut(N('pay your future and pay off', 407.8), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 }, stars: 20 }, (S, at, a) => {
  const f = palesa(S.sub, { x: 820, y: 1000, s: 1.3 }); const j = L5.jar(S.sub, { x: 1380, y: 960, s: .9, col: FUT }); const b = big(S, 'PAY YOUR FUTURE FIRST', { x: 960, y: 180, size: 96, color: GOLD }); return { f, j, b };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'smile' }); L5.pop(s.j, lt, .2, { bob: 3 }); s.j.level(clamp(lt / 3) * .7); s.b.set(lt, .2); });

cut(N('third once the emergency fund', 412.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.12, x0: 0, x1: 220 }, stars: 40 }, (S, at, a) => {
  const ds = [1, 2, 3].map(i => door(S.sub, { x: 460 + (i - 1) * 500, y: 980, s: .85, col: ['#5a24a8', '#c0203a', '#1a7a5a'][i - 1], label: String(i) })); ds[0].open(1); ds[1].open(1);
  const pl = plant(S.sub, { x: 0, y: 0, s: .6 }); ds[2].inside.appendChild(pl); L5.T(pl, 0, 200, 0, .6); const c = chip(S, 'SAVING + INVESTING', 1460, 220, GREEN, 46); return { ds, pl, c };
}, (s, lt) => { s.ds[2].open(clamp((lt - .3) / .8)); s.pl.grow(clamp((lt - .8) / 1.2)); s.c.set(lt, .9); });

cut(N('the twenty becomes real saving', 417.2), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pts = []; let v = 1; for (let i = 0; i <= 20; i++) { pts.push(v); v *= 1.06; } const ch = L5.chart(S.sub, pts, { x: 360, y: 860, w: 1200, h: 540, col: GREEN }); const c = chip(S, 'MONEY THAT GROWS', 960, 160, GOLD, 52); const il = small(S, 'AN ILLUSTRATION, NOT A FORECAST', 960, 960);
  return { ch, c, il };
}, (s, lt) => { if (s.ch.set) s.ch.set(clamp(lt / 2)); else if (s.ch.draw) s.ch.draw(clamp(lt / 2)); s.c.set(lt, .2); s.il.set(lt, .6); });

cut(N('a taxfree savings account', 419.9), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 640, y: 540, s: 1.0, col: TEAL, label: 'TFSA', fs: 110 }); const b = big(S, 'TAX-FREE', { x: 1360, y: 440, size: 140, color: TEAL }); const c = chip(S, 'A GOOD PLACE TO START', 1360, 620, '#fff', 48); return { sh, b, c };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4 }); s.b.set(lt, .2); s.c.set(lt, .7); });

cut(N('you can put in up to 46000', 422.8), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const r = rec(S, { x: 1100, y: 480, w: 1200, source: 'SARS · Tax Free Investments', date: 'from 1 March 2026', quote: 'increase in the Tax Free Saving Contributions limit from R36 000 to R46 000 per annum', hl: ['R46 000 per annum'] });
  const lg = logo(S, 'sars', { x: 330, y: 880, w: 400, h: 165, from: 'left' }); const c = chip(S, 'NO TAX ON THE GROWTH', 1100, 900, GOLD, 46); return { r, lg, c, k: at('46000'), k2: at('no tax') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k] }); s.lg.set(lt, .3); s.c.set(lt, s.k2 - .2); });

// =====================================================================================================
// CH4 FOUR STEPS (mint): count the days, pay yourself first, three places, check debit orders
// =====================================================================================================
cut(N('so how do you set this up', 428.8), 'mint', { ground: 'city', cam: { z0: 1.12, z1: 1.0 }, stars: 20 }, (S, at, a) => {
  const cs = [1, 2, 3, 4].map(i => L5.coin(S.sub, { x: 420 + (i - 1) * 360, y: 560, r: 120, label: String(i) })); const b = big(S, '4 STEPS', { x: 960, y: 230, size: 140, color: GOLD }); cue(a, 'whoosh', .3);
  return { cs, b, k: at('four steps') };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, .2 + i * .2, { bob: 5 })); s.b.set(lt, s.k - .3); }, { chap: true });

cut(N('step one count the days', 433.9), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const n = num(S, 1); const c = cal(S.sub, { x: 1000, y: 560, s: 1.0, top: 'JANUARY', bigT: '31', sub: 'NEXT PAYDAY', col: '#e0245e' }); const b = big(S, 'COUNT THE DAYS', { x: 1000, y: 150, size: 90, color: '#fff' });
  const c2 = chip(S, 'NOT “THE END OF THE MONTH”', 1560, 880, '#fff', 40); return { n, c, b, c2, k: at('look at the date'), k2: at('not the end') };
}, (s, lt) => { L5.pop(s.n, lt, 0, { bob: 4 }); L5.pop(s.c, lt, .1, { bob: 3 }); s.c.circle((lt - s.k - .6) / .6); s.b.set(lt, .2); s.c2.set(lt, s.k2); });

cut(N('for palesa its fortynine days', 439.8), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const m = L5.monthTrack(S.sub, { x: 760, y: 560, n: 49, cols: 7, dx: 96, dy: 96, col: GOLD, lastCol: GREEN, r: 32 }); const b = big(S, '49 DAYS', { x: 1500, y: 460, size: 150, color: GOLD }); const c = chip(S, '13 DEC → 31 JAN', 1500, 640, '#fff', 46);
  return { m, b, c };
}, (s, lt) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.set(clamp(lt / 2)); s.m.last(clamp((lt - 2) / .4)); s.b.set(lt, .1); s.c.set(lt, .5); });

cut(N('is about 306', 445.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const t1 = L5.priceTag(S.sub, { x: 620, y: 420, s: 1.6, text: 'R306', col: GREEN }); const t2 = L5.priceTag(S.sub, { x: 1320, y: 420, s: 1.1, text: 'R484', col: '#c9cbe8' });
  const c1 = chip(S, 'A DAY OVER 49 DAYS', 620, 820, GREEN, 46); const c2 = chip(S, 'A DAY OVER 31 DAYS', 1320, 720, '#fff', 40); const x1 = sv('path', { d: 'M1180,300 L1460,620', stroke: RED, 'stroke-width': 18, 'stroke-linecap': 'round' }, S.sub.svg); x1.style.strokeDasharray = 500;
  return { t1, t2, c1, c2, x1, k: at('306'), k2: at('not 484') };
}, (s, lt, t) => { L5.pop(s.t1, lt, s.k - .2, { bob: 4, sway: 3 }); s.t1.tick(t); L5.pop(s.t2, lt, s.k2 - .2, { bob: 4, sway: 3 }); s.t2.tick(t + 1); s.c1.set(lt, s.k + .3); s.c2.set(lt, s.k2); s.x1.style.strokeDashoffset = 500 * (1 - clamp((lt - s.k2 - .3) / .4)); });

cut(N('budget for the real gap', 449.1), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const hg = L5.hourglass(S.sub, { x: 640, y: 540, s: 1.1 }); const b = big(S, 'THE REAL GAP', { x: 1340, y: 520, size: 130, color: GOLD }); return { hg, b };
}, (s, lt, t) => { L5.pop(s.hg, lt, 0, { bob: 3 }); s.hg.set(clamp(lt / 2)); s.hg.tick(t); s.b.set(lt, .1); });

cut(N('step two pay yourself first', 450.7), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 20 }, (S, at, a) => {
  const n = num(S, 2); const f = palesa(S.sub, { x: 900, y: 1000, s: 1.25 }); const j = L5.jar(S.sub, { x: 1420, y: 960, s: 1.0, col: FUT }); const b = big(S, 'PAY YOURSELF FIRST', { x: 1060, y: 170, size: 96, color: '#fff' });
  return { n, f, j, b };
}, (s, lt, t) => { L5.pop(s.n, lt, 0, { bob: 4 }); s.f.set(t, { pose: 'give', expr: 'smile' }); L5.pop(s.j, lt, .2, { bob: 2 }); s.j.level(clamp(lt / 2) * .4); s.b.set(lt, .3); });

cut(N('on payday the twenty percent', 453.5), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const ph = app(S.sub, { x: 800, y: 560, s: 1.05, title: 'PAYDAY', rows: [['SALARY IN', '+R15 000', '#1a9a5a'], ['TO SAVINGS', '-R3 000', '#c0203a'], ['LEFT TO SPEND', 'R12 000']] });
  const j = L5.jar(S.sub, { x: 1480, y: 960, s: 1.0, col: FUT }); const c = chip(S, 'BEFORE YOU SPEND A CENT', 1480, 300, GOLD, 44); return { ph, j, c, k: at('before you spend') };
}, (s, lt, t) => { L5.pop(s.ph, lt, 0, { bob: 4 }); s.ph.tick(t); L5.pop(s.j, lt, .3, { bob: 2 }); s.j.level(clamp(lt / 3) * .5); s.c.set(lt, s.k - .2); });

cut(N('set up a scheduled transfer', 458.0), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const ph = app(S.sub, { x: 760, y: 560, s: 1.05, title: 'SCHEDULED TRANSFER', big: 'R3 000', rows: [['TO', 'SAVINGS'], ['WHEN', 'EVERY PAYDAY'], ['REPEAT', 'ON', '#1a9a5a']] });
  const c = cal(S.sub, { x: 1440, y: 560, s: .7, top: 'EVERY MONTH', bigT: 'PAY', sub: 'DAY', col: '#2fa04f' }); c.big.setAttribute('font-size', 170); return { ph, c };
}, (s, lt, t) => { L5.pop(s.ph, lt, 0, { bob: 4 }); s.ph.tick(t); L5.pop(s.c, lt, .3, { bob: 3 }); });

cut(N('if the twenty waits until', 461.4), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = cal(S.sub, { x: 560, y: 560, s: .9, top: 'MONTH END', bigT: '31', sub: 'TOO LATE', col: RED }); const j = L5.jar(S.sub, { x: 1340, y: 960, s: 1.3, col: FUT }); const b = big(S, 'NOTHING LEFT', { x: 1340, y: 300, size: 110, color: RED });
  return { c, j, b, k: at('never anything') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); L5.pop(s.j, lt, .2, { bob: 2 }); s.j.level(.25 * (1 - clamp((lt - 1) / 2))); s.b.set(lt, s.k); });

cut(N('step three split your money', 465.5), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const n = num(S, 3); const sp = L5.splitter(S.sub, { x: 1060, y: 160, s: .85, pay: 'R15 000', parts: [{ pct: 65, label: 'ACCOUNT', val: 'NEEDS', col: NEED }, { pct: 15, label: 'CARD', val: 'WANTS', col: WANT }, { pct: 20, label: 'POCKET', val: 'FUTURE', col: FUT }] });
  sp.jars.forEach(j => j.pc.setAttribute('opacity', 0)); return { n, sp };
}, (s, lt, t) => { L5.pop(s.n, lt, 0, { bob: 4 }); L5.pop(s.sp, lt, .1, { bob: 2 }); s.sp.flow(t, 1); s.sp.fill(clamp(lt / 2)); });

cut(N('one account for needs', 468.7), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const bk = L5.bankFront(S.sub, { x: 620, y: 960, s: .85 }); const ds = ['RENT', 'POWER', 'SCHOOL'].map((t2, i) => L5.doc(S.sub, { x: 0, y: 0, s: .35, title: t2, accentC: '#0a7a8c' })); const c = chip(S, 'NEEDS ACCOUNT: DEBIT ORDERS RUN HERE', 1200, 200, NEED, 44);
  return { bk, ds, c };
}, (s, lt) => { L5.pop(s.bk, lt, 0, { bob: 1 }); s.ds.forEach((d, i) => { const u = ((lt * .5 + i / 3) % 1); L5.T(d, 800 + u * 900, 600 - Math.sin(u * Math.PI) * 260, u * 20, .35); }); s.c.set(lt, .3); });

cut(N('your wants on a card', 471.7), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'tap', { x: 700, y: 520, w: 600, h: 620, rot: -2 }); const cd = L5.card(S.sub, { x: 1420, y: 460, s: .9, col: WANT, label: 'WANTS CARD' }); const c = chip(S, 'CHECK IT EVERY FEW DAYS', 1420, 760, '#fff', 44); return { p, cd, c };
}, (s, lt) => { s.p.set(lt, 0); L5.pop(s.cd, lt, .2, { bob: 4, sway: 3 }); s.c.set(lt, .7); });

cut(N('and your twenty somewhere harder', 474.7), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const p = photo(S, 'lock', { x: 700, y: 520, w: 820, h: 540, rot: 2 }); const lb = L5.lockbox(S.sub, { x: 1480, y: 760, s: .8, label: 'THE 20%' }); const c = chip(S, 'HARDER TO REACH', 1480, 260, GOLD, 48); return { p, lb, c };
}, (s, lt, t) => { s.p.set(lt, 0); L5.pop(s.lb, lt, .2, { bob: 3 }); s.lb.tick(t); s.lb.lock(clamp((lt - .5) / .6)); s.c.set(lt, .5); });

cut(N('many banking apps let you', 477.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'phone', { x: 520, y: 520, w: 560, h: 620, rot: -2 }); const ph = app(S.sub, { x: 1300, y: 560, s: 1.0, title: 'MY POCKETS', rows: [['EVERYDAY', 'R12 000'], ['SAVINGS POCKET', 'R3 000', '#1a9a5a'], ['+ NEW POCKET', '']] });
  const il = small(S, 'A GENERIC BANKING APP', 1300, 970); return { p, ph, il };
}, (s, lt, t) => { s.p.set(lt, 0); L5.pop(s.ph, lt, .2, { bob: 4 }); s.ph.tick(t); s.il.set(lt, .6); });

cut(N('that way a big weekend', 480.5), 'magenta', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const lg = lights(S.sub, { x: 520, y: 280, w: 700 }); const f = person(S.sub, 41, YEL, { x: 520, y: 1000, s: 1.0 }); const fe = L5.fence(S.sub, { x: 1000, y: 1000, s: 1.1, w: 320, n: 5 }); const h = L5.house(S.sub, { x: 1460, y: 920, s: .8 });
  const c = chip(S, 'RENT IS SAFE', 1460, 330, NEED, 50); return { lg, f, fe, h, c, k: at('never touch') };
}, (s, lt, t) => { s.lg.tick(t); s.f.set(t, { pose: 'cheer', expr: 'smile' }); s.fe.build(1); L5.pop(s.h, lt, .1, { bob: 1 }); s.c.set(lt, s.k); });

cut(N('step four check your debit', 484.4), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const n = num(S, 4); const st = L5.statement(S.sub, { x: 1100, y: 560, s: .95, title: 'DEBIT ORDERS', col: '#1a7a5a', rows: [{ label: 'RENT', amt: 'R4 000' }, { label: 'GYM', amt: 'R399', fee: true }, { label: 'INSURANCE', amt: 'R289' }, { label: 'STREAMING', amt: 'R150', fee: true }] });
  const il = small(S, 'AN EXAMPLE STATEMENT', 1100, 1000); return { n, st, il, k: at('gym') };
}, (s, lt) => { L5.pop(s.n, lt, 0, { bob: 4 }); L5.pop(s.st, lt, .1, { bob: 3 }); s.st.hl(clamp((lt - s.k + .3) / 2.5)); s.il.set(lt, .6); });

cut(N('if it isnt a need and you', 491.5), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const pt = L5.priceTag(S.sub, { x: 760, y: 400, s: 1.5, text: 'GYM R399', col: ORANGE }); const st = L5.stamp(S.ui, 'CANCELLED', { x: 760, y: 640, size: 110, col: RED, rot: -10 }); const c = chip(S, 'NOT A NEED + NOT USED', 1460, 520, '#fff', 44); cue(a + at('cancel'), 'stamp', .16);
  return { pt, st, c, k: at('cancel') };
}, (s, lt, t) => { L5.pop(s.pt, lt, 0, { bob: 4, sway: 4 }); s.pt.tick(t); s.st.set(lt, s.k - .1); s.c.set(lt, .4); });

cut(N('one forgotten 150', 494.9), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const pt = L5.priceTag(S.sub, { x: 520, y: 420, s: 1.2, text: 'R150', col: '#c9cbe8' }); const m = L5.monthTrack(S.sub, { x: 1000, y: 700, n: 12, cols: 12, dx: 80, dy: 80, col: RED, r: 30 }); const b = big(S, 'R1 800 A YEAR', { x: 1260, y: 400, size: 130, color: RED });
  return { pt, m, b, k: at('1800') };
}, (s, lt, t) => { L5.pop(s.pt, lt, 0, { bob: 4, sway: 3 }); s.pt.tick(t); L5.pop(s.m, lt, .2, { bob: 1 }); s.m.set(clamp((lt - .3) / 2.5)); s.b.set(lt, s.k - .2); });

// =====================================================================================================
// RECAP (purple / night): the split, the order, the days, Palesa in a year, the next guide
// =====================================================================================================
cut(N('lets recap', 500.3), 'purple', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const st = L5.stamp(S.ui, 'RECAP', { x: 1260, y: 420, size: 140, col: GOLD, rot: -4, bg: 'rgba(20,10,40,.5)' }); cue(a, 'whoosh', .3); const f = palesa(S.sub, { x: 600, y: 1000, s: 1.25 }); return { st, f };
}, (s, lt, t) => { s.st.set(lt, .1); s.f.set(t, { pose: 'point', expr: 'smile' }); }, { chap: true });

cut(N('fifty percent needs thirty percent', 503.0), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const cs = [['50%', NEED], ['30%', WANT], ['20%', FUT]].map((c, i) => L5.coin(S.sub, { x: 520 + i * 440, y: 520, r: 150, col: c[1], label: c[0] }));
  const ls = ['NEEDS', 'WANTS', 'YOUR FUTURE'].map((t2, i) => chip(S, t2, 520 + i * 440, 760, '#fff', 46)); return { cs, ls, ks: [0, at('thirty percent'), at('twenty percent')] };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, s.ks[i] - .3, { bob: 5 })); s.ls.forEach((c, i) => c.set(lt, s.ks[i])); });

cut(N('on 15000 rand thats', 507.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 50 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 90, s: .9, pay: 'R15 000', parts: [{ pct: 50, label: 'NEEDS', val: 'R7 500', col: NEED }, { pct: 30, label: 'WANTS', val: 'R4 500', col: WANT }, { pct: 20, label: 'FUTURE', val: 'R3 000', col: FUT }] });
  return { sp, ks: [at('7500'), at('4500'), at('3000')] };
}, (s, lt, t) => { L5.pop(s.sp, lt, 0, { bob: 2 }); s.sp.flow(t, 1); s.sp.fill(clamp(lt / 2)); s.sp.vals.forEach((v, i) => v.setAttribute('opacity', clamp((lt - s.ks[i] + .2) / .3))); });

cut(N('when needs are bigger take', 514.2), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ja = L5.jar(S.sub, { x: 520, y: 940, s: 1.0, col: NEED }); const jb = L5.jar(S.sub, { x: 1000, y: 940, s: .8, col: WANT }); const jc = L5.jar(S.sub, { x: 1480, y: 940, s: .9, col: FUT }); const sh = L5.shield(S.sub, { x: 1480, y: 380, s: .45, col: GOLD, label: '✓', fs: 120 });
  const ar = sv('path', { d: 'M940,500 Q760,380 600,500', stroke: '#fff', 'stroke-width': 16, fill: 'none', 'stroke-linecap': 'round' }, S.sub.svg); ar.style.strokeDasharray = 500; const c = chip(S, 'FROM WANTS, NOT FROM YOUR FUTURE', 960, 160, GOLD, 46);
  return { ja, jb, jc, sh, ar, c, k: at('not from') };
}, (s, lt) => { L5.pop(s.ja, lt, 0, { bob: 2 }); s.ja.level(.85); L5.pop(s.jb, lt, .1, { bob: 2 }); s.jb.level(.2); L5.pop(s.jc, lt, .2, { bob: 2 }); s.jc.level(.5); s.ar.style.strokeDashoffset = 500 * (1 - clamp((lt - .5) / .6)); L5.pop(s.sh, lt, s.k - .2, { bob: 4 }); s.c.set(lt, .3); });

cut(N('use the twenty for a small', 518.6), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const ds = [1, 2, 3].map(i => door(S.sub, { x: 460 + (i - 1) * 500, y: 980, s: .85, col: ['#5a24a8', '#c0203a', '#1a7a5a'][i - 1], label: String(i) })); const ls = ['EMERGENCY FUND', 'EXPENSIVE DEBT', 'SAVING'].map((t2, i) => chip(S, t2, 460 + i * 500, 230, '#fff', 42));
  return { ds, ls, ks: [at('small emergency'), at('expensive'), at('saving')] };
}, (s, lt) => { s.ds.forEach((d, i) => { L5.pop(d, lt, 0, { bob: 1 }); d.open(clamp((lt - s.ks[i]) / .6)); }); s.ls.forEach((c, i) => c.set(lt, s.ks[i])); });

cut(N('and this january budget for the days', 524.2), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const m = L5.monthTrack(S.sub, { x: 760, y: 560, n: 49, cols: 7, dx: 96, dy: 96, col: GOLD, lastCol: GREEN, r: 32 }); const b = big(S, 'DAYS UNTIL PAYDAY', { x: 1480, y: 300, size: 80, color: '#fff' }); const c = chip(S, 'NOT DAYS IN THE MONTH', 1480, 420, GOLD, 40); const p = photo(S, 'cal', { x: 1480, y: 720, w: 420, h: 360, rot: 2 });
  return { m, b, c, p };
}, (s, lt) => { s.p.set(lt, .3); L5.pop(s.m, lt, 0, { bob: 1 }); s.m.set(clamp(lt / 2.5)); s.b.set(lt, .1); s.c.set(lt, .6); });

cut(N('palesas january will be tight', 529.1), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.06, x0: -30, x1: 30 }, stars: 20 }, (S, at, a) => {
  const f = palesa(S.sub, { x: 0, y: 1000, s: 1.2 }); const d = daughter(S.sub, { x: 0, y: 1000, s: .78 }); const h = L5.house(S.sub, { x: 1560, y: 900, s: .7 }); return { f, d, h };
}, (s, lt, t) => { s.f.set(t, { walk: t * 6, x: 500 + lt * 120, expr: 'smile' }); s.d.set(t, { walk: t * 7, x: 680 + lt * 120, expr: 'smile' }); L5.pop(s.h, lt, 0, { bob: 1 }); });

cut(N('but in a year shell have', 531.4), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 560, y: 980, s: 1.4, col: FUT }); const b = big(S, 'R18 000', { x: 560, y: 230, size: 130, color: GOLD }); const cd = L5.card(S.sub, { x: 1360, y: 520, s: 1.0, col: '#c04ae0', label: 'STORE CARD' });
  const c = chip(S, 'A SMALLER BALANCE', 1360, 820, '#fff', 46); return { j, b, cd, c, k: at('smaller') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(1); s.b.set(lt, .4); const q = clamp((lt - s.k + .2) / .8); L5.T(s.cd, 1360, 520 + Math.sin(lt * 2) * 6, 0, 1 - .4 * E.ioC(q)); s.c.set(lt, s.k); });

cut(N('thats what the rule is for', 536.2), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 }, stars: 20 }, (S, at, a) => {
  const f = palesa(S.sub, { x: 820, y: 1000, s: 1.3 }); const d = daughter(S.sub, { x: 1100, y: 1000, s: .85 }); const b = big(S, '50/30/20', { x: 960, y: 200, size: 140, color: GOLD }); return { f, d, b };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'smile' }); s.d.set(t + 1, { pose: 'wave', expr: 'smile' }); s.b.set(lt, .1); });

cut(N('so where should that 18000', 537.8), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 760, y: 960, s: 1.3, col: FUT }); const b = big(S, 'WHERE SHOULD IT SIT?', { x: 960, y: 180, size: 90, color: '#fff' }); const q = big(S, '?', { x: 1380, y: 560, size: 260, color: GOLD }); return { j, b, q };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(1); s.b.set(lt, .1); s.q.set(lt, .4); });

cut(N('our guide on savings accounts', 541.2), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 560, y: 760, s: 1.0 }); const pl = L5.pool(S.sub, { x: 1360, y: 820, s: .6 }); const c = chip(S, 'SAVINGS · MONEY MARKET · FIXED DEPOSIT', 960, 220, GOLD, 44); const c2 = chip(S, 'WATCH IT NEXT', 960, 330, '#fff', 44);
  return { lb, pl, c, c2, k: at('watch it next') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 3 }); s.lb.tick(t); s.lb.lock(clamp(lt / 1.5)); L5.pop(s.pl, lt, .3, { bob: 2 }); s.pl.tick(t); s.c.set(lt, .2); s.c2.set(lt, s.k - .2); });

cut(N('this is general information', 548.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const b = big(S, 'GENERAL INFORMATION', { x: 960, y: 420, size: 110, color: '#fff' }); const c = chip(S, 'NOT FINANCIAL ADVICE', 960, 580, GOLD, 56); const co = L5.coin(S.sub, { x: 960, y: 820, r: 90, label: '0' }); return { b, c, co };
}, (s, lt) => { s.b.set(lt, .1); s.c.set(lt, .5); L5.pop(s.co, lt, .3, { bob: 5 }); });

cut(N('if this helped subscribe', 551.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 70 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 450, r: 180, label: '0' }); const b = big(S, 'MONEY FROM ZERO', { x: 960, y: 760, size: 110, color: GOLD }); const s2 = chip(S, 'SUBSCRIBE', 960, 900, RED, 56); return { c, b, s2, k: at('subscribe') };
}, (s, lt) => { L5.T(s.c, 960, 450 + Math.sin(lt * 2) * 10, 0, 1, .6 + .4 * Math.cos(lt * 3)); s.b.set(lt, .1); s.s2.set(lt, s.k); });

cut(N('new shorts every day', 554.2), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const ph = L5.phone(S.sub, { x: 620, y: 560, s: .8, w: 380, h: 680, glow: GOLD, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#2a0630' }, g); sv('circle', { cx: W / 2, cy: H / 2, r: 90, fill: GOLD }, g); sv('path', { d: `M${W / 2 - 30},${H / 2 - 45} L${W / 2 + 45},${H / 2} L${W / 2 - 30},${H / 2 + 45}Z`, fill: '#2a0630' }, g); L5.txt(g, 'SHORT', { x: W / 2, y: H - 80, 'font-size': 56, fill: '#fff' }); return null; } }); const c = cal(S.sub, { x: 1300, y: 560, s: .8, top: 'EVERY WEEK', bigT: '1', sub: 'FULL GUIDE', col: '#5a24a8' });
  const c1 = chip(S, 'SHORTS EVERY DAY', 620, 150, '#fff', 44); const c2 = chip(S, 'A FULL GUIDE EVERY WEEK', 1300, 150, GOLD, 44); return { ph, c, c1, c2, k: at('a full guide') };
}, (s, lt, t) => { L5.pop(s.ph, lt, 0, { bob: 4 }); L5.pop(s.c, lt, s.k - .3, { bob: 3 }); s.c1.set(lt, .2); s.c2.set(lt, s.k); });


// ---------- extra cuts so no picture runs over ~6 s ----------
cut(N('what to do when your needs', 51.6), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 700, y: 960, s: 1.35, col: NEED }); const c = chip(S, 'NEEDS OVER HALF YOUR PAY?', 1340, 460, '#fff', 50); const w = L5.warn(S.sub, { x: 1340, y: 760, s: .7, label: '!' }); return { j, c, w };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.95); s.c.set(lt, .2); L5.pop(s.w, lt, .5, { bob: 4, sway: 4 }); });


cut(N('where the twenty percent should', 54.8), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'pen', { x: 640, y: 520, w: 760, h: 500, rot: -2 }); const j = L5.jar(S.sub, { x: 1420, y: 900, s: .9, col: FUT }); const c1 = chip(S, 'WHERE THE 20% GOES', 1420, 330, FUT, 46); const c2 = chip(S, '+ 4 STEPS', 1420, 440, '#fff', 46);
  return { p, j, c1, c2, k: at('four steps') };
}, (s, lt) => { s.p.set(lt, 0); L5.pop(s.j, lt, .1, { bob: 2 }); s.j.level(.4); s.c1.set(lt, .2); s.c2.set(lt, s.k - .2); });

cut(N('and 1600 rand', 166.5), 'purple', { ground: 'none', cam: { z0: 1.22, z1: 1.3, x0: 240, x1: 280, y0: -10, y1: 10 }, stars: 40 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 90, s: .9, pay: 'R8 000', parts: [{ pct: 50, label: 'NEEDS', val: 'R4 000', col: NEED }, { pct: 30, label: 'WANTS', val: 'R2 400', col: WANT }, { pct: 20, label: 'FUTURE', val: 'R1 600', col: FUT }] }); return { sp };
}, (s, lt, t) => { s.sp.flow(t, 1); s.sp.fill(1); });

cut(N('and 5000 rand the percentages', 174.6), 'navy', { ground: 'none', cam: { z0: 1.22, z1: 1.3, x0: 240, x1: 280, y0: -10, y1: 10 }, stars: 40 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 90, s: .9, pay: 'R25 000', parts: [{ pct: 50, label: 'NEEDS', val: 'R12 500', col: NEED }, { pct: 30, label: 'WANTS', val: 'R7 500', col: WANT }, { pct: 20, label: 'FUTURE', val: 'R5 000', col: FUT }] }); return { sp };
}, (s, lt, t) => { s.sp.flow(t, 1); s.sp.fill(1); });

cut(N('for palesa thats about 9800', 350.2), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const st = L5.statement(S.sub, { x: 700, y: 560, s: .9, title: 'ONE MONTH OF NEEDS', col: '#0a7a8c', rows: [{ label: 'RENT', amt: 'R4 000' }, { label: 'TAXIS', amt: 'R1 920' }, { label: 'ELECTRICITY', amt: 'R1 263' }, { label: 'FOOD', amt: 'R2 600' }] }); st.total('≈ R9 800');
  const sh = L5.shield(S.sub, { x: 1440, y: 520, s: .8, col: GOLD, label: 'TARGET', fs: 70 }); return { st, sh };
}, (s, lt) => { L5.pop(s.st, lt, 0, { bob: 3 }); L5.pop(s.sh, lt, .3, { bob: 4 }); });

cut(N('so she gets there in under', 358.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const m = L5.monthTrack(S.sub, { x: 760, y: 540, n: 7, cols: 7, dx: 150, dy: 100, col: FUT, r: 56 }); const b = big(S, 'UNDER 7 MONTHS', { x: 960, y: 260, size: 120, color: GOLD }); const c = small(S, 'R9 800 ÷ R1 500 = 6.5 MONTHS', 960, 760);
  return { m, b, c };
}, (s, lt) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.set(clamp(lt / 1.4)); s.b.set(lt, .1); s.c.set(lt, .5); });

cut(N('needed sixtyfive percent of their', 394.9), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 20 }, (S, at, a) => {
  const ps = [0, 1, 2, 3, 4].map(i => person(S.sub, 50 + i, [PINK, CYAN, YEL, ORANGE, GREEN][i], { x: 420 + i * 270, y: 1000, s: .95 })); const b = big(S, '65% OF PAY → DEBT', { x: 960, y: 220, size: 110, color: RED }); const c = small(S, 'PEOPLE WHO APPLIED FOR DEBT COUNSELLING, Q3 2026', 960, 340); const lg = logo(S, 'debt', { x: 1700, y: 470, w: 260, h: 146, from: 'right' });
  return { ps, b, c, lg };
}, (s, lt, t) => { s.lg.set(lt, .3); s.ps.forEach((p, i) => p.set(t + i, { pose: i % 2 ? 'sad' : 'think', expr: 'o' })); s.b.set(lt, .1); s.c.set(lt, .4); });

cut(N('on a fiftythirtytwenty budget thats', 400.3), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 900, s: 1.0, w: 1300, col: RED }); const bcc = L5.ballChain(S.sub, { x: 0, y: 0, s: 1, label: 'DEBT' }); ss.left.appendChild(bcc); L5.T(bcc, -200, 0, 0, 1.2); const jn = L5.jar(S.sub, { x: 0, y: 0, s: .5, col: NEED }); ss.right.appendChild(jn); L5.T(jn, 0, 0, 0, .5); const c1 = chip(S, 'DEBT 65%', 470, 360, RED, 50); const c2 = chip(S, 'NEEDS 50%', 1450, 360, NEED, 50); return { ss, c1, c2 };
}, (s, lt) => { L5.pop(s.ss, lt, 0, { bob: 1 }); s.ss.tilt(-E.ioC(clamp(lt / 1.2))); s.c1.set(lt, .2); s.c2.set(lt, .4); });

cut(N('15000 rand over fortynine days', 442.3), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const st = stack(S.sub, { x: 520, y: 860, n: 10, r: 70 }); const b = big(S, 'R15 000 ÷ 49', { x: 1260, y: 460, size: 140, color: '#fff' }); const c = chip(S, 'DAYS, NOT 31', 1260, 640, GOLD, 50); return { st, b, c };
}, (s, lt) => { s.st.show(clamp(lt / 1)); s.b.set(lt, .1); s.c.set(lt, .6); });

cut(N('gym insurance subscriptions', 488.3), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ts = [['GYM', ORANGE], ['INSURANCE', CYAN], ['SUBSCRIPTIONS', PINK]].map((v, i) => L5.priceTag(S.sub, { x: 460 + i * 500, y: 420, s: 1.0, text: v[0], col: v[1] })); const c = chip(S, 'FORGOTTEN DEBIT ORDERS?', 960, 860, '#fff', 50);
  return { ts, c, ks: [0, at('insurance'), at('subscriptions')] };
}, (s, lt, t) => { s.ts.forEach((p, i) => { L5.pop(p, lt, s.ks[i] - .1, { bob: 4, sway: 4 }); p.tick(t + i); }); s.c.set(lt, 1.6); });

cut(N('and 3000 rand when needs', 512.2), 'purple', { ground: 'none', cam: { z0: 1.25, z1: 1.32, x0: 260, x1: 300, y0: -10, y1: 10 }, stars: 40 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 90, s: .9, pay: 'R15 000', parts: [{ pct: 50, label: 'NEEDS', val: 'R7 500', col: NEED }, { pct: 30, label: 'WANTS', val: 'R4 500', col: WANT }, { pct: 20, label: 'FUTURE', val: 'R3 000', col: FUT }] }); return { sp };
}, (s, lt, t) => { s.sp.flow(t, 1); s.sp.fill(1); });

cut(N('shows where 10000 rand earns', 545.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const tp = L5.tap(S.sub, { x: 760, y: 360, s: 1.0, drop: GOLD, fall: 380 }); const j = L5.jar(S.sub, { x: 760, y: 980, s: 1.0, col: FUT }); const b = big(S, 'R10 000', { x: 1380, y: 440, size: 160, color: GOLD }); const c = chip(S, 'WHERE IT EARNS MOST', 1380, 620, '#fff', 48);
  return { tp, j, b, c };
}, (s, lt, t) => { L5.pop(s.tp, lt, 0, { bob: 1 }); s.tp.tick(t, 2); L5.pop(s.j, lt, .1, { bob: 2 }); s.j.level(.3 + clamp(lt / 3) * .4); s.b.set(lt, .2); s.c.set(lt, .6); });

cut(N('and a full guide like', 556.7), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 70 }, (S, at, a) => {
  const c = cal(S.sub, { x: 760, y: 560, s: .9, top: 'EVERY WEEK', bigT: '1', sub: 'FULL GUIDE', col: '#5a24a8' }); const co = L5.coin(S.sub, { x: 1360, y: 480, r: 150, label: '0' }); const b = big(S, 'MONEY FROM ZERO', { x: 1360, y: 760, size: 80, color: GOLD });
  return { c, co, b };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); L5.T(s.co, 1360, 480 + Math.sin(lt * 2) * 8, 0, 1, .6 + .4 * Math.cos(lt * 3)); s.b.set(lt, .2); });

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
const T_END_A = N('this is general information', 548.5);
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 63 || (t > N('so how do you set this up', 428.8) && t < T_END_A)) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
window.META = { music: { style: 'doc', drop: N('lets start from zero', 61.6), end: END, breaks: [[N('now lets do palesas january', 189.7), N('now lets do palesas january', 189.7) + 1.6], [N('so what should palesas 3000', 329.6), N('so what should palesas 3000', 329.6) + 1.6], [N('lets recap', 500.3), N('lets recap', 500.3) + 1.4]] } };
