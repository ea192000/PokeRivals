import {
  $a as e,
  Vi as t,
  ja as n,
  uo as r
} from "/js/rules/regions.js";
import {
  Q as i,
  St as a,
  Tt as o,
  bt as s,
  xt as c
} from "/js/game/curves.js";
import {
  f as l,
  m as u
} from "/js/game/textures.js";
import {
  o as d
} from "/js/game/indicator-shapes.js";
import {
  O as f,
  p
} from "/js/rules/rules.js";
import {
  n as m
} from "/js/effects/flamethrower-shared.js";
import {
  g as h
} from "/js/effects/fire-blast-shared.js";
var g = class {
  ctx;
  regla;
  caster;
  host;
  radio;
  alcance;
  time = 0;
  e = 0;
  mouthOffset = {
    x: 0,
    z: 0
  };
  alturaBoca = 16;
  constructor(e, t) {
    this.ctx = e, this.regla = t, this.caster = t.caster, this.radio = t.radio, this.alcance = t.alcance, this.host = this.caster.container.parent ?? e.fx.world, this.locateMouth()
  }
  get dir() {
    return this.regla.dir
  }
  get origin() {
    return this.regla.origen
  }
  get pos() {
    return this.regla.pos
  }
  get target() {
    return this.regla.target
  }
  get affected() {
    return this.regla.affected
  }
  destroy() {}
  update(e) {
    this.time += e;
    let t = this.regla;
    if (t.fase === `windup`) return this.locateMouth(), this.onWindup(e, Math.min(1, t.t / s[t.movimiento])), !1;
    if (t.fase === `flight`) {
      let t = Math.hypot(this.pos.x - this.origin.x, this.pos.z - this.origin.z);
      return this.onFlight(e, this.screenOf(this.pos, t), t), !1
    }
    return t.fin === `ahogo` || (this.e += e, t.fin === `golpe` ? this.onImpact(e, this.e) : this.onFizzle(e, this.e))
  }
  cruiseHeight() {
    return 16
  }
  mouthScreen() {
    return this.screenOf(this.caster.pos, 0)
  }
  screenOf(e, t) {
    let r = this.ctx.fx.camX,
      i = Math.min(1, Math.max(0, t / Math.max(1, this.alcance * .35))),
      a = {
        x: e.x + this.mouthOffset.x * (1 - i),
        z: e.z + this.mouthOffset.z * (1 - i)
      },
      o = n(a.x, a.z, r),
      s = n(a.x + this.dir.x, a.z + this.dir.z, r),
      c = this.alturaBoca + (this.cruiseHeight() - this.alturaBoca) * i,
      l = Math.hypot(s.sx - o.sx, s.sy - o.sy) || 1,
      u = n(e.x, e.z, r);
    return {
      x: o.sx,
      y: o.sy - c * o.scale,
      floorY: u.sy,
      scale: o.scale,
      dx: (s.sx - o.sx) / l,
      dy: (s.sy - o.sy) / l,
      acorte: l / o.scale
    }
  }
  zOf(e) {
    return -e.z + .002
  }
  locateMouth() {
    let e = m(this.caster, this.dir, this.ctx.fx.camX);
    this.mouthOffset = {
      x: e.boca.x - this.caster.x,
      z: e.boca.z - this.caster.z
    }, this.alturaBoca = e.altura
  }
};

function _(n, s) {
  let m = p(s);
  return {
    cast: (e, t, r, i) => m(e, t, r, i, t => e.fx.add(new n(e, t))),
    indicator: {
      draw(t, n) {
        let r = f(n, n.facing);
        t.arrow(n.caster.pos, r, h(n.caster.pos, r, l(n.move), e(n.ctx)), d(n.move.radio ?? 16))
      },
      wouldHit(n) {
        let s = n.move.id;
        if (!o(s)) return !1;
        let d = f(n, n.toCursor),
          p = h(n.caster.pos, d, l(n.move), e(n.ctx));
        return i(n.ctx, n.caster).some(e => !e.isInvulnerable && a(s, e.estado) && c(s, e.tipos, e.estado) && u(n.caster.pos, d, p, () => (n.move.radio ?? 16) + r.bodyRadius + t(e), e.pos))
      }
    }
  }
}
export {
  g as n, _ as t
};
