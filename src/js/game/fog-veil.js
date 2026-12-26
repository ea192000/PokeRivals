// Fighters hidden or shown by the fog
import { $ as Qe, ft as at, nt as ot, Z as rt, kn as shownAlpha } from "/js/game/curves.js";

// Those drawn see-through because they are sunk in a hole of AMBUSH
const seeThrough = new WeakSet;

// Your side, and whoever plays on this PC (here), are seen see-through in the holes, as with Substitute; the rest are not seen
function drawSunk(ctx, me, here) {
  let side = ctx.ladoDe?.(me);
  for (let a of ctx.actors) {
    let sunk = a.hundido && (a === me || here?.includes(a) || side !== void 0 && ctx.ladoDe?.(a) === side);
    if (sunk) seeThrough.add(a), a.container.alpha = shownAlpha(!0, !0);
    else if (seeThrough.delete(a)) a.container.alpha = 1
  }
}

function ho(e, t, here) {
  for (let t of e.actors) t.velarEnNiebla(`nitido`);
  if (t) {
    drawSunk(e, t, here);
    for (let n of Qe(e, t)) n.hundido && !here?.includes(n) && n.velarEnNiebla(`oculto`)
  }
  let n = e.mapa;
  if (!(n?.niebla || window.__PR_NIEBLA_CLIMA) || !t) return;
  let r = rt(e, t);
  for (let i of Qe(e, t)) {
    let t = e.actors.find(e => e === i || at(e) === i) ?? i;
    i.velarEnNiebla(ot(n, r, {
      pos: i.pos,
      reveladoEnNiebla: t.reveladoEnNiebla
    }))
  }
}

export { ho };
