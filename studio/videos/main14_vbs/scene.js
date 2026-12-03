/* Money From Zero main14: VBS Mutual Bank and the R100,000 rule (Look v5, bright flat 2D). One cut() per shot, timed with N(phrase, near).
   Gogo Masindi is an illustration. No real people are drawn (real people are empty chairs with nameplates), no real banknotes.
   Real logos (VBS, SARB, CODI) appear on clean cards only while the voice talks about that organisation; free-licence photos as framed cards. */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv, el } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main14_vbs/';
const IMG = BASE + 'img/';
const WORDS = C.loadJSON(BASE + 'words_all.json');
const VW = WORDS.map(w => ({ w: w[0].toLowerCase().replace(/[^a-z0-9]/g, ''), a: w[1], b: w[2] }));
function N(phrase, near = 0, min = -1) {
  const k = phrase.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean); let best = null;
  for (let i = 0; i < VW.length; i++) { if (VW[i].a < min) continue; let ok = true; for (let j = 0; j < k.length; j++) if (!VW[i + j] || VW[i + j].w !== k[j]) { ok = false; break; } if (ok && (!best || Math.abs(VW[i].a - near) < Math.abs(best.a - near))) best = VW[i]; }
  if (!best) { console.warn('word not found: ' + phrase + ' near ' + near); return near; } return best.a;
}
C.initFX({ grain: .06, vignette: .32 });
const GOLD = L5.accent(); const RED = '#ff3d5a', GREEN = '#3fe68a', CYAN = '#47e3ff';
const CUTS = [];
/** cut(start, pal, setOpts, build(S, at, a), update(st, lt, t, k), opts). opts.chap = chapter change (gets the only whooshes) */
function cut(a, pal, so, build, upd, opts = {}) { CUTS.push({ a, pal, so, build, upd, opts }); }
// ---------- shared pieces ----------
const gogo = (L, o = {}) => L5.figure(L, Object.assign({ female: true, elder: true, glasses: true, shirt: '#ff8f3a', pants: '#3b2a6e', skin: '#6b4429', seed: 5 }, o));
const fmt = n => 'R' + Math.round(n).toLocaleString('en-ZA').replace(/[,  ]/g, ' ');
const PH = {
  thoh: ['thoh.jpg', 'Thohoyandou · Azwi, CC BY-SA 3.0'], village: ['village.jpg', 'Tshisahulu village, Vhembe · Azwi, CC BY-SA 3.0'],
  lwamondo: ['lwamondo.jpg', 'Lwamondo, Vhembe · Azwi, CC BY-SA 3.0'], sarb: ['sarb.jpg', 'Reserve Bank, Pretoria · Raw stuff, CC BY-SA 4.0'], licht: ['licht.jpg', 'Lichtenburg · South African Tourism, CC BY 2.0'] };
const photo = (S, k, o = {}) => L5.photo(S.ui, IMG + PH[k][0], Object.assign({ credit: PH[k][1] }, o));
const LOGO = { vbs: IMG + 'logo_vbs.png', sarb: IMG + 'logo_sarb.png', codi: IMG + 'logo_codi.png' };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k], Object.assign({ w: k === 'codi' ? 340 : 520, h: k === 'codi' ? 340 : (k === 'vbs' ? 316 : 380) }, o));
/** calendar page */
function cal(L, { x = 960, y = 540, s = 1, top = 'MARCH 2018', big = '11', sub = 'SUNDAY', col = '#e0245e' } = {}) {
  const g = L5.grp(L, x, y, s); sv('rect', { x: -230 + 14, y: -260 + 20, width: 460, height: 520, rx: 40, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -230, y: -260, width: 460, height: 520, rx: 40, fill: '#fff8ec' }, g); sv('rect', { x: -230, y: -260, width: 460, height: 130, rx: 40, fill: col }, g); sv('rect', { x: -230, y: -170, width: 460, height: 40, fill: col }, g);
  g.top = L5.txt(g, top, { x: 0, y: -180, 'font-size': 56, fill: '#fff', 'letter-spacing': 3 }); g.big = L5.txt(g, big, { x: 0, y: 130, 'font-size': 280, fill: '#1b1533' }); g.sub = L5.txt(g, sub, { x: 0, y: 215, 'font-size': 50, fill: '#7a6bb0', 'letter-spacing': 6 });
  [-120, 120].forEach(dx => sv('rect', { x: dx - 16, y: -290, width: 32, height: 70, rx: 16, fill: '#c9cbe8' }, g)); return g;
}
/** phone balance screen */
const screenBal = (title, fn, col = '#3a4fd0') => (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: 110, fill: col }, g); L5.txt(g, title, { x: w / 2, y: 76, 'font-size': 40, fill: '#fff' });
  const v = L5.txt(g, '', { x: w / 2, y: h * .44, 'font-size': 84, fill: '#1b1533' }); const s = L5.txt(g, '', { x: w / 2, y: h * .56, 'font-size': 40, fill: '#e0245e', 'font-family': 'Barlow' });
  for (let i = 0; i < 3; i++) sv('rect', { x: 30, y: h * .66 + i * 62, width: w - 60, height: 44, rx: 12, fill: '#e6e9fb' }, g); return t => fn(t, v, s); };
/** grid of small generic people popping in */
function crowd(L, { n = 20, cols = 10, x0 = 260, y0 = 640, dx = 150, dy = 170, s = .32, seed = 1, shirts = ['#ff8f3a', '#47e3ff', '#ff5fa2', '#ffd84a', '#3fe68a', '#b48aff'] } = {}) {
  const r = C.rnd(seed); const fs = []; for (let i = 0; i < n; i++) { const c = i % cols, rw = Math.floor(i / cols); fs.push({ F: L5.figure(L, { x: x0 + c * dx + (rw % 2) * dx * .5, y: y0 + rw * dy, s, seed: 1 + Math.floor(r() * 9), shirt: shirts[i % shirts.length], female: r() < .5, elder: r() < .25 }), d: r() * .6 + i * .02 }); }
  return fs;
}
const crowdSet = (fs, lt, t, a = 0, o = {}) => fs.forEach(({ F, d }) => { const q = E.outB(clamp((lt - a - d) / .35)); F.set(t + d * 3, Object.assign({ s: F.g._s * Math.max(.001, q), o: q > 0 ? 1 : 0 }, typeof o === 'function' ? o(F) : o)); });
/** 100-dot grid; first n dots in colour on, rest in off colour */
function dots(L, { x = 960, y = 520, n = 97, on = GREEN, off = '#ff3d5a', r = 26, gap = 70 } = {}) { const ds = []; for (let i = 0; i < 100; i++) { const c = i % 10, rw = Math.floor(i / 10); ds.push(sv('circle', { cx: x + (c - 4.5) * gap, cy: y + (rw - 4.5) * gap, r, fill: i < n ? on : off }, L.svg)); } return ds; }
const dotsSet = (ds, lt, a = 0) => ds.forEach((d, i) => { const q = E.outB(clamp((lt - a - i * .012) / .3)); d.setAttribute('transform', `translate(${d.getAttribute('cx')},${d.getAttribute('cy')}) scale(${Math.max(.001, q).toFixed(3)}) translate(${-d.getAttribute('cx')},${-d.getAttribute('cy')})`); });
/** horizontal money bar with segments [{v,col,label}] scaled to max */
function bar(L, { x = 260, y = 560, w = 1400, h = 120, max = 250000 } = {}) { const g = L5.grp(L, 0, 0, 1); sv('rect', { x: x - 10, y: y - 10, width: w + 20, height: h + 20, rx: 30, fill: '#0d1b52', opacity: .6 }, g); const segs = [];
  g.seg = (v0, v1, col) => { const r = sv('rect', { x: x + w * v0 / max, y, width: 0, height: h, rx: 18, fill: L5.fill(L.defs, col) }, g); segs.push({ r, v0, v1 }); return r; };
  g.grow = (i, q) => { const s = segs[i]; s.r.setAttribute('width', Math.max(0, w * (s.v1 - s.v0) / max * q - 4)); }; return g; }
/** a coin rain from the top */
const coinRain = (S, n, seed, area = [0, -200, 1920, 100], col = GOLD) => { const r = C.rnd(seed); const cs = []; for (let i = 0; i < n; i++) { const g = L5.coin(S.sub, { r: 26 + r() * 22, col }); cs.push({ g, x: area[0] + r() * area[2], y: area[1] + r() * area[3], d: r() * 1.4, sp: .7 + r() * .6, rot: r() * 360 }); } return lt => cs.forEach(c => { const tt = Math.max(0, lt - c.d); L5.T(c.g, c.x + Math.sin(tt * 2 + c.rot) * 30, c.y + 420 * tt * tt * c.sp, c.rot + tt * 200, 1); c.g.setAttribute('opacity', lt > c.d ? 1 : 0); }); };
/** town hall (municipality) with a tap and a bulb */
const townHall = (L, o = {}) => { const g = L5.hall(L, Object.assign({ col: '#e4f0ff', roof: '#0a7a8c' }, o)); return g; };
const stepTag = (S, n, text, col = GOLD) => { const c = L5.coin(S.sub, { x: 300, y: 300, r: 110, label: String(n), col }); const t = L5.big(S.ui, text, { x: 1100, y: 300, size: 120, color: '#fff', width: 1400 }); return { c, t }; };
const ZA = (S, x, y, r = 40) => { const g = L5.grp(S.sub, x, y, 1); C.flag(g, S.sub.defs, 'za', { r }); return g; };

// =====================================================================================================
// COLD OPEN (night, then ember for the freeze, mint for the answer)
// =====================================================================================================
cut(0, 'night', { ground: 'city', cam: { z0: 1.12, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 960, y: 560, s: 1.25, col: CYAN, label: 'R100 000', fs: 96 }); const t = L5.tag(S.ui, 'THE MOST YOU’RE SURE TO GET BACK', { x: 960, y: 160, size: 50, bg: GOLD });
  cue(a + at('100000'), 'ding', .7); return { sh, t, k: at('100000') };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 5 }); s.t.set(lt, .2); });

cut(N('not a rand more', 6.4), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const rp = L5.rope(S.sub, { x1: 360, x2: 1560, y: 820, posts: 4 }); const c = L5.coin(S.sub, { x: 600, y: 500, r: 80 }); const st = L5.stamp(S.ui, 'NOT A RAND MORE', { x: 960, y: 230, size: 100, col: RED });
  cue(a + .9, 'tick', .5); return { rp, c, st };
}, (s, lt, t) => { s.rp.tick(t, 1); const q = clamp(lt / .9); const x = lerp(520, 930, q) - (lt > .9 ? Math.sin((lt - .9) * 3) * 140 * Math.exp(-(lt - .9) * 1.5) : 0); L5.T(s.c, x, 560 - Math.abs(Math.sin(lt * 4)) * 90, lt * 140, 1); s.st.set(lt, 1.0); });

cut(N('one south african bank', 8.3), 'navy', { ground: 'none', cam: { z0: 1.15, z1: 1.0 }, stars: 140 }, (S, at, a) => {
  const gl = L5.globe(S.sub, { x: 960, y: 600, r: 330, sea: '#2f56c8', land: '#3fe6c8' }); const f = ZA(S, 960, 600, 90); const t = L5.tag(S.ui, 'ONE SOUTH AFRICAN BANK', { x: 960, y: 150, size: 50, bg: GOLD }); return { gl, f, t };
}, (s, lt, t) => { s.gl.tick(t); L5.pop(s.gl, lt, 0, { bob: 2 }); L5.pop(s.f, lt, .5, { bob: 6 }); s.t.set(lt, .3); });

cut(N('march 2018', 12.2), 'night', { ground: 'mountains', cam: { z0: 1.1, z1: 1.0 }, stars: 140 }, (S, at, a) => {
  const moon = L5.grp(S.sub, 1460, 260, 1); sv('circle', { cx: 0, cy: 0, r: 230, fill: L5.orbFill(S.sub.defs, '#fff3c4', .5) }, moon); sv('circle', { cx: 0, cy: 0, r: 110, fill: L5.ballFill(S.sub.defs, '#fff3c4') }, moon);
  const b = L5.big(S.ui, 'MARCH 2018', { x: 860, y: 520, size: 220, color: '#fff' }); return { moon, b };
}, (s, lt) => { L5.T(s.moon, 1460, 260 + Math.sin(lt) * 6, 0, 1); s.b.set(lt, .05); });

cut(N('thohoyandou', 13.7), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const p = photo(S, 'thoh', { x: 960, y: 520, w: 1240, h: 700, rot: -1.5 }); const t = L5.tag(S.ui, 'THOHOYANDOU, LIMPOPO', { x: 960, y: 960, size: 52, bg: GOLD }); const f = ZA(S, 1720, 560, 44); return { p, t, f };
}, (s, lt) => { s.p.set(lt, 0); s.t.set(lt, .4); L5.pop(s.f, lt, .5); }, { in: 'zoom' });

cut(N('meet gogo masindi', 16.0), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.1, x0: -40, x1: 40 } }, (S, at, a) => {
  const h = L5.house(S.sub, { x: 1350, y: 930, s: 1.3, col: '#ffb04a', roof: '#c2364a' }); const g = gogo(S.sub, { x: 700, y: 960, s: 1.4 });
  const t = L5.tag(S.ui, 'GOGO MASINDI', { x: 700, y: 180, size: 58, bg: GOLD }); const t2 = L5.tag(S.ui, 'AN ILLUSTRATION', { x: 700, y: 255, size: 30, bg: 'rgba(255,255,255,.85)' }); cue(a + .2, 'pop', .4); return { h, g, t, t2 };
}, (s, lt, t) => { s.h.tick && s.h.tick(t); s.g.set(t, { pose: lt > .2 && lt < 1.6 ? 'wave' : 'stand' }); s.t.set(lt, .15); s.t2.set(lt, .4); });

cut(N('shes a retired teacher', 17.6), 'sunset', { ground: 'none', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const g = gogo(S.sub, { x: 520, y: 980, s: 1.2 }); const j = L5.jar(S.sub, { x: 1250, y: 900, s: 1.3 }); const n = L5.big(S.ui, '', { x: 1250, y: 260, size: 170, color: GOLD }); const tg = L5.tag(S.ui, 'RETIRED TEACHER', { x: 520, y: 330, size: 44 });
  const k = at('250000'); for (let i = 0; i < 5; i++) cue(a + k + i * .3, 'coin', .45); return { g, j, n, tg, k };
}, (s, lt, t) => { s.g.set(t, { pose: 'present', poseK: clamp(lt / .5) }); const q = clamp((lt - s.k + .3) / 1.8); s.j.level(q); L5.pop(s.j, lt, 0, { bob: 3 }); s.n.innerHTML = fmt(250000 * E.outC(q)); s.n.set(lt, s.k - .3); s.tg.set(lt, .2); }, { in: 'whip' });

cut(N('saved at vbs mutual bank', 20.9), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 600, y: 960, s: 1.0, col: '#d9f0ff', roof: '#0a7a8c' }); const g = gogo(S.sub, { x: 1000, y: 980, s: .9 }); const l = logo(S, 'vbs', { x: 1380, y: 440, w: 620, from: 'right' });
  cue(a + at('vbs'), 'pop', .5); return { b, g, l, k: at('vbs') };
}, (s, lt, t) => { s.b.tick(t); s.g.set(t, { x: 1000 - lt * 90, walk: t * 6, flip: true }); s.l.set(lt, s.k - .1); });

cut(N('its her whole retirement', 23.7), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 960, y: 960, s: 1.6 }); j.level(1); const t = L5.big(S.ui, 'HER WHOLE RETIREMENT', { x: 960, y: 170, size: 110, color: '#fff' }); return { j, t };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 4, sway: 1 }); s.t.set(lt, .15); }, { in: 'fade' });

cut(N('on sunday the eleventh', 25.8), 'night', { ground: 'mountains', cam: { z0: 1.15, z1: 1.0 }, stars: 120 }, (S, at, a) => {
  const c = cal(S.sub, { x: 960, y: 560, s: 1.15, top: 'MARCH 2018', big: '11', sub: 'SUNDAY' }); cue(a + .2, 'paper', .6); return { c };
}, (s, lt) => { L5.pop(s.c, lt, 0, { r: 3, sway: 1.2 }); });

cut(N('the reserve bank takes control', 27.4), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = photo(S, 'sarb', { x: 620, y: 520, w: 560, h: 760, rot: 2 }); const l = logo(S, 'sarb', { x: 1300, y: 470, w: 600, from: 'right', caption: 'TAKES CONTROL OF VBS' }); cue(a + .3, 'pop', .4); return { p, l };
}, (s, lt) => { s.p.set(lt, 0); s.l.set(lt, .25); }, { in: 'zoom' });

cut(N('her account is frozen', 30.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 30 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 960, y: 540, s: 1.1, w: 340, h: 620, glow: '#8fd8ff', screen: screenBal('MY SAVINGS', (t, v, s) => { v.textContent = 'R250 000'; s.textContent = t - a > .7 ? 'ACCOUNT FROZEN' : ''; }) });
  const ic = L5.ice(S.sub, { x: 960, y: 540, w: 420, h: 720, s: 1.1 }); const st = L5.stamp(S.ui, 'FROZEN', { x: 960, y: 900, size: 110, col: CYAN, rot: -6 }); cue(a + .7, 'thud', .5); return { p, ic, st };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 2 }); const q = E.outC(clamp((lt - .4) / .5)); L5.T(s.ic, 960, lerp(-300, 540, q), 0, 1.1); s.ic.setAttribute('opacity', q > 0 ? .9 : 0); s.st.set(lt, .8); }, { in: 'flash' });

