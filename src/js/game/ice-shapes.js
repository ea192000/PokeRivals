function e(e, t = 128) {
  let n = [];
  for (let r = 0; r < e.height; r++) {
    let i = -1,
      a = -1;
    for (let n = 0; n < e.width; n++)(e.alpha[r * e.width + n] ?? 0) < t || (i < 0 && (i = n), a = n);
    i < 0 || n.push({
      x: i,
      y: r
    }, {
      x: i,
      y: r + 1
    }, {
      x: a + 1,
      y: r
    }, {
      x: a + 1,
      y: r + 1
    })
  }
  return n
}

function t(e) {
  let t = [...e].sort((e, t) => e.x - t.x || e.y - t.y);
  if (t.length < 3) return t;
  let n = (e, t, n) => (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x),
    r = [];
  for (let e of t) {
    for (; r.length >= 2 && n(r[r.length - 2], r[r.length - 1], e) <= 0;) r.pop();
    r.push(e)
  }
  let i = [];
  for (let e = t.length - 1; e >= 0; e--) {
    let r = t[e];
    for (; i.length >= 2 && n(i[i.length - 2], i[i.length - 1], r) <= 0;) i.pop();
    i.push(r)
  }
  return r.slice(0, -1).concat(i.slice(0, -1))
}

function n(e, t, n = {}) {
  if (e.length === 0) return [];
  let i = Math.max(5, Math.min(12, n.caras ?? 8)),
    [a, o] = n.margen ?? [2.5, 5],
    s = Math.PI * 2 / i,
    c = [];
  for (let r = 0; r < i; r++) {
    let i = Math.PI / 2 + s * r + (r === 0 ? 0 : (t() - .5) * .56 * s),
      l = {
        x: Math.cos(i),
        y: Math.sin(i)
      },
      u = -1 / 0;
    for (let t of e) u = Math.max(u, t.x * l.x + t.y * l.y);
    let d = l.y < -.8,
      f = r === 0 ? n.margenPiso ?? 1 : d ? n.margenArriba ?? o + 1 : a + (o - a) * t();
    c.push({
      u: l,
      h: u + f
    })
  }
  let l = 1e4,
    u = [{
      x: -1e4,
      y: l
    }, {
      x: -1e4,
      y: -1e4
    }, {
      x: l,
      y: -1e4
    }, {
      x: l,
      y: l
    }];
  for (let e of c) u = r(u, e.u, e.h);
  return u
}

function r(e, t, n) {
  let r = [],
    i = e => e.x * t.x + e.y * t.y - n;
  for (let t = 0; t < e.length; t++) {
    let n = e[t],
      a = e[(t + 1) % e.length],
      o = i(n),
      s = i(a);
    if (o <= 0 && r.push(n), o <= 0 != s <= 0) {
      let e = o / (o - s);
      r.push({
        x: n.x + (a.x - n.x) * e,
        y: n.y + (a.y - n.y) * e
      })
    }
  }
  return r
}

function i(e, t) {
  let n = 1 / 0;
  for (let r = 0; r < e.length; r++) {
    let i = e[r],
      a = e[(r + 1) % e.length],
      o = a.x - i.x,
      s = a.y - i.y,
      c = Math.hypot(o, s) || 1;
    n = Math.min(n, ((i.x - t.x) * s - (i.y - t.y) * o) / c)
  }
  return n
}

function a(e) {
  if (e.length === 0) return {
    x: 0,
    y: 0
  };
  let t = 1 / 0,
    n = 1 / 0,
    r = -1 / 0,
    i = -1 / 0,
    a = 0,
    o = 0;
  for (let s of e) t = Math.min(t, s.x), n = Math.min(n, s.y), r = Math.max(r, s.x), i = Math.max(i, s.y), a += s.x, o += s.y;
  return {
    x: a / e.length - (r - t) * .08,
    y: o / e.length - (i - n) * .1
  }
}

function o(e, t, n, r = 5) {
  let i = [];
  if (e.length < 3) return i;
  for (let a = 0; a < r && i.length < 24; a++) {
    let o = Math.floor(n() * e.length) % e.length,
      s = e[o],
      c = e[(o + 1) % e.length],
      l = .2 + .6 * n(),
      u = {
        x: s.x + (c.x - s.x) * l,
        y: s.y + (c.y - s.y) * l
      };
    u = {
      x: u.x + (t.x - u.x) * .04,
      y: u.y + (t.y - u.y) * .04
    };
    let d = Math.hypot(t.x - u.x, t.y - u.y),
      f = Math.atan2(t.y - u.y, t.x - u.x) + (n() - .5) * .9,
      p = 3 + Math.floor(n() * 2),
      m = d * .75 / p,
      h = .08 + .8 * a / r,
      g = n() < .5 ? -1 : 1;
    for (let e = 0; e < p && i.length < 24; e++) {
      let t = f + g * (.3 + .35 * n());
      g = -g;
      let r = m * (.7 + .6 * n()),
        a = {
          x: u.x + Math.cos(t) * r,
          y: u.y + Math.sin(t) * r
        };
      if (i.push({
          a: u,
          b: a,
          umbral: h + e * .05
        }), e === 1 && n() < .6 && i.length < 24) {
        let e = t + (n() < .5 ? -1 : 1) * (.6 + .4 * n()),
          o = {
            x: a.x + Math.cos(e) * r * .6,
            y: a.y + Math.sin(e) * r * .6
          };
        i.push({
          a,
          b: o,
          umbral: h + .12
        })
      }
      u = a, f = t * .4 + f * .6
    }
  }
  return i
}

