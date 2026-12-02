var e = {
    cantidad: 5,
    abre: .34,
    sube: .16,
    subeVaria: .1,
    ondulaAmp: .05,
    ondulaVel: 7,
    retrasoMax: .12,
    cola: .38
  },
  t = .618034;

function n(n, r = e.retrasoMax) {
  return r * (n * t % 1)
}

function r(t, n = e.cantidad) {
  let r = [];
  for (let a = 0; a < n; a++) {
    let o = n === 1 ? 0 : a / (n - 1) * 2 - 1,
      s = n === 1 ? 0 : i(a, n);
    r.push({
      abre: e.abre * s + (t() - .5) * .06,
      sube: e.sube + (t() - .5) * 2 * e.subeVaria * (1 - Math.abs(o) * .3),
      fase: t() * Math.PI * 2,
      ondula: e.ondulaVel * (.7 + t() * .6),
      sale: {
        x: (t() - .5) * 1.4,
        y: (t() - .5) * 1.2
      }
    })
  }
  return r
}

function i(e, t) {
  let n = Math.max(1, Math.floor(t / 2)),
    r = Math.ceil(e / 2),
    i = e % 2 == 1 ? 1 : -1;
  return e === 0 ? 0 : i * r / n
}

function a(t, n, r, i, a) {
  let o = n.x - t.x,
    s = n.y - t.y,
    c = Math.hypot(o, s);
  if (c < 1e-6) return {
    x: t.x,
    y: t.y
  };
  let l = -s / c,
    u = o / c,
    d = r.abre * c,
    f = r.sube * c,
    p = {
      x: t.x + o * .3 + l * d,
      y: t.y + s * .3 + u * d - f
    },
    m = {
      x: t.x + o * .7 + l * d * .8,
      y: t.y + s * .7 + u * d * .8 - f * .7
    },
    h = 1 - a,
    g = h * h * h,
    _ = 3 * h * h * a,
    v = 3 * h * a * a,
    y = a * a * a,
    b = Math.sin(i * r.ondula + r.fase + a * 7) * e.ondulaAmp * c * Math.sin(Math.PI * a);
  return {
    x: g * t.x + _ * p.x + v * m.x + y * n.x + l * b,
    y: g * t.y + _ * p.y + v * m.y + y * n.y + u * b
  }
}

function o(t, r, i = e.cola) {
  let a = 0;
  for (let e = 0; e < t; e++) a = Math.max(a, n(e));
  return a + i + r
}

function s(e) {
  let t = Math.min(1, Math.max(0, e));
  return (.45 + .55 * Math.sqrt(Math.sin(Math.PI * t))) * (1.1 - .35 * t)
}
export {
  a,
  r as i,
  s as n,
  n as o,
  o as r,
  e as t
};