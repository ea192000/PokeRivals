import {
  Oa as e,
  Pi as t,
  zi as n
} from "regiones-Cx0SmwiM.js";
var r = {
  aviso: t.instantaneo,
  cono: .75,
  viaje: .12,
  separacion: 22,
  espera: .22,
  invulnerable: .08,
  dashSinBlanco: 90,
  empuje: 34,
  aturdimiento: .26,
  tajo: .2,
  recuperaGolpe: .14,
  recuperaFallo: .3
};

function i(t, n, r) {
  let i = r.x - t.x,
    a = r.z - t.z,
    o = Math.hypot(i, a),
    s = Math.hypot(n.x, n.z);
  if (o < 1e-6 || s < 1e-6) return 0;
  let c = (i * n.x + a * n.z) / (o * s);
  return e.acos(Math.max(-1, Math.min(1, c)))
}

function a(e, t, a, o) {
  let s = null,
    c = 1 / 0;
  for (let l of a) {
    if (l.estado === `subsuelo`) continue;
    let a = n(e, l.pos);
    if (a > o) continue;
    let u = i(e, t, l.pos);
    if (u > r.cono) continue;
    let d = u * o + a * .5;
    d < c && (s = l, c = d)
  }
  return s
}

function o(e, t) {
  let n = e.x - t.x,
    i = e.z - t.z,
    a = Math.hypot(n, i);
  return a <= r.separacion ? e : {
    x: t.x + n / a * r.separacion,
    z: t.z + i / a * r.separacion
  }
}

function s(e, t) {
  return e === `suelo` && !t
}

function c(e) {
  return e < r.espera
}
export {
  s as a, o as i, i as n, c as o, a as r, r as t
};
