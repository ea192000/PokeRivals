import { azarConSemilla as r } from "/js/arenas/common/pixels.js";
import { prSubidaBot as e, prAlgoSube as t } from "/js/rules/rules.js";
import { prCharge as n } from "/js/rules/regions.js";

import { gt as i } from "/js/game/curves.js";
import { t as a } from "/js/game/textures.js";
import { prCargar as o, prCargaDe as s } from "/js/game/curves.js";
import { u as c } from "/js/game/indicator-shapes.js";
import { prSubida as l } from "/js/rules/rules.js";
import { t as u } from "/js/game/visual-random.js";
import "/js/game/lightning-path.js";
import { n as d } from "/js/game/electric-arcs.js";
import { r as f, t as p } from "/js/effects/boost-text.js";
import { c as m, i as h, n as g, o as _, r as v } from "/js/effects/electric-kit.js";
var y = 8,
  b = 7,
  x = .05,
  S = {
    rayos: 5,
    desde: 2.6
  },
  C = class extends p {
    pool;
    rng = r(Math.floor(Math.random() * 1e6));
    tramos = [];
    parpadeo = 0;
    base = 0;
    previa;
    conAura = !1;
    constructor(e, t, n, r) {
      super(e, t, n, r), this.previa = s(t), this.pool = new d(t.container.parent ?? e.fx.world, y), t.flashTint(g.flash, r.baile.aviso)
    }
    draw(e) {
      this.pool.begin(this.base), this.prenderAura(), !(this.applied || this.aborted || !this.caster.isAlive) && (this.parpadeo += e, (this.parpadeo >= x || this.tramos.length === 0) && (this.parpadeo = 0, this.base += S.rayos, this.tramos = this.convergentes()), this.pool.setZ(this.caster.container.zIndex + .002), h(this.pool, this.tramos, b * this.caster.depthScale, .5 + .5 * this.windup, Math.min(1, .4 + this.windup)))
    }
    convergentes() {
      let e = v(this.caster),
        t = [],
        n = 1 - this.windup * .45;
      for (let r = 0; r < S.rayos; r++) {
        let r = this.rng() * Math.PI * 2,
          i = S.desde * n;
        t.push({
          a: {
            x: e.x + Math.cos(r) * e.hw * i,
            y: e.y + Math.sin(r) * e.hh * i * .8
          },
          b: {
            x: e.x + Math.cos(r) * e.hw * .25,
            y: e.y + Math.sin(r) * e.hh * .25
          }
        })
      }
      return t
    }
    onApply() {
      let e = this.caster,
        t = v(e),
        n = e.depthScale;
      _(this.ctx, t.x, t.y, t.hw, n, 14, .9), this.ctx.fx.particles.spawn({
        texture: a().glow,
        x: t.x,
        y: t.y,
        life: .1,
        scaleFrom: .3 * n,
        scaleTo: .5 * n,
        alphaFrom: .75,
        alphaTo: 0,
        tint: g.flash,
        blend: `add`,
        depthScale: n
      }), this.ctx.fx.shake(1.4, .06)
    }
    prenderAura() {
      if (this.conAura || !this.applied) return;
      let e = s(this.caster);
      e && e !== this.previa && (this.conAura = !0, this.ctx.fx.add(new w(this.ctx, this.caster, e)))
    }
    onAbort() {
      this.pool.begin(0)
    }
    isQuiet() {
      return this.aborted || this.applied && this.sinceApply >= .2 && (this.conAura || !this.caster.isAlive)
    }
    dispose() {
      this.pool.destroy()
    }
  },
  w = class {
    ctx;
    caster;
    pendiente;
    pool;
    rng = r(Math.floor(Math.random() * 1e6));
    tramos = [];
    parpadeo = 0;
    base = 0;
    t = 0;
    chispa = 0;
    constructor(e, t, n) {
      this.ctx = e, this.caster = t, this.pendiente = n, this.pool = new d(t.container.parent ?? e.fx.world, 4)
    }
    update(e) {
      this.t += e;
      let t = this.caster;
      if (this.pendiente.fin || t.isRetired) return this.pool.begin(0), t.isRetired || this.terminar(this.pendiente.fin === `gastada`), !0;
      this.parpadeo += e, (this.parpadeo >= x * 1.6 || this.tramos.length === 0) && (this.parpadeo = 0, this.base += 2, this.tramos = m(this.rng, v(t), 3, 1.18)), this.pool.begin(this.base), this.pool.setZ(t.container.zIndex + .002);
      let n = .62 + .25 * Math.sin(this.t * 9);
      if (h(this.pool, this.tramos, b * t.depthScale, n), this.chispa += e * 10, this.chispa >= 1) {
        this.chispa = 0;
        let e = v(t);
        _(this.ctx, e.x + u(-e.hw, e.hw) * .6, e.y + u(-e.hh, e.hh) * .6, 4, t.depthScale, 1, .4)
      }
      return !1
    }
    terminar(e) {
      let t = v(this.caster),
        n = this.caster.depthScale;
      _(this.ctx, t.x, t.y, t.hw, n, e ? 12 : 5, e ? 1.2 : .4), e && this.ctx.fx.particles.spawn({
        texture: a().glow,
        x: t.x,
        y: t.y,
        life: .12,
        scaleFrom: .8 * n,
        scaleTo: .3 * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: g.flash,
        blend: `add`,
        depthScale: n
      })
    }
    destroy() {
      this.pool.destroy()
    }
  },
  T = class extends l {
    ctxCarga;
    cargo = !1;
    constructor(e, t, n) {
      super(e, t, n), this.ctxCarga = e
    }
    update(e) {
      let t = super.update(e);
      return this.applied && !this.cargo && this.caster.isAlive && !this.caster.isRetired && (this.cargo = !0, o(this.ctxCarga, this.caster)), t
    }
  };

function E(e, n) {
  return !s(e) || t(t => e.stageOf(t), n.subir ?? [])
}

function D(e, t, n, r, a) {
  if (!E(t, n)) return a?.enElTope(), !1;
  let o = new T(e, t, n);
  return a?.ver(o), i(e).add(o), !0
}
var O = {
  ...n,
  cast: (e, t, n, r) => D(e, t, n, r),
  bot: {
    wants: (t, {
      d: n,
      self: r
    }) => n >= e.distanciaMinima && !s(r) && r.moves.some(e => e.tipo === `electric` && e.poder > 0)
  },
  cast: (e, t, n, r) => D(e, t, n, r, {
    ver: r => e.fx.add(new C(e, t, n, r)),
    enElTope: () => f(e, t)
  }),
  indicator: c(1.5, e => E(e.caster, e.move))
};
export {
  O as
  default
};