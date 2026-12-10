/* Money From Zero main17: Savings account vs money market vs fixed deposit (how-to, Look v5 bright flat 2D). One cut() per shot, timed with N(phrase, near).
   Ayanda and her daughter are illustrations. No real people, no real banknotes or coins (stylised R coins only).
   Real logos (Capitec, SARB, CODI, SARS, VBS from Rodney's Drive folder; Satrix from satrix.co.za) appear on clean cards only while the voice names them.
   Real photos (Unsplash licence, credited on the card and in the description): Durban, classroom, calendar, padlock, phone, pipes, rooftops, columns, keys.
   New props for this video in engine/look5.js: lockbox (fixed deposit), pool (money market fund), hourglass, basket (inflation), tap (interest). */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv, el } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main17_savings_vs_fixed/';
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
const chip = (S, text, x, y, bg, size = 70) => L5.tag(S.ui, text, { x, y, size, bg });
const big = (S, html, o) => L5.big(S.ui, html, o);
const FLAG = (S, code, x, y, r = 40) => { const g = L5.grp(S.sub, x, y, 1); C.flag(g, S.sub.defs, code, { r }); return g; };
const LOGO = { capitec: [IMG + 'logo_capitec.png', 420, 270], satrix: [IMG + 'logo_satrix.png', 620, 200], sarb: [IMG + 'logo_sarb.png', 420, 290], codi: [IMG + 'logo_codi.png', 330, 330], sars: [IMG + 'logo_sars.png', 560, 210], vbs: [IMG + 'logo_vbs.png', 460, 260] };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k][0], Object.assign({ w: LOGO[k][1], h: LOGO[k][2] }, o));
const PH = {
  durban: ['ph_durban.jpg', 'Durban. Photo: Weyland Swart / Unsplash'], beach: ['ph_durban2.jpg', 'Durban North. Photo: Joash Viriah / Unsplash'], class: ['ph_class.jpg', 'Photo: Ivan Aleksic / Unsplash'],
  cal: ['ph_cal.jpg', 'Photo: Maddi Bazzocco / Unsplash'], lock: ['ph_lock.jpg', 'Photo: Oxa Roxa / Unsplash'], phone: ['ph_phone.jpg', 'Photo: Gilles Lambert / Unsplash'], pipe: ['ph_pipe.jpg', 'Photo: iridial / Unsplash'],
  houses: ['ph_houses.jpg', 'Gauteng. Photo: Zakhele Soldat / Unsplash'], columns: ['ph_columns.jpg', 'Photo: Nate Holland / Unsplash'], keys: ['ph_keys.jpg', 'Photo: Bence Balla-Schottner / Unsplash'],
  corridor: ['ph_corridor.jpg', 'Photo: Gonzalo Kenny / Unsplash'], piggy: ['ph_piggy.jpg', 'Photo: Sasun Bughdaryan / Unsplash'] };
const photo = (S, k, o = {}) => L5.photo(S.ui, IMG + PH[k][0], Object.assign({ credit: PH[k][1] }, o));
// ---------- people ----------
const ay = (L, o = {}) => L5.figure(L, Object.assign({ female: true, hair: 'bun', hairC: '#1d120c', skin: '#6b4429', shirt: '#2fc4c8', pants: '#1f4f7a', seed: 4 }, o));
const kid = (L, o = {}) => L5.figure(L, Object.assign({ female: true, skin: '#6b4429', shirt: PINK, pants: '#3a2a6a', seed: 7, s: .6 }, o));
// ---------- small helpers ----------
/** a calendar page */
function cal(L, { x = 960, y = 540, s = 1, top = 'MONTH', bigT = '1', sub = '', col = '#e0245e' } = {}) {
  const g = L5.grp(L, x, y, s); sv('rect', { x: -230 + 14, y: -260 + 20, width: 460, height: 520, rx: 40, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -230, y: -260, width: 460, height: 520, rx: 40, fill: '#fff8ec' }, g); sv('rect', { x: -230, y: -260, width: 460, height: 130, rx: 40, fill: col }, g); sv('rect', { x: -230, y: -170, width: 460, height: 40, fill: col }, g);
  g.top = L5.txt(g, top, { x: 0, y: -180, 'font-size': 56, fill: '#fff', 'letter-spacing': 3 }); g.big = L5.txt(g, bigT, { x: 0, y: 130, 'font-size': 230, fill: '#1b1533' }); g.sub = L5.txt(g, sub, { x: 0, y: 215, 'font-size': 44, fill: '#7a6bb0', 'letter-spacing': 4 });
  [-120, 120].forEach(dx => sv('rect', { x: dx - 16, y: -290, width: 32, height: 70, rx: 16, fill: '#c9cbe8' }, g)); return g;
}
/** a generic banking-app screen: header + rows [[label, value, colour]] */
function app(title, rows, { hdr = BLUE, big: bigV = '', bigC = '#1b1533', btn = '' } = {}) {
  return (g, d, w, h) => {
    sv('rect', { x: 0, y: 0, width: w, height: 120, fill: hdr }, g); L5.txt(g, title, { x: w / 2, y: 84, 'font-size': 40, fill: '#fff', 'letter-spacing': 2 });
    if (bigV) L5.txt(g, bigV, { x: w / 2, y: 230, 'font-size': 84, fill: bigC });
    const y0 = bigV ? 290 : 150; rows.forEach((r, i) => { sv('rect', { x: 20, y: y0 + i * 96, width: w - 40, height: 80, rx: 18, fill: r[2] || '#e8ecff' }, g);
      L5.txt(g, r[0], { x: 40, y: y0 + i * 96 + 52, 'font-size': 32, fill: '#1b1533', 'text-anchor': 'start' }); L5.txt(g, r[1], { x: w - 40, y: y0 + i * 96 + 52, 'font-size': 34, fill: '#1b1533', 'text-anchor': 'end' }); });
    if (btn) { sv('rect', { x: 40, y: h - 120, width: w - 80, height: 80, rx: 40, fill: GOLD }, g); L5.txt(g, btn, { x: w / 2, y: h - 66, 'font-size': 36, fill: '#2a1a05' }); }
    return null;
  };
}
/** horizontal rate bars: items [{label, v, col, k}] grow on their key times; max = full width value */
function bars(S, items, { x = 420, y = 360, w = 1100, h = 96, gap = 150, max = 10, unit = '%', dec = 2, size = 54 } = {}) {
  const L = S.sub; const out = items.map((it, i) => { const yy = y + i * gap; sv('rect', { x, y: yy, width: w, height: h, rx: h / 2, fill: '#000', opacity: .22 }, L.svg);
    const r = sv('rect', { x, y: yy, width: 0, height: h, rx: h / 2, fill: L5.fill(L.defs, it.col) }, L.svg);
    const lab = L5.tag(S.ui, it.label, { x: x - 30, y: yy + h / 2, size: 40, bg: '#fff' }); lab.style.transformOrigin = '100% 50%'; lab.style.left = 'auto'; lab.style.right = (1920 - x + 30) + 'px';
    const val = L5.txt(L.svg, '', { x: x + 30, y: yy + h * .7, 'font-size': size, fill: '#fff', 'text-anchor': 'start' }); return { r, lab, val, it, yy }; });
  return { set: lt => out.forEach(o => { const q = E.ioC(clamp((lt - o.it.k) / .9)); const ww = w * o.it.v / max * q; o.r.setAttribute('width', Math.max(0, ww));
    o.val.setAttribute('x', x + Math.max(ww, 0) + 24); o.val.textContent = q > 0 ? (o.it.txt || ((o.it.v * q).toFixed(dec) + unit)) : ''; o.lab.set(lt, o.it.k - .4); o.lab.style.transform = o.lab.style.transform.replace('translate(-50%,-50%)', 'translate(0,-50%)'); }) };
}
/** a coin column (stack) */
function stack(L, { x = 960, y = 900, n = 10, r = 56, col = GOLD } = {}) { const g = L5.grp(L, x, y, 1); const cs = []; for (let i = 0; i < n; i++) cs.push(L5.coin(L, { parent: g, x: 0, y: -i * r * .42, r, col })); g.show = q => cs.forEach((c, i) => c.setAttribute('opacity', i < q * n ? 1 : 0)); return g; }
/** a seesaw: beam tilts by k (-1 left down .. 1 right down) */
function seesaw(L, { x = 960, y = 820, s = 1, w = 1200, col = ORANGE } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 20, 300, 26, .35);
  sv('path', { d: 'M-120,0 L0,-200 L120,0Z', fill: L5.fill(d, '#c9cbe8') }, g); const beam = sv('g', { transform: 'translate(0,-210)' }, g);
  sv('rect', { x: -w / 2, y: -24, width: w, height: 48, rx: 24, fill: L5.fill(d, col) }, beam);
  g.left = sv('g', { transform: `translate(${-w / 2 + 130},-30)` }, beam); g.right = sv('g', { transform: `translate(${w / 2 - 130},-30)` }, beam);
  g.tilt = k => beam.setAttribute('transform', `translate(0,-210) rotate(${(k * 9).toFixed(2)})`); return g;
}
/** a padlock-free generic bank card on the screen */
const coinsAt = (L, pts, r = 40) => pts.map(([x, y]) => L5.coin(L, { x, y, r }));
/** a stylised money pile of R100 notes (never real banknotes) */
const notes = (L, x, y, n = 6, w = 260) => { const ns = []; for (let i = 0; i < n; i++) ns.push(L5.note(L, { x, y, w, val: 'R100', col: ['#2fd27f', '#47e3ff', '#ff8f3a'][i % 3] })); return ns; };
const fan = (ns, lt, a, cx, cy, spread = 40) => ns.forEach((g, i) => { const q = E.outB(clamp((lt - a - i * .06) / .4)); const m = ns.length / 2 - .5; const ang = (i - m) * 9 * q; L5.T(g, cx + (i - m) * spread * q, cy - Math.cos(ang / 57) * 30 * q, ang, .9); });
/** checkbox list on a clipboard */
function clip(L, { x = 960, y = 560, s = 1, items = ['ONE', 'TWO', 'THREE'], col = '#3a4fd0' } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); sv('rect', { x: -330 + 16, y: -400 + 22, width: 660, height: 800, rx: 40, fill: '#000', opacity: .28 }, g);
  sv('rect', { x: -330, y: -400, width: 660, height: 800, rx: 40, fill: L5.fill(d, '#c98a4a') }, g); sv('rect', { x: -290, y: -350, width: 580, height: 720, rx: 24, fill: '#fffdf6' }, g);
  sv('rect', { x: -110, y: -430, width: 220, height: 80, rx: 22, fill: L5.fill(d, '#9aa6c8') }, g);
  g.ticks = items.map((t, i) => { const yy = -220 + i * 200; sv('rect', { x: -240, y: yy - 50, width: 100, height: 100, rx: 20, fill: 'none', stroke: col, 'stroke-width': 10 }, g);
    L5.txt(g, t, { x: -110, y: yy + 22, 'font-size': 64, fill: '#1b1533', 'text-anchor': 'start' });
    const tk = sv('path', { d: `M-225,${yy} L-195,${yy + 32} L-140,${yy - 34}`, fill: 'none', stroke: GREEN, 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); const len = 140; tk.style.strokeDasharray = len; tk.style.strokeDashoffset = len; return tk; });
  g.tick = (i, q) => { g.ticks[i].style.strokeDashoffset = 140 * (1 - clamp(q)); }; return g;
}
/** a simple generic car (side), for loans */
function car(L, { x = 960, y = 880, s = 1, col = '#ff5fa2' } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 0, 300, 26, .35);
  sv('path', { d: 'M-300,-60 L-300,-130 Q-290,-170 -240,-176 L-150,-180 L-80,-270 Q-60,-290 -20,-290 L130,-290 Q170,-290 200,-250 L250,-180 Q300,-170 300,-130 L300,-60Z', fill: L5.fill(d, col) }, g);
  sv('path', { d: 'M-60,-262 L-110,-190 L40,-190 L40,-262Z M70,-262 L70,-190 L210,-190 L170,-250 Q160,-262 140,-262Z', fill: '#bfe9ff', opacity: .9 }, g);
  const wh = [-180, 180].map(wx => { const w2 = sv('g', {}, g); sv('circle', { cx: 0, cy: 0, r: 64, fill: '#1b1533' }, w2); sv('circle', { cx: 0, cy: 0, r: 30, fill: '#c9cbe8' }, w2); sv('rect', { x: -6, y: -28, width: 12, height: 56, rx: 6, fill: '#8a8fb8' }, w2); return w2; });
  g.tick = t => wh.forEach((w2, i) => w2.setAttribute('transform', `translate(${[-180, 180][i]},-60) rotate(${(t * 200) % 360})`)); g.tick(0); return g; }
/** a drop of water (geyser) */
const drops = (L, x, y, n = 6) => { const ds = []; for (let i = 0; i < n; i++) ds.push(sv('path', { d: 'M0,-34 Q24,0 0,22 Q-24,0 0,-34Z', fill: '#6fd0ff' }, L.svg)); return { tick: t => ds.forEach((d, i) => { const k = ((t * .9 + i / n) % 1); d.setAttribute('transform', `translate(${x + (i - n / 2) * 40 + Math.sin(i) * 20},${y + k * 360}) scale(${1 - k * .4})`); d.setAttribute('opacity', (1 - k).toFixed(2)); }) }; };

// =====================================================================================================
// COLD OPEN (night / sunset): the answer first (R200 vs R800), Ayanda, the question, two catches
// =====================================================================================================
cut(0, 'night', { ground: 'city', cam: { z0: 1.1, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 700, y: 900, s: 1.25 }); const c = chip(S, 'EVERYDAY SAVINGS ACCOUNT', 700, 210, GOLD, 60); const b = big(S, 'R10 000', { x: 1360, y: 470, size: 190, color: '#fff' }); const t = chip(S, 'FOR A YEAR', 1360, 640, '#fff', 56);
  return { j, c, b, t, k: at('for a year') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 3 }); s.j.level(.55); s.c.set(lt, 0); s.b.set(lt, .1); s.t.set(lt, s.k - .2); });

cut(N('and youll earn about 200', 3.8), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 90 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 760, y: 960, s: 1.0 }); const tp = L5.tap(S.sub, { x: 780, y: 260, s: 1.1 }); const b = big(S, 'ABOUT R200', { x: 1380, y: 480, size: 150, color: '#fff' }); const t = chip(S, 'A YEAR · 2%', 1380, 640, GOLD, 60); cue(a + at('200'), 'coin', .25);
  return { j, tp, b, t, k: at('200') };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.55); s.tp.tick(t, .6); s.b.set(lt, s.k - .2); s.t.set(lt, s.k + .2); });

