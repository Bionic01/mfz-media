/* Money From Zero main20: GoTyme Bank explained (story, Look v5 bright flat 2D). One cut() per shot, timed with N(phrase, near).
   Lesson: the fee you see is not the fee you pay. Thabo is an illustration. No real people drawn (GoTyme's CEO is an empty chair with a nameplate),
   no real banknotes (stylised notes only), generic ATMs, kiosks, shops and bank fronts (no bank names or logos drawn).
   Real logos (identify only, on clean cards while the voice names the company): GoTyme Bank and TymeBank (Rodney's Drive folder),
   Pick n Pay and Boxer (picknpay-ir.co.za), TFG (tfglimited.co.za). Real photos: Unsplash licence, credited on the card and in the description.
   Source receipts: TymeBank release 26 Feb 2019, Engineering News 15 Mar 2019, BusinessTech 31 Mar 2021, TymeBank release 16 Jan 2024,
   GoTyme release 2 Mar 2026, TechCentral 18 May 2026, Euromoney 17 Jul 2026, BusinessTech 5 Aug 2026, ITWeb 29 Oct 2026, Hippo 2026.
   New in engine/look5.js for this video: kiosk, atm, statement, fingerprint, and figure options build:'broad', vest, badge (the kiosk helper). */
const C = window.CINE, L5 = C.L5, { cue, E, clamp, lerp, sv, el } = C;
const BASE = '/home/claude/mfz-media/studio/videos/main20_gotyme/';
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
const GT = '#2fe3f0'; // a cyan for "GoTyme" props (never on a logo)
const CUTS = [];
function cut(a, pal, so, build, upd, opts = {}) { CUTS.push({ a, pal, so, build, upd, opts }); }
const chip = (S, text, x, y, bg, size = 60) => L5.tag(S.ui, text, { x, y, size, bg });
const small = (S, text, x, y) => L5.tag(S.ui, text, { x, y, size: 28, bg: 'rgba(255,255,255,.88)' });
const big = (S, html, o) => L5.big(S.ui, html, o);
const FLAG = (S, code, x, y, r = 40) => { const g = L5.grp(S.sub, x, y, 1); C.flag(g, S.sub.defs, code, { r }); return g; };
const LOGO = { gotyme: [IMG + 'logo_gotyme_cyan.png', 520, 350, '#2fe8f5'], formerly: [IMG + 'logo_gotyme_formerly.png', 560, 300, '#cfe6ea'], tyme: [IMG + 'logo_tyme.png', 520, 200, '#ffffff'],
  pnp: [IMG + 'logo_pnp.png', 520, 170, '#ffffff'], boxer: [IMG + 'logo_boxer.png', 420, 190, '#ffffff'], tfg: [IMG + 'logo_tfg.png', 250, 250, '#622776'] };
const logo = (S, k, o = {}) => L5.logo(S.ui, LOGO[k][0], Object.assign({ w: LOGO[k][1], h: LOGO[k][2], bg: LOGO[k][3] }, o));
const PH = {
  atm: ['ph_atm.jpg', 'Photo: Johnyvino / Unsplash'], cbd: ['ph_cbd.jpg', 'Johannesburg. Photo: Jacques Nel / Unsplash'], aerial: ['ph_jhb_aerial.jpg', 'Johannesburg. Photo: Clodagh Da Paixao / Unsplash'],
  bridge: ['ph_bridge.jpg', 'Johannesburg. Photo: Tembinkosi Sikupela / Unsplash'], walkers: ['ph_walkers.jpg', 'Johannesburg. Photo: Kyle-Philip Coulson / Unsplash'],
  sandton: ['ph_sandton.jpg', 'Sandton. Photo: Sipho Ndebele / Unsplash'], sandton2: ['ph_sandton2.jpg', 'Sandton. Photo: Jolame Chirwa / Unsplash'],
  tablet: ['ph_phone_tablet.jpg', 'Photo: Blake Wisz / Unsplash'], store: ['ph_store.jpg', 'Photo: Annie Vo / Unsplash'], carts: ['ph_carts.jpg', 'Photo: ERIC ZHU / Unsplash'],
  tap: ['ph_tap.jpg', 'Photo: SumUp / Unsplash'], aisle: ['ph_aisle_bw.jpg', 'Photo: Spencer Plouzek / Unsplash'] };
const photo = (S, k, o = {}) => L5.photo(S.ui, IMG + PH[k][0], Object.assign({ credit: PH[k][1] }, o));
const rec = (S, o) => L5.receipt(S.ui, o);
// ---------- people ----------
const thabo = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#5a3824', shirt: '#ff8f3a', pants: '#1b2346', hairC: '#140c08', seed: 4 }, o));
/** the kiosk helper: the second body type (broad build, work vest, lanyard badge) */
const helper = (L, o = {}) => L5.figure(L, Object.assign({ skin: '#8a5a3c', shirt: '#2a2f55', pants: '#1b1533', build: 'broad', vest: GT, badge: '#ffd84a', hair: 'bald', seed: 9 }, o));
const person = (L, seed, shirt, o = {}) => L5.figure(L, Object.assign({ seed, shirt, pants: ['#22305e', '#3a1f5a', '#1f4f5a'][seed % 3] }, o));
const stdNotes = (L, x, y, n = 4, w = 200) => { const ns = []; for (let i = 0; i < n; i++) ns.push(L5.note(L, { x, y, w, val: 'R100', col: ['#2fd27f', '#47e3ff', '#ff8f3a'][i % 3] })); return ns; };
// ---------- helpers (from main18/main19) ----------
function cal(L, { x = 960, y = 540, s = 1, top = 'AUGUST 2014', bigT = '10', sub = 'SUNDAY', col = '#e0245e' } = {}) {
  const g = L5.grp(L, x, y, s); sv('rect', { x: -230 + 14, y: -260 + 20, width: 460, height: 520, rx: 40, fill: '#000', opacity: .3 }, g);
  sv('rect', { x: -230, y: -260, width: 460, height: 520, rx: 40, fill: '#fff8ec' }, g); sv('rect', { x: -230, y: -260, width: 460, height: 130, rx: 40, fill: col }, g); sv('rect', { x: -230, y: -170, width: 460, height: 40, fill: col }, g);
  L5.txt(g, top, { x: 0, y: -180, 'font-size': 56, fill: '#fff', 'letter-spacing': 3 }); g.big = L5.txt(g, bigT, { x: 0, y: 130, 'font-size': 230, fill: '#1b1533' }); L5.txt(g, sub, { x: 0, y: 215, 'font-size': 44, fill: '#7a6bb0', 'letter-spacing': 4 });
  [-120, 120].forEach(dx => sv('rect', { x: dx - 16, y: -290, width: 32, height: 70, rx: 16, fill: '#c9cbe8' }, g)); return g;
}

function clock(L, { x = 960, y = 540, s = 1, col = '#ffd84a' } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); sv('circle', { cx: 12, cy: 18, r: 190, fill: '#000', opacity: .3 }, g); sv('circle', { cx: 0, cy: 0, r: 190, fill: L5.fill(d, col) }, g); sv('circle', { cx: 0, cy: 0, r: 160, fill: '#fffdf6' }, g);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; sv('circle', { cx: Math.sin(a) * 130, cy: -Math.cos(a) * 130, r: i % 3 ? 7 : 12, fill: '#1b1533' }, g); }
  const hh = sv('rect', { x: -9, y: -80, width: 18, height: 90, rx: 9, fill: '#1b1533' }, g); const mm = sv('rect', { x: -6, y: -125, width: 12, height: 135, rx: 6, fill: '#e0245e' }, g); sv('circle', { cx: 0, cy: 0, r: 14, fill: '#1b1533' }, g);
  g.tick = (t, h = 4) => { hh.setAttribute('transform', `rotate(${(h * 30 + Math.sin(t) * 2).toFixed(2)})`); mm.setAttribute('transform', `rotate(${((t * 40) % 360).toFixed(2)})`); }; return g;
}

function pie(S, parts, { x = 700, y = 560, r = 300 } = {}) {
  const L = S.sub; const g = L5.grp(L, x, y, 1); sv('circle', { cx: 16, cy: 24, r, fill: '#000', opacity: .28 }, g); const tot = parts.reduce((s, p) => s + p[0], 0);
  const segs = parts.map(p => sv('path', { fill: L5.fill(L.defs, p[1]) }, g)); const labs = parts.map((p, i) => chip(S, p[2], 0, 0, p[1], 40));
  g.set = (lt, a) => { const q = E.ioC(clamp((lt - a) / 1.2)); let acc = 0; parts.forEach((p, i) => { const a0 = acc / tot * Math.PI * 2 * q, a1 = (acc + p[0]) / tot * Math.PI * 2 * q; acc += p[0];
      const large = a1 - a0 > Math.PI ? 1 : 0; const P = a => [Math.sin(a) * r, -Math.cos(a) * r];
      segs[i].setAttribute('d', a1 - a0 < .001 ? '' : `M0,0 L${P(a0)[0].toFixed(1)},${P(a0)[1].toFixed(1)} A${r},${r} 0 ${large} 1 ${P(a1)[0].toFixed(1)},${P(a1)[1].toFixed(1)}Z`);
      const am = (a0 + a1) / 2; labs[i].style.left = (x + 560) + 'px'; labs[i].style.top = (y - 180 + i * 110) + 'px'; labs[i].set(lt, a + .4 + i * .35); }); };
  return g;
}

function crowd(L, { x0 = 260, y0 = 560, cols = 14, rows = 4, dx = 100, dy = 130, cols2 = [PINK, CYAN, YEL, ORANGE, GREEN, LILAC] } = {}) {
  const ps = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const g = L5.grp(L, x0 + c * dx + (r % 2) * dx / 2, y0 + r * dy, 1 - r * .0); const col = cols2[(r * 7 + c * 3) % cols2.length];
    sv('rect', { x: -26, y: -40, width: 52, height: 70, rx: 24, fill: L5.fill(L.defs, col) }, g); sv('circle', { cx: 0, cy: -66, r: 24, fill: L5.ballFill(L.defs, ['#6b4429', '#8a5a3c', '#b07a52', '#4e3020'][(r + c) % 4]) }, g); ps.push(g); }
  return { ps, set: (lt, a, dur = 1.5) => ps.forEach((g, i) => { const q = clamp((lt - a - i / ps.length * dur) / .3); L5.T(g, g._x, g._y + Math.sin(lt * 2 + i) * 4 - (1 - E.outB(q)) * 40, 0, Math.max(.001, E.outB(q))); g.setAttribute('opacity', q > 0 ? 1 : 0); }) };
}

function clip(L, { x = 960, y = 560, s = 1, items = ['ONE', 'TWO', 'THREE'], col = '#3a4fd0' } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); sv('rect', { x: -330 + 16, y: -400 + 22, width: 660, height: 800, rx: 40, fill: '#000', opacity: .28 }, g);
  sv('rect', { x: -330, y: -400, width: 660, height: 800, rx: 40, fill: L5.fill(d, '#c98a4a') }, g); sv('rect', { x: -290, y: -350, width: 580, height: 720, rx: 24, fill: '#fffdf6' }, g);
  sv('rect', { x: -110, y: -430, width: 220, height: 80, rx: 22, fill: L5.fill(d, '#9aa6c8') }, g);
  const sp = items.length > 3 ? 160 : 200, y0 = items.length > 3 ? -240 : -220; g.ticks = items.map((t, i) => { const yy = y0 + i * sp; sv('rect', { x: -240, y: yy - 50, width: 100, height: 100, rx: 20, fill: 'none', stroke: col, 'stroke-width': 10 }, g);
    L5.txt(g, t, { x: -110, y: yy + 22, 'font-size': 58, fill: '#1b1533', 'text-anchor': 'start' });
    const tk = sv('path', { d: `M-225,${yy} L-195,${yy + 32} L-140,${yy - 34}`, fill: 'none', stroke: GREEN, 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); tk.style.strokeDasharray = 140; tk.style.strokeDashoffset = 140; return tk; });
  g.tick = (i, q) => { g.ticks[i].style.strokeDashoffset = 140 * (1 - clamp(q)); }; return g;
}

function bars(S, items, { x = 560, y = 380, w = 1000, h = 96, gap = 160, max = 10, size = 56 } = {}) {
  const L = S.sub; const out = items.map((it, i) => { const yy = y + i * gap; sv('rect', { x, y: yy, width: w, height: h, rx: h / 2, fill: '#000', opacity: .22 }, L.svg);
    const r = sv('rect', { x, y: yy, width: 0, height: h, rx: h / 2, fill: L5.fill(L.defs, it.col) }, L.svg);
    const lab = L5.tag(S.ui, it.label, { x: x - 30, y: yy + h / 2, size: 42, bg: '#fff' }); lab.style.left = 'auto'; lab.style.right = (1920 - x + 30) + 'px';
    const val = L5.txt(L.svg, '', { x: x + 30, y: yy + h * .7, 'font-size': size, fill: '#fff', 'text-anchor': 'start' }); return { r, lab, val, it }; });
  return { set: lt => out.forEach(o => { const q = E.ioC(clamp((lt - o.it.k) / .9)); const ww = w * o.it.v / max * q; o.r.setAttribute('width', Math.max(0, ww));
    o.val.setAttribute('x', x + Math.max(ww, 0) + 24); o.val.textContent = q > .05 ? o.it.txt : ''; o.lab.set(lt, o.it.k - .4); o.lab.style.transform = o.lab.style.transform.replace('translate(-50%,-50%)', 'translate(0,-50%)'); }) };
}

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