cut(N('four months later', 32.6), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const cs = ['MAR', 'APR', 'MAY', 'JUN', 'JUL'].map((m, i) => { const c = cal(S.sub, { x: 960, y: 560, s: .8, top: m + ' 2018', big: String(i + 3), sub: i === 4 ? 'PAY-OUT' : '' }); return c; }); const t = L5.tag(S.ui, '4 MONTHS', { x: 960, y: 150, size: 54, bg: GOLD });
  for (let i = 0; i < 4; i++) cue(a + .25 + i * .22, 'paper', .3); return { cs, t };
}, (s, lt) => { s.cs.forEach((c, i) => { const q = clamp((lt - .2 - i * .22) / .25); const rev = 4 - i; L5.T(c, 960 + (i === 4 ? 0 : q * 900), 560 - q * 200, q * 30, .8); c.setAttribute('opacity', i === 4 || q < 1 ? 1 : 0); }); s.cs.slice().reverse().forEach(c => c.parentNode.appendChild(c)); s.t.set(lt, .1); });

cut(N('she gets 100000 rand back', 33.3), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const g = gogo(S.sub, { x: 640, y: 980, s: 1.3 }); const b = L5.big(S.ui, '+R100 000', { x: 1300, y: 420, size: 190, color: GREEN }); const rain = coinRain(S, 16, 4, [400, -300, 500, 200]); cue(a + .3, 'coins', .5); return { g, b, rain };
}, (s, lt, t) => { s.g.set(t, { pose: lt > .4 ? 'cheer' : 'stand', poseK: clamp((lt - .4) / .4), from: 'stand' }); s.b.set(lt, .2); s.rain(lt * .8); });

cut(N('and the other 150000', 36.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 760, y: 920, s: 1.4 }); j.level(.6); const q = L5.big(S.ui, 'R150 000?', { x: 1340, y: 480, size: 170, color: GOLD }); const tg = L5.tag(S.ui, 'THE REST OF HER SAVINGS', { x: 1340, y: 640, size: 42 }); return { j, q, tg };
}, (s, lt) => { L5.pop(s.j, lt, 0, { sway: 2 }); s.q.set(lt, .2); s.tg.set(lt, .5); }, { in: 'whip' });

cut(N('more than eight years later', 38.7), 'night', { ground: 'mountains', cam: { z0: 1.12, z1: 1.0 }, stars: 140 }, (S, at, a) => {
  const n = L5.big(S.ui, '2018', { x: 960, y: 480, size: 260, color: '#fff' }); const t = L5.tag(S.ui, 'MORE THAN 8 YEARS LATER', { x: 960, y: 700, size: 50, bg: GOLD }); for (let i = 0; i < 8; i++) cue(a + .2 + i * .18, 'tick', .25); return { n, t };
}, (s, lt) => { s.n.textContent = String(2018 + Math.min(8, Math.floor(clamp(lt / 1.6) * 8))); s.n.set(lt, 0); s.t.set(lt, .5); });

cut(N('she has got back', 40.0), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const bb = bar(S.sub, { x: 260, y: 520, w: 1400, h: 140, max: 150000 }); bb.seg(0, 150000, '#5a1a3a'); bb.seg(0, 38400, GOLD);
  const n = L5.big(S.ui, 'R38 400', { x: 960, y: 330, size: 170, color: GOLD }); const t = L5.tag(S.ui, 'BACK, OF THE OTHER R150 000', { x: 960, y: 800, size: 46 }); const k = at('38400'); cue(a + k, 'ding', .6); return { bb, n, t, k };
}, (s, lt) => { s.bb.grow(0, 1); s.bb.grow(1, E.outC(clamp((lt - s.k + .2) / .9))); s.n.set(lt, s.k - .1); s.t.set(lt, s.k + .4); });

cut(N('remember that number', 44.2), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.14 }, stars: 80 }, (S, at, a) => {
  const ln = L5.lens(S.sub, { x: 960, y: 520, r: 300, col: GOLD }); const n = L5.big(S.ui, 'R38 400', { x: 940, y: 500, size: 200, color: '#fff' }); const t = L5.tag(S.ui, 'WE’LL COME BACK TO IT', { x: 960, y: 920, size: 44 }); return { ln, n, t, k: at('well come') };
}, (s, lt) => { L5.pop(s.ln, lt, 0, { r: 4, sway: 2 }); s.n.set(lt, .1); s.t.set(lt, s.k - .1); }, { in: 'iris' });

cut(N('so how was a bank built', 47.0), 'navy', { ground: 'city', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 760, y: 960, s: 1.15, col: '#e9e4ff', roof: '#5a3ad0' }); const ln = L5.link(S.sub, 900, 700, 1700, 360, { col: GOLD, n: 8, bend: -160 }); const t = L5.tag(S.ui, 'BUILT FOR ORDINARY PEOPLE', { x: 760, y: 150, size: 46 }); const st = L5.stamp(S.ui, 'EMPTIED', { x: 1420, y: 760, size: 110, col: RED }); return { b, ln, t, st, k: at('emptied') };
}, (s, lt, tt) => { s.b.tick(tt); s.ln.set(tt, clamp(lt / .6), .7); s.t.set(lt, .2); s.st.set(lt, s.k); });

cut(N('where did the money go', 50.6), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 120 }, (S, at, a) => {
  const v = L5.vault(S.sub, { x: 960, y: 560, r: 240 }); const q = L5.big(S.ui, '?', { x: 1400, y: 360, size: 300, color: GOLD }); const rain = coinRain(S, 14, 9, [820, 420, 280, 60]); return { v, q, rain };
}, (s, lt, t) => { s.v.tick(t, lt * 60); L5.pop(s.v, lt, 0); s.q.set(lt, .3); s.rain(lt * .7); });

cut(N('and why did one number', 52.1), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 120 }, (S, at, a) => {
  const rp = L5.rope(S.sub, { x1: 360, x2: 1560, y: 900, posts: 4 }); const b = L5.big(S.ui, 'R100 000', { x: 960, y: 430, size: 240, color: GOLD }); const t = L5.tag(S.ui, 'ONE NUMBER', { x: 960, y: 150, size: 50 }); cue(a + at('100000'), 'ding', .4); return { rp, b, t, k: at('100000') };
}, (s, lt, t) => { s.rp.tick(t, clamp(lt / 1)); s.b.set(lt, s.k - .2); s.t.set(lt, .1); });

cut(N('decide who lost nothing', 55.0), 'teal', { ground: 'hills', cam: { z0: 1.05, z1: 1.0 } }, (S, at, a) => {
  const rp = L5.rope(S.sub, { x1: 960, x2: 960.1, y: 980, posts: 2 }); const pole = L5.grp(S.sub, 960, 980, 1); sv('rect', { x: -14, y: -620, width: 28, height: 620, rx: 12, fill: L5.fill(S.sub.defs, '#d8dcf0') }, pole);
  const lbl = L5.big(S.ui, 'R100 000', { x: 960, y: 220, size: 140, color: GOLD }); const L = crowd(S.sub, { n: 6, cols: 3, x0: 260, y0: 780, dx: 190, dy: 160, s: .55, seed: 3 }); const R = crowd(S.sub, { n: 6, cols: 3, x0: 1240, y0: 780, dx: 190, dy: 160, s: .55, seed: 8 });
  const t1 = L5.tag(S.ui, 'LOST NOTHING', { x: 450, y: 400, size: 48, bg: GREEN }); const t2 = L5.tag(S.ui, 'LOST A LOT', { x: 1440, y: 400, size: 48, bg: RED, color: '#fff' }); return { pole, lbl, L, R, t1, t2, k1: at('lost nothing'), k2: at('lost a lot') };
}, (s, lt, t) => { L5.pop(s.pole, lt, 0, { bob: 0 }); s.lbl.set(lt, .3); crowdSet(s.L, lt, t, 0, { pose: lt > s.k1 ? 'cheer' : 'stand' }); crowdSet(s.R, lt, t, .1, { pose: lt > s.k2 ? 'sad' : 'stand', expr: lt > s.k2 ? 'sad' : 'smile' }); s.t1.set(lt, s.k1); s.t2.set(lt, s.k2); });

cut(N('heres the answer up front', 58.8), 'mint', { ground: 'hills', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 960, y: 560, s: 1.3, col: GREEN, label: 'R100 000', fs: 96 }); const t0 = L5.tag(S.ui, 'THE ANSWER', { x: 960, y: 140, size: 50, bg: GOLD });
  cue(a + at('100000'), 'ding', .6); return { sh, t0 };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 5 }); s.t0.set(lt, .1); }, { in: 'zoom' });

cut(N('per person per bank', 63.7), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const F = gogo(S.sub, { x: 600, y: 990, s: 1.15 }); const b = L5.bankFront(S.sub, { x: 1340, y: 980, s: .75, col: '#e4fff2', roof: '#108064' }); const t1 = L5.tag(S.ui, 'PER PERSON', { x: 600, y: 240, size: 60, bg: GOLD }); const t2 = L5.tag(S.ui, 'PER BANK', { x: 1340, y: 240, size: 60, bg: GOLD });
  return { F, b, t1, t2, k2: at('per bank') };
}, (s, lt, t) => { s.F.set(t, { pose: 'point', poseK: clamp(lt / .4), from: 'stand' }); s.b.tick(t); s.t1.set(lt, 0); s.t2.set(lt, s.k2 - .1); }, { in: 'whip' });

cut(N('above that line you wait', 65.9), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.0, x0: 120, x1: -120 } }, (S, at, a) => {
  const rp = L5.rope(S.sub, { x1: 200, x2: 1720, y: 940, posts: 5 }); const q = []; for (let i = 0; i < 9; i++) q.push(L5.figure(S.sub, { x: 1700 - i * 170, y: 760 - i * 14, s: .62 - i * .03, seed: i + 2, shirt: ['#ff8f3a', '#47e3ff', '#ff5fa2', '#ffd84a'][i % 4], female: i % 2 === 0, elder: i === 3 }));
  const t = L5.tag(S.ui, 'ABOVE R100 000: YOU WAIT IN A QUEUE', { x: 960, y: 160, size: 50, bg: GOLD }); return { rp, q, t };
}, (s, lt, t) => { s.rp.tick(t, 1); s.q.forEach((F, i) => F.set(t + i, { pose: i % 3 === 0 ? 'hips' : 'stand', expr: 'worried' })); s.t.set(lt, .2); }, { in: 'whip' });

cut(N('by the end of this video', 68.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 700, y: 560, s: 1.1, w: 340, h: 620, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: 110, fill: '#0a7a8c' }, g); L5.txt(g, 'CHECK MY BANK', { x: w / 2, y: 74, 'font-size': 40, fill: '#fff' });
    const rows = ['CHECK THE LIST', 'KNOW YOUR NUMBER', 'SPREAD IT OUT'].map((r, i) => { const gg = sv('g', {}, g); sv('rect', { x: 20, y: 150 + i * 140, width: w - 40, height: 110, rx: 20, fill: '#e6f7f2' }, gg); sv('circle', { cx: 70, cy: 205 + i * 140, r: 28, fill: '#3fe68a' }, gg); L5.txt(gg, r, { x: w / 2 + 30, y: 220 + i * 140, 'font-size': 32, fill: '#1b1533' }); return gg; });
    return t => rows.forEach((r, i) => r.setAttribute('opacity', t - a > .4 + i * .5 ? 1 : 0)); } });
  const b = L5.big(S.ui, '2 MINUTES', { x: 1360, y: 480, size: 160, color: GOLD }); return { p, b, k: at('two minutes') };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 4 }); s.b.set(lt, s.k - .2); });

cut(N('and how to keep every rand', 71.9), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 960, y: 560, s: 1.05, w: 340, h: 620, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: 110, fill: '#108064' }, g); L5.txt(g, 'MY SAVINGS', { x: w / 2, y: 74, 'font-size': 40, fill: '#fff' });
    const rows = ['BANK A  R100 000', 'BANK B  R100 000', 'BANK C  R50 000'].map((r, i) => { const gg = sv('g', {}, g); sv('rect', { x: 20, y: 150 + i * 140, width: w - 40, height: 110, rx: 20, fill: '#e6f7f2' }, gg); L5.txt(gg, r, { x: w / 2 - 20, y: 218 + i * 140, 'font-size': 30, fill: '#1b1533' }); sv('circle', { cx: w - 50, cy: 205 + i * 140, r: 22, fill: '#3fe68a' }, gg); return gg; });
    return t => rows.forEach((r, i) => r.setAttribute('opacity', t - a > .2 + i * .35 ? 1 : 0)); } });
  const t = L5.tag(S.ui, 'EVERY RAND INSIDE THE LINE', { x: 960, y: 120, size: 48, bg: GOLD }); return { p, t };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 4 }); s.t.set(lt, .2); });

cut(N('lets start from zero', 76.3), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 420, r: 180, label: '0' }); const w = L5.big(S.ui, 'LET’S START FROM ZERO', { x: 960, y: 800, size: 130, color: '#fff' }); cue(a + .1, 'chime', .5); return { c, w };
}, (s, lt) => { L5.T(s.c, 960, 420 + Math.sin(lt * 2) * 10, 0, 1, Math.cos(lt * 3)); s.w.set(lt, .1); }, { chap: 1 });

// =====================================================================================================
// CH1 THE BANK OF THE PEOPLE (sunset, teal)
// =====================================================================================================
cut(N('vbs started in 1982', 78.0), 'sunset', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 560, y: 960, s: .9, col: '#ffe9d6', roof: '#c2364a' }); const l = logo(S, 'vbs', { x: 1340, y: 420, w: 600, from: 'right', caption: 'STARTED 1982 AS THE VENDA BUILDING SOCIETY' });
  const n = L5.big(S.ui, '1982', { x: 560, y: 220, size: 160, color: GOLD }); return { b, l, n, k: at('1982') };
}, (s, lt, t) => { s.b.tick(t); s.l.set(lt, .15); s.n.set(lt, s.k - .1); }, { chap: 1, in: 'zoom' });

cut(N('and became a mutual bank', 82.0), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.06, x0: -60, x1: 60 } }, (S, at, a) => {
  const ln = sv('rect', { x: 300, y: 700, width: 0, height: 14, rx: 7, fill: GOLD }, S.sub.svg); const p1 = L5.coin(S.sub, { x: 300, y: 707, r: 50, label: '' }); const p2 = L5.coin(S.sub, { x: 1620, y: 707, r: 50, label: '' });
  const t1 = L5.big(S.ui, '1982', { x: 300, y: 560, size: 100, color: '#fff' }); const t2 = L5.big(S.ui, '1992', { x: 1620, y: 560, size: 100, color: GOLD }); const tg = L5.tag(S.ui, 'BUILDING SOCIETY → MUTUAL BANK', { x: 960, y: 860, size: 46 }); return { ln, p1, p2, t1, t2, tg };
}, (s, lt) => { const q = E.ioC(clamp((lt - .3) / 1.4)); s.ln.setAttribute('width', 1320 * q); L5.pop(s.p1, lt, 0); L5.pop(s.p2, lt, 1.6); s.t1.set(lt, .1); s.t2.set(lt, 1.6); s.tg.set(lt, 1.9); });

cut(N('most of its branches', 85.1), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const p = photo(S, 'lwamondo', { x: 960, y: 520, w: 1240, h: 700, rot: 1.5 }); const t = L5.tag(S.ui, 'LIMPOPO', { x: 960, y: 950, size: 60, bg: GOLD }); return { p, t, k: at('limpopo') };
}, (s, lt) => { s.p.set(lt, 0); s.t.set(lt, s.k - .1); }, { in: 'fade' });

cut(N('by 2016 it had', 88.3), 'teal', { ground: 'none', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const fs = crowd(S.sub, { n: 30, cols: 10, x0: 280, y0: 520, dx: 150, dy: 200, s: .36, seed: 4 }); const b = L5.big(S.ui, '≈ 30 000 SAVERS', { x: 960, y: 170, size: 120, color: GOLD }); return { fs, b, k: at('thirty') };
}, (s, lt, t) => { crowdSet(s.fs, lt, t, 0); s.b.set(lt, s.k - .1); });

cut(N('pensioners', 92.1), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const fs = [0, 1].map(i => L5.figure(S.sub, { x: 760 + i * 380, y: 980, s: 1.2, elder: true, female: i === 1, seed: 6 + i, shirt: i ? '#ff5fa2' : '#47e3ff', glasses: true })); const t = L5.tag(S.ui, 'PENSIONERS', { x: 960, y: 180, size: 64, bg: GOLD }); return { fs, t };
}, (s, lt, t) => { s.fs.forEach((F, i) => F.set(t, { pose: i ? 'wave' : 'stand', look: i ? -1 : 1 })); s.t.set(lt, 0); }, { in: 'whip' });

cut(N('burial societies', 92.9), 'purple', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const fs = [0, 1, 2, 3].map(i => L5.figure(S.sub, { x: 480 + i * 320, y: 990, s: .95, seed: 3 + i, shirt: '#2a1f5a', female: i % 2 === 0, elder: i === 1 })); const d = L5.doc(S.sub, { x: 960, y: 380, s: .7, title: 'SOCIETY BOOK', accentC: '#5a24a8' }); const t = L5.tag(S.ui, 'BURIAL SOCIETIES', { x: 960, y: 120, size: 60, bg: GOLD }); return { fs, d, t };
}, (s, lt, t) => { s.fs.forEach((F, i) => F.set(t + i, { pose: i === 2 ? 'hold' : 'stand' })); L5.pop(s.d, lt, .1, { r: -3 }); s.t.set(lt, 0); });