cut(N('put the same 10000', 6.2), 'purple', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 700, y: 820, s: 1.15, label: 'FIXED DEPOSIT' }); const b = big(S, 'R10 000', { x: 1400, y: 470, size: 170, color: '#fff' }); const c = chip(S, 'FIXED DEPOSIT', 1400, 640, GOLD, 60); cue(a + at('fixed deposit') + .3, 'click', .3);
  return { lb, b, c, k: at('fixed deposit') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.lock(clamp((lt - s.k) / .5)); s.lb.months(1); s.lb.tick(t); s.b.set(lt, .1); s.c.set(lt, s.k - .1); }, { in: 'whip' });

cut(N('and you could earn about 800', 9.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 760, y: 980, s: .8, label: '12 MONTHS' }); const tp = L5.tap(S.sub, { x: 780, y: 330, s: 1.1 }); const b = big(S, 'ABOUT R800', { x: 1400, y: 480, size: 150, color: GOLD }); const t = chip(S, 'A YEAR · 8%', 1400, 640, '#fff', 60); cue(a + at('800'), 'coins', .3);
  return { lb, tp, b, t, k: at('800') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.months(1); s.lb.tick(t); s.tp.tick(t, 3.2); s.b.set(lt, s.k - .2); s.t.set(lt, s.k + .2); });

cut(N('thats four times more', 11.5), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const A = stack(S.sub, { x: 640, y: 900, n: 3 }); const B = stack(S.sub, { x: 1280, y: 900, n: 12 }); const tA = chip(S, 'R200', 640, 950, '#fff', 64); const tB = chip(S, 'R800', 1280, 950, GOLD, 64);
  const st = L5.stamp(S.ui, '4× MORE', { x: 960, y: 230, size: 110, col: GOLD, rot: -5 }); cue(a + at('four'), 'stamp', .35); return { A, B, tA, tB, st, k: at('four') };
}, (s, lt) => { s.A.show(clamp(lt / .5)); s.B.show(clamp((lt - .2) / 1.2)); s.tA.set(lt, 0); s.tB.set(lt, .3); s.st.set(lt, s.k); }, { in: 'flash' });

cut(N('for one simple decision', 13.3), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const items = [[L5.jar(S.sub, { x: 420, y: 760, s: .6 }), 'SAVINGS'], [L5.pool(S.sub, { x: 960, y: 690, s: .45 }), 'MONEY MARKET'], [L5.lockbox(S.sub, { x: 1500, y: 760, s: .55 }), 'FIXED DEPOSIT']];
  const ts = items.map(([g, l], i) => chip(S, l, [420, 960, 1500][i], 880, ['#fff', CYAN, GOLD][i], 46)); const q = big(S, 'ONE DECISION', { x: 960, y: 200, size: 110, color: '#fff' }); return { items, ts, q };
}, (s, lt, t) => { s.items.forEach(([g], i) => { L5.pop(g, lt, i * .2, { bob: 4, ph: i }); if (g.tick) g.tick(t); if (g.fill) g.fill(1); if (g.level) g.level(.5); if (g.months) g.months(1); }); s.ts.forEach((c, i) => c.set(lt, .2 + i * .2)); s.q.set(lt, .1); });

cut(N('meet ayanda', 15.6), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.1, x0: -30, x1: 30 } }, (S, at, a) => {
  const f = ay(S.sub, { x: 900, y: 990, s: 1.45 }); const t = chip(S, 'AYANDA', 900, 170, GOLD, 64); const t2 = L5.tag(S.ui, 'AN ILLUSTRATION', { x: 900, y: 250, size: 30, bg: 'rgba(255,255,255,.85)' }); cue(a + .2, 'pop', .3); return { f, t, t2 };
}, (s, lt, t) => { s.f.set(t, { pose: lt > .2 && lt < 1.1 ? 'wave' : 'stand', expr: 'smile' }); s.t.set(lt, .1); s.t2.set(lt, .3); });

cut(N('shes a nurse in durban', 16.9), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'durban', { x: 1180, y: 470, w: 1080, h: 620, rot: 1.5 }); const f = ay(S.sub, { x: 380, y: 1010, s: 1.15 }); const fl = FLAG(S, 'za', 760, 230, 46); const c = chip(S, 'NURSE · DURBAN', 1180, 870, GOLD, 56);
  return { p, f, fl, c, k: at('durban') };
}, (s, lt, t) => { s.p.set(lt, 0); s.f.set(t, { pose: 'present', expr: 'smile' }); L5.pop(s.fl, lt, s.k - .2); s.c.set(lt, s.k - .1); });

cut(N('and this december she has', 18.3), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const f = ay(S.sub, { x: 520, y: 1000, s: 1.2 }); const ns = notes(S.sub, 1180, 620, 7); const b = big(S, 'R10 000', { x: 1180, y: 300, size: 170, color: GOLD }); const c = chip(S, 'BONUS LEFT OVER', 1180, 880, '#fff', 56); cue(a + at('10000'), 'cash', .3);
  return { f, ns, b, c, k: at('10000'), kb: at('bonus') };
}, (s, lt, t) => { s.f.set(t, { pose: 'hold', expr: 'happy' }); fan(s.ns, lt, s.k - .3, 1180, 640, 46); s.b.set(lt, s.k - .2); s.c.set(lt, s.kb - .2); });

cut(N('its for her daughters school fees', 22.3), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'class', { x: 1220, y: 470, w: 980, h: 600, rot: -1.5 }); const f = ay(S.sub, { x: 300, y: 1010, s: 1.0 }); const k = kid(S.sub, { x: 470, y: 1010 }); const c = chip(S, 'SCHOOL FEES', 1220, 850, '#fff', 56); const d = chip(S, 'JANUARY 2028', 1220, 950, GOLD, 64);
  return { p, f, k, c, d, kd: at('january') };
}, (s, lt, t) => { s.p.set(lt, 0); s.f.set(t, { pose: 'stand', expr: 'smile', look: 1 }); s.k.set(t + .4, { pose: 'wave', expr: 'happy' }); s.c.set(lt, .3); s.d.set(lt, s.kd - .2); });

cut(N('she wants it to grow', 26.3), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const ch = L5.chart(S.sub, [10, 10.1, 10.25, 10.4, 10.6, 10.8], { x: 700, y: 820, w: 1000, h: 480, col: GOLD, min: 9.8, max: 10.9 }); const f = ay(S.sub, { x: 380, y: 1000, s: 1.05 }); const c = chip(S, 'GROW', 1200, 200, GOLD, 70); return { ch, f, c };
}, (s, lt, t) => { s.ch.draw(E.ioC(clamp(lt / 1.4))); s.f.set(t, { pose: 'think', expr: 'smile' }); s.c.set(lt, .2); });

cut(N('but she also wants to know its safe', 27.9), 'navy', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 1260, y: 520, s: 1.05, col: '#3fe6c8', label: 'SAFE', fs: 110 }); const f = ay(S.sub, { x: 520, y: 1000, s: 1.15 }); return { sh, f, k: at('safe') };
}, (s, lt, t) => { L5.pop(s.sh, lt, s.k - .5, { bob: 4 }); s.f.set(t, { pose: 'point', expr: 'focus' }); });

cut(N('and that she can get to it', 30.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 50 }, (S, at, a) => {
  const f = ay(S.sub, { x: 600, y: 1000, s: 1.15 }); const p = L5.phone(S.sub, { x: 1240, y: 540, s: .9, w: 400, h: 680, screen: app('MY SAVINGS', [['Balance', 'R10 000'], ['Available', 'R10 000', '#d9ffe9']], { btn: 'TAKE OUT' }) });
  const c = chip(S, 'ACCESS', 1240, 150, GOLD, 60); return { f, p, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'smile' }); L5.pop(s.p, lt, 0, { bob: 4 }); s.c.set(lt, .3); });

cut(N('so where should she put it', 32.0), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const f = ay(S.sub, { x: 960, y: 1010, s: 1.3 }); const q = big(S, 'WHERE?', { x: 960, y: 250, size: 180, color: GOLD }); return { f, q };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'worried' }); s.q.set(lt, .2); });

cut(N('a savings account a money market', 33.9), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const g1 = L5.jar(S.sub, { x: 380, y: 760, s: .72 }); const g2 = L5.pool(S.sub, { x: 960, y: 640, s: .55 }); const g3 = L5.lockbox(S.sub, { x: 1540, y: 760, s: .62 });
  const ks = [at('savings'), at('money market'), at('fixed deposit')]; const ts = ['SAVINGS ACCOUNT', 'MONEY MARKET', 'FIXED DEPOSIT'].map((l, i) => chip(S, l, [380, 960, 1540][i], 880, ['#fff', CYAN, GOLD][i], 50));
  return { gs: [g1, g2, g3], ts, ks };
}, (s, lt, t) => { s.gs.forEach((g, i) => { L5.pop(g, lt, s.ks[i] - .3, { bob: 4, ph: i }); }); s.gs[0].level(.5); s.gs[1].tick(t); s.gs[1].fill(1); s.gs[2].months(1); s.ts.forEach((c, i) => c.set(lt, s.ks[i] - .2)); });

cut(N('each one pays differently', 37.8), 'teal', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const tps = [420, 960, 1500].map(x => L5.tap(S.sub, { x: x + 60, y: 300, s: .9 })); const js = [420, 960, 1500].map(x => L5.jar(S.sub, { x, y: 1000, s: .78 }));
  const c = chip(S, 'PAYS DIFFERENTLY', 960, 150, GOLD, 60); return { tps, js, c };
}, (s, lt, t) => { s.tps.forEach((tp, i) => tp.tick(t, [.6, 1.8, 3][i])); s.js.forEach((j, i) => { L5.pop(j, lt, i * .15, { bob: 2 }); j.level([.3, .55, .8][i]); }); s.c.set(lt, .1); });

cut(N('and each one has a catch', 39.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const ws = [520, 960, 1400].map((x, i) => L5.warn(S.sub, { x, y: 560, s: .9, label: String(i + 1) })); const st = L5.stamp(S.ui, 'A CATCH', { x: 960, y: 890, size: 96, col: YEL, rot: -4 }); cue(a + at('catch'), 'stamp', .3);
  return { ws, st, k: at('catch') };
}, (s, lt) => { s.ws.forEach((w, i) => L5.pop(w, lt, i * .2, { bob: 4, sway: 2 })); s.st.set(lt, s.k); }, { in: 'flash' });

cut(N('one of them can lock you out', 41.8), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'lock', { x: 600, y: 520, w: 760, h: 560, rot: -2 }); const lb = L5.lockbox(S.sub, { x: 1400, y: 820, s: .85, label: 'LOCKED' }); const c = chip(S, 'LOCKS YOU OUT', 1400, 200, '#fff', 56); cue(a + at('lock') + .2, 'click', .35);
  return { p, lb, c, k: at('lock') };
}, (s, lt, t) => { s.p.set(lt, 0); L5.pop(s.lb, lt, .2, { bob: 2 }); s.lb.lock(clamp((lt - s.k) / .4)); s.lb.months(.3); s.lb.tick(t); s.c.set(lt, s.k); });

cut(N('and one of them isnt covered', 44.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 960, y: 760, s: .9 }); const sh = L5.shield(S.sub, { x: 960, y: 380, s: .62, col: '#9aa6c8' }); const st = L5.stamp(S.ui, 'NOT COVERED', { x: 960, y: 380, size: 90, col: RED, rot: -8 }); cue(a + at('covered'), 'stamp', .35);
  return { pl, sh, st, k: at('covered') };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(1); L5.pop(s.pl, lt, 0, { bob: 0 }); L5.pop(s.sh, lt, .2, { bob: 4 }); s.st.set(lt, s.k + .1); });

cut(N('most people only find out', 47.5), 'night', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const f = ay(S.sub, { x: 620, y: 1000, s: 1.2 }); const hg = L5.hourglass(S.sub, { x: 1340, y: 520, s: .95 }); const c = chip(S, 'WHEN THEY NEED THE CASH', 1340, 930, GOLD, 52); return { f, hg, c, k: at('need') };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'worried' }); L5.pop(s.hg, lt, 0, { bob: 3 }); s.hg.set(clamp(lt / 3.4)); s.hg.tick(t); s.c.set(lt, s.k - .3); });

cut(N('by the end youll know', 51.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const cb = clip(S.sub, { x: 700, y: 560, s: .95, items: ['RATE', 'ACCESS', 'COVER'] }); const b = big(S, '3 CHECKS', { x: 1420, y: 420, size: 150, color: GOLD }); const c = chip(S, 'BEFORE YOU SIGN', 1420, 600, '#fff', 56);
  return { cb, b, c, k: at('three checks'), ks: at('sign') };
}, (s, lt) => { L5.pop(s.cb, lt, 0, { bob: 3, r: -2 }); [0, 1, 2].forEach(i => s.cb.tick(i, (lt - s.k - i * .3) / .4)); s.b.set(lt, s.k - .3); s.c.set(lt, s.ks - .3); });

cut(N('lets start from zero', 56.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 120 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 450, r: 190, label: '0' }); const b = big(S, 'LET’S START FROM ZERO', { x: 960, y: 820, size: 110, color: '#fff' }); cue(a, 'whoosh', .3); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 450 + Math.sin(lt * 2) * 8, 0, 1, .6 + .4 * Math.cos(lt * 3)); s.b.set(lt, .15); }, { in: 'zoom' });

// =====================================================================================================
// CH1 THE TRADE (ember -> navy -> teal): inflation, why banks pay interest, access vs interest
// =====================================================================================================
cut(N('first why does it matter', 58.6), 'ember', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 960, y: 900, s: 1.1 }); const b = big(S, 'WHERE YOUR CASH SITS', { x: 960, y: 200, size: 104, color: '#fff' }); return { j, b };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 3 }); s.j.level(.6); s.b.set(lt, .1); }, { chap: 1, in: 'zoom' });

cut(N('because your money is quietly shrinking', 61.8), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 30 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 520, r: 230 }); const b = big(S, 'QUIETLY SHRINKING', { x: 960, y: 900, size: 110, color: GOLD }); return { c, b, k: at('shrinking') };
}, (s, lt) => { const q = clamp((lt - s.k + .2) / 1.6); L5.T(s.c, 960, 520 + Math.sin(lt * 2) * 6, Math.sin(lt) * 6, 1 - .35 * E.ioC(q)); s.b.set(lt, s.k - .2); });

cut(N('in october prices in south africa', 64.8), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const bk = L5.basket(S.sub, { x: 640, y: 900, s: 1.1 }); const fl = FLAG(S, 'za', 1380, 250, 50); const b = big(S, '+5.2%', { x: 1380, y: 500, size: 230, color: '#fff' }); const c = chip(S, 'PRICES · OCT 2026 VS A YEAR BEFORE', 1380, 700, GOLD, 44);
  cue(a + at('52'), 'pop', .3); return { bk, fl, b, c, k: at('52'), kf: at('south africa') };
}, (s, lt) => { L5.pop(s.bk, lt, 0, { bob: 2 }); L5.pop(s.fl, lt, s.kf - .2); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('thats stats sas inflation number', 70.3), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1340, source: 'Stats SA, via SAnews', date: '18 Nov 2026', quote: 'The Consumer Price Index (CPI) has risen to 5.2% in October 2026, up from 4.5% in September.', hl: ['5.2% in October 2026'] }); return { r };
}, (s, lt) => { s.r.set(lt, 0); });

