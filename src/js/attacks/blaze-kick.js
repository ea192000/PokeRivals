import { prBlazeKick as e } from "/js/rules/regions.js";
import { ja as t } from "/js/rules/regions.js";
import { t as r } from "/js/game/curves.js";
import { t as a } from "/js/game/textures.js";
import { n as s, t as c } from "/js/game/visual-random.js";
import "/js/game/shader-mesh.js";
import "/js/engine/strip-indices.js";
import "/js/effects/flame-stream.js";
import { i as m } from "/js/effects/beam-shared.js";
import { t as h } from "/js/rules/rule-visual.js";
import { t as v } from "/js/effects/planar-arc.js";
import { t as y } from "/js/effects/fire-burst.js";
import { n as b, t as x } from "/js/effects/fan.js";
import { Medialuna as w, tiemposMedialuna as E, medidasMedialuna as D, trazarMedialuna } from "/js/effects/kick-crescent.js";
var O = [16777215, 16765803, 16752938, 16734738],
  k = 2762276,
  A = class extends h {
    host;
    medialuna;
    barridaEn = -1;
    finEn = -1;
    acc = 0;
    lastPlano = null;
    constructor(e, t) {
      super(e, t), this.host = t.caster.container.parent ?? e.fx.world, this.medialuna = this.pieza(new w), this.host.addChild(this.medialuna.mesh), this.caster.flashTint(16756848, t.perfil.carga + .08)
    }
    alFase(e) {
      e.nombre === `golpe` && e.a && (e.dano ?? 0) > 0 ? this.ctx.fx.add(new M(this.ctx, e.a, this.regla.dir)) : e.nombre === `fallo` && e.en ? this.soplo(e.en) : e.nombre === `ahogo` && this.apagarPierna()
    }
    dibujar(e) {
      let t = this.regla,
        n = t.perfil.carga;
      if (t.fase === `carga` ? (this.piernaEncendida(e, r(t.t / n)), t.t >= n - E.antes && this.barridaEn < 0 && (this.barridaEn = this.time)) : this.barridaEn < 0 && t.fase !== `fin` && (this.barridaEn = this.time), t.fase === `fin` && this.finEn < 0 && (this.finEn = this.time), this.barridaEn < 0) return this.medialuna.hide(), this.finEn >= 0;
      let i = this.time - this.barridaEn,
        a = this.dibujarMedialuna(i, e);
      return this.finEn >= 0 && !a
    }
    plano() {
      if (this.caster.isRetired && this.lastPlano) return this.lastPlano;
      let e = m(this.caster) * D.cadera * 2,
        t = v(this.caster.pos, this.regla.dir, e, this.ctx.fx.camX),
        n = this.caster.spriteScreenCenter;
      return this.lastPlano = {
        ...t,
        x: n.x
      }, this.lastPlano
    }
    dibujarMedialuna(e, t) {
      let n = trazarMedialuna(this.medialuna, this.plano(), e, this.time, this.regla.dir.z, this.caster.container.zIndex);
      return n ? (n.pie && n.a < .6 && this.brasasDelPie(n.pie, n.escala, t), !0) : !1
    }
    piernaEncendida(e, t) {
      let n = this.caster;
      if (!n.isAlive) return;
      let r = n.depthScale,
        i = n.feetScreenPoint,
        o = m(n) * r,
        l = a();
      for (this.acc += e * (90 + 220 * t); this.acc >= 1;) {
        --this.acc;
        let e = Math.random() < .35;
        this.ctx.fx.particles.spawn({
          texture: e ? l.streak : l.glow,
          x: i.x + c(-9, 9) * r,
          y: i.y - c(0, .45) * o,
          vx: c(-10, 10) * r,
          vy: -c(60, 140) * r,
          drag: 1,
          life: c(.14, .26),
          scaleFrom: c(.1, .18) * r * (.7 + .7 * t),
          scaleTo: .02 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: s([16742954, 16752938, 16734738, 16765803]),
          blend: `add`,
          faceVelocity: e,
          stretch: e ? 2.2 : 1,
          depthScale: r
        })
      }
      Math.random() < e * 8 * t && this.ctx.fx.shake(.8 + 1.4 * t, .05)
    }
    brasasDelPie(e, t, n) {
      this.acc += n * 280;
      let r = a();
      for (; this.acc >= 1;) --this.acc, this.ctx.fx.particles.spawn({
        texture: r.streak,
        x: e.x + c(-4, 4) * t,
        y: e.y + c(-4, 4) * t,
        vx: c(-60, 60) * t,
        vy: -c(30, 120) * t,
        gravity: 240 * t,
        drag: 1.5,
        life: c(.2, .36),
        scaleFrom: c(.1, .17) * t,
        scaleTo: .02 * t,
        alphaFrom: 1,
        alphaTo: 0,
        tint: s(O),
        blend: `add`,
        faceVelocity: !0,
        stretch: 1.6,
        depthScale: t
      })
    }
    soplo(e) {
      let n = t(e.x, e.z, this.ctx.fx.camX),
        r = n.scale,
        i = n.sy - m(this.caster) * .6 * r,
        o = a();
      this.ctx.fx.particles.spawn({
        texture: o.glow,
        x: n.sx,
        y: i,
        life: .16,
        scaleFrom: .45 * r,
        scaleTo: .12 * r,
        alphaFrom: .7,
        alphaTo: 0,
        tint: 16742954,
        blend: `normal`,
        depthScale: r
      });
      for (let e = 0; e < 4; e++) this.ctx.fx.smoke.spawn({
        texture: o.puff,
        x: n.sx + c(-10, 10) * r,
        y: i + c(-6, 6) * r,
        vx: c(-20, 20) * r,
        vy: -c(20, 40) * r,
        drag: 1.5,
        life: c(.4, .6),
        scaleFrom: .14 * r,
        scaleTo: .38 * r,
        alphaFrom: .38,
        alphaTo: 0,
        tint: k,
        rotation: c(0, 6.28),
        rotationSpeed: c(-2, 2),
        depthScale: r
      })
    }
    apagarPierna() {
      let e = this.caster;
      if (e.isRetired) return;
      let t = e.depthScale,
        n = e.feetScreenPoint;
      for (let e = 0; e < 5; e++) this.ctx.fx.smoke.spawn({
        texture: a().puff,
        x: n.x + c(-10, 10) * t,
        y: n.y - c(0, 12) * t,
        vx: c(-15, 15) * t,
        vy: -c(20, 45) * t,
        drag: 1.4,
        life: c(.4, .6),
        scaleFrom: .12 * t,
        scaleTo: .32 * t,
        alphaFrom: .4,
        alphaTo: 0,
        tint: k,
        rotation: c(0, 6.28),
        rotationSpeed: c(-2, 2),
        depthScale: t
      })
    }
  },
  j = {
    dura: .42,
    radio: 26,
    segundo: .06,
    radioSegundo: 40,
    duraSegundo: .5
  },
  M = class {
    ctx;
    burst = new y;
    anillo = new y;
    en;
    alto;
    t = 0;
    constructor(e, n, r) {
      this.ctx = e, this.en = {
        x: n.pos.x,
        z: n.pos.z
      }, this.alto = m(n), (n.container.parent ?? e.fx.world).addChild(this.anillo.mesh, this.burst.mesh), this.burst.mesh.zIndex = n.container.zIndex + .003, this.anillo.mesh.zIndex = n.container.zIndex + .0025;
      let i = t(this.en.x, this.en.z, e.fx.camX),
        o = i.scale,
        l = i.sy - this.alto * .6 * o,
        u = t(this.en.x + r.x * 30, this.en.z + r.z * 30, e.fx.camX),
        d = Math.atan2(u.sy - i.sy - 10 * o, u.sx - i.sx),
        f = a();
      for (let t = 0; t < 40; t++) {
        let t = d + c(-1.1, 1.1),
          n = c(180, 420) * o;
        e.fx.particles.spawn({
          texture: f.streak,
          x: i.sx,
          y: l,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n - 40 * o,
          gravity: 300 * o,
          drag: 2,
          life: c(.25, .45),
          scaleFrom: c(.14, .24) * o,
          scaleTo: .03 * o,
          alphaFrom: 1,
          alphaTo: 0,
          tint: s(O),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: o
        })
      }
      e.fx.particles.spawn({
        texture: f.spark,
        x: i.sx,
        y: l,
        life: .12,
        scaleFrom: 1.5 * o,
        scaleTo: .3 * o,
        alphaFrom: 1,
        alphaTo: 0,
        tint: 16769696,
        blend: `add`,
        rotation: d,
        depthScale: o
      }), e.fx.particles.spawn({
        texture: f.glow,
        x: i.sx,
        y: l,
        life: .2,
        scaleFrom: 1.2 * o,
        scaleTo: .4 * o,
        alphaFrom: .8,
        alphaTo: 0,
        tint: 16742954,
        blend: `add`,
        depthScale: o
      });
      for (let t = 0; t < 14; t++) e.fx.particles.spawn({
        texture: f.streak,
        x: i.sx + c(-14, 14) * o,
        y: l + c(-6, 10) * o,
        vx: c(-30, 30) * o,
        vy: -c(160, 300) * o,
        drag: 2.5,
        life: c(.25, .4),
        scaleFrom: c(.2, .32) * o,
        scaleTo: .04 * o,
        alphaFrom: 1,
        alphaTo: 0,
        tint: s(O),
        blend: `add`,
        faceVelocity: !0,
        stretch: 2.4,
        depthScale: o
      });
      for (let t = 0; t < 9; t++) e.fx.smoke.spawn({
        texture: f.puff,
        x: i.sx + c(-12, 12) * o,
        y: l + c(-8, 8) * o,
        vx: c(-25, 25) * o,
        vy: -c(25, 55) * o,
        drag: 1,
        life: c(.55, .85),
        scaleFrom: .2 * o,
        scaleTo: .55 * o,
        alphaFrom: .38,
        alphaTo: 0,
        tint: k,
        rotation: c(0, 6.28),
        rotationSpeed: c(-1.5, 1.5),
        depthScale: o
      });
      n.flashTint(16756864, .22), e.fx.flash(16747066, .14, .1), e.fx.shake(9, .22)
    }
    update(e) {
      this.t += e;
      let n = r(this.t / j.dura),
        i = t(this.en.x, this.en.z, this.ctx.fx.camX),
        a = i.sy - this.alto * .6 * i.scale;
      this.burst.draw(i.sx, a, j.radio * i.scale, n);
      let o = r((this.t - j.segundo) / j.duraSegundo);
      return this.t >= j.segundo && this.anillo.draw(i.sx, a, j.radioSegundo * i.scale, o), n >= 1 && o >= 1
    }
    destroy() {
      this.burst.destroy(), this.anillo.destroy()
    }
  },
  N = {
    ...e,
    ...b,
    ...x(A)
  };
export {
  N as
  default
};