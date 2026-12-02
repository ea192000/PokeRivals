import "/js/game/curves.js";
import {
  s as e
} from "/js/engine/filter.js";
import {
  t
} from "/js/game/textures.js";
import {
  n,
  t as r
} from "/js/game/visual-random.js";

function i(e, i, a, o, s) {
  let c = t();
  for (let t = 0; t < s.n; t++) {
    let t = s.ang + r(-s.abre, s.abre),
      l = r(s.vel[0], s.vel[1]) * o;
    e.particles.spawn({
      texture: s.roca ? c.rock : c.disc,
      x: i,
      y: a,
      vx: Math.cos(t) * l,
      vy: Math.sin(t) * l - r(20, 60) * o,
      gravity: 520 * o,
      drag: 1.5,
      life: (s.vida ?? .5) * r(.7, 1.2),
      scaleFrom: s.tam * o * r(.7, 1.3),
      scaleTo: s.tam * .5 * o,
      alphaFrom: 1,
      alphaTo: 0,
      tint: n(s.tintes),
      blend: `normal`,
      rotation: r(0, 6.28),
      rotationSpeed: s.roca ? r(-8, 8) : 0,
      depthScale: o
    })
  }
}

function a(e, n, i, a, o) {
  let s = r(0, Math.PI * 2),
    c = o.abre ?? 0,
    l = r(-15, 15) * a + Math.cos(s) * c * a,
    u = -r(30, 80) * (o.sube ?? 1) * a + Math.sin(s) * c * .6 * a,
    d = n + r(-3, 3) * a,
    f = i + r(-3, 3) * a,
    p = (o.vida ?? .3) * r(.8, 1.2),
    m = t();
  e.particles.spawn({
    texture: m.glow,
    x: d,
    y: f,
    vx: l,
    vy: u,
    drag: 1.5,
    life: p,
    scaleFrom: o.tam * a,
    scaleTo: o.tam * .25 * a,
    alphaFrom: .8,
    alphaTo: 0,
    tint: o.tinte,
    blend: `normal`,
    stretch: .75,
    depthScale: a
  }), e.particles.spawn({
    texture: m.glow,
    x: d,
    y: f,
    vx: l,
    vy: u,
    drag: 1.5,
    life: p * .6,
    scaleFrom: o.tam * .35 * a,
    scaleTo: o.tam * .1 * a,
    alphaFrom: .6,
    alphaTo: 0,
    tint: o.luz,
    blend: `add`,
    depthScale: a
  })
}

function o(e, n, i, a, o) {
  let s = t();
  for (let t = 0; t < o.n; t++) {
    let t = r(0, Math.PI * 2),
      c = r(.3, 1) * (o.vel ?? 40) * a;
    e.smoke.spawn({
      texture: s.puff,
      x: n + r(-5, 5) * a,
      y: i + r(-5, 5) * a,
      vx: Math.cos(t) * c,
      vy: Math.sin(t) * c * .6 - r(15, 35) * a,
      drag: 1.6,
      life: (o.vida ?? .6) * r(.8, 1.25),
      scaleFrom: o.tam * .5 * a,
      scaleTo: o.tam * a,
      alphaFrom: o.alfa,
      alphaTo: 0,
      tint: o.tinte,
      rotation: r(0, 6.28),
      rotationSpeed: r(-1.5, 1.5),
      depthScale: a
    })
  }
}

function s(e, n, r, i, a) {
  e.particles.spawn({
    texture: t().ring,
    x: n,
    y: r,
    life: a.vida,
    scaleFrom: a.desde * i,
    scaleTo: a.hasta * i,
    alphaFrom: a.alfa,
    alphaTo: 0,
    tint: a.tinte,
    blend: a.normal ? `normal` : `add`,
    stretch: a.aplasta ? 1 / a.aplasta : 1,
    rotation: 0,
    depthScale: i
  })
}

function c(n, r) {
  let i = new e(t().glow);
  return i.anchor.set(.5), i.tint = n, i.blendMode = r ? `normal` : `add`, i.visible = !1, i
}

function l(e, t, n, r, i) {
  e.visible = i > 0 && r > 0, e.position.set(t, n), e.scale.set(r / 64), e.alpha = i
}
export {
  a,
  o as i,
  c as n,
  l as o,
  i as r,
  s as t
};
