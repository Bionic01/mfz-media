/* Money From Zero main23: Medical aid vs hospital plan vs gap cover: the R20,000 specialist gap (how-to, Look v5 bright flat 2D).
   Shape: a comparison (one hospital night, three kinds of cover), not main21's single-budget walk-through. One cut() per shot, timed with N(phrase, near).
   Lindiwe is an illustration. No real people drawn (generic figures only), no real banknotes, generic hospitals (a plain "H" tile, never a red cross
   or a hospital group's name), generic phones and cards. Real logos only while the voice names the body (identify only): Council for Medical Schemes
   (cropped from its own Annual Report 2025/26 cover), Discovery (its own site SVG), Bonitas (its own site file), SARS (Rodney's Drive folder).
   Real documents: the CMS annual report cover, National Treasury's Demarcation Regulations annexure (2026 escalation table) and Discovery Gap Cover's
   2027 premium table (cropped tables only, no people). Photos: Unsplash License, credited on the card and in the description (SOURCES.md).
   New in engine/look5.js for this video: hospital, bed, envelope, umbrella, gapBars (the recurring diagram), bridge (its second form), stetho. */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main23_medical_aid/';
const IMG = BASE + 'img/';
const WORDS = C.loadJSON(BASE + 'words_all.json');
const VW = WORDS.map(w => ({ w: w[0].toLowerCase().replace(/[^a-z0-9]/g, ''), a: w[1], b: w[2] }));
function N(phrase, near = 0, min = -1) {
  const k = phrase.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean); let best = null;
  for (let i = 0; i < VW.length; i++) { if (VW[i].a < min) continue; let ok = true; for (let j = 0; j < k.length; j++) if (!VW[i + j] || VW[i + j].w !== k[j]) { ok = false; break; } if (ok && (!best || Math.abs(VW[i].a - near) < Math.abs(best.a - near))) best = VW[i]; }
  if (!best) { console.warn('word not found: ' + phrase + ' near ' + near); return near; } return best.a;
}
C.initFX({ grain: .06, vignette: .32 });
const GOLD = L5.accent(); const RED = '#ff3d5a', GREEN = '#3fe68a', CYAN = '#47e3ff', PINK = '#ff5fa2', ORANGE = '#ff8f3a', YEL = '#ffd84a', LILAC = '#b48aff', BLUE = '#3a8ad8', TEAL = '#3fe6c8';
const CUTS = [];
function cut(a, pal, so, build, upd, opts = {}) { CUTS.push({ a, pal, so, build, upd, opts }); }
const tk = (o, t, ...r) => o && o.tick && o.tick(t, ...r);
const chip = (S, text, x, y, bg, size = 60) => L5.tag(S.ui, text, { x, y, size, bg });
const small = (S, text, x, y) => L5.tag(S.ui, text, { x, y, size: 30, bg: 'rgba(255,255,255,.9)' });
const big = (S, html, o) => L5.big(S.ui, html, o);
const rec = (S, o) => L5.receipt(S.ui, o);
const FLAG = (S, code, x, y, r = 40) => { const g = L5.grp(S.sub, x, y, 1); C.flag(g, S.sub.defs, code, { r }); return g; };
const LOGO = { cms: [IMG + 'logo_cms.png', 300, 400, '#ffffff'], disc: [IMG + 'logo_discovery.png', 560, 240, '#ffffff'], bon: [IMG + 'logo_bonitas_tile.png', 330, 330, '#c41e3a'], sars: [IMG + 'logo_sars.png', 520, 260, '#ffffff'] };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k][0], Object.assign({ w: LOGO[k][1], h: LOGO[k][2], bg: LOGO[k][3] }, o));
const PH = {
  jac: ['ph_jacaranda.jpg', 'Pretoria. Photo: Sincerely Media / Unsplash'], ptaclock: ['ph_pta_clock.jpg', 'Pretoria. Photo: Gauta Nkwe / Unsplash'], up: ['ph_up.jpg', 'Hatfield, Pretoria. Photo: Tim Kelly / Unsplash'],
  ward: ['ph_bed.jpg', 'A hospital ward. Photo: Adhy Savala / Unsplash'], corr: ['ph_bed2.jpg', 'A hospital corridor. Photo: Miguel Ausejo / Unsplash'], corr2: ['ph_corridor2.jpg', 'A hospital corridor. Photo: Tasha Kostyuk / Unsplash'],
  corr3: ['ph_corridor.jpg', 'A hospital corridor, Canada. Photo: Cory Mogk / Unsplash'], steth: ['ph_steth.jpg', 'Photo: pina messina / Unsplash'], steth2: ['ph_steth2.jpg', 'Photo: Kristine Wook / Unsplash'],
  pen: ['ph_pen.jpg', 'Photo: Ashraf Ali / Unsplash'], phone: ['ph_phone.jpg', 'Photo: Gilles Lambert / Unsplash'], cal: ['ph_cal.jpg', 'Photo: Maddi Bazzocco / Unsplash'],
  hwy: ['ph_hwy.jpg', 'Johannesburg. Photo: Tembinkosi Sikupela / Unsplash'], tap: ['ph_tap.jpg', 'Photo: SumUp / Unsplash'] };
const photo = (S, k, o = {}) => L5.photo(S.ui, IMG + PH[k][0], Object.assign({ credit: PH[k][1] }, o));
const docImg = (S, file, credit, o = {}) => L5.photo(S.ui, IMG + file, Object.assign({ border: '#ffffff', credit }, o));
// ---------- people ----------
const lindiwe = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#5e3b24', shirt: '#ffd84a', pants: '#2a2f6a', female: true, hair: 'bun', hairC: '#140c08', seed: 11 }, o));
const sister = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#6b4429', shirt: '#ff5fa2', pants: '#22305e', female: true, hairC: '#1a1010', seed: 4 }, o));
const doctor = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#8a5a3c', shirt: '#f4f6ff', pants: '#2a3a6a', build: 'broad', badge: CYAN, seed: 9 }, o));
const doctor2 = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#c48a64', shirt: '#3fe6c8', pants: '#1f4f5a', female: true, hair: 'bun', hairC: '#3a2414', badge: PINK, seed: 15 }, o));
const person = (L, seed, shirt, o = {}) => L5.figure(L, Object.assign({ seed, shirt, pants: ['#22305e', '#3a1f5a', '#1f4f5a'][seed % 3] }, o));
const R = v => 'R' + Math.round(v).toLocaleString('en-ZA').replace(/[,\u00a0]/g, ' ');
// ---------- local helpers ----------
/** a generic medical scheme membership card (our own design, no scheme name) */
const mcard = (L, o = {}) => L5.card(L, Object.assign({ col: '#3a8ad8', label: 'MEDICAL AID' }, o));
/** a phone with a simple list screen (our own drawing; never a scheme's app) */
function listPhone(L, { x = 960, y = 560, s = 1, title = 'BENEFITS', rows = [], col = '#0a7a8c', w = 420, h = 760 } = {}) {
  return L5.phone(L, { x, y, s, w, h, glow: col, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#f6f8ff' }, g); sv('rect', { x: 0, y: 0, width: W, height: 120, fill: col }, g);
    L5.txt(g, title, { x: W / 2, y: 82, 'font-size': 40, fill: '#ffffff' });
    rows.forEach((r, i) => { const yy = 200 + i * 104; sv('rect', { x: 18, y: yy - 58, width: W - 36, height: 88, rx: 16, fill: r[2] || '#e9ecff' }, g); L5.txt(g, r[0], { x: 38, y: yy, 'font-size': 32, fill: '#3a3550', 'text-anchor': 'start' }); L5.txt(g, r[1], { x: W - 38, y: yy, 'font-size': 38, fill: r[3] || '#1b1533', 'text-anchor': 'end' }); });
    return null; } });
}
/** price list clipboard: the scheme rate (a doc with a rate line) */
function rateSheet(L, { x = 960, y = 540, s = 1, title = 'SCHEME RATE', line = 'SURGEON + ANAESTHETIST', val = 'R10 000', col = '#3a8ad8' } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); sv('rect', { x: -250, y: -330, width: 520, height: 680, rx: 30, fill: '#000', opacity: .28 }, g);
  sv('rect', { x: -260, y: -340, width: 520, height: 680, rx: 30, fill: L5.fill(d, '#c98a4a') }, g); sv('rect', { x: -225, y: -300, width: 450, height: 610, rx: 16, fill: '#fffdf6' }, g);
  sv('rect', { x: -90, y: -370, width: 180, height: 70, rx: 18, fill: L5.fill(d, '#9aa6c8') }, g); L5.txt(g, title, { x: 0, y: -210, 'font-size': 52, fill: col });
  for (let i = 0; i < 4; i++) sv('rect', { x: -180, y: -150 + i * 50, width: 360 - (i % 2) * 80, height: 18, rx: 9, fill: '#d9d4ee' }, g);
  L5.txt(g, line, { x: 0, y: 110, 'font-size': 32, fill: '#3a3550' }); g.val = L5.txt(g, val, { x: 0, y: 230, 'font-size': 100, fill: '#1b1533' }); return g;
}
/** a row of three "ways": labelled gapBars side by side (the comparison) */
function threeWays(S, { y = 930, s = .62, gap = 560, ways = [], hl = -1 } = {}) {
  return ways.map((w, i) => { const gb = L5.gapBars(S.sub, { x: 960 + (i - 1) * gap - 90, y, s, payLabel: 'PAID', gapLabel: 'SHE OWES' }); const c = L5.tag(S.ui, w.label, { x: 960 + (i - 1) * gap, y: y + 70, size: 34, bg: w.bg || '#fff' }); return { gb, c, w }; });
}
// =====================================================================================================================
// COLD OPEN (night): the letter, Lindiwe, the R20,000
cut(0, 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const f = lindiwe(S.sub, { x: 420, y: 1010, s: 1.25 }); const e = L5.envelope(S.sub, { x: 1180, y: 700, s: 1.0, title: "DOCTORS' ACCOUNT", amount: 'R20 000' });
  const c = chip(S, 'HOSPITAL PLAN: PAID ✓', 1180, 1000, GREEN, 46); return { f, e, c, k: at('20000') };
}, (s, lt, t) => { s.f.set(t, { pose: 'shock', expr: 'shock' }); L5.pop(s.e, lt, 0, { bob: 3 }); s.e.open(.95 + .05 * Math.sin(lt)); tk(s.e, t); s.c.set(lt, .2); });

cut(N('to the doctors who treated you', 5.8), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.07 }, stars: 60 }, (S, at, a) => {
  const h = L5.hospital(S.sub, { x: 960, y: 1000, s: .82 }); const d1 = doctor(S.sub, { x: 380, y: 1010, s: 1.0 }); const d2 = doctor2(S.sub, { x: 1560, y: 1010, s: 1.0 }); return { h, d1, d2 };
}, (s, lt, t) => { L5.pop(s.h, lt, 0, { bob: 1 }); s.h.tick(t); s.d1.set(t, { pose: 'present', expr: 'smile' }); s.d2.set(t, { pose: 'hips', expr: 'smile', flip: true }); });

cut(N('medical aid might pay some', 7.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const u1 = L5.umbrella(S.sub, { x: 560, y: 820, s: .7, col: BLUE, label: 'MEDICAL AID', drops: 26 }); const u2 = L5.umbrella(S.sub, { x: 1360, y: 820, s: .7, col: PINK, label: 'GAP COVER', drops: 26, seed: 9 });
  const c1 = chip(S, 'SOME OF IT', 560, 980, '#fff', 44); const c2 = chip(S, 'THE REST', 1360, 980, GREEN, 44); return { u1, u2, c1, c2, k: at('only gap cover') };
}, (s, lt, t) => { s.u1.open(clamp(lt / .6)); s.u1.tick(t); s.u2.open(clamp((lt - s.k + .2) / .6)); s.u2.tick(t + 1); s.u2.setAttribute('opacity', lt > s.k - .3 ? 1 : .25); s.c1.set(lt, .4); s.c2.set(lt, s.k); });

