import {
  ja as e
} from "/js/rules/regions.js";
import {
  t
} from "/js/game/textures.js";
import {
  n
} from "/js/game/visual-random.js";
import {
  n as r
} from "/js/game/paralysis.js";
var i = {
  core: 16777215,
  yellow: 16769354,
  glow: 16761370,
  rim: 15764490,
  flash: 16774084,
  ring: 16773280,
  spark: [16777215, 16773754, 16764928],
  char: 1315864,
  ash: 3815998,
  ember: 16747562
};

function a(e, t, n, r = 1.25) {
  let i = [],
    a = t.hw * r,
    o = t.hh * r;
  for (let r = 0; r < n; r++) {
    let n = e() * Math.PI * 2,
      r = n + (.7 + e() * 1.3) * (e() < .5 ? -1 : 1);
    i.push({
      a: {
        x: t.x + Math.cos(n) * a * .75,
        y: t.y + Math.sin(n) * o * .75
      },
      b: {
        x: t.x + Math.cos(r) * a,
        y: t.y + Math.sin(r) * o
      }
    })
  }
  return i
}

function o(t, n, r, i, a, o) {
  let s = [],
    c = t() * Math.PI * 2;
  for (let l = 0; l < a; l++) {
    let u = c + l / a * Math.PI * 2 + (t() - .5) * .5,
      d = i * (.75 + t() * .25),
      f = e(n.x + Math.cos(u) * r, n.z + Math.sin(u) * r, o),
      p = e(n.x + Math.cos(u) * d, n.z + Math.sin(u) * d, o);
    s.push({
      a: {
        x: f.sx,
        y: f.sy
      },
      b: {
        x: p.sx,
        y: p.sy
      }
    })
  }
  return s
}
var s = {
  core: .1,
  body: .22
};

function c(e, t, n, r, i = 1) {
  if (!(r <= .004 || i <= 0))
    for (let a of t) e.drawNext({
      ax: a.a.x,
      ay: a.a.y,
      bx: a.b.x,
      by: a.b.y,
      half: n,
      stroke: Math.min(1, r),
      progress: i,
      ...s
    })
}

function l(e, r, a, o, s, c, l = 1) {
  let u = t();
  e.fx.particles.burst(Math.round(c), () => {
    let e = Math.random() * Math.PI * 2,
      t = (90 + Math.random() * 220) * s * l;
    return {
      texture: u.streak,
      x: r + (Math.random() - .5) * o,
      y: a + (Math.random() - .5) * o * .6,
      vx: Math.cos(e) * t,
      vy: Math.sin(e) * t * .7 - 50 * s,
      gravity: 420 * s,
      drag: 1.2,
      life: .18 + Math.random() * .22,
      scaleFrom: (.16 + Math.random() * .12) * s,
      scaleTo: .03 * s,
      alphaFrom: 1,
      alphaTo: 0,
      tint: n(i.spark),
      blend: `add`,
      faceVelocity: !0,
      stretch: .8,
      depthScale: s
    }
  })
}

function u(t, n, r, a, o, s, c) {
  if (!(c <= 0))
    for (let l of n) {
      let n = [],
        u = 1;
      for (let t = 0; t < l.points.length && !((l.dist[t] ?? 0) > o); t++) {
        let i = l.points[t];
        if (!i) continue;
        let o = e(r.x + i.x, r.z + i.z, a);
        u = o.scale, n.push(o.sx, o.sy)
      }
      if (n.length < 4) continue;
      let d = (l.gen === 0 ? 1.3 : l.gen === 1 ? .9 : .65) * u,
        f = () => {
          t.moveTo(n[0] ?? 0, n[1] ?? 0);
          for (let e = 2; e + 1 < n.length; e += 2) t.lineTo(n[e], n[e + 1]);
          return t
        };
      f().stroke({
        width: d * 2.2,
        color: i.ash,
        alpha: .35 * c,
        join: `miter`,
        cap: `butt`
      }), f().stroke({
        width: d * 1.3,
        color: i.char,
        alpha: .9 * c,
        join: `miter`,
        cap: `butt`
      }), s > .02 && f().stroke({
        width: d * .7,
        color: s > .5 ? i.core : i.ember,
        alpha: Math.min(1, s * 1.3) * c,
        join: `miter`,
        cap: `butt`
      })
    }
}

function d(e) {
  if (e.altura <= 0) return r(e);
  let t = e.altura * e.depthScale,
    n = e.spriteScreenCenter,
    i = e.renderScale,
    a = e.currentTexture.frame,
    o = e.feetScreenPoint.y - t,
    s = n.y - a.height / 2 * Math.abs(i.y),
    c = Math.max(6, (o - s) * .5 * .78),
    l = Math.max(6, Math.min(c * .85, a.width / 2 * Math.abs(i.x) * .7));
  return {
    x: n.x,
    y: o - c * 1.05,
    hw: l,
    hh: c
  }
}
export {
  u as a, a as c, c as i, i as n, l as o, d as r, o as s, s as t
};
