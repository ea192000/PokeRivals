import {
  cn as e
} from "regiones-Cx0SmwiM.js";
import {
  Q as t,
  gt as n
} from "curvas-BnplgdOw.js";
import {
  f as r
} from "textures-wxjVGPkd.js";
import {
  l as i
} from "reglas-BWspsJum.js";
import {
  n as a,
  r as o,
  t as s
} from "nubeDePolvoRegla-Pox9JLMc.js";
import {
  t as c
} from "landing-BpaePkTJ.js";
import {
  t as l
} from "powderCloud-lyASt8gK.js";
import {
  t as u
} from "stunSpore-CqVnIudX.js";
var d = {
    name: `poison-powder`,
    palette: {
      deep: 4002904,
      body: 10898912,
      light: 15389183,
      glint: 16180991
    },
    specks: [11816447, 9387985, 14716159, 13782527, 15782143],
    fx: u
  },
  f = class extends l {
    constructor(e, t) {
      super(e, t, d)
    }
  };

function p(e, t, a, o, c) {
  let l = new s(e, t, a, i(e, t, o, r(a)), `poison-powder`);
  return c?.(l), n(e).add(l), !0
}
var m = {
  ...e,
  cast: (e, t, n, r) => p(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= r(e) && !n.isPoisoned && !o(n.tipos)
  },
  cast: (e, t, n, r) => p(e, t, n, r, t => e.fx.add(new f(e, t))),
  indicator: {
    draw: c(40, r),
    wouldHit(e) {
      let n = i(e.ctx, e.caster, e.cursor, r(e.move));
      return t(e.ctx, e.caster).some(t => !t.isInvulnerable && !t.isPoisoned && a(n, e.move.radio ?? 40, t.pos, t.estado, t.tipos))
    }
  }
};
export {
  m as
  default
};