cut(N('meet lindiwe', 12.7), 'sunset', { ground: 'city', cam: { z0: 1.04, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = lindiwe(S.sub, { x: 560, y: 1010, s: 1.45 }); const p = photo(S, 'jac', { x: 1300, y: 430, w: 720, h: 480, rot: 2 }); const c = chip(S, 'LINDIWE · 31 · PRETORIA', 1300, 780, '#fff', 50); const fl = FLAG(S, 'za', 960, 780, 34);
  const n = small(S, 'AN ILLUSTRATION, NOT A REAL PERSON', 1300, 880); return { f, p, c, fl, n };
}, (s, lt, t) => { s.f.set(t, { pose: 'wave', expr: 'smile' }); s.p.set(lt, .1); s.c.set(lt, .5); L5.pop(s.fl, lt, .7, { bob: 2 }); s.n.set(lt, 1); });

cut(N('on a tuesday night', 16), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 70 }, (S, at, a) => {
  const hs = L5.house(S.sub, { x: 1300, y: 960, s: 1.1, col: '#3a4fd0', roof: '#1b1f5a' }); const f = lindiwe(S.sub, { x: 620, y: 1010, s: 1.3 }); const b = big(S, 'TUESDAY, 9 PM', { x: 960, y: 200, size: 90, color: YEL });
  const pain = [0, 1, 2].map(i => sv('circle', { cx: 620, cy: 860, r: 30, fill: 'none', stroke: RED, 'stroke-width': 8 }, S.sub.svg)); return { hs, f, b, pain };
}, (s, lt, t) => { L5.pop(s.hs, lt, 0, { bob: 1 }); s.f.set(t, { pose: 'sad', expr: 'worried' }); s.b.set(lt, .2); s.pain.forEach((c, i) => { const u = (lt * .8 + i / 3) % 1; c.setAttribute('r', 20 + u * 90); c.setAttribute('opacity', (1 - u) * .8); }); });

cut(N('her sister drives her', 19.1), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.04, x0: 60, x1: -60 }, stars: 60 }, (S, at, a) => {
  const car = L5.car(S.sub, { x: 760, y: 960, s: .9, col: PINK }); const h = L5.hospital(S.sub, { x: 1560, y: 980, s: .55 }); return { car, h };
}, (s, lt, t) => { s.car.tick(t, 1); L5.T(s.car, 500 + lt * 120, 960, 0, .9); L5.pop(s.h, lt, .2, { bob: 1 }); s.h.tick(t); });

cut(N('its her appendix', 22.2), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'corr', { x: 620, y: 500, w: 560, h: 720, rot: -2 }); const b = big(S, 'APPENDIX', { x: 1330, y: 420, size: 130, color: '#fff' }); const st = L5.stamp(S.ui, 'BY MIDNIGHT: THEATRE', { x: 1330, y: 640, size: 60, col: YEL, rot: -4 });
  return { p, b, st, k: at('by midnight') };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .2); s.st.set(lt, s.k - .1); });

cut(N('shes on a hospital plan so', 25.5), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const u = L5.umbrella(S.sub, { x: 960, y: 760, s: .85, col: PINK, label: 'HOSPITAL PLAN', drops: 40 }); const bd = L5.bed(S.sub, { x: 960, y: 1000, s: .55 }); const c = chip(S, 'NOT WORRIED', 960, 140, GREEN, 54); return { u, bd, c };
}, (s, lt, t) => { s.u.open(clamp(lt / .5)); s.u.tick(t); s.bd.tick(t); s.c.set(lt, .6); });

cut(N('two weeks later a letter arrives', 28.2), 'purple', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const e = L5.envelope(S.sub, { x: 760, y: 720, s: 1.0, title: 'HOSPITAL ACCOUNT', amount: 'PAID ✓', amtCol: '#1a9a5a' }); const b = big(S, '2 WEEKS LATER', { x: 1450, y: 300, size: 90, color: GOLD, width: 700 }); return { e, b, k: at('the hospital is paid') };
}, (s, lt, t) => { L5.pop(s.e, lt, 0, { bob: 3 }); s.e.open(clamp((lt - s.k + .6) / 1)); tk(s.e, t); s.b.set(lt, .1); });

cut(N('but the surgeon and the', 31.8), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 30 }, (S, at, a) => {
  const e = L5.envelope(S.sub, { x: 760, y: 700, s: 1.0, title: 'SURGEON + ANAESTHETIST', amount: 'R20 000' }); const d1 = doctor(S.sub, { x: 1450, y: 1010, s: .85 }); const d2 = doctor2(S.sub, { x: 1680, y: 1010, s: .85 });
  return { e, d1, d2, k: at('20000') };
}, (s, lt, t) => { L5.pop(s.e, lt, 0, { bob: 3 }); s.e.open(clamp((lt - s.k + .5) / .9)); tk(s.e, t); s.d1.set(t, { pose: 'present', flip: true }); s.d2.set(t + .5, { pose: 'present', flip: true }); });

cut(N('how can that happen', 36.3), 'ember', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = lindiwe(S.sub, { x: 760, y: 1010, s: 1.35 }); const q = big(S, '?', { x: 1350, y: 380, size: 300, color: GOLD }); const c = chip(S, 'BUT SHE WAS COVERED…', 1350, 640, '#fff', 50); return { f, q, c, k: at('would a different') };
}, (s, lt, t) => { s.f.set(t, { pose: lt > s.k ? 'think' : 'shrug', expr: 'worried' }); s.q.set(lt, .1); s.c.set(lt, .5); });

cut(N('would a different kind of cover', 38.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const us = [[BLUE, 'MEDICAL AID'], [PINK, 'HOSPITAL PLAN'], [GREEN, 'GAP COVER']].map((u, i) => L5.umbrella(S.sub, { x: 460 + i * 500, y: 820, s: .55, col: u[0], label: u[1], drops: 14, seed: i + 2 }));
  const b = big(S, 'WHICH ONE SAVES HER?', { x: 960, y: 170, size: 90, color: GOLD }); return { us, b };
}, (s, lt, t) => { s.us.forEach((u, i) => { u.open(clamp((lt - i * .35) / .5)); u.tick(t + i); }); s.b.set(lt, .2); });

cut(N('by the end of this video', 41), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const us = [[BLUE, 'MEDICAL AID'], [PINK, 'HOSPITAL PLAN'], [GREEN, 'GAP COVER']].map((u, i) => L5.umbrella(S.sub, { x: 460 + i * 500, y: 860, s: .45, col: u[0], label: u[1], drops: 0, seed: i + 1 }));
  const c1 = chip(S, '1 · WHAT EACH ONE PAYS FOR', 960, 200, '#fff', 58); return { us, c1, ks: [at('medical aid'), at('a hospital plan'), at('gap cover each')] };
}, (s, lt, t) => { s.c1.set(lt, .2); s.us.forEach((u, i) => { u.open(clamp((lt - s.ks[i] + .3) / .5)); u.tick(t + i); }); });

cut(N('why that 20000 rand gap exists', 47.0), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'corr3', { x: 640, y: 520, w: 640, h: 440, rot: -2 }); const c2 = chip(S, '2 · WHY THE GAP EXISTS', 1360, 360, PINK, 54); const b = big(S, 'R20 000', { x: 1360, y: 560, size: 150, color: RED }); return { p, c2, b };
}, (s, lt) => { s.p.set(lt, 0); s.c2.set(lt, .2); s.b.set(lt, .5); });

cut(N('and five checks to do', 49.7), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cs = [1, 2, 3, 4, 5].map((n, i) => L5.tag(S.ui, '✓ ' + n, { x: 560 + i * 200, y: 560, size: 64, bg: i % 2 ? '#fff' : GOLD })); const c3 = chip(S, '3 · FIVE CHECKS BEFORE JANUARY', 960, 300, '#fff', 54);
  const st = L5.stetho(S.sub, { x: 1640, y: 860, s: .45 }); return { cs, c3, st };
}, (s, lt, t) => { s.c3.set(lt, .1); s.cs.forEach((c, i) => c.set(lt, .3 + i * .15)); L5.pop(s.st, lt, .5, { bob: 4, sway: 3, s: .45 }); tk(s.st, t); });

cut(N('before januarys price increases', 51.2), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const p = photo(S, 'cal', { x: 700, y: 520, w: 520, h: 640, rot: -3 }); const b = big(S, 'JANUARY ↑', { x: 1330, y: 520, size: 140, color: RED }); return { p, b };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .2); });

cut(N('lets start from zero', 53.8), 'night', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 960, y: 480, r: 190, label: '0' }); const b = big(S, "LET'S START FROM ZERO", { x: 960, y: 800, size: 96, color: GOLD }); cue(a + .1, 'whoosh', .25); return { co, b };
}, (s, lt) => { L5.T(s.co, 960, 480 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.2))); s.b.set(lt, .2); }, { chap: 1, in: 'zoom' });

// ===================== CH1: the three things (navy) =====================
cut(N('first the three things people mix up', 55.5), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const items = [[BLUE, 'MEDICAL AID'], [PINK, 'HOSPITAL PLAN'], [GREEN, 'GAP COVER']].map((u, i) => L5.tag(S.ui, u[1], { x: 960, y: 320 + i * 200, size: 80, bg: u[0] })); const st = L5.stamp(S.ui, 'MIXED UP', { x: 1560, y: 820, size: 70, col: YEL, rot: 8 });
  cue(a, 'whoosh', .25); return { items, st };
}, (s, lt) => { s.items.forEach((c, i) => c.set(lt, .1 + i * .3)); s.st.set(lt, 1.4); }, { chap: 1 });

cut(N('medical aid is membership of', 58.2), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const f = lindiwe(S.sub, { x: 600, y: 1010, s: 1.3 }); const c = mcard(S.sub, { x: 0, y: 0, s: .3 }); f.hold(1, c); const hall = L5.hall(S.sub, { x: 1350, y: 960, s: .8, label: 'MEDICAL SCHEME', col: '#e9ecff', roof: BLUE });
  return { f, hall };
}, (s, lt, t) => { s.f.set(t, { pose: 'give', expr: 'smile' }); L5.pop(s.hall, lt, .1, { bob: 1 }); });

cut(N('you pay every month and the scheme pays', 61.2), 'navy', { ground: 'none', cam: { z0: 1.04, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const l1 = L5.link(S.sub, 520, 640, 1400, 640, { col: GOLD, bend: -160, n: 5 }); const l2 = L5.link(S.sub, 1400, 760, 520, 760, { col: GREEN, bend: 160, n: 5 });
  const f = lindiwe(S.sub, { x: 420, y: 1010, s: 1.0 }); const n = L5.node(S.sub, { x: 1500, y: 700, label: 'SCHEME', col: BLUE }); const c1 = chip(S, 'YOU PAY MONTHLY', 960, 420, GOLD, 44); const c2 = chip(S, 'IT PAYS FOR CARE', 960, 960, GREEN, 44);
  return { l1, l2, f, n, c1, c2, k: at('the scheme pays') };
}, (s, lt, t) => { s.l1.set(t, 1); s.l2.set(t, lt > s.k ? 1 : 0); s.f.set(t, { pose: 'stand' }); L5.pop(s.n, lt, .1, { bob: 3 }); s.c1.set(lt, .2); s.c2.set(lt, s.k - .1); });

cut(N('a full medical aid pays in hospital', 64.5), 'navy', { ground: 'hills', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const u = L5.umbrella(S.sub, { x: 960, y: 860, s: .8, col: BLUE, label: 'FULL MEDICAL AID', drops: 30 }); const h = L5.hospital(S.sub, { x: 760, y: 1040, s: .3 }); const hs = L5.house(S.sub, { x: 1180, y: 1040, s: .45 });
  const c1 = chip(S, 'IN HOSPITAL', 760, 640, '#fff', 40); const c2 = chip(S, 'OUT OF HOSPITAL', 1180, 640, '#fff', 40); return { u, h, hs, c1, c2, k: at('out of it') };
}, (s, lt, t) => { s.u.open(1); s.u.tick(t); L5.pop(s.h, lt, .1); s.h.tick(t); L5.pop(s.hs, lt, s.k - .2); s.c1.set(lt, .4); s.c2.set(lt, s.k - .1); });

cut(N('doctor visits medicine checkups', 67.6), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'steth2', { x: 1300, y: 500, w: 760, h: 520, rot: 2 }); const c = ['DOCTOR VISITS', 'MEDICINE', 'CHECK-UPS'].map((l, i) => L5.tag(S.ui, l, { x: 480, y: 340 + i * 170, size: 54, bg: [CYAN, PINK, YEL][i] }));
  return { p, c, ks: [at('doctor'), at('medicine'), at('checkups')] };
}, (s, lt) => { s.p.set(lt, 0); s.c.forEach((c, i) => c.set(lt, s.ks[i] - .15)); });

