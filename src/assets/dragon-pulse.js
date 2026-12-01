import {
  hr as e
} from "regiones.js";
import {
  gt as t
} from "curvas.js";
import {
  f as n
} from "textures-2.js";
import {
  i as r
} from "indicatorShapes-2.js";
import {
  t as i
} from "hazRegla.js";
import {
  s as a
} from "hazPerfiles.js";
import {
  t as o
} from "dragonPulse.js";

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
