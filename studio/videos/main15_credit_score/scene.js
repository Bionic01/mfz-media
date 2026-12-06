/* Money From Zero main15: Credit score explained, check yours free (how-to, Look v5 bright flat 2D). One cut() per shot, timed with N(phrase, near).
   Kabelo is an illustration. No real people, no real banknotes. Real logos (TransUnion, XDS, ClearScore, NCR, NFO) appear on clean cards
   only while the voice names that organisation; Experian and WhatsApp get name cards (no logo file reachable in this run).
   Real documents: NCR Credit Bureau Monitor (June 2025) cover, Government Gazette 37386 (26 Feb 2014) page. */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv, el } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main15_credit_score/';
const IMG = BASE + 'img/';
const WORDS = C.loadJSON(BASE + 'words_all.json');
const VW = WORDS.map(w => ({ w: w[0].toLowerCase().replace(/[^a-z0-9]/g, ''), a: w[1], b: w[2] }));
function N(phrase, near = 0, min = -1) {
  const k = phrase.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean); let best = null;
  for (let i = 0; i < VW.length; i++) { if (VW[i].a < min) continue; let ok = true; for (let j = 0; j < k.length; j++) if (!VW[i + j] || VW[i + j].w !== k[j]) { ok = false; break; } if (ok && (!best || Math.abs(VW[i].a - near) < Math.abs(best.a - near))) best = VW[i]; }
  if (!best) { console.warn('word not found: ' + phrase + ' near ' + near); return near; } return best.a;
}
C.initFX({ grain: .06, vignette: .32 });
const GOLD = L5.accent(); const RED = '#ff3d5a', GREEN = '#3fe68a', CYAN = '#47e3ff', PINK = '#ff5fa2', ORANGE = '#ff8f3a';
const CUTS = [];
function cut(a, pal, so, build, upd, opts = {}) { CUTS.push({ a, pal, so, build, upd, opts }); }
// ---------- shared pieces ----------
const kab = (L, o = {}) => L5.figure(L, Object.assign({ shirt: '#1fb7c9', pants: '#2b2f5e', skin: '#6b4429', cap: '#ff8f3a', seed: 4 }, o));
const handPhone = (F, L) => { const g = sv('g', {}, L.svg); sv('rect', { x: -26, y: -46, width: 52, height: 92, rx: 10, fill: '#1b1f3a' }, g); sv('rect', { x: -20, y: -38, width: 40, height: 74, rx: 6, fill: '#8fd8ff' }, g); F.hold(1, g); return g; };
const lender = (L, o = {}) => L5.figure(L, Object.assign({ shirt: '#5a3ad0', pants: '#22305e', skin: '#b07a52', glasses: true, female: true, seed: 8 }, o));
const fmt = n => 'R' + Math.round(n).toLocaleString('en-ZA').replace(/[,  ]/g, ' ');
const LOGO = { tu: [IMG + 'logo_transunion.png', 520, 220], xds: [IMG + 'logo_xds.png', 460, 270], cs: [IMG + 'logo_clearscore.png', 620, 190], ncr: [IMG + 'logo_ncr.png', 440, 270], nfo: [IMG + 'logo_nfo.png', 620, 300] };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k][0], Object.assign({ w: LOGO[k][1], h: LOGO[k][2] }, o));
/** brand-name card (when no logo file could be fetched): the name in big type on a white card */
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
/** generic car (no brand), with soap bubbles */
function car(L, { x = 960, y = 900, s = 1, col = '#ff5fa2' } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 0, 330, 34, .4);
  sv('path', { d: 'M-330,-60 Q-330,-150 -250,-160 L-170,-170 Q-110,-290 30,-290 Q160,-290 230,-170 L300,-150 Q340,-140 340,-70 L340,-40 L-330,-40Z', fill: L5.fill(d, col) }, g);
  sv('path', { d: 'M-130,-180 Q-90,-260 20,-262 L20,-180Z', fill: '#bfe9ff', opacity: .9 }, g); sv('path', { d: 'M50,-262 Q150,-258 196,-180 L50,-180Z', fill: '#bfe9ff', opacity: .9 }, g);
  [-200, 210].forEach(wx => { sv('circle', { cx: wx, cy: -40, r: 66, fill: '#1b1533' }, g); sv('circle', { cx: wx, cy: -40, r: 30, fill: '#c9cbe8' }, g); });
  const bub = []; for (let i = 0; i < 14; i++) bub.push(sv('circle', { r: 10 + (i % 5) * 7, fill: '#ffffff', opacity: .55 }, g));
  g.tick = t => bub.forEach((b, i) => { const ph = (t * .45 + i / 14) % 1; b.setAttribute('cx', (-280 + (i * 47) % 600 + Math.sin(t * 2 + i) * 14).toFixed(1)); b.setAttribute('cy', (-120 - ph * 260).toFixed(1)); b.setAttribute('opacity', (.6 * (1 - ph)).toFixed(2)); }); return g;
}
/** a lender's desk */
function desk(L, { x = 960, y = 900, s = 1, col = '#7a4ad8' } = {}) { const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 0, 360, 30, .35);
  sv('rect', { x: -340, y: -230, width: 680, height: 60, rx: 18, fill: L5.fill(d, L5.lit(col, .2)) }, g); sv('rect', { x: -300, y: -180, width: 600, height: 180, rx: 14, fill: L5.fill(d, col) }, g); return g; }
/** 100-dot grid; first n dots 'on' colour */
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
const scrReport = (rows, { title = 'MY CREDIT REPORT', col = '#3a4fd0', scroll = 0, hi = -1, hiCol = RED } = {}) => (g, d, w, h) => {
  sv('rect', { x: 0, y: 0, width: w, height: 100, fill: col }, g); L5.txt(g, title, { x: w / 2, y: 66, 'font-size': 34, fill: '#fff' });
  const list = sv('g', {}, g); const items = rows.map((r, i) => { const y = 130 + i * 92; const bg = sv('rect', { x: 18, y, width: w - 36, height: 76, rx: 14, fill: '#eef0ff' }, list);
    L5.txt(list, r[0], { x: 36, y: y + 48, 'font-size': 28, fill: '#2a1f5a', 'text-anchor': 'start', 'font-weight': 700 }); const p = sv('rect', { x: w - 150, y: y + 18, width: 118, height: 40, rx: 20, fill: r[2] || GREEN }, list); L5.txt(list, r[1], { x: w - 91, y: y + 47, 'font-size': 24, fill: '#fff' }); return { bg, p }; });
  return t => { if (hi >= 0) items[hi].bg.setAttribute('fill', Math.sin(t * 8) > 0 ? '#ffd6dd' : '#eef0ff'); if (scroll) list.setAttribute('transform', `translate(0,${(-((t * scroll) % 200)).toFixed(1)})`); };
};
/** phone screen: a score gauge */
const scrScore = (val, { max = 740, title = 'MY SCORE', col = '#0a7a8c' } = {}) => (g, d, w, h) => {
  sv('rect', { x: 0, y: 0, width: w, height: 100, fill: col }, g); L5.txt(g, title, { x: w / 2, y: 66, 'font-size': 34, fill: '#fff' });
  const gg = sv('g', { transform: `translate(${w / 2},${h * .52})` }, g); const ga = L5.gauge({ svg: gg, defs: d }, { x: 0, y: 0, r: w * .36, max }); ga.num.setAttribute('fill', '#1b1533');
  for (let i = 0; i < 2; i++) sv('rect', { x: 30, y: h * .7 + i * 70, width: w - 60, height: 48, rx: 12, fill: '#e6e9fb' }, g);
  return t => { const v = typeof val === 'function' ? val(t) : val; ga.set(v); ga.tick(t); };
};
const stepCoin = (S, n, x = 300, y = 300, r = 110, col = GOLD) => L5.coin(S.sub, { x, y, r, label: String(n), col });
const chip = (S, text, x, y, bg, size = 70) => L5.tag(S.ui, text, { x, y, size, bg });

// =====================================================================================================
// COLD OPEN: the answer and the hero number first (15-second test), Kabelo, the loop
// =====================================================================================================
cut(0, 'night', { ground: 'city', cam: { z0: 1.12, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 700, y: 560, s: 1.15, w: 330, h: 620, glow: '#8fd8ff', screen: scrScore(t => 640 * E.outC(clamp((t - a - .3) / 2.4))) });
  const t1 = L5.big(S.ui, 'CHECK YOUR<br>CREDIT SCORE', { x: 1360, y: 380, size: 120, color: '#fff', width: 900 }); t1.style.whiteSpace = 'normal'; t1.style.lineHeight = '1';
  const t2 = chip(S, 'FREE · 5 MINUTES', 1360, 640, GOLD, 64); cue(a + at('free'), 'ding', .5); return { p, t1, t2, k: at('free') };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 4 }); s.t1.set(lt, 0); s.t2.set(lt, s.k - .1); });

cut(N('on the same', 6.3), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 620, y: 580, s: 1.15, title: 'LOAN', accentC: '#5a24a8' }); const n = L5.big(S.ui, 'R50 000', { x: 1300, y: 420, size: 200, color: GOLD }); const t = chip(S, 'THE SAME LOAN', 1300, 600, '#fff', 54); return { d, n, t };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -3 }); s.n.set(lt, .1); s.t.set(lt, .5); }, { in: 'zoom' });

cut(N('a weak credit record', 8.3), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 560, y: 560, s: .9, rows: [{ name: 'CELLPHONE', st: 'DEFAULT', col: RED }, { name: 'STORE CARD', st: 'LATE', col: ORANGE }, { name: 'LOAN', st: 'LATE', col: ORANGE }], mark: '?' });
  const n = L5.big(S.ui, '+R375', { x: 1340, y: 420, size: 230, color: RED }); const t = chip(S, 'MORE A MONTH', 1340, 610, '#fff', 60); cue(a + at('375'), 'stamp', .5); return { r, n, t, k: at('375') };
}, (s, lt) => { L5.pop(s.r, lt, 0, { r: 2 }); s.n.set(lt, s.k - .15); s.t.set(lt, s.k + .3); }, { in: 'flash' });

cut(N('every single month', 12.5), 'ember', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const cs = ['JAN', 'FEB', 'MAR', 'APR'].map((m, i) => cal(S.sub, { x: 960, y: 560, s: .72, top: m, big: '-R375', sub: 'EXTRA' })); cs.forEach(c => c.big.setAttribute('font-size', 150)); for (let i = 0; i < 3; i++) cue(a + .3 + i * .5, 'paper', .25); return { cs };
}, (s, lt) => { s.cs.forEach((c, i) => { const q = clamp((lt - .3 - i * .5) / .3); L5.T(c, 960 + q * 1000, 560 - q * 250, q * 25, .72); c.setAttribute('opacity', i === 3 || q < 1 ? 1 : 0); }); s.cs.slice().reverse().forEach(c => c.parentNode.appendChild(c)); });

cut(N('meet kabelo', 14.7), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.1, x0: -40, x1: 40 } }, (S, at, a) => {
  const k = kab(S.sub, { x: 800, y: 980, s: 1.45 }); const t = chip(S, 'KABELO', 800, 170, GOLD, 64); const t2 = L5.tag(S.ui, 'AN ILLUSTRATION', { x: 800, y: 250, size: 30, bg: 'rgba(255,255,255,.85)' }); cue(a + .2, 'pop', .4); return { k, t, t2 };
}, (s, lt, t) => { s.k.set(t, { pose: lt > .2 && lt < 1.4 ? 'wave' : 'stand', expr: 'smile' }); s.t.set(lt, .1); s.t2.set(lt, .35); });

cut(N('hes twentynine', 15.9), 'sunset', { ground: 'city', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const k = kab(S.sub, { x: 560, y: 980, s: 1.1 }); const f = ZA(S, 1380, 420, 70); const t = chip(S, 'POLOKWANE, LIMPOPO', 1380, 560, GOLD, 54); const age = L5.big(S.ui, '29', { x: 560, y: 260, size: 150, color: '#fff' }); return { k, f, t, age, kp: at('polokwane') };
}, (s, lt, t) => { s.k.set(t, { x: 560 + lt * 60, walk: t * 6, pose: 'stand' }); L5.pop(s.f, lt, s.kp - .3); s.t.set(lt, s.kp - .1); s.age.set(lt, 0); }, { in: 'whip' });

cut(N('he wants a 50000', 18.5), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const c = car(S.sub, { x: 1180, y: 930, s: 1.0, col: PINK }); const k = kab(S.sub, { x: 560, y: 980, s: 1.15 }); const sign = chip(S, 'KABELO’S CAR WASH', 1180, 300, '#fff', 56); const n = L5.big(S.ui, 'R50 000 LOAN', { x: 560, y: 220, size: 100, color: GOLD, width: 800 }); return { c, k, sign, n, kc: at('car wash') };
}, (s, lt, t) => { s.c.tick(t); L5.pop(s.c, lt, 0, { bob: 2 }); s.k.set(t, { pose: lt > s.kc ? 'present' : 'stand', poseK: clamp((lt - s.kc) / .4), expr: 'smile' }); s.n.set(lt, .1); s.sign.set(lt, s.kc - .1); });

cut(N('he has never once looked', 22.0), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const k = kab(S.sub, { x: 700, y: 990, s: 1.3 }); const d = L5.doc(S.sub, { x: 1300, y: 600, s: 1.0, title: 'CREDIT REPORT', accentC: '#3a4fd0' }); const st = L5.stamp(S.ui, 'NEVER OPENED', { x: 1300, y: 600, size: 76, col: GOLD, rot: -10 }); return { k, d, st };
}, (s, lt, t) => { s.k.set(t, { pose: 'shrug', poseK: clamp(lt / .5), expr: 'neutral' }); L5.pop(s.d, lt, 0, { r: 4 }); s.st.set(lt, 1.0); });

cut(N('most people havent', 24.9), 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.05 } }, (S, at, a) => {
  const fs = crowd(S.sub, { n: 14, cols: 7, x0: 360, y0: 720, dx: 200, dy: 230, s: .55, seed: 3 }); const t = L5.big(S.ui, 'MOST PEOPLE HAVEN’T', { x: 960, y: 220, size: 110, color: '#fff' }); return { fs, t };
}, (s, lt, t) => { crowdSet(s.fs, lt, t, 0, { pose: 'shrug' }); s.t.set(lt, .2); });

