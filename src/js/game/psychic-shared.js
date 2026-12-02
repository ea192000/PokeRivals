import {
  Oa as e,
  Pi as t,
  Ui as n,
  zi as r
} from "/js/rules/regions.js";
var i = .16,
  a = {
    concentracion: i,
    convergencia: t.largo - i,
    elevacion: .18,
    sostener: .34,
    azote: .07,
    alturaMax: 78,
    pasadoDeLargo: .1,
    vueltas: 2.5,
    parada: .07,
    empuje: 44,
    despedida: .18,
    aturdimiento: .35
  },
  o = a.concentracion + a.convergencia,
  s = a.elevacion + a.sostener + a.azote;

function c(e, t, i, a) {
  return n(`proyectil`, a) > 0 && r(e, i) <= t
}

function l(e, t, n) {
  let i = -1,
    a = 1 / 0;
  return n.forEach((n, o) => {
    if (n.invulnerable || !c(e, t, n.pos, n.estado)) return;
    let s = r(e, n.pos);
    s < a && (a = s, i = o)
  }), i
}

function u(t) {
  if (!(t > 0)) return 0;
  let {
    elevacion: n,
    sostener: r,
    azote: i,
    pasadoDeLargo: o
  } = a;
  if (t < n) {
    let e = t / n;
    return (1 + o) * (1 - (1 - e) ** 4)
  }
  if (t < n + r) {
    let i = (t - n) / r;
    return 1 + o * e.exp(-i * 9) + .05 * e.sin(i * Math.PI * 4) * (1 - e.exp(-i * 9))
  }
  if (t < s) {
    let e = (t - n - r) / i;
    return 1 - e * e * e
  }
  return 0
}

function d(e) {
  if (!(e > 0)) return 0;
  let {
    elevacion: t,
    sostener: n
  } = a;
  return e < t ? e / t * .35 : e < t + n ? .35 + .65 * Math.min(1, (e - t) / (n * .4)) : 0
}

function f(e) {
  if (!(e > 0)) return 0;
  let t = a.elevacion + a.sostener,
    n = Math.min(1, e / t);
  return Math.floor(n * n * a.vueltas * 8)
}

function p(e) {
  if (!(e > a.parada)) return 0;
  let t = Math.min(1, (e - a.parada) / a.despedida);
  return 1 - (1 - t) * (1 - t)
}
var m = a.parada + a.despedida;

function h(e, t, n = {
  x: 1,
  z: 0
}) {
  let i = r(e, t);
  return i < 1e-6 ? n : {
    x: (t.x - e.x) / i,
    z: (t.z - e.z) / i
  }
}
export {
  u as a, l as c, s as i, f as l, m as n, p as o, a as r, h as s, o as t, d as u
};
