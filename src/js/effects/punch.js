import {
  uo as e
} from "/js/rules/regions.js";
import {
  cn as t
} from "/js/game/curves.js";
import {
  f as n
} from "/js/game/textures.js";
import {
  o as r,
  s as i
} from "/js/game/indicator-shapes.js";
import {
  g as a
} from "/js/rules/rules.js";

function o(e, t = {}) {
  let n = a(t);
  return {
    cast: (t, r, i, a) => n(t, r, i, a, n => t.fx.add(new e(t, n))),
    indicator: s(t.tiempos?.paso)
  }
}
var s = a => ({
  draw(e, {
    caster: i,
    move: o,
    toCursor: s
  }) {
    let c = o.radio ?? 14;
    e.arrow(i.pos, s, t(n(o), a) + c, r(c))
  },
  wouldHit(r) {
    let o = (r.move.radio ?? 14) + e.bodyRadius;
    return i(r, `melee`, r.caster.pos, r.toCursor, t(n(r.move), a), () => o)
  }
});
export {
  o as t
};
