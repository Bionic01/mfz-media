/* Money From Zero main26: Tap to Pay: Your R200 Takes Seconds, the Shop Pays R5.29 (story, Look v5 bright flat 2D).
   Shape: one tap slowed down (a frozen stopwatch, the chip up close, four stops on a road, then the day after), not main24's map
   journey or main25's calendar year. Lesson (0:30): a tap is free for you, but it is not free, and it's fast in only one direction.
   Nomsa and Sipho are illustrations, not real people; Sipho's shop and the card machine are generic drawings (no brand on them).
   Real logos only while the voice names the company (identify only): Yoco (its own site SVG, white on Yoco's blue tile), Visa (its
   own site SVG, white on Visa blue), Mastercard (Wikimedia Commons), SARB (Rodney's Drive), SABRIC (its own site PNG).
   Real documents: SARB interchange table (5 Feb 2026) and SARB position paper Figure 1. Receipts quote Visa, Absa, SARB, SABRIC,
   Yoco word for word. Photos: Unsplash License (credited on the card and in the description; SumUp marks softened).
   New in engine/look5.js for this video: cardMachine, stopwatch, chipZoom, feeSplit, route. */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main26_card_tap/';
const IMG = BASE + 'img/';
const WORDS = C.loadJSON(BASE + 'words_all.json');
const VW = WORDS.map(w => ({ w: w[0].toLowerCase().replace(/[^a-z0-9]/g, ''), a: w[1], b: w[2] }));
function N(phrase, near = 0, min = -1) {
  const k = phrase.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean); let best = null;
  for (let i = 0; i < VW.length; i++) { if (VW[i].a < min) continue; let ok = true; for (let j = 0; j < k.length; j++) if (!VW[i + j] || VW[i + j].w !== k[j]) { ok = false; break; } if (ok && (!best || Math.abs(VW[i].a - near) < Math.abs(best.a - near))) best = VW[i]; }
  if (!best) { console.warn('word not found: ' + phrase + ' near ' + near); return near; } return best.a;
}
C.initFX({ grain: .06, vignette: .32 });
const GOLD = L5.accent(); const RED = '#ff3d5a', GREEN = '#3fe68a', CYAN = '#47e3ff', PINK = '#ff5fa2', ORANGE = '#ff8f3a', YEL = '#ffd84a', LILAC = '#b48aff', BLUE = '#3a8ad8', TEAL = '#3fe6c8', YOCOB = '#00a9e0', VISAB = '#1434cb';
const CUTS = [];
function cut(a, pal, so, build, upd, opts = {}) { CUTS.push({ a, pal, so, build, upd, opts }); }
const tk = (o, t, ...r) => o && o.tick && o.tick(t, ...r);
const chip = (S, text, x, y, bg, size = 60) => L5.tag(S.ui, text, { x, y, size, bg });
const small = (S, text, x, y) => L5.tag(S.ui, text, { x, y, size: 28, bg: 'rgba(255,255,255,.9)' });
const big = (S, html, o) => L5.big(S.ui, html, o);
const rec = (S, o) => L5.receipt(S.ui, o);
const LOGO = { yoco: [IMG + 'logo_yoco.png', 440, 190, YOCOB], visa: [IMG + 'logo_visa.png', 440, 190, VISAB], mc: [IMG + 'logo_mastercard.png', 300, 240, '#ffffff'],
  sarb: [IMG + 'logo_sarb.png', 300, 300, '#ffffff'], sabric: [IMG + 'logo_sabric_dark.png', 560, 170, '#0b2a4a'] };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k][0], Object.assign({ w: LOGO[k][1], h: LOGO[k][2], bg: LOGO[k][3] }, o));
const PH = {
  tap: ['ph_tap.jpg', 'Photo: SumUp / Unsplash'], tapblue: ['ph_tapblue.jpg', 'Photo: SumUp / Unsplash'], tapreg: ['ph_tapreg.jpg', 'Photo: SumUp / Unsplash'],
  till: ['ph_till.jpg', 'Photo: Simon Kadula / Unsplash'], cbd: ['ph_cbd.jpg', 'Johannesburg. Photo: Jacques Nel / Unsplash'], walkers: ['ph_walkers.jpg', 'Johannesburg. Photo: Kyle-Philip Coulson / Unsplash'],
  aisle: ['ph_aisle.jpg', 'Photo: Spencer Plouzek / Unsplash'], phone: ['ph_phone.jpg', 'Photo: Gilles Lambert / Unsplash'], lock: ['ph_lock.jpg', 'Photo: Oxa Roxa / Unsplash'] };
const photo = (S, k, o = {}) => L5.photo(S.ui, IMG + PH[k][0], Object.assign({ credit: PH[k][1] }, o));
const DOCS = { ic: ['doc_ic.png', 'SARB, Implemented interchange rates, last updated 5 Feb 2026'], fig1: ['doc_fig1.png', 'SARB, Position paper on interchange, Dec 2022, Figure 1'] };
const docImg = (S, k, o = {}) => L5.photo(S.ui, IMG + DOCS[k][0], Object.assign({ border: '#ffffff', credit: DOCS[k][1] }, o));
// ---------- people ----------
const nomsa = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#7a4a2c', shirt: '#ff5fa2', pants: '#2a1f5a', hairC: '#120a06', hair: 'bun', female: true, seed: 6 }, o));
const sipho = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#5a3a22', shirt: '#3fe6c8', pants: '#22305e', hairC: '#100806', cap: true, vest: '#ff8f3a', build: 'broad', seed: 9 }, o));
const person = (L, seed, shirt, o = {}) => L5.figure(L, Object.assign({ seed, shirt, pants: ['#22305e', '#3a1f5a', '#1f4f5a'][seed % 3] }, o));
const R = v => 'R' + v;
// ---------- local helpers ----------
/** the shop counter with groceries: bread, milk, maize meal, oranges (our drawing) */
function counter(L, { x = 960, y = 860, s = 1, w = 1100, items = true, col = '#8a4a2a' } = {}) {
  const g = L5.grp(L, x, y, s); const d = L.defs;
  sv('rect', { x: -w / 2, y: 0, width: w, height: 260, rx: 24, fill: L5.fill(d, col) }, g); sv('rect', { x: -w / 2 - 20, y: -18, width: w + 40, height: 36, rx: 16, fill: L5.fill(d, '#c98a5a') }, g);
  const it = sv('g', {}, g);
  if (items) {
    const lf = L5.loaf({ svg: it, defs: d }, { x: -w * .32, y: -110, s: .42 });
    const mk = sv('g', { transform: `translate(${-w * .1},-20)` }, it); sv('rect', { x: -50, y: -190, width: 100, height: 190, rx: 14, fill: L5.fill(d, '#f6f8ff') }, mk); sv('path', { d: 'M-50,-190 L0,-240 L50,-190Z', fill: '#dfe6ff' }, mk); sv('rect', { x: -50, y: -130, width: 100, height: 50, fill: CYAN }, mk); L5.txt(mk, 'MILK', { x: 0, y: -94, 'font-size': 30, fill: '#0a3a5a' });
    const mz = sv('g', { transform: `translate(${w * .1},-20)` }, it); sv('path', { d: 'M-80,0 L-70,-230 Q0,-250 70,-230 L80,0Z', fill: L5.fill(d, '#f1e7c8') }, mz); sv('rect', { x: -70, y: -170, width: 140, height: 80, rx: 10, fill: '#ff8f3a' }, mz); L5.txt(mz, 'MAIZE', { x: 0, y: -120, 'font-size': 32, fill: '#ffffff' }); L5.txt(mz, 'MEAL', { x: 0, y: -60, 'font-size': 28, fill: '#8a6a3a' });
    const or = sv('g', { transform: `translate(${w * .32},-10)` }, it); [[-50, -40], [0, -40], [50, -40], [-25, -95], [25, -95]].forEach(([ox, oy]) => sv('circle', { cx: ox, cy: oy, r: 38, fill: L5.ballFill(d, '#ff9a2a') }, or));
  }
  return g;
}
/** a phone showing the bank app or a notification (our drawing): title, rows [[label, value, bg, col]], banner */
function bankPhone(L, { x = 960, y = 560, s = 1, title = 'MY BANK', rows = [], col = '#3a4fd0', banner = '', bannerCol = '#1b1533', w = 420, h = 780, foot = 'OUR DRAWING' } = {}) {
  return L5.phone(L, { x, y, s, w, h, glow: col, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#f6f8ff' }, g); sv('rect', { x: 0, y: 0, width: W, height: 120, fill: col }, g);
    L5.txt(g, title, { x: W / 2, y: 82, 'font-size': 40, fill: '#ffffff' });
    rows.forEach((r, i) => { const yy = 220 + i * 120; sv('rect', { x: 18, y: yy - 64, width: W - 36, height: 100, rx: 16, fill: r[2] || '#e9ecff' }, g); L5.txt(g, r[0], { x: 36, y: yy, 'font-size': 28, fill: '#3a3550', 'text-anchor': 'start' }); L5.txt(g, r[1], { x: W - 36, y: yy, 'font-size': 38, fill: r[3] || '#1b1533', 'text-anchor': 'end' }); });
    if (banner) { sv('rect', { x: 14, y: 140, width: W - 28, height: 0, rx: 18 }, g); }
    if (foot) L5.txt(g, foot, { x: W / 2, y: H - 36, 'font-size': 22, fill: '#8a84a8' }); return null; } });
}
/** a notification banner (HTML) that drops in */
function notif(S, text, { x = 960, y = 160, w = 900, col = '#ffffff', tc = '#1b1533' } = {}) {
  const e = C.el('div', { class: 'abs' }, S.ui, `<span style="display:inline-block;width:46px;height:46px;border-radius:12px;background:${GOLD};vertical-align:middle;margin-right:18px"></span>${text}`);
  e.style.cssText += `left:${x}px;top:${y}px;width:${w}px;margin-left:${-w / 2}px;padding:22px 30px;border-radius:26px;background:${col};color:${tc};font:800 40px/1.2 'Barlow';box-shadow:0 20px 60px rgba(0,0,0,.4);`;
  e.set = (lt, a) => { const q = clamp((lt - a) / .45); const k = E.outB(q); e.style.opacity = q > 0 ? 1 : 0; e.style.transform = `translateY(${((1 - k) * -160 + Math.sin(lt * 1.6) * 3).toFixed(1)}px)`; }; e.style.opacity = 0; return e;
}
/** a big number that counts between two values (HTML) */
function counterNum(S, { x = 960, y = 540, size = 160, color = '#fff', from = 0, to = 100, fmt = v => Math.round(v), width = 1200 } = {}) {
  const b = big(S, fmt(from), { x, y, size, color, width }); b.run = (lt, a, d = 1.2) => { const q = E.ioC(clamp((lt - a) / d)); b.innerHTML = fmt(lerp(from, to, q)); }; return b;
}
/** a question mark bubble */
function qmark(L, { x = 960, y = 300, s = 1, col = '#ffffff', text = '?' } = {}) { const g = L5.grp(L, x, y, s); sv('circle', { r: 80, fill: L5.ballFill(L.defs, col) }, g); sv('path', { d: 'M-20,60 L-50,110 L20,70Z', fill: col }, g); L5.txt(g, text, { x: 0, y: 34, 'font-size': 100, fill: '#1b1533' }); return g; }
/** a one-way arrow strip: fast lane (money out) and slow lane (money back) */
function lanes(L, { x = 960, y = 560, s = 1, w = 1300 } = {}) {
  const g = L5.grp(L, x, y, s); const d = L.defs;
  sv('rect', { x: -w / 2, y: -150, width: w, height: 110, rx: 55, fill: '#ffffff', opacity: .12 }, g); sv('rect', { x: -w / 2, y: 40, width: w, height: 110, rx: 55, fill: '#ffffff', opacity: .12 }, g);
  L5.txt(g, 'OUT: SECONDS', { x: -w / 2 + 40, y: -175, 'font-size': 40, fill: GREEN, 'text-anchor': 'start' }); L5.txt(g, 'BACK: DAYS', { x: -w / 2 + 40, y: 200, 'font-size': 40, fill: RED, 'text-anchor': 'start' });
  const c1 = L5.coin({ svg: g, defs: d }, { x: -w / 2 + 60, y: -95, r: 46 }); const c2 = L5.coin({ svg: g, defs: d }, { x: w / 2 - 60, y: 95, r: 46 });
  g.run = (lt) => { const q1 = (lt * .9) % 1; c1.setAttribute('transform', `translate(${(-w / 2 + 60 + q1 * (w - 120)).toFixed(1)},-95)`); const q2 = clamp(lt / 9); c2.setAttribute('transform', `translate(${(w / 2 - 60 - q2 * (w - 120)).toFixed(1)},95)`); };
  return g;
}