cut(N('if your savings earn 2', 72.8), 'ember', { ground: 'none', cam: { z0: 1.04, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const br = bars(S, [{ label: 'YOUR SAVINGS', v: 2, col: GREEN, k: at('2') }, { label: 'PRICES', v: 5.2, col: RED, k: at('rise') }], { x: 560, y: 330, w: 1100, h: 130, gap: 260, max: 6, dec: 1, size: 80 });
  const bk = L5.basket(S.sub, { x: 1500, y: 1000, s: .5 }); const j = L5.jar(S.sub, { x: 420, y: 1000, s: .45 }); return { br, bk, j };
}, (s, lt, t) => { s.br.set(lt); L5.pop(s.bk, lt, .5, { bob: 2 }); L5.pop(s.j, lt, .2, { bob: 2 }); s.j.level(.4); });

cut(N('then a year from now your', 77.3), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const c = cal(S.sub, { x: 640, y: 540, s: 1.05, top: 'MONTH', bigT: '1', sub: 'A YEAR FROM NOW' }); const bk = L5.basket(S.sub, { x: 1380, y: 900, s: .95 }); const ch = chip(S, 'BUYS LESS', 1380, 230, GOLD, 64);
  return { c, bk, ch, k: at('buys less') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); s.c.big.textContent = String(1 + Math.min(11, Math.floor(clamp(lt / 2.4) * 12))); L5.pop(s.bk, lt, .2, { bob: 2 }); s.bk.keep(1 - .6 * clamp((lt - s.k) / 1)); s.ch.set(lt, s.k - .2); });

cut(N('in todays money its worth about', 81.9), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const A = stack(S.sub, { x: 560, y: 920, n: 12, r: 70 }); const tA = chip(S, 'R10 000 TODAY', 560, 960, '#fff', 48); const B = stack(S.sub, { x: 1180, y: 920, n: 12, r: 70, col: '#d9a62a' });
  const tB = chip(S, 'A YEAR LATER', 1180, 960, GOLD, 40); const b = big(S, 'R9 700', { x: 1540, y: 420, size: 170, color: GOLD, width: 700 }); const c = chip(S, 'IN TODAY’S MONEY', 1540, 580, '#fff', 48); return { A, B, tA, tB, b, c, k: at('9700') };
}, (s, lt) => { s.tB.set(lt, .4); s.A.show(1); s.B.show(1 - .25 * clamp((lt - s.k + .3) / .8)); s.tA.set(lt, 0); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .2); });

cut(N('so why do banks pay you interest', 86.2), 'navy', { ground: 'city', cam: { z0: 1.08, z1: 1.0, x0: 30, x1: -30 } }, (S, at, a) => {
  const bf = L5.bankFront(S.sub, { x: 1180, y: 930, s: 1.05 }); const f = ay(S.sub, { x: 420, y: 1000, s: 1.1 }); const q = big(S, 'WHY PAY YOU INTEREST?', { x: 960, y: 170, size: 96, color: GOLD }); return { bf, f, q };
}, (s, lt, t) => { L5.pop(s.bf, lt, 0, { bob: 0 }); s.f.set(t, { pose: 'think', expr: 'focus', look: .8 }); s.q.set(lt, .2); }, { chap: 1 });

cut(N('because they lend your money', 89.1), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const bf = L5.bankFront(S.sub, { x: 360, y: 900, s: .6 }); const h = L5.house(S.sub, { x: 1500, y: 560, s: .7 }); const cr = car(S.sub, { x: 1440, y: 990, s: .75 });
  const l1 = L5.link(S.sub, 520, 640, 1300, 430, { col: GOLD, bend: -160 }); const l2 = L5.link(S.sub, 520, 700, 1240, 880, { col: GOLD, bend: 60 }); const c = chip(S, 'LOANS', 900, 200, GOLD, 70);
  return { bf, h, cr, l1, l2, c, kc: at('cars'), kh: at('houses') };
}, (s, lt, t) => { L5.pop(s.bf, lt, 0, { bob: 0 }); L5.pop(s.cr, lt, s.kc - .3, { bob: 0 }); s.cr.tick(t * .2); L5.pop(s.h, lt, s.kh - .3, { bob: 0 }); s.l1.set(t, clamp((lt - s.kh + .3) / .5)); s.l2.set(t, clamp((lt - s.kc + .3) / .5)); s.c.set(lt, .2); });


cut(N('the reserve bank kept the repo rate', 92.8), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const l = logo(S, 'sarb', { x: 520, y: 470, from: 'left', caption: 'SOUTH AFRICAN RESERVE BANK' }); const b = big(S, '7.25%', { x: 1360, y: 420, size: 220, color: '#fff', width: 900 }); const c = chip(S, 'REPO RATE · HELD 19 NOV 2026', 1360, 620, GOLD, 46);
  return { l, b, c, k: at('725') };
}, (s, lt) => { s.l.set(lt, 0); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .2); });

cut(N('and prime is', 97.4), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const h = photo(S, 'houses', { x: 560, y: 520, w: 760, h: 560, rot: -2 }); const cr = car(S.sub, { x: 560, y: 1000, s: .45, col: CYAN }); const b = big(S, '10.75%', { x: 1340, y: 430, size: 220, color: GOLD, width: 900 }); const c = chip(S, 'PRIME: WHAT GOOD BORROWERS PAY', 1340, 630, '#fff', 44);
  return { h, cr, b, c, k: at('1075') };
}, (s, lt, t) => { s.h.set(lt, 0); L5.pop(s.cr, lt, .4, { bob: 0 }); s.cr.tick(t * .3); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .3); });

cut(N('the bank pays you less than it charges', 100.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const bf = L5.bankFront(S.sub, { x: 960, y: 820, s: .7 }); const f = ay(S.sub, { x: 330, y: 1000, s: .9 }); const g2 = L5.figure(S.sub, { x: 1600, y: 1000, s: .9, shirt: ORANGE, seed: 3 });
  const l1 = L5.link(S.sub, 760, 600, 420, 700, { col: GREEN, bend: -80, n: 2 }); const l2 = L5.link(S.sub, 1520, 700, 1160, 600, { col: RED, bend: -80, n: 6 });
  const tA = chip(S, 'PAYS YOU LESS', 420, 420, GREEN, 46); const tB = chip(S, 'CHARGES MORE', 1520, 420, RED, 46); const g = big(S, 'THE GAP = PROFIT', { x: 960, y: 170, size: 96, color: GOLD });
  return { bf, f, g2, l1, l2, tA, tB, g, kc: at('charges'), kg: at('gap') };
}, (s, lt, t) => { L5.pop(s.bf, lt, 0, { bob: 0 }); s.f.set(t, { pose: 'stand', expr: 'neutral' }); s.g2.set(t + 1, { pose: 'give', expr: 'neutral', flip: true }); s.l1.set(t, 1, .2); s.l2.set(t, clamp((lt - s.kc + .3) / .4), .5); s.tA.set(lt, .2); s.tB.set(lt, s.kc - .2); s.g.set(lt, s.kg - .3); });

cut(N('heres the key idea', 105.4), 'teal', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const l = L5.lens(S.sub, { x: 960, y: 480, s: 1.6 }); const b = big(S, 'THE KEY IDEA', { x: 960, y: 880, size: 120, color: GOLD }); cue(a + .3, 'chime', .2); return { l, b };
}, (s, lt) => { L5.pop(s.l, lt, 0, { bob: 6, sway: 4 }); s.b.set(lt, .2); }, { chap: 1, in: 'zoom' });

cut(N('the more freedom you keep', 108.2), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 900, s: 1.0 }); const A = chip(S, 'FREEDOM', 590, 360, CYAN, 64); const B = chip(S, 'INTEREST', 1330, 360, GOLD, 64);
  const ka = L5.coin(S.sub, { parent: ss.right, r: 70 }); const kb = L5.jar(S.sub, { x: 0, y: 0, s: .4 }); ss.left.appendChild(kb); L5.T(kb, 0, 20, 0, .4); kb.level(.4);
  return { ss, A, B, ka, kb, k: at('less') };
}, (s, lt, t) => { const k = E.ioC(clamp((lt - s.k + .4) / 1)); s.ss.tilt(-1 * k + .2 * (1 - k)); s.A.set(lt, 0); s.B.set(lt, .4); });

cut(N('if you can take your money out any second', 111.9), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 540, s: .9, w: 400, h: 680, screen: app('SAVINGS', [['Balance', 'R10 000']], { btn: 'TAKE OUT NOW' }) }); const bf = L5.bankFront(S.sub, { x: 1420, y: 900, s: .7 });
  const c = chip(S, 'ANY SECOND', 640, 140, GOLD, 60); const t2 = chip(S, 'CAN’T PLAN WITH IT', 1420, 260, '#fff', 50); return { p, bf, c, t2, k: at('cant plan') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 4 }); L5.pop(s.bf, lt, .2, { bob: 0 }); s.c.set(lt, .3); s.t2.set(lt, s.k - .3); });

cut(N('so it pays you very little', 116.0), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const tp = L5.tap(S.sub, { x: 980, y: 260, s: 1.3 }); const j = L5.jar(S.sub, { x: 960, y: 1000, s: .9 }); const b = big(S, 'VERY LITTLE', { x: 1500, y: 520, size: 110, color: '#fff', width: 700 }); return { tp, j, b };
}, (s, lt, t) => { s.tp.tick(t, .45); L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.3); s.b.set(lt, .4); });

cut(N('if you promise to leave it for a year', 118.1), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 700, y: 860, s: 1.05, label: 'ONE YEAR' }); const bf = L5.bankFront(S.sub, { x: 1480, y: 900, s: .65 }); const c = chip(S, 'CAN LEND IT FOR A YEAR', 1480, 260, '#fff', 48); return { lb, bf, c, k: at('lend') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.lock(clamp(lt / .6)); s.lb.months(clamp(lt / 3.4)); s.lb.tick(t); L5.pop(s.bf, lt, .2, { bob: 0 }); s.c.set(lt, s.k - .3); });

cut(N('so it pays you more', 121.9), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const tp = L5.tap(S.sub, { x: 980, y: 260, s: 1.3 }); const j = L5.jar(S.sub, { x: 960, y: 1000, s: .9 }); const b = big(S, 'MORE', { x: 1500, y: 520, size: 170, color: GOLD, width: 700 }); cue(a + .3, 'coins', .25); return { tp, j, b };
}, (s, lt, t) => { s.tp.tick(t, 3.5); L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.4 + .4 * clamp(lt / 2)); s.b.set(lt, .2); });

cut(N('access or interest', 123.6), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 960, s: .95, col: CYAN }); const jj = L5.jar(S.sub, { s: .4 }); ss.left.appendChild(jj); L5.T(jj, 0, 20, 0, .4); jj.level(.3); L5.coin(S.sub, { parent: ss.right, r: 70 }); const A = big(S, 'ACCESS', { x: 560, y: 330, size: 130, color: CYAN, width: 700 }); const B = big(S, 'INTEREST', { x: 1360, y: 330, size: 130, color: GOLD, width: 700 });
  const o = big(S, 'OR', { x: 960, y: 330, size: 80, color: '#fff', width: 200 }); const t = chip(S, 'THAT’S THE TRADE', 960, 560, '#fff', 60); return { ss, A, B, o, t, k: at('interest'), kt: at('trade') };
}, (s, lt) => { s.ss.tilt(Math.sin(lt * 1.6) * .7); s.A.set(lt, 0); s.o.set(lt, .3); s.B.set(lt, s.k - .2); s.t.set(lt, s.kt - .3); }, { in: 'flash' });

cut(N('now lets look at the three options', 127.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 70 }, (S, at, a) => {
  const g1 = L5.jar(S.sub, { x: 420, y: 800, s: .7 }); const g2 = L5.pool(S.sub, { x: 960, y: 700, s: .52 }); const g3 = L5.lockbox(S.sub, { x: 1500, y: 800, s: .6 });
  const ns = ['1', '2', '3'].map((n, i) => big(S, n, { x: [420, 960, 1500][i], y: 260, size: 150, color: GOLD, width: 200 })); return { gs: [g1, g2, g3], ns };
}, (s, lt, t) => { s.gs.forEach((g, i) => L5.pop(g, lt, i * .25, { bob: 4, ph: i })); s.gs[0].level(.5); s.gs[1].tick(t); s.gs[1].fill(1); s.gs[2].months(1); s.ns.forEach((n, i) => n.set(lt, .1 + i * .25)); });

// =====================================================================================================
// CH2 OPTION ONE: EVERYDAY SAVINGS (navy) + the notice deposit + CODI
// =====================================================================================================
cut(N('option one', 129.8), 'navy', { ground: 'city', cam: { z0: 1.1, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 930, s: 1.15 }); const n = big(S, '1', { x: 1340, y: 330, size: 260, color: GOLD, width: 400 }); const b = big(S, 'EVERYDAY SAVINGS', { x: 1340, y: 600, size: 100, color: '#fff', width: 1000 });
  return { j, n, b, k: at('everyday') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 3 }); s.j.level(.5); s.n.set(lt, 0); s.b.set(lt, s.k - .3); }, { chap: 1, in: 'zoom' });

cut(N('its the pocket most of us', 133.1), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 1240, y: 540, s: .9, w: 400, h: 680, screen: app('MY ACCOUNTS', [['Main', 'R2 140'], ['Savings', 'R10 000', '#fff2c8'], ['Card', '•••• 4821']]) });
  const f = ay(S.sub, { x: 560, y: 1000, s: 1.15 }); const c = chip(S, 'A SAVINGS POCKET', 1240, 140, GOLD, 56); return { p, f, c };
}, (s, lt, t) => { L5.pop(s.p, lt, 0, { bob: 4 }); s.f.set(t, { pose: 'phone', expr: 'smile' }); s.c.set(lt, .3); });

cut(N('you can move money in and out', 135.6), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const p = photo(S, 'phone', { x: 640, y: 520, w: 860, h: 560, rot: -2 }); const j = L5.jar(S.sub, { x: 1440, y: 900, s: .8 });
  const l1 = L5.link(S.sub, 1060, 400, 1380, 520, { col: GREEN, bend: -120 }); const l2 = L5.link(S.sub, 1340, 640, 1060, 760, { col: CYAN, bend: 100 }); const c = chip(S, 'IN AND OUT · ANY DAY', 1440, 200, GOLD, 52);
  return { p, j, l1, l2, c };
}, (s, lt, t) => { s.p.set(lt, 0); L5.pop(s.j, lt, .2, { bob: 2 }); s.j.level(.5); s.l1.set(t, 1); s.l2.set(t + .5, 1); s.c.set(lt, .3); });