cut(N('stokvels', 94.2), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 960, y: 760, s: .9 }); const fs = [0, 1, 2, 3, 4, 5].map(i => { const an = -Math.PI / 2 + (i - 2.5) * .5; return L5.figure(S.sub, { x: 960 + Math.cos(an) * 560 * (i < 3 ? -1 : 1) * (i < 3 ? 1 : 1), y: 1000, s: .7, female: true, seed: 2 + i, shirt: ['#ff8f3a', '#ffd84a', '#47e3ff', '#3fe68a', '#ff5fa2', '#b48aff'][i] }); });
  fs.forEach((F, i) => F.g._x = 300 + i * 264 + (i > 2 ? 200 : 0) - 100); const t = L5.tag(S.ui, 'STOKVELS', { x: 960, y: 150, size: 64, bg: GOLD }); for (let i = 0; i < 3; i++) cue(a + .2 + i * .3, 'coin', .3); return { j, fs, t };
}, (s, lt, t) => { s.j.level(.3 + .5 * clamp(lt / 1.2)); s.fs.forEach((F, i) => F.set(t + i, { x: F.g._x, pose: 'give', flip: i > 2 })); s.t.set(lt, 0); });

cut(N('teachers like gogo masindi', 95.4), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const bd = L5.grp(S.sub, 1250, 560, 1); sv('rect', { x: -330, y: -220, width: 660, height: 420, rx: 24, fill: L5.fill(S.sub.defs, '#1f6b4e') }, bd); sv('rect', { x: -350, y: -240, width: 700, height: 460, rx: 30, fill: 'none', stroke: '#c98a4a', 'stroke-width': 22 }, bd); L5.txt(bd, 'R1 + R1 = R2', { x: 0, y: 30, 'font-size': 90, fill: '#f4f1e6', 'font-family': 'Barlow' });
  const g = gogo(S.sub, { x: 560, y: 990, s: 1.3 }); const t = L5.tag(S.ui, 'TEACHERS', { x: 560, y: 220, size: 60, bg: GOLD }); return { bd, g, t };
}, (s, lt, t) => { L5.pop(s.bd, lt, 0, { bob: 2 }); s.g.set(t, { pose: 'point', poseK: clamp(lt / .4), from: 'stand', talk: .6 }); s.t.set(lt, 0); });

cut(N('they banked there because', 97.2), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const p = photo(S, 'village', { x: 760, y: 500, w: 1100, h: 640, rot: -1.5 }); const t1 = L5.tag(S.ui, 'CLOSE TO HOME', { x: 1520, y: 620, size: 52, bg: GOLD }); const t2 = L5.tag(S.ui, 'IT FELT LIKE THEIRS', { x: 1500, y: 760, size: 48 }); return { p, t1, t2, k1: at('close'), k2: at('felt like') };
}, (s, lt) => { s.p.set(lt, 0); s.t1.set(lt, s.k1); s.t2.set(lt, s.k2); }, { in: 'fade' });

cut(N('then much bigger money', 101.2), 'navy', { ground: 'city', cam: { z0: 1.1, z1: 1.0 } }, (S, at, a) => {
  const st = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 6 - Math.abs(i - 2); j++) st.push(L5.coin(S.sub, { x: 700 + i * 130, y: 900 - j * 40, r: 70, col: GOLD })); const t = L5.big(S.ui, 'MUCH BIGGER MONEY', { x: 960, y: 220, size: 130, color: '#fff' }); cue(a + .3, 'coins', .4); return { st, t };
}, (s, lt) => { s.st.forEach((c, i) => { const q = E.outB(clamp((lt - i * .05) / .4)); c.setAttribute('opacity', q > 0 ? 1 : 0); }); s.t.set(lt, .2); }, { in: 'zoom' });

cut(N('municipalities the councils', 103.8), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const h = townHall(S.sub, { x: 760, y: 960, s: 1.0, label: '' }); const tg = L5.tag(S.ui, 'MUNICIPALITY', { x: 760, y: 220, size: 58, bg: GOLD });
  const tap = L5.grp(S.sub, 1420, 520, 1.2); sv('rect', { x: -100, y: -30, width: 200, height: 60, rx: 26, fill: L5.fill(S.sub.defs, '#c9d4e8') }, tap); sv('rect', { x: 60, y: -10, width: 50, height: 110, rx: 20, fill: L5.fill(S.sub.defs, '#c9d4e8') }, tap); const drop = sv('path', { d: 'M85,120 Q105,160 85,180 Q65,160 85,120Z', fill: CYAN }, tap);
  const bulb = L5.grp(S.sub, 1420, 820, 1); sv('circle', { cx: 0, cy: 0, r: 160, fill: L5.orbFill(S.sub.defs, '#ffd84a', .5) }, bulb); sv('circle', { cx: 0, cy: 0, r: 70, fill: L5.ballFill(S.sub.defs, '#ffe14a') }, bulb); sv('rect', { x: -36, y: 60, width: 72, height: 60, rx: 12, fill: '#9aa6c8' }, bulb);
  return { h, tg, tap, drop, bulb, k1: at('water'), k2: at('electricity') };
}, (s, lt) => { L5.pop(s.h, lt, 0, { bob: 0 }); s.tg.set(lt, .1); L5.pop(s.tap, lt, s.k1 - .2); s.drop.setAttribute('transform', `translate(0,${((lt * 120) % 140).toFixed(1)})`); L5.pop(s.bulb, lt, s.k2 - .2, { bob: 4 }); });

cut(N('moved their money into vbs', 107.6), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06, x0: -50, x1: 50 } }, (S, at, a) => {
  const h = townHall(S.sub, { x: 420, y: 960, s: .7 }); const b = L5.bankFront(S.sub, { x: 1500, y: 960, s: .75, col: '#ffe9d6', roof: '#c2364a' }); const ln = L5.link(S.sub, 560, 600, 1400, 560, { col: GOLD, n: 7, bend: -220, width: 12 }); const l = logo(S, 'vbs', { x: 1500, y: 240, w: 380, h: 230 }); return { h, b, ln, l, k: at('vbs') };
}, (s, lt, t) => { s.b.tick(t); s.ln.set(t, clamp(lt / .7), .7); s.l.set(lt, s.k - .1); }, { in: 'whip' });

cut(N('fifteen of them', 109.8), 'navy', { ground: 'none', cam: { z0: 1.1, z1: 1.0 } }, (S, at, a) => {
  const hs = []; for (let i = 0; i < 15; i++) hs.push(townHall(S.sub, { x: 330 + (i % 5) * 315, y: 420 + Math.floor(i / 5) * 230, s: .26 })); const b = L5.big(S.ui, '15 MUNICIPALITIES', { x: 960, y: 140, size: 100, color: GOLD });
  const tg = ['LIMPOPO', 'NORTH WEST', 'GAUTENG'].map((p, i) => L5.tag(S.ui, p, { x: 480 + i * 480, y: 1000, size: 42 })); return { hs, b, tg, ks: [at('limpopo'), at('north west'), at('gauteng')] };
}, (s, lt) => { s.hs.forEach((h, i) => L5.pop(h, lt, i * .06, { bob: 2, ph: i })); s.b.set(lt, .1); s.tg.forEach((g, i) => g.set(lt, s.ks[i])); });

cut(N('deposited about 16 billion', 113.2), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const v = L5.vault(S.sub, { x: 1350, y: 600, r: 230, col: '#c8b8e8' }); const rain = coinRain(S, 22, 13, [1050, -300, 600, 200]); const b = L5.big(S.ui, 'R1.6 BILLION', { x: 640, y: 480, size: 170, color: GOLD }); const t = L5.tag(S.ui, 'TOWNS’ MONEY IN VBS', { x: 640, y: 650, size: 44 }); cue(a + at('billion'), 'coins', .5); return { v, rain, b, t, k: at('billion') };
}, (s, lt, t) => { s.v.tick(t, lt * 40); L5.pop(s.v, lt, 0); s.rain(lt); s.b.set(lt, s.k - .3); s.t.set(lt, s.k + .2); });

cut(N('that money should never', 117.0), 'ember', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const w = L5.warn(S.sub, { x: 960, y: 560, s: 1.3 }); const st = L5.stamp(S.ui, 'NOT ALLOWED', { x: 960, y: 900, size: 110, col: '#ffd23a' }); cue(a + .5, 'stamp', .5); return { w, st };
}, (s, lt) => { L5.pop(s.w, lt, 0, { sway: 2 }); s.st.set(lt, .5); });

cut(N('the public protector later found', 119.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1400, source: 'Public Protector, via TimesLIVE', date: '30 June 2021', quote: 'These investments were made in violation of the provisions of section 13(1) of the Municipal Finance Management Act', hl: ['in violation', 'Municipal Finance Management Act'] }); return { r, k1: at('against the law'), k2: at('municipal money') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k1, s.k2] }); }, { in: 'fade' });

cut(N('and that national treasury', 124.1), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const h = L5.hall(S.sub, { x: 620, y: 960, s: .9, col: '#e9e4ff', roof: '#3a4fd0' }); const sign = L5.grp(S.sub, 1360, 560, 1.1); sv('circle', { cx: 0, cy: 0, r: 200, fill: L5.ballFill(S.sub.defs, '#ff3d5a') }, sign); sv('rect', { x: -130, y: -32, width: 260, height: 64, rx: 20, fill: '#fff' }, sign);
  const t = L5.tag(S.ui, 'NATIONAL TREASURY HAD SAID: DON’T', { x: 960, y: 150, size: 48, bg: GOLD }); return { h, sign, t };
}, (s, lt) => { L5.pop(s.sign, lt, .3, { r: -4, sway: 3 }); s.t.set(lt, .2); });

cut(N('so why would a town', 128.7), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const h = townHall(S.sub, { x: 620, y: 960, s: .9 }); const q = L5.big(S.ui, '?', { x: 1400, y: 460, size: 340, color: GOLD }); const t = L5.tag(S.ui, 'WATER MONEY IN A SMALL BANK?', { x: 960, y: 150, size: 46 }); return { h, q, t };
}, (s, lt) => { s.q.set(lt, .4); s.t.set(lt, .1); }, { in: 'whip' });

cut(N('hold that question', 132.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.14 }, stars: 100 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 960, y: 900, s: 1.3 }); j.level(0); const q = L5.big(S.ui, '?', { x: 960, y: 520, size: 260, color: GOLD }); const t = L5.tag(S.ui, 'HOLD THAT QUESTION', { x: 960, y: 140, size: 52, bg: GOLD }); return { j, q, t };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 3 }); s.q.set(lt, 0, { dy: 0 }); s.t.set(lt, .2); });

// =====================================================================================================
// CH2 THE GREAT BANK HEIST (purple, ember)
// =====================================================================================================
cut(N('in october 2018 the reserve bank published', 137.0), 'purple', { ground: 'city', cam: { z0: 1.1, z1: 1.0 } }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 760, y: 560, s: 1.3, title: 'FORENSIC REPORT', w: 400, h: 520, accentC: '#5a24a8' }); const l = logo(S, 'sarb', { x: 1400, y: 450, w: 480, h: 330, from: 'right', caption: 'PUBLISHED OCTOBER 2018' }); cue(a + .3, 'paper', .5); return { d, l };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -3, sway: 1 }); s.l.set(lt, .3); }, { chap: 1, in: 'zoom' });

cut(N('advocate terry motau', 141.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const c = L5.chair(S.sub, { x: 960, y: 980, s: 1.0, col: '#3a4fd0', name: 'ADV. TERRY MOTAU' }); const t = L5.tag(S.ui, 'THE INVESTIGATOR', { x: 960, y: 150, size: 50, bg: GOLD }); return { c, t };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 0 }); s.t.set(lt, .2); });

cut(N('its title', 143.3), 'ember', { ground: 'none', cam: { z0: 1.15, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 960, y: 600, s: 1.25, title: '', w: 600, h: 520, accentC: '#c22a2a' }); const w = L5.big(S.ui, 'THE GREAT<br>BANK HEIST', { x: 960, y: 560, size: 130, color: '#1b1533' }); w.style.whiteSpace = 'normal'; w.style.lineHeight = '1'; w.style.textShadow = 'none';
  cue(a + at('heist'), 'impact', .5); return { d, w, k: at('the great') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: 2 }); s.w.set(lt, s.k - .2); });

cut(N('it found that 189 billion', 146.1), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const v = L5.vault(S.sub, { x: 640, y: 580, r: 250, col: '#a8b0c8' }); const b = L5.big(S.ui, 'R0', { x: 1340, y: 480, size: 190, color: GOLD }); const ln = L5.link(S.sub, 760, 520, 1800, 200, { col: GOLD, n: 9, bend: -120, width: 12 }); const k = at('billion'); cue(a + k, 'ding', .5); return { v, b, ln, k };
}, (s, lt, t) => { s.v.tick(t, lt * 90); s.ln.set(t, 1, .8); const q = clamp((lt - .2) / 1.6); s.b.textContent = 'R' + (1.89 * E.outC(q)).toFixed(2) + ' BILLION'; s.b.style.fontSize = '150px'; s.b.set(lt, 0); });

cut(N('was in its words', 149.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 60 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1440, source: 'The Motau report, para 237', date: 'October 2018', quote: 'R1 894 923 674 was gratuitously received from VBS by some fifty three persons of interest', hl: ['gratuitously received', 'fifty three'] }); return { r, k1: at('gratuitously'), k2: at('fiftythree') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k1, s.k2] }); }, { in: 'fade' });

cut(N('people and companies', 154.0), 'magenta', { ground: 'none', cam: { z0: 1.1, z1: 1.0 } }, (S, at, a) => {
  const ns = []; const r = C.rnd(5); for (let i = 0; i < 53; i++) { const x = 300 + (i % 11) * 132, y = 360 + Math.floor(i / 11) * 140; if (r() < .6) ns.push(L5.coin(S.sub, { x, y, r: 46, label: '●', col: ['#ff8fc5', '#ffd84a', '#47e3ff'][i % 3] })); else ns.push(L5.node(S.sub, { x, y, s: .42, col: ['#ff5fa2', '#3a4fd0', '#0fa3a8'][i % 3] })); }
  const b = L5.big(S.ui, '53 PEOPLE AND COMPANIES', { x: 960, y: 170, size: 100, color: '#fff' }); return { ns, b };
}, (s, lt) => { s.ns.forEach((n, i) => L5.pop(n, lt, i * .025, { bob: 3, ph: i })); s.b.set(lt, .1); });

cut(N('between march 2015', 156.5), 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const ln = sv('rect', { x: 260, y: 600, width: 0, height: 26, rx: 13, fill: RED }, S.sub.svg); const t1 = L5.big(S.ui, 'MAR 2015', { x: 300, y: 480, size: 90, color: '#fff' }); const t2 = L5.big(S.ui, 'JUN 2018', { x: 1620, y: 480, size: 90, color: GOLD });
  const t3 = L5.tag(S.ui, 'MORE THAN 3 YEARS OF LOOTING (MOTAU REPORT)', { x: 960, y: 760, size: 42 }); return { ln, t1, t2, t3, k: at('june') };
}, (s, lt) => { s.ln.setAttribute('width', 1400 * E.ioC(clamp((lt - .2) / (s.k + .2)))); s.t1.set(lt, 0); s.t2.set(lt, s.k - .1); s.t3.set(lt, s.k + .3); });

cut(N('later estimates put', 159.0), 'ember', { ground: 'city', cam: { z0: 1.12, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const rain = coinRain(S, 26, 31, [300, -400, 1320, 200]); const b = L5.big(S.ui, '≈ R2.3 BILLION LOST', { x: 960, y: 420, size: 150, color: GOLD }); const t = L5.tag(S.ui, 'LATER ESTIMATES', { x: 960, y: 600, size: 44 }); cue(a + at('billion'), 'thud', .5); return { rain, b, t, k: at('2.3') };
}, (s, lt) => { s.rain(lt * .9); s.b.set(lt, s.k - .2); s.t.set(lt, .2); });

cut(N('heres how it worked', 163.5), 'navy', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const n1 = L5.node(S.sub, { x: 360, y: 600, s: 1.1, col: '#0fa3a8', label: 'SAVERS' }); const n2 = L5.node(S.sub, { x: 960, y: 600, s: 1.3, col: '#3a4fd0', label: 'VBS' }); const n3 = L5.node(S.sub, { x: 1560, y: 600, s: 1.1, col: '#c22a5a', label: 'INSIDERS' });
  const l1 = L5.link(S.sub, 480, 560, 820, 560, { col: GOLD, n: 4, bend: -60 }); const l2 = L5.link(S.sub, 1100, 560, 1440, 560, { col: GOLD, n: 4, bend: -60 }); const t = L5.big(S.ui, 'HOW IT WORKED', { x: 960, y: 200, size: 110, color: '#fff' }); return { n1, n2, n3, l1, l2, t };
}, (s, lt, t) => { [s.n1, s.n2, s.n3].forEach((n, i) => L5.pop(n, lt, i * .2, { bob: 3, ph: i })); s.l1.set(t, clamp((lt - .4) / .5), .6); s.l2.set(t, clamp((lt - .8) / .5), .6); s.t.set(lt, .1); }, { in: 'zoom' });

cut(N('savers and towns put money in', 165.9), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const v = L5.vault(S.sub, { x: 1300, y: 560, r: 230 }); const g = gogo(S.sub, { x: 360, y: 1000, s: .8 }); const h = townHall(S.sub, { x: 720, y: 980, s: .45 });
  const l1 = L5.link(S.sub, 420, 640, 1100, 520, { col: GOLD, n: 5, bend: -160 }); const l2 = L5.link(S.sub, 760, 740, 1100, 600, { col: GOLD, n: 5, bend: -80 }); const t = L5.tag(S.ui, 'MONEY IN', { x: 960, y: 150, size: 54, bg: GREEN }); return { v, g, h, l1, l2, t };
}, (s, lt, t) => { s.v.tick(t, lt * 30); s.g.set(t, { pose: 'give' }); s.l1.set(t, clamp(lt / .5), .6); s.l2.set(t, clamp((lt - .3) / .5), .6); s.t.set(lt, .1); });

