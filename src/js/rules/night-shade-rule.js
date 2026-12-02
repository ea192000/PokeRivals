import {
  Zo as e
} from "/js/rules/regions.js";
import {
  gt as t
} from "/js/game/curves.js";
import {
  f as n
} from "/js/game/textures.js";
import {
  f as r,
  u as i
} from "/js/game/index.js";
import {
  l as a
} from "/js/rules/rules.js";

function o(e, n, o, s, c) {
  let l = new i(e, n, o, a(e, n, s, o.alcance ?? r.alcance));
  return c?.(l), t(e).add(l), !0
}
var s = {
  ...e,
  cast: (e, t, n, r) => o(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= n(e) * .85
  }
};
export {
  s as n, o as t
};