cut(N('but theres something on', 26.4), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 80 }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 900, y: 560, s: .95, rows: [{ name: 'BANK ACCOUNT', st: 'OK', col: GREEN }, { name: 'STORE CARD', st: 'OK', col: GREEN }, { name: '??????????', st: '?', col: '#8a86b8' }, { name: 'CLOTHING', st: 'OK', col: GREEN }], mark: '?' });
  const ln = L5.lens(S.sub, { x: 900, y: 600, r: 110, col: GOLD }); return { r, ln };
}, (s, lt) => { L5.pop(s.r, lt, 0, { bob: 3 }); L5.pop(s.ln, lt, .2, { x: 900 + Math.sin(lt * 1.6) * 160, y: 520 + Math.cos(lt * 1.2) * 90, bob: 0 }); }, { in: 'iris' });

cut(N('something that could cost him', 29.8), 'ember', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const n = L5.big(S.ui, 'R22 000+', { x: 960, y: 470, size: 260, color: RED }); const t = chip(S, 'WHAT IT COULD COST HIM', 960, 700, '#fff', 54); cue(a + at('22000'), 'impact', .4);
  const coins = []; const r = C.rnd(5); for (let i = 0; i < 14; i++) coins.push({ g: L5.coin(S.sub, { r: 30 + r() * 20 }), x: 200 + r() * 1520, d: r() * 1.5, sp: .8 + r() * .5 }); return { n, t, coins, k: at('22000') };
}, (s, lt) => { s.n.set(lt, s.k - .2); s.t.set(lt, s.k + .4); s.coins.forEach(c => { const tt = Math.max(0, lt - c.d); L5.T(c.g, c.x, 1150 - 380 * tt * c.sp + 90 * tt * tt, tt * 150, 1); c.g.setAttribute('opacity', lt > c.d ? 1 : 0); }); });

cut(N('well find it together', 33.5), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.14 }, stars: 100 }, (S, at, a) => {
  const ln = L5.lens(S.sub, { x: 960, y: 520, r: 260, col: GOLD }); const t = L5.big(S.ui, 'WE’LL FIND IT', { x: 960, y: 880, size: 110, color: '#fff' }); return { ln, t };
}, (s, lt) => { L5.pop(s.ln, lt, 0, { x: 960 + Math.sin(lt * 1.3) * 40, bob: 6 }); s.t.set(lt, .2); });

cut(N('so what is a credit score', 35.4), 'navy', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const g = L5.gauge(S.sub, { x: 960, y: 660, r: 380 }); g.set(0, false); g.num.textContent = '?'; const t = L5.big(S.ui, 'WHAT IS A CREDIT SCORE?', { x: 960, y: 170, size: 100, color: '#fff' }); return { g, t };
}, (s, lt, t) => { s.g.set(370 + Math.sin(lt * 2.4) * 300, false); s.g.num.textContent = '?'; L5.pop(s.g, lt, 0, { bob: 3 }); s.t.set(lt, .1); });

cut(N('who decides yours', 37.2), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06, x0: 40, x1: -40 } }, (S, at, a) => {
  const ts = [560, 960, 1360].map((x, i) => L5.tower(S.sub, { x, y: 960, s: .8 + (i === 1 ? .15 : 0), col: ['#3a4fd0', '#0a7a8c', '#7a0f63'][i], label: '' })); const t = L5.big(S.ui, 'WHO DECIDES?', { x: 960, y: 170, size: 110, color: GOLD }); return { ts, t };
}, (s, lt, t) => { s.ts.forEach((g, i) => { g.tick(t); L5.pop(g, lt, i * .15, { bob: 2 }); }); s.t.set(lt, .1); });

cut(N('how do you see it without', 38.6), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 560, r: 220, label: 'R0', col: GOLD }); const t = chip(S, 'WITHOUT PAYING A CENT', 960, 900, '#fff', 56); cue(a + .3, 'coin', .4); return { c, t };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 8, sway: 3 }); s.t.set(lt, .3); });

cut(N('and how do you push it up', 41.0), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const g = L5.gauge(S.sub, { x: 960, y: 700, r: 400 }); const ar = L5.grp(S.sub, 1500, 400, 1.2); sv('path', { d: 'M0,-120 L90,0 L35,0 L35,120 L-35,120 L-35,0 L-90,0Z', fill: L5.fill(S.sub.defs, GREEN) }, ar); return { g, ar };
}, (s, lt, t) => { s.g.set(lerp(560, 700, E.ioC(clamp(lt / 1.6)))); s.g.tick(t); L5.pop(s.g, lt, 0); L5.pop(s.ar, lt, .2, { y: 400 - Math.sin(lt * 3) * 20 }); });

cut(N('by the end of this video', 42.9), 'purple', { ground: 'none', cam: { z0: 1.04, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ws = ['WHERE TO CHECK', 'WHAT TO LOOK FOR', '5 HABITS'].map((w, i) => chip(S, w, 960, 330 + i * 200, [GOLD, CYAN, '#ff8fc5'][i], 84)); const ks = [at('where'), at('what to look'), at('five habits')];
  ks.forEach(k => cue(a + k, 'pop', .3)); return { ws, ks };
}, (s, lt) => s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)));

cut(N('and the five habits', 46.7), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const cs = [1, 2, 3, 4, 5].map((n, i) => stepCoin(S, n, 360 + i * 300, 560, 100, [GOLD, CYAN, PINK, ORANGE, GREEN][i])); const t = chip(S, '5 HABITS THAT MOVE YOUR SCORE', 960, 250, '#fff', 60); return { cs, t };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, .05 + i * .1, { bob: 6, ph: i })); s.t.set(lt, 0); });

cut(N('lets start from zero', 50.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.1 }, stars: 120 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 450, r: 190, label: '0' }); const b = L5.big(S.ui, 'LET’S START FROM ZERO', { x: 960, y: 820, size: 110, color: '#fff' }); cue(a, 'whoosh', .3); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 450 + Math.sin(lt * 2) * 8, 0, 1, Math.cos(lt * 3)); s.b.set(lt, .15); }, { in: 'zoom' });

// =====================================================================================================
// CH1: what a credit score is (teal)
// =====================================================================================================
cut(N('think of your credit record', 51.8), 'teal', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 700, y: 560, s: 1.0, title: 'REPORT CARD', rows: [{ name: 'PAYS ON TIME', st: 'A', col: GREEN }, { name: 'DEBT LEVEL', st: 'B', col: CYAN }, { name: 'HISTORY', st: 'B', col: CYAN }], mark: '' });
  const t = L5.big(S.ui, 'YOUR CREDIT<br>RECORD', { x: 1420, y: 420, size: 110, color: '#fff', width: 800 }); t.style.whiteSpace = 'normal'; t.style.lineHeight = '1'; const t2 = chip(S, '= A REPORT CARD', 1420, 640, GOLD, 56); return { r, t, t2, k: at('report card') };
}, (s, lt) => { L5.pop(s.r, lt, 0, { r: -2 }); s.t.set(lt, .1); s.t2.set(lt, s.k - .1); }, { chap: 1, in: 'zoom' });

cut(N('not for maths or english', 54.7), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const subj = ['MATHS', 'ENGLISH'].map((w, i) => chip(S, w, 600, 400 + i * 220, '#fff', 110)); const m = L5.big(S.ui, 'MONEY', { x: 1360, y: 500, size: 260, color: GOLD }); const xs = [0, 1].map(i => L5.stamp(S.ui, 'NO', { x: 1000, y: 400 + i * 220, size: 80, col: RED, rot: -10 }));
  return { subj, m, xs, km: at('money'), ke: at('english') };
}, (s, lt) => { s.subj.forEach((w, i) => w.set(lt, i * .3)); s.xs.forEach((x, i) => x.set(lt, s.km - .6 + i * .15)); s.m.set(lt, s.km - .1); });

cut(N('every time you get a cellphone', 57.7), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 30 }, (S, at, a) => {
  const ph = L5.phone(S.sub, { x: 330, y: 540, s: .78, w: 300, h: 560, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#47e3ff' }, g); L5.txt(g, 'CONTRACT', { x: w / 2, y: h / 2, 'font-size': 44, fill: '#06303a' }); return null; } });
  const sh = L5.shop(S.sub, { x: 770, y: 760, s: .8, sign: 'STORE CARD' }); const nt = L5.doc(S.sub, { x: 1190, y: 540, s: .85, title: 'LOAN', accentC: '#ff8f3a' }); const cd = L5.card(S.sub, { x: 1610, y: 540, s: .62, col: PINK });
  const lab = ['CELLPHONE CONTRACT', 'STORE CARD', 'LOAN', 'CREDIT CARD']; const xs = [330, 760, 1190, 1600]; const ks = [at('cellphone'), at('store card'), at('a loan'), at('credit card')]; const tags = lab.map((l, i) => L5.tag(S.ui, l, { x: xs[i], y: 900, size: 34, bg: GOLD }));
  ks.forEach(k => cue(a + k, 'pop', .25)); return { items: [ph, sh, nt, cd], ks, tags };
}, (s, lt, t) => { s.items.forEach((g, i) => { g.tick && g.tick(t); L5.pop(g, lt, s.ks[i] - .15, { bob: 4, ph: i }); }); s.tags.forEach((g, i) => g.set(lt, s.ks[i])); });

cut(N('the company reports to the credit bureaus', 62.1), 'sunset', { ground: 'city', cam: { z0: 1.05, z1: 1.0 } }, (S, at, a) => {
  const src = [[300, 360], [300, 640], [300, 900]]; const tw = L5.tower(S.sub, { x: 1450, y: 1000, s: 1.0, col: '#3a4fd0', label: 'BUREAU' });
  const nodes = src.map(([x, y], i) => L5.node(S.sub, { x, y, s: .75, col: [CYAN, PINK, ORANGE][i], label: ['PHONE CO.', 'STORE', 'LENDER'][i] })); const lk = src.map(([x, y]) => L5.link(S.sub, x + 90, y, 1300, 560, { col: GOLD, bend: -40 })); const t = chip(S, 'HOW YOU PAY', 960, 150, '#fff', 54); return { tw, nodes, lk, t };
}, (s, lt, t) => { s.tw.tick(t); L5.pop(s.tw, lt, 0, { bob: 1 }); s.nodes.forEach((n, i) => L5.pop(n, lt, i * .15)); s.lk.forEach((l, i) => l.set(t + i, clamp((lt - .5) / .6))); s.t.set(lt, .3); }, { in: 'whip' });

cut(N('on time', 65.5), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const ws = [['ON TIME?', GREEN], ['LATE?', ORANGE], ['NOT AT ALL?', RED]].map(([w, c], i) => chip(S, w, 960, 330 + i * 200, c, 96)); const ks = [at('on time'), at('late'), at('not at all')]; ks.forEach(k => cue(a + k, 'tick', .3)); return { ws, ks };
}, (s, lt) => s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)));

cut(N('the bureaus are companies', 68.8), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const sh = L5.sheet(S.sub, { x: 960, y: 560, s: 1.25, cols: 7, rows: 8, col: '#3a4fd0' }); const t = L5.big(S.ui, 'CREDIT BUREAUS', { x: 960, y: 150, size: 110, color: '#fff' }); const t2 = chip(S, 'THEY KEEP THE RECORDS', 960, 960, GOLD, 50); return { sh, t, t2 };
}, (s, lt, t) => { s.sh.tick(t, .3); L5.pop(s.sh, lt, 0, { bob: 3 }); s.t.set(lt, .1); s.t2.set(lt, .6); });

cut(N('in south africa the big names', 71.8), 'navy', { ground: 'none', cam: { z0: 1.02, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const f = ZA(S, 960, 190, 60); const tu = logo(S, 'tu', { x: 400, y: 560, w: 480, h: 200, from: 'left' }); const ex = nameCard(S, 'EXPERIAN', { x: 960, y: 560, w: 400, h: 200, size: 96 }); const xd = logo(S, 'xds', { x: 1520, y: 560, w: 400, h: 200, from: 'right' });
  const ot = chip(S, '+ OTHERS', 960, 900, '#fff', 50); const ks = [at('transunion'), at('experian'), at('xds'), at('and others')]; ks.slice(0, 3).forEach(k => cue(a + k, 'pop', .3)); return { f, cards: [tu, ex, xd], ot, ks };
}, (s, lt) => { L5.pop(s.f, lt, 0); s.cards.forEach((c, i) => c.set(lt, s.ks[i] - .15)); s.ot.set(lt, s.ks[3]); });

cut(N('each one keeps its own copy', 77.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const ds = [0, 1, 2].map(i => L5.doc(S.sub, { x: 960, y: 580, s: .9, title: 'YOUR REPORT', accentC: ['#1fb7c9', '#3a4fd0', '#7a0f63'][i] })); const t = chip(S, 'EACH KEEPS ITS OWN COPY', 960, 150, GOLD, 54); return { ds, t };
}, (s, lt) => { s.ds.forEach((d, i) => { const q = E.outB(clamp((lt - .3) / .8)); L5.T(d, 960 + (i - 1) * 470 * q, 580 + Math.sin(lt * 2 + i) * 6, (i - 1) * 8 * q, .9); }); s.t.set(lt, .2); });

cut(N('your credit score is the mark', 80.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.15, y0: 0, y1: 60 }, stars: 30 }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 860, y: 540, s: .85, rows: [{ name: 'PAYS ON TIME', st: 'A', col: GREEN }, { name: 'DEBT LEVEL', st: 'B', col: CYAN }, { name: 'HISTORY', st: 'B', col: CYAN }], mark: '' }); const t = chip(S, 'THE MARK AT THE BOTTOM', 1500, 760, GOLD, 50); return { r, t, k: at('bottom') };
}, (s, lt) => { L5.pop(s.r, lt, 0); s.r.markT.textContent = lt > s.k ? String(Math.round(640 * E.outC(clamp((lt - s.k) / 1)))) : ''; L5.pop(s.r.mark, lt, s.k - .2, { x: 200, y: 290, bob: 3 }); s.t.set(lt, .2); });

cut(N('one number that sums up', 84.1), 'teal', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const l = lender(S.sub, { x: 1200, y: 860, s: 1.0 }); const dk = desk(S.sub, { x: 1200, y: 980, s: 1.0 }); const g = L5.gauge(S.sub, { x: 560, y: 640, r: 300 }); g.set(640);
  const t = chip(S, 'HOW RISKY YOU LOOK TO A LENDER', 960, 150, '#fff', 50); return { dk, l, g, t };
}, (s, lt, t) => { s.l.set(t, { pose: 'think', expr: 'focus' }); s.g.tick(t); L5.pop(s.g, lt, 0); s.t.set(lt, .3); }, { in: 'whip' });

