import {
  Jr as e,
  Vi as t,
  qr as n,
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
    ...n,
    cast: (e, t, n, r) => o(e, t, n, r),
    bot: {
      wants: (n, {
        d: a,
        player: o
      }) => a <= i(n) + r.bodyRadius * e.choque * .8 + t(o),
      lead: (t, n) => a(e.aviso, t.velocidad ?? e.velocidad, n)
    }
  },
  u = s(l, c);
export {
  u as
  default
};
