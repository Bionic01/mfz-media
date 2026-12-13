/* Money From Zero main18: African Bank explained (story, Look v5 bright flat 2D). One cut() per shot, timed with N(phrase, near).
   Sipho is an illustration. No real people drawn (Advocate Myburgh and the CEO are empty chairs with nameplates), no real banknotes (stylised notes only).
   Real logos (African Bank, SARB, CODI from Rodney's Drive folder) on clean cards only while the voice names them; Ellerines (brand gone) as a name card.
   Real photos (Unsplash licence, credited on the card and in the description). Source receipts: SARB Governor's statement 10 Aug 2014,
   Myburgh report (2016), Mail & Guardian/GroundUp 12 May 2015, African Bank interim results 2026, Sunday World 25 Jun 2026, NCA regulation 42.
   New props for this video in engine/look5.js: sofa, splitBank (good bank / bad bank), ballChain (a debt that follows you). */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv, el } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main18_african_bank/';
const IMG = BASE + 'img/';
const WORDS = C.loadJSON(BASE + 'words_all.json');
const VW = WORDS.map(w => ({ w: w[0].toLowerCase().replace(/[^a-z0-9]/g, ''), a: w[1], b: w[2] }));
function N(phrase, near = 0, min = -1) {
  const k = phrase.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean); let best = null;
  for (let i = 0; i < VW.length; i++) { if (VW[i].a < min) continue; let ok = true; for (let j = 0; j < k.length; j++) if (!VW[i + j] || VW[i + j].w !== k[j]) { ok = false; break; } if (ok && (!best || Math.abs(VW[i].a - near) < Math.abs(best.a - near))) best = VW[i]; }
  if (!best) { console.warn('word not found: ' + phrase + ' near ' + near); return near; } return best.a;
}
C.initFX({ grain: .06, vignette: .32 });
const GOLD = L5.accent(); const RED = '#ff3d5a', GREEN = '#3fe68a', CYAN = '#47e3ff', PINK = '#ff5fa2', ORANGE = '#ff8f3a', YEL = '#ffd84a', LILAC = '#b48aff', BLUE = '#3a4fd0';
const CUTS = [];
function cut(a, pal, so, build, upd, opts = {}) { CUTS.push({ a, pal, so, build, upd, opts }); }
const chip = (S, text, x, y, bg, size = 60) => L5.tag(S.ui, text, { x, y, size, bg });
const big = (S, html, o) => L5.big(S.ui, html, o);
const FLAG = (S, code, x, y, r = 40) => { const g = L5.grp(S.sub, x, y, 1); C.flag(g, S.sub.defs, code, { r }); return g; };
const LOGO = { ab: [IMG + 'logo_africanbank.png', 560, 230], sarb: [IMG + 'logo_sarb.png', 420, 290], codi: [IMG + 'logo_codi.png', 330, 330] };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k][0], Object.assign({ w: LOGO[k][1], h: LOGO[k][2] }, o));
const PH = {
  room: ['ph_room.jpg', 'Photo: Albero Furniture Bratislava / Unsplash'], sofa: ['ph_sofa.jpg', 'Photo: Jean-Philippe Delberghe / Unsplash'], sofa2: ['ph_sofa2.jpg', 'Photo: Spacejoy / Unsplash'],
  pretoria: ['ph_pretoria.jpg', 'Pretoria. Photo: Gauta Nkwe / Unsplash'], building: ['ph_building.jpg', 'Pretoria. Photo: Sipho Ndebele / Unsplash'], road: ['ph_road.jpg', 'Pretoria. Photo: Kuhle Baloyi / Unsplash'],
  jhb: ['ph_jhb.jpg', 'Johannesburg. Photo: Simon Hurry / Unsplash'] };
const photo = (S, k, o = {}) => L5.photo(S.ui, IMG + PH[k][0], Object.assign({ credit: PH[k][1] }, o));
/** a name card for a brand whose logo file we don't have (Ellerines: the brand no longer exists) */
const nameCard = (S, name, o = {}) => { const e = L5.tag(S.ui, name, Object.assign({ size: 76, bg: '#ffffff', color: '#1b1533' }, o)); e.style.borderRadius = '24px'; e.style.padding = '26px 46px'; return e; };
// ---------- people ----------
const sipho = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#5a3824', shirt: '#2f4fa8', pants: '#1b2346', cap: '#1b2346', hairC: '#140c08', seed: 3 }, o));
const person = (L, seed, shirt, o = {}) => L5.figure(L, Object.assign({ seed, shirt, pants: ['#22305e', '#3a1f5a', '#1f4f5a'][seed % 3] }, o));
// ---------- small helpers ----------
function cal(L, { x = 960, y = 540, s = 1, top = 'AUGUST 2014', bigT = '10', sub = 'SUNDAY', col = '#e0245e' } = {}) {
  const g = L5.grp(L, x, y, s); sv('rect', { x: -230 + 14, y: -260 + 20, width: 460, height: 520, rx: 40, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -230, y: -260, width: 460, height: 520, rx: 40, fill: '#fff8ec' }, g); sv('rect', { x: -230, y: -260, width: 460, height: 130, rx: 40, fill: col }, g); sv('rect', { x: -230, y: -170, width: 460, height: 40, fill: col }, g);
  L5.txt(g, top, { x: 0, y: -180, 'font-size': 56, fill: '#fff', 'letter-spacing': 3 }); g.big = L5.txt(g, bigT, { x: 0, y: 130, 'font-size': 230, fill: '#1b1533' }); L5.txt(g, sub, { x: 0, y: 215, 'font-size': 44, fill: '#7a6bb0', 'letter-spacing': 4 });
  [-120, 120].forEach(dx => sv('rect', { x: dx - 16, y: -290, width: 32, height: 70, rx: 16, fill: '#c9cbe8' }, g)); return g;
}
/** a clock face; g.tick(t, h) */
function clock(L, { x = 960, y = 540, s = 1, col = '#ffd84a' } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); sv('circle', { cx: 12, cy: 18, r: 190, fill: '#000', opacity: .3 }, g); sv('circle', { cx: 0, cy: 0, r: 190, fill: L5.fill(d, col) }, g); sv('circle', { cx: 0, cy: 0, r: 160, fill: '#fffdf6' }, g);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; sv('circle', { cx: Math.sin(a) * 130, cy: -Math.cos(a) * 130, r: i % 3 ? 7 : 12, fill: '#1b1533' }, g); }
  const hh = sv('rect', { x: -9, y: -80, width: 18, height: 90, rx: 9, fill: '#1b1533' }, g); const mm = sv('rect', { x: -6, y: -125, width: 12, height: 135, rx: 6, fill: '#e0245e' }, g); sv('circle', { cx: 0, cy: 0, r: 14, fill: '#1b1533' }, g);
  g.tick = (t, h = 4) => { hh.setAttribute('transform', `rotate(${(h * 30 + Math.sin(t) * 2).toFixed(2)})`); mm.setAttribute('transform', `rotate(${((t * 40) % 360).toFixed(2)})`); }; return g;
}
/** a loan agreement (doc) with an amount line */
function loan(L, { x = 960, y = 540, s = 1, amt = 'R20 000', col = '#e0245e', title = 'LOAN' } = {}) {
  const g = L5.doc(L, { x, y, s, w: 420, h: 540, title, accentC: col, lines: 5 }); L5.txt(g, amt, { x: 0, y: 200, 'font-size': 84, fill: '#1b1533' }); return g;
}
/** a payslip */
function payslip(L, { x = 960, y = 540, s = 1 } = {}) {
  const g = L5.doc(L, { x, y, s, w: 380, h: 300, title: 'PAYSLIP', accentC: '#2fb36a', lines: 3 }); return g;
}
/** a red cross mark that draws on */
function cross(L, x, y, r = 120) { const g = L5.grp(L, x, y, 1); const a = sv('path', { d: `M${-r},${-r} L${r},${r}`, stroke: RED, 'stroke-width': 30, 'stroke-linecap': 'round' }, g); const b = sv('path', { d: `M${r},${-r} L${-r},${r}`, stroke: RED, 'stroke-width': 30, 'stroke-linecap': 'round' }, g);
  const len = r * 2.9; [a, b].forEach(p => { p.style.strokeDasharray = len; p.style.strokeDashoffset = len; }); g.draw = q => { a.style.strokeDashoffset = len * (1 - clamp(q * 2)); b.style.strokeDashoffset = len * (1 - clamp(q * 2 - 1)); }; return g; }
/** stylised notes fan */
const notes = (L, x, y, n = 6, w = 240) => { const ns = []; for (let i = 0; i < n; i++) ns.push(L5.note(L, { x, y, w, val: 'R200', col: ['#2fd27f', '#47e3ff', '#ff8f3a'][i % 3] })); return ns; };
const fan = (ns, lt, a, cx, cy, spread = 40) => ns.forEach((g, i) => { const q = E.outB(clamp((lt - a - i * .06) / .4)); const m = ns.length / 2 - .5; const ang = (i - m) * 9 * q; L5.T(g, cx + (i - m) * spread * q, cy - Math.cos(ang / 57) * 30 * q, ang, .9); });
/** horizontal bars: items [{label, v, col, k, txt}] */
function bars(S, items, { x = 520, y = 380, w = 1000, h = 96, gap = 160, max = 10, size = 56 } = {}) {
  const L = S.sub; const out = items.map((it, i) => { const yy = y + i * gap; sv('rect', { x, y: yy, width: w, height: h, rx: h / 2, fill: '#000', opacity: .22 }, L.svg);
    const r = sv('rect', { x, y: yy, width: 0, height: h, rx: h / 2, fill: L5.fill(L.defs, it.col) }, L.svg);
    const lab = L5.tag(S.ui, it.label, { x: x - 30, y: yy + h / 2, size: 42, bg: '#fff' }); lab.style.left = 'auto'; lab.style.right = (1920 - x + 30) + 'px';
    const val = L5.txt(L.svg, '', { x: x + 30, y: yy + h * .7, 'font-size': size, fill: '#fff', 'text-anchor': 'start' }); return { r, lab, val, it }; });
  return { set: lt => out.forEach(o => { const q = E.ioC(clamp((lt - o.it.k) / .9)); const ww = w * o.it.v / max * q; o.r.setAttribute('width', Math.max(0, ww));
    o.val.setAttribute('x', x + Math.max(ww, 0) + 24); o.val.textContent = q > .05 ? o.it.txt : ''; o.lab.set(lt, o.it.k - .4); o.lab.style.transform = o.lab.style.transform.replace('translate(-50%,-50%)', 'translate(0,-50%)'); }) };
}
/** a pie: parts [[value, colour, label]], g.set(q) grows clockwise */
function pie(S, parts, { x = 700, y = 560, r = 300 } = {}) {
  const L = S.sub; const g = L5.grp(L, x, y, 1); sv('circle', { cx: 16, cy: 24, r, fill: '#000', opacity: .28 }, g); const tot = parts.reduce((s, p) => s + p[0], 0);
  const segs = parts.map(p => sv('path', { fill: L5.fill(L.defs, p[1]) }, g)); const labs = parts.map((p, i) => chip(S, p[2], 0, 0, p[1], 40));
  g.set = (lt, a) => { const q = E.ioC(clamp((lt - a) / 1.2)); let acc = 0; parts.forEach((p, i) => { const a0 = acc / tot * Math.PI * 2 * q, a1 = (acc + p[0]) / tot * Math.PI * 2 * q; acc += p[0];
      const large = a1 - a0 > Math.PI ? 1 : 0; const P = a => [Math.sin(a) * r, -Math.cos(a) * r];
      segs[i].setAttribute('d', a1 - a0 < .001 ? '' : `M0,0 L${P(a0)[0].toFixed(1)},${P(a0)[1].toFixed(1)} A${r},${r} 0 ${large} 1 ${P(a1)[0].toFixed(1)},${P(a1)[1].toFixed(1)}Z`);
      const am = (a0 + a1) / 2; labs[i].style.left = (x + 560) + 'px'; labs[i].style.top = (y - 180 + i * 110) + 'px'; labs[i].set(lt, a + .4 + i * .35); }); };
  return g;
}
/** a row of small people (a crowd), count lights up */
function crowd(L, { x0 = 260, y0 = 560, cols = 14, rows = 4, dx = 100, dy = 130, cols2 = [PINK, CYAN, YEL, ORANGE, GREEN, LILAC] } = {}) {
  const ps = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const g = L5.grp(L, x0 + c * dx + (r % 2) * dx / 2, y0 + r * dy, 1 - r * .0); const col = cols2[(r * 7 + c * 3) % cols2.length];
    sv('rect', { x: -26, y: -40, width: 52, height: 70, rx: 24, fill: L5.fill(L.defs, col) }, g); sv('circle', { cx: 0, cy: -66, r: 24, fill: L5.ballFill(L.defs, ['#6b4429', '#8a5a3c', '#b07a52', '#4e3020'][(r + c) % 4]) }, g); ps.push(g); }
  return { ps, set: (lt, a, dur = 1.5) => ps.forEach((g, i) => { const q = clamp((lt - a - i / ps.length * dur) / .3); L5.T(g, g._x, g._y + Math.sin(lt * 2 + i) * 4 - (1 - E.outB(q)) * 40, 0, Math.max(.001, E.outB(q))); g.setAttribute('opacity', q > 0 ? 1 : 0); }) };
}
/** clipboard of checkboxes */
function clip(L, { x = 960, y = 560, s = 1, items = ['ONE', 'TWO', 'THREE'], col = '#3a4fd0' } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); sv('rect', { x: -330 + 16, y: -400 + 22, width: 660, height: 800, rx: 40, fill: '#000', opacity: .28 }, g);
  sv('rect', { x: -330, y: -400, width: 660, height: 800, rx: 40, fill: L5.fill(d, '#c98a4a') }, g); sv('rect', { x: -290, y: -350, width: 580, height: 720, rx: 24, fill: '#fffdf6' }, g);
  sv('rect', { x: -110, y: -430, width: 220, height: 80, rx: 22, fill: L5.fill(d, '#9aa6c8') }, g);
  g.ticks = items.map((t, i) => { const yy = -220 + i * 200; sv('rect', { x: -240, y: yy - 50, width: 100, height: 100, rx: 20, fill: 'none', stroke: col, 'stroke-width': 10 }, g);
    L5.txt(g, t, { x: -110, y: yy + 22, 'font-size': 58, fill: '#1b1533', 'text-anchor': 'start' });
    const tk = sv('path', { d: `M-225,${yy} L-195,${yy + 32} L-140,${yy - 34}`, fill: 'none', stroke: GREEN, 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); tk.style.strokeDasharray = 140; tk.style.strokeDashoffset = 140; return tk; });
  g.tick = (i, q) => { g.ticks[i].style.strokeDashoffset = 140 * (1 - clamp(q)); }; return g;
}
/** a phone that rings with a caller screen */
function ringer(L, { x = 960, y = 560, s = 1, title = 'COLLECTIONS', sub = 'INCOMING CALL', col = RED } = {}) {
  const p = L5.phone(L, { x, y, s, w: 330, h: 620, glow: col, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#1b1533' }, g);
    const ring = sv('circle', { cx: w / 2, cy: 250, r: 80, fill: col }, g); L5.txt(g, title, { x: w / 2, y: 410, 'font-size': 46, fill: '#fff' }); L5.txt(g, sub, { x: w / 2, y: 460, 'font-size': 28, fill: '#c9cbe8' });
    sv('circle', { cx: w * .28, cy: h - 90, r: 44, fill: RED }, g); sv('circle', { cx: w * .72, cy: h - 90, r: 44, fill: GREEN }, g);
    return t => ring.setAttribute('r', (80 + Math.abs(Math.sin(t * 6)) * 18).toFixed(1)); } });
  return p;
}
/** a seesaw: beam tilts by k */
function seesaw(L, { x = 960, y = 860, s = 1, w = 1200, col = ORANGE } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 20, 300, 26, .35);
  sv('path', { d: 'M-120,0 L0,-200 L120,0Z', fill: L5.fill(d, '#c9cbe8') }, g); const beam = sv('g', { transform: 'translate(0,-210)' }, g);
  sv('rect', { x: -w / 2, y: -24, width: w, height: 48, rx: 24, fill: L5.fill(d, col) }, beam);
  g.left = sv('g', { transform: `translate(${-w / 2 + 130},-30)` }, beam); g.right = sv('g', { transform: `translate(${w / 2 - 130},-30)` }, beam);
  g.tilt = k => beam.setAttribute('transform', `translate(0,-210) rotate(${(k * 9).toFixed(2)})`); return g;
}
/** coin column */
function stack(L, { x = 960, y = 900, n = 10, r = 56, col = GOLD } = {}) { const g = L5.grp(L, x, y, 1); const cs = []; for (let i = 0; i < n; i++) cs.push(L5.coin(L, { parent: g, x: 0, y: -i * r * .42, r, col })); g.show = q => cs.forEach((c, i) => c.setAttribute('opacity', i < q * n ? 1 : 0)); return g; }
/** an ID card */
const idCard = (L, x, y, s = 1) => L5.card(L, { x, y, s, col: '#2fb36a', label: 'ID' });
/** a generic car (side) */
function car(L, { x = 960, y = 880, s = 1, col = '#ff5fa2' } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 0, 300, 26, .35);
  sv('path', { d: 'M-300,-60 L-300,-130 Q-290,-170 -240,-176 L-150,-180 L-80,-270 Q-60,-290 -20,-290 L130,-290 Q170,-290 200,-250 L250,-180 Q300,-170 300,-130 L300,-60Z', fill: L5.fill(d, col) }, g);
  sv('path', { d: 'M-60,-262 L-110,-190 L40,-190 L40,-262Z M70,-262 L70,-190 L210,-190 L170,-250 Q160,-262 140,-262Z', fill: '#bfe9ff', opacity: .9 }, g);
  [-180, 180].forEach(wx => { sv('circle', { cx: wx, cy: -60, r: 64, fill: '#1b1533' }, g); sv('circle', { cx: wx, cy: -60, r: 30, fill: '#c9cbe8' }, g); }); return g; }