cut(N('insiders and their friends', 168.4), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.08, x0: 40, x1: -40 } }, (S, at, a) => {
  const v = L5.vault(S.sub, { x: 560, y: 560, r: 230, col: '#a8b0c8' }); const fs = [0, 1, 2].map(i => L5.figure(S.sub, { x: 1120 + i * 230, y: 1000, s: .9, seed: 11 + i, shirt: '#1f1a33', pants: '#120e22', hair: i === 1 ? 'bald' : undefined }));
  const ln = L5.link(S.sub, 700, 500, 1400, 640, { col: GOLD, n: 7, bend: -140, width: 12 }); const t = L5.tag(S.ui, 'MONEY OUT', { x: 960, y: 150, size: 54, bg: RED, color: '#fff' }); return { v, fs, ln, t };
}, (s, lt, t) => { s.v.tick(t, -lt * 40); s.fs.forEach((F, i) => F.set(t + i, { pose: 'hold', expr: 'smile' })); s.ln.set(t, 1, .8); s.t.set(lt, .1); }, { in: 'whip' });

cut(N('as loans that were never', 171.0), 'ember', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 960, y: 560, s: 1.2, title: 'LOAN', w: 420, h: 520, accentC: '#c22a2a' }); const st = L5.stamp(S.ui, 'NEVER PROPERLY APPROVED', { x: 960, y: 600, size: 76, col: RED, rot: -10 }); cue(a + at('approved'), 'stamp', .5); return { d, st, k: at('properly') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -2 }); s.st.set(lt, s.k); });

cut(N('and as payments for nothing', 173.2), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const n = L5.note(S.sub, { x: 600, y: 520, s: 1.4, val: 'PAY' }); const bx = L5.grp(S.sub, 1300, 640, 1.2); sv('rect', { x: -160, y: -100, width: 320, height: 200, rx: 20, fill: L5.fill(S.sub.defs, '#c98a4a') }, bx); sv('rect', { x: -170, y: -130, width: 340, height: 50, rx: 14, fill: L5.fill(S.sub.defs, '#a86a34') }, bx);
  const t = L5.big(S.ui, 'PAID FOR NOTHING', { x: 960, y: 170, size: 110, color: '#fff' }); return { n, bx, t };
}, (s, lt) => { const q = E.ioC(clamp(lt / 1.2)); L5.T(s.n, lerp(600, 1300, q), 520 + Math.sin(q * Math.PI) * -120, q * 20, 1.4 - q * .6); L5.pop(s.bx, lt, 0, { bob: 3 }); s.t.set(lt, .3); });

cut(N('a large part of the loan book', 175.1), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 50 }, (S, at, a) => {
  const m = L5.grp(S.sub, 960, 560, 1); sv('rect', { x: -460, y: -300, width: 920, height: 560, rx: 30, fill: L5.fill(S.sub.defs, '#1b1f3a') }, m); sv('rect', { x: -430, y: -270, width: 860, height: 500, rx: 16, fill: '#e9f0ff' }, m); sv('rect', { x: -60, y: 260, width: 120, height: 80, fill: '#1b1f3a' }, m); sv('rect', { x: -200, y: 330, width: 400, height: 30, rx: 15, fill: '#1b1f3a' }, m);
  for (let i = 0; i < 5; i++) sv('rect', { x: -390, y: -210 + i * 90, width: 780, height: 60, rx: 10, fill: i === 3 ? '#ffffff' : '#c8d6f5', stroke: i === 3 ? RED : 'none', 'stroke-width': 6, 'stroke-dasharray': '16 10' }, m);
  const t = L5.tag(S.ui, 'NOT IN THE BANK’S SYSTEM', { x: 960, y: 140, size: 52, bg: GOLD }); return { m, t };
}, (s, lt) => { L5.pop(s.m, lt, 0, { bob: 2 }); s.t.set(lt, .4); }, { in: 'fade' });

cut(N('it sat in an excel spreadsheet', 178.5), 'mint', { ground: 'none', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const sh = L5.sheet(S.sub, { x: 960, y: 580, s: 1.3, cols: 7, rows: 8 }); const t = L5.tag(S.ui, 'A SPREADSHEET', { x: 960, y: 120, size: 56, bg: GOLD }); return { sh, t };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 2 }); s.sh.tick(t, .25); s.t.set(lt, .2); }, { in: 'zoom' });

cut(N('which the report said', 180.6), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 60 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1400, source: 'The Motau report, para 124', date: 'October 2018', quote: 'simply recorded on an Excel spreadsheet, which could be manipulated with ease', hl: ['Excel spreadsheet', 'manipulated with ease'] }); return { r, k: at('manipulated') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [.6, s.k] }); });

cut(N('and the towns', 184.1), 'teal', { ground: 'hills', cam: { z0: 1.15, z1: 1.0 } }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 1300, y: 900, s: 1.1 }); j.level(0); const h = townHall(S.sub, { x: 560, y: 960, s: .9 }); const q = L5.big(S.ui, '?', { x: 1300, y: 290, size: 200, color: GOLD }); const t = L5.tag(S.ui, 'THE QUESTION WE HELD', { x: 960, y: 140, size: 48 }); return { j, h, q, t };
}, (s, lt) => { L5.pop(s.j, lt, 0, { sway: 2 }); s.q.set(lt, .1); s.t.set(lt, .3); }, { in: 'iris' });

cut(N('the banks treasurer told', 185.3), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const c = L5.chair(S.sub, { x: 760, y: 980, s: .95, col: '#5a3ad0', name: 'THE TREASURER' }); const d = L5.doc(S.sub, { x: 1420, y: 560, s: .9, title: 'TESTIMONY', accentC: '#3a4fd0' }); const t = L5.tag(S.ui, 'TOLD THE INVESTIGATORS', { x: 960, y: 140, size: 50, bg: GOLD }); return { c, d, t };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 0 }); L5.pop(s.d, lt, .3, { r: 3 }); s.t.set(lt, .2); });

cut(N('every municipal deposit came', 188.6), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const h = townHall(S.sub, { x: 360, y: 960, s: .6 }); const b = L5.bankFront(S.sub, { x: 1560, y: 960, s: .6, col: '#ffe9d6', roof: '#c2364a' }); const ln = L5.link(S.sub, 480, 640, 1440, 640, { col: GOLD, n: 6, bend: -200, width: 12 });
  const c = L5.coin(S.sub, { x: 960, y: 540, r: 60, col: RED, label: '%' }); const t = L5.tag(S.ui, 'A SO-CALLED “COMMISSION”', { x: 960, y: 150, size: 50, bg: GOLD }); return { h, b, ln, c, t, k: at('commission') };
}, (s, lt, t) => { s.b.tick(t); s.ln.set(t, 1, .7); const q = clamp((lt - s.k) / 1); L5.T(s.c, 960, 480 + q * 330, q * 180, 1); s.c.setAttribute('opacity', lt > s.k - .3 ? 1 : 0); s.t.set(lt, s.k - .2); });

cut(N('in some cases 2', 192.3), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const ds = dots(S.sub, { x: 640, y: 560, n: 2, on: GOLD, off: '#3a2a6a', r: 24, gap: 64 }); const b = L5.big(S.ui, '2%', { x: 1440, y: 460, size: 300, color: GOLD }); const t = L5.tag(S.ui, 'OF EVERY DEPOSIT, IN SOME CASES', { x: 1440, y: 680, size: 40 }); return { ds, b, t };
}, (s, lt) => { dotsSet(s.ds, lt, 0); s.b.set(lt, .3); s.t.set(lt, .6); });

cut(N('paid to middlemen', 194.4), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const F = L5.figure(S.sub, { x: 960, y: 1000, s: 1.2, seed: 9, shirt: '#2a2440', pants: '#120e22', cap: '#1a1222' }); const c = L5.coin(S.sub, { x: 0, y: 0, r: 36 }); F.hold(1, c); const t = L5.tag(S.ui, 'MIDDLEMEN', { x: 960, y: 160, size: 58, bg: GOLD }); return { F, t };
}, (s, lt, t) => { s.F.set(t, { pose: 'hold', look: Math.sin(t) }); s.t.set(lt, .1); }, { in: 'whip' });

cut(N('some of it he said', 195.6), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const m = L5.figure(S.sub, { x: 600, y: 1000, s: 1.0, seed: 9, shirt: '#2a2440', pants: '#120e22', cap: '#1a1222' }); const o = L5.figure(S.sub, { x: 1320, y: 1000, s: 1.0, seed: 4, shirt: '#e9e4ff', pants: '#3a4fd0', flip: true }); const c = L5.coin(S.sub, { r: 40 });
  const t = L5.tag(S.ui, 'TO MUNICIPAL OFFICIALS (HIS TESTIMONY)', { x: 960, y: 160, size: 46, bg: GOLD }); return { m, o, c, t };
}, (s, lt, t) => { s.m.set(t, { pose: 'give' }); s.o.set(t, { pose: 'hold', flip: true }); const q = E.ioC(clamp((lt - .3) / 1)); L5.T(s.c, lerp(760, 1180, q), 640 - Math.sin(q * Math.PI) * 140, q * 360, 1); s.t.set(lt, .2); });

cut(N('the report said vbs', 198.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 60 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1400, source: 'The Motau report, para 239', date: 'October 2018', quote: 'VBS and Vele have been operated as a single criminal enterprise', hl: ['a single criminal enterprise'] }); return { r, k: at('a single') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k] }); }, { in: 'fade' });

cut(N('a single criminal enterprise', 203.0), 'ember', { ground: 'city', cam: { z0: 1.12, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const v = L5.vault(S.sub, { x: 960, y: 600, r: 250, col: '#7d8aa8' }); const st = L5.stamp(S.ui, 'A SINGLE CRIMINAL ENTERPRISE', { x: 960, y: 220, size: 80, col: RED, rot: -4 }); const t = L5.tag(S.ui, 'THE MOTAU REPORT, OCTOBER 2018', { x: 960, y: 960, size: 38 }); cue(a + .2, 'stamp', .4); return { v, st, t };
}, (s, lt, t) => { s.v.tick(t, lt * 20); L5.pop(s.v, lt, 0); s.st.set(lt, .15); s.t.set(lt, .5); });

cut(N('by march 2018 the bank', 205.3), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 30 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 960, y: 540, s: 1.1, w: 340, h: 620, glow: '#ff6a6a', screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: 110, fill: '#c22a2a' }, g); L5.txt(g, 'WITHDRAWAL', { x: w / 2, y: 74, 'font-size': 40, fill: '#fff' }); sv('circle', { cx: w / 2, cy: 280, r: 90, fill: '#ffd6dc' }, g); L5.txt(g, '✕', { x: w / 2, y: 312, 'font-size': 110, fill: '#e0245e' }); L5.txt(g, 'FAILED', { x: w / 2, y: 470, 'font-size': 64, fill: '#1b1533' }); return null; } });
  const t = L5.big(S.ui, 'IT COULDN’T PAY', { x: 960, y: 980, size: 100, color: '#fff' }); cue(a + .3, 'thud', .5); return { p, t };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 3, sway: 2 }); s.t.set(lt, .4); });

cut(N('on the eleventh of march it was placed', 208.9), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const c = cal(S.sub, { x: 560, y: 560, s: .9, top: 'MARCH 2018', big: '11', sub: 'CURATORSHIP' }); const l = logo(S, 'sarb', { x: 1340, y: 480, w: 520, from: 'right', caption: 'TAKES OVER: CURATORSHIP' }); return { c, l };
}, (s, lt) => { L5.pop(s.c, lt, 0, { r: -2 }); s.l.set(lt, .3); });

cut(N('every account was frozen', 212.1), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const ps = [0, 1, 2].map(i => L5.phone(S.sub, { x: 480 + i * 480, y: 560, s: .8, w: 300, h: 560, glow: '#8fd8ff', screen: screenBal('ACCOUNT', (t, v, s2) => { v.textContent = ['R8 400', 'R46 000', 'R91 200'][i]; v.setAttribute('font-size', 64); s2.textContent = 'FROZEN'; }) }));
  const ic = ps.map((p, i) => L5.ice(S.sub, { x: 480 + i * 480, y: 560, w: 360, h: 640, s: .8 })); cue(a + .5, 'thud', .4); return { ps, ic };
}, (s, lt, t) => { s.ps.forEach(p => p.tick(t)); s.ic.forEach((g, i) => { const q = E.outC(clamp((lt - .2 - i * .2) / .4)); L5.T(g, 480 + i * 480, lerp(-300, 560, q), 0, .8); }); });

cut(N('including gogo masindis', 214.6), 'night', { ground: 'mountains', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const g = gogo(S.sub, { x: 760, y: 990, s: 1.35 }); const p = L5.phone(S.sub, { x: 0, y: 0, s: .25, w: 300, h: 560, glow: '#8fd8ff' }); g.hold(1, p); const t = L5.tag(S.ui, 'GOGO MASINDI: R250 000 FROZEN', { x: 1200, y: 300, size: 46, bg: CYAN }); return { g, t };
}, (s, lt, t) => { s.g.set(t, { pose: 'phone', expr: 'sad' }); s.t.set(lt, .3); });

// =====================================================================================================
// CH3 THE LINE AT R100,000 (navy, magenta, ember, teal)
// =====================================================================================================
cut(N('now heres the part that matters', 216.9), 'magenta', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 480, r: 230, label: 'R' }); const t = L5.big(S.ui, 'THE PART FOR YOUR MONEY', { x: 960, y: 950, size: 100, color: '#fff' }); return { c, t };
}, (s, lt) => { L5.T(s.c, 960, 480 + Math.sin(lt * 2) * 10, 0, 1, Math.cos(lt * 1.6)); s.t.set(lt, .3); }, { chap: 1, in: 'zoom' });

cut(N('in 2018 south africa had', 219.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const fr = L5.grp(S.sub, 960, 520, 1); sv('path', { d: 'M0,-230 Q120,-170 200,-180 Q210,60 0,240 Q-210,60 -200,-180 Q-120,-170 0,-230Z', fill: 'none', stroke: '#9aa6c8', 'stroke-width': 14, 'stroke-dasharray': '30 22' }, fr); const f = ZA(S, 960, 140, 44);
  const st = L5.stamp(S.ui, 'NO DEPOSIT INSURANCE', { x: 960, y: 560, size: 90, col: RED, rot: -8 }); const t = L5.tag(S.ui, '2018', { x: 960, y: 900, size: 56, bg: GOLD }); cue(a + at('no'), 'stamp', .5); return { fr, f, st, t, k: at('no deposit') };
}, (s, lt) => { L5.pop(s.fr, lt, 0, { sway: 1 }); L5.pop(s.f, lt, .2); s.st.set(lt, s.k); s.t.set(lt, .1); });

cut(N('when a bank failed government', 224.1), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const ds = [0, 1, 2, 3].map(i => L5.doc(S.sub, { x: 600 + i * 240, y: 560 - i * 20, s: .75, title: 'CASE ' + (i + 1), accentC: ['#3a4fd0', '#c22a5a', '#0fa3a8', '#ff8f3a'][i] })); const t = L5.big(S.ui, 'CASE BY CASE', { x: 960, y: 150, size: 120, color: '#fff' }); return { ds, t, k: at('case by case') };
}, (s, lt) => { s.ds.forEach((d, i) => L5.pop(d, lt, .1 + i * Math.max(.25, (s.k - .1) / 4), { r: (i - 1.5) * 4 })); s.t.set(lt, s.k - .2); });

cut(N('and taxpayers carried the cost', 228.0), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06, x0: -60, x1: 60 } }, (S, at, a) => {
  const fs = [0, 1, 2, 3].map(i => L5.figure(S.sub, { x: 600 + i * 240, y: 1000, s: .8, seed: 2 + i, shirt: ['#ff8f3a', '#47e3ff', '#ff5fa2', '#3fe68a'][i], female: i % 2 === 1 })); const c = L5.coin(S.sub, { x: 960, y: 520, r: 220 });
  const t = L5.tag(S.ui, 'TAXPAYERS CARRIED THE COST', { x: 960, y: 140, size: 52, bg: GOLD }); return { fs, c, t };
}, (s, lt, t) => { s.fs.forEach((F, i) => F.set(t, { pose: 'cheer', x: 600 + i * 240 + lt * 40, walk: t * 4 + i, expr: 'worried' })); L5.T(s.c, 960 + lt * 40, 470 + Math.sin(t * 4) * 6, Math.sin(t * 2) * 3, 1); s.t.set(lt, .2); });

cut(N('at first the reserve bank guaranteed', 230.5), 'navy', { ground: 'city', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const l = logo(S, 'sarb', { x: 560, y: 460, w: 480, h: 330, from: 'left' }); const b = L5.big(S.ui, 'R50 000', { x: 1340, y: 440, size: 220, color: GOLD }); const t = L5.tag(S.ui, 'GUARANTEED PER PERSON, AT FIRST', { x: 1340, y: 640, size: 42 }); return { l, b, t, k: at('50000') };
}, (s, lt) => { s.l.set(lt, 0); s.b.set(lt, s.k - .2); s.t.set(lt, s.k + .3); });

