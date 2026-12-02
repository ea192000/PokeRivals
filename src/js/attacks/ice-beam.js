import {
  Jo as e,
  Oi as t,
  ja as n,
  uo as r
} from "/js/rules/regions.js";
import {
  a as i,
  c as a,
  gt as o,
  l as s,
  t as c
} from "/js/game/curves.js";
import {
  l
} from "/js/engine/filter.js";
import {
  f as u,
  t as d
} from "/js/game/textures.js";
import {
  i as f
} from "/js/game/indicator-shapes.js";
import {
  n as p
} from "/js/game/visual-random.js";
import {
  n as m
} from "/js/game/ice-shards.js";
import {
  i as h
} from "/js/effects/ice-beam-shader.js";
import {
  a as g,
  i as _,
  n as v,
  r as y,
  t as b
} from "/js/effects/beam-shared.js";
import {
  t as x
} from "/js/rules/beam-rule.js";
import {
  d as S
} from "/js/effects/beam-profiles.js";
import {
  n as C,
  r as w,
  t as T
} from "/js/effects/frost-trail.js";
import {
  n as E,
  t as D
} from "/js/effects/ice-crystals.js";
var O = {
    glints: [16777215, 14218495, 10477823],
    mist: 14677247,
    flash: 12577535
  },
  k = {
    radioVisual: 4.6,
    alturaFin: 15,
    apagado: .1,
    escarcha: 9,
    mancha: 22,
    brote: .16,
    quiebre: .55,
    radioBrote: 27,
    radioEstrella: 15
  },
  A = .18,
  j = {
    charge: 60,
    beam: 70,
    mist: 14
  },
  M = class {
    ctx;
    regla;
    geo;
    beam = new h;
    frost = new C;
    star = new D(`estrella`);
    bloom = new D(`brote`);
    flareNode = new l;
    flare;
    acc = {
      charge: 0,
      beam: 0,
      mist: 0
    };
    fases;
    phase = `carga`;
    t = 0;
    impact = null;
    offAt = -1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.geo = new b(e, t, k.alturaFin), this.geo.locateMouth(), this.flare = y(d().glow, 10477823), this.flareNode.addChild(this.flare), e.fx.floor.addChild(this.frost.mesh), e.fx.world.addChildAt(this.beam.mesh, 0), e.fx.world.addChild(this.flareNode, this.star.mesh, this.bloom.mesh), this.fases = new v(e, t, {
        ahogo: () => this.fizzle(),
        golpe: () => this.onHit(),
        apaga: e => this.turnOff(e)
      })
    }
    update(e) {
      if (this.fases.ahogada) return !0;
      switch (this.t += e, this.phase) {
        case `carga`:
          return this.updateCharge(e), !1;
        case `rayo`:
          return this.updateBeam(e), !1;
        case `resto`:
          return this.updateRest()
      }
    }
    destroy() {
      this.fases.destroy(), this.beam.destroy(), this.frost.destroy(), this.star.destroy(), this.bloom.destroy(), this.flareNode.destroy({
        children: !0
      })
    }
    updateCharge(e) {
      this.geo.locateMouth();
      let n = s(this.t, 0, t.carga),
        r = this.geo.screenAt(0);
      this.star.draw({
        x: r.x,
        y: r.y,
        radius: k.radioEstrella * r.scale * (.5 + .5 * i(n)),
        grow: E(n),
        shatter: 0,
        spin: this.t * 7,
        alpha: 1
      }), this.drawFlare(r, .25 + .35 * n), this.emitCharge(e, r);
      let a = .35 + .3 * Math.abs(Math.sin(this.t * 22));
      this.frost.draw(this.frostFrame(), 0, a * n, this.regla.largo, 0, this.t), this.fases.soltando && this.release()
    }
    release() {
      this.phase = `rayo`, this.geo.locateMouth();
      let e = this.regla.previsto;
      e && this.geo.aimHeightAt(e), this.ctx.fx.flash(O.flash, .12, .1), this.ctx.fx.shake(1.5, .12)
    }
    updateBeam(e) {
      let n = t.sostiene - this.regla.ts,
        r = c(1 - n / k.apagado);
      this.beam.draw(this.geo.beamFrame(k.radioVisual), 0, this.geo.frente, this.t, r);
      let i = this.geo.screenAt(0),
        a = this.geo.screenAt(this.geo.frente);
      this.star.draw({
        x: i.x,
        y: i.y,
        radius: k.radioEstrella * i.scale * 1.15,
        grow: 1,
        shatter: r,
        spin: this.t * 7,
        alpha: 1
      }), this.drawFlare(i, .7 * (1 - r)), this.frost.draw(this.frostFrame(), this.geo.frente, 1 - r, this.geo.frente, 0, this.t), this.drawImpact(), this.emitBeam(e, i, a), this.ctx.fx.shake(1.2, .08)
    }
    onHit() {
      let e = this.regla.toque,
        t = this.regla.resultado;
      e && t && (this.geo.aimHeightAt(e), this.impact = {
        at: e.id.pos,
        altura: _(e.id),
        t: this.regla.t,
        d: e.d
      }, this.ctx.fx.flash(O.flash, .16, .12), this.ctx.fx.shake(t.efectividad > 1 ? 4 : 2.6, .14), this.shatterOn(e.id))
    }
    turnOff(e) {
      this.phase = `resto`, this.offAt = e, this.beam.hide(), this.star.hide(), this.flareNode.visible = !1, !this.impact && this.geo.frente > 0 && this.dissolveTip(this.geo.screenAt(this.geo.frente))
    }
    updateRest() {
      let e = this.t - this.offAt,
        t = .6 * Math.max(0, 1 - e / A);
      return this.frost.draw(this.frostFrame(), this.geo.frente, t, this.geo.frente, w(e), this.t), this.drawImpact(), e >= T
    }
    frostFrame() {
      let e = this.impact;
      return {
        boca: this.geo.boca,
        dir: this.geo.dir,
        largo: this.regla.largo,
        ancho: k.escarcha,
        mancha: e ? k.mancha : 0,
        dMancha: e ? e.d + r.bodyRadius * .6 : 0,
        camX: this.ctx.fx.camX
      }
    }
    drawImpact() {
      let e = this.impact;
      if (!e) return;
      let t = this.t - e.t,
        r = E(t / k.brote),
        i = s(t, k.brote + .12, k.brote + .12 + k.quiebre),
        a = n(e.at.x, e.at.z, this.ctx.fx.camX);
      this.bloom.draw({
        x: a.sx,
        y: a.sy - e.altura * a.scale * .7,
        radius: k.radioBrote * a.scale,
        grow: r,
        shatter: i,
        spin: 0,
        alpha: 1
      })
    }
    drawFlare(e, t) {
      this.flareNode.visible = t > 0, !(t <= 0) && (this.flareNode.position.set(e.x, e.y), this.flare.scale.set(.5 * e.scale * t), this.flare.alpha = .7)
    }
    emitCharge(e, t) {
      let n = d(),
        r = t.scale;
      for (this.acc.charge += e * j.charge; this.acc.charge >= 1;) {
        --this.acc.charge;
        let e = Math.random() * Math.PI * 2,
          i = (20 + Math.random() * 16) * r,
          a = .2 + Math.random() * .08;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: t.x + Math.cos(e) * i,
          y: t.y + Math.sin(e) * i,
          vx: -Math.cos(e) * i / a,
          vy: -Math.sin(e) * i / a,
          life: a,
          scaleFrom: .16 * r,
          scaleTo: .05 * r,
          alphaFrom: .95,
          alphaTo: .3,
          tint: p(O.glints),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.3,
          depthScale: r
        })
      }
      this.emitMist(e, t, 1)
    }
    emitBeam(e, t, n) {
      let r = d();
      for (this.acc.beam += e * j.beam; this.acc.beam >= 1;) {
        --this.acc.beam;
        let e = Math.random(),
          i = a(t.x, n.x, e),
          o = a(t.y, n.y, e),
          s = a(t.scale, n.scale, e),
          c = (Math.random() - .5) * 2 * k.radioVisual * 1.6 * s,
          l = Math.hypot(n.x - t.x, n.y - t.y) || 1,
          u = -(n.y - t.y) / l,
          d = (n.x - t.x) / l;
        this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: i + u * c,
          y: o + d * c,
          vx: u * c * 2,
          vy: d * c * 2 + 20 * s,
          drag: 3,
          life: .22 + Math.random() * .2,
          scaleFrom: (.12 + Math.random() * .1) * s,
          scaleTo: .02 * s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: p(O.glints),
          blend: `add`,
          rotation: Math.random() * 6.28,
          depthScale: s
        })
      }
      this.emitMist(e, t, .6)
    }
    emitMist(e, t, n) {
      let r = d(),
        i = t.scale;
      for (this.acc.mist += e * j.mist * n; this.acc.mist >= 1;) --this.acc.mist, this.ctx.fx.smoke.spawn({
        texture: r.puff,
        x: t.x + (Math.random() - .5) * 10 * i,
        y: t.y + 2 * i,
        vx: (Math.random() - .5) * 20 * i,
        vy: (8 + Math.random() * 14) * i,
        gravity: 30 * i,
        drag: 1.4,
        life: .7 + Math.random() * .4,
        scaleFrom: .12 * i,
        scaleTo: .42 * i,
        alphaFrom: .32,
        alphaTo: 0,
        tint: O.mist,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 1.2,
        depthScale: i
      })
    }
    shatterOn(e) {
      let t = m(),
        n = d(),
        r = e.depthScale,
        i = e.bodyScreenPoint,
        a = this.geo.screenAt(Math.max(0, this.geo.frente - 30)),
        o = this.geo.screenAt(this.geo.frente),
        s = o.x - a.x,
        c = o.y - a.y,
        l = Math.hypot(s, c) || 1;
      this.ctx.fx.particles.burst(14, () => {
        let e = Math.atan2(-c / l, -s / l) * .35 + -Math.PI / 2 * .65 + (Math.random() - .5) * 2.6,
          n = (110 + Math.random() * 170) * r,
          a = (.14 + Math.random() * .16) * r;
        return {
          texture: t,
          x: i.x + (Math.random() - .5) * 10 * r,
          y: i.y + (Math.random() - .5) * 10 * r,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n,
          gravity: 520 * r,
          drag: .8,
          life: .45 + Math.random() * .3,
          scaleFrom: a,
          scaleTo: a * .7,
          alphaFrom: 1,
          alphaTo: .2,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 16,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(10, () => {
        let e = Math.random() * Math.PI * 2,
          t = (60 + Math.random() * 120) * r;
        return {
          texture: n.spark,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 4,
          life: .3 + Math.random() * .15,
          scaleFrom: .2 * r,
          scaleTo: .03 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: p(O.glints),
          blend: `add`,
          rotation: Math.random() * 6.28,
          depthScale: r
        }
      }), this.ctx.fx.smoke.burst(4, () => ({
        texture: n.puff,
        x: i.x + (Math.random() - .5) * 16 * r,
        y: i.y,
        vx: (Math.random() - .5) * 40 * r,
        vy: (Math.random() - .2) * 20 * r,
        gravity: 20 * r,
        drag: 1.2,
        life: .8 + Math.random() * .3,
        scaleFrom: .25 * r,
        scaleTo: .6 * r,
        alphaFrom: .35,
        alphaTo: 0,
        tint: O.mist,
        rotation: Math.random() * 6.28,
        depthScale: r
      }))
    }
    dissolveTip(e) {
      let t = m(),
        n = e.scale;
      this.ctx.fx.particles.burst(7, () => {
        let r = -Math.PI / 2 + (Math.random() - .5) * 2.4,
          i = (50 + Math.random() * 80) * n,
          a = (.08 + Math.random() * .08) * n;
        return {
          texture: t,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          gravity: 420 * n,
          drag: 1,
          life: .35 + Math.random() * .2,
          scaleFrom: a,
          scaleTo: a * .6,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 12,
          depthScale: n
        }
      })
    }
    fizzle() {
      g(this.ctx, this.geo.screenAt(0), O.glints)
    }
  };

function N(e, t, n, r, i) {
  let a = new x(e, t, n, r, S);
  return i?.(a), o(e).add(a), !0
}
var P = {
  ...e,
  cast: (e, t, n, r) => N(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= u(e) * .9
  },
  cast: (e, t, n, r) => N(e, t, n, r, t => e.fx.add(new M(e, t))),
  indicator: f(8)
};
export {
  P as
  default
};