function seesaw(L, { x = 960, y = 860, s = 1, w = 1200, col = ORANGE } = {}) {
  const d = L.defs; const g = L5.grp(L, x, y, s); L5.groundShadow(g, d, 0, 20, 300, 26, .35);
  sv('path', { d: 'M-120,0 L0,-200 L120,0Z', fill: L5.fill(d, '#c9cbe8') }, g); const beam = sv('g', { transform: 'translate(0,-210)' }, g);
  sv('rect', { x: -w / 2, y: -24, width: w, height: 48, rx: 24, fill: L5.fill(d, col) }, beam);
  g.left = sv('g', { transform: `translate(${-w / 2 + 150},-30)` }, beam); g.right = sv('g', { transform: `translate(${w / 2 - 150},-30)` }, beam);
  g.tilt = k => beam.setAttribute('transform', `translate(0,-210) rotate(${(k * 9).toFixed(2)})`); return g;
}
/** the fee iceberg: a small tip above the water (the fee you see) and a big block under it (the fee you pay). g.reveal(q) lights the part under water; g.tick(t) */
function berg(S, { x = 960, y = 470, s = 1, top = 'MONTHLY FEE', bottom = 'HOW YOU BANK', topV = '', botV = '' } = {}) {
  const L = S.sub, d = L.defs; const g = L5.grp(L, x, y, s);
  const water = sv('rect', { x: -1400, y: 0, width: 2800, height: 900, fill: '#0b5fa8', opacity: .55 }, g);
  const wave = sv('path', { fill: '#6fd0ff', opacity: .6 }, g);
  const under = sv('g', {}, g); sv('path', { d: 'M-120,0 L120,0 L330,180 L380,420 L250,560 L-260,560 L-400,380 L-330,170Z', fill: L5.fill(d, '#bfe9ff') }, under);
  sv('path', { d: 'M-120,0 L120,0 L330,180 L250,240 L-200,220 L-330,170Z', fill: '#ffffff', opacity: .25 }, under);
  const ub = L5.txt(under, bottom, { x: 0, y: 300, 'font-size': 64, fill: '#0b3a6a' }); const ubv = L5.txt(under, botV, { x: 0, y: 400, 'font-size': 90, fill: '#c0203a' });
  sv('path', { d: 'M-120,0 L-60,-150 L-10,-120 L40,-190 L120,0Z', fill: L5.fill(d, '#f4fbff') }, g);
  const tl = L5.txt(g, top, { x: 0, y: -230, 'font-size': 48, fill: '#fff' }); const tv = L5.txt(g, topV, { x: 0, y: -290, 'font-size': 64, fill: GOLD });
  g.reveal = q => { under.setAttribute('opacity', (.3 + .7 * clamp(q)).toFixed(2)); ub.setAttribute('opacity', clamp(q * 2.5 - .3)); ubv.setAttribute('opacity', clamp(q * 2.5 - .8)); };
  g.tick = t => { let p = 'M-1400,0'; for (let i = 0; i <= 28; i++) { const xx = -1400 + i * 100; p += ` L${xx},${(Math.sin(t * 2 + i * .8) * 8).toFixed(1)}`; } p += ' L1400,24 L-1400,24Z'; wave.setAttribute('d', p); T2(under, 0, Math.sin(t * 1.2) * 6); };
  g.reveal(0); g.tick(0); return g;
}
const T2 = (g, x, y) => g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
/** a phone with a banking-app list screen: rows [[label, value, col]] */
function app(L, { x = 960, y = 560, s = 1, title = 'MY ACCOUNT', rows = [], big: bigT = '', col = GT, w = 400, h = 680 } = {}) {
  return L5.phone(L, { x, y, s, w, h, glow: col, screen: (g, d, W, H) => { sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#f6f8ff' }, g); sv('rect', { x: 0, y: 0, width: W, height: 120, fill: col }, g);
    L5.txt(g, title, { x: W / 2, y: 78, 'font-size': 34, fill: '#08243a' }); if (bigT) L5.txt(g, bigT, { x: W / 2, y: 210, 'font-size': 64, fill: '#1b1533' });
    const y0 = bigT ? 290 : 180; const rr = rows.map((r, i) => { const yy = y0 + i * 90; const bg = sv('rect', { x: 18, y: yy - 50, width: W - 36, height: 74, rx: 16, fill: '#e9ecff' }, g);
      L5.txt(g, r[0], { x: 36, y: yy, 'font-size': 28, fill: '#3a3550', 'text-anchor': 'start' }); L5.txt(g, r[1], { x: W - 36, y: yy, 'font-size': 30, fill: r[2] || '#1b1533', 'text-anchor': 'end' }); return bg; });
    return t => rr.forEach((b, i) => b.setAttribute('fill', Math.floor(t * 1.2) % rr.length === i ? '#d6dcff' : '#e9ecff')); } });
}
/** a small team planning: three figures round a board with a drawn bank crossed out */
function board(L, { x = 960, y = 560, s = 1 } = {}) { const g = L5.grp(L, x, y, s); sv('rect', { x: -360, y: -260, width: 720, height: 440, rx: 26, fill: '#fffdf6' }, g); sv('rect', { x: -360, y: 180, width: 720, height: 30, rx: 10, fill: '#c9cbe8' }, g);
  sv('path', { d: 'M-200,40 L-200,-80 L-80,-150 L40,-80 L40,40Z', fill: 'none', stroke: '#3a4fd0', 'stroke-width': 10 }, g); const x1 = sv('path', { d: 'M-230,-160 L70,70 M70,-160 L-230,70', stroke: RED, 'stroke-width': 16, 'stroke-linecap': 'round', fill: 'none' }, g);
  sv('rect', { x: 110, y: -130, width: 130, height: 200, rx: 20, fill: 'none', stroke: '#1fa8b8', 'stroke-width': 10 }, g); sv('circle', { cx: 175, cy: 40, r: 10, fill: '#1fa8b8' }, g);
  x1.style.strokeDasharray = 900; g.cross = q => { x1.style.strokeDashoffset = 900 * (1 - clamp(q)); }; g.cross(0); return g; }
/** a dotted map: a home, a near shop and a far branch, joined by roads */
function minimap(S, { home = [420, 760], near = [820, 700], far = [1560, 380], nearLab = 'SUPERMARKET', farLab = 'BRANCH' } = {}) {
  const L = S.sub; const g = L5.grp(L, 0, 0, 1);
  const r1 = sv('path', { d: `M${home[0]},${home[1]} Q${(home[0] + near[0]) / 2},${home[1] + 60} ${near[0]},${near[1]}`, stroke: '#fff', 'stroke-width': 10, 'stroke-dasharray': '4 22', 'stroke-linecap': 'round', fill: 'none', opacity: .8 }, g);
  const r2 = sv('path', { d: `M${home[0]},${home[1]} Q${(home[0] + far[0]) / 2},${far[1] - 200} ${far[0]},${far[1]}`, stroke: '#fff', 'stroke-width': 10, 'stroke-dasharray': '4 22', 'stroke-linecap': 'round', fill: 'none', opacity: .5 }, g);
  const h = L5.house(L, { x: home[0], y: home[1] + 60, s: .5 }); const sh = L5.shop(L, { x: near[0], y: near[1] + 60, s: .55, sign: nearLab }); const bk = L5.bankFront(L, { x: far[0], y: far[1] + 60, s: .4 });
  const lb = chip(S, farLab + ': FAR', far[0], far[1] - 190, '#c9cbe8', 36); const ln = chip(S, 'NEAR', near[0], near[1] - 240, GOLD, 40);
  return { g, h, sh, bk, lb, ln, r1, r2, tick: t => { r1.setAttribute('stroke-dashoffset', (-t * 40).toFixed(1)); r2.setAttribute('stroke-dashoffset', (-t * 20).toFixed(1)); } };
}
/** a row of mini kiosks popping in */
function kioskRow(L, { n = 8, x0 = 260, dx = 200, y = 900, s = .42 } = {}) { const ks = []; for (let i = 0; i < n; i++) ks.push(L5.kiosk(L, { x: x0 + i * dx, y, s, text: '' })); return ks; }

// =====================================================================================================
// COLD OPEN (sunset/ember): the R26 vs R3 hook, the bank with no branches, 13 million, the lesson up front
// =====================================================================================================
cut(0, 'ember', { ground: 'city', cam: { z0: 1.14, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const m = L5.atm(S.sub, { x: 700, y: 1000, s: .82, label: 'ATM', screenText: 'R500' }); const b = big(S, 'R500 CASH', { x: 1380, y: 330, size: 120, color: '#fff' });
  const pt = L5.priceTag(S.sub, { x: 1380, y: 560, s: 1.4, text: 'R26', col: RED, tc: '#fff' }); const c = chip(S, 'THE WRONG ATM', 1380, 820, '#fff', 50); cue(a + at('26'), 'impact', .25);
  return { m, b, pt, c, k: at('26') };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 2 }); s.m.tick(t); s.m.dispense(clamp((lt - .6) / 1.2)); s.b.set(lt, 0); L5.pop(s.pt, lt, s.k - .2, { bob: 4, sway: 4 }); s.pt.tick(t); s.c.set(lt, .5); });

cut(N('take the same 500', 5.6), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 1380, y: 900, s: 1.05, sign: 'SUPERMARKET' }); const tl = L5.till(S.sub, { x: 640, y: 960, s: 1.0, screen: 'R500' }); const b = big(S, 'SAME R500', { x: 640, y: 220, size: 110, color: '#fff' });
  return { sh, tl, b };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 1 }); L5.pop(s.tl, lt, .2, { bob: 2 }); s.tl.open(clamp((lt - 1) / .6)); s.b.set(lt, .1); });

cut(N('it can cost 3 rand', 8.1), 'sunset', { ground: 'city', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const tl = L5.till(S.sub, { x: 560, y: 960, s: 1.0, screen: 'R3' }); const p1 = L5.priceTag(S.sub, { x: 1180, y: 400, s: 1.4, text: 'R3', col: GOLD }); const p2 = L5.priceTag(S.sub, { x: 1540, y: 440, s: 1.4, text: 'R0', col: GREEN });
  const c = chip(S, 'AT A TILL', 1360, 880, '#fff', 54); cue(a + at('3'), 'ding', .18); return { tl, p1, p2, c, k: at('nothing') };
}, (s, lt, t) => { L5.pop(s.tl, lt, 0, { bob: 2 }); s.tl.open(1); L5.pop(s.p1, lt, .1, { bob: 4, sway: 3 }); s.p1.tick(t); L5.pop(s.p2, lt, s.k - .2, { bob: 4, sway: 3 }); s.p2.tick(t + 1); s.c.set(lt, .3); });

cut(N('in 2019 a bank opened', 11.8), 'navy', { ground: 'city', cam: { z0: 1.12, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 960, y: 940, s: 1.4, sign: 'SUPERMARKET' }); const k = L5.kiosk(S.sub, { x: 1500, y: 980, s: .7 }); const b = big(S, '2019', { x: 600, y: 230, size: 150, color: GOLD }); const fl = FLAG(S, 'za', 800, 230, 40);
  return { sh, k, b, fl };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 1 }); L5.pop(s.k, lt, .4, { bob: 2 }); s.k.tick(t); s.b.set(lt, .1); L5.pop(s.fl, lt, .5); });

cut(N('with no branches at all', 14.3), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const bk = L5.bankFront(S.sub, { x: 960, y: 940, s: 1.1 }); const st = L5.stamp(S.ui, 'NO BRANCHES', { x: 960, y: 520, size: 130, col: RED, rot: -8, bg: 'rgba(255,255,255,.85)' }); cue(a + at('branches'), 'stamp', .25);
  return { bk, st, k: at('branches') };
}, (s, lt, t) => { L5.pop(s.bk, lt, 0, { bob: 1 }); s.bk.setAttribute('opacity', 1 - .55 * clamp((lt - s.k) / .6)); s.st.set(lt, s.k); });

cut(N('it sat in supermarkets', 16.7), 'sunset', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'store', { x: 1200, y: 470, w: 900, h: 560, rot: 2 }); const k = L5.kiosk(S.sub, { x: 460, y: 1000, s: .95 }); const pl = small(S, 'PHOTO: A SUPERMARKET (NOT IN SOUTH AFRICA)', 1200, 800);
  return { p, k, pl };
}, (s, lt, t) => { s.p.set(lt, .05); L5.pop(s.k, lt, .2, { bob: 2 }); s.k.tick(t); s.pl.set(lt, .5); });

cut(N('charged no monthly fee', 19.0), 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const c = cal(S.sub, { x: 640, y: 560, s: .95, top: 'MONTHLY FEE', bigT: 'R0', sub: 'EVERY MONTH', col: GREEN }); const k = L5.kiosk(S.sub, { x: 1360, y: 1000, s: .8 }); return { c, k };
}, (s, lt, t) => { L5.pop(s.c, lt, 0, { bob: 4 }); L5.pop(s.k, lt, .2, { bob: 2 }); s.k.tick(t); });

cut(N('and let people take cash', 20.3), 'sunset', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const tl = L5.till(S.sub, { x: 1180, y: 960, s: 1.0, screen: 'CASH' }); const f = person(S.sub, 2, PINK, { x: 560, y: 1000, s: 1.25 }); const ns = stdNotes(S.sub, 1180, 860, 3, 160);
  return { tl, f, ns };
}, (s, lt, t) => { L5.pop(s.tl, lt, 0, { bob: 2 }); s.tl.open(clamp((lt - .4) / .5)); s.f.set(t, { pose: lt > .9 ? 'cheer' : 'give', expr: 'smile' }); s.ns.forEach((n, i) => { const q = E.outC(clamp((lt - .8 - i * .15) / .8)); L5.T(n, 1180 - q * (480 - i * 30), 860 - Math.sin(q * 3.1) * 160 - q * 40, -q * 20 + i * 8, .8); n.setAttribute('opacity', q > 0 ? 1 : 0); }); });

cut(N('today it says it has', 22.4), 'purple', { ground: 'hills', cam: { z0: 1.1, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cr = crowd(S.sub, { x0: 210, y0: 700, cols: 16, rows: 3, dx: 100, dy: 120 }); const b = big(S, '13 MILLION+', { x: 960, y: 260, size: 170, color: GOLD }); const c = chip(S, 'CUSTOMERS, OCT 2026 (ITWEB)', 960, 420, '#fff', 40);
  cue(a + at('13'), 'ding', .2); return { cr, b, c, k: at('13') };
}, (s, lt) => { s.cr.set(lt, 0, 1.6); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .4); });

cut(N('its called go time bank', 26.2), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const l = logo(S, 'gotyme', { x: 1240, y: 480, from: 'right' }); const p = app(S.sub, { x: 560, y: 560, s: .95, title: 'MY BANK APP', big: 'R0 FEE', rows: [['MONTHLY FEE', 'R0', '#1a8a4a'], ['CARD PAYMENTS', 'FREE', '#1a8a4a']] });
  const c = small(S, 'LOGO SHOWN TO IDENTIFY THE COMPANY', 1240, 800); cue(a + .2, 'pop', .2); return { l, p, c };
}, (s, lt) => { s.l.set(lt, .1); L5.pop(s.p, lt, 0, { bob: 4 }); s.c.set(lt, .6); });

cut(N('you may know it by its old name', 28.2), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const l1 = logo(S, 'tyme', { x: 560, y: 480, from: 'left' }); const l2 = logo(S, 'formerly', { x: 1340, y: 500, from: 'right' }); const c = chip(S, 'THE OLD NAME: TYMEBANK', 560, 700, '#fff', 44);
  return { l1, l2, c, k: at('time bank') };
}, (s, lt) => { s.l1.set(lt, 0); s.l2.set(lt, .5); s.c.set(lt, s.k - .2); });

cut(N('so how did a bank with no branches', 31.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 60 }, (S, at, a) => {
  const p = photo(S, 'aerial', { x: 960, y: 520, w: 1100, h: 640, rot: -1.5 }); const b = big(S, 'HOW?', { x: 960, y: 520, size: 220, color: GOLD }); const c = chip(S, 'NO BRANCHES → MILLIONS OF CUSTOMERS', 960, 900, '#fff', 44);
  return { p, b, c, k: at('win millions') };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, s.k - .3); s.c.set(lt, .4); });

cut(N('and what does its story teach you', 34.8), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const st = L5.statement(S.sub, { x: 1240, y: 560, s: .9, rows: [{ label: 'GROCERIES', amt: 'R412' }, { label: 'ATM FEE', amt: 'R26', fee: true }, { label: 'AIRTIME', amt: 'R50' }, { label: 'CASH FEE', amt: 'R14', fee: true }, { label: 'MONTHLY FEE', amt: 'R7.50', fee: true }] });
  const f = thabo(S.sub, { x: 560, y: 1000, s: 1.2 }); const c = chip(S, 'YOUR OWN FEES', 560, 300, GOLD, 54); const ill = small(S, 'AN EXAMPLE STATEMENT', 1240, 960);
  return { st, f, c, ill, k: at('fees') };
}, (s, lt, t) => { L5.pop(s.st, lt, 0, { bob: 3 }); s.st.hl(clamp((lt - s.k + .4) / 1.4)); s.f.set(t, { pose: 'think', expr: 'o' }); s.c.set(lt, s.k - .2); s.ill.set(lt, .6); });

cut(N('heres the lesson right up front', 39.0), 'magenta', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const ln = L5.lens(S.sub, { x: 960, y: 520, s: 1.6 }); const st = L5.stamp(S.ui, 'THE LESSON', { x: 960, y: 860, size: 110, col: GOLD, rot: -5, bg: 'rgba(20,10,40,.6)' }); cue(a + .3, 'stamp', .2); return { ln, st };
}, (s, lt) => { L5.pop(s.ln, lt, 0, { bob: 6, sway: 4 }); s.st.set(lt, .3); }, { chap: true });

cut(N('the fee you see is not', 41.2), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const bg = berg(S, { x: 960, y: 470, top: 'THE FEE YOU SEE', bottom: 'THE FEE YOU PAY' }); return { bg, k: at('pay') };
}, (s, lt, t) => { s.bg.tick(t); s.bg.reveal(clamp((lt - s.k + .6) / 1.0)); });

cut(N('the monthly fee is only the start', 44.5), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const c = cal(S.sub, { x: 600, y: 560, s: .9, top: 'MONTHLY FEE', bigT: 'R?', sub: 'ONLY THE START', col: BLUE }); const pts = ['ATM', 'CASH', 'TRANSFER', 'SMS'].map((t2, i) => L5.priceTag(S.sub, { x: 1120 + (i % 2) * 360, y: 400 + Math.floor(i / 2) * 320, s: .9, text: t2, col: [RED, ORANGE, PINK, LILAC][i], tc: '#fff' }));
  return { c, pts, k: at('start') };
}, (s, lt, t) => { L5.pop(s.c, lt, 0, { bob: 3 }); s.pts.forEach((p, i) => { L5.pop(p, lt, s.k - .3 + i * .25, { bob: 4, sway: 4 }); p.tick(t + i); }); });