// =====================================================================================================================
// COLD OPEN (night / sunset): the tap, the R5.29, the lesson
cut(0, 'night', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cm = L5.cardMachine(S.sub, { x: 700, y: 560, s: 1.0, amount: 'R200', state: 'tap' }); const cd = L5.card(S.sub, { x: 760, y: 220, s: .55, col: PINK, label: 'DEBIT CARD' });
  const f = nomsa(S.sub, { x: 1380, y: 1010, s: 1.2 }); const b = big(S, 'R200', { x: 1380, y: 220, size: 150, color: GOLD, width: 700 });
  return { cm, cd, f, b, kb: at('beep'), ka: at('approved') };
}, (s, lt, t) => { L5.pop(s.cm, lt, 0, { bob: 3 }); tk(s.cm, t); s.cm.waves(lt * .8); const q = clamp((lt - 2.2) / 1.2); L5.T(s.cd, 760, lerp(195, 235, E.ioC(q)), -8, .55); if (lt > s.ka) s.cm.screen('ok'); else s.cm.screen('tap');
  s.f.set(t, { pose: lt > s.ka ? 'cheer' : 'point', expr: 'smile', flip: true }); s.b.set(lt, .1); });

cut(N('it took about as long', 5.2), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 70 }, (S, at, a) => {
  const sw = L5.stopwatch(S.sub, { x: 960, y: 560, s: 1.05, label: 'BLINK' }); const c = chip(S, 'ABOUT AS LONG AS A BLINK', 960, 950, '#fff', 50); return { sw, c };
}, (s, lt, t) => { L5.pop(s.sw, lt, 0, { bob: 3, s: 1.05 }); tk(s.sw, t); s.sw.set(clamp(lt / 1.6) * 2); s.c.set(lt, .3); });

cut(N('but in that moment', 7.2), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const r = L5.route(S.sub, { x: 960, y: 560, W: 1400, stations: [{ label: 'SHOP', col: ORANGE, icon: '◼' }, { label: 'MACHINE CO.', col: BLUE, icon: '1' }, { label: 'NETWORK', col: LILAC, icon: '2' }, { label: 'YOUR BANK', col: TEAL, icon: '3' }] });
  const b = big(S, '3 COMPANIES AND BACK', { x: 960, y: 200, size: 96, color: '#fff' }); return { r, b, k: at('three companies'), kb: at('and back') };
}, (s, lt, t) => { tk(s.r, t); s.r.pkt('R200'); s.r.go(lt < s.kb ? clamp((lt - .3) / (s.kb - .3)) : 1 + clamp((lt - s.kb) / 1.2)); s.b.set(lt, s.k - .2); });

cut(N('and one of them will charge', 11.4), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.07 }, stars: 40 }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 620, y: 900, s: 1.0, sign: 'CORNER SHOP', col: ORANGE }); const b = big(S, 'R5.29', { x: 1360, y: 400, size: 220, color: RED, width: 800 }); const c = chip(S, 'CHARGED TO THE SHOP', 1360, 620, '#fff', 54);
  return { sh, b, c, k: at('5 rand 29') };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 2 }); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('nomsa paid nothing extra', 15.1), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 640, y: 1010, s: 1.35 }); const b = big(S, 'R0 EXTRA', { x: 1340, y: 420, size: 170, color: GREEN, width: 800 }); const c = chip(S, 'FOR NOMSA', 1340, 610, '#fff', 54);
  return { f, b, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'smile' }); s.b.set(lt, .2); s.c.set(lt, .5); });

cut(N('so who really pays for a tap', 17.4), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 50 }, (S, at, a) => {
  const q = qmark(S.sub, { x: 960, y: 420, s: 1.6, col: YEL }); const cd = L5.coin(S.sub, { x: 960, y: 760, r: 110, label: 'R?' }); const b = big(S, 'WHO PAYS FOR A TAP?', { x: 960, y: 170, size: 96, color: '#fff' });
  return { q, cd, b, k: at('where does that money') };
}, (s, lt) => { L5.pop(s.q, lt, 0, { bob: 6, s: 1.6, sway: 4 }); L5.T(s.cd, 960, 760 + Math.sin(lt * 2) * 6, 0, 1, .5 + .5 * Math.abs(Math.cos(lt * 2))); s.b.set(lt, .1); });

cut(N('and why can your money leave', 21.4), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ln = lanes(S.sub, { x: 960, y: 600 }); const b = big(S, 'OUT IN SECONDS', { x: 960, y: 200, size: 100, color: GREEN }); return { ln, b };
}, (s, lt) => { s.ln.run(lt); s.b.set(lt, .2); });

cut(N('heres the lesson well prove', 27.4), 'navy', { ground: 'hills', cam: { z0: 1.07, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cd = L5.card(S.sub, { x: 560, y: 560, s: 1.0, col: PINK, label: 'DEBIT CARD' }); const c = chip(S, 'THE LESSON', 1340, 300, GOLD, 56); const b = big(S, 'FREE FOR YOU', { x: 1340, y: 500, size: 130, color: GREEN, width: 900 });
  return { cd, c, b, k1: at('a tap is free') };
}, (s, lt) => { L5.pop(s.cd, lt, 0, { bob: 4, sway: 2 }); s.c.set(lt, .1); s.b.set(lt, s.k1); });

cut(N('and its fast in only one direction', 33.5), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'FAST IN ONE DIRECTION', { x: 960, y: 220, size: 100, color: '#fff' }); const ar = L5.grp(S.sub, 960, 600, 1);
  sv('path', { d: 'M-600,-30 L360,-30 L360,-110 L600,0 L360,110 L360,30 L-600,30Z', fill: L5.fill(S.sub.defs, GREEN) }, ar); const c = chip(S, 'YOUR MONEY → OUT', 960, 820, '#fff', 54);
  return { b, ar, c };
}, (s, lt) => { s.b.set(lt, 0); L5.T(s.ar, 960 + Math.sin(lt * 3) * 20, 600, 0, clamp(lt / .5) * 1); s.c.set(lt, .4); });

cut(N('thats why the most important second', 36.2), 'navy', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const sw = L5.stopwatch(S.sub, { x: 600, y: 560, s: .95, col: GOLD, label: '1 s' }); const b = big(S, 'THE SECOND<br>BEFORE THE TAP', { x: 1340, y: 500, size: 100, color: GOLD, width: 900 }); return { sw, b, k: at('before it') };
}, (s, lt, t) => { L5.pop(s.sw, lt, 0, { bob: 3, s: .95 }); tk(s.sw, t); s.sw.set(-1 + clamp(lt / 3)); s.b.set(lt, s.k - .4); });

cut(N('were going to freeze', 40.6), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.1 }, stars: 70 }, (S, at, a) => {
  const sw = L5.stopwatch(S.sub, { x: 960, y: 540, s: 1.1, col: CYAN, label: 'FROZEN' }); const st = L5.stamp(S.ui, 'FREEZE', { x: 960, y: 900, size: 100, col: CYAN, rot: -5 }); return { sw, st, k: at('freeze') };
}, (s, lt, t) => { L5.pop(s.sw, lt, 0, { bob: 2, s: 1.1 }); s.sw.set(.4); s.sw.freeze((lt - s.k) / .5); s.st.set(lt, s.k + .2); });

cut(N('by the end youll know', 44.6), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 460, y: 1010, s: 1.25 }); const b = big(S, 'BY THE END', { x: 1300, y: 200, size: 90, color: GOLD, width: 900 }); const c1 = chip(S, '1 · WHAT YOUR BANK SEES', 1300, 420, '#fff', 56); const c2 = chip(S, '2 · WHO GETS PAID', 1300, 580, '#fff', 56);
  return { f, b, c1, c2, k1: at('what your bank'), k2: at('who gets paid') };
}, (s, lt, t) => { s.f.set(t, { pose: 'present', expr: 'smile' }); s.b.set(lt, .1); s.c1.set(lt, Math.min(.6, s.k1)); s.c2.set(lt, s.k2); });

cut(N('lets start from zero', 51.6), 'night', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 960, y: 480, r: 190, label: '0' }); const b = big(S, "LET'S START FROM ZERO", { x: 960, y: 800, size: 96, color: GOLD }); cue(a + .1, 'whoosh', .25); return { co, b };
}, (s, lt) => { L5.T(s.co, 960, 480 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.2))); s.b.set(lt, .2); }, { chap: 1, in: 'zoom' });

// CH1 THE CARD (navy): Sipho's shop, the chip, the PIN line
cut(N('nomsa is standing at siphos', 53.3), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0, x0: -20, x1: 20 }, stars: 40 }, (S, at, a) => {
  const ph = photo(S, 'cbd', { x: 1320, y: 420, w: 760, h: 470, rot: 2 }); const f = nomsa(S.sub, { x: 460, y: 1010, s: 1.25 }); const c = chip(S, 'JOHANNESBURG', 1320, 760, GOLD, 54);
  return { ph, f, c, k: at('johannesburg') };
}, (s, lt, t) => { s.ph.set(lt, 0); s.f.set(t, { pose: 'wave', expr: 'smile', walk: lt < 1.2 ? lt : 0 }); s.c.set(lt, s.k - .2); });

cut(N('bread milk maize meal', 56.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const ct = counter(S.sub, { x: 960, y: 760, s: 1.0 }); const c1 = chip(S, 'BREAD', 610, 380, '#fff', 44), c2 = chip(S, 'MILK', 850, 380, '#fff', 44), c3 = chip(S, 'MAIZE MEAL', 1080, 380, '#fff', 44), c4 = chip(S, 'ORANGES', 1310, 380, '#fff', 44);
  return { ct, cs: [c1, c2, c3, c4], ks: [at('bread'), at('milk'), at('maize'), at('oranges')] };
}, (s, lt) => { L5.pop(s.ct, lt, 0, { bob: 1 }); s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .1)); });

cut(N('sipho types 200 rand', 60.2), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 480, y: 1010, s: 1.25 }); const cm = L5.cardMachine(S.sub, { x: 0, y: 0, s: 1, amount: 'R0' }); f.hold(1, cm); L5.T(cm, 0, 0, 0, .38);
  const ph = photo(S, 'till', { x: 1340, y: 470, w: 720, h: 470, rot: -2 }); const c = chip(S, 'A SMALL CARD MACHINE', 1340, 800, '#fff', 50);
  return { f, cm, ph, c, k: at('200 rand'), kt: at('turns it') };
}, (s, lt, t) => { s.f.set(t, { pose: 'hold', expr: 'smile' }); tk(s.cm, t); s.cm.screen('amount', lt > s.k ? 'R200' : 'R0'); s.ph.set(lt, .2); s.c.set(lt, .6); });

cut(N('freeze it there', 64.8), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 60 }, (S, at, a) => {
  const cm = L5.cardMachine(S.sub, { x: 960, y: 600, s: 1.05, amount: 'R200', state: 'tap' }); const cd = L5.card(S.sub, { x: 960, y: 230, s: .6, col: PINK, label: 'DEBIT CARD' });
  const st = L5.stamp(S.ui, 'FROZEN', { x: 1500, y: 300, size: 90, col: CYAN, rot: 8 }); const fr = L5.grp(S.sub, 960, 540, 1); sv('rect', { x: -960, y: -540, width: 1920, height: 1080, fill: '#bfe6ff', opacity: .12 }, fr);
  return { cm, cd, st };
}, (s, lt, t) => { L5.pop(s.cm, lt, 0, { bob: 1, s: 1.05 }); s.cm.waves(.4); L5.T(s.cd, 960, 230 + Math.sin(lt * 1.5) * 3, -6, .6); s.st.set(lt, .2); }, { in: 'flash' });

cut(N('inside nomsas card is a tiny chip', 66.1), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 40 }, (S, at, a) => {
  const cd = L5.card(S.sub, { x: 960, y: 560, s: 1.5, col: PINK, label: 'DEBIT CARD' }); const r = L5.grp(S.sub, 960, 560, 1);
  const ring = sv('rect', { x: -380, y: -230, width: 760, height: 460, rx: 46, fill: 'none', stroke: CYAN, 'stroke-width': 8, 'stroke-dasharray': 2600, 'stroke-dashoffset': 2600 }, r);
  const c1 = chip(S, 'CHIP', 560, 300, GOLD, 50); const c2 = chip(S, 'ANTENNA', 1400, 300, CYAN, 50); return { cd, ring, c1, c2, k1: at('chip'), k2: at('antenna') };
}, (s, lt) => { L5.pop(s.cd, lt, 0, { bob: 2, s: 1.5 }); s.ring.setAttribute('stroke-dashoffset', (2600 * (1 - E.ioC(clamp((lt - s.k2) / 1.2)))).toFixed(0)); s.c1.set(lt, s.k1); s.c2.set(lt, s.k2); });

cut(N('that talks to the machine', 69.4), 'navy', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cz = L5.chipZoom(S.sub, { x: 960, y: 520, s: 1.0, codeLabel: false }); const c = chip(S, 'SHORT-RANGE RADIO', 960, 940, '#fff', 54); return { cz, c };
}, (s, lt, t) => { L5.pop(s.cz, lt, 0, { bob: 2 }); tk(s.cz, t); s.c.set(lt, .5); }, { in: 'zoom' });

cut(N('visa says the card has to come', 72.4), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const ph = photo(S, 'tapreg', { x: 620, y: 470, w: 820, h: 540, rot: -2 }); const lg = logo(S, 'visa', { x: 1400, y: 300 }); const b = big(S, '2–5 CM', { x: 1400, y: 600, size: 170, color: GOLD, width: 700 });
  const c = chip(S, "YOU CAN'T PAY BY ACCIDENT", 1400, 820, '#fff', 44); return { ph, lg, b, c, k: at('two to five'), kc: at('cant pay') };
}, (s, lt) => { s.ph.set(lt, 0); s.lg.set(lt, 0); s.b.set(lt, s.k - .2); s.c.set(lt, s.kc - .2); });

