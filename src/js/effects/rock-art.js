import {
  w as e
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
var t = {
    tones: [14076077, 10193779, 6641738, 4405552],
    rim: 16774886,
    dust: 14271392,
    dustDark: 10125411,
    crater: 3811868,
    crack: 2365455,
    lip: 15980976
  },
  n = null;

function r() {
  return n ||= [i([
    [.2, .3],
    [.62, .12],
    [.9, .48],
    [.6, .88],
    [.18, .7]
  ]), i([
    [.3, .12],
    [.84, .36],
    [.68, .86],
    [.14, .62]
  ]), i([
    [.5, .08],
    [.9, .62],
    [.36, .92],
    [.12, .44]
  ])], n
}

function i(n) {
  let r = document.createElement(`canvas`);
  r.width = 32, r.height = 32;
  let i = r.getContext(`2d`);
  if (!i) throw Error(`Sin contexto 2D para generar las astillas de piedra`);
  let a = n.map(([e, t]) => [e * 32, t * 32]),
    o = e => `#${e.toString(16).padStart(6,`0`)}`,
    s = a.reduce((e, [t]) => e + t, 0) / a.length - 1.28,
    c = a.reduce((e, [, t]) => e + t, 0) / a.length - 1.6;
  a.forEach((e, n) => {
    let r = a[(n + 1) % a.length] ?? e,
      l = (e[0] + r[0]) / 2 - s,
      u = (e[1] + r[1]) / 2 - c,
      d = (-.6 * l - .8 * u) / (Math.hypot(l, u) || 1),
      f = d > .45 ? 0 : d > 0 ? 1 : d > -.5 ? 2 : 3;
    i.beginPath(), i.moveTo(s, c), i.lineTo(e[0], e[1]), i.lineTo(r[0], r[1]), i.closePath(), i.fillStyle = o(t.tones[f]), i.fill(), f === 0 && (i.beginPath(), i.moveTo(e[0] + (s - e[0]) * .14, e[1] + (c - e[1]) * .14), i.lineTo(r[0] + (s - r[0]) * .14, r[1] + (c - r[1]) * .14), i.lineWidth = 1.4, i.strokeStyle = o(t.rim), i.globalAlpha = .8, i.stroke(), i.globalAlpha = 1)
  });
  let l = e.from(r);
  return l.source.scaleMode = `linear`, l
}
export {
  r as n, t
};
