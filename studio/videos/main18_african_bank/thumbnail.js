/* main18 thumbnail: one whole bright 2D scene (Look v5). Hero: Sipho (an illustration) with a ball and chain marked DEBT,
   a tilted generic bank behind him. African Bank logo from Rodney's Drive file (img/, local only, gitignored) on a white card, identify only. */
const C = window.CINE, L5 = C.L5, { sv } = C; const BASE = '/home/claude/mfz-media/studio/videos/main18_african_bank/';
C.initFX({ grain: .05, vignette: .28 });
C.shot(0, 2, ctx => {
  const S = L5.set(ctx, 'ember', { ground: 'city', cam: { z0: 1.0, z1: 1.0 }, stars: 40, seed: 31, motes: 8 });
  const d = S.sub.defs; const g = S.sub.svg;
  sv('circle', { cx: 560, cy: 600, r: 520, fill: L5.orbFill(d, '#ffd84a', .35) }, g);
  const b = L5.bankFront(S.sub, { x: 640, y: 900, s: 1.0, roof: '#2f56c8', lights: false }); L5.T(b, 760, 860, 12, .82);
  const f = L5.figure(S.sub, { skin: '#5a3824', shirt: '#2f4fa8', pants: '#1b2346', cap: '#1b2346', hairC: '#140c08', seed: 3, x: 300, y: 930, s: 1.35 }); f.set(0.3, { pose: 'shock', expr: 'shock' });
  const bc = L5.ballChain(S.sub, { x: 330, y: 915, s: 1.45, label: 'DEBT' }); bc.tick(0);
  const box = C.el('div', { class: 'abs' }, S.ui); box.style.cssText += "left:1000px;top:170px;width:800px;font:800 170px/0.88 'Barlow Condensed';color:#fff;text-shadow:0 10px 0 rgba(0,0,0,.25),0 0 40px rgba(0,0,0,.35);";
  box.innerHTML = 'BANK FELL.<br><span style="font-size:205px;color:#ffd23a;text-shadow:0 0 60px rgba(255,190,60,.6),0 12px 0 rgba(0,0,0,.25)">YOU STILL</span><br><span style="font-size:205px;color:#ffd23a;text-shadow:0 0 60px rgba(255,190,60,.6),0 12px 0 rgba(0,0,0,.25)">OWE</span>';
  const c = C.el('div', { class: 'abs' }, S.ui); c.style.cssText += 'left:1240px;top:790px;width:480px;height:190px;background:#fff;border-radius:26px;box-shadow:0 18px 50px rgba(0,0,0,.45);display:grid;place-items:center;';
  c.innerHTML = `<img src="${BASE}img/logo_africanbank.png" style="max-width:420px;max-height:150px;display:block">`;
  return { S };
}, (st) => st.S.tick(0, 0, 0), { live: false });
window.DURATION = 2;