cut(N('but look at the rate', 139.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.18 }, stars: 50 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 960, y: 560, s: .9, w: 400, h: 680, screen: app('SAVINGS POCKET', [['Balance', 'R10 000'], ['Rate', '2.00%', '#ffe0e6']], { big: 'R10 000' }) }); const l = L5.lens(S.sub, { x: 1080, y: 720, s: 1.1 });
  return { p, l };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 3 }); L5.pop(s.l, lt, .4, { bob: 5, sway: 3 }); });

cut(N('capitecs accessanytime savings', 140.4), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const l = logo(S, 'capitec', { x: 560, y: 440, from: 'left' }); const b = big(S, '2%', { x: 1340, y: 400, size: 260, color: GOLD, width: 700 }); const c = chip(S, 'ACCESS-ANYTIME SAVINGS', 1340, 620, '#fff', 46);
  return { l, b, c, k: at('2') };
}, (s, lt) => { s.l.set(lt, 0); s.c.set(lt, .4); s.b.set(lt, s.k - .3); });

cut(N('on a balance under 25000', 144.3), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 940, s: 1.0 }); const r = L5.receipt(S.ui, { x: 1300, y: 470, w: 900, source: 'Capitec savings rates', date: 'effective 3 Jul 2026', quote: 'Access anytime savings plan, R0 – R24 999: 2.00%', hl: ['2.00%'] });
  const c = chip(S, 'AYANDA: R10 000', 640, 300, GOLD, 50); return { j, r, c };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.4); s.r.set(lt, .1); s.c.set(lt, .5); });

cut(N('the more you keep in', 146.9), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06, x0: -40, x1: 40 }, stars: 50 }, (S, at, a) => {
  const tiers = [['UNDER R25 000', 2.0], ['R25 000+', 3.25], ['R100 000+', 4.75], ['R250 000+', 6.25]]; const L = S.sub; const st = [];
  tiers.forEach(([lab, v], i) => { const x = 300 + i * 360, h = 120 + v * 90; const r = sv('rect', { x, y: 900 - h, width: 300, height: h, rx: 24, fill: L5.fill(L.defs, [CYAN, GREEN, YEL, GOLD][i]) }, L.svg);
    const tv = L5.txt(L.svg, v.toFixed(2) + '%', { x: x + 150, y: 900 - h + 80, 'font-size': 62, fill: '#1b1533' }); const tl = chip(S, lab, x + 150, 960, '#fff', 36); st.push({ r, tv, tl, h, x }); });
  const f = L5.figure(L, { x: 450, y: 900 - 300, s: .5, seed: 4, female: true, hair: 'bun', skin: '#6b4429', shirt: '#2fc4c8' }); const c = chip(S, 'CAPITEC ACCESS-ANYTIME · 3 JUL 2026 RATES', 960, 120, '#fff', 36);
  return { st, f, c, k6: 9 };
}, (s, lt, t) => { s.st.forEach((o, i) => { const q = E.outB(clamp((lt - i * .35) / .5)); o.r.setAttribute('transform', `translate(0,${((1 - q) * o.h).toFixed(1)})`); o.tv.setAttribute('opacity', q); o.tl.set(lt, i * .35); });
  const step = Math.min(3, Math.floor(clamp(lt / 2.2) * 4)); const o = s.st[step]; s.f.set(t, { x: o.x + 150, y: 900 - o.h, s: .5, pose: lt > s.k6 ? 'cheer' : 'stand' }); s.c.set(lt, .2); });

cut(N('on that account it only passes', 149.4), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const A = stack(S.sub, { x: 560, y: 960, n: 22, r: 60 }); const tA = chip(S, 'R250 000+', 560, 1010, GOLD, 44); const b = big(S, '6.25%', { x: 1300, y: 420, size: 200, color: GOLD, width: 800 }); const c = chip(S, 'ONLY FROM R250 000', 1300, 600, '#fff', 50);
  return { A, tA, b, c, k: at('250000') };
}, (s, lt) => { s.A.show(clamp(lt / 1.8)); s.tA.set(lt, .3); s.b.set(lt, .4); s.c.set(lt, s.k - .3); });

cut(N('so for ayanda 10000 rand earns', 154.3), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = ay(S.sub, { x: 440, y: 1000, s: 1.1 }); const j = L5.jar(S.sub, { x: 860, y: 960, s: .8 }); const b = big(S, 'ABOUT R200', { x: 1420, y: 430, size: 140, color: GOLD, width: 800 }); const c = chip(S, 'IN A YEAR', 1420, 580, '#fff', 56);
  return { f, j, b, c, k: at('200') };
}, (s, lt, t) => { s.f.set(t, { pose: 'present', expr: 'neutral' }); L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.5); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .2); });

cut(N('theres one step up', 159.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 50 }, (S, at, a) => {
  const L = S.sub; [0, 1].forEach(i => sv('rect', { x: 560 + i * 420, y: 820 - i * 200, width: 420, height: 160 + i * 200, rx: 26, fill: L5.fill(L.defs, [CYAN, GOLD][i]) }, L.svg));
  const f = ay(L, { x: 770, y: 820, s: .8 }); const c = chip(S, 'ONE STEP UP', 1440, 300, GOLD, 70); const c2 = chip(S, 'MANY PEOPLE SKIP IT', 1440, 420, '#fff', 44); return { f, c, c2, k: at('skip') };
}, (s, lt, t) => { const q = E.ioC(clamp((lt - .8) / 1)); s.f.set(t, { x: 770 + 420 * q, y: 820 - 200 * q - Math.sin(q * Math.PI) * 80, s: .8, pose: q > .9 ? 'cheer' : 'stand', expr: 'happy' }); s.c.set(lt, 0); s.c2.set(lt, s.k - .3); });

cut(N('a notice deposit', 162.1), 'purple', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 700, y: 540, s: 1.3, title: 'NOTICE', accentC: '#7a3ad0', lines: 6 }); const b = big(S, 'NOTICE DEPOSIT', { x: 1360, y: 470, size: 110, color: '#fff', width: 900 }); const c = chip(S, 'TELL THE BANK FIRST', 1360, 620, GOLD, 50);
  return { d, b, c };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -3, sway: 2 }); s.b.set(lt, .1); s.c.set(lt, 1.2); }, { in: 'whip' });

cut(N('you tell the bank before', 163.6), 'purple', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const f = ay(S.sub, { x: 420, y: 1000, s: 1.05 }); const bf = L5.bankFront(S.sub, { x: 1520, y: 920, s: .6 }); const c = cal(S.sub, { x: 960, y: 500, s: .85, top: 'NOTICE', bigT: '32', sub: 'DAYS AHEAD', col: '#7a3ad0' });
  const l = L5.link(S.sub, 560, 620, 1380, 640, { col: GOLD, bend: -260, n: 3 }); return { f, bf, c, l, k: at('32') };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'focus' }); L5.pop(s.bf, lt, 0, { bob: 0 }); L5.pop(s.c, lt, s.k - .4, { bob: 3 }); s.l.set(t, clamp(lt / .6)); });

cut(N('in return capitec pays', 168.0), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const l = logo(S, 'capitec', { x: 520, y: 420, w: 380, h: 240, from: 'left' }); const b = big(S, '6.45%', { x: 1340, y: 420, size: 230, color: GOLD, width: 900 }); const c = chip(S, '32-DAY NOTICE · UNDER R25 000', 1340, 620, '#fff', 44);
  const c2 = chip(S, 'CAPITEC RATES EFFECTIVE 3 JUL 2026', 520, 640, CYAN, 34); return { l, b, c, c2, k: at('645') };
}, (s, lt) => { s.l.set(lt, 0); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .3); s.c2.set(lt, .5); });

cut(N('same bank more than three times', 174.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const br = bars(S, [{ label: 'ACCESS ANYTIME', v: 2.0, col: CYAN, k: .1 }, { label: '32-DAY NOTICE', v: 6.45, col: GOLD, k: .6 }], { x: 600, y: 330, w: 1050, h: 130, gap: 240, max: 7.5, size: 80 });
  const st = L5.stamp(S.ui, '3× THE RATE', { x: 1180, y: 900, size: 84, col: GOLD, rot: -4 }); cue(a + at('three times'), 'stamp', .3); return { br, st, k: at('three times') };
}, (s, lt) => { s.br.set(lt); s.st.set(lt, s.k + .2); });

cut(N('just for planning a month ahead', 176.9), 'purple', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'cal', { x: 1250, y: 520, w: 820, h: 560, rot: 2 }); const f = ay(S.sub, { x: 480, y: 1000, s: 1.1 }); const c = chip(S, 'PLAN A MONTH AHEAD', 1250, 880, GOLD, 52); return { p, f, c };
}, (s, lt, t) => { s.p.set(lt, 0); s.f.set(t, { pose: 'point', expr: 'smile' }); s.c.set(lt, .3); });

cut(N('the good news for both', 179.4), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'columns', { x: 680, y: 520, w: 700, h: 640, rot: -2 }); const c = chip(S, 'GOOD NEWS', 1400, 380, GREEN, 70); const c2 = chip(S, 'THESE ARE BANK DEPOSITS', 1400, 520, '#fff', 50); return { p, c, c2, k: at('bank deposits') };
}, (s, lt) => { s.p.set(lt, 0); s.c.set(lt, .1); s.c2.set(lt, s.k - .3); });

cut(N('if a bank fails', 182.6), 'mint', { ground: 'city', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const bf = L5.bankFront(S.sub, { x: 640, y: 930, s: .95, lights: false }); const w = L5.warn(S.sub, { x: 640, y: 300, s: .6, label: '!' }); const l = logo(S, 'codi', { x: 1420, y: 470, from: 'right', caption: 'CORPORATION FOR DEPOSIT INSURANCE' });
  return { bf, w, l, kc: at('corporation') };
}, (s, lt) => { L5.pop(s.bf, lt, 0, { bob: 0, sway: lt > .6 ? 1.5 : 0 }); L5.pop(s.w, lt, .3, { bob: 6 }); s.l.set(lt, s.kc - .2); });

cut(N('covers you up to 100000', 186.8), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 960, y: 480, s: 1.05, col: '#3fe6c8', label: 'R100 000', fs: 84 }); const f = ay(S.sub, { x: 520, y: 1010, s: .9 }); const c = chip(S, 'PER PERSON, PER BANK', 960, 900, GOLD, 56); cue(a + .3, 'ding', .25);
  return { sh, f, c, k: at('per person') };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 5 }); s.f.set(t, { pose: 'cheer', expr: 'happy' }); s.c.set(lt, s.k - .3); });

cut(N('you dont pay anything for that cover', 191.3), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 470, w: 1300, source: 'CODI FAQ · resbank.co.za', date: 'read 10 Dec 2026', quote: 'Do I need to pay CODI to be covered? No.', hl: ['No.'] }); const c = chip(S, 'COST TO YOU: R0', 960, 820, GOLD, 64); return { r, c };
}, (s, lt) => { s.r.set(lt, 0); s.c.set(lt, 1.2); });

cut(N('best for emergency money', 193.7), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 600, y: 930, s: 1.0 }); const c = chip(S, 'BEST FOR', 1360, 330, '#fff', 56); const b = big(S, 'EMERGENCY MONEY', { x: 1360, y: 470, size: 100, color: GOLD, width: 900 }); const c2 = chip(S, 'YOU MIGHT NEED TOMORROW', 1360, 610, '#fff', 44);
  return { j, c, b, c2, k: at('emergency'), kt: at('tomorrow') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.6); s.c.set(lt, 0); s.b.set(lt, s.k - .2); s.c2.set(lt, s.kt - .4); });

// =====================================================================================================
// CH3 OPTION TWO: THE MONEY MARKET (teal; the catch in ember)
// =====================================================================================================
cut(N('option two', 197.8), 'teal', { ground: 'waves', cam: { z0: 1.1, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 640, y: 780, s: .85 }); const n = big(S, '2', { x: 1380, y: 330, size: 260, color: GOLD, width: 400 }); const b = big(S, 'THE MONEY MARKET', { x: 1380, y: 600, size: 100, color: '#fff', width: 1000 });
  return { pl, n, b, k: at('money market') };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(1); L5.pop(s.pl, lt, 0, { bob: 0 }); s.n.set(lt, 0); s.b.set(lt, s.k - .3); }, { chap: 1, in: 'zoom' });

cut(N('and heres the first catch', 200.0), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const w = L5.warn(S.sub, { x: 560, y: 560, s: 1.4, label: '1' }); const b = big(S, 'CATCH #1', { x: 1300, y: 330, size: 150, color: GOLD, width: 800 }); const c = chip(S, 'TWO THINGS, ONE NAME', 1300, 520, '#fff', 56); return { w, b, c, k: at('two very') };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 5, sway: 3 }); s.b.set(lt, .1); s.c.set(lt, s.k - .2); });

cut(N('share that name', 203.3), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const A = L5.bankFront(S.sub, { x: 540, y: 900, s: .65 }); const B = L5.pool(S.sub, { x: 1380, y: 760, s: .62 }); const tA = chip(S, '“MONEY MARKET”', 540, 230, '#fff', 56); const tB = chip(S, '“MONEY MARKET”', 1380, 230, '#fff', 56);
  const sA = chip(S, 'BANK ACCOUNT', 540, 990, CYAN, 46); const sB = chip(S, 'FUND', 1380, 990, GOLD, 46); return { A, B, tA, tB, sA, sB };
}, (s, lt, t) => { L5.pop(s.A, lt, 0, { bob: 0 }); L5.pop(s.B, lt, .2, { bob: 0 }); s.B.tick(t); s.B.fill(1); s.tA.set(lt, 0); s.tB.set(lt, .2); s.sA.set(lt, .8); s.sB.set(lt, 1.0); });

cut(N('the first is a money market account', 204.5), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const bf = L5.bankFront(S.sub, { x: 700, y: 930, s: 1.0 }); const b = big(S, 'MONEY MARKET ACCOUNT', { x: 1400, y: 300, size: 80, color: '#fff', width: 900 }); const c = chip(S, 'AT A BANK', 1400, 420, CYAN, 54);
  const sh = L5.shield(S.sub, { x: 1420, y: 720, s: .55, col: '#3fe6c8', label: 'CODI', fs: 84 }); return { bf, b, c, sh, k: at('codi covers') };
}, (s, lt) => { L5.pop(s.bf, lt, 0, { bob: 0 }); s.b.set(lt, 0); s.c.set(lt, .5); L5.pop(s.sh, lt, s.k - .3, { bob: 4 }); });