cut(N('nothing mysterious', 87.8), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const cs = []; for (let i = 0; i < 12; i++) cs.push(L5.coin(S.sub, { x: 330 + (i % 6) * 250, y: 430 + Math.floor(i / 6) * 230, r: 80, label: '✓', col: GREEN })); const t = L5.big(S.ui, 'YOUR OWN HISTORY, ADDED UP', { x: 960, y: 900, size: 90, color: '#fff' }); return { cs, t, k: at('just your') };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, .1 + i * .12, { bob: 4, ph: i })); s.t.set(lt, s.k - .2); });

cut(N('heres the catch', 91.4), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const g1 = L5.gauge(S.sub, { x: 560, y: 640, r: 280, max: 740 }); const g2 = L5.gauge(S.sub, { x: 1360, y: 640, r: 280, max: 999, bands: [[0, 300, RED], [300, 550, ORANGE], [550, 750, '#ffd23a'], [750, 999, GREEN]] });
  const t = L5.big(S.ui, 'EVERY BUREAU, ITS OWN SCALE', { x: 960, y: 180, size: 96, color: '#fff' }); return { g1, g2, t, k: at('every bureau') };
}, (s, lt, t) => { s.g1.set(360 + Math.sin(lt * 1.7) * 200, false); s.g2.set(500 + Math.sin(lt * 1.3 + 1) * 300, false); L5.pop(s.g1, lt, 0); L5.pop(s.g2, lt, .15); s.t.set(lt, s.k - .2); });

cut(N('experians score runs from zero', 95.4), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const g = L5.gauge(S.sub, { x: 700, y: 700, r: 380, max: 740, label: '0 – 740' }); const n = nameCard(S, 'EXPERIAN', { x: 1480, y: 420, w: 440, h: 200, from: 'right', size: 90 }); const t = chip(S, '0 TO 740', 1480, 640, GOLD, 64); return { g, n, t, k: at('740') };
}, (s, lt, t) => { s.g.set(740 * E.ioC(clamp((lt - s.k + .6) / 1.2))); L5.pop(s.g, lt, 0); s.n.set(lt, 0); s.t.set(lt, s.k - .1); });

cut(N('transunions runs to 999', 99.2), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const g = L5.gauge(S.sub, { x: 1220, y: 700, r: 380, max: 999, bands: [[0, 300, RED], [300, 550, ORANGE], [550, 750, '#ffd23a'], [750, 999, GREEN]], label: '0 – 999' }); const l = logo(S, 'tu', { x: 440, y: 440, w: 520, h: 210, from: 'left' }); const t = chip(S, 'UP TO 999', 440, 650, GOLD, 64); return { g, l, t, k: at('999') };
}, (s, lt, t) => { s.g.set(999 * E.ioC(clamp((lt - s.k + .6) / 1.2))); L5.pop(s.g, lt, 0); s.l.set(lt, 0); s.t.set(lt, s.k - .1); }, { in: 'whip' });

cut(N('so a 650 at one bureau', 102.2), 'purple', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const g1 = L5.gauge(S.sub, { x: 520, y: 640, r: 280, max: 740 }); g1.set(650); const g2 = L5.gauge(S.sub, { x: 1400, y: 640, r: 280, max: 999, bands: [[0, 300, RED], [300, 550, ORANGE], [550, 750, '#ffd23a'], [750, 999, GREEN]] });
  const eq = L5.big(S.ui, '≈', { x: 960, y: 560, size: 200, color: GOLD }); const t1 = chip(S, 'BUREAU A', 520, 920, '#fff', 44), t2 = chip(S, 'BUREAU B', 1400, 920, '#fff', 44); const t = L5.big(S.ui, 'CAN MEAN THE SAME', { x: 960, y: 170, size: 96, color: '#fff' }); return { g1, g2, eq, t1, t2, t, k: at('400') };
}, (s, lt, t) => { s.g1.tick(t); L5.pop(s.g1, lt, 0); s.g2.set(lt > s.k - .3 ? 400 : 0, lt > s.k - .3); L5.pop(s.g2, lt, s.k - .5); s.eq.set(lt, s.k); s.t1.set(lt, .1); s.t2.set(lt, s.k - .4); s.t.set(lt, s.k + .2); });

cut(N('never compare your score', 107.3), 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const f1 = kab(S.sub, { x: 640, y: 980, s: 1.1 }); const f2 = L5.figure(S.sub, { x: 1280, y: 980, s: 1.1, shirt: ORANGE, female: true, seed: 6 }); handPhone(f1, S.sub); handPhone(f2, S.sub); const st = L5.stamp(S.ui, 'DON’T COMPARE', { x: 960, y: 260, size: 100, col: RED, rot: -6 }); return { f1, f2, st };
}, (s, lt, t) => { s.f1.set(t, { pose: 'phone', expr: 'focus' }); s.f2.set(t, { pose: 'phone', flip: true, expr: 'focus' }); s.st.set(lt, 1.0); });

cut(N('and youre not alone', 112.0), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.04 } }, (S, at, a) => {
  const fs = crowd(S.sub, { n: 20, cols: 10, x0: 200, y0: 700, dx: 165, dy: 220, s: .5, seed: 7 }); const f = ZA(S, 960, 230, 70); return { fs, f };
}, (s, lt, t) => { crowdSet(s.fs, lt, t, 0, { pose: 'stand' }); L5.pop(s.f, lt, .3); });

cut(N('about 29 million', 113.7), 'sunset', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ds = dots(S.sub, { x: 960, y: 600, n: 100, on: '#ffd84a', r: 20, gap: 52 }); const n = L5.big(S.ui, '29 MILLION', { x: 960, y: 150, size: 150, color: '#fff' }); const t = chip(S, 'SOUTH AFRICANS WITH A CREDIT RECORD', 960, 1000, GOLD, 44); return { ds, n, t };
}, (s, lt) => { dotsSet(s.ds, lt, 0); s.n.set(lt, .2); s.t.set(lt, .9); }, { in: 'zoom' });

cut(N('according to the national credit regulator', 117.4), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const p = docPhoto(S, 'cbm', { x: 620, y: 540, w: 520, h: 740, rot: -2 }); const l = logo(S, 'ncr', { x: 1360, y: 480, w: 520, h: 300, from: 'right', caption: 'NATIONAL CREDIT REGULATOR' }); cue(a + .3, 'paper', .4); return { p, l };
}, (s, lt) => { s.p.set(lt, 0); s.l.set(lt, .2); }, { in: 'zoom' });

cut(N('more than one in three of them', 119.6), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ds = dots(S.sub, { x: 620, y: 560, n: 36, on: RED, off: '#3fe6c8', r: 26, gap: 68 }); const n = L5.big(S.ui, '10.5<br>MILLION', { x: 1460, y: 420, size: 170, color: RED, width: 700 }); n.style.whiteSpace = 'normal'; n.style.lineHeight = '.95';
  const t = chip(S, 'IMPAIRED RECORDS (36%)', 1460, 700, '#fff', 46); const src = L5.tag(S.ui, 'NCR, JUNE 2025', { x: 1460, y: 790, size: 30, bg: 'rgba(255,255,255,.8)' }); return { ds, n, t, src, k: at('105') };
}, (s, lt) => { dotsSet(s.ds, lt, 0); s.n.set(lt, s.k - .2); s.t.set(lt, s.k + .5); s.src.set(lt, s.k + .8); });

cut(N('missed payments', 125.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const c = cal(S.sub, { x: 420, y: 560, s: .7, top: 'DUE', big: '✕', sub: 'MISSED' }); const d = L5.doc(S.sub, { x: 960, y: 560, s: .8, title: 'HANDED OVER', accentC: ORANGE }); const gv = L5.gavel(S.sub, { x: 1500, y: 560, s: 1.1 });
  const ks = [at('missed'), at('accounts handed'), at('judgments')]; const tags = ['MISSED PAYMENTS', 'HANDED OVER', 'JUDGMENTS'].map((w, i) => L5.tag(S.ui, w, { x: [420, 960, 1500][i], y: 880, size: 40, bg: GOLD })); ks.forEach(k => cue(a + k, 'thud', .3)); return { items: [c, d, gv], ks, tags, gk: ks[2] };
}, (s, lt) => { s.items.forEach((g, i) => L5.pop(g, lt, s.ks[i] - .15, { bob: 3 })); s.tags.forEach((g, i) => g.set(lt, s.ks[i])); s.items[2].hit(lt, s.gk + .3); });

cut(N('so how do you find out which group', 129.0), 'night', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const k = kab(S.sub, { x: 960, y: 990, s: 1.35 }); const q = L5.big(S.ui, 'WHICH GROUP ARE YOU IN?', { x: 960, y: 200, size: 100, color: GOLD }); return { k, q };
}, (s, lt, t) => { s.k.set(t, { pose: 'think', expr: 'focus' }); s.q.set(lt, .2); });

// =====================================================================================================
// CH2: how to check it free (mint)
// =====================================================================================================
cut(N('why bother', 132.2), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const l = lender(S.sub, { x: 1200, y: 860, s: 1.0 }); const dk = desk(S.sub, { x: 1200, y: 980, s: 1.0, col: '#0a6a5a' }); const d = L5.doc(S.sub, { x: 1420, y: 640, s: .55, title: 'KABELO', accentC: '#3a4fd0' });
  const t = chip(S, 'LENDERS ALREADY READ IT', 600, 300, GOLD, 56); return { dk, l, d, t };
}, (s, lt, t) => { s.l.set(t, { pose: 'hold', expr: 'focus' }); L5.pop(s.d, lt, .2, { bob: 2 }); s.t.set(lt, 1.0); }, { chap: 1, in: "zoom" });

cut(N('you should read it first', 136.5), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const k = kab(S.sub, { x: 760, y: 990, s: 1.3 }); const d = L5.doc(S.sub, { x: 1320, y: 560, s: 1.0, title: 'MY REPORT', accentC: '#0a7a8c' }); const t = L5.big(S.ui, 'READ IT FIRST', { x: 1320, y: 150, size: 110, color: '#fff' }); return { k, d, t };
}, (s, lt, t) => { s.k.set(t, { pose: 'point', expr: 'smile' }); L5.pop(s.d, lt, 0, { r: 3 }); s.t.set(lt, .2); });

cut(N('heres the good news', 138.2), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const t = L5.big(S.ui, 'GOOD NEWS', { x: 960, y: 480, size: 230, color: GOLD }); const r = C.rnd(4); const cs = []; for (let i = 0; i < 18; i++) cs.push({ g: L5.coin(S.sub, { r: 26 + r() * 18, col: [GOLD, GREEN, CYAN][i % 3], label: '' }), x: 960, y: 560, vx: (r() - .5) * 1400, vy: -600 - r() * 500 });
  cue(a + .1, 'sparkle', .4); return { t, cs };
}, (s, lt) => { s.t.set(lt, 0); s.cs.forEach(c => { L5.T(c.g, c.x + c.vx * lt, c.y + c.vy * lt + 700 * lt * lt, lt * 200, 1); }); });

cut(N('the national credit act gives you', 139.4), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const h = L5.hall(S.sub, { x: 520, y: 900, s: .9, col: '#e4fff4', roof: '#0a6a5a' }); const d = L5.doc(S.sub, { x: 520, y: 470, s: .6, title: 'NATIONAL CREDIT ACT', accentC: '#0a6a5a' });
  const ws = ['1 FREE REPORT', 'FROM EACH BUREAU', 'EVERY 12 MONTHS'].map((w, i) => chip(S, w, 1320, 330 + i * 180, [GOLD, '#fff', CYAN][i], 70)); const ks = [at('free credit report'), at('from each'), at('every twelve')]; return { h, d, ws, ks };
}, (s, lt, t) => { s.h.tick && s.h.tick(t); L5.pop(s.h, lt, 0, { bob: 1 }); L5.pop(s.d, lt, .3, { r: -4 }); s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); });

cut(N('free not a trial', 145.3), 'mint', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = L5.stamp(S.ui, 'FREE', { x: 960, y: 330, size: 200, col: GOLD, rot: -6 }); const n = chip(S, 'NOT A TRIAL', 960, 620, '#fff', 70); const l = chip(S, 'IT’S THE LAW', 960, 790, GREEN, 70); cue(a + .05, 'stamp', .5); return { f, n, l, k1: at('not a trial'), k2: at('its the law') };
}, (s, lt) => { s.f.set(lt, 0); s.n.set(lt, s.k1 - .1); s.l.set(lt, s.k2 - .1); });

cut(N('you can get it straight from', 148.2), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const ts = [400, 960, 1520].map((x, i) => L5.tower(S.sub, { x, y: 900, s: .7, col: ['#3a4fd0', '#0a7a8c', '#7a0f63'][i], label: 'BUREAU' })); const p = L5.phone(S.sub, { x: 960, y: 560, s: .7, w: 300, h: 560, screen: scrReport([['REPORT', 'FREE', GREEN]], { title: 'DOWNLOAD' }) });
  const lk = [400, 1520].map(x => L5.link(S.sub, x, 500, 960, 560, { col: GOLD, bend: -60 })); return { ts, p, lk };
}, (s, lt, t) => { s.ts.forEach((g, i) => { g.tick(t); L5.pop(g, lt, i * .1); }); s.p.tick(t); L5.pop(s.p, lt, .4, { bob: 4 }); s.lk.forEach((l, i) => l.set(t + i, clamp((lt - .6) / .5))); });

cut(N('transunion gives you a free report', 150.5), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const l = logo(S, 'tu', { x: 560, y: 520, w: 640, h: 250, from: 'left' }); const c = cal(S.sub, { x: 1340, y: 560, s: .9, top: 'ONCE A YEAR', big: 'FREE', sub: 'REPORT' }); c.big.setAttribute('font-size', 170); return { l, c };
}, (s, lt) => { s.l.set(lt, 0); L5.pop(s.c, lt, .4, { r: 3 }); });

cut(N('experian has a free web app', 153.4), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const n = nameCard(S, 'EXPERIAN', { x: 520, y: 380, w: 460, h: 200, from: 'left', size: 92 }); const t = chip(S, 'FREE WEB APP: “UP”', 520, 620, GOLD, 56);
  const p = L5.phone(S.sub, { x: 1300, y: 560, s: 1.0, w: 320, h: 600, screen: scrScore(t => 600 + Math.sin(t) * 10, { title: 'REPORT + SCORE', col: '#3a4fd0' }) }); return { n, t, p, k: at('called up') };
}, (s, lt, t) => { s.n.set(lt, 0); s.t.set(lt, s.k - .2); s.p.tick(t); L5.pop(s.p, lt, .3, { bob: 4 }); });

