import {
  Et as e
} from "/js/rules/regions.js";
import {
  Ft as t
} from "/js/rules/rules.js";
import {
  c as n,
  d as r,
  i,
  l as a
} from "/js/effects/basics.js";
var o = (e, n, r, i, o) => (t(e, n), a(e, n, r, i, o)),
  s = {
    ...e,
    ...n,
    cast: (e, t, n, r) => o(e, t, n, r),
    ...i,
    cast: (e, t, n, i) => o(e, t, n, i, t => e.fx.add(new r(e, t)))
  };
export {
  s as
  default
};
