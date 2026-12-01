import { Oa as e, zi as t } from "./regiones-Cx0SmwiM.js";

function n(e) {
  return e.alcance === void 0 ? e.familia === `proyectil` ? 300 : 0 : e.alcance
}

function r(e, n, r, i) {
  if (t(e, r) <= i) return {
    pos: r,
    agotado: !1
  };
  let a = {
      x: r.x - n.x,
      z: r.z - n.z
    },
    o = {
      x: n.x - e.x,
      z: n.z - e.z
    },
    s = a.x * a.x + a.z * a.z,
    c = 2 * (o.x * a.x + o.z * a.z),
    l = o.x * o.x + o.z * o.z - i * i,
    u = c * c - 4 * s * l,
    d = s === 0 || u < 0 ? 0 : Math.min(1, Math.max(0, (-c + Math.sqrt(u)) / (2 * s)));
  return {
    pos: {
      x: n.x + a.x * d,
      z: n.z + a.z * d
    },
    agotado: !0
  }
}

function i(e, n, r) {
  let i = t(e, n);
  return i < 1e-6 ? r : {
    x: (n.x - e.x) / i,
    z: (n.z - e.z) / i
  }
}

function a(t, n, r, i, a) {
  if (!(r >= 0) || ![t.x, t.z, n.x, n.z, a.x, a.z].every(Number.isFinite)) return !1;
  let o = a.x - t.x,
    s = a.z - t.z,
    c = o * n.x + s * n.z,
    l = o * -n.z + s * n.x,
    u = Math.max(0, Math.min(r, c));
  return e.hypot(c - u, l) <= i(u)
}
export {
  r as i, i as n, a as r, n as t
};