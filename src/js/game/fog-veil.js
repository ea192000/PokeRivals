// Fighters hidden or shown by the fog
import { $ as Qe, ft as at, nt as ot, Z as rt, kn as shownAlpha } from "/js/game/curves.js";

// Those drawn see-through because they are sunk in a hole of AMBUSH
const seeThrough = new WeakSet;

// Who this screen never hides: the sides of whoever plays on this PC. If two players of opposite sides share it, everybody.
// Invisible (the holes, Substitute) they are seen see-through, and the fog does not cover them up. The rest are not seen
function shownInvisible(ctx, sides, a) {
  let side = ctx.ladoDe?.(a);
  return side !== void 0 && !!sides?.includes(side)
}

function drawSunk(ctx, sides) {
  for (let a of ctx.actors) {
    let sunk = a.hundido && shownInvisible(ctx, sides, a);
    if (sunk) seeThrough.add(a), a.container.alpha = shownAlpha(!0, !0);
    else if (seeThrough.delete(a)) a.container.alpha = 1
  }
}

function ho(e, t, sides) {
  for (let t of e.actors) t.velarEnNiebla(`nitido`);
  if (t) {
    drawSunk(e, sides);
    for (let n of Qe(e, t)) n.hundido && !shownInvisible(e, sides, n) && n.velarEnNiebla(`oculto`)
  }
  let n = e.mapa;
  if (!(n?.niebla || window.__PR_NIEBLA_CLIMA) || !t) return;
  let r = rt(e, t);
  for (let i of Qe(e, t)) {
    // (one sunk in a hole stays as it is above)
    if (i.hundido || shownInvisible(e, sides, i)) continue;
    let t = e.actors.find(e => e === i || at(e) === i) ?? i;
    i.velarEnNiebla(ot(n, r, {
      pos: i.pos,
      reveladoEnNiebla: t.reveladoEnNiebla
    }))
  }
}

export { ho, shownInvisible };