// =====================================================================================================
// COLD OPEN (night / sunset): the answer first, Sipho, the question, the lesson up front
// =====================================================================================================
cut(0, 'night', { ground: 'city', cam: { z0: 1.12, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 560, y: 960, s: 1.05, roof: '#2f56c8' }); const l = logo(S, 'ab', { x: 1340, y: 420, from: 'right', caption: 'COLLAPSED · AUGUST 2014' }); return { b, l };
}, (s, lt, t) => { L5.pop(s.b, lt, 0, { bob: 2 }); s.b.tick(t); s.l.set(lt, .1); });

cut(N('the people who had saved', 2.9), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 90 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 960, y: 900, s: 1.1 }); const p1 = person(S.sub, 4, CYAN, { x: 520, y: 990, s: 1.1, female: true }); const p2 = person(S.sub, 6, YEL, { x: 1400, y: 990, s: 1.1 });
  const c = chip(S, 'SAVERS', 960, 200, GREEN, 64); const b = big(S, 'EVERY RAND BACK', { x: 960, y: 320, size: 120, color: '#fff' }); cue(a + at('back'), 'coins', .25);
  return { j, p1, p2, c, b, k: at('every rand back') };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.4 + .5 * clamp((lt - s.k) / 1.2)); const ch = lt > s.k + .2; s.p1.set(t, { pose: ch ? 'cheer' : 'stand' }); s.p2.set(t, { pose: ch ? 'cheer' : 'stand', flip: true }); s.c.set(lt, .1); s.b.set(lt, s.k); });

cut(N('the people who had borrowed', 6.7), 'ember', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const p = person(S.sub, 5, ORANGE, { x: 640, y: 1000, s: 1.3 }); const d = loan(S.sub, { x: 1300, y: 560, s: 1.0, amt: 'R20 000' }); const c = chip(S, 'BORROWERS', 640, 170, RED, 64);
  const b = big(S, 'STILL OWED EVERY RAND', { x: 1300, y: 170, size: 84, color: '#fff' }); return { p, d, c, b, k: at('still') };
}, (s, lt, t) => { s.p.set(t, { pose: lt > s.k ? 'sad' : 'stand', expr: lt > s.k ? 'worried' : 'smile' }); L5.pop(s.d, lt, .2, { bob: 4, sway: 1 }); s.c.set(lt, .1); s.b.set(lt, s.k - .1); }, { in: 'whip' });

cut(N('no one was let off', 10.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 40 }, (S, at, a) => {
  const d = loan(S.sub, { x: 960, y: 560, s: 1.25, amt: 'R20 000' }); const st = L5.stamp(S.ui, 'NO LOAN CANCELLED', { x: 960, y: 560, size: 100, col: RED, rot: -8 }); cue(a + at('loan') , 'stamp', .3);
  return { d, st, k: at('loan') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 3 }); s.st.set(lt, s.k); }, { in: 'flash' });

cut(N('meet sipho', 12.8), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.1, x0: -30, x1: 30 } }, (S, at, a) => {
  const f = sipho(S.sub, { x: 900, y: 1000, s: 1.45 }); const t = chip(S, 'SIPHO', 900, 170, GOLD, 64); const t2 = L5.tag(S.ui, 'AN ILLUSTRATION', { x: 900, y: 250, size: 30, bg: 'rgba(255,255,255,.85)' }); cue(a + .2, 'pop', .3); return { f, t, t2 };
}, (s, lt, t) => { s.f.set(t, { pose: lt > .2 && lt < 1.1 ? 'wave' : 'stand', expr: 'smile' }); s.t.set(lt, .1); s.t2.set(lt, .3); });

cut(N('its august 2014 in polokwane', 14.0), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0, x0: 40, x1: -40 } }, (S, at, a) => {
  const h1 = L5.house(S.sub, { x: 380, y: 900, s: .8, col: ORANGE }); const h2 = L5.house(S.sub, { x: 1540, y: 900, s: .7, col: '#3fe6c8', roof: '#3a4fd0' }); const f = sipho(S.sub, { x: 960, y: 1000, s: 1.15 });
  const c = chip(S, 'POLOKWANE · LIMPOPO', 960, 190, '#fff', 64); const fl = FLAG(S, 'za', 1300, 190, 40); const y = chip(S, 'AUGUST 2014', 960, 290, GOLD, 52); return { h1, h2, f, c, fl, y, k: at('polokwane') };
}, (s, lt, t) => { s.h1.tick(t); s.h2.tick(t); s.f.set(t, { walk: t * 6, x: 760 + lt * 70, expr: 'smile' }); s.y.set(lt, .1); s.c.set(lt, s.k - .1); L5.pop(s.fl, lt, s.k); });

cut(N('hes a security guard', 16.9), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const b = L5.tower(S.sub, { x: 1350, y: 980, s: 1.0, col: '#5a24a8' }); const f = sipho(S.sub, { x: 760, y: 1000, s: 1.4 }); const c = chip(S, 'SECURITY GUARD', 760, 170, GOLD, 60); return { b, f, c, k: at('security') };
}, (s, lt, t) => { s.b.tick(t); s.f.set(t, { pose: 'hips', expr: 'smile' }); s.c.set(lt, s.k - .1); });

cut(N('he has 8000 rand saved', 18.6), 'teal', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 640, y: 860, s: 1.05, label: 'FIXED DEPOSIT' }); const b = big(S, 'R8 000 SAVED', { x: 1340, y: 420, size: 140, color: GOLD }); const c = chip(S, 'FIXED DEPOSIT', 1340, 580, '#fff', 56);
  cue(a + at('8000'), 'coin', .25); return { lb, b, c, k: at('8000'), kf: at('fixed') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.months(clamp(lt / 3)); s.lb.lock(clamp((lt - s.kf) / .4)); s.lb.tick(t); s.b.set(lt, s.k - .2); s.c.set(lt, s.kf); });

cut(N('at african bank and', 21.3), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 600, y: 860, s: 1.0, label: 'R8 000' }); const l = logo(S, 'ab', { x: 1340, y: 460, from: 'right', caption: 'SIPHO’S BANK' }); return { lb, l };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.months(1); s.lb.lock(1); s.lb.tick(t); s.l.set(lt, 0); });

cut(N('hes paying off', 22.9), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const d = loan(S.sub, { x: 620, y: 560, s: 1.05, amt: 'R20 000' }); const f = sipho(S.sub, { x: 1320, y: 1010, s: 1.2 }); const b = big(S, 'R20 000 LOAN', { x: 1320, y: 200, size: 110, color: '#fff' }); const c = chip(S, 'SAME BANK', 1320, 330, GOLD, 52);
  return { d, f, b, c, k: at('20000'), ks: at('same bank') };
}, (s, lt, t) => { L5.pop(s.d, lt, 0, { bob: 4, sway: 1 }); s.f.set(t, { pose: 'think', expr: 'neutral', flip: true }); s.b.set(lt, s.k - .2); s.c.set(lt, s.ks - .2); });

cut(N('on sunday the tenth', 27.0), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.1 }, stars: 90 }, (S, at, a) => {
  const c = cal(S.sub, { x: 620, y: 560, s: 1.05, top: 'AUGUST 2014', bigT: '10', sub: 'SUNDAY' }); const k = clock(S.sub, { x: 1320, y: 520, s: 1.1 }); const t = chip(S, '4 PM', 1320, 820, GOLD, 60);
  cue(a + at('four'), 'tick', .25); return { c, k, t, k4: at('four') };
}, (s, lt, t) => { L5.pop(s.c, lt, 0, { bob: 3 }); L5.pop(s.k, lt, .3, { bob: 3 }); s.k.tick(t, 4); s.t.set(lt, s.k4); });

cut(N('the government takes control', 30.3), 'night', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 960, y: 960, s: 1.15, roof: '#2f56c8', lights: false }); const r = L5.rope(S.sub, { x1: 380, x2: 1540, y: 900, col: RED, posts: 5 }); const c = chip(S, 'GOVERNMENT STEPS IN', 960, 170, RED, 62); cue(a + at('control'), 'thud', .3);
  return { b, r, c, k: at('control') };
}, (s, lt, t) => { L5.pop(s.b, lt, 0, { bob: 1 }); s.b.tick(t); s.r.tick(t, clamp((lt - s.k + .3) / .8)); s.c.set(lt, s.k - .3); }, { in: 'whip' });

cut(N('so which of siphos', 33.2), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 960, y: 1010, s: 1.25 }); const lb = L5.lockbox(S.sub, { x: 420, y: 760, s: .7, label: 'R8 000' }); const d = loan(S.sub, { x: 1500, y: 540, s: .8 });
  const q = big(S, 'WHICH IS BIGGER?', { x: 960, y: 170, size: 110, color: '#fff' }); return { f, lb, d, q, k: at('bigger') };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'neutral' }); L5.pop(s.lb, lt, .1, { bob: 5 }); s.lb.months(1); s.lb.tick(t); L5.pop(s.d, lt, .3, { bob: 5, ph: 1 }); s.q.set(lt, s.k - .4); });

cut(N('the savings he might lose', 36.2), 'purple', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 940, s: 1.0, col: LILAC }); const lb = L5.lockbox(S.sub, { x: 0, y: 0, s: .55, label: 'SAVINGS' }); ss.left.appendChild(lb); L5.T(lb, 0, -140, 0, .55);
  const d = loan(S.sub, { x: 0, y: 0, s: .45 }); ss.right.appendChild(d); L5.T(d, 0, -140, 0, .45);
  const c1 = chip(S, 'THE SAVINGS HE MIGHT LOSE', 560, 250, '#fff', 46); const c2 = chip(S, 'THE LOAN HE STILL OWES', 1360, 250, RED, 46); return { ss, lb, c1, c2, k: at('or the loan') };
}, (s, lt, t) => { s.ss.tilt(Math.sin(lt * 1.6) * .8); s.lb.months(1); s.lb.tick(t); s.c1.set(lt, .1); s.c2.set(lt, s.k - .2); });