cut(N('and what does the chip say', 79.6), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cz = L5.chipZoom(S.sub, { x: 960, y: 460, s: .8, codeLabel: false }); const b1 = big(S, '✕ BALANCE', { x: 560, y: 900, size: 80, color: RED, width: 700 }); const b2 = big(S, '✕ PIN', { x: 1360, y: 900, size: 80, color: RED, width: 700 });
  return { cz, b1, b2, k1: at('not her balance'), k2: at('not her pin') };
}, (s, lt, t) => { L5.pop(s.cz, lt, 0, { bob: 2, s: .8 }); tk(s.cz, t); s.b1.set(lt, s.k1); s.b2.set(lt, s.k2); });

cut(N('it sends her card details', 83.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 40 }, (S, at, a) => {
  const cz = L5.chipZoom(S.sub, { x: 960, y: 420, s: .75 }); const c = chip(S, 'CARD DETAILS + A CODE FOR THIS ONE PAYMENT', 960, 900, GOLD, 46); return { cz, c, k: at('a code') };
}, (s, lt, t) => { L5.pop(s.cz, lt, 0, { bob: 2, s: .75 }); tk(s.cz, t); s.cz.code(t, lt > s.k - .2); s.c.set(lt, s.k - .2); });

cut(N('visa calls it a onetime code', 88.2), 'purple', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 860, y: 560, w: 1200, source: 'Visa, "Visa contactless" (visa.co.za)', date: 'read 31 Dec 2026', quote: 'each transaction generates a transaction-specific, one-time code', hl: ['one-time code'] });
  const lg = logo(S, 'visa', { x: 1600, y: 220, w: 360, h: 156 }); return { r, lg, k: at('onetime code') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k] }); s.lg.set(lt, .1); });

cut(N('copy that code', 90.7), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 40 }, (S, at, a) => {
  const b = big(S, '7F3A91C2', { x: 960, y: 420, size: 150, color: '#fff', ls: '.12em' }); const st = L5.stamp(S.ui, 'USELESS NEXT TIME', { x: 960, y: 700, size: 90, col: RED, rot: -6 }); return { b, st, k: at('useless') };
}, (s, lt) => { s.b.set(lt, 0); s.b.innerHTML = lt > s.k ? '<s>7F3A91C2</s>' : '7F3A91C2'; s.st.set(lt, s.k); });

cut(N('why didnt nomsa type a pin', 94.0), 'navy', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 560, y: 1010, s: 1.3 }); const q = qmark(S.sub, { x: 760, y: 260, s: .8, col: YEL }); const cm = L5.cardMachine(S.sub, { x: 1360, y: 580, s: .85, amount: 'R200', state: 'tap' });
  const c = chip(S, 'SMALL AMOUNT', 1360, 960, GOLD, 50); return { f, q, cm, c, k: at('because the amount') };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'smile' }); L5.pop(s.q, lt, 0, { bob: 5, s: .8 }); L5.pop(s.cm, lt, .1, { bob: 2, s: .85 }); tk(s.cm, t); s.cm.waves(lt * .8); s.c.set(lt, s.k); });

cut(N('south african banks ask for your pin', 97.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const cm = L5.cardMachine(S.sub, { x: 520, y: 580, s: .85, amount: 'R650', state: 'pin' }); const b = big(S, 'OVER R500 = PIN', { x: 1300, y: 300, size: 110, color: GOLD, width: 1000 });
  const r = rec(S, { x: 1300, y: 640, w: 900, source: 'Absa, contactless payments page', date: 'read 31 Dec 2026', quote: 'For transactions over R500, or merchant-dependent limits, you will be asked to enter your PIN.', hl: ['over R500'] });
  return { cm, b, r };
}, (s, lt, t) => { L5.pop(s.cm, lt, 0, { bob: 2, s: .85 }); tk(s.cm, t); s.b.set(lt, .1); s.r.set(lt, .6); });

cut(N('under that a tap usually', 101.8), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = photo(S, 'tapblue', { x: 960, y: 600, w: 960, h: 600, rot: -1.5 }); const b = big(S, 'UNDER R500: STRAIGHT THROUGH', { x: 960, y: 150, size: 80, color: '#fff' }); return { ph, b };
}, (s, lt) => { s.ph.set(lt, 0); s.b.set(lt, .1); });

cut(N('thats the first clue', 104.9), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const ln = L5.grp(S.sub, 960, 760, 1); const d = S.sub.defs; const sizes = [60, 120, 200, 300, 400];
  const bars = sizes.map((h, i) => { const r = sv('rect', { x: -520 + i * 220, y: -h, width: 160, height: h, rx: 22, fill: L5.fill(d, [GREEN, TEAL, YEL, ORANGE, RED][i]) }, ln); return r; });
  const b = big(S, 'SMALLER AMOUNT = FEWER QUESTIONS', { x: 960, y: 170, size: 80, color: '#fff' }); const c = chip(S, 'THE FIRST CLUE', 960, 900, GOLD, 54); return { ln, bars, b, c, k: at('the smaller') };
}, (s, lt) => { s.bars.forEach((r, i) => r.setAttribute('opacity', clamp((lt - .2 - i * .2) * 3).toFixed(2))); s.c.set(lt, 0); s.b.set(lt, s.k); });

cut(N('remember that because it comes back', 110.6), 'purple', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 640, y: 1010, s: 1.3 }); const b = big(S, 'REMEMBER THIS', { x: 1340, y: 420, size: 120, color: GOLD, width: 900 }); const c = chip(S, 'IT COMES BACK AT THE END', 1340, 620, '#fff', 48);
  return { f, b, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'point', expr: 'smile' }); s.b.set(lt, .1); s.c.set(lt, .5); });

// CH2 THE JOURNEY (purple / teal): four stops
cut(N('now the message leaves the shop', 113.5), 'teal', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 560, y: 900, s: 1.0, sign: 'CORNER SHOP', col: ORANGE }); const lk = L5.link(S.sub, 760, 520, 1700, 260, { col: GOLD, bend: -160, n: 5 });
  const b = big(S, 'THE MESSAGE LEAVES', { x: 1300, y: 160, size: 90, color: '#fff', width: 1100 }); cue(a + .1, 'whoosh', .22); return { sh, lk, b };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 2 }); s.lk.set(t, clamp(lt / .8), .5); s.b.set(lt, .2); }, { chap: 1 });

cut(N('it makes four stops', 115.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const r = L5.route(S.sub, { x: 960, y: 600, W: 1450, stations: [{ label: 'SHOP', col: ORANGE, icon: '◼' }, { label: 'MACHINE CO.', col: BLUE, icon: '1' }, { label: 'NETWORK', col: LILAC, icon: '2' }, { label: 'YOUR BANK', col: TEAL, icon: '3' }] });
  const b = big(S, '4 STOPS · OUT AND BACK', { x: 960, y: 180, size: 90, color: '#fff' }); const c = chip(S, 'BEFORE THE BAG IS PACKED', 960, 950, GOLD, 46); return { r, b, c, k: at('before nomsas') };
}, (s, lt, t) => { tk(s.r, t); s.r.pkt('R200'); s.r.go(clamp(lt / 3) * 2); s.b.set(lt, 0); s.c.set(lt, s.k - .2); });

cut(N('stop one is the company', 120.1), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = L5.route(S.sub, { x: 960, y: 640, W: 1450, stations: [{ label: 'SHOP', col: ORANGE, icon: '◼' }, { label: 'MACHINE CO.', col: BLUE, icon: '1' }, { label: 'NETWORK', col: LILAC, icon: '2' }, { label: 'YOUR BANK', col: TEAL, icon: '3' }] });
  const c = chip(S, 'STOP 1 · THE CARD-MACHINE COMPANY', 960, 200, GOLD, 56); return { r, c };
}, (s, lt, t) => { tk(s.r, t); s.r.pkt('R200'); s.r.go(.333 * clamp(lt / 1.2)); s.r.lit(1); s.c.set(lt, .1); });

cut(N('sipho uses yoco', 123.2), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 480, y: 1010, s: 1.25 }); const cm = L5.cardMachine(S.sub, { x: 0, y: 0, s: 1, amount: 'R200' }); f.hold(1, cm); L5.T(cm, 0, 0, 0, .36);
  const lg = logo(S, 'yoco', { x: 1340, y: 360, w: 520, h: 220 }); const b = big(S, '250 000+ BUSINESSES', { x: 1340, y: 640, size: 90, color: '#fff', width: 900 }); const c = small(S, 'YOCO\'S OWN FIGURE', 1340, 760);
  return { f, cm, lg, b, c, k: at('yoco'), k2: at('250000') };
}, (s, lt, t) => { s.f.set(t, { pose: 'hold', expr: 'smile' }); tk(s.cm, t); s.lg.set(lt, s.k - .1); s.b.set(lt, s.k2 - .2); s.c.set(lt, s.k2 + .3); });

cut(N('in banking language this side', 129.0), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'ACQUIRER', { x: 960, y: 380, size: 200, color: CYAN }); const c = chip(S, 'SIGNS UP THE SHOP', 960, 620, '#fff', 60); const sh = L5.shop(S.sub, { x: 960, y: 1000, s: .55, sign: 'SHOP', col: ORANGE });
  return { b, c, sh, k: at('acquirer'), k2: at('signs up') };
}, (s, lt) => { s.b.set(lt, Math.min(.3, s.k - .1)); s.c.set(lt, Math.min(.9, s.k2 - .1)); L5.pop(s.sh, lt, Math.min(1.2, s.k2), { bob: 2, s: .55 }); });

cut(N('stop two is the card network', 133.8), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const cd = L5.card(S.sub, { x: 620, y: 560, s: 1.1, col: PINK, label: 'DEBIT CARD' }); const c = chip(S, 'STOP 2 · THE CARD NETWORK', 960, 180, GOLD, 56);
  const lg1 = logo(S, 'visa', { x: 1400, y: 420, w: 420, h: 180 }); const lg2 = logo(S, 'mc', { x: 1400, y: 740, w: 260, h: 210 }); return { cd, c, lg1, lg2, k1: at('the name printed'), k2: at('the name printed') + .4 };
}, (s, lt) => { L5.pop(s.cd, lt, 0, { bob: 3, s: 1.1, sway: 2 }); s.c.set(lt, 0); s.lg1.set(lt, s.k1 - .1); s.lg2.set(lt, s.k2 - .1); });

cut(N('the network doesnt hold', 139.8), 'purple', { ground: 'city', cam: { z0: 1.07, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const g = L5.globe(S.sub, { x: 960, y: 620, s: .8 }); const links = [[560, 520, 1360, 480], [620, 760, 1300, 720], [700, 400, 1240, 820]].map(p => L5.link(S.sub, ...p, { col: GOLD, bend: -120, n: 3 }));
  const b = big(S, 'THE ROAD SYSTEM', { x: 960, y: 170, size: 100, color: '#fff' }); const c = chip(S, "HOLDS NOBODY'S MONEY", 960, 960, '#fff', 48); return { g, links, b, c, k: at('road system'), kc: at('doesnt hold') };
}, (s, lt, t) => { tk(s.g, t); s.links.forEach((l, i) => l.set(t + i, 1, .5)); s.b.set(lt, s.k - .2); s.c.set(lt, s.kc); });

cut(N('it knows which bank issued', 143.7), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const banks = [0, 1, 2].map(i => L5.bankFront(S.sub, { x: 420 + i * 540, y: 900, s: .55, roof: [BLUE, TEAL, LILAC][i] })); const lk = L5.link(S.sub, 960, 200, 960 + 540, 560, { col: GOLD, bend: 0, n: 4 });
  const c = chip(S, 'TO THE BANK THAT ISSUED THE CARD', 960, 160, GOLD, 50); return { banks, lk, c };
}, (s, lt, t) => { s.banks.forEach((b, i) => L5.pop(b, lt, i * .15, { bob: 1, s: .55 })); s.lk.set(t, clamp((lt - .6) / .6), .6); s.c.set(lt, .1); });

cut(N('stop three is nomsas own bank', 147.8), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const bk = L5.bankFront(S.sub, { x: 640, y: 940, s: .95, roof: TEAL }); const c = chip(S, 'STOP 3 · NOMSA\'S BANK', 1340, 300, GOLD, 56); const b = big(S, 'ISSUER', { x: 1340, y: 520, size: 170, color: CYAN, width: 800 });
  return { bk, c, b, k: at('issuer') };
}, (s, lt) => { L5.pop(s.bk, lt, 0, { bob: 1, s: .95 }); s.c.set(lt, .1); s.b.set(lt, s.k - .1); });

cut(N('this is where the real decision', 151.1), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 520, y: 560, s: .9, col: TEAL, label: '?', fs: 140 }); const qs = ['THE REAL DECISION', 'CARD REAL?', 'BLOCKED?'].map((t, i) => chip(S, t, 1300, 330 + i * 170, [GOLD, '#fff', '#fff'][i], 56));
  return { sh, qs, ks: [.2, at('card real'), at('blocked')] };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 3, s: .9 }); s.qs.forEach((q, i) => q.set(lt, s.ks[i] - .2)); });

