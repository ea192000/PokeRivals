import {
  lt as e
} from "/js/rules/regions.js";
import {
  gt as t
} from "/js/game/curves.js";
import {
  f as n
} from "/js/game/textures.js";
import {
  i as r
} from "/js/game/indicator-shapes.js";
import {
  t as i
} from "/js/rules/beam-rule.js";
import {
  n as a
} from "/js/effects/beam-profiles.js";
import {
  n as o,
  t as s
} from "/js/effects/dragon-pulse-shared.js";

function c(e, n, r, o, s) {
  let c = new i(e, n, r, o, a);
  return s?.(c), t(e).add(c), !0
}
var l = {
  ...e,
  cast: (e, t, n, r) => c(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= n(e) * .9
  },
  cast: (e, t, n, r) => c(e, t, n, r, t => e.fx.add(new s(e, t, o, !0))),
  indicator: r(17)
};
export {
  l as
  default
};
