/* main26 thumbnail: one whole bright 2D scene (Look v5). Hero: a generic card machine (our drawing, no brand) showing R200 while a pink
   debit card taps it, contactless waves glowing. One text block on the right: "SHOP PAYS" over a huge gold "R5.29", with a small
   "ON YOUR R200 TAP" line (the title's two rand numbers). Layout, colour and hero differ from the last three (main23 magenta envelope,
   main24 teal loaf with words on top, main25 sunset with words left and the camera right): here a deep navy night with a cyan glow,
   hero left and words right. Yoco's real logo (its own site SVG, white on its own blue tile, img/, gitignored) sits whole inside a
   white card: the company whose published fee gives the R5.29, identify only. Nothing cut by an edge; all inside x 150-1770. */
const C = window.CINE, L5 = C.L5, { sv } = C;
C.initFX({ grain: .05, vignette: .26 });
const IMG = '/home/claude/mfz-media/studio/videos/main26_card_tap/img/';
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'night', { ground: 'city', cam: { z0: 1.0, z1: 1.0 }, stars: 40, seed: 26, motes: 6 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 600, cy: 560, r: 520, fill: L5.orbFill(d, '#47e3ff', .35) }, g);
  const cm = L5.cardMachine(S.sub, { x: 560, y: 640, s: 1.18, amount: 'R200', state: 'tap' }); cm.waves(.55);
  const cd = L5.card(S.sub, { x: 760, y: 190, s: .78, col: '#ff5fa2', label: 'DEBIT CARD' }); L5.T(cd, 760, 190, -14, .78);
  // contactless arcs between card and machine
  const ar = L5.grp(S.sub, 930, 270, 1); [0, 1, 2].forEach(i => sv('path', { d: `M0,${-30 - i * 26} A${40 + i * 30},${40 + i * 30} 0 0,1 0,${30 + i * 26}`, stroke: '#ffd84a', 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round', opacity: 1 - i * .2, transform: 'rotate(-35)' }, ar));
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:1000px;top:200px;width:780px;white-space:nowrap;font:800 170px/0.95 'Barlow Condensed';color:#ffffff;text-align:left;text-shadow:0 12px 0 rgba(0,0,0,.28),0 0 50px rgba(0,0,0,.35);";
  box.innerHTML = 'SHOP PAYS<br><span style="font-size:270px;color:#ffd23a;text-shadow:0 12px 0 rgba(0,0,0,.28),0 0 60px rgba(255,190,60,.5)">R5.29</span><div style="margin-top:18px;font-size:72px;color:#ffffff;letter-spacing:.02em">ON YOUR R200 TAP</div>';
  const card = C.el('div', { class: 'abs' }, S.ui); card.style.cssText += "left:1340px;top:860px;width:400px;height:160px;border-radius:22px;background:#ffffff;box-shadow:0 22px 60px rgba(0,0,0,.45);";
  const im = C.el('div', { class: 'abs' }, card); im.style.cssText += `left:22px;top:18px;width:356px;height:124px;border-radius:14px;background:url('${IMG}logo_yoco.png') center/contain no-repeat;`;
  return { S };
}, (st) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
