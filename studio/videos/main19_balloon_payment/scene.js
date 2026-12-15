/* Money From Zero main19: Balloon payment explained (how-to, Look v5 bright flat 2D). One cut() per shot, timed with N(phrase, near).
   Lerato is an illustration. No real people drawn (Ernest North is an empty chair with a nameplate), no real banknotes (stylised notes only),
   no real car models (generic cars with no badge). Real logos: SARB (Rodney's Drive file), Naked Insurance (its own site); WesBank as a name card
   (no logo reachable in this run). Real photos: Unsplash licence, credited on the card and in the description.
   Source receipts: SAnews 19 Nov 2026 (repo/prime), NCA reg 42 Table A, TopAuto 7 Nov 2026 (WesBank 37%), IOL 18 Sep 2025 (35% of deals),
   TopAuto 3 Jul 2026 (72 months), TimesLIVE 12 Aug 2024 (getWorth), iWYZE 24 Jun 2026 (insured value), EWN 23 Jul 2026 (Ernest North).
   New props for this video in engine/look5.js: car, balloon, keys, monthTrack. */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv, el } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main19_balloon_payment/';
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
const CAR = '#ff8f3a';
const CUTS = [];
function cut(a, pal, so, build, upd, opts = {}) { CUTS.push({ a, pal, so, build, upd, opts }); }
const chip = (S, text, x, y, bg, size = 60) => L5.tag(S.ui, text, { x, y, size, bg });
const big = (S, html, o) => L5.big(S.ui, html, o);
const FLAG = (S, code, x, y, r = 40) => { const g = L5.grp(S.sub, x, y, 1); C.flag(g, S.sub.defs, code, { r }); return g; };
const LOGO = { sarb: [IMG + 'logo_sarb.png', 430, 290], naked: [IMG + 'logo_naked.png', 520, 230] };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k][0], Object.assign({ w: LOGO[k][1], h: LOGO[k][2] }, o));
const PH = {
  jhb: ['ph_jhb.jpg', 'Johannesburg. Photo: Tembinkosi Sikupela / Unsplash'], suvs: ['ph_suvs.jpg', 'Photo: Obi / Unsplash'], door: ['ph_key3.jpg', 'Photo: Rapha Wilde / Unsplash'],
  bird: ['ph_bird.jpg', 'Photo: David Kristianto / Unsplash'], dash: ['ph_dash2.jpg', 'Photo: Jenna Smoljan / Unsplash'], fhoek: ['ph_franschhoek.jpg', 'Near Franschhoek. Photo: Devon Janse van Rensburg / Unsplash'],
  karoo: ['ph_karoo.jpg', 'Photo: Savannah Koomen / Unsplash'], chap: ['ph_chapmans.jpg', 'Chapman’s Peak, Cape Town. Photo: Jonas Stolle / Unsplash'] };
const photo = (S, k, o = {}) => L5.photo(S.ui, IMG + PH[k][0], Object.assign({ credit: PH[k][1] }, o));
/** a name card for a brand whose logo file we don't have (WesBank: site refused this run) */
const nameCard = (S, name, o = {}) => { const e = L5.tag(S.ui, name, Object.assign({ size: 76, bg: '#ffffff', color: '#1b1533' }, o)); e.style.borderRadius = '24px'; e.style.padding = '26px 46px'; return e; };
const rec = (S, o) => L5.receipt(S.ui, o);
// ---------- people ----------
const lerato = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#6b4429', shirt: '#2fb3a8', pants: '#1b2346', female: true, hairC: '#140c08', seed: 5 }, o));
const person = (L, seed, shirt, o = {}) => L5.figure(L, Object.assign({ seed, shirt, pants: ['#22305e', '#3a1f5a', '#1f4f5a'][seed % 3] }, o));
const dealer = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#b07a52', shirt: '#3a4fd0', pants: '#1b1533', glasses: true, seed: 8 }, o));
// ---------- helpers ----------
const car = (L, o = {}) => L5.car(L, Object.assign({ col: CAR }, o));
const bal = (L, o = {}) => L5.balloon(L, Object.assign({ col: RED, label: 'R111 000' }, o));
/** a price card: a big monthly instalment on a white card */
function pcard(L, { x = 960, y = 540, s = 1, top = 'NO BALLOON', amt = 'R6 485', sub = 'A MONTH', col = BLUE } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); sv('rect', { x: -300 + 14, y: -190 + 20, width: 600, height: 380, rx: 40, fill: '#000', opacity: .28 }, g);
  sv('rect', { x: -300, y: -190, width: 600, height: 380, rx: 40, fill: '#fffdf6' }, g); sv('rect', { x: -300, y: -190, width: 600, height: 96, rx: 40, fill: col }, g); sv('rect', { x: -300, y: -134, width: 600, height: 40, fill: col }, g);
  L5.txt(g, top, { x: 0, y: -124, 'font-size': 50, fill: '#fff', 'letter-spacing': 3 }); g.amt = L5.txt(g, amt, { x: 0, y: 70, 'font-size': 150, fill: '#1b1533' }); L5.txt(g, sub, { x: 0, y: 150, 'font-size': 44, fill: '#7a6bb0', 'letter-spacing': 4 }); return g;
}
/** a finance agreement (doc) with an amount line */
function agree(L, { x = 960, y = 540, s = 1, amt = 'R300 000', col = BLUE, title = 'CAR FINANCE' } = {}) { const g = L5.doc(L, { x, y, s, w: 420, h: 540, title, accentC: col, lines: 5 }); L5.txt(g, amt, { x: 0, y: 200, 'font-size': 76, fill: '#1b1533' }); return g; }
/** a calendar page */
function cal(L, { x = 960, y = 540, s = 1, top = 'MONTH', bigT = '60', sub = '', col = '#e0245e' } = {}) {
  const g = L5.grp(L, x, y, s); sv('rect', { x: -230 + 14, y: -260 + 20, width: 460, height: 520, rx: 40, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -230, y: -260, width: 460, height: 520, rx: 40, fill: '#fff8ec' }, g); sv('rect', { x: -230, y: -260, width: 460, height: 130, rx: 40, fill: col }, g); sv('rect', { x: -230, y: -170, width: 460, height: 40, fill: col }, g);
  L5.txt(g, top, { x: 0, y: -180, 'font-size': 56, fill: '#fff', 'letter-spacing': 3 }); g.big = L5.txt(g, bigT, { x: 0, y: 130, 'font-size': 230, fill: '#1b1533' }); L5.txt(g, sub, { x: 0, y: 215, 'font-size': 44, fill: '#7a6bb0', 'letter-spacing': 4 });
  [-120, 120].forEach(dx => sv('rect', { x: dx - 16, y: -290, width: 32, height: 70, rx: 16, fill: '#c9cbe8' }, g)); return g;
}
/** horizontal bars: items [{label, v, col, k, txt}] */
function bars(S, items, { x = 560, y = 380, w = 1000, h = 96, gap = 160, max = 10, size = 56 } = {}) {
  const L = S.sub; const out = items.map((it, i) => { const yy = y + i * gap; sv('rect', { x, y: yy, width: w, height: h, rx: h / 2, fill: '#000', opacity: .22 }, L.svg);
    const r = sv('rect', { x, y: yy, width: 0, height: h, rx: h / 2, fill: L5.fill(L.defs, it.col) }, L.svg);
    const lab = L5.tag(S.ui, it.label, { x: x - 30, y: yy + h / 2, size: 42, bg: '#fff' }); lab.style.left = 'auto'; lab.style.right = (1920 - x + 30) + 'px';
    const val = L5.txt(L.svg, '', { x: x + 30, y: yy + h * .7, 'font-size': size, fill: '#fff', 'text-anchor': 'start' }); return { r, lab, val, it }; });
  return { set: lt => out.forEach(o => { const q = E.ioC(clamp((lt - o.it.k) / .9)); const ww = w * o.it.v / max * q; o.r.setAttribute('width', Math.max(0, ww));
    o.val.setAttribute('x', x + Math.max(ww, 0) + 24); o.val.textContent = q > .05 ? o.it.txt : ''; o.lab.set(lt, o.it.k - .4); o.lab.style.transform = o.lab.style.transform.replace('translate(-50%,-50%)', 'translate(0,-50%)'); }) };
}
/** coin column */
function stack(L, { x = 960, y = 900, n = 10, r = 56, col = GOLD } = {}) { const g = L5.grp(L, x, y, 1); const cs = []; for (let i = 0; i < n; i++) cs.push(L5.coin(L, { parent: g, x: 0, y: -i * r * .42, r, col })); g.show = q => cs.forEach((c, i) => c.setAttribute('opacity', i < q * n ? 1 : 0)); return g; }
/** stylised notes fan */
const notes = (L, x, y, n = 6, w = 240) => { const ns = []; for (let i = 0; i < n; i++) ns.push(L5.note(L, { x, y, w, val: 'R200', col: ['#2fd27f', '#47e3ff', '#ff8f3a'][i % 3] })); return ns; };
const fan = (ns, lt, a, cx, cy, spread = 40) => ns.forEach((g, i) => { const q = E.outB(clamp((lt - a - i * .06) / .4)); const m = ns.length / 2 - .5; const ang = (i - m) * 9 * q; L5.T(g, cx + (i - m) * spread * q, cy - Math.cos(ang / 57) * 30 * q, ang, .9); });
/** a door that opens (three doors at the end of the loan): g.open(q) */
function door(L, { x = 960, y = 900, s = 1, col = '#5a24a8', label = '1', glow = YEL } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 0, 200, 22, .35);
  sv('rect', { x: -170, y: -560, width: 340, height: 560, rx: 26, fill: L5.fill(d, '#e9e4ff') }, g); const lightR = sv('rect', { x: -140, y: -530, width: 280, height: 530, rx: 14, fill: L5.orbFill(d, glow, .9) }, g);
  const leaf = sv('g', {}, g); sv('rect', { x: -140, y: -530, width: 280, height: 530, rx: 14, fill: L5.fill(d, col) }, leaf); sv('circle', { cx: 100, cy: -260, r: 16, fill: GOLD }, leaf);
  L5.txt(leaf, label, { x: 0, y: -330, 'font-size': 150, fill: '#fff' });
  sv('rect', { x: -130, y: -680, width: 260, height: 86, rx: 43, fill: '#fff' }, g); L5.txt(g, 'DOOR ' + label, { x: 0, y: -620, 'font-size': 56, fill: '#1b1533' });
  g.open = q => { leaf.setAttribute('transform', `translate(-140,0) scale(${(1 - .85 * E.ioC(clamp(q))).toFixed(3)},1) translate(140,0)`); lightR.setAttribute('opacity', .4 + .6 * clamp(q)); }; g.open(0); return g;
}
/** an empty chair with a nameplate (how a real person is shown) */
const chair = (L, o) => L5.chair(L, o);
/** a seesaw: beam tilts by k */
function seesaw(L, { x = 960, y = 860, s = 1, w = 1200, col = ORANGE } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 20, 300, 26, .35);
  sv('path', { d: 'M-120,0 L0,-200 L120,0Z', fill: L5.fill(d, '#c9cbe8') }, g); const beam = sv('g', { transform: 'translate(0,-210)' }, g);
  sv('rect', { x: -w / 2, y: -24, width: w, height: 48, rx: 24, fill: L5.fill(d, col) }, beam);
  g.left = sv('g', { transform: `translate(${-w / 2 + 150},-30)` }, beam); g.right = sv('g', { transform: `translate(${w / 2 - 150},-30)` }, beam);
  g.tilt = k => beam.setAttribute('transform', `translate(0,-210) rotate(${(k * 9).toFixed(2)})`); return g;
}
/** a down-the-road scene: road band with moving dashes; g.tick(t, sp) */
function road(L, { y = 930, col = '#2a2f55' } = {}) { const g = L5.grp(L, 0, 0, 1); sv('rect', { x: -400, y: y - 70, width: 2720, height: 170, fill: col }, g); const ds = [];
  for (let i = 0; i < 16; i++) ds.push(sv('rect', { x: i * 200 - 300, y: y + 6, width: 110, height: 16, rx: 8, fill: '#fff', opacity: .7 }, g));
  g.tick = (t, sp = 1) => ds.forEach((d, i) => d.setAttribute('x', (((i * 200 - t * 420 * sp) % 3200) + 3200) % 3200 - 600)); return g; }
/** two balance lines over 60 months: no balloon (teal) vs balloon (red); g.draw(q) */
function balanceChart(S, { x = 360, y = 860, w = 1200, h = 560 } = {}) {
  const P = 300000, r = .1075 / 12; const pay = (fv) => (P - fv / (1 + r) ** 60) * r / (1 - (1 + r) ** -60); const a = pay(0), b = pay(111000);
  const bal = (p, k) => P * (1 + r) ** k - p * ((1 + r) ** k - 1) / r; const pa = [], pb = []; for (let k = 0; k <= 60; k += 3) { pa.push(bal(a, k)); pb.push(bal(b, k)); }
  const ca = L5.chart(S.sub, pa, { x, y, w, h, col: TEAL, max: 300000, area: false }); const cb = L5.chart(S.sub, pb, { x, y, w, h, col: RED, max: 300000, area: true });
  [['R300 000', x, y - h - 30, 'start'], ['MONTH 0', x, y + 50, 'start'], ['MONTH 60', x + w, y + 50, 'end']].forEach(l => L5.txt(S.sub.svg, l[0], { x: l[1], y: l[2], 'font-size': 36, fill: '#c9cbe8', 'text-anchor': l[3] }));
  return { ca, cb, x, y, w, h };
}
/** generic insurance-claim card */
const claimDoc = (L, o) => { const g = L5.doc(L, Object.assign({ w: 380, h: 480, title: 'CLAIM', accentC: '#2f9bff', lines: 4 }, o)); return g; };