cut(N('in july with treasurys guarantee', 234.9), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const b = L5.big(S.ui, 'R50 000', { x: 960, y: 420, size: 240, color: '#fff' }); const t = L5.tag(S.ui, 'RAISED IN JULY 2018, WITH A TREASURY GUARANTEE', { x: 960, y: 640, size: 42, bg: GOLD }); const rp = L5.rope(S.sub, { x1: 300, x2: 1620, y: 1000, posts: 4 }); const k = at('100000'); cue(a + k, 'ding', .5); return { b, t, rp, k };
}, (s, lt, t) => { const q = clamp((lt - s.k + .4) / .6); s.b.textContent = fmt(lerp(50000, 100000, E.ioC(q))); s.b.style.color = q >= 1 ? GOLD : '#fff'; s.b.set(lt, 0); s.t.set(lt, .4); s.rp.tick(t, clamp((lt - .4) / 1.2)); }, { in: 'whip' });

cut(N('from the thirteenth of july', 240.0), 'teal', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const c1 = cal(S.sub, { x: 520, y: 560, s: .75, top: 'MARCH 2018', big: '11', sub: 'FROZEN', col: '#3a4fd0' }); const c2 = cal(S.sub, { x: 1400, y: 560, s: .75, top: 'JULY 2018', big: '13', sub: 'PAY-OUTS', col: '#0a7a6a' });
  const ln = L5.link(S.sub, 760, 400, 1160, 400, { col: GOLD, n: 4, bend: -120 }); const t = L5.tag(S.ui, '4 MONTHS', { x: 960, y: 230, size: 50, bg: GOLD }); return { c1, c2, ln, t, k: at('four months') };
}, (s, lt, t) => { L5.pop(s.c1, lt, 0, { r: -3 }); L5.pop(s.c2, lt, .5, { r: 3 }); s.ln.set(t, clamp((lt - .6) / .5), .6); s.t.set(lt, s.k - .1); });

cut(N('17894 savers', 245.0), 'navy', { ground: 'none', cam: { z0: 1.1, z1: 1.0 } }, (S, at, a) => {
  const fs = crowd(S.sub, { n: 40, cols: 10, x0: 260, y0: 520, dx: 150, dy: 140, s: .3, seed: 7 }); const b = L5.big(S.ui, '17 894 SAVERS', { x: 960, y: 170, size: 130, color: GOLD }); return { fs, b };
}, (s, lt, t) => { crowdSet(s.fs, lt, t, 0, { pose: 'cheer' }); s.b.set(lt, .1); });

cut(N('could collect their money', 246.6), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 1250, y: 960, s: .9, col: '#e4fff2', roof: '#108064' }); const q = []; for (let i = 0; i < 5; i++) q.push(L5.figure(S.sub, { x: 1000 - i * 160, y: 1000 - i * 8, s: .7 - i * .03, seed: i + 3, shirt: ['#ff8f3a', '#47e3ff', '#ff5fa2', '#ffd84a', '#b48aff'][i], female: i % 2 === 0, elder: i === 1 || i === 3 }));
  const t = L5.tag(S.ui, 'PAID OUT AT ANOTHER BANK’S BRANCHES', { x: 960, y: 150, size: 46, bg: GOLD }); return { b, q, t };
}, (s, lt, t) => { s.b.tick(t); s.q.forEach((F, i) => F.set(t + i, { x: 1000 - i * 160 + lt * 25, walk: t * 3 + i, flip: true })); s.t.set(lt, .2); });

cut(N('about 261 million', 250.0), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const st = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 7 - Math.abs(i - 2.5) * 1.6; j++) st.push(L5.coin(S.sub, { x: 360 + i * 110, y: 900 - j * 40, r: 64, col: GOLD })); const b = L5.big(S.ui, 'R261 MILLION', { x: 1340, y: 460, size: 160, color: GOLD }); const t = L5.tag(S.ui, 'PAID TO VBS SAVERS (TREASURY GUARANTEE)', { x: 1340, y: 620, size: 36 }); cue(a + .4, 'coins', .4); return { st, b, t };
}, (s, lt) => { s.st.forEach((c, i) => { const q = E.outB(clamp((lt - i * .03) / .4)); c.setAttribute('opacity', q > 0 ? 1 : 0); }); s.b.set(lt, .3); s.t.set(lt, .6); });

cut(N('over 97 of vbss', 253.0), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 } }, (S, at, a) => {
  const ds = dots(S.sub, { x: 640, y: 560, n: 97, on: GREEN, off: RED, r: 24, gap: 64 }); const b = L5.big(S.ui, '97%+', { x: 1420, y: 440, size: 220, color: GREEN }); const t = L5.tag(S.ui, 'OF ORDINARY SAVERS GOT EVERYTHING BACK', { x: 1420, y: 640, size: 36 }); return { ds, b, t };
}, (s, lt) => { dotsSet(s.ds, lt, 0); s.b.set(lt, .4); s.t.set(lt, .8); });

cut(N('but not everyone', 257.9), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 40 }, (S, at, a) => {
  const cs = [0, 1, 2].map(i => L5.coin(S.sub, { x: 620 + i * 340, y: 640, r: 120, col: RED, label: '!' })); const t = L5.big(S.ui, 'BUT NOT EVERYONE', { x: 960, y: 240, size: 140, color: '#fff' }); return { cs, t };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, i * .12, { bob: 10, ph: i })); s.t.set(lt, .05); }, { in: 'cut' });

cut(N('171 people had more', 259.3), 'magenta', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const rp = L5.rope(S.sub, { x1: 760, x2: 761, y: 1000, posts: 2 }); const pole = L5.grp(S.sub, 760, 1000, 1); sv('rect', { x: -12, y: -560, width: 24, height: 560, rx: 10, fill: '#d8dcf0' }, pole); L5.txt(pole, 'R100 000', { x: 0, y: -590, 'font-size': 56, fill: GOLD });
  const fs = crowd(S.sub, { n: 12, cols: 4, x0: 960, y0: 700, dx: 210, dy: 150, s: .42, seed: 12 }); const b = L5.big(S.ui, '171 PEOPLE', { x: 380, y: 440, size: 130, color: GOLD }); const t = L5.tag(S.ui, 'ABOVE R100 000', { x: 380, y: 600, size: 44 }); return { pole, fs, b, t };
}, (s, lt, t) => { crowdSet(s.fs, lt, t, 0, { expr: 'worried' }); s.b.set(lt, .2); s.t.set(lt, .5); });

cut(N('so did 240 burial', 264.1), 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const gs = []; for (let i = 0; i < 8; i++) { const cx = 300 + (i % 4) * 440, cy = 560 + Math.floor(i / 4) * 300; const g = L5.grp(S.sub, cx, cy, 1); sv('circle', { cx: 0, cy: 0, r: 120, fill: L5.orbFill(S.sub.defs, ['#ff8fc5', '#ffd84a', '#47e3ff', '#3fe68a'][i % 4], .55) }, g); for (let k = 0; k < 5; k++) { const an = k / 5 * Math.PI * 2; sv('circle', { cx: Math.cos(an) * 60, cy: Math.sin(an) * 60, r: 26, fill: L5.ballFill(S.sub.defs, L5.SK[k % 6]) }, g); } gs.push(g); }
  const b = L5.big(S.ui, '240 BURIAL SOCIETIES AND STOKVELS', { x: 960, y: 200, size: 84, color: '#fff' }); return { gs, b };
}, (s, lt) => { s.gs.forEach((g, i) => L5.pop(g, lt, i * .08, { bob: 4, ph: i, r: 0 })); s.b.set(lt, .1); });

cut(N('gogo masindi is one of them', 267.7), 'ember', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const pole = L5.grp(S.sub, 640, 1000, 1); sv('rect', { x: -12, y: -560, width: 24, height: 560, rx: 10, fill: '#d8dcf0' }, pole); L5.txt(pole, 'R100 000', { x: 0, y: -590, 'font-size': 56, fill: GOLD });
  const g = gogo(S.sub, { x: 1160, y: 990, s: 1.3 }); const t = L5.tag(S.ui, 'ONE OF THEM', { x: 1160, y: 200, size: 52, bg: GOLD }); return { pole, g, t };
}, (s, lt, t) => { s.g.set(t, { pose: 'sad', expr: 'sad' }); s.t.set(lt, .2); });

cut(N('in november 2018 a court', 269.7), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const gv = L5.gavel(S.sub, { x: 600, y: 600, s: 1.3 }); const l = logo(S, 'vbs', { x: 1360, y: 420, w: 560, from: 'right', caption: 'FINAL LIQUIDATION · 13 NOV 2018' }); const k = at('liquidation'); cue(a + k, 'thud', .6); return { gv, l, k };
}, (s, lt) => { s.gv.hit(lt, s.k); s.l.set(lt, .2); }, { in: 'zoom' });

cut(N('her extra 150000', 274.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 960, y: 560, s: 1.1, title: 'CLAIM', w: 460, h: 520, accentC: '#3a4fd0' }); const b = L5.big(S.ui, 'R150 000', { x: 960, y: 600, size: 120, color: '#1b1533' }); b.style.textShadow = 'none'; const t = L5.tag(S.ui, 'BECAME A CLAIM', { x: 960, y: 130, size: 50, bg: GOLD }); return { d, b, t };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -2 }); s.b.set(lt, .3); s.t.set(lt, .5); });

cut(N('in a queue waiting', 277.6), 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.0, x0: -200, x1: 160 } }, (S, at, a) => {
  const q = []; for (let i = 0; i < 12; i++) { const F = L5.figure(S.sub, { x: 200 + i * 150, y: 960 - i * 6, s: .62 - i * .012, seed: i + 1, shirt: ['#ff8f3a', '#47e3ff', '#ff5fa2', '#ffd84a', '#b48aff', '#3fe68a'][i % 6], female: i % 2 === 0, elder: i % 3 === 0 }); const d = L5.doc(S.sub, { s: .18, title: '', w: 300, h: 380 }); F.hold(1, d); q.push(F); }
  const t = L5.tag(S.ui, 'THE CREDITORS’ QUEUE', { x: 960, y: 150, size: 52, bg: GOLD }); return { q, t };
}, (s, lt, t) => { s.q.forEach((F, i) => F.set(t + i * .7, { pose: 'hold', expr: 'worried' })); s.t.set(lt, .2); }, { in: 'whip' });

cut(N('whatever the liquidator could recover', 279.8), 'teal', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const F = L5.figure(S.sub, { x: 700, y: 1000, s: 1.1, seed: 8, shirt: '#3a4fd0', pants: '#1b1f3a', glasses: true }); const v = L5.vault(S.sub, { x: 1360, y: 600, r: 200 }); const cs = [0, 1, 2, 3].map(i => L5.coin(S.sub, { r: 40 }));
  const t = L5.tag(S.ui, 'THE LIQUIDATOR RECOVERS WHAT HE CAN', { x: 960, y: 150, size: 46, bg: GOLD }); return { F, v, cs, t };
}, (s, lt, t) => { s.F.set(t, { pose: 'give' }); s.v.tick(t, lt * 20); s.cs.forEach((c, i) => { const q = ((lt * .7 + i * .25) % 1); L5.T(c, lerp(820, 1300, q), 640 - Math.sin(q * Math.PI) * 200, q * 300, 1); }); s.t.set(lt, .2); });

cut(N('the first payout in 2022', 281.8), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 700, y: 560, r: 260, label: 'R1', col: '#c9cbe8' }); const sl = sv('path', { fill: L5.fill(S.sub.defs, GOLD) }, S.sub.svg); const b = L5.big(S.ui, '7c', { x: 1400, y: 440, size: 260, color: GOLD }); const t = L5.tag(S.ui, 'IN THE RAND · 2022', { x: 1400, y: 640, size: 46 });
  const k = at('7'); cue(a + k, 'coin', .5); return { c, sl, b, t, k };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); const ang = .07 * 2 * Math.PI * E.outC(clamp((lt - s.k + .2) / .6)); const r = 262; s.sl.setAttribute('d', ang > .001 ? `M700,560 L700,${560 - r} A${r},${r} 0 0 1 ${700 + Math.sin(ang) * r},${560 - Math.cos(ang) * r} Z` : ''); s.b.set(lt, s.k - .1); s.t.set(lt, s.k + .2); });

cut(N('the second at the start of 2025', 286.1), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 700, y: 560, r: 260, label: '', col: '#c9cbe8' }); const s1 = sv('path', { fill: L5.fill(S.sub.defs, GOLD) }, S.sub.svg); const s2 = sv('path', { fill: L5.fill(S.sub.defs, '#ff8f3a') }, S.sub.svg);
  const b = L5.big(S.ui, '+20c', { x: 1400, y: 420, size: 220, color: '#ff8f3a' }); const t = L5.tag(S.ui, 'ON WHAT WAS LEFT · START OF 2025', { x: 1400, y: 620, size: 42 }); const k = at('20'); cue(a + k, 'coin', .5); return { c, s1, s2, b, t, k };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); const r = 262, sl = (a0, a1) => `M700,560 L${700 + Math.sin(a0) * r},${560 - Math.cos(a0) * r} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${700 + Math.sin(a1) * r},${560 - Math.cos(a1) * r} Z`;
  const A = .07 * 2 * Math.PI; s.s1.setAttribute('d', sl(0, A)); const B = A + .186 * 2 * Math.PI * E.outC(clamp((lt - s.k + .2) / .7)); s.s2.setAttribute('d', B > A + .001 ? sl(A, B) : ''); s.b.set(lt, s.k - .1); s.t.set(lt, s.k + .3); });

cut(N('together about 256', 291.5), 'magenta', { ground: 'none', cam: { z0: 1.1, z1: 1.0 } }, (S, at, a) => {
  const b = L5.big(S.ui, '25.6%', { x: 960, y: 440, size: 300, color: GOLD }); const t = L5.tag(S.ui, 'BACK SO FAR, ABOVE R100 000', { x: 960, y: 680, size: 50 }); const c = L5.coin(S.sub, { x: 960, y: 900, r: 70 }); cue(a + .3, 'ding', .5); return { b, t, c };
}, (s, lt) => { s.b.set(lt, .1); s.t.set(lt, .5); L5.pop(s.c, lt, .2, { bob: 8 }); });

cut(N('so lets do her numbers', 295.3), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const g = gogo(S.sub, { x: 700, y: 990, s: 1.3 }); const calc = L5.grp(S.sub, 0, 0, 1); sv('rect', { x: -60, y: -90, width: 120, height: 180, rx: 18, fill: '#1b1f3a' }, calc); sv('rect', { x: -44, y: -74, width: 88, height: 40, rx: 6, fill: '#bff3d0' }, calc); for (let i = 0; i < 6; i++) sv('rect', { x: -44 + (i % 3) * 32, y: -20 + Math.floor(i / 3) * 34, width: 24, height: 24, rx: 6, fill: '#ffd84a' }, calc);
  g.hold(1, calc); const t = L5.tag(S.ui, 'HER NUMBERS', { x: 1300, y: 420, size: 64, bg: GOLD }); return { g, t };
}, (s, lt, t) => { s.g.set(t, { pose: 'phone' }); s.t.set(lt, .2); }, { in: 'whip' });

cut(N('250000 rand in', 296.8), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 50 }, (S, at, a) => {
  const bb = bar(S.sub, { x: 260, y: 560, w: 1400, h: 150, max: 250000 }); bb.seg(0, 250000, '#3a4fd0'); bb.seg(0, 100000, GREEN);
  const b1 = L5.big(S.ui, 'R250 000 IN', { x: 960, y: 330, size: 130, color: '#fff' }); const b2 = L5.tag(S.ui, 'R100 000 BACK FROM THE GUARANTEE', { x: 540, y: 820, size: 42, bg: GREEN }); return { bb, b1, b2, k: at('100000') };
}, (s, lt) => { s.bb.grow(0, E.outC(clamp(lt / .8))); s.bb.grow(1, E.outC(clamp((lt - s.k + .1) / .6))); s.b1.set(lt, 0); s.b2.set(lt, s.k + .2); });

cut(N('256 of 150000', 301.8), 'navy', { ground: 'none', cam: { z0: 1.04, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const L = []; for (let i = 0; i < 15; i++) L.push(L5.coin(S.sub, { x: 420 + (i % 5) * 20, y: 880 - i * 34, r: 90, col: '#8a96c8', label: '' })); const Rr = []; for (let i = 0; i < 4; i++) Rr.push(L5.coin(S.sub, { x: 1420, y: 880 - i * 34, r: 90, col: GOLD }));
  const t1 = L5.tag(S.ui, 'R150 000 CLAIM', { x: 460, y: 240, size: 46 }); const t2 = L5.tag(S.ui, 'BACK: R38 400', { x: 1420, y: 540, size: 54, bg: GOLD }); const b1 = L5.big(S.ui, '× 25.6%', { x: 940, y: 560, size: 150, color: '#fff', width: 600 }); const k = at('38400'); cue(a + k, 'ding', .5); return { L, Rr, t1, t2, b1, k };
}, (s, lt) => { s.L.forEach((c, i) => L5.pop(c, lt, i * .03, { bob: 0 })); s.Rr.forEach((c, i) => L5.pop(c, lt, s.k - .3 + i * .1, { bob: 0 })); s.t1.set(lt, .2); s.b1.set(lt, .6); s.t2.set(lt, s.k); });

cut(N('thats 138400 rand back', 307.9), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const g = gogo(S.sub, { x: 600, y: 990, s: 1.3 }); const j = L5.jar(S.sub, { x: 1000, y: 960, s: .7 }); j.level(.55); const b1 = L5.big(S.ui, 'R138 400 BACK', { x: 1300, y: 330, size: 140, color: GREEN }); const t = L5.tag(S.ui, 'OF HER R250 000', { x: 1300, y: 500, size: 46 }); return { g, j, b1, t };
}, (s, lt, t) => { s.g.set(t, { pose: 'hold', expr: 'worried' }); L5.pop(s.j, lt, 0, { bob: 3 }); s.b1.set(lt, .1); s.t.set(lt, .5); }, { in: 'fade' });

