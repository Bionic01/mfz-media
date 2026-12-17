/* main20 thumbnail: one whole bright 2D scene (Look v5). Hero: a generic self-service bank kiosk (no brand drawn) glowing in a night street,
   the words NO BRANCHES / 13 MILLION in one block, and GoTyme Bank's real logo file (Rodney's Drive folder) whole on a white card. */
const C = window.CINE, L5 = C.L5, { sv } = C;
C.initFX({ grain: .05, vignette: .28 });
const IMG = '/home/claude/mfz-media/studio/videos/main20_gotyme/img/';
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'purple', { ground: 'city', cam: { z0: 1.0, z1: 1.0 }, stars: 30, seed: 20, motes: 8 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 560, cy: 520, r: 520, fill: L5.orbFill(d, '#47e3ff', .45) }, g);
  const k = L5.kiosk(S.sub, { x: 560, y: 1010, s: 1.12, col: '#3a4fd0', text: 'OPEN AN ACCOUNT' }); k.scan(.75); k.card(1); k.tick(.3);
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:1000px;top:150px;width:780px;font:800 168px/0.88 'Barlow Condensed';color:#fff;text-shadow:0 10px 0 rgba(0,0,0,.25),0 0 40px rgba(0,0,0,.35);";
  box.innerHTML = 'NO<br>BRANCHES<br><span style="font-size:190px;color:#ffd23a;text-shadow:0 0 60px rgba(255,190,60,.6),0 12px 0 rgba(0,0,0,.25)">13 MILLION</span>';
  const card = C.el('div', { class: 'abs' }, S.ui); card.style.cssText += "left:1060px;top:745px;width:420px;height:240px;border-radius:30px;background:#ffffff;box-shadow:0 22px 60px rgba(0,0,0,.45);";
  const im = C.el('div', { class: 'abs' }, card); im.style.cssText += `left:26px;top:22px;width:368px;height:196px;background:url('${IMG}logo_gotyme_cyan.png') center/contain no-repeat;`;
  return { S };
}, (st) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
