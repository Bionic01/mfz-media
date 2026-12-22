/* main22 thumbnail: one whole bright 2D scene (Look v5). Hero: a delivery parcel with a swinging R75 price tag, on a glowing free-delivery bar,
   and the words "FREE? R750" in one block (the same rand number as the title and the first sentence). Takealot's real logo file
   (Rodney's Drive folder; img/, local only, gitignored) whole on a white card, identify only. Nothing cut by an edge; all inside x 150-1770. */
const C = window.CINE, L5 = C.L5, { sv } = C;
C.initFX({ grain: .05, vignette: .28 });
const IMG = '/home/claude/mfz-media/studio/videos/main22_takealot/img/';
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.0 }, stars: 40, seed: 22, motes: 8 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 600, cy: 600, r: 560, fill: L5.orbFill(d, '#ff8f3a', .4) }, g);
  const pc = L5.parcel(S.sub, { x: 600, y: 900, s: 2.2 }); pc.open(.25);
  const pt = L5.priceTag(S.sub, { x: 330, y: 260, s: 1.5, text: 'R75', col: '#ff3d5a' }); pt.tick(.2);
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:1010px;top:170px;width:760px;white-space:nowrap;font:800 250px/0.88 'Barlow Condensed';color:#ffffff;text-align:center;text-shadow:0 12px 0 rgba(0,0,0,.25),0 0 50px rgba(0,0,0,.35);";
  box.innerHTML = 'FREE?<br><span style="font-size:250px;color:#ffd23a;text-shadow:0 0 60px rgba(255,190,60,.55),0 12px 0 rgba(0,0,0,.25)">R750</span>';
  const card = C.el('div', { class: 'abs' }, S.ui); card.style.cssText += "left:1250px;top:690px;width:280px;height:280px;border-radius:30px;background:#ffffff;box-shadow:0 22px 60px rgba(0,0,0,.45);";
  const im = C.el('div', { class: 'abs' }, card); im.style.cssText += `left:30px;top:30px;width:220px;height:220px;background:url('${IMG}logo_takealot.png') center/contain no-repeat;`;
  return { S };
}, (st) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
