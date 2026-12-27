/* main24 thumbnail: one whole bright 2D scene (Look v5). Hero: one big sliced white loaf (our own drawing, no brand) under a single text block
   "R2.95 → R19.69" (the title's two rand numbers, the same as the first sentence). Layout, colour and hero differ from the last three
   (left hero + right text on purple/magenta): here the words sit on top, the loaf fills the bottom, on a teal-to-gold sky.
   Stats SA's real logo (cropped from its own CPI release; img/, gitignored) whole on a white card: the body that measures inflation,
   identify only. Nothing cut by an edge; all inside x 150-1770. */
const C = window.CINE, L5 = C.L5, { sv } = C;
C.initFX({ grain: .05, vignette: .26 });
const IMG = '/home/claude/mfz-media/studio/videos/main24_bread_inflation/img/';
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'teal', { ground: 'hills', cam: { z0: 1.0, z1: 1.0 }, stars: 20, seed: 24, motes: 6 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 900, cy: 820, r: 560, fill: L5.orbFill(d, '#ffcf3a', .35) }, g);
  const l = L5.loaf(S.sub, { x: 820, y: 1010, s: 1.6, bag: false }); l.keep(.88);
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:160px;top:70px;width:1600px;white-space:nowrap;font:800 250px/1 'Barlow Condensed';color:#ffffff;text-align:center;text-shadow:0 12px 0 rgba(0,0,0,.25),0 0 50px rgba(0,0,0,.35);";
  box.innerHTML = 'R2.95 <span style="color:#ffffff;font-size:200px">➜</span> <span style="color:#ffd23a;text-shadow:0 0 60px rgba(255,190,60,.6),0 12px 0 rgba(0,0,0,.25)">R19.69</span>';
  const card = C.el('div', { class: 'abs' }, S.ui); card.style.cssText += "left:1360px;top:780px;width:400px;height:180px;border-radius:22px;background:#ffffff;box-shadow:0 22px 60px rgba(0,0,0,.45);";
  const im = C.el('div', { class: 'abs' }, card); im.style.cssText += `left:12px;top:10px;width:376px;height:160px;background:url('${IMG}logo_statssa.png') center/contain no-repeat;`;
  return { S };
}, (st) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