cut(N('there are also free services', 158.3), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 700, y: 560, s: 1.05, w: 320, h: 600, screen: scrScore(t => 560 + Math.sin(t * .8) * 60, { title: 'MY SCORE' }) });
  const ms = ['JAN', 'APR', 'JUL', 'OCT'].map((m, i) => chip(S, m, 1350 + (i % 2) * 240, 380 + Math.floor(i / 2) * 170, ['#fff', GOLD, CYAN, '#ff8fc5'][i], 60)); const t = chip(S, 'A SCORE ALL YEAR ROUND', 1470, 780, '#fff', 46); return { p, ms, t };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 4 }); s.ms.forEach((m, i) => m.set(lt, .4 + i * .3)); s.t.set(lt, 1.8); }, { in: 'whip' });

cut(N('clearscore for example', 162.2), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const l = logo(S, 'cs', { x: 620, y: 360, w: 680, h: 200, from: 'left' }); const t = chip(S, 'SHOWS YOUR EXPERIAN SCORE · FREE', 620, 560, GOLD, 44);
  const p = L5.phone(S.sub, { x: 1400, y: 580, s: .95, w: 320, h: 600, screen: scrScore(640, { title: 'SCORE 0 – 740' }) }); return { l, t, p, k: at('shows your') };
}, (s, lt, t) => { s.l.set(lt, 0); s.t.set(lt, s.k); s.p.tick(t); L5.pop(s.p, lt, .3, { bob: 4 }); });

cut(N('and its registered with', 165.9), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const l = logo(S, 'ncr', { x: 960, y: 470, w: 560, h: 320, from: 'up' }); const t = chip(S, 'REGISTERED WITH THE NCR', 960, 760, GOLD, 56); const t2 = L5.tag(S.ui, 'NCR AUTHORISED (NCRCB028) · CLEARSCORE.COM/ZA', { x: 960, y: 860, size: 30, bg: 'rgba(255,255,255,.85)' }); return { l, t, t2 };
}, (s, lt) => { s.l.set(lt, 0); s.t.set(lt, .4); s.t2.set(lt, .8); });

cut(N('heres how simple it is', 169.6), 'sunset', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cs = [1, 2, 3].map((n, i) => stepCoin(S, n, 560 + i * 400, 540, 130, [GOLD, CYAN, PINK][i])); const t = L5.big(S.ui, '3 STEPS', { x: 960, y: 200, size: 120, color: '#fff' }); return { cs, t };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, .1 + i * .2, { bob: 6, ph: i })); s.t.set(lt, 0); });

cut(N('step one go to', 171.2), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const c = stepCoin(S, 1, 300, 260, 100); const p = L5.phone(S.sub, { x: 1100, y: 560, s: 1.05, w: 340, h: 620, screen: (g, d, w, h) => { sv('rect', { x: 14, y: 20, width: w - 28, height: 64, rx: 32, fill: '#e6e9fb' }, g); L5.txt(g, '🔒 the bureau’s own site', { x: w / 2, y: 62, 'font-size': 24, fill: '#2a1f5a' });
    sv('rect', { x: 30, y: 120, width: w - 60, height: 200, rx: 20, fill: '#3a4fd0' }, g); L5.txt(g, 'FREE REPORT', { x: w / 2, y: 236, 'font-size': 40, fill: '#fff' }); sv('rect', { x: 60, y: 380, width: w - 120, height: 70, rx: 35, fill: GREEN }, g); L5.txt(g, 'REGISTER', { x: w / 2, y: 427, 'font-size': 34, fill: '#fff' }); return null; } });
  const t = chip(S, 'THE BUREAU’S OWN WEBSITE OR APP', 560, 860, GOLD, 46); return { c, p, t };
}, (s, lt, t) => { L5.pop(s.c, lt, 0); s.p.tick(t); L5.pop(s.p, lt, .1, { bob: 4 }); s.t.set(lt, .5); });

cut(N('never click a link', 174.7), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 760, y: 560, s: 1.0, w: 340, h: 620, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#e7ffe9' }, g); sv('rect', { x: 20, y: 140, width: w - 70, height: 170, rx: 24, fill: '#fff' }, g); L5.txt(g, 'Check your score!', { x: 40, y: 200, 'font-size': 28, fill: '#2a1f5a', 'text-anchor': 'start' }); L5.txt(g, 'free-score.link/x7', { x: 40, y: 260, 'font-size': 26, fill: '#3a4fd0', 'text-anchor': 'start', 'text-decoration': 'underline' }); return null; } });
  const st = L5.stamp(S.ui, 'DON’T CLICK', { x: 1380, y: 520, size: 110, col: RED, rot: -8 }); cue(a + .7, 'buzz', .3); return { p, st };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 3, sway: 1 }); s.st.set(lt, .6); }, { in: 'flash' });

cut(N('step two register', 177.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const c = stepCoin(S, 2, 300, 260, 100, CYAN); const id = L5.card(S.sub, { x: 760, y: 600, s: 1.0, col: '#2fb36a', label: 'ID NUMBER' }); const t = chip(S, 'YOUR ID NUMBER', 760, 880, GOLD, 50);
  const p = L5.phone(S.sub, { x: 1440, y: 560, s: .9, w: 320, h: 600, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: 100, fill: '#5a24a8' }, g); L5.txt(g, 'SECURITY CHECK', { x: w / 2, y: 64, 'font-size': 32, fill: '#fff' }); L5.txt(g, 'Which of these is', { x: w / 2, y: 170, 'font-size': 28, fill: '#2a1f5a' }); L5.txt(g, 'one of your accounts?', { x: w / 2, y: 206, 'font-size': 28, fill: '#2a1f5a' });
    const opts = ['A  Store card', 'B  Car loan', 'C  None of these']; const rs = opts.map((o, i) => { const r = sv('rect', { x: 30, y: 250 + i * 90, width: w - 60, height: 70, rx: 16, fill: '#ece8ff' }, g); L5.txt(g, o, { x: 54, y: 296 + i * 90, 'font-size': 28, fill: '#2a1f5a', 'text-anchor': 'start' }); return r; }); return t => rs[0].setAttribute('fill', (t - a) > 3 ? '#9dff6a' : '#ece8ff'); } });
  return { c, id, t, p, k: at('answer') };
}, (s, lt, t) => { L5.pop(s.c, lt, 0); L5.pop(s.id, lt, .15, { r: -4 }); s.t.set(lt, .5); s.p.tick(t); L5.pop(s.p, lt, s.k - .3, { bob: 3 }); });

cut(N('step three download', 183.2), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = stepCoin(S, 3, 300, 260, 100, PINK); const p = L5.phone(S.sub, { x: 820, y: 560, s: 1.0, w: 320, h: 600, screen: (g, d, w, h) => { L5.txt(g, 'DOWNLOADING', { x: w / 2, y: 220, 'font-size': 34, fill: '#2a1f5a' }); sv('rect', { x: 40, y: 270, width: w - 80, height: 40, rx: 20, fill: '#e6e9fb' }, g); const b = sv('rect', { x: 40, y: 270, width: 0, height: 40, rx: 20, fill: GREEN }, g); return t => b.setAttribute('width', (w - 80) * clamp((t - a - .3) / 1.2)); } });
  const d = L5.doc(S.sub, { x: 1450, y: 560, s: .9, title: 'MY REPORT', accentC: '#3a4fd0' }); const t = chip(S, 'ABOUT 5 MINUTES', 1450, 920, GOLD, 56); return { c, p, d, t, k: at('about five') };
}, (s, lt, t) => { L5.pop(s.c, lt, 0); s.p.tick(t); L5.pop(s.p, lt, .1, { bob: 3 }); L5.pop(s.d, lt, 1.6, { r: 4 }); s.t.set(lt, s.k - .1); });

cut(N('in just three months in 2025', 187.8), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const p = docPhoto(S, 'cbm', { x: 560, y: 540, w: 520, h: 740, rot: 2 }); const n = L5.big(S.ui, '', { x: 1380, y: 420, size: 150, color: GOLD, width: 900 }); const t = chip(S, 'REPORTS ASKED FOR', 1380, 600, '#fff', 54); const t2 = L5.tag(S.ui, 'APRIL – JUNE 2025', { x: 1380, y: 700, size: 34, bg: 'rgba(255,255,255,.85)' }); return { p, n, t, t2, k: at('one and a half') };
}, (s, lt) => { s.p.set(lt, 0); s.n.innerHTML = (1.45 * E.outC(clamp((lt - s.k + .5) / 1.2))).toFixed(2) + ' MILLION'; s.n.set(lt, s.k - .5); s.t.set(lt, s.k + .2); s.t2.set(lt, .4); });

cut(N('more than three quarters', 194.2), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const g = L5.grp(S.sub, 760, 560, 1); const R = 280, C2 = 2 * Math.PI * R; sv('circle', { cx: 0, cy: 0, r: R, fill: 'none', stroke: '#06566c', 'stroke-width': 130 }, g); const arc = sv('circle', { cx: 0, cy: 0, r: R, fill: 'none', stroke: GREEN, 'stroke-width': 130, 'stroke-dasharray': `0 ${C2}`, transform: 'rotate(-90)' }, g);
  const n = L5.big(S.ui, '77%', { x: 760, y: 560, size: 170, color: '#fff' }); const t = L5.big(S.ui, 'WERE FREE', { x: 1450, y: 540, size: 150, color: GOLD, width: 800 }); return { g, arc, C2, n, t };
}, (s, lt) => { L5.pop(s.g, lt, 0, { bob: 2 }); s.arc.setAttribute('stroke-dasharray', `${(s.C2 * .7728 * E.outC(clamp((lt - .2) / 1.2))).toFixed(1)} ${s.C2}`); s.n.set(lt, .3); s.t.set(lt, .7); });

cut(N('so kabelo does it', 196.8), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const k = kab(S.sub, { x: 960, y: 990, s: 1.45 }); handPhone(k, S.sub); const t = chip(S, 'KABELO CHECKS', 960, 180, GOLD, 60); return { k, t };
}, (s, lt, t) => { s.k.set(t, { pose: 'phone', expr: 'focus' }); s.t.set(lt, .1); }, { in: 'zoom' });

cut(N('he opens his report', 198.4), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 50 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 960, y: 560, s: 1.3, w: 360, h: 640, screen: scrReport([['BANK ACCOUNT', 'OK', GREEN], ['STORE CARD', 'OK', GREEN], ['CLOTHING', 'OK', GREEN], ['CELLPHONE', 'DEFAULT', RED], ['LOAN', 'OK', GREEN]], { hi: 3 }) }); return { p };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 3 }); });

cut(N('an old cellphone account', 201.0), 'ember', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 760, y: 560, s: .95, rows: [{ name: 'BANK ACCOUNT', st: 'OK', col: GREEN }, { name: 'CELLPHONE', st: 'DEFAULT', col: RED }, { name: 'CLOTHING', st: 'OK', col: GREEN }], mark: '' });
  const st = L5.stamp(S.ui, 'DEFAULT', { x: 1440, y: 480, size: 130, col: RED, rot: -8 }); cue(a + at('default'), 'stamp', .45); return { r, st, k: at('default') };
}, (s, lt) => { L5.pop(s.r, lt, 0, { r: -2 }); s.st.set(lt, s.k - .05); }, { in: 'flash' });

cut(N('but kabelo paid that account off', 204.4), 'ember', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const k = kab(S.sub, { x: 620, y: 990, s: 1.25 }); const d = L5.doc(S.sub, { x: 1340, y: 560, s: .9, title: 'PAID IN FULL', accentC: '#2fb36a' }); const t = chip(S, '2 YEARS AGO', 1340, 920, GOLD, 56); return { k, d, t, kk: at('two years') };
}, (s, lt, t) => { s.k.set(t, { pose: 'shock', poseK: clamp(lt / .4), expr: 'shock' }); L5.pop(s.d, lt, .3, { r: 3 }); s.t.set(lt, s.kk - .1); });

cut(N('the company never updated it', 207.6), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const tw = L5.tower(S.sub, { x: 700, y: 980, s: .9, col: '#7d1830', label: 'PHONE CO.' }); const c = cal(S.sub, { x: 1350, y: 560, s: .8, top: 'LAST UPDATE', big: '?', sub: 'NEVER' }); const st = L5.stamp(S.ui, 'NOT UPDATED', { x: 960, y: 180, size: 90, col: GOLD, rot: -4 }); return { tw, c, st };
}, (s, lt, t) => { s.tw.tick(t); L5.pop(s.tw, lt, 0); L5.pop(s.c, lt, .2, { r: 4, sway: 1.5 }); s.st.set(lt, .7); });

// =====================================================================================================
// CH3: read your whole report (purple)
// =====================================================================================================
cut(N('this is why you read your whole report', 209.7), 'purple', { ground: 'none', cam: { z0: 1.08, z1: 1.0, y0: 40, y1: -40 }, stars: 60 }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 760, y: 560, s: .9, h: 900, rows: [{ name: 'NAME & ID', st: 'CHECK', col: CYAN }, { name: 'ACCOUNTS', st: 'CHECK', col: CYAN }, { name: 'ENQUIRIES', st: 'CHECK', col: CYAN }, { name: 'BAD STUFF', st: 'CHECK', col: CYAN }], mark: '640' });
  const t = L5.big(S.ui, 'THE WHOLE<br>REPORT', { x: 1450, y: 420, size: 130, color: '#fff', width: 700 }); t.style.whiteSpace = 'normal'; t.style.lineHeight = '1'; const t2 = chip(S, 'NOT JUST THE SCORE', 1450, 700, GOLD, 50); return { r, t, t2 };
}, (s, lt) => { L5.pop(s.r, lt, 0, { bob: 2 }); s.t.set(lt, .3); s.t2.set(lt, 1.6); }, { chap: 1, in: 'zoom' });

cut(N('check four things', 213.4), 'purple', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cs = [1, 2, 3, 4].map((n, i) => stepCoin(S, n, 420 + i * 360, 540, 120, [GOLD, CYAN, PINK, ORANGE][i])); const t = L5.big(S.ui, '4 THINGS TO CHECK', { x: 960, y: 220, size: 110, color: '#fff' }); return { cs, t };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, .1 + i * .18, { bob: 6, ph: i })); s.t.set(lt, 0); });