cut(N('but some banks only pay you', 210.1), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const A = stack(S.sub, { x: 420, y: 880, n: 3, r: 80 }); const B = stack(S.sub, { x: 800, y: 880, n: 18, r: 80 }); const tA = chip(S, 'R10 000', 420, 990, '#fff', 44); const tB = chip(S, 'R100 000', 800, 990, GOLD, 44);
  const b = big(S, 'FROM R100 000', { x: 1460, y: 420, size: 120, color: GOLD, width: 800 }); const c = chip(S, 'SOME BANK MONEY MARKET ACCOUNTS', 1460, 560, '#fff', 36); const c2 = chip(S, 'e.g. Standard Bank MoneyMarket Select, 20 Nov 2026', 1460, 640, 'rgba(255,255,255,.8)', 28);
  return { A, B, tA, tB, b, c, c2, k: at('100000') };
}, (s, lt) => { s.A.show(1); s.B.show(clamp((lt - .1) / 1.4)); s.tA.set(lt, 0); s.tB.set(lt, .3); s.b.set(lt, .2); s.c.set(lt, .6); s.c2.set(lt, s.k); });

cut(N('the second is a money market fund', 214.2), 'teal', { ground: 'waves', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 960, y: 720, s: 1.2 }); const b = big(S, 'MONEY MARKET FUND', { x: 960, y: 200, size: 110, color: '#fff' }); const c = chip(S, 'A UNIT TRUST', 960, 340, GOLD, 64); return { pl, b, c, k: at('unit trust') };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(clamp(lt / 1.5)); s.b.set(lt, .1); s.c.set(lt, s.k - .3); });

cut(N('your money is pooled with thousands', 218.2), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 960, y: 820, s: .95 }); const fs = [220, 420, 620, 1300, 1500, 1700].map((x, i) => L5.figure(S.sub, { x, y: 640, s: .45, seed: 2 + i, shirt: [CYAN, PINK, YEL, GREEN, ORANGE, LILAC][i], female: i % 2 === 0 }));
  const ls = [220, 420, 620, 1300, 1500, 1700].map(x => L5.link(S.sub, x, 520, 960, 720, { col: GOLD, bend: -140, n: 2, width: 6 })); const c = chip(S, 'POOLED', 960, 170, GOLD, 70); return { pl, fs, ls, c };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(.5 + .5 * clamp(lt / 3)); s.fs.forEach((f, i) => f.set(t + i, { pose: 'give', flip: i > 2, expr: 'smile' })); s.ls.forEach((l, i) => l.set(t + i * .2, clamp((lt - i * .15) / .4), .4)); s.c.set(lt, .2); });

cut(N('and the fund lends it for short periods', 220.9), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 960, y: 900, s: .7 }); const ns = [[360, 360, 'BANKS', CYAN, at('banks')], [960, 260, 'COMPANIES', PINK, at('companies')], [1560, 360, 'GOVERNMENT', GOLD, at('government')]];
  const nodes = [L5.bankFront(S.sub, { x: 360, y: 470, s: .42 }), L5.tower(S.sub, { x: 960, y: 420, s: .42, col: PINK }), L5.hall(S.sub, { x: 1560, y: 470, s: .42 })]; ns.forEach(n => n[1] = 520); const tags = ns.map(([x, y, l, c]) => chip(S, l, x, 540, c, 44)); const links = ns.map(([x, y]) => L5.link(S.sub, 960, 780, x, 600, { col: '#fff', bend: -60, n: 3 })); const c = chip(S, 'SHORT-TERM LOANS', 960, 640, '#fff', 40);
  return { pl, nodes, tags, links, ns, c };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(1); s.nodes.forEach((n, i) => L5.pop(n, lt, s.ns[i][4] - .3, { bob: 0 })); s.tags.forEach((g, i) => g.set(lt, s.ns[i][4] - .1)); s.links.forEach((l, i) => l.set(t, clamp((lt - s.ns[i][4] + .3) / .4))); s.c.set(lt, .3); });

cut(N('satrixs money market fund for example', 225.8), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const l = logo(S, 'satrix', { x: 960, y: 420, from: 'up' }); const c = chip(S, 'MONEY MARKET FUND · AN EXAMPLE, NOT A RECOMMENDATION', 960, 760, '#fff', 38); const pl = L5.pool(S.sub, { x: 960, y: 960, s: .42 });
  return { l, c, pl };
}, (s, lt, t) => { s.l.set(lt, 0); s.c.set(lt, .5); s.pl.tick(t); s.pl.fill(1); });

cut(N('showed a yield of', 228.4), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 760, y: 470, w: 980, source: 'Satrix Money Market Fund MDD', date: 'as at 31 Oct 2026', quote: 'Yield 7.32%', hl: ['7.32%'] }); const b = big(S, '7.32%', { x: 1500, y: 780, size: 170, color: GOLD, width: 600 }); const c = chip(S, 'YIELD', 1500, 920, '#fff', 44);
  return { r, b, c, k: at('732') };
}, (s, lt) => { s.r.set(lt, 0); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .2); });

cut(N('you can start with 10000', 232.3), 'teal', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const ns = notes(S.sub, 560, 560, 6); const p = L5.phone(S.sub, { x: 1380, y: 560, s: .9, w: 400, h: 680, screen: app('DEBIT ORDER', [['Amount', 'R500'], ['Every', 'Month'], ['To', 'MM fund']], { hdr: '#0a7a8c' }) });
  const A = chip(S, 'R10 000 LUMP SUM', 560, 860, GOLD, 54); const B = chip(S, 'OR R500 A MONTH', 1380, 950, '#fff', 54); return { ns, p, A, B, k: at('500') };
}, (s, lt) => { fan(s.ns, lt, 0, 560, 560, 44); s.A.set(lt, .3); L5.pop(s.p, lt, s.k - .5, { bob: 4 }); s.B.set(lt, s.k - .2); });

cut(N('and when you sell', 236.8), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 520, y: 760, s: .6 }); const f = ay(S.sub, { x: 1460, y: 1000, s: 1.0 }); const l = L5.link(S.sub, 640, 640, 1340, 640, { col: GOLD, bend: -180, n: 4 });
  const cs = [0, 1, 2].map(i => cal(S.sub, { x: 800 + i * 210, y: 330, s: .38, top: 'DAY', bigT: String(i + 1), col: '#0a7a8c' })); const c = chip(S, 'PAID OUT IN ABOUT 3 WORKING DAYS', 960, 880, GOLD, 44);
  return { pl, f, l, cs, c, k: at('three working') };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(1); s.f.set(t, { pose: 'present', expr: 'smile', flip: true }); s.l.set(t, 1, .5); s.cs.forEach((c, i) => L5.pop(c, lt, s.k - .3 + i * .25, { bob: 3 })); s.c.set(lt, s.k); });

cut(N('thats a lot better than 2', 241.0), 'teal', { ground: 'none', cam: { z0: 1.04, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const br = bars(S, [{ label: 'EVERYDAY SAVINGS', v: 2.0, col: CYAN, k: 0 }, { label: 'MONEY MARKET FUND', v: 7.32, col: GOLD, k: .3 }], { x: 640, y: 360, w: 1050, h: 130, gap: 240, max: 8.5, size: 80 }); return { br };
}, (s, lt) => { s.br.set(lt); });

cut(N('now the catch i promised', 243.5), 'ember', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 960, y: 800, s: .9 }); const st = L5.stamp(S.ui, 'THE CATCH', { x: 960, y: 300, size: 130, col: YEL, rot: -6 }); cue(a + .3, 'stamp', .35); return { pl, st };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(1); s.st.set(lt, .3); }, { chap: 1, in: 'flash' });

cut(N('a money market fund is not a bank deposit', 245.3), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 520, y: 760, s: .6 }); const bf = L5.bankFront(S.sub, { x: 1420, y: 900, s: .6 }); const ne = big(S, '≠', { x: 960, y: 560, size: 240, color: RED, width: 300 });
  const tA = chip(S, 'FUND', 520, 280, GOLD, 56); const tB = chip(S, 'BANK DEPOSIT', 1420, 280, '#fff', 56); return { pl, bf, ne, tA, tB };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(1); L5.pop(s.bf, lt, .1, { bob: 0 }); s.ne.set(lt, .5); s.tA.set(lt, 0); s.tB.set(lt, .2); });

cut(N('so codi does not cover it', 248.4), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const l = logo(S, 'codi', { x: 560, y: 470, from: 'left' }); const pl = L5.pool(S.sub, { x: 1360, y: 780, s: .6 }); const st = L5.stamp(S.ui, 'NOT COVERED', { x: 1360, y: 400, size: 84, col: RED, rot: -6 }); cue(a + at('not cover'), 'stamp', .3);
  return { l, pl, st, k: at('not cover') };
}, (s, lt, t) => { s.l.set(lt, 0); s.pl.tick(t); s.pl.fill(1); s.st.set(lt, s.k); });

cut(N('fund managers say it plainly', 250.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 500, w: 1360, source: 'Allan Gray Money Market Fund page', date: 'read 10 Dec 2026', quote: 'The Allan Gray Money Market Fund is not a bank deposit account.', hl: ['not a bank deposit account'] });
  const c = chip(S, 'LOSSES: UNLIKELY, BUT THEY CAN HAPPEN', 960, 860, GOLD, 50); return { r, c, k: at('losses') };
}, (s, lt) => { s.r.set(lt, 0); s.c.set(lt, s.k - .2); });

cut(N('and your capital isnt guaranteed', 255.3), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const A = stack(S.sub, { x: 960, y: 940, n: 12, r: 80 }); const st = L5.stamp(S.ui, 'NOT GUARANTEED', { x: 960, y: 330, size: 100, col: RED, rot: -5 }); cue(a + at('guaranteed'), 'stamp', .3); return { A, st, k: at('guaranteed') };
}, (s, lt) => { s.A.show(1); L5.T(s.A, 960 + Math.sin(lt * 6) * (lt > s.k ? 4 : 0), 940, 0, 1); s.st.set(lt, s.k - .1); });

cut(N('the rate isnt fixed either', 257.6), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [7.0, 7.3, 7.1, 7.45, 7.2, 7.32, 7.0, 6.8], { x: 360, y: 820, w: 1200, h: 420, col: CYAN, min: 6.4, max: 7.8 }); const c = chip(S, 'THE YIELD MOVES', 960, 190, GOLD, 64); return { ch, c };
}, (s, lt) => { s.ch.draw(E.ioC(clamp(lt / 1.6))); s.c.set(lt, .2); });

cut(N('when interest rates fall', 259.4), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const A = L5.chart(S.sub, [7.25, 7.25, 7.0, 6.75, 6.5], { x: 360, y: 820, w: 1200, h: 460, col: RED, min: 5.8, max: 7.8, area: false }); const B = L5.chart(S.sub, [7.3, 7.3, 7.05, 6.8, 6.55], { x: 360, y: 820, w: 1200, h: 460, col: GOLD, min: 5.8, max: 7.8, area: false });
  const tA = chip(S, 'INTEREST RATES', 1580, 760, RED, 40); const tB = chip(S, 'YIELD FOLLOWS', 1580, 280, GOLD, 40); const c = chip(S, 'ILLUSTRATION', 360, 200, 'rgba(255,255,255,.8)', 30); return { A, B, tA, tB, c, k: at('yield') };
}, (s, lt) => { s.A.draw(E.ioC(clamp(lt / 1.5))); s.B.draw(E.ioC(clamp((lt - s.k + .3) / 1.5))); s.tA.set(lt, .8); s.tB.set(lt, s.k + .5); s.c.set(lt, 0); });

cut(N('and theres a fee', 263.0), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const c0 = L5.coin(S.sub, { x: 640, y: 560, r: 230 }); const L = S.sub; const sl = sv('path', { d: 'M0,0 L230,0 A230,230 0 0,0 226,-42 Z', fill: RED }, L.svg);
  const b = big(S, '≈0.3% A YEAR', { x: 1400, y: 430, size: 120, color: '#fff', width: 900 }); const c = chip(S, 'SATRIX FUND FEE (TER 0.30%)', 1400, 580, GOLD, 46); return { c0, sl, b, c, k: at('03') };
}, (s, lt) => { L5.pop(s.c0, lt, 0, { bob: 3 }); const q = clamp((lt - .6) / .6); s.sl.setAttribute('transform', `translate(${640 + q * 60},${560 - q * 30})`); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .2); });

cut(N('best for money you wont need this week', 267.5), 'teal', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 600, y: 820, s: .7 }); const c = chip(S, 'BEST FOR', 1360, 330, '#fff', 56); const b = big(S, 'MONEY FOR THIS MONTH', { x: 1360, y: 470, size: 92, color: GOLD, width: 900 }); const c2 = chip(S, 'NOT THIS WEEK', 1360, 600, '#fff', 46);
  return { pl, c, b, c2, k: at('this month') };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(1); s.c.set(lt, 0); s.c2.set(lt, .9); s.b.set(lt, s.k - .4); });

// =====================================================================================================
// CH4 OPTION THREE: THE FIXED DEPOSIT (purple; the catch in ember)
// =====================================================================================================
cut(N('option three', 272.7), 'purple', { ground: 'mountains', cam: { z0: 1.1, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 640, y: 880, s: 1.05, label: 'FIXED' }); const n = big(S, '3', { x: 1380, y: 330, size: 260, color: GOLD, width: 400 }); const b = big(S, 'THE FIXED DEPOSIT', { x: 1380, y: 600, size: 100, color: '#fff', width: 1000 });
  return { lb, n, b, k: at('fixed deposit') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 3 }); s.lb.months(1); s.lb.tick(t); s.n.set(lt, 0); s.b.set(lt, s.k - .3); }, { chap: 1, in: 'zoom' });

cut(N('you put in one amount', 275.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 1180, y: 900, s: 1.0, label: 'R10 000' }); const ns = notes(S.sub, 440, 420, 5, 220); const c = chip(S, 'ONE AMOUNT', 440, 200, GOLD, 60); const c2 = chip(S, 'SAY 12 MONTHS', 1180, 200, '#fff', 54);
  return { lb, ns, c, c2, k: at('twelve months') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.lock(0); s.lb.months(clamp((lt - s.k) / 1.2)); s.lb.tick(t); s.ns.forEach((g, i) => { const q = E.ioC(clamp((lt - .5 - i * .15) / .8)); L5.T(g, lerp(440 + i * 20, 1180, q), lerp(420, 700, q) - Math.sin(q * Math.PI) * 160, q * 20, 1 - .5 * q); g.setAttribute('opacity', q > .98 ? 0 : 1); }); s.c.set(lt, 0); s.c2.set(lt, s.k - .2); });

cut(N('and the bank promises a rate', 278.0), 'purple', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 700, y: 540, s: 1.3, title: 'FIXED RATE', accentC: '#7a3ad0', lines: 6 }); const st = L5.stamp(S.ui, 'FIXED FOR THE TERM', { x: 1340, y: 500, size: 54, col: GOLD, rot: -6 }); cue(a + at('whole term'), 'stamp', .3);
  return { d, st, k: at('whole term') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -3, sway: 2 }); s.st.set(lt, s.k - .1); });