cut(N('the answer surprises', 40.0), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 70 }, (S, at, a) => {
  const ln = L5.lens(S.sub, { x: 940, y: 540, s: 2.9 }); const b = big(S, 'THE MOST USEFUL<br>MONEY LESSON', { x: 960, y: 560, size: 120, color: '#fff' }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.0'; cue(a + at('lesson'), 'chime', .2);
  return { ln, b, k: at('most useful') };
}, (s, lt) => { L5.pop(s.ln, lt, 0, { bob: 6, sway: 3 }); s.b.set(lt, s.k - .3); });

cut(N('here it is up front', 45.9), 'sunset', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 640, y: 960, s: .95 }); const w = big(S, 'WHEN A LENDER FAILS...', { x: 1240, y: 300, size: 96, color: '#fff', width: 1100 }); cue(a + at('fails'), 'whoosh_low', .25);
  return { b, w, k: at('when a lender') };
}, (s, lt, t) => { const tilt = clamp((lt - s.k - 1.2) / 1.2); L5.T(s.b, 640 + tilt * 60, 960, tilt * 14, .95); s.b.tick(t); s.w.set(lt, s.k - .2); });

cut(N('your debt doesnt fail', 48.6), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const f = sipho(S.sub, { x: 700, y: 930, s: 1.15 }); const bc = L5.ballChain(S.sub, { x: 730, y: 915, s: 1.1, label: 'DEBT' }); const w = big(S, 'YOUR DEBT DOESN’T FAIL', { x: 1240, y: 260, size: 90, color: GOLD, width: 1100 });
  cue(a + .3, 'thud', .25); return { f, bc, w };
}, (s, lt, t) => { s.f.set(t, { walk: t * 5, x: 640 + lt * 40, expr: 'worried' }); L5.T(s.bc, 670 + lt * 40, 915, 0, 1.1); s.bc.tick(t, -lt * 6); s.w.set(lt, .1); });

cut(N('your savings can be protected', 50.9), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 760, y: 500, s: 1.05, col: '#3fe6c8', label: 'SAVINGS', fs: 70 }); const j = L5.jar(S.sub, { x: 330, y: 980, s: .6 }); const c = big(S, 'CAN BE PROTECTED', { x: 1340, y: 480, size: 100, color: '#fff', width: 900 });
  cue(a + at('protected'), 'chime', .2); return { sh, j, c, k: at('protected') };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4 }); L5.pop(s.j, lt, .2, { bob: 2 }); s.j.level(.7); s.c.set(lt, s.k - .2); });

cut(N('your loan never is', 53.0), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const d = loan(S.sub, { x: 700, y: 560, s: 1.15 }); const b = big(S, 'YOUR LOAN NEVER IS', { x: 1340, y: 480, size: 96, color: '#fff', width: 900 }); return { d, b, k: at('never') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 3 }); s.b.set(lt, s.k - .2); });

cut(N('by the end of this video', 55.2), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 560, y: 860, s: .8, label: 'SAVINGS' }); const d = loan(S.sub, { x: 1360, y: 540, s: .8 }); const b = big(S, 'WHAT HAPPENS TO BOTH', { x: 960, y: 170, size: 100, color: '#fff' });
  return { lb, d, b, k: at('both') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 3 }); s.lb.months(1); s.lb.tick(t); L5.pop(s.d, lt, .3, { bob: 4, ph: 1 }); s.b.set(lt, s.k - .6); });

cut(N('and the three checks', 58.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 70 }, (S, at, a) => {
  const cl = clip(S.sub, { x: 640, y: 580, s: .9, items: ['CHECK 1', 'CHECK 2', 'CHECK 3'] }); const w = L5.warn(S.sub, { x: 1360, y: 520, s: 1.0, col: YEL, label: '!' }); const c = chip(S, 'THE REAL RISK', 1360, 820, GOLD, 56);
  return { cl, w, c, k: at('real risk') };
}, (s, lt) => { L5.pop(s.cl, lt, 0, { bob: 3 }); [0, 1, 2].forEach(i => s.cl.tick(i, (lt - .3 - i * .35) / .4)); L5.pop(s.w, lt, s.k - .6, { bob: 6, sway: 4 }); s.c.set(lt, s.k - .2); });

cut(N('lets start from zero', 61.7), 'purple', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 420, r: 170, label: '0' }); const b = big(S, 'LET’S START FROM ZERO', { x: 960, y: 760, size: 110, color: '#fff' }); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 420 + Math.sin(lt * 2) * 10, 0, 1, .6 + .4 * Math.cos(lt * 3)); s.b.set(lt, .1); }, { chap: 1, in: 'zoom' });

// =====================================================================================================
// CH1 THE BOOM (teal): unsecured loans, Sipho's easy loan, 3 million customers, Ellerines
// =====================================================================================================
cut(N('african bank didnt make', 63.5), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 560, y: 960, s: 1.0, roof: '#05607a' }); const l = logo(S, 'ab', { x: 1340, y: 380, from: 'right' }); const c = chip(S, 'NOT LIKE THE BIG BANKS', 1340, 640, GOLD, 52);
  return { b, l, c, k: at('the big banks') };
}, (s, lt, t) => { L5.pop(s.b, lt, 0, { bob: 2 }); s.b.tick(t); s.l.set(lt, 0); s.c.set(lt, s.k - .2); }, { chap: 1 });

cut(N('its main business', 67.0), 'teal', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ns = notes(S.sub, 960, 620, 7, 260); const b = big(S, 'UNSECURED LOANS', { x: 960, y: 220, size: 140, color: GOLD }); cue(a + at('unsecured'), 'paper', .25); return { ns, b, k: at('unsecured') };
}, (s, lt) => { fan(s.ns, lt, .1, 960, 640, 120); s.b.set(lt, s.k - .2); });

cut(N('money lent with nothing', 70.2), 'teal', { ground: 'waves', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const n = L5.note(S.sub, { x: 960, y: 440, w: 620, val: 'R200', col: '#2fd27f' }); const ped = L5.grp(S.sub, 960, 860, 1); sv('rect', { x: -260, y: -60, width: 520, height: 120, rx: 30, fill: 'none', stroke: '#fff', 'stroke-width': 8, 'stroke-dasharray': '24 18', opacity: .7 }, ped);
  const c = chip(S, 'NOTHING BEHIND IT', 960, 860, '#fff', 56); return { n, ped, c, k: at('nothing') };
}, (s, lt) => { L5.pop(s.n, lt, 0, { bob: 14, sway: 4 }); s.c.set(lt, s.k); });

cut(N('no house no car', 72.4), 'teal', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const h = L5.house(S.sub, { x: 600, y: 860, s: 1.0 }); const c = car(S.sub, { x: 1340, y: 860, s: 1.0, col: PINK }); const x1 = cross(S.sub, 600, 700, 140), x2 = cross(S.sub, 1340, 700, 140);
  const t = chip(S, 'NOTHING THE BANK CAN TAKE BACK', 960, 170, '#fff', 52); return { h, c, x1, x2, t, k1: at('house'), k2: at('car') };
}, (s, lt, t) => { s.h.tick(t); L5.pop(s.c, lt, 0, { bob: 2 }); s.x1.draw((lt - s.k1) / .5); s.x2.draw((lt - s.k2) / .5); s.t.set(lt, s.k2 + .5); });

cut(N('just your payslip', 76.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const p = payslip(S.sub, { x: 620, y: 560, s: 1.3 }); const f = sipho(S.sub, { x: 1300, y: 1000, s: 1.2 }); const c = chip(S, 'PAYSLIP + A PROMISE', 960, 170, GOLD, 60); return { p, f, c, k: at('promise') };
}, (s, lt, t) => { L5.pop(s.p, lt, 0, { bob: 4, sway: 2 }); s.f.set(t, { pose: 'present', flip: true }); s.c.set(lt, s.k - .4); });

cut(N('thats why the interest is high', 78.9), 'teal', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const tp = L5.tap(S.sub, { x: 760, y: 280, s: 1.2 }); const st = stack(S.sub, { x: 760, y: 980, n: 12 }); const b = big(S, 'HIGH INTEREST', { x: 1380, y: 480, size: 120, color: GOLD, width: 900 }); return { tp, st, b, k: at('high') };
}, (s, lt, t) => { s.tp.tick(t, 4); s.st.show(clamp(lt / 2.2)); s.b.set(lt, s.k - .2); });

cut(N('its also how sipho', 80.9), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.06, x0: 40, x1: -20 } }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 1240, y: 960, s: .95, roof: '#05607a' }); const f = sipho(S.sub, { x: 500, y: 1000, s: 1.2 }); return { b, f };
}, (s, lt, t) => { s.b.tick(t); s.f.set(t, { walk: t * 6, x: 420 + lt * 160, expr: 'smile' }); });

cut(N('he walked into a branch', 83.1), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 20 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 640, y: 1000, s: 1.3 }); const ctr = L5.grp(S.sub, 1260, 1000, 1); sv('rect', { x: -420, y: -300, width: 840, height: 300, rx: 30, fill: L5.fill(S.sub.defs, '#3a4fd0') }, ctr); sv('rect', { x: -440, y: -330, width: 880, height: 50, rx: 20, fill: L5.fill(S.sub.defs, '#e9e4ff') }, ctr);
  const p = payslip(S.sub, { x: 1120, y: 540, s: .7 }); const id = idCard(S.sub, 1440, 560, .55); const c1 = chip(S, 'PAYSLIP', 1120, 330, '#fff', 44); const c2 = chip(S, 'ID', 1440, 380, '#fff', 44);
  return { f, p, id, c1, c2, k1: at('payslip'), k2: at('id') };
}, (s, lt, t) => { s.f.set(t, { pose: 'give', expr: 'smile' }); L5.pop(s.p, lt, s.k1 - .3, { bob: 4 }); L5.pop(s.id, lt, s.k2 - .3, { bob: 4, ph: 1 }); s.c1.set(lt, s.k1 - .2); s.c2.set(lt, s.k2 - .2); });

cut(N('and left with 20000', 86.1), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const f = sipho(S.sub, { x: 600, y: 1000, s: 1.3 }); const ns = notes(S.sub, 1300, 600, 6, 220); const b = big(S, 'R20 000', { x: 1300, y: 260, size: 150, color: GOLD, width: 900 }); const c = cal(S.sub, { x: 1660, y: 820, s: .45, top: 'SAME', bigT: '1', sub: 'WEEK' });
  cue(a + at('20000'), 'cash', .3); return { f, ns, b, c, k: at('20000'), kw: at('week') };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'happy' }); fan(s.ns, lt, s.k - .2, 1300, 640, 60); s.b.set(lt, s.k - .1); L5.pop(s.c, lt, s.kw - .4, { bob: 3 }); });

cut(N('easy', 89.4), 'mint', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'EASY.', { x: 960, y: 480, size: 300, color: '#fff' }); const f = sipho(S.sub, { x: 1500, y: 1020, s: 1.0 }); cue(a + .1, 'sparkle', .25); return { b, f };
}, (s, lt, t) => { s.b.set(lt, 0); s.f.set(t, { pose: 'cheer', expr: 'happy', flip: true }); });

cut(N('and that ease is the trap', 90.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 40 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 760, y: 940, s: 1.2 }); const bc = L5.ballChain(S.sub, { x: 790, y: 925, s: 1.1, label: 'DEBT' }); const st = L5.stamp(S.ui, 'THE TRAP', { x: 1400, y: 400, size: 120, col: RED, rot: -6 }); cue(a + at('trap'), 'stamp', .3);
  return { f, bc, st, k: at('trap') };
}, (s, lt, t) => { s.f.set(t, { pose: 'stand', expr: lt > s.k ? 'worried' : 'smile' }); s.bc.setAttribute('opacity', clamp((lt - s.k + .3) / .3)); s.bc.tick(t); s.st.set(lt, s.k); }, { in: 'flash' });

cut(N('and for years that business boomed', 93.4), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [2, 2.6, 3.4, 4.5, 5.6, 7.2, 8.6, 10], { x: 360, y: 880, w: 1200, h: 560, col: GREEN }); const b = big(S, 'BOOM', { x: 600, y: 260, size: 160, color: GOLD, width: 700 }); cue(a + at('boomed'), 'swoosh_up', .2);
  return { ch, b, k: at('boomed') };
}, (s, lt) => { s.ch.draw(clamp(lt / 2.2)); s.b.set(lt, s.k - .2); });

cut(N('by 2014 african bank had', 96.2), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const cr = crowd(S.sub, { x0: 220, y0: 600, cols: 16, rows: 4, dx: 96, dy: 120 }); const b = big(S, '3 MILLION+ CUSTOMERS', { x: 1180, y: 200, size: 110, color: '#fff', width: 1100 }); const l = logo(S, 'ab', { x: 300, y: 200, w: 380, h: 160, from: 'left' }); return { cr, b, l, k: at('three million') };
}, (s, lt) => { s.cr.set(lt, 0, 2.2); s.b.set(lt, s.k - .2); s.l.set(lt, .2); });

cut(N('in 2013 its loans', 100.8), 'teal', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const sts = [0, 1, 2, 3, 4].map(i => stack(S.sub, { x: 560 + i * 200, y: 960, n: 6 + i * 3, r: 70 })); const b = big(S, 'ABOUT R60 BILLION', { x: 960, y: 200, size: 130, color: GOLD }); const c = chip(S, 'LOANS · 2013', 960, 330, '#fff', 52);
  return { sts, b, c, k: at('60') };
}, (s, lt) => { s.sts.forEach((st, i) => st.show(clamp((lt - i * .25) / 1.4))); s.b.set(lt, s.k - .2); s.c.set(lt, .2); });