cut(N('what really costs you', 47.0), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const f = thabo(S.sub, { x: 960, y: 1000, s: 1.3 }); const m = L5.atm(S.sub, { x: 380, y: 1000, s: .6, label: 'ATM' }); const cd = L5.card(S.sub, { x: 1500, y: 420, s: .6, col: PINK, label: 'CARD' });
  const ph = L5.phone(S.sub, { x: 1520, y: 820, s: .55, w: 300, h: 560 }); const b = big(S, 'HOW YOU USE IT', { x: 960, y: 190, size: 100, color: GOLD }); return { f, m, cd, ph, b, k: at('how you use') };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug', expr: 'smile' }); L5.pop(s.m, lt, .2, { bob: 2 }); s.m.tick(t); L5.pop(s.cd, lt, .5, { bob: 5, sway: 4 }); L5.pop(s.ph, lt, .8, { bob: 5 }); s.b.set(lt, s.k - .2); });

cut(N('by the end of this video', 50.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cl = clip(S.sub, { x: 1240, y: 560, s: .92, items: ['FIND THE FEES', 'CASH AT THE TILL', 'CARD / INSTANT', 'COMPARE RIGHT'] }); const f = thabo(S.sub, { x: 500, y: 1000, s: 1.15 }); const c = chip(S, '4 WAYS TO PAY LESS', 520, 260, GOLD, 56);
  return { cl, f, c, k: at('four simple') };
}, (s, lt, t) => { L5.pop(s.cl, lt, 0, { bob: 3 }); for (let i = 0; i < 4; i++) s.cl.tick(i, (lt - s.k - i * .35) / .4); s.f.set(t, { pose: 'point', expr: 'smile' }); s.c.set(lt, s.k - .2); });

cut(N('lets start from zero', 57.0), 'navy', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 470, r: 190, label: '0' }); const b = big(S, 'LET’S START FROM ZERO', { x: 960, y: 820, size: 110, color: GOLD }); cue(a + .2, 'chime', .2); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 470 + Math.sin(lt * 2) * 10, 0, 1, .6 + .4 * Math.cos(lt * 3)); s.b.set(lt, .1); }, { in: 'iris', chap: true });

// =====================================================================================================
// CH1 PROBLEM (night): Thabo, the ATM habit, the fee he sees, what a branch costs
// =====================================================================================================
cut(N('meet thabo', 58.9), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.1, x0: -30, x1: 30 }, stars: 60 }, (S, at, a) => {
  const f = thabo(S.sub, { x: 960, y: 1000, s: 1.45 }); const t = chip(S, 'THABO', 960, 170, GOLD, 64); const t2 = small(S, 'AN ILLUSTRATION', 960, 250); cue(a + .2, 'pop', .2); return { f, t, t2 };
}, (s, lt, t) => { s.f.set(t, { pose: lt > .2 && lt < 1.1 ? 'wave' : 'stand', expr: 'smile' }); s.t.set(lt, .1); s.t2.set(lt, .3); });

cut(N('he works in johannesburg', 60.1), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'cbd', { x: 1300, y: 470, w: 820, h: 520, rot: 2 }); const f = thabo(S.sub, { x: 500, y: 1000, s: 1.25 }); const c = chip(S, 'JOHANNESBURG', 500, 190, '#fff', 54); const fl = FLAG(S, 'za', 730, 190, 34);
  return { p, f, c, fl };
}, (s, lt, t) => { s.p.set(lt, .05); s.f.set(t, { walk: t * 6, x: 420 + lt * 40, expr: 'smile' }); s.c.set(lt, .2); L5.pop(s.fl, lt, .4); });

cut(N('paid once a month', 62.2), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const c = cal(S.sub, { x: 640, y: 560, s: .95, top: 'PAYDAY', bigT: '25', sub: 'ONCE A MONTH', col: GREEN }); const d = L5.doc(S.sub, { x: 1320, y: 560, s: 1.0, w: 400, h: 500, title: 'PAYSLIP', accentC: GREEN, lines: 5 }); return { c, d };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); L5.pop(s.d, lt, .3, { bob: 4, sway: 2 }); });

cut(N('every payday he does what his parents did', 63.4), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const e = person(S.sub, 6, LILAC, { x: 620, y: 1000, s: 1.15, elder: true }); const f = thabo(S.sub, { x: 1000, y: 1000, s: 1.2 }); const m = L5.atm(S.sub, { x: 1520, y: 1000, s: .7, label: 'ATM' });
  const c = chip(S, 'THE FAMILY HABIT', 820, 220, '#fff', 50); return { e, f, m, c };
}, (s, lt, t) => { s.e.set(t, { walk: t * 5, x: 560 + lt * 60 }); s.f.set(t, { walk: t * 5, x: 940 + lt * 60 }); L5.pop(s.m, lt, 0, { bob: 1 }); s.m.tick(t); s.c.set(lt, .3); });

cut(N('he goes to an atm', 65.8), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.12 }, stars: 40 }, (S, at, a) => {
  const m = L5.atm(S.sub, { x: 1080, y: 1000, s: .85, label: 'ATM', screenText: 'R500' }); const f = thabo(S.sub, { x: 600, y: 1000, s: 1.2 }); cue(a + at('cash'), 'coin', .15); return { m, f, k: at('cash') };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.tick(t); s.m.dispense(clamp((lt - s.k + .4) / 1.0)); s.f.set(t, { pose: 'give', expr: 'smile' }); });

cut(N('500 rand for transport', 68.7), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const cr = L5.car(S.sub, { x: 760, y: 930, s: 1.0, col: '#f4f1ff' }); const b = big(S, 'R500', { x: 1420, y: 360, size: 150, color: GOLD }); const c = chip(S, 'TRANSPORT', 1420, 520, '#fff', 54);
  const b2 = L5.basket(S.sub, { x: 1420, y: 920, s: .9 }); const c2 = chip(S, 'R500 GROCERIES', 1420, 700, GOLD, 50); return { cr, b, c, b2, c2, k: at('groceries') };
}, (s, lt, t) => { s.cr.tick(t, .8); L5.T(s.cr, 760 + Math.sin(lt) * 30, 930, 0, 1); s.b.set(lt, 0); s.c.set(lt, .2); L5.pop(s.b2, lt, s.k - .2, { bob: 3 }); s.c2.set(lt, s.k - .1); });

cut(N('a bit more later in the month', 72.2), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 960, y: 560, n: 30, cols: 10, dx: 120, dy: 120, col: '#3a3f6a', off: '#3a3f6a', r: 34 }); const visits = [0, 9, 17, 24];
  const ms = visits.map(v => { const d = mt.dots[v]; return L5.coin(S.sub, { x: 960 + +d.getAttribute('cx'), y: 560 + +d.getAttribute('cy'), r: 40, col: RED, label: 'ATM' }); });
  const c = chip(S, 'ONE MONTH OF ATM TRIPS', 960, 200, '#fff', 50); return { mt, ms, c };
}, (s, lt) => { s.ms.forEach((m, i) => L5.pop(m, lt, .2 + i * .45, { bob: 2 })); s.c.set(lt, 0); });

cut(N('he never looks at what it costs', 74.1), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'walkers', { x: 1280, y: 480, w: 820, h: 560, rot: -2 }); const f = thabo(S.sub, { x: 520, y: 1000, s: 1.2 }); const d = L5.doc(S.sub, { x: 760, y: 700, s: .4, w: 300, h: 380, title: 'SLIP', lines: 4 });
  const c = chip(S, 'MOST OF US DON’T', 1280, 820, GOLD, 50); return { p, f, d, c, k: at('most of us') };
}, (s, lt, t) => { s.p.set(lt, 0); s.f.set(t, { walk: t * 5, x: 520 - lt * 30, expr: 'smile' }); const q = clamp(lt / 1.4); L5.T(s.d, 700 - q * 40, 700 + q * 280, q * 120, .4); s.d.setAttribute('opacity', 1 - clamp((lt - 1.2) / .4)); s.c.set(lt, s.k - .2); });

cut(N('heres the strange part', 77.5), 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.1 }, stars: 40 }, (S, at, a) => {
  const f = thabo(S.sub, { x: 760, y: 1000, s: 1.3 }); const b = L5.bankFront(S.sub, { x: 1440, y: 940, s: .7 }); const q = big(S, '“WHAT DOES YOUR BANK COST?”', { x: 960, y: 200, size: 80, color: '#fff' });
  return { f, b, q, k: at('if you asked') };
}, (s, lt, t) => { s.f.set(t, { pose: 'think', expr: 'o' }); L5.pop(s.b, lt, 0, { bob: 1 }); s.q.set(lt, s.k - .1); });

cut(N('hed tell you the monthly fee', 81.5), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = thabo(S.sub, { x: 600, y: 1000, s: 1.25 }); const c = cal(S.sub, { x: 1300, y: 540, s: .85, top: 'MONTHLY FEE', bigT: 'R', sub: 'A FEW RAND', col: BLUE }); const co = L5.coin(S.sub, { x: 1560, y: 820, r: 60 });
  return { f, c, co, k: at('a few rand') };
}, (s, lt, t) => { s.f.set(t, { pose: 'present', expr: 'smile', talk: lt < 1.6 ? 1 : 0 }); L5.pop(s.c, lt, .1, { bob: 3 }); L5.pop(s.co, lt, s.k - .1, { bob: 5 }); });

cut(N('thats the fee he sees', 84.7), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const bg = berg(S, { x: 960, y: 520, top: 'THE FEE HE SEES', bottom: 'THE FEE HE PAYS', botV: 'MUCH BIGGER' }); return { bg, k: at('much bigger') };
}, (s, lt, t) => { s.bg.tick(t); s.bg.reveal(clamp((lt - s.k + .4) / 1.0)); });

cut(N('before this video ends', 89.4), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 760, y: 900, s: 1.0 }); const f = thabo(S.sub, { x: 1300, y: 1000, s: 1.15 }); const b = big(S, 'R ? A YEAR', { x: 760, y: 260, size: 120, color: GOLD }); const c = chip(S, 'WE’LL WORK IT OUT', 1300, 330, '#fff', 46);
  return { j, f, b, c };
}, (s, lt, t) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.4 + .1 * Math.sin(lt)); s.f.set(t, { pose: 'think' }); s.b.set(lt, .2); s.c.set(lt, .6); });

cut(N('here is what a bank branch costs', 93.3), 'purple', { ground: 'city', cam: { z0: 1.1, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const bk = L5.bankFront(S.sub, { x: 960, y: 960, s: 1.25 }); const b = big(S, 'A BRANCH', { x: 960, y: 200, size: 110, color: '#fff' }); return { bk, b };
}, (s, lt) => { L5.pop(s.bk, lt, 0, { bob: 1 }); s.b.set(lt, .1); });

cut(N('rent in a busy street', 96.8), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'sandton2', { x: 1140, y: 500, w: 900, h: 560, rot: 2 }); const pt = L5.priceTag(S.sub, { x: 440, y: 420, s: 1.3, text: 'RENT', col: ORANGE, tc: '#fff' });
  const pt2 = L5.priceTag(S.sub, { x: 440, y: 680, s: 1.0, text: 'SECURITY', col: RED, tc: '#fff' }); return { p, pt, pt2, k: at('security') };
}, (s, lt, t) => { s.p.set(lt, 0); L5.pop(s.pt, lt, .1, { bob: 4, sway: 4 }); s.pt.tick(t); L5.pop(s.pt2, lt, s.k - .2, { bob: 4, sway: 4 }); s.pt2.tick(t + 1); });

cut(N('tellers', 99.2), 'purple', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = person(S.sub, 3, TEAL, { x: 560, y: 1000, s: 1.1 }); const t1 = chip(S, 'TELLERS', 560, 330, '#fff', 54); const tr = L5.truck(S.sub, { x: 1320, y: 960, s: 1.0, label: 'CASH' }); const t2 = chip(S, 'CASH VANS', 1320, 480, '#fff', 54);
  return { f, t1, tr, t2, k: at('cash vans') };
}, (s, lt, t) => { s.f.set(t, { pose: 'present', expr: 'smile' }); s.t1.set(lt, 0); L5.pop(s.tr, lt, s.k - .3, { bob: 1 }); s.tr.tick(t, .5); s.t2.set(lt, s.k - .1); });

cut(N('somebody has to pay for all of that', 101.1), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const st = stack(S.sub, { x: 760, y: 880, n: 12, r: 60 }); const b = big(S, 'WHO PAYS?', { x: 1300, y: 460, size: 140, color: GOLD }); return { st, b };
}, (s, lt) => { s.st.show(clamp(lt / 1.2)); s.b.set(lt, .2); });

cut(N('and part of the bill lands', 103.0), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const f = thabo(S.sub, { x: 460, y: 1000, s: 1.15 }); const bk = L5.bankFront(S.sub, { x: 1460, y: 960, s: .8 }); const ln = L5.link(S.sub, 560, 640, 1340, 600, { col: GOLD, bend: -160, n: 6 });
  const c = chip(S, 'IN FEES, A FEW RAND AT A TIME', 960, 250, GOLD, 48); return { f, bk, ln, c, k: at('in fees') };
}, (s, lt, t) => { s.f.set(t, { pose: 'give', expr: 'worried' }); L5.pop(s.bk, lt, 0, { bob: 1 }); if (s.ln.tick) s.ln.tick(t); s.c.set(lt, s.k - .2); });

cut(N('thats the gap a small team saw', 108.7), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const bd = board(S.sub, { x: 960, y: 480, s: 1.05 }); const fs = [0, 1, 2].map(i => person(S.sub, 11 + i, [PINK, CYAN, YEL][i], { x: 560 + i * 400, y: 1040, s: .85 })); return { bd, fs, k: at('what if') };
}, (s, lt, t) => { L5.pop(s.bd, lt, 0, { bob: 2 }); s.bd.cross((lt - 1.0) / .8); s.fs.forEach((f, i) => f.set(t + i, { pose: i === 1 ? 'point' : 'think', look: i - 1 })); });

// =====================================================================================================
// CH2 KIOSK (teal): Feb 2019, 500 kiosks in Pick n Pay and Boxer, five minutes, the fees
// =====================================================================================================
cut(N('in february 2019 time bank', 115.3), 'teal', { ground: 'hills', cam: { z0: 1.12, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = cal(S.sub, { x: 560, y: 560, s: .95, top: 'FEBRUARY', bigT: '2019', sub: 'OPEN TO ALL', col: '#1fa8b8' }); c.big.setAttribute('font-size', 170);
  const l = logo(S, 'tyme', { x: 1320, y: 460, from: 'right', caption: 'THEN: TYMEBANK' }); cue(a + .2, 'whoosh', .2); return { c, l };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); s.l.set(lt, .3); }, { chap: true });

cut(N('it had no branches', 120.3), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 560, s: 1.05, w: 330, h: 620, glow: GT, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#0f3a4a' }, g); const dl = sv('rect', { x: w / 2 - 90, y: 150, width: 90, height: 300, fill: GT }, g); const dr = sv('rect', { x: w / 2, y: 150, width: 90, height: 300, fill: GT }, g);
    L5.txt(g, 'DIGITAL DOORS', { x: w / 2, y: 520, 'font-size': 32, fill: '#fff' }); return t => { const o = 40 + Math.sin(t * 1.5) * 30; dl.setAttribute('x', w / 2 - 90 - o); dr.setAttribute('x', w / 2 + o); }; } });
  const st = L5.stamp(S.ui, 'NO BRANCHES', { x: 1320, y: 520, size: 110, col: RED, rot: -6, bg: 'rgba(255,255,255,.85)' }); cue(a + .3, 'stamp', .2); return { p, st };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 4 }); s.st.set(lt, .3); });

cut(N('instead it put more than 500 kiosks', 122.3), 'teal', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const ks = kioskRow(S.sub, { n: 8, x0: 260, dx: 200, y: 980, s: .5 }); const b = big(S, '500+ KIOSKS', { x: 960, y: 230, size: 140, color: GOLD }); cue(a + .3, 'pop', .2); return { ks, b, k: at('500') };
}, (s, lt, t) => { s.ks.forEach((k, i) => { L5.pop(k, lt, i * .14, { bob: 2, ph: i }); k.tick(t + i); }); s.b.set(lt, s.k - .2); });

