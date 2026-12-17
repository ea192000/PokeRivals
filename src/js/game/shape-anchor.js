// Anchor point of an obstacle shape on the floor
import { Pa as n } from "/js/rules/regions.js";

function oe(e) {
  return e === 0 ? -1 : 1
}

function x(e, t = n) {
  let r = 2 * t.halfWidth / 3,
    i = t.halfWidth - r;
  return oe(e) < 0 ? {
    xMin: -t.halfWidth,
    xMax: -i,
    zMin: 0,
    zMax: t.depth
  } : {
    xMin: i,
    xMax: t.halfWidth,
    zMin: 0,
    zMax: t.depth
  }
}

function C(e = 0, t = 1) {
  let n = Math.max(1, Math.floor(t));
  return (Math.min(n - 1, Math.max(0, Math.floor(e))) - (n - 1) / 2) * 120
}

function w(e, t = n, r = 0, i = 1) {
  let a = x(e, t);
  return {
    x: (a.xMin + a.xMax) / 2,
    z: t.depth / 2 + C(r, i)
  }
}

export { oe, x, C, w };