cut(N('its group also owned', 105.6), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'room', { x: 1220, y: 480, w: 980, h: 600, rot: 1.5 }); const sf = L5.sofa(S.sub, { x: 500, y: 960, s: .75, col: PINK }); const n = nameCard(S, 'ELLERINES', { x: 500, y: 520 }); const c = chip(S, 'FURNITURE CHAIN', 500, 330, GOLD, 50); const pc = L5.tag(S.ui, 'PHOTO: A FURNITURE SHOWROOM, NOT ELLERINES', { x: 1220, y: 840, size: 28, bg: 'rgba(255,255,255,.85)' });
  return { p, sf, n, c, pc, k: at('ellerines') };
}, (s, lt, t) => { s.p.set(lt, 0); L5.pop(s.sf, lt, .2, { bob: 2 }); s.sf.tick(t); s.n.set(lt, s.k - .2); s.c.set(lt, .5); s.pc.set(lt, .6); }, { in: 'whip' });

cut(N('and it kept lending', 109.0), 'sunset', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 420, y: 960, s: .8 }); const sh = L5.shop(S.sub, { x: 1480, y: 960, s: .9, sign: 'FURNITURE', col: '#c2364a' }); const lk = L5.link(S.sub, 600, 560, 1300, 560, { col: GOLD, bend: -160, n: 6, width: 10 });
  const c = chip(S, 'KEPT LENDING', 960, 220, GOLD, 60); return { b, sh, lk, c };
}, (s, lt, t) => { s.b.tick(t); s.sh.tick(t); s.lk.set(t, clamp(lt / .6), .5); s.c.set(lt, .2); });

cut(N('about 450 million', 111.3), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 } }, (S, at, a) => {
  const sf = L5.sofa(S.sub, { x: 640, y: 960, s: .75, col: ORANGE }); const cs = [0, 1, 2, 3, 4].map(i => L5.coin(S.sub, { x: 0, y: 0, r: 46 })); const b = big(S, 'R450 MILLION', { x: 1340, y: 420, size: 140, color: GOLD, width: 900 }); const c = chip(S, 'LENT TO ELLERINES · 2012', 1340, 580, '#fff', 44);
  return { sf, cs, b, c, k: at('450') };
}, (s, lt, t) => { s.sf.tick(t); s.cs.forEach((c, i) => { const u = ((lt * .6 + i / 5) % 1); L5.T(c, 160 + u * 480, 140 + u * 560 - Math.sin(u * Math.PI) * 80, u * 200, 1); }); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('about 900 million', 115.2), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 } }, (S, at, a) => {
  const br = bars(S, [{ label: '2012', v: 4.5, col: ORANGE, k: -1, txt: 'R450 MILLION' }, { label: '2013', v: 9, col: PINK, k: at('900') - .2, txt: 'R900 MILLION' }], { x: 420, y: 440, w: 1000, gap: 200, max: 14 });
  const c = chip(S, 'LENT TO ELLERINES', 960, 220, '#fff', 56); return { br, c };
}, (s, lt) => { s.br.set(lt); s.c.set(lt, .1); });

cut(N('by july 2014', 117.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 30 }, (S, at, a) => {
  const sf = L5.sofa(S.sub, { x: 640, y: 940, s: .8, col: PINK }); const b = big(S, 'R1.4 BILLION', { x: 1300, y: 420, size: 170, color: GOLD, width: 900 }); const c = chip(S, 'JULY 2014', 1300, 600, '#fff', 56); cue(a + at('billion'), 'impact', .25);
  return { sf, b, c, k: at('14') };
}, (s, lt, t) => { L5.pop(s.sf, lt, 0, { bob: 2 }); s.sf.tick(t); s.b.set(lt, s.k - .2); s.c.set(lt, .2); });

cut(N('but heres the catch', 122.1), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const f = person(S.sub, 8, CYAN, { x: 760, y: 1000, s: 1.3 }); const p = payslip(S.sub, { x: 1360, y: 520, s: 1.0 }); const c = chip(S, 'NOTHING TO LOSE BUT A PAYSLIP', 960, 170, GOLD, 52); return { f, p, c, k: at('payslip') };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'neutral' }); L5.pop(s.p, lt, s.k - .6, { bob: 5 }); s.c.set(lt, s.k - .3); });

cut(N('when times get tough', 126.7), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const ps = [0, 1, 2].map(i => person(S.sub, 9 + i, [CYAN, PINK, ORANGE][i], { x: 560 + i * 400, y: 1000, s: 1.1, female: i === 1 })); const b = big(S, 'MANY CAN’T PAY', { x: 960, y: 200, size: 120, color: '#fff' }); return { ps, b, k: at('cant pay') };
}, (s, lt, t) => { s.ps.forEach((p, i) => p.set(t, { pose: lt > s.k - .2 ? 'sad' : 'stand', expr: lt > s.k - .2 ? 'worried' : 'neutral' })); s.b.set(lt, s.k - .3); });

cut(N('and in 2013 and 2014', 130.1), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [10, 9.6, 8.8, 7.6, 6, 4.4, 3, 2], { x: 360, y: 880, w: 1200, h: 520, col: RED, max: 10 }); const b = big(S, 'TIMES GOT TOUGH', { x: 960, y: 200, size: 120, color: '#fff' }); return { ch, b, k: at('times got tough') };
}, (s, lt) => { s.ch.draw(clamp(lt / 3)); s.b.set(lt, s.k - .2); });

cut(N('keep that furniture chain', 134.3), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 40 }, (S, at, a) => {
  const sf = L5.sofa(S.sub, { x: 960, y: 900, s: 1.1, col: PINK }); const w = L5.warn(S.sub, { x: 960, y: 230, s: .9, col: YEL, label: '!' }); const c = chip(S, 'REMEMBER THIS', 960, 980, '#fff', 52); return { sf, w, c };
}, (s, lt, t) => { L5.pop(s.sf, lt, 0, { bob: 2 }); s.sf.tick(t); L5.pop(s.w, lt, .4, { bob: 6, sway: 4 }); s.c.set(lt, .6); });

cut(N('its about to pull', 136.3), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 1300, y: 960, s: .95 }); const sf = L5.sofa(S.sub, { x: 460, y: 960, s: .6, col: PINK }); const lk = L5.link(S.sub, 620, 760, 1080, 640, { col: RED, bend: 60, n: 3, width: 12 }); cue(a + at('down'), 'whoosh_low', .25);
  return { b, sf, lk, k: at('down') };
}, (s, lt, t) => { const q = clamp((lt - s.k + .4) / 1.2); L5.T(s.b, 1300 - q * 60, 960, -q * 16, .95); s.b.tick(t); s.sf.tick(t); s.lk.set(t, 1, .6); });

// =====================================================================================================
// CH2 THE FALL (ember): trading update, Ellerines rescue, curatorship
// =====================================================================================================
cut(N('on wednesday the sixth', 139.7), 'ember', { ground: 'city', cam: { z0: 1.1, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = cal(S.sub, { x: 960, y: 560, s: 1.15, top: 'AUGUST 2014', bigT: '6', sub: 'WEDNESDAY' }); return { c };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 4 }); }, { chap: 1, in: 'zoom' });

cut(N('the group warned', 143.2), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 520, y: 560, s: 1.1, title: 'UPDATE', accentC: RED, w: 380, h: 500 }); const b = big(S, 'A LOSS OF AT LEAST<br>R7.6 BILLION', { x: 1260, y: 440, size: 110, color: '#fff', width: 1100 }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.05';
  const c = chip(S, 'EXPECTED FOR THE YEAR · 6 AUG 2014', 1260, 720, GOLD, 42); cue(a + at('loss'), 'impact', .25); return { d, b, c, k: at('loss') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 3 }); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .6); });

cut(N('too many of its customers', 148.7), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = [0, 1, 2].map(i => L5.phone(S.sub, { x: 520 + i * 440, y: 560, s: .75, w: 300, h: 560, glow: RED, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#2a1030' }, g); sv('rect', { x: 20, y: 200, width: w - 40, height: 150, rx: 24, fill: RED }, g); L5.txt(g, 'PAYMENT', { x: w / 2, y: 262, 'font-size': 44, fill: '#fff' }); L5.txt(g, 'MISSED', { x: w / 2, y: 320, 'font-size': 44, fill: '#fff' }); return null; } }));
  const c = chip(S, 'STOPPED PAYING', 960, 170, '#fff', 60); return { ph, c };
}, (s, lt) => { s.ph.forEach((p, i) => L5.pop(p, lt, i * .3, { bob: 6, ph: i })); s.c.set(lt, .2); });

cut(N('the next day ellerines', 151.7), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const p = L5.sofa(S.sub, { x: 640, y: 900, s: 1.0, col: PINK }); p.set = (lt) => { L5.pop(p, lt, 0, { bob: 2 }); p.tick(lt); }; const n = nameCard(S, 'ELLERINES', { x: 1400, y: 360 }); const st = L5.stamp(S.ui, 'BUSINESS RESCUE', { x: 1360, y: 640, size: 84, col: RED, rot: -6 });
  const c = chip(S, '7 AUGUST 2014', 640, 1010, '#fff', 46); cue(a + at('rescue'), 'stamp', .3); return { p, n, st, c, k: at('rescue') };
}, (s, lt) => { s.p.set(lt, 0); s.n.set(lt, .2); s.st.set(lt, s.k); s.c.set(lt, .4); });

cut(N('it needed at least 70', 155.0), 'ember', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const sf = L5.sofa(S.sub, { x: 640, y: 980, s: .8, col: PINK }); const tp = L5.tap(S.sub, { x: 660, y: 260, s: 1.1 }); const b = big(S, 'R70 MILLION', { x: 1360, y: 400, size: 150, color: GOLD, width: 900 }); const c = chip(S, 'A MONTH, JUST TO KEEP GOING', 1360, 560, '#fff', 44);
  return { sf, tp, b, c, k: at('70') };
}, (s, lt, t) => { s.sf.tick(t); s.tp.tick(t, 5); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .5); });

cut(N('trust was gone', 159.5), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.12 }, stars: 60 }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 960, y: 980, s: 1.1, lights: false }); const big1 = big(S, 'TRUST WAS GONE', { x: 960, y: 220, size: 130, color: '#fff' }); cue(a + .2, 'whoosh_low', .2); return { b, big1 };
}, (s, lt, t) => { L5.pop(s.b, lt, 0, { bob: 1 }); s.b.tick(t); s.big1.set(lt, .1); });

cut(N('and four days later', 161.2), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const c = cal(S.sub, { x: 640, y: 560, s: 1.0, top: 'AUGUST 2014', bigT: '10', sub: 'SUNDAY' }); const k = clock(S.sub, { x: 1320, y: 540, s: 1.0 }); const t = chip(S, '4 PM', 1320, 820, GOLD, 56); return { c, k, t };
}, (s, lt, t) => { L5.pop(s.c, lt, 0, { bob: 3 }); L5.pop(s.k, lt, .2, { bob: 3 }); s.k.tick(t, 4); s.t.set(lt, .5); });

cut(N('the minister of finance placed', 164.3), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 90 }, (S, at, a) => {
  const h = L5.hall(S.sub, { x: 560, y: 940, s: .9 }); const c = chip(S, 'MINISTER OF FINANCE', 560, 330, '#fff', 50); const l = logo(S, 'ab', { x: 1360, y: 320, w: 440, h: 180, from: 'right' }); const st = L5.stamp(S.ui, 'CURATORSHIP', { x: 1360, y: 640, size: 100, col: GOLD, rot: -6 }); h.l = l; cue(a + at('curatorship'), 'stamp', .3);
  return { h, c, st, l: h.l, k: at('curatorship') };
}, (s, lt) => { L5.pop(s.h, lt, 0, { bob: 2 }); s.c.set(lt, .1); s.l.set(lt, .4); s.st.set(lt, s.k); });

cut(N('that means an outside manager', 167.9), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0, x0: -30, x1: 30 } , stars: 50 }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 1300, y: 960, s: .95 }); const f = person(S.sub, 12, '#3a3f6a', { x: 500, y: 1000, s: 1.2, glasses: true }); const c = chip(S, 'A CURATOR', 700, 220, GOLD, 60); const c2 = chip(S, 'AN OUTSIDE MANAGER', 700, 320, '#fff', 44);
  return { b, f, c, c2, k: at('curator') };
}, (s, lt, t) => { s.b.tick(t); s.f.set(t, { walk: t * 6, x: 440 + lt * 120 }); s.c.set(lt, s.k - .2); s.c2.set(lt, .2); });

cut(N('takes control of the bank and', 171.2), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 50 }, (S, at, a) => {
  const v = L5.vault(S.sub, { x: 680, y: 560, s: 1.0 }); const b = big(S, 'TO STOP THINGS<br>GETTING WORSE', { x: 1360, y: 480, size: 100, color: '#fff', width: 900 }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.05'; return { v, b, k: at('to stop') };
}, (s, lt, t) => { L5.pop(s.v, lt, 0, { bob: 3 }); s.v.tick(t, lt * 30); s.b.set(lt, s.k - .2); });

cut(N('so what happened to sipho', 175.4), 'purple', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 960, y: 1010, s: 1.35 }); const q = big(S, '?', { x: 960, y: 220, size: 220, color: GOLD }); return { f, q };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'worried' }); s.q.set(lt, .2); });

cut(N('to his 8000', 177.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 600, y: 860, s: 1.0, label: 'R8 000' }); const d = loan(S.sub, { x: 1360, y: 540, s: .9 }); const q1 = big(S, '?', { x: 600, y: 230, size: 140, color: '#fff', width: 300 }); const q2 = big(S, '?', { x: 1360, y: 170, size: 140, color: RED, width: 300 });
  return { lb, d, q1, q2, k: at('loan') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 3 }); s.lb.months(1); s.lb.tick(t); L5.pop(s.d, lt, s.k - 1.4, { bob: 4 }); s.q1.set(lt, .2); s.q2.set(lt, s.k - 1.2); });

