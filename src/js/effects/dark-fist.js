import {
  t as e
} from "/js/game/textures.js";
var t = {
  black: 328711,
  smoke: 854802,
  smokeLight: 1841700,
  cold: 13226722,
  coldDim: 9081766,
  sunk: 1578526,
  ghost: 0
};

function n(t, n) {
  let {
    x: r,
    y: i,
    escala: o,
    cantidad: s,
    dispersion: c,
    dirX: l = 0,
    dirY: u = 0,
    tamano: d = 1
  } = n, f = e();
  t.burst(s, () => ({
    texture: f.puff,
    x: r + (Math.random() - .5) * c,
    y: i + (Math.random() - .5) * c * .7,
    vx: (-l * 70 + (Math.random() - .5) * 36) * o,
    vy: (-u * 70 - 16 - Math.random() * 22) * o,
    drag: 2.2,
    life: .4 + Math.random() * .3,
    scaleFrom: .12 * o * d,
    scaleTo: (.3 + Math.random() * .16) * o * d,
    alphaFrom: .68,
    alphaTo: 0,
    tint: a(),
    rotation: Math.random() * 6.28,
    rotationSpeed: (Math.random() - .5) * 2.4,
    depthScale: o
  }))
}

function r(t, n, r, i, o, s) {
  let c = e();
  t.burst(o, () => ({
    texture: c.puff,
    x: n + (Math.random() - .5) * s,
    y: r - Math.random() * 4 * i,
    vx: (Math.random() - .5) * 20 * i,
    vy: (-40 - Math.random() * 50) * i,
    drag: 1.8,
    life: .35 + Math.random() * .25,
    scaleFrom: .14 * i,
    scaleTo: (.32 + Math.random() * .14) * i,
    alphaFrom: .72,
    alphaTo: 0,
    tint: a(),
    rotation: Math.random() * 6.28,
    rotationSpeed: (Math.random() - .5) * 2,
    depthScale: i
  }))
}

function i(n, r, i, o, s, c, l, u) {
  let d = e();
  n.burst(Math.round(13 * u), () => {
    let e = Math.random() * Math.PI * 2,
      t = (140 + Math.random() * 170) * u * o;
    return {
      texture: d.puff,
      x: r + Math.cos(e) * s * .3,
      y: i + Math.sin(e) * s * .3,
      vx: Math.cos(e) * t,
      vy: Math.sin(e) * t * .65,
      drag: 4.5,
      life: .45 + Math.random() * .35,
      scaleFrom: .2 * o,
      scaleTo: (.32 + Math.random() * .16) * o * Math.sqrt(u),
      alphaFrom: .78,
      alphaTo: 0,
      tint: a(),
      rotation: Math.random() * 6.28,
      rotationSpeed: (Math.random() - .5) * 3,
      depthScale: o
    }
  }), n.burst(Math.round(12 * u), () => {
    let e = Math.atan2(l, c) + (Math.random() - .5) * 1.8,
      n = (300 + Math.random() * 260) * o;
    return {
      texture: d.streak,
      x: r,
      y: i,
      vx: Math.cos(e) * n,
      vy: Math.sin(e) * n,
      drag: 6,
      life: .2 + Math.random() * .12,
      scaleFrom: .42 * o,
      scaleTo: .1 * o,
      alphaFrom: 1,
      alphaTo: 0,
      tint: Math.random() < .7 ? t.black : t.smokeLight,
      faceVelocity: !0,
      stretch: 1.8,
      depthScale: o
    }
  }), n.burst(Math.round(7 * u), () => {
    let e = Math.random() * Math.PI * 2,
      n = (110 + Math.random() * 170) * o;
    return {
      texture: d.spark,
      x: r,
      y: i,
      vx: Math.cos(e) * n,
      vy: Math.sin(e) * n - 30 * o,
      drag: 3,
      life: .16 + Math.random() * .16,
      scaleFrom: (.1 + Math.random() * .08) * o,
      scaleTo: .02 * o,
      tint: Math.random() < .5 ? t.cold : t.coldDim,
      depthScale: o
    }
  })
}

function a() {
  let e = Math.random();
  return e < .45 ? t.black : e < .85 ? t.smoke : t.smokeLight
}
export {
  n as i, i as n, r, t
};
