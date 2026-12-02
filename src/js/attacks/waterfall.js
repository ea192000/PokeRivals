import {
  f as e
} from "/js/game/textures.js";
import {
  n as t
} from "/js/effects/landing.js";
import {
  n,
  t as r
} from "/js/rules/night-shade-rule.js";
import {
  n as i,
  t as a
} from "/js/effects/waterfall-shared.js";
var o = {
  ...n,
  cast: (e, t, n, a) => r(e, t, n, a, t => e.fx.add(new i(e, t))),
  indicator: t(`picado`, 38, t => e(t) || a.alcance)
};
export {
  o as
  default
};
