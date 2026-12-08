/* main16 thumbnail: one whole bright 2D scene (Look v5). Hero: a pink T-shirt with a R60 tag, a cyan one with R150 behind it.
   PEP and Mr Price logos from Rodney's Drive files (img/, local only, gitignored) on white cards, identify only. */
const C = window.CINE, L5 = C.L5, { sv } = C; const BASE = '/home/claude/mfz-media/studio/videos/main16_pep_mrprice/';
C.initFX({ grain: .05, vignette: .28 });
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'sunset', { ground: 'hills', cam: { z0: 1.0, z1: 1.0 }, stars: 40, seed: 21, motes: 8 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 560, cy: 560, r: 520, fill: L5.orbFill(d, '#ffd84a', .4) }, g);
  const B = L5.tee(S.sub, { x: 760, y: 520, s: 1.05, col: '#47e3ff' });
  const A = L5.tee(S.sub, { x: 500, y: 600, s: 1.45, col: '#ff5fa2' });
  const tA = L5.priceTag(S.sub, { x: 640, y: 170, s: 1.25, text: 'R60' }); tA.tick(0.4);
  const tB = L5.priceTag(S.sub, { x: 930, y: 150, s: .85, text: 'R150', col: '#8affea' }); tB.tick(1.2);
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:1020px;top:150px;width:760px;font:800 150px/0.9 'Barlow Condensed';color:#fff;text-shadow:0 10px 0 rgba(0,0,0,.25),0 0 40px rgba(0,0,0,.35);";
  box.innerHTML = 'THE<br><span style="font-size:290px;line-height:.86;color:#ffd23a;text-shadow:0 0 60px rgba(255,190,60,.6),0 12px 0 rgba(0,0,0,.25)">R60</span><br>TRAP';
  const mk = (src, x, w, h) => { const c = C.el('div', { class: 'abs' }, S.ui); c.style.cssText += `left:${x}px;top:800px;width:${w}px;height:${h}px;background:#fff;border-radius:26px;box-shadow:0 18px 50px rgba(0,0,0,.45);display:grid;place-items:center;`; c.innerHTML = `<img src="${BASE}img/${src}" style="max-width:${w - 44}px;max-height:${h - 40}px;display:block">`; };
  mk('logo_pep.png', 1030, 330, 170); mk('logo_mrprice.png', 1400, 250, 190);
  return { S };
}, (st) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
