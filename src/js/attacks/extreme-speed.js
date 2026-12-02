import {
  Kr as e,
  Vi as t,
  Yr as n,
  uo as r
} from "/js/rules/regions.js";
import {
  f as i
} from "/js/game/textures.js";
import {
  r as a,
  u as o
} from "/js/rules/rules.js";
import {
  t as s
} from "/js/effects/loading.js";
import {
  t as c
} from "/js/effects/speed-dash.js";
var l = {
    ...e,
    cast: (e, t, n, r) => o(e, t, n, r),
    bot: {
      wants: (e, {
        d: a,
        player: o
      }) => a <= i(e) + r.bodyRadius * n.choque * .8 + t(o),
      lead: (e, t) => a(n.aviso, e.velocidad ?? n.velocidad, t)
    }
  },
  u = s(l, c);
export {
  u as
  default
};
