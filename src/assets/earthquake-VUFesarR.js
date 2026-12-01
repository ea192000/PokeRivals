import {
  $o as e
} from "regiones-Cx0SmwiM.js";
import {
  gt as t
} from "curvas-BnplgdOw.js";
import {
  r as n
} from "indicatorShapes-fElu6Hcj.js";
import {
  r,
  t as i
} from "earthquake-sSHWy5u6.js";

function a(e, n, i, a, o) {
  let s = new r(e, n, i);
  return o?.(s), t(e).add(s), !0
}
var o = {
  ...e,
  cast: (e, t, n, r) => a(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t < (e.radio ?? 100) * .8
  },
  cast: (e, t, n, r) => a(e, t, n, r, t => e.fx.add(new i(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      facing: r
    }) {
      e.ring(t.pos, r, n.radio ?? 40, {
        gap: 0,
        fill: .2
      })
    },
    wouldHit: e => n(e, `terremoto`, e.caster.pos, e.move.radio ?? 40)
  }
};
export {
  o as
  default
};
