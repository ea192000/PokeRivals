import {
  Ko as e
} from "/js/rules/regions.js";
import {
  a as t,
  l as n,
  o as r,
  t as i
} from "/js/game/curves.js";
import {
  s as a
} from "/js/engine/filter.js";
import {
  t as o
} from "/js/game/textures.js";
import {
  x as s
} from "/js/rules/rules.js";
import {
  n as c
} from "/js/game/visual-random.js";
import {
  t as l
} from "/js/effects/elemental-punch.js";
import {
  t as u
} from "/js/effects/punch.js";
import {
  t as d
} from "/js/effects/fire-burst.js";
import {
  t as f
} from "/js/effects/fire-floor.js";
import {
  t as p
} from "/js/effects/element-fist.js";
import {
  t as m
} from "/js/effects/fire-cloak.js";
var h = {
    embers: [16765503, 16754219, 16742938],
    hot: 16773568,
    flash: 16747069,
    smoke: 3484455,
    smokeDark: 2169109
  },
  g = {
    stop: .07,
    vanish: .14,
    burstRadius: 2.1,
    burstTime: .55,
    burstLift: .85,
    scorchRadius: 22,
    ringRadius: 46,
    ringTime: .34,
    scorchHold: 1.1,
    scorchFade: 1.3,
    sputter: .22,
    cloak: .85,
    cloakOut: .3,
    gather: 110,
    trail: 140,
    smoke: 10
  },
  _ = class extends l {
    fist = new p(`fire`);
    cloak = new m;
    burst = new d;
    floor = new f;
    core;
    acc = {
      gather: 0,
      trail: 0,
      smoke: 0
    };
    chargeP = 0;
    end = null;
    exploded = -1;
    floorStart = -1;
    burstAt = {
      x: 0,
      y: 0,
      r: 0
    };
    constructor(e, t) {
      super(e, t, 16756848), this.core = new a(o().glow), this.core.anchor.set(.5), this.core.blendMode = `add`, this.core.tint = h.hot, this.core.visible = !1, this.host.addChild(this.cloak.mesh, this.fist.mesh), e.fx.floor.addChild(this.floor.mesh), e.fx.world.addChild(this.burst.mesh, this.core), this.start()
    }
    onCharge(e, i, a) {
      this.chargeP = a;
      let o = t(n(a, 0, .8), 1.6);
      this.drawFist(i, {
        power: o,
        smear: 0,
        burst: 0,
        heat: .15 + .55 * a,
        alpha: 1
      }), this.drawCloak(g.cloak * r(a), i), this.emitGather(e, i, a), this.emitSmoke(e, i, .6), this.haze(i, .35 + .45 * a)
    }
    onLunge(e, t, n) {
      let r = Math.sin(Math.min(1, n * 1.4) * Math.PI * .5);
      this.drawFist(t, {
        power: 1,
        smear: r,
        burst: 0,
        heat: .75,
        alpha: 1
      }), this.drawCloak(g.cloak, t), this.emitTrail(e, t), this.haze(t, .8)
    }
    onStrike(e, t, n, r) {
      t && t.dano > 0 && e.flashTint(16756848, .2), this.end = {
        at: this.time,
        o: r,
        kind: `hit`
      }, this.floor.setShape({
        center: n,
        half: g.ringRadius + 14,
        radio: g.scorchRadius
      }), this.ctx.fx.shake(6, .12), this.ctx.fx.flash(h.hot, .18, .08)
    }
    onMiss(e) {
      this.end = {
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
      }, this.puff(e, 6, h.smokeDark, .55)
    }
    updateAfter(e) {
      let t = !1;
      return t = this.updateCloakOut() || t, t = this.updateEnd(e) || t, t = this.updateBurst() || t, t = this.updateFloor() || t, t
    }
    dispose() {
      this.ctx.fx.heat.set(this, null), this.fist.destroy(), this.cloak.destroy(), this.burst.destroy(), this.floor.destroy(), this.core.destroy()
    }
    updateCloakOut() {
      let e = this.end;
      if (!e) return !1;
      let t = 1 - i((this.time - e.at) / g.cloakOut);
      if (t <= 0 || !this.caster.isAlive) return this.cloak.hide(), !1;
      let n = e.kind === `choke` ? this.chargeP : 1;
      return this.drawCloak(g.cloak * n * t, e.o), !0
    }
    updateEnd(e) {
      let t = this.end;
      if (!t) return !1;
      let n = this.time - t.at,
        r = t.o;
      if (t.kind === `hit`) {
        if (n < g.stop) {
          let e = n / g.stop;
          return this.drawFist(r, {
            power: 1,
            smear: 0,
            burst: .15 * e,
            heat: 1,
            alpha: 1
          }), this.drawCore(r, .6 + .6 * e, .9), !0
        }
        this.exploded < 0 && this.explode(r);
        let e = i((n - g.stop) / g.vanish);
        return this.drawCore(r, 1.2 + e, .9 * (1 - e)), e >= 1 ? (this.fist.hide(), this.core.visible = !1, !1) : (this.drawFist(r, {
          power: 1,
          smear: 0,
          burst: .15 + .85 * e,
          heat: 1 - .3 * e,
          alpha: 1 - e
        }), !0)
      }
      let a = t.kind === `miss` ? g.sputter : g.sputter * .7,
        o = i(n / a);
      return o >= 1 ? (this.fist.hide(), this.ctx.fx.heat.set(this, null), !1) : (this.drawFist(r, {
        power: 1 - .3 * o,
        smear: 0,
        burst: .6 * o,
        heat: .4 * (1 - o),
        alpha: 1 - o
      }), this.emitSmoke(e, r, 3), this.haze(r, .5 * (1 - o)), !0)
    }
    explode(e) {
      this.exploded = this.time, this.floorStart = this.time, this.burstAt = {
        x: e.x + e.dx * e.r * .4,
        y: e.y + e.r * (1 - g.burstLift) * .5,
        r: e.r * g.burstRadius
      }, this.ctx.fx.shake(11, .34), this.ctx.fx.flash(h.flash, .3, .16), this.emitExplosion(e)
    }
    updateBurst() {
      if (this.exploded < 0) return !1;
      let e = (this.time - this.exploded) / g.burstTime;
      if (e >= 1) return this.burst.hide(), this.ctx.fx.heat.set(this, null), !1;
      let t = this.burstAt;
      return this.burst.draw(t.x, t.y, t.r, e), this.publishHaze(this.burst.mesh, t.x, t.y, t.x, t.y - t.r * 1.4, t.r * .9, t.r * .6, .9 * (1 - e)), !0
    }
    updateFloor() {
      if (this.floorStart < 0) return !1;
      let e = g,
        t = this.time - this.floorStart,
        n = i((t - e.scorchHold) / e.scorchFade);
      return n >= 1 ? (this.floor.hide(), !1) : (this.floor.draw({
        open: r(i(t / .12)),
        heat: Math.exp(-t / .45),
        scorch: r(i(t / .18)),
        fade: n,
        ring: t / e.ringTime,
        ringMax: e.ringRadius,
        time: this.time,
        alpha: 1
      }, this.ctx.fx.camX), !0)
    }
    drawFist(e, t) {
      this.fist.draw({
        x: e.x,
        y: e.y,
        radius: e.r,
        ejes: e.ejes,
        mirror: this.mirror,
        time: this.time,
        ...t
      }), this.sortFist(this.fist.mesh, e)
    }
    drawCloak(e, t) {
      if (!this.caster.isAlive || e <= 0) {
        this.cloak.hide();
        return
      }
      let n = this.caster.spriteScreenCenter,
        r = this.caster.renderScale;
      this.cloak.draw({
        cx: n.x,
        cy: n.y,
        scaleX: r.x,
        scaleY: r.y,
        texture: this.caster.currentTexture,
        time: this.time,
        power: e,
        windX: -t.dx * 3,
        windY: -5,
        alpha: 1
      }), this.cloak.mesh.zIndex = this.caster.container.zIndex + .001
    }
    drawCore(e, t, n) {
      this.core.visible = n > 0, this.core.visible && (this.core.position.set(e.x, e.y), this.core.scale.set(e.r * t * 2.2 / 128), this.core.alpha = n)
    }
    haze(e, t) {
      this.publishHaze(this.fist.mesh, e.x, e.y, e.x, e.y - e.r * 2, e.r * 1.3, e.r * .9, t)
    }
    emitGather(e, t, n) {
      let r = o(),
        i = t.s;
      for (this.acc.gather += e * g.gather * (.5 + n); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          n = t.r * (2.2 + Math.random() * 1.8),
          a = .18 + Math.random() * .1,
          o = -Math.sin(e) * n * 1.4,
          s = Math.cos(e) * n * 1.4;
        this.ctx.fx.particles.spawn({
          texture: r.disc,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n * .8,
          vx: (-Math.cos(e) * n + o) / a,
          vy: (-Math.sin(e) * n * .8 + s) / a,
          drag: 2,
          life: a,
          scaleFrom: .03 * i,
          scaleTo: .06 * i,
          alphaFrom: .5,
          alphaTo: 1,
          tint: c(h.embers),
          blend: `add`,
          depthScale: i
        })
      }
    }
    emitTrail(e, t) {
      let n = o(),
        r = t.s;
      for (this.acc.trail += e * g.trail; this.acc.trail >= 1;) {
        --this.acc.trail;
        let e = (Math.random() - .5) * t.r * 1.4,
          i = t.r * (.5 + Math.random() * 1.2),
          a = t.x - t.dx * i - t.dy * e,
          o = t.y - t.dy * i + t.dx * e;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: a,
          y: o,
          vx: -t.dx * 160 * r,
          vy: -t.dy * 160 * r - 40 * r,
          drag: 6,
          life: .16 + Math.random() * .08,
          scaleFrom: .34 * r,
          scaleTo: .08 * r,
          alphaFrom: .95,
          alphaTo: 0,
          tint: c(h.embers),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.5,
          depthScale: r
        }), Math.random() < .35 && this.ctx.fx.particles.spawn({
          texture: n.disc,
          x: a,
          y: o,
          vx: (Math.random() - .5) * 60 * r,
          vy: -(40 + Math.random() * 80) * r,
          gravity: -60 * r,
          drag: 1.5,
          life: .4 + Math.random() * .3,
          scaleFrom: .04 * r,
          scaleTo: .01 * r,
          tint: c(h.embers),
          blend: `add`,
          depthScale: r
        })
      }
    }
    emitSmoke(e, t, n) {
      let r = o(),
        i = t.s;
      for (this.acc.smoke += e * g.smoke * n; this.acc.smoke >= 1;) --this.acc.smoke, this.ctx.fx.smoke.spawn({
        texture: r.puff,
        x: t.x + (Math.random() - .5) * t.r,
        y: t.y - t.r * .8,
        vx: (Math.random() - .5) * 20 * i,
        vy: -(30 + Math.random() * 30) * i,
        drag: .8,
        life: .8 + Math.random() * .4,
        scaleFrom: .2 * i,
        scaleTo: .6 * i,
        alphaFrom: .38,
        alphaTo: 0,
        tint: Math.random() < .6 ? h.smoke : h.smokeDark,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 1.2,
        depthScale: i
      })
    }
    puff(e, t, n, r) {
      let i = o(),
        a = e.s;
      this.ctx.fx.smoke.burst(t, () => ({
        texture: i.puff,
        x: e.x + (Math.random() - .5) * e.r,
        y: e.y + (Math.random() - .5) * e.r,
        vx: (Math.random() - .5) * 50 * a,
        vy: -(20 + Math.random() * 40) * a,
        drag: 1.4,
        life: .7 + Math.random() * .3,
        scaleFrom: .22 * a,
        scaleTo: .65 * a,
        alphaFrom: r,
        alphaTo: 0,
        tint: n,
        rotation: Math.random() * 6.28,
        depthScale: a
      }))
    }
    emitExplosion(e) {
      let t = o(),
        n = e.s,
        r = this.burstAt,
        i = Math.atan2(e.dy, e.dx);
      this.ctx.fx.particles.burst(34, () => {
        let e = Math.random() < .55 ? i + (Math.random() - .5) * 1.6 : Math.random() * Math.PI * 2,
          a = (180 + Math.random() * 260) * n;
        return {
          texture: t.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a * .8 - 30 * n,
          drag: 4.5,
          gravity: -40 * n,
          life: .22 + Math.random() * .16,
          scaleFrom: (.45 + Math.random() * .3) * n,
          scaleTo: .08 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: c(h.embers),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: n
        }
      }), this.ctx.fx.particles.burst(46, () => {
        let e = Math.random() * Math.PI * 2,
          i = (90 + Math.random() * 220) * n;
        return {
          texture: t.disc,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i - 120 * n,
          gravity: 380 * n,
          drag: 1.2,
          life: .5 + Math.random() * .5,
          scaleFrom: (.035 + Math.random() * .04) * n,
          scaleTo: .01 * n,
          alphaFrom: 1,
          alphaTo: .2,
          tint: c(h.embers),
          blend: `add`,
          depthScale: n
        }
      }), this.ctx.fx.smoke.burst(9, () => ({
        texture: t.puff,
        x: r.x + (Math.random() - .5) * r.r * .8,
        y: r.y - Math.random() * r.r * .5,
        vx: (Math.random() - .5) * 60 * n,
        vy: -(40 + Math.random() * 60) * n,
        drag: 1.1,
        life: 1 + Math.random() * .6,
        scaleFrom: .35 * n,
        scaleTo: 1.1 * n,
        alphaFrom: .45,
        alphaTo: 0,
        tint: Math.random() < .6 ? h.smoke : h.smokeDark,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 1.2,
        depthScale: n
      }))
    }
  },
  v = {
    ...e,
    ...s(),
    ...u(_)
  };
export {
  v as
  default
};
