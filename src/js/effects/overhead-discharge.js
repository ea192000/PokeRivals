import {
  Ta as e
} from "/js/rules/regions.js";
import {
  $ as t,
  Gt as n,
  v as r,
  y as i
} from "/js/game/curves.js";

function a(a, o, s, c, l) {
  let u = !1;
  for (let d of t(a, o)) {
    if (!l.alcanza(d)) continue;
    let t = r(a, o, d, {
      moveId: s.id,
      poder: s.poder,
      clase: s.clase,
      tipo: s.tipo,
      contacto: `proyectil`,
      knockback: l.empuje,
      stun: l.aturdimiento
    }, c);
    t && (u ||= t.dano > 0, t.dano > 0 && e(s.paralizar ?? 0, n(a).siguiente) && i(a, d))
  }
  return u
}
export {
  a as t
};