// =====================================================================================================
// COLD OPEN (sunset): the answer and both rand numbers first, Lerato, the question
// =====================================================================================================
cut(0, 'sunset', { ground: 'city', cam: { z0: 1.12, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = car(S.sub, { x: 760, y: 930, s: 1.1 }); const b = big(S, '−R1 400 A MONTH', { x: 1340, y: 300, size: 120, color: GOLD }); const ch = chip(S, 'WITH A BALLOON PAYMENT', 1340, 440, '#fff', 50);
  return { c, b, ch, k: at('1400') };
}, (s, lt, t) => { s.c.tick(t, .6); s.b.set(lt, 0); s.ch.set(lt, .3); });

cut(N('but five years later', 6.2), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.1 }, stars: 40 }, (S, at, a) => {
  const c = car(S.sub, { x: 640, y: 940, s: .9 }); const bl = bal(S.sub, { x: 1300, y: 420, s: 1.1, tag: 'MONTH 60' }); const b = big(S, 'ONE BILL', { x: 1300, y: 140, size: 90, color: '#fff' }); cue(a + at('111000'), 'impact', .3);
  return { c, bl, b, k: at('111000') };
}, (s, lt, t) => { s.c.tick(t, 0); s.bl.inflate(.2 + .8 * E.outB(clamp((lt - s.k + .3) / .8))); s.bl.tick(t); s.b.set(lt, s.k - 1.2); }, { in: 'flash' });

cut(N('meet lerato', 11.8), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.1, x0: -30, x1: 30 } }, (S, at, a) => {
  const f = lerato(S.sub, { x: 900, y: 1000, s: 1.45 }); const t = chip(S, 'LERATO', 900, 170, GOLD, 64); const t2 = L5.tag(S.ui, 'AN ILLUSTRATION', { x: 900, y: 250, size: 30, bg: 'rgba(255,255,255,.85)' }); cue(a + .2, 'pop', .25); return { f, t, t2 };
}, (s, lt, t) => { s.f.set(t, { pose: lt > .2 && lt < 1.1 ? 'wave' : 'stand', expr: 'smile' }); s.t.set(lt, .1); s.t2.set(lt, .3); });

cut(N('shes a nurse in pretoria', 13.0), 'sunset', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'jhb', { x: 1340, y: 470, w: 760, h: 470, rot: 2 }); const f = lerato(S.sub, { x: 560, y: 1000, s: 1.3 }); const c = chip(S, 'NURSE · PRETORIA', 560, 180, '#fff', 54); const fl = FLAG(S, 'za', 820, 180, 34);
  const pl = L5.tag(S.ui, 'PHOTO: A GAUTENG HIGHWAY', { x: 1340, y: 760, size: 28, bg: 'rgba(255,255,255,.85)' }); return { p, f, c, fl, pl };
}, (s, lt, t) => { s.p.set(lt, .1); s.f.set(t, { walk: t * 6, x: 480 + lt * 40, expr: 'smile' }); s.c.set(lt, .2); L5.pop(s.fl, lt, .4); s.pl.set(lt, .5); });

cut(N('about to buy a 300000', 14.6), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const c = car(S.sub, { x: 960, y: 930, s: 1.25 }); const pt = L5.priceTag(S.sub, { x: 1420, y: 420, s: 1.2, text: 'R300K' }); const b = big(S, 'R300 000 CAR', { x: 760, y: 220, size: 110, color: '#fff' });
  cue(a + at('300000'), 'ding', .2); return { c, pt, b, k: at('300000') };
}, (s, lt, t) => { s.c.tick(t, 0); L5.pop(s.pt, lt, s.k - .2, { bob: 4, sway: 3 }); if (s.pt.tick) s.pt.tick(t); s.b.set(lt, s.k - .2); });

cut(N('at the dealership', 18.0), 'navy', { ground: 'city', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'suvs', { x: 1320, y: 470, w: 820, h: 520, rot: -2 }); const f = lerato(S.sub, { x: 420, y: 1000, s: 1.2 }); const d = dealer(S.sub, { x: 760, y: 1000, s: 1.2 });
  const c = chip(S, 'THE DEALERSHIP', 1320, 800, GOLD, 50); return { p, f, d, c, k: at('two numbers') };
}, (s, lt, t) => { s.p.set(lt, .1); s.f.set(t, { pose: 'stand', expr: 'smile' }); s.d.set(t, { pose: lt > s.k - .3 ? 'present' : 'give', flip: true, talk: t }); s.c.set(lt, .3); });

cut(N('6485 rand a month', 21.1), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const c1 = pcard(S.sub, { x: 1180, y: 540, s: 1.1, top: 'NO BALLOON', amt: 'R6 485', col: BLUE }); const c2 = dealer(S.sub, { x: 520, y: 1000, s: 1.2 });
  return { c1, c2, k2: at('with a balloon') };
}, (s, lt, t) => { L5.pop(s.c1, lt, 0, { bob: 4 }); s.c2.set(t, { pose: 'present', talk: t }); });

cut(N('shed save 1405', 28.0), 'teal', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const w = L5.jar(S.sub, { x: 620, y: 900, s: 1.0 }); const b = big(S, 'R1 405', { x: 1280, y: 420, size: 200, color: GOLD }); const c = chip(S, 'LESS EVERY MONTH', 1280, 580, '#fff', 56);
  const cs = []; for (let i = 0; i < 6; i++) cs.push(L5.coin(S.sub, { x: 620, y: 300, r: 46 })); cue(a + at('1405'), 'coin', .22);
  return { w, b, c, cs, k: at('1405') };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 2 }); s.w.level(.2 + .3 * clamp((lt - s.k) / 2)); s.cs.forEach((c, i) => { const q = clamp((lt - s.k - i * .25) / .6); L5.T(c, 620 + (i % 2 ? 30 : -30), 300 + q * 420, q * 180, q > 0 && q < 1 ? 1 : .001); }); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('so it sounds like a discount', 31.8), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const f = lerato(S.sub, { x: 760, y: 1000, s: 1.35 }); const pt = L5.priceTag(S.sub, { x: 1300, y: 460, s: 1.3, text: 'SALE?' }); return { f, pt, k: at('discount') };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'smile' }); L5.pop(s.pt, lt, s.k - .4, { bob: 6, sway: 4 }); if (s.pt.tick) s.pt.tick(t); });

cut(N('it isnt', 34.6), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pt = L5.priceTag(S.sub, { x: 960, y: 480, s: 1.5, text: 'SALE?' }); const st = L5.stamp(S.ui, 'NOT A DISCOUNT', { x: 960, y: 560, size: 110, col: RED, rot: -8 }); cue(a + at('not a discount'), 'stamp', .3);
  return { pt, st, k: at('not a discount') };
}, (s, lt, t) => { L5.pop(s.pt, lt, 0, { bob: 3 }); if (s.pt.tick) s.pt.tick(t); s.st.set(lt, s.k); }, { in: 'whip' });

cut(N('its a delay', 38.1), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 80 }, (S, at, a) => {
  const h = L5.hourglass(S.sub, { x: 700, y: 560, s: 1.2 }); const b = big(S, 'A DELAY', { x: 1300, y: 540, size: 180, color: GOLD }); return { h, b };
}, (s, lt, t) => { L5.pop(s.h, lt, 0, { bob: 4, sway: 2 }); s.h.set(clamp(lt / 2.5)); s.h.tick(t); s.b.set(lt, .1); });

cut(N('and on this car it costs', 39.2), 'magenta', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = car(S.sub, { x: 560, y: 940, s: .95 }); const st = stack(S.sub, { x: 1320, y: 900, n: 12, r: 70 }); const b = big(S, '+R26 700', { x: 1320, y: 220, size: 150, color: GOLD }); const ch = chip(S, 'MORE INTEREST', 1320, 350, '#fff', 54);
  cue(a + at('26700'), 'cash', .25); return { c, st, b, ch, k: at('26700') };
}, (s, lt, t) => { s.c.tick(t, 0); s.st.show(clamp((lt - s.k + .4) / 1.4)); s.b.set(lt, s.k - .2); s.ch.set(lt, s.k + .4); });

cut(N('before that 111000', 44.8), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const bl = bal(S.sub, { x: 1180, y: 360, s: 1.2, tag: 'STILL TO COME' }); const f = lerato(S.sub, { x: 560, y: 1000, s: 1.2 }); return { bl, f };
}, (s, lt, t) => { s.bl.inflate(1); s.bl.tick(t); s.f.set(t, { pose: 'shock', expr: 'o' }); });

cut(N('so why do so many south africans', 49.0), 'purple', { ground: 'city', cam: { z0: 1.0, z1: 1.06, x0: 30, x1: -30 } }, (S, at, a) => {
  const cs = [CAR, CYAN, PINK, GREEN, YEL].map((col, i) => car(S.sub, { x: 260 + i * 350, y: 900 + (i % 2) * 40, s: .55, col })); const q = big(S, 'WHY SO MANY?', { x: 960, y: 220, size: 120, color: '#fff' }); const fl = FLAG(S, 'za', 1380, 220, 40);
  return { cs, q, fl };
}, (s, lt, t) => { s.cs.forEach((c, i) => { c.tick(t + i, .8); L5.T(c, c._x + ((lt * 120 + i * 30) % 200) - 100, c._y, 0, .55); }); s.q.set(lt, .1); L5.pop(s.fl, lt, .4); });

cut(N('and when does it actually', 52.0), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ln = L5.lens(S.sub, { x: 760, y: 560, s: 2.2 }); const bl = bal(S.sub, { x: 760, y: 520, s: .6, label: '?' }); const b = big(S, 'WHEN DOES IT MAKE SENSE?', { x: 1180, y: 880, size: 76, color: '#fff' });
  return { ln, bl, b };
}, (s, lt, t) => { L5.pop(s.ln, lt, 0, { bob: 6, sway: 3 }); s.bl.inflate(1); s.bl.tick(t); s.b.set(lt, .3); });

cut(N('by the end of this video', 54.3), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 70 }, (S, at, a) => {
  const items = [['HOW IT WORKS', 'how a balloon works'], ['WHAT IT COSTS', 'what it really costs'], ['3 DOORS AT THE END', 'three options'], ['5 CHECKS', 'five checks']];
  const cs = items.slice(0, 2).map((it, i) => chip(S, it[0], 1260, 360 + i * 200, [CYAN, GOLD][i], 72)); const f = lerato(S.sub, { x: 560, y: 1000, s: 1.3 }); const b = bal(S.sub, { x: 1600, y: 620, s: .5, label: '' }); return { cs, f, b, ks: items.map(it => at(it[1])) };
}, (s, lt, t) => { s.cs.forEach((c, i) => c.set(lt, Math.min(s.ks[i] - .2, i * .8))); s.f.set(t, { pose: 'present', expr: 'smile' }); s.b.inflate(1); s.b.tick(t); });

cut(N('lets start from zero', 64.6), 'navy', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 480, r: 190, label: '0' }); const b = big(S, 'LET’S START FROM ZERO', { x: 960, y: 820, size: 110, color: GOLD }); cue(a + .2, 'chime', .2); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 480 + Math.sin(lt * 2) * 10, 0, 1, .6 + .4 * Math.cos(lt * 3)); s.b.set(lt, .1); }, { in: 'iris', chap: true });

// =====================================================================================================
// CH1 WHAT (navy): how a balloon works, WesBank 37% / 35%
// =====================================================================================================
cut(N('when you finance a car', 66.1), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 420, y: 960, s: .8, roof: BLUE }); const sh = L5.shop(S.sub, { x: 1500, y: 960, s: .9, col: ORANGE, sign: 'CARS' }); const c = car(S.sub, { x: 1500, y: 1000, s: .45 });
  const l = L5.link(S.sub, 560, 700, 1340, 700, { col: GOLD, bend: -120 }); const c1 = chip(S, 'BANK PAYS THE DEALER', 960, 220, GOLD, 56); return { b, sh, c, l, c1, k: at('pays the dealer') };
}, (s, lt, t) => { s.b.tick(t); s.sh.tick && s.sh.tick(t); s.c.tick(t, 0); s.l.set(t, clamp((lt - s.k + .5) / .8)); s.c1.set(lt, s.k - .5); });

cut(N('and you pay the bank back', 68.5), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = lerato(S.sub, { x: 1420, y: 1000, s: 1.2, flip: true }); const b = L5.bankFront(S.sub, { x: 480, y: 960, s: .8, roof: BLUE }); const mt = L5.monthTrack(S.sub, { x: 960, y: 420, n: 12, cols: 12, dx: 90, r: 28 });
  const c = chip(S, 'EVERY MONTH + INTEREST', 960, 200, '#fff', 54); return { f, b, mt, c, k: at('interest') };
}, (s, lt, t) => { s.f.set(t, { pose: 'give', expr: 'smile', flip: true }); s.b.tick(t); s.mt.set(clamp(lt / 3)); s.c.set(lt, .3); });

