import {
  u as e
} from "/js/rules/rules.js";
import {
  t
} from "/js/effects/charge-lane.js";

function n(t) {
  return (n, r, i, a) => e(n, r, i, a, e => n.fx.add(new t(n, e)))
}

function r(e, r) {
  return {
    ...e,
    cast: n(r),
    indicator: t
  }
}
export {
  r as t
};
