import {
  $r as e,
  Pi as t
} from "/js/rules/regions.js";
var n = {
  carga: t.instantaneo,
  giroMax: 8,
  empuje: 10,
  aturdimiento: .12
};

function r(e, t) {
  return !(e > 0) || !(t > 0) ? 0 : t / e
}

function i(e, t, n, r, i) {
  let a = Math.min(Math.max(0, r), Math.max(0, i) * Math.max(0, n));
  return {
    x: e.x + t.x * a,
    z: e.z + t.z * a
  }
}

function a(t, n, r, a, o, s, c, l) {
  let u = i(t, n, r, a, o),
    d = i(t, n, r, a, s);
  return e(u, d, c, l)
}
export {
  r as i, i as n, a as r, n as t
};
