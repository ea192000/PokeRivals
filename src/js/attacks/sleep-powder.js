import {
  cr as e
} from "/js/rules/regions.js";
import {
  Q as t,
  gt as n
} from "/js/game/curves.js";
import {
  f as r
} from "/js/game/textures.js";
import {
  l as i
} from "/js/rules/rules.js";
import {
  c as a,
  l as o,
  t as s
} from "/js/rules/dust-cloud-rule.js";
import {
  t as c
} from "/js/effects/landing.js";
import {
  t as l
} from "/js/effects/powder-cloud.js";
var u = {
    name: `sleep-powder`,
    palette: {
      deep: 5921976,
      body: 10396658,
      light: 15659263,
      glint: 12910556
    },
    specks: [13225727, 11859408, 15264511, 10396658],
    fx: {
      alto: 46,
      density: 1,
      growFrom: .35,
      stream: 150,
      spores: 48
    }
  },
  d = class extends l {
    constructor(e, t) {
      super(e, t, u)
    }
  };

function f(e, t, a, o, c) {
  let l = new s(e, t, a, i(e, t, o, r(a)), `sleep-powder`);
  return c?.(l), n(e).add(l), !0
}
var p = {
  ...e,
  cast: (e, t, n, r) => f(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= r(e) && !n.isAsleep && !o(n.tipos)
  },
  cast: (e, t, n, r) => f(e, t, n, r, t => e.fx.add(new d(e, t))),
  indicator: {
    draw: c(40, r),
    wouldHit(e) {
      let n = i(e.ctx, e.caster, e.cursor, r(e.move));
      return t(e.ctx, e.caster).some(t => !t.isInvulnerable && !t.isAsleep && a(n, e.move.radio ?? 40, t.pos, t.estado, t.tipos))
    }
  }
};
export {
  p as
  default
};