cut(N('111600 rand still missing', 311.6), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 30 }, (S, at, a) => {
  const bb = bar(S.sub, { x: 260, y: 560, w: 1400, h: 150, max: 250000 }); bb.seg(0, 138400, GREEN); bb.seg(138400, 250000, RED);
  const b1 = L5.big(S.ui, 'R111 600', { x: 1220, y: 330, size: 170, color: '#fff' }); const st = L5.stamp(S.ui, 'STILL MISSING', { x: 1220, y: 880, size: 90, col: RED }); cue(a + .6, 'stamp', .5); return { bb, b1, st };
}, (s, lt) => { s.bb.grow(0, 1); s.bb.grow(1, E.outC(clamp(lt / .6))); s.b1.set(lt, .1); s.st.set(lt, .6); });

cut(N('and the towns lost too', 315.2), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const h = townHall(S.sub, { x: 960, y: 960, s: 1.1, col: '#8a96b8', roof: '#26408f' }); const t = L5.big(S.ui, 'THE TOWNS LOST TOO', { x: 960, y: 170, size: 110, color: '#fff' }); return { h, t };
}, (s, lt) => { s.t.set(lt, .1); }, { in: 'fade' });

cut(N('fourteen municipalities wrote off', 316.9), 'ember', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const hs = []; for (let i = 0; i < 14; i++) hs.push(townHall(S.sub, { x: 360 + (i % 7) * 200, y: 560 + Math.floor(i / 7) * 260, s: .2, col: '#c8b8d8', roof: '#7d1830' })); const b = L5.big(S.ui, 'R1.6 BILLION WRITTEN OFF', { x: 960, y: 200, size: 100, color: GOLD }); const t = L5.tag(S.ui, '14 MUNICIPALITIES', { x: 960, y: 960, size: 48 }); return { hs, b, t };
}, (s, lt) => { s.hs.forEach((h, i) => L5.pop(h, lt, i * .05, { bob: 0 })); s.b.set(lt, .4); s.t.set(lt, .2); });

cut(N('in vhembe the', 321.3), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const p = photo(S, 'village', { x: 700, y: 500, w: 1000, h: 620, rot: -1.5 }); const t = L5.tag(S.ui, 'VHEMBE', { x: 1500, y: 360, size: 64, bg: GOLD }); const t2 = L5.tag(S.ui, 'AUDITOR-GENERAL, 2019', { x: 1500, y: 470, size: 38 }); return { p, t, t2 };
}, (s, lt) => { s.p.set(lt, 0); s.t.set(lt, .2); s.t2.set(lt, .5); }, { in: 'zoom' });

cut(N('water pipes and boreholes', 324.6), 'teal', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const pp = L5.grp(S.sub, 960, 560, 1); const d = S.sub.defs; sv('rect', { x: -620, y: -40, width: 560, height: 80, rx: 30, fill: L5.fill(d, '#9aa6c8') }, pp); sv('rect', { x: 60, y: -40, width: 560, height: 80, rx: 30, fill: L5.fill(d, '#9aa6c8'), transform: 'rotate(8 60 0)' }, pp);
  const drops = [0, 1, 2, 3].map(i => sv('path', { d: 'M0,0 Q16,30 0,46 Q-16,30 0,0Z', fill: CYAN }, pp)); const t = L5.tag(S.ui, 'WATER PIPES AND BOREHOLES: MONEY GONE', { x: 960, y: 150, size: 46, bg: GOLD }); return { pp, drops, t };
}, (s, lt) => { L5.pop(s.pp, lt, 0, { bob: 2 }); s.drops.forEach((d, i) => { const q = (lt * .9 + i * .25) % 1; d.setAttribute('transform', `translate(${-10 + i * 6},${(40 + q * 300).toFixed(1)})`); d.setAttribute('opacity', (1 - q).toFixed(2)); }); s.t.set(lt, .2); });

cut(N('in fetakgomo tubatse', 327.5), 'night', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 }, stars: 120 }, (S, at, a) => {
  const hs = [0, 1, 2].map(i => L5.house(S.sub, { x: 520 + i * 440, y: 960, s: .65, col: '#5a6a9a', roof: '#2a3a6a', window: '#1a2244' })); const bulb = L5.grp(S.sub, 960, 380, 1); sv('circle', { cx: 0, cy: 0, r: 80, fill: '#3a4466' }, bulb); sv('rect', { x: -36, y: 70, width: 72, height: 60, rx: 12, fill: '#6a7488' }, bulb);
  const t = L5.tag(S.ui, 'FETAKGOMO TUBATSE: VILLAGES NOT ELECTRIFIED AS PLANNED', { x: 960, y: 150, size: 40, bg: GOLD }); return { hs, bulb, t };
}, (s, lt) => { L5.pop(s.bulb, lt, .2, { sway: 4 }); s.t.set(lt, .2); });

// =====================================================================================================
// CH4 WHERE IT STANDS (night, purple)
// =====================================================================================================
cut(N('so where does it stand today', 332.4), 'night', { ground: 'city', cam: { z0: 1.12, z1: 1.0 }, stars: 100 }, (S, at, a) => {
  const b = L5.big(S.ui, 'WHERE IT STANDS', { x: 960, y: 400, size: 170, color: '#fff' }); const t = L5.tag(S.ui, 'DECEMBER 2026', { x: 960, y: 580, size: 56, bg: GOLD }); return { b, t };
}, (s, lt) => { s.b.set(lt, .05); s.t.set(lt, .4); }, { chap: 1, in: 'zoom' });

cut(N('in july 2024 the former chairman', 334.8), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const c = L5.chair(S.sub, { x: 760, y: 980, s: 1.0, col: '#5a3ad0', name: 'FORMER CHAIRMAN' }); const t = L5.tag(S.ui, 'TSHIFHIWA MATODZI', { x: 1380, y: 420, size: 54, bg: GOLD }); const t2 = L5.tag(S.ui, 'JULY 2024', { x: 1380, y: 520, size: 44 }); return { c, t, t2, k: at('tshifhiwa') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 0 }); s.t.set(lt, s.k - .1); s.t2.set(lt, .2); });

cut(N('pleaded guilty to', 339.4), 'night', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const gv = L5.gavel(S.sub, { x: 560, y: 620, s: 1.2 }); const b = L5.big(S.ui, 'PLEADED GUILTY', { x: 1300, y: 380, size: 120, color: '#fff' }); const b2 = L5.big(S.ui, '33 COUNTS', { x: 1300, y: 560, size: 140, color: GOLD }); const k = at('guilty'); cue(a + k, 'thud', .5); return { gv, b, b2, k, k2: at('thirtythree')  };
}, (s, lt) => { s.gv.hit(lt, s.k); s.b.set(lt, s.k - .2); s.b2.set(lt, s.k2 - .1); });

cut(N('including fraud theft', 342.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const ws = ['FRAUD', 'THEFT', 'CORRUPTION', 'RACKETEERING'].map((w, i) => L5.tag(S.ui, w, { x: 960, y: 260 + i * 170, size: 70, bg: ['#ff5fa2', '#ffd84a', '#47e3ff', '#ff8f3a'][i] })); return { ws, ks: [at('fraud'), at('theft'), at('corruption'), at('racketeering')] };
}, (s, lt) => { s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); });

cut(N('he is serving an effective', 345.4), 'night', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const bars = L5.grp(S.sub, 960, 560, 1); sv('rect', { x: -420, y: -300, width: 840, height: 600, rx: 30, fill: '#1b2350' }, bars); const bs = []; for (let i = 0; i < 7; i++) bs.push(sv('rect', { x: -380 + i * 120, y: -300, width: 34, height: 600, rx: 17, fill: L5.fill(S.sub.defs, '#9aa6c8') }, bars));
  const b = L5.big(S.ui, '15 YEARS', { x: 960, y: 520, size: 220, color: GOLD }); const t = L5.tag(S.ui, 'EFFECTIVE SENTENCE', { x: 960, y: 920, size: 48 }); return { bars, bs, b, t };
}, (s, lt) => { L5.pop(s.bars, lt, 0, { bob: 0 }); s.b.set(lt, .4); s.t.set(lt, .7); });

cut(N('the former finance chief', 348.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const c = L5.chair(S.sub, { x: 760, y: 980, s: .95, col: '#3a4fd0', name: 'FORMER FINANCE CHIEF' }); const t = L5.tag(S.ui, 'PLEADED GUILTY', { x: 1380, y: 420, size: 50, bg: GOLD }); const t2 = L5.tag(S.ui, 'ALREADY OUT ON PAROLE', { x: 1380, y: 530, size: 44 }); return { c, t, t2, k: at('parole') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 0 }); s.t.set(lt, .4); s.t2.set(lt, s.k - .3); }, { in: 'whip' });

cut(N('thirteen others among them', 353.3), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.0, x0: -160, x1: 160 }, stars: 60 }, (S, at, a) => {
  const cs = []; for (let i = 0; i < 13; i++) cs.push(L5.chair(S.sub, { x: 180 + i * 130, y: 820 + (i % 2) * 120, s: .34, col: ['#5a3ad0', '#3a4fd0', '#0fa3a8'][i % 3] })); const b = L5.big(S.ui, '13 STILL FACE CHARGES', { x: 960, y: 200, size: 110, color: '#fff' }); return { cs, b };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, i * .05, { bob: 0 })); s.b.set(lt, .2); });

cut(N('they have not been convicted', 359.0), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cs = ['2024', '2025', '2026', '2027'].map((y, i) => cal(S.sub, { x: 420 + i * 360, y: 600, s: .55, top: y, big: '?', sub: 'POSTPONED', col: '#7a0f63' })); const t = L5.big(S.ui, 'NOT CONVICTED', { x: 960, y: 170, size: 120, color: GOLD }); const t2 = L5.tag(S.ui, 'TRIAL KEEPS BEING DELAYED', { x: 960, y: 960, size: 46 }); return { cs, t, t2, k: at('delayed') };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, .2 + i * .25, { r: (i - 1.5) * 3 })); s.t.set(lt, .1); s.t2.set(lt, s.k - .4); });

cut(N('in october 2026 the supreme court', 363.0), 'navy', { ground: 'city', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const h = L5.hall(S.sub, { x: 760, y: 960, s: 1.0, col: '#e9e4ff', roof: '#3a4fd0' }); const t = L5.tag(S.ui, 'SUPREME COURT OF APPEAL', { x: 1420, y: 360, size: 50, bg: GOLD }); const t2 = L5.tag(S.ui, '5 OCT 2026: PROSECUTORS’ APPEAL TURNED DOWN', { x: 1300, y: 470, size: 38 }); return { h, t, t2, k: at('turned down') };
}, (s, lt) => { s.t.set(lt, .3); s.t2.set(lt, s.k - .2); });

cut(N('turned down the prosecutors', 366.5), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const gv = L5.gavel(S.sub, { x: 960, y: 620, s: 1.3 }); const t = L5.tag(S.ui, 'APPEAL TURNED DOWN', { x: 960, y: 200, size: 60, bg: GOLD }); cue(a + .5, 'thud', .5); return { gv, t };
}, (s, lt) => { s.gv.hit(lt, .5); s.t.set(lt, .3); });

cut(N('the liquidator has recovered', 369.7), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const v = L5.vault(S.sub, { x: 600, y: 600, r: 230 }); const rain = coinRain(S, 14, 21, [420, -200, 360, 100]); const b = L5.big(S.ui, 'R730 MILLION', { x: 1360, y: 440, size: 150, color: GOLD }); const t = L5.tag(S.ui, 'RECOVERED SO FAR (OF ≈ R2.3 BILLION)', { x: 1360, y: 610, size: 38 }); return { v, rain, b, t, k: at('730') };
}, (s, lt, t) => { s.v.tick(t, lt * 30); s.rain(lt * .8); s.b.set(lt, s.k - .2); s.t.set(lt, s.k + .4); });

cut(N('but for savers above', 373.9), 'ember', { ground: 'hills', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const g = gogo(S.sub, { x: 620, y: 990, s: 1.2 }); const rd = sv('path', { d: 'M760,1080 Q1200,760 1900,700', stroke: '#2a0a18', 'stroke-width': 160, fill: 'none', 'stroke-linecap': 'round', opacity: .5 }, S.sub.svg);
  const t = L5.big(S.ui, 'LIKELY NEVER COMING HOME', { x: 1100, y: 260, size: 100, color: '#fff' }); return { g, rd, t, k: at('never') };
}, (s, lt, t) => { s.g.set(t, { pose: 'sad', expr: 'sad', look: 1 }); s.t.set(lt, s.k - .3); });

// =====================================================================================================
// CH5 WHAT CHANGED: CODI (teal, mint)
// =====================================================================================================
cut(N('so what if your bank failed today', 380.1), 'navy', { ground: 'city', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const F = L5.figure(S.sub, { x: 640, y: 990, s: 1.25, seed: 3, shirt: '#47e3ff' }); const p = L5.phone(S.sub, { x: 1300, y: 560, s: .95, w: 330, h: 600, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: 110, fill: '#3a4fd0' }, g); L5.txt(g, 'YOUR BANK', { x: w / 2, y: 74, 'font-size': 40, fill: '#fff' }); L5.txt(g, 'CLOSED?', { x: w / 2, y: 330, 'font-size': 80, fill: '#1b1533' }); return null; } });
  const t = L5.big(S.ui, 'IF YOUR BANK FAILED TODAY?', { x: 960, y: 150, size: 100, color: '#fff' }); return { F, p, t };
}, (s, lt, t) => { s.F.set(t, { pose: 'think', expr: 'worried' }); s.p.tick(t); L5.pop(s.p, lt, .2, { bob: 4 }); s.t.set(lt, .1); }, { chap: 1, in: 'zoom' });

cut(N('heres the good news', 382.9), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.1, y0: 40, y1: -20 } }, (S, at, a) => {
  const sun = L5.grp(S.sub, 960, 760, 1); sv('circle', { cx: 0, cy: 0, r: 420, fill: L5.orbFill(S.sub.defs, '#ffe14a', .5) }, sun); sv('circle', { cx: 0, cy: 0, r: 170, fill: L5.ballFill(S.sub.defs, '#ffd23a') }, sun); const t = L5.big(S.ui, 'THE GOOD NEWS', { x: 960, y: 260, size: 140, color: '#fff' }); return { sun, t };
}, (s, lt) => { L5.T(s.sun, 960, 820 - E.outC(clamp(lt / 1.2)) * 200, 0, 1); s.t.set(lt, .2); });

cut(N('on the first of april 2024', 384.1), 'teal', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const c = cal(S.sub, { x: 640, y: 560, s: .95, top: 'APRIL 2024', big: '1', sub: 'SWITCHED ON', col: '#0a7a6a' }); const sh = L5.shield(S.sub, { x: 1380, y: 560, s: .9, col: GREEN, label: 'ON', fs: 120 }); const t = L5.tag(S.ui, 'DEPOSIT INSURANCE', { x: 1380, y: 900, size: 50, bg: GOLD }); return { c, sh, t, k: at('deposit insurance') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { r: -2 }); L5.pop(s.sh, lt, s.k - .3); s.t.set(lt, s.k); });

cut(N('the corporation for deposit insurance', 389.3), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const l = logo(S, 'codi', { x: 960, y: 480, w: 460, h: 460, from: 'up', caption: 'CORPORATION FOR DEPOSIT INSURANCE' }); cue(a + .3, 'pop', .4); return { l };
}, (s, lt) => { s.l.set(lt, .2); }, { in: 'fade' });

cut(N('the banks pay for it', 393.2), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const bs = [0, 1, 2].map(i => L5.bankFront(S.sub, { x: 360 + i * 600, y: 560, s: .42, col: ['#d9f0ff', '#ffe9d6', '#f0e4ff'][i], roof: ['#0a7a8c', '#c2364a', '#5a3ad0'][i] })); const j = L5.jar(S.sub, { x: 960, y: 1040, s: .8 });
  const cs = [0, 1, 2].map(i => L5.coin(S.sub, { r: 36 })); const t = L5.tag(S.ui, 'BANKS PAY, NOT YOU', { x: 960, y: 130, size: 54, bg: GOLD }); return { bs, j, cs, t };
}, (s, lt, t) => { s.bs.forEach(b => b.tick(t)); s.j.level(.2 + .6 * clamp(lt / 2)); s.cs.forEach((c, i) => { const q = (lt * .8 + i * .33) % 1; L5.T(c, lerp(360 + i * 600, 960, q), lerp(600, 880, q) - Math.sin(q * Math.PI) * 100, q * 200, 1); }); s.t.set(lt, .2); });

cut(N('and its automatic', 395.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 960, y: 560, s: 1.1, w: 340, h: 620, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: 110, fill: '#0a7a6a' }, g); L5.txt(g, 'DEPOSIT COVER', { x: w / 2, y: 74, 'font-size': 38, fill: '#fff' });
    const tr = sv('rect', { x: w / 2 - 90, y: 250, width: 180, height: 90, rx: 45, fill: '#c9cbe8' }, g); const kn = sv('circle', { cx: w / 2 - 45, cy: 295, r: 38, fill: '#fff' }, g); L5.txt(g, 'AUTOMATIC', { x: w / 2, y: 420, 'font-size': 44, fill: '#1b1533' });
    return t => { const q = E.ioC(clamp((t - a - .4) / .4)); kn.setAttribute('cx', w / 2 - 45 + 90 * q); tr.setAttribute('fill', q > .5 ? '#3fe68a' : '#c9cbe8'); }; } });
  const t = L5.tag(S.ui, 'NO FORMS. YOU DON’T APPLY.', { x: 960, y: 980, size: 48, bg: GOLD }); cue(a + .6, 'click', .5); return { p, t, k: at('you dont') };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 3 }); s.t.set(lt, s.k - .2); });

