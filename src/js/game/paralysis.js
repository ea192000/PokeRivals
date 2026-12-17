import { azarConSemilla as t } from "/js/arenas/common/pixels.js";
import {
  c as e
} from "/js/game/curves.js";
import {
  t as n
} from "/js/game/textures.js";
import {
  n as r
} from "/js/engine/canvas-renderer.js";
import {
  n as i
} from "/js/game/visual-random.js";
import {
  r as a,
  t as o
} from "/js/game/lightning-path.js";
var s = {
    core: 16777215,
    yellow: 16769354,
    glow: 16761370,
    rim: 15764490,
    tint: 16773754,
    spark: [16777215, 16770688, 16765503]
  },
  c = {
    every: {
      min: .18,
      max: .45
    },
    life: {
      min: .07,
      max: .11
    },
    flicker: .035,
    jolt: .3,
    joltArcs: 4,
    joltTint: .16,
    shiver: .04,
    shiverAmount: .06,
    sparkRate: 5
  };

function l(e) {
  let t = e.feetScreenPoint,
    n = e.spriteScreenCenter,
    r = e.renderScale,
    i = e.currentTexture.frame,
    a = n.y - i.height / 2 * Math.abs(r.y),
    o = Math.max(6, (t.y - a) * .5 * .78),
    s = Math.max(6, Math.min(o * .85, i.width / 2 * Math.abs(r.x) * .7));
  return {
    x: n.x,
    y: t.y - o * 1.05,
    hw: s,
    hh: o
  }
}
var u = new WeakSet,
  d = class {
    ctx;
    target;
    g = new r;
    rng = t(Math.floor(Math.random() * 1e9));
    duplicate;
    jolts;
    t = 0;
    nextArc = 0;
    flickerAt = 0;
    joltUntil = -1;
    shivering = !1;
    sparkAcc = 0;
    arcs = [];
    constructor(e, t) {
      this.ctx = e, this.target = t, this.jolts = t.paralysisJolts, this.duplicate = u.has(t), this.duplicate || (u.add(t), e.fx.world.addChild(this.g))
    }
    update(t) {
      let n = this.target;
      if (this.duplicate || !n.isAlive || !n.isParalyzed) return !0;
      this.t += t, this.g.clear(), n.paralysisJolts !== this.jolts && (this.jolts = n.paralysisJolts, this.jolt());
      let r = n.estado === `subsuelo`;
      !r && this.t >= this.nextArc && (this.nextArc = this.t + e(c.every.min, c.every.max, this.rng()), this.arcs.push({
        until: this.t + e(c.life.min, c.life.max, this.rng()),
        points: this.bodyArc()
      }));
      let i = this.t < this.joltUntil;
      if (this.arcs = this.arcs.filter(e => e.until > this.t), this.t >= this.flickerAt) {
        this.flickerAt = this.t + c.flicker;
        for (let e of this.arcs) e.points = this.bodyArc()
      }
      if (!r) {
        let e = n.depthScale;
        for (let t of this.arcs) this.strokeArc(t.points, (i ? 2.6 : 1.8) * e);
        this.emitSparks(t, i)
      }
      return this.shiver(i && !r), !1
    }
    destroy() {
      this.duplicate || (u.delete(this.target), this.stopShiver(), this.g.destroy())
    }
    jolt() {
      let e = this.target;
      if (this.joltUntil = this.t + c.jolt, e.flashTint(s.tint, c.joltTint), e.estado === `subsuelo`) return;
      for (let e = 0; e < c.joltArcs; e++) this.arcs.push({
        until: this.joltUntil,
        points: this.bodyArc()
      });
      let t = n(),
        r = e.depthScale,
        a = l(e);
      this.ctx.fx.particles.burst(12, () => {
        let e = Math.random() * Math.PI * 2,
          n = (70 + Math.random() * 90) * r;
        return {
          texture: t.streak,
          x: a.x,
          y: a.y,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n,
          drag: 3,
          life: .18 + Math.random() * .12,
          scaleFrom: .2 * r,
          scaleTo: .05 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i(s.spark),
          blend: `add`,
          faceVelocity: !0,
          stretch: .7,
          depthScale: r
        }
      })
    }
    bodyArc() {
      let e = l(this.target),
        t = () => {
          let t = this.rng() * Math.PI * 2,
            n = .55 + .4 * this.rng();
          return {
            x: e.x + Math.cos(t) * e.hw * n,
            y: e.y + Math.sin(t) * e.hh * n
          }
        },
        n = t(),
        r = t();
      for (let i = 0; i < 3 && Math.hypot(r.x - n.x, r.y - n.y) < e.hh * .6; i++) r = t();
      return o(this.rng, n, r, e.hh * .2, 3)
    }
    strokeArc(e, t) {
      e.length < 2 || (this.g.poly(a(e, t * 2.8), !0).fill({
        color: s.glow,
        alpha: .4
      }), this.g.poly(a(e, t * 1.75, .25), !0).fill({
        color: s.rim,
        alpha: 1
      }), this.g.poly(a(e, t * 1.35, .25), !0).fill({
        color: s.yellow,
        alpha: 1
      }), this.g.poly(a(e, t * .55, .3), !0).fill({
        color: s.core,
        alpha: 1
      }))
    }
    emitSparks(e, t) {
      let r = n(),
        a = this.target,
        o = a.depthScale,
        u = l(a);
      for (this.sparkAcc += e * c.sparkRate * (t ? 4 : 1); this.sparkAcc >= 1;) {
        --this.sparkAcc;
        let e = Math.random() * Math.PI * 2;
        this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: u.x + Math.cos(e) * u.hw,
          y: u.y + Math.sin(e) * u.hh,
          vx: (Math.random() - .5) * 30 * o,
          vy: -(10 + Math.random() * 30) * o,
          drag: 2,
          life: .15 + Math.random() * .15,
          scaleFrom: .1 * o,
          scaleTo: .02 * o,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i(s.spark),
          blend: `add`,
          depthScale: o
        })
      }
    }
    shiver(e) {
      let t = this.target;
      if (!e || t.isLocked) {
        this.stopShiver();
        return
      }
      this.shivering = !0;
      let n = Math.floor(this.t / c.shiver) % 2 == 0 ? 1 : -1;
      t.setSquash(1 - n * c.shiverAmount * .5, 1 + n * c.shiverAmount)
    }
    stopShiver() {
      this.shivering && (this.shivering = !1, !this.target.isLocked && this.target.isAlive && this.target.setSquash(1))
    }
  };
export {
  l as n, d as t
};