cut(N('inside pick n pay and boxer stores', 124.3), 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const l1 = logo(S, 'pnp', { x: 600, y: 420, from: 'left' }); const l2 = logo(S, 'boxer', { x: 1320, y: 440, from: 'right' }); const sh = L5.shop(S.sub, { x: 960, y: 1000, s: .8, sign: 'SUPERMARKET' }); const k = L5.kiosk(S.sub, { x: 1500, y: 1020, s: .5 });
  return { l1, l2, sh, k, k2: at('boxer') };
}, (s, lt, t) => { s.l1.set(lt, 0); s.l2.set(lt, s.k2 - .2); L5.pop(s.sh, lt, .2, { bob: 1 }); L5.pop(s.k, lt, .5, { bob: 2 }); s.k.tick(t); });

cut(N('heres how it worked', 127.3), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.1 } }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 1240, y: 940, s: 1.2, sign: 'SUPERMARKET' }); const f = thabo(S.sub, { x: 420, y: 1000, s: 1.1 }); const c = chip(S, 'YOU WALK IN TO BUY BREAD', 700, 240, '#fff', 48);
  return { sh, f, c, k: at('you walk in') };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 1 }); s.f.set(t, { walk: t * 6, x: 380 + lt * 150, expr: 'smile' }); s.c.set(lt, s.k - .1); });

cut(N('at a small kiosk near the entrance', 130.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 20 }, (S, at, a) => {
  const k = L5.kiosk(S.sub, { x: 960, y: 1000, s: 1.05 }); const h = helper(S.sub, { x: 1440, y: 1000, s: 1.15, flip: true }); const f = thabo(S.sub, { x: 500, y: 1000, s: 1.1 });
  const c = chip(S, 'A KIOSK HELPER', 1440, 330, GT, 44); return { k, h, f, c };
}, (s, lt, t) => { L5.pop(s.k, lt, 0, { bob: 1 }); s.k.tick(t); s.h.set(t, { pose: 'present', flip: true, expr: 'smile', talk: lt > .5 && lt < 2 ? 1 : 0 }); s.f.set(t, { pose: 'stand', expr: 'smile' }); s.c.set(lt, .4); });

cut(N('takes your id number and your fingerprint', 132.5), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.12 }, stars: 20 }, (S, at, a) => {
  const k = L5.kiosk(S.sub, { x: 960, y: 1300, s: 1.6 }); const c1 = chip(S, 'ID NUMBER', 360, 640, '#fff', 50); const c2 = chip(S, 'FINGERPRINT', 1580, 640, GOLD, 50); cue(a + at('fingerprint'), 'tick', .2);
  return { k, c1, c2, k1: at('id'), k2: at('fingerprint') };
}, (s, lt, t) => { L5.pop(s.k, lt, 0, { bob: 1 }); s.k.tick(t); s.k.scan(clamp((lt - s.k2 + .2) / 1.2)); s.c1.set(lt, s.k1 - .2); s.c2.set(lt, s.k2 - .2); });

cut(N('in under five minutes', 135.6), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const hg = L5.hourglass(S.sub, { x: 600, y: 560, s: 1.1 }); const b = big(S, 'UNDER 5 MINUTES', { x: 1260, y: 380, size: 100, color: GOLD }); const cd = L5.card(S.sub, { x: 1280, y: 700, s: .7, col: PINK, label: 'DEBIT CARD' });
  return { hg, b, cd, k: at('debit card') };
}, (s, lt, t) => { L5.pop(s.hg, lt, 0, { bob: 3 }); s.hg.set(clamp(lt / 3)); s.hg.tick(t); s.b.set(lt, .1); L5.pop(s.cd, lt, s.k - .4, { bob: 5, sway: 4 }); });

cut(N('no payslip', 139.9), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const ds = ['PAYSLIP', 'FORMS', 'QUEUE'].map((t2, i) => L5.doc(S.sub, { x: 480 + i * 480, y: 560, s: .9, w: 320, h: 420, title: t2, accentC: [BLUE, PINK, ORANGE][i], lines: 5 }));
  const xs = ds.map((d, i) => sv('path', { d: 'M-130,-150 L130,150 M130,-150 L-130,150', stroke: RED, 'stroke-width': 22, 'stroke-linecap': 'round', fill: 'none', opacity: 0 }, d));
  const ks = [at('payslip'), at('paperwork'), at('queue')]; ks.forEach(k => cue(a + k, 'tick', .15)); return { ds, xs, ks };
}, (s, lt) => { s.ds.forEach((d, i) => L5.pop(d, lt, i * .12, { bob: 3, ph: i })); s.xs.forEach((x, i) => x.setAttribute('opacity', clamp((lt - s.ks[i]) / .2))); });

cut(N('and the fees were simple', 143.7), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const k = L5.kiosk(S.sub, { x: 300, y: 1000, s: .75 }); const r = rec(S, { x: 1150, y: 520, w: 1180, source: 'Engineering News', date: '15 Mar 2019', quote: 'There are no monthly fees … Cash withdrawals at Pick n Pay and Boxer till points are free, whereas it costs R8 at any automated teller machine', hl: ['no monthly fees', 'till points are free', 'R8'] });
  return { k, r, k1: at('no monthly'), k2: at('paying with'), k3: at('taking cash') };
}, (s, lt, t) => { L5.pop(s.k, lt, 0, { bob: 2 }); s.k.tick(t); s.r.set(lt, .1, { hlAt: [s.k1, s.k3 + .6, s.k3 + 2.6] }); });

cut(N('paying with your card was free', 146.6), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const tl = L5.till(S.sub, { x: 1180, y: 960, s: .95, screen: 'R0.00' }); const cd = L5.card(S.sub, { x: 620, y: 480, s: .75, col: PINK, label: 'DEBIT CARD' }); const c = chip(S, 'CARD PAYMENTS: FREE', 620, 760, GREEN, 50);
  return { tl, cd, c };
}, (s, lt) => { L5.pop(s.tl, lt, 0, { bob: 2 }); const q = E.ioC(clamp((lt - .3) / .8)); L5.T(s.cd, 620 + q * 480, 420 + q * 330, -10 * q, .6); s.c.set(lt, .5); });

cut(N('taking cash at a pick n pay', 148.6), 'mint', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const tl = L5.till(S.sub, { x: 700, y: 980, s: 1.0, screen: 'CASH' }); const l1 = logo(S, 'pnp', { x: 1380, y: 320, w: 440, h: 145, from: 'right' }); const l2 = logo(S, 'boxer', { x: 1380, y: 560, w: 360, h: 160, from: 'right' });
  const c = chip(S, 'CASH AT THE TILL: FREE', 1380, 780, GREEN, 48); return { tl, l1, l2, c, k: at('boxer') };
}, (s, lt) => { L5.pop(s.tl, lt, 0, { bob: 2 }); s.tl.open(clamp((lt - .4) / .5)); s.l1.set(lt, .1); s.l2.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('an atm cost 8 rand', 151.9), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const m = L5.atm(S.sub, { x: 760, y: 1000, s: .8, label: 'ATM', screenText: 'R8 FEE' }); const pt = L5.priceTag(S.sub, { x: 1380, y: 420, s: 1.5, text: 'R8', col: ORANGE, tc: '#fff' }); const c = chip(S, 'AN ATM IN 2019', 1380, 840, '#fff', 46);
  cue(a + at('8'), 'ding', .15); return { m, pt, c };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.tick(t); L5.pop(s.pt, lt, .3, { bob: 4, sway: 4 }); s.pt.tick(t); s.c.set(lt, .5); });

cut(N('think about who that helped', 154.3), 'mint', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const f = person(S.sub, 7, YEL, { x: 520, y: 1000, s: 1.2, female: true }); const j = L5.jar(S.sub, { x: 900, y: 940, s: .7 }); const c = chip(S, 'HER FIRST BANK ACCOUNT', 700, 230, GOLD, 52);
  const p = photo(S, 'walkers', { x: 1440, y: 520, w: 640, h: 440, rot: 2 });
  return { f, j, c, p, k: at('never had') };
}, (s, lt, t) => { s.f.set(t, { pose: lt > s.k ? 'cheer' : 'stand', expr: 'smile' }); L5.pop(s.j, lt, .2, { bob: 2 }); s.j.level(.5); s.c.set(lt, s.k - .1); s.p.set(lt, .3); });

cut(N('someone who lived far from a branch', 158.3), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const mm = minimap(S, {}); return { mm, k: at('near a supermarket') };
}, (s, lt, t) => { L5.pop(s.mm.h, lt, 0, { bob: 2 }); L5.pop(s.mm.bk, lt, .3, { bob: 1 }); L5.pop(s.mm.sh, lt, s.k - .2, { bob: 2 }); s.mm.lb.set(lt, .5); s.mm.ln.set(lt, s.k); s.mm.tick(t); });

cut(N('remember that word free', 161.8), 'magenta', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const b = big(S, 'FREE?', { x: 960, y: 440, size: 260, color: GOLD }); const co = L5.coin(S.sub, { x: 960, y: 800, r: 90, label: '?' }); const c = chip(S, 'A BANK STILL HAS TO MAKE MONEY', 960, 960, '#fff', 44);
  return { b, co, c, k: at('because') };
}, (s, lt) => { s.b.set(lt, .1); L5.pop(s.co, lt, .4, { bob: 6, sway: 6 }); s.c.set(lt, s.k - .1); });

cut(N('well come back to that', 166.7), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 50 }, (S, at, a) => {
  const t = L5.tower(S.sub, { x: 960, y: 980, s: .9, label: '' }); const ln = L5.lens(S.sub, { x: 1400, y: 440, s: .9 }); const c = chip(S, 'HOLD THAT THOUGHT', 760, 260, '#fff', 50); return { t, ln, c };
}, (s, lt) => { L5.pop(s.t, lt, 0, { bob: 1 }); L5.pop(s.ln, lt, .2, { bob: 6, sway: 5 }); s.c.set(lt, .2); });

// =====================================================================================================
// CH3 GROWTH (purple): 3 million, 85% at kiosks, helpers, first profit, the rebrand, Pick n Pay exit, 13 million
// =====================================================================================================
cut(N('people came', 168.3), 'purple', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const sh = L5.shop(S.sub, { x: 1440, y: 940, s: .95, sign: 'SUPERMARKET' }); const fs = [0, 1, 2, 3, 4].map(i => person(S.sub, 20 + i, [PINK, CYAN, YEL, ORANGE, GREEN][i], { x: 200 + i * 190, y: 1000, s: .85, female: i % 2 === 1 }));
  const p = photo(S, 'bridge', { x: 760, y: 300, w: 560, h: 380, rot: -2 });
  cue(a + .1, 'whoosh', .2); return { sh, fs, p };
}, (s, lt, t) => { L5.pop(s.sh, lt, 0, { bob: 1 }); s.p.set(lt, 0); s.fs.forEach((f, i) => f.set(t + i, { walk: t * 6 + i, x: 200 + i * 190 + lt * 120 })); }, { chap: true });

cut(N('by march 2021 the bank said', 169.3), 'purple', { ground: 'hills', cam: { z0: 1.1, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const cr = crowd(S.sub, { x0: 260, y0: 720, cols: 14, rows: 3, dx: 105, dy: 120 }); const b = big(S, '3 MILLION', { x: 960, y: 260, size: 170, color: GOLD }); const c = chip(S, 'CUSTOMERS, MARCH 2021', 960, 420, '#fff', 44);
  return { cr, b, c, k: at('three million') };
}, (s, lt) => { s.cr.set(lt, 0, 2.2); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('and it was opening between', 174.1), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const k = L5.kiosk(S.sub, { x: 300, y: 1000, s: .75 }); const r = rec(S, { x: 1150, y: 520, w: 1180, source: 'BusinessTech', date: '31 Mar 2021', quote: 'the digital bank consistently onboarding between 100,000 and 120,000 customers each month', hl: ['100,000 and 120,000 customers each month'] });
  return { k, r, k1: at('100000') };
}, (s, lt, t) => { L5.pop(s.k, lt, 0, { bob: 2 }); s.k.tick(t); s.k.card(((lt * .7) % 1)); s.r.set(lt, .1, { hlAt: [s.k1] }); });

cut(N('thats three to four thousand', 179.2), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const ck = clock(S.sub, { x: 560, y: 540, s: 1.0, col: LILAC }); const b = big(S, '3 000 – 4 000', { x: 1300, y: 400, size: 120, color: GOLD }); const c = chip(S, 'NEW CUSTOMERS A DAY', 1300, 560, '#fff', 48);
  const cr = crowd(S.sub, { x0: 1000, y0: 820, cols: 7, rows: 2, dx: 95, dy: 110 }); return { ck, b, c, cr };
}, (s, lt, t) => { L5.pop(s.ck, lt, 0, { bob: 3 }); s.ck.tick(t * 6, 2 + lt); s.b.set(lt, .1); s.c.set(lt, .4); s.cr.set(lt, .3, 2.5); });

cut(N('and 85 of those accounts', 182.6), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = pie(S, [[85, GT, 'AT A KIOSK 85%'], [15, PINK, 'ONLINE 15%']], { x: 680, y: 560, r: 300 }); const k = L5.kiosk(S.sub, { x: 1560, y: 1020, s: .45 }); return { p, k };
}, (s, lt, t) => { s.p.set(lt, .1); L5.pop(s.k, lt, .6, { bob: 2 }); s.k.tick(t); });

cut(N('why did it work', 187.4), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'carts', { x: 1220, y: 500, w: 860, h: 560, rot: -2 }); const b = big(S, 'WHY DID IT WORK?', { x: 600, y: 470, size: 96, color: GOLD, width: 900 }); const pl = small(S, 'PHOTO: SUPERMARKET TROLLEYS', 1220, 820);
  return { p, b, pl };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .1); s.pl.set(lt, .5); });

cut(N('the kiosks were staffed by helpers', 188.7), 'purple', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const h = helper(S.sub, { x: 760, y: 1000, s: 1.35 }); const k = L5.kiosk(S.sub, { x: 1320, y: 1000, s: .85 }); const c = chip(S, 'HELPERS FROM LOCAL COMMUNITIES', 960, 210, GT, 48);
  const hs = [0, 1].map(i => L5.house(S.sub, { x: 200 + i * 1500, y: 980, s: .45, col: [ORANGE, PINK][i] })); return { h, k, c, hs, k1: at('local') };
}, (s, lt, t) => { s.h.set(t, { pose: lt < 1.2 ? 'wave' : 'present', expr: 'smile' }); L5.pop(s.k, lt, .2, { bob: 1 }); s.k.tick(t); s.c.set(lt, s.k1 - .3); s.hs.forEach((h, i) => L5.pop(h, lt, .3 + i * .2, { bob: 1 })); });

cut(N('and people were already there', 192.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'aisle', { x: 1220, y: 480, w: 860, h: 560, rot: 2 }); const b = L5.basket(S.sub, { x: 500, y: 900, s: 1.0 }); const c = chip(S, 'EVERY WEEK', 500, 520, GOLD, 56); const pl = small(S, 'PHOTO: A SUPERMARKET AISLE', 1220, 800);
  return { p, b, c, pl };
}, (s, lt) => { s.p.set(lt, 0); L5.pop(s.b, lt, .1, { bob: 3 }); s.c.set(lt, .5); s.pl.set(lt, .6); });

cut(N('the bank didnt ask people', 195.7), 'purple', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const bk = L5.bankFront(S.sub, { x: 1440, y: 960, s: .75 }); const f = person(S.sub, 30, YEL, { x: 420, y: 1000, s: 1.1 }); const ln = sv('path', { d: 'M560,700 Q960,520 1300,700', stroke: '#fff', 'stroke-width': 10, 'stroke-dasharray': '6 24', fill: 'none', 'stroke-linecap': 'round' }, S.sub.svg);
  const k = L5.kiosk(S.sub, { x: 1300, y: 1000, s: .6 }); const c = chip(S, 'IT WENT TO THEM', 960, 240, GOLD, 54); return { bk, f, ln, k, c, k1: at('it went') };
}, (s, lt, t) => { L5.pop(s.bk, lt, 0, { bob: 1 }); s.f.set(t, { pose: 'stand' }); s.ln.setAttribute('opacity', 1 - clamp((lt - s.k1) / .4)); const q = E.ioC(clamp((lt - s.k1) / 1.0)); L5.pop(s.k, lt, s.k1 - .2, { x: 1300 - q * 720, bob: 2 }); s.k.tick(t); s.c.set(lt, s.k1); });

