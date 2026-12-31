/* LOOK V5 (17 Nov 2026): bright flat 2D in the Kurzgesagt manner, for Money From Zero and Fluxr Explains.
   Rodney, 16 Nov 2026: "we need to adopt that kind of style. I think simple yet so engaging" ... "bright color".
   Adopt the techniques (flat rounded shapes, no outlines, soft gradients, glow, rim light, long soft shadows, grain,
   3-5 parallax layers, a camera that always drifts, secondary motion everywhere). Never copy Kurzgesagt's characters,
   artwork or exact palettes: the palettes below are our own.
   API: C.L5 (see engine/README.md "Look v5"). Everything is a pure function of time. */
'use strict';
(() => {
const C = window.CINE; const { sv, el, grad, clamp, lerp, E, prog, noise1, rnd, W, H } = C;

// ---------------- colour ----------------
const h2r = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const r2h = a => '#' + a.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const A = h2r(a), B = h2r(b); return r2h(A.map((v, i) => lerp(v, B[i], t))); };
const lit = (c, t = .25) => mix(c, '#ffffff', t), dk = (c, t = .25) => mix(c, '#000000', t);

// Our own chapter palettes: deep saturated background stops (top, middle, horizon), three depth tones, a glow and accents.
// Never plain white, cream or pale grey backgrounds.
const PAL = {
  navy:    { sky: ['#0a1238', '#16287a', '#2f56c8'], far: '#1d3591', mid: '#152a74', near: '#0d1b52', glow: '#6fd0ff', a: ['#ff8f3a', '#ffd84a', '#ff5fa2', '#3fe6c8'] },
  purple:  { sky: ['#1a0b3d', '#43198a', '#8a3ad0'], far: '#5a24a8', mid: '#3f1885', near: '#2a0f5c', glow: '#ff9ef0', a: ['#ffb238', '#3fe0ff', '#ff5f8f', '#b8ff5a'] },
  teal:    { sky: ['#03263a', '#05607a', '#0fa3a8'], far: '#0a7a8c', mid: '#06566c', near: '#043a4c', glow: '#8affea', a: ['#ffcf3a', '#ff7a4a', '#ff5fa2', '#ffffff'] },
  magenta: { sky: ['#2a0630', '#7a0f63', '#d6347e'], far: '#9c1a72', mid: '#6e1058', near: '#45093c', glow: '#ffb3d9', a: ['#ffd23a', '#47e3ff', '#ff8a3a', '#9dff6a'] },
  sunset:  { sky: ['#2b0f45', '#a3305e', '#ff8a4a'], far: '#7a2a63', mid: '#55204f', near: '#341538', glow: '#ffd59a', a: ['#ffe14a', '#46d6ff', '#ff4f6a', '#8affc4'] },
  ember:   { sky: ['#1c0612', '#5a0d24', '#c22a2a'], far: '#7d1830', mid: '#561024', near: '#350a18', glow: '#ff9a6a', a: ['#ffd23a', '#ff6a3a', '#ff3d5a', '#ffe9c4'] },
  night:   { sky: ['#050b24', '#0f1f5a', '#26408f'], far: '#18306f', mid: '#10224f', near: '#0a1636', glow: '#a6c8ff', a: ['#ffd84a', '#ff7aa8', '#59f0d0', '#ff9a3a'] },
  mint:    { sky: ['#032a2a', '#0a6a5a', '#23b38a'], far: '#108064', mid: '#0a5e4c', near: '#063f34', glow: '#c8ffe4', a: ['#ffd23a', '#ff7a5a', '#4ad0ff', '#ffffff'] },
};
const ACC = { mfz: '#f7be33', fluxr: '#85ed70' };
const accent = () => ACC[(new URLSearchParams(location.search).get('theme')) || window.THEME || 'mfz'] || ACC.mfz;

// ---------------- paint helpers ----------------
/** rim-lit fill: light from the top-left, so a flat shape looks round */
const fill = (defs, c, { ang = 1, k = .22 } = {}) => grad(defs, [[0, lit(c, k)], [.55, c], [1, dk(c, k)]], ang ? { x1: 0, y1: 0, x2: .8, y2: 1 } : { x1: 0, y1: 0, x2: 0, y2: 1 });
const orbFill = (defs, c, a = 1) => grad(defs, [[0, c, a], [.45, c, a * .45], [1, c, 0]], { radial: true });
const ballFill = (defs, c) => grad(defs, [[0, lit(c, .45)], [.5, c], [1, dk(c, .3)]], { radial: true, cx: .5, cy: .5, r: .6, fx: .32, fy: .28 });
const T = (g, x, y, r = 0, s = 1, sy) => g.setAttribute('transform', `translate(${(+x).toFixed(2)},${(+y).toFixed(2)}) rotate(${(+r).toFixed(2)}) scale(${(+s).toFixed(4)},${(+(sy ?? s)).toFixed(4)})`);
const txt = (p, s, o = {}) => { const e = sv('text', Object.assign({ 'font-family': 'Barlow Condensed', 'font-weight': 800, 'text-anchor': 'middle', fill: '#fff' }, o), p); e.textContent = s; return e; };
/** long soft shadow cast to the lower right from a box (x,y,w,h) standing on y+h */
function longShadow(p, defs, x, y, w, h, { len = 260, col = '#000', a = .28 } = {}) {
  const f = grad(defs, [[0, col, a], [1, col, 0]], { x1: 0, y1: 0, x2: 1, y2: .55 });
  return sv('polygon', { points: `${x + w},${y} ${x + w + len},${y + len * .55} ${x + w + len},${y + h + len * .55} ${x + len * .35},${y + h + len * .2} ${x},${y + h}`, fill: f }, p);
}
const groundShadow = (p, defs, x, y, rx, ry = rx * .16, a = .35) => sv('ellipse', { cx: x, cy: y, rx, ry, fill: orbFill(defs, '#000', a) }, p);

// ---------------- the set: sky, parallax layers, camera, particles ----------------
/**
 * L5.set(ctx, pal, opts) builds a bright 2D world in a shot.
 * opts: cam {x0,y0,z0,x1,y1,z1,r0,r1} (eased over the shot) | ground 'hills'|'city'|'mountains'|'waves'|'none' | stars n |
 *       motes n | orbs n | horizon y (0..1) | seed
 * returns S: { w, sky, far, mid, sub, fg, ui, pal, acc, add(fn), tick(lt,t,k) }
 */
function set(ctx, palName = 'navy', o = {}) {
  const pal = typeof palName === 'string' ? PAL[palName] : palName; const acc = accent(); const r = rnd(o.seed || 7);
  const w = ctx.world(); const S = { w, pal, acc, fns: [], d: ctx.d };
  const L = (d, n, ww = 3000, hh = 1900) => w.layer(d, { name: n, w: ww, h: hh });
  S.sky = L(6, 'sky', 3400, 2200); S.far = L(3.2, 'far'); S.mid = L(1.8, 'mid', 2600, 1700); S.sub = L(1, 'sub', 1920, 1080); S.fg = L(.62, 'fg', 2200, 1400);
  const sky = S.sky, sw = 3400, shh = 2200, hz = o.horizon ?? .62;
  sv('rect', { x: 0, y: 0, width: sw, height: shh, fill: grad(sky.defs, [[0, pal.sky[0]], [.55, pal.sky[1]], [1, pal.sky[2]]]) }, sky.svg);
  // big soft glows (a sun or a city glow behind the subject)
  S.orbs = []; const nOrb = o.orbs ?? 3;
  for (let i = 0; i < nOrb; i++) { const c = sv('circle', { cx: sw * (.3 + .4 * r()), cy: shh * (.35 + .3 * r()), r: 500 + 500 * r(), fill: orbFill(sky.defs, i ? pal.a[i % pal.a.length] : pal.glow, i ? .22 : .5) }, sky.svg); S.orbs.push({ c, ph: r() * 9, r0: +c.getAttribute('r') }); }
  // stars / far dust
  S.stars = []; const nS = o.stars ?? 70; const sf = orbFill(sky.defs, '#ffffff', 1);
  for (let i = 0; i < nS; i++) { const c = sv('circle', { cx: r() * sw, cy: r() * shh * hz * 1.1, r: 2 + r() * 5, fill: sf, opacity: .2 + .5 * r() }, sky.svg); S.stars.push({ c, ph: r() * 20, sp: .6 + r() * 2, o: +c.getAttribute('opacity') }); }
  // ground layers
  const g = o.ground ?? 'hills';
  const hillPath = (wid, base, amp, n, seed) => { const rr = rnd(seed); let d = `M0 ${base}`; for (let i = 0; i <= n; i++) { const x = i / n * wid; const y = base - amp * (.4 + .6 * rr()); d += ` Q${x - wid / n / 2} ${y - amp * .5 * rr()} ${x} ${y}`; } return d + ` L${wid} 3000 L0 3000 Z`; };
  if (g === 'hills' || g === 'mountains') {
    const peaks = g === 'mountains';
    const mkM = (Ly, wid, base, amp, n, seed, col) => { if (peaks) { const rr = rnd(seed); let d = `M0 ${base}`; for (let i = 0; i <= n; i++) { const x = i / n * wid; d += ` L${x - wid / n / 2} ${base - amp * (.5 + .5 * rr())} L${x} ${base - amp * .15 * rr()}`; } d += ` L${wid} 3000 L0 3000 Z`; return sv('path', { d, fill: fill(Ly.defs, col, { ang: 0, k: .18 }) }, Ly.svg); } return sv('path', { d: hillPath(wid, base, amp, n, seed), fill: fill(Ly.defs, col, { ang: 0, k: .18 }) }, Ly.svg); };
    mkM(S.far, 3000, 1900 * hz + 80, 260, 7, 3, pal.far); mkM(S.mid, 2600, 1700 * hz + 160, 170, 5, 5, pal.mid);
  } else if (g === 'city') {
    const city = (Ly, wid, base, n, hmax, col, seed, lights) => { const rr = rnd(seed); let x = 0; const gg = sv('g', {}, Ly.svg); const f = fill(Ly.defs, col, { k: .15 }); S.win = S.win || [];
      while (x < wid) { const bw = 90 + rr() * 160, bh = hmax * (.35 + .65 * rr()); sv('rect', { x, y: base - bh, width: bw, height: bh + 1400, rx: 14, fill: f }, gg);
        if (lights) for (let yy = base - bh + 30; yy < base - 20; yy += 46) for (let xx = x + 18; xx < x + bw - 26; xx += 34) if (rr() < .55) S.win.push({ e: sv('rect', { x: xx, y: yy, width: 16, height: 22, rx: 4, fill: pal.a[1], opacity: .7 }, gg), ph: rr() * 30 });
        x += bw + 10 + rr() * 30; } };
    city(S.far, 3000, 1900 * hz + 120, 0, 520, pal.far, 11, true); city(S.mid, 2600, 1700 * hz + 230, 0, 360, pal.mid, 13, false);
  } else if (g === 'waves') {
    sv('path', { d: hillPath(3000, 1900 * hz + 160, 70, 12, 21), fill: fill(S.far.defs, pal.far, { ang: 0 }) }, S.far.svg); sv('path', { d: hillPath(2600, 1700 * hz + 240, 50, 10, 23), fill: fill(S.mid.defs, pal.mid, { ang: 0 }) }, S.mid.svg);
  }
  if (g !== 'none' && o.floor !== false) sv('rect', { x: -400, y: 1080 * (o.floorY ?? .86), width: 2720, height: 900, fill: grad(S.sub.defs, [[0, pal.near], [1, dk(pal.near, .4)]]) }, S.sub.svg);
  // near motes (foreground, out of focus by size, not by blur filters: cheaper)
  S.motes = []; const nM = o.motes ?? 18; const mf = orbFill(S.fg.defs, pal.glow, .9);
  for (let i = 0; i < nM; i++) { const c = sv('circle', { cx: r() * 2200, cy: r() * 1400, r: 6 + r() * 26, fill: mf, opacity: .12 + .25 * r() }, S.fg.svg); S.motes.push({ c, x: +c.getAttribute('cx'), y: +c.getAttribute('cy'), ph: r() * 50, sp: .4 + r() }); }
  S.ui = C.ui(ctx.root);
  const cam = Object.assign({ x0: 0, y0: 0, z0: 1, x1: 0, y1: 0, z1: 1.06, r0: 0, r1: 0 }, o.cam || {});
  S.add = fn => { S.fns.push(fn); return fn; };
  S.tick = (lt, t, k) => {
    const q = E.ioS(clamp(k)); const ph = (ctx.a || 0) * .7;
    w.camera({ x: lerp(cam.x0, cam.x1, q) + noise1(t * .23 + ph, 3) * 22, y: lerp(cam.y0, cam.y1, q) + noise1(t * .19 + ph, 5) * 12, zoom: lerp(cam.z0, cam.z1, q), rot: lerp(cam.r0, cam.r1, q) + noise1(t * .11 + ph, 7) * .4, focus: 1, dof: 0 });
    S.orbs.forEach(b => b.c.setAttribute('r', (b.r0 * (1 + .06 * Math.sin(t * .8 + b.ph))).toFixed(1)));
    S.stars.forEach(s => s.c.setAttribute('opacity', (s.o * (.55 + .45 * Math.sin(t * s.sp + s.ph))).toFixed(3)));
    if (S.win) S.win.forEach(wd => wd.e.setAttribute('opacity', (Math.sin(t * .7 + wd.ph) > -.85 ? .75 : .15)));
    S.motes.forEach(m => { m.c.setAttribute('cx', (m.x + noise1(t * .15 * m.sp + m.ph, 2) * 80).toFixed(1)); m.c.setAttribute('cy', (m.y - ((t * 22 * m.sp) % 300) + noise1(t * .1 + m.ph, 4) * 40).toFixed(1)); });
    S.fns.forEach(fn => fn(lt, t, k));
  };
  return S;
}
/** a group placed in layer L at x,y (layer coordinates: sub layer = screen coordinates) */
const grp = (L, x = 0, y = 0, s = 1) => { const g = sv('g', {}, L.svg); T(g, x, y, 0, s); g._x = x; g._y = y; g._s = s; return g; };
/** place a group with pop-in at time a (overshoot), plus idle bob afterwards */
function pop(g, lt, a, { x = g._x, y = g._y, s = g._s, dur = .55, bob = 6, ph = 0, r = 0, sway = 0 } = {}) {
  const q = clamp((lt - a) / dur); const k = q <= 0 ? 0 : E.outB(q); const ib = Math.sin((lt + ph) * 2.1) * bob * (q >= 1 ? 1 : q);
  T(g, x, y + ib, r + Math.sin((lt + ph) * 1.3) * sway, s * Math.max(0.0001, k)); g.setAttribute('opacity', q <= 0 ? 0 : 1); return k;
}

// ---------------- characters: simple, friendly, generic (round head, no detailed face, never a real person) ----------------
const SK = ['#8a5a3c', '#6b4429', '#b07a52', '#c99470', '#4e3020', '#e0b08a'];
const POSES = { // [left upper angle, left elbow], [right ...]; angles from straight down, positive = outward/up
  stand: [[10, -8], [10, -8]], wave: [[10, -8], [150, 25]], point: [[10, -8], [85, 5]], pointL: [[85, 5], [10, -8]], shock: [[140, 30], [140, 30]],
  cheer: [[165, 5], [165, 5]], sad: [[4, 0], [4, 0]], think: [[12, -40], [35, -140]], phone: [[12, -30], [30, -125]], shrug: [[60, -95], [60, -95]],
  hold: [[25, -95], [25, -95]], give: [[10, -8], [70, -25]], hips: [[35, -130], [35, -130]], present: [[10, -8], [65, 35]] };
function figure(L, o = {}) {
  const seed = o.seed || 1; const r = rnd(seed * 7 + 3); const defs = L.defs;
  const skin = o.skin || SK[seed % SK.length]; const shirt = o.shirt || '#ff8f3a', pants = o.pants || '#22305e', hairC = o.hairC || '#1a1222';
  const g = grp(L, o.x || 0, o.y || 0, o.s || 1); const shad = groundShadow(g, defs, 0, 0, 95, 18, .4);
  const legs = [-22, 22].map(dx => { const lg = sv('g', {}, g); sv('rect', { x: -15, y: -150, width: 30, height: 150, rx: 15, fill: fill(defs, pants) }, lg); sv('ellipse', { cx: dx < 0 ? -8 : 8, cy: -4, rx: 24, ry: 12, fill: dk(pants, .45) }, lg); return { lg, dx }; });
  const body = sv('g', {}, g);
  const torso = sv('path', { d: o.female ? 'M-56,-150 Q-62,-262 -40,-282 L40,-282 Q62,-262 56,-150 Q60,-120 70,-118 L-70,-118 Q-60,-120 -56,-150Z' : 'M-58,-148 Q-62,-262 -42,-284 L42,-284 Q62,-262 58,-148 Z', fill: fill(defs, shirt) }, body);
  // added 17 Dec 2026 (main20): a second body type (build: 'broad' = wider shoulders, square torso) and work clothes (vest, badge)
  if (o.build === 'broad') torso.setAttribute('d', 'M-72,-146 Q-80,-266 -58,-286 L58,-286 Q80,-266 72,-146 Z');
  if (o.vest) { const vx = o.build === 'broad' ? 70 : 56; sv('path', { d: `M${-vx},-150 L${-vx + 4},-262 Q${-vx + 10},-282 -30,-284 L-14,-200 L-14,-150Z M${vx},-150 L${vx - 4},-262 Q${vx - 10},-282 30,-284 L14,-200 L14,-150Z`, fill: fill(defs, o.vest) }, body);
    [-1, 1].forEach(sg => sv('rect', { x: sg < 0 ? -vx + 4 : 18, y: -196, width: vx - 22, height: 12, rx: 6, fill: '#f4f6ff', opacity: .85 }, body)); }
  if (o.badge) { sv('path', { d: 'M-26,-282 L0,-214 L26,-282', stroke: o.badge, 'stroke-width': 5, fill: 'none' }, body); sv('rect', { x: -20, y: -218, width: 40, height: 52, rx: 8, fill: '#fff' }, body); sv('rect', { x: -14, y: -210, width: 28, height: 12, rx: 4, fill: o.badge }, body); }
  sv('path', { d: 'M-40,-282 Q0,-262 40,-282', stroke: dk(shirt, .25), 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, body);
  const arms = [0, 1].map(i => { const a = sv('path', { fill: 'none', stroke: lit(shirt, .08), 'stroke-width': 30, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, body); const hnd = sv('circle', { r: 17, fill: ballFill(defs, skin) }, body); return { a, hnd, i }; });
  const head = sv('g', {}, body);
  sv('rect', { x: -14, y: -312, width: 28, height: 34, rx: 10, fill: dk(skin, .15) }, head);
  if (o.hair === 'bun' || o.female) sv('circle', { cx: 0, cy: -420, r: 34, fill: hairC }, head);
  sv('circle', { cx: 0, cy: -360, r: 62, fill: ballFill(defs, skin) }, head);
  if (o.hair !== 'bald') sv('path', { d: o.hair === 'bun' || o.female ? 'M-64,-360 Q-66,-428 0,-428 Q66,-428 64,-360 Q50,-396 0,-398 Q-50,-396 -64,-360Z' : 'M-62,-366 Q-60,-424 0,-426 Q60,-424 62,-366 Q40,-392 0,-394 Q-40,-392 -62,-366Z', fill: hairC }, head);
  if (o.elder) sv('path', { d: 'M-64,-360 Q-66,-428 0,-428 Q66,-428 64,-360 Q50,-396 0,-398 Q-50,-396 -64,-360Z', fill: '#d8d4e6' }, head);
  if (o.glasses) { sv('circle', { cx: -22, cy: -362, r: 15, fill: 'none', stroke: '#1a1222', 'stroke-width': 4 }, head); sv('circle', { cx: 22, cy: -362, r: 15, fill: 'none', stroke: '#1a1222', 'stroke-width': 4 }, head); }
  const eyes = [-22, 22].map(dx => sv('ellipse', { cx: dx, cy: -362, rx: 6.5, ry: 8.5, fill: '#1a1222' }, head));
  const mouth = sv('path', { fill: 'none', stroke: '#1a1222', 'stroke-width': 5, 'stroke-linecap': 'round' }, head);
  sv('circle', { cx: -36, cy: -340, r: 9, fill: '#ff6a6a', opacity: .25 }, head); sv('circle', { cx: 36, cy: -340, r: 9, fill: '#ff6a6a', opacity: .25 }, head);
  if (o.cap) sv('path', { d: 'M-62,-372 Q-60,-430 0,-430 Q60,-430 62,-372 Z M40,-378 L100,-372 Q90,-360 40,-366Z', fill: o.cap }, head);
  // rim light on the back edge
  sv('path', { d: 'M48,-400 Q70,-360 50,-318', stroke: lit(skin, .5), 'stroke-width': 5, fill: 'none', opacity: .5, 'stroke-linecap': 'round' }, head);
  let prev = POSES.stand; const held = [null, null];
  const F = { g, o, hold(i, node) { const c = sv('g', {}, body); c.appendChild(node); held[i] = c; },
    set(t, { pose = 'stand', x = g._x, y = g._y, s = g._s, flip = false, walk = null, talk = 0, expr = 'smile', look = 0, poseK = 1, from = null, o: op = 1 } = {}) {
      const P0 = POSES[from || pose] || POSES.stand, P1 = POSES[pose] || POSES.stand; const kk = E.ioC(clamp(poseK));
      const bob = Math.sin(t * 2.2 + seed) * 4; const breathe = 1 + Math.sin(t * 1.7 + seed) * .012;
      let lA = 0, lB = 0, wbob = 0; if (walk !== null) { lA = Math.sin(walk) * 22; lB = -lA; wbob = Math.abs(Math.cos(walk)) * 10; }
      legs[0].lg.setAttribute('transform', `translate(${legs[0].dx},0) rotate(${lA.toFixed(2)},0,-150)`); legs[1].lg.setAttribute('transform', `translate(${legs[1].dx},0) rotate(${lB.toFixed(2)},0,-150)`);
      const slump = pose === 'sad' ? 10 : 0;
      body.setAttribute('transform', `translate(0,${(bob * .5 - wbob + slump).toFixed(2)}) scale(1,${breathe.toFixed(4)})`);
      head.setAttribute('transform', `rotate(${(look * 8 + (pose === 'sad' ? 10 : 0) + Math.sin(t * .9 + seed) * 2).toFixed(2)},0,-300)`);
      arms.forEach(({ a, hnd }, i) => { const sgn = i ? 1 : -1; const pa = lerp(P0[i][0], P1[i][0], kk), pb = lerp(P0[i][1], P1[i][1], kk);
        const wav = pose === 'wave' && i === 1 ? Math.sin(t * 9) * 18 : 0; const sw = walk !== null ? -Math.sin(walk) * 20 * sgn : Math.sin(t * 1.6 + i) * 2;
        const th = (pa + sw) * Math.PI / 180, ph2 = (pa + pb + wav + sw) * Math.PI / 180; const sx = sgn * (o.build === 'broad' ? 58 : 44), sy = -262;
        const ex = sx + sgn * Math.sin(th) * 72, ey = sy + Math.cos(th) * 72, hx = ex + sgn * Math.sin(ph2) * 66, hy = ey + Math.cos(ph2) * 66;
        a.setAttribute('d', `M${sx},${sy} L${ex.toFixed(1)},${ey.toFixed(1)} L${hx.toFixed(1)},${hy.toFixed(1)}`); hnd.setAttribute('cx', hx.toFixed(1)); hnd.setAttribute('cy', hy.toFixed(1));
        if (held[i]) held[i].setAttribute('transform', `translate(${hx.toFixed(1)},${hy.toFixed(1)})`); });
      const bl = ((t + seed * 1.37) % 3.9) < .13 ? .12 : 1; eyes.forEach(e => e.setAttribute('ry', (8.5 * bl).toFixed(2)));
      const ty = talk > 0 ? Math.abs(Math.sin(t * 13)) * 8 * talk : 0;
      mouth.setAttribute('d', expr === 'shock' || expr === 'o' ? `M-9,-330 Q0,${-312 - ty} 9,-330 Q0,-344 -9,-330` : expr === 'sad' || expr === 'worried' ? `M-14,-326 Q0,${-338 - ty} 14,-326` : `M-16,-334 Q0,${-320 + ty} 16,-334`);
      g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(s * (flip ? -1 : 1)).toFixed(4)},${s.toFixed(4)})`); g.setAttribute('opacity', op); } };
  F.set(0, {}); return F;
}

// ---------------- props (flat, rounded, rim-lit; long soft shadows) ----------------
/** phone with a bright readable screen. screen(g, defs, w, h) draws content (screen coords 0..w,0..h) and may return tick(t) */
function phone(L, { x = 960, y = 540, s = 1, w = 300, h = 600, body = '#1b1f3a', screen = null, glow = '#6fd0ff' } = {}) {
  const g = grp(L, x, y, s); const defs = L.defs;
  sv('circle', { cx: 0, cy: 0, r: h * .75, fill: orbFill(defs, glow, .35) }, g);
  sv('rect', { x: -w / 2 - 16, y: -h / 2 - 16, width: w + 32, height: h + 32, rx: 46, fill: fill(defs, body) }, g);
  sv('rect', { x: -w / 2 - 16, y: -h / 2 - 16, width: 10, height: h + 32, rx: 5, fill: lit(body, .35), opacity: .5 }, g);
  const sc = sv('g', {}, g); T(sc, -w / 2, -h / 2); const cp = C.uid('cp'); const cl = sv('clipPath', { id: cp }, defs); sv('rect', { x: 0, y: 0, width: w, height: h, rx: 32 }, cl); sc.setAttribute('clip-path', `url(#${cp})`);
  sv('rect', { x: 0, y: 0, width: w, height: h, fill: grad(defs, [[0, '#f4f7ff'], [1, '#dfe8ff']]) }, sc);
  sv('rect', { x: w * .38, y: 12, width: w * .24, height: 14, rx: 7, fill: '#11142a' }, sc);
  const tick = screen ? screen(sc, defs, w, h) : null; g.tick = t => tick && tick(t); return g;
}
/** generic office tower (company HQ): windows flicker */
function tower(L, { x = 960, y = 900, s = 1, w = 300, h = 640, col = '#3a4fd0', win = '#ffd84a', label = '', crown = true } = {}) {
  const g = grp(L, x, y, s); const defs = L.defs; longShadow(g, defs, -w / 2, -h, w, h, { len: 300 });
  sv('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 18, fill: fill(defs, col) }, g); sv('rect', { x: -w / 2, y: -h, width: 14, height: h, rx: 7, fill: lit(col, .4), opacity: .55 }, g);
  if (crown) sv('rect', { x: -w * .3, y: -h - 60, width: w * .6, height: 64, rx: 14, fill: fill(defs, dk(col, .15)) }, g);
  const wins = []; const rr = rnd(w + h);
  for (let yy = -h + 40; yy < -60; yy += 58) for (let xx = -w / 2 + 30; xx < w / 2 - 40; xx += 52) wins.push({ e: sv('rect', { x: xx, y: yy, width: 30, height: 36, rx: 6, fill: win }, g), ph: rr() * 40 });
  if (label) { sv('rect', { x: -w * .42, y: -h + 8, width: w * .84, height: 0, fill: 'none' }, g); }
  sv('rect', { x: -48, y: -96, width: 96, height: 96, rx: 10, fill: dk(col, .45) }, g);
  g.tick = t => wins.forEach(o => o.e.setAttribute('opacity', Math.sin(t * .5 + o.ph) > -.7 ? .95 : .25)); return g;
}
/** a generic shop with a striped awning (no real logos) */
function shop(L, { x = 960, y = 900, s = 1, w = 520, h = 380, col = '#ff8f3a', aw = ['#ffd84a', '#ff5fa2'], sign = 'STORE', signCol = '#ffffff', lit: lights = true } = {}) {
  const g = grp(L, x, y, s); const defs = L.defs; longShadow(g, defs, -w / 2, -h, w, h, { len: 240 });
  sv('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 16, fill: fill(defs, col) }, g);
  sv('rect', { x: -w / 2 + 20, y: -h + 18, width: w - 40, height: 70, rx: 12, fill: dk(col, .35) }, g); txt(g, sign, { x: 0, y: -h + 72, 'font-size': 52, fill: signCol, 'letter-spacing': 4 });
  const n = 8; for (let i = 0; i < n; i++) sv('path', { d: `M${-w / 2 - 10 + i * (w + 20) / n},${-h + 100} h${(w + 20) / n} v46 q${-(w + 20) / n / 2},26 ${-(w + 20) / n},0Z`, fill: aw[i % 2] }, g);
  const glass = sv('rect', { x: -w / 2 + 34, y: -h + 168, width: w * .52, height: h - 190, rx: 10, fill: grad(defs, [[0, '#bff3ff'], [1, '#6fb6ff']]) }, g);
  sv('rect', { x: w * .14, y: -h + 168, width: w * .26, height: h - 168, rx: 10, fill: dk(col, .4) }, g);
  const shine = sv('rect', { x: -w / 2 + 50, y: -h + 168, width: 30, height: h - 190, fill: '#fff', opacity: .35, transform: 'skewX(-12)' }, g);
  g.tick = t => shine.setAttribute('x', (-w / 2 + 50 + ((t * 60) % (w * .5))).toFixed(1)); return g;
}
/** a coin (rand sign, gold, rim-lit) */
function coin(L, { x = 0, y = 0, s = 1, r = 60, col = '#f7be33', label = 'R', parent = null } = {}) {
  const g = parent ? sv('g', {}, parent) : grp(L, x, y, s); if (parent) T(g, x, y, 0, s); const defs = L.defs;
  sv('circle', { cx: 0, cy: r * .14, r, fill: dk(col, .35) }, g); sv('circle', { cx: 0, cy: 0, r, fill: ballFill(defs, col) }, g); sv('circle', { cx: 0, cy: 0, r: r * .76, fill: 'none', stroke: lit(col, .35), 'stroke-width': r * .07 }, g);
  txt(g, label, { x: 0, y: r * .3, 'font-size': r * .9, fill: dk(col, .45) }); return g;
}
/** a stylised banknote: NOT a real note (no portrait, no real design), just a coloured slip with a value */
function note(L, { x = 0, y = 0, s = 1, w = 260, col = '#2fd27f', val = 'R100', parent = null } = {}) {
  const h = w * .48; const g = parent ? sv('g', {}, parent) : grp(L, x, y, s); if (parent) T(g, x, y, 0, s); const defs = L.defs;
  sv('rect', { x: -w / 2, y: -h / 2 + 8, width: w, height: h, rx: 14, fill: dk(col, .35), opacity: .6 }, g); sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill: fill(defs, col) }, g);
  sv('circle', { cx: w * .22, cy: 0, r: h * .3, fill: lit(col, .3) }, g); txt(g, val, { x: -w * .14, y: h * .16, 'font-size': h * .46, fill: '#fff' }); return g;
}
/** paper document with lines; stamp optional */
function doc(L, { x = 0, y = 0, s = 1, w = 360, h = 460, title = '', col = '#f4f1ff', lines = 7, accentC = '#3a4fd0', parent = null } = {}) {
  const g = parent ? sv('g', {}, parent) : grp(L, x, y, s); if (parent) T(g, x, y, 0, s); const defs = L.defs;
  sv('rect', { x: -w / 2 + 14, y: -h / 2 + 18, width: w, height: h, rx: 16, fill: '#000', opacity: .25 }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 16, fill: grad(defs, [[0, '#ffffff'], [1, col]]) }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: 70, rx: 16, fill: accentC }, g); sv('rect', { x: -w / 2, y: -h / 2 + 50, width: w, height: 20, fill: accentC }, g);
  if (title) txt(g, title, { x: 0, y: -h / 2 + 50, 'font-size': 38, fill: '#fff' });
  const ls = []; for (let i = 0; i < lines; i++) ls.push(sv('rect', { x: -w / 2 + 34, y: -h / 2 + 104 + i * ((h - 140) / lines), width: (w - 68) * (i % 3 === 2 ? .6 : .95), height: 14, rx: 7, fill: '#c9cbe8' }, g));
  g.lines = ls; return g;
}
/** a company node: rounded block-building with a label (for networks of companies) */
function node(L, { x = 0, y = 0, s = 1, col = '#ff5fa2', label = '', w = 210, h = 170, parent = null } = {}) {
  const g = parent ? sv('g', {}, parent) : grp(L, x, y, s); if (parent) T(g, x, y, 0, s); const defs = L.defs;
  sv('ellipse', { cx: 0, cy: h / 2 + 18, rx: w * .62, ry: 22, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 26, fill: fill(defs, col) }, g); sv('rect', { x: -w / 2, y: -h / 2, width: w, height: 16, rx: 8, fill: lit(col, .45), opacity: .6 }, g);
  for (let i = 0; i < 3; i++) sv('rect', { x: -w / 2 + 30 + i * (w - 60) / 3, y: -h / 2 + 40, width: (w - 60) / 3 - 16, height: 40, rx: 8, fill: dk(col, .3) }, g);
  if (label) txt(g, label, { x: 0, y: h / 2 - 22, 'font-size': 40, fill: '#fff' }); return g;
}
/** animated link between two points: a line with travelling dots (money moving) */
function link(L, x1, y1, x2, y2, { col = '#ffd84a', bend = -80, n = 4, width = 8, parent = null } = {}) {
  const g = sv('g', {}, parent || L.svg); const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + bend; const d = `M${x1},${y1} Q${mx},${my} ${x2},${y2}`;
  const path = sv('path', { d, fill: 'none', stroke: col, 'stroke-width': width, 'stroke-linecap': 'round', opacity: .55, 'stroke-dasharray': '2 18' }, g);
  const dots = []; for (let i = 0; i < n; i++) dots.push(sv('circle', { r: width * 1.6, fill: orbFill(L.defs, col, 1) }, g));
  const len = path.getTotalLength();
  g.set = (t, q = 1, sp = .35) => { path.setAttribute('stroke-dashoffset', (-t * 40).toFixed(1)); path.style.opacity = q * .55;
    dots.forEach((dd, i) => { const u = ((t * sp + i / n) % 1) * q; const p = path.getPointAtLength(len * u); dd.setAttribute('cx', p.x); dd.setAttribute('cy', p.y); dd.setAttribute('opacity', q > .05 ? 1 : 0); }); };
  return g;
}
/** line chart that draws on, with glow and a moving head dot. pts are values; returns draw(q) -> head point */
function chart(L, pts, { x = 360, y = 820, w = 1200, h = 520, col = '#3fe6c8', width = 14, max = null, min = 0, area = true, parent = null } = {}) {
  const g = sv('g', {}, parent || L.svg); const defs = L.defs; const m = max ?? Math.max(...pts);
  const P = pts.map((v, i) => [x + i / (pts.length - 1) * w, y - (v - min) / (m - min) * h]);
  const d = P.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  for (let i = 0; i <= 4; i++) sv('rect', { x, y: y - h * i / 4 - 2, width: w, height: 4, rx: 2, fill: '#fff', opacity: .08 }, g);
  const ar = area ? sv('path', { d: d + ` L${x + w} ${y} L${x} ${y} Z`, fill: grad(defs, [[0, col, .38], [1, col, 0]]) }, g) : null;
  const glow = sv('path', { d, fill: 'none', stroke: col, 'stroke-width': width * 3.2, opacity: .18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  const line = sv('path', { d, fill: 'none', stroke: col, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  const head = sv('circle', { r: width * 1.5, fill: '#fff' }, g); const halo = sv('circle', { r: width * 4, fill: orbFill(defs, col, .8) }, g);
  const len = line.getTotalLength(); [line, glow].forEach(p => p.style.strokeDasharray = len);
  const cp = C.uid('cc'); const cl = sv('clipPath', { id: cp }, defs); const cr = sv('rect', { x: x - 20, y: y - h - 200, width: 0, height: h + 400 }, cl); if (ar) ar.setAttribute('clip-path', `url(#${cp})`);
  g.draw = q => { [line, glow].forEach(p => p.style.strokeDashoffset = len * (1 - q)); const p = line.getPointAtLength(len * clamp(q)); head.setAttribute('cx', p.x); head.setAttribute('cy', p.y); halo.setAttribute('cx', p.x); halo.setAttribute('cy', p.y);
    head.setAttribute('opacity', q > .001 ? 1 : 0); halo.setAttribute('opacity', q > .001 ? 1 : 0); cr.setAttribute('width', Math.max(0, p.x - x + 20)); return p; };
  g.P = P; return g;
}
/** a glass jar of coins (savings), fill 0..1 */
function jar(L, { x = 960, y = 800, s = 1, w = 300, h = 380, col = '#f7be33' } = {}) {
  const g = grp(L, x, y, s); const defs = L.defs; groundShadow(g, defs, 0, 0, w * .7);
  const cp = C.uid('jc'); const cl = sv('clipPath', { id: cp }, defs); sv('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 50 }, cl);
  const inner = sv('g', { 'clip-path': `url(#${cp})` }, g); sv('rect', { x: -w / 2, y: -h, width: w, height: h, fill: '#bfe9ff', opacity: .25 }, inner);
  const coins = sv('g', {}, inner); const cs = []; for (let i = 0; i < 26; i++) { const cc = coin(L, { parent: coins, x: -w / 2 + 40 + (i % 5) * (w - 80) / 4 + (Math.floor(i / 5) % 2) * 18, y: -30 - Math.floor(i / 5) * 46, r: 34, col }); cs.push(cc); }
  sv('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 50, fill: 'none', stroke: '#e8f8ff', 'stroke-width': 10, opacity: .7 }, g);
  sv('rect', { x: -w / 2 + 26, y: -h + 40, width: 18, height: h - 90, rx: 9, fill: '#fff', opacity: .45 }, g);
  sv('rect', { x: -w * .42, y: -h - 40, width: w * .84, height: 52, rx: 16, fill: fill(defs, '#ff8f3a') }, g);
  g.level = q => cs.forEach((c, i) => c.setAttribute('opacity', i / cs.length < q ? 1 : 0)); return g;
}
/** a house (Elsie's home) */
function house(L, { x = 960, y = 900, s = 1, w = 420, h = 300, col = '#ff8f3a', roof = '#c2364a', window: wc = '#ffd84a' } = {}) {
  const g = grp(L, x, y, s); const defs = L.defs; longShadow(g, defs, -w / 2, -h, w, h, { len: 200 });
  sv('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 14, fill: fill(defs, col) }, g);
  sv('path', { d: `M${-w / 2 - 40},${-h + 10} L0,${-h - 170} L${w / 2 + 40},${-h + 10}Z`, fill: fill(defs, roof), 'stroke-linejoin': 'round' }, g);
  const wl = sv('rect', { x: -w * .36, y: -h * .72, width: w * .26, height: h * .3, rx: 10, fill: wc }, g); sv('rect', { x: w * .1, y: -h * .62, width: w * .22, height: h * .62, rx: 10, fill: dk(col, .45) }, g);
  sv('circle', { cx: -w * .23, cy: -h * .57, r: w * .3, fill: orbFill(defs, wc, .35) }, g);
  g.tick = t => wl.setAttribute('opacity', (.85 + .15 * Math.sin(t * 3)).toFixed(3)); return g;
}
/** generic "stock exchange / bank" hall with columns (never a real building) */
function hall(L, { x = 960, y = 900, s = 1, w = 640, h = 420, col = '#e9e4ff', roof = '#5a24a8', label = '' } = {}) {
  const g = grp(L, x, y, s); const defs = L.defs; longShadow(g, defs, -w / 2, -h, w, h, { len: 260 });
  sv('rect', { x: -w / 2 - 30, y: -40, width: w + 60, height: 40, rx: 8, fill: fill(defs, dk(col, .1)) }, g);
  for (let i = 0; i < 6; i++) sv('rect', { x: -w / 2 + 20 + i * (w - 40) / 5.6, y: -h + 90, width: 48, height: h - 130, rx: 20, fill: fill(defs, col) }, g);
  sv('path', { d: `M${-w / 2 - 40},${-h + 100} L0,${-h - 60} L${w / 2 + 40},${-h + 100}Z`, fill: fill(defs, roof) }, g);
  if (label) txt(g, label, { x: 0, y: -h + 76, 'font-size': 40, fill: '#fff', 'letter-spacing': 3 }); return g;
}
/** magnifying glass */
function lens(L, { x = 960, y = 540, s = 1, r = 120, col = '#ffd84a' } = {}) {
  const g = grp(L, x, y, s); const defs = L.defs;
  sv('rect', { x: r * .62, y: r * .62, width: r * .32, height: r * 1.2, rx: r * .16, fill: fill(defs, '#ff8f3a'), transform: 'rotate(-45)' }, g);
  sv('circle', { cx: 0, cy: 0, r, fill: '#bff3ff', opacity: .25 }, g); sv('circle', { cx: 0, cy: 0, r, fill: 'none', stroke: col, 'stroke-width': r * .16 }, g);
  sv('path', { d: `M${-r * .55},${-r * .3} A${r * .6},${r * .6} 0 0 1 ${-r * .2},${-r * .62}`, stroke: '#fff', 'stroke-width': r * .08, fill: 'none', 'stroke-linecap': 'round', opacity: .8 }, g); return g;
}
/** warning triangle (sign) */
function warn(L, { x = 960, y = 540, s = 1, col = '#ffd84a', label = '!' } = {}) {
  const g = grp(L, x, y, s); const defs = L.defs; sv('circle', { cx: 0, cy: 0, r: 230, fill: orbFill(defs, col, .45) }, g);
  sv('path', { d: 'M0,-150 Q14,-150 22,-136 L150,96 Q158,114 138,118 L-138,118 Q-158,114 -150,96 L-22,-136 Q-14,-150 0,-150Z', fill: fill(defs, col) }, g);
  txt(g, label, { x: 0, y: 92, 'font-size': 180, fill: '#2a0f2a' }); return g;
}
/** a share certificate / stock card with a price */
function shareCard(L, { x = 960, y = 540, s = 1, w = 520, h = 300, col = '#3a4fd0', name = 'SHARE', price = 'R46' } = {}) {
  const g = grp(L, x, y, s); const defs = L.defs;
  sv('rect', { x: -w / 2 + 16, y: -h / 2 + 22, width: w, height: h, rx: 26, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 26, fill: fill(defs, col) }, g); sv('rect', { x: -w / 2 + 18, y: -h / 2 + 18, width: w - 36, height: h - 36, rx: 18, fill: 'none', stroke: lit(col, .4), 'stroke-width': 4, 'stroke-dasharray': '12 10' }, g);
  txt(g, name, { x: 0, y: -h / 2 + 84, 'font-size': 48, fill: lit(col, .7), 'letter-spacing': 6 }); g.price = txt(g, price, { x: 0, y: h / 2 - 50, 'font-size': 150, fill: '#fff' }); return g;
}
/** a padlock / gavel / globe are drawn inline in scenes where needed. Generic world map of pins: */
function globe(L, { x = 960, y = 540, s = 1, r = 300, sea = '#2f56c8', land = '#3fe6c8' } = {}) {
  const g = grp(L, x, y, s); const defs = L.defs; sv('circle', { cx: 0, cy: 0, r: r * 1.35, fill: orbFill(defs, '#6fd0ff', .35) }, g);
  sv('circle', { cx: 0, cy: 0, r, fill: ballFill(defs, sea) }, g); const cp = C.uid('gc'); const cl = sv('clipPath', { id: cp }, defs); sv('circle', { cx: 0, cy: 0, r }, cl);
  const lands = sv('g', { 'clip-path': `url(#${cp})` }, g); const lg = sv('g', {}, lands);
  const blobs = [[-.5, -.35, .38, .3], [-.35, .25, .22, .4], [.15, -.3, .3, .26], [.22, .2, .2, .36], [.6, -.2, .34, .26], [.7, .4, .16, .12]];
  for (let k = -1; k <= 1; k++) blobs.forEach(([bx, by, rx, ry]) => sv('ellipse', { cx: (bx + k * 2) * r, cy: by * r, rx: rx * r, ry: ry * r, fill: fill(defs, land) }, lg));
  sv('circle', { cx: 0, cy: 0, r, fill: grad(defs, [[0, '#000', 0], [.75, '#000', 0], [1, '#000', .35]], { radial: true }) }, g);
  g.tick = t => T(lg, -((t * 40) % (2 * r)), 0); return g;
}

// ---------------- type (HTML overlays): big bold words only for key numbers and stamp words ----------------
const FONT = "'Barlow Condensed', 'Barlow', sans-serif";
function big(ui, html, { x = 960, y = 540, size = 200, color = '#fff', glow = null, weight = 800, ls = '.01em', width = 1700, align = 'center' } = {}) {
  const e = el('div', { class: 'abs' }, ui, html); const gc = glow || accent();
  e.style.cssText += `left:${x}px;top:${y}px;width:${width}px;margin-left:${-width / 2}px;text-align:${align};font:${weight} ${size}px/1 ${FONT};color:${color};letter-spacing:${ls};white-space:nowrap;text-shadow:0 0 40px ${gc}88, 0 10px 0 rgba(0,0,0,.18), 0 18px 40px rgba(0,0,0,.35);transform-origin:50% 50%;`;
  e.style.marginTop = (-size * .5) + 'px';
  e.set = (lt, a, { dur = .5, out = 1e9, dy = 0 } = {}) => { const q = clamp((lt - a) / dur); const k = q <= 0 ? 0 : E.outB(q); const oq = 1 - clamp((lt - out) / .3);
    e.style.opacity = Math.min(q * 2, oq); e.style.transform = `translateY(${((1 - k) * 60 + dy + Math.sin(lt * 1.8) * 4).toFixed(1)}px) scale(${(.7 + .3 * k).toFixed(4)})`; };
  e.style.opacity = 0; return e;
}
/** small label tag (with a leader dot) */
function tag(ui, text, { x = 960, y = 540, bg = '#ffffff', color = '#1a1230', size = 40, dot = null } = {}) {
  const e = el('div', { class: 'abs' }, ui, text); e.style.cssText += `left:${x}px;top:${y}px;transform-origin:0 50%;padding:12px 24px;border-radius:999px;background:${bg};color:${color};font:800 ${size}px/1 ${FONT};letter-spacing:.04em;white-space:nowrap;box-shadow:0 10px 30px rgba(0,0,0,.3);`;
  e.set = (lt, a, out = 1e9) => { const q = clamp((lt - a) / .4); const k = q <= 0 ? 0 : E.outB(q); const oq = 1 - clamp((lt - out) / .3); e.style.opacity = Math.min(q * 2, oq); e.style.transform = `translate(-50%,-50%) scale(${(.5 + .5 * k).toFixed(3)}) translateY(${(Math.sin(lt * 2 + x) * 3).toFixed(1)}px)`; };
  e.style.opacity = 0; return e;
}
/** stamp word: slams in rotated, with a thick rounded border */
function stamp(ui, text, { x = 960, y = 540, size = 120, col = '#ff3d5a', rot = -8, bg = 'rgba(0,0,0,0)' } = {}) {
  const e = el('div', { class: 'abs' }, ui, text); e.style.cssText += `left:${x}px;top:${y}px;padding:10px 34px;border:12px solid ${col};border-radius:28px;color:${col};background:${bg};font:800 ${size}px/1 ${FONT};letter-spacing:.06em;white-space:nowrap;`;
  e.set = (lt, a) => { const q = clamp((lt - a) / .22); const k = q <= 0 ? 0 : 1 - Math.pow(1 - q, 3); e.style.opacity = q > 0 ? 1 : 0; e.style.transform = `translate(-50%,-50%) rotate(${rot}deg) scale(${(2.2 - 1.2 * k + (q >= 1 ? Math.sin((lt - a) * 2) * .01 : 0)).toFixed(4)})`; };
  e.style.opacity = 0; return e;
}
/** receipt: a framed source card inside the world, key words highlighted by a sweeping marker */
function receipt(ui, { x = 960, y = 540, w = 1180, source = '', date = '', quote = '', hl = [], rot = -1.5, col = '#ffd84a' } = {}) {
  const box = el('div', { class: 'abs' }, ui); box.style.cssText += `left:${x}px;top:${y}px;width:${w}px;padding:44px 56px 50px;border-radius:30px;background:linear-gradient(160deg,#fffdf6,#f1ecff);box-shadow:0 30px 80px rgba(0,0,0,.45), 0 0 0 10px rgba(255,255,255,.12);color:#1b1533;transform-origin:50% 50%;`;
  let q = quote; hl.forEach((h, i) => { q = q.replace(h, `<span class="hl" data-i="${i}" style="background-image:linear-gradient(${col},${col});background-repeat:no-repeat;background-size:0% 92%;background-position:0 60%;padding:0 4px;border-radius:6px">${h}</span>`); });
  box.innerHTML = `<div style="font:800 30px/1.1 'Barlow';letter-spacing:.08em;color:#6a5aa8;text-transform:uppercase">${source}<span style="color:#9a92c0;font-weight:600;letter-spacing:.02em;text-transform:none">${date ? '  ·  ' + date : ''}</span></div><div style="margin-top:22px;font:700 58px/1.22 'Barlow';">“${q}”</div>`;
  const hls = [...box.querySelectorAll('.hl')];
  box.set = (lt, a, { hlAt = [], out = 1e9 } = {}) => { const k = clamp((lt - a) / .5); const kk = E.outB(k); const oq = 1 - clamp((lt - out) / .3); box.style.opacity = Math.min(k * 2, oq);
    box.style.transform = `translate(-50%,-50%) rotate(${(rot + Math.sin(lt * .9) * .4).toFixed(2)}deg) scale(${(.85 + .15 * kk).toFixed(4)}) translateY(${((1 - kk) * 80).toFixed(1)}px)`;
    hls.forEach((h, i) => { const ha = hlAt[i] ?? (a + .6 + i * .5); h.style.backgroundSize = `${(E.ioC(clamp((lt - ha) / .55)) * 100).toFixed(1)}% 92%`; }); };
  box.style.opacity = 0; return box;
}
/** framed photo card inside the 2D world (receipts; never the whole look), with credit line */
function photo(ui, src, { x = 960, y = 520, w = 900, h = 560, credit = '', rot = 2, border = '#ffffff' } = {}) {
  const box = el('div', { class: 'abs' }, ui); box.style.cssText += `left:${x}px;top:${y}px;width:${w}px;height:${h}px;padding:16px;border-radius:26px;background:${border};box-shadow:0 30px 70px rgba(0,0,0,.45);transform-origin:50% 50%;`;
  const im = el('div', { class: 'abs' }, box); im.style.cssText += `left:16px;top:16px;width:${w}px;height:${h}px;border-radius:16px;background:url('${src}') center/cover no-repeat;`;
  if (credit) { const c = el('div', { class: 'abs' }, box, credit); c.style.cssText += `left:28px;top:${h - 32}px;font:600 20px/1 'Barlow';color:#fff;background:rgba(10,10,30,.55);padding:6px 12px;border-radius:8px;white-space:nowrap;`; }
  box.set = (lt, a, { zoom = .06 } = {}) => { const k = clamp((lt - a) / .5); const kk = E.outB(k); box.style.opacity = Math.min(1, k * 2);
    box.style.transform = `translate(-50%,-50%) rotate(${(rot + Math.sin(lt * .7) * .5).toFixed(2)}deg) scale(${(.85 + .15 * kk).toFixed(4)})`; im.style.transform = `scale(${(1 + zoom * clamp(lt / 6)).toFixed(4)})`; };
  box.style.opacity = 0; return box;
}
/** the "general information, not financial advice" corner line */
function disclaimer(ui, text = 'General information, not financial advice') {
  const e = el('div', { class: 'abs' }, ui, text); e.style.cssText += `left:56px;top:1012px;font:700 26px/1 'Barlow';color:rgba(255,255,255,.85);background:rgba(10,8,30,.45);padding:9px 16px;border-radius:10px;white-space:nowrap;`; return e;
}

// ---------------- added 3 Dec 2026 (main14 VBS): real logo cards and props for banking stories ----------------
/** real company logo on a clean card (identify only, never as a sponsor): the file is shown whole with its own margin (object-fit
 *  contain), never recoloured or cropped; the card slides in from `from` ('left'|'right'|'up') and floats; an optional caption line
 *  under the card (e.g. 'IN LIQUIDATION SINCE NOV 2018'). Keep w under ~45% of the frame. */
function logo(ui, src, { x = 960, y = 540, w = 560, h = 300, bg = '#ffffff', caption = '', capCol = '#ffffff', from = 'up', rot = -1.2 } = {}) {
  const box = el('div', { class: 'abs' }, ui); box.style.cssText += `left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:30px;background:${bg};box-shadow:0 28px 70px rgba(0,0,0,.45), 0 0 0 8px rgba(255,255,255,.14);transform-origin:50% 50%;`;
  const im = el('div', { class: 'abs' }, box); im.style.cssText += `left:${w * .07}px;top:${h * .09}px;width:${w * .86}px;height:${h * .82}px;background:url('${src}') center/contain no-repeat;`;
  let cap = null; if (caption) { cap = el('div', { class: 'abs' }, box, caption); cap.style.cssText += `left:0;top:${h + 22}px;width:${w}px;text-align:center;font:800 34px/1 ${FONT};letter-spacing:.06em;color:${capCol};text-shadow:0 4px 18px rgba(0,0,0,.5);white-space:nowrap;`; }
  const dx = from === 'left' ? -700 : from === 'right' ? 700 : 0, dy = from === 'up' ? 120 : 0;
  box.set = (lt, a, { out = 1e9 } = {}) => { const k = clamp((lt - a) / .55); const kk = E.outB(k); const oq = 1 - clamp((lt - out) / .3); box.style.opacity = Math.min(k * 2.5, oq);
    box.style.transform = `translate(-50%,-50%) translate(${((1 - kk) * dx).toFixed(1)}px,${((1 - kk) * dy + Math.sin(lt * 1.4) * 5).toFixed(1)}px) rotate(${(rot + Math.sin(lt * .8) * .6).toFixed(2)}deg) scale(${(.88 + .12 * kk).toFixed(4)})`; };
  box.style.opacity = 0; return box;
}
/** generic bank front (columns, steps, a blank sign panel; never a real brand drawn) */
function bankFront(L, { x = 960, y = 900, s = 1, w = 620, h = 440, col = '#e9e4ff', roof = '#3a4fd0', door = '#2a1f5a', lights = true } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); longShadow(g, defs, -w / 2, -h, w, h, { len: 220, a: .22 });
  sv('rect', { x: -w / 2 - 30, y: -36, width: w + 60, height: 36, rx: 8, fill: fill(defs, dk(col, .12)) }, g); sv('rect', { x: -w / 2 - 14, y: -64, width: w + 28, height: 30, rx: 8, fill: fill(defs, dk(col, .05)) }, g);
  sv('rect', { x: -w / 2, y: -h, width: w, height: h - 64, rx: 10, fill: fill(defs, col) }, g);
  sv('path', { d: `M${-w / 2 - 44},${-h + 6} L0,${-h - 150} L${w / 2 + 44},${-h + 6}Z`, fill: fill(defs, roof) }, g);
  sv('rect', { x: -w * .3, y: -h + 22, width: w * .6, height: 64, rx: 12, fill: dk(col, .35) }, g);
  for (let i = 0; i < 4; i++) { const cx = -w * .36 + i * w * .24; sv('rect', { x: cx - 20, y: -h + 100, width: 40, height: h - 170, rx: 14, fill: fill(defs, lit(col, .1)) }, g); }
  const dr = sv('rect', { x: -60, y: -230, width: 120, height: 166, rx: 60, fill: fill(defs, door) }, g);
  const glow = sv('circle', { cx: 0, cy: -160, r: 120, fill: orbFill(defs, '#ffd84a', .35) }, g);
  g.tick = t => glow.setAttribute('opacity', lights ? (.6 + .4 * Math.sin(t * 1.3)).toFixed(3) : 0); g.door = dr; g.glow = glow; return g;
}
/** round vault door (dial spins) */
function vault(L, { x = 960, y = 540, s = 1, r = 260, col = '#9aa6c8' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); sv('circle', { cx: 18, cy: 26, r: r + 30, fill: '#000', opacity: .28 }, g);
  sv('circle', { cx: 0, cy: 0, r: r + 30, fill: fill(defs, dk(col, .25)) }, g); sv('circle', { cx: 0, cy: 0, r, fill: ballFill(defs, col) }, g);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; sv('circle', { cx: Math.cos(a) * r * .86, cy: Math.sin(a) * r * .86, r: r * .06, fill: lit(col, .3) }, g); }
  const dial = sv('g', {}, g); sv('circle', { cx: 0, cy: 0, r: r * .38, fill: fill(defs, dk(col, .1)) }, dial);
  for (let i = 0; i < 3; i++) sv('rect', { x: -r * .05, y: -r * .62, width: r * .1, height: r * 1.24, rx: r * .05, fill: lit(col, .15), transform: `rotate(${i * 60})` }, dial);
  sv('circle', { cx: 0, cy: 0, r: r * .12, fill: dk(col, .4) }, dial);
  g.tick = (t, spin = 0) => dial.setAttribute('transform', `rotate(${(spin + Math.sin(t * .7) * 6).toFixed(2)})`); g.dial = dial; return g;
}
/** deposit-cover shield with a label (e.g. 'R100 000') */
function shield(L, { x = 960, y = 540, s = 1, col = '#3fe6c8', label = '', fs = 92, tc = '#06303a' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); sv('circle', { cx: 0, cy: 0, r: 330, fill: orbFill(defs, col, .35) }, g);
  const p = 'M0,-230 Q120,-170 200,-180 Q210,60 0,240 Q-210,60 -200,-180 Q-120,-170 0,-230Z';
  sv('path', { d: p, fill: dk(col, .35), transform: 'translate(14,20)' }, g); sv('path', { d: p, fill: fill(defs, col) }, g);
  sv('path', { d: 'M0,-190 Q100,-140 165,-148 Q172,40 0,196', fill: 'none', stroke: lit(col, .45), 'stroke-width': 10, opacity: .6, 'stroke-linecap': 'round' }, g);
  if (label) g.label = txt(g, label, { x: 0, y: fs * .35, 'font-size': fs, fill: tc }); return g;
}
/** an empty chair with a nameplate (how we show a real person: never drawn) */
function chair(L, { x = 960, y = 900, s = 1, col = '#5a3ad0', name = '' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, 220, 30, .35);
  sv('rect', { x: -130, y: -560, width: 260, height: 330, rx: 50, fill: fill(defs, col) }, g); sv('rect', { x: -150, y: -250, width: 300, height: 70, rx: 30, fill: fill(defs, lit(col, .1)) }, g);
  [-110, 110].forEach(dx => sv('rect', { x: dx - 14, y: -190, width: 28, height: 190, rx: 12, fill: dk(col, .35) }, g));
  if (name) { const pl = sv('g', { transform: 'translate(0,-40)' }, g); sv('rect', { x: -230, y: -46, width: 460, height: 92, rx: 16, fill: fill(defs, '#f7be33') }, pl); txt(pl, name, { x: 0, y: 18, 'font-size': 50, fill: '#2a1a05' }); g.plate = pl; }
  return g;
}
/** judge's gavel; g.hit(lt, a) swings it down at a */
function gavel(L, { x = 960, y = 600, s = 1 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const base = sv('rect', { x: -150, y: 40, width: 300, height: 56, rx: 20, fill: fill(defs, '#8a5a34') }, g);
  const arm = sv('g', {}, g); sv('rect', { x: -10, y: -220, width: 30, height: 230, rx: 14, fill: fill(defs, '#c98a4a'), transform: 'rotate(60 0 0)' }, arm);
  sv('rect', { x: -110, y: -60, width: 150, height: 90, rx: 30, fill: fill(defs, '#a86a34'), transform: 'rotate(-30)' }, arm);
  g.hit = (lt, a) => { const q = lt < a ? -25 * clamp((lt - a + .5) / .5) : -25 * (1 - clamp((lt - a) / .12)) + Math.sin((lt - a) * 14) * 4 * Math.exp(-(lt - a) * 4); arm.setAttribute('transform', `rotate(${q.toFixed(2)} 0 60)`); };
  return g;
}
/** a spreadsheet card: grid of cells; cells can flicker (being edited) */
function sheet(L, { x = 960, y = 540, s = 1, cols = 6, rows = 8, cw = 120, ch = 46, col = '#2fb36a' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const W2 = cols * cw, H2 = rows * ch + 60;
  sv('rect', { x: -W2 / 2 + 16, y: -H2 / 2 + 22, width: W2, height: H2, rx: 18, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -W2 / 2, y: -H2 / 2, width: W2, height: H2, rx: 18, fill: '#f6fbf7' }, g); sv('rect', { x: -W2 / 2, y: -H2 / 2, width: W2, height: 60, rx: 18, fill: col }, g); sv('rect', { x: -W2 / 2, y: -H2 / 2 + 40, width: W2, height: 20, fill: col }, g);
  const cells = []; for (let r2 = 0; r2 < rows; r2++) for (let c = 0; c < cols; c++) { const e = sv('rect', { x: -W2 / 2 + c * cw + 6, y: -H2 / 2 + 66 + r2 * ch, width: cw - 12, height: ch - 10, rx: 6, fill: c === 0 ? '#dcefe2' : '#e9f2ec' }, g); cells.push(e); }
  g.cells = cells; g.tick = (t, hot = .0) => cells.forEach((e, i) => { const on = hot > 0 && Math.sin(t * 3 + i * 1.7) > 1 - hot * 2; e.setAttribute('fill', on ? '#ffd84a' : (i % cols === 0 ? '#dcefe2' : '#e9f2ec')); }); return g;
}
/** a frost/ice sheet over a prop: 'frozen' account */
function ice(L, { x = 960, y = 540, w = 500, h = 600, s = 1 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 40, fill: grad(defs, [[0, '#dff6ff', .85], [1, '#8fd8ff', .55]]) }, g);
  for (let i = 0; i < 6; i++) sv('path', { d: `M${-w / 2 + 40 + i * 70},${-h / 2 + 30} l40,90 l-30,60 l50,110`, stroke: '#ffffff', 'stroke-width': 5, fill: 'none', opacity: .7, 'stroke-linecap': 'round' }, g);
  return g;
}
/** a rope barrier line with posts: 'the R100 000 line' */
function rope(L, { x1 = 200, x2 = 1720, y = 760, col = '#f7be33', posts = 5 } = {}) {
  const defs = L.defs; const g = sv('g', {}, L.svg); const ps = [];
  for (let i = 0; i < posts; i++) { const x = lerp(x1, x2, i / (posts - 1)); const p = grp(L, x, y, 1); sv('rect', { x: -14, y: -150, width: 28, height: 150, rx: 12, fill: fill(defs, '#d8dcf0') }, p); sv('circle', { cx: 0, cy: -156, r: 22, fill: ballFill(defs, col) }, p); ps.push(p); }
  const ropes = []; for (let i = 0; i < posts - 1; i++) ropes.push(sv('path', { fill: 'none', stroke: '#ff3d5a', 'stroke-width': 14, 'stroke-linecap': 'round' }, L.svg));
  g.tick = (t, k = 1) => ropes.forEach((r2, i) => { const xa = lerp(x1, x2, i / (posts - 1)), xb = lerp(x1, x2, (i + 1) / (posts - 1)); const xm = lerp(xa, xb, clamp(k * (posts - 1) - i)); const sag = 40 + Math.sin(t * 2 + i) * 6; r2.setAttribute('d', `M${xa},${y - 140} Q${(xa + xm) / 2},${y - 140 + sag} ${xm},${y - 140}`); });
  g.posts = ps; return g;
}


// ---------------- added 6 Dec 2026 (main15 credit score): gauge, credit report card, bank card ----------------
/** score gauge: a half-dial of coloured bands with a needle. bands [[from,to,col],...] over 0..max; g.set(v) moves the needle
 *  (value 0..max) and writes it in g.num; g.tick(t) adds a small needle tremble. */
function gauge(L, { x = 960, y = 640, s = 1, r = 360, max = 740, bands = [[0, 599, '#ff3d5a'], [599, 616, '#ff8a3a'], [616, 634, '#ffd23a'], [634, 658, '#9dff6a'], [658, 740, '#3fe68a']], label = '' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); sv('circle', { cx: 0, cy: 0, r: r * 1.25, fill: orbFill(defs, '#ffffff', .12) }, g);
  const arc = (a0, a1, rr) => { const p = a => [Math.cos(Math.PI * (1 - a)) * rr, -Math.sin(Math.PI * (1 - a)) * rr]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0.toFixed(1)},${y0.toFixed(1)} A${rr},${rr} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}`; };
  sv('path', { d: arc(0, 1, r), fill: 'none', stroke: '#000', 'stroke-opacity': .28, 'stroke-width': r * .26, transform: 'translate(10,16)' }, g);
  bands.forEach(([a, b, c]) => { sv('path', { d: arc(a / max, b / max, r), fill: 'none', stroke: c, 'stroke-width': r * .24 }, g); sv('path', { d: arc(a / max + .002, b / max - .002, r + r * .08), fill: 'none', stroke: lit(c, .45), 'stroke-width': r * .04, opacity: .7 }, g); });
  const nd = sv('g', {}, g); sv('path', { d: `M0,${-r * .05} L${-r * .86},0 L0,${r * .05}Z`, fill: fill(defs, '#f4f1ff') }, nd);
  sv('circle', { cx: 0, cy: 0, r: r * .12, fill: ballFill(defs, '#2a1f5a') }, g); sv('circle', { cx: 0, cy: 0, r: r * .05, fill: '#f7be33' }, g);
  g.num = txt(g, '', { x: 0, y: r * .42, 'font-size': r * .36, fill: '#fff' }); if (label) txt(g, label, { x: 0, y: r * .62, 'font-size': r * .12, fill: lit('#9aa6ff', .3), 'letter-spacing': 4 });
  let cur = 0; g.set = (v, show = true) => { cur = v; nd.setAttribute('transform', `rotate(${(180 * clamp(v / max)).toFixed(2)})`); g.num.textContent = show ? String(Math.round(v)) : ''; };
  g.tick = t => nd.setAttribute('transform', `rotate(${(180 * clamp(cur / max) + Math.sin(t * 9) * .6).toFixed(2)})`); g.set(0); return g;
}
/** a credit report card ("a school report card for money"): header, a name line, account rows with status pills, and a round mark
 *  at the bottom. rows [{name, st, col}]; g.rows[i].pill / .label to restyle a status; g.mark (circle group) and g.markT (text). */
function report(L, { x = 960, y = 540, s = 1, w = 640, h = 820, title = 'CREDIT REPORT', name = 'KABELO M.', rows = [], col = '#3a4fd0', mark = '' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); sv('rect', { x: -w / 2 + 18, y: -h / 2 + 26, width: w, height: h, rx: 30, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 30, fill: grad(defs, [[0, '#ffffff'], [1, '#eae6ff']]) }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: 110, rx: 30, fill: fill(defs, col) }, g); sv('rect', { x: -w / 2, y: -h / 2 + 80, width: w, height: 30, fill: col }, g);
  txt(g, title, { x: 0, y: -h / 2 + 74, 'font-size': 54, fill: '#fff', 'letter-spacing': 4 });
  txt(g, name, { x: -w / 2 + 40, y: -h / 2 + 170, 'font-size': 44, fill: '#2a1f5a', 'text-anchor': 'start' }); sv('rect', { x: -w / 2 + 40, y: -h / 2 + 190, width: w - 80, height: 4, rx: 2, fill: '#cfc8f0' }, g);
  g.rows = rows.map((rw, i) => { const ry = -h / 2 + 250 + i * 96; const R = sv('g', { transform: `translate(0,${ry})` }, g);
    sv('rect', { x: -w / 2 + 30, y: -34, width: w - 60, height: 72, rx: 16, fill: '#f3f1ff' }, R); txt(R, rw.name, { x: -w / 2 + 56, y: 14, 'font-size': 36, fill: '#3a3168', 'text-anchor': 'start', 'font-weight': 700 });
    const pill = sv('rect', { x: w / 2 - 250, y: -24, width: 200, height: 52, rx: 26, fill: rw.col || '#3fe68a' }, R); const label = txt(R, rw.st, { x: w / 2 - 150, y: 14, 'font-size': 32, fill: '#fff' }); return { R, pill, label }; });
  g.mark = grp({ svg: g, defs }, w / 2 - 120, h / 2 - 120, 1); sv('circle', { cx: 0, cy: 0, r: 92, fill: ballFill(defs, '#f7be33') }, g.mark); sv('circle', { cx: 0, cy: 0, r: 76, fill: 'none', stroke: '#fff', 'stroke-width': 5, opacity: .6 }, g.mark);
  g.markT = txt(g.mark, mark, { x: 0, y: 22, 'font-size': 64, fill: '#3a2205' }); txt(g, 'SCORE', { x: w / 2 - 250, y: h / 2 - 108, 'font-size': 34, fill: '#7a6bb0', 'letter-spacing': 4, 'text-anchor': 'end' });
  return g;
}
/** a generic bank/credit card (no real brand): chip, stripes, masked number; g.fillBar for a usage bar under it */
function card(L, { x = 960, y = 540, s = 1, w = 520, h = 320, col = '#ff5fa2', label = 'CREDIT CARD' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); sv('rect', { x: -w / 2 + 14, y: -h / 2 + 22, width: w, height: h, rx: 32, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 32, fill: fill(defs, col, { k: .3 }) }, g); const cid = C.uid('cdc'); const ccl = sv('clipPath', { id: cid }, defs); sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 32 }, ccl); sv('circle', { cx: w * .3, cy: -h * .3, r: h * .55, fill: lit(col, .25), opacity: .35, 'clip-path': `url(#${cid})` }, g);
  sv('rect', { x: -w / 2 + 44, y: -h / 2 + 70, width: 80, height: 60, rx: 12, fill: fill(defs, '#ffd84a') }, g);
  txt(g, '•••• •••• •••• 4821', { x: -w / 2 + 44, y: h * .18, 'font-size': 38, fill: '#fff', 'text-anchor': 'start', 'letter-spacing': 2 });
  txt(g, label, { x: -w / 2 + 44, y: h / 2 - 34, 'font-size': 30, fill: lit(col, .6), 'text-anchor': 'start', 'letter-spacing': 4 }); return g;
}


// ---------------- added 8 Dec 2026 (main16 PEP and Mr Price): clothing-retail props ----------------
/** a flat T-shirt (generic, no brand). g.wear(q) 0..1: the colour fades, the hem frays and two holes open (cost-per-wear shots). */
function tee(L, { x = 960, y = 540, s = 1, col = '#ff5fa2', parent = null, print = '' } = {}) {
  const defs = L.defs; const g = grp(parent ? { svg: parent, defs } : L, x, y, s);
  const P = 'M-70,-210 Q0,-180 70,-210 L210,-150 L170,-40 L120,-70 L120,200 Q0,214 -120,200 L-120,-70 L-170,-40 L-210,-150Z';
  sv('path', { d: P, fill: '#000', opacity: .25, transform: 'translate(14,20)' }, g); const body = sv('path', { d: P, fill: fill(defs, col) }, g);
  const fade = sv('path', { d: P, fill: '#e9e2d6', opacity: 0 }, g);
  sv('path', { d: 'M-70,-210 Q0,-150 70,-210', stroke: dk(col, .3), 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }, g);
  sv('path', { d: 'M-118,-60 L-118,190', stroke: lit(col, .4), 'stroke-width': 10, opacity: .5, 'stroke-linecap': 'round' }, g);
  if (print) txt(g, print, { x: 0, y: 40, 'font-size': 70, fill: lit(col, .55) });
  const fray = []; for (let i = 0; i < 9; i++) fray.push(sv('path', { d: `M${-110 + i * 27},198 l6,${18 + (i % 3) * 8}`, stroke: dk(col, .2), 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 }, g));
  const holes = [[-50, 60, 16], [60, 130, 12]].map(([hx, hy, r]) => sv('ellipse', { cx: hx, cy: hy, rx: r, ry: r * .7, fill: '#1b1533', opacity: 0 }, g));
  g.wear = q => { fade.setAttribute('opacity', (q * .55).toFixed(3)); fray.forEach((f, i) => f.setAttribute('opacity', clamp(q * 2 - i * .08).toFixed(2))); holes.forEach((h, i) => h.setAttribute('opacity', clamp((q - .45 - i * .2) * 3).toFixed(2))); };
  g.body = body; return g;
}
/** a swinging price tag on a string; g.tick(t) swings it; g.label is the text */
function priceTag(L, { x = 960, y = 300, s = 1, text = 'R60', col = '#ffd84a', tc = '#2a1a05', len = 90 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const sw = sv('g', {}, g);
  sv('path', { d: `M0,0 L0,${len}`, stroke: '#f4f1ff', 'stroke-width': 4 }, sw);
  const T = sv('g', { transform: `translate(0,${len})` }, sw); sv('path', { d: 'M-90,30 L-40,-20 L130,-20 Q150,-20 150,0 L150,120 Q150,140 130,140 L-40,140 L-90,90Z', fill: '#000', opacity: .25, transform: 'translate(10,14)' }, T);
  sv('path', { d: 'M-90,30 L-40,-20 L130,-20 Q150,-20 150,0 L150,120 Q150,140 130,140 L-40,140 L-90,90Z', fill: fill(defs, col) }, T); sv('circle', { cx: -50, cy: 60, r: 12, fill: '#1b1533' }, T);
  const fs = text.length <= 4 ? 76 : Math.max(34, Math.round(76 * 4.3 / text.length)); g.label = txt(T, text, { x: 50, y: 60 + fs * .37, 'font-size': fs, fill: tc });
  g.tick = t => sw.setAttribute('transform', `rotate(${(Math.sin(t * 1.6) * 7).toFixed(2)})`); return g;
}
/** a clothes rail: a bar on two posts with hangers and tees that sway; cols = tee colours; g.tees for wear()/labels */
function rack(L, { x = 960, y = 900, s = 1, w = 1100, cols = ['#ff5fa2', '#47e3ff', '#ffd84a', '#3fe68a', '#ff8f3a', '#b48aff'], h = 640 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, w * .55, 30, .35);
  [-w / 2, w / 2].forEach(px => sv('rect', { x: px - 14, y: -h, width: 28, height: h, rx: 12, fill: fill(defs, '#c9cbe8') }, g));
  sv('rect', { x: -w / 2 - 30, y: -h - 10, width: w + 60, height: 22, rx: 11, fill: fill(defs, '#e8eaff') }, g);
  const n = cols.length, items = [];
  for (let i = 0; i < n; i++) { const hx = -w / 2 + 90 + i * (w - 180) / Math.max(1, n - 1); const hg = sv('g', {}, g);
    sv('path', { d: `M${hx},${-h} q-14,-26 0,-34 q14,-6 14,10`, stroke: '#f4f1ff', 'stroke-width': 6, fill: 'none' }, hg);
    sv('path', { d: `M${hx - 80},${-h + 40} L${hx},${-h} L${hx + 80},${-h + 40}`, stroke: '#f4f1ff', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, hg);
    const tt = tee({ svg: hg, defs }, { x: hx, y: -h + 250, s: .55, col: cols[i], parent: hg }); items.push({ hg, hx, tt }); }
  g.tees = items.map(o => o.tt);
  g.tick = t => items.forEach((o, i) => o.hg.setAttribute('transform', `rotate(${(Math.sin(t * 1.3 + i * .9) * 2.4).toFixed(2)} ${o.hx} ${-h})`)); return g;
}
/** a generic delivery truck (no brand): wheels spin, body bobs; g.tick(t, speed) */
function truck(L, { x = 960, y = 900, s = 1, col = '#ff8f3a', box = '#f4f1ff', label = '' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, 420, 30, .4); const bd = sv('g', {}, g);
  sv('rect', { x: -400, y: -360, width: 560, height: 290, rx: 22, fill: fill(defs, box) }, bd); sv('rect', { x: -400, y: -360, width: 16, height: 290, rx: 8, fill: '#fff', opacity: .6 }, bd);
  if (label) txt(bd, label, { x: -120, y: -190, 'font-size': 64, fill: dk(col, .2), 'letter-spacing': 4 });
  sv('path', { d: 'M170,-300 L300,-300 Q330,-300 345,-270 L400,-170 Q410,-150 410,-120 L410,-70 L170,-70Z', fill: fill(defs, col) }, bd);
  sv('path', { d: 'M200,-280 L295,-280 Q310,-280 320,-262 L360,-190 L200,-190Z', fill: '#bfe9ff', opacity: .9 }, bd);
  const wh = [-280, -150, 300].map(wx => { const w2 = sv('g', { transform: `translate(${wx},-60)` }, g); sv('circle', { cx: 0, cy: 0, r: 62, fill: '#1b1533' }, w2); sv('circle', { cx: 0, cy: 0, r: 30, fill: '#c9cbe8' }, w2); sv('rect', { x: -6, y: -28, width: 12, height: 56, rx: 6, fill: '#8a8fb8' }, w2); return w2; });
  g.tick = (t, sp = 1) => { wh.forEach((w2, i) => w2.setAttribute('transform', `translate(${[-280, -150, 300][i]},-60) rotate(${(t * 360 * sp) % 360})`)); bd.setAttribute('transform', `translate(0,${(Math.sin(t * 14) * 2 * sp).toFixed(2)})`); }; return g;
}
/** a container ship on waves (generic): bobs and rolls; containers in the theme colours */
function ship(L, { x = 960, y = 760, s = 1, hull = '#2a3a8a', cols = ['#ff5fa2', '#ffd84a', '#47e3ff', '#ff8f3a', '#3fe68a'], sea = true } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const b = sv('g', {}, g);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) sv('rect', { x: -420 + c * 96 + (r % 2) * 10, y: -150 - r * 64, width: 88, height: 58, rx: 6, fill: fill(defs, cols[(r * 3 + c) % cols.length]) }, b);
  sv('rect', { x: 330, y: -330, width: 110, height: 190, rx: 12, fill: fill(defs, '#f4f1ff') }, b); sv('rect', { x: 345, y: -310, width: 80, height: 26, rx: 6, fill: '#bfe9ff' }, b);
  sv('path', { d: 'M-520,-90 L520,-90 L450,40 L-470,40Z', fill: fill(defs, hull) }, b); sv('rect', { x: -500, y: -90, width: 1000, height: 14, fill: '#ff3d5a' }, b);
  const waves = []; if (sea) for (let i = 0; i < 3; i++) waves.push(sv('path', { fill: i ? '#2f56c8' : '#47a4ff', opacity: .8 - i * .2 }, g));
  g.tick = t => { b.setAttribute('transform', `translate(0,${(Math.sin(t * 1.2) * 8).toFixed(2)}) rotate(${(Math.sin(t * .9) * 1.2).toFixed(2)})`);
    waves.forEach((w2, i) => { let d = `M-1100,${30 + i * 30}`; for (let k = 0; k <= 22; k++) { const xx = -1100 + k * 100; d += ` L${xx},${(30 + i * 30 + Math.sin(xx / 120 + t * (1.4 + i * .3)) * 14).toFixed(1)}`; } d += ' L1100,400 L-1100,400Z'; w2.setAttribute('d', d); }); }; return g;
}
/** a cash till: screen shows text; g.open(q) slides the drawer out with notes (stylised) inside */
function till(L, { x = 960, y = 800, s = 1, col = '#3a4fd0', screen = 'R60.00' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, 300, 26, .35);
  const dr = sv('g', {}, g); sv('rect', { x: -260, y: -120, width: 520, height: 110, rx: 14, fill: fill(defs, dk(col, .2)) }, dr);
  ['#2fd27f', '#47e3ff', '#ff8f3a', '#2fd27f'].forEach((c, i) => sv('rect', { x: -230 + i * 118, y: -112, width: 100, height: 40, rx: 6, fill: c }, dr));
  sv('rect', { x: -280, y: -250, width: 560, height: 140, rx: 20, fill: fill(defs, col) }, g);
  for (let i = 0; i < 12; i++) sv('rect', { x: -230 + (i % 6) * 66, y: -225 + Math.floor(i / 6) * 50, width: 52, height: 36, rx: 8, fill: lit(col, .35) }, g);
  sv('rect', { x: -40, y: -400, width: 80, height: 160, rx: 10, fill: dk(col, .3) }, g); sv('rect', { x: -200, y: -520, width: 400, height: 140, rx: 18, fill: '#1b1533' }, g);
  g.screen = txt(g, screen, { x: 0, y: -428, 'font-size': 80, fill: '#3fe68a' });
  g.open = q => dr.setAttribute('transform', `translate(0,${(E.outB(clamp(q)) * 64).toFixed(1)})`); g.open(0); return g;
}
/** a warehouse shelf of boxes that fill up / empty out; g.set(q) shows a share of the boxes, g.tick(t) a moving forklift light */
function shelf(L, { x = 960, y = 920, s = 1, w = 1300, rows = 3, cols = 8, col = '#c98a4a' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const H = rows * 170; const bx = [];
  [-w / 2, w / 2].forEach(px => sv('rect', { x: px - 12, y: -H - 20, width: 24, height: H + 20, rx: 8, fill: fill(defs, '#ff8f3a') }, g));
  for (let r = 0; r < rows; r++) { sv('rect', { x: -w / 2, y: -r * 170 - 14, width: w, height: 14, rx: 5, fill: fill(defs, '#47a4ff') }, g);
    for (let c = 0; c < cols; c++) { const b = sv('g', {}, g); const bw = (w - 60) / cols - 14; sv('rect', { x: -w / 2 + 30 + c * (bw + 14), y: -r * 170 - 14 - 130, width: bw, height: 130, rx: 8, fill: fill(defs, col) }, b); sv('rect', { x: -w / 2 + 30 + c * (bw + 14) + bw / 2 - 12, y: -r * 170 - 144, width: 24, height: 130, fill: lit(col, .3), opacity: .6 }, b); bx.push(b); } }
  g.set = q => bx.forEach((b, i) => b.setAttribute('opacity', i < q * bx.length ? 1 : 0)); g.set(1); return g;
}

// ---------------- added 10 Dec 2026 (main17 savings vs money market vs fixed deposit) ----------------
/** a fixed-deposit lockbox: rounded strongbox with a padlock and a ring of 12 month dots.
    g.lock(q) closes the shackle (0 open, 1 locked); g.months(q) lights the month dots; g.tick(t) glints the lock */
function lockbox(L, { x = 960, y = 760, s = 1, col = '#3a4fd0', lockC = '#f7be33', label = '', dots = 12 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, 330, 34, .38);
  sv('rect', { x: -300 + 18, y: -420 + 24, width: 600, height: 420, rx: 56, fill: '#000', opacity: .25 }, g);
  sv('rect', { x: -300, y: -420, width: 600, height: 420, rx: 56, fill: fill(defs, col) }, g);
  sv('rect', { x: -286, y: -370, width: 14, height: 320, rx: 7, fill: lit(col, .45), opacity: .5 }, g);
  
  const ring = sv('g', { transform: 'translate(0,-240)' }, g); const md = [];
  for (let i = 0; i < dots; i++) { const a = -Math.PI / 2 + i / dots * Math.PI * 2; md.push(sv('circle', { cx: Math.cos(a) * 140, cy: Math.sin(a) * 140, r: 16, fill: lit(col, .3), opacity: .55 }, ring)); }
  if (label) g.label = txt(g, label, { x: 0, y: -28, 'font-size': 46, fill: lit(col, .75), 'letter-spacing': 4 });
  const lk = sv('g', { transform: 'translate(0,-232) scale(.62)' }, g);
  const sh = sv('path', { d: 'M-52,0 L-52,-70 Q-52,-128 0,-128 Q52,-128 52,-70 L52,0', fill: 'none', stroke: '#c9cbe8', 'stroke-width': 26, 'stroke-linecap': 'round' }, lk);
  sv('rect', { x: -86, y: -10, width: 172, height: 140, rx: 28, fill: fill(defs, lockC) }, lk);
  sv('circle', { cx: 0, cy: 48, r: 18, fill: dk(lockC, .5) }, lk); sv('rect', { x: -7, y: 52, width: 14, height: 40, rx: 7, fill: dk(lockC, .5) }, lk);
  const gl = sv('rect', { x: -70, y: 0, width: 24, height: 120, rx: 12, fill: '#fff', opacity: .35 }, lk);
  g.lock = q => sh.setAttribute('transform', `translate(0,${(-60 * (1 - E.outB(clamp(q)))).toFixed(1)})`);
  g.months = q => md.forEach((d, i) => { const on = i < q * dots; d.setAttribute('fill', on ? lockC : lit(col, .3)); d.setAttribute('opacity', on ? 1 : .55); });
  g.tick = t => gl.setAttribute('x', (-70 + ((t * 60) % 160)).toFixed(1));
  g.lock(1); g.months(0); return g;
}
/** a money-market pool: a round basin of water where many coins float in a slow circle (pooled money);
    g.tick(t) moves the water and the coins; g.fill(q) shows a share of the coins */
function pool(L, { x = 960, y = 760, s = 1, w = 900, water = '#2f9bff', rim = '#e9e4ff', coins = 18, coinC = '#f7be33' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 40, w * .62, 50, .4);
  sv('ellipse', { cx: 0, cy: 0, rx: w / 2 + 30, ry: w * .2 + 18, fill: fill(defs, rim) }, g);
  sv('path', { d: `M${-w / 2 - 30},0 L${-w / 2 - 20},90 Q0,${w * .2 + 140} ${w / 2 + 20},90 L${w / 2 + 30},0Z`, fill: fill(defs, dk(rim, .18)) }, g);
  const cp = C.uid('pl'); const cl = sv('clipPath', { id: cp }, defs); sv('ellipse', { cx: 0, cy: 0, rx: w / 2, ry: w * .2 }, cl);
  const inn = sv('g', { 'clip-path': `url(#${cp})` }, g); sv('ellipse', { cx: 0, cy: 0, rx: w / 2, ry: w * .2, fill: fill(defs, water, { ang: 0, k: .3 }) }, inn);
  const ripples = []; for (let i = 0; i < 4; i++) ripples.push(sv('ellipse', { cx: 0, cy: 0, rx: 10, ry: 4, fill: 'none', stroke: '#fff', 'stroke-width': 4, opacity: .4 }, inn));
  const cs = []; for (let i = 0; i < coins; i++) cs.push(coin(L, { parent: inn, r: 30, col: coinC }));
  g.tick = t => { cs.forEach((c, i) => { const a = t * .35 + i / coins * Math.PI * 2; const rr = .35 + .55 * ((i * 37) % 10) / 10; const bx = Math.cos(a) * w * .46 * rr, by = Math.sin(a) * w * .18 * rr; T(c, bx, by + Math.sin(t * 2 + i) * 4, Math.sin(t + i) * 10, .9 + .25 * Math.sin(a)); });
    ripples.forEach((r, i) => { const k = ((t * .5 + i / 4) % 1); r.setAttribute('rx', (k * w * .5).toFixed(1)); r.setAttribute('ry', (k * w * .2).toFixed(1)); r.setAttribute('opacity', (.45 * (1 - k)).toFixed(3)); }); };
  g.fill = q => cs.forEach((c, i) => c.setAttribute('opacity', i < q * coins ? 1 : 0)); return g;
}
/** an hourglass: g.set(q) moves the sand from top to bottom (0..1); g.tick(t) the falling stream */
function hourglass(L, { x = 960, y = 540, s = 1, frame = '#ff8f3a', sand = '#ffd84a', glass = '#bfe9ff' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s);
  sv('ellipse', { cx: 14, cy: 300, rx: 210, ry: 30, fill: '#000', opacity: .28 }, g);
  const bulb = 'M-150,-250 L150,-250 Q150,-120 18,-10 L18,10 Q150,120 150,250 L-150,250 Q-150,120 -18,10 L-18,-10 Q-150,-120 -150,-250Z';
  sv('path', { d: bulb, fill: glass, opacity: .22 }, g);
  const cpT = C.uid('hg'); const clT = sv('clipPath', { id: cpT }, defs); sv('path', { d: bulb }, clT);
  const sg = sv('g', { 'clip-path': `url(#${cpT})` }, g);
  const top = sv('rect', { x: -160, y: -250, width: 320, height: 240, fill: fill(defs, sand) }, sg); const bot = sv('rect', { x: -160, y: 250, width: 320, height: 0, fill: fill(defs, sand) }, sg);
  const stream = sv('rect', { x: -5, y: -10, width: 10, height: 260, fill: sand }, sg);
  sv('path', { d: bulb, fill: 'none', stroke: '#e8f8ff', 'stroke-width': 8, opacity: .7 }, g);
  sv('path', { d: 'M-110,-215 Q-110,-130 -40,-60', stroke: '#fff', 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round', opacity: .5 }, g);
  [-280, 250].forEach(yy => sv('rect', { x: -200, y: yy, width: 400, height: 30, rx: 15, fill: fill(defs, frame) }, g));
  [-180, 160].forEach(xx => sv('rect', { x: xx, y: -265, width: 20, height: 530, rx: 10, fill: fill(defs, dk(frame, .15)) }, g));
  g.set = q => { q = clamp(q); const ht = 240 * (1 - q), hb = 240 * q; top.setAttribute('y', (-10 - ht).toFixed(1)); top.setAttribute('height', ht.toFixed(1)); bot.setAttribute('y', (250 - hb).toFixed(1)); bot.setAttribute('height', hb.toFixed(1)); stream.setAttribute('opacity', q > 0 && q < 1 ? 1 : 0); };
  g.tick = t => stream.setAttribute('x', (-5 + Math.sin(t * 20) * 1.5).toFixed(2)); g.set(0); return g;
}
/** a grocery basket (generic items: bread, milk, apples, a tin); g.keep(q) keeps a share of the items (inflation shrinks the basket) */
function basket(L, { x = 960, y = 820, s = 1, col = '#ff5fa2' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, 300, 30, .35);
  const items = []; const it = (f) => { const i = sv('g', {}, g); f(i); items.push(i); };
  it(i => { sv('rect', { x: -230, y: -330, width: 120, height: 220, rx: 22, fill: fill(defs, '#f4f1ff') }, i); sv('rect', { x: -230, y: -260, width: 120, height: 70, fill: '#47a4ff' }, i); });
  it(i => { sv('ellipse', { cx: -40, cy: -250, rx: 120, ry: 70, fill: fill(defs, '#e0a25a') }, i); [-90, -40, 10].forEach(xx => sv('path', { d: `M${xx},-300 l20,40`, stroke: '#a86a2a', 'stroke-width': 8, 'stroke-linecap': 'round' }, i)); });
  it(i => { [[100, -230], [170, -250], [135, -300]].forEach(([cx, cy]) => sv('circle', { cx, cy, r: 46, fill: ballFill(defs, '#ff3d5a') }, i)); });
  it(i => { sv('rect', { x: 200, y: -300, width: 90, height: 140, rx: 14, fill: fill(defs, '#3fe68a') }, i); sv('rect', { x: 200, y: -260, width: 90, height: 40, fill: '#fff', opacity: .8 }, i); });
  sv('path', { d: 'M-300,-170 L300,-170 L250,0 L-250,0Z', fill: fill(defs, col) }, g);
  for (let k = 0; k < 6; k++) sv('rect', { x: -250 + k * 90, y: -150, width: 50, height: 120, rx: 14, fill: dk(col, .25) }, g);
  sv('path', { d: 'M-250,-170 Q0,-420 250,-170', stroke: dk(col, .2), 'stroke-width': 22, fill: 'none', 'stroke-linecap': 'round' }, g);
  g.keep = q => items.forEach((i, k) => { const v = clamp((q * items.length - k)); i.setAttribute('opacity', v.toFixed(3)); }); g.keep(1); return g;
}
/** an interest tap over a jar: drops fall at a rate; g.tick(t, rate) (rate = drops per second) */
function tap(L, { x = 960, y = 300, s = 1, col = '#c9cbe8', drop = '#f7be33', fall = 420 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s);
  sv('rect', { x: -260, y: -60, width: 200, height: 70, rx: 30, fill: fill(defs, col) }, g); sv('rect', { x: -80, y: -60, width: 110, height: 110, rx: 30, fill: fill(defs, col) }, g);
  sv('rect', { x: -40, y: 30, width: 70, height: 60, rx: 18, fill: fill(defs, dk(col, .15)) }, g); sv('rect', { x: -60, y: -110, width: 70, height: 50, rx: 14, fill: fill(defs, '#ff5fa2') }, g);
  const ds = []; for (let i = 0; i < 8; i++) ds.push(coin(L, { parent: g, r: 22, col: drop }));
  g.tick = (t, rate = 1) => ds.forEach((d, i) => { const per = 1 / Math.max(.05, rate); const ph = ((t + i * per) % (8 * per)) / per; const k = ph < 1 ? ph : 2; if (k > 1) { d.setAttribute('opacity', 0); return; } d.setAttribute('opacity', 1); T(d, -5, 100 + k * k * fall, k * 90, .9); });
  return g;
}

// ---------------- added 13 Dec 2026 (main18 African Bank): lender-failure props ----------------
/** a generic sofa (furniture-chain stories; never a real product). g.tick(t) bounces the cushions softly */
function sofa(L, { x = 960, y = 880, s = 1, col = '#ff5fa2', w = 760 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, w * .62, 30, .35);
  [-w / 2 + 40, w / 2 - 40].forEach(fx => sv('rect', { x: fx - 16, y: -40, width: 32, height: 40, rx: 10, fill: dk(col, .5) }, g));
  sv('rect', { x: -w / 2 + 60, y: -400, width: w - 120, height: 260, rx: 70, fill: fill(defs, dk(col, .08)) }, g);
  const cush = [0, 1, 2].map(i => sv('rect', { x: -w / 2 + 90 + i * (w - 180) / 3, y: -210, width: (w - 180) / 3 - 14, height: 100, rx: 40, fill: fill(defs, lit(col, .12)) }, g));
  sv('rect', { x: -w / 2 + 50, y: -140, width: w - 100, height: 110, rx: 40, fill: fill(defs, col) }, g);
  [-1, 1].forEach(k => sv('rect', { x: k < 0 ? -w / 2 : w / 2 - 120, y: -300, width: 120, height: 270, rx: 56, fill: fill(defs, dk(col, .12)) }, g));
  sv('rect', { x: -w / 2 + 80, y: -392, width: w - 160, height: 18, rx: 9, fill: lit(col, .45), opacity: .5 }, g);
  g.tick = t => cush.forEach((c, i) => c.setAttribute('transform', `translate(0,${(Math.sin(t * 2 + i * 1.3) * 3).toFixed(2)})`)); return g;
}
/** a bank front that splits into two halves (good bank / bad bank). g.split(q) 0..1 slides them apart; labels on each half */
function splitBank(L, { x = 960, y = 900, s = 1, w = 760, h = 520, good = '#3fe6c8', bad = '#ff3d5a', gap = 520, la = 'GOOD BANK', lb = 'BAD BANK' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, w * .7, 30, .3);
  const half = (side) => { const hg = sv('g', {}, g); const cp = C.uid('sb'); const cl = sv('clipPath', { id: cp }, defs);
    sv('rect', { x: side < 0 ? -w : 0, y: -h - 300, width: w, height: h + 400 }, cl); const inner = sv('g', { 'clip-path': `url(#${cp})` }, hg);
    const col = side < 0 ? bad : good;
    sv('rect', { x: -w / 2, y: -h, width: w, height: h - 50, rx: 12, fill: fill(defs, '#e9e4ff') }, inner);
    sv('path', { d: `M${-w / 2 - 50},${-h + 6} L0,${-h - 170} L${w / 2 + 50},${-h + 6}Z`, fill: fill(defs, col) }, inner);
    for (let i = 0; i < 5; i++) { const cx = -w * .4 + i * w * .2; sv('rect', { x: cx - 22, y: -h + 90, width: 44, height: h - 160, rx: 16, fill: fill(defs, '#f7f5ff') }, inner); }
    sv('rect', { x: -w / 2 - 30, y: -50, width: w + 60, height: 50, rx: 10, fill: fill(defs, '#b9b3da') }, inner);
    const lab = sv('g', {}, hg); sv('rect', { x: (side < 0 ? -w / 2 + 30 : 30), y: -h + 20, width: w / 2 - 60, height: 64, rx: 18, fill: col }, lab);
    txt(lab, side < 0 ? lb : la, { x: side < 0 ? -w / 4 : w / 4, y: -h + 66, 'font-size': 44, fill: '#fff', 'letter-spacing': 2 }); return { hg, lab }; };
  const A = half(-1), B = half(1);
  g.split = q => { const k = E.ioC(clamp(q)); A.hg.setAttribute('transform', `translate(${(-k * gap / 2).toFixed(1)},0) rotate(${(-k * 3).toFixed(2)},0,0)`); B.hg.setAttribute('transform', `translate(${(k * gap / 2).toFixed(1)},0)`);
    A.lab.setAttribute('opacity', clamp(k * 3 - 1)); B.lab.setAttribute('opacity', clamp(k * 3 - 1)); };
  g.split(0); return g;
}
/** ball and chain (a debt that follows you): attach near a figure's foot at (x,y); g.tick(t, drag) swings the links */
function ballChain(L, { x = 960, y = 900, s = 1, col = '#3a3f6a', label = '' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const links = []; for (let i = 0; i < 6; i++) links.push(sv('ellipse', { rx: 20, ry: 12, fill: 'none', stroke: lit(col, .3), 'stroke-width': 9 }, g));
  const ball = sv('g', {}, g); groundShadow(ball, defs, 0, 70, 90, 16, .35); sv('circle', { cx: 0, cy: 0, r: 78, fill: ballFill(defs, col) }, ball);
  if (label) txt(ball, label, { x: 0, y: 14, 'font-size': 40, fill: '#fff' });
  g.tick = (t, drag = 0) => { const bx = 200 + Math.sin(t * 1.4) * 6 + drag, by = -10; T(ball, bx, by, Math.sin(t) * 4); links.forEach((l, i) => { const u = (i + .5) / 6; l.setAttribute('cx', (u * (bx - 70)).toFixed(1)); l.setAttribute('cy', (Math.sin(u * Math.PI) * 26 + u * by).toFixed(1)); l.setAttribute('transform', `rotate(${i % 2 ? 0 : 90} ${(u * (bx - 70)).toFixed(1)} ${(Math.sin(u * Math.PI) * 26 + u * by).toFixed(1)})`); }); };
  g.tick(0); return g;
}

// ---------- added 15 Dec 2026 (main19 balloon payment) ----------
/** a generic car, side view, no badge (never a real model). g.tick(t, speed) spins the wheels and bounces the body; g.tint(c) */
function car(L, { x = 960, y = 900, s = 1, col = '#ff5fa2', w = 640, flip = false } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const k = w / 640; groundShadow(g, defs, 0, 4, 330 * k, 26, .35);
  const body = sv('g', {}, g); const bf = flip ? -1 : 1;
  const P = 'M-320,-70 L-320,-140 Q-312,-182 -258,-188 L-160,-194 L-84,-284 Q-62,-306 -20,-306 L138,-306 Q180,-306 210,-266 L264,-194 Q318,-182 320,-140 L320,-70Z';
  const shape = sv('path', { d: P, fill: fill(defs, col), transform: `scale(${(bf * k).toFixed(3)},${k.toFixed(3)})` }, body);
  sv('path', { d: 'M-66,-276 L-118,-200 L42,-200 L42,-276Z M72,-276 L72,-200 L222,-200 L182,-262 Q170,-276 150,-276Z', fill: '#bfe9ff', opacity: .92, transform: `scale(${(bf * k).toFixed(3)},${k.toFixed(3)})` }, body);
  sv('rect', { x: -300 * k, y: -150 * k, width: 600 * k, height: 12 * k, rx: 6, fill: lit(col, .45), opacity: .55 }, body);
  sv('rect', { x: (bf > 0 ? 290 : -318) * k, y: -150 * k, width: 28 * k, height: 22 * k, rx: 8, fill: '#ffe9a8' }, body);
  sv('rect', { x: (bf > 0 ? -318 : 290) * k, y: -150 * k, width: 28 * k, height: 22 * k, rx: 8, fill: '#ff4f6a' }, body);
  const wheels = [-190, 190].map(wx => { const wg = sv('g', { transform: `translate(${wx * k},${-66 * k})` }, g); sv('circle', { cx: 0, cy: 0, r: 66 * k, fill: '#1b1533' }, wg); sv('circle', { cx: 0, cy: 0, r: 32 * k, fill: '#c9cbe8' }, wg);
    const sp = sv('g', {}, wg); for (let i = 0; i < 3; i++) sv('rect', { x: -4 * k, y: -30 * k, width: 8 * k, height: 60 * k, rx: 4, fill: '#8a8fb8', transform: `rotate(${i * 60})` }, sp); return { wg, sp, wx }; });
  g.tick = (t, speed = 0) => { body.setAttribute('transform', `translate(0,${(Math.sin(t * 9) * (speed ? 2.5 : .8)).toFixed(2)})`); wheels.forEach(w => w.sp.setAttribute('transform', `rotate(${((t * speed * 300) % 360).toFixed(1)})`)); };
  g.tint = c => shape.setAttribute('fill', fill(defs, c)); g.tick(0); return g;
}
/** a party balloon holding a rand amount: the balloon payment. g.inflate(q) grows it from a flat skin, g.tick(t) sways it; label inside, tag on the string */
function balloon(L, { x = 960, y = 540, s = 1, col = '#ff3d5a', label = 'R111 000', tag = '', r = 170, str = 200 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const strP = sv('path', { fill: 'none', stroke: '#e8e4ff', 'stroke-width': 5, opacity: .9 }, g);
  const tg = sv('g', {}, g); if (tag) { sv('rect', { x: -120, y: -32, width: 240, height: 64, rx: 18, fill: '#fff8ec' }, tg); txt(tg, tag, { x: 0, y: 14, 'font-size': 34, fill: '#1b1533' }); }
  const bg = sv('g', {}, g); sv('circle', { cx: 0, cy: 0, r: r * 1.5, fill: orbFill(defs, col, .35) }, bg);
  sv('ellipse', { cx: 0, cy: 0, rx: r, ry: r * 1.16, fill: ballFill(defs, col) }, bg); sv('path', { d: `M-16,${r * 1.14} L16,${r * 1.14} L0,${r * 1.14 - 24}Z`, fill: dk(col, .25) }, bg);
  sv('ellipse', { cx: -r * .42, cy: -r * .5, rx: r * .16, ry: r * .3, fill: '#fff', opacity: .45, transform: `rotate(28 ${-r * .42} ${-r * .5})` }, bg);
  const lab = txt(bg, label, { x: 0, y: r * .16, 'font-size': r * .36, fill: '#fff' });
  let inf = 1; g.inflate = q => { inf = Math.max(.02, q); }; g.setLabel = v => { lab.textContent = v; };
  g.tick = t => { const sw = Math.sin(t * 1.3) * 7, bob = Math.sin(t * 1.9) * 8; const sc = .25 + .75 * inf; bg.setAttribute('transform', `translate(0,${bob.toFixed(1)}) rotate(${sw.toFixed(2)}) scale(${(sc * (1 + Math.sin(t * 3) * .012)).toFixed(3)})`);
    const by = r * 1.16 * sc + bob; strP.setAttribute('d', `M0,${by.toFixed(1)} Q${(Math.sin(t * 1.7) * 30).toFixed(1)},${(by + str * .5).toFixed(1)} 0,${(by + str).toFixed(1)}`); tg.setAttribute('transform', `translate(${(Math.sin(t * 1.1) * 6).toFixed(1)},${(by + str + 30).toFixed(1)}) rotate(${(Math.sin(t * 1.5) * 4).toFixed(2)})`); };
  g.tick(0); return g;
}
/** generic car keys on a ring (no badge). g.tick(t) jingles them */
function keys(L, { x = 960, y = 540, s = 1, col = '#3a4fd0' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); sv('circle', { cx: 0, cy: 0, r: 48, fill: 'none', stroke: '#e6e8ff', 'stroke-width': 12 }, g);
  const a = sv('g', {}, g); sv('rect', { x: -60, y: 40, width: 120, height: 190, rx: 50, fill: fill(defs, col) }, a); sv('circle', { cx: 0, cy: 110, r: 22, fill: lit(col, .4) }, a); sv('circle', { cx: 0, cy: 180, r: 14, fill: lit(col, .3) }, a);
  const b = sv('g', {}, g); sv('rect', { x: -16, y: 40, width: 32, height: 170, rx: 10, fill: fill(defs, '#d9dcef') }, b); for (let i = 0; i < 4; i++) sv('rect', { x: 10, y: 120 + i * 22, width: 16, height: 12, rx: 3, fill: '#d9dcef' }, b); sv('circle', { cx: 0, cy: 60, r: 34, fill: fill(defs, '#c9cbe8') }, b);
  g.tick = t => { a.setAttribute('transform', `rotate(${(-18 + Math.sin(t * 3) * 8).toFixed(2)})`); b.setAttribute('transform', `rotate(${(22 + Math.sin(t * 3 + 1) * 10).toFixed(2)})`); }; g.tick(0); return g;
}
/** a track of n monthly payment dots (e.g. 60 months) in rows; the last one can be a big balloon dot. g.set(q) lights q of the dots, g.last(q) grows the final payment */
function monthTrack(L, { x = 960, y = 540, n = 60, cols = 12, dx = 92, dy = 92, col = '#3fe6c8', off = '#3a3f6a', lastCol = '#ff3d5a', r = 30 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, 1); const rows = Math.ceil(n / cols); const ds = [];
  for (let i = 0; i < n; i++) { const cx = (i % cols - (cols - 1) / 2) * dx, cy = (Math.floor(i / cols) - (rows - 1) / 2) * dy; ds.push(sv('circle', { cx, cy, r, fill: off }, g)); }
  const lp = ds[n - 1]; const lcx = +lp.getAttribute('cx'), lcy = +lp.getAttribute('cy'); const big = sv('circle', { cx: lcx, cy: lcy, r: 0, fill: ballFill(defs, lastCol) }, g);
  g.set = q => ds.forEach((d, i) => d.setAttribute('fill', i < q * n ? col : off)); g.last = q => big.setAttribute('r', q <= 0 ? 0 : (r + q * r * 2.2).toFixed(1)); g.dots = ds; return g;
}

// ---------- added 17 Dec 2026 (main20 GoTyme: branchless banks and bank fees) ----------
/** a fingerprint mark (concentric arcs); g.glow(q) lights it */
function fingerprint(L, { x = 0, y = 0, s = 1, col = '#47e3ff', parent = null } = {}) {
  const g = parent ? sv('g', {}, parent) : grp(L, x, y, s); if (parent) T(g, x, y, 0, s); const arcs = [];
  for (let i = 0; i < 5; i++) { const r = 10 + i * 9; arcs.push(sv('path', { d: `M${-r},${6} Q${-r},${-r - 6} 0,${-r - 6} Q${r},${-r - 6} ${r},${6} L${r},${18 - i * 2}`, fill: 'none', stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .35 }, g)); }
  g.glow = q => arcs.forEach((a, i) => a.setAttribute('opacity', (.35 + .65 * clamp(q * 5 - i)).toFixed(2))); return g;
}
/** a self-service bank kiosk on a stand (generic, no brand): tilted screen, fingerprint pad, card slot.
    g.scan(q) sweeps the scan line and lights the fingerprint; g.card(q) pushes a debit card out of the slot; g.tick(t) shimmers the screen; screen text via o.text */
function kiosk(L, { x = 960, y = 900, s = 1, col = '#3a4fd0', screen = '#47e3ff', text = 'OPEN AN ACCOUNT', cardC = '#ff5fa2' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, 170, 22, .38); longShadow(g, defs, -90, -10, 180, 40, { len: 200, a: .18 });
  sv('rect', { x: -110, y: -24, width: 220, height: 24, rx: 12, fill: fill(defs, dk(col, .2)) }, g);
  sv('path', { d: 'M-70,-24 L-56,-430 L56,-430 L70,-24Z', fill: fill(defs, col) }, g);
  sv('rect', { x: -40, y: -380, width: 80, height: 300, rx: 20, fill: lit(col, .18), opacity: .5 }, g);
  const head = sv('g', { transform: 'translate(0,-470) rotate(-6)' }, g);
  sv('rect', { x: -190, y: -260, width: 380, height: 300, rx: 34, fill: fill(defs, '#1b1f3a') }, head);
  sv('rect', { x: -166, y: -236, width: 332, height: 210, rx: 18, fill: screen }, head);
  const shine = sv('rect', { x: -166, y: -236, width: 60, height: 210, fill: '#fff', opacity: .14 }, head);
  txt(head, text, { x: 0, y: -150, 'font-size': 30, fill: '#08243a', 'letter-spacing': 1 });
  const bar = sv('rect', { x: -120, y: -110, width: 0, height: 22, rx: 11, fill: '#08243a', opacity: .8 }, head); sv('rect', { x: -120, y: -110, width: 240, height: 22, rx: 11, fill: 'none', stroke: '#08243a', 'stroke-width': 3, opacity: .5 }, head);
  const pad = sv('g', { transform: 'translate(-80,6)' }, head); sv('rect', { x: -44, y: -26, width: 88, height: 52, rx: 14, fill: '#2a2f55' }, pad); const fp = fingerprint(L, { parent: pad, x: 0, y: 4, s: .55 });
  const scanL = sv('rect', { x: -40, y: -22, width: 80, height: 5, rx: 2, fill: '#7dffb2', opacity: 0 }, pad);
  sv('rect', { x: 30, y: -6, width: 140, height: 16, rx: 8, fill: '#0c0f24' }, head);
  const cardG = sv('g', {}, head); const cd = sv('g', {}, cardG); sv('rect', { x: 40, y: -120, width: 120, height: 76, rx: 10, fill: fill(defs, cardC) }, cd); sv('rect', { x: 54, y: -104, width: 24, height: 18, rx: 4, fill: '#ffd84a' }, cd);
  let sc = 0, cq = 0;
  g.scan = q => { sc = clamp(q); fp.glow(sc); scanL.setAttribute('opacity', sc > 0 && sc < 1 ? .9 : 0); scanL.setAttribute('y', (-22 + (sc * 4 % 1) * 40).toFixed(1)); bar.setAttribute('width', (240 * sc).toFixed(1)); };
  g.card = q => { cq = clamp(q); const k = E.outB(cq); cd.setAttribute('transform', `translate(0,${(110 - 110 * k).toFixed(1)})`); cardG.setAttribute('opacity', cq > 0 ? 1 : 0); };
  g.tick = t => shine.setAttribute('x', (-166 + ((t * 120) % 460)).toFixed(1));
  g.scan(0); g.card(0); g.tick(0); return g;
}
/** a generic ATM (no bank name or logo): screen, keypad, cash slot. g.dispense(q) slides stylised notes out; g.tick(t) blinks the keypad light; o.label on the canopy */
function atm(L, { x = 960, y = 900, s = 1, col = '#5a24a8', label = 'ATM', screenText = 'R500', noteC = '#2fd27f' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, 230, 26, .38); longShadow(g, defs, -200, -20, 400, 40, { len: 240, a: .18 });
  sv('rect', { x: -220, y: -760, width: 440, height: 760, rx: 40, fill: fill(defs, col) }, g);
  sv('rect', { x: -240, y: -820, width: 480, height: 110, rx: 30, fill: fill(defs, dk(col, .25)) }, g); txt(g, label, { x: 0, y: -748, 'font-size': 58, fill: '#fff', 'letter-spacing': 6 });
  sv('rect', { x: -170, y: -680, width: 340, height: 220, rx: 22, fill: '#1b1f3a' }, g); const scr = sv('rect', { x: -150, y: -660, width: 300, height: 180, rx: 14, fill: '#8affea' }, g);
  const stx = txt(g, screenText, { x: 0, y: -550, 'font-size': 64, fill: '#06303a' });
  const keys = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) keys.push(sv('rect', { x: -110 + c * 64, y: -420 + r * 48, width: 50, height: 36, rx: 8, fill: '#e9e4ff', opacity: .9 }, g));
  const led = sv('circle', { cx: 140, cy: -300, r: 14, fill: '#3fe68a' }, g);
  sv('rect', { x: -150, y: -180, width: 300, height: 34, rx: 17, fill: '#0c0f24' }, g);
  const ns = sv('g', {}, g); const nn = [0, 1, 2].map(i => { const n = sv('g', {}, ns); sv('rect', { x: -110, y: -176, width: 220, height: 110, rx: 12, fill: fill(defs, i === 1 ? '#47e3ff' : noteC) }, n); sv('circle', { cx: 0, cy: -121, r: 28, fill: '#fff', opacity: .45 }, n); txt(n, 'R', { x: 0, y: -108, 'font-size': 36, fill: '#0b3a24' }); return n; });
  g.dispense = q => { const k = clamp(q); nn.forEach((n, i) => { const kk = E.outC(clamp(k * 1.6 - i * .25)); n.setAttribute('transform', `translate(${(i - 1) * 12 * kk},${(95 * kk).toFixed(1)}) rotate(${((i - 1) * 5 * kk).toFixed(2)})`); n.setAttribute('opacity', kk > 0 ? 1 : 0); }); };
  g.tick = t => { led.setAttribute('opacity', (Math.sin(t * 5) > 0 ? 1 : .3)); keys[Math.floor(t * 3) % keys.length].setAttribute('opacity', .55); keys[(Math.floor(t * 3) + keys.length - 1) % keys.length].setAttribute('opacity', .9); };
  g.setScreen = v => { stx.textContent = v; }; g.dispense(0); g.tick(0); return g;
}
/** a bank statement: a paper with rows; fee rows can be highlighted one by one. rows: [{label, amt, fee}]. g.hl(q) highlights fee rows in order (q 0..1); g.total(text) shows a total line */
function statement(L, { x = 960, y = 540, s = 1, w = 640, h = 760, title = 'BANK STATEMENT', rows = [], col = '#3a4fd0', hlC = '#ff3d5a' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); sv('rect', { x: -w / 2 + 16, y: -h / 2 + 22, width: w, height: h, rx: 30, fill: '#000', opacity: .28 }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 30, fill: '#fffdf6' }, g); sv('rect', { x: -w / 2, y: -h / 2, width: w, height: 110, rx: 30, fill: col }, g); sv('rect', { x: -w / 2, y: -h / 2 + 70, width: w, height: 40, fill: col }, g);
  txt(g, title, { x: 0, y: -h / 2 + 72, 'font-size': 44, fill: '#fff', 'letter-spacing': 3 });
  const rh = Math.min(84, (h - 260) / Math.max(1, rows.length)); const fees = [];
  const out = rows.map((r, i) => { const yy = -h / 2 + 160 + i * rh; const bg = sv('rect', { x: -w / 2 + 24, y: yy - rh * .38, width: w - 48, height: rh * .8, rx: 14, fill: hlC, opacity: 0 }, g);
    const lb = txt(g, r.label, { x: -w / 2 + 50, y: yy + 14, 'font-size': 36, fill: '#3a3550', 'text-anchor': 'start' }); const am = txt(g, r.amt, { x: w / 2 - 50, y: yy + 14, 'font-size': 36, fill: r.fee ? '#c0203a' : '#3a3550', 'text-anchor': 'end' });
    if (r.fee) fees.push({ bg, lb, am }); return { bg, lb, am }; });
  sv('rect', { x: -w / 2 + 40, y: h / 2 - 120, width: w - 80, height: 4, rx: 2, fill: '#d9d4ee' }, g);
  const tl = txt(g, '', { x: 0, y: h / 2 - 50, 'font-size': 48, fill: '#c0203a' });
  g.hl = q => fees.forEach((f, i) => { const k = clamp(q * fees.length - i); f.bg.setAttribute('opacity', (.22 * k).toFixed(2)); f.lb.setAttribute('fill', k > .5 ? '#c0203a' : '#3a3550'); });
  g.total = v => { tl.textContent = v; }; g.rows = out; g.hl(0); return g;
}

// ---------- added 20 Dec 2026 (main21 50/30/20 budget: monthly budgets, commuting, prepaid power) ----------
/** a generic minibus taxi (side view, no branding, no route sign text unless given): g.tick(t, speed) spins the wheels and rocks the body; g.door(q) slides the door open */
function taxi(L, { x = 960, y = 900, s = 1, col = '#f4f1ff', stripe = '#ff8f3a', flip = false, sign = '' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 4, 380, 28, .35); const bf = flip ? -1 : 1;
  const body = sv('g', { transform: `scale(${bf},1)` }, g); const rock = sv('g', {}, body);
  sv('path', { d: 'M-360,-70 L-360,-330 Q-356,-372 -312,-376 L220,-376 Q262,-374 290,-330 L350,-200 Q366,-170 366,-130 L366,-70Z', fill: fill(defs, col) }, rock);
  sv('rect', { x: -360, y: -190, width: 726, height: 44, fill: fill(defs, stripe) }, rock);
  const wins = []; for (let i = 0; i < 4; i++) wins.push(sv('rect', { x: -330 + i * 128, y: -350, width: 110, height: 110, rx: 14, fill: '#bfe9ff', opacity: .92 }, rock));
  sv('path', { d: 'M196,-350 L240,-350 Q262,-348 276,-322 L318,-232 L196,-232Z', fill: '#bfe9ff', opacity: .95 }, rock);
  const dr = sv('rect', { x: 50, y: -350, width: 128, height: 274, rx: 12, fill: dk(col, .08) }, rock); sv('rect', { x: 62, y: -338, width: 104, height: 98, rx: 10, fill: '#bfe9ff', opacity: .9 }, rock);
  sv('rect', { x: -350, y: -370, width: 690, height: 10, rx: 5, fill: '#fff', opacity: .5 }, rock);
  sv('rect', { x: 340, y: -140, width: 26, height: 30, rx: 8, fill: '#ffe9a8' }, rock); sv('rect', { x: -364, y: -140, width: 22, height: 30, rx: 8, fill: '#ff4f6a' }, rock);
  if (sign) { sv('rect', { x: 200, y: -312, width: 100, height: 44, rx: 8, fill: '#1b1533' }, rock); txt(rock, sign, { x: 250, y: -278, 'font-size': 30, fill: '#ffd84a', transform: `translate(500,0) scale(${bf},1) translate(-500,0)` }); }
  const wheels = [-220, 230].map(wx => { const wg = sv('g', { transform: `translate(${wx},-66)` }, body); sv('circle', { cx: 0, cy: 0, r: 70, fill: '#1b1533' }, wg); sv('circle', { cx: 0, cy: 0, r: 34, fill: '#c9cbe8' }, wg);
    const sp = sv('g', {}, wg); for (let i = 0; i < 3; i++) sv('rect', { x: -4, y: -32, width: 8, height: 64, rx: 4, fill: '#8a8fb8', transform: `rotate(${i * 60})` }, sp); return sp; });
  g.tick = (t, speed = 0) => { rock.setAttribute('transform', `translate(0,${(Math.sin(t * 8) * (speed ? 3 : .8)).toFixed(2)}) rotate(${(Math.sin(t * 3) * (speed ? .4 : .1)).toFixed(2)})`); wheels.forEach(w => w.setAttribute('transform', `rotate(${((t * speed * 300) % 360).toFixed(1)})`)); };
  g.door = q => dr.setAttribute('transform', `translate(${(-120 * E.ioC(clamp(q))).toFixed(1)},0)`); g.tick(0); return g;
}
/** a generic prepaid electricity meter (no utility name): an LCD with units, a keypad and a blinking LED. g.set(v) shows a number; g.tick(t) */
function meter(L, { x = 960, y = 540, s = 1, col = '#e9e4ff', units = '350.0', label = 'kWh' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); sv('rect', { x: -230 + 16, y: -320 + 22, width: 460, height: 640, rx: 40, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -230, y: -320, width: 460, height: 640, rx: 40, fill: fill(defs, col) }, g); sv('rect', { x: -230, y: -320, width: 14, height: 640, rx: 7, fill: '#fff', opacity: .5 }, g);
  sv('rect', { x: -180, y: -270, width: 360, height: 170, rx: 18, fill: '#1b2a1b' }, g); const scr = sv('rect', { x: -170, y: -260, width: 340, height: 150, rx: 12, fill: '#7dff9a', opacity: .9 }, g);
  const v = txt(g, units, { x: 0, y: -168, 'font-size': 84, fill: '#0f3a1a', 'font-family': 'Barlow Condensed' }); txt(g, label, { x: 0, y: -120, 'font-size': 30, fill: '#0f3a1a' });
  const keys = []; for (let i = 0; i < 12; i++) { const kx = -120 + (i % 3) * 120, ky = -40 + Math.floor(i / 3) * 80; keys.push(sv('rect', { x: kx - 44, y: ky - 28, width: 88, height: 56, rx: 16, fill: fill(defs, '#3a3f6a') }, g)); txt(g, ['1','2','3','4','5','6','7','8','9','*','0','#'][i], { x: kx, y: ky + 14, 'font-size': 36, fill: '#fff' }); }
  const led = sv('circle', { cx: 170, cy: -290, r: 12, fill: '#ff3d5a' }, g);
  g.set = val => { v.textContent = val; }; g.tick = t => { led.setAttribute('opacity', Math.sin(t * 6) > 0 ? 1 : .25); scr.setAttribute('opacity', (.82 + .1 * Math.sin(t * 2)).toFixed(2)); keys.forEach((k, i) => k.setAttribute('opacity', Math.floor(t * 4) % 12 === i ? .6 : 1)); };
  g.tick(0); return g;
}
/** the budget splitter (a moving diagram): pay pours from a pipe at the top into labelled jars; coins travel along each branch in proportion to its share.
    parts: [{ pct, label, val, col }]. g.flow(t, k) moves coins (k 0..1 = how far the pour has got); g.fill(q) fills the jars (to pct); g.setPct(i, pct, val) re-labels a branch */
function splitter(L, { x = 960, y = 120, s = 1, parts = [], pay = 'R15 000', spread = 520, jarY = 760, col = '#f7be33' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const n = parts.length;
  sv('rect', { x: -170, y: -40, width: 340, height: 110, rx: 30, fill: fill(defs, '#2a2f55') }, g); txt(g, pay, { x: 0, y: 40, 'font-size': 70, fill: col });
  const paths = [], coins = [], jars = [], labs = [], vals = [];
  parts.forEach((p, i) => { const jx = (i - (n - 1) / 2) * spread; const d = `M0,70 C0,${jarY * .45} ${jx},${jarY * .35} ${jx},${jarY - 330}`;
    sv('path', { d, stroke: '#000', 'stroke-width': 30, opacity: .2, fill: 'none', transform: 'translate(8,10)' }, g);
    const pa = sv('path', { d, stroke: lit(p.col, .2), 'stroke-width': 26, fill: 'none', 'stroke-linecap': 'round', opacity: .55 }, g); paths.push(pa);
    const jg = sv('g', { transform: `translate(${jx},${jarY})` }, g); groundShadow(jg, defs, 0, 0, 170, 26, .35);
    const cp = C.uid('sj'); const cl = sv('clipPath', { id: cp }, defs); sv('rect', { x: -150, y: -320, width: 300, height: 320, rx: 50 }, cl);
    const inner = sv('g', { 'clip-path': `url(#${cp})` }, jg); sv('rect', { x: -150, y: -320, width: 300, height: 320, fill: '#bfe9ff', opacity: .22 }, inner);
    const lq = sv('rect', { x: -150, y: 0, width: 300, height: 0, fill: fill(defs, p.col) }, inner); const sh = sv('rect', { x: -150, y: 0, width: 300, height: 14, fill: '#fff', opacity: .35 }, inner);
    sv('rect', { x: -150, y: -320, width: 300, height: 320, rx: 50, fill: 'none', stroke: '#e8f8ff', 'stroke-width': 10, opacity: .75 }, jg);
    sv('rect', { x: -124, y: -290, width: 16, height: 220, rx: 8, fill: '#fff', opacity: .4 }, jg);
    labs.push(txt(jg, p.label, { x: 0, y: 70, 'font-size': 52, fill: '#fff' })); vals.push(txt(jg, p.val || '', { x: 0, y: 138, 'font-size': 60, fill: lit(p.col, .35) }));
    const pc = txt(jg, Math.round(p.pct) + '%', { x: 0, y: -130, 'font-size': 84, fill: '#fff' }); jars.push({ lq, sh, pc, p });
    const cs = []; for (let k = 0; k < 4; k++) cs.push(coin(L, { parent: g, x: 0, y: 0, r: 22, col: p.col, label: 'R' })); coins.push(cs); });
  g.flow = (t, k = 1) => paths.forEach((pa, i) => { const len = pa.getTotalLength(); coins[i].forEach((c, j) => { const u = ((t * .5 + j / 4) % 1); const ok = k > 0 && u < k;
    const P = pa.getPointAtLength(u * len); T(c, P.x, P.y, 0, ok ? 1 : .001); c.setAttribute('opacity', ok ? 1 : 0); }); });
  g.fill = q => jars.forEach(j => { const h = 300 * clamp(q) * Math.min(1, j.p.pct / 70); j.lq.setAttribute('y', -h); j.lq.setAttribute('height', h); j.sh.setAttribute('y', -h); });
  g.setPct = (i, pct, val) => { jars[i].p.pct = pct; jars[i].pc.textContent = Math.round(pct) + '%'; if (val !== undefined) vals[i].textContent = val; };
  g.jars = jars; g.vals = vals; g.labs = labs; g.flow(0, 0); g.fill(0); return g;
}
/** a little picket fence (the rule "puts a fence around" wants): g.build(q) raises the pickets one by one */
function fence(L, { x = 960, y = 900, s = 1, n = 9, w = 900, col = '#fff3d6' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const ps = [];
  sv('rect', { x: -w / 2, y: -150, width: w, height: 26, rx: 10, fill: fill(defs, dk(col, .12)) }, g); sv('rect', { x: -w / 2, y: -80, width: w, height: 26, rx: 10, fill: fill(defs, dk(col, .12)) }, g);
  for (let i = 0; i < n; i++) { const px = -w / 2 + 30 + i * (w - 60) / (n - 1); const p = sv('path', { d: `M${px - 26},0 L${px - 26},-200 L${px},-240 L${px + 26},-200 L${px + 26},0Z`, fill: fill(defs, col) }, g); ps.push(p); }
  g.build = q => ps.forEach((p, i) => { const k = E.outB(clamp(q * n - i)); p.setAttribute('transform', `translate(0,${((1 - k) * 60).toFixed(1)}) scale(1,${Math.max(.001, k).toFixed(3)})`); p.style.transformOrigin = 'center bottom'; p.setAttribute('opacity', k > 0 ? 1 : 0); });
  g.build(1); return g;
}
/** a generic closed book with a title in our own type (never a real cover): g.open(q) swings the cover; g.tick(t) */
function book(L, { x = 960, y = 540, s = 1, col = '#3a4fd0', title = 'BOOK', sub = '', year = '' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); sv('rect', { x: -230 + 18, y: -310 + 24, width: 460, height: 620, rx: 18, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -220, y: -300, width: 450, height: 600, rx: 12, fill: '#fffdf6' }, g); for (let i = 0; i < 9; i++) sv('rect', { x: -170, y: -230 + i * 56, width: 330, height: 10, rx: 5, fill: '#d9d4ee' }, g);
  const cov = sv('g', {}, g); sv('rect', { x: -230, y: -310, width: 460, height: 620, rx: 18, fill: fill(defs, col) }, cov); sv('rect', { x: -230, y: -310, width: 34, height: 620, rx: 12, fill: dk(col, .3) }, cov);
  txt(cov, title, { x: 16, y: -60, 'font-size': 76, fill: '#fff' }); if (sub) txt(cov, sub, { x: 16, y: 10, 'font-size': 36, fill: lit(col, .6) }); if (year) txt(cov, year, { x: 16, y: 240, 'font-size': 56, fill: '#ffd84a' });
  const sh = sv('rect', { x: -180, y: -310, width: 60, height: 620, fill: '#fff', opacity: .12 }, cov);
  g.open = q => cov.setAttribute('transform', `translate(-230,0) scale(${(1 - .92 * E.ioC(clamp(q))).toFixed(3)},1) translate(230,0)`);
  g.tick = t => sh.setAttribute('x', (-180 + ((t * 120) % 520)).toFixed(1)); g.open(0); return g;
}

// ---------------- added 22 Dec 2026 (main22 Takealot): online shopping and delivery ----------------
/** a cardboard parcel with tape and a shipping label: g.open(q) lifts the flaps, g.tick(t) a small wobble; label text optional */
function parcel(L, { x = 960, y = 900, s = 1, w = 300, h = 220, col = '#d9a066', label = '', parent = null } = {}) {
  const defs = L.defs; const g = parent ? sv('g', {}, parent) : grp(L, x, y, s); if (parent) T(g, x, y, 0, s); g._x = x; g._y = y; g._s = s; groundShadow(g, defs, 0, 0, w * .62, 18, .35);
  const bx = sv('g', {}, g); sv('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 12, fill: fill(defs, col) }, bx);
  sv('rect', { x: -w / 2, y: -h, width: w, height: 16, rx: 6, fill: dk(col, .15) }, bx); sv('rect', { x: -22, y: -h, width: 44, height: h, fill: '#f1d9a8', opacity: .85 }, bx);
  if (label) { sv('rect', { x: w * .08, y: -h * .62, width: w * .36, height: h * .34, rx: 6, fill: '#fffdf6' }, bx); txt(bx, label, { x: w * .26, y: -h * .4, 'font-size': Math.min(42, h * .16), fill: '#1b1533' });
    for (let i = 0; i < 4; i++) sv('rect', { x: w * .11 + i * 9, y: -h * .36, width: 5, height: h * .1, fill: '#1b1533' }, bx); }
  const fl = [-1, 1].map(sd => sv('path', { d: `M0,${-h} L${sd * w / 2},${-h} L${sd * w / 2 * .92},${-h - 8}Z`, fill: dk(col, .1) }, g));
  g.open = q => fl.forEach((f, i) => { const k = E.outB(clamp(q)); const sd = i ? 1 : -1; f.setAttribute('d', `M0,${-h} L${sd * w / 2},${-h} L${sd * w / 2 * (.9 - .2 * k)},${-h - 8 - 120 * k}Z`); });
  g.tick = t => bx.setAttribute('transform', `rotate(${(Math.sin(t * 2.2) * .8).toFixed(2)})`); g.open(0); return g;
}
/** a generic delivery van (no company name or logo): side view, sliding door, g.tick(t, speed) spins the wheels and bounces; g.door(q) */
function van(L, { x = 960, y = 900, s = 1, col = '#f4f1ff', stripe = '#47e3ff', flip = false } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 4, 400, 28, .38); const bf = flip ? -1 : 1;
  const body = sv('g', { transform: `scale(${bf},1)` }, g); const rock = sv('g', {}, body);
  sv('path', { d: 'M-390,-70 L-390,-360 Q-386,-396 -350,-400 L150,-400 Q200,-398 230,-360 L330,-230 Q380,-215 386,-160 L386,-70Z', fill: fill(defs, col) }, rock);
  sv('rect', { x: -390, y: -170, width: 776, height: 30, fill: fill(defs, stripe) }, rock);
  sv('path', { d: 'M170,-370 L215,-370 Q230,-368 240,-352 L300,-250 L170,-250Z', fill: '#bfe9ff', opacity: .95 }, rock);
  const dr = sv('g', {}, rock); sv('rect', { x: -60, y: -380, width: 190, height: 300, rx: 12, fill: dk(col, .06) }, dr); sv('rect', { x: 100, y: -240, width: 14, height: 44, rx: 6, fill: '#9aa6c8' }, dr);
  const inside = sv('rect', { x: -60, y: -380, width: 0, height: 300, fill: '#2a2f55' }, rock);
  for (let i = 0; i < 3; i++) sv('rect', { x: -40 + i * 50, y: -150 - (i % 2) * 60, width: 46, height: 52, rx: 5, fill: '#d9a066', opacity: 0, class: 'bx' }, rock);
  sv('rect', { x: 360, y: -140, width: 26, height: 30, rx: 8, fill: '#ffe9a8' }, rock); sv('rect', { x: -394, y: -150, width: 22, height: 34, rx: 8, fill: '#ff4f6a' }, rock);
  const wheels = [-250, 250].map(wx => { const wg = sv('g', { transform: `translate(${wx},-66)` }, body); sv('circle', { cx: 0, cy: 0, r: 70, fill: '#1b1533' }, wg); sv('circle', { cx: 0, cy: 0, r: 34, fill: '#c9cbe8' }, wg);
    const sp = sv('g', {}, wg); for (let i = 0; i < 3; i++) sv('rect', { x: -4, y: -32, width: 8, height: 64, rx: 4, fill: '#8a8fb8', transform: `rotate(${i * 60})` }, sp); return sp; });
  g.tick = (t, speed = 0) => { rock.setAttribute('transform', `translate(0,${(Math.sin(t * 8) * (speed ? 3 : .8)).toFixed(2)})`); wheels.forEach(w => w.setAttribute('transform', `rotate(${((t * speed * 300) % 360).toFixed(1)})`)); };
  g.door = q => { const k = E.ioC(clamp(q)); dr.setAttribute('transform', `translate(${(-200 * k).toFixed(1)},0)`); inside.setAttribute('width', (190 * k).toFixed(1)); inside.setAttribute('x', (-60).toFixed(1)); rock.querySelectorAll('.bx').forEach(b => b.setAttribute('opacity', k > .6 ? 1 : 0)); };
  g.tick(0); g.door(0); return g;
}
/** a generic fuel pump (no fuel brand): a rolling litres/rand counter; g.set(rands) shows the amount, g.tick(t) pulses the light */
function pump(L, { x = 960, y = 900, s = 1, col = '#ff3d5a' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, 220, 24, .38);
  sv('rect', { x: -170, y: -640, width: 340, height: 640, rx: 34, fill: fill(defs, col) }, g); sv('rect', { x: -130, y: -580, width: 260, height: 170, rx: 18, fill: '#1b1533' }, g);
  g.num = txt(g, 'R0', { x: 0, y: -465, 'font-size': 92, fill: '#ffd84a' }); txt(g, 'TOTAL', { x: 0, y: -530, 'font-size': 30, fill: '#9aa6c8' });
  sv('rect', { x: -110, y: -360, width: 220, height: 120, rx: 14, fill: '#fffdf6' }, g); for (let i = 0; i < 3; i++) sv('rect', { x: -90, y: -340 + i * 34, width: 180, height: 16, rx: 8, fill: '#d9d4ee' }, g);
  const hose = sv('path', { d: 'M170,-420 Q300,-380 280,-160 Q270,-80 200,-60', fill: 'none', stroke: '#1b1533', 'stroke-width': 22, 'stroke-linecap': 'round' }, g);
  sv('rect', { x: 170, y: -480, width: 90, height: 150, rx: 20, fill: fill(defs, '#2a2f55') }, g); const lamp = sv('circle', { cx: 0, cy: -608, r: 14, fill: '#3fe68a' }, g);
  g.set = v => { g.num.textContent = 'R' + Math.round(v).toLocaleString('en-ZA').replace(/,/g, ' '); }; g.tick = t => lamp.setAttribute('opacity', (.5 + .5 * Math.sin(t * 5)).toFixed(2)); return g;
}
/** a front door with a step and a small light: a parcel can be put on the step (g.step is the group at the doormat); g.tick(t) */
function doorstep(L, { x = 960, y = 920, s = 1, col = '#3a4fd0', wall = '#ff8f3a' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s);
  sv('rect', { x: -420, y: -760, width: 840, height: 760, rx: 20, fill: fill(defs, wall) }, g); sv('rect', { x: -170, y: -620, width: 340, height: 600, rx: 16, fill: fill(defs, col) }, g);
  [[-130, -580], [10, -580], [-130, -330], [10, -330]].forEach(([a, b]) => sv('rect', { x: a, y: b, width: 120, height: 200, rx: 12, fill: lit(col, .12) }, g));
  sv('circle', { cx: 120, cy: -310, r: 16, fill: '#f7be33' }, g); sv('rect', { x: -260, y: -20, width: 520, height: 40, rx: 10, fill: fill(defs, '#c9cbe8') }, g);
  sv('rect', { x: -150, y: -26, width: 300, height: 14, rx: 6, fill: '#7a4a2a' }, g); const lamp = sv('circle', { cx: 250, cy: -560, r: 60, fill: orbFill(defs, '#ffe9a8', .9) }, g); sv('rect', { x: 236, y: -585, width: 28, height: 44, rx: 8, fill: '#fff3c4' }, g);
  g.step = sv('g', { transform: 'translate(0,-20)' }, g); g.tick = t => lamp.setAttribute('r', (60 + 6 * Math.sin(t * 2)).toFixed(1)); return g;
}
/** the free-delivery progress bar: a long rounded bar with a finish line at `line`; g.set(v) fills it to v (rand) and moves the cart marker;
 *  under the line the tag reads lineLabel; past the line the bar turns green */
function progress(L, { x = 960, y = 540, s = 1, w = 1300, max = 900, line = 750, lineLabel = 'FREE DELIVERY', col = '#ff8f3a', ok = '#3fe68a' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const X = v => -w / 2 + w * clamp(v / max);
  sv('rect', { x: -w / 2 - 10, y: -50, width: w + 20, height: 100, rx: 50, fill: '#000', opacity: .3 }, g); sv('rect', { x: -w / 2, y: -40, width: w, height: 80, rx: 40, fill: '#2a2f55' }, g);
  const bar = sv('rect', { x: -w / 2, y: -40, width: 0, height: 80, rx: 40, fill: fill(defs, col) }, g);
  const lx = X(line); for (let i = 0; i < 6; i++) sv('rect', { x: lx - 8, y: -110 + i * 36, width: 16, height: 22, rx: 4, fill: i % 2 ? '#1b1533' : '#ffffff' }, g);
  sv('rect', { x: lx - 150, y: 90, width: 300, height: 64, rx: 32, fill: '#ffffff' }, g); txt(g, lineLabel, { x: lx, y: 136, 'font-size': 36, fill: '#1b1533' });
  g.val = txt(g, '', { x: 0, y: -130, 'font-size': 64, fill: '#ffffff' });
  g.set = v => { const xx = X(v); bar.setAttribute('width', Math.max(0, xx + w / 2).toFixed(1)); bar.setAttribute('fill', v >= line ? fill(defs, ok) : fill(defs, col)); g.val.setAttribute('x', Math.min(xx, lx - 90).toFixed(1)); g.val.textContent = 'R' + Math.round(v); };
  g.set(0); return g;
}

// ---------------- added 24 Dec 2026 (main23 medical aid vs hospital plan vs gap cover): health cover ----------------
/** a generic private hospital (no hospital group name or logo, no red cross: the sign is a plain "H" tile): glass entrance, window rows that flicker,
 *  a canopy; g.tick(t) flickers the windows and pulses the sign */
function hospital(L, { x = 960, y = 940, s = 1, col = '#e9ecff', trim = '#3a8ad8', sign = 'H' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 6, 640, 40, .38); longShadow(g, defs, -560, -620, 1120, 620, { len: 300, a: .2 });
  sv('rect', { x: -560, y: -620, width: 1120, height: 620, rx: 26, fill: fill(defs, col) }, g); sv('rect', { x: -300, y: -820, width: 600, height: 220, rx: 22, fill: fill(defs, lit(col, .05)) }, g);
  sv('rect', { x: -560, y: -640, width: 1120, height: 34, rx: 12, fill: fill(defs, trim) }, g);
  const tile = sv('g', { transform: 'translate(0,-720)' }, g); sv('rect', { x: -80, y: -80, width: 160, height: 160, rx: 30, fill: fill(defs, trim) }, tile); txt(tile, sign, { x: 0, y: 52, 'font-size': 150, fill: '#ffffff' });
  const glow = sv('circle', { cx: 0, cy: -720, r: 150, fill: orbFill(defs, lit(trim, .4), .5) }, g); g.insertBefore(glow, tile);
  const wins = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) { if (r === 2 && c > 2 && c < 5) continue; wins.push(sv('rect', { x: -500 + c * 128, y: -560 + r * 150, width: 92, height: 96, rx: 12, fill: '#bfe9ff' }, g)); }
  sv('rect', { x: -130, y: -250, width: 260, height: 250, rx: 14, fill: '#2a4f7a' }, g); sv('rect', { x: -120, y: -240, width: 115, height: 240, rx: 8, fill: '#8fd6ff', opacity: .8 }, g); sv('rect', { x: 5, y: -240, width: 115, height: 240, rx: 8, fill: '#8fd6ff', opacity: .8 }, g);
  sv('path', { d: 'M-220,-270 L220,-270 L260,-310 L-260,-310Z', fill: fill(defs, trim) }, g);
  g.tick = t => { wins.forEach((w, i) => w.setAttribute('fill', noise1(i * 3.1 + t * .4) > .35 ? '#ffe9a8' : '#bfe9ff')); glow.setAttribute('r', (150 + 14 * Math.sin(t * 2)).toFixed(1)); }; g.tick(0); return g;
}
/** a hospital bed with a pillow, blanket and a drip stand: g.tick(t) drips the bag and moves the blanket (breathing) */
function bed(L, { x = 960, y = 900, s = 1, col = '#3a8ad8', sheet = '#ffffff' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, 470, 30, .35);
  [[-380], [380]].forEach(([wx]) => { sv('rect', { x: wx - 10, y: -200, width: 20, height: 170, fill: '#9aa6c8' }, g); sv('circle', { cx: wx, cy: -20, r: 22, fill: '#1b1533' }, g); });
  sv('rect', { x: -420, y: -260, width: 840, height: 70, rx: 20, fill: fill(defs, '#c9cbe8') }, g); sv('rect', { x: -440, y: -470, width: 40, height: 280, rx: 18, fill: fill(defs, col) }, g); sv('rect', { x: 400, y: -380, width: 40, height: 190, rx: 18, fill: fill(defs, col) }, g);
  sv('rect', { x: -400, y: -330, width: 800, height: 80, rx: 26, fill: fill(defs, sheet) }, g); sv('rect', { x: -390, y: -390, width: 190, height: 80, rx: 36, fill: '#ffffff' }, g);
  const bl = sv('rect', { x: -190, y: -360, width: 580, height: 90, rx: 34, fill: fill(defs, lit(col, .35)) }, g);
  const st = sv('g', { transform: 'translate(-520,0)' }, g); sv('rect', { x: -6, y: -760, width: 12, height: 740, fill: '#9aa6c8' }, st); sv('rect', { x: -60, y: -24, width: 120, height: 16, rx: 8, fill: '#9aa6c8' }, st);
  sv('rect', { x: -50, y: -760, width: 100, height: 140, rx: 30, fill: '#bfe9ff', opacity: .85 }, st); const lvl = sv('rect', { x: -44, y: -700, width: 88, height: 74, rx: 24, fill: '#7fd0ff' }, st);
  sv('path', { d: 'M0,-620 Q40,-500 140,-420 Q260,-360 330,-330', fill: 'none', stroke: '#e9ecff', 'stroke-width': 5, opacity: .8 }, st);
  const drop = sv('circle', { cx: 0, cy: -600, r: 7, fill: '#7fd0ff' }, st);
  g.tick = t => { const u = (t * .9) % 1; drop.setAttribute('cy', (-610 + u * 40).toFixed(1)); drop.setAttribute('opacity', (1 - u).toFixed(2)); bl.setAttribute('y', (-360 + Math.sin(t * 1.6) * 4).toFixed(1)); lvl.setAttribute('height', (74 - (t * .5) % 20).toFixed(1)); };
  g.tick(0); return g;
}
/** an envelope with a bill inside: g.open(q) lifts the flap and slides the letter up (title, amount in red); g.tick(t) small float */
function envelope(L, { x = 960, y = 700, s = 1, col = '#f4f1ff', title = 'ACCOUNT', amount = 'R20 000', amtCol = '#ff3d5a', w = 620, h = 400 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, h / 2 + 30, w * .5, 24, .3); const fl = sv('g', {}, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: fill(defs, dk(col, .08)) }, fl);
  const paper = sv('g', {}, fl); sv('rect', { x: -w / 2 + 40, y: -h / 2 + 20, width: w - 80, height: h - 40, rx: 14, fill: '#ffffff' }, paper);
  txt(paper, title, { x: 0, y: -h / 2 + 90, 'font-size': 48, fill: '#3a3550' }); for (let i = 0; i < 3; i++) sv('rect', { x: -w / 2 + 90, y: -h / 2 + 130 + i * 34, width: w - 180 - i * 60, height: 14, rx: 7, fill: '#d9d4ee' }, paper);
  g.amt = txt(paper, amount, { x: 0, y: -h / 2 + 315, 'font-size': 110, fill: amtCol });
  sv('path', { d: `M${-w / 2},${-h / 2 + 30} L0,${h * .12} L${w / 2},${-h / 2 + 30} L${w / 2},${h / 2} L${-w / 2},${h / 2}Z`, fill: fill(defs, col) }, fl);
  const flap = sv('path', { d: `M${-w / 2},${-h / 2} L0,${h * .1} L${w / 2},${-h / 2}Z`, fill: fill(defs, dk(col, .14)) }, fl);
  const front = flap.previousSibling; g.open = q => { const k = E.ioC(clamp(q)); if (k > .5) { if (flap.nextSibling !== paper) fl.insertBefore(flap, paper); } else if (flap.previousSibling !== front) fl.appendChild(flap); flap.setAttribute('transform', `translate(0,${-h / 2}) scale(1,${(1 - 2 * k).toFixed(3)}) translate(0,${h / 2})`); paper.setAttribute('transform', `translate(0,${(-h * .88 * E.outB(clamp((q - .35) / .65))).toFixed(1)})`); };
  g.tick = t => fl.setAttribute('transform', `translate(0,${(Math.sin(t * 1.8) * 6).toFixed(1)})`); g.open(0); return g;
}
/** an umbrella (cover): g.open(q) opens the canopy, g.tick(t) sways; label on the canopy; rain(t, n) adds falling drops outside it when drops is set */
function umbrella(L, { x = 960, y = 800, s = 1, col = '#ff5fa2', r = 420, label = '', drops = 0, seed = 3 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const body = sv('g', {}, g); const rr = rnd(seed);
  const rain = []; for (let i = 0; i < drops; i++) rain.push({ e: sv('rect', { x: 0, y: 0, width: 5, height: 34, rx: 3, fill: '#bfe9ff', opacity: .7 }, g), x: (rr() - .5) * r * 3.4, p: rr() });
  sv('rect', { x: -9, y: -r * .9, width: 18, height: r * 1.55, rx: 9, fill: '#2a2f55' }, body); sv('path', { d: `M0,${r * .62} Q0,${r * .82} -60,${r * .82} Q-100,${r * .8} -100,${r * .7}`, fill: 'none', stroke: '#2a2f55', 'stroke-width': 20, 'stroke-linecap': 'round' }, body);
  const can = sv('g', { transform: `translate(0,${-r * .8})` }, body);
  sv('path', { d: `M${-r},0 Q${-r},${-r * .9} 0,${-r * .95} Q${r},${-r * .9} ${r},0 Q${r * .75},-${r * .14} ${r * .5},0 Q${r * .25},-${r * .14} 0,0 Q${-r * .25},-${r * .14} ${-r * .5},0 Q${-r * .75},-${r * .14} ${-r},0Z`, fill: fill(defs, col) }, can);
  sv('path', { d: `M0,${-r * .95} Q${-r * .35},${-r * .5} ${-r * .5},0 M0,${-r * .95} Q${r * .35},${-r * .5} ${r * .5},0`, fill: 'none', stroke: dk(col, .2), 'stroke-width': 6 }, can);
  if (label) txt(can, label, { x: 0, y: -r * .4, 'font-size': Math.min(90, r * .2), fill: '#ffffff' });
  g.open = q => can.setAttribute('transform', `translate(0,${-r * .8}) scale(${(.12 + .88 * E.outB(clamp(q))).toFixed(3)},${(.5 + .5 * E.outB(clamp(q))).toFixed(3)})`);
  g.tick = t => { body.setAttribute('transform', `rotate(${(Math.sin(t * 1.3) * 3).toFixed(2)})`); rain.forEach((d, i) => { const u = (t * .8 + d.p) % 1; const yy = -r * 1.6 + u * r * 2.6; const inside = Math.abs(d.x) < r * .95 && yy > -r * 1.1; d.e.setAttribute('x', d.x.toFixed(1)); d.e.setAttribute('y', yy.toFixed(1)); d.e.setAttribute('opacity', inside ? 0 : .7); }); };
  g.open(1); g.tick(0); return g;
}
/** the gap diagram: a doctor's bill column next to what the cover pays. set({bill, pay, gapPaid}) in rand; max scales the height.
 *  The unpaid part glows red and is labelled; gapPaid fills it (gap cover) in green. Labels sit beside the columns, never on them. */
function gapBars(L, { x = 960, y = 900, s = 1, max = 32000, hmax = 640, w = 300, payLabel = 'COVER PAYS', gapLabel = 'YOU PAY', col = '#47e3ff', gapCol = '#ff3d5a', okCol = '#3fe68a' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 10, w * 1.2, 26, .35);
  const shell = sv('rect', { x: -w / 2, y: -hmax, width: w, height: hmax, rx: 26, fill: 'none', stroke: 'rgba(255,255,255,.35)', 'stroke-width': 5, 'stroke-dasharray': '18 12' }, g);
  const payR = sv('rect', { x: -w / 2, y: 0, width: w, height: 0, rx: 26, fill: fill(defs, col) }, g); const gapR = sv('rect', { x: -w / 2, y: 0, width: w, height: 0, rx: 26, fill: fill(defs, gapCol) }, g);
  const gapOk = sv('rect', { x: -w / 2, y: 0, width: w, height: 0, rx: 26, fill: fill(defs, okCol) }, g);
  const stripes = sv('g', { opacity: .35 }, g); for (let i = 0; i < 14; i++) sv('rect', { x: -w / 2 + i * 44 - 200, y: 0, width: 18, height: 2000, fill: '#ffffff', transform: 'skewX(-30)' }, stripes);
  const cp = 'gb' + (window.__gbN = (window.__gbN || 0) + 1); const clip = sv('clipPath', { id: cp }, defs); const clipR = sv('rect', { x: -w / 2, y: 0, width: w, height: 0, rx: 26 }, clip); stripes.setAttribute('clip-path', `url(#${cp})`);
  const lp = txt(g, payLabel, { x: w / 2 + 40, y: 0, 'font-size': 46, fill: '#ffffff', 'text-anchor': 'start' }); const vp = txt(g, '', { x: w / 2 + 40, y: 0, 'font-size': 64, fill: col, 'text-anchor': 'start' });
  const lg = txt(g, gapLabel, { x: w / 2 + 40, y: 0, 'font-size': 46, fill: '#ffffff', 'text-anchor': 'start' }); const vg = txt(g, '', { x: w / 2 + 40, y: 0, 'font-size': 64, fill: gapCol, 'text-anchor': 'start' });
  const R = v => 'R' + Math.round(v).toLocaleString('en-ZA').replace(/[,\u00a0]/g, ' ');
  g.set = ({ bill = 0, pay = 0, gapPaid = 0 } = {}) => { const H = v => hmax * clamp(v / max); const hp = H(Math.min(pay, bill)), hb = H(bill), hg = H(Math.max(0, bill - pay)) * clamp(gapPaid);
    payR.setAttribute('y', (-hp).toFixed(1)); payR.setAttribute('height', hp.toFixed(1)); gapR.setAttribute('y', (-hb).toFixed(1)); gapR.setAttribute('height', Math.max(0, hb - hp + 20).toFixed(1));
    gapOk.setAttribute('y', (-hp - hg).toFixed(1)); gapOk.setAttribute('height', hg > 1 ? (hg + 20).toFixed(1) : 0); clipR.setAttribute('y', (-hb).toFixed(1)); clipR.setAttribute('height', Math.max(0, hb - hp - hg).toFixed(1));
    const ym = -hp / 2; lp.setAttribute('y', (ym - 10).toFixed(1)); vp.setAttribute('y', (ym + 60).toFixed(1)); vp.textContent = R(pay); lp.setAttribute('opacity', pay > 0 ? 1 : 0); vp.setAttribute('opacity', pay > 0 ? 1 : 0);
    const gm = -(hp + hb) / 2; const gv = bill - pay; lg.setAttribute('y', (Math.min(gm, ym - 150) - 10).toFixed(1)); vg.setAttribute('y', (Math.min(gm, ym - 150) + 60).toFixed(1)); vg.textContent = gapPaid >= .99 ? 'R0' : R(gv * (1 - clamp(gapPaid)));
    vg.setAttribute('fill', gapPaid >= .99 ? okCol : gapCol); lg.setAttribute('opacity', gv > 0 ? 1 : 0); vg.setAttribute('opacity', gv > 0 ? 1 : 0); };
  g.tick = t => stripes.setAttribute('transform', `translate(${((t * 30) % 44).toFixed(1)},0)`); g.set({}); return g;
}
/** two cliffs with a gap between them (the specialist gap); g.build(q) lays planks across (gap cover as a bridge); g.tick(t) sways the planks */
function bridge(L, { x = 960, y = 760, s = 1, gap = 700, col = '#ff8f3a', plank = '#3fe68a', left = '', right = '' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s);
  [[-1, left], [1, right]].forEach(([sd, lab]) => { const cx = sd * (gap / 2 + 330); sv('path', { d: `M${cx - 330},0 L${cx + 330},0 L${cx + 330 - sd * 0},420 L${cx - 330},420Z`, fill: fill(defs, col) }, g);
    sv('rect', { x: cx - 330, y: -24, width: 660, height: 40, rx: 16, fill: fill(defs, lit(col, .2)) }, g); if (lab) txt(g, lab, { x: cx, y: 150, 'font-size': 54, fill: '#ffffff' }); });
  const n = 9; const pl = []; for (let i = 0; i < n; i++) pl.push(sv('rect', { x: -gap / 2 + i * gap / n + 4, y: -22, width: gap / n - 8, height: 34, rx: 8, fill: fill(defs, plank), opacity: 0 }, g));
  const rope = sv('path', { d: '', fill: 'none', stroke: '#ffe9c4', 'stroke-width': 7, opacity: 0 }, g);
  let built = 0; g.build = q => { built = clamp(q); pl.forEach((p, i) => p.setAttribute('opacity', built * n > i ? 1 : 0)); rope.setAttribute('opacity', built > .99 ? 1 : 0); };
  g.tick = t => { pl.forEach((p, i) => { const sag = Math.sin(Math.PI * (i + .5) / n) * 26 * (1 + .15 * Math.sin(t * 2)); p.setAttribute('transform', `translate(0,${sag.toFixed(1)})`); }); rope.setAttribute('d', `M${-gap / 2},-90 Q0,${(-20 + 10 * Math.sin(t * 2)).toFixed(1)} ${gap / 2},-90`); };
  g.build(0); g.tick(0); return g;
}
/** a generic stethoscope lying in a loop; g.tick(t) glints the chest piece */
function stetho(L, { x = 960, y = 700, s = 1, col = '#2a2f55' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 230, 300, 26, .3);
  sv('path', { d: 'M-200,-260 Q-260,-40 -120,60 Q0,140 60,40 Q120,-60 220,30 Q300,120 240,220', fill: 'none', stroke: col, 'stroke-width': 28, 'stroke-linecap': 'round' }, g);
  sv('path', { d: 'M-200,-260 Q-190,-330 -140,-330 M-200,-260 Q-260,-330 -300,-300', fill: 'none', stroke: '#9aa6c8', 'stroke-width': 14, 'stroke-linecap': 'round' }, g);
  sv('circle', { cx: 240, cy: 250, r: 70, fill: fill(defs, '#c9cbe8') }, g); sv('circle', { cx: 240, cy: 250, r: 46, fill: '#e9ecff' }, g);
  const gl = sv('circle', { cx: 222, cy: 232, r: 14, fill: '#ffffff' }, g); g.tick = t => gl.setAttribute('opacity', (.4 + .6 * Math.abs(Math.sin(t * 1.5))).toFixed(2)); return g;
}

// ---------------- added 27 Dec 2026 (main24 bread and inflation): food-price and savings props ----------------
/** a sliced loaf in a clear bag with a twist tie (generic, no brand). kind 'white' | 'brown'. g.keep(q) keeps a share of the slices
    (the rest slide off and fade: what a fixed amount of money still buys), g.tick(t) shimmers the bag. */
function loaf(L, { x = 960, y = 800, s = 1, kind = 'white', slices = 10, bag = true, w = 560, h = 300 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 8, w * .58, 26, .35);
  const crust = kind === 'brown' ? '#8a4f24' : '#d9903f', crumb = kind === 'brown' ? '#c89a62' : '#fff1cf';
  const body = (x0, x1) => `M${x0},0 L${x0},${-h * .62} C${x0},${-h * 1.02} ${x0 + (x1 - x0) * .2},${-h * 1.04} ${(x0 + x1) / 2},${-h * 1.04} C${x1 - (x1 - x0) * .2},${-h * 1.04} ${x1},${-h * 1.02} ${x1},${-h * .62} L${x1},0Z`;
  const cp = C.uid('lf'); const clip = sv('clipPath', { id: cp }, defs); const cr = sv('rect', { x: -w / 2 - 4, y: -h * 1.2, width: w + 8, height: h * 1.3 }, clip);
  const lg = sv('g', { 'clip-path': `url(#${cp})` }, g);
  sv('path', { d: body(-w / 2, w / 2), fill: fill(defs, crust) }, lg);
  sv('path', { d: `M${-w / 2 + 26},${-h * .12} L${w / 2 - 26},${-h * .12}`, stroke: dk(crust, .25), 'stroke-width': 10, opacity: .35, 'stroke-linecap': 'round' }, lg);
  for (let i = 1; i < slices; i++) { const xx = -w / 2 + i * w / slices; sv('path', { d: `M${xx},${-h * .04} L${xx},${-h * .9}`, stroke: dk(crust, .3), 'stroke-width': 4, opacity: .45 }, lg); }
  sv('path', { d: `M${-w / 2 + 40},${-h * .86} Q0,${-h * 1.0} ${w / 2 - 40},${-h * .86}`, stroke: lit(crust, .45), 'stroke-width': 16, fill: 'none', 'stroke-linecap': 'round', opacity: .55 }, lg);
  const face = sv('g', {}, g); sv('path', { d: body(-26, 26), fill: dk(crust, .1) }, face); sv('path', { d: `M-18,-8 L-18,${-h * .6} C-18,${-h * .92} -8,${-h * .95} 0,${-h * .95} C8,${-h * .95} 18,${-h * .92} 18,${-h * .6} L18,-8Z`, fill: crumb }, face);
  const off = []; for (let i = 0; i < 3; i++) { const e = sv('g', {}, g); sv('rect', { x: -10, y: -h * .9, width: 20, height: h * .88, rx: 9, fill: crumb, stroke: crust, 'stroke-width': 7 }, e); off.push(e); }
  let shine = null;
  if (bag) { sv('rect', { x: -w / 2 - 24, y: -h - 34, width: w + 100, height: h + 44, rx: 44, fill: '#e8f6ff', opacity: .14 }, g);
    sv('rect', { x: w / 2 + 70, y: -h / 2 - 34, width: 26, height: 46, rx: 8, fill: '#ffd84a' }, g);
    shine = sv('rect', { x: -w / 2, y: -h - 26, width: 70, height: h + 28, rx: 30, fill: '#ffffff', opacity: .16 }, g); }
  g.keep = q => { q = clamp(q); const ww = w * q; cr.setAttribute('width', (ww + 4).toFixed(1)); const ex = -w / 2 + ww;
    face.setAttribute('transform', `translate(${(ex - 4).toFixed(1)},0)`); face.setAttribute('opacity', q < .995 ? 1 : 0);
    off.forEach((e, i) => { const k = clamp((1 - q) * 6 - i * .6); e.setAttribute('opacity', (k * (1 - clamp((1 - q) * 2 - .6))).toFixed(2)); e.setAttribute('transform', `translate(${(ex + 50 + i * 60).toFixed(1)},${(k * 20).toFixed(1)}) rotate(${(k * (25 + i * 15)).toFixed(1)},0,0)`); }); };
  g.tick = t => { if (shine) shine.setAttribute('x', (-w / 2 + ((t * 120) % (w + 200)) - 100).toFixed(1)); };
  g.keep(1); return g;
}
/** a round biscuit tin with a lid (where cash "sits still"). g.open(q) lifts the lid, g.tick(t) glints; put a note in g.inside */
function tin(L, { x = 960, y = 820, s = 1, col = '#3a8ad8', band = '#ffd84a', r = 260, h = 220 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, r * 1.05, 26, .35);
  sv('path', { d: `M${-r},${-h} L${-r},0 A${r},${r * .28} 0 0 0 ${r},0 L${r},${-h}Z`, fill: fill(defs, col) }, g);
  sv('rect', { x: -r, y: -h * .62, width: r * 2, height: 34, fill: band, opacity: .9 }, g);
  sv('ellipse', { cx: 0, cy: -h, rx: r, ry: r * .28, fill: dk(col, .45) }, g);
  g.inside = sv('g', { transform: `translate(0,${-h - 10})` }, g);
  const lid = sv('g', {}, g); sv('ellipse', { cx: 0, cy: -h - 6, rx: r * 1.04, ry: r * .3, fill: fill(defs, lit(col, .12)) }, lid);
  sv('rect', { x: -r * 1.04, y: -h - 36, width: r * 2.08, height: 30, fill: dk(col, .1) }, lid); sv('ellipse', { cx: 0, cy: -h - 36, rx: r * 1.04, ry: r * .3, fill: fill(defs, lit(col, .22)) }, lid);
  sv('ellipse', { cx: 0, cy: -h - 36, rx: r * .55, ry: r * .14, fill: 'none', stroke: band, 'stroke-width': 10 }, lid);
  const gl = sv('ellipse', { cx: -r * .55, cy: -h * .5, rx: 18, ry: 60, fill: '#fff', opacity: .3 }, g);
  g.open = q => { const k = E.outB(clamp(q)); lid.setAttribute('transform', `translate(${(k * r * .9).toFixed(1)},${(-k * r * .7).toFixed(1)}) rotate(${(k * 28).toFixed(1)},0,${-h})`); };
  g.tick = t => gl.setAttribute('opacity', (.15 + .25 * Math.abs(Math.sin(t * 1.2))).toFixed(2));
  g.open(0); return g;
}
/** a strip of wheat stalks that sway in the wind (field shots). g.tick(t) */
function wheat(L, { x = 960, y = 1000, s = 1, n = 18, w = 1400, h = 420, col = '#f2c14e', seed = 5 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const rr = rnd(seed); const st = [];
  for (let i = 0; i < n; i++) { const e = sv('g', {}, g); const xx = -w / 2 + (i + .5) * w / n + (rr() - .5) * 30; const hh = h * (.75 + rr() * .35);
    sv('path', { d: `M0,0 Q6,${-hh * .5} 0,${-hh}`, stroke: dk(col, .25), 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, e);
    for (let k = 0; k < 6; k++) { const yy = -hh + k * 26; [-1, 1].forEach(sd => sv('ellipse', { cx: sd * 12, cy: yy, rx: 10, ry: 20, fill: fill(defs, k % 2 ? col : lit(col, .15)), transform: `rotate(${sd * 28},${sd * 12},${yy})` }, e)); }
    sv('path', { d: `M0,${-hh - 10} l-8,-60 M0,${-hh - 10} l8,-60`, stroke: lit(col, .3), 'stroke-width': 3 }, e);
    st.push({ e, xx, ph: rr() * 6 }); }
  g.tick = t => st.forEach(o => o.e.setAttribute('transform', `translate(${o.xx.toFixed(1)},0) rotate(${(Math.sin(t * 1.4 + o.ph + o.xx * .004) * 5).toFixed(2)})`));
  g.tick(0); return g;
}
/** a flour mill: two silos and a mill house with a turning gear and puffs of flour. g.tick(t) */
function mill(L, { x = 960, y = 980, s = 1, col = '#e9e4ff', roof = '#3a8ad8' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, 520, 34, .35);
  [-360, -200].forEach(xx => { sv('rect', { x: xx - 70, y: -560, width: 140, height: 560, rx: 20, fill: fill(defs, dk(col, .05)) }, g); sv('ellipse', { cx: xx, cy: -560, rx: 70, ry: 26, fill: fill(defs, lit(roof, .2)) }, g); for (let k = 1; k < 5; k++) sv('rect', { x: xx - 70, y: -560 + k * 110, width: 140, height: 8, fill: dk(col, .18) }, g); });
  sv('rect', { x: -120, y: -400, width: 520, height: 400, rx: 18, fill: fill(defs, col) }, g); sv('path', { d: 'M-140,-400 L140,-520 L420,-400Z', fill: fill(defs, roof) }, g);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) sv('rect', { x: -80 + c * 120, y: -330 + r * 130, width: 70, height: 80, rx: 10, fill: '#ffd84a', opacity: .85 }, g);
  const gear = sv('g', { transform: 'translate(300,-470)' }, g); for (let k = 0; k < 8; k++) sv('rect', { x: -14, y: -80, width: 28, height: 50, rx: 6, fill: dk(roof, .2), transform: `rotate(${k * 45})` }, gear); sv('circle', { r: 52, fill: fill(defs, dk(roof, .1)) }, gear); sv('circle', { r: 16, fill: '#fff' }, gear);
  const puffs = [0, 1, 2, 3].map(i => sv('circle', { cx: 0, cy: 0, r: 30, fill: '#ffffff', opacity: .5 }, g));
  g.tick = t => { gear.setAttribute('transform', `translate(300,-470) rotate(${(t * 40) % 360})`); puffs.forEach((p, i) => { const u = (t * .45 + i / 4) % 1; p.setAttribute('cx', (-280 + u * 60).toFixed(1)); p.setAttribute('cy', (-600 - u * 220).toFixed(1)); p.setAttribute('r', (20 + u * 60).toFixed(1)); p.setAttribute('opacity', ((1 - u) * .5).toFixed(2)); }); };
  g.tick(0); return g;
}
/** a bakery oven with a glowing window and loaves on a tray. g.tick(t) pulses the heat, g.bake(q) browns the loaves */
function oven(L, { x = 960, y = 960, s = 1, col = '#c9cbe8', heat = '#ff8f3a' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 0, 460, 30, .35);
  sv('rect', { x: -420, y: -640, width: 840, height: 640, rx: 40, fill: fill(defs, col) }, g); sv('rect', { x: -420, y: -700, width: 840, height: 90, rx: 30, fill: fill(defs, dk(col, .2)) }, g);
  [-300, -200, -100].forEach((xx, i) => sv('circle', { cx: xx, cy: -655, r: 22, fill: ['#3fe68a', '#ffd84a', '#ff3d5a'][i] }, g));
  const win = sv('rect', { x: -330, y: -540, width: 660, height: 380, rx: 30, fill: heat, opacity: .85 }, g);
  const glow = sv('rect', { x: -330, y: -540, width: 660, height: 380, rx: 30, fill: orbFill(defs, '#ffe08a'), opacity: .5 }, g);
  const loaves = [-200, 0, 200].map(xx => sv('path', { d: `M${xx - 80},-220 L${xx - 80},-290 Q${xx},-360 ${xx + 80},-290 L${xx + 80},-220Z`, fill: '#ffe7b0' }, g));
  sv('rect', { x: -320, y: -222, width: 640, height: 14, rx: 7, fill: '#5a5f80' }, g); sv('rect', { x: -360, y: -120, width: 720, height: 40, rx: 20, fill: fill(defs, dk(col, .15)) }, g);
  g.bake = q => loaves.forEach(l => l.setAttribute('fill', mix('#ffe7b0', '#c97a2e', clamp(q))));
  g.tick = t => { glow.setAttribute('opacity', (.35 + .25 * Math.sin(t * 2.2)).toFixed(2)); win.setAttribute('opacity', (.8 + .1 * Math.sin(t * 3.1)).toFixed(2)); };
  g.bake(.6); g.tick(0); return g;
}
/** the loaf's price built up stop by stop: a stacked column (bottom first) with labels to the right. parts: [{label, val, col, h}] (h = height share).
    g.set(q) reveals the parts in order (q 0-1), g.tick(t) breathes the top. Labels never overlap: each sits at its own block's middle. */
function priceStack(L, { x = 760, y = 960, s = 1, w = 260, H = 720, parts = [], total = '' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, 6, w * .7, 20, .3);
  const sum = parts.reduce((a, p) => a + (p.h || 1), 0); let yy = 0; const blocks = [];
  sv('rect', { x: -w / 2, y: -H, width: w, height: H, rx: 24, fill: 'none', stroke: '#ffffff', 'stroke-width': 4, 'stroke-dasharray': '14 12', opacity: .35 }, g);
  parts.forEach((p, i) => { const hh = H * (p.h || 1) / sum; const e = sv('g', {}, g);
    sv('rect', { x: -w / 2, y: -yy - hh, width: w, height: hh - 6, rx: 18, fill: fill(defs, p.col) }, e);
    const lab = sv('g', {}, e); txt(lab, p.label, { x: w / 2 + 40, y: -yy - hh / 2 + (p.val ? -6 : 14), 'font-size': 44, fill: '#ffffff', 'text-anchor': 'start' });
    if (p.val) txt(lab, p.val, { x: w / 2 + 40, y: -yy - hh / 2 + 46, 'font-size': 40, fill: p.col === '#ffffff' ? '#ffd84a' : lit(p.col, .35), 'text-anchor': 'start' });
    blocks.push({ e, hh, y0: yy }); yy += hh; });
  const tt = total ? txt(g, total, { x: 0, y: -H - 40, 'font-size': 78, fill: '#ffd84a' }) : null;
  g.set = q => { blocks.forEach((b, i) => { const v = clamp(q * blocks.length - i); b.e.setAttribute('opacity', v.toFixed(3)); b.e.setAttribute('transform', `translate(0,${(-(1 - E.outB(v)) * 60).toFixed(1)})`); }); if (tt) tt.setAttribute('opacity', clamp(q * blocks.length - blocks.length + .5).toFixed(2)); };
  g.tick = t => { if (tt) tt.setAttribute('transform', `translate(0,${(Math.sin(t * 2) * 4).toFixed(1)})`); };
  g.set(1); return g;
}
/** two (or more) rate bars side by side: e.g. YOUR INTEREST vs INFLATION. bars: [{label, val (number, %), col}]. g.set(q) grows them,
    g.verdict(text, col) writes a pill above; values print as "5.4%". Max sets the scale. */
function rateBars(L, { x = 960, y = 900, s = 1, bars = [], max = 8, H = 520, w = 200, gap = 120 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const n = bars.length; const tot = n * w + (n - 1) * gap; const els = [];
  sv('rect', { x: -tot / 2 - 40, y: -4, width: tot + 80, height: 10, rx: 5, fill: '#ffffff', opacity: .5 }, g);
  bars.forEach((b, i) => { const xx = -tot / 2 + i * (w + gap); const hh = H * b.val / max;
    const r = sv('rect', { x: xx, y: 0, width: w, height: 0, rx: 22, fill: fill(defs, b.col) }, g);
    const v = txt(g, (b.text || ((b.val > 0 && b.plus ? '+' : '') + b.val.toFixed(b.val % 1 ? (String(b.val).split('.')[1] || '').length : 0) + '%')), { x: xx + w / 2, y: -20, 'font-size': 70, fill: b.vcol || '#ffffff' });
    txt(g, b.label, { x: xx + w / 2, y: hh < 0 ? -40 : 70, 'font-size': 38, fill: '#ffffff' }); els.push({ r, v, hh }); });
  g.set = q => els.forEach((e, i) => { const k = E.outC(clamp(q * 1.25 - i * .25)); const hh = Math.abs(e.hh) * k; if (e.hh >= 0) { e.r.setAttribute('y', (-hh).toFixed(1)); e.v.setAttribute('y', (-hh - 26).toFixed(1)); } else { e.r.setAttribute('y', '6'); e.v.setAttribute('y', (hh + 80).toFixed(1)); } e.r.setAttribute('height', hh.toFixed(1)); e.v.setAttribute('opacity', k.toFixed(2)); });
  g.set(1); return g;
}

// ---------------- added 29 Dec 2026 (main25 provisional tax): side-hustle and tax props ----------------
/** a photographer's camera (generic, no brand): flash(q) fires the flash burst (0..1), tick(t) turns a glint across the lens */
function camera(L, { x = 960, y = 540, s = 1, col = '#2a2f4a', strap = '#ff5fa2', parent = null } = {}) {
  const defs = L.defs; const g = parent ? sv('g', {}, parent) : grp(L, x, y, s); if (parent) T(g, x, y, 0, s);
  groundShadow(g, defs, 0, 190, 230, 30, .3);
  sv('path', { d: 'M-250,-40 Q-300,120 -200,170 M250,-40 Q300,120 200,170', stroke: strap, 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round' }, g);
  sv('rect', { x: -110, y: -170, width: 150, height: 70, rx: 18, fill: fill(defs, dk(col, .1)) }, g);
  const fl = sv('rect', { x: 70, y: -150, width: 80, height: 46, rx: 10, fill: '#e9f4ff' }, g);
  sv('rect', { x: -250, y: -120, width: 500, height: 300, rx: 46, fill: fill(defs, col) }, g);
  sv('rect', { x: -250, y: -120, width: 500, height: 18, rx: 9, fill: lit(col, .35), opacity: .6 }, g);
  sv('rect', { x: -250, y: -40, width: 70, height: 200, rx: 30, fill: dk(col, .25) }, g);
  sv('circle', { cx: 170, cy: -60, r: 16, fill: '#ff3d5a' }, g);
  sv('circle', { cx: 20, cy: 40, r: 128, fill: ballFill(defs, '#4a4f6a') }, g);
  sv('circle', { cx: 20, cy: 40, r: 98, fill: '#11142a' }, g);
  sv('circle', { cx: 20, cy: 40, r: 70, fill: ballFill(defs, '#2a4fd0') }, g);
  sv('circle', { cx: 20, cy: 40, r: 34, fill: '#0a0c1c' }, g);
  const gl = sv('g', {}, g); sv('ellipse', { cx: 0, cy: -48, rx: 26, ry: 12, fill: '#ffffff', opacity: .55 }, gl);
  const burst = sv('g', { opacity: 0 }, g); sv('circle', { cx: 110, cy: -127, r: 260, fill: orbFill(defs, '#ffffff', .9) }, burst);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; sv('rect', { x: 110 + Math.cos(a) * 90 - 6, y: -127 + Math.sin(a) * 90 - 40, width: 12, height: 80, rx: 6, fill: '#fff8d8', transform: `rotate(${(a * 180 / Math.PI + 90).toFixed(1)},${(110 + Math.cos(a) * 90).toFixed(1)},${(-127 + Math.sin(a) * 90).toFixed(1)})` }, burst); }
  g.flash = q => { const k = q <= 0 || q >= 1 ? 0 : Math.sin(q * Math.PI); burst.setAttribute('opacity', k.toFixed(3)); fl.setAttribute('fill', k > .1 ? '#ffffff' : '#e9f4ff'); };
  g.tick = t => gl.setAttribute('transform', `translate(20,40) rotate(${(-40 + Math.sin(t * .9) * 30).toFixed(1)})`);
  g.flash(0); return g;
}
/** the income-tax staircase: brackets as steps (width = size of the bracket, height = rate). steps [{to, rate, col}].
 *  set(q) builds the steps left to right; fill(base, extra, q) pours the salary (blue) and the extra income (gold) along the floor of
 *  the steps up to base + extra; hl(i) lifts and outlines step i; tick(t) pulses the highlight. Labels sit on the step faces. */
function taxStairs(L, { x = 960, y = 880, s = 1, W = 1500, k = 15, steps = [], max = null, baseCol = '#47e3ff', extraCol = '#f7be33', fmt = v => 'R' + Math.round(v).toLocaleString('en-ZA').replace(/[,\u00a0]/g, ' ') } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const top = max || steps[steps.length - 1].to; const sc = W / top; let x0 = -W / 2, prev = 0;
  const els = steps.map((st, i) => { const w = (st.to - prev) * sc, h = st.rate * k; const e = sv('g', {}, g);
    const r = sv('rect', { x: x0, y: -h, width: w - 8, height: h, rx: 16, fill: fill(defs, st.col || ['#5a6ad8', '#8a5ad8', '#c24a9a', '#e0604a'][i % 4]) }, e);
    sv('rect', { x: x0, y: -h, width: w - 8, height: 12, rx: 6, fill: '#ffffff', opacity: .3 }, e);
    const rt = txt(e, st.rate + '%', { x: x0 + (w - 8) / 2, y: -h + Math.min(90, h * .62), 'font-size': Math.min(84, Math.max(48, w * .3)), fill: '#ffffff' });
    const lb = txt(e, 'UP TO ' + fmt(st.to), { x: x0 + (w - 8) / 2, y: 54, 'font-size': 30, fill: '#ffffff', opacity: .85 });
    const ring = sv('rect', { x: x0 - 8, y: -h - 8, width: w + 8, height: h + 16, rx: 20, fill: 'none', stroke: extraCol, 'stroke-width': 8, opacity: 0 }, e);
    const o = { e, r, x0, w, h, ring, lo: prev, hi: st.to }; x0 += w; prev = st.to; return o; });
  const pour = sv('g', {}, g); const fb = sv('rect', { x: -W / 2, y: -26, width: 0, height: 26, rx: 13, fill: baseCol }, pour); const fx = sv('rect', { x: -W / 2, y: -26, width: 0, height: 26, rx: 13, fill: extraCol }, pour);
  const tagB = txt(pour, '', { x: 0, y: -40, 'font-size': 34, fill: baseCol }); const tagX = txt(pour, '', { x: 0, y: -40, 'font-size': 34, fill: extraCol });
  let hlI = -1;
  g.set = q => els.forEach((o, i) => { const kk = E.outB(clamp(q * els.length - i)); o.e.setAttribute('opacity', kk > 0 ? 1 : 0); o.e.setAttribute('transform', `translate(0,${((1 - kk) * 60).toFixed(1)})`); });
  g.fill = (base, extra = 0, q = 1, labels = true) => { const b = Math.min(base, top) * sc, e = Math.min(base + extra, top) * sc - b; const kb = clamp(q * 2), ke = clamp(q * 2 - 1);
    fb.setAttribute('width', Math.max(0, b * kb).toFixed(1)); fx.setAttribute('x', (-W / 2 + b).toFixed(1)); fx.setAttribute('width', Math.max(0, e * ke).toFixed(1));
    tagB.textContent = labels && kb > .95 ? fmt(base) : ''; tagB.setAttribute('x', (-W / 2 + b / 2).toFixed(1)); tagB.setAttribute('y', '-44');
    tagX.textContent = labels && extra && ke > .95 ? '+ ' + fmt(extra) : ''; tagX.setAttribute('x', (-W / 2 + b + Math.max(e / 2, 90)).toFixed(1)); tagX.setAttribute('y', '-96');
    };
  g.hl = i => { hlI = i; els.forEach((o, j) => o.ring.setAttribute('opacity', j === i ? 1 : 0)); };
  g.tick = t => { if (hlI >= 0) els[hlI].ring.setAttribute('opacity', (.6 + .4 * Math.sin(t * 4)).toFixed(2)); };
  g.set(1); g.fill(0, 0, 0); return g;
}
/** a wall calendar page: month band, big day number, weekday, a dot grid of days; circle(q) draws a ring round the day; tick(t) sways it on its pin */
function wallCal(L, { x = 960, y = 540, s = 1, month = 'FEBRUARY', day = '26', wd = 'FRIDAY', col = '#ff3d5a', ring = '#ff3d5a', note = '', w = 520, h = 600 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const body = sv('g', {}, g);
  longShadow(body, defs, -w / 2, -h / 2, w, h, { len: 200, a: .22 });
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 30, fill: fill(defs, '#f6f4ff', { k: .08 }) }, body);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: 130, rx: 30, fill: fill(defs, col) }, body); sv('rect', { x: -w / 2, y: -h / 2 + 90, width: w, height: 40, fill: col }, body);
  [-1, 1].forEach(sg => { sv('circle', { cx: sg * w * .28, cy: -h / 2, r: 18, fill: '#2a2f4a' }, body); sv('rect', { x: sg * w * .28 - 6, y: -h / 2 - 34, width: 12, height: 44, rx: 6, fill: '#8a8fb8' }, body); });
  txt(body, month, { x: 0, y: -h / 2 + 92, 'font-size': 64, fill: '#ffffff', 'letter-spacing': 3 });
  txt(body, day, { x: 0, y: 100, 'font-size': 250, fill: '#1b1533' }); txt(body, wd, { x: 0, y: 214, 'font-size': 48, fill: '#6a6488', 'letter-spacing': 4 });
  if (note) txt(body, note, { x: 0, y: h / 2 - 34, 'font-size': 34, fill: col });
  const rg = sv('ellipse', { cx: 0, cy: 18, rx: 190, ry: 136, fill: 'none', stroke: ring, 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-dasharray': 1100, 'stroke-dashoffset': 1100, transform: 'rotate(-10,0,18)' }, body);
  g.circle = q => rg.setAttribute('stroke-dashoffset', (1100 * (1 - E.ioC(clamp(q)))).toFixed(1));
  g.tick = t => body.setAttribute('transform', `rotate(${(Math.sin(t * 1.1) * 1.6).toFixed(2)},0,${-h / 2})`);
  g.circle(0); return g;
}

// ---------------- added 31 Dec 2026 (main26 card tap): card-payment props ----------------
/** a generic handheld card machine (no brand): screen with an amount, a contactless mark, keypad, printer slot.
 *  screen(state, amount): state 'amount' | 'tap' | 'wait' | 'ok' | 'pin' | 'no'; waves(q) pulses the contactless arcs (0..1 loop phase or -1 off);
 *  tick(t) blinks the status light. col = body colour. */
function cardMachine(L, { x = 960, y = 540, s = 1, col = '#23284a', amount = 'R200', state = 'amount', w = 330, h = 560, parent = null } = {}) {
  const defs = L.defs; const g = parent ? sv('g', {}, parent) : grp(L, x, y, s); if (parent) T(g, x, y, 0, s);
  groundShadow(g, defs, 0, h / 2 + 24, w * .55, 26, .3);
  sv('rect', { x: -w * .32, y: -h / 2 - 34, width: w * .64, height: 50, rx: 14, fill: dk(col, .2) }, g);
  const paper = sv('rect', { x: -w * .26, y: -h / 2 - 34, width: w * .52, height: 0, rx: 6, fill: '#f4f2ea' }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 56, fill: fill(defs, col) }, g);
  sv('rect', { x: -w / 2 + 10, y: -h / 2 + 8, width: w - 20, height: 14, rx: 7, fill: lit(col, .35), opacity: .5 }, g);
  const sw = w - 56, sh = h * .4, sx = -sw / 2, sy = -h / 2 + 40;
  const scr = sv('rect', { x: sx, y: sy, width: sw, height: sh, rx: 22, fill: '#eaf6ff' }, g);
  const top = txt(g, '', { x: 0, y: sy + 58, 'font-size': 32, fill: '#4a5478', 'letter-spacing': 2 });
  const mid = txt(g, '', { x: 0, y: sy + sh * .62, 'font-size': 84, fill: '#141a38' });
  const icon = sv('g', { transform: `translate(0,${sy + sh * .6})` }, g);
  const tick = sv('path', { d: 'M-46,0 L-12,34 L52,-34', stroke: '#1fbf6a', 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, icon);
  const cross = sv('path', { d: 'M-36,-36 L36,36 M36,-36 L-36,36', stroke: '#ff3d5a', 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round' }, icon);
  const ok = sv('circle', { cx: 0, cy: 0, r: 70, fill: '#d6ffe8' }, icon); icon.insertBefore(ok, tick);
  // contactless arcs on the screen bottom
  const arcs = sv('g', { transform: `translate(0,${sy + sh - 44})` }, g); const ar = [0, 1, 2, 3].map(i => sv('path', { d: `M${-8 + i * 14},${-12 - i * 6} A${14 + i * 12},${14 + i * 12} 0 0,1 ${-8 + i * 14},${12 + i * 6}`, stroke: '#2a6ad8', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, arcs));
  arcs.setAttribute('transform', `translate(-20,${sy + sh - 40})`);
  // keypad
  const kp = sv('g', {}, g); const ky0 = sy + sh + 40, kw = (sw - 40) / 3, khh = 52;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const kx = sx + c * (kw + 20), ky = ky0 + r * (khh + 16); const kc = r === 3 ? ['#ff5a6a', '#ffd84a', '#3fe68a'][c] : lit(col, .22);
    sv('rect', { x: kx, y: ky, width: kw, height: khh, rx: 16, fill: kc }, kp); if (r < 3) txt(kp, String(r * 3 + c + 1), { x: kx + kw / 2, y: ky + 38, 'font-size': 30, fill: '#ffffff', opacity: .8 }); }
  const led = sv('circle', { cx: w / 2 - 40, cy: -h / 2 + 24, r: 8, fill: '#3fe68a' }, g);
  let st = state, amt = amount;
  g.screen = (state2, amount2) => { st = state2 || st; if (amount2 !== undefined) amt = amount2;
    const show = (e, v) => e.setAttribute('opacity', v ? 1 : 0);
    top.textContent = { amount: 'AMOUNT', tap: 'TAP CARD', wait: 'CHECKING…', ok: 'APPROVED', pin: 'ENTER PIN', no: 'DECLINED' }[st] || '';
    top.setAttribute('fill', st === 'ok' ? '#1fbf6a' : st === 'no' ? '#ff3d5a' : '#4a5478');
    mid.textContent = st === 'pin' ? '• • • •' : (st === 'ok' || st === 'no') ? '' : amt; show(mid, st !== 'ok' && st !== 'no');
    show(icon, st === 'ok' || st === 'no'); show(tick, st === 'ok'); show(ok, st === 'ok'); show(cross, st === 'no'); show(arcs, st === 'tap' || st === 'amount');
    scr.setAttribute('fill', st === 'ok' ? '#e6fff0' : st === 'no' ? '#ffe8ec' : '#eaf6ff'); };
  g.waves = q => ar.forEach((a, i) => a.setAttribute('opacity', q < 0 ? .5 : (.25 + .75 * clamp(1 - Math.abs(((q * 4) % 4) - i) / 1.2)).toFixed(2)));
  g.print = q => paper.setAttribute('height', (q * 140).toFixed(1)) || paper.setAttribute('y', (-h / 2 - 34 - q * 120).toFixed(1));
  g.tick = t => { led.setAttribute('opacity', (Math.sin(t * 5) > 0 ? 1 : .35).toFixed(2)); };
  g.screen(st, amt); g.waves(-1); return g;
}
/** a big stopwatch: set(sec) moves the hand (one turn = 60 s by default, `turn`), freeze(q) frosts the glass and shows "FROZEN" ticks; tick(t) wobbles the crown */
function stopwatch(L, { x = 960, y = 540, s = 1, col = '#ff8f3a', r = 220, turn = 60, label = '' } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); groundShadow(g, defs, 0, r + 40, r * .9, 30, .3);
  const crown = sv('g', {}, g); sv('rect', { x: -34, y: -r - 70, width: 68, height: 44, rx: 12, fill: fill(defs, dk(col, .1)) }, crown); sv('rect', { x: -14, y: -r - 30, width: 28, height: 34, fill: dk(col, .25) }, crown);
  sv('circle', { r: r + 26, fill: ballFill(defs, col) }, g); sv('circle', { r, fill: '#f6f8ff' }, g);
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, big = i % 5 === 0; sv('line', { x1: Math.sin(a) * (r - 14), y1: -Math.cos(a) * (r - 14), x2: Math.sin(a) * (r - (big ? 44 : 26)), y2: -Math.cos(a) * (r - (big ? 44 : 26)), stroke: big ? '#1b1533' : '#9a96b8', 'stroke-width': big ? 8 : 4, 'stroke-linecap': 'round' }, g); }
  const lab = txt(g, label, { x: 0, y: r * .45, 'font-size': 52, fill: '#1b1533' });
  const hand = sv('g', {}, g); sv('path', { d: `M-8,30 L-4,${-r + 40} L4,${-r + 40} L8,30Z`, fill: '#ff3d5a' }, hand); sv('circle', { r: 18, fill: '#1b1533' }, g);
  const frost = sv('g', { opacity: 0 }, g); sv('circle', { r, fill: '#bfe6ff', opacity: .45 }, frost);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; sv('path', { d: `M0,0 L${(Math.cos(a) * r * .9).toFixed(1)},${(Math.sin(a) * r * .9).toFixed(1)}`, stroke: '#ffffff', 'stroke-width': 6, opacity: .7, 'stroke-linecap': 'round' }, frost); }
  g.set = sec => hand.setAttribute('transform', `rotate(${(sec / turn * 360).toFixed(2)})`);
  g.freeze = q => frost.setAttribute('opacity', clamp(q).toFixed(2));
  g.label = t => { lab.textContent = t; };
  g.tick = t => crown.setAttribute('transform', `translate(0,${(Math.sin(t * 3) * 2).toFixed(1)})`);
  g.set(0); return g;
}
/** the card's chip up close: gold contact pads, an antenna coil looping round it and radio rings; code(t) flickers a one-time code under it; tick(t) pulses */
function chipZoom(L, { x = 960, y = 540, s = 1, w = 420, h = 320, coil = '#47e3ff', codeLabel = true } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s);
  const rings = [0, 1, 2].map(i => sv('ellipse', { cx: 0, cy: 0, rx: w * .7, ry: h * .7, fill: 'none', stroke: coil, 'stroke-width': 8, opacity: 0 }, g));
  for (let i = 0; i < 4; i++) sv('rect', { x: -w / 2 - 70 - i * 26, y: -h / 2 - 60 - i * 26, width: w + 140 + i * 52, height: h + 120 + i * 52, rx: 40 + i * 14, fill: 'none', stroke: coil, 'stroke-width': 7, opacity: .85 - i * .15 }, g);
  sv('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 44, fill: fill(defs, '#f7c948', { k: .3 }) }, g);
  const pads = [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]];
  pads.forEach(([px, py]) => sv('rect', { x: px < 0 ? -w / 2 + 26 : 30, y: py * (h * .3) - h * .12, width: w / 2 - 56, height: h * .24, rx: 16, fill: fill(defs, '#ffe08a', { k: .25 }) }, g));
  sv('rect', { x: -44, y: -h / 2 + 26, width: 88, height: h - 52, rx: 20, fill: fill(defs, '#e0a92a') }, g);
  const code = txt(g, '', { x: 0, y: h / 2 + 150, 'font-size': 64, fill: '#ffffff', 'letter-spacing': 10 });
  let seed = 7; const HEX = '0123456789ABCDEF';
  g.code = (t, on = true) => { if (!codeLabel || !on) { code.textContent = ''; return; } const k = Math.floor(t * 6); let str = ''; for (let i = 0; i < 8; i++) str += HEX[Math.floor(Math.abs(Math.sin((k + 1) * (i + 3) * 12.9898 + seed)) * 16) % 16]; code.textContent = str; };
  g.tick = t => rings.forEach((r, i) => { const q = ((t * .7 + i / 3) % 1); r.setAttribute('rx', (w * (.7 + q * .9)).toFixed(1)); r.setAttribute('ry', (h * (.7 + q * .9)).toFixed(1)); r.setAttribute('opacity', ((1 - q) * .6).toFixed(2)); });
  return g;
}
/** a coin cut into slices that fly apart: parts [{v, label, col}] (values in any unit, the slices are proportional); split(q) 0..1 opens it; labels sit outside each slice */
function feeSplit(L, { x = 960, y = 540, s = 1, r = 230, parts = [], center = '', gap = 70 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const tot = parts.reduce((a, p) => a + p.v, 0); let a0 = -Math.PI / 2;
  const sl = parts.map(p => { const a1 = a0 + p.v / tot * Math.PI * 2, am = (a0 + a1) / 2; const e = sv('g', {}, g); const big = a1 - a0 > Math.PI ? 1 : 0;
    const d = a1 - a0 >= Math.PI * 2 - 1e-6 ? `M0,${-r} A${r},${r} 0 1,1 -0.01,${-r}Z` : `M0,0 L${(Math.cos(a0) * r).toFixed(1)},${(Math.sin(a0) * r).toFixed(1)} A${r},${r} 0 ${big},1 ${(Math.cos(a1) * r).toFixed(1)},${(Math.sin(a1) * r).toFixed(1)}Z`;
    sv('path', { d, fill: ballFill(defs, p.col) }, e); sv('path', { d, fill: 'none', stroke: '#ffffff', 'stroke-width': 4, opacity: .5 }, e);
    const lb = txt(e, p.label, { x: Math.cos(am) * (r + 120), y: Math.sin(am) * (r + 120) + 16, 'font-size': 46, fill: '#ffffff' });
    const o = { e, am, lb }; a0 = a1; return o; });
  const c = txt(g, center, { x: 0, y: 30, 'font-size': 96, fill: '#2a1a05' });
  g.split = q => { const k = E.outB(clamp(q)); sl.forEach(o => { o.e.setAttribute('transform', `translate(${(Math.cos(o.am) * gap * k).toFixed(1)},${(Math.sin(o.am) * gap * k).toFixed(1)})`); o.lb.setAttribute('opacity', clamp(q * 2 - .6).toFixed(2)); }); c.setAttribute('opacity', (1 - clamp(q * 2)).toFixed(2)); };
  g.split(0); return g;
}
/** the payment route: stations in a row joined by a road; a glowing packet travels out (go(q), q 0..1 = first to last station) and back (q 1..2);
 *  stations [{label, col}]; lit(i) rings station i; the packet's text via pkt(text, col). tick(t) runs dashes along the road. */
function route(L, { x = 960, y = 600, s = 1, W = 1500, stations = [], r = 92 } = {}) {
  const defs = L.defs; const g = grp(L, x, y, s); const n = stations.length; const xs = stations.map((_, i) => -W / 2 + i * W / (n - 1));
  sv('rect', { x: -W / 2, y: -16, width: W, height: 32, rx: 16, fill: '#ffffff', opacity: .18 }, g);
  const dash = sv('line', { x1: -W / 2, y1: 0, x2: W / 2, y2: 0, stroke: '#ffffff', 'stroke-width': 6, 'stroke-dasharray': '18 26', opacity: .6 }, g);
  const st = stations.map((o, i) => { const e = sv('g', { transform: `translate(${xs[i]},0)` }, g);
    const ring = sv('circle', { r: r + 18, fill: 'none', stroke: '#ffd84a', 'stroke-width': 10, opacity: 0 }, e);
    sv('circle', { r, fill: ballFill(defs, o.col || '#5a6ad8') }, e); if (o.icon) txt(e, o.icon, { x: 0, y: 26, 'font-size': 76, fill: '#ffffff' });
    txt(e, o.label, { x: 0, y: r + 70, 'font-size': 38, fill: '#ffffff', 'letter-spacing': 2 }); return { e, ring }; });
  const pk = sv('g', {}, g); sv('circle', { r: 60, fill: orbFill(defs, '#ffd84a', .8) }, pk); sv('rect', { x: -46, y: -30, width: 92, height: 60, rx: 14, fill: fill(defs, '#ffd84a') }, pk);
  const pt = txt(pk, '', { x: 0, y: 12, 'font-size': 30, fill: '#2a1a05' });
  g.go = q => { const qq = q <= 1 ? q : 2 - q; const k = E.ioC(clamp(qq)); const xx = lerp(xs[0], xs[n - 1], k); pk.setAttribute('transform', `translate(${xx.toFixed(1)},${(-r - 70 - Math.abs(Math.sin(k * Math.PI * (n - 1))) * 40).toFixed(1)})`); pk.setAttribute('opacity', q < 0 ? 0 : 1); };
  g.pkt = (text, col) => { pt.textContent = text; if (col) pk.children[1].setAttribute('fill', col); };
  g.lit = i => st.forEach((o, j) => o.ring.setAttribute('opacity', j === i ? 1 : 0));
  g.tick = t => dash.setAttribute('stroke-dashoffset', (-t * 60).toFixed(1));
  g.xs = xs; g.go(-1); return g;
}

C.L5 = { PAL, ACC, accent, mix, lit, dk, fill, orbFill, ballFill, T, txt, longShadow, groundShadow, set, grp, pop, figure, POSES, SK, phone, tower, shop, coin, note, doc, node, link, chart, jar, house, hall, lens, warn, shareCard, globe, big, tag, stamp, receipt, photo, disclaimer,
  logo, bankFront, vault, shield, chair, gavel, sheet, ice, rope, gauge, report, card,
  tee, priceTag, rack, truck, ship, till, shelf,
  lockbox, pool, hourglass, basket, tap,
  sofa, splitBank, ballChain,
  car, balloon, keys, monthTrack,
  fingerprint, kiosk, atm, statement,
  taxi, meter, splitter, fence, book,
  parcel, van, pump, doorstep, progress,
  hospital, bed, envelope, umbrella, gapBars, bridge, stetho,
  loaf, tin, wheat, mill, oven, priceStack, rateBars,
  camera, taxStairs, wallCal,
  cardMachine, stopwatch, chipZoom, feeSplit, route };
})();
