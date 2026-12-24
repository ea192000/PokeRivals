import { Co as e } from "/js/rules/regions.js";
import { ja as t, _o as n } from "/js/rules/regions.js";
import { c as r, gt as i, l as a, o, t as s } from "/js/game/curves.js";
import { l as c, s as l } from "/js/engine/filter.js";
import { t as u } from "/js/game/textures.js";
import { t as d } from "/js/effects/range.js";
import { i as f } from "/js/game/indicator-shapes.js";
import { n as p } from "/js/game/visual-random.js";
import { i as m, n as h, o as g, r as _, s as v, t as y } from "/js/effects/beam-shared.js";
import { t as b } from "/js/rules/beam-rule.js";
import { i as x } from "/js/effects/beam-profiles.js";
import { i as S, t as C } from "/js/effects/hyper-beam-shared.js";
import { t as w } from "/js/effects/vignette.js";
import { coverCanvas } from "/js/game/visual-margin.js";
import { t as T } from "/js/effects/recharge.js";
import { t as E } from "/js/effects/visual-clock.js";
import { a as D, c as O, i as k, l as A, n as j, o as M, r as N, t as P } from "/js/effects/hyper-beam-shader.js";
var F = {
    light: [16777215, 16774358, 16769162],
    embers: [16773570, 16765806, 16757575],
    dust: [14273456, 13351316, 12562060],
    glow: 16765806,
    hot: 16773836,
    shade: 788741
  },
  I = {
    streaks: 150,
    dust: 70,
    sparks: 110,
    motes: 40,
    kick: 40
  },
  L = {
    parada: .08,
    destello: .3
  },
  R = {
    enfria: .55,
    quieto: 1.1,
    borra: 1.4
  },
  z = class {
    ctx;
    regla;
    caster;
    geo;
    beam = new N;
    mouthOrb = new P;
    blast = new P;
    scorch = new k;
    node = new c;
    mouthGlow;
    headGlow;
    aura;
    shock;
    floorWave;
    vignette;
    recharge;
    acc = {
      streaks: 0,
      dust: 0,
      sparks: 0,
      motes: 0,
      kick: 0
    };
    fases;
    phase = `carga`;
    anim = 0;
    parada = 0;
    reach = 0;
    releasedAt = -1;
    apagadoEn = -1;
    reloj = new E;
    impact = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.geo = new y(e, t, 16);
      let r = u();
      this.mouthGlow = _(r.glow, F.glow), this.headGlow = _(r.glow, F.hot), this.shock = _(r.glow, F.hot), this.aura = _(r.glow, F.glow), this.floorWave = _(r.ring, F.glow), this.vignette = new l(w()), this.vignette.tint = F.shade, coverCanvas(this.vignette, n), this.vignette.alpha = 0;
      for (let e of [this.mouthGlow, this.headGlow, this.shock, this.aura, this.floorWave]) e.visible = !1;
      this.node.addChild(this.beam.mesh, this.blast.mesh, this.mouthGlow, this.mouthOrb.mesh, this.headGlow, this.shock), e.fx.world.addChildAt(this.node, 0), e.fx.floor.addChild(this.scorch.mesh, this.floorWave), e.fx.behind.addChild(this.aura), e.fx.overlay.addChildAt(this.vignette, 0), this.recharge = new T(e, this.caster), this.geo.locateMouth(), this.fases = new h(e, t, {
        ahogo: () => this.fizzle(),
        golpe: () => this.onHit(),
        apaga: e => this.turnOff(e),
        listo: () => this.endRecharge()
      })
    }
    update(e) {
      if (this.reloj.avanzar(this.regla, e), this.fases.ahogada) return !0;
      switch (this.parada = Math.max(0, this.parada - e), this.parada <= 0 && (this.anim += e), this.impact && this.parada <= 0 && (this.impact.e += e), this.phase) {
        case `carga`:
          return this.updateCharge(e), !1;
        case `rayo`:
          return this.updateBeam(e), !1;
        case `recarga`:
          return this.updateRecharge(e), !1;
        case `resto`:
          return this.updateRest()
      }
    }
    destroy() {
      this.fases.destroy(), this.recharge.destroy(), this.ctx.fx.heat.set(this, null), this.node.removeChild(this.beam.mesh, this.blast.mesh, this.mouthOrb.mesh), this.beam.destroy(), this.blast.destroy(), this.mouthOrb.destroy(), this.scorch.destroy(), this.node.destroy({
        children: !0
      }), this.floorWave.destroy(), this.aura.destroy(), this.vignette.destroy()
    }
    updateCharge(e) {
      this.geo.locateMouth();
      let t = a(this.reloj.t, 0, C.carga),
        n = this.geo.screenAt(0),
        r = .9 + .1 * Math.sin(this.anim * 47) * Math.sin(this.anim * 31),
        i = A(t) * n.scale * r;
      this.mouthOrb.draw({
        x: n.x,
        y: n.y,
        radius: i * 1.5,
        time: this.anim,
        spin: 3 + 5 * t,
        flow: 5 + 4 * t,
        erode: 0,
        bright: .55 + .45 * t,
        ring: 1 - this.anim * 2.6 % 1,
        rays: .5 + .7 * t
      }), this.place(this.mouthGlow, n.x, n.y, i * (2.2 + 1.3 * t), (.2 + .35 * t) * r), this.drawAura(t * .55), this.vignette.alpha = O(this.reloj.t, C.carga, 1 / 0), this.scorch.draw(this.floorFrame({
        warn: (.25 + .75 * t) * (.75 + .25 * Math.sin(this.anim * 30)),
        light: .25 * t * t,
        heat: 0,
        fade: 0
      })), this.emitConverge(e, n, t), this.emitDust(e, t), this.ctx.fx.shake(.5 + 2 * t * t, .06), this.fases.soltando && this.release()
    }
    release() {
      this.phase = `rayo`, this.releasedAt = this.anim, this.geo.locateMouth();
      let e = this.regla.previsto;
      e && this.geo.aimHeightAt(e), this.ctx.fx.flash(16773836, .22, .16), this.ctx.fx.shake(6, .22), this.burstRelease()
    }
    updateBeam(e) {
      let t = this.regla.ancho;
      this.reach = Math.max(this.reach, this.geo.frente);
      let n = s((1 - t) / (1 - C.anchoFinal)) * .75,
        r = this.impact ? Math.max(0, 1 - this.impact.e / L.destello) : 0;
      this.beam.draw(this.geo.beamFrame(), 0, this.geo.frente, this.anim, t, n, r);
      let i = this.geo.screenAt(0),
        a = this.geo.screenAt(this.geo.frente),
        o = .92 + .08 * Math.sin(this.anim * 53),
        c = D.orboRayo * i.scale * t * o;
      this.mouthOrb.draw({
        x: i.x,
        y: i.y,
        radius: c * 1.5,
        time: this.anim,
        spin: 7,
        flow: -6,
        erode: 0,
        bright: 1,
        ring: -1,
        rays: .8
      }), this.place(this.mouthGlow, i.x, i.y, c * 2.6, .4 * o);
      let l = this.regla.blanco ? .6 : 1;
      this.place(this.headGlow, a.x, a.y, this.regla.radio * (1 + j * .4) * a.scale * t * l, .5 * o), this.drawShock(), this.drawAura(.35 * t), this.drawBlast(), this.vignette.alpha = O(this.reloj.t, C.carga, 1 / 0), this.scorch.draw(this.floorFrame({
        warn: 0,
        light: t,
        heat: 1,
        fade: 0
      })), this.publishHaze(t), this.emitBeam(e, i, a, t), this.ctx.fx.shake(3.4 * t, .08)
    }
    turnOff(e) {
      this.phase = `recarga`, this.apagadoEn = e, this.beam.hide(), this.mouthOrb.hide(), this.headGlow.visible = !1, this.ctx.fx.heat.set(this, null), this.exhaust()
    }
    updateRecharge(e) {
      this.drawAfter(), this.recharge.update(e, S(this.regla.t, this.regla.apagadoEn))
    }
    endRecharge() {
      this.recharge.end(), this.phase = `resto`
    }
    updateRest() {
      return this.drawAfter()
    }
    drawAfter() {
      let e = this.reloj.t - this.apagadoEn;
      this.vignette.alpha = O(this.reloj.t, C.carga, this.apagadoEn), this.mouthGlow.visible = e < .2, this.mouthGlow.visible && (this.mouthGlow.alpha *= .8), this.drawShock(), this.drawAura(0);
      let t = this.drawBlast(),
        n = Math.exp(-e / R.enfria),
        r = s((e - R.quieto) / R.borra);
      return this.scorch.draw(this.floorFrame({
        warn: 0,
        light: Math.max(0, 1 - e / .15),
        heat: n,
        fade: r * r
      })), t && r >= 1 && this.vignette.alpha <= 0
    }
    onHit() {
      let e = v(this.regla, this.geo);
      if (!e) return;
      let {
        toque: t,
        efectividad: n
      } = e;
      this.impact = {
        at: t.at,
        altura: m(t.id),
        e: 0
      }, this.parada = L.parada, this.ctx.fx.flash(16777215, .32, .18), this.ctx.fx.shake(n > 1 ? 10 : 8, .3), this.burstImpact(t.id)
    }
    floorFrame(e) {
      return {
        boca: this.geo.boca,
        dir: this.geo.dir,
        radio: this.regla.radio,
        largo: this.regla.largo,
        reach: this.reach,
        camX: this.ctx.fx.camX,
        time: this.anim,
        ...e
      }
    }
    floorAt(e, n) {
      let r = t(this.geo.boca.x + this.geo.dir.x * e - this.geo.dir.z * n, this.geo.boca.z + this.geo.dir.z * e + this.geo.dir.x * n, this.ctx.fx.camX);
      return {
        x: r.sx,
        y: r.sy,
        scale: r.scale
      }
    }
    place(e, t, n, r, i) {
      e.visible = r > .5 && i > 0, e.visible && (e.position.set(t, n), e.scale.set(r * 2 / 128), e.alpha = i)
    }
    drawAura(e) {
      let t = this.caster;
      if (e <= 0 || !t.isAlive) {
        this.aura.visible = !1;
        return
      }
      let n = t.bodyScreenPoint,
        r = Math.max(12, t.feetScreenPoint.y - n.y);
      this.place(this.aura, n.x, n.y, r * 2.4, e * (.8 + .2 * Math.sin(this.anim * 21)))
    }
    drawShock() {
      if (this.releasedAt < 0) return;
      let e = this.anim - this.releasedAt,
        t = s(e / .2);
      if (this.shock.visible = t < 1, !this.shock.visible) return;
      let n = this.geo.screenAt(0),
        r = (14 + 46 * o(t)) * n.scale;
      this.shock.position.set(n.x, n.y), this.shock.scale.set(r * 2 / 128, r * 2 * .85 / 128), this.shock.alpha = .55 * (1 - t) * (1 - t)
    }
    drawBlast() {
      let e = this.impact,
        n = e ? M(e.e) : null;
      if (!e || !n) return this.blast.hide(), this.floorWave.visible = !1, !0;
      let r = t(e.at.x, e.at.z, this.ctx.fx.camX),
        i = r.sy - e.altura * r.scale;
      this.blast.draw({
        x: r.sx,
        y: i,
        radius: n.radio * r.scale,
        time: this.anim,
        spin: 2.5,
        flow: -7,
        erode: n.erosion,
        bright: n.brillo,
        ring: .25 + .6 * n.onda,
        rays: .9
      });
      let a = D.explosion * 1.5 * n.onda * r.scale;
      return this.floorWave.visible = a > 1, this.floorWave.position.set(r.sx, r.sy), this.floorWave.scale.set(a * 2 / 55.04, a * 2 * .5 / 55.04), this.floorWave.alpha = .5 * (1 - n.onda) * (1 - n.onda), !1
    }
    publishHaze(e) {
      let t = this.geo.screenAt(0),
        n = this.geo.screenAt(this.geo.frente),
        r = this.node.toGlobal({
          x: t.x,
          y: t.y
        }),
        i = this.node.toGlobal({
          x: n.x,
          y: n.y
        }),
        a = this.node.toGlobal({
          x: t.x + 100,
          y: t.y
        }),
        o = Math.hypot(a.x - r.x, a.y - r.y) / 100 || 1,
        s = this.regla.radio * e * 1.8;
      this.ctx.fx.heat.set(this, {
        ax: r.x,
        ay: r.y,
        bx: i.x,
        by: i.y,
        ra: s * t.scale * o,
        rb: s * n.scale * o,
        strength: .45 * e
      })
    }
    emitConverge(e, t, n) {
      let r = u(),
        i = t.scale;
      for (this.acc.streaks += e * I.streaks * (.3 + .7 * n); this.acc.streaks >= 1;) {
        --this.acc.streaks;
        let e = Math.random() * Math.PI * 2,
          a = (55 + Math.random() * 65) * i,
          o = .2 + Math.random() * .1 - .06 * n;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: t.x + Math.cos(e) * a,
          y: t.y + Math.sin(e) * a * .8,
          vx: -Math.cos(e) * a / o,
          vy: -Math.sin(e) * a * .8 / o,
          life: o,
          scaleFrom: (.2 + .1 * n) * i,
          scaleTo: .05 * i,
          alphaFrom: .3,
          alphaTo: 1,
          tint: p(F.light),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: i
        })
      }
    }
    emitDust(e, n) {
      let r = u(),
        i = this.caster,
        a = t(i.x, i.z, this.ctx.fx.camX);
      for (this.acc.dust += e * I.dust * (.4 + .6 * n); this.acc.dust >= 1;) {
        --this.acc.dust;
        let e = Math.random() * Math.PI * 2,
          n = 55 + Math.random() * 60,
          o = t(i.x + Math.cos(e) * n, i.z + Math.sin(e) * n, this.ctx.fx.camX),
          s = .45 + Math.random() * .2,
          c = (.22 + Math.random() * .18) * o.scale;
        this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: o.sx,
          y: o.sy - 3 * o.scale,
          vx: (a.sx - o.sx) / s * .85,
          vy: (a.sy - o.sy) / s * .85,
          life: s,
          scaleFrom: c,
          scaleTo: c * .35,
          alphaFrom: .05,
          alphaTo: .4,
          tint: p(F.dust),
          rotation: Math.random() * 6.28,
          depthScale: o.scale
        })
      }
    }
    emitBeam(e, t, n, i) {
      let a = u(),
        o = this.regla.radio,
        {
          len: s,
          tx: c,
          ty: l,
          nx: d,
          ny: f
        } = g(t, n);
      for (this.acc.sparks += e * I.sparks; this.acc.sparks >= 1;) {
        --this.acc.sparks;
        let e = Math.random(),
          s = r(t.scale, n.scale, e),
          u = Math.random() < .5 ? -1 : 1,
          m = u * o * i * (.8 + Math.random() * .5) * s,
          h = (90 + Math.random() * 160) * s;
        this.ctx.fx.particles.spawn({
          texture: a.streak,
          x: r(t.x, n.x, e) + d * m,
          y: r(t.y, n.y, e) + f * m,
          vx: d * u * h + c * h * .8,
          vy: f * u * h + l * h * .8,
          drag: 3,
          life: .18 + Math.random() * .16,
          scaleFrom: (.16 + Math.random() * .1) * s,
          scaleTo: .03 * s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: p(F.embers),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: s
        })
      }
      for (this.acc.motes += e * I.motes; this.acc.motes >= 1;) {
        --this.acc.motes;
        let e = Math.random() * .6,
          u = r(t.scale, n.scale, e),
          m = (Math.random() - .5) * 1.6 * o * i * u,
          h = s * (2.5 + Math.random() * 1.5);
        this.ctx.fx.particles.spawn({
          texture: a.spark,
          x: r(t.x, n.x, e) + d * m,
          y: r(t.y, n.y, e) + f * m,
          vx: c * h,
          vy: l * h,
          life: .12 + Math.random() * .08,
          scaleFrom: (.12 + Math.random() * .08) * u,
          scaleTo: .04 * u,
          alphaFrom: 1,
          alphaTo: .2,
          tint: p(F.embers),
          blend: `add`,
          rotation: Math.random() * 6.28,
          depthScale: u
        })
      }
      for (this.acc.kick += e * I.kick * i; this.acc.kick >= 1;) {
        --this.acc.kick;
        let e = Math.random() * this.geo.frente,
          t = Math.random() < .5 ? -1 : 1,
          n = this.floorAt(e, t * o * (.6 + Math.random() * .8)),
          r = this.floorAt(e, t * o * 3),
          i = (.25 + Math.random() * .2) * n.scale;
        this.ctx.fx.smoke.spawn({
          texture: a.puff,
          x: n.x,
          y: n.y,
          vx: (r.x - n.x) * 1.4,
          vy: (r.y - n.y) * 1.4 - 30 * n.scale,
          drag: 1.6,
          life: .55 + Math.random() * .3,
          scaleFrom: i,
          scaleTo: i * 2.2,
          alphaFrom: .38,
          alphaTo: 0,
          tint: p(F.dust),
          rotation: Math.random() * 6.28,
          depthScale: n.scale
        })
      }
    }
    burstRelease() {
      let e = u(),
        n = this.geo.screenAt(0),
        r = n.scale;
      this.ctx.fx.particles.burst(22, () => {
        let t = Math.random() * Math.PI * 2,
          i = (160 + Math.random() * 220) * r;
        return {
          texture: e.streak,
          x: n.x,
          y: n.y,
          vx: Math.cos(t) * i,
          vy: Math.sin(t) * i * .8,
          drag: 4,
          life: .22 + Math.random() * .12,
          scaleFrom: .32 * r,
          scaleTo: .05 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: p(F.light),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: r
        }
      });
      let i = this.caster,
        a = t(i.x, i.z, this.ctx.fx.camX);
      this.ctx.fx.smoke.burst(16, () => {
        let n = Math.random() * Math.PI * 2,
          r = t(i.x + Math.cos(n) * 70, i.z + Math.sin(n) * 70, this.ctx.fx.camX),
          o = (.3 + Math.random() * .2) * a.scale;
        return {
          texture: e.puff,
          x: a.sx,
          y: a.sy - 2,
          vx: (r.sx - a.sx) * 2.2,
          vy: (r.sy - a.sy) * 2.2,
          drag: 2.4,
          life: .6 + Math.random() * .3,
          scaleFrom: o,
          scaleTo: o * 2,
          alphaFrom: .42,
          alphaTo: 0,
          tint: p(F.dust),
          rotation: Math.random() * 6.28,
          depthScale: a.scale
        }
      })
    }
    burstImpact(e) {
      let t = u(),
        n = e.depthScale,
        r = e.bodyScreenPoint;
      this.ctx.fx.particles.burst(30, () => {
        let e = Math.random() * Math.PI * 2,
          i = (140 + Math.random() * 260) * n;
        return {
          texture: t.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i,
          drag: 3.5,
          life: .25 + Math.random() * .2,
          scaleFrom: .4 * n,
          scaleTo: .06 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: p(F.light),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: n
        }
      }), this.ctx.fx.particles.burst(18, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.6,
          i = (120 + Math.random() * 200) * n;
        return {
          texture: t.spark,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i,
          gravity: 380 * n,
          drag: 1,
          life: .45 + Math.random() * .3,
          scaleFrom: .16 * n,
          scaleTo: .03 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: p(F.embers),
          blend: `add`,
          depthScale: n
        }
      });
      let i = e.feetScreenPoint;
      this.ctx.fx.smoke.burst(18, () => {
        let e = Math.random() * Math.PI * 2,
          r = (60 + Math.random() * 90) * n,
          a = (.35 + Math.random() * .25) * n;
        return {
          texture: t.puff,
          x: i.x,
          y: i.y - 4 * n,
          vx: Math.cos(e) * r,
          vy: Math.sin(e) * r * .5 - 20 * n,
          drag: 1.8,
          life: .8 + Math.random() * .4,
          scaleFrom: a,
          scaleTo: a * 2.4,
          alphaFrom: .45,
          alphaTo: 0,
          tint: p(F.dust),
          rotation: Math.random() * 6.28,
          depthScale: n
        }
      })
    }
    exhaust() {
      let e = u(),
        t = this.geo.screenAt(0),
        n = t.scale;
      this.ctx.fx.particles.burst(10, () => {
        let r = (30 + Math.random() * 40) * n,
          i = (.2 + Math.random() * .15) * n;
        return {
          texture: e.puff,
          x: t.x,
          y: t.y,
          vx: this.geo.dir.x * r + (Math.random() - .5) * 20 * n,
          vy: -(20 + Math.random() * 30) * n,
          drag: 1.2,
          life: .6 + Math.random() * .4,
          scaleFrom: i,
          scaleTo: i * 2.5,
          alphaFrom: .5,
          alphaTo: 0,
          tint: 15920352,
          rotation: Math.random() * 6.28,
          depthScale: n
        }
      })
    }
    fizzle() {
      let e = u(),
        t = this.geo.screenAt(0),
        n = t.scale;
      this.ctx.fx.particles.burst(16, () => {
        let r = Math.random() * Math.PI * 2,
          i = (50 + Math.random() * 90) * n;
        return {
          texture: e.spark,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          drag: 3,
          life: .3,
          scaleFrom: .16 * n,
          scaleTo: .02 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: p(F.embers),
          blend: `add`,
          depthScale: n
        }
      })
    }
  };

function B(e, t, n, r, a) {
  let o = new b(e, t, n, r, x);
  return a?.(o), i(e).add(o), !0
}
var V = {
  ...e,
  cast: (e, t, n, r) => B(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= d(e) * .75
  },
  cast: (e, t, n, r) => B(e, t, n, r, t => e.fx.add(new z(e, t))),
  indicator: f(10)
};
export {
  V as
  default
};