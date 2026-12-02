import {
  Oa as e,
  Pi as t,
  Ua as n,
  Vi as r,
  zi as i
} from "/js/rules/regions.js";
var a = {
  invocacion: t.instantaneo,
  primeraCaida: .55,
  entreRocas: .04,
  ultimaPausa: .08,
  avisoDesde: .1,
  anillo: 12,
  radioAnillo: .72,
  rocaAnillo: [.22, .26],
  rocaCentro: .3,
  jitterAngulo: .05,
  jitterRadio: .02,
  alcanceMin: 30,
  aturdimiento: .75,
  empuje: 24
};

function o(e, t, r, o, s, c, l) {
  let u = o.find(e => i(r, e) <= c) ?? r,
    d = i(t, u),
    f = d > 1e-6 ? {
      x: (u.x - t.x) / d,
      z: (u.z - t.z) / d
    } : l,
    p = Math.min(s, Math.max(Math.min(a.alcanceMin, s), d));
  return n(e, {
    x: t.x + f.x * p,
    z: t.z + f.z * p
  })
}

function s(t, r, i, o) {
  let s = a.anillo,
    c = o() * Math.PI * 2,
    l = Array.from({
      length: s
    }, (e, t) => t);
  for (let e = s - 1; e > 0; e--) {
    let t = Math.floor(o() * (e + 1)),
      n = l[e];
    l[e] = l[t], l[t] = n
  }
  let [u, d] = a.rocaAnillo, f = l.map((l, f) => {
    let p = c + l / s * Math.PI * 2 + (o() * 2 - 1) * a.jitterAngulo,
      m = i * (a.radioAnillo + (o() * 2 - 1) * a.jitterRadio);
    return {
      pos: n(t, {
        x: r.x + e.cos(p) * m,
        z: r.z + e.sin(p) * m
      }),
      radio: i * (u + (d - u) * o()),
      cae: a.primeraCaida + f * a.entreRocas,
      centro: !1
    }
  }), p = a.primeraCaida + (s - 1) * a.entreRocas + a.ultimaPausa;
  return f.push({
    pos: r,
    radio: i * a.rocaCentro,
    cae: p,
    centro: !0
  }), f
}

function c(e) {
  return e.reduce((e, t) => Math.max(e, t.cae), 0)
}

function l(e, t, n) {
  return i(e.pos, t) <= e.radio + n
}

function u(e, t, n, i) {
  return t.filter(t => !i.has(t.id) && l(e, t.pos, n + r(t))).map(e => e.id)
}

function d(e, t) {
  if (t < a.avisoDesde || t > e.cae) return 0;
  let n = (t - a.avisoDesde) / Math.max(1e-6, e.cae - a.avisoDesde);
  return .3 + .7 * n * n
}
export {
  s as a, u as i, o as n, l as o, c as r, d as s, a as t
};
