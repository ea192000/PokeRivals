import {
  t as e
} from "/js/game/textures.js";
import {
  t
} from "/js/game/visual-random.js";
var n = {
    hondo: 16730640,
    naranja: 16751146,
    claro: 16765024,
    blanco: 16774344
  },
  r = 3,
  i = 1.5,
  a = 9,
  o = 26,
  s = .034;

function c(e, t, n, i, a, o) {
  for (let s = 0; s < r; s++) l(e, t, n, i, a, o, s);
  u(e, t, n, i, a, o)
}

function l(t, c, l, u, d, f, p) {
  let m = e(),
    h = f.sentido ?? 1,
    g = f.tam ?? 1,
    _ = a * h,
    v = Math.PI * 2 * i * h,
    y = f.t * _ + p * Math.PI * 2 / r;
  for (let e = 0; e < o; e++) {
    let r = e / 25,
      i = y + r * v,
      a = u * (1 - .3 * r) * (1 + .08 * Math.sin(f.t * 23 + r * 9 + p)),
      o = Math.sin(i) > 0,
      h = -Math.sin(i) * a * v,
      _ = -l + Math.cos(i) * a * .32 * v,
      b = (1 - .45 * r) * d * f.k * g,
      x = Math.atan2(_, h),
      S = c.x + Math.cos(i) * a,
      C = c.y - r * l + Math.sin(i) * a * .32;
    t.particles.spawn({
      texture: m.glow,
      x: S,
      y: C,
      life: s,
      scaleFrom: .07 * b,
      scaleTo: .06 * b,
      alphaFrom: (o ? .85 : .25) * f.k,
      alphaTo: 0,
      tint: r < .35 ? n.hondo : n.naranja,
      blend: `normal`,
      rotation: x,
      stretch: 2.6,
      depthScale: d
    }), o && t.particles.spawn({
      texture: m.glow,
      x: S,
      y: C,
      life: s,
      scaleFrom: .035 * b,
      scaleTo: .03 * b,
      alphaFrom: .8 * f.k,
      alphaTo: 0,
      tint: r > .6 ? n.blanco : n.claro,
      blend: `add`,
      rotation: x,
      stretch: 3,
      depthScale: d
    })
  }
}

function u(r, i, a, o, s, c) {
  let l = e();
  for (let e = 0; e < c.n; e++) {
    if (Math.random() > .15 * c.k) continue;
    let e = t(0, Math.PI * 2);
    r.particles.spawn({
      texture: l.disc,
      x: i.x + Math.cos(e) * o * .8,
      y: i.y - t(.3, 1) * a,
      vx: t(-20, 20) * s,
      vy: -t(50, 110) * s,
      gravity: -40 * s,
      drag: 1,
      life: t(.4, .7),
      scaleFrom: .025 * s,
      scaleTo: .008 * s,
      alphaFrom: 1,
      alphaTo: 0,
      tint: Math.random() < .5 ? n.claro : n.blanco,
      blend: `add`,
      depthScale: s
    })
  }
  r.particles.spawn({
    texture: l.glow,
    x: i.x,
    y: i.y - 2 * s,
    life: .06,
    scaleFrom: o / 80 * c.k,
    scaleTo: o / 88 * c.k,
    alphaFrom: .25 * c.k,
    alphaTo: 0,
    tint: n.hondo,
    blend: `add`,
    stretch: 2.6,
    depthScale: s
  })
}

function d(r, i, a, o, s = 1) {
  let c = e(),
    l = Math.round(16 * s);
  for (let e = 0; e < l; e++) {
    let u = e / l * Math.PI * 2 + t(-.2, .2),
      d = t(90, 190) * o * s;
    r.particles.spawn({
      texture: c.glow,
      x: i,
      y: a,
      vx: Math.cos(u) * d,
      vy: Math.sin(u) * d * .55 - 30 * o,
      drag: 4,
      life: t(.22, .34),
      scaleFrom: .3 * o,
      scaleTo: .08 * o,
      alphaFrom: .95,
      alphaTo: 0,
      tint: e % 3 == 0 ? n.blanco : e % 3 == 1 ? n.claro : n.naranja,
      blend: `add`,
      depthScale: o
    })
  }
  r.particles.spawn({
    texture: c.glow,
    x: i,
    y: a,
    life: .16,
    scaleFrom: .9 * o * s,
    scaleTo: .3 * o,
    alphaFrom: .9,
    alphaTo: 0,
    tint: n.claro,
    blend: `add`,
    depthScale: o
  }), r.particles.spawn({
    texture: c.ring,
    x: i,
    y: a,
    life: .3,
    scaleFrom: .2 * o,
    scaleTo: 1.2 * o * s,
    alphaFrom: .7,
    alphaTo: 0,
    tint: n.naranja,
    blend: `add`,
    depthScale: o
  })
}
export {
  d as n, c as t
};