cut(N('that outofhospital part', 70.4), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const ph = listPhone(S.sub, { x: 700, y: 560, s: .95, title: 'DAY-TO-DAY', rows: [['GP VISIT', '✓'], ['MEDICINE', '✓'], ['CHECK-UP', '✓']], col: BLUE });
  const b = big(S, 'DAY-TO-DAY COVER', { x: 1320, y: 480, size: 96, color: CYAN, width: 900 }); return { ph, b };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.b.set(lt, .5); });

cut(N('about 92 million people', 73.8), 'teal', { ground: 'city', cam: { z0: 1.04, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const dots = []; for (let i = 0; i < 92; i++) dots.push(sv('circle', { cx: 380 + (i % 23) * 52, cy: 520 + Math.floor(i / 23) * 70, r: 18, fill: [CYAN, PINK, YEL, GREEN][i % 4], opacity: 0 }, S.sub.svg));
  const b = big(S, '9.2 MILLION', { x: 960, y: 260, size: 150, color: '#fff' }); const c = chip(S, 'IN 70 MEDICAL SCHEMES', 960, 900, GOLD, 52); const fl = FLAG(S, 'za', 1460, 900, 34); return { dots, b, c, fl, k: at('70') };
}, (s, lt) => { s.dots.forEach((d, i) => d.setAttribute('opacity', lt > .2 + i * .02 ? 1 : 0)); s.b.set(lt, .1); s.c.set(lt, s.k - .2); L5.pop(s.fl, lt, s.k, { bob: 2 }); });

cut(N('by the regulators latest count', 78.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const lg = logo(S, 'cms', { x: 600, y: 520, from: 'left', caption: 'THE REGULATOR' }); const d = docImg(S, 'doc_cms_ar.jpg', 'Council for Medical Schemes, Annual Report 2025/26 (cover)', { x: 1300, y: 520, w: 520, h: 720, rot: 2 });
  return { lg, d };
}, (s, lt) => { s.lg.set(lt, 0); s.d.set(lt, .4); });

cut(N('each of them is on one option', 81), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const sz = [.35, .5, .68]; const us = [PINK, CYAN, BLUE].map((c, i) => L5.umbrella(S.sub, { x: 460 + i * 500, y: 900, s: sz[i], col: c, drops: 0, seed: i }));
  const c1 = chip(S, 'BASIC HOSPITAL PLAN', 460, 980, '#fff', 40); const c2 = chip(S, 'FULL COVER', 1460, 980, '#fff', 40); const ar = big(S, '→', { x: 960, y: 980, size: 90 });
  return { us, c1, c2, ar, k: at('full cover') };
}, (s, lt, t) => { s.us.forEach((u, i) => { u.open(clamp((lt - i * .4) / .5)); u.tick(t + i); }); s.c1.set(lt, .4); s.c2.set(lt, s.k - .2); s.ar.set(lt, .9); });

cut(N('a hospital plan is also', 86.2), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const u = L5.umbrella(S.sub, { x: 960, y: 820, s: .75, col: PINK, label: 'HOSPITAL PLAN', drops: 34 }); const h = L5.hospital(S.sub, { x: 960, y: 1030, s: .3 });
  const c = chip(S, 'A SMALLER MEDICAL SCHEME OPTION', 960, 150, '#fff', 48); return { u, h, c };
}, (s, lt, t) => { s.u.open(clamp(lt / .6)); s.u.tick(t); L5.pop(s.h, lt, .2); s.h.tick(t); s.c.set(lt, .4); });

cut(N('it pays when you are admitted', 90.6), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'ward', { x: 640, y: 500, w: 760, h: 500, rot: -2 }); const b = big(S, 'ADMITTED', { x: 1400, y: 420, size: 120, color: GREEN }); const st = L5.stamp(S.ui, 'PAID', { x: 1400, y: 640, size: 100, col: GREEN, rot: -6 });
  return { p, b, st };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .4); s.st.set(lt, 1.1); });

cut(N('go to casualty with food poisoning', 92.9), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const h = L5.hospital(S.sub, { x: 1300, y: 1000, s: .6 }); const f = lindiwe(S.sub, { x: 620, y: 1010, s: 1.15 }); const c = chip(S, 'CASUALTY, THEN HOME', 620, 360, '#fff', 48);
  const st = L5.stamp(S.ui, 'NOT ADMITTED', { x: 1300, y: 230, size: 64, col: RED, rot: -6 }); return { h, f, c, st, k: at('get sent home') };
}, (s, lt, t) => { L5.pop(s.h, lt, 0, { bob: 1 }); s.h.tick(t); s.f.set(t, { pose: lt > s.k ? 'shrug' : 'sad', expr: 'worried', flip: lt > s.k }); s.c.set(lt, .3); s.st.set(lt, s.k + .4); });

cut(N('a hospital plan usually wont pay', 95.6), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const e = L5.envelope(S.sub, { x: 760, y: 690, s: 1.0, title: 'CASUALTY VISIT', amount: 'YOU PAY' }); const u = L5.umbrella(S.sub, { x: 1450, y: 800, s: .55, col: PINK, label: 'HOSPITAL PLAN', drops: 20 });
  const x = big(S, '✕', { x: 1450, y: 320, size: 160, color: RED }); return { e, u, x };
}, (s, lt, t) => { L5.pop(s.e, lt, 0, { bob: 3 }); s.e.open(clamp((lt - .5) / 1)); tk(s.e, t); s.u.open(.6); s.u.tick(t); s.x.set(lt, .9); });

cut(N('your gp and your pharmacy', 98.9), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const sh = L5.shelf(S.sub, { x: 1250, y: 980, s: .7, w: 1000, rows: 3, cols: 7, col: '#c98a4a' }); const p = photo(S, 'steth', { x: 520, y: 500, w: 480, h: 600, rot: -3 }); const c = chip(S, 'ON YOU', 1250, 260, RED, 80);
  return { sh, p, c, k: at('on you') };
}, (s, lt) => { L5.pop(s.sh, lt, .1, { bob: 1 }); s.p.set(lt, 0); s.c.set(lt, s.k - .2); });

cut(N('gap cover is different again', 101.8), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const u = L5.umbrella(S.sub, { x: 960, y: 820, s: .8, col: GREEN, label: 'GAP COVER', drops: 30 }); const st = L5.stamp(S.ui, 'NOT MEDICAL AID', { x: 960, y: 170, size: 80, col: YEL, rot: -4 });
  return { u, st, k: at('isnt medical aid') };
}, (s, lt, t) => { s.u.open(clamp(lt / .6)); s.u.tick(t); s.st.set(lt, s.k + .2); });

cut(N('its shortterm insurance that sits', 105.0), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const big1 = L5.umbrella(S.sub, { x: 960, y: 1020, s: .72, col: BLUE, label: 'YOUR MEDICAL AID', drops: 0 }); const sm = L5.umbrella(S.sub, { x: 960, y: 560, s: .36, col: GREEN, label: 'GAP', drops: 0, seed: 5 });
  const c = chip(S, 'SHORT-TERM INSURANCE ON TOP', 960, 120, '#fff', 46); return { big1, sm, c };
}, (s, lt, t) => { s.big1.open(1); s.big1.tick(t); s.sm.open(clamp((lt - .5) / .6)); s.sm.tick(t + 2); L5.T(s.sm, 960, 560 - 60 * (1 - clamp((lt - .5) / .8)), 0, .36); s.c.set(lt, .3); });

cut(N('you can only take it out', 108.4), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 520, w: 1240, source: 'NetcarePlus GapCare', date: '2026 product page', quote: 'GapCare is only available if you have medical aid.', hl: ['only available if you have medical aid'] });
  const c = chip(S, 'ONE PROVIDER’S RULE: SEE YOUR POLICY', 960, 900, '#fff', 36); return { r, c };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [.9] }); s.c.set(lt, 1.2); });

cut(N('it pays one thing', 112.3), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const g = L5.gapBars(S.sub, { x: 840, y: 960, s: 1.0, max: 32000 }); const b = big(S, 'THE GAP', { x: 1450, y: 220, size: 120, color: RED });
  const c1 = chip(S, 'WHAT YOUR SCHEME PAYS', 1450, 640, CYAN, 40); const c2 = chip(S, 'WHAT THE DOCTOR CHARGES', 1450, 760, '#fff', 40); return { g, b, c1, c2, k1: at('what your scheme pays'), k2: at('what the doctor actually') };
}, (s, lt, t) => { { const p = 10000 * clamp((lt - s.k1 + .3) / .6); s.g.set({ bill: Math.max(p, 10000 + 20000 * clamp((lt - s.k2 + .3) / .6)), pay: p }); } s.g.tick(t); s.b.set(lt, .2); s.c1.set(lt, s.k1 - .2); s.c2.set(lt, s.k2 - .2); });

cut(N('it doesnt pay your hospital bill', 119.2), 'mint', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const h = L5.hospital(S.sub, { x: 640, y: 1000, s: .55 }); const x1 = big(S, '✕ HOSPITAL BILL', { x: 1400, y: 380, size: 70, color: RED, width: 800 }); const x2 = big(S, '✕ NOT YOUR MEDICAL AID', { x: 1400, y: 560, size: 60, color: RED, width: 800 });
  return { h, x1, x2, k: at('doesnt replace') };
}, (s, lt, t) => { L5.pop(s.h, lt, 0, { bob: 1 }); s.h.tick(t); s.x1.set(lt, .3); s.x2.set(lt, s.k - .2); });

cut(N('so thats two kinds of membership', 123.2), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const c1 = mcard(S.sub, { x: 480, y: 600, s: 1.0, col: BLUE, label: 'MEDICAL AID' }); const c2 = mcard(S.sub, { x: 1060, y: 600, s: 1.0, col: PINK, label: 'HOSPITAL PLAN' }); const c3 = L5.shield(S.sub, { x: 1580, y: 600, s: .85, col: GREEN, label: 'TOP-UP', fs: 64 });
  const b = big(S, '2 MEMBERSHIPS + 1 TOP-UP', { x: 960, y: 200, size: 84, color: GOLD }); return { c1, c2, c3, b, k: at('one topup') };
}, (s, lt) => { L5.pop(s.c1, lt, .1, { bob: 3 }); L5.pop(s.c2, lt, .4, { bob: 3 }); L5.pop(s.c3, lt, s.k - .2, { bob: 3, s: .85 }); s.b.set(lt, .2); });

cut(N('now why is there a gap at all', 126.3), 'ember', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const br = L5.bridge(S.sub, { x: 960, y: 700, s: .85, left: 'COVER', right: 'BILL', col: ORANGE }); const q = big(S, 'WHY A GAP?', { x: 960, y: 240, size: 130, color: '#fff' }); cue(a, 'whoosh', .25); return { br, q };
}, (s, lt, t) => { L5.pop(s.br, lt, 0, { bob: 1, s: .85 }); s.br.tick(t); s.q.set(lt, .3); }, { chap: 1 });

// ===================== CH2: the gap (ember / magenta) =====================
cut(N('every scheme has its own price list', 129.4), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const rs = rateSheet(S.sub, { x: 760, y: 560, s: .95, val: 'R…' }); const d = doctor(S.sub, { x: 1420, y: 1010, s: 1.2 }); const b = big(S, 'THE SCHEME RATE', { x: 1420, y: 230, size: 90, color: GOLD, width: 800 }); return { rs, d, b, k: at('scheme rate') };
}, (s, lt, t) => { L5.pop(s.rs, lt, 0, { bob: 3 }); s.d.set(t, { pose: 'think', flip: true }); s.b.set(lt, s.k - .2); });

