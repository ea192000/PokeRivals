import {
  rr as e
} from "/js/rules/regions.js";
import {
  t
} from "/js/game/textures.js";
import {
  c as n
} from "/js/rules/rules.js";
import {
  n as r
} from "/js/game/paralysis.js";
import {
  t as i
} from "/js/game/taunted.js";
import {
  n as a,
  t as o
} from "/js/effects/status.js";
import {
  t as s
} from "/js/effects/dark-pulse-art.js";
var c = {
    core: .95,
    trail: 60,
    gesture: 40,
    burst: .38,
    ringPuffs: 22,
    fizzle: .3
  },
  l = class extends a {
    core = new s;
    acc = 0;
    last = null;
    burstAt = null;
    constructor(e, t) {
      super(e, t), this.host.addChild(this.core.mesh)
    }
    destroy() {
      super.destroy(), this.core.destroy()
    }
    cruiseHeight() {
      return 20
    }
    onWindup(e, t) {
      let n = this.mouthScreen(),
        i = n.scale,
        a = r(this.caster);
      this.emitSmoke(e, c.gesture, a.x, a.y - a.hh * .3, a.hw, i, 0, -50), this.core.draw({
        x: n.x,
        y: n.y,
        radius: this.radio * c.core * i * (.3 + .7 * t),
        power: t,
        burst: 0,
        time: this.time,
        alpha: 1
      }), this.core.mesh.zIndex = -this.caster.z + .003
    }
    onFlight(e, t, n) {
      this.last = t;
      let r = t.scale;
      this.core.draw({
        x: t.x,
        y: t.y,
        radius: this.radio * c.core * r,
        power: 1,
        burst: 0,
        time: this.time,
        alpha: 1
      }), this.core.mesh.zIndex = this.zOf(this.pos), this.emitSmoke(e, c.trail, t.x - t.dx * this.radio * r, t.y - t.dy * this.radio * r, this.radio * r * .5, r, -t.dx * 40, -t.dy * 40 - 15)
    }
    onImpact(e, t) {
      let n = this.target;
      if (n && !this.burstAt) {
        let e = r(n);
        this.burstAt = {
          x: e.x,
          y: e.y - e.hh * .55,
          s: n.depthScale
        }, this.ring(this.burstAt.x, this.burstAt.y, e.hh, n.depthScale), this.core.mesh.zIndex = -n.z + .003
      }
      return this.drawBurst(t, c.burst)
    }
    onFizzle(e, t) {
      return !this.burstAt && this.last && (this.burstAt = {
        x: this.last.x,
        y: this.last.y,
        s: this.last.scale
      }), this.drawBurst(t, c.fizzle)
    }
    drawBurst(e, t) {
      let n = this.burstAt,
        r = Math.min(1, e / t);
      return !n || r >= 1 ? (this.core.hide(), !0) : (this.core.draw({
        x: n.x,
        y: n.y,
        radius: this.radio * c.core * n.s * (1 + .6 * r),
        power: 1 - r,
        burst: r,
        time: this.time,
        alpha: 1 - r * r
      }), !1)
    }
    ring(e, n, r, a) {
      let o = t(),
        s = c.ringPuffs;
      for (let t = 0; t < s; t++) {
        let c = t / s * Math.PI * 2 + Math.random() * .25,
          l = Math.sin(c) > 0;
        (l ? this.ctx.fx.particles : this.ctx.fx.smoke).spawn({
          texture: o.puff,
          x: e + Math.cos(c) * r * .3,
          y: n + Math.sin(c) * r * .15,
          vx: Math.cos(c) * 150 * a,
          vy: Math.sin(c) * 60 * a - 20 * a,
          drag: 3.2,
          life: .6 + Math.random() * .3,
          scaleFrom: .22 * a,
          scaleTo: (.6 + Math.random() * .25) * a,
          alphaFrom: l ? .6 : .85,
          alphaTo: 0,
          tint: Math.random() < .6 ? i.black : i.dark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: a
        })
      }
      this.ctx.fx.particles.spawn({
        texture: o.ring,
        x: e,
        y: n,
        life: .4,
        scaleFrom: r / 64 * .5,
        scaleTo: r / 64 * 2.4,
        alphaFrom: .45,
        alphaTo: 0,
        tint: i.cold,
        blend: `add`,
        depthScale: a
      }), this.ctx.fx.shake(4, .12)
    }
    emitSmoke(e, n, r, a, o, s, c, l) {
      let u = t();
      for (this.acc += e * n; this.acc >= 1;) {
        --this.acc;
        let e = Math.random() * Math.PI * 2;
        this.ctx.fx.smoke.spawn({
          texture: u.puff,
          x: r + Math.cos(e) * o,
          y: a + Math.sin(e) * o * .6,
          vx: (c + (Math.random() - .5) * 30) * s,
          vy: (l - Math.random() * 20) * s,
          drag: 1.2,
          life: .5 + Math.random() * .4,
          scaleFrom: .16 * s,
          scaleTo: (.45 + Math.random() * .2) * s,
          alphaFrom: .8,
          alphaTo: 0,
          tint: Math.random() < .65 ? i.black : i.dark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.5,
          depthScale: s
        })
      }
    }
  },
  u = {
    ...e,
    ...n(`taunt`),
    ...o(l, `taunt`)
  };
export {
  u as
  default
};
