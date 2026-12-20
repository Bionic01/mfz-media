/* main21 thumbnail: one whole bright 2D scene (Look v5). Hero: the budget splitter (pay pouring from one pipe into three jars, 50% / 30% / 20%),
   the words R15 000 / 50/30/20 in one block (the same rand number as the title and the first sentence), and SARS's real logo file
   (Rodney's Drive folder; img/, local only, gitignored) whole on a white card, identify only (PAYE and UIF make the take-home pay). */
const C = window.CINE, L5 = C.L5, { sv } = C;
C.initFX({ grain: .05, vignette: .28 });
const IMG = '/home/claude/mfz-media/studio/videos/main21_50_30_20/img/';
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'magenta', { ground: 'city', cam: { z0: 1.0, z1: 1.0 }, stars: 30, seed: 21, motes: 8 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 620, cy: 600, r: 560, fill: L5.orbFill(d, '#ffd23a', .35) }, g);
  const sp = L5.splitter(S.sub, { x: 620, y: 150, s: .85, spread: 400, pay: 'TAKE-HOME', parts: [{ pct: 50, label: 'NEEDS', val: '', col: '#47e3ff' }, { pct: 30, label: 'WANTS', val: '', col: '#ff5fa2' }, { pct: 20, label: 'FUTURE', val: '', col: '#f7be33' }] });
  sp.flow(.35, 1); sp.fill(1);
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:1090px;top:190px;width:720px;white-space:nowrap;font:800 220px/0.9 'Barlow Condensed';color:#ffd23a;text-align:center;text-shadow:0 0 60px rgba(255,190,60,.55),0 12px 0 rgba(0,0,0,.25);";
  box.innerHTML = 'R15 000<br><span style="font-size:170px;color:#fff;text-shadow:0 10px 0 rgba(0,0,0,.25),0 0 40px rgba(0,0,0,.35)">50/30/20</span>';
  const card = C.el('div', { class: 'abs' }, S.ui); card.style.cssText += "left:1260px;top:640px;width:380px;height:160px;border-radius:26px;background:#ffffff;box-shadow:0 22px 60px rgba(0,0,0,.45);";
  const im = C.el('div', { class: 'abs' }, card); im.style.cssText += `left:22px;top:16px;width:336px;height:128px;background:url('${IMG}logo_sars.png') center/contain no-repeat;`;
  return { S };
}, (st) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