cut(N('when you read we pay 100', 134.7), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = listPhone(S.sub, { x: 640, y: 560, s: .95, title: 'YOUR PLAN', rows: [['HOSPITAL', '✓'], ['SPECIALISTS', '100%', '#fff3c4'], ['GP', '—']], col: PINK });
  const b = big(S, '100% OF…', { x: 1360, y: 340, size: 130, color: '#fff' }); const c1 = chip(S, 'THE PRICE LIST ✓', 1360, 560, GREEN, 56); const c2 = chip(S, 'YOUR BILL ✕', 1360, 720, RED, 56);
  return { ph, b, c1, k1: at('of that price list') };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.b.set(lt, .2); s.c1.set(lt, s.k1 - .2); });

cut(N('not 100 of your bill', 140.9), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const e = L5.envelope(S.sub, { x: 760, y: 690, s: 1.0, title: 'YOUR BILL', amount: 'R…', amtCol: '#1b1533' }); const st = L5.stamp(S.ui, 'NOT 100% OF THIS', { x: 1380, y: 480, size: 70, col: RED, rot: -6 }); return { e, st };
}, (s, lt, t) => { L5.pop(s.e, lt, 0, { bob: 3 }); s.e.open(clamp((lt - .2) / .8)); tk(s.e, t); s.st.set(lt, .8); });

cut(N('but specialists set their own fees', 143.4), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const ds = [doctor(S.sub, { x: 520, y: 1010, s: 1.05 }), doctor2(S.sub, { x: 960, y: 1010, s: 1.05 }), person(S.sub, 21, '#f4f6ff', { x: 1400, y: 1010, s: 1.05, badge: YEL })];
  const tags = ['SURGEON', 'ANAESTHETIST', 'SPECIALIST'].map((l, i) => L5.tag(S.ui, l, { x: 520 + i * 440, y: 560, size: 40, bg: '#fff' })); const b = big(S, 'OWN FEES', { x: 960, y: 220, size: 110, color: ORANGE });
  return { ds, tags, b, ks: [at('surgeons'), at('anaesthetists'), at('other specialists')] };
}, (s, lt, t) => { s.ds.forEach((d, i) => d.set(t + i, { pose: lt > s.ks[i] ? 'present' : 'stand' })); s.tags.forEach((c, i) => c.set(lt, s.ks[i] - .1)); s.b.set(lt, .2); });

cut(N('often charge two to five times', 149.5), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const base = []; const cols = [CYAN, ORANGE, ORANGE, ORANGE, RED]; for (let i = 0; i < 5; i++) base.push(sv('rect', { x: 460 + i * 220, y: 900, width: 170, height: 0, rx: 20, fill: L5.fill(S.sub.defs, cols[i]) }, S.sub.svg));
  const lbl = ['1×', '2×', '3×', '4×', '5×'].map((l, i) => L5.tag(S.ui, l, { x: 545 + i * 220, y: 960, size: 44, bg: '#fff' })); const b = big(S, '2× TO 5× THE RATE', { x: 960, y: 170, size: 100, color: '#fff' });
  return { base, lbl, b };
}, (s, lt) => { s.base.forEach((r, i) => { const h = 110 * (i + 1) * E.outB(clamp((lt - .2 - i * .25) / .6)); r.setAttribute('y', 900 - h); r.setAttribute('height', Math.max(0, h)); }); s.lbl.forEach((c, i) => c.set(lt, .2 + i * .25)); s.b.set(lt, .4); });

cut(N('sometimes more', 152.7), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 540, w: 1300, source: 'Sirago Underwriting Managers, via COVER', date: '7 Jul 2026', quote: '…many charge rates that are 200% to 500% higher than what medical schemes reimburse.', hl: ['200% to 500% higher'] });
  return { r };
}, (s, lt) => { s.r.set(lt, -.1, { hlAt: [.5] }); });

cut(N('lets put numbers on lindiwes night', 153.7), 'purple', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = lindiwe(S.sub, { x: 520, y: 1010, s: 1.3 }); const ph = photo(S, 'pen', { x: 1300, y: 500, w: 760, h: 500, rot: 2 }); const c = chip(S, 'LINDIWE’S NIGHT, IN RAND', 1300, 860, GOLD, 52);
  const n = small(S, 'ILLUSTRATIVE AMOUNTS', 1300, 960); return { f, ph, c, n };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'focus' }); s.ph.set(lt, 0); s.c.set(lt, .4); s.n.set(lt, .8); });

cut(N('say the scheme rate for her surgeon', 156.1), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const rs = rateSheet(S.sub, { x: 760, y: 560, s: 1.0, val: 'R10 000' }); const b = big(S, 'R10 000', { x: 1420, y: 440, size: 150, color: CYAN }); const c = chip(S, 'THE SCHEME RATE', 1420, 620, '#fff', 50);
  return { rs, b, c, k: at('10000') };
}, (s, lt) => { L5.pop(s.rs, lt, 0, { bob: 3 }); s.c.set(lt, .4); s.b.set(lt, Math.min(1.4, s.k - .1)); });

cut(N('they charge three times that', 161.1), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const g = L5.gapBars(S.sub, { x: 760, y: 960, s: 1.0, max: 32000, payLabel: 'SCHEME RATE', gapLabel: 'EXTRA' }); const b = big(S, '3× = R30 000', { x: 1420, y: 260, size: 120, color: ORANGE, width: 900 });
  const d = doctor(S.sub, { x: 1460, y: 1010, s: .95 }); return { g, b, d, k: at('30000') };
}, (s, lt, t) => { s.g.set({ bill: 10000 + 20000 * E.ioC(clamp((lt - .4) / 1.4)), pay: 10000 }); s.g.tick(t); s.b.set(lt, s.k - .2); s.d.set(t, { pose: 'present', flip: true }); });

cut(N('her hospital plan pays 100 of the rate', 164.7), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const u = L5.umbrella(S.sub, { x: 600, y: 820, s: .6, col: PINK, label: 'HOSPITAL PLAN', drops: 16 }); const g = L5.gapBars(S.sub, { x: 1180, y: 960, s: 1.0, max: 32000 });
  return { u, g, k: at('thats 10000') };
}, (s, lt, t) => { s.u.open(1); s.u.tick(t); s.g.set({ bill: 30000, pay: 10000 * E.ioC(clamp((lt - .3) / .8)) }); s.g.tick(t); });

cut(N('lindiwe owes the other', 169.5), 'ember', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = lindiwe(S.sub, { x: 520, y: 1010, s: 1.3 }); const b = big(S, 'R20 000', { x: 1300, y: 420, size: 220, color: RED }); const st = L5.stamp(S.ui, 'SHE OWES', { x: 1300, y: 680, size: 90, col: '#fff', rot: -5 });
  cue(a + .3, 'stamp', .3); return { f, b, st, k: at('20000') };
}, (s, lt, t) => { s.f.set(t, { pose: 'shock', expr: 'shock' }); s.b.set(lt, s.k - .2); s.st.set(lt, s.k + .3); });

cut(N('that isnt a rare case', 172.7), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const ps = [0, 1, 2, 3, 4, 5].map(i => person(S.sub, 30 + i, [PINK, CYAN, YEL, ORANGE, GREEN, LILAC][i], { x: 300 + i * 264, y: 1010, s: .85 })); const es = ps.map((p, i) => L5.envelope(S.sub, { x: 0, y: 0, s: .14, amount: '' }));
  ps.forEach((p, i) => p.hold(1, es[i])); const b = big(S, 'NOT RARE', { x: 960, y: 230, size: 120, color: '#fff' }); return { ps, b };
}, (s, lt, t) => { s.ps.forEach((p, i) => p.set(t + i, { pose: 'hold', expr: 'worried' })); s.b.set(lt, .2); });

cut(N('research by a gap cover company', 174.6), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 500, w: 1300, source: 'BusinessTech, on Kaelo research', date: '24 Nov 2026', quote: 'Some procedures leave shortfalls of R20,000 to R50,000.', hl: ['R20,000 to R50,000'] });
  const c = chip(S, 'ORDINARY OPERATIONS', 960, 860, '#fff', 48); return { r, c };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [3.5] }); s.c.set(lt, 1.8); });

cut(N('gaps of 20000 rand to 50000', 180.6), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const e1 = L5.envelope(S.sub, { x: 600, y: 600, s: .8, amount: 'R20 000' }); const e2 = L5.envelope(S.sub, { x: 1320, y: 600, s: .8, amount: 'R50 000' }); const to = big(S, 'TO', { x: 960, y: 560, size: 90 });
  return { e1, e2, to, k: at('50000') };
}, (s, lt, t) => { L5.pop(s.e1, lt, 0, { bob: 3, s: .8 }); s.e1.open(clamp((lt - .1) / .7)); tk(s.e1, t); L5.pop(s.e2, lt, s.k - .4, { bob: 3, s: .8 }); s.e2.open(clamp((lt - s.k + .2) / .7)); tk(s.e2, t + 1); s.to.set(lt, s.k - .6); });

cut(N('and only one in five medical aid members', 184.1), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const ps = [0, 1, 2, 3, 4].map(i => person(S.sub, 40 + i, i === 2 ? GREEN : '#6a6f9a', { x: 400 + i * 280, y: 1000, s: 1.0 })); const u = L5.umbrella(S.sub, { x: 960, y: 640, s: .28, col: GREEN, drops: 0 });
  const b = big(S, '1 IN 5', { x: 960, y: 220, size: 160, color: GREEN }); const c = chip(S, 'HAS GAP COVER', 960, 390, '#fff', 50); return { ps, u, b, c };
}, (s, lt, t) => { s.ps.forEach((p, i) => p.set(t + i, { pose: i === 2 ? 'cheer' : 'stand', expr: i === 2 ? 'happy' : 'smile' })); s.u.open(clamp((lt - .6) / .5)); s.u.tick(t); s.b.set(lt, .1); s.c.set(lt, .5); });

cut(N('so now the lesson of this video', 188.1), 'night', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const b = big(S, 'THE LESSON', { x: 1150, y: 520, size: 160, color: GOLD, width: 1000 }); const l = L5.lens(S.sub, { x: 480, y: 520, s: 1.3, col: GOLD }); return { b, l };
}, (s, lt) => { s.b.set(lt, .1); L5.pop(s.l, lt, 0, { bob: 4, sway: 3 }); });

cut(N('your cover pays the schemes price', 190.6), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const g = L5.gapBars(S.sub, { x: 520, y: 960, s: 1.0, max: 32000, payLabel: "SCHEME'S PRICE", gapLabel: 'YOURS' }); const c1 = chip(S, "COVER PAYS THE SCHEME'S PRICE", 1440, 420, CYAN, 42); const c2 = chip(S, 'THE DOCTOR SENDS THEIR PRICE', 1440, 560, '#fff', 42);
  return { g, c1, c2, k1: at('the doctor sends'), k2: at('the space between') };
}, (s, lt, t) => { s.g.set({ bill: lt > s.k1 ? 30000 : 10000, pay: 10000 }); s.g.tick(t); s.c1.set(lt, .2); s.c2.set(lt, s.k1 - .2); });

cut(N('the space between those two prices', 195.2), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const br = L5.bridge(S.sub, { x: 960, y: 640, s: .9, left: "SCHEME'S PRICE", right: "DOCTOR'S PRICE", col: ORANGE }); const b = big(S, 'THIS SPACE IS YOURS', { x: 960, y: 220, size: 100, color: RED });
  const c = chip(S, '…UNLESS YOU COVER IT', 960, 960, GREEN, 52); return { br, b, c, k: at('unless') };
}, (s, lt, t) => { L5.pop(s.br, lt, 0, { bob: 1, s: .9 }); s.br.build(clamp((lt - s.k) / 1.2)); s.br.tick(t); s.b.set(lt, .3); s.c.set(lt, s.k - .1); });

// ===================== CH3: three ways (purple) =====================
const WAYS = [{ label: '1 · FULLER MEDICAL AID (200%)', bg: CYAN }, { label: '2 · HOSPITAL PLAN (100%)', bg: PINK }, { label: '3 · PLAN + GAP COVER', bg: GREEN }];
cut(N('now lets run lindiwes night three ways', 199.7), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const w = threeWays(S, { ways: WAYS }); const b = big(S, 'ONE NIGHT · THREE WAYS', { x: 960, y: 170, size: 96, color: GOLD }); cue(a, 'whoosh', .25); return { w, b };
}, (s, lt, t) => { s.w.forEach((o, i) => { o.gb.set({ bill: 30000 * clamp((lt - .3 - i * .2) / .6), pay: 0 }); o.gb.tick(t); o.c.set(lt, .2 + i * .25); }); s.b.set(lt, .2); }, { chap: 1 });