cut(N('one your personal details', 214.9), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const c = stepCoin(S, 1, 250, 240, 90); const id = L5.card(S.sub, { x: 640, y: 600, s: 1.1, col: '#2fb36a', label: 'PERSONAL DETAILS' });
  const ws = [['NAME', 'KABELO M.'], ['ID NUMBER', '•••••• •••• •••'], ['ADDRESS', 'POLOKWANE']].map(([k, v], i) => chip(S, k + ':  ' + v, 1380, 400 + i * 170, '#fff', 52)); const ks = [at('your name'), at('your id'), at('your address')]; return { c, id, ws, ks };
}, (s, lt) => { L5.pop(s.c, lt, 0); L5.pop(s.id, lt, .1, { r: -3 }); s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)); });

cut(N('anything you dont recognise', 220.0), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const w = L5.warn(S.sub, { x: 640, y: 600, s: 1.4, col: GOLD, label: '!' }); const t = chip(S, 'ADDRESS: SOMEWHERE YOU’VE NEVER LIVED', 1260, 420, '#fff', 44); const st = L5.stamp(S.ui, 'FRAUD?', { x: 1260, y: 640, size: 140, col: RED, rot: -6 }); cue(a + at('fraud'), 'thud', .35); return { w, t, st, k: at('fraud') };
}, (s, lt) => { L5.pop(s.w, lt, 0, { bob: 4, sway: 2 }); s.t.set(lt, .2); s.st.set(lt, s.k - .1); }, { in: 'flash' });

cut(N('two your accounts and payment', 222.8), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const c = stepCoin(S, 2, 250, 220, 90, CYAN); const g = L5.grp(S.sub, 0, 0, 1); const cells = []; for (let i = 0; i < 24; i++) { const x = 380 + (i % 12) * 110, y = 470 + Math.floor(i / 12) * 150; sv('rect', { x: x - 44, y: y - 50, width: 88, height: 100, rx: 18, fill: '#06566c' }, g); cells.push(L5.coin(S.sub, { x, y, r: 38, label: '✓', col: i === 15 ? ORANGE : GREEN })); }
  const t = chip(S, 'EVERY MONTH: PAID ON TIME?', 960, 820, GOLD, 54); return { c, cells, t };
}, (s, lt) => { L5.pop(s.c, lt, 0); s.cells.forEach((cc, i) => L5.pop(cc, lt, .2 + i * .09, { bob: 2, ph: i })); s.t.set(lt, 1.0); });

cut(N('this history can stay', 228.2), 'teal', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 480, w: 1300, source: 'National Credit Regulations, reg 17', date: 'GN R1209, 2006', quote: 'Payment Profile … 5 years', hl: ['5 years'] }); const t = chip(S, 'UP TO 5 YEARS', 960, 820, GOLD, 70); return { r, t, k: at('five years') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k] }); s.t.set(lt, s.k); });

cut(N('good payments stay too', 231.6), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const ch = L5.chart(S.sub, [520, 540, 535, 560, 575, 590, 600, 620, 630, 645], { x: 360, y: 840, w: 1200, h: 460, col: GREEN, max: 700, min: 450 }); const t = L5.big(S.ui, 'GOOD PAYMENTS WORK FOR YOU', { x: 960, y: 170, size: 96, color: '#fff' }); return { ch, t };
}, (s, lt) => { s.ch.draw(E.ioC(clamp(lt / 2.4))); s.t.set(lt, .2); });

cut(N('three enquiries', 234.4), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const c = stepCoin(S, 3, 250, 220, 90, PINK); const r = L5.report(S.sub, { x: 1250, y: 560, s: .85, title: 'ENQUIRIES', rows: [{ name: 'BANK · MARCH', st: 'CHECKED', col: '#9c1a72' }, { name: 'STORE · MARCH', st: 'CHECKED', col: '#9c1a72' }], mark: '' });
  const l = lender(S.sub, { x: 560, y: 980, s: 1.1 }); const ln = L5.lens(S.sub, { x: 820, y: 560, r: 100, col: GOLD }); return { c, r, l, ln };
}, (s, lt, t) => { L5.pop(s.c, lt, 0); L5.pop(s.r, lt, .1); s.l.set(t, { pose: 'point', expr: 'focus' }); L5.pop(s.ln, lt, .4, { x: 820 + Math.sin(lt * 2) * 60, bob: 0 }); });

cut(N('lots of applications close together', 240.9), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const k = kab(S.sub, { x: 960, y: 1000, s: 1.15 }); const ds = []; for (let i = 0; i < 8; i++) ds.push(L5.doc(S.sub, { x: 960 + Math.cos(Math.PI * (1.05 + i / 7 * .9)) * 640, y: 560 + Math.sin(Math.PI * (1.05 + i / 7 * .9)) * 330, s: .38, title: 'APPLY', accentC: ['#9c1a72', '#3a4fd0', ORANGE][i % 3] }));
  const st = L5.stamp(S.ui, 'LOOKS DESPERATE', { x: 960, y: 150, size: 90, col: GOLD, rot: -4 }); return { k, ds, st, kd: at('desperate') };
}, (s, lt, t) => { s.k.set(t, { pose: 'shock', expr: 'worried' }); s.ds.forEach((d, i) => L5.pop(d, lt, i * .2, { r: (i % 2 ? 6 : -6), bob: 4, ph: i })); s.st.set(lt, s.kd - .1); });

cut(N('four the bad stuff', 244.8), 'ember', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const c = stepCoin(S, 4, 960, 430, 170, ORANGE); const t = L5.big(S.ui, 'THE BAD STUFF', { x: 960, y: 800, size: 150, color: RED }); cue(a + .1, 'impact', .35); return { c, t };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 4 }); s.t.set(lt, .3); });

cut(N('a listing like default', 246.7), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const p1 = chip(S, '“DEFAULT”', 560, 380, RED, 84), p2 = chip(S, '“SLOW PAYING”', 560, 580, ORANGE, 84); const c = cal(S.sub, { x: 1380, y: 560, s: .85, top: 'STAYS UP TO', big: '1', sub: 'YEAR' }); return { p1, p2, c, k1: at('default'), k2: at('slow paying'), k3: at('up to a year') };
}, (s, lt) => { s.p1.set(lt, s.k1 - .1); s.p2.set(lt, s.k2 - .1); L5.pop(s.c, lt, s.k3 - .5, { r: 3 }); });

cut(N('a court judgment can stay', 251.4), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const gv = L5.gavel(S.sub, { x: 600, y: 600, s: 1.6 }); const c = cal(S.sub, { x: 1380, y: 520, s: .8, top: 'UP TO', big: '5', sub: 'YEARS' }); const t = chip(S, 'UNLESS IT’S RESCINDED', 1380, 900, GOLD, 50); cue(a + .6, 'thud', .45); return { gv, c, t, k: at('rescinded') };
}, (s, lt) => { s.gv.hit(lt, .5); L5.pop(s.gv, lt, 0, { bob: 0 }); L5.pop(s.c, lt, .3, { r: -3 }); s.t.set(lt, s.k - .2); });

cut(N('and if you pay a judgment off', 255.4), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const p = docPhoto(S, 'r144', { x: 720, y: 520, w: 900, h: 640, rot: -1.5 }); const hl = el('div', { class: 'abs' }, S.ui); hl.style.cssText += 'left:450px;top:640px;width:590px;height:95px;background:rgba(255,216,58,.45);border-radius:10px;transform-origin:0 50%;';
  const t = L5.big(S.ui, 'REMOVED<br>WITHIN<br>7 DAYS', { x: 1620, y: 400, size: 100, color: GOLD, width: 480 }); t.style.whiteSpace = 'normal'; t.style.lineHeight = '1'; const t2 = chip(S, 'OF PROOF YOU PAID', 1620, 680, '#fff', 42); return { p, hl, t, t2, k: at('within seven') };
}, (s, lt) => { s.p.set(lt, 0); s.hl.style.transform = `rotate(-1.5deg) scaleX(${E.ioC(clamp((lt - s.k + .3) / .6)).toFixed(3)})`; s.t.set(lt, s.k - .1); s.t2.set(lt, s.k + .6); }, { in: 'zoom' });

cut(N('so what does kabelo do', 261.3), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const k = kab(S.sub, { x: 760, y: 990, s: 1.3 }); const st = L5.stamp(S.ui, 'DISPUTE IT', { x: 1360, y: 420, size: 120, col: GOLD, rot: -6 }); cue(a + at('disputes'), 'stamp', .4); return { k, st, kd: at('disputes') };
}, (s, lt, t) => { s.k.set(t, { pose: lt > s.kd ? 'point' : 'think', expr: lt > s.kd ? 'smile' : 'focus' }); s.st.set(lt, s.kd - .05); });

cut(N('every bureau has a free dispute form', 265.1), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 760, y: 560, s: 1.15, title: 'DISPUTE FORM', accentC: '#0a7a8c' }); const f = L5.stamp(S.ui, 'FREE', { x: 1340, y: 520, size: 160, col: GREEN, rot: -8 }); return { d, f };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -3 }); s.f.set(lt, .9); });

cut(N('he uploads his proof', 267.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 1240, y: 560, s: 1.0, w: 320, h: 600, screen: (g, d, w, h) => { L5.txt(g, 'UPLOAD PROOF', { x: w / 2, y: 200, 'font-size': 36, fill: '#2a1f5a' }); sv('rect', { x: 40, y: 260, width: w - 80, height: 40, rx: 20, fill: '#e6e9fb' }, g); const b = sv('rect', { x: 40, y: 260, width: 0, height: 40, rx: 20, fill: GREEN }, g); return t => b.setAttribute('width', (w - 80) * clamp((t - a - .6) / 1.0)); } });
  const d = L5.doc(S.sub, { x: 500, y: 560, s: .6, title: 'PAID IN FULL', accentC: '#2fb36a' }); return { p, d };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 3 }); const q = E.ioC(clamp((lt - .2) / .9)); L5.T(s.d, lerp(500, 1240, q), 560 - Math.sin(q * Math.PI) * 220, q * 20, .6 * (1 - .6 * q)); s.d.setAttribute('opacity', q < 1 ? 1 : 0); });

cut(N('the bureau has twenty business days', 269.5), 'navy', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const g = L5.grp(S.sub, 0, 0, 1); const cs = []; for (let i = 0; i < 20; i++) { const x = 560 + (i % 5) * 160, y = 300 + Math.floor(i / 5) * 150; sv('rect', { x: x - 60, y: y - 55, width: 120, height: 110, rx: 18, fill: '#16287a' }, g); const c = sv('rect', { x: x - 60, y: y - 55, width: 120, height: 110, rx: 18, fill: L5.fill(S.sub.defs, CYAN) }, g); L5.txt(g, String(i + 1), { x, y: y + 18, 'font-size': 52, fill: '#0a1238' }); cs.push(c); }
  const t = L5.big(S.ui, '20 BUSINESS<br>DAYS', { x: 1560, y: 470, size: 110, color: GOLD, width: 600 }); t.style.whiteSpace = 'normal'; t.style.lineHeight = '1'; return { cs, t };
}, (s, lt) => { s.cs.forEach((c, i) => c.setAttribute('opacity', lt > .2 + i * .12 ? 1 : .15)); s.t.set(lt, .1); });

cut(N('and if that doesnt fix it', 273.2), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const l = logo(S, 'nfo', { x: 960, y: 450, w: 700, h: 320, from: 'up' }); const t = chip(S, 'NATIONAL FINANCIAL OMBUD SCHEME', 960, 740, '#fff', 50); const f = chip(S, 'HELPS FOR FREE', 960, 880, GREEN, 60); return { l, t, f, kl: at('national financial'), kf: at('helps for free') };
}, (s, lt) => { s.l.set(lt, 0); s.t.set(lt, s.kl); s.f.set(lt, s.kf - .1); });

cut(N('a few weeks later', 279.3), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 1240, y: 560, s: .9, rows: [{ name: 'BANK ACCOUNT', st: 'OK', col: GREEN }, { name: 'CELLPHONE', st: 'DEFAULT', col: RED }, { name: 'CLOTHING', st: 'OK', col: GREEN }], mark: '' });
  const k = kab(S.sub, { x: 520, y: 990, s: 1.2 }); const st = L5.stamp(S.ui, 'GONE', { x: 560, y: 300, size: 120, col: GREEN, rot: -8 }); cue(a + at('gone'), 'ding', .5); return { r, k, st, kg: at('gone') };
}, (s, lt, t) => { L5.pop(s.r, lt, 0); const on = lt > s.kg; s.r.rows[1].pill.setAttribute('fill', on ? GREEN : RED); s.r.rows[1].label.textContent = on ? 'PAID UP' : 'DEFAULT'; s.k.set(t, { pose: on ? 'cheer' : 'stand', poseK: clamp((lt - s.kg) / .4), from: 'stand', expr: on ? 'happy' : 'neutral' }); s.st.set(lt, s.kg); });

// =====================================================================================================
// CH4: why it matters, Kabelo's numbers (sunset)
// =====================================================================================================
cut(N('now why does all this matter', 282.9), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const l = lender(S.sub, { x: 1300, y: 860, s: 1.0 }); const dk = desk(S.sub, { x: 1240, y: 980, s: 1.0, col: '#7a2a63' }); const k = kab(S.sub, { x: 600, y: 990, s: 1.15 }); const t = L5.big(S.ui, 'WHY IT MATTERS', { x: 960, y: 170, size: 110, color: '#fff' }); return { dk, l, k, t };
}, (s, lt, t) => { s.l.set(t, { pose: 'present', flip: true, talk: .5 }); s.k.set(t, { pose: 'stand', expr: 'focus' }); s.t.set(lt, .2); }, { chap: 1, in: 'zoom' });

cut(N('because a lender doesnt just say', 285.2), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 960, y: 520, s: .8, title: 'LOAN APPLICATION', accentC: '#7a2a63' }); const y = chip(S, 'YES', 520, 520, GREEN, 140), n = chip(S, 'NO', 1400, 520, RED, 140); const t = chip(S, 'NOT JUST YES OR NO…', 960, 900, '#fff', 56); return { d, y, n, t, ky: at('yes'), kn: at('no') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -3 }); s.y.set(lt, s.ky - .1); s.n.set(lt, s.kn - .1); s.t.set(lt, s.kn + .3); });

cut(N('it also decides your interest rate', 288.1), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 500, r: 230, label: '%', col: GOLD }); const t = L5.big(S.ui, 'YOUR INTEREST RATE', { x: 960, y: 880, size: 110, color: '#fff' }); return { c, t };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 8, sway: 3 }); s.t.set(lt, .2); });

