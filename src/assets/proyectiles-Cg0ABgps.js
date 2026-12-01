import { Oa as e } from "./regiones-Cx0SmwiM.js";

function t(e) {
  let t = e.proyectiles ?? e.fx?.projectiles;
  if (!t) throw Error("contexto sin registro de proyectiles (ni `proyectiles` ni `fx`)");
  return t
}

function n(e, t, n) {
  let r = t.x - e.x,
    i = t.z - e.z,
    a = r * r + i * i;
  return a === 0 ? 0 : Math.max(0, Math.min(1, ((n.x - e.x) * r + (n.z - e.z) * i) / a))
}

function r(t, n, r, i, a, o) {
  let s = e.atan2(r.y - t.y, r.x - t.x),
    c = e.atan2(n.y, n.x),
    l = e.atan2(e.sin(s - c), e.cos(s - c)),
    u = a * o,
    d = c + Math.max(-u, Math.min(u, l));
  return {
    x: e.cos(d) * i,
    y: e.sin(d) * i
  }
}
export {
  t as n, r, n as t
};