cut(N('way one a fuller medical aid', 202.5), 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const u = L5.umbrella(S.sub, { x: 640, y: 900, s: .65, col: BLUE, label: 'FULLER MEDICAL AID', drops: 30 }); const b = big(S, '200%', { x: 1380, y: 420, size: 200, color: CYAN }); const c = chip(S, 'OF THE RATE, FOR SPECIALISTS', 1380, 620, '#fff', 44);
  return { u, b, c, k: at('200') };
}, (s, lt, t) => { s.u.open(clamp(lt / .5)); s.u.tick(t); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('it pays 20000 rand of the 30000', 208.1), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const g = L5.gapBars(S.sub, { x: 820, y: 960, s: 1.0, max: 32000, payLabel: 'MEDICAL AID PAYS', gapLabel: 'SHE OWES' }); const t1 = chip(S, '1 · FULLER MEDICAL AID', 820, 150, CYAN, 44);
  return { g, t1, k: at('she owes') };
}, (s, lt, t) => { s.g.set({ bill: 30000, pay: 20000 * E.ioC(clamp((lt - .2) / .7)) }); s.g.tick(t); s.t1.set(lt, .1); });

cut(N('better but still a big bill', 213.7), 'purple', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const f = lindiwe(S.sub, { x: 520, y: 1010, s: 1.3 }); const e = L5.envelope(S.sub, { x: 1300, y: 680, s: .95, title: 'STILL TO PAY', amount: 'R10 000', amtCol: ORANGE }); return { f, e };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'worried' }); L5.pop(s.e, lt, 0, { bob: 3 }); s.e.open(clamp((lt - .2) / .8)); tk(s.e, t); });

cut(N('and that fuller plan costs much more', 215.9), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 960, y: 640, n: 12, cols: 12, dx: 120, dy: 120, col: ORANGE, r: 42 }); const b = big(S, 'MUCH MORE · EVERY MONTH', { x: 960, y: 300, size: 90, color: '#fff' }); const c = L5.coin(S.sub, { x: 0, y: 0, r: 50 });
  return { mt, b, c };
}, (s, lt) => { s.mt.set(clamp(lt / 2.6)); s.mt.last(0); s.b.set(lt, .2); const u = (lt * .9) % 1; L5.T(s.c, 300 + u * 1320, 820 - Math.sin(u * Math.PI) * 160, u * 360, 1); });

cut(N('way two her hospital plan at 100', 219.1), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const g = L5.gapBars(S.sub, { x: 820, y: 960, s: 1.0, max: 32000, payLabel: 'PLAN PAYS', gapLabel: 'SHE OWES' }); const t2 = chip(S, '2 · HOSPITAL PLAN AT 100%', 820, 150, PINK, 44);
  return { g, t2 };
}, (s, lt, t) => { s.g.set({ bill: 30000, pay: 10000 * E.ioC(clamp((lt - .2) / 1)) }); s.g.tick(t); s.t2.set(lt, .1); });

cut(N('the hospital is paid she owes', 222.7), 'magenta', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const h = L5.hospital(S.sub, { x: 640, y: 1000, s: .6, trim: GREEN }); const st = L5.stamp(S.ui, 'HOSPITAL: PAID', { x: 640, y: 260, size: 64, col: GREEN, rot: -5 }); const e = L5.envelope(S.sub, { x: 1400, y: 620, s: .85, title: 'DOCTORS', amount: 'R20 000' });
  return { h, st, e, k: at('she owes') };
}, (s, lt, t) => { L5.pop(s.h, lt, 0); s.h.tick(t); s.st.set(lt, .3); L5.pop(s.e, lt, s.k - .4, { bob: 3, s: .85 }); s.e.open(clamp((lt - s.k) / .7)); tk(s.e, t); });

cut(N('way three the same hospital plan', 226.3), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const u1 = L5.umbrella(S.sub, { x: 760, y: 880, s: .7, col: PINK, label: 'HOSPITAL PLAN', drops: 28 }); const u2 = L5.umbrella(S.sub, { x: 1260, y: 640, s: .5, col: GREEN, label: 'GAP COVER', drops: 0, seed: 7 });
  const t3 = chip(S, '3 · PLAN + GAP COVER', 960, 150, GREEN, 44); return { u1, u2, t3, k: at('plus gap cover') };
}, (s, lt, t) => { s.u1.open(1); s.u1.tick(t); s.u2.open(clamp((lt - s.k + .2) / .6)); s.u2.tick(t + 1); s.u2.setAttribute('opacity', lt > s.k - .3 ? 1 : 0); s.t3.set(lt, .1); });

cut(N('the plan pays its 10000 rand', 230.3), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const g = L5.gapBars(S.sub, { x: 820, y: 960, s: 1.0, max: 32000, payLabel: 'PLAN PAYS', gapLabel: 'SHE OWES' }); const c = chip(S, 'GAP COVER PAYS THE SHORTFALL', 1460, 300, GREEN, 40); const n = small(S, 'UP TO ITS OWN LIMITS', 1460, 400);
  return { g, c, n, k: at('the gap cover pays'), k2: at('up to its own') };
}, (s, lt, t) => { s.g.set({ bill: 30000, pay: 10000, gapPaid: E.ioC(clamp((lt - s.k) / 1.0)) }); s.g.tick(t); s.c.set(lt, s.k - .1); s.n.set(lt, s.k2 - .1); });

cut(N('up to its own limits', 235.9), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const u = L5.umbrella(S.sub, { x: 760, y: 840, s: .6, col: GREEN, label: 'GAP COVER', drops: 20 }); const st = L5.stamp(S.ui, 'LIMITS APPLY', { x: 1380, y: 480, size: 80, col: YEL, rot: -5 }); return { u, st };
}, (s, lt, t) => { s.u.open(1); s.u.tick(t); s.st.set(lt, .3); });

cut(N('she owes close to nothing', 237.4), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = lindiwe(S.sub, { x: 700, y: 1010, s: 1.45 }); const b = big(S, '≈ R0', { x: 1340, y: 440, size: 220, color: GREEN }); const sh = L5.shield(S.sub, { x: 1340, y: 760, s: .35, col: GREEN, label: '✓', fs: 120 });
  return { f, b, sh };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'happy' }); s.b.set(lt, .1); L5.pop(s.sh, lt, .4, { bob: 4, s: .35 }); });

cut(N('what does gap cover cost', 239.3), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const pt = L5.priceTag(S.sub, { x: 1400, y: 260, s: 2.0, text: 'R?', col: YEL }); const u = L5.umbrella(S.sub, { x: 700, y: 900, s: .6, col: GREEN, label: 'GAP COVER', drops: 20 }); return { pt, u };
}, (s, lt, t) => { L5.pop(s.pt, lt, 0, { bob: 4, sway: 5, s: 2 }); s.pt.tick(t); s.u.open(1); s.u.tick(t); });

cut(N('we checked one large providers', 241.1), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const d = docImg(S, 'doc_gapprices.png', 'Discovery Gap Cover 2027 brochure, premiums table', { x: 720, y: 530, w: 800, h: 815, rot: -1.5 });
  const c = chip(S, 'ONE LARGE PROVIDER · 2027', 1450, 420, GOLD, 44); const n = small(S, 'SINGLE MEMBER, MONTHLY', 1450, 520); return { d, c, n };
}, (s, lt) => { s.d.set(lt, 0); s.c.set(lt, .4); s.n.set(lt, .8); });

cut(N('its basic cover starts at', 244.8), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const t1 = L5.priceTag(S.sub, { x: 560, y: 240, s: 1.7, text: 'R58', col: '#fff' }); const t2 = L5.priceTag(S.sub, { x: 1360, y: 240, s: 1.7, text: 'R295', col: GOLD });
  const u1 = L5.umbrella(S.sub, { x: 560, y: 900, s: .38, col: GREEN, label: 'BASIC', drops: 0 }); const u2 = L5.umbrella(S.sub, { x: 1360, y: 900, s: .55, col: GREEN, label: 'FULLEST', drops: 0, seed: 6 });
  return { t1, t2, u1, u2, k1: at('58'), k2: at('295') };
}, (s, lt, t) => { L5.pop(s.t1, lt, s.k1 - .3, { bob: 4, sway: 4, s: 1.7 }); s.t1.tick(t); L5.pop(s.t2, lt, s.k2 - .3, { bob: 4, sway: 4, s: 1.7 }); s.t2.tick(t); s.u1.open(clamp((lt - s.k1 + .4) / .5)); s.u1.tick(t); s.u2.open(clamp((lt - s.k2 + .4) / .5)); s.u2.tick(t + 1); s.u2.setAttribute('opacity', lt > s.k2 - .5 ? 1 : .2); });

cut(N('and its fullest cover starts', 248.2), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const u = L5.umbrella(S.sub, { x: 700, y: 860, s: .7, col: GREEN, label: 'FULLEST COVER', drops: 30 }); const b = big(S, 'FROM R295', { x: 1360, y: 440, size: 140, color: GOLD, width: 900 }); const c = chip(S, 'A MONTH, ONE PERSON', 1360, 600, '#fff', 44);
  return { u, b, c, k: at('295') };
}, (s, lt, t) => { s.u.open(clamp(lt / .5)); s.u.tick(t); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .4); });

cut(N('say lindiwe pays 300 rand a month', 251.7), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 420, y: 400, n: 12, cols: 4, dx: 150, dy: 150, col: GREEN, r: 54 }); const b = big(S, 'R300 × 12 = R3 600', { x: 1360, y: 440, size: 90, color: GREEN, width: 860 });
  const c = chip(S, 'A YEAR', 1360, 580, '#fff', 50); return { mt, b, c, k: at('3600') };
}, (s, lt) => { s.mt.set(clamp(lt / (s.k + .2))); s.mt.last(0); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + .3); });

cut(N('to protect herself from a', 256.6), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 600, y: 560, s: .8, col: GREEN, label: 'R3 600', fs: 90 }); const vs = big(S, 'VS', { x: 960, y: 560, size: 100 }); const e = L5.envelope(S.sub, { x: 1360, y: 600, s: .85, amount: 'R20 000' });
  return { sh, vs, e, k: at('letter') };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 3, s: .8 }); s.vs.set(lt, .4); L5.pop(s.e, lt, .5, { bob: 3, s: .85 }); s.e.open(clamp((lt - s.k + .3) / .6)); tk(s.e, t); });

cut(N('and theres a ceiling', 260.1), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const d = docImg(S, 'doc_annex.png', 'National Treasury, Demarcation Regulations, 2026 escalation (Annexure B)', { x: 640, y: 520, w: 560, h: 620, rot: -1.5 }); const b = big(S, 'R226 881', { x: 1380, y: 380, size: 140, color: GOLD, width: 900 });
  const c = chip(S, 'THE LEGAL CAP', 1380, 540, '#fff', 46); return { d, b, c, k: at('226881') };
}, (s, lt) => { s.d.set(lt, 0); s.b.set(lt, s.k - .1); s.c.set(lt, s.k + .6); });

cut(N('per person per year from', 265.6), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = lindiwe(S.sub, { x: 760, y: 1010, s: 1.3 }); const c1 = chip(S, 'PER PERSON', 1360, 400, GOLD, 60); const c2 = chip(S, 'PER YEAR', 1360, 560, '#fff', 60); return { f, c1, c2, k: at('per year') };
}, (s, lt, t) => { s.f.set(t, { pose: 'present', expr: 'smile' }); s.c1.set(lt, 0); s.c2.set(lt, s.k - .1); });

cut(N('from april 2026', 268.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'cal', { x: 640, y: 520, w: 480, h: 600, rot: 2 }); const b = big(S, 'SINCE 1 APRIL 2026', { x: 1360, y: 440, size: 84, color: CYAN, width: 900 }); const c = chip(S, 'RAISED EACH YEAR WITH INFLATION', 1360, 600, '#fff', 38);
  return { p, b, c };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .1); s.c.set(lt, .6); });

