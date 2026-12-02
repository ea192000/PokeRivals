import {
  u as e
} from "/js/game/indicator-shapes.js";
import {
  f as t
} from "/js/rules/rules.js";

function n(n) {
  return {
    cast: (e, r, i, a) => t(e, r, i, a, t => e.fx.add(new n(e, t))),
    indicator: e(1.5, e => e.caster.hp < e.caster.maxHp)
  }
}
export {
  n as t
};