cut(N('even if the repo rate falls', 282.1), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const A = L5.chart(S.sub, [7.25, 7.25, 7.0, 6.75, 6.75, 6.5], { x: 360, y: 840, w: 1200, h: 460, col: RED, min: 5.8, max: 8.4, area: false }); const B = L5.chart(S.sub, [8, 8, 8, 8, 8, 8], { x: 360, y: 840, w: 1200, h: 460, col: GOLD, min: 5.8, max: 8.4, area: false });
  const tA = chip(S, 'REPO FALLS', 1600, 880, RED, 42); const tB = chip(S, 'YOUR RATE STAYS', 1580, 300, GOLD, 42); const c = chip(S, 'ILLUSTRATION', 360, 200, 'rgba(255,255,255,.8)', 30); return { A, B, tA, tB, c, k: at('your rate') };
}, (s, lt) => { s.A.draw(E.ioC(clamp(lt / 1.6))); s.B.draw(E.ioC(clamp((lt - s.k + .4) / 1.2))); s.tA.set(lt, 1); s.tB.set(lt, s.k + .4); s.c.set(lt, 0); });

cut(N('this month some banks are paying around 8', 286.3), 'purple', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 560, y: 900, s: .85, label: '12 MONTHS' }); const b = big(S, '≈8%', { x: 1340, y: 400, size: 240, color: GOLD, width: 700 }); const c = chip(S, 'A YEAR, FOR 12 MONTHS', 1340, 600, '#fff', 50);
  const c2 = chip(S, 'e.g. Investec 12-month special: 8.00% effective · 10 Dec 2026', 1340, 690, 'rgba(255,255,255,.85)', 28); return { lb, b, c, c2, k: at('8') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.months(1); s.lb.tick(t); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .2); s.c2.set(lt, s.k + .7); });

cut(N('check the rate for your amount', 290.6), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 50 }, (S, at, a) => {
  const L = S.sub; const rows = [['R10 000', 'LOWER?'], ['R100 000', '7.59%'], ['R250 000+', '7.67%']]; const g = L5.grp(L, 960, 540, 1);
  sv('rect', { x: -480, y: -300, width: 960, height: 600, rx: 36, fill: '#fffdf6' }, g); sv('rect', { x: -480, y: -300, width: 960, height: 110, rx: 36, fill: '#7a3ad0' }, g); sv('rect', { x: -480, y: -220, width: 960, height: 30, fill: '#7a3ad0' }, g);
  L5.txt(g, 'RATE BY AMOUNT', { x: 0, y: -225, 'font-size': 52, fill: '#fff', 'letter-spacing': 3 }); rows.forEach((r, i) => { L5.txt(g, r[0], { x: -300, y: -70 + i * 140, 'font-size': 64, fill: '#1b1533' }); L5.txt(g, r[1], { x: 250, y: -70 + i * 140, 'font-size': 64, fill: i ? '#1b1533' : RED }); });
  const l = L5.lens(L, { x: 1060, y: 500, s: 1.0 }); const c = chip(S, 'SMALLER DEPOSITS CAN GET LESS', 960, 950, GOLD, 48); const c2 = chip(S, 'Investec fixed term rates, 10 Dec 2026 (R100k+ tiers)', 960, 150, 'rgba(255,255,255,.85)', 28);
  return { g, l, c, c2, k: at('smaller') };
}, (s, lt) => { L5.pop(s.g, lt, 0, { bob: 2 }); L5.pop(s.l, lt, .4, { bob: 5, x: 1060 - 380 * E.ioC(clamp((lt - s.k + .3) / .8)) }); s.c.set(lt, s.k - .2); s.c2.set(lt, .3); });

cut(N('at capitec for example', 294.4), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const l = logo(S, 'capitec', { x: 560, y: 440, from: 'left' }); const A = chip(S, 'FIXED DEPOSIT FROM R10 000', 1340, 400, GOLD, 52); const ns = notes(S.sub, 1340, 700, 5, 220);
  return { l, A, ns, kA: at('10000') };
}, (s, lt) => { s.l.set(lt, 0); s.A.set(lt, .4); fan(s.ns, lt, .3, 1340, 720, 40); });

cut(N('for anything from 6 to 60', 299.6), 'purple', { ground: 'mountains', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 760, y: 880, s: 1.0, label: 'YOU CHOOSE' }); const b = big(S, '6 TO 60 MONTHS', { x: 1420, y: 460, size: 110, color: '#fff', width: 800 }); return { lb, b };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.months(.5 + .5 * Math.sin(lt * 2)); s.lb.tick(t); s.b.set(lt, .2); });

cut(N('so heres the other catch', 301.6), 'ember', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'lock', { x: 620, y: 520, w: 760, h: 560, rot: -2 }); const b = big(S, 'CATCH #2', { x: 1400, y: 420, size: 140, color: YEL, width: 700 }); const c = chip(S, 'IT LOCKS YOU OUT', 1400, 580, '#fff', 54); cue(a + .2, 'click', .3);
  return { p, b, c, k: at('locks') };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .2); s.c.set(lt, s.k - .2); }, { chap: 1, in: 'flash' });

cut(N('your money becomes available on the maturity date', 304.6), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const c = cal(S.sub, { x: 600, y: 520, s: .95, top: 'DEC 2027', bigT: '✓', sub: 'MATURITY DATE', col: '#c2364a' }); const lb = L5.lockbox(S.sub, { x: 1360, y: 900, s: .85, label: 'LOCKED UNTIL THEN' }); return { c, lb, k: at('maturity') };
}, (s, lt, t) => { L5.pop(s.c, lt, 0, { bob: 3 }); L5.pop(s.lb, lt, .2, { bob: 2 }); s.lb.months(clamp(lt / 2.8)); s.lb.tick(t); });

cut(N('if you need it before then', 307.5), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = ay(S.sub, { x: 420, y: 1000, s: 1.1 }); const lb = L5.lockbox(S.sub, { x: 960, y: 900, s: .7 });
  const items = [['A FEE', at('fee')], ['LOST INTEREST', at('lose interest')], ['NOT ALLOWED AT ALL', at('not be allowed')]]; const cs = items.map(([l], i) => chip(S, l, 1480, 330 + i * 150, [GOLD, ORANGE, RED][i], 52)); return { f, lb, items, cs };
}, (s, lt, t) => { s.f.set(t, { pose: 'give', expr: 'worried' }); L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.months(.4); s.lb.tick(t); s.cs.forEach((c, i) => c.set(lt, s.items[i][1] - .2)); });

cut(N('read that rule before you sign', 313.3), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 30 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 960, y: 540, s: 1.5, title: 'TERMS', accentC: '#c2364a', lines: 7 }); const l = L5.lens(S.sub, { x: 1100, y: 600, s: .9 }); const c = chip(S, 'EARLY WITHDRAWAL RULE', 960, 960, GOLD, 52); return { d, l, c };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -2, sway: 1 }); L5.pop(s.l, lt, .3, { bob: 6, sway: 3 }); s.c.set(lt, .4); });

cut(N('the good part', 315.6), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'columns', { x: 1240, y: 520, w: 700, h: 640, rot: 2 }); const lb = L5.lockbox(S.sub, { x: 520, y: 900, s: .8 }); const c = chip(S, 'THE GOOD PART', 520, 260, GREEN, 60); const c2 = chip(S, 'IT’S A BANK DEPOSIT', 1240, 900, '#fff', 48);
  return { p, lb, c, c2, k: at('bank deposit') };
}, (s, lt, t) => { s.p.set(lt, 0); L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.months(1); s.lb.tick(t); s.c.set(lt, .1); s.c2.set(lt, s.k - .3); });

cut(N('so codi covers it up to', 320.0), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 560, y: 900, s: .8 }); const sh = L5.shield(S.sub, { x: 1340, y: 480, s: .9, col: '#3fe6c8', label: 'R100 000', fs: 76 }); const c = chip(S, 'CODI COVERS IT', 1340, 820, GOLD, 56); const c2 = chip(S, 'PER PERSON, PER BANK', 1340, 920, '#fff', 44);
  return { lb, sh, c, c2, k: at('codi'), kp: at('per person') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.months(1); s.lb.tick(t); L5.pop(s.sh, lt, s.k - .4, { bob: 4 }); s.c.set(lt, s.k - .2); s.c2.set(lt, s.kp - .3); });

cut(N('best for money with a date on it', 324.3), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const c = cal(S.sub, { x: 560, y: 540, s: .95, top: 'SCHOOL FEES', bigT: 'JAN', sub: '2028', col: '#0a6a5a' }); const ch = chip(S, 'BEST FOR', 1360, 400, '#fff', 56); const b = big(S, 'MONEY WITH A DATE', { x: 1360, y: 540, size: 96, color: GOLD, width: 900 });
  return { c, ch, b, k: at('date') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); s.ch.set(lt, 0); s.b.set(lt, s.k - .3); });

cut(N('school fees a deposit on a car', 327.0), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ks = [at('school'), at('car'), at('trip')]; const ps = [photo(S, 'class', { x: 420, y: 500, w: 520, h: 360, rot: -3 }), photo(S, 'keys', { x: 960, y: 560, w: 520, h: 360, rot: 2 }), photo(S, 'beach', { x: 1500, y: 500, w: 520, h: 360, rot: -2 })];
  const ts = ['SCHOOL FEES', 'A CAR DEPOSIT', 'A TRIP'].map((l, i) => chip(S, l, [420, 960, 1500][i], 800, ['#fff', GOLD, CYAN][i], 46)); return { ks, ps, ts };
}, (s, lt) => { s.ps.forEach((p, i) => p.set(lt, s.ks[i] - .3)); s.ts.forEach((c, i) => c.set(lt, s.ks[i] - .1)); });

// =====================================================================================================
// CH5 THE WORKED EXAMPLE (sunset): R10,000 for a year in each
// =====================================================================================================
cut(N('so lets put ayandas 10000', 329.9), 'sunset', { ground: 'city', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const f = ay(S.sub, { x: 360, y: 1000, s: 1.1 }); const ns = notes(S.sub, 760, 560, 6, 220); const b = big(S, 'R10 000 · ONE YEAR', { x: 1320, y: 330, size: 110, color: '#fff', width: 1000 }); const c = chip(S, 'RATES FOUND THIS MONTH', 1320, 480, GOLD, 50);
  return { f, ns, b, c, k: at('rates') };
}, (s, lt, t) => { s.f.set(t, { pose: 'present', expr: 'smile' }); fan(s.ns, lt, .2, 760, 600, 40); s.b.set(lt, .1); s.c.set(lt, s.k - .3); }, { chap: 1, in: 'zoom' });

cut(N('in everyday savings at 2', 335.3), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 600, y: 930, s: 1.0 }); const tp = L5.tap(S.sub, { x: 620, y: 220, s: .9 }); const b = big(S, 'R200', { x: 1360, y: 440, size: 230, color: '#fff', width: 700 }); const c = chip(S, 'EVERYDAY SAVINGS · 2%', 1360, 640, CYAN, 50);
  return { j, tp, b, c, k: at('200') };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.4); s.tp.tick(t, .6); s.c.set(lt, .1); s.b.set(lt, s.k - .3); });

cut(N('in a 32day notice deposit', 339.1), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c0 = cal(S.sub, { x: 600, y: 540, s: .95, top: 'NOTICE', bigT: '32', sub: 'DAYS', col: '#7a3ad0' }); const b = big(S, 'R660', { x: 1360, y: 440, size: 230, color: '#fff', width: 700 }); const c = chip(S, '32-DAY NOTICE · 6.45%', 1360, 640, LILAC, 50);
  return { c0, b, c, k: at('660') };
}, (s, lt) => { L5.pop(s.c0, lt, 0, { bob: 3 }); s.c.set(lt, .1); s.b.set(lt, s.k - .3); }, { in: 'whip' });

cut(N('in a money market fund if the yield stays', 343.1), 'sunset', { ground: 'waves', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 960, y: 820, s: 1.0 }); const c = chip(S, 'MONEY MARKET FUND · ~7.3%', 960, 220, CYAN, 56); const c2 = chip(S, 'IF THE YIELD STAYS THERE ALL YEAR', 960, 330, '#fff', 44);
  return { pl, c, c2, k: at('stays') };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(1); s.c.set(lt, .1); s.c2.set(lt, s.k - .2); }, { in: 'whip' });

cut(N('about 730', 348.0), 'sunset', { ground: 'waves', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 600, y: 780, s: .65 }); const b = big(S, 'R730', { x: 1360, y: 440, size: 230, color: '#fff', width: 700 }); const c = chip(S, 'MONEY MARKET FUND', 1360, 640, CYAN, 50); return { pl, b, c };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(1); s.b.set(lt, .1); s.c.set(lt, .4); });

cut(N('but that number can move', 349.7), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const b = big(S, '≈ R730', { x: 960, y: 480, size: 230, color: '#fff' }); const up = big(S, '▲', { x: 1460, y: 380, size: 90, color: GREEN, width: 200 }); const dn = big(S, '▼', { x: 1460, y: 600, size: 90, color: RED, width: 200 }); const pl = L5.pool(S.sub, { x: 960, y: 980, s: .5 });
  const c = chip(S, 'CAN MOVE', 960, 720, GOLD, 56); return { b, up, dn, pl, c };
}, (s, lt, t) => { s.b.set(lt, 0, { dy: Math.sin(lt * 4) * 14 }); s.up.set(lt, .3); s.dn.set(lt, .5); s.pl.tick(t); s.pl.fill(1); s.c.set(lt, .3); });

cut(N('and in a twelvemonth fixed deposit at 8', 351.4), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 600, y: 880, s: .9, label: '12 MONTHS' }); const b = big(S, 'R800', { x: 1360, y: 440, size: 230, color: GOLD, width: 700 }); const c = chip(S, '12-MONTH FIXED DEPOSIT · 8%', 1360, 640, GOLD, 50);
  cue(a + at('800'), 'coins', .3); return { lb, b, c, k: at('800') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.months(clamp(lt / 3)); s.lb.tick(t); s.c.set(lt, .1); s.b.set(lt, s.k - .3); }, { in: 'whip' });

cut(N('the fixed deposit earns about 600', 356.1), 'sunset', { ground: 'hills', cam: { z0: 1.04, z1: 1.0 } }, (S, at, a) => {
  const L = S.sub; const vals = [[202, 'SAVINGS', CYAN], [664, 'NOTICE', LILAC], [732, 'MONEY MKT', '#47a4ff'], [800, 'FIXED', GOLD]]; const cols = vals.map(([v, l, c], i) => { const x = 420 + i * 330; const r = sv('rect', { x: x - 120, y: 880, width: 240, height: 0, rx: 22, fill: L5.fill(L.defs, c) }, L.svg);
    const t = L5.txt(L.svg, 'R' + v, { x, y: 860, 'font-size': 60, fill: '#fff' }); const lab = chip(S, l, x, 950, '#fff', 38); return { r, t, lab, v }; });
  const br = chip(S, '+ABOUT R600', 1060, 200, GOLD, 70); return { cols, br, k: at('600') };
}, (s, lt) => { s.cols.forEach((o, i) => { const h = 560 * o.v / 800 * E.outB(clamp((lt - i * .15) / .7)); o.r.setAttribute('y', 880 - h); o.r.setAttribute('height', h); o.t.setAttribute('y', 860 - h); o.t.setAttribute('opacity', clamp((lt - i * .15) / .3)); o.lab.set(lt, i * .15); }); s.br.set(lt, s.k - .2); });

