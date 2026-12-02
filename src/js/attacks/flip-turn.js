import {
  Vi as e,
  Xn as t,
  uo as n
} from "/js/rules/regions.js";
import {
  f as r
} from "/js/game/textures.js";
import {
  n as i,
  o as a
} from "/js/game/indicator-shapes.js";
import {
  m as o
} from "/js/rules/rules.js";
import {
  n as s,
  r as c,
  t as l
} from "/js/effects/round-trip.js";
import {
  t as u
} from "/js/effects/water-jet.js";
var d = {
  ...t,
  cast: (e, t, n, r) => o(e, t, n, r),
  bot: {
    wants: (t, {
      d: i,
      player: a
    }) => i <= r(t) + n.bodyRadius * 1.5 + e(a)
  },
  cast: l(u),
  indicator: {
    draw(e, {
      ctx: t,
      caster: r,
      move: o,
      toCursor: l
    }) {
      let u = c(t, r, o, l);
      e.arrow(r.pos, l, u.largo + u.radio, a(u.radio)), s(e.graphics, u.vuelta, e.cam, e.pega ? i.hitEdge : i.rangeEdge, .7);
      let d = u.vuelta[u.vuelta.length - 1];
      d && e.target(d, l, n.bodyRadius, {
        gap: 0,
        fill: .14
      })
    },
    wouldHit: e => c(e.ctx, e.caster, e.move, e.toCursor).pega
  }
};
export {
  d as
  default
};