cut(N('in december 2023', 199.5), 'sunset', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const c = cal(S.sub, { x: 420, y: 560, s: .8, top: 'DECEMBER', bigT: '2023', sub: 'FIRST PROFIT', col: GREEN }); c.big.setAttribute('font-size', 160);
  const r = rec(S, { x: 1220, y: 520, w: 1000, source: 'TymeBank release', date: '16 Jan 2024', quote: 'it reached its first month of profitability in December 2023, less than five years since launching in February 2019', hl: ['first month of profitability', 'less than five years'] });
  return { c, r, k1: at('first month'), k2: at('less than five') };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); s.r.set(lt, .2, { hlAt: [s.k1, s.k2] }); });

cut(N('by then it had more than eight', 206.2), 'sunset', { ground: 'hills', cam: { z0: 1.1, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const cr = crowd(S.sub, { x0: 200, y0: 700, cols: 16, rows: 3, dx: 100, dy: 120 }); const b = big(S, '8.5 MILLION', { x: 960, y: 270, size: 160, color: GOLD }); return { cr, b, k: at('eight') };
}, (s, lt) => { s.cr.set(lt, 0, 1.4); s.b.set(lt, s.k - .1); });

cut(N('then came 2026', 210.0), 'night', { ground: 'none', cam: { z0: 1.14, z1: 1.0 }, stars: 90 }, (S, at, a) => {
  const b = big(S, '2026', { x: 960, y: 480, size: 260, color: GOLD }); const co = L5.coin(S.sub, { x: 960, y: 860, r: 70, label: 'R' }); cue(a + .1, 'whoosh', .2); return { b, co };
}, (s, lt) => { s.b.set(lt, 0); L5.pop(s.co, lt, .2, { bob: 6 }); });

cut(N('time bank became go time bank', 212.0), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const l1 = logo(S, 'tyme', { x: 520, y: 500, from: 'left' }); const l2 = logo(S, 'gotyme', { x: 1360, y: 500, from: 'right' }); const ar = big(S, '→', { x: 950, y: 500, size: 160, color: GOLD });
  const c = chip(S, 'SAME BANK, NEW NAME', 960, 860, '#fff', 50); return { l1, l2, ar, c, k: at('became') };
}, (s, lt) => { s.l1.set(lt, 0); s.ar.set(lt, s.k); s.l2.set(lt, s.k + .3); s.c.set(lt, s.k + .8); });

cut(N('and at the end of march', 214.3), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const l = logo(S, 'pnp', { x: 520, y: 300, w: 460, h: 150, from: 'left' }); const k = L5.kiosk(S.sub, { x: 520, y: 1020, s: .6 });
  const r = rec(S, { x: 1260, y: 540, w: 960, source: 'GoTyme Bank release', date: '2 Mar 2026', quote: 'From 31 March, the bank’s kiosks will no longer be available in Pick n Pay stores', hl: ['no longer be available in Pick n Pay stores'] });
  return { l, k, r, k1: at('left') };
}, (s, lt, t) => { s.l.set(lt, 0); const q = E.inC(clamp((lt - s.k1) / 1.0)); L5.pop(s.k, lt, 0, { x: 520 - q * 700, bob: 2 }); s.k.tick(t); s.r.set(lt, .2, { hlAt: [s.k1 - .3] }); });

cut(N('it kept kiosks in boxer', 218.1), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.06 } }, (S, at, a) => {
  const l1 = logo(S, 'boxer', { x: 560, y: 330, from: 'left' }); const l2 = logo(S, 'tfg', { x: 1360, y: 360, w: 240, h: 240, from: 'right' }); const ks = kioskRow(S.sub, { n: 4, x0: 420, dx: 360, y: 1060, s: .5 });
  const c = chip(S, 'KIOSKS STAY HERE', 960, 580, GT, 46); return { l1, l2, ks, c, k: at('g') };
}, (s, lt, t) => { s.l1.set(lt, 0); s.l2.set(lt, s.k - .4); s.ks.forEach((k, i) => { L5.pop(k, lt, .2 + i * .15, { bob: 2, ph: i }); k.tick(t + i); }); s.c.set(lt, .6); });

cut(N('and it started opening customer hubs', 220.5), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const p = photo(S, 'sandton', { x: 1260, y: 480, w: 840, h: 540, rot: 2 }); const sh = L5.shop(S.sub, { x: 520, y: 960, s: .95, sign: 'CUSTOMER HUB', col: '#1fa8b8' }); const c = chip(S, 'e.g. ROSEBANK MALL, JOHANNESBURG', 1260, 810, '#fff', 38);
  const pl = small(S, 'PHOTO: SANDTON, JOHANNESBURG', 1260, 880); return { p, sh, c, pl, k: at('rosebank') };
}, (s, lt) => { s.p.set(lt, 0); L5.pop(s.sh, lt, .1, { bob: 1 }); s.c.set(lt, s.k - .3); s.pl.set(lt, s.k); });

cut(N('in october the bank said', 225.5), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const l = logo(S, 'gotyme', { x: 400, y: 340, w: 380, h: 256, from: 'left' }); const cr = crowd(S.sub, { x0: 140, y0: 760, cols: 6, rows: 2, dx: 100, dy: 110 });
  const r = rec(S, { x: 1240, y: 520, w: 980, source: 'ITWeb', date: '29 Oct 2026', quote: 'it now serves more than 13 million customers … It has just over eight million monthly active customers.', hl: ['more than 13 million customers', 'just over eight million monthly active'] });
  return { l, cr, r, k1: at('13'), k2: at('just over') };
}, (s, lt) => { s.l.set(lt, 0); s.cr.set(lt, .2, 1.2); s.r.set(lt, .2, { hlAt: [s.k1, s.k2] }); });

cut(N('and just over 8 million', 229.0), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const br = bars(S, [{ label: 'CUSTOMERS', v: 13, col: LILAC, k: 0, txt: '13 MILLION+' }, { label: 'USE IT MONTHLY', v: 8, col: GT, k: .4, txt: 'JUST OVER 8 MILLION' }], { x: 700, y: 400, w: 900, max: 14.5, gap: 210, size: 50 }); return { br };
}, (s, lt) => { s.br.set(lt); });

cut(N('so not everyone who opens', 233.6), 'purple', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const fs = [0, 1, 2, 3, 4].map(i => person(S.sub, 40 + i, [PINK, CYAN, YEL, ORANGE, GREEN][i], { x: 360 + i * 300, y: 1000, s: 1.0 })); const c = chip(S, 'NOT EVERYONE KEEPS USING IT', 960, 240, '#fff', 50);
  return { fs, c, k: at('keeps') };
}, (s, lt, t) => { s.fs.forEach((f, i) => f.set(t + i, { pose: i === 3 ? 'sad' : 'stand', o: i === 3 ? 1 - .6 * clamp((lt - s.k) / .6) : 1 })); s.c.set(lt, .3); });

// =====================================================================================================
// CH4 MONEY (magenta): how a free account makes money: interest, deposits, fees; dormant accounts; GoTyme's own fees
// =====================================================================================================
cut(N('so heres the question we left open', 237.7), 'magenta', { ground: 'none', cam: { z0: 1.12, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const b = big(S, '“FREE”?', { x: 960, y: 420, size: 220, color: GOLD }); const t = L5.tower(S.sub, { x: 960, y: 1060, s: .55 }); cue(a + .1, 'whoosh', .2); return { b, t };
}, (s, lt) => { s.b.set(lt, .1); L5.pop(s.t, lt, .3, { bob: 1 }); }, { chap: true });

cut(N('how does the bank make money', 241.9), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 50 }, (S, at, a) => {
  const t = L5.tower(S.sub, { x: 960, y: 1000, s: 1.0 }); const cs = [0, 1, 2].map(i => L5.coin(S.sub, { x: 560 + i * 400, y: 300, r: 70, label: '?' })); return { t, cs };
}, (s, lt) => { L5.pop(s.t, lt, 0, { bob: 1 }); s.cs.forEach((c, i) => L5.pop(c, lt, .3 + i * .2, { bob: 6, ph: i })); });

cut(N('three ways', 244.7), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ls = ['INTEREST', 'DEPOSITS', 'FEES'].map((t, i) => { const c = L5.coin(S.sub, { x: 480 + i * 480, y: 520, r: 140, label: String(i + 1), col: [GOLD, CYAN, PINK][i] }); const ch = chip(S, t, 480 + i * 480, 760, '#fff', 50); return { c, ch }; });
  return { ls, k: at('first') };
}, (s, lt) => { s.ls.forEach((o, i) => { L5.pop(o.c, lt, i * .2, { bob: 5, ph: i }); o.ch.set(lt, i === 0 ? s.k - .2 : .3 + i * .25); }); });

cut(N('the bank lends money', 247.6), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const t = L5.tower(S.sub, { x: 420, y: 1000, s: .75 }); const f = person(S.sub, 50, ORANGE, { x: 1460, y: 1000, s: 1.15 }); const c1 = L5.coin(S.sub, { x: 0, y: 0, r: 46 }); const c2 = L5.coin(S.sub, { x: 0, y: 0, r: 60, col: GREEN, label: '+' });
  const ch = chip(S, 'BORROWERS PAY INTEREST', 960, 240, GOLD, 50); return { t, f, c1, c2, ch, k: at('borrowers') };
}, (s, lt, t) => { L5.pop(s.t, lt, 0, { bob: 1 }); s.f.set(t, { pose: lt > s.k ? 'give' : 'stand', flip: true }); const q1 = clamp(lt / 1.2), q2 = clamp((lt - s.k) / 1.2);
  L5.T(s.c1, 560 + q1 * 760, 600 - Math.sin(q1 * 3.14) * 200, 0, 1); s.c1.setAttribute('opacity', q1 < 1 ? 1 : 0); L5.T(s.c2, 1320 - q2 * 760, 640 - Math.sin(q2 * 3.14) * 200, 0, 1); s.c2.setAttribute('opacity', q2 > 0 && q2 < 1 ? 1 : 0); s.ch.set(lt, s.k - .2); });

cut(N('in its latest results its loans', 251.2), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const st = stack(S.sub, { x: 520, y: 920, n: 13, r: 64 }); const b = big(S, '+126%', { x: 1260, y: 380, size: 170, color: GOLD }); const c = chip(S, 'LOANS: MORE THAN DOUBLED', 1260, 560, '#fff', 46);
  const s2 = small(S, 'ITWEB, 29 OCT 2026', 1260, 650); return { st, b, c, s2, k: at('doubled') };
}, (s, lt) => { s.st.show(clamp(lt / 3)); s.b.set(lt, .3); s.c.set(lt, s.k - .3); s.s2.set(lt, s.k); });

cut(N('second the money you keep there', 258.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const v = L5.vault(S.sub, { x: 640, y: 560, s: 1.1 }); const b = big(S, 'DEPOSITS', { x: 1300, y: 400, size: 130, color: GOLD }); const c = chip(S, 'THE MONEY YOU KEEP THERE', 1300, 560, '#fff', 48);
  return { v, b, c };
}, (s, lt, t) => { L5.pop(s.v, lt, 0, { bob: 2 }); s.v.tick(t, lt * 40); s.b.set(lt, .2); s.c.set(lt, .5); });

cut(N('the bank can use that money to lend', 264.5), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const v = L5.vault(S.sub, { x: 480, y: 560, s: .8 }); const f = person(S.sub, 52, PINK, { x: 1460, y: 1000, s: 1.1, female: true }); const ln = L5.link(S.sub, 640, 560, 1340, 640, { col: GOLD, bend: -140, n: 5 });
  const c = chip(S, 'DEPOSITS BECOME LOANS', 960, 240, '#fff', 48); return { v, f, ln, c };
}, (s, lt, t) => { L5.pop(s.v, lt, 0, { bob: 2 }); s.v.tick(t, lt * 30); s.f.set(t, { pose: 'cheer', flip: true }); if (s.ln.tick) s.ln.tick(t); s.c.set(lt, .3); });

cut(N('and third fees', 267.1), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const c = cal(S.sub, { x: 480, y: 560, s: .8, top: 'MONTHLY FEE', bigT: 'R0', sub: 'NOT THIS ONE', col: GREEN });
  const pts = ['ATM', 'TILL', 'R7 PAYMENT', 'CARD'].map((t2, i) => L5.priceTag(S.sub, { x: 1040 + (i % 2) * 460, y: 380 + Math.floor(i / 2) * 340, s: .85, text: t2, col: [RED, ORANGE, PINK, LILAC][i], tc: '#fff' }));
  return { c, pts, k: at('small fees') };
}, (s, lt, t) => { L5.pop(s.c, lt, 0, { bob: 3 }); s.pts.forEach((p, i) => { L5.pop(p, lt, .6 + i * .2, { bob: 4, sway: 4 }); p.tick(t + i); }); });

cut(N('its fee income grew 41', 272.6), 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const ch = L5.chart(S.sub, [10, 12, 13, 15, 18, 22, 25, 29, 33], { x: 300, y: 860, w: 800, h: 460, col: PINK }); const b = big(S, '+41%', { x: 1400, y: 420, size: 200, color: GOLD }); const c = chip(S, 'FEE INCOME (ITWEB, 29 OCT 2026)', 1400, 620, '#fff', 40);
  return { ch, b, c };
}, (s, lt) => { if (s.ch.draw) s.ch.draw(clamp(lt / 1.6)); s.b.set(lt, .2); s.c.set(lt, .6); });

cut(N('theres a cost for the bank too', 275.6), 'night', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ps = [0, 1, 2, 3, 4].map(i => L5.phone(S.sub, { x: 360 + i * 300, y: 600, s: .55, w: 300, h: 560, glow: i === 2 ? '#555a7a' : GT, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h, fill: i === 2 ? '#2a2f55' : '#e9fbff' }, g); sv('rect', { x: 0, y: 0, width: w, height: 110, fill: i === 2 ? '#3a3f6a' : GT }, g); L5.txt(g, i === 2 ? 'Zz' : 'R', { x: w / 2, y: h / 2 + 30, 'font-size': 110, fill: i === 2 ? '#8a8fb8' : '#1b1533' }); return null; } })); const c = chip(S, 'NOT EVERY ACCOUNT GETS USED', 960, 220, '#fff', 50);
  return { ps, c, k: at('not every') };
}, (s, lt) => { s.ps.forEach((p, i) => { L5.pop(p, lt, i * .1, { bob: 4, ph: i }); if (i === 2) p.setAttribute('opacity', 1 - .7 * clamp((lt - s.k) / .6)); }); s.c.set(lt, s.k - .1); });

cut(N('in may the banks chief executive', 279.7), 'night', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const ch = L5.chair(S.sub, { x: 360, y: 980, s: .8, name: 'CEO, GOTYME BANK' }); const r = rec(S, { x: 1180, y: 420, w: 1080, source: 'TechCentral', date: '18 May 2026', quote: 'By Jacobs’ own account, 20% of the 13 million accounts are dormant', hl: ['20% of the 13 million accounts are dormant'] });
  const ps = [0, 1, 2, 3, 4].map(i => person(S.sub, 60 + i, [PINK, CYAN, YEL, ORANGE, GREEN][i], { x: 820 + i * 190, y: 1020, s: .6 })); const c = chip(S, '1 IN 5 DORMANT', 1200, 700, RED, 46);
  return { ch, r, ps, c, k: at('one in five') };
}, (s, lt, t) => { L5.pop(s.ch, lt, 0, { bob: 1 }); s.r.set(lt, .2, { hlAt: [s.k] }); s.ps.forEach((p, i) => p.set(t + i, { pose: i === 4 ? 'sad' : 'stand', o: i === 4 ? 1 - .7 * clamp((lt - s.k) / .5) : 1 })); s.c.set(lt, s.k + .2); });