cut(N('the law sets a maximum', 290.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const g = L5.grp(S.sub, 0, 0, 1); sv('rect', { x: 260, y: 300, width: 1400, height: 30, rx: 15, fill: RED }, g); for (let i = 0; i < 7; i++) sv('rect', { x: 340 + i * 200, y: 330, width: 80, height: 0, rx: 14, fill: L5.fill(S.sub.defs, CYAN) }, g);
  const bars = [...g.querySelectorAll('rect')].slice(1); const t = chip(S, 'LEGAL MAXIMUM', 960, 240, RED, 56); return { bars, t };
}, (s, lt) => { s.bars.forEach((b, i) => { const hh = 120 + ((i * 97) % 360) * E.outB(clamp((lt - .2 - i * .08) / .6)); b.setAttribute('y', 900 - hh); b.setAttribute('height', hh); }); s.t.set(lt, .1); });

cut(N('for an unsecured loan', 292.5), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.04 }, stars: 40 }, (S, at, a) => {
  const r = L5.receipt(S.ui, { x: 960, y: 500, w: 1300, source: 'National Credit Regulations, reg 42', date: 'Table A', quote: 'Unsecured credit transactions: RR + 21% per year', hl: ['RR + 21%'] }); const t = chip(S, 'RR = THE REPO RATE', 960, 820, GOLD, 54); return { r, t, k: at('plus 21') };
}, (s, lt) => { s.r.set(lt, 0, { hlAt: [s.k - .2] }); s.t.set(lt, s.k + .4); });

cut(N('with the repo rate at', 296.9), 'purple', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const parts = [['7.25%', '#fff', 420, at('725')], ['+ 21%', '#fff', 900, at('725') + .6], ['= 28.25%', GOLD, 1430, at('2825')]].map(([w, c, x, k]) => ({ e: L5.big(S.ui, w, { x, y: 470, size: 170, color: c, width: 700 }), k }));
  const t = chip(S, 'REPO RATE TODAY', 420, 700, '#fff', 44); const t2 = chip(S, 'A YEAR, MAXIMUM', 1430, 700, GOLD, 44); cue(a + at('2825'), 'ding', .45); return { parts, t, t2, k: at('2825') };
}, (s, lt) => { s.parts.forEach(p => p.e.set(lt, p.k - .1)); s.t.set(lt, .3); s.t2.set(lt, s.k + .3); });

cut(N('below that line each lender', 302.9), 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const g = L5.grp(S.sub, 0, 0, 1); sv('rect', { x: 200, y: 330, width: 1520, height: 22, rx: 11, fill: RED }, g); const t0 = chip(S, '28.25% MAX', 1560, 290, RED, 40);
  const fs = [0, 1, 2].map(i => lender(S.sub, { x: 500 + i * 460, y: 1000, s: .75, seed: 8 + i, shirt: [CYAN, PINK, ORANGE][i], female: i !== 1 })); const rates = ['15%', '22%', '28%'].map((r, i) => chip(S, r, 500 + i * 460, 520, '#fff', 60));
  const t = chip(S, 'EACH LENDER CHOOSES', 960, 160, GOLD, 50); return { t0, fs, rates, t };
}, (s, lt, t) => { s.t0.set(lt, 0); s.fs.forEach((f, i) => f.set(t + i, { pose: 'present', poseK: clamp((lt - .3 - i * .3) / .4) })); s.rates.forEach((r, i) => r.set(lt, .5 + i * .3)); s.t.set(lt, .2); });

cut(N('and your record is how they judge', 307.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 960, y: 560, s: .95, rows: [{ name: 'PAYS ON TIME', st: 'A', col: GREEN }, { name: 'DEBT LEVEL', st: 'B', col: CYAN }], mark: '640' }); const ln = L5.lens(S.sub, { x: 960, y: 540, r: 150, col: GOLD }); return { r, ln };
}, (s, lt) => { L5.pop(s.r, lt, 0); L5.pop(s.ln, lt, .2, { x: 960 + Math.sin(lt * 1.5) * 200, y: 520 + Math.cos(lt * 1.1) * 150, bob: 0 }); });

cut(N('so lets do kabelos numbers', 310.0), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const k = kab(S.sub, { x: 700, y: 990, s: 1.3 }); const c = car(S.sub, { x: 1400, y: 930, s: .8, col: PINK }); const t = chip(S, 'KABELO’S NUMBERS', 960, 170, GOLD, 60); const t2 = L5.tag(S.ui, 'AN ILLUSTRATION', { x: 960, y: 250, size: 30, bg: 'rgba(255,255,255,.85)' }); return { k, c, t, t2 };
}, (s, lt, t) => { s.k.set(t, { pose: 'think', expr: 'focus' }); s.c.tick(t); s.t.set(lt, .1); s.t2.set(lt, .4); });

cut(N('50000 rand paid back', 312.9), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const n = L5.big(S.ui, 'R50 000', { x: 620, y: 470, size: 200, color: GOLD, width: 800 }); const c = cal(S.sub, { x: 1380, y: 560, s: .85, top: 'PAID BACK OVER', big: '60', sub: 'MONTHS' }); return { n, c, k: at('five years') };
}, (s, lt) => { s.n.set(lt, 0); L5.pop(s.c, lt, s.k - .4, { r: 3 }); });

cut(N('interest only before fees', 316.2), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const a1 = chip(S, 'INTEREST ONLY', 960, 420, '#fff', 90); const a2 = chip(S, 'BEFORE FEES', 960, 620, GOLD, 90); return { a1, a2, k: at('before fees') };
}, (s, lt) => { s.a1.set(lt, 0); s.a2.set(lt, s.k - .1); });

cut(N('if a lender sees a risky record', 318.4), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 600, y: 560, s: .85, rows: [{ name: 'CELLPHONE', st: 'DEFAULT', col: RED }, { name: 'STORE CARD', st: 'LATE', col: ORANGE }], mark: '' }); const st = L5.stamp(S.ui, '28.25%', { x: 1360, y: 470, size: 170, col: RED, rot: -6 }); const t = chip(S, 'THE LEGAL MAXIMUM', 1360, 720, '#fff', 50); cue(a + at('2825'), 'stamp', .45); return { r, st, t, k: at('2825') };
}, (s, lt) => { L5.pop(s.r, lt, 0, { r: -2 }); s.st.set(lt, s.k - .1); s.t.set(lt, s.k - .6); }, { in: 'flash' });

cut(N('he pays 1564 rand', 323.5), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 560, s: 1.0, w: 320, h: 600, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: 100, fill: '#c22a2a' }, g); L5.txt(g, 'LOAN PAYMENT', { x: w / 2, y: 64, 'font-size': 34, fill: '#fff' }); L5.txt(g, 'R1 564', { x: w / 2, y: 300, 'font-size': 92, fill: '#1b1533' }); L5.txt(g, 'EVERY MONTH', { x: w / 2, y: 360, 'font-size': 34, fill: '#c22a2a' }); return null; } });
  const n = L5.big(S.ui, 'R1 564', { x: 1360, y: 420, size: 200, color: RED, width: 900 }); const t = chip(S, 'A MONTH', 1360, 600, '#fff', 60); return { p, n, t, k: at('1564') };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 3 }); s.n.set(lt, s.k - .2); s.t.set(lt, s.k + .4); });

cut(N('93860 rand in total', 327.8), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const c = column(S.sub, { x: 760, y: 960, w: 300, hmax: 700, col: RED }); const n = L5.big(S.ui, 'R93 860', { x: 1380, y: 420, size: 190, color: RED, width: 900 }); const t = chip(S, 'IN TOTAL', 1380, 600, '#fff', 60); cue(a + .2, 'coins', .4); return { c, n, t };
}, (s, lt) => { s.c.h(E.outC(clamp(lt / 1.4))); s.n.set(lt, .2); s.t.set(lt, .6); });

cut(N('if a clean record gets him', 331.4), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 600, y: 560, s: .85, rows: [{ name: 'CELLPHONE', st: 'PAID UP', col: GREEN }, { name: 'STORE CARD', st: 'OK', col: GREEN }], mark: '' }); const n = L5.big(S.ui, '15%', { x: 1360, y: 460, size: 230, color: GREEN }); const t = chip(S, 'A CLEAN RECORD', 1360, 700, '#fff', 50); return { r, n, t, k: at('15') };
}, (s, lt) => { L5.pop(s.r, lt, 0, { r: 2 }); s.n.set(lt, s.k - .1); s.t.set(lt, .3); }, { in: 'whip' });

cut(N('he pays 1190 rand', 334.6), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 560, s: 1.0, w: 320, h: 600, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: 100, fill: '#0a6a5a' }, g); L5.txt(g, 'LOAN PAYMENT', { x: w / 2, y: 64, 'font-size': 34, fill: '#fff' }); L5.txt(g, 'R1 190', { x: w / 2, y: 300, 'font-size': 92, fill: '#1b1533' }); L5.txt(g, 'EVERY MONTH', { x: w / 2, y: 360, 'font-size': 34, fill: '#0a6a5a' }); return null; } });
  const n = L5.big(S.ui, 'R1 190', { x: 1360, y: 420, size: 200, color: GREEN, width: 900 }); const t = chip(S, 'A MONTH', 1360, 600, '#fff', 60); return { p, n, t, k: at('1190') };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 3 }); s.n.set(lt, s.k - .2); s.t.set(lt, s.k + .4); });

cut(N('71370 rand in total', 337.8), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const c1 = column(S.sub, { x: 640, y: 960, w: 260, hmax: 700, col: RED }); const c2 = column(S.sub, { x: 1000, y: 960, w: 260, hmax: 700 * 71370 / 93860, col: GREEN });
  const l1 = chip(S, 'R93 860', 640, 190, RED, 50), l2 = chip(S, 'R71 370', 1000, 360, GREEN, 50); const n = L5.big(S.ui, 'IN TOTAL', { x: 1520, y: 520, size: 120, color: '#fff', width: 600 }); return { c1, c2, l1, l2, n };
}, (s, lt) => { s.c1.h(1); s.c2.h(E.outC(clamp(lt / 1.3))); s.l1.set(lt, 0); s.l2.set(lt, 1.0); s.n.set(lt, .3); });

cut(N('thats about 375 rand a month', 341.1), 'night', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 120 }, (S, at, a) => {
  const n = L5.big(S.ui, 'R375', { x: 960, y: 430, size: 300, color: GOLD }); const t = chip(S, 'A MONTH, ON THE SAME LOAN', 960, 700, '#fff', 60); cue(a + at('375'), 'stamp', .5); return { n, t, k: at('375') };
}, (s, lt) => { s.n.set(lt, s.k - .2); s.t.set(lt, s.k + .5); }, { in: 'zoom' });

cut(N('and over five years about 22500', 344.0), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 120 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 600, y: 940, s: 1.4 }); const n = L5.big(S.ui, 'R22 500', { x: 1330, y: 440, size: 220, color: GOLD, width: 900 }); const t = chip(S, 'OVER 5 YEARS', 1330, 640, '#fff', 60); for (let i = 0; i < 5; i++) cue(a + at('22500') + i * .25, 'coin', .3); return { j, n, t, k: at('22500') };
}, (s, lt) => { s.j.level(E.outC(clamp((lt - s.k + .5) / 1.6))); L5.pop(s.j, lt, 0, { bob: 3 }); s.n.set(lt, s.k - .2); s.t.set(lt, .4); });

cut(N('the same loan', 348.1), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const d1 = L5.doc(S.sub, { x: 640, y: 560, s: .9, title: 'R50 000 LOAN', accentC: '#c22a2a' }); const d2 = L5.doc(S.sub, { x: 1280, y: 560, s: .9, title: 'R50 000 LOAN', accentC: '#2fb36a' }); const eq = L5.big(S.ui, '=', { x: 960, y: 540, size: 200, color: GOLD }); return { d1, d2, eq };
}, (s, lt) => { L5.pop(s.d1, lt, 0, { r: -3 }); L5.pop(s.d2, lt, .15, { r: 3 }); s.eq.set(lt, .3); });

cut(N('the same car wash', 349.2), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const c = car(S.sub, { x: 1100, y: 930, s: 1.05, col: '#ffd84a' }); const k = kab(S.sub, { x: 520, y: 990, s: 1.15 }); return { c, k };
}, (s, lt, t) => { s.c.tick(t); L5.pop(s.c, lt, 0, { bob: 2 }); s.k.set(t, { pose: 'present', expr: 'smile' }); });

cut(N('the only difference', 350.7), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r1 = L5.report(S.sub, { x: 600, y: 560, s: .78, rows: [{ name: 'CELLPHONE', st: 'DEFAULT', col: RED }, { name: 'STORE CARD', st: 'LATE', col: ORANGE }], mark: '' }); const r2 = L5.report(S.sub, { x: 1320, y: 560, s: .78, rows: [{ name: 'CELLPHONE', st: 'PAID UP', col: GREEN }, { name: 'STORE CARD', st: 'OK', col: GREEN }], mark: '' });
  const t = L5.big(S.ui, 'THE ONLY DIFFERENCE', { x: 960, y: 140, size: 100, color: '#fff' }); return { r1, r2, t };
}, (s, lt) => { L5.pop(s.r1, lt, 0, { r: -3 }); L5.pop(s.r2, lt, .2, { r: 3 }); s.t.set(lt, .1); });

// =====================================================================================================
// CH5: five habits (mint)
// =====================================================================================================
cut(N('so how do you push your score up', 353.8), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const g = L5.gauge(S.sub, { x: 960, y: 700, r: 420 }); const t = L5.big(S.ui, 'PUSH YOUR SCORE UP', { x: 960, y: 160, size: 110, color: '#fff' }); return { g, t };
}, (s, lt, t) => { s.g.set(lerp(520, 690, E.ioC(clamp(lt / 2)))); s.g.tick(t); L5.pop(s.g, lt, 0); s.t.set(lt, .1); }, { chap: 1, in: 'zoom' });

cut(N('five habits', 356.1), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const cs = [1, 2, 3, 4, 5].map((n, i) => stepCoin(S, n, 360 + i * 300, 560, 110, [GOLD, CYAN, PINK, ORANGE, GREEN][i])); const t = L5.big(S.ui, '5 HABITS', { x: 960, y: 220, size: 130, color: '#fff' }); return { cs, t };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, .05 + i * .12, { bob: 6, ph: i })); s.t.set(lt, 0); });

