import {
  hr as e
} from "regiones-Cx0SmwiM.js";
import {
  gt as t
} from "curvas-BnplgdOw.js";
import {
  f as n
} from "textures-wxjVGPkd.js";
import {
  i as r
} from "indicatorShapes-fElu6Hcj.js";
import {
  t as i
} from "hazRegla-I_oPFP5E.js";
import {
  s as a
} from "hazPerfiles-B6w3NWrv.js";
import {
  t as o
} from "dragonPulse-BNAZo8m6.js";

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