cut(N('an account nobody uses earns', 286.0), 'night', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 700, y: 560, s: 1.0, w: 330, h: 620, glow: '#555a7a', screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#2a2f55' }, g); L5.txt(g, 'Zz', { x: w / 2, y: h / 2, 'font-size': 120, fill: '#8a8fb8' }); return null; } });
  const co = L5.coin(S.sub, { x: 1300, y: 540, r: 150, label: '0', col: '#9aa6c8' }); const c = chip(S, 'NO FEES AT ALL', 1300, 780, '#fff', 50); return { p, co, c };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 2 }); L5.pop(s.co, lt, .3, { bob: 5 }); s.c.set(lt, .6); });

cut(N('so the account is free but banking', 289.6), 'magenta', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 70 }, (S, at, a) => {
  const b1 = big(S, 'FREE ACCOUNT', { x: 960, y: 360, size: 130, color: GREEN }); const b2 = big(S, '≠ FREE BANKING', { x: 960, y: 560, size: 130, color: GOLD }); const cd = L5.card(S.sub, { x: 960, y: 860, s: .55, col: GT, label: '' });
  return { b1, b2, cd, k: at('banking') };
}, (s, lt) => { s.b1.set(lt, .1); s.b2.set(lt, s.k - .2); L5.pop(s.cd, lt, .3, { bob: 5, sway: 4 }); });

cut(N('even at go time today', 292.8), 'teal', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const l = logo(S, 'gotyme', { x: 1440, y: 300, w: 360, h: 243, from: 'right' }); const m = L5.atm(S.sub, { x: 620, y: 1000, s: .78, label: 'OTHER BANK', screenText: 'R500' });
  const pt = L5.priceTag(S.sub, { x: 1180, y: 640, s: 1.3, text: 'R10', col: ORANGE, tc: '#fff' }); const tl = L5.till(S.sub, { x: 1540, y: 1000, s: .55, screen: 'R3' }); const c = chip(S, 'UP TO R3 AT A TILL', 1540, 600, '#fff', 40);
  const s2 = small(S, 'BUSINESSTECH, 5 AUG 2026: R500 WITHDRAWAL', 960, 1030); return { l, m, pt, tl, c, s2, k1: at('10'), k2: at('up to 3') };
}, (s, lt, t) => { s.l.set(lt, 0); L5.pop(s.m, lt, 0, { bob: 1 }); s.m.tick(t); L5.pop(s.pt, lt, s.k1 - .2, { bob: 4, sway: 4 }); s.pt.tick(t); L5.pop(s.tl, lt, s.k2 - .3, { bob: 2 }); s.c.set(lt, s.k2); s.s2.set(lt, s.k1); });

cut(N('instant payments are free up to', 300.8), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const p = app(S.sub, { x: 560, y: 560, s: .95, title: 'INSTANT PAYMENT', big: 'SEND', rows: [['UP TO R5 000', 'FREE', '#1a8a4a'], ['ABOVE R5 000', 'R7', '#c0203a']] });
  const r = rec(S, { x: 1280, y: 520, w: 860, source: 'Euromoney', date: '17 Jul 2026', quote: 'free instant transfers up to ZAR5,000 … and a flat ZAR7 fee above that level', hl: ['free instant transfers up to ZAR5,000', 'ZAR7'] });
  return { p, r, k1: at('free'), k2: at('then 7') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { bob: 4 }); s.r.set(lt, .2, { hlAt: [s.k1, s.k2] }); });

cut(N('thats not a trick', 305.3), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const bs = [0, 1, 2].map(i => L5.bankFront(S.sub, { x: 420 + i * 540, y: 960, s: .55, roof: [BLUE, '#c04ae0', '#1fa8b8'][i] })); const c = chip(S, 'HOW EVERY BANK WORKS', 960, 140, GOLD, 54); const p = photo(S, 'sandton', { x: 1580, y: 330, w: 420, h: 280, rot: 3 });
  const pts = bs.map((b, i) => L5.priceTag(S.sub, { x: 420 + i * 540, y: 450, s: .7, text: 'FEES', col: [RED, ORANGE, PINK][i], tc: '#fff' })); return { bs, c, pts, p, k: at('every bank') };
}, (s, lt, t) => { s.p.set(lt, .2); s.bs.forEach((b, i) => L5.pop(b, lt, i * .15, { bob: 1 })); s.pts.forEach((p, i) => { L5.pop(p, lt, s.k + i * .15, { bob: 4, sway: 4 }); p.tick(t + i); }); s.c.set(lt, s.k - .2); });

cut(N('and its exactly why thabo', 308.2), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.1 }, stars: 40 }, (S, at, a) => {
  const f = thabo(S.sub, { x: 640, y: 1000, s: 1.25 }); const ln = L5.lens(S.sub, { x: 1300, y: 540, s: 1.1 }); const pts = ['R26', 'R14', 'R3'].map((t2, i) => L5.priceTag(S.sub, { x: 1180 + i * 130, y: 520 + (i % 2) * 60, s: .55, text: t2, col: [RED, ORANGE, GOLD][i], tc: '#fff' }));
  const c = chip(S, 'THE SMALL FEES', 1300, 830, GOLD, 50); return { f, ln, pts, c, k: at('small fees') };
}, (s, lt, t) => { s.f.set(t, { pose: 'point', expr: 'o' }); L5.pop(s.ln, lt, 0, { bob: 6, sway: 5 }); s.pts.forEach((p, i) => { L5.pop(p, lt, .3 + i * .15, { bob: 3 }); p.tick(t + i); }); s.c.set(lt, s.k - .2); });

// =====================================================================================================
// CH5 YOU (mint): Thabo's ATM habit worked out, the monthly fee compared, four ways to cut fees
// =====================================================================================================
cut(N('so what does this mean for you', 314.2), 'mint', { ground: 'hills', cam: { z0: 1.12, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const b = big(S, 'WHAT THIS MEANS FOR YOU', { x: 960, y: 300, size: 110, color: '#fff' }); const f = thabo(S.sub, { x: 960, y: 1000, s: 1.2 }); cue(a + .1, 'whoosh', .2); return { f, b, k: at('thabo') };
}, (s, lt, t) => { s.b.set(lt, 0); s.f.set(t, { pose: lt > s.k - .2 ? 'wave' : 'stand', expr: 'smile' }); }, { chap: true });

cut(N('thabos account is with one of the big banks', 318.1), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const t = L5.tower(S.sub, { x: 1500, y: 1020, s: .7, label: '' }); const f = thabo(S.sub, { x: 480, y: 1000, s: 1.2 }); const cd = L5.card(S.sub, { x: 620, y: 300, s: .5, col: BLUE, label: 'BIG BANK' });
  const p = photo(S, 'sandton2', { x: 1180, y: 430, w: 560, h: 360, rot: -2 });
  return { t, f, cd, p };
}, (s, lt, t) => { L5.pop(s.t, lt, 0, { bob: 1 }); s.p.set(lt, .2); s.f.set(t, { pose: 'present', expr: 'smile' }); L5.pop(s.cd, lt, .4, { bob: 5, sway: 4 }); });

cut(N('every month he takes out 500 rand four times', 320.7), 'mint', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const m = L5.atm(S.sub, { x: 1300, y: 1000, s: .8, label: 'OTHER BANK', col: '#c0203a', screenText: 'R500' }); const f = thabo(S.sub, { x: 600, y: 1000, s: 1.2 });
  const cs = [0, 1, 2, 3].map(i => chip(S, (i + 1) + '× R500', 380 + i * 250, 230, '#fff', 44)); return { m, f, cs, k: at('four times') };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.tick(t); s.m.dispense(((lt * .5) % 1)); s.f.set(t, { pose: 'give' }); s.cs.forEach((c, i) => c.set(lt, s.k - .4 + i * .3)); });

cut(N('because its closest', 326.3), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 20 }, (S, at, a) => {
  const mm = minimap(S, { nearLab: 'ATM', farLab: 'HIS OWN BANK' }); const c = chip(S, 'OTHER BANK’S ATM: CLOSEST', 820, 940, RED, 40); return { mm, c };
}, (s, lt, t) => { L5.pop(s.mm.h, lt, 0, { bob: 2 }); L5.pop(s.mm.sh, lt, .2, { bob: 2 }); L5.pop(s.mm.bk, lt, .3, { bob: 1 }); s.mm.lb.set(lt, .5); s.mm.ln.set(lt, .3); s.mm.tick(t); s.c.set(lt, .6); });

cut(N('according to a business tech comparison', 327.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const m = L5.atm(S.sub, { x: 300, y: 1000, s: .62, label: 'ATM', col: '#c0203a' }); const r = rec(S, { x: 1160, y: 500, w: 1180, source: 'BusinessTech: withdrawing R500', date: '5 Aug 2026', quote: 'FNB Gold Aspire · other banks’ ATMs · R12.00 + R2.80 per R100 · R26.00', hl: ['R26.00'] });
  const s2 = small(S, 'ONE BIG BANK’S EVERYDAY ACCOUNT, AS LISTED BY BUSINESSTECH', 1160, 860); return { m, r, s2, k: at('26') };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.tick(t); s.r.set(lt, .1, { hlAt: [s.k] }); s.s2.set(lt, .6); });

cut(N('four times a month is 104', 335.4), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const pts = [0, 1, 2, 3].map(i => L5.priceTag(S.sub, { x: 380 + i * 220, y: 520, s: 1.0, text: 'R26', col: RED, tc: '#fff' })); const b = big(S, '= R104 A MONTH', { x: 1420, y: 520, size: 100, color: GOLD, width: 900 });
  [0, 1, 2, 3].forEach(i => cue(a + .2 + i * .25, 'tick', .12)); return { pts, b, k: at('104') };
}, (s, lt, t) => { s.pts.forEach((p, i) => { L5.pop(p, lt, .1 + i * .25, { bob: 4, sway: 4 }); p.tick(t + i); }); s.b.set(lt, s.k - .3); });

cut(N('over a year thats 1248', 338.2), 'ember', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 600, y: 900, s: 1.1 }); const b = big(S, 'R1 248 A YEAR', { x: 1300, y: 420, size: 130, color: GOLD }); const c = chip(S, 'JUST TO TOUCH HIS OWN MONEY', 1300, 600, '#fff', 44);
  cue(a + at('1248'), 'impact', .25); return { j, b, c, k: at('1248'), k2: at('just to touch') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(1 - clamp((lt - s.k) / 3) * .9); s.b.set(lt, s.k - .2); s.c.set(lt, s.k2 - .2); });

cut(N('just to touch his own money', 341.0), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.1 }, stars: 40 }, (S, at, a) => {
  const f = thabo(S.sub, { x: 960, y: 1000, s: 1.4 }); const pt = L5.priceTag(S.sub, { x: 1440, y: 420, s: 1.2, text: 'R1 248', col: RED, tc: '#fff' }); return { f, pt };
}, (s, lt, t) => { s.f.set(t, { pose: 'sad', expr: 'shock' }); L5.pop(s.pt, lt, .1, { bob: 4, sway: 5 }); s.pt.tick(t); });

cut(N('now the same account the same 500', 344.1), 'mint', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const tl = L5.till(S.sub, { x: 1240, y: 980, s: 1.0, screen: 'R500 CASH' }); const f = thabo(S.sub, { x: 560, y: 1000, s: 1.2 }); const b = L5.basket(S.sub, { x: 900, y: 960, s: .7 });
  const c = chip(S, 'AT A TILL POINT', 1240, 260, GREEN, 54); const p = photo(S, 'store', { x: 560, y: 300, w: 440, h: 280, rot: -3 }); return { tl, f, b, c, p, k: at('till point') };
}, (s, lt, t) => { L5.pop(s.tl, lt, 0, { bob: 2 }); s.p.set(lt, .2); s.tl.open(clamp((lt - s.k) / .6)); s.f.set(t, { pose: 'give', expr: 'smile' }); L5.pop(s.b, lt, .3, { bob: 2 }); s.c.set(lt, s.k - .2); });

cut(N('3 rand a time', 349.5), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const br = bars(S, [{ label: 'A TIME', v: 3, col: GREEN, k: 0, txt: 'R3' }, { label: 'A MONTH', v: 12, col: TEAL, k: at('12') - .3, txt: 'R12' }, { label: 'A YEAR', v: 144, col: GOLD, k: at('144') - .3, txt: 'R144' }], { x: 640, y: 330, w: 980, max: 160, gap: 190, size: 54 });
  const c = chip(S, 'CASH AT A TILL', 960, 200, '#fff', 46); return { br, c };
}, (s, lt) => { s.br.set(lt); s.c.set(lt, 0); });

cut(N('thats more than 1100', 354.6), 'mint', { ground: 'hills', cam: { z0: 1.08, z1: 1.0 } }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 920, s: 1.1 }); const b = big(S, 'R1 100+ SAVED', { x: 1300, y: 380, size: 120, color: GOLD }); const c = chip(S, 'EVERY YEAR, SAME BANK', 1300, 540, '#fff', 46); cue(a + .3, 'coin', .2);
  return { j, b, c };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / 2.5)); s.b.set(lt, .1); s.c.set(lt, .6); });

cut(N('he only changed how he takes out cash', 359.9), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const f = thabo(S.sub, { x: 760, y: 1000, s: 1.3 }); const tl = L5.till(S.sub, { x: 1420, y: 980, s: .7, screen: 'R3' }); const c = chip(S, 'ONLY THE HABIT CHANGED', 760, 240, GOLD, 50); return { f, tl, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'cheer', expr: 'smile' }); L5.pop(s.tl, lt, .2, { bob: 2 }); s.c.set(lt, .3); });

cut(N('now compare that with a monthly fee', 362.8), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const f = thabo(S.sub, { x: 560, y: 1000, s: 1.2 }); const c = cal(S.sub, { x: 1300, y: 540, s: .85, top: 'MONTHLY FEE', bigT: '?', sub: 'COMPARE', col: BLUE }); return { f, c };
}, (s, lt, t) => { s.f.set(t, { pose: 'think' }); L5.pop(s.c, lt, .1, { bob: 3 }); });

cut(N('charge 7 rand 50 a month', 369.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const c = cal(S.sub, { x: 620, y: 560, s: .9, top: 'MONTHLY FEE', bigT: 'R7.50', sub: '× 12 MONTHS', col: BLUE }); c.big.setAttribute('font-size', 150); const b = big(S, '= R90 A YEAR', { x: 1360, y: 520, size: 110, color: GOLD, width: 900 });
  return { c, b };
}, (s, lt) => { L5.pop(s.c, lt, 0, { bob: 3 }); s.b.set(lt, 1.0); });

cut(N('thats 90 rand a year', 371.7), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const br = bars(S, [{ label: 'MONTHLY FEE', v: 90, col: TEAL, k: 0, txt: 'R90 A YEAR' }, { label: 'ATM HABIT', v: 1248, col: RED, k: .5, txt: 'R1 248 A YEAR' }], { x: 640, y: 380, w: 1000, max: 1400, gap: 220, size: 52 });
  const b = big(S, '≈ 14×', { x: 1480, y: 800, size: 150, color: GOLD }); return { br, b, k: at('fourteen') };
}, (s, lt) => { s.br.set(lt); s.b.set(lt, s.k - .2); });

cut(N('thats what i mean when i say', 377.6), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const bg = berg(S, { x: 960, y: 480, top: 'THE FEE YOU SEE', topV: 'R90', bottom: 'THE FEE YOU PAY', botV: 'R1 248' }); return { bg };
}, (s, lt, t) => { s.bg.tick(t); s.bg.reveal(clamp((lt - 1.0) / 1.0)); });

cut(N('so here are four ways', 382.2), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const cl = clip(S.sub, { x: 960, y: 560, s: .92, items: ['FIND THE FEES', 'CASH AT THE TILL', 'CARD / INSTANT', 'COMPARE RIGHT'] }); return { cl };
}, (s, lt) => { L5.pop(s.cl, lt, 0, { bob: 3 }); });

cut(N('one find the fees', 386.6), 'mint', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const n = L5.coin(S.sub, { x: 560, y: 540, r: 170, label: '1' }); const b = big(S, 'FIND THE FEES', { x: 1260, y: 520, size: 120, color: GOLD, width: 1000 }); const ln = L5.lens(S.sub, { x: 1300, y: 800, s: .6 }); return { n, b, ln };
}, (s, lt) => { L5.pop(s.n, lt, 0, { bob: 5 }); s.b.set(lt, .2); L5.pop(s.ln, lt, .4, { bob: 5, sway: 5 }); });