cut(N('a balloon payment changes one thing', 72.3), 'purple', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const bl = bal(S.sub, { x: 640, y: 420, s: 1.1, label: '1', col: PINK }); const b = big(S, 'ONE CHANGE', { x: 1300, y: 540, size: 130, color: '#fff' }); return { bl, b };
}, (s, lt, t) => { s.bl.inflate(E.outB(clamp(lt / .8))); s.bl.tick(t); s.b.set(lt, .3); });

cut(N('you agree that part of the price', 74.8), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const c = car(S.sub, { x: 960, y: 760, s: 1.35 }); const cl = sv('rect', { x: 960 + 120, y: 300, width: 0, height: 520, fill: RED, opacity: .35 }, S.sub.svg);
  const c1 = chip(S, 'PAID MONTHLY', 760, 200, TEAL, 52); const c2 = chip(S, 'LEFT FOR LATER', 1340, 200, RED, 52); return { c, cl, c1, c2, k: at('not paid off') };
}, (s, lt, t) => { s.c.tick(t, 0); s.cl.setAttribute('width', 330 * E.ioC(clamp((lt - s.k + .3) / .8))); s.c1.set(lt, .2); s.c2.set(lt, s.k); });

cut(N('its left until the very end', 78.4), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 960, y: 480, n: 60, cols: 12, dx: 100, dy: 100, r: 30 }); const c = chip(S, 'DUE ALL AT ONCE', 1400, 930, RED, 54); const c0 = chip(S, '60 MONTHLY PAYMENTS', 960, 130, '#fff', 52); cue(a + at('all at once'), 'thud', .25);
  return { mt, c, c0, k: at('all at once') };
}, (s, lt) => { s.mt.set(clamp(lt / 2.6) * 59 / 60); s.mt.last(E.outB(clamp((lt - s.k + .2) / .6))); s.c.set(lt, s.k); s.c0.set(lt, 0); });

cut(N('in leratos case the dealer suggests', 82.3), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const d = dealer(S.sub, { x: 560, y: 1000, s: 1.25 }); const f = lerato(S.sub, { x: 1400, y: 1000, s: 1.2, flip: true }); const b = big(S, '37%', { x: 960, y: 360, size: 230, color: GOLD }); const c = chip(S, 'BALLOON', 960, 520, '#fff', 54);
  cue(a + at('37'), 'pop', .25); return { d, f, b, c, k: at('37') };
}, (s, lt, t) => { s.d.set(t, { pose: 'point', talk: t }); s.f.set(t, { pose: 'think', flip: true }); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .2); });

cut(N('thats 111000 rand of her', 86.7), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const sz = 1; const bl = bal(S.sub, { x: 1380, y: 400, s: 1.0, tag: '37%' }); const c = car(S.sub, { x: 620, y: 900, s: 1.0 }); const b1 = big(S, 'R111 000', { x: 1380, y: 120, size: 90, color: '#fff' }); const b2 = chip(S, 'OF R300 000', 620, 260, '#fff', 54);
  return { bl, c, b1, b2, k: at('111000'), k2: at('300000') };
}, (s, lt, t) => { s.bl.inflate(E.outB(clamp((lt - s.k + .3) / .8))); s.bl.tick(t); s.c.tick(t, 0); s.b1.set(lt, s.k - .2); s.b2.set(lt, s.k2 - .2); });

cut(N('waiting for her in month sixty', 91.1), 'night', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const k = cal(S.sub, { x: 700, y: 560, s: 1.05, top: 'MONTH', bigT: '60', sub: 'THE LAST ONE', col: RED }); const bl = bal(S.sub, { x: 1320, y: 380, s: .9 }); return { k, bl };
}, (s, lt, t) => { L5.pop(s.k, lt, 0, { bob: 3 }); s.bl.inflate(1); s.bl.tick(t); });

cut(N('why 37', 93.6), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 70 }, (S, at, a) => {
  const ln = L5.lens(S.sub, { x: 960, y: 540, s: 2.6 }); const b = big(S, 'WHY 37%?', { x: 960, y: 560, size: 150, color: '#fff' }); return { ln, b };
}, (s, lt) => { L5.pop(s.ln, lt, 0, { bob: 6, sway: 3 }); s.b.set(lt, .1); });

cut(N('because thats what many people take', 95.4), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const ps = [0, 1, 2, 3, 4, 5, 6].map(i => person(S.sub, i + 2, [PINK, CYAN, YEL, ORANGE, GREEN, LILAC, TEAL][i], { x: 240 + i * 240, y: 1000, s: .8 })); const c = chip(S, 'MANY PEOPLE TAKE IT', 960, 220, GOLD, 60);
  return { ps, c };
}, (s, lt, t) => { s.ps.forEach((p, i) => p.set(t + i, { pose: (lt * 2 + i) % 4 < 1 ? 'wave' : 'stand' })); s.c.set(lt, .2); });

cut(N('wesbank a big carfinance lender', 97.0), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const n = nameCard(S, 'WesBank', { x: 560, y: 380, size: 96 }); const cap = L5.tag(S.ui, 'CAR-FINANCE LENDER', { x: 560, y: 520, size: 38, bg: GOLD }); const dc = agree(S.sub, { x: 1320, y: 600, s: 1.0, title: 'FINANCE DEAL', amt: '37%', col: BLUE }); const bb = bal(S.sub, { x: 1560, y: 300, s: .5, label: '' });
  const r = rec(S, { x: 1220, y: 690, w: 1120, source: 'TopAuto, quoting WesBank', date: '7 Nov 2026', quote: 'The average balloon size per finance deal has reached 37%.', hl: ['37%'] });
  return { n, cap, r, dc, bb, k: at('37'), kr: at('average') };
}, (s, lt, t) => { s.n.set(lt, 0); s.cap.set(lt, .3); s.r.set(lt, 99); L5.pop(s.dc, lt, .4, { bob: 3 }); s.bb.inflate(1); s.bb.tick(t); });

cut(N('and in august 2025', 104.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 420, w: 1200, source: 'IOL Business Report, WesBank figures', date: '18 Sep 2025', quote: 'Deals with a balloon: 27% in July 2025, 35% in August 2025.', hl: ['35%'] });
  const cs = [0, 1, 2].map(i => car(S.sub, { x: 600 + i * 360, y: 990, s: .45, col: i === 2 ? RED : '#5a6bb8' })); const b = bal(S.sub, { x: 1320, y: 760, s: .35, label: '' });
  return { r, cs, b, k: at('35') };
}, (s, lt, t) => { s.r.set(lt, 0, { hlAt: [s.k] }); s.cs.forEach((c, i) => c.tick(t + i, 0)); s.b.inflate(E.outB(clamp((lt - s.k) / .6))); s.b.tick(t); });

cut(N('so more than a third of car buyers', 110.0), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const cs = []; for (let i = 0; i < 9; i++) cs.push(car(S.sub, { x: 230 + (i % 3) * 560, y: 520 + Math.floor(i / 3) * 210, s: .38, col: i % 3 === 0 ? RED : '#5a6bb8' }));
  const bs = cs.filter((c, i) => i % 3 === 0).map(c => bal(S.sub, { x: c._x, y: c._y - 190, s: .22, label: '' })); const b = big(S, 'MORE THAN 1 IN 3', { x: 960, y: 200, size: 110, color: GOLD });
  return { cs, bs, b, k: at('third') };
}, (s, lt, t) => { s.cs.forEach((c, i) => c.tick(t + i, 0)); s.bs.forEach((b, i) => { b.inflate(E.outB(clamp((lt - s.k - i * .2) / .5))); b.tick(t + i); }); s.b.set(lt, s.k - .2); });

cut(N('thats why her instalment drops', 115.1), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const c = pcard(S.sub, { x: 960, y: 520, s: 1.15, top: 'HER INSTALMENT', amt: 'R6 485', col: BLUE }); const ar = big(S, '↓', { x: 1420, y: 520, size: 200, color: GREEN }); return { c, ar, k: at('drops') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); const q = clamp((lt - s.k + .2) / .6); s.c.amt.textContent = q > .5 ? 'R5 080' : 'R6 485'; s.ar.set(lt, s.k - .3); });

cut(N('each month shes only paying off part', 117.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = car(S.sub, { x: 960, y: 820, s: 1.4 }); const pz = sv('rect', { x: 960 - 448, y: 380, width: 0, height: 440, fill: TEAL, opacity: .35 }, S.sub.svg); const c1 = chip(S, 'ONLY PART OF THE CAR', 960, 200, '#fff', 58);
  return { c, pz, c1 };
}, (s, lt, t) => { s.c.tick(t, 0); s.pz.setAttribute('width', 560 * E.ioC(clamp(lt / 2))); s.c1.set(lt, .2); });

cut(N('but heres the part the smaller number hides', 120.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 60 }, (S, at, a) => {
  const c = pcard(S.sub, { x: 760, y: 540, s: 1.0, top: 'WITH BALLOON', amt: 'R5 080', col: RED }); const ln = L5.lens(S.sub, { x: 1180, y: 560, s: 1.6 }); const c1 = chip(S, 'WHAT IT HIDES', 1240, 220, GOLD, 56);
  return { c, ln, c1, k: at('hides') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); L5.pop(s.ln, lt, .3, { x: 1180 - Math.sin(lt * 1.5) * 120, bob: 4, sway: 3 }); s.c1.set(lt, s.k - .3); });

cut(N('the bank still charges interest', 122.6), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const tp = L5.tap(S.sub, { x: 960, y: 260, s: 1.1, drop: GOLD }); const b = bal(S.sub, { x: 960, y: 700, s: .9 }); const c = chip(S, 'INTEREST ON ALL OF IT', 960, 980, RED, 56); return { tp, b, c, k: at('whole amount') };
}, (s, lt, t) => { L5.pop(s.tp, lt, 0, { bob: 1 }); s.tp.tick(t, 4); s.b.inflate(1); s.b.tick(t); s.c.set(lt, s.k - .3); });

cut(N('including the 111000 rand you havent', 126.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const b = bal(S.sub, { x: 760, y: 440, s: 1.15, tag: 'UNTOUCHED' }); const cs = []; for (let i = 0; i < 5; i++) cs.push(L5.coin(S.sub, { x: 1300, y: 300, r: 42 })); const c = chip(S, 'STILL CHARGED INTEREST', 1360, 860, GOLD, 50);
  return { b, cs, c };
}, (s, lt, t) => { s.b.inflate(1); s.b.tick(t); s.cs.forEach((c, i) => { const q = ((lt * .7 + i * .2) % 1); L5.T(c, 1240 + i * 30, 300 + q * 460, q * 200, 1); c.setAttribute('opacity', 1 - q); }); s.c.set(lt, .5); });

cut(N('every single month for five years', 130.2), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 960, y: 520, n: 60, cols: 12, dx: 100, dy: 100, r: 30, col: GOLD }); const c = chip(S, '60 MONTHS OF INTEREST', 960, 920, GOLD, 56); return { mt, c };
}, (s, lt) => { s.mt.set(clamp(lt / 3.4)); s.mt.last(0); s.c.set(lt, .3); });

// =====================================================================================================
// CH2 COST (teal / purple): prime, the legal cap, the two totals, the balance chart, longer loans
// =====================================================================================================
cut(N('lets do the maths', 134.4), 'teal', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const k = L5.sheet ? L5.sheet(S.sub, { x: 960, y: 560, s: 1.0 }) : L5.doc(S.sub, { x: 960, y: 560, s: 1.2, title: 'THE MATHS' }); const b = big(S, 'LET’S DO THE MATHS', { x: 960, y: 170, size: 110, color: '#fff' });
  return { k, b };
}, (s, lt, t) => { L5.pop(s.k, lt, 0, { bob: 3 }); if (s.k.tick) s.k.tick(t); s.b.set(lt, .1); }, { in: 'zoom', chap: true });

cut(N('to keep it fair', 135.7), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 920, s: 1.0, col: TEAL }); const c1 = pcard(S.sub, { x: 0, y: 0, s: .4, top: 'A', amt: '10.75%', col: BLUE }); ss.left.appendChild(c1); L5.T(c1, 0, -90, 0, .4);
  const c2 = pcard(S.sub, { x: 0, y: 0, s: .4, top: 'B', amt: '10.75%', col: RED }); ss.right.appendChild(c2); L5.T(c2, 0, -90, 0, .4); const b = big(S, 'SAME RATE: PRIME', { x: 960, y: 220, size: 100, color: GOLD });
  return { ss, b, k: at('prime') };
}, (s, lt) => { s.ss.tilt(Math.sin(lt * 1.4) * .3 * (1 - clamp(lt / 3))); s.b.set(lt, s.k - .2); });

cut(N('the reserve banks repo rate', 138.4), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const l = logo(S, 'sarb', { x: 520, y: 440, from: 'left' }); const b = big(S, 'REPO 7.25%', { x: 1320, y: 360, size: 130, color: '#fff' });
  const r = rec(S, { x: 1300, y: 720, w: 900, source: 'SAnews', date: '19 Nov 2026', quote: 'Interest rate stays unchanged at 7.25%', hl: ['7.25%'] }); return { l, b, r, k: at('725') };
}, (s, lt) => { s.l.set(lt, 0); s.b.set(lt, s.k - .2); s.r.set(lt, s.k + .4); });

