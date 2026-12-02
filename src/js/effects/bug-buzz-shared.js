import {
  Br as e,
  Pi as t,
  Ui as n
} from "/js/rules/regions.js";
var r = {
    carga: t.corto,
    inicio: 14,
    expansion: .32,
    recupera: .16,
    arco: Math.PI / 2,
    empuje: 28,
    aturdimiento: .28,
    contacto: `proyectil`
  },
  i = r.carga + r.expansion + r.recupera;

function a(e, t) {
  if (!(e > 0)) return 0;
  let n = Math.min(1, e / r.expansion);
  return r.inicio + (t - r.inicio) * (1 - (1 - n) * (1 - n))
}

function o(t, n, i, a) {
  return e(t, n, i, a, r.arco)
}

function s(e, t, i, a, s) {
  return n(r.contacto, a) > 0 && o(e, t, i, s)
}
export {
  a,
  o as i,
  r as n,
  s as r,
  i as t
};