cut(N('thats your real number', 393.7), 'mint', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const st = L5.statement(S.sub, { x: 960, y: 520, s: .9, rows: [{ label: 'ATM FEES', amt: 'R52.00', fee: true }, { label: 'MONTHLY FEE', amt: 'R7.50', fee: true }, { label: 'SMS ALERTS', amt: 'R4.50', fee: true }] });
  st.total('FEES THIS MONTH: R64'); const c = chip(S, 'YOUR REAL NUMBER', 960, 980, GOLD, 50); return { st, c };
}, (s, lt) => { L5.pop(s.st, lt, 0, { bob: 3 }); s.st.hl(1); s.c.set(lt, .2); });

cut(N('two take cash at the till', 395.4), 'mint', { ground: 'city', cam: { z0: 1.0, z1: 1.08 } }, (S, at, a) => {
  const n = L5.coin(S.sub, { x: 240, y: 260, r: 90, label: '2' }); const tl = L5.till(S.sub, { x: 700, y: 980, s: .85, screen: 'CASH' }); const m = L5.atm(S.sub, { x: 1400, y: 1000, s: .7, label: 'YOUR BANK', col: '#1fa8b8' });
  const c1 = chip(S, 'TILL WHEN YOU SHOP', 700, 360, GREEN, 44); const c2 = chip(S, 'YOUR OWN BANK’S ATM', 1400, 260, '#fff', 44); return { n, tl, m, c1, c2, k: at('or at your own') };
}, (s, lt, t) => { L5.pop(s.n, lt, 0, { bob: 5 }); L5.pop(s.tl, lt, .1, { bob: 2 }); s.tl.open(clamp((lt - .5) / .5)); L5.pop(s.m, lt, s.k - .3, { bob: 1 }); s.m.tick(t); s.c1.set(lt, .3); s.c2.set(lt, s.k); });

cut(N('another banks atm is usually the most expensive', 400.2), 'ember', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const m = L5.atm(S.sub, { x: 760, y: 1000, s: .85, label: 'OTHER BANK', col: '#c0203a', screenText: 'FEE' }); const p = photo(S, 'atm', { x: 1440, y: 500, w: 440, h: 620, rot: 3 }); const c = chip(S, 'USUALLY THE MOST EXPENSIVE', 760, 220, RED, 44);
  return { m, p, c };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.tick(t); s.p.set(lt, .3); s.c.set(lt, .4); });

cut(N('and if you must use one', 404.5), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const m = L5.atm(S.sub, { x: 640, y: 1000, s: .8, label: 'OTHER BANK', col: '#c0203a', screenText: 'R2 000' }); const b1 = big(S, 'R2 000 ONCE', { x: 1360, y: 380, size: 110, color: GOLD }); const b2 = big(S, 'NOT R500 × 4', { x: 1360, y: 560, size: 90, color: '#fff' });
  return { m, b1, b2, k1: at('2000'), k2: at('instead') };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.tick(t); s.m.dispense(clamp((lt - s.k1) / 1.2)); s.b1.set(lt, s.k1 - .2); s.b2.set(lt, s.k2); });

cut(N('on thabos account thats 68', 410.3), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const br = bars(S, [{ label: 'R2 000 ONCE', v: 68, col: GREEN, k: 0, txt: 'R68 A MONTH' }, { label: 'R500 × 4', v: 104, col: RED, k: at('104') - .3, txt: 'R104 A MONTH' }], { x: 680, y: 330, w: 900, max: 120, gap: 210, size: 52 });
  const c = chip(S, 'R12 ON EVERY WITHDRAWAL + R2.80 PER R100', 960, 800, '#fff', 40); return { br, c, k: at('because') };
}, (s, lt) => { s.br.set(lt); s.c.set(lt, s.k - .2); });

cut(N('three pay by card', 418.1), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const n = L5.coin(S.sub, { x: 240, y: 260, r: 90, label: '3' }); const p = photo(S, 'tap', { x: 760, y: 540, w: 620, h: 620, rot: -2 }); const ph = app(S.sub, { x: 1420, y: 560, s: .85, title: 'WHAT IT COSTS', rows: [['CARD SWIPE', 'R?'], ['INSTANT PAY', 'R?'], ['ATM', 'R?']] });
  const c = chip(S, 'CHECK EACH FEE', 1420, 960, GOLD, 44); return { n, p, ph, c, k: at('check') };
}, (s, lt) => { L5.pop(s.n, lt, 0, { bob: 5 }); s.p.set(lt, .1); L5.pop(s.ph, lt, .4, { bob: 4 }); s.c.set(lt, s.k - .2); });

cut(N('four if you do switch banks', 424.3), 'mint', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const n = L5.coin(S.sub, { x: 240, y: 260, r: 90, label: '4' }); const f = thabo(S.sub, { x: 960, y: 1000, s: 1.0 }); const p1 = app(S.sub, { x: 500, y: 620, s: .8, title: 'BANK A', rows: [['MONTHLY', 'R7.50'], ['MY FEES', 'R?']], col: '#ffd84a' });
  const p2 = app(S.sub, { x: 1440, y: 620, s: .8, title: 'BANK B', rows: [['MONTHLY', 'R0'], ['MY FEES', 'R?']], col: GT }); const c = chip(S, 'COMPARE ON HOW YOU BANK', 960, 200, GOLD, 48); const p = photo(S, 'tablet', { x: 960, y: 330, w: 300, h: 200, rot: 2 });
  return { n, f, p1, p2, c, p, k: at('compare') };
}, (s, lt, t) => { L5.pop(s.n, lt, 0, { bob: 5 }); s.p.set(lt, 1.2); s.f.set(t, { pose: 'think', look: Math.sin(lt * 1.5) }); L5.pop(s.p1, lt, .2, { bob: 4 }); L5.pop(s.p2, lt, .4, { bob: 4, ph: 1 }); s.c.set(lt, s.k - .2); });

cut(N('keep your old account open', 430.1), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const b1 = L5.bankFront(S.sub, { x: 420, y: 900, s: .6, roof: BLUE }); const b2 = L5.bankFront(S.sub, { x: 1500, y: 900, s: .6, roof: '#1fa8b8' }); const ln = L5.link(S.sub, 600, 560, 1320, 560, { col: GOLD, bend: -120, n: 4 });
  const d1 = L5.doc(S.sub, { x: 0, y: 0, s: .45, w: 300, h: 380, title: 'SALARY', accentC: GREEN, lines: 3 }); const d2 = L5.doc(S.sub, { x: 0, y: 0, s: .45, w: 300, h: 380, title: 'DEBIT ORDER', accentC: PINK, lines: 3 });
  const c1 = chip(S, 'OLD: KEEP OPEN', 420, 330, '#fff', 40); const c2 = chip(S, 'NEW', 1500, 330, GT, 40); return { b1, b2, ln, d1, d2, c1, c2, k: at('salary'), k2: at('debit') };
}, (s, lt, t) => { L5.pop(s.b1, lt, 0, { bob: 1 }); L5.pop(s.b2, lt, .1, { bob: 1 }); if (s.ln.tick) s.ln.tick(t); [[s.d1, s.k], [s.d2, s.k2]].forEach(([d, k]) => { const q = E.ioC(clamp((lt - k) / 1.4)); L5.T(d, 600 + q * 720, 520 - Math.sin(q * 3.14) * 160, 0, .45); d.setAttribute('opacity', q > 0 ? 1 : 0); }); s.c1.set(lt, .2); s.c2.set(lt, .4); });

cut(N('and remember deposit insurance', 434.8), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const sh = L5.shield(S.sub, { x: 620, y: 560, s: 1.1, label: 'R100 000', fs: 72 }); const b = big(S, 'PER PERSON, PER BANK', { x: 1320, y: 420, size: 76, color: '#fff', width: 1000 });
  const c = chip(S, 'EVERY REGISTERED BANK, BIG OR SMALL', 1320, 560, GOLD, 40); const s2 = small(S, 'DEPOSIT INSURANCE (CODI, SARB)', 1320, 660); return { sh, b, c, s2, k: at('100000') };
}, (s, lt) => { L5.pop(s.sh, lt, 0, { bob: 4 }); s.b.set(lt, s.k); s.c.set(lt, s.k + .8); s.s2.set(lt, s.k + 1.2); });

// =====================================================================================================
// CH6 RECAP (sunset): how it won, the lesson, next video, subscribe
// =====================================================================================================
cut(N('so how did a bank with no branches win millions of south africans', 442.8), 'sunset', { ground: 'city', cam: { z0: 1.1, z1: 1.0 }, stars: 40 }, (S, at, a) => {
  const l = logo(S, 'gotyme', { x: 960, y: 330, w: 440, h: 296, from: 'up' }); const k = L5.kiosk(S.sub, { x: 420, y: 1020, s: .6 }); const cr = crowd(S.sub, { x0: 760, y0: 860, cols: 9, rows: 2, dx: 105, dy: 110 }); cue(a + .1, 'whoosh', .2);
  return { l, k, cr };
}, (s, lt, t) => { s.l.set(lt, 0); L5.pop(s.k, lt, .2, { bob: 2 }); s.k.tick(t); s.cr.set(lt, .3, 1.2); }, { chap: true });

cut(N('it went where people already were', 447.1), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const items = [[L5.shop(S.sub, { x: 360, y: 700, s: .55, sign: 'SUPERMARKET' }), 'WHERE PEOPLE WERE', at('it went')], [L5.hourglass(S.sub, { x: 960, y: 560, s: .7 }), 'OPEN IN MINUTES', at('opened')], [L5.priceTag(S.sub, { x: 1560, y: 500, s: 1.1, text: 'R0', col: GREEN }), 'EVERYDAY THINGS CHEAP', at('made the')]];
  const cs = items.map((it, i) => chip(S, it[1], [360, 960, 1560][i], 900, '#fff', 40)); return { items, cs };
}, (s, lt, t) => { s.items.forEach((it, i) => { L5.pop(it[0], lt, it[2] - .2, { bob: 3, ph: i }); if (it[0].tick) it[0].tick(t); s.cs[i].set(lt, it[2]); }); });

cut(N('and the lesson for you', 453.7), 'teal', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const bg = berg(S, { x: 960, y: 480, top: 'THE FEE YOU SEE', bottom: 'THE FEE YOU PAY' }); return { bg, k: at('pay') };
}, (s, lt, t) => { s.bg.tick(t); s.bg.reveal(clamp((lt - s.k + .4) / .8)); });

cut(N('look at how you bank', 458.2), 'teal', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 760, y: 820, s: 1.1 }); const drops = [0, 1, 2, 3].map(i => L5.coin(S.sub, { x: 760, y: 900, r: 26 })); const ln = L5.lens(S.sub, { x: 1360, y: 520, s: 1.0 });
  const c = chip(S, 'FIND THE LEAKS', 1360, 820, GOLD, 50); return { j, drops, ln, c, k: at('leaks') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(.7 - .1 * Math.sin(lt)); s.drops.forEach((d, i) => { const q = ((lt * .8 + i * .25) % 1); L5.T(d, 900 + q * 60, 840 + q * q * 220, 0, 1); d.setAttribute('opacity', 1 - q); }); L5.pop(s.ln, lt, .2, { bob: 5, sway: 5 }); s.c.set(lt, s.k - .3); });

cut(N('if you want to make the money you save', 462.3), 'purple', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 560, s: 1.05, w: 360, h: 640, screen: (g, d, w, h) => { sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#14112a' }, g); sv('rect', { x: 20, y: 120, width: w - 40, height: 220, rx: 18, fill: '#3a4fd0' }, g);
    L5.txt(g, 'SAVINGS VS', { x: w / 2, y: 210, 'font-size': 40, fill: '#fff' }); L5.txt(g, 'FIXED DEPOSIT', { x: w / 2, y: 270, 'font-size': 40, fill: '#ffd84a' }); sv('path', { d: `M${w / 2 - 30},420 L${w / 2 + 40},460 L${w / 2 - 30},500Z`, fill: '#fff' }, g); return null; } });
  const lb = L5.lockbox(S.sub, { x: 1320, y: 780, s: .9 }); const c = chip(S, 'WATCH NEXT: WHERE YOUR SAVINGS EARN MOST', 1300, 300, GOLD, 38); return { p, lb, c };
}, (s, lt, t) => { L5.pop(s.p, lt, 0, { bob: 4 }); L5.pop(s.lb, lt, .3, { bob: 3 }); s.lb.tick(t); s.lb.months(clamp(lt / 4)); s.c.set(lt, .3); });

cut(N('this is general information', 469.3), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const b = big(S, 'GENERAL INFORMATION', { x: 960, y: 440, size: 110, color: '#fff' }); const b2 = big(S, 'NOT FINANCIAL ADVICE', { x: 960, y: 600, size: 90, color: GOLD }); const sh = L5.shield(S.sub, { x: 960, y: 860, s: .5, label: 'i', fs: 90 });
  return { b, b2, sh };
}, (s, lt) => { s.b.set(lt, .1); s.b2.set(lt, .5); L5.pop(s.sh, lt, .3, { bob: 4 }); });

cut(N('if this helped subscribe', 472.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const c = L5.coin(S.sub, { x: 960, y: 420, r: 170, label: '0' }); const b = big(S, 'SUBSCRIBE TO MONEY FROM ZERO', { x: 960, y: 780, size: 100, color: '#fff' }); cue(a + .3, 'pop', .2); return { c, b };
}, (s, lt) => { L5.T(s.c, 960, 420 + Math.sin(lt * 2) * 10, 0, 1, .6 + .4 * Math.cos(lt * 2.5)); s.b.set(lt, .1); });

cut(N('new shorts every day', 475.3), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 80 }, (S, at, a) => {
  const p = L5.phone(S.sub, { x: 640, y: 560, s: 1.1, w: 330, h: 600, screen: (g, d, w, h) => { for (let i = 0; i < 3; i++) { sv('rect', { x: 24, y: 40 + i * 185, width: w - 48, height: 165, rx: 22, fill: ['#ffd84a', '#8affea', '#ff8fc5'][i] }, g); L5.txt(g, ['R26 VS R3', 'FREE ACCOUNT?', '4 WAYS'][i], { x: w / 2, y: 140 + i * 185, 'font-size': 40, fill: '#1b1533' }); } return null; } });
  const b1 = big(S, 'SHORTS EVERY DAY', { x: 1360, y: 420, size: 110, color: '#fff' }); const b2 = big(S, 'A FULL GUIDE EVERY WEEK', { x: 1380, y: 620, size: 84, color: GOLD }); return { p, b1, b2, k: at('a full') };
}, (s, lt) => { L5.pop(s.p, lt, 0, { s: 1.1, bob: 4 }); s.b1.set(lt, .1); s.b2.set(lt, s.k - .2); });

// ---------- splits (no shot over ~6 s) ----------
cut(N('it can cost you 26', 3.1), 'ember', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const p = photo(S, 'atm', { x: 560, y: 520, w: 460, h: 660, rot: -2 }); const b = big(S, 'R26 FEE', { x: 1320, y: 420, size: 170, color: RED }); const c = chip(S, 'FOR THE SAME R500', 1320, 620, '#fff', 50); const pl = small(S, 'PHOTO: AN ATM (NEW YORK)', 560, 900);
  return { p, b, c, pl };
}, (s, lt) => { s.p.set(lt, 0); s.b.set(lt, .1); s.c.set(lt, .5); s.pl.set(lt, .4); });

cut(N('and four simple ways to pay less', 54.0), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 640, y: 900, s: 1.0 }); const b = big(S, 'PAY LESS', { x: 1320, y: 380, size: 150, color: GOLD }); const cs = [0, 1, 2, 3].map(i => L5.coin(S.sub, { x: 1080 + i * 160, y: 720, r: 60, label: String(i + 1) }));
  return { j, b, cs };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / 2.5)); s.b.set(lt, .2); s.cs.forEach((c, i) => L5.pop(c, lt, .3 + i * .2, { bob: 5, ph: i })); });