cut(N('and the prime rate is 35', 141.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const items = [{ label: 'REPO', v: 7.25, col: CYAN, k: 0, txt: '7.25%' }, { label: 'PRIME', v: 10.75, col: GOLD, k: at('1075') - .3, txt: '10.75%' }];
  const br = bars(S, items, { x: 520, y: 400, w: 1100, max: 12, gap: 200 }); const c = chip(S, '+3.5 POINTS', 1100, 260, '#fff', 54); return { br, c, k: at('35 percentage') };
}, (s, lt) => { s.br.set(lt); s.c.set(lt, s.k); });

cut(N('your own rate could be higher', 147.8), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const items = [{ label: 'PRIME', v: 10.75, col: GOLD, k: 0, txt: '10.75%' }, { label: 'LEGAL MAX', v: 24.25, col: RED, k: at('plus 17') - .2, txt: '24.25%' }];
  const br = bars(S, items, { x: 520, y: 330, w: 1100, max: 26, gap: 200 }); const r = rec(S, { x: 960, y: 850, w: 1300, source: 'National Credit Regulations, reg 42, Table A', date: 'read 15 Dec 2026', quote: 'Other credit agreements: RR + 17% per year', hl: ['RR + 17%'] });
  return { br, r, k: at('repo rate plus 17') };
}, (s, lt) => { s.br.set(lt); s.r.set(lt, s.k - .6, { hlAt: [s.k + .4] }); });

cut(N('option one no balloon', 157.3), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const c = car(S.sub, { x: 620, y: 940, s: .9, col: TEAL }); const pc = pcard(S.sub, { x: 1340, y: 480, s: 1.0, top: 'NO BALLOON', amt: 'R6 485', col: BLUE }); const c1 = chip(S, 'OPTION ONE', 620, 220, '#fff', 60); return { c, pc, c1, k: at('6485') };
}, (s, lt, t) => { s.c.tick(t, 0); L5.pop(s.pc, lt, s.k - .6, { bob: 3 }); s.c1.set(lt, 0); });

cut(N('for sixty months', 162.0), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 960, y: 500, n: 60, cols: 15, dx: 90, dy: 90, r: 28, col: TEAL }); const c = chip(S, '60 × R6 485', 960, 900, '#fff', 60); return { mt, c };
}, (s, lt) => { s.mt.set(clamp(lt / 1.8)); s.mt.last(0); s.c.set(lt, .2); });

cut(N('thats about 389100', 164.2), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const st = stack(S.sub, { x: 640, y: 940, n: 14, r: 72, col: TEAL }); const b = big(S, 'R389 100', { x: 1300, y: 380, size: 160, color: '#fff' }); const c = chip(S, 'IN TOTAL', 1300, 520, TEAL, 52);
  const b2 = big(S, 'R89 100 INTEREST', { x: 1300, y: 700, size: 90, color: GOLD }); cue(a + at('389100'), 'coin', .22); return { st, b, c, b2, k: at('389100'), k2: at('89100') };
}, (s, lt) => { s.st.show(clamp((lt - s.k + .3) / 1.2)); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .4); s.b2.set(lt, s.k2 - .2); });

cut(N('option two the balloon', 171.3), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const c = car(S.sub, { x: 620, y: 940, s: .9 }); const bl = bal(S.sub, { x: 640, y: 420, s: .55, label: '' }); const pc = pcard(S.sub, { x: 1340, y: 480, s: 1.0, top: 'WITH BALLOON', amt: 'R5 080', col: RED }); const c1 = chip(S, 'OPTION TWO', 620, 160, '#fff', 60);
  return { c, bl, pc, c1, k: at('5080') };
}, (s, lt, t) => { s.c.tick(t, 0); s.bl.inflate(1); s.bl.tick(t); L5.pop(s.pc, lt, s.k - .6, { bob: 3 }); s.c1.set(lt, 0); });

cut(N('for sixty months is about 304800', 175.4), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 760, y: 500, n: 60, cols: 12, dx: 84, dy: 90, r: 26, col: PINK }); const b = big(S, 'R304 800', { x: 1520, y: 420, size: 110, color: '#fff' }); const c = chip(S, '60 × R5 080', 1520, 560, PINK, 48);
  return { mt, b, c, k: at('304800') };
}, (s, lt) => { s.mt.set(clamp(lt / 2) * 59 / 60); s.mt.last(0); s.b.set(lt, s.k - .2); s.c.set(lt, .3); });

cut(N('then the 111000 rand at the end', 179.3), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 760, y: 500, n: 60, cols: 12, dx: 84, dy: 90, r: 26, col: PINK }); const bl = bal(S.sub, { x: 1520, y: 380, s: .9, tag: '+ R111 000' }); cue(a + at('111000'), 'pop', .25);
  return { mt, bl, k: at('111000') };
}, (s, lt, t) => { s.mt.set(59 / 60); s.mt.last(E.outB(clamp((lt - s.k) / .5))); s.bl.inflate(E.outB(clamp((lt - s.k + .2) / .7))); s.bl.tick(t); });

cut(N('altogether about 415800', 182.4), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const st = stack(S.sub, { x: 640, y: 960, n: 16, r: 72, col: PINK }); const b = big(S, 'R415 800', { x: 1300, y: 380, size: 160, color: '#fff' }); const c = chip(S, 'IN TOTAL', 1300, 520, PINK, 52);
  const b2 = big(S, 'R115 800 INTEREST', { x: 1300, y: 700, size: 90, color: GOLD }); cue(a + at('415800'), 'coin', .22); return { st, b, c, b2, k: at('415800'), k2: at('115800') };
}, (s, lt) => { s.st.show(clamp((lt - s.k + .3) / 1.2)); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .4); s.b2.set(lt, s.k2 - .2); });

cut(N('same car', 190.0), 'purple', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const c1 = car(S.sub, { x: 520, y: 940, s: .75, col: TEAL }); const c2 = car(S.sub, { x: 1400, y: 940, s: .75 }); const ws = ['SAME CAR', 'SAME RATE', 'SAME 5 YEARS'].map((w, i) => chip(S, w, 960, 220 + i * 130, ['#fff', GOLD, CYAN][i], 60));
  return { c1, c2, ws, ks: [0, at('same rate'), at('same five')] };
}, (s, lt, t) => { s.c1.tick(t, 0); s.c2.tick(t + 1, 0); s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); });

cut(N('but the balloon costs her about 26700', 193.0), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 940, s: 1.0, col: ORANGE }); const s1 = stack(S.sub, { x: 0, y: 0, n: 8, r: 50, col: TEAL }); ss.left.appendChild(s1); L5.T(s1, 0, -10, 0, 1); s1.show(1);
  const s2 = stack(S.sub, { x: 0, y: 0, n: 11, r: 50, col: PINK }); ss.right.appendChild(s2); L5.T(s2, 0, -10, 0, 1); s2.show(1); const b = big(S, '+R26 700', { x: 960, y: 220, size: 160, color: GOLD });
  cue(a + at('26700'), 'impact', .3); return { ss, b, k: at('26700') };
}, (s, lt) => { s.ss.tilt(.9 * E.outB(clamp((lt - s.k + .4) / 1))); s.b.set(lt, s.k - .2); }, { in: 'flash' });

cut(N('picture what she still owes', 198.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 50 }, (S, at, a) => {
  const ch = balanceChart(S, { x: 400, y: 900, w: 1200, h: 600 }); const c1 = chip(S, 'WHAT SHE STILL OWES', 960, 170, '#fff', 56); const c2 = chip(S, 'NO BALLOON', 1180, 760, TEAL, 44);
  return { ch, c1, c2, k: at('shrinks fast') };
}, (s, lt) => { s.ch.ca.draw(E.ioC(clamp((lt - .3) / 3))); s.ch.cb.draw(0); s.c1.set(lt, 0); s.c2.set(lt, s.k); });

cut(N('after three years shed owe', 202.8), 'navy', { ground: 'none', cam: { z0: 1.04, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const ch = balanceChart(S, { x: 400, y: 900, w: 1200, h: 600 }); const px = 400 + 1200 * 36 / 60; const dot = sv('circle', { cx: px, cy: 900 - 600 * 139495 / 300000, r: 0, fill: '#fff' }, S.sub.svg);
  const b = chip(S, 'YEAR 3: R139 500', px, 900 - 600 * 139495 / 300000 + 80, TEAL, 46); return { ch, dot, b, k: at('139500') };
}, (s, lt) => { s.ch.ca.draw(1); s.ch.cb.draw(0); s.dot.setAttribute('r', 22 * E.outB(clamp((lt - s.k + .3) / .4))); s.b.set(lt, s.k - .2); });

cut(N('with the balloon after three years', 207.5), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const ch = balanceChart(S, { x: 400, y: 900, w: 1200, h: 600 }); const px = 400 + 1200 * 36 / 60; const y1 = 900 - 600 * 198882 / 300000;
  const b = chip(S, 'YEAR 3: R198 900', px, y1 - 70, RED, 46); const b0 = chip(S, 'R139 500', px + 170, 900 - 600 * 139495 / 300000 + 40, TEAL, 36); return { ch, b, b0, k: at('198900') };
}, (s, lt) => { s.ch.ca.draw(1); s.ch.cb.draw(E.ioC(clamp(lt / 3))); s.b.set(lt, s.k - .2); s.b0.set(lt, 0); });

cut(N('a bigger debt for longer', 213.4), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ch = balanceChart(S, { x: 400, y: 900, w: 1200, h: 600 }); const tp = L5.tap(S.sub, { x: 1420, y: 220, s: .7, drop: GOLD }); const c = chip(S, 'MORE INTEREST, EVERY MONTH', 860, 170, GOLD, 52);
  return { ch, tp, c };
}, (s, lt, t) => { s.ch.ca.draw(1); s.ch.cb.draw(1); s.tp.tick(t, 6); L5.pop(s.tp, lt, 0, { bob: 1 }); s.c.set(lt, .2); });

cut(N('so the lower instalment isnt free', 217.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const pc = pcard(S.sub, { x: 960, y: 520, s: 1.1, top: 'WITH BALLOON', amt: 'R5 080', col: RED }); const st = L5.stamp(S.ui, 'NOT FREE', { x: 960, y: 560, size: 120, col: GOLD, rot: -8 }); cue(a + at('free'), 'stamp', .3);
  return { pc, st, k: at('free') };
}, (s, lt) => { L5.pop(s.pc, lt, 0, { bob: 3 }); s.st.set(lt, s.k); });

cut(N('lerato is renting money for longer', 219.6), 'purple', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = lerato(S.sub, { x: 640, y: 1000, s: 1.2 }); const h = L5.hourglass(S.sub, { x: 1320, y: 560, s: 1.0 }); const c = chip(S, 'RENTING MONEY FOR LONGER', 960, 180, '#fff', 56); return { f, h, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'hold', expr: 'neutral' }); L5.pop(s.h, lt, 0, { bob: 3 }); s.h.set(clamp(lt / 2.6)); s.h.tick(t); s.c.set(lt, .2); });

cut(N('and the bill for that is waiting', 222.0), 'night', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const rd = road(S.sub, { y: 960 }); const c = car(S.sub, { x: 520, y: 960, s: .7 }); const bl = bal(S.sub, { x: 1520, y: 520, s: .9, tag: 'MONTH 60' }); return { rd, c, bl };
}, (s, lt, t) => { s.rd.tick(t, 1); s.c.tick(t, 1); s.bl.inflate(1); s.bl.tick(t); });

cut(N('and a balloon isnt the only way', 224.6), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'dash', { x: 1320, y: 520, w: 560, h: 700, rot: 2 }); const d = dealer(S.sub, { x: 560, y: 1000, s: 1.25 }); const c = chip(S, 'ANOTHER WAY TO SHRINK IT', 560, 180, '#fff', 50);
  return { p, d, c };
}, (s, lt, t) => { s.p.set(lt, .1); s.d.set(t, { pose: 'point', talk: t }); s.c.set(lt, .3); });

cut(N('the other is a longer loan', 228.0), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 960, y: 540, n: 84, cols: 14, dx: 100, dy: 90, r: 28, col: TEAL }); const b = big(S, 'A LONGER LOAN', { x: 960, y: 140, size: 100, color: '#fff' }); return { mt, b };
}, (s, lt) => { s.mt.set(clamp(lt / 2)); s.mt.last(0); s.b.set(lt, .1); });

cut(N('topauto reports that the average car loan', 230.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 380, w: 1300, source: 'TopAuto (Lightstone Auto data)', date: '3 Jul 2026', quote: 'The average finance agreement now spans 72 months. 84- and 96-month plans are growing in popularity.', hl: ['72 months', '84- and 96-month'] });
  const k = cal(S.sub, { x: 960, y: 880, s: .55, top: 'AVERAGE', bigT: '72', sub: 'MONTHS', col: BLUE }); return { r, k, k1: at('72'), k2: at('84') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k1, s.k2] }); L5.pop(s.k, lt, s.k1, { bob: 3 }); });

cut(N('on its own example', 238.7), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const c = car(S.sub, { x: 700, y: 940, s: 1.0, col: CYAN }); const pt = L5.priceTag(S.sub, { x: 1360, y: 420, s: 1.2, text: 'R425K' }); const c1 = chip(S, 'R424 900 · 10.5%', 1360, 720, '#fff', 54);
  const c2 = chip(S, 'TOPAUTO’S EXAMPLE', 700, 200, GOLD, 50); return { c, pt, c1, c2, k: at('424900') };
}, (s, lt, t) => { s.c.tick(t, 0); L5.pop(s.pt, lt, s.k - .3, { bob: 4, sway: 3 }); if (s.pt.tick) s.pt.tick(t); s.c1.set(lt, s.k + .2); s.c2.set(lt, 0); });

