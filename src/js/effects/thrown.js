import {
  f as e,
  p as t
} from "/js/game/textures.js";
import {
  r as n
} from "/js/game/indicator-shapes.js";

function r(r, i, a, o) {
  return {
    draw(n, {
      ctx: o,
      caster: s,
      move: c,
      cursor: l,
      toCursor: u
    }) {
      let d = r(o, s, c, l),
        f = t(s.pos, d, u);
      n.rangeCircle(s.pos, e(c)), n.target(d, f, i(c), {
        gap: 0,
        fill: a
      }), n.feetRing(s, f)
    },
    wouldHit(e) {
      return o !== null && n(e, o, r(e.ctx, e.caster, e.move, e.cursor), i(e.move))
    }
  }
}
export {
  r as t
};