cut(N('and after 52 inflation', 360.3), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.04 } }, (S, at, a) => {
  const L = S.sub; const vals = [[10202, 'SAVINGS'], [10664, 'NOTICE'], [10732, 'MONEY MKT'], [10800, 'FIXED']]; const base = 9800, top = 10900; const Y = v => 880 - (v - base) / (top - base) * 600;
  const cols = vals.map(([v, l], i) => { const x = 420 + i * 330; const ok = v > 10520; const r = sv('rect', { x: x - 120, y: Y(v), width: 240, height: 880 - Y(v), rx: 22, fill: L5.fill(L.defs, ok ? GREEN : RED) }, L.svg); const t = L5.txt(L.svg, 'R' + v.toLocaleString('en-ZA').replace(/[, ]/g, ' '), { x, y: Y(v) - 20, 'font-size': 50, fill: '#fff' }); chip(S, l, x, 950, '#fff', 38).set(9, 0); return { r, t, ok }; });
  const line = sv('rect', { x: 260, y: Y(10520) - 5, width: 0, height: 10, rx: 5, fill: '#fff' }, L.svg); const lt0 = chip(S, 'PRICES +5.2%', 1700, Y(10520), '#fff', 36); const c = chip(S, 'AFTER ONE YEAR', 420, 150, GOLD, 44); const bh = L5.stamp(S.ui, 'BEHIND', { x: 420, y: 330, size: 60, col: RED, rot: -6 });
  return { cols, line, lt0, c, bh, k: at('behind') };
}, (s, lt) => { s.line.setAttribute('width', 1290 * E.ioC(clamp(lt / .8))); s.lt0.set(lt, .6); s.c.set(lt, 0); s.bh.set(lt, s.k); });

cut(N('the other three keep her ahead', 364.9), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = ay(S.sub, { x: 960, y: 1040, s: .95 }); const b = big(S, 'AHEAD', { x: 960, y: 220, size: 170, color: GREEN }); const ts = ['NOTICE', 'MONEY MARKET', 'FIXED'].map((l, i) => chip(S, '✓ ' + l, [380, 960, 1540][i], 400, '#fff', 46)); return { f, b, ts };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'happy' }); s.b.set(lt, 0); s.ts.forEach((c, i) => c.set(lt, .3 + i * .2)); });

cut(N('one thing when you compare', 366.9), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 1240, y: 560, s: .9, w: 400, h: 680, screen: app('FIXED DEPOSIT', [['Nominal', '7.72%'], ['Effective', '8.00%', '#fff2c8'], ['Term', '12 months']], { hdr: '#7a3ad0' }) }); const f = ay(S.sub, { x: 560, y: 1000, s: 1.1 });
  const c = chip(S, 'BANKS SHOW TWO RATES', 1240, 130, GOLD, 52); return { p, f, c, k: at('two rates') };
}, (s, lt, t) => { L5.pop(s.p, lt, 0, { bob: 4 }); s.f.set(t, { pose: 'think', expr: 'focus' }); s.c.set(lt, s.k - .3); });

cut(N('the nominal rate and the effective rate', 370.6), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const A = L5.doc(S.sub, { x: 640, y: 560, s: 1.0, title: 'NOMINAL', accentC: '#47a4ff', lines: 5 }); const B = L5.doc(S.sub, { x: 1280, y: 560, s: 1.0, title: 'EFFECTIVE', accentC: '#c98a1a', lines: 5 }); const c = chip(S, 'TWO RATES', 960, 160, GOLD, 64);
  return { A, B, c, kn: at('nominal'), ke: at('effective') };
}, (s, lt) => { L5.pop(s.A, lt, s.kn - .4, { r: -3, sway: 1 }); L5.pop(s.B, lt, s.ke - .4, { r: 3, sway: 1, ph: 1 }); s.c.set(lt, .2); });

cut(N('effective includes interest earned on your interest', 373.0), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const L = S.sub; const st = []; for (let m = 0; m < 12; m++) { const g = stack(L, { x: 300 + m * 120, y: 980, n: 3 + Math.round(m * .9), r: 52 }); st.push(g); }
  const c = chip(S, 'INTEREST ON YOUR INTEREST', 960, 220, GOLD, 60); const c2 = chip(S, '12 MONTHS', 960, 330, '#fff', 44);
  return { st, c, c2 };
}, (s, lt) => { s.st.forEach((g, i) => g.show(clamp((lt - i * .14) / .35))); s.c.set(lt, 0); s.c2.set(lt, .6); });

cut(N('so 772 paid monthly', 377.0), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const A = big(S, '7.72%', { x: 560, y: 420, size: 170, color: '#fff', width: 700 }); const tA = chip(S, 'NOMINAL · PAID MONTHLY', 560, 580, '#fff', 40); const ar = big(S, '→', { x: 960, y: 420, size: 150, color: GOLD, width: 200 });
  const B = big(S, '8.00%', { x: 1360, y: 420, size: 170, color: GOLD, width: 700 }); const tB = chip(S, 'EFFECTIVE · A YEAR', 1360, 580, GOLD, 40); const lb = L5.lockbox(S.sub, { x: 960, y: 1020, s: .45 });
  return { A, tA, ar, B, tB, lb, k: at('becomes') };
}, (s, lt, t) => { s.A.set(lt, 0); s.tA.set(lt, .4); s.ar.set(lt, s.k - .3); s.B.set(lt, s.k); s.tB.set(lt, s.k + .3); L5.pop(s.lb, lt, .2, { bob: 2 }); s.lb.months(1); s.lb.tick(t); });

cut(N('always compare effective with effective', 380.7), 'navy', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 940, s: .9, col: GOLD }); L5.coin(S.sub, { parent: ss.left, r: 70, label: '%' }); L5.coin(S.sub, { parent: ss.right, r: 70, label: '%' }); const A = chip(S, 'EFFECTIVE', 600, 470, GOLD, 56); const B = chip(S, 'EFFECTIVE', 1320, 470, GOLD, 56); const eq = big(S, '=', { x: 960, y: 300, size: 200, color: '#fff', width: 300 }); return { ss, A, B, eq };
}, (s, lt) => { s.ss.tilt(Math.sin(lt * 3) * .15 * (1 - clamp(lt / 2))); s.A.set(lt, 0); s.B.set(lt, .4); s.eq.set(lt, .8); });

cut(N('and tax', 383.7), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const l = logo(S, 'sars', { x: 960, y: 420, from: 'up' }); const c = chip(S, 'AND TAX?', 960, 760, GOLD, 70); return { l, c };
}, (s, lt) => { s.l.set(lt, 0); s.c.set(lt, .2); }, { in: 'whip' });

cut(N('sars lets you earn 23800', 384.7), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 520, y: 520, s: .8, col: '#3fe6c8', label: 'TAX-FREE', fs: 66 }); const b = big(S, 'R23 800', { x: 1320, y: 400, size: 180, color: GOLD, width: 900 }); const c = chip(S, 'INTEREST A YEAR · UNDER 65', 1320, 580, '#fff', 48);
  const c2 = chip(S, 'SARS, 2027 TAX YEAR', 1320, 680, CYAN, 36); return { sh, b, c, c2, k: at('23800') };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4 }); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .4); s.c2.set(lt, s.k + .8); });

cut(N('taxfree if youre under 65', 389.0), 'teal', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = ay(S.sub, { x: 600, y: 1000, s: 1.15 }); const sh = L5.shield(S.sub, { x: 1340, y: 500, s: .8, col: '#3fe6c8', label: 'TAX-FREE', fs: 66 }); const c = chip(S, 'UNDER 65: R23 800 A YEAR', 1340, 860, GOLD, 48);
  return { f, sh, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'happy' }); L5.pop(s.sh, lt, 0, { bob: 4 }); s.c.set(lt, .3); });

cut(N('and 34500 rand if youre 65', 391.3), 'teal', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = L5.figure(S.sub, { x: 520, y: 1000, s: 1.15, elder: true, seed: 8, shirt: LILAC, glasses: true }); const b = big(S, 'R34 500', { x: 1320, y: 420, size: 180, color: GOLD, width: 900 }); const c = chip(S, '65 OR OLDER', 1320, 600, '#fff', 56);
  return { f, b, c, k: at('34500') };
}, (s, lt, t) => { s.f.set(t, { pose: 'wave', expr: 'smile' }); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .5); });

cut(N('at 8 youd need almost 300000', 395.1), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const A = stack(S.sub, { x: 1180, y: 980, n: 18, r: 70 }); const B = stack(S.sub, { x: 760, y: 980, n: 2, r: 70 }); const tA = chip(S, 'ALMOST R300 000', 1180, 170, GOLD, 60); const tB = chip(S, 'AYANDA: R10 000', 760, 1000, '#fff', 40);
  const c = chip(S, 'BEFORE YOU PAY A CENT', 1580, 520, '#fff', 44); return { A, B, tA, tB, c, k: at('300000') };
}, (s, lt) => { s.A.show(clamp((lt - .2) / 1.6)); s.B.show(1); s.tA.set(lt, s.k - .2); s.tB.set(lt, .3); s.c.set(lt, 1.8); });

cut(N('ayandas 800 rand is fine', 400.2), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = ay(S.sub, { x: 760, y: 1000, s: 1.25 }); const b = big(S, 'R800 ✓', { x: 1380, y: 450, size: 160, color: GREEN, width: 700 }); const c = chip(S, 'NO TAX ON IT', 1380, 610, '#fff', 50); cue(a + .3, 'ding', .25); return { f, b, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'happy' }); s.b.set(lt, .2); s.c.set(lt, .7); });

// =====================================================================================================
// CH6 WHAT THIS MEANS FOR YOU (mint)
// =====================================================================================================
cut(N('so what does this mean for you', 403.4), 'mint', { ground: 'hills', cam: { z0: 1.1, z1: 1.0 } }, (S, at, a) => {
  const f = ay(S.sub, { x: 520, y: 1000, s: 1.15 }); const b = big(S, 'WHAT THIS MEANS FOR YOU', { x: 1200, y: 420, size: 96, color: '#fff', width: 1300 }); return { f, b };
}, (s, lt, t) => { s.f.set(t, { pose: 'point', expr: 'smile' }); s.b.set(lt, .1); }, { chap: 1, in: 'zoom' });

cut(N('match every rand to the day', 405.7), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const items = [['TOMORROW', 420, CYAN], ['THIS MONTH', 960, LILAC], ['NEXT YEAR', 1500, GOLD]]; const cs = items.map(([t, x, c]) => cal(S.sub, { x, y: 470, s: .62, top: t, bigT: '?', col: '#0a6a5a' }));
  const coins = items.map(([t, x]) => L5.coin(S.sub, { x, y: 960, r: 70 })); const b = chip(S, 'EVERY RAND → THE DAY YOU NEED IT', 960, 130, GOLD, 50); return { items, cs, coins, b };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, i * .2, { bob: 3, ph: i })); s.coins.forEach((c, i) => { const q = E.ioC(clamp((lt - .8 - i * .3) / .7)); L5.T(c, s.items[i][1], lerp(960, 820, q), 0, 1); }); s.b.set(lt, .1); });

cut(N('ayandas schoolfee money has a date', 408.6), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'cal', { x: 1240, y: 500, w: 820, h: 560, rot: -2 }); const k = kid(S.sub, { x: 380, y: 1000, s: .85 }); const f = ay(S.sub, { x: 600, y: 1000, s: 1.05 }); const c = chip(S, 'JANUARY 2028', 1240, 860, GOLD, 60);
  return { p, k, f, c, kj: at('january') };
}, (s, lt, t) => { s.p.set(lt, 0); s.k.set(t, { pose: 'wave', expr: 'happy' }); s.f.set(t + .5, { pose: 'present', expr: 'smile', flip: true }); s.c.set(lt, s.kj - .2); });

cut(N('so a twelvemonth fixed deposit maturing', 412.7), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.04, x0: -40, x1: 40 } }, (S, at, a) => {
  const L = S.sub; sv('rect', { x: 240, y: 700, width: 1440, height: 14, rx: 7, fill: '#fff', opacity: .6 }, L.svg); const ms = [['DEC 2026', 300], ['DEC 2027', 1240], ['JAN 2028', 1620]];
  const tks = ms.map(([l, x], i) => { sv('circle', { cx: x, cy: 707, r: 22, fill: [CYAN, GOLD, PINK][i] }, L.svg); return chip(S, l, x, 790, '#fff', 40); }); const lb = L5.lockbox(L, { x: 300, y: 650, s: .42 });
  const c = chip(S, 'MATURES JUST BEFORE THE FEES', 960, 200, GOLD, 52); return { tks, lb, c, k: at('december') };
}, (s, lt, t) => { s.tks.forEach((c, i) => c.set(lt, i * .4)); const q = E.ioC(clamp((lt - .6) / 3)); L5.T(s.lb, lerp(300, 1240, q), 650 + Math.sin(lt * 3) * 4, 0, .42); s.lb.months(q); s.lb.lock(q < .99 ? 1 : 1 - clamp((lt - 3.7) / .4)); s.lb.tick(t); s.c.set(lt, s.k + .4); });

cut(N('fits it perfectly', 417.6), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 760, y: 900, s: .95, label: 'DEC 2027' }); const st = L5.stamp(S.ui, 'PERFECT FIT', { x: 1400, y: 420, size: 96, col: GREEN, rot: -6 }); cue(a + .3, 'stamp', .3); return { lb, st };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.months(1); s.lb.lock(1 - clamp((lt - .3) / .5)); s.lb.tick(t); s.st.set(lt, .3); });

cut(N('but her emergency money is different', 418.8), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const f = ay(S.sub, { x: 520, y: 1000, s: 1.15 }); const j = L5.jar(S.sub, { x: 1320, y: 920, s: .9 }); const c = chip(S, 'EMERGENCY MONEY', 1320, 330, GOLD, 60); return { f, j, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'focus' }); L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.5); s.c.set(lt, .3); });

cut(N('a burst geyser', 421.0), 'ember', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 20 }, (S, at, a) => {
  const p = photo(S, 'pipe', { x: 760, y: 500, w: 900, h: 600, rot: -2 }); const dr = drops(S.sub, 760, 520, 7); const c = chip(S, 'A BURST GEYSER', 1520, 380, '#fff', 56); const c2 = chip(S, 'NO APPOINTMENT', 1520, 500, RED, 50); cue(a + .2, 'flutter', .2);
  return { p, dr, c, c2, k: at('appointment') };
}, (s, lt, t) => { s.p.set(lt, 0); s.dr.tick(t); s.c.set(lt, .2); s.c2.set(lt, s.k - .4); }, { in: 'flash' });

