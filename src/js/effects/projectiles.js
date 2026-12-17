import "/js/rules/regions.js";

function t(e) {
  let t = e.proyectiles ?? e.fx?.projectiles;
  if (!t) throw Error(window.PR_CONSOLA.texto(`sinRegistroProyectiles`));
  return t
}

function n(e, t, n) {
  let r = t.x - e.x,
    i = t.z - e.z,
    a = r * r + i * i;
  return a === 0 ? 0 : Math.max(0, Math.min(1, ((n.x - e.x) * r + (n.z - e.z) * i) / a))
}

export {
  t as n, n as t
};