cut(N('plenty for most operations', 270.5), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const g = L5.gapBars(S.sub, { x: 760, y: 960, s: .9, max: 240000, hmax: 700, payLabel: 'R20 000 GAP', gapLabel: '', col: GREEN }); const line = sv('rect', { x: 520, y: 960 - 700 * 226881 / 240000 * .9, width: 600, height: 10, rx: 5, fill: GOLD }, S.sub.svg);
  const c = chip(S, 'CEILING: R226 881', 1320, 960 - 630 * .9, GOLD, 44); const n = chip(S, 'NOT UNLIMITED', 1300, 700, RED, 50); return { g, c, n, k: at('not unlimited') };
}, (s, lt, t) => { s.g.set({ bill: 20000, pay: 20000 }); s.g.tick(t); s.c.set(lt, .3); s.n.set(lt, s.k - .1); });

cut(N('without the gap cover how long', 273.7), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const hg = L5.hourglass(S.sub, { x: 700, y: 600, s: 1.2 }); const b = big(S, 'HOW LONG?', { x: 1350, y: 520, size: 130, color: '#fff', width: 900 }); return { hg, b };
}, (s, lt, t) => { L5.pop(s.hg, lt, 0, { bob: 3 }); s.hg.set(clamp(lt / 4)); tk(s.hg, t); s.b.set(lt, .2); });

cut(N('the same research says a typical earner', 277.6), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 900, s: 1.1, col: GOLD }); const b = big(S, 'R850 A MONTH', { x: 1320, y: 420, size: 120, color: GOLD, width: 900 }); const c = chip(S, 'LEFT OVER, FOR A TYPICAL EARNER', 1320, 580, '#fff', 40);
  const n = small(S, 'Kaelo research, BusinessTech 24 Nov 2026', 1320, 680); return { j, b, c, n, k: at('850') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.25); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .4); s.n.set(lt, s.k + .8); });

cut(N('at 850 rand a month thats almost two years', 282.9), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 960, y: 560, n: 24, cols: 12, dx: 110, dy: 130, col: RED, r: 40 }); const b = big(S, '≈ 2 YEARS FOR ONE NIGHT', { x: 960, y: 230, size: 90, color: '#fff' }); const n = small(S, 'R20 000 ÷ R850 ≈ 24 MONTHS', 960, 860);
  return { mt, b, n };
}, (s, lt) => { s.mt.set(clamp((lt - .2) / 3.2)); s.mt.last(0); s.b.set(lt, 1.2); s.n.set(lt, 1.6); });

// ===================== CH4: the law and the prices (sunset) =====================
cut(N('before you decide theres one thing', 288.9), 'sunset', { ground: 'hills', cam: { z0: 1.1, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const gv = L5.gavel(S.sub, { x: 960, y: 700, s: 1.7 }); const b = big(S, 'EVERY PLAN MUST…', { x: 960, y: 200, size: 100, color: GOLD }); cue(a, 'whoosh', .25); return { gv, b, k: at('every plan must') };
}, (s, lt) => { L5.pop(s.gv, lt, 0, { bob: 2 }); s.gv.hit(lt, s.k + .4); s.b.set(lt, s.k - .2); }, { chap: 1 });

cut(N('by law every medical scheme option', 294.1), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 620, y: 560, s: .9, col: GOLD, label: 'PMB', fs: 110, tc: '#3a1a05' }); const b = big(S, 'PRESCRIBED MINIMUM BENEFITS', { x: 1300, y: 420, size: 70, color: '#fff', width: 1000 });
  const c = chip(S, 'EVERY OPTION', 1300, 580, GOLD, 52); return { sh, b, c, k: at('prescribed') };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 3, s: .9 }); s.b.set(lt, s.k - .2); s.c.set(lt, .4); });

cut(N('thats a list of 271 conditions', 299.7), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const b1 = big(S, '271', { x: 560, y: 420, size: 220, color: GOLD }); const c1 = chip(S, 'CONDITIONS', 560, 600, '#fff', 50); const b2 = big(S, '27', { x: 1360, y: 420, size: 220, color: CYAN }); const c2 = chip(S, 'CHRONIC ILLNESSES', 1360, 600, '#fff', 50);
  const c3 = chip(S, '+ EMERGENCIES', 960, 800, RED, 56); return { b1, c1, b2, c2, c3, k1: at('271'), k2: at('27 chronic'), k3: at('plus emergencies') };
}, (s, lt) => { s.b1.set(lt, s.k1 - .2); s.c1.set(lt, s.k1 + .4); s.b2.set(lt, s.k2 - .2); s.c2.set(lt, s.k2 + .4); s.c3.set(lt, s.k3 - .1); });

cut(N('a hospital plan included', 306.0), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 960, y: 520, w: 1300, source: 'Daily Maverick', date: '5 Nov 2024', quote: 'Medical schemes must cover costs for 271 diagnoses and 27 chronic diseases under prescribed minimum benefits (PMBs).', hl: ['271 diagnoses and 27 chronic diseases'] });
  const c = chip(S, 'HOSPITAL PLANS TOO', 960, 900, PINK, 50); return { r, c };
}, (s, lt) => { s.r.set(lt, -.2, { hlAt: [.6] }); s.c.set(lt, .2); });

cut(N('theres a catch', 307.9), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const w = L5.warn(S.sub, { x: 960, y: 520, s: 1.3, col: YEL, label: '!' }); const b = big(S, 'THE CATCH', { x: 960, y: 860, size: 110, color: '#fff' }); return { w, b };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 4, s: 1.3 }); s.b.set(lt, .2); });

cut(N('to get them paid in full', 309.1), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 640, y: 560, s: .8, col: GOLD, label: 'IN FULL', fs: 80, tc: '#3a1a05' }); const c = chip(S, 'IF YOU USE THE SCHEME’S CHOSEN', 1360, 440, '#fff', 40); const c2 = chip(S, 'DOCTORS AND HOSPITALS', 1360, 540, '#fff', 40);
  return { sh, c, c2 };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 3, s: .8 }); s.c.set(lt, .6); s.c2.set(lt, 1.0); });

cut(N('called designated service providers', 313.6), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const h1 = L5.hospital(S.sub, { x: 560, y: 1000, s: .45, trim: GREEN }); const h2 = L5.hospital(S.sub, { x: 1360, y: 1000, s: .45, trim: '#9aa6c8' }); const c1 = chip(S, 'THE SCHEME’S CHOICE ✓', 560, 380, GREEN, 46); const c2 = chip(S, 'ELSEWHERE: YOU MAY PAY PART', 1360, 380, RED, 40);
  const b = big(S, 'DESIGNATED SERVICE PROVIDERS', { x: 960, y: 160, size: 64, color: '#fff' }); return { h1, h2, c1, c2, b, k2: at('go elsewhere') };
}, (s, lt, t) => { L5.pop(s.h1, lt, 0); s.h1.tick(t); L5.pop(s.h2, lt, .2); s.h2.tick(t + 2); s.c1.set(lt, .5); s.b.set(lt, 0); s.c2.set(lt, s.k2 - .2); s.h2.setAttribute('opacity', lt > s.k2 - .4 ? 1 : .35); });

cut(N('and chronic conditions on the list', 320.2), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ph = listPhone(S.sub, { x: 700, y: 560, s: .95, title: 'CHRONIC', rows: [['CONDITION', 'REGISTER', '#fff3c4'], ['DOCTOR’S FORM', '✓'], ['APPROVED', '✓']], col: ORANGE });
  const b = big(S, 'REGISTER FIRST', { x: 1360, y: 480, size: 110, color: GOLD, width: 900 }); return { ph, b };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.b.set(lt, .5); });

cut(N('and heres why this matters now', 324.5), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'ptaclock', { x: 640, y: 520, w: 520, h: 680, rot: -2 }); const b = big(S, 'FROM JANUARY', { x: 1340, y: 400, size: 110, color: '#fff' }); const ar = big(S, 'PRICES ↑', { x: 1340, y: 580, size: 120, color: RED });
  return { p, b, ar, k: at('prices go up') };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .3); s.ar.set(lt, s.k - .1); });

cut(N('the council for medical schemes the regulator', 329.2), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const lg = logo(S, 'cms', { x: 640, y: 520, from: 'left' }); const c = chip(S, 'THE REGULATOR', 1300, 520, '#fff', 60); return { lg, c };
}, (s, lt) => { s.lg.set(lt, 0); s.c.set(lt, .8); });

cut(N('asked schemes to anchor', 332.9), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const b = big(S, '3.8%', { x: 960, y: 300, size: 200, color: GREEN }); const r = rec(S, { x: 960, y: 700, w: 1300, source: 'IOL, on the CMS 2027 guidance', date: '23 Sep 2026', quote: '…contribution increases and cost assumptions for the 2027 benefit year be anchored at 3.8%', hl: ['anchored at 3.8%'] });
  return { b, r, k: at('38') };
}, (s, lt) => { s.b.set(lt, s.k - .3); s.r.set(lt, .3, { hlAt: [s.k] }); });

cut(N('most went for about double', 337.1), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const r1 = sv('rect', { x: 560, y: 900, width: 260, height: 0, rx: 24, fill: L5.fill(S.sub.defs, GREEN) }, S.sub.svg); const r2 = sv('rect', { x: 1100, y: 900, width: 260, height: 0, rx: 24, fill: L5.fill(S.sub.defs, RED) }, S.sub.svg);
  const c1 = chip(S, 'ASKED: 3.8%', 690, 960, '#fff', 44); const c2 = chip(S, 'MOST: ABOUT DOUBLE', 1230, 960, '#fff', 44); const b = big(S, '×2', { x: 1230, y: 220, size: 160, color: RED }); return { r1, r2, c1, c2, b };
}, (s, lt) => { const h1 = 260 * E.outB(clamp(lt / .6)), h2 = 540 * E.outB(clamp((lt - .5) / .8)); s.r1.setAttribute('y', 900 - h1); s.r1.setAttribute('height', h1); s.r2.setAttribute('y', 900 - h2); s.r2.setAttribute('height', h2); s.c1.set(lt, .1); s.c2.set(lt, .6); s.b.set(lt, 1.1); });

cut(N('discovery healths average is', 339.0), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const lg = logo(S, 'disc', { x: 640, y: 420, from: 'left' }); const b = big(S, '8.2%', { x: 640, y: 720, size: 170, color: GOLD }); const lg2 = logo(S, 'bon', { x: 1380, y: 420, from: 'right' }); const b2 = big(S, '8.7%', { x: 1380, y: 720, size: 170, color: GOLD });
  const c = chip(S, 'AVERAGE 2027 INCREASES', 960, 930, '#fff', 44); return { lg, b, lg2, b2, c, k1: at('82'), k2: at('bonitas'), k3: at('87') };
}, (s, lt) => { s.lg.set(lt, 0); s.b.set(lt, s.k1 - .2); s.lg2.set(lt, s.k2 - .15); s.b2.set(lt, s.k3 - .2); s.c.set(lt, .6); });

cut(N('some options rise as much as 17', 345.0), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'UP TO 17%', { x: 960, y: 420, size: 200, color: RED }); const r = rec(S, { x: 960, y: 760, w: 1240, source: 'Moneyweb, via The Citizen', date: '16 Nov 2026', quote: 'Some contributions jump by as much as 17%', hl: ['as much as 17%'] });
  return { b, r };
}, (s, lt) => { s.b.set(lt, 0); s.r.set(lt, .5, { hlAt: [1] }); });

cut(N('south africans already paid 254 billion', 348.3), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cs = []; for (let i = 0; i < 14; i++) cs.push(L5.coin(S.sub, { x: 0, y: 0, r: 46 })); const b = big(S, 'R25.4 BILLION', { x: 960, y: 300, size: 150, color: GOLD }); const c = chip(S, 'OUT OF POCKET IN 2025, ON TOP OF CONTRIBUTIONS', 960, 480, '#fff', 38);
  return { cs, b, c, k: at('254') };
}, (s, lt) => { s.cs.forEach((c, i) => { const u = ((lt * .45 + i / 14) % 1); L5.T(c, 240 + (i % 7) * 240 + Math.sin(i) * 40, 560 + u * 520, u * 300, 1); }); s.b.set(lt, s.k - .3); s.c.set(lt, s.k + 1.4); });

