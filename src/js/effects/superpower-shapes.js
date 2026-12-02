var e = {
    core: 16774370,
    hot: 16764794,
    body: 16747054,
    deep: 14699036,
    ember: 9051148,
    dust: 13481102,
    dustDark: 9072204,
    steam: 15918810
  },
  t = {
    radio: 18,
    separacion: 8
  };

function n(e, n, r = t.separacion) {
  let i = Math.hypot(n.x, n.z) || 1,
    a = -n.z / i,
    o = n.x / i;
  return [{
    x: e.x + a * r,
    z: e.z + o * r
  }, {
    x: e.x - a * r,
    z: e.z - o * r
  }]
}

function r(e, t, n, r) {
  let i = Math.hypot(e, t),
    a = i > 1e-9 ? {
      x: e / i,
      y: t / i
    } : {
      x: 1,
      y: 0
    },
    o = a.x < 0 ? -1 : 1,
    s = n > 0 ? Math.max(.35, Math.min(1, i / n)) : 1,
    c = Math.min(1, Math.max(0, (Math.abs(r) - .55) / .4));
  return {
    u: a,
    n: {
      x: -a.y * o,
      y: a.x * o
    },
    acorte: s,
    frente: c * c * (3 - 2 * c)
  }
}
var i = {
    front: 1.7,
    side: 1.8,
    back: 3.2
  },
  a = 1.6;

function o(e, t, n, r, o, s) {
  let c = 1 + s * .5,
    l = i.front * c,
    u = i.side * c,
    d = i.back * c * (1 + o * a),
    {
      u: f,
      n: p,
      acorte: m
    } = r,
    h = (r, i) => [e + (f.x * r * m + p.x * i) * n, t + (f.y * r * m + p.y * i) * n];
  return {
    positions: new Float32Array([...h(-d, -u), ...h(l, -u), ...h(l, u), ...h(-d, u)]),
    uvs: new Float32Array([-d, -u, l, -u, l, u, -d, u])
  }
}

function s(e, t, n = .18) {
  let r = (e - t) / n;
  return r < -.35 || r > 1 ? 0 : r < 0 ? 1 - (r / -.35) ** 2 : (1 - r) ** 2
}
export {
  s as a, o as c, t as i, i as n, n as o, a as r, r as s, e as t
};
