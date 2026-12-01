var e = {
    carga: .87,
    giroMax: 2.2,
    sostiene: .6,
    cierra: .18,
    anchoFinal: .3,
    empuje: 44,
    aturde: .4,
    recarga: 1.5
  },
  t = e.carga + e.sostiene;

function n(n) {
  return Number.isFinite(n) ? Math.min(t, Math.max(e.carga, n)) : t
}

function r(r, i = t) {
  if (Number.isNaN(r)) return `recarga`;
  let a = n(i);
  return r < e.carga ? `carga` : r < a ? `rayo` : r < a + e.recarga ? `recarga` : `listo`
}

function i(r, i = t) {
  if (Number.isNaN(r)) return 0;
  let a = n(i);
  return Math.min(1, Math.max(0, (r - a) / e.recarga))
}

function a(t) {
  if (!(t >= 0) || t >= e.sostiene) return 0;
  let n = e.sostiene - e.cierra;
  if (t <= n) return 1;
  let r = (t - n) / e.cierra;
  return 1 - (1 - e.anchoFinal) * r
}
export {
  i,
  a as n,
  r,
  e as t
};