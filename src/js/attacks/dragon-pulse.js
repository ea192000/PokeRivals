import {
  hr as e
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
  s as a
} from "/js/effects/beam-profiles.js";
import {
  t as o
} from "/js/effects/dragon-pulse-shared.js";

function s(e, n, r, o, s) {
  let c = new i(e, n, r, o, a);
  return s?.(c), t(e).add(c), !0
}
var c = {
  ...e,
  cast: (e, t, n, r) => s(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= n(e) * .85
  },
  cast: (e, t, n, r) => s(e, t, n, r, t => e.fx.add(new o(e, t))),
  indicator: r(10)
};
export {
  c as
  default
};
