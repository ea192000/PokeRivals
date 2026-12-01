import "curvas-BnplgdOw.js";
var e = {
  tramos: 18,
  desvio: .6,
  inercia: .4,
  tiron: .55,
  inclinacionMax: 1.15,
  inicioX: .16,
  subdiv: 2,
  rugosidad: .28,
  probRama: .32,
  largoRama: {
    min: .1,
    max: .32
  },
  anchoRama: .5,
  probRamita: .25,
  largoRamita: {
    min: .04,
    max: .12
  },
  anchoRamita: .32,
  techoSuelo: -.04
};

function t(e, t, n, r) {
  let i = e.slice(),
    a = n;
  for (let e = 0; e < r; e++) {
    let e = [];
    for (let n = 0; n < i.length - 1; n++) {
      let r = i[n],
        o = i[n + 1],
        s = o.x - r.x,
        c = o.y - r.y,
        l = Math.hypot(s, c) || 1,
        u = (t() * 2 - 1) * a * l;
      e.push(r, {
        x: (r.x + o.x) / 2 + -c / l * u,
        y: (r.y + o.y) / 2 + s / l * u
      })
    }
    e.push(i[i.length - 1]), i = e, a *= .55
  }
  return i
}

function n(e) {
  let t = [0];
  for (let n = 1; n < e.length; n++) {
    let r = e[n - 1],
      i = e[n];
    t.push(t[n - 1] + Math.hypot(i.x - r.x, i.y - r.y))
  }
  return t
}

function r(e, t) {
  let n = t.tramos,
    r = [{
      x: (e() * 2 - 1) * t.inicioX,
      y: -1
    }],
    i = [],
    a = 0;
  for (let o = 0; o < n - 1; o++) {
    let s = r[r.length - 1],
      c = -s.y,
      l = n - o,
      u = Math.atan2(-s.x, c);
    a = t.inercia * a + t.tiron * u + (e() * 2 - 1) * t.desvio, a = Math.max(-t.inclinacionMax, Math.min(t.inclinacionMax, a));
    let d = c / l * (.55 + e() * .9);
    r.push({
      x: s.x + Math.tan(a) * d,
      y: s.y + d
    }), i.push(a)
  }
  let o = r[r.length - 1];
  return i.push(Math.atan2(-o.x, -o.y)), r.push({
    x: 0,
    y: 0
  }), {
    points: r,
    rumbos: i
  }
}

function i(e, t, n, r, i) {
  let a = Math.max(2, Math.round(r * 26)),
    o = r / a,
    s = [t],
    c = [],
    l = n;
  for (let t = 0; t < a; t++) {
    let t = s[s.length - 1];
    l = Math.max(-1.35, Math.min(1.35, .7 * l + (e() * 2 - 1) * i.desvio * .8));
    let n = {
      x: t.x + Math.sin(l) * o,
      y: t.y + Math.cos(l) * o
    };
    if (n.y > i.techoSuelo) break;
    s.push(n), c.push(l)
  }
  return {
    points: s,
    rumbos: c
  }
}

function a(e, t, r, i, a, o) {
  let s = n(e),
    c = s[s.length - 1] || 1;
  return {
    points: e,
    arrive: s.map(e => t + e / r),
    width: s.map(e => i + (a - i) * (e / c)),
    nivel: o
  }
}

function o(o, s = e) {
  let c = s,
    l = r(o, c),
    u = t(l.points, o, c.rugosidad, c.subdiv),
    d = n(u),
    f = d[d.length - 1] || 1,
    p = a(u, 0, f, 1, 1, 0),
    m = [],
    h = 2 ** c.subdiv;
  for (let e = 2; e < l.points.length - 3; e++) {
    if (o() >= c.probRama) continue;
    let n = l.points[e],
      r = p.arrive[e * h] ?? 0,
      s = o() < .5 ? -1 : 1,
      u = (l.rumbos[e] ?? 0) + s * (.45 + o() * .55),
      d = i(o, n, u, c.largoRama.min + o() * (c.largoRama.max - c.largoRama.min), c);
    if (d.points.length < 2) continue;
    let g = a(t(d.points, o, c.rugosidad, 1), r, f, c.anchoRama, c.anchoRama * .25, 1);
    m.push(g);
    for (let e = 1; e < d.points.length - 1; e++) {
      if (o() >= c.probRamita) continue;
      let t = d.points[e],
        n = o() < .5 ? -1 : 1,
        s = c.largoRamita.min + o() * (c.largoRamita.max - c.largoRamita.min),
        l = i(o, t, (d.rumbos[e] ?? u) + n * (.5 + o() * .5), s, c);
      l.points.length < 2 || m.push(a(l.points, g.arrive[e * 2] ?? r, f, c.anchoRamita, c.anchoRamita * .2, 2))
    }
  }
  return {
    tronco: p,
    ramas: m
  }
}
var s = {
  brazos: {
    min: 5,
    max: 7
  },
  paso: .2,
  giro: .75,
  horquilla: {
    min: .5,
    max: 1
  },
  probHorquilla: [.45, .35, .15],
  borde: .97,
  inicio: .12
};

