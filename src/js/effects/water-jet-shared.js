import {
  t as e
} from "/js/game/textures.js";
import {
  n as t
} from "/js/effects/lightning.js";

function n(e, t, n, r = .03) {
  let i = [],
    a = Math.max(1, Math.ceil(t / r));
  for (let r = 0; r <= a; r++) {
    let o = t * r / a;
    i.push({
      x: e.x + e.vx * o,
      y: e.y + e.vy * o + .5 * n * o * o
    })
  }
  return i
}

function r(e, r, i, a, o, s, c) {
  for (let l = e.length - 1; l >= 0; l--) {
    let u = e[l];
    if (!u) continue;
    let d = r - u.born;
    if (d >= u.life) {
      e.splice(l, 1);
      let t = n(u, u.life, 900 * i, .1),
        r = t[t.length - 1];
      if (r) {
        let e = u.vy + 900 * i * u.life;
        c(r.x, r.y, u.vx * .8, e * .6, .9), c(r.x, r.y, u.vx * 1.1, e * .4, .7)
      }
      continue
    }
    let f = d / u.life,
      p = n(u, d, 900 * i),
      m = p[p.length - 1],
      h = .85 * (1 - f) * s,
      g = 6 * i * (1 - .4 * f);
    a.poly(t(p, g), !0).fill({
      color: o.sheet,
      alpha: h * .85
    });
    let _ = p.map(e => ({
      x: e.x - .6 * i,
      y: e.y - g * .22
    }));
    a.poly(t(_, g * .35), !0).fill({
      color: o.spray,
      alpha: h
    }), m && a.circle(m.x, m.y, 2.4 * i * (1 - .3 * f)).fill({
      color: o.sheet,
      alpha: h
    })
  }
}

function i(t, n, r, i, a, o, s) {
  let c = e(),
    l = Math.random() < .33,
    u = Math.random() < .25,
    d = (u ? .05 : l ? .13 : .09) * a * o;
  return {
    texture: u ? c.disc : c.drop,
    x: t,
    y: n,
    vx: r,
    vy: i,
    gravity: 800 * a,
    life: .4 + Math.random() * .3,
    scaleFrom: d,
    scaleTo: d * .6,
    alphaFrom: .9,
    alphaTo: .3,
    tint: u ? s : 16777215,
    faceVelocity: !0,
    stretch: l ? 1.5 : 1.9
  }
}
export {
  i as n, r as t
};