cut(N('one pay on time every month', 357.4), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const c = stepCoin(S, 1, 250, 220, 90); const cs = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'].map((m, i) => { const g = cal(S.sub, { x: 420 + i * 220, y: 600, s: .42, top: m, big: '✓', sub: 'PAID', col: '#2fb36a' }); return g; }); const t = L5.big(S.ui, 'PAY ON TIME', { x: 1100, y: 230, size: 130, color: '#fff' }); return { c, cs, t };
}, (s, lt) => { L5.pop(s.c, lt, 0); s.cs.forEach((g, i) => L5.pop(g, lt, .2 + i * .15, { bob: 3, ph: i })); s.t.set(lt, 0); });

cut(N('missed payments are the biggest reason', 360.2), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const k = kab(S.sub, { x: 600, y: 990, s: 1.2 }); const c = cal(S.sub, { x: 1350, y: 540, s: .85, top: 'DUE DATE', big: '✕', sub: 'MISSED', col: '#c22a2a' }); const t = chip(S, 'THE BIGGEST REASON RECORDS GO BAD', 960, 150, GOLD, 48); return { k, c, t };
}, (s, lt, t) => { s.k.set(t, { pose: 'sad', expr: 'worried' }); L5.pop(s.c, lt, .2, { r: 3, sway: 1.5 }); s.t.set(lt, .3); });

cut(N('most impaired records', 363.4), 'ember', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const b = bar(S.sub, { x: 260, y: 520, w: 1400, h: 150, max: 36.05 }); b.seg(0, 22.46, RED); b.seg(22.46, 33.96, ORANGE); b.seg(33.96, 36.05, '#ffd23a');
  const l1 = chip(S, '3+ MONTHS BEHIND: 22.5%', 700, 400, RED, 44), l2 = chip(S, 'LISTINGS 11.5%', 1360, 780, ORANGE, 38), l3 = chip(S, 'JUDGMENTS 2.1%', 1560, 400, '#ffd23a', 34);
  const t = L5.big(S.ui, 'THE 36% WITH IMPAIRED RECORDS · NCR, JUNE 2025', { x: 960, y: 960, size: 40, color: '#fff' }); return { b, l1, l2, l3, t, k: at('three months') };
}, (s, lt) => { [0, 1, 2].forEach(i => s.b.grow(i, E.outC(clamp((lt - .2 - i * .4) / .7)))); s.l1.set(lt, s.k - .4); s.l2.set(lt, 1.0); s.l3.set(lt, 1.4); s.t.set(lt, .5); });

cut(N('even if you can only pay the minimum', 368.9), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 620, y: 560, s: 1.05, title: 'STATEMENT', accentC: '#0a6a5a' }); const t1 = chip(S, 'AT LEAST THE MINIMUM', 1340, 420, '#fff', 56); const t2 = chip(S, 'BEFORE THE DUE DATE', 1340, 600, GOLD, 56); return { d, t1, t2, k1: at('minimum'), k2: at('before the due') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -3 }); s.t1.set(lt, s.k1 - .2); s.t2.set(lt, s.k2 - .1); });

cut(N('a debit order on payday', 372.8), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 760, y: 560, s: 1.0, w: 320, h: 600, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: 100, fill: '#0a6a5a' }, g); L5.txt(g, 'DEBIT ORDER', { x: w / 2, y: 64, 'font-size': 34, fill: '#fff' }); L5.txt(g, 'On payday', { x: w / 2, y: 230, 'font-size': 40, fill: '#1b1533' });
    const tr = sv('rect', { x: w / 2 - 80, y: 290, width: 160, height: 80, rx: 40, fill: '#c9cbe8' }, g); const kn = sv('circle', { cx: w / 2 - 40, cy: 330, r: 32, fill: '#fff' }, g); return t => { const q = clamp((t - a - .8) / .3); tr.setAttribute('fill', q > .5 ? GREEN : '#c9cbe8'); kn.setAttribute('cx', w / 2 - 40 + 80 * q); }; } });
  const t = L5.big(S.ui, 'AUTOMATIC', { x: 1400, y: 480, size: 150, color: GOLD, width: 800 }); return { p, t, k: at('automatic') };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 3 }); s.t.set(lt, s.k - .2); });

cut(N('two dont max out your cards', 375.8), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = stepCoin(S, 2, 250, 220, 90, CYAN); const cd = L5.card(S.sub, { x: 960, y: 480, s: 1.2, col: PINK }); const b = bar(S.sub, { x: 460, y: 800, w: 1000, h: 70, max: 100 }); b.seg(0, 100, RED); const st = L5.stamp(S.ui, 'MAXED OUT', { x: 1500, y: 300, size: 80, col: RED, rot: -6 }); return { c, cd, b, st };
}, (s, lt) => { L5.pop(s.c, lt, 0); L5.pop(s.cd, lt, .1, { r: -4 }); s.b.grow(0, E.outC(clamp((lt - .3) / 1.0))); s.st.set(lt, 1.4); });

cut(N('experian suggests using no more', 378.3), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 40 }, (S, at, a) => {
  const n = nameCard(S, 'EXPERIAN', { x: 520, y: 320, w: 420, h: 180, from: 'left', size: 84 }); const b = bar(S.sub, { x: 300, y: 600, w: 1320, h: 110, max: 100 }); b.seg(0, 30, GREEN); b.seg(30, 100, '#45093c');
  const ln = L5.grp(S.sub, 0, 0, 1); sv('rect', { x: 300 + 1320 * .3 - 6, y: 560, width: 12, height: 190, rx: 6, fill: GOLD }, ln); const t = L5.big(S.ui, '30% OR LESS', { x: 1260, y: 330, size: 140, color: GOLD, width: 800 }); const t2 = chip(S, 'OF YOUR LIMIT', 1260, 470, '#fff', 50); return { n, b, ln, t, t2, k: at('30') };
}, (s, lt) => { s.n.set(lt, 0); s.b.grow(0, E.outC(clamp((lt - s.k + .4) / .8))); s.b.grow(1, 1); s.t.set(lt, s.k - .2); s.t2.set(lt, s.k + .3); });

cut(N('on a 10000 rand credit card', 382.2), 'magenta', { ground: 'none', cam: { z0: 1.05, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cd = L5.card(S.sub, { x: 560, y: 480, s: 1.0, col: '#3a4fd0', label: 'LIMIT R10 000' }); const n = L5.big(S.ui, 'R3 000', { x: 1360, y: 430, size: 210, color: GREEN, width: 800 }); const t = chip(S, 'OR LESS', 1360, 620, '#fff', 60);
  const b = bar(S.sub, { x: 260, y: 820, w: 1400, h: 80, max: 10000 }); b.seg(0, 3000, GREEN); b.seg(3000, 10000, '#45093c'); return { cd, n, t, b, k: at('3000') };
}, (s, lt) => { L5.pop(s.cd, lt, 0, { r: -3 }); s.n.set(lt, s.k - .2); s.t.set(lt, s.k + .4); s.b.grow(0, E.outC(clamp((lt - s.k + .3) / .8))); s.b.grow(1, 1); });

cut(N('three dont apply for credit', 386.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = stepCoin(S, 3, 250, 220, 90, PINK); const ts = [0, 1, 2, 3, 4].map(i => L5.shop(S.sub, { x: 320 + i * 320, y: 860, s: .5, sign: ['LOANS', 'STORE', 'BANK', 'CARDS', 'LOANS'][i], col: [ORANGE, PINK, CYAN, '#b48aff', '#ffd84a'][i] }));
  const st = L5.stamp(S.ui, 'NOT EVERYWHERE AT ONCE', { x: 960, y: 300, size: 84, col: GOLD, rot: -4 }); return { c, ts, st };
}, (s, lt, t) => { L5.pop(s.c, lt, 0); s.ts.forEach((g, i) => { g.tick(t); L5.pop(g, lt, .1 + i * .1); }); s.st.set(lt, .9); });

cut(N('every application leaves an enquiry', 389.8), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 960, y: 560, s: .92, title: 'ENQUIRIES', rows: [{ name: 'LOANS · MON', st: 'ENQUIRY', col: '#7a0f63' }, { name: 'STORE · MON', st: 'ENQUIRY', col: '#7a0f63' }, { name: 'BANK · TUE', st: 'ENQUIRY', col: '#7a0f63' }, { name: 'CARDS · WED', st: 'ENQUIRY', col: '#7a0f63' }], mark: '' });
  r.rows.forEach(rw => rw.R.setAttribute('opacity', 0)); return { r };
}, (s, lt) => { L5.pop(s.r, lt, 0); s.r.rows.forEach((rw, i) => rw.R.setAttribute('opacity', lt > .3 + i * .35 ? 1 : 0)); });

cut(N('apply only when youre likely', 392.4), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const cs = ['MAR', 'JUL', 'NOV'].map((m, i) => cal(S.sub, { x: 480 + i * 480, y: 560, s: .62, top: m, big: '1', sub: 'APPLICATION', col: '#0a7a8c' })); const t = L5.big(S.ui, 'SPACE IT OUT', { x: 960, y: 170, size: 120, color: GOLD }); return { cs, t, k: at('space') };
}, (s, lt) => { s.cs.forEach((c, i) => L5.pop(c, lt, .2 + i * .4, { bob: 3, ph: i })); s.t.set(lt, s.k - .2); });

cut(N('four keep your oldest accounts', 396.1), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 30 }, (S, at, a) => {
  const c = stepCoin(S, 4, 250, 220, 90, ORANGE); const b1 = bar(S.sub, { x: 360, y: 420, w: 1300, h: 80, max: 10 }); b1.seg(0, 9, GREEN); const b2 = bar(S.sub, { x: 360, y: 580, w: 1300, h: 80, max: 10 }); b2.seg(4, 9, CYAN); const b3 = bar(S.sub, { x: 360, y: 740, w: 1300, h: 80, max: 10 }); b3.seg(7, 9, '#ffd84a');
  const l = chip(S, 'OLDEST ACCOUNT', 700, 330, GOLD, 44); const t = chip(S, 'IN GOOD STANDING', 1300, 930, '#fff', 50); return { c, bs: [b1, b2, b3], l, t };
}, (s, lt) => { L5.pop(s.c, lt, 0); s.bs.forEach((b, i) => b.grow(0, E.outC(clamp((lt - .2 - i * .3) / .9)))); s.l.set(lt, .4); s.t.set(lt, 1.4); });

cut(N('a long clean history', 399.4), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.06, x0: -80, x1: 80 } }, (S, at, a) => {
  const ch = L5.chart(S.sub, [560, 575, 585, 600, 610, 625, 635, 650, 660, 675], { x: 300, y: 860, w: 1320, h: 480, col: GREEN, max: 700, min: 500 }); const t = L5.big(S.ui, 'COUNTS IN YOUR FAVOUR', { x: 960, y: 170, size: 100, color: '#fff' }); return { ch, t };
}, (s, lt) => { s.ch.draw(E.ioC(clamp(lt / 2.2))); s.t.set(lt, .3); });

cut(N('five deal with the bad stuff', 402.3), 'ember', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const c = stepCoin(S, 5, 250, 220, 90, GREEN); const gv = L5.gavel(S.sub, { x: 640, y: 620, s: 1.6 }); const d = L5.doc(S.sub, { x: 1320, y: 540, s: 1.1, title: 'SETTLED', accentC: '#2fb36a' }); const t = chip(S, 'SETTLE WHAT YOU CAN', 1300, 900, GOLD, 50); return { c, gv, d, t, k: at('settle') };
}, (s, lt) => { L5.pop(s.c, lt, 0); s.gv.hit(lt, .4); L5.pop(s.gv, lt, 0, { bob: 0 }); L5.pop(s.d, lt, s.k - .3, { r: 3 }); s.t.set(lt, s.k); });

cut(N('get proof and make sure', 406.0), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.05 } }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 480, y: 560, s: .6, title: 'PROOF', accentC: '#2fb36a' }); const tw = L5.tower(S.sub, { x: 1400, y: 1000, s: .9, col: '#3a4fd0', label: 'BUREAU' }); const lk = L5.link(S.sub, 600, 560, 1300, 500, { col: GREEN, bend: -120 });
  const t = chip(S, 'MAKE SURE IT’S UPDATED', 960, 170, GOLD, 54); return { d, tw, lk, t };
}, (s, lt, t) => { L5.pop(s.d, lt, 0, { r: -3 }); s.tw.tick(t); L5.pop(s.tw, lt, .1); s.lk.set(t, clamp((lt - .3) / .5)); s.t.set(lt, .5); });

cut(N('how long does it take', 409.4), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const g = L5.grp(S.sub, 960, 520, 1); sv('circle', { cx: 0, cy: 0, r: 260, fill: L5.ballFill(S.sub.defs, '#f4f1ff') }, g); sv('circle', { cx: 0, cy: 0, r: 230, fill: 'none', stroke: '#c9cbe8', 'stroke-width': 10 }, g); const h1 = sv('rect', { x: -8, y: -190, width: 16, height: 190, rx: 8, fill: '#1b1533' }, g); const h2 = sv('rect', { x: -10, y: -130, width: 20, height: 130, rx: 10, fill: GOLD }, g);
  const t = L5.big(S.ui, 'HOW LONG?', { x: 960, y: 900, size: 120, color: '#fff' }); return { g, h1, h2, t };
}, (s, lt) => { L5.pop(s.g, lt, 0, { bob: 3 }); s.h1.setAttribute('transform', `rotate(${lt * 220})`); s.h2.setAttribute('transform', `rotate(${lt * 30})`); s.t.set(lt, .2); });

cut(N('experian says at least six months', 410.9), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.05 }, stars: 60 }, (S, at, a) => {
  const n = nameCard(S, 'EXPERIAN', { x: 520, y: 320, w: 420, h: 180, from: 'left', size: 84 }); const c1 = cal(S.sub, { x: 1150, y: 600, s: .66, top: 'AT LEAST', big: '6', sub: 'MONTHS' }); const c2 = cal(S.sub, { x: 1560, y: 600, s: .66, top: 'TO', big: '12', sub: 'MONTHS' });
  const t = chip(S, 'OF GOOD BEHAVIOUR', 520, 560, GOLD, 50); return { n, c1, c2, t, k1: at('six months'), k2: at('a year') };
}, (s, lt) => { s.n.set(lt, 0); L5.pop(s.c1, lt, s.k1 - .3, { r: -3 }); L5.pop(s.c2, lt, s.k2 - .3, { r: 3 }); s.t.set(lt, s.k2 + .3); });