cut(N('it covers up to 100000', 398.1), 'mint', { ground: 'hills', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 960, y: 560, s: 1.2, col: GREEN, label: 'R100 000', fs: 96 }); const ts = ['PER PERSON', 'PER BANK', 'INTEREST INCLUDED'].map((w, i) => L5.tag(S.ui, w, { x: [420, 1500, 960][i], y: [500, 500, 960][i], size: 50, bg: i === 2 ? GOLD : '#fff' }));
  return { sh, ts, ks: [at('per person'), at('per bank'), at('interest')] };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4 }); s.ts.forEach((w, i) => w.set(lt, s.ks[i] - .1)); });

cut(N('thats your savings account', 403.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const ws = ['SAVINGS ACCOUNT', 'CHEQUE ACCOUNT', 'FIXED & NOTICE DEPOSITS', 'MONEY MARKET DEPOSIT AT A BANK'].map((w, i) => L5.tag(S.ui, '✓  ' + w, { x: 960, y: 280 + i * 170, size: 62, bg: GREEN, color: '#06303a' })); const t = L5.big(S.ui, 'COVERED', { x: 960, y: 110, size: 90, color: GOLD });
  return { ws, t, ks: [at('savings'), at('cheque'), at('fixed'), at('money market')] };
}, (s, lt) => { s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .15)); s.t.set(lt, 0); }, { in: 'whip' });

cut(N('it does not cover unit trusts', 410.2), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const ws = ['UNIT TRUSTS', 'SHARES', 'ETFS', 'RETIREMENT ANNUITIES', 'INSURANCE POLICIES'].map((w, i) => L5.tag(S.ui, '✕  ' + w, { x: 960, y: 250 + i * 150, size: 58, bg: RED, color: '#fff' })); const t = L5.big(S.ui, 'NOT COVERED', { x: 960, y: 100, size: 84, color: '#fff' });
  return { ws, t, ks: [at('unit'), at('shares'), at('etfs'), at('retirement'), at('insurance')] };
}, (s, lt) => { s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .15)); s.t.set(lt, 0); });

cut(N('those are investments', 417.0), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const c1 = L5.chart(S.sub, [50, 50, 50, 50], { x: 220, y: 760, w: 640, h: 360, col: GREEN, max: 100, area: false }); const c2 = L5.chart(S.sub, [50, 70, 35, 80, 45, 75], { x: 1060, y: 760, w: 640, h: 360, col: '#ff8f3a', max: 100, area: false });
  const t1 = L5.tag(S.ui, 'DEPOSIT: R1 STAYS R1', { x: 540, y: 880, size: 42, bg: GREEN, color: '#06303a' }); const t2 = L5.tag(S.ui, 'INVESTMENT: GOES UP AND DOWN', { x: 1380, y: 880, size: 42, bg: '#ff8f3a' }); return { c1, c2, t1, t2 };
}, (s, lt, t) => { s.c1.draw(E.ioC(clamp(lt / 1))); s.c2.draw(E.ioC(clamp(lt / 1.2))); s.t1.set(lt, .3); s.t2.set(lt, .6); });

cut(N('and it has been tested', 420.0), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const p = photo(S, 'licht', { x: 760, y: 500, w: 1000, h: 660, rot: 1.5 }); const t = L5.tag(S.ui, 'LICHTENBURG, NORTH WEST', { x: 1500, y: 360, size: 46, bg: GOLD }); const t2 = L5.tag(S.ui, 'AUGUST 2025', { x: 1500, y: 470, size: 40 }); return { p, t, t2, k: at('lichtenburg') };
}, (s, lt) => { s.p.set(lt, 0); s.t.set(lt, Math.min(s.k, 1.2) - .2); s.t2.set(lt, 1.6); }, { in: 'zoom' });

cut(N('in north west failed', 425.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 60 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 520, w: 1400, source: 'South African Reserve Bank', date: '6 August 2025', quote: 'Ditsobotla Primary Savings and Credit Co-operative Bank ... was placed in resolution on 1 August 2025', hl: ['Co-operative Bank', 'placed in resolution'] }); return { r };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [.6, 1.2] }); }, { in: 'fade' });

cut(N('this time the savers', 427.6), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const g = L5.grp(S.sub, 0, 0, 1); const b1 = sv('rect', { x: 420, y: 380, width: 0, height: 110, rx: 30, fill: L5.fill(S.sub.defs, RED) }, g); const b2 = sv('rect', { x: 420, y: 620, width: 0, height: 110, rx: 30, fill: L5.fill(S.sub.defs, GREEN) }, g);
  const t1 = L5.tag(S.ui, 'VBS 2018: 124 DAYS', { x: 420 + 600, y: 320, size: 44, bg: '#fff' }); const t2 = L5.tag(S.ui, 'CODI 2025: WITHIN 20 DAYS', { x: 420 + 280, y: 560, size: 44, bg: GOLD }); return { b1, b2, t1, t2 };
}, (s, lt) => { s.b1.setAttribute('width', 1240 * E.outC(clamp((lt - .1) / 1))); s.b2.setAttribute('width', 200 * E.outC(clamp((lt - .6) / .5))); s.t1.set(lt, .3); s.t2.set(lt, .8); });

cut(N('codi paid out about', 430.5), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const l = logo(S, 'codi', { x: 480, y: 470, w: 380, h: 380, from: 'left' }); const b = L5.big(S.ui, 'R7 MILLION', { x: 1300, y: 420, size: 170, color: GOLD }); const t = L5.tag(S.ui, 'PAID INSIDE THE 20 DAYS THE LAW SETS', { x: 1300, y: 600, size: 40 }); cue(a + at('7'), 'coins', .4); return { l, b, t, k: at('7') };
}, (s, lt) => { s.l.set(lt, 0); s.b.set(lt, s.k - .2); s.t.set(lt, s.k + .6); });

cut(N('and about 99 of its savers', 435.6), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 } }, (S, at, a) => {
  const ds = dots(S.sub, { x: 640, y: 560, n: 99, on: GREEN, off: GOLD, r: 24, gap: 64 }); const b = L5.big(S.ui, '≈ 99%', { x: 1420, y: 440, size: 200, color: GREEN }); const t = L5.tag(S.ui, 'COVERED IN FULL', { x: 1420, y: 620, size: 46 }); return { ds, b, t };
}, (s, lt) => { dotsSet(s.ds, lt, 0); s.b.set(lt, .4); s.t.set(lt, .7); }, { in: 'whip' });

cut(N('but notice what didnt change', 439.5), 'navy', { ground: 'hills', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const rp = L5.rope(S.sub, { x1: 260, x2: 1660, y: 960, posts: 5 }); const t = L5.big(S.ui, 'WHAT DIDN’T CHANGE', { x: 960, y: 260, size: 120, color: '#fff' }); return { rp, t };
}, (s, lt, t) => { s.rp.tick(t, clamp(lt / 1)); s.t.set(lt, .2); });

cut(N('the line is still', 441.4), 'navy', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const rp = L5.rope(S.sub, { x1: 260, x2: 1660, y: 960, posts: 5 }); const b = L5.big(S.ui, 'STILL R100 000', { x: 960, y: 420, size: 200, color: GOLD }); cue(a + at('100000'), 'ding', .5); return { rp, b, k: at('100000') };
}, (s, lt, t) => { s.rp.tick(t, 1); s.b.set(lt, s.k - .3); });

cut(N('anything above it still', 444.5), 'ember', { ground: 'hills', cam: { z0: 1.0, z1: 1.06, x0: -60, x1: 60 } }, (S, at, a) => {
  const rp = L5.rope(S.sub, { x1: 260, x2: 900, y: 960, posts: 3 }); const cs = [0, 1, 2, 3, 4].map(i => L5.coin(S.sub, { r: 46, col: GOLD })); const q = []; for (let i = 0; i < 5; i++) q.push(L5.figure(S.sub, { x: 1100 + i * 160, y: 980 - i * 10, s: .55, seed: i + 4, shirt: ['#ff8f3a', '#47e3ff', '#ff5fa2', '#ffd84a', '#b48aff'][i], female: i % 2 === 1 }));
  const t = L5.tag(S.ui, 'ABOVE THE LINE: STILL THE QUEUE', { x: 960, y: 150, size: 48, bg: GOLD }); return { rp, cs, q, t };
}, (s, lt, t) => { s.rp.tick(t, 1); s.cs.forEach((c, i) => { const q = clamp((lt - i * .3) / 1.2); L5.T(c, lerp(500, 1150 + i * 150, q), 700 - Math.abs(Math.sin(q * 6)) * 80 * (1 - q), q * 500, 1); }); s.q.forEach((F, i) => F.set(t + i, { expr: 'worried' })); s.t.set(lt, .2); });

// =====================================================================================================
// CH6 WHAT THIS MEANS FOR YOU (mint, sunset, purple, teal)
// =====================================================================================================
cut(N('so what does this mean for you', 447.7), 'mint', { ground: 'hills', cam: { z0: 1.12, z1: 1.0 } }, (S, at, a) => {
  const F = L5.figure(S.sub, { x: 700, y: 990, s: 1.3, seed: 3, shirt: '#47e3ff', pants: '#22305e' }); const p = L5.phone(S.sub, { s: .25, w: 300, h: 560 }); F.hold(1, p); const t = L5.big(S.ui, 'WHAT THIS MEANS FOR YOU', { x: 1150, y: 300, size: 100, color: '#fff' }); return { F, t };
}, (s, lt, t) => { s.F.set(t, { pose: 'phone' }); s.t.set(lt, .1); }, { chap: 1, in: 'zoom' });

cut(N('four steps', 449.8), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const cs = [1, 2, 3, 4].map(i => L5.coin(S.sub, { x: 330 + (i - 1) * 420, y: 560, r: 150, label: String(i), col: [GOLD, '#47e3ff', '#ff8fc5', '#3fe68a'][i - 1] })); const t = L5.big(S.ui, 'FOUR STEPS', { x: 960, y: 170, size: 120, color: '#fff' }); for (let i = 0; i < 4; i++) cue(a + .1 + i * .15, 'pop', .25); return { cs, t };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, i * .15, { bob: 6, ph: i })); s.t.set(lt, 0); });

cut(N('one check its a real bank', 451.0), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const st = stepTag(S, 1, 'CHECK IT\u2019S A REAL BANK'); const d = L5.doc(S.sub, { x: 900, y: 720, s: .9, title: 'REGISTERED BANKS', accentC: '#0a7a8c', w: 420, h: 460 }); const ln = L5.lens(S.sub, { x: 1240, y: 720, r: 130, col: GOLD }); return { st, d, ln };
}, (s, lt) => { L5.pop(s.st.c, lt, 0); s.st.t.set(lt, .1); L5.pop(s.d, lt, .2, { r: -2 }); L5.pop(s.ln, lt, .4, { r: -10, sway: 6, x: 1240 + Math.sin(lt * 1.5) * 60 }); });

cut(N('every registered bank in south africa', 453.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ts = []; for (let i = 0; i < 35; i++) { const x = 220 + (i % 7) * 130, y = 330 + Math.floor(i / 7) * 130; const g = L5.grp(S.sub, x, y, 1); sv('rect', { x: -50, y: -50, width: 100, height: 100, rx: 22, fill: L5.fill(S.sub.defs, ['#3a4fd0', '#0fa3a8', '#5a3ad0', '#c2364a', '#ff8f3a'][i % 5]) }, g); sv('path', { d: 'M-30,16 L0,-24 L30,16Z M-26,20 L26,20 L26,30 L-26,30Z', fill: '#fff', opacity: .85 }, g); ts.push(g); }
  const l = logo(S, 'codi', { x: 1500, y: 470, w: 380, h: 380, from: 'right', caption: 'EVERY REGISTERED BANK' }); const f = ZA(S, 1500, 900, 40); return { ts, l, f };
}, (s, lt) => { s.ts.forEach((g, i) => L5.pop(g, lt, i * .03, { bob: 2, ph: i })); s.l.set(lt, .4); L5.pop(s.f, lt, .6); });

cut(N('there were thirtyfive', 460.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const b = L5.big(S.ui, '35 BANKS', { x: 960, y: 300, size: 200, color: GOLD }); const ts = ['15 COMMERCIAL', '4 MUTUAL', '4 CO-OPERATIVE', '12 BRANCHES OF FOREIGN BANKS'].map((w, i) => L5.tag(S.ui, w, { x: [520, 1400, 520, 1400][i], y: [600, 600, 760, 760][i], size: 44, bg: ['#fff', '#fff', '#fff', '#fff'][i] }));
  const t = L5.tag(S.ui, 'MARCH 2026 (CODI ANNUAL REPORT)', { x: 960, y: 940, size: 36, bg: GOLD }); return { b, ts, t };
}, (s, lt) => { s.b.set(lt, 0); s.ts.forEach((w, i) => w.set(lt, .5 + i * .3)); s.t.set(lt, 1.6); });

cut(N('the list is on the reserve banks website', 463.2), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 700, y: 560, s: 1.1, w: 340, h: 620, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: 90, fill: '#1b1f3a' }, g); L5.txt(g, 'resbank.co.za/codi', { x: w / 2, y: 58, 'font-size': 30, fill: '#fff', 'font-family': 'Barlow' }); L5.txt(g, 'MEMBER BANKS', { x: w / 2, y: 150, 'font-size': 36, fill: '#1b1533' });
    const rows = []; for (let i = 0; i < 7; i++) { const r = sv('g', {}, g); sv('rect', { x: 20, y: 180 + i * 60, width: w - 40, height: 46, rx: 10, fill: '#e6e9fb' }, r); sv('circle', { cx: w - 50, cy: 203 + i * 60, r: 14, fill: '#3fe68a' }, r); rows.push(r); } return t => rows.forEach((r, i) => r.setAttribute('opacity', t - a > .3 + i * .15 ? 1 : 0)); } });
  const l = logo(S, 'sarb', { x: 1400, y: 460, w: 480, h: 330, from: 'right', caption: 'THE LIST: RESBANK.CO.ZA/CODI' }); return { p, l };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 3 }); s.l.set(lt, .3); });

cut(N('and every member bank must show', 466.4), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const b = L5.bankFront(S.sub, { x: 600, y: 980, s: 1.0, col: '#d9f0ff', roof: '#0a7a8c' }); const l = logo(S, 'codi', { x: 1380, y: 460, w: 380, h: 380, from: 'right', caption: 'LOOK FOR THE CODI SIGN' }); const t = L5.tag(S.ui, 'IN THE APP, ON THE WEBSITE OR IN THE BRANCH', { x: 960, y: 140, size: 42, bg: GOLD }); return { b, l, t, k: at('in its app') };
}, (s, lt, t) => { s.b.tick(t); s.l.set(lt, .2); s.t.set(lt, s.k - .2); }, { in: 'whip' });

cut(N('if someone offers to keep', 472.2), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const F = L5.figure(S.sub, { x: 640, y: 1000, s: 1.2, seed: 9, shirt: '#2a2440', pants: '#120e22', cap: '#1a1222' }); const bx = L5.grp(S.sub, 0, 0, 1); sv('rect', { x: -70, y: -60, width: 140, height: 110, rx: 14, fill: L5.fill(S.sub.defs, '#c98a4a') }, bx); F.hold(1, bx);
  const st = L5.stamp(S.ui, 'NOT ON THE LIST = NO COVER', { x: 1280, y: 480, size: 70, col: '#ffd23a', rot: -6 }); cue(a + at('not on that list'), 'stamp', .5); return { F, st, k: at('not on that list') };
}, (s, lt, t) => { s.F.set(t, { pose: 'give', expr: 'smile' }); s.st.set(lt, s.k - .2); });

cut(N('two know your number', 477.8), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const st = stepTag(S, 2, 'KNOW YOUR NUMBER', '#47e3ff'); const p = L5.phone(S.sub, { x: 1200, y: 720, s: .7, w: 300, h: 560, screen: screenBal('ONE BANK, TOTAL', (t, v) => { v.textContent = '?'; v.setAttribute('font-size', 160); }, '#c2364a') }); return { st, p };
}, (s, lt, t) => { L5.pop(s.st.c, lt, 0); s.st.t.set(lt, .1); s.p.tick(t); L5.pop(s.p, lt, .3, { bob: 4 }); });

cut(N('add up everything you have', 479.8), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ws = [['SAVINGS', 'R60 000'], ['CHEQUE', 'R15 000'], ['FIXED DEPOSIT', 'R40 000']].map(([n, v], i) => L5.tag(S.ui, n + '  ' + v, { x: 640, y: 320 + i * 160, size: 54, bg: '#fff' })); const b = L5.big(S.ui, '= R115 000', { x: 1420, y: 480, size: 150, color: GOLD }); const t = L5.tag(S.ui, 'ONE BANK: ALL ACCOUNTS TOGETHER', { x: 960, y: 900, size: 44 }); return { ws, b, t };
}, (s, lt) => { s.ws.forEach((w, i) => w.set(lt, .1 + i * .4)); s.b.set(lt, 1.4); s.t.set(lt, 1.8); });

cut(N('anything above 100000 rand isnt', 483.8), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const bb = bar(S.sub, { x: 260, y: 520, w: 1400, h: 140, max: 115000 }); bb.seg(0, 100000, GREEN); bb.seg(100000, 115000, RED); const t1 = L5.tag(S.ui, 'COVERED: R100 000', { x: 700, y: 760, size: 46, bg: GREEN, color: '#06303a' }); const t2 = L5.tag(S.ui, 'R15 000 NOT COVERED', { x: 1500, y: 380, size: 44, bg: RED, color: '#fff' });
  return { bb, t1, t2 };
}, (s, lt) => { s.bb.grow(0, E.outC(clamp(lt / .7))); s.bb.grow(1, E.outC(clamp((lt - .7) / .5))); s.t1.set(lt, .5); s.t2.set(lt, 1.1); });

