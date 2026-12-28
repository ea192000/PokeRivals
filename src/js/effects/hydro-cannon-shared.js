import { Ni as e } from "/js/rules/regions.js";
import { t } from "/js/effects/ultimates.js";
var n = {
  carga: .81,
  giroMax: t.giroMax,
  minimo: 50,
  radioBala: 14,
  empuje: 52,
  aturdimiento: .42,
  contacto: `proyectil`
};

function r(t, r, i, a, o) {
  return e(t, r, i, a, n.radioBala, o)
}
var i = {
  carga: n.carga,
  giroMax: n.giroMax,
  minimo: n.minimo,
  radioOrbe: n.radioBala,
  choque: r,
  contacto: n.contacto,
  empuje: n.empuje,
  aturdimiento: n.aturdimiento,
  alcance: 250,
  radio: 40,
  velocidad: 950,
  cortaAlRetirarse: !1,
  alCuerpo: !0,
  pushFromBall: !0
};
export {
  i as n, n as t
};