cut(N('the south african reserve bank calls this', 160.6), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const dc = docImg(S, 'fig1', { x: 700, y: 540, w: 760, h: 700, rot: -1.5 }); const lg = logo(S, 'sarb', { x: 1450, y: 330, w: 280, h: 280 }); const b = big(S, 'FOUR-PARTY<br>CARD SCHEME', { x: 1450, y: 700, size: 76, color: '#fff', width: 700 });
  return { dc, lg, b, k: at('fourparty') };
}, (s, lt) => { s.dc.set(lt, 0, { zoom: .03 }); s.lg.set(lt, .1); s.b.set(lt, s.k - .2); });

cut(N('nomsas bank deals with nomsa', 164.9), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const f1 = nomsa(S.sub, { x: 300, y: 1010, s: 1.0 }); const b1 = L5.bankFront(S.sub, { x: 700, y: 820, s: .5, roof: TEAL }); const b2 = L5.bankFront(S.sub, { x: 1220, y: 820, s: .5, roof: BLUE }); const f2 = sipho(S.sub, { x: 1620, y: 1010, s: 1.0 });
  const nw = L5.node(S.sub, { x: 960, y: 330, col: LILAC, label: 'NETWORK', w: 300, h: 150 }); const l1 = L5.link(S.sub, 700, 600, 900, 400, { col: GOLD, bend: -40, n: 2 }); const l2 = L5.link(S.sub, 1020, 400, 1220, 600, { col: GOLD, bend: -40, n: 2 });
  return { f1, b1, b2, f2, nw, l1, l2, k2: at('siphos side'), k3: at('the network connects') };
}, (s, lt, t) => { s.f1.set(t, { pose: 'wave', expr: 'smile' }); L5.pop(s.b1, lt, 0, { bob: 1, s: .5 }); L5.pop(s.b2, lt, s.k2, { bob: 1, s: .5 }); s.f2.set(t, { pose: lt > s.k2 ? 'wave' : 'stand', expr: 'smile', flip: true, o: clamp((lt - s.k2 + .3) * 3) });
  L5.pop(s.nw, lt, s.k3 - .2, { bob: 2 }); s.l1.set(t, clamp((lt - s.k3) / .5), .5); s.l2.set(t, clamp((lt - s.k3) / .5), .5); });

cut(N('and stop four', 171.4), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = L5.route(S.sub, { x: 960, y: 620, W: 1450, stations: [{ label: 'SHOP', col: ORANGE, icon: '◼' }, { label: 'MACHINE CO.', col: BLUE, icon: '1' }, { label: 'NETWORK', col: LILAC, icon: '2' }, { label: 'YOUR BANK', col: TEAL, icon: '3' }] });
  const c = chip(S, 'STOP 4 · ALL THE WAY BACK', 960, 190, GOLD, 56); return { r, c, k: at('the answer travels') };
}, (s, lt, t) => { tk(s.r, t); s.r.pkt('YES ✓', GREEN); s.r.go(1 + clamp((lt - s.k) / 2.2)); s.r.lit(0); s.c.set(lt, .1); });

cut(N('approved the machine beeps', 175.3), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.07 }, stars: 60 }, (S, at, a) => {
  const cm = L5.cardMachine(S.sub, { x: 620, y: 560, s: 1.0, amount: 'R200', state: 'ok' }); const f = sipho(S.sub, { x: 1300, y: 1010, s: 1.2 }); const st = L5.stamp(S.ui, 'APPROVED', { x: 1300, y: 260, size: 100, col: GREEN, rot: -6 }); cue(a + .1, 'ding', .2);
  return { cm, f, st, k: at('hands over') };
}, (s, lt, t) => { L5.pop(s.cm, lt, 0, { bob: 2 }); tk(s.cm, t); s.cm.print(clamp(lt / 1.5)); s.f.set(t, { pose: lt > s.k ? 'give' : 'cheer', expr: 'smile', flip: true }); s.st.set(lt, .05); });

cut(N('but heres what surprises most people', 179.1), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 960, y: 840, r: 110, label: 'R200' }); const b = big(S, 'NO MONEY HAS MOVED', { x: 960, y: 380, size: 120, color: '#fff' }); const st = L5.stamp(S.ui, 'YET', { x: 960, y: 600, size: 130, col: RED, rot: -6 }); return { co, b, st, k2: at('yet') };
}, (s, lt) => { L5.T(s.co, 960, 840 + Math.sin(lt * 2) * 8, 0, 1, .5 + .5 * Math.abs(Math.cos(lt * 2.2))); s.b.set(lt, .15); s.st.set(lt, s.k2); });

cut(N('nomsas bank has only made a promise', 183.3), 'teal', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = bankPhone(S.sub, { x: 620, y: 560, s: .9, title: 'NOMSA · ACCOUNT', col: TEAL, rows: [['AVAILABLE', 'R1 050'], ['ON HOLD', 'R200', '#fff1c4', '#c07a00'], ['CORNER SHOP', 'PENDING', '#e9ecff', '#6a6488']] });
  const b = big(S, 'A PROMISE', { x: 1360, y: 380, size: 130, color: GOLD, width: 800 }); const c = chip(S, 'R200 SET ASIDE', 1360, 580, '#fff', 54); return { p, b, c, k: at('promise'), k2: at('aside') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 2, s: .9 }); s.b.set(lt, s.k - .2); s.c.set(lt, s.k2 - .4); });

cut(N('sipho hasnt been paid', 187.7), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 640, y: 1010, s: 1.3 }); const ti = L5.till(S.sub, { x: 1340, y: 760, s: 1.0, screen: 'R0.00' }); const c = chip(S, 'NOT PAID YET', 1340, 300, RED, 60);
  return { f, ti, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'worried' }); L5.pop(s.ti, lt, 0, { bob: 2 }); s.c.set(lt, .2); });

cut(N('so when does the money actually move', 189.8), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 960, y: 520, r: 170 }); const q1 = qmark(S.sub, { x: 640, y: 380, s: .7, col: YEL }); const q2 = qmark(S.sub, { x: 1290, y: 380, s: .7, col: PINK });
  const c1 = chip(S, 'WHEN DOES IT MOVE?', 640, 820, '#fff', 46); const c2 = chip(S, 'WHO TAKES A CUT?', 1290, 820, GOLD, 46); return { co, q1, q2, c1, c2, k: at('who takes') };
}, (s, lt) => { L5.T(s.co, 960, 520 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2))); L5.pop(s.q1, lt, 0, { bob: 4, s: .7 }); L5.pop(s.q2, lt, s.k - .2, { bob: 4, s: .7 }); s.c1.set(lt, .2); s.c2.set(lt, s.k); });

// CH3 THE FEES (magenta / sunset): follow the money
cut(N('lets follow the money', 194.9), 'magenta', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const b = big(S, 'FOLLOW THE MONEY', { x: 960, y: 300, size: 130, color: GOLD }); const cs = [0, 1, 2, 3, 4].map(i => L5.coin(S.sub, { x: 360 + i * 300, y: 720, r: 70 })); cue(a + .1, 'whoosh', .22);
  const c = chip(S, 'NOT THE MESSAGE', 960, 480, '#fff', 50); return { b, cs, c };
}, (s, lt) => { s.b.set(lt, .1); s.c.set(lt, .9); s.cs.forEach((c, i) => L5.T(c, 360 + i * 300 + ((lt * 120 + i * 40) % 300), 720 + Math.sin(lt * 3 + i) * 20, 0, 1, .5 + .5 * Math.abs(Math.cos(lt * 2 + i)))); }, { chap: 1 });

cut(N('sipho pays for every card payment', 198.0), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 560, y: 1010, s: 1.3 }); const cs = [0, 1, 2].map(i => L5.coin(S.sub, { x: 1250 + i * 120, y: 500, r: 56 })); const c = chip(S, 'SIPHO PAYS · EVERY CARD PAYMENT', 1300, 260, GOLD, 48);
  return { f, cs, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'give', expr: 'worried' }); s.cs.forEach((c, i) => L5.T(c, 1250 + i * 120, 500 + ((lt * 200 + i * 90) % 400), 0, 1, .6 + .4 * Math.abs(Math.cos(lt * 3 + i)))); s.c.set(lt, .2); });

cut(N('its called the merchant service fee', 200.6), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'MERCHANT<br>SERVICE FEE', { x: 960, y: 420, size: 130, color: '#fff' }); const c = chip(S, 'A % OF EVERY SALE', 960, 740, GOLD, 60); const pt = L5.priceTag(S.sub, { x: 1560, y: 280, s: 1, text: '%' });
  return { b, c, pt, k: at('percentage') };
}, (s, lt, t) => { s.b.set(lt, .1); s.c.set(lt, s.k - .2); tk(s.pt, t); });

cut(N('on yocos core plan its 23', 206.1), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'yoco', { x: 520, y: 330, w: 480, h: 200, caption: 'CORE PLAN' }); const b = big(S, '2.30%', { x: 1300, y: 380, size: 220, color: GOLD, width: 900 }); const c = chip(S, '+ VAT · LOCAL DEBIT CARD', 1300, 600, '#fff', 50);
  const r = rec(S, { x: 960, y: 850, w: 1300, source: 'Yoco, fees page (yoco.com/za/fees)', date: 'read 31 Dec 2026', quote: 'Local debit 2.30% · Up to R50k monthly card sales · rates exclude VAT', hl: ['2.30%'] });
  return { lg, b, c, r, k: at('23 percent'), kv: at('plus vat') };
}, (s, lt) => { s.lg.set(lt, 0); s.b.set(lt, s.k - .2); s.c.set(lt, s.kv - .2); s.r.set(lt, s.kv + .3); });

cut(N('on nomsas 200 rand thats 4 rand 60', 211.4), 'sunset', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 520, y: 560, r: 200, label: 'R200' }); const b1 = big(S, 'R4.60', { x: 1320, y: 360, size: 170, color: '#fff', width: 800 }); const b2 = big(S, 'R5.29 WITH VAT', { x: 1320, y: 580, size: 110, color: RED, width: 900 });
  return { co, b1, b2, k1: at('4 rand 60'), k2: at('5 rand 29') };
}, (s, lt) => { L5.T(s.co, 520, 560 + Math.sin(lt * 2) * 6, 0, 1); s.b1.set(lt, s.k1 - .2); s.b2.set(lt, s.k2 - .2); });

cut(N('sipho keeps 194 rand', 217.4), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const ti = L5.till(S.sub, { x: 620, y: 760, s: 1.1, screen: 'R194.71' }); const b = big(S, 'R194.71', { x: 1340, y: 420, size: 170, color: GREEN, width: 800 }); const c = chip(S, 'WHAT SIPHO KEEPS', 1340, 620, '#fff', 54);
  return { ti, b, c, k: at('194') };
}, (s, lt) => { L5.pop(s.ti, lt, 0, { bob: 2, s: 1.1 }); s.ti.open && s.ti.open(clamp((lt - s.k) / .6)); s.b.set(lt, s.k - .1); s.c.set(lt, s.k + .3); });

cut(N('now split that 4 rand 60 open', 221.0), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const fs = L5.feeSplit(S.sub, { x: 960, y: 560, r: 250, center: 'R4.60', parts: [{ v: .88, label: '', col: TEAL }, { v: 3.72, label: '', col: GOLD }] }); const b = big(S, 'SPLIT THE R4.60', { x: 960, y: 160, size: 96, color: '#fff' });
  return { fs, b, k: at('open') };
}, (s, lt) => { L5.T(s.fs, 960, 560 + Math.sin(lt * 1.6) * 5, 0, 1); s.fs.split((lt - s.k) / .7); s.b.set(lt, 0); });

cut(N('part of it goes to nomsas bank', 223.6), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const fs = L5.feeSplit(S.sub, { x: 620, y: 560, r: 230, center: 'R4.60', parts: [{ v: .88, label: '', col: TEAL }, { v: 3.72, label: '', col: GOLD }] }); const bk = L5.bankFront(S.sub, { x: 1400, y: 860, s: .7, roof: TEAL });
  const c = chip(S, "TO NOMSA'S BANK", 1400, 300, TEAL, 54); const lk = L5.link(S.sub, 780, 420, 1300, 560, { col: TEAL, bend: -120, n: 3 }); return { fs, bk, c, lk };
}, (s, lt, t) => { s.fs.split(1); L5.pop(s.bk, lt, .1, { bob: 1, s: .7 }); s.c.set(lt, .3); s.lk.set(t, clamp(lt / .6), .5); });

cut(N('its called interchange', 225.7), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'INTERCHANGE', { x: 760, y: 420, size: 150, color: CYAN, width: 1200 }); const lg = logo(S, 'sarb', { x: 1500, y: 470, w: 300, h: 300, caption: 'SETS IT' }); const c = chip(S, 'THE RESERVE BANK SETS IT', 760, 640, '#fff', 54);
  return { b, lg, c, k: at('reserve bank') };
}, (s, lt) => { s.b.set(lt, .1); s.lg.set(lt, s.k - 1.2); s.c.set(lt, s.k); });

