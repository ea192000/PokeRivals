import { e5_flail as reglas } from "/js/rules/regions.js";
import { a as zarpazo, u as rafagaDeGolpes } from "/js/effects/basics.js";
import { powerByHp } from "/js/effects/move-types.js";

// Flail: a slap (Double Slap's hand). The power comes from the HP it has left
var d = {
  ...reglas,
  ...rafagaDeGolpes,
  ...zarpazo,
  cast(e, t, n, r) {
    return zarpazo.cast(e, t, { ...n, poder: powerByHp(t) }, r)
  }
};
export { d as default };
