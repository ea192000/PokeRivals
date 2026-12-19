import {
  ja as e
} from "/js/rules/regions.js";
import {
  a as t,
  l as n,
  o as r,
  t as i
} from "/js/game/curves.js";
import {
  t as a
} from "/js/game/textures.js";
import {
  n as o
} from "/js/game/visual-random.js";
import {
  i as s,
  n as c,
  t as l
} from "/js/effects/beam-shared.js";
import {
  t as u
} from "/js/effects/visual-clock.js";
import {
  n as d,
  t as f
} from "/js/effects/dragon-pulse-art.js";
import {
  n as p
} from "/js/effects/dragon-tail-art.js";
var m = {
    streaks: [4061915, 16731596, 9392895, 12100863],
    violet: 9392895,
    deep: 2756462,
    hot: 15789311,
    flash: 11832575,
    casterTint: 13086975,
    hitTint: 14140671,
    smoke: 3809134
  },
  h = .75,
  g = {
    orbeCarga: 17,
    orbeOnda: 11,
    abre: .12,
    alturaFin: 16,
    apagado: .14,
    muerde: .16,
    golpe: .5,
    radioGolpe: 46
  },
  _ = {
    charge: 70,
    wave: 70
  },
  v = class {
    ctx;
    regla;
    caster;
    geo;
    wave = new d;
    mouthOrb = new f;
    hitOrb = new f;
    acc = {
      charge: 0,
      wave: 0
    };
    fases;
    phase = `carga`;
    impact = null;
    reloj = new u;
    escala;
    // aliento (Dragon Breath): the wave without the dragon head (dragon-pulse-art.js uBreath)
    constructor(e, t, n = 1, aliento = !1) {
      this.wave.u.uBreath = aliento ? 1 : 0, this.ctx = e, this.escala = n, this.regla = t, this.caster = t.caster, this.geo = new l(e, t, g.alturaFin), this.geo.locateMouth(), e.fx.world.addChildAt(this.wave.mesh, 0), e.fx.world.addChild(this.mouthOrb.mesh, this.hitOrb.mesh), this.caster.flashTint(m.casterTint, t.perfil.carga), this.fases = new c(e, t, {
        ahogo: () => this.fizzle(),
        golpe: () => this.onHit(),
        apaga: () => this.turnOff()
      })
    }
    update(e) {
      if (this.reloj.avanzar(this.regla, e), this.fases.ahogada) return !0;
      switch (this.phase) {
        case `carga`:
          return this.updateCharge(e), !1;
        case `onda`:
          return this.updateWave(e), !1;
        case `resto`:
          return this.updateRest()
      }
    }
    destroy() {
      this.fases.destroy(), this.wave.destroy(), this.mouthOrb.destroy(), this.hitOrb.destroy()
    }
    updateCharge(e) {
      this.geo.locateMouth();
      let r = n(this.reloj.t, 0, this.regla.perfil.carga),
        i = this.geo.screenAt(0),
        a = .88 + .12 * Math.sin(this.reloj.t * 34);
      this.mouthOrb.draw({
        x: i.x,
        y: i.y,
        radius: g.orbeCarga * this.escala * i.scale * (.3 + .7 * t(r)) * a,
        flow: 1,
        erode: 0,
        bright: .4 + .6 * r,
        ring: -1,
        time: this.reloj.t,
        alpha: 1
      }), this.emitCharge(e, i, r), this.fases.soltando && this.release()
    }
    release() {
      this.phase = `onda`, this.geo.locateMouth();
      let e = this.regla.previsto;
      e && this.geo.aimHeightAt(e), this.ctx.fx.flash(m.flash, .1, .12), this.ctx.fx.shake(3.5, .18), this.burstAtMouth(this.geo.screenAt(0))
    }
    updateWave(e) {
      let t = this.regla.sostiene - this.regla.ts,
        n = i(1 - t / g.apagado);
      this.drawWave(n);
      let r = this.geo.screenAt(0);
      this.mouthOrb.draw({
        x: r.x,
        y: r.y,
        radius: g.orbeOnda * this.escala * r.scale * (.92 + .08 * Math.sin(this.reloj.t * 50)),
        flow: -1,
        erode: n,
        bright: 1,
        ring: -1,
        time: this.reloj.t,
        alpha: 1
      }), this.drawImpact(), this.emitWave(e), this.ctx.fx.shake(1.8, .08)
    }
    drawWave(e) {
      let n = t(i(this.regla.ts / g.abre), 2),
        a = this.impact ? i((this.reloj.t - this.impact.t) / g.muerde) : 0,
        o = this.impact ? Math.max(0, 1 - (this.reloj.t - this.impact.t) / .16) : 0;
      this.wave.draw(this.geo.beamFrame(this.regla.radio * this.escala), {
        cola: 0,
        frente: this.geo.frente,
        time: this.reloj.t,
        open: n * (1 - .3 * a),
        headOn: (1 - r(a)) * (1 - e) * r(i(this.geo.frente / (this.regla.radio * 4))),
        fade: e,
        boost: o
      })
    }
    turnOff() {
      this.phase = `resto`, this.wave.hide(), this.mouthOrb.hide()
    }
    updateRest() {
      return this.drawImpact()
    }
    onHit() {
      let e = this.regla.toque,
        t = this.regla.resultado,
        n = this.regla.mordida;
      e && t && n && (this.geo.aimHeightAt(e), e.id.reproject(), this.impact = {
        at: n,
        altura: s(e.id),
        t: this.reloj.t
      }, this.ctx.fx.flash(m.flash, .18, .16), this.ctx.fx.shake(t.efectividad > 1 ? 9 : 6.5, .22), e.id.flashTint(m.hitTint, .14), this.burstOn(e.id))
    }
    drawImpact() {
      let n = this.impact;
      if (!n) return this.phase === `resto`;
      let a = this.reloj.t - n.t,
        o = i(a / g.golpe);
      if (o >= 1) return this.hitOrb.hide(), !0;
      let s = e(n.at.x, n.at.z, this.ctx.fx.camX),
        c = t(Math.min(1, a / .1), 1.8);
      return this.hitOrb.draw({
        x: s.sx,
        y: s.sy - n.altura * s.scale,
        radius: g.radioGolpe * this.escala * s.scale * (.45 + .55 * c),
        flow: -1,
        erode: r(Math.max(0, (o - .25) / .75)),
        bright: 1 - o * .6,
        ring: r(o) * 1.15,
        time: this.reloj.t,
        alpha: 1
      }), !1
    }
    emitCharge(e, t, n) {
      let r = a(),
        i = t.scale;
      for (this.acc.charge += e * _.charge * (.5 + n); this.acc.charge >= 1;) {
        --this.acc.charge;
        let e = Math.random() * Math.PI * 2,
          n = (30 + Math.random() * 26) * i,
          a = .2 + Math.random() * .08,
          s = o(m.streaks);
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n * .75,
          vx: -Math.cos(e) * n / a - Math.sin(e) * 60 * i,
          vy: -Math.sin(e) * n * .75 / a + Math.cos(e) * 45 * i,
          life: a,
          scaleFrom: .22 * i,
          scaleTo: .06 * i,
          alphaFrom: .5,
          alphaTo: 1,
          tint: s,
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.5,
          depthScale: i
        })
      }
    }
    burstAtMouth(e) {
      let t = a(),
        n = e.scale,
        r = this.geo.screenAxis();
      this.ctx.fx.particles.burst(20, () => {
        let i = Math.atan2(r.ty, r.tx) + (Math.random() - .5) * 1.4,
          a = (260 + Math.random() * 320) * n;
        return {
          texture: t.streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a,
          drag: 4.5,
          life: .22 + Math.random() * .14,
          scaleFrom: .36 * n,
          scaleTo: .08 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: o(m.streaks),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: n
        }
      })
    }
    emitWave(e) {
      if (this.geo.frente <= 0) return;
      let t = a(),
        n = this.geo.screenAxis(),
        r = -n.ty,
        i = n.tx,
        s = this.regla.radio * this.escala;
      for (this.acc.wave += e * _.wave; this.acc.wave >= 1;) {
        --this.acc.wave;
        let e = Math.random() * this.geo.frente,
          a = this.geo.screenAt(e),
          c = a.scale,
          l = Math.random() < .5 ? -1 : 1,
          u = l * s * (.6 + Math.random() * .7) * c,
          d = (60 + Math.random() * 90) * c;
        this.ctx.fx.particles.spawn({
          texture: Math.random() < .6 ? t.streak : t.spark,
          x: a.x + r * u,
          y: a.y + i * u,
          vx: r * l * d - n.tx * 120 * c,
          vy: i * l * d - n.ty * 120 * c,
          drag: 3,
          life: .22 + Math.random() * .18,
          scaleFrom: .2 * c,
          scaleTo: .04 * c,
          alphaFrom: 1,
          alphaTo: 0,
          tint: o(m.streaks),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.3,
          depthScale: c
        })
      }
    }
    burstOn(e) {
      let t = a(),
        n = p(),
        r = e.depthScale,
        i = e.bodyScreenPoint,
        s = this.geo.screenAxis(),
        c = Math.atan2(s.ty, s.tx);
      this.ctx.fx.particles.burst(14, () => {
        let e = c + (Math.random() - .5) * 2.6 - .4,
          t = (140 + Math.random() * 220) * r,
          a = (.3 + Math.random() * .3) * r;
        return {
          texture: n,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t - 80 * r,
          gravity: 420 * r,
          drag: 1,
          life: .5 + Math.random() * .3,
          scaleFrom: a,
          scaleTo: a * .5,
          alphaFrom: 1,
          alphaTo: 0,
          tint: o(m.streaks),
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 16,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(24, () => {
        let e = c + (Math.random() - .5) * 2.2,
          n = (220 + Math.random() * 300) * r;
        return {
          texture: t.streak,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n,
          drag: 5,
          life: .24 + Math.random() * .16,
          scaleFrom: .44 * r,
          scaleTo: .08 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: o(m.streaks),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: r
        }
      }), this.ctx.fx.smoke.burst(8, () => {
        let e = Math.random() * Math.PI * 2,
          n = (60 + Math.random() * 80) * r;
        return {
          texture: t.puff,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n * .6 - 30 * r,
          drag: 2.5,
          life: .6 + Math.random() * .3,
          scaleFrom: .25 * r,
          scaleTo: .6 * r,
          alphaFrom: .5,
          alphaTo: 0,
          tint: m.smoke,
          rotation: Math.random() * 6.28,
          depthScale: r
        }
      })
    }
    fizzle() {
      let e = a(),
        t = this.geo.screenAt(0),
        n = t.scale;
      this.ctx.fx.particles.burst(10, () => {
        let r = Math.random() * Math.PI * 2,
          i = (40 + Math.random() * 70) * n;
        return {
          texture: e.spark,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          drag: 3,
          life: .3,
          scaleFrom: .14 * n,
          scaleTo: .02 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: o(m.streaks),
          depthScale: n
        }
      }), this.caster.flashTint(m.casterTint, 0)
    }
  };
export {
  h as n, v as t
};
