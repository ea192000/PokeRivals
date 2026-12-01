import {
  t as e
} from "textures-wxjVGPkd.js";
var t = {
    sky: 12576511,
    skyDeep: 9424373,
    white: 16777215,
    flash: 15267583,
    dust: 9075302
  },
  n = e => Math.random() < e ? t.white : t.sky;

function r(n, r, i, a) {
  let o = Math.random() * Math.PI * 2,
    s = (26 + Math.random() * 14) * a,
    c = .18 + Math.random() * .08;
  n.particles.spawn({
    texture: e().streak,
    x: r + Math.cos(o) * s,
    y: i + Math.sin(o) * s * .45,
    vx: -Math.cos(o) * s / c,
    vy: -Math.sin(o) * s * .45 / c,
    drag: 1,
    life: c,
    scaleFrom: .2 * a,
    scaleTo: .05 * a,
    alphaFrom: .2,
    alphaTo: .85,
    tint: t.sky,
    blend: `add`,
    faceVelocity: !0,
    stretch: 1.8,
    depthScale: a
  })
}

function i(t, r, i, a, o = 26, s = 1, c = {}) {
  let l = e();
  t.particles.burst(o, () => {
    let e = -Math.PI / 2 + (Math.random() - .5) * 1.6,
      t = (260 + Math.random() * 300) * a * s;
    return {
      texture: l.streak,
      x: r + (Math.random() - .5) * 24 * a,
      y: i - 4 * a,
      vx: Math.cos(e) * t,
      vy: Math.sin(e) * t,
      drag: 4,
      life: .22 + Math.random() * .15,
      scaleFrom: .4 * a * s * (c.size ?? 1),
      scaleTo: .08 * a,
      alphaFrom: .95 * (c.alpha ?? 1),
      alphaTo: 0,
      tint: n(.5),
      blend: `add`,
      faceVelocity: !0,
      stretch: 2.2,
      depthScale: a
    }
  })
}

function a(n, r, i, a, o = 1, s = {}) {
  n.particles.spawn({
    texture: e().streak,
    x: r + (Math.random() - .5) * 26 * a,
    y: i + 14 * a,
    vx: 0,
    vy: (120 + Math.random() * 80) * a * o,
    drag: 4,
    life: .16 + Math.random() * .1,
    scaleFrom: .3 * a * o * (s.size ?? 1),
    scaleTo: .06 * a,
    alphaFrom: .7 * (s.alpha ?? 1),
    alphaTo: 0,
    tint: t.sky,
    blend: `add`,
    faceVelocity: !0,
    stretch: 2.4,
    depthScale: a
  })
}

function o(t, r, i, a, o = 44, s = 1, c = {}) {
  let l = (Math.random() - .5) * o * a;
  t.particles.spawn({
    texture: e().streak,
    x: r + l,
    y: i - (10 + Math.random() * 20) * a,
    vx: 0,
    vy: -(240 + Math.random() * 160) * a * s,
    drag: 5,
    life: .12 + Math.random() * .08,
    scaleFrom: .38 * a * s * (c.size ?? 1),
    scaleTo: .08 * a,
    alphaFrom: .85 * (c.alpha ?? 1),
    alphaTo: 0,
    tint: n(.6),
    blend: `add`,
    faceVelocity: !0,
    stretch: 2.8,
    depthScale: a
  })
}

function s(t, r, i, a, o, s, c = {}) {
  let l = e(),
    u = 4.5;
  t.particles.burst(o, () => {
    let e = Math.random() * Math.PI * 2,
      t = .22 + Math.random() * .16,
      o = s ? s(t, u) * (.55 + .45 * Math.random()) : (280 + Math.random() * 280) * a;
    return {
      texture: l.streak,
      x: r + Math.cos(e) * 8 * a,
      y: i + Math.sin(e) * 4 * a - 4 * a,
      vx: Math.cos(e) * o,
      vy: Math.sin(e) * o * .42 - 20 * a,
      drag: u,
      life: t,
      scaleFrom: .42 * a * (c.size ?? 1),
      scaleTo: .08 * a,
      alphaFrom: c.alpha ?? 1,
      alphaTo: 0,
      tint: n(.6),
      blend: `add`,
      faceVelocity: !0,
      stretch: 2,
      depthScale: a
    }
  })
}

function c(n, r, i, a, o, s) {
  let c = e();
  for (let e = 0; e < o; e++) {
    let l = e / o * Math.PI * 2;
    n.smoke.spawn({
      texture: c.puff,
      x: r + Math.cos(l) * s.r,
      y: i + Math.sin(l) * s.r * .45,
      vx: Math.cos(l) * s.speed,
      vy: Math.sin(l) * s.speed * (50 / 140) - 20 * a,
      drag: s.drag ?? 3,
      life: (s.life ?? .6) + Math.random() * (s.lifeJitter ?? .3),
      scaleFrom: .2 * a,
      scaleTo: (s.scaleTo ?? .62) * a,
      alphaFrom: s.alpha ?? .5,
      alphaTo: 0,
      tint: s.tint ?? t.dust,
      rotation: Math.random() * 6.28,
      depthScale: a
    })
  }
}
export {
  s as a, r as i, c as n, i as o, o as r, a as s, t
};
