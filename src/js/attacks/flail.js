import { e5_flail as reglas } from "/js/rules/regions.js";
import { a as zarpazo, u as rafagaDeGolpes } from "/js/effects/basics.js";

// Flail: a slap (Double Slap's hand). The power comes from the HP it has left,
// using the original's table: from 20 with nearly full HP to 200 with almost none.
function potencia(c) {
  let k = c.maxHp > 0 ? c.hp / c.maxHp : 1;
  return k >= .6875 ? 20 : k >= .3542 ? 40 : k >= .2083 ? 80 : k >= .1042 ? 100 : k >= .0417 ? 150 : 200;
}

var d = {
  ...reglas,
  ...rafagaDeGolpes,
  ...zarpazo,
  cast(e, t, n, r) {
    return n.poder = potencia(t), zarpazo.cast(e, t, n, r)
  }
};
export { d as default };
