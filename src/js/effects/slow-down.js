import {
  ea as e,
  ma as t
} from "/js/rules/regions.js";
import {
  S as n
} from "/js/game/curves.js";

function r(n) {
  if (!(n > 0) || n >= 1) return 0;
  let r = -1;
  for (let i = -2; i >= -e.max && !(t(i) < n - 1e-9); i--) r = i;
  return r
}

function i(e, t) {
  return t < 0 ? e >= 0 ? t : Math.min(0, t - e) : 0
}

function a(e, t, a, o) {
  let s = r(a);
  return s === 0 ? 0 : n(e, t, `velocidad`, i(t.stageOf(`velocidad`), s), o)
}
export {
  a as n, r as t
};
