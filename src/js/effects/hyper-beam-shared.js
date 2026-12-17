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


function i(r, i = t) {
  if (Number.isNaN(r)) return 0;
  let a = n(i);
  return Math.min(1, Math.max(0, (r - a) / e.recarga))
}

export {
  i,
  e as t
};