cut(N('its slow', 415.7), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.06, x0: -60, x1: 60 } }, (S, at, a) => {
  const ch = L5.chart(S.sub, [540, 548, 552, 561, 568, 577, 585, 596, 604, 615, 626, 640], { x: 300, y: 860, w: 1320, h: 460, col: GOLD, max: 660, min: 520 }); const a1 = L5.big(S.ui, 'SLOW.', { x: 700, y: 220, size: 140, color: '#fff', width: 600 }); const a2 = L5.big(S.ui, 'BUT STEADY.', { x: 1280, y: 220, size: 140, color: GOLD, width: 800 }); return { ch, a1, a2, k: at('but its steady') };
}, (s, lt) => { s.ch.draw(E.ioC(clamp(lt / 2.4))); s.a1.set(lt, 0); s.a2.set(lt, s.k - .1); });

cut(N('kabelo sets up a debit order', 418.1), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const k = kab(S.sub, { x: 640, y: 990, s: 1.25 }); handPhone(k, S.sub); const ws = ['RENT', 'PHONE', 'STORE CARD'].map((w, i) => chip(S, '✓ ' + w + ' · PAYDAY', 1360, 380 + i * 170, [GREEN, CYAN, GOLD][i], 50)); return { k, ws };
}, (s, lt, t) => { s.k.set(t, { pose: 'phone', expr: 'smile' }); s.ws.forEach((w, i) => w.set(lt, .4 + i * .5)); });

cut(N('then he keeps paying', 421.9), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const g = L5.gauge(S.sub, { x: 1240, y: 700, r: 340 }); const cs = ['JAN', 'FEB', 'MAR', 'APR', 'MAY'].map((m, i) => cal(S.sub, { x: 500, y: 560, s: .6, top: m, big: '✓', sub: 'PAID', col: '#2fb36a' })); for (let i = 0; i < 4; i++) cue(a + .3 + i * .55, 'paper', .2); return { g, cs };
}, (s, lt, t) => { s.g.set(lerp(560, 680, E.ioC(clamp(lt / 3)))); s.g.tick(t); L5.pop(s.g, lt, 0); s.cs.forEach((c, i) => { const q = clamp((lt - .3 - i * .55) / .3); L5.T(c, 500 - q * 700, 560 - q * 200, -q * 25, .6); c.setAttribute('opacity', i === 4 || q < 1 ? 1 : 0); }); s.cs.slice().reverse().forEach(c => c.parentNode.appendChild(c)); });

// =====================================================================================================
// CH6: two traps (ember)
// =====================================================================================================
cut(N('two traps to watch for', 425.4), 'ember', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const w1 = L5.warn(S.sub, { x: 700, y: 560, s: 1.3, col: GOLD, label: '1' }), w2 = L5.warn(S.sub, { x: 1220, y: 560, s: 1.3, col: GOLD, label: '2' }); const t = L5.big(S.ui, '2 TRAPS', { x: 960, y: 900, size: 140, color: '#fff' }); return { w1, w2, t };
}, (s, lt) => { L5.pop(s.w1, lt, 0, { sway: 2 }); L5.pop(s.w2, lt, .2, { sway: 2, ph: 1 }); s.t.set(lt, .3); }, { chap: 1, in: 'zoom' });

cut(N('trap one companies that promise', 427.3), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 960, y: 920, s: 1.2, sign: 'WE CLEAN RECORDS!', col: '#7d1830', aw: ['#ffd23a', '#ff3d5a'] }); const f = chip(S, 'FEE', 1420, 400, RED, 70); const t = chip(S, 'TRAP 1', 360, 200, GOLD, 56); return { sh, f, t, k: at('fee') };
}, (s, lt, t) => { s.sh.tick(t); L5.pop(s.sh, lt, 0, { bob: 1 }); s.f.set(lt, s.k - .1); s.t.set(lt, 0); });

cut(N('if the information on your record is correct', 432.3), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 640, y: 560, s: .85, rows: [{ name: 'LOAN', st: 'LATE', col: ORANGE }, { name: 'STORE CARD', st: 'OK', col: GREEN }], mark: '' }); const t = L5.big(S.ui, 'CORRECT INFO<br>STAYS', { x: 1380, y: 420, size: 130, color: '#fff', width: 800 }); t.style.whiteSpace = 'normal'; t.style.lineHeight = '1';
  const t2 = chip(S, 'UNTIL ITS TIME IS UP', 1380, 720, GOLD, 50); return { r, t, t2 };
}, (s, lt) => { L5.pop(s.r, lt, 0, { r: -2 }); s.t.set(lt, .4); s.t2.set(lt, 1.6); });

cut(N('and if its wrong you can dispute', 437.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const d = L5.doc(S.sub, { x: 700, y: 560, s: 1.0, title: 'DISPUTE FORM', accentC: '#0a7a8c' }); const t = L5.big(S.ui, 'DO IT YOURSELF', { x: 1360, y: 400, size: 110, color: '#fff', width: 800 }); const f = L5.stamp(S.ui, 'FREE', { x: 1360, y: 620, size: 130, col: GREEN, rot: -8 }); return { d, t, f, k: at('for free') };
}, (s, lt) => { L5.pop(s.d, lt, 0, { r: -3 }); s.t.set(lt, .3); s.f.set(lt, s.k - .1); });

cut(N('trap two someone asking', 441.3), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 700, y: 560, s: 1.05, w: 330, h: 620, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#eef7ee' }, g); sv('rect', { x: 0, y: 0, width: w, height: 100, fill: '#2f6a4a' }, g); L5.txt(g, 'UNKNOWN NUMBER', { x: w / 2, y: 64, 'font-size': 30, fill: '#fff' });
    sv('rect', { x: 20, y: 140, width: w - 60, height: 200, rx: 24, fill: '#fff' }, g); ['Hi! To check your', 'credit, send your ID', 'number and security', 'answers here.'].forEach((l, i) => L5.txt(g, l, { x: 40, y: 190 + i * 40, 'font-size': 27, fill: '#2a1f5a', 'text-anchor': 'start' })); return null; } });
  const t = chip(S, 'TRAP 2', 360, 200, GOLD, 56); const wa = nameCard(S, 'WHATSAPP', { x: 1400, y: 360, w: 440, h: 170, from: 'right', size: 76 }); const ph = chip(S, 'OR A PHONE CALL', 1400, 560, '#fff', 50); return { p, t, wa, ph, kw: at('whatsapp'), kp: at('phone') };
}, (s, lt, t) => { s.p.tick(t); L5.pop(s.p, lt, 0, { bob: 3, sway: 1 }); s.t.set(lt, 0); s.ph.set(lt, s.kp - .1); s.wa.set(lt, s.kw - .2); });

cut(N('never give them', 447.5), 'ember', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const id = L5.card(S.sub, { x: 960, y: 520, s: 1.3, col: '#2fb36a', label: 'ID NUMBER' }); const st = L5.stamp(S.ui, 'NEVER GIVE THEM', { x: 960, y: 520, size: 120, col: RED, rot: -8 }); cue(a + .3, 'stamp', .45); return { id, st };
}, (s, lt) => { L5.pop(s.id, lt, 0, { r: -3 }); s.st.set(lt, .25); }, { in: 'flash' });

cut(N('fraudsters use them to open', 448.9), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const ds = [0, 1, 2].map(i => L5.doc(S.sub, { x: 600 + i * 360, y: 560, s: .62, title: 'NEW ACCOUNT', accentC: ['#7d1830', '#5a24a8', '#c22a2a'][i] })); const t = chip(S, 'IN YOUR NAME', 960, 900, RED, 60); return { ds, t };
}, (s, lt) => { s.ds.forEach((d, i) => L5.pop(d, lt, .1 + i * .3, { r: (i - 1) * 5, bob: 4, ph: i })); s.t.set(lt, 1.0); });

cut(N('which is one more reason', 451.8), 'mint', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const k = kab(S.sub, { x: 700, y: 990, s: 1.25 }); handPhone(k, S.sub); const c = cal(S.sub, { x: 1350, y: 560, s: .85, top: 'EVERY YEAR', big: '✓', sub: 'CHECK REPORT', col: '#2fb36a' }); return { k, c };
}, (s, lt, t) => { s.k.set(t, { pose: 'phone', expr: 'smile' }); L5.pop(s.c, lt, .3, { r: 3 }); });

// =====================================================================================================
// CH7: recap montage (navy)
// =====================================================================================================
cut(N('so heres everything in one minute', 455.2), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const t = L5.big(S.ui, 'IN ONE MINUTE', { x: 960, y: 480, size: 180, color: GOLD }); const tg = chip(S, 'RECAP', 960, 680, '#fff', 56); return { t, tg };
}, (s, lt) => { s.t.set(lt, 0); s.tg.set(lt, .3); }, { chap: 1, in: 'zoom' });

cut(N('your credit record is your money report card', 457.6), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const r = L5.report(S.sub, { x: 720, y: 560, s: .92, title: 'REPORT CARD', rows: [{ name: 'PAYS ON TIME', st: 'A', col: GREEN }, { name: 'HISTORY', st: 'B', col: CYAN }], mark: '640' }); const t = L5.big(S.ui, 'SCORE =<br>THE MARK', { x: 1450, y: 460, size: 130, color: '#fff', width: 700 }); t.style.whiteSpace = 'normal'; t.style.lineHeight = '1'; return { r, t, k: at('your score') };
}, (s, lt) => { L5.pop(s.r, lt, 0, { r: -2 }); s.t.set(lt, s.k - .2); });

cut(N('you get a free report from every bureau', 462.5), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.05 } }, (S, at, a) => {
  const ts = [440, 960, 1480].map((x, i) => L5.tower(S.sub, { x, y: 960, s: .65, col: ['#3a4fd0', '#0a7a8c', '#7a0f63'][i], label: 'FREE' })); const t = chip(S, 'EVERY BUREAU · EVERY YEAR', 960, 170, GOLD, 56); return { ts, t };
}, (s, lt, t) => { s.ts.forEach((g, i) => { g.tick(t); L5.pop(g, lt, i * .12); }); s.t.set(lt, .2); });

cut(N('and some services show your score', 466.1), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const g = L5.gauge(S.sub, { x: 960, y: 700, r: 380 }); const t = chip(S, 'A FREE SCORE ALL YEAR', 960, 170, '#fff', 56); return { g, t };
}, (s, lt, t) => { s.g.set(600 + Math.sin(lt) * 40); s.g.tick(t); L5.pop(s.g, lt, 0); s.t.set(lt, .2); });

cut(N('read the whole report', 469.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const ln = L5.lens(S.sub, { x: 640, y: 540, r: 200, col: GOLD }); const d = L5.doc(S.sub, { x: 1300, y: 560, s: .9, title: 'DISPUTE FORM', accentC: '#0a7a8c' }); const t1 = chip(S, 'READ IT ALL', 640, 880, '#fff', 56); const t2 = chip(S, 'DISPUTE MISTAKES FREE', 1300, 920, GOLD, 50); return { ln, d, t1, t2, k: at('dispute') };
}, (s, lt) => { L5.pop(s.ln, lt, 0, { x: 640 + Math.sin(lt * 2) * 40 }); s.t1.set(lt, .2); L5.pop(s.d, lt, s.k - .4, { r: 3 }); s.t2.set(lt, s.k); });

cut(N('pay on time keep your cards under', 472.7), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const ws = ['PAY ON TIME', 'CARDS UNDER 30%', 'DON’T APPLY EVERYWHERE'].map((w, i) => chip(S, '✓ ' + w, 960, 330 + i * 190, [GREEN, GOLD, CYAN][i], 80)); const ks = [at('pay on time'), at('keep your cards'), at('dont apply')]; return { ws, ks };
}, (s, lt) => s.ws.forEach((w, i) => w.set(lt, s.ks[i] - .1)));

cut(N('and check again every year', 477.8), 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const c = cal(S.sub, { x: 960, y: 560, s: 1.0, top: 'EVERY YEAR', big: '✓', sub: 'CHECK AGAIN', col: '#c2364a' }); return { c };
}, (s, lt) => { L5.pop(s.c, lt, 0, { r: 3, sway: 1 }); });

cut(N('for kabelo thats about 375', 479.8), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const c = car(S.sub, { x: 1250, y: 930, s: 1.0, col: PINK }); const k = kab(S.sub, { x: 600, y: 990, s: 1.2 }); const n = L5.big(S.ui, 'R375 A MONTH', { x: 960, y: 200, size: 130, color: GOLD }); const t = chip(S, 'KEPT FOR HIS CAR WASH', 960, 330, '#fff', 50); cue(a + at('375'), 'coins', .4); return { c, k, n, t, kk: at('375') };
}, (s, lt, t) => { s.c.tick(t); s.k.set(t, { pose: 'cheer', expr: 'happy' }); s.n.set(lt, s.kk - .2); s.t.set(lt, s.kk + .6); });

cut(N('this is general information', 484.8), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 360, r: 150, label: '0' }); const w = L5.big(S.ui, 'GENERAL INFORMATION,<br>NOT FINANCIAL ADVICE', { x: 960, y: 700, size: 90, color: '#fff' }); w.style.whiteSpace = 'normal'; w.style.lineHeight = '1.05'; return { c, w };
}, (s, lt) => { L5.T(s.c, 960, 360 + Math.sin(lt * 2) * 8, 0, 1, Math.cos(lt * 2)); s.w.set(lt, .1); }, { in: 'fade' });

cut(N('if this helped subscribe', 487.7), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 420, r: 170, label: '0' }); const b = L5.big(S.ui, 'SUBSCRIBE TO MONEY FROM ZERO', { x: 960, y: 780, size: 100, color: '#fff' }); cue(a + .3, 'pop', .4); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 420 + Math.sin(lt * 2) * 10, 0, 1, Math.cos(lt * 2.5)); s.b.set(lt, .1); });

cut(N('new shorts every day', 490.3), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 560, s: 1.1, w: 330, h: 600, screen: (g, d, w, h) => { for (let i = 0; i < 3; i++) { sv('rect', { x: 24, y: 40 + i * 185, width: w - 48, height: 165, rx: 22, fill: ['#ffd84a', '#8affea', '#ff8fc5'][i] }, g); L5.txt(g, ['FREE REPORT', 'R375 A MONTH', '30% RULE'][i], { x: w / 2, y: 140 + i * 185, 'font-size': 46, fill: '#1b1533' }); } return null; } });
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
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 45 || (t > N('if this helped', 487.7) && t < N('this is general', 484.8)) || (t > N('so lets do kabelos', 310) && t < N('so how do you push', 353.8))) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
window.META = { music: { style: 'doc', drop: N('lets start from zero', 50), end: END, breaks: [[N('why bother', 132.2), N('why bother', 132.2) + 1.6], [N('now why does all this matter', 282.9), N('now why does all this matter', 282.9) + 1.8]] } };
