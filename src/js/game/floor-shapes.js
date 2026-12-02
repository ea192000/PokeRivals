import {
  ja as e
} from "/js/rules/regions.js";

function t(t, n, r, i = Math.max(28, Math.ceil(n / 4))) {
  let a = [];
  for (let o = 0; o < i; o++) {
    let s = o / i * Math.PI * 2,
      c = e(t.x + Math.cos(s) * n, t.z + Math.sin(s) * n, r);
    a.push(c.sx, c.sy)
  }
  return a
}

function n(e, n, r, i, a) {
  e.poly(t(n, r, i), !0).stroke({
    ...a,
    join: `round`
  })
}

function r(e, n, r, i, a, o) {
  e.poly(t(n, r, i), !0).fill({
    color: a,
    alpha: o
  })
}

function i(t, n, r = 0) {
  let i = e(t.x, t.z, n);
  return {
    x: i.sx,
    y: i.sy - r * i.scale,
    scale: i.scale
  }
}
export {
  n,
  i as r,
  r as t
};
