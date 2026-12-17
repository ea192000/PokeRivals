// Bounds of an obstacle shape (box), its foot point and its depth
import { Ra as o } from "/js/rules/regions.js";

function J(e) {
  return e.forma === `rect` ? {
    xMin: e.xMin,
    xMax: e.xMax,
    zMin: e.zMin,
    zMax: e.zMax
  } : e.forma === `circulo` ? {
    xMin: e.x - e.radio,
    xMax: e.x + e.radio,
    zMin: e.z - e.radio,
    zMax: e.z + e.radio
  } : e.forma === `afuera` ? {
    xMin: -1 / 0,
    xMax: 1 / 0,
    zMin: -1 / 0,
    zMax: 1 / 0
  } : {
    xMin: Math.min(e.x1, e.x2) - e.radio,
    xMax: Math.max(e.x1, e.x2) + e.radio,
    zMin: Math.min(e.z1, e.z2) - e.radio,
    zMax: Math.max(e.z1, e.z2) + e.radio
  }
}

var dt = .5;

function ft(e) {
  let t = o(e),
    n = (J(e).zMax - J(e).zMin) / 2;
  return {
    x: t.x,
    z: t.z - n * dt
  }
}

function mt(e) {
  return -o(e).z
}

export { J, ft, mt };