cut(N('on a debit card tapped in a shop', 230.1), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const dc = docImg(S, 'ic', { x: 680, y: 560, w: 900, h: 610, rot: -1.2 }); const b = big(S, '0.44%', { x: 1500, y: 420, size: 190, color: GOLD, width: 700 }); const c = chip(S, 'DEBIT · CARD PRESENT', 1500, 620, '#fff', 44);
  return { dc, b, c, k: at('044') };
}, (s, lt) => { s.dc.set(lt, 0, { zoom: .05 }); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .2); });

cut(N('thats 88 cents of nomsas', 234.4), 'teal', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const bk = L5.bankFront(S.sub, { x: 1360, y: 960, s: .75, roof: TEAL }); const co = L5.coin(S.sub, { x: 560, y: 520, r: 150, label: '88c' }); const b = big(S, '88c', { x: 560, y: 240, size: 160, color: GOLD, width: 600 });
  const c = chip(S, "TO NOMSA'S OWN BANK", 1360, 260, TEAL, 50); return { co, bk, b, c };
}, (s, lt) => { const q = E.ioC(clamp((lt - .6) / 1.6)); L5.T(s.co, lerp(560, 1360, q), lerp(520, 470, q) - Math.sin(q * Math.PI) * 160, 0, 1 - q * .3); L5.pop(s.bk, lt, 0, { bob: 1, s: .75 }); s.b.set(lt, .1); s.c.set(lt, .5); });

cut(N('if nomsa had tapped a credit card', 241.4), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const cd = L5.card(S.sub, { x: 560, y: 560, s: 1.1, col: '#5a6ad8', label: 'CREDIT CARD' }); const b = big(S, '1.48%', { x: 1340, y: 400, size: 190, color: GOLD, width: 700 }); const c = chip(S, 'CREDIT · CARD PRESENT', 1340, 600, '#fff', 46);
  const sm = small(S, 'SARB TABLE, 5 FEB 2026', 1340, 720); return { cd, b, c, sm, k: at('148') };
}, (s, lt) => { L5.pop(s.cd, lt, 0, { bob: 3, s: 1.1, sway: 2 }); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .2); s.sm.set(lt, s.k + .5); });

cut(N('thats 2 rand 96', 246.2), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const fs = L5.feeSplit(S.sub, { x: 760, y: 560, r: 250, center: 'R4.60', parts: [{ v: 2.96, label: 'R2.96', col: TEAL }, { v: 1.64, label: 'R1.64', col: GOLD }] }); const c = chip(S, 'MORE THAN HALF TO THE CARD BANK', 1420, 260, TEAL, 44);
  return { fs, c, k: at('more than half') };
}, (s, lt) => { L5.T(s.fs, 760, 560, 0, 1); s.fs.split((lt - .3) / .7); s.c.set(lt, s.k - .2); });

cut(N('the rest 3 rand 72', 250.2), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const fs = L5.feeSplit(S.sub, { x: 560, y: 580, r: 230, center: 'R4.60', parts: [{ v: .88, label: '88c', col: TEAL }, { v: 3.72, label: 'R3.72', col: GOLD }] }); const lg = logo(S, 'yoco', { x: 1380, y: 330, w: 440, h: 190 });
  const c = chip(S, '+ ITS PARTNERS, INCL. THE NETWORK', 1380, 600, '#fff', 42); return { fs, lg, c, k: at('yoco and'), k2: at('partners') };
}, (s, lt) => { s.fs.split(1); s.lg.set(lt, s.k - .2); s.c.set(lt, s.k2 - .1); });

cut(N('eightyeight cents sounds like nothing', 257.6), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 960, y: 500, r: 120, label: '88c' }); const b = big(S, 'SOUNDS LIKE NOTHING…', { x: 960, y: 820, size: 96, color: '#fff' }); return { co, b };
}, (s, lt) => { L5.T(s.co, 960, 500 + Math.sin(lt * 2) * 8, 0, .7 + .1 * Math.sin(lt * 3), .4 + .6 * Math.abs(Math.cos(lt * 2.3))); s.b.set(lt, .2); });

cut(N('but sipho takes about 20000', 259.9), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 480, y: 1010, s: 1.25 }); const b = big(S, 'R20 000 / MONTH', { x: 1320, y: 360, size: 130, color: '#fff', width: 1000 }); const c = chip(S, 'TAKEN ON CARDS', 1320, 560, GOLD, 54);
  const cms = [0, 1, 2, 3].map(i => L5.cardMachine(S.sub, { x: 1020 + i * 200, y: 830, s: .32, amount: ['R45', 'R200', 'R120', 'R80'][i], state: 'ok' }));
  return { f, b, c, cms, k: at('20000') };
}, (s, lt, t) => { s.f.set(t, { pose: 'present', expr: 'smile' }); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); s.cms.forEach((m, i) => L5.pop(m, lt, .3 + i * .2, { bob: 2, s: .32 })); });

cut(N('at that rate he pays 460', 263.7), 'sunset', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const n1 = counterNum(S, { x: 960, y: 360, size: 180, color: '#fff', from: 0, to: 460, fmt: v => 'R' + Math.round(v) + '/MONTH' }); const b = big(S, 'R529 WITH VAT', { x: 960, y: 600, size: 120, color: RED });
  const jar = L5.jar(S.sub, { x: 1640, y: 880, s: .55 }); return { n1, b, jar, k: at('460'), k2: at('529') };
}, (s, lt) => { s.n1.set(lt, 0); s.n1.run(lt, s.k - .3, .8); s.b.set(lt, s.k2 - .2); L5.pop(s.jar, lt, 0, { bob: 2, s: .55 }); s.jar.level && s.jar.level(clamp(lt / 4)); });

cut(N('thats more than 6300', 269.7), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'R6 300+ A YEAR', { x: 960, y: 360, size: 160, color: GOLD }); const c = chip(S, 'JUST TO SAY YES TO CARDS', 960, 560, '#fff', 56); const jar = L5.jar(S.sub, { x: 960, y: 960, s: .5 });
  return { b, c, jar, k: at('6300'), kc: at('just to say') };
}, (s, lt) => { s.b.set(lt, s.k - .2); s.c.set(lt, s.kc - .1); L5.pop(s.jar, lt, 0, { bob: 2, s: .5 }); s.jar.level && s.jar.level(.3 + clamp(lt / 4) * .6); });

cut(N('and nomsa her bank charges', 274.9), 'mint', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 600, y: 1010, s: 1.3 }); const b = big(S, 'R0 TO TAP', { x: 1340, y: 380, size: 160, color: GREEN, width: 800 });
  const r = rec(S, { x: 1340, y: 680, w: 860, source: 'Absa, contactless payments page', date: 'read 31 Dec 2026', quote: 'You do not pay a fee when you swipe or tap your card for purchases.', hl: ['do not pay a fee'] });
  return { f, b, r, k: at('nothing to tap') };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'smile' }); s.b.set(lt, s.k - .3); s.r.set(lt, s.k + .2); });

cut(N('but nothing about this is free', 278.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 40 }, (S, at, a) => {
  const st = L5.stamp(S.ui, 'NOT FREE', { x: 960, y: 480, size: 160, col: RED, rot: -7 }); const pt = L5.priceTag(S.sub, { x: 960, y: 720, s: 1.2, text: 'R?' }); return { st, pt, k: at('free') };
}, (s, lt, t) => { s.st.set(lt, s.k - .1); tk(s.pt, t); });

cut(N('card fees are one of siphos costs', 280.4), 'sunset', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 600, y: 900, s: .95, sign: 'CORNER SHOP', col: ORANGE }); const cs = ['RENT', 'ELECTRICITY', 'CARD FEES'].map((t, i) => chip(S, t, 1360, 300 + i * 150, [ '#fff', '#fff', GOLD][i], 56));
  const c = chip(S, 'PAID FROM WHAT HE CHARGES', 1360, 820, '#fff', 44); return { sh, cs, c, ks: [at('rent'), at('electricity'), at('card fees') - .2], kc: at('shops pay') };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 2, s: .95 }); s.cs.forEach((c, i) => c.set(lt, s.ks[i])); s.c.set(lt, s.kc); });

cut(N('and nomsa pays her bank a monthly fee', 287.4), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const p = bankPhone(S.sub, { x: 620, y: 560, s: .9, title: 'NOMSA · ACCOUNT', col: TEAL, rows: [['ACCOUNT FEE', 'MONTHLY', '#ffe8ec', RED], ['CARD TAPS', 'R0', '#e6fff0', '#108064']] });
  const c = chip(S, 'A MONTHLY FEE FOR THE ACCOUNT', 1360, 460, '#fff', 50); return { p, c };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 2, s: .9 }); s.c.set(lt, .4); });

cut(N('so thats the first half', 291.9), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const c = chip(S, 'LESSON · HALF 1', 960, 230, GOLD, 60); const b = big(S, 'FREE FOR YOU…', { x: 960, y: 520, size: 140, color: GREEN }); const cd = L5.card(S.sub, { x: 960, y: 820, s: .5, col: PINK, label: 'TAP' }); return { c, b, cd };
}, (s, lt) => { s.c.set(lt, 0); s.b.set(lt, .4); L5.pop(s.cd, lt, .2, { bob: 3, s: .5 }); });

// CH4 SETTLE (teal): the money moves; one direction
cut(N('now the second half speed', 298.8), 'teal', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const sw = L5.stopwatch(S.sub, { x: 600, y: 560, s: .95, col: GREEN, label: 'SPEED' }); const c = chip(S, 'LESSON · HALF 2', 1340, 330, GOLD, 60); const b = big(S, 'SPEED', { x: 1340, y: 560, size: 200, color: '#fff', width: 800 }); cue(a + .1, 'whoosh', .22);
  return { sw, c, b, k: at('speed') };
}, (s, lt, t) => { L5.pop(s.sw, lt, 0, { bob: 3, s: .95 }); tk(s.sw, t); s.sw.set(lt * 15); s.c.set(lt, 0); s.b.set(lt, s.k - .1); }, { chap: 1 });

cut(N('over the next day or so', 301.4), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const w = L5.wallCal(S.sub, { x: 600, y: 560, s: .85, month: 'NEXT DAY', day: '+1', wd: 'BANKS SETTLE', col: TEAL, ring: GOLD }); const b1 = L5.bankFront(S.sub, { x: 1200, y: 860, s: .5, roof: TEAL }); const b2 = L5.bankFront(S.sub, { x: 1640, y: 860, s: .5, roof: BLUE });
  const lk = L5.link(S.sub, 1260, 560, 1600, 560, { col: GOLD, bend: -120, n: 3 }); const c = chip(S, 'THE BANKS SETTLE UP', 1420, 260, GOLD, 50); return { w, b1, b2, lk, c, k: at('settle') };
}, (s, lt, t) => { L5.pop(s.w, lt, 0, { bob: 2, s: .85 }); tk(s.w, t); s.w.circle((lt - .4) / .6); L5.pop(s.b1, lt, .1, { bob: 1, s: .5 }); L5.pop(s.b2, lt, .2, { bob: 1, s: .5 }); s.lk.set(t, clamp((lt - s.k) / .5), .5); s.c.set(lt, s.k - .2); });

cut(N('nomsas 200 rand really leaves', 304.4), 'teal', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = bankPhone(S.sub, { x: 620, y: 560, s: .9, title: 'NOMSA · ACCOUNT', col: TEAL, rows: [['CORNER SHOP', '- R200', '#ffe8ec', RED], ['ON HOLD', 'R0']] }); const b = big(S, '- R200', { x: 1340, y: 420, size: 170, color: RED, width: 800 });
  const c = chip(S, 'NOW IT REALLY LEAVES', 1340, 620, '#fff', 50); return { p, b, c, k: at('really leaves') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 2, s: .9 }); s.b.set(lt, s.k - .2); s.c.set(lt, s.k); });

cut(N('siphos machine company collects', 307.8), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const r = L5.route(S.sub, { x: 960, y: 620, W: 1300, stations: [{ label: 'NOMSA\'S BANK', col: TEAL, icon: '3' }, { label: 'MACHINE CO.', col: BLUE, icon: '1' }, { label: 'SIPHO', col: ORANGE, icon: '◼' }] });
  const c1 = chip(S, 'COLLECTS', 610, 260, '#fff', 46); const c2 = chip(S, 'TAKES ITS FEE', 960, 260, GOLD, 46); const c3 = chip(S, 'PAYS SIPHO', 1310, 260, GREEN, 46);
  return { r, c1, c2, c3, k1: at('collects'), k2: at('takes its fee'), k3: at('pays him') };
}, (s, lt, t) => { tk(s.r, t); s.r.pkt(lt > s.k2 + .3 ? 'R194.71' : 'R200'); s.r.go(clamp((lt - s.k1) / (s.k3 - s.k1 + .6))); s.c1.set(lt, s.k1); s.c2.set(lt, s.k2); s.c3.set(lt, s.k3); });

cut(N('on yocos core plan a standard payout', 312.1), 'teal', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'yoco', { x: 480, y: 300, w: 440, h: 190 }); const b = big(S, '1–2 BUSINESS DAYS', { x: 1240, y: 330, size: 110, color: '#fff', width: 1100 });
  const r = rec(S, { x: 960, y: 720, w: 1300, source: 'Yoco, fees page', date: 'read 31 Dec 2026', quote: 'Standard & weekly payouts: Within 1–2 business days, or once a week', hl: ['Within 1–2 business days'] });
  return { lg, b, r, k: at('one to two') };
}, (s, lt) => { s.lg.set(lt, 0); s.b.set(lt, s.k - .2); s.r.set(lt, .5, { hlAt: [s.k] }); });