cut(N('out of their own pockets', 352.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'tap', { x: 700, y: 520, w: 520, h: 620, rot: -2 }); const c = chip(S, 'PAID DIRECTLY BY MEMBERS', 1360, 440, GOLD, 48); const b = big(S, '2025', { x: 1360, y: 640, size: 140, color: '#fff' });
  return { p, c, b };
}, (s, lt) => { s.p.set(lt, 0); s.c.set(lt, .3); s.b.set(lt, .7); });

cut(N('on top of their monthly contributions', 355.2), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const st = L5.statement(S.sub, { x: 960, y: 560, s: 1.0, h: 380, title: 'A YEAR OF HEALTH COSTS', rows: [{ label: 'Monthly contributions', amt: '12×' }, { label: 'Paid out of pocket', amt: 'EXTRA', fee: 1 }], col: RED }); return { st };
}, (s, lt) => { L5.pop(s.st, lt, 0, { bob: 2 }); s.st.hl(clamp((lt - .6) / .8)); });

cut(N('thats the councils own number', 357.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const lg = logo(S, 'cms', { x: 600, y: 520, from: 'left' }); const r = rec(S, { x: 1290, y: 520, w: 820, source: 'Moonstone, on the CMS 2025 Industry Report', date: '14 Dec 2026', quote: 'Members of medical schemes paid R25.4 billion directly towards healthcare costs in 2025.', hl: ['R25.4 billion'] });
  return { lg, r };
}, (s, lt) => { s.lg.set(lt, 0); s.r.set(lt, .3, { hlAt: [.9] }); });

cut(N('so when prices jump a lot of people', 359.4), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const u1 = L5.umbrella(S.sub, { x: 960, y: 860, s: 1.0, col: BLUE, label: 'FULL COVER', drops: 0 }); const f = lindiwe(S.sub, { x: 960, y: 1010, s: .9 }); const b = big(S, 'DOWNGRADE', { x: 960, y: 150, size: 110, color: '#fff' });
  return { u1, f, b, k: at('downgrade') };
}, (s, lt, t) => { const k = E.ioC(clamp((lt - s.k) / 1.2)); L5.T(s.u1, 960, 860, 0, 1 - .45 * k); s.u1.tick(t); s.f.set(t, { pose: 'stand', expr: 'focus' }); s.b.set(lt, s.k - .2); });

cut(N('that can be smart', 363.8), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const u = L5.umbrella(S.sub, { x: 760, y: 820, s: .6, col: PINK, label: 'HOSPITAL PLAN', drops: 40 }); const c1 = chip(S, 'CAN BE SMART ✓', 1400, 380, GREEN, 52); const c2 = chip(S, 'MORE RISK ON YOU', 1400, 560, RED, 52);
  return { u, c1, c2, k: at('but it moves') };
}, (s, lt, t) => { s.u.open(1); s.u.tick(t); s.c1.set(lt, .1); s.c2.set(lt, s.k - .1); });

// ===================== CH5: five checks (mint) =====================
cut(N('so what does this mean for you', 367.8), 'mint', { ground: 'hills', cam: { z0: 1.1, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const f = lindiwe(S.sub, { x: 960, y: 1010, s: 1.4 }); const b = big(S, 'WHAT THIS MEANS FOR YOU', { x: 960, y: 200, size: 96, color: GOLD }); cue(a, 'whoosh', .25);
  const cs = [1, 2, 3, 4, 5].map((n, i) => L5.tag(S.ui, String(n), { x: 560 + i * 200, y: 380, size: 60, bg: '#fff' })); return { f, b, cs, k: at('five checks') };
}, (s, lt, t) => { s.f.set(t, { pose: 'present', expr: 'smile' }); s.b.set(lt, .1); s.cs.forEach((c, i) => c.set(lt, s.k + i * .12)); }, { chap: 1 });

cut(N('check one count your daytoday costs', 371.3), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const st = L5.statement(S.sub, { x: 700, y: 560, s: .9, title: 'LAST YEAR', rows: [{ label: 'GP visit', amt: 'R…' }, { label: 'Medicine', amt: 'R…', fee: 1 }, { label: 'GP visit', amt: 'R…' }, { label: 'Medicine', amt: 'R…', fee: 1 }], col: TEAL });
  const b = big(S, 'CHECK 1', { x: 1360, y: 300, size: 110, color: GOLD }); const c = chip(S, 'COUNT YOUR DAY-TO-DAY COSTS', 1360, 460, '#fff', 42); return { st, b, c };
}, (s, lt) => { L5.pop(s.st, lt, 0, { bob: 2 }); s.st.hl(clamp((lt - 1) / 2)); s.b.set(lt, .1); s.c.set(lt, .5); });

cut(N('if its small a hospital plan plus', 377.0), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const u = L5.umbrella(S.sub, { x: 640, y: 820, s: .6, col: PINK, label: 'HOSPITAL PLAN', drops: 0 }); const j = L5.jar(S.sub, { x: 1100, y: 940, s: .7, col: GOLD }); const pl = big(S, '+', { x: 900, y: 700, size: 120 });
  const c = chip(S, 'SMALL COSTS: CAN MAKE SENSE', 1500, 360, GREEN, 40); return { u, j, pl, c };
}, (s, lt, t) => { s.u.open(1); s.u.tick(t); L5.pop(s.j, lt, .2); s.j.level(.6); s.pl.set(lt, .3); s.c.set(lt, .5); });

cut(N('if you have a chronic condition', 381.3), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const p = person(S.sub, 51, ORANGE, { x: 640, y: 1010, s: 1.25 }); const k1 = person(S.sub, 52, CYAN, { x: 860, y: 1010, s: .62 }); const k2 = person(S.sub, 53, PINK, { x: 980, y: 1010, s: .55 });
  const c = chip(S, 'CHRONIC CONDITION OR SMALL CHILDREN?', 1360, 360, '#fff', 40); const b = big(S, 'DAY-TO-DAY MAY BE WORTH IT', { x: 1360, y: 540, size: 64, color: CYAN, width: 1000 }); return { p, k1, k2, c, b, k: at('day-to-day') };
}, (s, lt, t) => { s.p.set(t, { pose: 'present', expr: 'smile' }); s.k1.set(t + 1, { pose: 'wave', expr: 'happy' }); s.k2.set(t + 2, { pose: 'cheer', expr: 'happy' }); s.c.set(lt, .2); s.b.set(lt, 2.2); });

cut(N('check two find your plans specialist rate', 386.1), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const bk = L5.book(S.sub, { x: 700, y: 560, s: 1.0, col: BLUE, title: 'BENEFIT GUIDE', sub: 'YOUR PLAN', year: '2027' }); const b = big(S, 'CHECK 2', { x: 1360, y: 300, size: 110, color: GOLD });
  const c = chip(S, 'FIND YOUR SPECIALIST RATE', 1360, 460, '#fff', 42); return { bk, b, c };
}, (s, lt, t) => { L5.pop(s.bk, lt, 0, { bob: 3 }); s.bk.open && s.bk.open(clamp((lt - .6) / 1)); tk(s.bk, t); s.b.set(lt, .1); s.c.set(lt, .4); });

cut(N('100 200 or 300', 390.9), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const gs = [10000, 20000, 30000].map((p, i) => L5.gapBars(S.sub, { x: 380 + i * 520, y: 900, s: .62, max: 32000, payLabel: ['100%', '200%', '300%'][i], gapLabel: 'GAP' }));
  const n = small(S, 'IF THE DOCTOR CHARGES 3× THE RATE (R30 000)', 960, 1000); const b = big(S, 'THE RATE SETS YOUR GAP', { x: 960, y: 150, size: 84, color: '#fff' }); return { gs, n, b, ks: [at('100'), at('200'), at('300')] };
}, (s, lt, t) => { s.gs.forEach((g, i) => { g.set({ bill: 30000, pay: (i + 1) * 10000 * E.ioC(clamp((lt - s.ks[i] + .3) / .4)) }); g.tick(t); }); s.n.set(lt, .4); s.b.set(lt, s.ks[2] + .6); });

cut(N('that number tells you how big', 394.6), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const l = L5.lens(S.sub, { x: 760, y: 540, s: 1.6, col: GOLD }); const b = big(S, 'HIGHER RATE = SMALLER GAP', { x: 1300, y: 860, size: 80, color: '#fff', width: 1100 }); return { l, b };
}, (s, lt) => { L5.pop(s.l, lt, 0, { bob: 5, sway: 3, s: 1.6 }); s.b.set(lt, .3); });

cut(N('check three price gap cover', 397.5), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const sw = sv('g', {}, S.sub.svg); const beam = sv('rect', { x: 460, y: 600, width: 1000, height: 36, rx: 18, fill: L5.fill(S.sub.defs, '#c9cbe8') }, sw); sv('path', { d: 'M900,900 L960,636 L1020,900Z', fill: L5.fill(S.sub.defs, '#9aa6c8') }, S.sub.svg);
  const l = L5.tag(S.ui, 'R3 600 / YEAR', { x: 600, y: 540, size: 50, bg: GREEN }); const r = L5.tag(S.ui, 'R20 000 ONCE', { x: 1320, y: 540, size: 50, bg: RED }); const b = big(S, 'CHECK 3', { x: 960, y: 200, size: 110, color: GOLD });
  return { sw, l, r, b };
}, (s, lt) => { s.sw.setAttribute('transform', `rotate(${(4 * Math.sin(lt * 1.2) + 4).toFixed(2)},960,618)`); s.l.set(lt, .4); s.r.set(lt, .7); s.b.set(lt, .1); });

cut(N('compare a year of gap cover', 401.4), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 640, y: 520, n: 12, cols: 4, dx: 140, dy: 140, col: GREEN, r: 50 }); const vs = big(S, 'VS', { x: 1060, y: 540, size: 90 });
  const e = L5.envelope(S.sub, { x: 1440, y: 600, s: .8, amount: 'R20 000' }); const c = chip(S, 'A YEAR OF GAP COVER', 640, 860, GREEN, 40); return { mt, vs, e, c, k: at('shortfall') };
}, (s, lt, t) => { s.mt.set(clamp(lt / 1.5)); s.mt.last(0); s.vs.set(lt, .6); L5.pop(s.e, lt, s.k - .8, { bob: 3, s: .8 }); s.e.open(clamp((lt - s.k + .3) / .6)); tk(s.e, t); s.c.set(lt, .3); });

cut(N('and read what it covers', 405.1), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const bk = L5.book(S.sub, { x: 760, y: 560, s: 1.0, col: GREEN, title: 'POLICY WORDING', sub: 'GAP COVER', year: '2027' }); const l = L5.lens(S.sub, { x: 1000, y: 480, s: .8, col: GOLD }); const c = chip(S, 'POLICIES DIFFER', 1450, 420, YEL, 56);
  return { bk, l, c };
}, (s, lt, t) => { L5.pop(s.bk, lt, 0, { bob: 3 }); s.bk.open && s.bk.open(clamp((lt - .3) / .8)); tk(s.bk, t); L5.pop(s.l, lt, .5, { bob: 6, sway: 4, s: .8 }); s.c.set(lt, 1.2); });

cut(N('check four use the schemes network', 408.0), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const h = L5.hospital(S.sub, { x: 620, y: 1000, s: .55, trim: GREEN }); const b = big(S, 'CHECK 4', { x: 1360, y: 260, size: 110, color: GOLD }); const c = chip(S, 'USE THE SCHEME’S NETWORK', 1360, 420, '#fff', 42);
  return { h, b, c };
}, (s, lt, t) => { L5.pop(s.h, lt, 0); s.h.tick(t); s.b.set(lt, .1); s.c.set(lt, .4); });

cut(N('ask which hospitals and doctors', 410.8), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'corr2', { x: 640, y: 520, w: 640, h: 440, rot: -2 }); const ph = listPhone(S.sub, { x: 1400, y: 560, s: .85, title: 'NETWORK', rows: [['HOSPITAL A', '✓', '#e2ffe9'], ['HOSPITAL B', '✓', '#e2ffe9'], ['DOCTOR C', '✓', '#e2ffe9']], col: GREEN });
  return { p, ph };
}, (s, lt) => { s.p.set(lt, 0); L5.pop(s.ph, lt, .3, { bob: 3 }); });

