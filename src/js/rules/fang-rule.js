import {
  pn as e
} from "/js/rules/regions.js";
import {
  gt as t
} from "/js/game/curves.js";
import {
  f as n
} from "/js/game/textures.js";
import {
  r,
  t as i
} from "/js/rules/bite-rule.js";

function a(e, n, r, a, o) {
  let s = new i(e, n, r, a);
  return o?.(s), t(e).add(s), !0
}
var o = {
  ...e,
  cast: (e, t, n, r) => a(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= r(n(e)) + (e.radio ?? 18)
  }
};
export {
  o as n, a as t
};