cut(N('look at the timing', 317.2), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const sw1 = L5.stopwatch(S.sub, { x: 560, y: 540, s: .8, col: RED, label: 'NOMSA' }); const sw2 = L5.stopwatch(S.sub, { x: 1360, y: 540, s: .8, col: GREEN, label: 'SIPHO' });
  const c1 = chip(S, 'GONE IN SECONDS', 560, 900, RED, 50); const c2 = chip(S, 'WAITS A DAY OR TWO', 1360, 900, GREEN, 50); return { sw1, sw2, c1, c2, k1: at('gone from'), k2: at('sipho waits') };
}, (s, lt, t) => { L5.pop(s.sw1, lt, 0, { bob: 2, s: .8 }); L5.pop(s.sw2, lt, .1, { bob: 2, s: .8 }); s.sw1.set(Math.min(lt, s.k1 + 1) * 6); s.sw2.set(lt * 2); s.c1.set(lt, s.k1); s.c2.set(lt, s.k2); });

cut(N('now imagine siphos finger slipped', 324.8), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 480, y: 1010, s: 1.25 }); const cm = L5.cardMachine(S.sub, { x: 1300, y: 560, s: .95, amount: 'R45' }); const st = L5.stamp(S.ui, 'OOPS', { x: 1650, y: 230, size: 80, col: RED, rot: 10 });
  const c = chip(S, 'R450 INSTEAD OF R45', 1300, 960, RED, 50); return { f, cm, st, c, k: at('450'), k2: at('instead') };
}, (s, lt, t) => { s.f.set(t, { pose: 'point', expr: 'smile' }); L5.pop(s.cm, lt, 0, { bob: 2, s: .95 }); tk(s.cm, t); s.cm.screen('amount', lt > s.k ? 'R450' : 'R45'); s.st.set(lt, s.k + .2); s.c.set(lt, s.k2); });

cut(N('under 500 rand so no pin', 330.9), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'R450 &lt; R500', { x: 960, y: 380, size: 160, color: '#fff' }); const st = L5.stamp(S.ui, 'NO PIN', { x: 960, y: 640, size: 120, col: GOLD, rot: -5 }); return { b, st, k: at('no pin') };
}, (s, lt) => { s.b.set(lt, 0); s.st.set(lt, s.k); });

cut(N('nomsa taps without looking', 333.5), 'ember', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 600, y: 1010, s: 1.3 }); const cm = L5.cardMachine(S.sub, { x: 1320, y: 560, s: .9, amount: 'R450', state: 'tap' }); const st = L5.stamp(S.ui, 'APPROVED', { x: 1320, y: 220, size: 80, col: GREEN, rot: -5 });
  return { f, cm, st, k: at('approved') };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'smile' }); L5.pop(s.cm, lt, 0, { bob: 2, s: .9 }); tk(s.cm, t); s.cm.waves(lt); if (lt > s.k) s.cm.screen('ok'); s.st.set(lt, s.k); });

cut(N('getting that 405 rand back', 337.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'R405', { x: 760, y: 420, size: 220, color: RED, width: 800 }); const hg = L5.hourglass(S.sub, { x: 1440, y: 560, s: .95 }); const c = chip(S, 'TO GET BACK', 760, 640, '#fff', 56);
  return { b, hg, c };
}, (s, lt, t) => { s.b.set(lt, .1); s.c.set(lt, .5); L5.pop(s.hg, lt, 0, { bob: 3, s: .95 }); tk(s.hg, t); s.hg.set(clamp(lt / 4)); });

cut(N('the easy way is a refund', 341.2), 'mint', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f1 = sipho(S.sub, { x: 600, y: 1010, s: 1.2 }); const f2 = nomsa(S.sub, { x: 1320, y: 1010, s: 1.2 }); const co = L5.coin(S.sub, { x: 0, y: 0, r: 46, label: 'R' }); f1.hold(1, co);
  const c = chip(S, 'EASY WAY: A REFUND FROM THE SHOP', 960, 230, GREEN, 50); const c2 = chip(S, 'IF HE AGREES', 960, 360, '#fff', 44); return { f1, f2, c, c2, k: at('if he agrees') };
}, (s, lt, t) => { s.f1.set(t, { pose: 'give', expr: 'smile' }); s.f2.set(t, { pose: 'stand', expr: 'smile', flip: true }); s.c.set(lt, .1); s.c2.set(lt, s.k - .1); });

cut(N('if he wont nomsa can dispute', 344.9), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 520, y: 1010, s: 1.2 }); const bk = L5.bankFront(S.sub, { x: 1360, y: 900, s: .8, roof: TEAL }); const c = chip(S, 'DISPUTE IT WITH HER BANK', 1360, 280, GOLD, 50);
  return { f, bk, c, k: at('dispute') };
}, (s, lt, t) => { s.f.set(t, { pose: 'point', expr: 'worried' }); L5.pop(s.bk, lt, 0, { bob: 1, s: .8 }); s.c.set(lt, s.k - .2); });

cut(N('the reserve banks word for that', 348.0), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'sarb', { x: 1600, y: 260, w: 240, h: 240 }); const b = big(S, 'CHARGEBACK', { x: 820, y: 230, size: 130, color: CYAN, width: 1100 });
  const r = rec(S, { x: 900, y: 650, w: 1350, source: 'SARB, Position paper on interchange (Dec 2022), 1.9', date: '', quote: 'Chargeback: A transaction performed by an issuing participant to refund the cardholder in the event that a cardholder and merchant are unable to agree…', hl: ['refund the cardholder', 'unable to agree'] });
  return { lg, b, r, k: at('chargeback'), k1: at('refunds her'), k2: at('cant agree') };
}, (s, lt) => { s.lg.set(lt, 0); s.b.set(lt, s.k - .2); s.r.set(lt, s.k + .2, { hlAt: [s.k1, s.k2] }); });

cut(N('but its paperwork questions', 354.2), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const dcs = [0, 1, 2].map(i => L5.doc(S.sub, { x: 480 + i * 230, y: 540 + i * 30, s: 1.0 - i * .05, title: ['FORM', 'DISPUTE', 'PROOF'][i] })); const hg = L5.hourglass(S.sub, { x: 1440, y: 560, s: .85 });
  const c1 = chip(S, 'PAPERWORK', 700, 940, '#fff', 44), c2 = chip(S, 'QUESTIONS', 1000, 940, '#fff', 44), c3 = chip(S, 'WAITING', 1440, 940, RED, 44); return { dcs, hg, cs: [c1, c2, c3], ks: [at('paperwork'), at('questions'), at('waiting')] };
}, (s, lt, t) => { s.dcs.forEach((d, i) => L5.pop(d, lt, i * .12, { bob: 2, s: 1 - i * .05, sway: 2 })); L5.pop(s.hg, lt, .3, { bob: 3, s: .85 }); tk(s.hg, t); s.hg.set(clamp(lt / 4)); s.cs.forEach((c, i) => c.set(lt, s.ks[i])); });

cut(N('money leaves in seconds', 357.7), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const ln = lanes(S.sub, { x: 960, y: 600 }); const b = big(S, 'LEAVES IN SECONDS. COMES BACK SLOWLY.', { x: 960, y: 180, size: 72, color: '#fff' }); const c = chip(S, 'THE WHOLE LESSON', 960, 950, GOLD, 50);
  return { ln, b, c, k: at('the whole lesson') };
}, (s, lt) => { s.ln.run(lt); s.b.set(lt, .1); s.c.set(lt, s.k - .2); });

// CH5 FRAUD (ember): the twist
cut(N('so is tapping dangerous', 364.3), 'ember', { ground: 'city', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const w = L5.warn(S.sub, { x: 640, y: 560, s: 1.2, label: '?' }); const b = big(S, 'IS TAPPING DANGEROUS?', { x: 1300, y: 420, size: 84, color: '#fff', width: 1000 }); const c = chip(S, "HERE'S THE TWIST", 1300, 600, GOLD, 54); cue(a + .1, 'whoosh', .22);
  return { w, b, c, k: at('twist') };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 4, s: 1.2 }); s.b.set(lt, .1); s.c.set(lt, s.k - .2); }, { chap: 1 });

cut(N('the south african banking risk', 367.7), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'sabric', { x: 1300, y: 420, w: 700, h: 212 }); const bk = L5.bankFront(S.sub, { x: 520, y: 900, s: .8, roof: '#0b2a4a' }); const sh = L5.shield(S.sub, { x: 520, y: 330, s: .5, col: TEAL, label: '!', fs: 120 });
  const c = chip(S, "BANKS' CRIME STATISTICS", 1300, 680, '#fff', 50); return { lg, bk, sh, c };
}, (s, lt) => { s.lg.set(lt, 0); L5.pop(s.bk, lt, .1, { bob: 1, s: .8 }); L5.pop(s.sh, lt, .3, { bob: 3, s: .5 }); s.c.set(lt, .5); });

cut(N('but it points to cardnotpresent', 378.6), 'ember', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 520, w: 1400, source: 'SABRIC, 2025 Annual Banking Crime Statistics', date: '4 Aug 2026', quote: 'Card Fraud losses increased by 18%, reaching R1.7 billion, with card-not-present fraud continuing to be one of the most significant fraud types affecting consumers.', hl: ['card-not-present fraud'] });
  return { r, k: at('cardnotpresent') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k] }); });

cut(N('thats when criminals use your card numbers', 382.7), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const lp = L5.phone(S.sub, { x: 1300, y: 560, s: .9, glow: RED, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#f6f8ff' }, g); sv('rect', { x: 0, y: 0, width: W, height: 110, fill: '#2a2f4a' }, g); L5.txt(g, 'CHECKOUT', { x: W / 2, y: 74, 'font-size': 38, fill: '#fff' });
    ['CARD NUMBER', 'EXPIRY', '3 DIGITS'].forEach((t, i) => { sv('rect', { x: 20, y: 160 + i * 130, width: W - 40, height: 90, rx: 14, fill: '#ffe8ec' }, g); L5.txt(g, t, { x: 40, y: 218 + i * 130, 'font-size': 26, fill: '#a02a3a', 'text-anchor': 'start' }); }); L5.txt(g, 'OUR DRAWING', { x: W / 2, y: H - 30, 'font-size': 22, fill: '#8a84a8' }); return null; } });
  const cd = L5.card(S.sub, { x: 560, y: 540, s: .9, col: PINK, label: 'NOT HERE' }); const st = L5.stamp(S.ui, 'NO CARD NEEDED', { x: 560, y: 840, size: 70, col: RED, rot: -5 }); return { lp, cd, st, k: at('without the card') };
}, (s, lt) => { L5.pop(s.lp, lt, 0, { bob: 2, s: .9 }); L5.pop(s.cd, lt, .1, { bob: 3, s: .9 }); s.cd.setAttribute('opacity', (1 - .7 * clamp((lt - s.k) / .5)).toFixed(2)); s.st.set(lt, s.k); });

cut(N('in other words thieves mostly', 386.9), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = photo(S, 'walkers', { x: 620, y: 470, w: 760, h: 500, rot: -2 }); const b = big(S, 'NOT IN THE QUEUE', { x: 1360, y: 380, size: 100, color: '#fff', width: 900 }); const c = chip(S, 'MOSTLY ONLINE', 1360, 560, GOLD, 54);
  return { ph, b, c };
}, (s, lt) => { s.ph.set(lt, 0); s.b.set(lt, .3); s.c.set(lt, .8); });

cut(N('theyre tricking people', 390.6), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 520, y: 1010, s: 1.2 }); const p = L5.phone(S.sub, { x: 0, y: 0, s: 1, w: 300, h: 600 }); f.hold(1, p); L5.T(p, 0, 0, 0, .3);
  const b = big(S, 'TRICKED INTO<br>GIVING THE NUMBERS', { x: 1300, y: 420, size: 90, color: '#fff', width: 1000 }); const st = L5.stamp(S.ui, 'SCAM', { x: 1300, y: 720, size: 100, col: RED, rot: -6 }); return { f, p, b, st };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'worried' }); s.b.set(lt, .2); s.st.set(lt, 1.2); });

cut(N('and if you tap twice by accident', 398.0), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = photo(S, 'tap', { x: 520, y: 500, w: 560, h: 760, rot: -2 }); const lg = logo(S, 'visa', { x: 1340, y: 280, w: 400, h: 172 });
  const r = rec(S, { x: 1320, y: 650, w: 900, source: 'Visa, "Visa contactless"', date: 'read 31 Dec 2026', quote: "And you won't be billed twice, even if you accidentally tap twice.", hl: ["won't be billed twice"] }); return { ph, lg, r, k: at('visa says'), k2: at('billed twice') };
}, (s, lt) => { s.ph.set(lt, 0); s.lg.set(lt, s.k - .2); s.r.set(lt, s.k, { hlAt: [s.k2] }); });

