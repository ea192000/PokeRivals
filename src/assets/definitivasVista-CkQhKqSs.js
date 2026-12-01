import { ja as e } from "./regiones-Cx0SmwiM.js";

function t(t, n, r) {
  let i = e(t.x, t.z, r),
    a = e(t.x, t.z + n, r),
    o = e(t.x, t.z - n, r),
    s = Math.max(.5, n * i.scale),
    c = Math.min(1, Math.max(.2, Math.abs(o.sy - a.sy) / (2 * s)));
  return {
    x: i.sx,
    y: i.sy,
    rx: s,
    squash: c,
    scale: i.scale
  }
}
export {
  t
};