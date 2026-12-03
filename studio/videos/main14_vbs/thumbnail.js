/* main14 thumbnail: one whole bright 2D scene (Look v5). VBS logo from Rodney's Drive file (img/logo_vbs.png, local only, gitignored). */
const C = window.CINE, L5 = C.L5, { sv } = C; const BASE = '/home/claude/mfz-media/studio/videos/main14_vbs/';
C.initFX({ grain: .05, vignette: .28 });
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.0 }, stars: 60, seed: 11, motes: 10 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 640, cy: 540, r: 560, fill: L5.orbFill(d, '#ffb03a', .55) }, g);
  const v = L5.vault(S.sub, { x: 560, y: 560, r: 330, col: '#b8c0d8' }); v.tick(0, 25);
  // the open hole behind the door: dark interior, the door swung aside
  const hole = L5.grp(S.sub, 640, 560, 1); sv('circle', { cx: 0, cy: 0, r: 250, fill: '#1c0612' }, hole); sv('circle', { cx: 0, cy: 0, r: 250, fill: 'none', stroke: '#7d8aa8', 'stroke-width': 24 }, hole);
  L5.T(v, 390, 560, -8, .62);
  const r = C.rnd(9); for (let i = 0; i < 22; i++) { const t = i / 22; const c = L5.coin(S.sub, { r: 34 + r() * 26 }); c.setAttribute('transform', `translate(${(720 + t * 300 + r() * 60).toFixed(0)},${(560 - Math.sin(t * 2.6) * 330 + r() * 80).toFixed(0)}) rotate(${(r() * 90 - 45).toFixed(0)})`); }
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:1060px;top:190px;width:720px;font:800 200px/0.88 'Barlow Condensed';color:#ffd23a;text-shadow:0 0 50px rgba(255,190,60,.55),0 12px 0 rgba(0,0,0,.25);letter-spacing:-.01em;";
  box.innerHTML = 'R1.9<br>BILLION<br><span style="color:#fff">STOLEN</span>';
  const card = C.el('div', { class: 'abs' }, S.ui); card.style.cssText += `left:1070px;top:810px;width:520px;height:170px;background:#fff;border-radius:26px;box-shadow:0 18px 50px rgba(0,0,0,.45);display:grid;place-items:center;`;
  card.innerHTML = `<img src="${BASE}img/logo_vbs.png" style="max-width:460px;max-height:140px;display:block">`;
  return { S };
}, (st, lt, tt, k) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