cut(N('a few rand at a time', 105.6), 'magenta', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const cs = [0, 1, 2, 3, 4, 5].map(i => L5.coin(S.sub, { x: 0, y: 0, r: 50 })); const bk = L5.bankFront(S.sub, { x: 1440, y: 960, s: .7 }); const w = L5.card(S.sub, { x: 440, y: 560, s: .6, col: ORANGE, label: 'THABO' });
  return { cs, bk, w };
}, (s, lt) => { L5.pop(s.bk, lt, 0, { bob: 1 }); L5.pop(s.w, lt, 0, { bob: 4 }); s.cs.forEach((c, i) => { const q = ((lt * .6 + i / 6) % 1); L5.T(c, 560 + q * 760, 560 - Math.sin(q * 3.14) * 220 + q * 160, 0, 1); c.setAttribute('opacity', q < .95 ? 1 : 0); }); });

cut(N('what if a bank didnt need branches', 111.2), 'navy', { ground: 'city', cam: { z0: 1.12, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const bk = L5.bankFront(S.sub, { x: 640, y: 960, s: .9 }); const p = app(S.sub, { x: 1360, y: 600, s: .9, title: 'A BANK IN YOUR POCKET', rows: [['BRANCH', 'NONE'], ['ACCOUNT', 'OPEN'], ['CARD', 'READY']] }); const b = big(S, 'WHAT IF…?', { x: 960, y: 200, size: 120, color: GOLD });
  return { bk, p, b };
}, (s, lt) => { L5.pop(s.bk, lt, 0, { bob: 1 }); s.bk.setAttribute('opacity', 1 - .7 * clamp((lt - 1.2) / 1)); L5.pop(s.p, lt, .8, { bob: 5 }); s.b.set(lt, .1); });

cut(N('less than five years after launch', 203.0), 'sunset', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const mt = L5.monthTrack(S.sub, { x: 960, y: 560, n: 60, cols: 12, dx: 100, dy: 100, col: GREEN, r: 30 }); const c = chip(S, 'FEB 2019 → DEC 2023: UNDER 5 YEARS', 960, 220, '#fff', 46); return { mt, c };
}, (s, lt) => { s.mt.set(clamp(lt / 2.2) * 59 / 60); s.c.set(lt, .2); });

cut(N('to about 51 billion', 255.0), 'magenta', { ground: 'none', cam: { z0: 1.08, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const v = L5.doc(S.sub, { x: 520, y: 560, s: 1.0, w: 400, h: 500, title: 'LOAN', accentC: RED, lines: 5 }); const b = big(S, 'R5.1 BILLION', { x: 1300, y: 420, size: 140, color: GOLD }); const c = chip(S, 'LENT TO CUSTOMERS', 1300, 590, '#fff', 48);
  return { v, b, c };
}, (s, lt) => { L5.pop(s.v, lt, 0, { bob: 4, sway: 2 }); s.b.set(lt, .1); s.c.set(lt, .5); });

cut(N('customers had about 97', 260.5), 'navy', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const j = L5.jar(S.sub, { x: 600, y: 920, s: 1.2 }); const b = big(S, 'R9.7 BILLION', { x: 1320, y: 400, size: 130, color: GOLD }); const c = chip(S, 'IN DEPOSITS (ITWEB, 29 OCT 2026)', 1320, 560, '#fff', 40); return { j, b, c, k: at('97') };
}, (s, lt) => { L5.pop(s.j, lt, 0, { bob: 2 }); s.j.level(clamp(lt / 2)); s.b.set(lt, s.k - .2); s.c.set(lt, s.k + .3); });

cut(N('the small fees on things you do', 270.3), 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 50 }, (S, at, a) => {
  const f = thabo(S.sub, { x: 960, y: 1000, s: 1.2 }); const pts = ['ATM', 'TILL', 'PAYMENT', 'CARD'].map((t2, i) => L5.priceTag(S.sub, { x: [420, 620, 1300, 1500][i], y: [380, 640, 640, 380][i], s: .8, text: t2, col: [RED, ORANGE, PINK, LILAC][i], tc: '#fff' }));
  return { f, pts };
}, (s, lt, t) => { s.f.set(t, { pose: 'shrug' }); s.pts.forEach((p, i) => { L5.pop(p, lt, i * .2, { bob: 4, sway: 5 }); p.tick(t + i); }); });

cut(N('about one in five accounts', 283.0), 'night', { ground: 'hills', cam: { z0: 1.06, z1: 1.0 }, stars: 60 }, (S, at, a) => {
  const ps = [0, 1, 2, 3, 4].map(i => person(S.sub, 70 + i, [PINK, CYAN, YEL, ORANGE, GREEN][i], { x: 400 + i * 280, y: 1000, s: 1.0 })); const b = big(S, '1 IN 5', { x: 960, y: 260, size: 160, color: GOLD }); const c = chip(S, 'DORMANT', 1520, 420, RED, 50);
  return { ps, b, c };
}, (s, lt, t) => { s.ps.forEach((p, i) => p.set(t + i, { pose: i === 4 ? 'sad' : 'stand', o: i === 4 ? 1 - .7 * clamp((lt - .5) / .6) : 1 })); s.b.set(lt, .1); s.c.set(lt, .6); });

cut(N('and up to 3 rand at a till', 297.5), 'teal', { ground: 'city', cam: { z0: 1.06, z1: 1.0 } }, (S, at, a) => {
  const tl = L5.till(S.sub, { x: 760, y: 980, s: 1.0, screen: 'R3' }); const pt = L5.priceTag(S.sub, { x: 1400, y: 500, s: 1.4, text: 'UP TO R3', col: GOLD }); const s2 = small(S, 'BUSINESSTECH, 5 AUG 2026: GOTYME EVERYDAY ACCOUNT', 960, 1030);
  return { tl, pt, s2 };
}, (s, lt, t) => { L5.pop(s.tl, lt, 0, { bob: 2 }); s.tl.open(clamp((lt - .4) / .5)); L5.pop(s.pt, lt, .2, { bob: 4, sway: 4 }); s.pt.tick(t); s.s2.set(lt, .4); });

cut(N('not just the big one', 312.0), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.08 }, stars: 40 }, (S, at, a) => {
  const pa = L5.priceTag(S.sub, { x: 600, y: 480, s: 1.6, text: 'R7.50', col: '#c9cbe8' }); const pb = ['R26', 'R14', 'R3', 'R26'].map((t2, i) => L5.priceTag(S.sub, { x: 1120 + (i % 2) * 300, y: 380 + Math.floor(i / 2) * 300, s: .8, text: t2, col: RED, tc: '#fff' }));
  const c1 = chip(S, 'THE BIG ONE', 600, 800, '#fff', 44); const c2 = chip(S, 'THE SMALL ONES', 1270, 920, GOLD, 44); return { pa, pb, c1, c2 };
}, (s, lt, t) => { L5.pop(s.pa, lt, 0, { bob: 3 }); s.pa.tick(t); s.pb.forEach((p, i) => { L5.pop(p, lt, .2 + i * .15, { bob: 4, sway: 4 }); p.tick(t + i); }); s.c1.set(lt, .2); s.c2.set(lt, .6); });

cut(N('that costs 26 rand every time', 333.3), 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.1 }, stars: 30 }, (S, at, a) => {
  const m = L5.atm(S.sub, { x: 700, y: 1000, s: .85, label: 'OTHER BANK', col: '#c0203a', screenText: 'R500' }); const pt = L5.priceTag(S.sub, { x: 1360, y: 420, s: 1.5, text: 'R26', col: RED, tc: '#fff' });
  const c = chip(S, 'EVERY TIME', 1360, 860, '#fff', 50); cue(a + .3, 'impact', .2); return { m, pt, c };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.tick(t); s.m.dispense(clamp(lt / 1)); L5.pop(s.pt, lt, .2, { bob: 4, sway: 5 }); s.pt.tick(t); s.c.set(lt, .5); });

cut(N('in 2026 several basic', 365.1), 'navy', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const r = rec(S, { x: 1180, y: 520, w: 1100, source: 'Hippo: banking fees in 2026', date: 'monthly admin fee', quote: 'Absa Transact R7.50 · Capitec Global One R7.50 · FNB Easy PayU R7.50 · Standard Bank MyMo PAYT R7.50', hl: ['R7.50'] });
  const c = L5.coin(S.sub, { x: 300, y: 560, r: 120, label: 'R' }); return { r, c, k: at('7') };
}, (s, lt) => { s.r.set(lt, .1, { hlAt: [s.k] }); L5.pop(s.c, lt, 0, { bob: 5 }); });

cut(N('thabos atm habit costs almost', 373.6), 'ember', { ground: 'none', cam: { z0: 1.1, z1: 1.0 }, stars: 50 }, (S, at, a) => {
  const pa = L5.priceTag(S.sub, { x: 520, y: 520, s: .8, text: 'R90', col: TEAL }); const pb = L5.priceTag(S.sub, { x: 1000, y: 520, s: 1.8, text: 'R1 248', col: RED, tc: '#fff' }); const b = big(S, '≈ 14×', { x: 1560, y: 520, size: 180, color: GOLD });
  return { pa, pb, b, k: at('fourteen') };
}, (s, lt, t) => { L5.pop(s.pa, lt, 0, { bob: 3 }); s.pa.tick(t); L5.pop(s.pb, lt, .2, { bob: 4, sway: 3 }); s.pb.tick(t + 1); s.b.set(lt, s.k - .2); });

cut(N('open your last bank statement', 388.6), 'mint', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 30 }, (S, at, a) => {
  const n = L5.coin(S.sub, { x: 300, y: 300, r: 100, label: '1' }); const f = thabo(S.sub, { x: 520, y: 1000, s: 1.1 }); const st = L5.statement(S.sub, { x: 1240, y: 560, s: .95, rows: [{ label: 'ATM FEE', amt: 'R26.00', fee: true }, { label: 'GROCERIES', amt: 'R412.30' }, { label: 'ATM FEE', amt: 'R26.00', fee: true }, { label: 'MONTHLY FEE', amt: 'R7.50', fee: true }, { label: 'SMS ALERTS', amt: 'R4.50', fee: true }, { label: 'TAXI', amt: 'R300.00' }] });
  const c = chip(S, 'ADD UP EVERY FEE', 1240, 120, GOLD, 48); const ill = small(S, 'AN EXAMPLE STATEMENT', 1240, 990); return { n, f, st, c, ill, k: at('add up') };
}, (s, lt, t) => { L5.pop(s.n, lt, 0, { bob: 5 }); s.f.set(t, { pose: 'phone', expr: 'o' }); L5.pop(s.st, lt, .1, { bob: 3 }); s.st.hl(clamp((lt - s.k + .3) / 1.5)); s.c.set(lt, s.k - .2); s.ill.set(lt, .5); });

cut(N('because part of the fee is charged', 414.5), 'navy', { ground: 'city', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const m = L5.atm(S.sub, { x: 640, y: 1000, s: .8, label: 'OTHER BANK', col: '#c0203a' }); const pt = L5.priceTag(S.sub, { x: 1320, y: 420, s: 1.2, text: 'R12', col: RED, tc: '#fff' }); const c = chip(S, 'ON EVERY WITHDRAWAL', 1320, 700, '#fff', 46);
  const c2 = chip(S, '+ R2.80 PER R100', 1320, 800, GOLD, 40); return { m, pt, c, c2 };
}, (s, lt, t) => { L5.pop(s.m, lt, 0, { bob: 1 }); s.m.tick(t); s.m.dispense(((lt * .6) % 1)); L5.pop(s.pt, lt, .2, { bob: 4, sway: 4 }); s.pt.tick(t); s.c.set(lt, .4); s.c2.set(lt, .8); });

cut(N('and check what your bank charges', 421.5), 'mint', { ground: 'none', cam: { z0: 1.06, z1: 1.0 }, stars: 30 }, (S, at, a) => {
  const ph = app(S.sub, { x: 760, y: 560, s: 1.0, title: 'FEES IN MY APP', rows: [['CARD SWIPE', 'CHECK'], ['INSTANT PAY', 'CHECK'], ['ATM', 'CHECK'], ['TILL', 'CHECK']] }); const ln = L5.lens(S.sub, { x: 1360, y: 520, s: 1.0 });
  return { ph, ln };
}, (s, lt) => { L5.pop(s.ph, lt, 0, { bob: 4 }); L5.pop(s.ln, lt, .3, { bob: 5, sway: 5 }); });

cut(N('per person at every registered bank', 438.5), 'navy', { ground: 'city', cam: { z0: 1.0, z1: 1.06 }, stars: 40 }, (S, at, a) => {
  const bs = [0, 1, 2].map(i => L5.bankFront(S.sub, { x: 420 + i * 540, y: 960, s: [.75, .45, .6][i], roof: [BLUE, '#1fa8b8', '#c04ae0'][i] })); const shs = bs.map((b, i) => L5.shield(S.sub, { x: 420 + i * 540, y: 380, s: .45, label: 'R100K', fs: 70 }));
  const c = chip(S, 'BIG OR SMALL', 960, 200, GOLD, 50); return { bs, shs, c };
}, (s, lt) => { s.bs.forEach((b, i) => L5.pop(b, lt, i * .15, { bob: 1 })); s.shs.forEach((h, i) => L5.pop(h, lt, .4 + i * .2, { bob: 4 })); s.c.set(lt, .5); });

cut(N('watch our guide to savings accounts', 465.5), 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.06 }, stars: 60 }, (S, at, a) => {
  const lb = L5.lockbox(S.sub, { x: 560, y: 760, s: 1.0 }); const pl = L5.pool(S.sub, { x: 1360, y: 820, s: .6 }); const c = chip(S, 'SAVINGS · MONEY MARKET · FIXED DEPOSIT', 960, 220, GOLD, 44); return { lb, pl, c };
}, (s, lt, t) => { L5.pop(s.lb, lt, 0, { bob: 3 }); s.lb.tick(t); s.lb.lock(clamp(lt / 1.5)); L5.pop(s.pl, lt, .3, { bob: 2 }); s.pl.tick(t); s.c.set(lt, .2); });

// ---------- build the shots from the cut list ----------
CUTS.sort((x, y) => x.a - y.a);
const END = WORDS[WORDS.length - 1][2] + 3.6;
CUTS.forEach((c, i) => {
  const next = CUTS[i + 1]; const b = next ? next.a + .35 : END; const a = c.a;
  const opts = Object.assign({ tin: .45, in: ['fade', 'zoom', 'fade', 'whip', 'fade', 'iris'][i % 6] }, c.opts); if (i === 0) { opts.in = 'cut'; opts.tin = 0; }
  // sound (Rodney 18 Nov: Kurzgesagt-quiet): whooshes only on chapter changes; most cuts silent, every third a soft pop
  if (i > 0 && c.opts.chap) cue(a, 'whoosh', .3); else if (i > 0 && i % 3 === 0) cue(a, 'pop', .16);
  C.shot(a, b, ctx => { const S = L5.set(ctx, c.pal, Object.assign({ seed: i * 7 + 3 }, c.so)); const at = (p, off = 0) => N(p, a + off + .5, a - .2) - a; const st = c.build(S, at, a) || {}; st.S = S; return st; },
    (st, lt, t, k) => { st.S.tick(lt, t, k); if (c.upd) c.upd(st, lt, t, k); }, opts);
});
window.__SHOTLIST = CUTS.map((c, i) => [c.a, CUTS[i + 1] ? CUTS[i + 1].a : END]);
const T_END_A = N('this is general information', 469.3);
window.AFTER = t => { if (!window.__dis) { window.__dis = L5.disclaimer(C.stage); window.__dis.style.zIndex = 9005; } window.__dis.style.display = (t < 57 || (t > N('so what does this mean for you', 314.2) && t < N('lets go back to thabo', 316.5)) || (t > N('so how did a bank with no branches win millions of south africans', 442.8) && t < T_END_A)) ? 'block' : 'none'; };
C.brandBug();
window.DURATION = END;
window.META = { music: { style: 'doc', drop: N('lets start from zero', 57.0), end: END, breaks: [[N('then came 2026', 210.0), N('then came 2026', 210.0) + 1.6], [N('so what does this mean for you', 314.2), N('so what does this mean for you', 314.2) + 1.8]] } };
