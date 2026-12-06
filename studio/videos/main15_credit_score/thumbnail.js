/* main15 thumbnail: one whole bright 2D scene (Look v5). Hero: a score gauge with the needle in the red. TransUnion logo from its own
   newsroom file (img/logo_transunion.png, local only, gitignored) on a white card, identify only. */
const C = window.CINE, L5 = C.L5, { sv } = C; const BASE = '/home/claude/mfz-media/studio/videos/main15_credit_score/';
C.initFX({ grain: .05, vignette: .28 });
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'purple', { ground: 'none', cam: { z0: 1.0, z1: 1.0 }, stars: 70, seed: 15, motes: 8 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 540, cy: 640, r: 540, fill: L5.orbFill(d, '#ff3d5a', .45) }, g);
  const ga = L5.gauge(S.sub, { x: 540, y: 700, r: 400, max: 740 }); ga.set(150, false); ga.num.textContent = '';
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:1080px;top:170px;width:700px;font:800 120px/0.92 'Barlow Condensed';color:#fff;text-shadow:0 10px 0 rgba(0,0,0,.25),0 0 40px rgba(0,0,0,.35);letter-spacing:-.005em;";
  box.innerHTML = 'BAD SCORE?<br><span style="font-size:300px;line-height:.9;color:#ffd23a;text-shadow:0 0 60px rgba(255,190,60,.6),0 12px 0 rgba(0,0,0,.25)">R375</span><br>A MONTH';
  const card = C.el('div', { class: 'abs' }, S.ui); card.style.cssText += `left:1090px;top:820px;width:330px;height:170px;background:#fff;border-radius:26px;box-shadow:0 18px 50px rgba(0,0,0,.45);display:grid;place-items:center;`;
  card.innerHTML = `<img src="${BASE}img/logo_transunion.png" style="max-width:290px;max-height:130px;display:block">`;
  const tag = C.el('div', { class: 'abs' }, S.ui, 'CHECK IT FREE'); tag.style.cssText += "left:1450px;top:862px;padding:16px 28px;border-radius:999px;background:#3fe68a;color:#06303a;font:800 56px/1 'Barlow Condensed';letter-spacing:.03em;white-space:nowrap;box-shadow:0 12px 30px rgba(0,0,0,.35);";
  return { S };
}, (st) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
