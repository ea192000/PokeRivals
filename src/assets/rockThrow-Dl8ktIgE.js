import {
  Pi as e,
  Ua as t,
  Ui as n,
  zi as r
} from "regiones-Cx0SmwiM.js";
var i = {
  carga: e.corto,
  velocidad: 520,
  vueloMin: .2,
  alturaMano: 20,
  alturaArco: 16,
  alturaPorDistancia: .14,
  salida: 12,
  alcanceMin: 30,
  empuje: 26,
  aturdimiento: .18,
  contacto: `picado`
};

function a(e, n, a, o, s, c, l) {
  let u = o.find(e => r(a, e) <= c) ?? a,
    d = r(n, u),
    f = d > 1e-6 ? {
      x: (u.x - n.x) / d,
      z: (u.z - n.z) / d
    } : l,
    p = Math.min(s, Math.max(Math.min(i.alcanceMin, s), d));
  return t(e, {
    x: n.x + f.x * p,
    z: n.z + f.z * p
  })
}

function o(e, t) {
  let n = r(e, t);
  if (n < 1e-6) return {
    ...e
  };
  let a = Math.min(i.salida, n * .5) / n;
  return {
    x: e.x + (t.x - e.x) * a,
    z: e.z + (t.z - e.z) * a
  }
}

function s(e) {
  return Math.max(i.vueloMin, Math.max(0, e) / i.velocidad)
}

function c(e) {
  return i.carga + s(e)
}

function l(e) {
  return i.alturaArco + Math.max(0, e) * i.alturaPorDistancia
}

function u(e, t, n) {
  let a = Math.min(1, Math.max(0, n)),
    o = {
      x: e.x + (t.x - e.x) * a,
      z: e.z + (t.z - e.z) * a
    },
    s = i.alturaMano * (1 - a) + 4 * a * (1 - a) * l(r(e, t));
  return {
    pos: o,
    altura: Math.max(0, s)
  }
}

function d(e, t, a, o) {
  return n(i.contacto, o) > 0 && r(e, a) <= t
}
export {
  u as a, a as i, d as n, o, c as r, s, i as t
};