// =====================================================================================================
// CH3 THE SPLIT (purple): good bank, bad bank, who got what
// =====================================================================================================
cut(N('the reserve banks plan', 180.9), 'purple', { ground: 'city', cam: { z0: 1.1, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const p = photo(S, 'pretoria', { x: 620, y: 500, w: 820, h: 560, rot: -1.5 }); const l = logo(S, 'sarb', { x: 1380, y: 440, from: 'right', caption: 'THE PLAN' }); return { p, l };
}, (s, lt) => { s.p.set(lt, 0); s.l.set(lt, .2); }, { chap: 1, in: 'zoom' });

cut(N('split the bank in two', 183.1), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 70 }, (S, at, a) => {
  const sb = L5.splitBank(S.sub, { x: 960, y: 960, s: 1.0 }); const b = big(S, 'SPLIT IN TWO', { x: 960, y: 170, size: 110, color: '#fff' }); cue(a + at('two'), 'whoosh', .3); return { sb, b, k: at('split') };
}, (s, lt) => { s.sb.split((lt - s.k - .2) / 1.0); s.b.set(lt, s.k); });

cut(N('a bad bank took', 185.0), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const sb = L5.splitBank(S.sub, { x: 1240, y: 980, s: .85 }); const ds = [0, 1, 2].map(i => L5.doc(S.sub, { x: 330 + i * 90, y: 520 - i * 40, s: .6, title: 'LOAN', accentC: RED })); const c = chip(S, 'THE WORST LOANS', 500, 860, RED, 52); sb.split(1);
  return { sb, ds, c };
}, (s, lt) => { s.ds.forEach((d, i) => L5.pop(d, lt, i * .25, { bob: 4, ph: i, r: -6 + i * 5 })); s.c.set(lt, .6); });

cut(N('on paper they were worth', 189.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1400, source: 'SARB Governor Gill Marcus', date: '10 Aug 2014', quote: 'the bad book currently has a book value net of specific impairments of R17 billion for which the SARB will pay R7 billion', hl: ['R17 billion', 'R7 billion'] });
  return { r, k1: at('17'), k2: N('paid 7', a + 3) - a + .3 };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k1, s.k2] }); });

cut(N('the reserve bank paid', 192.9), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const br = bars(S, [{ label: 'WORTH ON PAPER', v: 17, col: RED, k: .1, txt: 'R17 BILLION' }, { label: 'SARB PAID', v: 7, col: GOLD, k: at('7') - .2, txt: 'R7 BILLION' }], { x: 640, y: 420, w: 900, gap: 220, max: 20 });
  const l = logo(S, 'sarb', { x: 1560, y: 860, w: 300, h: 200, from: 'right' }); return { br, l };
}, (s, lt) => { s.br.set(lt); s.l.set(lt, .3); });

cut(N('a good bank kept', 195.9), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const sb = L5.splitBank(S.sub, { x: 820, y: 980, s: .85 }); sb.split(1); const j = L5.jar(S.sub, { x: 1520, y: 940, s: .7 }); const c = chip(S, 'HEALTHIER LOANS + DEPOSITS', 1220, 220, GREEN, 50); return { sb, j, c, k: at('deposits') };
}, (s, lt) => { L5.pop(s.j, lt, s.k - .4, { bob: 3 }); s.j.level(.7); s.c.set(lt, .3); });

cut(N('six of the countrys biggest', 199.3), 'mint', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const bs = [0, 1, 2, 3, 4, 5].map(i => L5.bankFront(S.sub, { x: 260 + i * 280, y: 900, s: .38, roof: [BLUE, '#c2364a', '#2fb36a', ORANGE, '#5a24a8', '#05607a'][i] })); const c = chip(S, 'SIX BIG BANKS', 960, 200, '#fff', 60); const c2 = chip(S, '+ THE STATE’S INVESTMENT MANAGER (PIC)', 960, 300, GOLD, 42);
  return { bs, c, c2, k: at('investment') };
}, (s, lt, t) => { s.bs.forEach((b, i) => { L5.pop(b, lt, i * .18, { bob: 2, ph: i }); b.tick(t); }); s.c.set(lt, .2); s.c2.set(lt, s.k - .3); });

cut(N('promised to back', 204.6), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const sb = L5.splitBank(S.sub, { x: 560, y: 980, s: .7, gap: 0, la: 'GOOD BANK', lb: 'GOOD BANK', bad: '#3fe6c8' }); const lk = L5.link(S.sub, 1500, 400, 700, 500, { col: GOLD, bend: -120, n: 6, width: 10 });
  const b = big(S, 'R10 BILLION', { x: 1340, y: 640, size: 140, color: GOLD, width: 900 }); const c = chip(S, 'NEW CAPITAL', 1340, 790, '#fff', 50); return { sb, lk, b, c, k: at('10') };
}, (s, lt, t) => { s.lk.set(t, clamp(lt / .6), .5); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .4); });

cut(N('now look at who got what', 208.2), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const fs = [sipho(S.sub, { x: 460, y: 1000, s: 1.0 }), person(S.sub, 14, '#3a3f6a', { x: 960, y: 1000, s: 1.0, glasses: true }), person(S.sub, 15, ORANGE, { x: 1460, y: 1000, s: 1.0 })];
  const cs = [['SAVERS', GREEN], ['BIG LENDERS', '#fff'], ['BORROWERS', RED]].map(([t, c], i) => chip(S, t, [460, 960, 1460][i], 480, c, 48)); return { fs, cs };
}, (s, lt, t) => { s.fs.forEach((f, i) => f.set(t, { pose: 'stand', expr: 'neutral' })); s.cs.forEach((c, i) => c.set(lt, .2 + i * .3)); });

cut(N('ordinary savers like sipho', 210.2), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 520, y: 1000, s: 1.2 }); const lb = L5.lockbox(S.sub, { x: 1300, y: 860, s: .9, label: 'R8 000' }); const b = big(S, 'FULL VALUE', { x: 1300, y: 240, size: 130, color: GREEN, width: 900 }); cue(a + at('full value'), 'ding', .25);
  return { f, lb, b, k: at('full value') };
}, (s, lt, t) => { s.f.set(t, { pose: lt > s.k ? 'cheer' : 'stand', expr: 'happy' }); L5.pop(s.lb, lt, 0, { bob: 3 }); s.lb.months(1); s.lb.tick(t); s.b.set(lt, s.k - .1); });

cut(N('his 8000 rand was safe', 214.0), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 500, w: 1300, source: 'SARB Governor Gill Marcus, on retail deposits', date: '10 Aug 2014', quote: '...transferred at full value', hl: ['full value'] }); const c = chip(S, 'SAFE, WITH INTEREST', 960, 860, GREEN, 56);
  return { r, c, k: at('safe') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [.6] }); s.c.set(lt, s.k); });

cut(N('the big lenders who', 217.2), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const tw = L5.tower(S.sub, { x: 520, y: 980, s: .9, col: '#3a3f6a' }); const c = L5.coin(S.sub, { x: 1300, y: 560, r: 200, label: '90c' }); const sl = sv('path', { d: 'M0,0 L0,-200 A200,200 0 0 1 117.6,-161.8Z', fill: '#1b1533', opacity: .85 }, c);
  const b = big(S, '90 CENTS IN THE RAND', { x: 1300, y: 900, size: 80, color: '#fff', width: 900 }); return { tw, c, b, k: at('90') };
}, (s, lt, t) => { s.tw.tick(t); L5.pop(s.c, lt, .1, { bob: 5 }); s.b.set(lt, s.k - .2); });

cut(N('but the borrowers', 222.1), 'ember', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 760, y: 1000, s: 1.3 }); const d = loan(S.sub, { x: 1360, y: 520, s: .8 }); const q = big(S, 'AND THE BORROWERS?', { x: 960, y: 170, size: 96, color: '#fff' }); return { f, d, q };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'worried' }); L5.pop(s.d, lt, .2, { bob: 4 }); s.q.set(lt, .1); });

cut(N('a year later african bank', 223.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const l = logo(S, 'ab', { x: 960, y: 440, from: 'up', caption: 'A YEAR LATER · MAY 2015' }); return { l };
}, (s, lt) => { s.l.set(lt, 0); });

cut(N('there is no payment holiday', 226.5), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1450, source: 'African Bank, to Mail & Guardian / GroundUp', date: '12 May 2015', quote: 'There is no payment holiday for anyone owing on a loan from African Bank and no one was released of their debt obligations.', hl: ['no payment holiday', 'no one was released'] });
  return { r, k1: at('payment holiday') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k1, 99] }); });

cut(N('and no one was released', 231.0), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const fs = [0, 1, 2].map(i => person(S.sub, 30 + i, [ORANGE, CYAN, PINK][i], { x: 480 + i * 480, y: 930, s: 1.0, female: i === 2 })); const bcs = fs.map((f, i) => L5.ballChain(S.sub, { x: 500 + i * 480, y: 915, s: .8, label: 'DEBT' }));
  const b = big(S, 'NO ONE WAS RELEASED', { x: 960, y: 200, size: 110, color: '#fff' }); return { fs, bcs, b };
}, (s, lt, t) => { s.fs.forEach(f => f.set(t, { pose: 'sad', expr: 'worried' })); s.bcs.forEach((b, i) => b.tick(t + i)); s.b.set(lt, .2); });

cut(N('siphos 20000 rand loan', 234.0), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const d = loan(S.sub, { x: 960, y: 560, s: 1.2 }); const b = big(S, 'DIDN’T VANISH', { x: 960, y: 140, size: 100, color: '#fff' }); return { d, b, k: at('vanish') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 4 }); s.d.setAttribute('opacity', 1); s.b.set(lt, s.k - .3); }, { in: 'fade' });

cut(N('it just moved', 236.8), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const b1 = L5.bankFront(S.sub, { x: 440, y: 940, s: .65, roof: RED, lights: false }); const b2 = L5.bankFront(S.sub, { x: 1480, y: 940, s: .65, roof: '#5a24a8' }); const d = loan(S.sub, { x: 440, y: 400, s: .5 });
  const c1 = chip(S, 'OLD BANK', 440, 1000, '#fff', 40); const c2 = chip(S, 'WHOEVER HOLDS THE LOAN BOOK', 1480, 1000, GOLD, 36); return { b1, b2, d, c1, c2 };
}, (s, lt, t) => { s.b2.tick(t); const q = E.ioC(clamp((lt - .3) / 1.6)); L5.T(s.d, 440 + q * 1040, 400 - Math.sin(q * Math.PI) * 140, q * 8, .5); s.c1.set(lt, 0); s.c2.set(lt, .8); });

cut(N('same debt', 239.1), 'ember', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'SAME DEBT.', { x: 960, y: 500, size: 240, color: '#fff' }); cue(a + .1, 'thud', .3); return { b };
}, (s, lt) => { s.b.set(lt, 0); }, { in: 'flash' });

cut(N('and if he had stopped paying', 240.2), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const ph = ringer(S.sub, { x: 760, y: 560, s: 1.0 }); const f = sipho(S.sub, { x: 1360, y: 1010, s: 1.15 }); const c = chip(S, 'THE COLLECTORS CALL', 1360, 200, RED, 52); cue(a + at('called') - .2, 'buzz', .2);
  return { ph, f, c, k: at('collectors') };
}, (s, lt, t) => { L5.pop(s.ph, lt, 0, { bob: 3, sway: Math.sin(t * 30) * 0 }); L5.T(s.ph, 760 + Math.sin(t * 40) * 3, 560, Math.sin(t * 30) * 2, 1); s.ph.tick(t); s.f.set(t, { pose: 'shock', expr: 'shock', flip: true }); s.c.set(lt, s.k - .2); });

cut(N('thats the lesson', 243.8), 'mint', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const b = big(S, 'THE LESSON', { x: 960, y: 480, size: 200, color: GOLD }); cue(a + .2, 'chime', .25); return { b };
}, (s, lt) => { s.b.set(lt, 0); });

cut(N('a banks failure can touch', 245.0), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 920, s: 1.0 }); const b = big(S, 'IT CAN TOUCH YOUR SAVINGS', { x: 1300, y: 440, size: 80, color: '#fff', width: 1000 }); return { j, b, k: at('touch') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 3 }); s.j.level(.7 - .2 * clamp((lt - s.k) / 1)); s.b.set(lt, s.k - .3); });

cut(N('it never cancels your debt', 247.7), 'ember', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = sipho(S.sub, { x: 600, y: 940, s: 1.15 }); const bc = L5.ballChain(S.sub, { x: 630, y: 925, s: 1.05, label: 'DEBT' }); const st = L5.stamp(S.ui, 'NEVER CANCELLED', { x: 1340, y: 420, size: 96, col: RED, rot: -6 }); cue(a + at('cancels'), 'stamp', .3);
  return { f, bc, st, k: at('cancels') };
}, (s, lt, t) => { s.f.set(t, { pose: 'sad', expr: 'worried' }); s.bc.tick(t); s.st.set(lt, s.k); });

cut(N('but this raises', 249.8), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 640, y: 960, s: .9 }); const q = big(S, 'A BIGGER QUESTION', { x: 1300, y: 420, size: 96, color: '#fff', width: 1000 }); const qm = big(S, '?', { x: 1300, y: 640, size: 200, color: GOLD, width: 400 }); return { b, q, qm };
}, (s, lt, t) => { s.b.tick(t); s.q.set(lt, .1); s.qm.set(lt, .6); });

