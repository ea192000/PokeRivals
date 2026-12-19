import {
  e2_punch as e,
  Pi as t,
  Vi as n,
  uo as r
} from "/js/rules/regions.js";
import {
  cn as a,
  o,
  t as s
} from "/js/game/curves.js";
import {
  s as c
} from "/js/engine/filter.js";
import {
  f as l,
  t as u
} from "/js/game/textures.js";
import {
  x as d
} from "/js/rules/rules.js";
import {
  t as kiRojo
} from "/js/effects/superpower-shapes.js";
import {
  a as p,
  i as m,
  r as h,
  rampaNormal
} from "/js/effects/superpower-art.js";
import {
  t as g
} from "/js/effects/elemental-punch.js";
import {
  t as _
} from "/js/effects/punch.js";
// Normal type: the fighting punch's shape in cream and white (superpower-art.js rampaNormal)
var f = {
  ...kiRojo,
  core: 16777215,
  hot: 16773586,
  body: 14207920,
  deep: 11053224
};
var v = {
    carga: t.largo,
    zancada: .1,
    empuje: 16,
    recuperaGolpe: .1,
    recuperaFallo: .24
  },
  y = {
    ghosts: 3,
    ghostLag: .22,
    stop: .05,
    vanish: .16,
    domeRadius: 26,
    domeTime: .26,
    boomRadius: 3.2,
    boomTime: .16,
    aura: .6,
    auraOut: .22,
    streaks: 90,
    sparks: 26
  },
  b = class extends g {
    fist = new p(void 0, rampaNormal);
    ghosts = [];
    aura = new h(void 0, rampaNormal);
    dome = new m(void 0, rampaNormal);
    boom;
    flare;
    acc = {
      streaks: 0
    };
    end = null;
    lastDs = 1;
    impact = null;
    constructor(e, t) {
      super(e, t, 16767392);
      for (let e = 0; e < y.ghosts; e++) this.ghosts.push(new p(void 0, rampaNormal));
      let n = u();
      this.boom = new c(n.ring), this.flare = new c(n.glow);
      for (let e of [this.boom, this.flare]) e.anchor.set(.5), e.blendMode = `add`, e.visible = !1;
      this.boom.tint = f.core, this.flare.tint = f.hot, this.host.addChild(this.aura.mesh, ...this.ghosts.map(e => e.mesh), this.fist.mesh), e.fx.world.addChild(this.dome.mesh, this.boom, this.flare), this.start()
    }
    onCharge() {
      this.fist.hide(), this.flare.visible = !1
    }
    onLunge(e, t, n) {
      let r = Math.sin(Math.min(1, n * 1.6) * Math.PI * .5);
      this.drawFist(t, 1, r, 0, .6, 1), this.drawGhosts(n), this.drawFlare(t, .5, 1.2), this.drawAura(y.aura, t), this.emitStreaks(e, t)
    }
    onStrike(e, t, n, r) {
      t && t.dano > 0 && e.flashTint(16770752, .14), this.end = {
        at: this.time,
        o: r,
        kind: `hit`
      }, this.hideGhosts(), this.ctx.fx.shake(5, .1), this.ctx.fx.flash(f.core, .08, .05)
    }
    onMiss(e) {
      this.end = {
        at: this.time,
        o: e,
        kind: `miss`
      }, this.hideGhosts()
    }
    onChoke(e) {
      this.end = {
        at: this.time,
        o: e,
        kind: `choke`
      }, this.hideGhosts()
    }
    updateAfter(e) {
      let t = !1;
      return t = this.updateAuraOut() || t, t = this.updateEnd() || t, t = this.updateImpact() || t, t
    }
    dispose() {
      this.fist.destroy();
      for (let e of this.ghosts) e.destroy();
      this.aura.destroy(), this.dome.destroy(), this.boom.destroy(), this.flare.destroy()
    }
    updateAuraOut() {
      let e = this.end;
      if (!e) return !1;
      let t = 1 - s((this.time - e.at) / y.auraOut);
      return t <= 0 || !this.caster.isAlive ? (this.aura.hide(), !1) : (this.drawAura(y.aura * t, e.o), !0)
    }
    updateEnd() {
      let e = this.end;
      if (!e) return !1;
      let t = y,
        n = this.time - e.at,
        r = e.o;
      if (e.kind === `hit` && n < t.stop) return this.drawFist(r, 1, 0, .12 * (n / t.stop), .75, 1), this.drawFlare(r, 1, 1.8), !0;
      e.kind === `hit` && !this.impact && this.explode(r);
      let i = s((n - (e.kind === `hit` ? t.stop : 0)) / t.vanish);
      if (i >= 1) return this.fist.hide(), this.flare.visible = !1, !1;
      let a = e.kind === `hit` ? .15 + .85 * i : .6 * i;
      return this.drawFist(r, 1 - .3 * i, 0, a, (e.kind === `hit` ? .7 : .4) * (1 - i), 1 - i), this.drawFlare(r, (e.kind === `hit` ? .8 : .4) * (1 - i), 1.4 + i), !0
    }
    explode(e) {
      this.impact = {
        at: this.time,
        x: e.x,
        y: e.y,
        s: e.s,
        dx: e.dx,
        dy: e.dy
      }, this.emitSparks(e), this.ctx.fx.shake(7, .14)
    }
    updateImpact() {
      let e = this.impact;
      if (!e) return !1;
      let t = y,
        n = this.time - e.at,
        r = 1 + .6 * Math.abs(e.dx);
      this.dome.draw({
        x: e.x,
        y: e.y,
        radius: t.domeRadius * e.s,
        dirX: e.dx,
        dirY: e.dy,
        stretch: r,
        k: n / t.domeTime,
        time: this.time,
        alpha: .8
      }), this.dome.mesh.zIndex = 1e6;
      let i = s(n / t.boomTime);
      if (this.boom.visible = i < 1, this.boom.visible) {
        let n = this.radioPuno * e.s * t.boomRadius * o(i);
        this.boom.position.set(e.x + e.dx * n * .3, e.y + e.dy * n * .3), this.boom.rotation = Math.atan2(e.dy, e.dx), this.boom.scale.set(n * .55 / 64, n / 64), this.boom.alpha = .9 * (1 - i) * (1 - i)
      }
      return n < Math.max(t.domeTime, t.boomTime)
    }
    get ds() {
      return this.caster.isRetired || (this.lastDs = this.caster.depthScale), this.lastDs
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
    drawGhosts(e) {
      let t = y;
      this.ghosts.forEach((n, r) => {
        let i = e - t.ghostLag * (r + 1);
        if (i <= 0) {
          n.hide();
          return
        }
        let a = this.fistAt(i);
        n.draw({
          x: a.x,
          y: a.y,
          radius: a.r * .95,
          ejes: a.ejes,
          mirror: this.mirror,
          power: 1,
          smear: .6,
          burst: 0,
          heat: .3,
          time: this.time + r * 2.1,
          alpha: .42 / (r + 1)
        }), n.mesh.zIndex = this.fist.mesh.zIndex - 5e-4 * (r + 1)
      })
    }
    hideGhosts() {
      for (let e of this.ghosts) e.hide()
    }
    drawFlare(e, t, n) {
      if (this.flare.visible = t > .01, !this.flare.visible) return;
      let r = e.r * n * .7;
      this.flare.position.set(e.x + e.dx * e.r * .5, e.y + e.dy * e.r * .5), this.flare.scale.set(r / 64), this.flare.alpha = t * .35, this.flare.zIndex = 1e6
    }
    drawAura(e, t) {
      if (!this.caster.isAlive || this.caster.isRetired || e <= .01) {
        this.aura.hide();
        return
      }
      let n = this.caster.spriteScreenCenter,
        r = this.caster.renderScale,
        i = 10 * e;
      this.aura.draw({
        cx: n.x,
        cy: n.y,
        scaleX: r.x,
        scaleY: r.y,
        texture: this.caster.currentTexture,
        time: this.time,
        power: e,
        pulse: .3,
        sputter: 0,
        windX: -t.dx * i,
        windY: -t.dy * i,
        alpha: 1
      }), this.aura.mesh.zIndex = this.caster.container.zIndex + .001
    }
    emitStreaks(e, t) {
      let n = u(),
        r = this.ds;
      for (this.acc.streaks += e * y.streaks; this.acc.streaks >= 1;) {
        --this.acc.streaks;
        let e = Math.random() < .75,
          i = e ? {
            x: t.x,
            y: t.y
          } : this.caster.spriteScreenCenter,
          a = (Math.random() - .5) * (e ? t.r * 1.6 : 26 * r),
          o = (200 + Math.random() * 160) * r;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: i.x - t.dy * a,
          y: i.y + t.dx * a,
          vx: -t.dx * o,
          vy: -t.dy * o,
          drag: 5,
          life: .1 + Math.random() * .06,
          scaleFrom: .2 * r,
          scaleTo: .05 * r,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .35 ? f.core : Math.random() < .6 ? f.hot : f.body,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: r
        })
      }
    }
    emitSparks(e) {
      let t = u(),
        n = this.ds;
      for (let r = 0; r < y.sparks; r++) {
        let r = Math.atan2(e.dy, e.dx) + (Math.random() - .5) * 2.2,
          i = (180 + Math.random() * 260) * n;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i - 40 * n,
          gravity: 260 * n,
          drag: 2.5,
          life: .22 + Math.random() * .2,
          scaleFrom: .14 * n,
          scaleTo: .02,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .3 ? f.core : Math.random() < .6 ? f.hot : f.body,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: n
        })
      }
    }
  },
  x = armarPuno(e, v);

// The same punch with other rules and other timings (Focus Punch)
function armarPuno(e, v) {
  return {
    ...e,
    ...d({
      tiempos: v
    }),
    bot: {
      wants: (e, {
        d: t,
        player: i
      }) => t <= a(l(e)) + (e.radio ?? 14) + r.bodyRadius + n(i)
    },
    ..._(b, {
      tiempos: v
    })
  };
}
export {
  x as
  default, armarPuno
};
