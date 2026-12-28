import {
  w as e
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  t
} from "/js/game/textures.js";
import {
  n
} from "/js/game/visual-random.js";
var r = {
    light: 12447999,
    mid: 5750266,
    deep: 1728967,
    outline: 1854085,
    mist: 15005439,
    sparkle: 12447743
  },
  i = [
    [
      [.5, .04],
      [.7, .6],
      [.42, .96],
      [.28, .56]
    ],
    [
      [.1, .3],
      [.7, .06],
      [.94, .5],
      [.55, .92]
    ],
    [
      [.18, .18],
      [.62, .04],
      [.92, .42],
      [.68, .9],
      [.16, .7]
    ],
    [
      [.03, .5],
      [.25, .32],
      [.75, .34],
      [.97, .5],
      [.72, .68],
      [.22, .66]
    ],
    [
      [.2, .1],
      [.86, .36],
      [.3, .9]
    ]
  ],
  a = null,
  // The same pieces in white and gray, to give them any color with a tint (Tera Blast's crystals)
  GLASS = {
    light: 16777215,
    mid: 13421772,
    deep: 8421504,
    outline: 4210752
  },
  glass = null;

function o() {
  return a ||= i.map(e => l(e)), a
}

function glassShards() {
  return glass ||= i.map(e => l(e, GLASS))
}

function s() {
  let t = o();
  return n(t) ?? e.WHITE
}

function c(e) {
  return `#${e.toString(16).padStart(6,`0`)}`
}

function l(t, colors = r) {
  let n = document.createElement(`canvas`);
  n.width = 64, n.height = 64;
  let i = n.getContext(`2d`);
  if (!i) throw Error(window.PR_CONSOLA.texto(`sinContextoEsquirlas`));
  let a = t.map(([e, t]) => [e * 64, t * 64]),
    o = a.reduce((e, [t]) => e + t, 0) / a.length,
    s = a.reduce((e, [, t]) => e + t, 0) / a.length,
    l = e => {
      i.beginPath(), e.forEach(([e, t], n) => n === 0 ? i.moveTo(e, t) : i.lineTo(e, t)), i.closePath()
    };
  l(a), i.fillStyle = c(colors.mid), i.fill();
  let u = a[a.length - 1] ?? [0, 0],
    d = a[0] ?? [0, 0],
    f = a[1] ?? [0, 0];
  l([u, d, f, [o, s]]), i.fillStyle = c(colors.light), i.fill();
  let p = Math.floor(a.length / 2),
    m = a[p] ?? [0, 0],
    h = a[(p + 1) % a.length] ?? [0, 0];
  l([m, h, [o + (m[0] + h[0] - 2 * o) * .2, s + (m[1] + h[1] - 2 * s) * .2]]), i.fillStyle = c(colors.deep), i.fill(), l(a), i.lineWidth = 2.6, i.strokeStyle = c(colors.outline), i.lineJoin = `miter`, i.stroke(), i.beginPath(), i.moveTo(u[0], u[1]), i.lineTo(d[0], d[1]), i.lineTo(f[0], f[1]), i.lineWidth = 2, i.strokeStyle = `rgba(255,255,255,0.95)`, i.stroke();
  let g = e.from(n);
  return g.source.scaleMode = `linear`, g
}

function u(t, n) {
  let r = n.textures ?? o(),
    i = n.speed ?? 150,
    a = (n.size ?? .32) * 32 / 64,
    s = n.bias ?? 0,
    c = n.spread ?? 4;
  t.burst(n.count, t => {
    let o = Math.random() * Math.PI * 2,
      l = Math.cos(o),
      u = Math.sin(o) - .45;
    l = l * (1 - s) + (n.dirX ?? 0) * s, u = u * (1 - s) + (n.dirY ?? 0) * s;
    let d = i * (.5 + Math.random() * .8) * n.s,
      f = a * (.55 + Math.random() * .7) * n.s;
    return {
      texture: r[t % r.length] ?? r[0] ?? e.WHITE,
      x: n.x + (Math.random() - .5) * c * n.s,
      y: n.y + (Math.random() - .5) * c * n.s,
      vx: l * d,
      vy: u * d,
      gravity: 520 * n.s,
      drag: .6,
      life: .45 + Math.random() * .35,
      scaleFrom: f,
      scaleTo: f * .8,
      alphaFrom: 1,
      alphaTo: .15,
      tint: n.tint?.(t),
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - .5) * 18,
      depthScale: n.s
    }
  })
}

function d(e, n, i, a, o, s = 10) {
  let c = t();
  e.burst(o, () => ({
    texture: c.puff,
    x: n + (Math.random() - .5) * s * a,
    y: i + (Math.random() - .5) * s * .6 * a,
    vx: (Math.random() - .5) * 40 * a,
    vy: (6 + Math.random() * 16) * a,
    drag: 1.6,
    life: .6 + Math.random() * .4,
    scaleFrom: .12 * a,
    scaleTo: (.32 + Math.random() * .16) * a,
    alphaFrom: .55,
    alphaTo: 0,
    tint: r.mist,
    rotation: Math.random() * 6.28,
    rotationSpeed: (Math.random() - .5) * 1.2,
    depthScale: a
  }))
}

function f(e, n, i, a, o, s = 90) {
  let c = t();
  e.burst(o, () => {
    let e = Math.random() * Math.PI * 2,
      t = s * (.3 + Math.random()) * a;
    return {
      texture: c.spark,
      x: n,
      y: i,
      vx: Math.cos(e) * t,
      vy: Math.sin(e) * t - 20 * a,
      drag: 3,
      life: .25 + Math.random() * .25,
      scaleFrom: (.16 + Math.random() * .12) * a,
      scaleTo: .02 * a,
      tint: Math.random() < .5 ? 16777215 : r.sparkle,
      blend: `add`,
      rotation: Math.random() * .8,
      depthScale: a
    }
  })
}
export {
  u as a, d as i, s as n, f as o, o as r, r as t, glassShards
};
