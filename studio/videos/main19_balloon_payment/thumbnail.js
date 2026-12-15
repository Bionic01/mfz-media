/* main19 thumbnail: one whole bright 2D scene (Look v5). Hero: a generic car (no badge) tied to a huge red balloon marked R111 000,
   the bill that floats over the car loan. WesBank (the source of the 37% average) as a name card: no logo file reachable in this run. */
const C = window.CINE, L5 = C.L5, { sv } = C;
C.initFX({ grain: .05, vignette: .28 });
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.0 }, stars: 30, seed: 19, motes: 8 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 640, cy: 430, r: 560, fill: L5.orbFill(d, '#ffd84a', .35) }, g);
  const c = L5.car(S.sub, { x: 560, y: 960, s: 1.05, col: '#ff8f3a' }); c.tick(0, 0);
  const b = L5.balloon(S.sub, { x: 640, y: 330, s: 1.55, col: '#ff3d5a', label: 'MONTH 60', str: 170 }); b.inflate(1); b.tick(0.4);
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:1060px;top:190px;width:760px;font:800 150px/0.9 'Barlow Condensed';color:#fff;text-shadow:0 10px 0 rgba(0,0,0,.25),0 0 40px rgba(0,0,0,.35);";
  box.innerHTML = 'BALLOON<br>PAYMENT:<br><span style="font-size:178px;color:#ffd23a;text-shadow:0 0 60px rgba(255,190,60,.6),0 12px 0 rgba(0,0,0,.25)">R111 000</span><br><span style="font-size:178px;color:#ffd23a;text-shadow:0 0 60px rgba(255,190,60,.6),0 12px 0 rgba(0,0,0,.25)">BILL</span>';
  const n = C.el('div', { class: 'abs' }, S.ui, 'WesBank: avg balloon 37%'); n.style.cssText += "left:1070px;top:905px;padding:16px 30px;border-radius:22px;background:#fff;color:#1b1533;font:800 50px/1 'Barlow Condensed';box-shadow:0 18px 50px rgba(0,0,0,.45);white-space:nowrap;";
  return { S };
}, (st) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
