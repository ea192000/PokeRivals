import { e5_focus as e } from "/js/rules/regions.js";
import { Ht as n } from "/js/game/hud-stages.js";
import { n as r, o as i, t as a } from "/js/game/curves.js";
import { t as o } from "/js/game/textures.js";
import { D as s } from "/js/game/curves.js";
import { t as c, x as l } from "/js/rules/rules.js";
import { i as u } from "/js/effects/beam-shared.js";
import { t as d } from "/js/effects/superpower-shapes.js";
import { r as f } from "/js/effects/superpower-art.js";
import { n as p } from "/js/effects/power-light.js";
import { t as m } from "/js/effects/elemental-punch.js";
import { t as h } from "/js/effects/punch.js";
import { a as g, t as _ } from "/js/effects/hoenn-fist-bursts.js";
// Online (28/11) Focus Punch timings: charge 0.9 s, lunge 0.13 s.
var t = {
  carga: .9,
  zancada: .13,
  empuje: 64,
  recuperaGolpe: .26,
  recuperaFallo: .5
};
var v = {
    windup: .4,
    stop: .09,
    vanish: .22,
    burstRadius: 40,
    burstTime: .55,
    aura: 1,
    auraOut: .4,
    alcanceAura: 26,
    gather: 110,
    rise: 64,
    sparks: 44
  },
  y = 14231066,
  b = 16756848,
  x = class extends m {
    fist = new g;
    aura = new f(Math.random() * 50, v.alcanceAura);
    luz;
    burst = new _;
    acc = {
      gather: 0,
      rise: 0
    };
    end = null;
    impact = null;
    lastDs = 1;
    heat = 0;
    constructor(e, t) {
      super(e, t, 16763024), this.host.addChild(this.aura.mesh, this.fist.mesh), e.fx.world.addChild(this.burst.mesh), this.luz = new p(e, t.caster, {
        halo: d.hot,
        nucleo: d.core,
        sombra: 1312774
      }), this.start()
    }
    onCharge(e, t, n) {
      let a = v,
        o = a.windup * i(Math.min(1, n * 2)) * t.r,
        s = n > .55 ? Math.sin(this.time * 80) * (.3 + .9 * n) * this.ds : 0,
        c = {
          ...t,
          x: t.x - t.dx * o + s,
          y: t.y - t.dy * o
        };
      this.heat = r(n), this.drawFist(c, .3 + .7 * i(n), 0, 0, this.heat, 1), this.drawAura(a.aura * (.45 + .55 * n), t, .45 + .55 * n), this.luz.cargar(n), this.emitGather(e, c, n), this.emitRise(e, .3 + .7 * n), Math.random() < e * 10 * n && this.ctx.fx.shake(.6 + 1.4 * n * n, .05)
    }
    onLunge(e, t, n) {
      this.luz.soltar();
      let r = Math.sin(Math.min(1, n * 1.5) * Math.PI * .5) * .85;
      this.drawFist(t, 1, r, 0, 1, 1), this.drawAura(v.aura, t, .9), this.emitRise(e, 1)
    }
    onStrike(e, t, n, r) {
      t && t.dano > 0 && e.flashTint(16751226, .26), this.luz.impactar(e.pos, u(e) * .6, (t?.dano ?? 0) > 0), this.end = {
        at: this.time,
        o: r,
        kind: `hit`
      }, this.ctx.fx.shake(7, .1), this.ctx.fx.flash(d.core, .14, .07)
    }
    onMiss(e) {
      this.luz.soltar(), this.end = {
        at: this.time,
        o: e,
        kind: `miss`
      }
    }
    onChoke(e) {
      this.end = {
        at: this.time,
        o: e,
        kind: `choke`
      }, this.luz.cortar(), this.emitEscape(e), this.caster.isAlive && this.ctx.fx.floatingText(s(this.caster), n().hud.concentracionRota, b, this.caster.depthScale * .9)
    }
    updateAfter(e) {
      let t = this.luz.update(e);
      return t = this.updateAuraOut() || t, t = this.updateEnd() || t, t = this.updateImpact() || t, t
    }
    dispose() {
      this.fist.destroy(), this.aura.destroy(), this.luz.destroy(), this.burst.destroy()
    }
    get ds() {
      return this.caster.isRetired || (this.lastDs = this.caster.depthScale), this.lastDs
    }
    updateAuraOut() {
      let e = this.end;
      if (!e) return !1;
      let t = 1 - a((this.time - e.at) / v.auraOut);
      return t <= 0 || !this.caster.isAlive ? (this.aura.hide(), !1) : (this.drawAura(v.aura * t, e.o, e.kind === `choke` ? 0 : .6, +(e.kind === `choke`)), !0)
    }
    updateEnd() {
      let e = this.end;
      if (!e) return !1;
      let t = v,
        n = this.time - e.at,
        r = e.o;
      if (e.kind === `hit` && n < t.stop) return this.drawFist(r, 1, 0, .1 * (n / t.stop), 1, 1), !0;
      e.kind === `hit` && !this.impact && this.explode(r);
      let i = a((n - (e.kind === `hit` ? t.stop : 0)) / t.vanish);
      if (i >= 1) return this.fist.hide(), !1;
      let o = e.kind === `hit` ? .2 + .8 * i : e.kind === `choke` ? .9 * i : .6 * i,
        s = e.kind === `hit` ? .9 : e.kind === `choke` ? 0 : this.heat * .4;
      return this.drawFist(r, 1 - .4 * i, 0, o, s * (1 - i), 1 - i), !0
    }
    explode(e) {
      this.impact = {
        at: this.time,
        x: e.x,
        y: e.y,
        s: e.s,
        dx: e.dx,
        dy: e.dy
      }, this.emitSparks(e), this.ctx.fx.shake(13, .26)
    }
    updateImpact() {
      let e = this.impact;
      if (!e) return !1;
      let t = v,
        n = (this.time - e.at) / t.burstTime;
      return this.burst.draw({
        x: e.x,
        y: e.y,
        radius: t.burstRadius * e.s,
        squash: .86,
        dirX: e.dx,
        dirY: e.dy,
        k: n,
        time: this.time,
        alpha: 1
      }), this.burst.mesh.zIndex = 1e6, n < 1
    }
    drawFist(e, t, n, r, i, a) {
      this.fist.draw({
        x: e.x,
        y: e.y,
        radius: e.r,
        ejes: e.ejes,
        mirror: this.mirror,
        power: t,
        smear: n,
        burst: r,
        heat: i,
        time: this.time,
        alpha: a
      }), this.sortFist(this.fist.mesh, e)
    }
    drawAura(e, t, n, r = 0) {
      if (!this.caster.isAlive || this.caster.isRetired || e <= .01) {
        this.aura.hide();
        return
      }
      let i = this.caster.spriteScreenCenter,
        a = this.caster.renderScale,
        o = this.regla.fase === `lunge` ? 6 * e : 0;
      this.aura.draw({
        cx: i.x,
        cy: i.y,
        scaleX: a.x,
        scaleY: a.y,
        texture: this.caster.currentTexture,
        time: this.time,
        power: e,
        pulse: n,
        sputter: r,
        windX: -t.dx * o,
        windY: -t.dy * o - (o > 0 ? 0 : 2 * e),
        alpha: 1
      }), this.aura.mesh.zIndex = this.caster.container.zIndex + .001
    }
    emitGather(e, t, n) {
      let r = o(),
        i = this.ds;
      for (this.acc.gather += e * v.gather * (.3 + .7 * n); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          a = t.r * (2.4 + Math.random() * 1.4),
          o = t.x + Math.cos(e) * a,
          s = t.y + Math.sin(e) * a * .8,
          c = 5 + 6 * n;
        this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: o,
          y: s,
          vx: (t.x - o) * c,
          vy: (t.y - s) * c,
          drag: .5,
          life: .18,
          scaleFrom: .05 * i,
          scaleTo: .11 * i,
          alphaFrom: 0,
          alphaTo: .95,
          tint: Math.random() < .3 ? d.core : d.hot,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: i
        })
      }
    }
    emitRise(e, t) {
      if (!this.caster.isAlive || this.caster.isRetired) return;
      let n = o(),
        r = this.ds,
        i = this.caster.spriteScreenCenter,
        a = this.caster.feetScreenPoint,
        s = Math.max(8 * r, (a.y - i.y) * .9);
      for (this.acc.rise += e * v.rise * t; this.acc.rise >= 1;) {
        --this.acc.rise;
        let e = i.x + (Math.random() - .5) * s * 1.6,
          t = a.y - Math.random() * (a.y - i.y) * 1.4;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: e,
          y: t,
          vx: 0,
          vy: -(110 + Math.random() * 90) * r,
          drag: .8,
          life: .32 + Math.random() * .2,
          scaleFrom: .16 * r,
          scaleTo: .05 * r,
          alphaFrom: .85,
          alphaTo: 0,
          rotation: -Math.PI / 2,
          tint: Math.random() < .25 ? y : d.body,
          blend: `normal`,
          depthScale: r
        })
      }
    }
    emitEscape(e) {
      let t = o(),
        n = this.ds;
      for (let r = 0; r < 26; r++) {
        let r = Math.random() * Math.PI * 2,
          i = (90 + Math.random() * 160) * n;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i - 30 * n,
          gravity: 220 * n,
          drag: 2.5,
          life: .25 + Math.random() * .2,
          scaleFrom: .1 * n,
          scaleTo: .02,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .5 ? d.hot : d.body,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: n
        })
      }
      for (let r = 0; r < 5; r++) this.ctx.fx.smoke.spawn({
        texture: t.puff,
        x: e.x,
        y: e.y,
        vx: (Math.random() - .5) * 50 * n,
        vy: -(20 + Math.random() * 30) * n,
        drag: 1.5,
        life: .5,
        scaleFrom: .18 * n,
        scaleTo: .45 * n,
        alphaFrom: .35,
        alphaTo: 0,
        tint: 9072220,
        rotation: Math.random() * 6.28,
        depthScale: n
      })
    }
    emitSparks(e) {
      let t = o(),
        n = this.ds;
      for (let r = 0; r < v.sparks; r++) {
        let r = Math.atan2(e.dy, e.dx) + (Math.random() - .5) * 2.2,
          i = (240 + Math.random() * 320) * n;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i - 60 * n,
          gravity: 300 * n,
          drag: 2.4,
          life: .28 + Math.random() * .22,
          scaleFrom: .17 * n,
          scaleTo: .02,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .25 ? d.core : Math.random() < .55 ? d.hot : y,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: n
        })
      }
      for (let r = 0; r < 9; r++) {
        let r = Math.random() * Math.PI * 2,
          i = (50 + Math.random() * 70) * n;
        this.ctx.fx.smoke.spawn({
          texture: t.puff,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * .7 - 20 * n,
          drag: 2,
          life: .55 + Math.random() * .3,
          scaleFrom: .24 * n,
          scaleTo: .7 * n,
          alphaFrom: .45,
          alphaTo: 0,
          tint: 8006172,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: n
        })
      }
    }
  },
  S = {
    ...e,
    ...l({
      tiempos: t
    }),
    bot: {
      wants: (e, t) => c.wants(e, t) && !t.player.isAttacking
    },
    ...h(x, {
      tiempos: t
    })
  };
export {
  S as
  default
};