cut(N('if so many of the banks', 252.0), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ds = [0, 1, 2, 3, 4].map(i => L5.doc(S.sub, { x: 340 + i * 310, y: 560, s: .55, title: 'LOAN', accentC: i < 3 ? RED : GREEN })); const c = chip(S, 'WHY KEEP MAKING THEM?', 960, 900, GOLD, 56);
  return { ds, c, k: at('keep making') };
}, (s, lt) => { s.ds.forEach((d, i) => L5.pop(d, lt, i * .3, { bob: 4, ph: i })); s.c.set(lt, s.k - .3); });

cut(N('the answer from an official inquiry', 256.6), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 760, y: 560, s: 1.15, title: 'INQUIRY', accentC: '#5a24a8' }); const ln = L5.lens(S.sub, { x: 900, y: 500, s: 1.1 }); const c = chip(S, 'THE SAME MISTAKE MILLIONS MAKE', 1260, 900, '#fff', 48); return { d, ln, c, k: at('same mistake') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 3 }); L5.pop(s.ln, lt, .3, { x: 900 + Math.sin(lt * 1.5) * 80, y: 500 + Math.cos(lt * 1.2) * 50, bob: 0 }); s.c.set(lt, s.k - .3); });

// =====================================================================================================
// CH4 WHY (magenta): the Myburgh report
// =====================================================================================================
cut(N('so how does a bank with three million', 262.6), 'magenta', { ground: 'city', cam: { z0: 1.1, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cr = crowd(S.sub, { x0: 260, y0: 700, cols: 15, rows: 3, dx: 100, dy: 120 }); const b = big(S, 'SO FAST?', { x: 960, y: 260, size: 170, color: '#fff' }); return { cr, b, k: at('fast') };
}, (s, lt) => { s.cr.set(lt, 0, 1.2); s.b.set(lt, s.k - .3); }, { chap: 1, in: 'zoom' });

cut(N('the reserve bank appointed', 267.2), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const ch = L5.chair(S.sub, { x: 520, y: 980, s: .95, name: 'ADV. J F MYBURGH SC' }); const p = photo(S, 'road', { x: 1340, y: 420, w: 760, h: 460, rot: 1.5 }); const l = logo(S, 'sarb', { x: 1420, y: 820, w: 300, h: 200, from: 'right' }); return { ch, p, l, k: at('myburgh') };
}, (s, lt) => { L5.pop(s.ch, lt, 0, { bob: 2 }); s.p.set(lt, .2); s.l.set(lt, .5); });

cut(N('his report was made public', 271.9), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 640, y: 560, s: 1.2, title: 'REPORT', accentC: '#5a24a8' }); const c = cal(S.sub, { x: 1320, y: 560, s: .9, top: 'MAY 2016', bigT: '12', sub: 'MADE PUBLIC' }); return { d, c };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 3 }); L5.pop(s.c, lt, .4, { bob: 3, ph: 1 }); });

cut(N('first what he did not find', 275.3), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const ln = L5.lens(S.sub, { x: 960, y: 540, s: 1.5 }); const c = chip(S, 'WHAT HE DID NOT FIND', 960, 900, '#fff', 56); return { ln, c };
}, (s, lt) => { L5.pop(s.ln, lt, 0, { x: 960 + Math.sin(lt * 1.6) * 160, y: 540, bob: 6 }); s.c.set(lt, .2); });

cut(N('there was no evidence of fraud', 277.5), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 640, y: 560, s: 1.1, title: 'FINDINGS', accentC: '#5a24a8' }); const st = L5.stamp(S.ui, 'NO EVIDENCE OF FRAUD', { x: 1260, y: 460, size: 62, col: GREEN, rot: -5 }); const c = chip(S, 'MYBURGH REPORT · 2016', 1300, 700, '#fff', 44);
  cue(a + at('fraud'), 'stamp', .3); return { d, st, c, k: at('fraud') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 3 }); s.st.set(lt, s.k - .1); s.c.set(lt, s.k + .4); });

cut(N('thats important', 279.6), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 60 }, (S, at, a) => {
  const v = L5.vault(S.sub, { x: 960, y: 640, s: .9 }); const c = chip(S, 'THAT’S IMPORTANT', 960, 300, GOLD, 56); const b = big(S, 'THIS WASN’T THEFT', { x: 960, y: 180, size: 130, color: '#fff' }); return { v, c, b, k: at('theft') };
}, (s, lt, t) => { L5.pop(s.v, lt, 0, { bob: 3 }); s.v.tick(t, lt * 20); s.c.set(lt, .05, s.k - .7); s.b.set(lt, s.k - .5); });

cut(N('what he found was bad lending', 282.2), 'ember', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ds = [0, 1, 2].map(i => loan(S.sub, { x: 520 + i * 440, y: 600, s: .7, amt: '', col: RED })); const b = big(S, 'BAD LENDING', { x: 960, y: 170, size: 140, color: GOLD }); return { ds, b, k: at('bad lending') };
}, (s, lt) => { s.ds.forEach((d, i) => L5.pop(d, lt, i * .2, { bob: 4, ph: i, r: -5 + i * 5 })); s.b.set(lt, s.k - .2); });

cut(N('the bank had grown too fast', 284.6), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [1, 1.2, 1.6, 2.6, 4.5, 7.5, 10], { x: 360, y: 880, w: 1100, h: 560, col: ORANGE }); const c = chip(S, 'GROWN TOO FAST', 760, 200, '#fff', 60); const f = person(S.sub, 16, CYAN, { x: 1640, y: 1000, s: 1.0 });
  const c2 = chip(S, 'STRUGGLED TO REPAY', 1640, 420, RED, 40); return { ch, c, f, c2, k: at('struggled') };
}, (s, lt, t) => { s.ch.draw(clamp(lt / 2)); s.c.set(lt, .3); s.f.set(t, { pose: 'sad', expr: 'worried', flip: true }); s.c2.set(lt, s.k - .2); });

cut(N('and about that furniture chain', 288.9), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'sofa', { x: 700, y: 500, w: 860, h: 600, rot: 2 }); const n = nameCard(S, 'ELLERINES', { x: 1440, y: 500 }); const pc = L5.tag(S.ui, 'PHOTO: FURNITURE, NOT AN ELLERINES PRODUCT', { x: 700, y: 870, size: 28, bg: 'rgba(255,255,255,.85)' }); return { p, n, pc };
}, (s, lt) => { s.p.set(lt, 0); s.n.set(lt, .3); s.pc.set(lt, .5); });

cut(N('no reasonable banker', 291.3), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1450, source: 'Myburgh report, para 53', date: 'made public 12 May 2016', quote: 'No reasonable banker would have lent R450 million or R900 million or R1,4 billion to a furniture business.', hl: ['No reasonable banker', 'to a furniture business'] });
  return { r, k1: at('reasonable') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k1, 99] }); });

cut(N('or 900 million', 295.5), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const br = bars(S, [{ label: '2012', v: 4.5, col: ORANGE, k: -1, txt: 'R450M' }, { label: '2013', v: 9, col: PINK, k: -1, txt: 'R900M' }, { label: 'JUL 2014', v: 14, col: RED, k: at('14') - .2, txt: 'R1.4BN' }], { x: 460, y: 330, w: 900, gap: 170, max: 18 });
  const c = chip(S, 'TO A FURNITURE BUSINESS', 960, 900, GOLD, 56); return { br, c, k: at('furniture') };
}, (s, lt) => { s.br.set(lt); s.c.set(lt, s.k - .2); });

cut(N('no security was given', 300.9), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const sf = L5.sofa(S.sub, { x: 640, y: 940, s: .8, col: PINK }); const st = L5.stamp(S.ui, 'NO SECURITY', { x: 1340, y: 460, size: 110, col: RED, rot: -6 }); cue(a + at('security'), 'stamp', .3); return { sf, st, k: at('security') };
}, (s, lt, t) => { L5.pop(s.sf, lt, 0, { bob: 2 }); s.sf.tick(t); s.st.set(lt, s.k); });

cut(N('he also found that the banks board', 302.4), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const tb = L5.grp(S.sub, 960, 900, 1); sv('rect', { x: -620, y: -60, width: 1240, height: 90, rx: 40, fill: L5.fill(S.sub.defs, '#8a5a34') }, tb);
  const chs = [0, 1, 2, 3, 4].map(i => L5.chair(S.sub, { x: 520 + i * 220, y: 860, s: .45, col: '#5a3ad0' })); const c = chip(S, 'BREACHED ITS DUTY TO THE BANK', 960, 200, GOLD, 52); const c2 = chip(S, 'THE BOARD', 960, 300, '#fff', 44);
  return { tb, chs, c, c2, k: at('breached') };
}, (s, lt) => { s.chs.forEach((c, i) => L5.pop(c, lt, i * .12, { bob: 1, ph: i })); s.c2.set(lt, .2); s.c.set(lt, s.k - .2); });

cut(N('think about that', 306.3), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 960, y: 1010, s: 1.35 }); return { f };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'neutral' }); });

cut(N('the banks biggest mistake', 307.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 560, y: 960, s: .85 }); const f = sipho(S.sub, { x: 1360, y: 1000, s: 1.1 }); const eq = big(S, '=', { x: 960, y: 640, size: 200, color: GOLD, width: 300 }); const c = chip(S, 'THE SAME MISTAKE', 960, 200, '#fff', 60);
  return { b, f, eq, c };
}, (s, lt, t) => { s.b.tick(t); s.f.set(t, { pose: 'shrug', flip: true }); s.eq.set(lt, .6); s.c.set(lt, .2); });

cut(N('lending or borrowing', 311.5), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 640, r: 200, label: 'R' }); const cr = sv('path', { d: 'M-20,-200 L20,-80 L-30,0 L25,90 L-5,200', fill: 'none', stroke: '#1b1533', 'stroke-width': 16, 'stroke-linejoin': 'round' }, c);
  const b = big(S, 'MONEY THAT CAN’T BE PAID BACK', { x: 960, y: 220, size: 96, color: '#fff' }); return { c, b, k: at('cant') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 4, sway: 2 }); s.b.set(lt, s.k - .5); });

// =====================================================================================================
// CH5 TODAY (navy / sunset): the new bank, owners, 2026
// =====================================================================================================
cut(N('so where does african bank stand today', 315.5), 'navy', { ground: 'city', cam: { z0: 1.1, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const p = photo(S, 'jhb', { x: 640, y: 500, w: 860, h: 520, rot: -1.5 }); const l = logo(S, 'ab', { x: 1400, y: 440, w: 500, h: 210, from: 'right', caption: 'TODAY' }); return { p, l };
}, (s, lt) => { s.p.set(lt, 0); s.l.set(lt, .2); }, { chap: 1, in: 'zoom' });

cut(N('on monday the fourth of april', 318.1), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const c = cal(S.sub, { x: 560, y: 560, s: 1.0, top: 'APRIL 2016', bigT: '4', sub: 'MONDAY', col: '#2fb36a' }); const b = L5.bankFront(S.sub, { x: 1320, y: 960, s: .95, roof: '#2fb36a' }); const t = logo(S, 'ab', { x: 1320, y: 250, w: 420, h: 170, from: 'up', caption: 'THE NEW AFRICAN BANK OPENS' });
  return { c, b, t, k: at('new african bank') };
}, (s, lt, t) => { L5.pop(s.c, lt, 0, { bob: 3 }); s.b.tick(t); s.t.set(lt, s.k - .3); });

cut(N('at first the reserve bank owned', 323.4), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'building', { x: 640, y: 500, w: 820, h: 560, rot: 1.5 }); const l = logo(S, 'sarb', { x: 1400, y: 420, w: 380, h: 260, from: 'right', caption: 'OWNED HALF' }); return { p, l };
}, (s, lt) => { s.p.set(lt, 0); s.l.set(lt, .3); });

cut(N('the government employees', 326.4), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const pc = pie(S, [[50, GOLD, 'SARB 50%'], [25, CYAN, 'PENSION FUND (GEPF) 25%'], [25, PINK, 'SIX BANKS 25%']], { x: 640, y: 580, r: 300 }); const c = chip(S, 'AT FIRST', 640, 170, '#fff', 56); return { pc, c };
}, (s, lt) => { s.pc.set(lt, .2); s.c.set(lt, .1); });

cut(N('today the reserve bank owns 45', 330.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const pc = pie(S, [[45, GOLD, 'SARB 45%'], [22.5, CYAN, 'GEPF 22.5%'], [22.5, PINK, 'BANKS 22.5%'], [10, GREEN, 'STAFF SCHEME 10%']], { x: 640, y: 580, r: 300 }); const c = chip(S, 'TODAY', 640, 170, GOLD, 56); const src = chip(S, 'BUSINESSDAY · 9 DEC 2026', 1460, 1000, 'rgba(255,255,255,.85)', 30);
  return { pc, c, src };
}, (s, lt) => { s.pc.set(lt, .2); s.c.set(lt, .1); s.src.set(lt, .8); });

cut(N('but 2026 has been hard again', 336.4), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [6, 6.4, 6.1, 5.2, 4, 2.6], { x: 360, y: 880, w: 1200, h: 460, col: RED, max: 8 }); const b = big(S, '2026', { x: 960, y: 230, size: 200, color: '#fff' }); return { ch, b };
}, (s, lt) => { s.ch.draw(clamp(lt / 2.2)); s.b.set(lt, .1); }, { in: 'whip' });

cut(N('in the six months to march', 338.9), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 800, y: 500, w: 1300, source: 'African Bank interim results', date: '6 months to 31 Mar 2026', quote: 'Net profit / (loss) after tax: (R624&nbsp;million)', hl: ['(R624&nbsp;million)'] }); const l = logo(S, 'ab', { x: 1560, y: 820, w: 400, h: 170, from: 'right' });
  cue(a + at('624'), 'impact', .2); return { r, l, k: at('624') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k] }); s.l.set(lt, .3); });