cut(N('three spread it out', 487.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const st = stepTag(S, 3, 'SPREAD IT OUT', '#ff8fc5'); const cs = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) cs.push(L5.coin(S.sub, { x: 700 + i * 260, y: 900 - j * 44, r: 80, col: GOLD })); return { st, cs };
}, (s, lt) => { L5.pop(s.st.c, lt, 0); s.st.t.set(lt, .1); s.cs.forEach((c, i) => { const col = Math.floor(i / 4); const q = E.ioC(clamp((lt - .4) / .8)); L5.T(c, 960 + (col - 1) * 360 * q, 900 - (i % 4) * 44, 0, 1); }); }, { in: 'whip' });

cut(N('gogo masindis 250000', 489.1), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const bs = [0, 1, 2].map(i => L5.bankFront(S.sub, { x: 380 + i * 580, y: 980, s: .55, col: ['#d9f0ff', '#ffe9d6', '#f0e4ff'][i], roof: ['#0a7a8c', '#c2364a', '#5a3ad0'][i] })); const v = ['R100 000', 'R100 000', 'R50 000'];
  const ts = v.map((w, i) => L5.tag(S.ui, w, { x: 380 + i * 580, y: 520, size: 64, bg: GOLD })); const b = L5.big(S.ui, 'R250 000 → 3 BANKS', { x: 960, y: 170, size: 110, color: '#fff' }); return { bs, ts, b, ks: [at('100000'), at('100000', 1.2), at('50000')] };
}, (s, lt, t) => { s.bs.forEach(b => b.tick(t)); s.ts.forEach((w, i) => w.set(lt, s.ks[i] - .1)); s.b.set(lt, 0); });

cut(N('across three different banks', 494.5), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 960, y: 900, s: 1.1 }); j.level(1); const cs = [0, 1, 2].map(i => L5.coin(S.sub, { r: 70, label: ['R100K', 'R100K', 'R50K'][i] })); cs.forEach(c => c.querySelector('text').setAttribute('font-size', 34));
  const t = L5.tag(S.ui, 'THREE DIFFERENT BANKS', { x: 960, y: 150, size: 54, bg: GOLD }); return { j, cs, t };
}, (s, lt) => { L5.pop(s.j, lt, 0); s.cs.forEach((c, i) => { const q = E.outC(clamp((lt - .2 - i * .25) / .8)); L5.T(c, lerp(960, 480 + i * 480, q), lerp(700, 400, q) - Math.sin(q * Math.PI) * 150, q * 360, 1); }); s.t.set(lt, .2); });

cut(N('would be fully covered', 496.6), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const ss = [0, 1, 2].map(i => L5.shield(S.sub, { x: 380 + i * 580, y: 560, s: .7, col: GREEN, label: '✓', fs: 200 })); const t = L5.big(S.ui, 'FULLY COVERED, EACH ONE', { x: 960, y: 950, size: 96, color: '#fff' }); for (let i = 0; i < 3; i++) cue(a + .2 + i * .3, 'pop', .3); return { ss, t };
}, (s, lt) => { s.ss.forEach((g, i) => L5.pop(g, lt, .1 + i * .3, { bob: 5, ph: i })); s.t.set(lt, .9); });

cut(N('same money', 500.9), 'sunset', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const g = gogo(S.sub, { x: 800, y: 990, s: 1.35 }); const t = L5.big(S.ui, 'NOTHING IN THE QUEUE', { x: 1200, y: 300, size: 100, color: GOLD }); return { g, t, k: at('nothing') };
}, (s, lt, t) => { s.g.set(t, { pose: 'cheer', poseK: clamp(lt / .4), from: 'stand' }); s.t.set(lt, s.k - .2); });

cut(N('four for stokvels', 503.5), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const st = stepTag(S, 4, 'STOKVELS AND BURIAL SOCIETIES', '#3fe68a'); st.t.style.fontSize = '90px'; const fs = crowd(S.sub, { n: 12, cols: 6, x0: 560, y0: 760, dx: 180, dy: 190, s: .36, seed: 15 }); return { st, fs };
}, (s, lt, t) => { L5.pop(s.st.c, lt, 0); s.st.t.set(lt, .1); crowdSet(s.fs, lt, t, .3); });

cut(N('a group account is covered', 506.6), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const fs = crowd(S.sub, { n: 12, cols: 6, x0: 160, y0: 700, dx: 120, dy: 180, s: .3, seed: 15 }); const d = L5.doc(S.sub, { x: 1420, y: 560, s: .9, title: 'STOKVEL ACCOUNT', accentC: '#7a0f63', w: 420, h: 460 }); const ln = L5.link(S.sub, 900, 600, 1200, 560, { col: GOLD, n: 4, bend: -60 });
  const t = L5.tag(S.ui, 'ONE GROUP ACCOUNT = ONE DEPOSITOR', { x: 960, y: 150, size: 48, bg: GOLD }); const b = L5.big(S.ui, '1', { x: 1420, y: 600, size: 200, color: '#7a0f63' }); b.style.textShadow = 'none'; return { fs, d, ln, t, b };
}, (s, lt, t) => { crowdSet(s.fs, lt, t, 0); L5.pop(s.d, lt, .4, { r: 2 }); s.b.set(lt, .7); s.ln.set(t, clamp((lt - .3) / .5), .6); s.t.set(lt, .2); });

cut(N('twelve members with 180000', 509.5), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 940, s: 1.4 }); const b = L5.big(S.ui, 'R180 000', { x: 1340, y: 420, size: 190, color: GOLD }); const t = L5.tag(S.ui, '12 MEMBERS, ONE STOKVEL ACCOUNT', { x: 1340, y: 600, size: 42 }); cue(a + at('180000'), 'coins', .4); return { j, b, t, k: at('180000') };
}, (s, lt) => { s.j.level(E.outC(clamp(lt / 1.4))); L5.pop(s.j, lt, 0); s.b.set(lt, s.k - .2); s.t.set(lt, .3); });

cut(N('only 100000 rand is covered', 513.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const bb = bar(S.sub, { x: 260, y: 500, w: 1400, h: 150, max: 180000 }); bb.seg(0, 100000, GREEN); bb.seg(100000, 180000, RED); const t1 = L5.tag(S.ui, 'COVERED: R100 000', { x: 650, y: 760, size: 46, bg: GREEN, color: '#06303a' }); const t2 = L5.tag(S.ui, 'R80 000 NOT COVERED', { x: 1430, y: 760, size: 46, bg: RED, color: '#fff' });
  const st = L5.stamp(S.ui, 'NOT R100 000 EACH', { x: 960, y: 260, size: 90, col: '#ffd23a' }); return { bb, t1, t2, st, k: at('not 100000') };
}, (s, lt) => { s.bb.grow(0, E.outC(clamp(lt / .7))); s.bb.grow(1, E.outC(clamp((lt - .6) / .6))); s.t1.set(lt, .4); s.t2.set(lt, .9); s.st.set(lt, s.k); });

cut(N('if your group saves more', 518.2), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const ds = [0, 1].map(i => L5.doc(S.sub, { x: 640 + i * 640, y: 600, s: .85, title: i ? 'BANK B' : 'BANK A', accentC: i ? '#c2364a' : '#0a7a8c', w: 420, h: 460 })); const ts = [0, 1].map(i => L5.tag(S.ui, '\u2713 R90 000', { x: 640 + i * 640, y: 640, size: 54, bg: GREEN, color: '#06303a' }));
  const t = L5.tag(S.ui, 'USE A SECOND BANK', { x: 960, y: 130, size: 56, bg: GOLD }); return { ds, ts, t, k: at('second bank') };
}, (s, lt) => { s.ds.forEach((d, i) => L5.pop(d, lt, .1 + i * .4, { r: i ? 2 : -2 })); s.ts.forEach((w, i) => w.set(lt, .5 + i * .4)); s.t.set(lt, Math.min(s.k, 1) - .3); }, { in: 'whip' });

cut(N('and the bigger lesson from vbs', 521.6), 'sunset', { ground: 'hills', cam: { z0: 1.1, z1: 1.0 } }, (S, at, a) => {
  const p = photo(S, 'thoh', { x: 960, y: 500, w: 1200, h: 680, rot: -1.2 }); const t = L5.tag(S.ui, 'THE BIGGER LESSON', { x: 960, y: 950, size: 56, bg: GOLD }); return { p, t };
}, (s, lt) => { s.p.set(lt, 0); s.t.set(lt, .2); }, { in: 'zoom' });

cut(N('a friendly name a branch', 523.8), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const ws = ['A FRIENDLY NAME', 'A BRANCH DOWN THE ROAD', 'A TOWN HALL’S MONEY'].map((w, i) => L5.tag(S.ui, w, { x: 960, y: 260 + i * 170, size: 64, bg: '#fff' })); const st = L5.stamp(S.ui, '≠ SAFE', { x: 960, y: 860, size: 130, col: RED });
  return { ws, st, ks: [at('friendly'), at('branch'), at('town hall')], k: at('doesnt make') };
}, (s, lt) => { s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); s.st.set(lt, s.k); });

cut(N('the 100000 rand line is the promise', 530.5), 'mint', { ground: 'hills', cam: { z0: 1.1, z1: 1.0 } }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 760, y: 560, s: 1.1, col: GREEN, label: 'R100 000', fs: 90 }); const d = L5.doc(S.sub, { x: 1420, y: 560, s: .9, title: 'THE LAW', accentC: '#0a7a6a' }); const t = L5.tag(S.ui, 'THE PROMISE WRITTEN INTO LAW', { x: 960, y: 140, size: 50, bg: GOLD }); return { sh, d, t };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4 }); L5.pop(s.d, lt, .4, { r: 3 }); s.t.set(lt, .3); });

cut(N('so keep your savings inside it', 534.3), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const rp = L5.rope(S.sub, { x1: 1100, x2: 1700, y: 980, posts: 3 }); const cs = []; for (let i = 0; i < 9; i++) cs.push(L5.coin(S.sub, { x: 400 + (i % 3) * 150, y: 820 - Math.floor(i / 3) * 110, r: 60 })); const F = L5.figure(S.sub, { x: 900, y: 1000, s: 1.0, seed: 3, shirt: '#47e3ff' });
  const t = L5.big(S.ui, 'KEEP IT INSIDE THE LINE', { x: 960, y: 200, size: 110, color: '#fff' }); return { rp, cs, F, t };
}, (s, lt, t) => { s.rp.tick(t, 1); s.cs.forEach((c, i) => L5.pop(c, lt, i * .06, { bob: 4, ph: i })); s.F.set(t, { pose: 'present' }); s.t.set(lt, .2); });

cut(N('in our stokvel guide', 536.7), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 760, y: 560, s: 1.1, w: 560, h: 340, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#7a0f63' }, g); for (let i = 0; i < 6; i++) sv('circle', { cx: 90 + i * 76, cy: 230, r: 28, fill: ['#ff8f3a', '#ffd84a', '#47e3ff', '#3fe68a', '#ff5fa2', '#b48aff'][i] }, g);
    L5.txt(g, 'STOKVELS EXPLAINED', { x: w / 2, y: 110, 'font-size': 52, fill: '#fff' }); sv('circle', { cx: w / 2, cy: 170, r: 0, fill: '#fff' }, g); return null; } });
  const pl = L5.grp(S.sub, 1060, 700, 1); sv('circle', { cx: 0, cy: 0, r: 56, fill: 'rgba(255,255,255,.95)' }, pl); sv('path', { d: 'M-18,-28 L32,0 L-18,28Z', fill: '#7a0f63' }, pl);
  const t = L5.tag(S.ui, 'OUR STOKVEL GUIDE', { x: 1400, y: 560, size: 46, bg: GOLD }); return { p, pl, t, k: .4 };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 3 }); L5.pop(s.pl, lt, .3, { bob: 3 }); s.t.set(lt, s.k - .2); });

cut(N('with a written constitution', 540.3), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 700, y: 560, s: 1.1, title: 'CONSTITUTION', accentC: '#7a0f63' });
  const p = L5.phone(S.sub, { x: 1380, y: 560, s: .85, w: 300, h: 560, screen: screenBal('GROUP ACCOUNT', (t, v) => { v.textContent = 'STOKVEL'; v.setAttribute('font-size', 60); }, '#7a0f63') }); const t = L5.tag(S.ui, 'GROUP BANK ACCOUNT', { x: 1380, y: 150, size: 46, bg: GOLD }); return { d, p, t, k: at('group bank') };
}, (s, lt, t) => { L5.pop(s.d, lt, 0, { r: -3 }); s.p.tick(t); L5.pop(s.p, lt, .3, { bob: 3 }); s.t.set(lt, s.k - .2); });

cut(N('watch it next', 543.3), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 50 }, (S, at, a) => {
  const ar = L5.grp(S.sub, 960, 600, 1.4); sv('path', { d: 'M-200,-50 L80,-50 L80,-120 L220,0 L80,120 L80,50 L-200,50Z', fill: L5.fill(S.sub.defs, GOLD) }, ar); const t = L5.big(S.ui, 'WATCH IT NEXT', { x: 960, y: 300, size: 130, color: '#fff' }); return { ar, t };
}, (s, lt) => { L5.pop(s.ar, lt, 0, { x: 960 + Math.sin(lt * 5) * 20 }); s.t.set(lt, 0); });

cut(N('quick recap', 544.4), 'mint', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 600, y: 560, s: .9, col: GREEN, label: 'R100 000', fs: 90 }); const t0 = L5.tag(S.ui, 'RECAP', { x: 960, y: 120, size: 50, bg: GOLD }); const t1 = L5.big(S.ui, 'PER PERSON,<br>PER BANK', { x: 1320, y: 520, size: 120, color: '#fff' }); t1.style.whiteSpace = 'normal'; t1.style.lineHeight = '1'; return { sh, t0, t1, k: at('per person') };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4 }); s.t0.set(lt, 0); s.t1.set(lt, s.k - .2); }, { in: 'zoom' });

cut(N('above that you wait', 549.4), 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.0, x0: -100, x1: 100 } }, (S, at, a) => {
  const q = []; for (let i = 0; i < 8; i++) q.push(L5.figure(S.sub, { x: 380 + i * 170, y: 960 - i * 8, s: .58 - i * .02, seed: i + 5, shirt: ['#ff8f3a', '#47e3ff', '#ff5fa2', '#ffd84a'][i % 4], female: i % 2 === 1 })); const t = L5.big(S.ui, 'ABOVE IT: A QUEUE', { x: 960, y: 240, size: 120, color: GOLD }); return { q, t };
}, (s, lt, t) => { s.q.forEach((F, i) => F.set(t + i, { expr: 'worried' })); s.t.set(lt, .1); });

cut(N('so check the list', 551.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ws = ['✓ CHECK THE LIST', '✓ KNOW YOUR NUMBER', '✓ SPREAD IT OUT'].map((w, i) => L5.tag(S.ui, w, { x: 960, y: 340 + i * 180, size: 80, bg: [GOLD, '#47e3ff', '#ff8fc5'][i] })); return { ws, ks: [at('check'), at('know'), at('spread')] };
}, (s, lt) => { s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); });

cut(N('if this helped subscribe', 555.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 420, r: 170, label: '0' }); const b = L5.big(S.ui, 'SUBSCRIBE TO MONEY FROM ZERO', { x: 960, y: 780, size: 100, color: '#fff' }); cue(a + .3, 'pop', .4); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 420 + Math.sin(lt * 2) * 10, 0, 1, Math.cos(lt * 2.5)); s.b.set(lt, .1); });

cut(N('new shorts every day', 557.6), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 560, s: 1.1, w: 330, h: 600, screen: (g, d, w, h) => { for (let i = 0; i < 3; i++) { sv('rect', { x: 24, y: 40 + i * 185, width: w - 48, height: 165, rx: 22, fill: ['#ffd84a', '#8affea', '#ff8fc5'][i] }, g); L5.txt(g, ['R100 000', 'R38 400', 'R111 600'][i], { x: w / 2, y: 140 + i * 185, 'font-size': 60, fill: '#1b1533' }); } return null; } });
  const b1 = L5.big(S.ui, 'SHORTS EVERY DAY', { x: 1360, y: 420, size: 110, color: '#fff' }); const b2 = L5.big(S.ui, 'A FULL GUIDE EVERY WEEK', { x: 1380, y: 620, size: 84, color: GOLD }); return { p, b1, b2, k: at('a full') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { s: 1.1, bob: 4 }); s.b1.set(lt, .1); s.b2.set(lt, s.k - .2); });

cut(N('this is general information', 561.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 360, r: 150, label: '0' }); const w = L5.big(S.ui, 'GENERAL INFORMATION,<br>NOT FINANCIAL ADVICE', { x: 960, y: 700, size: 90, color: '#fff' }); w.style.whiteSpace = 'normal'; w.style.lineHeight = '1.05'; return { c, w };
}, (s, lt) => { L5.T(s.c, 960, 360 + Math.sin(lt * 2) * 8, 0, 1, Math.cos(lt * 2)); s.w.set(lt, .1); }, { in: 'fade' });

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
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 45 || (t > N('if this helped', 555) && t < N('this is general', 561.5))) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
window.META = { music: { style: 'doc', drop: N('lets start from zero', 76.3), end: END, breaks: [[N('in october 2018 the reserve bank', 137), N('in october 2018 the reserve bank', 137) + 2], [N('so what does this mean for you', 447.7), N('so what does this mean for you', 447.7) + 1.8]] } };