cut(N('going from five years to six', 243.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const c1 = pcard(S.sub, { x: 1300, y: 520, s: .95, top: '6 YEARS', amt: '−R1 154', sub: 'A MONTH', col: TEAL }); const k6 = cal(S.sub, { x: 620, y: 560, s: .9, top: 'MONTHS', bigT: '60', sub: '5 → 6 YEARS', col: BLUE }); const c2 = pcard(S.sub, { x: 1300, y: 520, s: .95, top: 'BUT', amt: '+R26 500', sub: 'INTEREST', col: RED });
  return { c1, c2, k6, k1: at('1154'), k2: at('26500') };
}, (s, lt) => { L5.pop(s.c1, lt, .1, { bob: 3 }); L5.pop(s.k6, lt, .3, { bob: 3 }); s.k6.big.textContent = lt > 1.2 ? '72' : '60'; L5.pop(s.c2, lt, s.k2 - .5, { bob: 3, ph: 1 }); });

cut(N('same pattern', 254.1), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ss = seesaw(S.sub, { x: 960, y: 940, s: 1.0, col: LILAC }); const c1 = chip(S, 'SMALLER MONTHLY NUMBER', 560, 330, TEAL, 46); const c2 = chip(S, 'BIGGER TOTAL', 1360, 330, RED, 50);
  const s1 = L5.coin(S.sub, { x: 0, y: 0, r: 60 }); ss.left.appendChild(s1); L5.T(s1, 0, -40, 0, 1); const s2 = stack(S.sub, { x: 0, y: 0, n: 8, r: 60, col: PINK }); ss.right.appendChild(s2); L5.T(s2, 0, -10, 0, 1); s2.show(1);
  return { ss, c1, c2, k: at('bigger total') };
}, (s, lt) => { s.ss.tilt(.8 * E.outB(clamp((lt - 1) / 1))); s.c1.set(lt, .3); s.c2.set(lt, s.k - .2); });

// =====================================================================================================
// CH3 END (magenta): month sixty, three doors
// =====================================================================================================
cut(N('now lets jump forward', 257.6), 'magenta', { ground: 'hills', cam: { z0: 1.1, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const rd = road(S.sub, { y: 960 }); const c = car(S.sub, { x: 960, y: 960, s: .9 }); const b = big(S, 'FAST FORWARD', { x: 960, y: 220, size: 110, color: '#fff' }); cue(a + .1, 'swoosh_up', .3); return { rd, c, b };
}, (s, lt, t) => { s.rd.tick(t, 3); s.c.tick(t, 3); s.b.set(lt, .1); }, { in: 'whip', chap: true });

cut(N('its month sixty', 259.5), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const k = cal(S.sub, { x: 960, y: 560, s: 1.15, top: 'MONTH', bigT: '1', sub: 'FIVE YEARS LATER', col: RED }); return { k };
}, (s, lt) => { L5.pop(s.k, lt, 0, { bob: 3 }); s.k.big.textContent = String(Math.max(1, Math.min(60, Math.round(60 * E.ioC(clamp(lt / 1.2)))))); });

cut(N('the 111000 rand is due', 260.8), 'ember', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const bl = bal(S.sub, { x: 1300, y: 400, s: 1.3, tag: 'DUE NOW' }); const f = lerato(S.sub, { x: 600, y: 1000, s: 1.25 }); cue(a + at('due'), 'impact', .3); return { bl, f, k: at('due') };
}, (s, lt, t) => { s.bl.inflate(1); s.bl.tick(t); s.f.set(t, { pose: lt > s.k ? 'shock' : 'stand', expr: lt > s.k ? 'o' : 'neutral' }); }, { in: 'flash' });

cut(N('what can lerato do', 263.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const f = lerato(S.sub, { x: 320, y: 1010, s: 1.2 }); const ds = [1, 2, 3].map(i => door(S.sub, { x: 800 + (i - 1) * 380, y: 940, s: .7, label: String(i), col: [BLUE, ORANGE, RED][i - 1] })); const b = big(S, 'THREE DOORS', { x: 960, y: 140, size: 100, color: GOLD });
  return { f, ds, b, k: at('three doors') };
}, (s, lt, t) => { s.ds.forEach((d, i) => L5.pop(d, lt, i * .15, { bob: 2 })); s.f.set(t, { pose: 'think', expr: 'neutral' }); s.b.set(lt, Math.min(.3, s.k - .2)); });

cut(N('door one', 266.4), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const d = door(S.sub, { x: 560, y: 980, s: .8, label: '1', col: BLUE }); const b = big(S, 'PAY IT IN CASH', { x: 1320, y: 460, size: 110, color: '#fff' }); const ns = notes(S.sub, 1320, 700, 6, 200); cue(a + .3, 'pop', .2);
  return { d, b, ns, k: at('pay it') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 2 }); s.d.open(clamp((lt - .3) / .8)); s.b.set(lt, s.k - .3); fan(s.ns, lt, s.k, 1320, 720, 60); }, { in: 'zoom' });

cut(N('to have 111000 rand ready', 268.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 620, y: 920, s: 1.1 }); const bl = bal(S.sub, { x: 1320, y: 360, s: 1.0, tag: 'IN 5 YEARS' }); const c = chip(S, 'READY IN CASH', 620, 260, '#fff', 54); return { j, bl, c };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / 6)); s.bl.inflate(1); s.bl.tick(t); s.c.set(lt, .2); });

cut(N('but remember the balloon only saved her', 277.1), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const items = [{ label: 'NEEDED', v: 1850, col: GOLD, k: 0, txt: 'R1 850' }, { label: 'SAVED', v: 1405, col: TEAL, k: at('1405') - .4, txt: 'R1 405' }];
  const br = bars(S, items, { x: 520, y: 420, w: 1100, max: 2000, gap: 200 }); const c = chip(S, 'A MONTH', 960, 260, '#fff', 54); return { br, c };
}, (s, lt) => { s.br.set(lt); s.c.set(lt, .2); });

cut(N('even if she saved every cent', 281.7), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 940, s: 1.15 }); const b = big(S, 'R84 300', { x: 1300, y: 380, size: 160, color: '#fff' }); const c = chip(S, 'AFTER 60 MONTHS', 1300, 520, TEAL, 48); const bl = bal(S.sub, { x: 1300, y: 760, s: .45, label: 'R111 000' });
  return { j, b, c, bl, k: at('84300') };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.76 * clamp(lt / 3)); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); s.bl.inflate(1); s.bl.tick(t); });

cut(N('still short', 287.7), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 960, y: 940, s: 1.2 }); const st = L5.stamp(S.ui, 'R26 700 SHORT', { x: 960, y: 300, size: 110, col: RED, rot: -6 }); cue(a + .2, 'stamp', .3); return { j, st };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.76); s.st.set(lt, .2); });

cut(N('door two', 289.1), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const d = door(S.sub, { x: 560, y: 980, s: .8, label: '2', col: ORANGE }); const b = big(S, 'SELL OR TRADE IN', { x: 1320, y: 360, size: 100, color: '#fff' }); const k = L5.keys(S.sub, { x: 1320, y: 620, s: 1.2 });
  return { d, b, k, k1: at('sell') };
}, (s, lt, t) => { L5.pop(s.d, lt, 0, { bob: 2 }); s.d.open(clamp((lt - .3) / .8)); s.b.set(lt, s.k1 - .2); L5.pop(s.k, lt, s.k1, { bob: 4 }); s.k.tick(t); }, { in: 'zoom' });

cut(N('but by then what is the car worth', 292.4), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'door', { x: 1280, y: 520, w: 820, h: 540, rot: -2 }); const c = car(S.sub, { x: 500, y: 940, s: .7 }); const pt = L5.priceTag(S.sub, { x: 520, y: 380, s: 1.1, text: 'R?' }); return { p, c, pt };
}, (s, lt, t) => { s.p.set(lt, .1); s.c.tick(t, 0); L5.pop(s.pt, lt, .3, { bob: 5, sway: 4 }); if (s.pt.tick) s.pt.tick(t); });

cut(N('pricing firm getworth says', 294.9), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 400, w: 1400, source: 'Mark Ridgway, getWorth, in TimesLIVE', date: '12 Aug 2024', quote: 'a new car loses about … 15% to 20% after one year and 30% to 40% after five years.', hl: ['30% to 40% after five years'] });
  const c = car(S.sub, { x: 960, y: 960, s: .6 }); return { r, c, k: at('30') };
}, (s, lt, t) => { s.r.set(lt, 0, { hlAt: [s.k] }); s.c.tick(t, 0); s.c.setAttribute('opacity', 1 - .45 * clamp((lt - s.k) / 2)); });

cut(N('so leratos car might be worth 180000', 302.6), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const items = [{ label: 'NEW', v: 300, col: CYAN, k: 0, txt: 'R300 000' }, { label: 'AT 5 YEARS', v: 195, col: ORANGE, k: at('180000') - .4, txt: 'R180 000–R210 000' }, { label: 'BALLOON', v: 111, col: RED, k: at('180000') + 1.5, txt: 'R111 000' }];
  const br = bars(S, items, { x: 560, y: 300, w: 1000, max: 340, gap: 190, size: 50 }); return { br };
}, (s, lt) => { s.br.set(lt); });

cut(N('shed pay off the balloon but', 308.6), 'sunset', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = lerato(S.sub, { x: 620, y: 1000, s: 1.2 }); const j = L5.jar(S.sub, { x: 1320, y: 900, s: .9 }); const c = chip(S, 'LESS FOR HER NEXT CAR', 1320, 260, '#fff', 54); return { f, j, c, k: at('far less') };
}, (s, lt, t) => { s.f.set(t, { pose: 'sad', expr: 'worried' }); L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.6 - .4 * clamp((lt - s.k) / 1.2)); s.c.set(lt, s.k - .3); });

cut(N('and if she bought something that loses value faster', 313.1), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const c = car(S.sub, { x: 960, y: 900, s: 1.2, col: '#8a8fb8' }); const j = L5.jar(S.sub, { x: 1520, y: 900, s: .7 }); const b = big(S, 'NOTHING LEFT', { x: 960, y: 220, size: 120, color: RED }); return { c, j, b, k: at('nothing') };
}, (s, lt, t) => { s.c.tick(t, 0); s.c.setAttribute('opacity', 1 - .5 * clamp(lt / 3)); L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.3 * (1 - clamp((lt - s.k) / .8))); s.b.set(lt, s.k - .2); });

cut(N('door three', 317.9), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const d = door(S.sub, { x: 560, y: 980, s: .8, label: '3', col: RED }); const b = big(S, 'REFINANCE', { x: 1320, y: 420, size: 140, color: '#fff' }); const dc = agree(S.sub, { x: 1320, y: 760, s: .55, title: 'NEW LOAN', amt: 'R111 000', col: RED });
  return { d, b, dc, k: at('refinance') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { bob: 2 }); s.d.open(clamp((lt - .3) / .8)); s.b.set(lt, s.k - .2); L5.pop(s.dc, lt, s.k + .4, { bob: 3 }); }, { in: 'zoom' });

cut(N('she borrows the 111000 rand again', 320.3), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const bl = bal(S.sub, { x: 700, y: 420, s: 1.0 }); const dc = agree(S.sub, { x: 1320, y: 540, s: 1.0, title: 'NEW LOAN', amt: 'R111 000', col: RED }); const l = L5.link(S.sub, 820, 600, 1120, 540, { col: GOLD, bend: -80 });
  return { bl, dc, l };
}, (s, lt, t) => { s.bl.inflate(1 - .7 * clamp((lt - 1) / 1.5)); s.bl.tick(t); L5.pop(s.dc, lt, .6, { bob: 3 }); s.l.set(t, clamp((lt - .3) / .8)); });

cut(N('over three more years at 1075', 324.5), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 700, y: 540, n: 36, cols: 6, dx: 100, dy: 100, r: 32, col: PINK }); const b = big(S, 'R3 620', { x: 1400, y: 440, size: 170, color: GOLD }); const c = chip(S, 'A MONTH · 3 MORE YEARS', 1400, 600, '#fff', 48);
  return { mt, b, c, k: at('3620') };
}, (s, lt) => { s.mt.set(clamp(lt / 3)); s.mt.last(0); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('add it all up', 331.0), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const st = stack(S.sub, { x: 620, y: 960, n: 14, r: 72, col: RED }); const b = big(S, '+R46 000', { x: 1320, y: 400, size: 170, color: GOLD }); const c = chip(S, 'MORE THAN NO BALLOON', 1320, 560, '#fff', 50); const c0 = chip(S, 'BALLOON + REFINANCE, ADDED UP', 1320, 760, GOLD, 50); const bl = bal(S.sub, { x: 1000, y: 330, s: .55, label: '' });
  cue(a + at('46000'), 'impact', .3); return { st, b, c, c0, bl, k: at('46000') };
}, (s, lt, t) => { s.c0.set(lt, .1); s.bl.inflate(1); s.bl.tick(t); L5.T(s.bl, 1000, 330, 0, lt > s.k - .3 ? .001 : .55); s.st.show(clamp(lt / 2.4)); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); }, { in: 'flash' });