function c(e, t) {
  let n = [],
    {
      min: r,
      max: i
    } = s.brazos,
    a = r + Math.floor(e() * (i - r + 1)),
    o = t * s.borde,
    c = t * s.paso,
    l = (t, r, i, a) => {
      let u = [t],
        d = [i],
        f = r,
        p = i,
        m = e() < .5 ? -1 : 1;
      for (let t = 0; t < 40; t++) {
        let n = u[u.length - 1],
          r = Math.atan2(n.z, n.x);
        t > 0 && (f += m * (.35 + e() * .65) * s.giro), e() < .8 && (m = -m);
        let i = Math.atan2(Math.sin(f - r), Math.cos(f - r));
        i = Math.max(-1.1, Math.min(1.1, i)), f = r + i;
        let h = c * (.55 + e() * .9) * (a === 0 ? 1 : a === 1 ? .75 : .55),
          g = {
            x: n.x + Math.cos(f) * h,
            z: n.z + Math.sin(f) * h
          };
        if (Math.hypot(g.x, g.z) > o) break;
        p += h, u.push(g), d.push(p);
        let _ = s.probHorquilla[a] ?? 0;
        if (t > 0 && e() < _) {
          let t = e() < .5 ? -1 : 1,
            n = s.horquilla.min + e() * (s.horquilla.max - s.horquilla.min);
          l(g, f + t * n, p, a + 1)
        }
      }
      u.length >= 2 && n.push({
        points: u,
        dist: d,
        gen: a
      })
    },
    u = e() * Math.PI * 2;
  for (let n = 0; n < a; n++) {
    let r = u + n / a * Math.PI * 2 + (e() - .5) * .6,
      i = t * s.inicio * (.7 + e() * .6);
    l({
      x: Math.cos(r) * i,
      z: Math.sin(r) * i
    }, r, i, 0)
  }
  return n
}

function l(e, n, r, i, a) {
  let o = r.x - n.x,
    s = r.y - n.y;
  return t([n, r], e, i / (Math.hypot(o, s) || 1), a)
}

function u(e, t, n = .15) {
  let r = e.length;
  if (r < 2) return [];
  let i = [],
    a = [];
  for (let o = 0; o < r; o++) {
    let s = e[Math.max(0, o - 1)],
      c = e[Math.min(r - 1, o + 1)],
      l = c.x - s.x,
      u = c.y - s.y,
      d = Math.hypot(l, u) || 1,
      f = o / (r - 1),
      p = t / 2 * (n + (1 - n) * Math.sqrt(Math.sin(Math.PI * f))),
      m = e[o];
    i.push(m.x + -u / d * p, m.y + l / d * p), a.push(m.x - -u / d * p, m.y - l / d * p)
  }
  let o = i;
  for (let e = a.length - 2; e >= 0; e -= 2) o.push(a[e], a[e + 1]);
  return o
}

function d(e, t, n, r, i, a, o) {
  f(e, t, n, r, i, o), p(e, t, n, r, i, a, o)
}

function f(e, t, n, r, i, a) {
  for (let o = 0; o < r; o++) {
    let s = Math.max(0, o - 1),
      c = Math.min(r - 1, o + 1),
      l = e[o] - e[s],
      u = t[o] - t[s],
      d = e[c] - e[o],
      f = t[c] - t[o];
    Math.hypot(l, u) < 1e-9 && (l = d, u = f), Math.hypot(d, f) < 1e-9 && (d = l, f = u);
    let p = Math.hypot(l, u) || 1,
      h = Math.hypot(d, f) || 1,
      g = -u / p,
      _ = l / p,
      v = -f / h,
      y = d / h,
      b = g + v,
      x = _ + y,
      S = Math.hypot(b, x);
    S < 1e-6 ? (b = g, x = _) : (b /= S, x /= S);
    let C = Math.max(1 / 2, b * v + x * y),
      w = n[o] / C,
      T = e[o],
      E = t[o];
    o > 0 && m(i, (a + (o - 1) * 4 + 2) * 2, T, E, b * w, x * w), o < r - 1 && m(i, (a + o * 4) * 2, T, E, b * w, x * w)
  }
}

function p(e, t, n, r, i, a, o) {
  for (let s = 0; s < r - 1; s++) {
    let r = e[s],
      c = t[s],
      l = Math.hypot(e[s + 1] - r, t[s + 1] - c),
      u = l > 1e-9 ? (e[s + 1] - r) / l : 0,
      d = l > 1e-9 ? (t[s + 1] - c) / l : 1,
      f = Math.max(1e-6, (n[s] + n[s + 1]) / 2);
    for (let e = 0; e < 4; e++) {
      let t = (o + s * 4 + e) * 2;
      a[t] = ((i[t] - r) * -d + (i[t + 1] - c) * u) / f
    }
  }
}

function m(e, t, n, r, i, a) {
  e[t] = n + i, e[t + 1] = r + a, e[t + 2] = n - i, e[t + 3] = r - a
}

function h(e) {
  return Math.max(0, e - 1) * 4
}

function g(e, t, n) {
  for (let r = 0; r < e - 1; r++) {
    let e = t + r * 4;
    n.push(e, e + 1, e + 3, e, e + 3, e + 2)
  }
}
export {
  c as a, g as i, d as n, o, u as r, h as s, l as t
};