cut(N('so the tap itself is well protected', 402.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const ph = photo(S, 'lock', { x: 600, y: 500, w: 760, h: 500, rot: 2 }); const sh = L5.shield(S.sub, { x: 1380, y: 500, s: .9, col: TEAL, label: '✓', fs: 140 }); const c = chip(S, 'THE TAP: WELL PROTECTED', 1380, 860, '#fff', 48);
  return { ph, sh, c };
}, (s, lt) => { s.ph.set(lt, 0); L5.pop(s.sh, lt, .2, { bob: 3, s: .9 }); s.c.set(lt, .6); });

cut(N('the weak point is usually us', 405.1), 'ember', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 520, y: 1010, s: 1.25 }); const b = big(S, 'THE WEAK POINT: US', { x: 1320, y: 220, size: 90, color: GOLD, width: 1000 });
  const cs = ['NOT LOOKING AT THE SCREEN', 'NOT CHECKING THE MESSAGE', 'NUMBERS TO THE WRONG PERSON'].map((t, i) => chip(S, '✕ ' + t, 1320, 420 + i * 150, '#fff', 44)); return { f, b, cs, ks: [at('not looking'), at('not checking'), at('giving the numbers')] };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'worried' }); s.b.set(lt, 0); s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .1)); });

// CH6 WHAT THIS MEANS FOR YOU (mint): four habits
cut(N('so what does this mean for you', 413.3), 'mint', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 600, y: 1010, s: 1.3 }); const b = big(S, 'WHAT THIS MEANS<br>FOR YOU', { x: 1320, y: 420, size: 100, color: '#fff', width: 1000 }); const c = chip(S, '4 HABITS · 1 SECOND EACH', 1320, 680, GOLD, 50); cue(a + .1, 'whoosh', .22);
  return { f, b, c, k: at('four habits') };
}, (s, lt, t) => { s.f.set(t, { pose: 'present', expr: 'smile' }); s.b.set(lt, .1); s.c.set(lt, s.k - .2); }, { chap: 1 });

cut(N('one look at the amount', 418.2), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.07 }, stars: 30 }, (S, at, a) => {
  const cm = L5.cardMachine(S.sub, { x: 600, y: 560, s: 1.0, amount: 'R45', state: 'amount' }); const ln = L5.lens(S.sub, { x: 640, y: 420, s: .8 }); const c = chip(S, 'HABIT 1', 1340, 300, GOLD, 60);
  const b = big(S, 'LOOK AT THE AMOUNT<br>BEFORE YOU TAP', { x: 1340, y: 540, size: 80, color: '#fff', width: 900 }); return { cm, ln, c, b };
}, (s, lt, t) => { L5.pop(s.cm, lt, 0, { bob: 2 }); tk(s.cm, t); L5.T(s.ln, 600 + Math.sin(lt * 1.3) * 30, 430, 0, .8); s.c.set(lt, 0); s.b.set(lt, .4); });

cut(N('approval is instant', 422.3), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ph = photo(S, 'tapblue', { x: 620, y: 500, w: 800, h: 520, rot: -2 }); const sw = L5.stopwatch(S.sub, { x: 1420, y: 520, s: .7, col: GOLD, label: '1 s' }); const c = chip(S, 'APPROVAL IS INSTANT', 1420, 880, '#fff', 46);
  return { ph, sw, c };
}, (s, lt, t) => { s.ph.set(lt, 0); L5.pop(s.sw, lt, .2, { bob: 2, s: .7 }); tk(s.sw, t); s.sw.set(-1 + clamp(lt / 3)); s.c.set(lt, .5); });

cut(N('two know your 500 rand line', 427.0), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const c = chip(S, 'HABIT 2', 960, 200, GOLD, 60); const b = big(S, 'KNOW YOUR R500 LINE', { x: 960, y: 380, size: 110, color: '#fff' }); const pg = L5.progress(S.sub, { x: 960, y: 700, w: 1300, max: 800, line: 500, lineLabel: 'PIN FROM HERE', col: TEAL, ok: GOLD });
  return { c, b, pg, k: at('under it') };
}, (s, lt) => { s.c.set(lt, 0); s.b.set(lt, .3); s.pg.set(lerp(0, 450, E.ioC(clamp(lt / 2.5)))); tk(s.pg, lt); });

cut(N('many banking apps let you set', 432.4), 'mint', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = bankPhone(S.sub, { x: 620, y: 560, s: .9, title: 'CARD LIMITS', col: TEAL, rows: [['DAILY CARD LIMIT', 'R1 500'], ['TAP TO PAY', 'ON', '#e6fff0', '#108064'], ['ONLINE', 'ON']] }); const c = chip(S, 'SET YOUR OWN CARD LIMITS', 1360, 380, '#fff', 50);
  const c2 = chip(S, 'A LOST CARD CAN\'T SPEND MUCH', 1360, 520, GOLD, 46); return { p, c, c2, k: at('lost card') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 2, s: .9 }); s.c.set(lt, .2); s.c2.set(lt, s.k - .2); });

cut(N('three turn on transaction notifications', 437.4), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const ph = photo(S, 'phone', { x: 620, y: 520, w: 820, h: 540, rot: -2 }); const c = chip(S, 'HABIT 3', 1380, 300, GOLD, 60); const b = big(S, 'TURN ON<br>NOTIFICATIONS', { x: 1380, y: 540, size: 90, color: '#fff', width: 800 });
  return { ph, c, b };
}, (s, lt) => { s.ph.set(lt, 0); s.c.set(lt, 0); s.b.set(lt, .4); });

cut(N('if 450 rand shows up', 441.7), 'mint', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 520, y: 1010, s: 1.25 }); const p = L5.phone(S.sub, { x: 0, y: 0, s: 1, w: 300, h: 600 }); f.hold(1, p); L5.T(p, 0, 0, 0, .3);
  const n = notif(S, 'CARD PURCHASE · CORNER SHOP · <span style="color:#ff3d5a">R450.00</span>', { x: 1280, y: 220, w: 980 }); const c = chip(S, 'YOU EXPECTED R45', 1280, 560, GOLD, 50);
  const ti = L5.till(S.sub, { x: 1400, y: 880, s: .6, screen: 'R45.00' }); return { f, n, c, ti, k: at('expected') };
}, (s, lt, t) => { s.f.set(t, { pose: 'phone', expr: 'worried' }); s.n.set(lt, .1); s.c.set(lt, s.k - .2); L5.pop(s.ti, lt, s.k + .3, { bob: 2, s: .6 }); });

cut(N('a refund from the shop today', 448.1), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const b1 = big(S, 'REFUND TODAY', { x: 560, y: 460, size: 100, color: GREEN, width: 800 }); const b2 = big(S, 'DISPUTE NEXT WEEK', { x: 1360, y: 460, size: 80, color: '#ffffffaa', width: 800 }); const st = L5.stamp(S.ui, 'BEATS', { x: 960, y: 700, size: 90, col: GOLD, rot: -4 });
  return { b1, b2, st, k: at('beats') };
}, (s, lt) => { s.b1.set(lt, .1); s.st.set(lt, s.k); s.b2.set(lt, s.k + .3); });

cut(N('four never give anyone', 451.6), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = chip(S, 'HABIT 4 · NEVER GIVE ANYONE', 960, 200, GOLD, 56); const cd = L5.card(S.sub, { x: 560, y: 580, s: .85, col: PINK, label: 'CARD NUMBER' }); const b = big(S, '•••', { x: 1100, y: 560, size: 140, color: '#fff', width: 400 });
  const ot = big(S, 'OTP', { x: 1500, y: 560, size: 120, color: '#fff', width: 400 }); const xs = [760, 1210, 1610].map(x => L5.stamp(S.ui, '✕', { x, y: 420, size: 64, col: RED, rot: 0 }));
  return { c, cd, b, ot, xs, ks: [at('card number'), at('three digits'), at('onetime pin')] };
}, (s, lt) => { s.c.set(lt, 0); L5.pop(s.cd, lt, s.ks[0] - .4, { bob: 2, s: .85 }); s.b.set(lt, s.ks[1] - .3); s.ot.set(lt, s.ks[2] - .3); s.xs.forEach((x, i) => x.set(lt, s.ks[i] + .4)); });

cut(N('your bank wont ask for them', 457.6), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 560, s: .85, glow: RED, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#1b1f3a' }, g); L5.txt(g, 'INCOMING CALL', { x: W / 2, y: 140, 'font-size': 32, fill: '#ffffff' }); L5.txt(g, '"YOUR BANK"', { x: W / 2, y: 260, 'font-size': 44, fill: GOLD }); sv('circle', { cx: W * .3, cy: H - 140, r: 56, fill: RED }, g); sv('circle', { cx: W * .7, cy: H - 140, r: 56, fill: GREEN }, g); return null; } });
  const st = L5.stamp(S.ui, 'HANG UP', { x: 1340, y: 420, size: 110, col: RED, rot: -6 }); const c = chip(S, 'BANKS WON\'T ASK FOR THESE ON THE PHONE', 1340, 680, '#fff', 40); return { p, st, c };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 2, s: .85, r: Math.sin(lt * 30) * 1.5 }); s.st.set(lt, .5); s.c.set(lt, .2); });

cut(N('and remember sipho', 459.6), 'sunset', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 1300, y: 900, s: .9, sign: 'CORNER SHOP', col: ORANGE }); const f = sipho(S.sub, { x: 520, y: 1010, s: 1.3 }); const c = chip(S, 'HE PAYS A FEW RAND PER TAP', 1300, 250, GOLD, 50);
  return { sh, f, c, k: at('he pays') };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 2, s: .9 }); s.f.set(t, { pose: 'wave', expr: 'smile' }); s.c.set(lt, s.k - .2); });

cut(N('thats the price of being able', 465.0), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const ph = photo(S, 'till', { x: 620, y: 500, w: 780, h: 520, rot: 2 }); const b = big(S, 'THE PRICE OF<br>SAYING YES TO CARDS', { x: 1380, y: 480, size: 76, color: '#fff', width: 800 }); return { ph, b };
}, (s, lt) => { s.ph.set(lt, 0); s.b.set(lt, .3); });

// RECAP (purple)
cut(N('heres the recap', 469.7), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const c = chip(S, 'RECAP', 960, 200, GOLD, 64); const b = big(S, 'A TAP IS A MESSAGE,<br>NOT MONEY', { x: 960, y: 520, size: 110, color: '#fff' }); return { c, b, k: at('a tap is') };
}, (s, lt) => { s.c.set(lt, 0); s.b.set(lt, s.k - .2); });

cut(N('it travels through three companies', 473.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const r = L5.route(S.sub, { x: 960, y: 620, W: 1450, stations: [{ label: 'SHOP', col: ORANGE, icon: '◼' }, { label: 'MACHINE CO.', col: BLUE, icon: '1' }, { label: 'NETWORK', col: LILAC, icon: '2' }, { label: 'YOUR BANK', col: TEAL, icon: '3' }] });
  const c = chip(S, '3 COMPANIES AND BACK · SECONDS', 960, 200, '#fff', 54); return { r, c };
}, (s, lt, t) => { tk(s.r, t); s.r.pkt('R200'); s.r.go(clamp(lt / 3) * 2); s.c.set(lt, 0); });

cut(N('the shop pays the fee', 476.6), 'purple', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 560, y: 540, r: 190, label: 'R100' }); const b = big(S, '≈ R2.65', { x: 1340, y: 400, size: 170, color: GOLD, width: 800 }); const lg = logo(S, 'yoco', { x: 1340, y: 700, w: 380, h: 165, caption: 'CORE PLAN, INCL. VAT' });
  return { co, b, lg, k: at('2 rand 65'), ky: at('yocos core') };
}, (s, lt) => { L5.T(s.co, 560, 540 + Math.sin(lt * 2) * 6, 0, 1); s.b.set(lt, s.k - .2); s.lg.set(lt, s.ky - .2); });

cut(N('your money leaves fast', 482.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const ln = lanes(S.sub, { x: 960, y: 520, w: 1200 }); const st = L5.stamp(S.ui, 'CHECK BEFORE YOU TAP', { x: 960, y: 900, size: 84, col: GOLD, rot: -3 }); return { ln, st, k: at('so check') };
}, (s, lt) => { s.ln.run(lt); s.st.set(lt, s.k); });

cut(N('tapping makes spending easy', 487.2), 'teal', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = photo(S, 'aisle', { x: 620, y: 480, w: 760, h: 500, rot: -2 }); const b = big(S, 'EASY TAPS =<br>EASY SPENDING', { x: 1380, y: 440, size: 90, color: '#fff', width: 800 }); return { ph, b };
}, (s, lt) => { s.ph.set(lt, 0); s.b.set(lt, .3); });

cut(N('our guide to the fifty', 492.0), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const sp = L5.splitter(S.sub, { x: 960, y: 250, s: .72, pay: 'YOUR PAY', parts: [{ pct: 50, label: 'NEEDS', val: '', col: TEAL }, { pct: 30, label: 'WANTS', val: '', col: PINK }, { pct: 20, label: 'FUTURE', val: '', col: GOLD }] });
  const c = chip(S, 'NEXT: THE 50/30/20 BUDGET GUIDE', 960, 120, GOLD, 52); return { sp, c };
}, (s, lt, t) => { s.sp.flow && s.sp.flow(t, 1); s.sp.fill && s.sp.fill(clamp(lt / 3)); s.c.set(lt, .1); });