cut(N('and shes still paying for a car thats eight years old', 337.8), 'night', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const c = car(S.sub, { x: 900, y: 960, s: 1.1, col: '#9a7a6a' }); const k = cal(S.sub, { x: 1500, y: 460, s: .6, top: 'CAR AGE', bigT: '8', sub: 'YEARS', col: ORANGE }); return { c, k };
}, (s, lt, t) => { s.c.tick(t, .3); L5.pop(s.k, lt, .4, { bob: 3 }); });

cut(N('ernest north of naked insurance', 341.3), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const ch = chair(S.sub, { x: 600, y: 900, s: 1.0, name: 'ERNEST NORTH' }); const l = logo(S, 'naked', { x: 1360, y: 420, from: 'right', caption: 'TO EWN · 23 JULY 2026' }); return { ch, l, k: at('naked') };
}, (s, lt, t) => { L5.pop(s.ch, lt, 0, { bob: 2 }); if (s.ch.tick) s.ch.tick(t); s.l.set(lt, s.k - .3); });

cut(N('youre borrowing against something', 345.4), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 500, w: 1440, source: 'Ernest North, Naked Insurance, to EWN', date: '23 Jul 2026', quote: 'You’re borrowing against something that is losing value, and by the end of it you’re effectively just renting a car.', hl: ['losing value', 'just renting a car'] });
  return { r, k1: at('losing'), k2: at('renting') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k1, s.k2] }); });

// =====================================================================================================
// CH4 RISK (ember): mid-loan negative equity, insurance gap, rate rises
// =====================================================================================================
cut(N('theres one more risk', 350.9), 'ember', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const w = L5.warn(S.sub, { x: 960, y: 500, s: 1.4, col: YEL, label: '!' }); const b = big(S, 'ONE MORE RISK', { x: 960, y: 860, size: 110, color: '#fff' }); return { w, b };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 4, sway: 2 }); s.b.set(lt, .2); }, { in: 'whip', chap: true });

cut(N('its in the middle of the loan', 357.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 960, y: 460, n: 60, cols: 12, dx: 100, dy: 90, r: 28, col: '#ff8a6a' }); const c = chip(S, 'THE MIDDLE, NOT THE END', 960, 900, YEL, 56); return { mt, c };
}, (s, lt) => { s.mt.set(.4 + .1 * Math.sin(lt * 2)); s.mt.last(0); s.c.set(lt, .3); });

cut(N('cars lose value fastest in the first year', 360.4), 'sunset', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'fhoek', { x: 1300, y: 460, w: 820, h: 540, rot: 2 }); const c = car(S.sub, { x: 560, y: 960, s: .85 }); const b = big(S, '−15% TO −20%', { x: 1300, y: 860, size: 100, color: GOLD }); const ch = chip(S, 'FIRST YEAR · getWorth', 560, 220, '#fff', 46);
  return { p, c, b, ch, k: at('15') };
}, (s, lt, t) => { s.p.set(lt, .1); s.c.tick(t, .5); s.b.set(lt, s.k - .2); s.ch.set(lt, s.k + .3); });

cut(N('so after one year', 367.0), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const c = car(S.sub, { x: 620, y: 940, s: .9 }); const pt = L5.priceTag(S.sub, { x: 640, y: 380, s: 1.1, text: 'R300K' }); const b = big(S, 'WORTH ~R240 000–R255 000', { x: 1300, y: 600, size: 74, color: '#fff' });
  const k = cal(S.sub, { x: 1320, y: 300, s: .45, top: 'AFTER', bigT: '1', sub: 'YEAR', col: ORANGE }); return { c, pt, b, k, kk: at('240000') };
}, (s, lt, t) => { s.c.tick(t, 0); L5.pop(s.pt, lt, 0, { bob: 4, sway: 3 }); if (s.pt.tick) s.pt.tick(t); L5.pop(s.k, lt, .2, { bob: 2 }); s.b.set(lt, s.kk - .3); });

cut(N('but with the balloon she still owes about 269800', 376.0), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const items = [{ label: 'CAR WORTH', v: 247, col: CYAN, k: 0, txt: '~R240 000–R255 000' }, { label: 'SHE OWES', v: 270, col: RED, k: at('269800') - .4, txt: 'R269 800' }];
  const br = bars(S, items, { x: 560, y: 380, w: 1000, max: 320, gap: 200, size: 50 }); const c = chip(S, 'OWES MORE THAN IT’S WORTH', 960, 820, YEL, 52); return { br, c, k: at('269800') };
}, (s, lt) => { s.br.set(lt); s.c.set(lt, s.k + 1); });

cut(N('now imagine the car is stolen', 381.6), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 70 }, (S, at, a) => {
  const c = car(S.sub, { x: 960, y: 940, s: 1.1 }); const w = L5.warn(S.sub, { x: 1500, y: 380, s: .7, col: RED, label: '!' }); const b = big(S, 'STOLEN OR WRITTEN OFF', { x: 820, y: 220, size: 90, color: '#fff' });
  cue(a + at('stolen'), 'thud', .25); return { c, w, b, k: at('stolen') };
}, (s, lt, t) => { s.c.tick(t, 0); const q = clamp((lt - s.k - .5) / 1.2); L5.T(s.c, 960 + q * 1400, 940, q * 4, 1.1); L5.pop(s.w, lt, s.k, { bob: 4 }); s.b.set(lt, s.k - .1); }, { in: 'flash' });

cut(N('insurers pay out the cars insured value', 385.6), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 420, w: 1360, source: 'iWYZE insurance guide', date: '24 Jun 2026', quote: 'Car insurance pay-outs are based on the insured value of the vehicle.', hl: ['insured value'] }); const cd = claimDoc(S.sub, { x: 960, y: 880, s: .6 });
  return { r, cd, k: at('insured') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k] }); L5.pop(s.cd, lt, .3, { bob: 3 }); });

cut(N('if that payout is lower', 390.0), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const items = [{ label: 'PAYOUT', v: 247, col: CYAN, k: 0, txt: 'insured value' }, { label: 'STILL OWED', v: 270, col: RED, k: .5, txt: 'R269 800' }];
  const br = bars(S, items, { x: 560, y: 360, w: 1000, max: 320, gap: 200, size: 48 }); const gp = sv('rect', { x: 560 + 1000 * 247 / 320, y: 330, width: 0, height: 420, fill: YEL, opacity: .4 }, S.sub.svg);
  const c = chip(S, 'THE GAP CAN BE YOURS', 960, 900, YEL, 56); return { br, gp, c, k: at('difference') };
}, (s, lt) => { s.br.set(lt); s.gp.setAttribute('width', 1000 * 23 / 320 * E.ioC(clamp((lt - s.k + .2) / .6))); s.c.set(lt, s.k); });

cut(N('for a car you no longer have', 394.0), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const f = lerato(S.sub, { x: 760, y: 1000, s: 1.3 }); const sh = L5.groundShadow(S.sub.svg, S.sub.defs, 1320, 960, 300, 30, .3); const dc = agree(S.sub, { x: 1320, y: 560, s: .7, title: 'STILL OWED', amt: 'R?', col: RED });
  const c = chip(S, 'NO CAR. STILL A BILL.', 960, 180, RED, 56); return { f, dc, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'sad', expr: 'worried' }); L5.pop(s.dc, lt, .2, { bob: 4, sway: 1 }); s.c.set(lt, .4); });

cut(N('and if her loans rate is linked to prime', 396.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const g = L5.gauge(S.sub, { x: 760, y: 700, s: .8, max: 100, bands: [[0, 40, GREEN], [40, 70, YEL], [70, 100, RED]] }); const b = big(S, 'RATES UP', { x: 1400, y: 360, size: 120, color: '#fff' }); const c = chip(S, 'PRIME-LINKED LOAN', 760, 220, GOLD, 50);
  return { g, b, c, k: at('rates go up') };
}, (s, lt, t) => { s.g.set(30 + 50 * E.ioC(clamp((lt - s.k + .3) / 1)), false); s.g.tick(t); s.b.set(lt, s.k - .2); s.c.set(lt, .2); });

cut(N('her instalment goes up too', 401.5), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pc = pcard(S.sub, { x: 700, y: 520, s: 1.0, top: 'HER INSTALMENT', amt: 'R5 080', col: RED }); const ar = big(S, '↑', { x: 1160, y: 500, size: 220, color: RED }); const bl = bal(S.sub, { x: 1500, y: 420, s: .7, tag: 'UNTOUCHED' });
  return { pc, ar, bl, k: at('untouched') };
}, (s, lt, t) => { L5.pop(s.pc, lt, 0, { bob: 3 }); s.ar.set(lt, .2); s.bl.inflate(.7 + .3 * E.outB(clamp((lt - s.k + .3) / .6))); s.bl.tick(t); });

// =====================================================================================================
// CH5 WHEN (night): when it can make sense
// =====================================================================================================
cut(N('so is a balloon always a bad idea', 408.1), 'night', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const bl = bal(S.sub, { x: 640, y: 400, s: 1.0, label: '?', col: LILAC }); const b = big(S, 'ALWAYS BAD?', { x: 1300, y: 540, size: 130, color: '#fff' }); return { bl, b };
}, (s, lt, t) => { s.bl.inflate(1); s.bl.tick(t); s.b.set(lt, .2); }, { in: 'iris', chap: true });

cut(N('no', 410.9), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 90 }, (S, at, a) => {
  const bl = bal(S.sub, { x: 960, y: 420, s: 1.0, label: 'NO', col: GREEN }); return { bl };
}, (s, lt, t) => { s.bl.inflate(1); s.bl.tick(t); });

cut(N('wesbank says balloon payments are designed', 411.7), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const n = nameCard(S, 'WesBank', { x: 960, y: 210, size: 80 }); const r = rec(S, { x: 960, y: 640, w: 1400, source: 'Lebogang Gaoaketse, WesBank, in IOL', date: '18 Sep 2025', quote: 'They are designed to make monthly vehicle repayments more affordable.', hl: ['more affordable'] });
  return { n, r, k: at('affordable') };
}, (s, lt) => { s.n.set(lt, 0); s.r.set(lt, .3, { hlAt: [s.k] }); });

cut(N('ernest north told e w n when', 416.9), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 80 }, (S, at, a) => {
  const ch = chair(S.sub, { x: 700, y: 900, s: 1.0, name: 'ERNEST NORTH' }); const l = logo(S, 'naked', { x: 1360, y: 420, from: 'right' }); const c = chip(S, 'WHEN IT CAN WORK', 1360, 700, GREEN, 54);
  return { ch, l, c };
}, (s, lt, t) => { L5.pop(s.ch, lt, 0, { bob: 2 }); if (s.ch.tick) s.ch.tick(t); s.l.set(lt, .1); s.c.set(lt, .6); });

cut(N('if the car keeps its value really well', 420.5), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'chap', { x: 1380, y: 500, w: 520, h: 700, rot: 2 }); const c = car(S.sub, { x: 600, y: 940, s: .9, col: TEAL }); const sh = L5.shield(S.sub, { x: 600, y: 420, s: .55, col: GREEN, label: 'VALUE', fs: 70 });
  const ch = chip(S, 'TRADE-IN COVERS THE BALLOON', 600, 160, '#fff', 44); return { p, c, sh, ch, k: at('tradein') };
}, (s, lt, t) => { s.p.set(lt, .1); s.c.tick(t, .4); L5.pop(s.sh, lt, .3, { bob: 4 }); s.ch.set(lt, s.k - .2); });

cut(N('or if you know your finances will improve', 425.1), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const f = lerato(S.sub, { x: 620, y: 1000, s: 1.2 }); const ch = L5.chart(S.sub, [2, 2.4, 2.6, 3.4, 4.2, 5], { x: 1000, y: 820, w: 760, h: 460, col: GREEN, max: 5.5 }); const c = chip(S, 'INCOME RISING', 1380, 260, GREEN, 50);
  return { f, ch, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'smile' }); s.ch.draw(E.ioC(clamp(lt / 2.4))); s.c.set(lt, .8); });

cut(N('the danger is using a balloon to afford', 429.4), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const c = car(S.sub, { x: 1240, y: 940, s: 1.15, col: '#c04ae0' }); const f = lerato(S.sub, { x: 500, y: 1000, s: 1.1 }); const b = big(S, 'THE DANGER', { x: 960, y: 200, size: 110, color: RED });
  const pt = L5.priceTag(S.sub, { x: 1500, y: 480, s: 1.0, text: 'R500K' }); return { c, f, b, pt };
}, (s, lt, t) => { s.c.tick(t, 0); s.f.set(t, { pose: 'point', expr: 'neutral' }); s.b.set(lt, .1); L5.pop(s.pt, lt, .5, { bob: 4, sway: 3 }); if (s.pt.tick) s.pt.tick(t); });

cut(N('as ernest north told', 433.9), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 480, w: 1440, source: 'Ernest North, Naked Insurance, to EWN', date: '23 Jul 2026', quote: 'People are driving cars that are slightly too expensive.', hl: ['slightly too expensive'] });
  const cs = [0, 1, 2].map(i => car(S.sub, { x: 560 + i * 400, y: 990, s: .4, col: [PINK, '#c04ae0', CYAN][i] })); return { r, cs, k: at('slightly') };
}, (s, lt, t) => { s.r.set(lt, 0, { hlAt: [s.k] }); s.cs.forEach((c, i) => c.tick(t + i, .5)); });

