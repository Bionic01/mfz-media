/* main23 thumbnail: one whole bright 2D scene (Look v5). Hero: an open envelope with the doctors' account (YOU OWE), and the words "THE R20 000 GAP" in one block (same rand number as the title and the
   first sentence). The Council for Medical Schemes' real logo (cropped from its own annual report; img/, gitignored) whole on a white card,
   identify only (the regulator; no scheme's logo, so nothing reads as an endorsement). Nothing cut by an edge; all inside x 150-1770. */
const C = window.CINE, L5 = C.L5, { sv } = C;
C.initFX({ grain: .05, vignette: .28 });
const IMG = '/home/claude/mfz-media/studio/videos/main23_medical_aid/img/';
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'magenta', { ground: 'none', cam: { z0: 1.0, z1: 1.0 }, stars: 40, seed: 23, motes: 8 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 600, cy: 620, r: 560, fill: L5.orbFill(d, '#ff3d5a', .45) }, g);
  const e = L5.envelope(S.sub, { x: 640, y: 760, s: 1.25, title: "DOCTORS' ACCOUNT", amount: 'YOU OWE' }); e.open(1);
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:1040px;top:150px;width:720px;white-space:nowrap;font:800 210px/0.9 'Barlow Condensed';color:#ffffff;text-align:center;text-shadow:0 12px 0 rgba(0,0,0,.25),0 0 50px rgba(0,0,0,.35);";
  box.innerHTML = 'THE<br><span style="font-size:230px;color:#ffd23a;text-shadow:0 0 60px rgba(255,190,60,.55),0 12px 0 rgba(0,0,0,.25)">R20 000</span><br>GAP';
  const card = C.el('div', { class: 'abs' }, S.ui); card.style.cssText += "left:1560px;top:770px;width:190px;height:250px;border-radius:24px;background:#ffffff;box-shadow:0 22px 60px rgba(0,0,0,.45);";
  const im = C.el('div', { class: 'abs' }, card); im.style.cssText += `left:14px;top:14px;width:162px;height:222px;background:url('${IMG}logo_cms.png') center/contain no-repeat;`;
  return { S };
}, (st) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
