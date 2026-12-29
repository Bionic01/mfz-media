/* main25 thumbnail: one whole bright 2D scene (Look v5). Hero: the side hustle's camera (our own drawing, no brand) firing its flash,
   with a red 26c slice breaking off a gold R1 coin (the tax share). One text block on the left: "R15 600 TAX" with a small "ON R60 000 EXTRA"
   line (the title's two rand numbers). Layout, colour and hero differ from the last three (main22 tills, main23 magenta envelope with
   left hero + right text, main24 teal loaf with the words on top): here the words sit left and the hero right, on a navy-to-sunset sky.
   SARS's real logo (Rodney's Drive file; img/, gitignored) whole on a white card: the body the tax is paid to, identify only.
   Nothing cut by an edge; all inside x 150-1770. */
const C = window.CINE, L5 = C.L5, { sv } = C;
C.initFX({ grain: .05, vignette: .26 });
const IMG = '/home/claude/mfz-media/studio/videos/main25_provisional_tax/img/';
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'sunset', { ground: 'city', cam: { z0: 1.0, z1: 1.0 }, stars: 30, seed: 25, motes: 6 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 1240, cy: 560, r: 520, fill: L5.orbFill(d, '#ffd23a', .35) }, g);
  const cm = L5.camera(S.sub, { x: 1200, y: 650, s: 1.22 }); cm.flash(.5);
  // R1 coin with the red tax slice flying off
  const co = L5.grp(S.sub, 1560, 300, 1);
  sv('circle', { r: 120, fill: L5.ballFill(d, '#f7be33') }, co); L5.txt(co, 'R1', { x: 0, y: 30, 'font-size': 96, fill: '#2a1a05' });
  const sl = L5.grp(S.sub, 1650, 230, 1.1); sv('path', { d: 'M0,0 L0,-110 A110,110 0 0,1 104,-36 Z', fill: L5.ballFill(d, '#ff3d5a') }, sl); L5.txt(sl, '26c', { x: 46, y: -40, 'font-size': 44, fill: '#fff' });
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:170px;top:190px;width:820px;white-space:nowrap;font:800 230px/0.95 'Barlow Condensed';color:#ffd23a;text-align:left;text-shadow:0 12px 0 rgba(0,0,0,.28),0 0 60px rgba(255,190,60,.45);";
  box.innerHTML = 'R15 600<br><span style="color:#ffffff;text-shadow:0 12px 0 rgba(0,0,0,.28),0 0 40px rgba(0,0,0,.35)">TAX</span><div style="margin-top:22px;font-size:76px;color:#ffffff;letter-spacing:.02em">ON R60 000 EXTRA</div>';
  const card = C.el('div', { class: 'abs' }, S.ui); card.style.cssText += "left:180px;top:850px;width:420px;height:150px;border-radius:22px;background:#ffffff;box-shadow:0 22px 60px rgba(0,0,0,.45);";
  const im = C.el('div', { class: 'abs' }, card); im.style.cssText += `left:20px;top:14px;width:380px;height:122px;background:url('${IMG}logo_sars.png') center/contain no-repeat;`;
  return { S };
}, (st) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