cut(N('customers falling behind', 344.5), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ps = [0, 1].map(i => person(S.sub, 20 + i, [PINK, CYAN][i], { x: 600 + i * 700, y: 1000, s: 1.15, female: i === 0 })); const b = big(S, 'R1.8 BILLION', { x: 960, y: 320, size: 120, color: GOLD }); const c = chip(S, 'CREDIT IMPAIRMENTS: THE COST OF BAD LOANS', 960, 470, '#fff', 42);
  return { ps, b, c };
}, (s, lt, t) => { s.ps.forEach((p, i) => p.set(t, { pose: 'sad', expr: 'worried', flip: i === 1 })); s.b.set(lt, .3); s.c.set(lt, .7); });

cut(N('its ceo said', 347.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const ch = L5.chair(S.sub, { x: 420, y: 980, s: .8, name: 'CEO' }); const r = L5.receipt(S.ui, { x: 1180, y: 480, w: 1100, source: 'CEO Zweli Manyathi, Sunday World', date: '25 Jun 2026', quote: 'Credit has been our biggest pain', hl: ['biggest pain'] });
  return { ch, r, k: at('pain') };
}, (s, lt) => { L5.pop(s.ch, lt, 0, { bob: 2 }); s.r.set(lt, .3, { hlAt: [s.k] }); });

cut(N('the bank says it may cut', 352.1), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cr = crowd(S.sub, { x0: 300, y0: 640, cols: 14, rows: 3, dx: 100, dy: 120 }); const b = big(S, 'UP TO 1 200 JOBS', { x: 960, y: 240, size: 120, color: '#fff' }); const c = chip(S, 'A PLAN UNDER DISCUSSION', 960, 380, GOLD, 44);
  return { cr, b, c, k: at('1200') };
}, (s, lt) => { s.cr.set(lt, 0, 1); s.cr.ps.forEach((p, i) => p.setAttribute('opacity', (i % 3 === 0 && lt > s.k + .3) ? .25 : 1)); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .5); });

cut(N('and close about 90 branches', 355.5), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const bs = [0, 1, 2, 3, 4].map(i => L5.bankFront(S.sub, { x: 300 + i * 330, y: 900, s: .42, roof: '#2f56c8' })); const b = big(S, 'ABOUT 90 BRANCHES', { x: 960, y: 220, size: 110, color: '#fff' }); const c = chip(S, 'MORE CAREFUL WITH UNSECURED LOANS', 960, 960, GOLD, 42);
  return { bs, b, c, k: at('careful') };
}, (s, lt, t) => { s.bs.forEach((b, i) => { b.tick(t); b.setAttribute('opacity', i % 2 && lt > 1 ? .35 : 1); }); s.b.set(lt, .1); s.c.set(lt, s.k - .3); });

cut(N('to be clear', 360.3), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 760, y: 500, w: 1100, source: 'African Bank interim results', date: '2026', quote: 'Our Capital position remains adequate', hl: ['remains adequate'] }); const l = logo(S, 'ab', { x: 1560, y: 860, w: 400, h: 170, from: 'right' }); return { r, l, k: at('adequate') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k] }); s.l.set(lt, .3); });

cut(N('and today its deposits are covered', 364.6), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const l = logo(S, 'codi', { x: 640, y: 500, from: 'left', caption: 'DEPOSIT INSURANCE' }); const sh = L5.shield(S.sub, { x: 1340, y: 540, s: .9, col: '#3fe6c8', label: 'CODI', fs: 90 }); const c = chip(S, 'EVERY REGISTERED BANK', 1340, 880, '#fff', 44); return { l, sh, c };
}, (s, lt) => { s.l.set(lt, 0); L5.pop(s.sh, lt, .3, { bob: 4 }); s.c.set(lt, 1); });

cut(N('up to 100000 rand per person', 369.9), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 960, y: 520, s: 1.2, col: '#3fe6c8', label: 'R100 000', fs: 84 }); const c = chip(S, 'PER PERSON, PER BANK', 960, 900, GOLD, 56); cue(a + .3, 'chime', .2); return { sh, c, k: at('per person') };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4 }); s.c.set(lt, s.k); });

cut(N('in our story sipho paid', 373.4), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const f = sipho(S.sub, { x: 620, y: 1000, s: 1.25 }); const d = loan(S.sub, { x: 1320, y: 540, s: .95 }); const st = L5.stamp(S.ui, 'PAID', { x: 1320, y: 560, size: 130, col: GREEN, rot: -8 }); cue(a + at('full'), 'stamp', .3);
  return { f, d, st, k: at('full') };
}, (s, lt, t) => { s.f.set(t, { pose: 'hips', expr: 'smile' }); L5.pop(s.d, lt, 0, { bob: 3 }); s.st.set(lt, s.k); });

cut(N('it cost him far more', 376.7), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const n = L5.note(S.sub, { x: 560, y: 800, w: 300, val: 'R20 000', col: '#2fd27f' }); const st = stack(S.sub, { x: 1300, y: 980, n: 18, r: 80 }); const c = chip(S, 'FAR MORE THAN R20 000', 960, 200, GOLD, 60); return { n, st, c };
}, (s, lt) => { L5.pop(s.n, lt, 0, { bob: 4 }); s.st.show(clamp(lt / 2)); s.c.set(lt, .3); });

cut(N('which brings us back to you', 379.6), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.2 }, stars: 80 }, (S, at, a) => {
  const b = big(S, 'BACK TO YOU', { x: 960, y: 480, size: 180, color: '#fff' }); return { b };
}, (s, lt) => { s.b.set(lt, .1); });

// =====================================================================================================
// CH6 WHAT THIS MEANS FOR YOU (mint / sunset / teal): three checks, worked example, CODI
// =====================================================================================================
cut(N('so what does this mean for you', 382.0), 'mint', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const cl = clip(S.sub, { x: 640, y: 580, s: .95, items: ['DEBT FOLLOWS', 'TOTAL COST', 'R100 000 LINE'] }); const b = big(S, '3 CHECKS', { x: 1360, y: 460, size: 160, color: GOLD, width: 800 }); return { cl, b, k: at('three checks') };
}, (s, lt) => { L5.pop(s.cl, lt, 0, { bob: 3 }); s.b.set(lt, s.k - .2); }, { chap: 1, in: 'zoom' });

cut(N('your debt follows you', 385.9), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06, x0: -40, x1: 40 } }, (S, at, a) => {
  const f = sipho(S.sub, { x: 600, y: 940, s: 1.15 }); const bc = L5.ballChain(S.sub, { x: 630, y: 925, s: 1.05, label: 'DEBT' }); const b = big(S, '1. YOUR DEBT FOLLOWS YOU', { x: 1200, y: 220, size: 84, color: '#fff', width: 1300 }); return { f, bc, b };
}, (s, lt, t) => { s.f.set(t, { walk: t * 5, x: 560 + lt * 60, expr: 'neutral' }); L5.T(s.bc, 590 + lt * 60, 925, 0, 1.05); s.bc.tick(t, -lt * 4); s.b.set(lt, .1); });

cut(N('if your lender fails merges', 387.8), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const b1 = L5.bankFront(S.sub, { x: 420, y: 920, s: .7, roof: RED, lights: false }); const b2 = L5.bankFront(S.sub, { x: 1500, y: 920, s: .7, roof: GREEN }); const d = loan(S.sub, { x: 420, y: 420, s: .45 });
  const cs = ['FAILS', 'MERGES', 'SELLS'].map((w, i) => chip(S, w, 960, 300 + i * 100, '#fff', 44)); return { b1, b2, d, cs, ks: [at('fails'), at('merges'), at('sells')] };
}, (s, lt, t) => { s.b2.tick(t); const q = E.ioC(clamp((lt - 1.5) / 1.6)); L5.T(s.d, 420 + q * 1080, 420 - Math.sin(q * Math.PI) * 160, q * 8, .45); s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .1)); });

cut(N('you still owe it to whoever', 391.5), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const d = loan(S.sub, { x: 700, y: 560, s: 1.1 }); const b = big(S, 'YOU STILL OWE IT', { x: 1360, y: 420, size: 100, color: '#fff', width: 900 }); const c = chip(S, 'TO WHOEVER OWNS THE LOAN NOW', 1360, 580, GOLD, 40); return { d, b, c, k: at('whoever') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 3 }); s.b.set(lt, .1); s.c.set(lt, s.k - .2); });

cut(N('in 2014 the collections kept running', 394.3), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const ph = ringer(S.sub, { x: 700, y: 560, s: .95, title: 'COLLECTIONS', sub: '2014' }); const b = big(S, 'COLLECTIONS<br>KEPT RUNNING', { x: 1360, y: 480, size: 100, color: '#fff', width: 900 }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.05';
  return { ph, b, k: at('collections') };
}, (s, lt, t) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.ph.tick(t); s.b.set(lt, s.k - .2); });

cut(N('keep paying keep your statements', 398.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const cl = clip(S.sub, { x: 960, y: 580, s: .95, items: ['KEEP PAYING', 'KEEP STATEMENTS', 'WHO DO I PAY?'] }); return { cl, ks: [at('paying'), at('statements'), at('check who')] };
}, (s, lt) => { L5.pop(s.cl, lt, 0, { bob: 3 }); s.ks.forEach((k, i) => s.cl.tick(i, (lt - k) / .5)); });

cut(N('two the real risk', 402.3), 'sunset', { ground: 'none', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const d = loan(S.sub, { x: 700, y: 560, s: 1.1 }); const w = L5.warn(S.sub, { x: 960, y: 260, s: .75, col: YEL, label: '!' }); const b = big(S, '2. THE REAL RISK:<br>THE LOAN ITSELF', { x: 1360, y: 460, size: 90, color: '#fff', width: 900 }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.05';
  return { d, w, b };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 3 }); L5.pop(s.w, lt, .5, { bob: 6, sway: 4 }); s.b.set(lt, .2); });

cut(N('take a 20000 rand unsecured', 405.5), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const ns = notes(S.sub, 640, 600, 6, 240); const b = big(S, 'R20 000', { x: 1340, y: 360, size: 150, color: GOLD, width: 900 }); const c = chip(S, 'UNSECURED LOAN · EXAMPLE', 1340, 520, '#fff', 44); return { ns, b, c };
}, (s, lt) => { fan(s.ns, lt, .1, 640, 620, 70); s.b.set(lt, .1); s.c.set(lt, .5); });

cut(N('at the legal maximum today', 408.6), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 420, w: 1300, source: 'National Credit Act, regulation 42', date: 'maximum interest', quote: 'Unsecured credit transactions ... RR + 21% per year', hl: ['RR + 21%'] });
  const b = big(S, '7.25% + 21% = 28.25%', { x: 960, y: 820, size: 110, color: GOLD }); cue(a + at('2825'), 'tick', .2); return { r, b, k: at('2825') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [.8] }); s.b.set(lt, s.k - .3); });

cut(N('over three years', 412.2), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const c = cal(S.sub, { x: 560, y: 560, s: .95, top: 'OVER', bigT: '36', sub: 'MONTHS', col: BLUE }); const b = big(S, 'R830 A MONTH', { x: 1340, y: 460, size: 120, color: '#fff', width: 900 });
  cue(a + at('830'), 'coin', .2); return { c, b, k1: at('830') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); s.b.set(lt, s.k1 - .2); });

cut(N('and about 29900', 415.8), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const sts = [0, 1, 2].map(i => stack(S.sub, { x: 440 + i * 220, y: 980, n: 10 + i * 2, r: 72 })); const b = big(S, 'R29 900 IN TOTAL', { x: 1360, y: 440, size: 110, color: GOLD, width: 900 }); const c = chip(S, 'YOU BORROWED R20 000', 1360, 600, '#fff', 46);
  return { sts, b, c, k: at('29900') };
}, (s, lt) => { s.sts.forEach((st, i) => st.show(clamp((lt - i * .3) / 1.4))); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .6); });

cut(N('nearly 10000 rand in interest', 418.8), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const tp = L5.tap(S.sub, { x: 640, y: 260, s: 1.1 }); const st = stack(S.sub, { x: 640, y: 980, n: 10 }); const b = big(S, 'ABOUT R9 900', { x: 1340, y: 420, size: 130, color: GOLD, width: 900 }); const c = chip(S, 'JUST IN INTEREST', 1340, 580, '#fff', 50);
  return { tp, st, b, c };
}, (s, lt, t) => { s.tp.tick(t, 3); s.st.show(clamp(lt / 2.4)); s.b.set(lt, .2); s.c.set(lt, .6); });

cut(N('stretch it to five years', 421.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const c = cal(S.sub, { x: 560, y: 560, s: .95, top: 'OVER', bigT: '60', sub: 'MONTHS', col: '#5a24a8' }); const b = big(S, 'R626 A MONTH', { x: 1340, y: 460, size: 120, color: '#fff', width: 900 }); const c2 = chip(S, 'INSTALMENT DROPS', 1340, 620, GREEN, 50);
  return { c, b, c2, k: at('626') };
}, (s, lt) => { const q = E.outB(clamp(lt / .8)); L5.T(s.c, 560, 560, 0, .95 * (.8 + .2 * q), .95 * (.8 + .4 * q)); s.b.set(lt, s.k - .2); s.c2.set(lt, s.k + .3); });

cut(N('sounds better', 425.9), 'purple', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 960, y: 1010, s: 1.3 }); const q = big(S, 'SOUNDS BETTER?', { x: 960, y: 200, size: 120, color: GOLD }); return { f, q };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'neutral' }); s.q.set(lt, .1); });

cut(N('youd pay about 37500', 427.1), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const br = bars(S, [{ label: '3 YEARS', v: 29.9, col: CYAN, k: .1, txt: 'R29 900' }, { label: '5 YEARS', v: 37.5, col: RED, k: at('37500') - .2, txt: 'R37 500' }], { x: 520, y: 400, w: 1000, gap: 220, max: 45 });
  const c = chip(S, 'TOTAL YOU PAY BACK', 960, 220, '#fff', 50); cue(a + at('37500'), 'impact', .2); return { br, c };
}, (s, lt) => { s.br.set(lt); s.c.set(lt, .1); });