cut(N('that money stays where she can reach it fast', 423.4), 'mint', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = ay(S.sub, { x: 600, y: 1000, s: 1.15 }); const p = L5.phone(S.sub, { x: 1300, y: 540, s: .9, w: 400, h: 680, screen: app('SAVINGS POCKET', [['Balance', 'R3 000'], ['Available', 'R3 000', '#d9ffe9']], { btn: 'TAKE OUT' }) }); const c = chip(S, 'REACH IT FAST', 1300, 130, GOLD, 56);
  return { f, p, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'focus' }); L5.pop(s.p, lt, 0, { bob: 4 }); s.c.set(lt, .2); });

cut(N('an everyday savings pocket or', 425.8), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 480, y: 900, s: .8 }); const pl = L5.pool(S.sub, { x: 1380, y: 760, s: .6 }); const c = chip(S, 'WITHIN REACH', 960, 180, GOLD, 64);
  const tA = chip(S, 'SAVINGS POCKET · ANY DAY', 480, 990, '#fff', 40); const tB = chip(S, 'MONEY MARKET FUND · A FEW DAYS', 1380, 990, CYAN, 40); return { j, pl, c, tA, tB, kA: at('everyday'), kB: at('money market') };
}, (s, lt, t) => { L5.pop(s.j, lt, s.kA - .3, { bob: 2 }); s.j.level(.5); s.pl.tick(t); s.pl.fill(1); L5.pop(s.pl, lt, s.kB - .3, { bob: 0 }); s.c.set(lt, 0); s.tA.set(lt, s.kA); s.tB.set(lt, s.kB); });

cut(N('a notice deposit suits money', 430.6), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const c0 = cal(S.sub, { x: 620, y: 540, s: .95, top: 'NOTICE', bigT: '32', sub: 'DAYS', col: '#7a3ad0' }); const c = chip(S, 'NOTICE DEPOSIT', 1360, 420, LILAC, 60); const c2 = chip(S, 'MONEY YOU PLAN A MONTH AHEAD', 1360, 540, '#fff', 44);
  return { c0, c, c2, k: at('plan') };
}, (s, lt) => { L5.pop(s.c0, lt, 0, { bob: 3 }); s.c.set(lt, .1); s.c2.set(lt, s.k - .3); });

cut(N('before you choose do three checks', 434.2), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const cb = clip(S.sub, { x: 960, y: 560, s: 1.0, items: ['RATE', 'ACCESS', 'COVER'] }); return { cb };
}, (s, lt) => { L5.pop(s.cb, lt, 0, { bob: 3, r: -2 }); [0, 1, 2].forEach(i => s.cb.tick(i, (lt - .6 - i * .5) / .4)); }, { chap: 1 });

cut(N('check one', 436.8), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const L = S.sub; const bb = L5.grp(L, 760, 480, 1); sv('rect', { x: -420, y: -240, width: 840, height: 480, rx: 30, fill: L5.fill(L.defs, PINK) }, bb); sv('rect', { x: -20, y: 240, width: 40, height: 400, fill: '#9aa6c8' }, bb);
  L5.txt(bb, 'BEST RATE!*', { x: 0, y: 40, 'font-size': 150, fill: '#fff' }); L5.txt(bb, '*terms apply', { x: 0, y: 170, 'font-size': 44, fill: '#ffe0ee' });
  const l = L5.lens(L, { x: 1000, y: 650, s: 1.0 }); const n = big(S, 'CHECK 1', { x: 1500, y: 260, size: 110, color: GOLD, width: 600 }); const c = chip(S, 'EFFECTIVE RATE', 1500, 420, '#fff', 50); const c2 = chip(S, 'FOR YOUR AMOUNT AND TERM', 1500, 510, CYAN, 40);
  const st = L5.stamp(S.ui, 'NOT THE ADVERT', { x: 760, y: 820, size: 66, col: RED, rot: -5 }); return { bb, l, n, c, c2, st, k: at('not the best') };
}, (s, lt) => { L5.pop(s.bb, lt, 0, { bob: 2 }); L5.pop(s.l, lt, .4, { bob: 6, sway: 3 }); s.n.set(lt, 0); s.c.set(lt, .9); s.c2.set(lt, 1.6); s.st.set(lt, s.k); });

cut(N('check two', 442.6), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const hg = L5.hourglass(S.sub, { x: 560, y: 540, s: .95 }); const n = big(S, 'CHECK 2', { x: 1360, y: 300, size: 110, color: GOLD, width: 600 }); const c = chip(S, 'HOW FAST CAN YOU GET IT?', 1360, 460, '#fff', 48); const c2 = chip(S, 'WHAT DOES EARLY COST?', 1360, 570, ORANGE, 48);
  return { hg, n, c, c2, k: at('costs') };
}, (s, lt, t) => { L5.pop(s.hg, lt, 0, { bob: 3 }); s.hg.set(clamp(lt / 4)); s.hg.tick(t); s.n.set(lt, 0); s.c.set(lt, .6); s.c2.set(lt, s.k - .3); });

cut(N('check three', 448.0), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 520, y: 520, s: .8, col: '#3fe6c8', label: 'R100 000', fs: 70 }); const n = big(S, 'CHECK 3', { x: 1360, y: 300, size: 110, color: GOLD, width: 600 }); const c = chip(S, 'BANK DEPOSIT? CODI COVERS IT', 1360, 460, '#fff', 44);
  const l = logo(S, 'codi', { x: 1360, y: 720, w: 220, h: 220, from: 'right' }); return { sh, n, c, l };
}, (s, lt) => { L5.pop(s.sh, lt, .2, { bob: 4 }); s.n.set(lt, 0); s.c.set(lt, 1.0); s.l.set(lt, 1.4); });

cut(N('or a fund where your capital', 453.8), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 640, y: 760, s: .7 }); const c = chip(S, 'OR A FUND?', 1360, 380, CYAN, 60); const c2 = chip(S, 'CAPITAL NOT GUARANTEED', 1360, 500, '#fff', 48); const c3 = chip(S, 'BOTH CAN BE FINE · KNOW WHICH', 1360, 640, GOLD, 44);
  return { pl, c, c2, c3, k: at('both') };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(1); s.c.set(lt, 0); s.c2.set(lt, .9); s.c3.set(lt, s.k - .2); });

cut(N('just know which one you have', 457.9), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = ay(S.sub, { x: 960, y: 1000, s: 1.2 }); const j = L5.jar(S.sub, { x: 480, y: 900, s: .6 }); const pl = L5.pool(S.sub, { x: 1460, y: 800, s: .45 }); const c = chip(S, 'KNOW WHICH ONE YOU HAVE', 960, 200, GOLD, 56);
  return { f, j, pl, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'hips', expr: 'smile' }); L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.5); s.pl.tick(t); s.pl.fill(1); s.c.set(lt, .2); });

cut(N('and if you have more than 100000', 459.5), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const bfs = [420, 960, 1500].map(x => L5.bankFront(S.sub, { x, y: 900, s: .45 })); const shs = [420, 960, 1500].map(x => L5.shield(S.sub, { x, y: 330, s: .32, col: '#3fe6c8', label: 'R100k', fs: 90 }));
  const c = chip(S, 'SPREAD IT ACROSS BANKS', 960, 140, GOLD, 56); return { bfs, shs, c, k: at('spread') };
}, (s, lt) => { s.bfs.forEach((b, i) => L5.pop(b, lt, i * .2, { bob: 0 })); s.shs.forEach((b, i) => L5.pop(b, lt, s.k - .3 + i * .2, { bob: 4, ph: i })); s.c.set(lt, .4); });

cut(N('rates change all the time', 463.8), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [7.0, 7.4, 7.2, 7.6, 7.3, 7.8, 7.5], { x: 360, y: 820, w: 1200, h: 420, col: GOLD, min: 6.6, max: 8.2 }); const c = chip(S, 'RATES CHANGE', 960, 200, '#fff', 64); const c2 = chip(S, 'OURS: CHECKED 10 DEC 2026', 960, 300, CYAN, 44);
  return { ch, c, c2 };
}, (s, lt) => { s.ch.draw(E.ioC(clamp(lt / 1.8))); s.c.set(lt, 0); s.c2.set(lt, 1.2); });

cut(N('so look up your banks rate', 469.0), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 960, y: 560, s: .9, w: 400, h: 680, screen: app('TODAY’S RATES', [['Savings', '?'], ['Notice', '?'], ['Fixed 12m', '?']], { hdr: '#0a6a5a', btn: 'CHECK' }) }); const c = chip(S, 'ON THE DAY YOU SIGN', 960, 120, GOLD, 52); return { p, c };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 4 }); s.c.set(lt, .2); });

// =====================================================================================================
// RECAP + END (navy)
// =====================================================================================================
cut(N('lets recap', 471.7), 'navy', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const b = big(S, 'RECAP', { x: 960, y: 480, size: 200, color: GOLD }); const c = L5.coin(S.sub, { x: 960, y: 820, r: 90, label: '0' }); return { b, c };
}, (s, lt) => { s.b.set(lt, 0); L5.T(s.c, 960, 820 + Math.sin(lt * 2) * 8, 0, 1, .6 + .4 * Math.cos(lt * 3)); }, { chap: 1, in: 'zoom' });

cut(N('everyday savings take it any day', 472.8), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 600, y: 920, s: 1.0 }); const b = big(S, 'EVERYDAY SAVINGS', { x: 1360, y: 360, size: 90, color: '#fff', width: 900 }); const c = chip(S, 'ANY DAY', 1360, 500, GREEN, 54); const c2 = chip(S, 'EARNS THE LEAST', 1360, 610, RED, 54);
  return { j, b, c, c2, k: at('earn') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.4); s.b.set(lt, 0); s.c.set(lt, .9); s.c2.set(lt, s.k - .2); });

cut(N('money market much better interest', 476.4), 'teal', { ground: 'waves', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pl = L5.pool(S.sub, { x: 600, y: 780, s: .7 }); const b = big(S, 'MONEY MARKET', { x: 1360, y: 330, size: 100, color: '#fff', width: 900 }); const c = chip(S, 'BETTER INTEREST · QUICK ACCESS', 1360, 470, GREEN, 46); const c2 = chip(S, 'A FUND ISN’T CODI-COVERED', 1360, 580, RED, 46);
  return { pl, b, c, c2, k: at('fund') };
}, (s, lt, t) => { s.pl.tick(t); s.pl.fill(1); s.b.set(lt, 0); s.c.set(lt, .9); s.c2.set(lt, s.k - .2); });

cut(N('fixed deposit the best fixed rate', 482.3), 'purple', { ground: 'mountains', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 600, y: 880, s: .95, label: 'FIXED' }); const b = big(S, 'FIXED DEPOSIT', { x: 1360, y: 330, size: 100, color: '#fff', width: 900 }); const c = chip(S, 'BEST FIXED RATE', 1360, 470, GREEN, 50); const c2 = chip(S, 'LOCKED UNTIL THE DATE', 1360, 580, RED, 50);
  return { lb, b, c, c2, k: at('locked') };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 2 }); s.lb.months(1); s.lb.lock(clamp((lt - s.k) / .4)); s.lb.tick(t); s.b.set(lt, 0); s.c.set(lt, .9); s.c2.set(lt, s.k - .2); });

cut(N('if you dont have an emergency fund yet', 487.0), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 600, y: 920, s: 1.05 }); const b = big(S, 'NEXT:', { x: 1360, y: 330, size: 100, color: '#fff', width: 800 }); const b2 = big(S, 'EMERGENCY FUND<br>FROM ZERO', { x: 1360, y: 540, size: 96, color: GOLD, width: 900 }); b2.style.whiteSpace = 'normal'; b2.style.lineHeight = '1.0';
  return { j, b, b2 };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 3 }); s.j.level(clamp(lt / 3)); s.b.set(lt, .1); s.b2.set(lt, .4); });

cut(N('and if you want to know why that 100000', 491.8), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 960, y: 500, s: 1.0, col: '#3fe6c8', label: 'R100 000', fs: 84 }); const c = chip(S, 'WHY THE COVER MATTERS', 960, 870, GOLD, 56); return { sh, c };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4 }); s.c.set(lt, .3); });

cut(N('watch our story of vbs', 496.4), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const l = logo(S, 'vbs', { x: 960, y: 440, from: 'up', caption: 'WATCH NEXT: OUR VBS MUTUAL BANK STORY' }); return { l };
}, (s, lt) => { s.l.set(lt, 0); });

cut(N('this is general information', 499.0), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 360, r: 150, label: '0' }); const w = big(S, 'GENERAL INFORMATION,<br>NOT FINANCIAL ADVICE', { x: 960, y: 700, size: 90, color: '#fff' }); w.style.whiteSpace = 'normal'; w.style.lineHeight = '1.05'; return { c, w };
}, (s, lt) => { L5.T(s.c, 960, 360 + Math.sin(lt * 2) * 8, 0, 1, .6 + .4 * Math.cos(lt * 2)); s.w.set(lt, .1); }, { in: 'fade' });

cut(N('if this helped subscribe', 502.1), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 420, r: 170, label: '0' }); const b = big(S, 'SUBSCRIBE TO MONEY FROM ZERO', { x: 960, y: 780, size: 100, color: '#fff' }); cue(a + .3, 'pop', .4); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 420 + Math.sin(lt * 2) * 10, 0, 1, .6 + .4 * Math.cos(lt * 2.5)); s.b.set(lt, .1); });

cut(N('new shorts every day', 504.8), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 560, s: 1.1, w: 330, h: 600, screen: (g, d, w, h) => { for (let i = 0; i < 3; i++) { sv('rect', { x: 24, y: 40 + i * 185, width: w - 48, height: 165, rx: 22, fill: ['#ffd84a', '#8affea', '#ff8fc5'][i] }, g); L5.txt(g, ['R200 VS R800', '32 DAYS', 'R100 000'][i], { x: w / 2, y: 140 + i * 185, 'font-size': 44, fill: '#1b1533' }); } return null; } });
  const b1 = big(S, 'SHORTS EVERY DAY', { x: 1360, y: 420, size: 110, color: '#fff' }); const b2 = big(S, 'A FULL GUIDE EVERY WEEK', { x: 1380, y: 620, size: 84, color: GOLD }); return { p, b1, b2, k: at('a full') };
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
const T_END_A = N('this is general information', 499.0);
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 56 || (t > N('so what does this mean for you', 403.4) && t < N('ayandas schoolfee', 408.6)) || (t > N('lets recap', 471.7) && t < T_END_A)) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
window.META = { music: { style: 'doc', drop: N('lets start from zero', 56.7), end: END, breaks: [[N('option two', 197.8), N('option two', 197.8) + 1.6], [N('so what does this mean for you', 403.4), N('so what does this mean for you', 403.4) + 1.8]] } };
