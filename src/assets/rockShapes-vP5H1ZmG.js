var e = {
    x: -.55,
    y: -.835
  },
  t = Math.PI / 6;

function n(e, t, n) {
  let r = Math.hypot(e, t, n) || 1;
  return [e / r, t / r, n / r]
}

function r(e, t = 14) {
  let r = Math.max(6, Math.min(18, t)),
    i = [],
    a = e() * Math.PI * 2;
  for (let t = 0; t < r; t++) {
    let o = 1 - (t + .5) / r * 2,
      s = Math.sqrt(Math.max(0, 1 - o * o)),
      c = t * 2.39996 + a,
      l = .55,
      u = n(Math.cos(c) * s + (e() - .5) * l, o * 1.25 + (e() - .5) * l, Math.sin(c) * s + (e() - .5) * l);
    i.push({
      n: u,
      d: .78 + .22 * e()
    })
  }
  return i
}

function i(e, t = 3.2) {
  let r = 6 + Math.floor(e() * 3),
    i = [],
    a = e() * Math.PI * 2;
  for (let o = 0; o < r; o++) {
    let s = a + (o + (e() - .5) * .5) / r * Math.PI * 2,
      c = .75 + .25 * e(),
      l = c / (t * (.85 + .3 * e()));
    i.push({
      n: n(Math.cos(s), l, Math.sin(s)),
      d: c
    })
  }
  let o = 2 + Math.floor(e() * 2);
  for (let t = 0; t < o; t++) {
    let t = e() * Math.PI * 2,
      r = n(Math.cos(t), (e() - .3) * .5, Math.sin(t));
    i.push({
      n: r,
      d: .66 + .16 * e()
    })
  }
  let s = 1 + Math.floor(e() * 2);
  for (let r = 0; r < s; r++) {
    let r = e() * Math.PI * 2,
      a = n(Math.cos(r) * .9, .55 + .3 * e(), Math.sin(r) * .9);
    i.push({
      n: a,
      d: t * a[1] * (.78 + .12 * e())
    })
  }
  return i.push({
    n: [0, -1, 0],
    d: .4
  }), i
}

function a(e) {
  let t = 4 + Math.floor(e() * 2),
    r = [],
    i = e() * Math.PI * 2,
    a = .3 + e() * .4;
  for (let [o, s] of [
      [.36 + e() * .08, 0],
      [-(.55 + e() * .1), a]
    ])
    for (let a = 0; a < t; a++) {
      let c = i + (a + s + (e() - .5) * .35) / t * Math.PI * 2;
      r.push({
        n: n(Math.cos(c), o * (.85 + .3 * e()), Math.sin(c)),
        d: .85 + .15 * e()
      })
    }
  let o = e() * Math.PI * 2;
  return r.push({
    n: n(Math.cos(o), (e() - .5) * .6, Math.sin(o)),
    d: .62 + .12 * e()
  }), r
}

function o(e) {
  let t = 0,
    n = e.length;
  for (let r = 0; r < n; r++)
    for (let i = r + 1; i < n; i++)
      for (let a = i + 1; a < n; a++) {
        let n = s(e[r], e[i], e[a]);
        n && e.every(e => e.n[0] * n[0] + e.n[1] * n[1] + e.n[2] * n[2] <= e.d + 1e-6) && (t = Math.max(t, Math.hypot(n[0], n[1], n[2])))
      }
  return t
}

function s(e, t, n) {
  let [r, i, a] = [e.n, t.n, n.n], o = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], s = o(i, a), c = r[0] * s[0] + r[1] * s[1] + r[2] * s[2];
  if (Math.abs(c) < 1e-9) return null;
  let l = o(a, r),
    u = o(r, i);
  return [(e.d * s[0] + t.d * l[0] + n.d * u[0]) / c, (e.d * s[1] + t.d * l[1] + n.d * u[1]) / c, (e.d * s[2] + t.d * l[2] + n.d * u[2]) / c]
}

function c(e, t) {
  let n = e,
    r = t,
    i = (e, t) => (n[e * 3] ?? 0) * (r[t] ?? 0) + (n[e * 3 + 1] ?? 0) * (r[3 + t] ?? 0) + (n[e * 3 + 2] ?? 0) * (r[6 + t] ?? 0);
  return [i(0, 0), i(0, 1), i(0, 2), i(1, 0), i(1, 1), i(1, 2), i(2, 0), i(2, 1), i(2, 2)]
}

function l(e) {
  let t = Math.cos(e),
    n = Math.sin(e);
  return [1, 0, 0, 0, t, -n, 0, n, t]
}

function u(e) {
  let t = Math.cos(e),
    n = Math.sin(e);
  return [t, 0, n, 0, 1, 0, -n, 0, t]
}

function d(e) {
  let t = Math.cos(e),
    n = Math.sin(e);
  return [t, -n, 0, n, t, 0, 0, 0, 1]
}

function f(e = {}) {
  let n = u(e.yaw ?? 0);
  e.rueda && (n = c(e.rueda, n));
  let r = e.inclina ?? 0;
  if (r !== 0 && e.hacia) {
    let t = e.hacia.x,
      i = -e.hacia.z,
      a = Math.hypot(t, i) || 1,
      o = Math.atan2(i / a, t / a);
    n = c(c(u(-o), c(d(-r), u(o))), n)
  }
  return c(l(t), n)
}

function p(e, t) {
  return [e[0] * t[0] + e[1] * t[1] + e[2] * t[2], e[3] * t[0] + e[4] * t[1] + e[5] * t[2], e[6] * t[0] + e[7] * t[1] + e[8] * t[2]]
}
export {
  i as a, d as c, a as i, f as l, e as n, r as o, p as r, o as s, t
};
