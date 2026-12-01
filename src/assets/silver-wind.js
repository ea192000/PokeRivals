import {
  ft as e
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
  m as a
} from "hazPerfiles.js";
import {
  n as o,
  r as s
} from "vientoTanda6.js";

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
  cast: (e, t, n, r) => c(e, t, n, r, t => e.fx.add(new s(e, t, o))),
  indicator: r(13)
};
export {
  l as
  default
};