cut(N('if this helped subscribe', 497.7), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 960, y: 440, r: 170, label: '0' }); const b = big(S, 'A FULL GUIDE EVERY WEEK', { x: 960, y: 740, size: 86, color: GOLD }); const c = chip(S, 'SUBSCRIBE', 960, 880, RED, 56); return { co, b, c };
}, (s, lt) => { L5.T(s.co, 960, 440 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.4))); s.b.set(lt, .2); s.c.set(lt, .5); });


// ---------- splits (no shot over ~6 s) ----------
cut(N('but take days to come back', 24.3), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const hg = L5.hourglass(S.sub, { x: 600, y: 560, s: 1.0 }); const b = big(S, 'DAYS TO COME BACK', { x: 1300, y: 420, size: 100, color: RED, width: 1000 }); const c = chip(S, 'WHEN SOMETHING GOES WRONG', 1300, 620, '#fff', 48);
  return { hg, b, c, k: at('something goes wrong') };
}, (s, lt, t) => { L5.pop(s.hg, lt, 0, { bob: 3 }); tk(s.hg, t); s.hg.set(clamp(lt / 3)); s.b.set(lt, .1); s.c.set(lt, s.k - .3); });

cut(N('but it is not free', 31.7), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 560, y: 540, r: 170, label: 'R5.29' }); const st = L5.stamp(S.ui, 'BUT NOT FREE', { x: 1300, y: 500, size: 110, col: RED, rot: -6 }); return { co, st, k: at('not free') };
}, (s, lt) => { L5.T(s.co, 560, 540 + Math.sin(lt * 2) * 6, 0, 1, .5 + .5 * Math.abs(Math.cos(lt * 2))); s.st.set(lt, s.k - .1); });

cut(N('and four habits that keep', 48.6), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 600, y: 560, s: .95, col: TEAL, label: '4', fs: 160 }); const b = big(S, '4 HABITS', { x: 1320, y: 420, size: 150, color: '#fff', width: 800 }); const c = chip(S, 'THAT KEEP YOUR CARD SAFE', 1320, 620, GOLD, 50);
  return { sh, b, c };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 3, s: .95 }); s.b.set(lt, .1); s.c.set(lt, .4); });

cut(N('so you cant pay by accident', 76.6), 'navy', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 1500, y: 1010, s: 1.1 }); const ct = counter(S.sub, { x: 640, y: 800, s: .7, items: false }); const cm = L5.cardMachine(S.sub, { x: 640, y: 640, s: .5, amount: 'R200', state: 'tap' });
  const lk = L5.grp(S.sub, 0, 0, 1); sv('path', { d: 'M800,600 L1380,600', stroke: '#ffffff', 'stroke-width': 8, 'stroke-dasharray': '20 20', opacity: .6 }, lk); const st = L5.stamp(S.ui, 'TOO FAR', { x: 1090, y: 470, size: 80, col: RED, rot: -4 });
  const c = chip(S, "CAN'T PAY FROM ACROSS THE SHOP", 960, 180, '#fff', 50); return { f, ct, cm, st, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'stand', expr: 'smile', flip: true }); L5.pop(s.ct, lt, 0, { bob: 1, s: .7 }); L5.pop(s.cm, lt, 0, { bob: 2, s: .5 }); tk(s.cm, t); s.cm.waves(lt); s.st.set(lt, .6); s.c.set(lt, .2); });

cut(N('is there 200 rand in the account', 155.5), 'teal', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = bankPhone(S.sub, { x: 620, y: 560, s: .9, title: 'NOMSA · ACCOUNT', col: TEAL, rows: [['AVAILABLE', 'R1 250'], ['THIS PAYMENT', 'R200', '#fff1c4', '#c07a00']] }); const b = big(S, 'R200 THERE? ✓', { x: 1340, y: 460, size: 110, color: GREEN, width: 900 });
  return { p, b };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 2, s: .9 }); s.b.set(lt, .4); });

cut(N('does this look like something', 157.9), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 520, y: 1010, s: 1.2 }); const cs = ['GROCERIES ✓', 'HER USUAL SHOP ✓', 'NORMAL AMOUNT ✓'].map((t, i) => chip(S, t, 1320, 340 + i * 160, '#fff', 52)); const st = L5.stamp(S.ui, 'NORMAL', { x: 1320, y: 860, size: 80, col: GREEN, rot: -4 });
  return { f, cs, st };
}, (s, lt, t) => { s.f.set(t, { pose: 'stand', expr: 'smile' }); s.cs.forEach((c, i) => c.set(lt, .2 + i * .4)); s.st.set(lt, 1.8); });

cut(N('for issuing her card and carrying', 238.6), 'teal', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const bk = L5.bankFront(S.sub, { x: 560, y: 900, s: .8, roof: TEAL }); const cd = L5.card(S.sub, { x: 1300, y: 420, s: .8, col: PINK, label: 'ISSUED BY HER BANK' }); const sh = L5.shield(S.sub, { x: 1300, y: 800, s: .45, col: GOLD, label: 'RISK', fs: 80 });
  const c1 = chip(S, 'ISSUING THE CARD', 1300, 200, '#fff', 46); return { bk, cd, sh, c1, k: at('carrying') };
}, (s, lt) => { L5.pop(s.bk, lt, 0, { bob: 1, s: .8 }); L5.pop(s.cd, lt, .1, { bob: 3, s: .8, sway: 2 }); L5.pop(s.sh, lt, s.k, { bob: 2, s: .45 }); s.c1.set(lt, .2); });

cut(N('including the card network', 255.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const g = L5.globe(S.sub, { x: 600, y: 580, s: .65 }); const lg1 = logo(S, 'visa', { x: 1340, y: 380, w: 380, h: 165 }); const lg2 = logo(S, 'mc', { x: 1340, y: 700, w: 240, h: 190 }); const c = chip(S, 'THE CARD NETWORK', 600, 960, '#fff', 46);
  return { g, lg1, lg2, c };
}, (s, lt, t) => { tk(s.g, t); s.lg1.set(lt, .1); s.lg2.set(lt, .3); s.c.set(lt, .2); });

cut(N('and shops pay their costs', 289.3), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const pt = L5.priceTag(S.sub, { x: 1420, y: 240, s: 1.2, text: 'R18' }); const lf = L5.loaf(S.sub, { x: 860, y: 820, s: .8 }); const c = chip(S, 'COSTS ARE PAID FROM PRICES', 960, 960, GOLD, 50);
  return { pt, lf, c };
}, (s, lt, t) => { tk(s.pt, t); tk(s.lf, t); L5.pop(s.lf, lt, 0, { bob: 2, s: .8 }); s.c.set(lt, .4); });

cut(N('a tap is free for you but someone', 294.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const cd = L5.card(S.sub, { x: 560, y: 560, s: .9, col: PINK, label: 'TAP' }); const sh = L5.shop(S.sub, { x: 1360, y: 900, s: .7, sign: 'CORNER SHOP', col: ORANGE }); const b = big(S, 'SOMEONE ALWAYS PAYS', { x: 960, y: 200, size: 96, color: GOLD });
  return { cd, sh, b, k: at('someone') };
}, (s, lt) => { L5.pop(s.cd, lt, 0, { bob: 3, s: .9 }); L5.pop(s.sh, lt, .2, { bob: 2, s: .7 }); s.b.set(lt, s.k - .2); });

cut(N('sipho waits a day or two', 322.2), 'teal', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = sipho(S.sub, { x: 560, y: 1010, s: 1.3 }); const w = L5.wallCal(S.sub, { x: 1340, y: 540, s: .8, month: 'PAYOUT', day: '1–2', wd: 'BUSINESS DAYS', col: BLUE, ring: GOLD }); return { f, w };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'smile' }); L5.pop(s.w, lt, 0, { bob: 2, s: .8 }); tk(s.w, t); s.w.circle((lt - .5) / .7); });

cut(N('thats the whole lesson in one picture', 361.5), 'purple', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const sw = L5.stopwatch(S.sub, { x: 560, y: 560, s: .8, col: GREEN, label: 'OUT' }); const hg = L5.hourglass(S.sub, { x: 1360, y: 560, s: .9 }); const b = big(S, 'ONE PICTURE', { x: 960, y: 170, size: 96, color: GOLD });
  return { sw, hg, b };
}, (s, lt, t) => { L5.pop(s.sw, lt, 0, { bob: 2, s: .8 }); tk(s.sw, t); s.sw.set(lt * 20); L5.pop(s.hg, lt, .1, { bob: 2, s: .9 }); tk(s.hg, t); s.hg.set(clamp(lt / 5)); s.b.set(lt, .1); });

cut(N('says card fraud losses rose', 372.3), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const n = counterNum(S, { x: 960, y: 380, size: 180, color: RED, from: 0, to: 1.7, fmt: v => 'R' + v.toFixed(1) + ' BILLION' }); const c = chip(S, 'CARD FRAUD LOSSES · 2025', 960, 600, '#fff', 56); const c2 = chip(S, '▲ 18% IN A YEAR', 960, 740, GOLD, 56);
  const lg = logo(S, 'sabric', { x: 960, y: 930, w: 420, h: 128 }); return { n, c, c2, lg, k: at('18 percent'), kb: at('17 billion') };
}, (s, lt) => { s.n.set(lt, 0); s.n.run(lt, .2, 1.2); s.c.set(lt, .2); s.c2.set(lt, s.k - .1); s.lg.set(lt, 0); });

cut(N('the long number the three digits', 393.5), 'ember', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cd = L5.card(S.sub, { x: 600, y: 560, s: 1.1, col: '#2a2f4a', label: 'BACK · 3 DIGITS ▢▢▢' }); const p = bankPhone(S.sub, { x: 1380, y: 560, s: .75, title: 'SMS', col: '#5a6ad8', rows: [['YOUR OTP', '•••• ••', '#fff1c4', '#c07a00']] });
  const st = L5.stamp(S.ui, 'KEEP THESE', { x: 960, y: 900, size: 80, col: GOLD, rot: -3 }); return { cd, p, st, k: at('onetime pin') };
}, (s, lt) => { L5.pop(s.cd, lt, 0, { bob: 3, s: 1.1, sway: 2 }); L5.pop(s.p, lt, s.k - .3, { bob: 2, s: .75 }); s.st.set(lt, s.k + .6); });

cut(N('not checking the message', 409.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const p = bankPhone(S.sub, { x: 620, y: 560, s: .85, title: '3 UNREAD', col: RED, rows: [['CARD PURCHASE', 'R450'], ['CARD PURCHASE', 'R200'], ['OTP', '••••']] }); const c = chip(S, 'UNREAD MESSAGES', 1340, 380, '#fff', 50);
  const c2 = chip(S, 'NUMBERS TO THE WRONG PERSON', 1340, 540, RED, 46); return { p, c, c2, k: at('giving') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 2, s: .85 }); s.c.set(lt, .1); s.c2.set(lt, s.k - .1); });

cut(N('go back to the till', 445.9), 'mint', { ground: 'city', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = nomsa(S.sub, { x: 600, y: 1010, s: 1.2 }); const sh = L5.shop(S.sub, { x: 1360, y: 900, s: .8, sign: 'CORNER SHOP', col: ORANGE }); const c = chip(S, 'GO BACK WHILE YOU\'RE STILL THERE', 960, 200, GOLD, 50);
  return { f, sh, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'stand', expr: 'smile', walk: lt }); L5.pop(s.sh, lt, 0, { bob: 2, s: .8 }); s.c.set(lt, .2); });

cut(N('new shorts every day', 500.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 70 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 960, y: 560, s: .8, glow: GOLD, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#1b1533' }, g); L5.txt(g, 'MONEY FROM ZERO', { x: W / 2, y: 120, 'font-size': 36, fill: GOLD }); L5.txt(g, 'SHORTS · DAILY', { x: W / 2, y: 260, 'font-size': 40, fill: '#fff' }); L5.txt(g, 'GUIDES · WEEKLY', { x: W / 2, y: 360, 'font-size': 40, fill: '#fff' }); return null; } });
  const c = chip(S, 'NEW SHORTS EVERY DAY', 960, 160, '#fff', 54); return { p, c };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 2, s: .8 }); s.c.set(lt, .1); });

cut(N('this is general information', 504.2), 'night', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 960, y: 420, r: 150, label: '0' }); const b = big(S, 'GENERAL INFORMATION,<br>NOT FINANCIAL ADVICE', { x: 960, y: 760, size: 72, color: '#fff' }); return { co, b };
}, (s, lt) => { L5.T(s.co, 960, 420 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2))); s.b.set(lt, .2); });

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
const T_END_A = N('this is general information', 504.6);
const T_MINE = N('so what does this mean for you', 413.3);
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 52 || (t > T_MINE && t < T_END_A)) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
const CH = ['now the message leaves', 'lets follow the money', 'now the second half', 'so is tapping dangerous', 'so what does this mean'].map((p, i) => N(p, [113.5, 194.9, 298.8, 364.3, 413.3][i]));
window.META = { music: { style: 'doc', drop: N('lets start from zero', 51.6), end: END, breaks: [[CH[0], CH[0] + 1.4], [CH[1], CH[1] + 1.6], [CH[2], CH[2] + 1.4], [CH[3], CH[3] + 1.6], [CH[4], CH[4] + 1.4]] } };
