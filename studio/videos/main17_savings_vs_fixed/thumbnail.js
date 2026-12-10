/* main17 thumbnail: one whole bright 2D scene (Look v5). Hero: the fixed-deposit lockbox with gold coins spilling out.
   Words: SAME R10 000 / R800 / NOT R200 (the first sentence of the video). Capitec and Satrix logos (img/, local only, gitignored) on white cards, identify only. */
const C = window.CINE, L5 = C.L5, { sv } = C; const BASE = '/home/claude/mfz-media/studio/videos/main17_savings_vs_fixed/';
C.initFX({ grain: .05, vignette: .28 });
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'purple', { ground: 'hills', cam: { z0: 1.0, z1: 1.0 }, stars: 50, seed: 17, motes: 8 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 600, cy: 560, r: 540, fill: L5.orbFill(d, '#ffd84a', .45) }, g);
  const lb = L5.lockbox(S.sub, { x: 640, y: 900, s: 1.12, label: 'FIXED DEPOSIT' }); lb.months(1); lb.lock(1);
  const cs = [[880, 520, 70], [990, 640, 58], [780, 430, 52], [1000, 450, 46], [900, 330, 40], [1080, 560, 40], [400, 470, 44], [500, 360, 36]];
  cs.forEach(([x, y, r], i) => { const c = L5.coin(S.sub, { x, y, r }); c.setAttribute('transform', c.getAttribute('transform') + ` rotate(${(i * 23) % 40 - 20})`); });
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:1060px;top:120px;width:720px;text-align:center;font:800 96px/0.95 'Barlow Condensed';color:#fff;text-shadow:0 8px 0 rgba(0,0,0,.25),0 0 40px rgba(0,0,0,.35);";
  box.innerHTML = 'SAME R10 000<br><span style="font-size:300px;line-height:.9;color:#ffd23a;text-shadow:0 0 60px rgba(255,190,60,.65),0 12px 0 rgba(0,0,0,.25)">R800</span><br><span style="font-size:110px">NOT R200</span>';
  const mk = (src, x, w, h) => { const c = C.el('div', { class: 'abs' }, S.ui); c.style.cssText += `left:${x}px;top:790px;width:${w}px;height:${h}px;background:#fff;border-radius:26px;box-shadow:0 18px 50px rgba(0,0,0,.45);display:grid;place-items:center;`; c.innerHTML = `<img src="${BASE}img/${src}" style="max-width:${w - 40}px;max-height:${h - 36}px;display:block">`; };
  mk('logo_capitec.png', 1110, 280, 180); mk('logo_satrix.png', 1420, 330, 180);
  return { S };
}, (st) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