// =====================================================================================================
// CH6 FOR YOU (mint): five checks, recap, end
// =====================================================================================================
cut(N('what does this mean for you', 440.4), 'mint', { ground: 'city', cam: { z0: 1.1, z1: 1.0 } }, (S, at, a) => {
  const f = lerato(S.sub, { x: 960, y: 1000, s: 1.35 }); const b = big(S, 'WHAT THIS MEANS FOR YOU', { x: 960, y: 200, size: 100, color: '#fff' }); return { f, b };
}, (s, lt, t) => { s.f.set(t, { pose: 'present', expr: 'smile' }); s.b.set(lt, .1); }, { in: 'iris', chap: true });

cut(N('here are five checks', 442.3), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const cl = L5.doc(S.sub, { x: 960, y: 560, s: 1.2, title: '5 CHECKS', accentC: '#2fb36a', lines: 6 }); const b = big(S, 'BEFORE YOU SIGN', { x: 960, y: 150, size: 90, color: GOLD }); return { cl, b };
}, (s, lt) => { L5.pop(s.cl, lt, 0, { bob: 3 }); s.b.set(lt, .3); });

cut(N('one', 445.0), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c1 = pcard(S.sub, { x: 520, y: 560, s: .8, top: 'A MONTH?', amt: 'R5 080', col: '#8a8fb8' }); const c2 = pcard(S.sub, { x: 1340, y: 560, s: .95, top: 'IN TOTAL?', amt: 'R415 800', sub: 'WITH BALLOON', col: '#2fb36a' }); c2.amt.setAttribute('font-size', 120);
  const b = big(S, '1. ASK FOR THE TOTAL', { x: 960, y: 150, size: 100, color: '#fff' }); return { c1, c2, b, k: at('in total') };
}, (s, lt) => { L5.pop(s.c1, lt, .2, { bob: 3 }); L5.pop(s.c2, lt, 1.0, { bob: 3, ph: 1 }); s.b.set(lt, 0); });

cut(N('with and without the balloon', 452.3), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const items = [{ label: 'WITHOUT', v: 389, col: TEAL, k: 0, txt: 'R389 100' }, { label: 'WITH', v: 416, col: RED, k: .4, txt: 'R415 800' }]; const br = bars(S, items, { x: 560, y: 400, w: 1000, max: 460, gap: 200 });
  const c = chip(S, 'BOTH WAYS', 960, 240, GOLD, 56); return { br, c };
}, (s, lt) => { s.br.set(lt); s.c.set(lt, .1); });

cut(N('two', 454.7), 'mint', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const c = car(S.sub, { x: 1240, y: 940, s: 1.0, col: '#c04ae0' }); const f = lerato(S.sub, { x: 520, y: 1000, s: 1.1 }); const b = big(S, '2. ONLY AFFORDABLE<br>WITH A BALLOON?', { x: 960, y: 220, size: 86, color: '#fff' }); b.style.whiteSpace = 'normal'; b.style.lineHeight = '1.05';
  const st = L5.stamp(S.ui, 'TOO EXPENSIVE', { x: 1240, y: 620, size: 76, col: RED, rot: -6 }); cue(a + at('too expensive'), 'stamp', .25); return { c, f, b, st, k: at('too expensive') };
}, (s, lt, t) => { s.c.tick(t, 0); s.f.set(t, { pose: 'think', expr: 'neutral' }); s.b.set(lt, 0); s.st.set(lt, s.k); });

cut(N('look at a cheaper one', 460.4), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const c1 = car(S.sub, { x: 1500, y: 960, s: .7, col: '#c04ae0' }); const c2 = car(S.sub, { x: 700, y: 960, s: .85, col: TEAL }); const f = lerato(S.sub, { x: 280, y: 1000, s: 1.0 }); const c = chip(S, 'A CHEAPER CAR', 700, 300, GREEN, 56);
  return { c1, c2, f, c };
}, (s, lt, t) => { s.c1.tick(t, 0); s.c1.setAttribute('opacity', 1 - .5 * clamp(lt / 1)); s.c2.tick(t, 0); L5.pop(s.c2, lt, .1, { bob: 2 }); s.f.set(t, { pose: 'point', expr: 'smile' }); s.c.set(lt, .3); });

cut(N('three', 461.7), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const items = [{ label: 'CAR LIKELY WORTH', v: 195, col: CYAN, k: .6, txt: 'R180 000+' }, { label: 'BALLOON', v: 111, col: RED, k: 1.4, txt: 'R111 000' }]; const br = bars(S, items, { x: 640, y: 420, w: 960, max: 240, gap: 200 });
  const b = big(S, '3. BALLOON < CAR’S VALUE', { x: 960, y: 180, size: 96, color: '#fff' }); return { br, b };
}, (s, lt) => { s.br.set(lt); s.b.set(lt, 0); });

cut(N('then selling it can still cover', 466.5), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const k = L5.keys(S.sub, { x: 640, y: 500, s: 1.4 }); const sh = L5.shield(S.sub, { x: 1320, y: 520, s: .8, col: GREEN, label: 'COVERED', fs: 64 }); return { k, sh };
}, (s, lt, t) => { L5.pop(s.k, lt, 0, { bob: 4 }); s.k.tick(t); L5.pop(s.sh, lt, .5, { bob: 4 }); });

cut(N('four', 469.0), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 920, s: 1.1 }); const b = big(S, '4. SAVE FROM MONTH ONE', { x: 960, y: 170, size: 96, color: '#fff' }); const ph = L5.phone(S.sub, { x: 1340, y: 600, s: .8, w: 330, h: 600, screen: (g, d, w, h) => {
    sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#0f3d2e' }, g); L5.txt(g, 'BALLOON FUND', { x: w / 2, y: 120, 'font-size': 40, fill: '#fff' }); const v = L5.txt(g, 'R0', { x: w / 2, y: 300, 'font-size': 84, fill: '#ffd84a' }); L5.txt(g, 'SEPARATE ACCOUNT', { x: w / 2, y: 420, 'font-size': 28, fill: '#9ff0c8' });
    return t => { v.textContent = 'R' + Math.round((t % 4) / 4 * 18500).toLocaleString('en-ZA').replace(/,/g, ' '); }; } });
  return { j, b, ph };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / 5)); s.b.set(lt, 0); L5.pop(s.ph, lt, .4, { bob: 4 }); s.ph.tick(t); });

cut(N('on leratos car thats 1850', 474.6), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 760, y: 520, n: 60, cols: 12, dx: 84, dy: 90, r: 26, col: GOLD }); const b = big(S, 'R1 850', { x: 1540, y: 460, size: 130, color: GOLD }); const c = chip(S, 'A MONTH', 1540, 600, '#fff', 50);
  const bl = bal(S.sub, { x: 1540, y: 820, s: .35, label: '' }); return { mt, b, c, bl, k: at('1850') };
}, (s, lt, t) => { s.mt.set(clamp(lt / 3.6)); s.mt.last(0); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); s.bl.inflate(clamp(lt / 3.6)); s.bl.tick(t); });

cut(N('five', 478.8), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const k = cal(S.sub, { x: 620, y: 560, s: 1.0, top: 'MONTH', bigT: '54', sub: '6 MONTHS TO GO', col: '#2fb36a' }); const ds = [1, 2, 3].map(i => door(S.sub, { x: 1120 + (i - 1) * 280, y: 920, s: .42, label: String(i), col: [BLUE, ORANGE, RED][i - 1] }));
  const b = big(S, '5. PICK YOUR DOOR EARLY', { x: 1000, y: 150, size: 90, color: '#fff' }); return { k, ds, b, kd: at('door') };
}, (s, lt) => { L5.pop(s.k, lt, 0, { bob: 3 }); s.ds.forEach((d, i) => { L5.pop(d, lt, .3 + i * .1, { bob: 2 }); d.open(i === 1 ? clamp((lt - s.kd) / .8) : 0); }); s.b.set(lt, 0); });

cut(N('dont let the bill surprise you', 482.8), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const f = lerato(S.sub, { x: 700, y: 1000, s: 1.25 }); const bl = bal(S.sub, { x: 1340, y: 420, s: .9, tag: 'PLANNED', col: GREEN }); return { f, bl };
}, (s, lt, t) => { s.f.set(t, { pose: 'hips', expr: 'smile' }); s.bl.inflate(1); s.bl.tick(t); });

cut(N('and remember the rate you get', 484.6), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const g = L5.gauge(S.sub, { x: 700, y: 720, s: .8 }); const r = L5.report(S.sub, { x: 1360, y: 560, s: .8, name: 'LERATO' }); const c = chip(S, 'YOUR RATE ← YOUR CREDIT RECORD', 960, 170, GOLD, 50); return { g, r, c };
}, (s, lt, t) => { s.g.set(560 + 120 * E.ioC(clamp(lt / 2)), false); s.g.tick(t); L5.pop(s.r, lt, .2, { bob: 3 }); s.c.set(lt, .2); });

cut(N('our credit score guide', 488.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const ph = L5.phone(S.sub, { x: 960, y: 560, s: 1.0, w: 330, h: 600, screen: (g, d, w, h) => { sv('rect', { x: 20, y: 120, width: w - 40, height: 300, rx: 24, fill: '#8affea' }, g); L5.txt(g, 'CREDIT SCORE', { x: w / 2, y: 260, 'font-size': 44, fill: '#1b1533' }); L5.txt(g, 'GUIDE', { x: w / 2, y: 320, 'font-size': 40, fill: '#1b1533' }); L5.txt(g, 'CHECK IT FREE', { x: w / 2, y: 500, 'font-size': 34, fill: '#1b1533' }); return null; } });
  const c = chip(S, 'WATCH NEXT', 960, 150, GOLD, 56); return { ph, c };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 4 }); s.c.set(lt, .2); });

cut(N('so lets recap', 491.8), 'purple', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const pc = pcard(S.sub, { x: 640, y: 560, s: .9, top: 'INSTALMENT', amt: 'LOWER', col: TEAL }); const pt = L5.priceTag(S.sub, { x: 1320, y: 500, s: 1.3, text: 'SAME' }); const b = big(S, 'RECAP', { x: 960, y: 140, size: 100, color: GOLD });
  const c = chip(S, 'THE PRICE ISN’T', 1320, 840, '#fff', 50); return { pc, pt, b, c, k: at('doesnt lower the price') };
}, (s, lt, t) => { L5.pop(s.pc, lt, .2, { bob: 3 }); L5.pop(s.pt, lt, s.k - .4, { bob: 4, sway: 3 }); if (s.pt.tick) s.pt.tick(t); s.b.set(lt, 0); s.c.set(lt, s.k); }, { chap: true });

cut(N('it moves part of it to the end', 497.2), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 70 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 760, y: 520, n: 60, cols: 12, dx: 84, dy: 90, r: 26, col: PINK }); const tp = L5.tap(S.sub, { x: 1500, y: 300, s: .7, drop: GOLD }); const bl = bal(S.sub, { x: 1500, y: 760, s: .55 });
  return { mt, tp, bl };
}, (s, lt, t) => { s.mt.set(59 / 60); s.mt.last(E.outB(clamp(lt / .8))); s.tp.tick(t, 5); L5.pop(s.tp, lt, 0, { bob: 1 }); s.bl.inflate(1); s.bl.tick(t); });

cut(N('on leratos car thats 26700', 501.4), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const c = car(S.sub, { x: 560, y: 940, s: .9 }); const b1 = big(S, '+R26 700', { x: 1320, y: 300, size: 130, color: GOLD }); const bl = bal(S.sub, { x: 1320, y: 640, s: .75, tag: 'MONTH 60' });
  return { c, b1, bl, k: at('26700') };
}, (s, lt, t) => { s.c.tick(t, 0); s.b1.set(lt, s.k - .2); s.bl.inflate(1); s.bl.tick(t); });

cut(N('plan for that bill on day one', 509.0), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const p = photo(S, 'karoo', { x: 1380, y: 440, w: 760, h: 500, rot: 2 }); const rd = road(S.sub, { y: 970 }); const c = car(S.sub, { x: 560, y: 970, s: .75, col: TEAL }); const ch = chip(S, 'PLAN IT ON DAY ONE', 560, 220, GOLD, 56);
  return { p, rd, c, ch, k: at('or choose') };
}, (s, lt, t) => { s.p.set(lt, .1); s.rd.tick(t, 1); s.c.tick(t, 1); s.ch.set(lt, .2); });

cut(N('if this helped subscribe', 513.6), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 420, r: 170, label: '0' }); const b = big(S, 'SUBSCRIBE TO MONEY FROM ZERO', { x: 960, y: 780, size: 100, color: '#fff' }); cue(a + .3, 'pop', .25); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 420 + Math.sin(lt * 2) * 10, 0, 1, .6 + .4 * Math.cos(lt * 2.5)); s.b.set(lt, .1); });