function s(e, t, n, r, i = 2) {
  let a = 1 / 0,
    o = 1 / 0,
    s = -1 / 0,
    c = -1 / 0;
  for (let t of e) a = Math.min(a, t.x), o = Math.min(o, t.y), s = Math.max(s, t.x), c = Math.max(c, t.y);
  Number.isFinite(a) || ([a, o, s, c] = [0, 0, n, r]), a -= i, o -= i, s += i, c += i;
  let l = e => t.cx + (e - n / 2) * t.scaleX,
    u = e => t.cy + (e - r / 2) * t.scaleY;
  return {
    positions: new Float32Array([l(a), u(o), l(s), u(o), l(s), u(c), l(a), u(c)]),
    uvs: new Float32Array([a, o, s, o, s, c, a, c])
  }
}

function c(e, t, n) {
  let r = 1 / 0,
    i = -1 / 0;
  for (let t = 0; t < e.height; t++)
    for (let n = 0; n < e.width; n++)(e.alpha[t * e.width + n] ?? 0) < 128 || (r = Math.min(r, t), i = Math.max(i, t));
  if (!Number.isFinite(r)) return null;
  let a = i - r + 1,
    o = Math.floor(r + a * .25),
    s = Math.ceil(r + a * .7),
    c = e.width / 2,
    l = e.height / 2,
    u = t,
    d = n * .35,
    f = null,
    p = -1 / 0;
  for (let t = o; t < s; t++)
    for (let n = 0; n < e.width; n++) {
      if ((e.alpha[t * e.width + n] ?? 0) < 128) continue;
      let r = n + .5 - c,
        i = t + .5 - l,
        a = r * u + i * d;
      a > p && (p = a, f = {
        dx: r,
        dy: i
      })
    }
  return f
}

function l(e) {
  return e.length < 3 || i(e, e.reduce((t, n) => ({
    x: t.x + n.x / e.length,
    y: t.y + n.y / e.length
  }), {
    x: 0,
    y: 0
  })) >= 0 ? [...e] : [...e].reverse()
}

function u(e, t, n) {
  return l(e.map(e => d(e, t, n)))
}

function d(e, t, n) {
  let r = Math.hypot(t.x, t.y) || 1,
    i = t.x / r,
    a = t.y / r,
    o = -i > 0 ? -1 : 1,
    s = e.y * o;
  return {
    x: (e.x * i - s * a) * n,
    y: (e.x * a + s * i) * n
  }
}

function f(e) {
  let r = [];
  for (let e = 0; e < 16; e++) {
    let t = e / 16 * Math.PI * 2;
    r.push({
      x: Math.cos(t) * .95,
      y: Math.sin(t) * .8
    })
  }
  return r.push({
    x: 1.2,
    y: (e() - .5) * .2
  }), l(n(t(r), e, {
    caras: 8,
    margen: [.02, .12],
    margenArriba: .1,
    margenPiso: .04
  }))
}

function p(e) {
  let t = [{
      poly: l([{
        x: -.25,
        y: -.5
      }, {
        x: -1.35,
        y: -.42 - .1 * e()
      }, {
        x: -1.55,
        y: 0
      }, {
        x: -1.3,
        y: .45
      }, {
        x: -.25,
        y: .52
      }]),
      raiz: {
        x: -.2,
        y: 0
      },
      retraso: 0
    }],
    n = 4 + Math.floor(e() * 2);
  for (let r = 0; r < n; r++) {
    let i = r / (n - 1),
      a = -.25 + i * 1.45 + (e() - .5) * .15,
      o = -Math.cos(a),
      s = -Math.sin(a),
      c = -s,
      u = o,
      d = .9 + .9 * Math.max(0, 1 - Math.abs(i - .45) * 1.6) + e() * .25,
      f = .2 + .08 * e(),
      p = -.35 - .85 * (1 - i) + o * .15,
      m = -.3 + s * .15,
      h = {
        x: p,
        y: m
      },
      g = [{
        x: p - o * .12,
        y: m - s * .12
      }, {
        x: p + o * d * .3 + c * f,
        y: m + s * d * .3 + u * f
      }, {
        x: p + o * d,
        y: m + s * d
      }, {
        x: p + o * d * .35 - c * f * .8,
        y: m + s * d * .35 - u * f * .8
      }];
    t.push({
      poly: l(g),
      raiz: h,
      retraso: .15 + i * .5
    })
  }
  return t
}

function m(e, t, n) {
  return e.map(e => ({
    x: t.x + (e.x - t.x) * n,
    y: t.y + (e.y - t.y) * n
  }))
}
export {
  i as a, o as c, l as d, e as f, f as i, p as l, n, m as o, s as p, t as r, c as s, u as t, a as u
};
