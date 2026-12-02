import {
  Vi as e,
  uo as t
} from "/js/rules/regions.js";
import {
  l as n,
  o as r
} from "/js/game/indicator-shapes.js";
import {
  i
} from "/js/rules/rules.js";
var a = i,
  o = (e, t) => t.radio ?? e.radioPorDefecto;

function s(i) {
  return {
    draw(e, {
      caster: n,
      move: s,
      toCursor: c
    }) {
      let l = o(i, s);
      e.arrow(n.pos, c, i.frente(a(i, s)) + l, r(l)), e.target({
        x: n.x + c.x * i.paso,
        z: n.z + c.z * i.paso
      }, c, t.bodyRadius, {
        gap: 0,
        fill: .14
      })
    },
    wouldHit(r) {
      let s = o(i, r.move) + t.bodyRadius;
      return n(r, `melee`).some(t => i.alcanza(r.caster.pos, r.toCursor, a(i, r.move), s + e(t), t.pos))
    }
  }
}
export {
  s as t
};