cut(N('new shorts every day', 516.4), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 560, s: 1.1, w: 330, h: 600, screen: (g, d, w, h) => { for (let i = 0; i < 3; i++) { sv('rect', { x: 24, y: 40 + i * 185, width: w - 48, height: 165, rx: 22, fill: ['#ffd84a', '#8affea', '#ff8fc5'][i] }, g); L5.txt(g, ['R111 000 BILL', 'TOTAL COST', '5 CHECKS'][i], { x: w / 2, y: 140 + i * 185, 'font-size': 40, fill: '#1b1533' }); } return null; } });
  const b1 = big(S, 'SHORTS EVERY DAY', { x: 1360, y: 420, size: 110, color: '#fff' }); const b2 = big(S, 'A FULL GUIDE EVERY WEEK', { x: 1380, y: 620, size: 84, color: GOLD }); return { p, b1, b2, k: at('a full') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { s: 1.1, bob: 4 }); s.b1.set(lt, .1); s.b2.set(lt, s.k - .2); });

cut(N('this is general information', 520.0), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 360, r: 150, label: '0' }); const w = big(S, 'GENERAL INFORMATION,<br>NOT FINANCIAL ADVICE', { x: 960, y: 700, size: 90, color: '#fff' }); w.style.whiteSpace = 'normal'; w.style.lineHeight = '1.05'; return { c, w };
}, (s, lt) => { L5.T(s.c, 960, 360 + Math.sin(lt * 2) * 8, 0, 1, .6 + .4 * Math.cos(lt * 2)); s.w.set(lt, .1); }, { in: 'fade' });


// =====================================================================================================
// SPLITS: extra shots so no picture runs over ~6 s (render.py info)
// =====================================================================================================
cut(N('a month cheaper', 4.4), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const pc = pcard(S.sub, { x: 960, y: 560, s: 1.1, top: 'YOUR INSTALMENT', amt: 'R6 485', col: BLUE }); const ar = big(S, '↓', { x: 1420, y: 540, size: 200, color: GREEN }); return { pc, ar };
}, (s, lt) => { L5.pop(s.pc, lt, 0, { bob: 3 }); s.pc.amt.textContent = lt > .6 ? 'R5 080' : 'R6 485'; s.ar.set(lt, .3); });

cut(N('or with a balloon just', 24.0), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const pc = pcard(S.sub, { x: 760, y: 560, s: 1.15, top: 'WITH BALLOON', amt: 'R5 080', col: RED }); const bl = bal(S.sub, { x: 1440, y: 400, s: .8, label: '' }); return { pc, bl, k: at('5080') };
}, (s, lt, t) => { L5.pop(s.pc, lt, s.k - .6, { bob: 3 }); s.bl.inflate(E.outB(clamp(lt / .8))); s.bl.tick(t); });

cut(N('what your three options are', 59.0), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const ds = [1, 2, 3].map(i => door(S.sub, { x: 340 + (i - 1) * 360, y: 960, s: .6, label: String(i), col: [BLUE, ORANGE, RED][i - 1] })); const cl = L5.doc(S.sub, { x: 1500, y: 600, s: .9, title: '5 CHECKS', accentC: '#2fb36a', lines: 5 });
  const c1 = chip(S, '3 DOORS AT THE END', 700, 260, PINK, 60); const c2 = chip(S, '5 CHECKS', 1500, 220, GREEN, 56); return { ds, cl, c1, c2, k: at('five checks') };
}, (s, lt) => { s.ds.forEach((d, i) => { L5.pop(d, lt, i * .15, { bob: 2 }); d.open(clamp((lt - .6 - i * .3) / .6)); }); L5.pop(s.cl, lt, s.k - .3, { bob: 3 }); s.c1.set(lt, .1); s.c2.set(lt, s.k - .2); });

cut(N('says the average balloon on its deals', 99.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 520, w: 1300, source: 'TopAuto, quoting WesBank', date: '7 Nov 2026', quote: 'The average balloon size per finance deal has reached 37%.', hl: ['37%'] }); return { r, k: at('37') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k] }); });

cut(N('thats 2425 today', 154.2), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 700, y: 540, s: 1.0, col: RED, label: '24.25%', fs: 92, tc: '#fff' }); const b = big(S, 'THE LEGAL CEILING', { x: 1340, y: 460, size: 90, color: '#fff' }); const c = chip(S, 'REPO 7.25% + 17%', 1340, 580, GOLD, 50);
  return { sh, b, c };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4 }); s.b.set(lt, .2); s.c.set(lt, .5); });

cut(N('89100 rand of it is interest', 168.2), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const tp = L5.tap(S.sub, { x: 640, y: 280, s: 1.0, drop: GOLD }); const j = L5.jar(S.sub, { x: 640, y: 940, s: .8 }); const b = big(S, 'R89 100', { x: 1320, y: 440, size: 170, color: GOLD }); const c = chip(S, 'INTEREST · NO BALLOON', 1320, 600, TEAL, 48);
  return { tp, j, b, c, k: at('89100') };
}, (s, lt, t) => { s.tp.tick(t, 3); L5.pop(s.tp, lt, 0, { bob: 1 }); L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / 3) * .6); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('thats 115800 rand in interest', 186.3), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const tp = L5.tap(S.sub, { x: 640, y: 280, s: 1.0, drop: GOLD }); const j = L5.jar(S.sub, { x: 640, y: 940, s: .8 }); const b = big(S, 'R115 800', { x: 1320, y: 440, size: 170, color: GOLD }); const c = chip(S, 'INTEREST · WITH BALLOON', 1320, 600, PINK, 48);
  return { tp, j, b, c, k: at('115800') };
}, (s, lt, t) => { s.tp.tick(t, 6); L5.pop(s.tp, lt, 0, { bob: 1 }); L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.3 + clamp(lt / 3) * .6); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('84 and 96month loans', 233.8), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'bird', { x: 640, y: 520, w: 620, h: 760, rot: -2 }); const ks = [['72', BLUE], ['84', ORANGE], ['96', RED]].map((k, i) => cal(S.sub, { x: 1140 + i * 270, y: 540, s: .5, top: 'MONTHS', bigT: k[0], col: k[1] }));
  const c = chip(S, 'LONGER LOANS ARE GROWING', 1480, 880, GOLD, 46); return { p, ks, c, k: at('84') };
}, (s, lt) => { s.p.set(lt, 0); s.ks.forEach((k, i) => L5.pop(k, lt, s.k - .6 + i * .35, { bob: 3 })); s.c.set(lt, s.k + .8); });

cut(N('but adds about 26500', 248.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const st = stack(S.sub, { x: 640, y: 960, n: 12, r: 70, col: RED }); const b = big(S, '+R26 500', { x: 1320, y: 420, size: 170, color: GOLD }); const c = chip(S, 'MORE INTEREST · 6 YEARS', 1320, 580, '#fff', 48);
  return { st, b, c, k: at('26500') };
}, (s, lt) => { s.st.show(clamp((lt - s.k + .5) / 1.2)); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('shed need to put away', 272.0), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = lerato(S.sub, { x: 600, y: 1000, s: 1.2 }); const j = L5.jar(S.sub, { x: 1320, y: 920, s: 1.0 }); const ns = notes(S.sub, 1000, 640, 4, 180); const b = big(S, 'R1 850 A MONTH', { x: 1300, y: 220, size: 110, color: GOLD }); const r = L5.tag(S.ui, 'WESBANK/TOPAUTO: “AN ADDITIONAL R1,850 PER MONTH”', { x: 960, y: 1020, size: 30, bg: 'rgba(255,255,255,.9)' });
  return { f, j, ns, b, r, k: at('1850') };
}, (s, lt, t) => { s.f.set(t, { pose: 'give', expr: 'smile' }); L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / 5)); s.ns.forEach((n, i) => { const q = ((lt * .6 + i * .25) % 1); L5.T(n, 820 + q * 480, 640 + Math.sin(q * 3.14) * -120 + q * 180, q * 40, .7); n.setAttribute('opacity', 1 - q * q); }); s.b.set(lt, s.k - .2); s.r.set(lt, s.k + .4); });

cut(N('30 to 40 of its value', 299.0), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const c = car(S.sub, { x: 760, y: 940, s: 1.1 }); const pt = L5.priceTag(S.sub, { x: 1420, y: 420, s: 1.3, text: '−35%' }); const ch = chip(S, 'AFTER FIVE YEARS', 1420, 740, '#fff', 50); return { c, pt, ch };
}, (s, lt, t) => { s.c.tick(t, 0); s.c.tint(lt > 1 ? '#c98a6a' : CAR); L5.pop(s.pt, lt, .2, { bob: 4, sway: 4 }); s.pt.tick(t); s.ch.set(lt, .4); });

cut(N('more than paying the car off normally', 334.4), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const items = [{ label: 'NO BALLOON', v: 389, col: TEAL, k: 0, txt: 'R389 100' }, { label: 'BALLOON + REFINANCE', v: 435, col: RED, k: .4, txt: 'R435 200' }]; const br = bars(S, items, { x: 700, y: 400, w: 900, max: 470, gap: 200, size: 50 });
  const c = chip(S, 'TOTAL PAID', 960, 240, GOLD, 54); return { br, c };
}, (s, lt) => { s.br.set(lt); s.c.set(lt, .1); });

cut(N('and by the end of it', 348.3), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const c = car(S.sub, { x: 760, y: 940, s: 1.0 }); const k = L5.keys(S.sub, { x: 1400, y: 460, s: 1.1 }); const b = big(S, '“JUST RENTING A CAR”', { x: 960, y: 200, size: 96, color: '#fff' }); return { c, k, b, kk: at('renting') };
}, (s, lt, t) => { s.c.tick(t, .4); L5.pop(s.k, lt, 0, { bob: 4 }); s.k.tick(t); s.b.set(lt, s.kk - .3); });

cut(N('15 to 20 according to getworth', 363.3), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 480, w: 1400, source: 'Mark Ridgway, getWorth, in TimesLIVE', date: '12 Aug 2024', quote: 'a new car loses about … 15% to 20% after one year', hl: ['15% to 20% after one year'] }); return { r, k: at('15') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k] }); });

cut(N('might be worth about 240000', 371.4), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const items = [{ label: 'NEW', v: 300, col: CYAN, k: 0, txt: 'R300 000' }, { label: 'AFTER 1 YEAR', v: 247, col: ORANGE, k: at('240000') - .3, txt: '~R240 000–R255 000' }];
  const br = bars(S, items, { x: 600, y: 400, w: 1000, max: 320, gap: 200, size: 50 }); return { br };
}, (s, lt) => { s.br.set(lt); });

cut(N('including the interest on that untouched', 403.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const tp = L5.tap(S.sub, { x: 760, y: 220, s: 1.0, drop: GOLD }); const bl = bal(S.sub, { x: 760, y: 620, s: .9, tag: 'UNTOUCHED' }); const c = chip(S, 'INTEREST GOES UP ON THIS TOO', 1400, 640, RED, 46); return { tp, bl, c };
}, (s, lt, t) => { s.tp.tick(t, 5 + lt); L5.pop(s.tp, lt, 0, { bob: 1 }); s.bl.inflate(1); s.bl.tick(t); s.c.set(lt, .3); });

cut(N('people are driving cars', 436.4), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cs = [PINK, '#c04ae0', CYAN, ORANGE].map((col, i) => car(S.sub, { x: 300 + i * 440, y: 960, s: .5, col })); const pts = cs.map((c, i) => L5.priceTag(S.sub, { x: c._x + 60, y: 640, s: .7, text: ['R450K', 'R520K', 'R480K', 'R390K'][i] }));
  const b = big(S, 'SLIGHTLY TOO EXPENSIVE', { x: 960, y: 220, size: 100, color: GOLD }); return { cs, pts, b, k: at('slightly') };
}, (s, lt, t) => { s.cs.forEach((c, i) => c.tick(t + i, .6)); s.pts.forEach((p, i) => { L5.pop(p, lt, .2 + i * .15, { bob: 3, sway: 3 }); p.tick(t + i); }); s.b.set(lt, s.k - .2); });

cut(N('not just how much a month', 448.4), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const f = lerato(S.sub, { x: 640, y: 1000, s: 1.2 }); const d = dealer(S.sub, { x: 1320, y: 1000, s: 1.2, flip: true }); const c1 = chip(S, '“HOW MUCH A MONTH?”', 1320, 300, '#c9cbe8', 48); const c2 = chip(S, '“HOW MUCH IN TOTAL?”', 640, 220, GOLD, 56);
  return { f, d, c1, c2, k: at('ask how much in total') };
}, (s, lt, t) => { s.f.set(t, { pose: lt > s.k ? 'present' : 'stand' }); s.d.set(t, { pose: 'stand', flip: true }); s.c1.set(lt, 0, s.k); s.c2.set(lt, s.k); });

cut(N('and a 111000 rand bill in month sixty', 505.4), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const k = cal(S.sub, { x: 640, y: 560, s: .95, top: 'MONTH', bigT: '60', col: RED }); const bl = bal(S.sub, { x: 1320, y: 420, s: 1.1, tag: 'R111 000' , label: 'BILL' }); return { k, bl };
}, (s, lt, t) => { L5.pop(s.k, lt, 0, { bob: 3 }); s.bl.inflate(E.outB(clamp(lt / .7))); s.bl.tick(t); });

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
const T_END_A = N('this is general information', 520.0);
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 66 || (t > N('what does this mean for you', 440.4) && t < N('here are five checks', 442.3)) || (t > N('so lets recap', 491.8) && t < T_END_A)) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
window.META = { music: { style: 'doc', drop: N('lets start from zero', 64.6), end: END, breaks: [[N('now lets jump forward', 257.6), N('now lets jump forward', 257.6) + 1.6], [N('what does this mean for you', 440.4), N('what does this mean for you', 440.4) + 1.8]] } };
