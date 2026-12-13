// ea as PRdur: standard stage durations (stage rebalance 12/12/2026)
import {
  Br as e,
  Pi as t,
  Ui as n,
  ea as PRdur
} from "/js/rules/regions.js";
var r = {
    carga: t.corto,
    inicio: 12,
    expansion: .16,
    recupera: .22,
    arco: Math.PI * .61,
    factor: .5,
    // Stage rebalance (12/12/2026): standard high duration (it was 2.5 s)
    segundos: PRdur.alta,
    contacto: `proyectil`
  },
  i = r.carga + r.expansion + r.recupera;

function a(e) {
  return e >= 0 ? e < r.carga ? `carga` : e < r.carga + r.expansion ? `onda` : e < i ? `recupera` : `fin` : `fin`
}

function o(e, t, n) {
  return e + Math.max(0, t) * (r.carga + r.expansion) <= n * .95
}

function s(e, t) {
  if (!(e > 0)) return 0;
  let n = Math.min(1, e / r.expansion);
  return r.inicio + (t - r.inicio) * (1 - (1 - n) * (1 - n))
}

function c(t, n, i, a) {
  return e(t, n, i, a, r.arco)
}

function l(e, t, i, a, o) {
  return n(r.contacto, a) > 0 && c(e, t, i, o)
}
export {
  a,
  c as i,
  i as n,
  s as o,
  l as r,
  o as s,
  r as t
};
