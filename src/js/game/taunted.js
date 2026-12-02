import {
  t as e
} from "/js/game/textures.js";
import {
  n as t
} from "/js/game/paralysis.js";
var n = {
    black: 526347,
    dark: 1315864,
    grey: 3421757,
    cold: 11187142
  },
  r = {
    smokeRate: 16,
    pulseEvery: .85
  },
  i = new WeakSet,
  a = class {
    ctx;
    target;
    duplicate;
    acc = 0;
    t = 0;
    nextPulse = 0;
    constructor(e, t) {
      this.ctx = e, this.target = t, this.duplicate = i.has(t), this.duplicate || i.add(t)
    }
    update(i) {
      let a = this.target;
      if (this.duplicate || !a.isAlive || !a.isTaunted) return !0;
      if (this.t += i, a.estado === `subsuelo`) return !1;
      let o = t(a),
        s = a.depthScale,
        c = o.y - o.hh * .85,
        l = e();
      for (this.acc += i * r.smokeRate; this.acc >= 1;) {
        --this.acc;
        let e = (Math.random() - .5) * 2;
        this.ctx.fx.smoke.spawn({
          texture: l.puff,
          x: o.x + e * o.hw * .6,
          y: c + Math.random() * 6 * s,
          vx: e * 12 * s,
          vy: -(28 + Math.random() * 26) * s,
          drag: .6,
          life: .8 + Math.random() * .5,
          scaleFrom: .14 * s,
          scaleTo: (.4 + Math.random() * .2) * s,
          alphaFrom: .75,
          alphaTo: 0,
          tint: Math.random() < .65 ? n.black : n.dark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.6,
          depthScale: s
        })
      }
      return this.t >= this.nextPulse && (this.nextPulse = this.t + r.pulseEvery, this.pulse(o.x, c, o.hh, s)), !1
    }
    destroy() {
      this.duplicate || i.delete(this.target)
    }
    pulse(t, r, i, a) {
      let o = e();
      for (let e = 0; e < 10; e++) {
        let s = e / 10 * Math.PI * 2 + Math.random() * .3;
        this.ctx.fx.particles.spawn({
          texture: o.puff,
          x: t + Math.cos(s) * i * .25,
          y: r + Math.sin(s) * i * .12,
          vx: Math.cos(s) * 70 * a,
          vy: Math.sin(s) * 30 * a,
          drag: 3,
          life: .45,
          scaleFrom: .12 * a,
          scaleTo: .3 * a,
          alphaFrom: .7,
          alphaTo: 0,
          tint: n.black,
          rotation: Math.random() * 6.28,
          depthScale: a
        })
      }
      this.ctx.fx.particles.spawn({
        texture: o.ring,
        x: t,
        y: r,
        life: .35,
        scaleFrom: i / 64 * .4,
        scaleTo: i / 64 * 1.3,
        alphaFrom: .35,
        alphaTo: 0,
        tint: n.cold,
        blend: `add`,
        depthScale: a
      })
    }
  };
export {
  a as n, n as t
};
