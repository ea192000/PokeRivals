// Anchor point of an obstacle shape on the floor
import { Pa as n } from "/js/rules/regions.js";

function oe(e) {
  return e === 0 ? -1 : 1
}

// Where a side can throw its Pokémon: two thirds of its half of a usual field, never past the middle of a narrow one, and
// inside the fence that closes the field when that fence does not hurt (dojo)
function x(e, t = n) {
  let i = Math.max(0, t.halfWidth - 2 * n.halfWidth / 3),
    a = {
      xMin: -t.halfWidth,
      xMax: t.halfWidth,
      zMin: 0,
      zMax: t.depth
    };
  for (let { tipo: e, dana: n, forma: r } of t.obstaculos ?? []) {
    if (e !== `cerco` || n !== !1 || r.forma !== `rect`) continue;
    let o = r.zMin <= 0 && r.zMax >= t.depth,
      s = r.xMin <= -t.halfWidth && r.xMax >= t.halfWidth;
    o && r.xMin <= -t.halfWidth && (a.xMin = Math.max(a.xMin, r.xMax)), o && r.xMax >= t.halfWidth && (a.xMax = Math.min(a.xMax, r.xMin)), s && r.zMin <= 0 && (a.zMin = Math.max(a.zMin, r.zMax)), s && r.zMax >= t.depth && (a.zMax = Math.min(a.zMax, r.zMin))
  }
  return oe(e) < 0 ? a.xMax = -i : a.xMin = i, a
}

function C(e = 0, t = 1) {
  let n = Math.max(1, Math.floor(t));
  return (Math.min(n - 1, Math.max(0, Math.floor(e))) - (n - 1) / 2) * 120
}

function w(e, t = n, r = 0, i = 1) {
  return {
    x: oe(e) * 2 * t.halfWidth / 3,
    z: t.depth / 2 + C(r, i)
  }
}

export { oe, x, C, w };
