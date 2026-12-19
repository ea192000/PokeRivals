import {
  Vi as e,
  Wr as t,
  uo as n
} from "/js/rules/regions.js";
import {
  gt as r
} from "/js/game/curves.js";
import {
  f as i
} from "/js/game/textures.js";
import {
  c as a,
  l as o,
  o as s
} from "/js/game/indicator-shapes.js";
import {
  a as c,
  i as l,
  n as u,
  r as d,
  t as f
} from "/js/effects/gust-shared.js";

function p(e, t, n, i, a) {
  let o = new d(e, t, n, i, u);
  return a?.(o), r(e).add(o), !0
}
var m = {
  ...t,
  cast: (e, t, n, r) => p(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= i(e) * .85,
    alcanzaAire: !0
  },
  // The tornado is drawn lower than the shared one (gust-shared.js q.alto 7)
  cast: (e, t, n, r) => p(e, t, n, r, t => e.fx.add(new f(e, t, 4.8))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let o = {
          x: t.x + r.x * l.salida,
          z: t.z + r.z * l.salida
        },
        c = s(n.radio ?? 22);
      e.lane(a(o, r, i(n), c, c, 1)), e.feetRing(t, r)
    },
    wouldHit(t) {
      let r = (t.move.radio ?? 22) + n.bodyRadius;
      return o(t, `proyectil`).some(n => c(t.caster.pos, t.toCursor, i(t.move), r + e(n), n.pos))
    }
  }
};
export {
  m as
  default
};
