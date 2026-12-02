import {
  Ao as e,
  uo as t
} from "/js/rules/regions.js";
import {
  gt as n
} from "/js/game/curves.js";
import {
  f as r
} from "/js/game/textures.js";
import {
  o as i,
  s as a
} from "/js/game/indicator-shapes.js";
import {
  r as o,
  t as s
} from "/js/rules/bite-rule.js";
import {
  t as c
} from "/js/effects/crunch-shared.js";

function l(e, t, r, i, a) {
  let o = new s(e, t, r, i);
  return a?.(o), n(e).add(o), !0
}
var u = {
  ...e,
  cast: (e, t, n, r) => l(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= o(r(e)) + (e.radio ?? 30)
  },
  cast: (e, t, n, r) => l(e, t, n, r, t => e.fx.add(new c(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: a
    }) {
      let s = o(r(n)),
        c = i(n.radio ?? 24);
      e.flatLane(t.pos, a, s, c), e.target({
        x: t.x + a.x * s,
        z: t.z + a.z * s
      }, a, c, {
        gap: 0,
        fill: .22
      }), e.feetRing(t, a)
    },
    wouldHit(e) {
      let n = (e.move.radio ?? 24) + t.bodyRadius;
      return a(e, `melee`, e.caster.pos, e.toCursor, o(r(e.move)), () => n)
    }
  }
};
export {
  u as
  default
};
