import { t as e } from "/js/effects/hyper-beam-shared.js";
var t = {
  carga: .82,
  giroMax: e.giroMax,
  recarga: e.recarga
};

function n(e, n) {
  return !(n >= 0) || !Number.isFinite(e) ? 0 : Math.min(1, Math.max(0, (e - n) / t.recarga))
}

function r(e, n) {
  return !(n >= 0) || !Number.isFinite(e) ? !1 : e - n >= t.recarga
}
export {
  n,
  r,
  t
};