cut(N('every extra month', 430.8), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cs = [0, 1, 2, 3].map(i => cal(S.sub, { x: 420 + i * 360, y: 600, s: .6, top: 'MONTH', bigT: String(37 + i * 7), sub: '+ INTEREST', col: RED })); const b = big(S, 'MORE MONTHS, MORE INTEREST', { x: 960, y: 170, size: 90, color: '#fff' });
  return { cs, b };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, i * .35, { bob: 4, ph: i })); s.b.set(lt, .2); });

cut(N('lower instalment much bigger bill', 435.8), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 960, s: 1.0, col: ORANGE }); const cL = L5.coin(S.sub, { x: 0, y: 0, r: 70 }); ss.left.appendChild(cL); L5.T(cL, 0, -60); const stR = stack(S.sub, { x: 0, y: 0, n: 12, r: 70 }); ss.right.appendChild(stR); L5.T(stR, 0, -40);
  const l = chip(S, 'INSTALMENT ↓', 520, 380, GREEN, 56); const r = chip(S, 'TOTAL BILL ↑', 1400, 260, RED, 56); return { ss, l, r, k: at('bigger') };
}, (s, lt) => { s.ss.tilt(-E.ioC(clamp((lt - s.k + .3) / .8)) * 1.2 + Math.sin(lt * 2) * .05); s.l.set(lt, .1); s.r.set(lt, s.k - .2); });

cut(N('so before you sign', 438.3), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const d = loan(S.sub, { x: 640, y: 560, s: 1.1, title: 'AGREEMENT', amt: 'TOTAL: R?' }); const b = big(S, 'ASK FOR THE TOTAL COST', { x: 1340, y: 420, size: 84, color: GOLD, width: 1000 }); const c = chip(S, 'NOT JUST THE MONTHLY AMOUNT', 1340, 560, '#fff', 42);
  return { d, b, c, k: at('total cost'), k2: at('not just') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 3 }); s.b.set(lt, s.k - .3); s.c.set(lt, s.k2 - .2); });

cut(N('three protect your savings', 443.2), 'mint', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 990, s: .85 }); const sh = L5.shield(S.sub, { x: 640, y: 330, s: .6, col: '#3fe6c8' }); const b = big(S, '3. PROTECT YOUR SAVINGS', { x: 1320, y: 420, size: 84, color: '#fff', width: 1100 }); return { j, sh, b };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.7); L5.pop(s.sh, lt, .4, { bob: 5 }); s.b.set(lt, .2); });

cut(N('keep up to 100000 rand per bank', 445.6), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 640, y: 520, s: 1.0, col: '#3fe6c8', label: 'R100 000', fs: 80 }); const l = logo(S, 'codi', { x: 1340, y: 480, from: 'right', caption: 'COVERED BY CODI' }); return { sh, l };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4 }); s.l.set(lt, .5); });

cut(N('siphos 8000 rand would be', 450.9), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 560, y: 900, s: .85, label: 'R8 000' }); const sh = L5.shield(S.sub, { x: 560, y: 330, s: .5, col: '#3fe6c8' }); const lg = logo(S, 'ab', { x: 1420, y: 560, w: 380, h: 160, from: 'right' }); const bs = [0, 1, 2].map(i => L5.bankFront(S.sub, { x: 1120 + i * 300, y: 900, s: .4, roof: [GREEN, BLUE, ORANGE][i] }));
  const c = chip(S, 'FULLY COVERED TODAY', 960, 170, GREEN, 56); const c2 = chip(S, 'ANY REGISTERED BANK', 1420, 360, '#fff', 42); return { lb, sh, lg, bs, c, c2, k: at('registered'), ka: at('african bank') };
}, (s, lt, t) => { s.lg.set(lt, s.ka - .3, { out: s.k - 1.2 }); L5.pop(s.lb, lt, 0, { bob: 3 }); s.lb.months(1); s.lb.tick(t); L5.pop(s.sh, lt, .4, { bob: 4 }); s.bs.forEach((b, i) => { L5.pop(b, lt, s.k - 1 + i * .2, { bob: 2 }); b.tick(t); }); s.c.set(lt, .3); s.c2.set(lt, s.k - .2); });

cut(N('you dont apply', 456.7), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const ph = L5.phone(S.sub, { x: 640, y: 560, s: 1.0, w: 330, h: 620, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: 120, fill: '#05607a' }, g); L5.txt(g, 'MY ACCOUNT', { x: w / 2, y: 82, 'font-size': 38, fill: '#fff' });
    sv('circle', { cx: w / 2, cy: 300, r: 110, fill: '#3fe6c8' }, g); L5.txt(g, '✓', { x: w / 2, y: 340, 'font-size': 120, fill: '#06303a' }); L5.txt(g, 'COVERED', { x: w / 2, y: 480, 'font-size': 48, fill: '#1b1533' }); return null; } });
  const c1 = chip(S, 'NO FORM', 1340, 400, '#fff', 60); const c2 = chip(S, 'NO FEE', 1340, 540, '#fff', 60); const c3 = chip(S, 'AUTOMATIC', 1340, 700, GOLD, 70); return { ph, c1, c2, c3, k1: at('apply'), k2: at('pay'), k3: at('automatic') };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.c1.set(lt, s.k1 - .2); s.c2.set(lt, s.k2 - .2); s.c3.set(lt, s.k3 - .2); });

cut(N('more than 100000 rand', 460.5), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const b1 = L5.bankFront(S.sub, { x: 560, y: 940, s: .7, roof: BLUE }); const b2 = L5.bankFront(S.sub, { x: 1360, y: 940, s: .7, roof: GREEN }); const s1 = L5.shield(S.sub, { x: 560, y: 360, s: .45, col: '#3fe6c8', label: 'R100k', fs: 70 }); const s2 = L5.shield(S.sub, { x: 1360, y: 360, s: .45, col: '#3fe6c8', label: 'R100k', fs: 70 });
  const c = chip(S, 'USE A SECOND BANK', 960, 170, GOLD, 56); return { b1, b2, s1, s2, c, k: at('second') };
}, (s, lt, t) => { s.b1.tick(t); s.b2.tick(t); L5.pop(s.s1, lt, .2, { bob: 4 }); L5.pop(s.s2, lt, s.k - .3, { bob: 4, ph: 1 }); s.c.set(lt, s.k - .2); });

cut(N('and if a loan is already too big', 463.7), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const f = person(S.sub, 22, ORANGE, { x: 700, y: 1000, s: 1.25 }); const d = loan(S.sub, { x: 1300, y: 560, s: .95, amt: 'TOO BIG' }); const p = payslip(S.sub, { x: 1300, y: 900, s: .5 }); const c = chip(S, 'DON’T WAIT FOR THE COLLECTORS', 960, 160, GOLD, 50);
  return { f, d, p, c, k: at('dont wait') };
}, (s, lt, t) => { s.f.set(t, { pose: 'sad', expr: 'worried' }); L5.pop(s.d, lt, 0, { bob: 4 }); L5.pop(s.p, lt, .4, { bob: 2 }); s.c.set(lt, s.k - .2); });

cut(N('watch our guide to debt review', 468.2), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const ph1 = L5.phone(S.sub, { x: 640, y: 560, s: .9, w: 330, h: 600, screen: (g, d, w, h) => { sv('rect', { x: 20, y: 120, width: w - 40, height: 300, rx: 24, fill: '#ffd84a' }, g); L5.txt(g, 'DEBT REVIEW', { x: w / 2, y: 260, 'font-size': 46, fill: '#1b1533' }); L5.txt(g, 'GUIDE', { x: w / 2, y: 320, 'font-size': 40, fill: '#1b1533' }); return null; } });
  const ph2 = L5.phone(S.sub, { x: 1280, y: 560, s: .9, w: 330, h: 600, screen: (g, d, w, h) => { sv('rect', { x: 20, y: 120, width: w - 40, height: 300, rx: 24, fill: '#8affea' }, g); L5.txt(g, 'CREDIT SCORE', { x: w / 2, y: 260, 'font-size': 44, fill: '#1b1533' }); L5.txt(g, 'GUIDE', { x: w / 2, y: 320, 'font-size': 40, fill: '#1b1533' }); return null; } });
  const c = chip(S, 'WATCH NEXT', 960, 140, GOLD, 56); ph2.setAttribute('opacity', 0); return { ph1, ph2, c };
}, (s, lt) => { L5.pop(s.ph1, lt, 0, { x: 960, bob: 4 }); s.ph2.setAttribute('opacity', 0); s.c.set(lt, .1); });

cut(N('and check your credit report', 471.6), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const g = L5.gauge(S.sub, { x: 620, y: 700, s: .8 }); const ph = L5.phone(S.sub, { x: 1340, y: 560, s: .9, w: 330, h: 600, screen: (g2, d, w, h) => { sv('rect', { x: 20, y: 120, width: w - 40, height: 300, rx: 24, fill: '#8affea' }, g2); L5.txt(g2, 'CREDIT SCORE', { x: w / 2, y: 260, 'font-size': 44, fill: '#1b1533' }); L5.txt(g2, 'GUIDE', { x: w / 2, y: 320, 'font-size': 40, fill: '#1b1533' }); return null; } });
  const c = chip(S, 'CHECK YOUR REPORT FREE', 960, 140, GOLD, 52); return { g, ph, c };
}, (s, lt, t) => { s.g.set(560 + 120 * E.ioC(clamp(lt / 2)), false); s.g.tick(t); L5.pop(s.ph, lt, .2, { bob: 4 }); s.c.set(lt, .2); });

cut(N('quick recap', 474.7), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 960, y: 520, s: 1.0, col: '#3fe6c8', label: 'SAVINGS', fs: 64 }); const b = big(S, 'RECAP', { x: 960, y: 150, size: 110, color: GOLD });
  const c1 = chip(S, 'WHEN A LENDER FAILS, SAVINGS CAN BE PROTECTED', 960, 900, GREEN, 44); return { sh, b, c1, k1: at('protected') };
}, (s, lt) => { L5.pop(s.sh, lt, .2, { bob: 4 }); s.b.set(lt, 0); s.c1.set(lt, s.k1 - .6); });

cut(N('but your debt doesnt', 479.3), 'ember', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = sipho(S.sub, { x: 760, y: 940, s: 1.1 }); const bc = L5.ballChain(S.sub, { x: 790, y: 925, s: 1.0, label: 'DEBT' }); const c2 = chip(S, 'YOUR DEBT DOESN’T DISAPPEAR', 960, 200, RED, 56); return { f, bc, c2 };
}, (s, lt, t) => { s.f.set(t, { pose: 'stand', expr: 'neutral' }); s.bc.tick(t); s.c2.set(lt, .2); });

cut(N('know the total cost', 481.2), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const d = loan(S.sub, { x: 560, y: 560, s: .9, title: 'TOTAL COST', amt: 'R?' }); const sh = L5.shield(S.sub, { x: 1360, y: 520, s: .85, col: '#3fe6c8', label: 'R100 000', fs: 76 }); const c = chip(S, 'BEFORE YOU BORROW', 560, 920, GOLD, 44); const c2 = chip(S, 'PER BANK', 1360, 920, '#fff', 44);
  return { d, sh, c, c2, k: at('savings inside') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 3 }); L5.pop(s.sh, lt, s.k - .5, { bob: 4 }); s.c.set(lt, .5); s.c2.set(lt, s.k); });

cut(N('if this helped subscribe', 487.1), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 420, r: 170, label: '0' }); const b = big(S, 'SUBSCRIBE TO MONEY FROM ZERO', { x: 960, y: 780, size: 100, color: '#fff' }); cue(a + .3, 'pop', .3); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 420 + Math.sin(lt * 2) * 10, 0, 1, .6 + .4 * Math.cos(lt * 2.5)); s.b.set(lt, .1); });

cut(N('new shorts every day', 489.9), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 560, s: 1.1, w: 330, h: 600, screen: (g, d, w, h) => { for (let i = 0; i < 3; i++) { sv('rect', { x: 24, y: 40 + i * 185, width: w - 48, height: 165, rx: 22, fill: ['#ffd84a', '#8affea', '#ff8fc5'][i] }, g); L5.txt(g, ['YOU STILL OWE', 'R100 000 LINE', 'TOTAL COST'][i], { x: w / 2, y: 140 + i * 185, 'font-size': 40, fill: '#1b1533' }); } return null; } });
  const b1 = big(S, 'SHORTS EVERY DAY', { x: 1360, y: 420, size: 110, color: '#fff' }); const b2 = big(S, 'A FULL GUIDE EVERY WEEK', { x: 1380, y: 620, size: 84, color: GOLD }); return { p, b1, b2, k: at('a full') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { s: 1.1, bob: 4 }); s.b1.set(lt, .1); s.b2.set(lt, s.k - .2); });

cut(N('this is general information', 493.6), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 360, r: 150, label: '0' }); const w = big(S, 'GENERAL INFORMATION,<br>NOT FINANCIAL ADVICE', { x: 960, y: 700, size: 90, color: '#fff' }); w.style.whiteSpace = 'normal'; w.style.lineHeight = '1.05'; return { c, w };
}, (s, lt) => { L5.T(s.c, 960, 360 + Math.sin(lt * 2) * 8, 0, 1, .6 + .4 * Math.cos(lt * 2)); s.w.set(lt, .1); }, { in: 'fade' });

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
const T_END_A = N('this is general information', 493.6);
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 62 || (t > N('so what does this mean for you', 382.0) && t < N('your debt follows you', 385.9)) || (t > N('quick recap', 474.7) && t < T_END_A)) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
window.META = { music: { style: 'doc', drop: N('lets start from zero', 61.7), end: END, breaks: [[N('on wednesday the sixth', 139.7), N('on wednesday the sixth', 139.7) + 1.6], [N('so what does this mean for you', 382.0), N('so what does this mean for you', 382.0) + 1.8]] } };
