import {
  Fo as e,
  zi as t
} from "/js/rules/regions.js";
import {
  Nn as n,
  gt as r
} from "/js/game/curves.js";
import {
  f as i
} from "/js/game/textures.js";
import {
  l as a
} from "/js/rules/rules.js";
import {
  i as o,
  n as s,
  r as c,
  t as l
} from "/js/effects/mega-drain-shared.js";

function u(e, t, n, o, c) {
  let l = new s(e, t, n, a(e, t, o, i(n)));
  return c?.(l), r(e).add(l), !0
}
var d = {
  ...e,
  cast: (e, t, n, r) => u(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= i(e) * .9,
    lead: () => n.carga
  },
  cast: (e, t, n, r) => u(e, t, n, r, t => e.fx.add(new l(e, t))),
  indicator: {
    draw(e, {
      ctx: n,
      caster: r,
      move: s,
      cursor: c,
      toCursor: l
    }) {
      e.rangeCircle(r.pos, i(s));
      let u = a(n, r, c, i(s));
      e.flatLane(r.pos, l, t(r.pos, u), 6), e.target(u, l, o(s), {
        gap: 0,
        fill: .2
      }), e.feetRing(r, l)
    },
    wouldHit: e => c(e.ctx, e.caster, e.move, a(e.ctx, e.caster, e.cursor, i(e.move))) !== void 0
  }
};
export {
  d as
  default
};
