import {
  Ta as e
} from "/js/rules/regions.js";
import {
  Gt as t,
  S as n
} from "/js/game/curves.js";
var r = [`ataque`, `defensa`, `ataqueEspecial`, `defensaEspecial`, `velocidad`];

function i(i, a, o) {
  let s = o.subirPropio;
  if (s && a.isAlive && e(s.prob, t(i).siguiente))
    for (let e of s.stat === `todas` ? r : [s.stat]) n(i, a, e, s.etapas, s.segundos)
}
export {
  i as t
};