cut(N('and before a planned operation', 415.0), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const f = lindiwe(S.sub, { x: 600, y: 1010, s: 1.3 }); const ph = L5.phone(S.sub, { x: 0, y: 0, s: .25, glow: GREEN }); f.hold(1, ph); const e = L5.envelope(S.sub, { x: 1350, y: 620, s: .8, title: 'QUOTE', amount: 'R…', amtCol: '#1b1533' });
  const c1 = chip(S, 'ASK YOUR DOCTORS FOR A QUOTE', 1350, 960, GOLD, 44); const c2 = chip(S, 'CALL YOUR SCHEME', 600, 230, '#fff', 48); return { f, e, c1, c2, k: at('call your scheme') };
}, (s, lt, t) => { s.f.set(t, { pose: lt > s.k ? 'phone' : 'hold', expr: 'focus' }); L5.pop(s.e, lt, .1, { bob: 3, s: .8 }); s.e.open(clamp((lt - .4) / .8)); tk(s.e, t); s.c1.set(lt, .2); s.c2.set(lt, s.k - .2); });

cut(N('check five dont leave it too late', 419.3), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const hg = L5.hourglass(S.sub, { x: 640, y: 560, s: 1.2 }); const b = big(S, 'CHECK 5', { x: 1360, y: 300, size: 110, color: GOLD }); const c = chip(S, 'DON’T LEAVE IT TOO LATE', 1360, 460, '#fff', 44); return { hg, b, c };
}, (s, lt, t) => { L5.pop(s.hg, lt, 0, { bob: 3 }); s.hg.set(clamp(lt / 3)); tk(s.hg, t); s.b.set(lt, .1); s.c.set(lt, .4); });

cut(N('new members can wait three months', 421.9), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const m1 = L5.monthTrack(S.sub, { x: 960, y: 420, n: 3, cols: 3, dx: 140, dy: 120, col: YEL, r: 48 }); const m2 = L5.monthTrack(S.sub, { x: 960, y: 700, n: 12, cols: 12, dx: 110, dy: 120, col: ORANGE, r: 40 });
  const c1 = chip(S, 'UP TO 3 MONTHS: GENERAL WAIT', 960, 300, '#fff', 40); const c2 = chip(S, 'UP TO 12 MONTHS: A CONDITION YOU HAVE', 960, 830, '#fff', 40); return { m1, m2, c1, c2, k: at('up to twelve') };
}, (s, lt) => { s.m1.set(clamp(lt / 1.2)); s.m1.last(0); s.m2.set(clamp((lt - s.k + .2) / 1.6)); s.m2.last(0); s.c1.set(lt, .1); s.c2.set(lt, s.k - .2); });

cut(N('join for the first time after age', 427.7), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const b = big(S, '35+', { x: 600, y: 440, size: 220, color: ORANGE }); const c = chip(S, 'FIRST TIME, OR A LONG BREAK', 600, 640, '#fff', 40);
  const f = person(S.sub, 61, LILAC, { x: 1360, y: 1010, s: 1.3, glasses: true }); return { b, c, f };
}, (s, lt, t) => { s.b.set(lt, .2); s.c.set(lt, .6); s.f.set(t, { pose: 'think', expr: 'focus', flip: true }); });

cut(N('and you can pay a latejoiner', 432.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const st = L5.stamp(S.ui, 'LATE-JOINER PENALTY', { x: 960, y: 420, size: 90, col: RED, rot: -6 }); const c2 = chip(S, 'ON TOP OF YOUR CONTRIBUTION, FOR GOOD', 960, 700, '#fff', 46); return { st, c2, k: at('latejoiner'), k2: at('for good') };
}, (s, lt) => { s.st.set(lt, s.k - .1); s.c2.set(lt, s.k2 - .4); });

cut(N('one more thing sars gives', 435.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const lg = logo(S, 'sars', { x: 700, y: 480, from: 'left' }); const c = chip(S, 'A TAX CREDIT FOR MEDICAL SCHEME CONTRIBUTIONS', 960, 860, '#fff', 40); return { lg, c };
}, (s, lt) => { s.lg.set(lt, 0); s.c.set(lt, 1.0); });

cut(N('in this tax year 376', 440.3), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const co = L5.coin(S.sub, { x: 560, y: 540, r: 170, label: 'R' }); const b = big(S, 'R376 / MONTH', { x: 1300, y: 420, size: 120, color: GOLD, width: 900 }); const c = chip(S, 'MAIN MEMBER · 2027 TAX YEAR', 1300, 580, '#fff', 40);
  const n = small(S, 'SARS medical tax credit rates (1 Mar 2026 to 28 Feb 2027)', 1300, 680); return { co, b, c, n, k: at('376') };
}, (s, lt) => { L5.T(s.co, 560, 540 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2))); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); s.n.set(lt, s.k + .7); });

cut(N('hospital plans count because', 444.9), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c1 = mcard(S.sub, { x: 640, y: 520, s: .8, col: PINK, label: 'HOSPITAL PLAN' }); const st = L5.stamp(S.ui, 'COUNTS ✓', { x: 640, y: 820, size: 70, col: GREEN, rot: -5 });
  return { c1, st };
}, (s, lt) => { L5.pop(s.c1, lt, 0, { bob: 3 }); s.st.set(lt, .6); });

cut(N('it doesnt cut your premium', 448.5), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const ph = listPhone(S.sub, { x: 960, y: 560, s: .95, title: 'PAYSLIP', rows: [['PREMIUM', 'SAME'], ['TAX', 'LOWER', '#e2ffe9', '#1a9a5a']], col: BLUE }); const c = chip(S, 'LESS TAX, SAME PREMIUM', 1520, 300, GREEN, 44); return { ph, c };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.c.set(lt, 1.2); });

// ===================== RECAP (purple) =====================
cut(N('lets recap', 453.0), 'purple', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const us = [[BLUE, 'MEDICAL AID'], [PINK, 'HOSPITAL PLAN'], [GREEN, 'GAP COVER']].map((u, i) => L5.umbrella(S.sub, { x: 460 + i * 500, y: 860, s: .5, col: u[0], label: u[1], drops: 0, seed: i + 4 }));
  const cs = ['IN + OUT OF HOSPITAL', 'WHEN ADMITTED', 'THE DIFFERENCE'].map((l, i) => L5.tag(S.ui, l, { x: 460 + i * 500, y: 960, size: 38, bg: '#fff' })); cue(a, 'whoosh', .25);
  return { us, cs, ks: [at('medical aid pays'), 99, 99] };
}, (s, lt, t) => { s.us.forEach((u, i) => { u.open(clamp((lt - i * .2) / .5)); u.tick(t + i); u.setAttribute('opacity', lt > s.ks[i] - .4 ? 1 : .35); }); s.cs.forEach((c, i) => c.set(lt, s.ks[i] - .1)); }, { chap: 1 });

cut(N('a hospital plan pays when youre admitted', 457.3), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'ward', { x: 640, y: 520, w: 640, h: 440, rot: -2 }); const u = L5.umbrella(S.sub, { x: 1400, y: 840, s: .55, col: PINK, label: 'HOSPITAL PLAN', drops: 16 }); const c = chip(S, 'WHEN ADMITTED', 1400, 280, '#fff', 50);
  return { p, u, c };
}, (s, lt, t) => { s.p.set(lt, 0); s.u.open(1); s.u.tick(t); s.c.set(lt, .3); });

cut(N('gap cover pays the difference between', 459.8), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const g = L5.gapBars(S.sub, { x: 760, y: 960, s: 1.0, max: 32000, payLabel: "SCHEME'S PRICE", gapLabel: 'SHE OWES' }); const c = chip(S, 'GAP COVER PAYS THE DIFFERENCE', 1450, 300, GREEN, 54); return { g, c };
}, (s, lt, t) => { s.g.set({ bill: 30000, pay: 10000, gapPaid: E.ioC(clamp((lt - .6) / 1.6)) }); s.g.tick(t); s.c.set(lt, .3); });

cut(N('lindiwes 20000 rand lived', 464.2), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const br = L5.bridge(S.sub, { x: 960, y: 660, s: .9, left: "SCHEME'S PRICE", right: "DOCTOR'S PRICE", col: ORANGE }); const b = big(S, 'R20 000 LIVED HERE', { x: 960, y: 220, size: 100, color: GOLD }); return { br, b };
}, (s, lt, t) => { L5.pop(s.br, lt, 0, { bob: 1, s: .9 }); s.br.build(clamp((lt - 1.2) / 1.5)); s.br.tick(t); s.b.set(lt, .2); });

cut(N('this is general information', 467.6), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const b = big(S, 'GENERAL INFORMATION,<br>NOT FINANCIAL ADVICE', { x: 960, y: 360, size: 90, color: '#fff' }); const st = L5.stetho(S.sub, { x: 960, y: 760, s: .55 }); return { b, st };
}, (s, lt, t) => { s.b.set(lt, .1); L5.pop(s.st, lt, .3, { bob: 4, sway: 3, s: .55 }); tk(s.st, t); });

cut(N('your plans own rules decide', 470.6), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 50 }, (S, at, a) => {
  const bk = L5.book(S.sub, { x: 760, y: 560, s: .9, col: BLUE, title: 'BENEFIT GUIDE', sub: 'YOUR PLAN', year: '2027' }); const c = chip(S, 'YOUR PLAN’S RULES DECIDE', 1420, 420, GOLD, 46); const c2 = chip(S, 'CHECK BEFORE YOU CHOOSE', 1420, 560, '#fff', 46);
  return { bk, c, c2, k: at('so check') };
}, (s, lt, t) => { L5.pop(s.bk, lt, 0, { bob: 3, s: .9 }); s.bk.open && s.bk.open(clamp((lt - .4) / .8)); tk(s.bk, t); s.c.set(lt, .3); s.c2.set(lt, s.k - .1); });

cut(N('and a cash buffer helps', 475.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 760, y: 940, s: 1.1, col: GOLD }); const c = chip(S, 'A CASH BUFFER HELPS', 1360, 420, GOLD, 56); return { j, c };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / 2.4)); s.c.set(lt, .3); });

cut(N('our guide to savings accounts', 478.1), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ph = listPhone(S.sub, { x: 700, y: 560, s: .9, title: 'NEXT GUIDE', rows: [['SAVINGS', '✓'], ['MONEY MARKET', '✓'], ['FIXED DEPOSIT', '✓']], col: TEAL }); const b = big(S, 'WHERE YOUR CASH EARNS MOST', { x: 1360, y: 480, size: 70, color: '#fff', width: 900 });
  return { ph, b };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); s.b.set(lt, .5); });

cut(N('if this helped subscribe', 484.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const ph = L5.phone(S.sub, { x: 640, y: 560, s: .9, w: 420, h: 760, glow: GOLD, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#1b1533' }, g); sv('path', { d: `M${W / 2 - 60},${H / 2 - 80} L${W / 2 + 80},${H / 2} L${W / 2 - 60},${H / 2 + 80}Z`, fill: '#fff' }, g); return null; } });
  const co = L5.coin(S.sub, { x: 1360, y: 420, r: 150, label: '0' }); const b = big(S, 'MONEY FROM ZERO', { x: 1360, y: 680, size: 90, color: GOLD, width: 900 }); const c = chip(S, 'SUBSCRIBE', 1360, 840, RED, 56); return { ph, co, b, c };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 3 }); L5.T(s.co, 1360, 420 + Math.sin(lt * 2) * 8, 0, 1, .4 + .6 * Math.abs(Math.cos(lt * 2.4))); s.b.set(lt, .2); s.c.set(lt, .5); });

cut(N('new shorts every day', 487.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 70 }, (S, at, a) => {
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
const T_END_A = N('this is general information', 467.6);
const T_FOR_YOU = N('so what does this mean for you', 367.8);
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 56 || (t > T_FOR_YOU && t < T_END_A)) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
const CH = ['first the three things', 'every scheme has its own', 'now lets run lindiwes night', 'before you decide theres', 'so what does this mean for you', 'lets recap'].map((p, i) => N(p, [55.5, 129.4, 199.7, 288.9, 367.8, 453][i]));
window.META = { music: { style: 'doc', drop: N('lets start from zero', 53.8), end: END, breaks: [[CH[1], CH[1] + 1.6], [CH[3], CH[3] + 1.6], [CH[4], CH[4] + 1.4]] } };
