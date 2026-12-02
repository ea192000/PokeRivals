import {
  ar as e,
  ja as t
} from "/js/rules/regions.js";
import "/js/game/curves.js";
import {
  s as n
} from "/js/engine/filter.js";
import {
  t as r
} from "/js/game/textures.js";
import {
  c as i
} from "/js/rules/rules.js";
import {
  n as a
} from "/js/game/visual-random.js";
import {
  n as o
} from "/js/game/paralysis.js";
import {
  n as s
} from "/js/game/electric-arcs.js";
import {
  n as c,
  t as l
} from "/js/effects/status.js";
var u = {
    yellow: 16769354,
    glow: 16761370,
    spark: [16777215, 16773754, 16764928]
  },
  d = {
    frontArcs: 4,
    upArcs: 3,
    trailArcs: 4,
    trailLength: 70,
    upHeight: 30,
    flicker: .045,
    sparks: 70,
    wrapArcs: 6,
    wrap: .55,
    wrapSparks: 46,
    fizzle: .35
  },
  f = class extends c {
    arcs;
    glow;
    flickerAt = 0;
    picks = [];
    jitter = [];
    acc = 0;
    last = null;
    constructor(e, t) {
      super(e, t);
      let i = this.caster;
      this.arcs = new s(this.host, 12), this.glow = new n(r().glow), this.glow.anchor.set(.5), this.glow.blendMode = `add`, this.glow.tint = u.glow, this.glow.visible = !1, this.host.addChild(this.glow), i.flashTint(u.yellow, .25)
    }
    destroy() {
      super.destroy(), this.arcs.destroy(), this.glow.destroy()
    }
    cruiseHeight() {
      return 0
    }
    onWindup(e, t) {
      this.arcs.begin();
      let n = o(this.caster);
      this.reflicker(6);
      for (let e = 0; e < 2; e++) {
        let r = (this.jitter[e] ?? 0) * Math.PI * 2,
          i = r + 1.6 + (this.jitter[e + 2] ?? 0) * 1.5;
        this.arcs.draw(this.picks[e] ?? e, {
          ax: n.x + Math.cos(r) * n.hw,
          ay: n.y + Math.sin(r) * n.hh,
          bx: n.x + Math.cos(i) * n.hw,
          by: n.y + Math.sin(i) * n.hh,
          half: 7 * this.caster.depthScale,
          stroke: .6 + .4 * t
        })
      }
      this.arcs.setZ(-this.caster.z + .003), this.emitSparks(e, n.x, n.y, n.hw, this.caster.depthScale, 30)
    }
    onFlight(e, t, n) {
      this.last = t, this.drawFront(t, 1), this.emitSparks(e, t.x, t.floorY, this.radio * t.scale, t.scale, d.sparks)
    }
    onImpact(e, t) {
      if (!this.affected) return this.onFizzle(e, t);
      let n = d,
        r = this.target;
      if (this.arcs.begin(), this.glow.visible = !1, !r || !r.isAlive || t >= n.wrap) return t >= n.wrap;
      let i = 1 - t / n.wrap,
        a = o(r),
        s = r.depthScale;
      this.reflicker(n.wrapArcs * 2);
      let c = Math.min(1, t / .15);
      for (let e = 0; e < n.wrapArcs; e++) {
        let t = (this.jitter[e] ?? 0) * Math.PI * 2,
          r = t + 1.2 + (this.jitter[e + n.wrapArcs] ?? 0) * 2,
          o = a.y + a.hh * (1 - 2 * c * (this.jitter[e] ?? .5));
        this.arcs.draw(this.picks[e] ?? e, {
          ax: a.x + Math.cos(t) * a.hw * 1.1,
          ay: o,
          bx: a.x + Math.cos(r) * a.hw * 1.1,
          by: a.y + Math.sin(r) * a.hh,
          half: 8 * s,
          stroke: i
        })
      }
      return this.arcs.setZ(-r.z + .003), t <= e + 1e-6 && this.burstOn(r), this.emitSparks(e, a.x, a.y, a.hw, s, n.wrapSparks * i), !1
    }
    onFizzle(e, t) {
      let n = d,
        r = this.last;
      return this.arcs.begin(), r && t < n.fizzle ? this.drawFront(r, 1 - t / n.fizzle) : this.glow.visible = !1, t >= n.fizzle
    }
    drawFront(e, n) {
      let r = d,
        i = this.ctx.fx.camX,
        a = e.scale;
      this.arcs.begin(), this.reflicker(r.frontArcs + r.upArcs + r.trailArcs);
      let o = -this.dir.z,
        s = this.dir.x,
        c = (e, n = 0) => {
          let r = (this.jitter[0] ?? 0) * 4 - n,
            a = t(this.pos.x + o * this.radio * e + this.dir.x * r, this.pos.z + s * this.radio * e + this.dir.z * r, i);
          return {
            x: a.sx,
            y: a.sy
          }
        },
        l = Math.min(r.trailLength, Math.hypot(this.pos.x - this.origin.x, this.pos.z - this.origin.z));
      for (let e = 0; e < r.trailArcs; e++) {
        let t = (e + .5) / r.trailArcs * 2 - 1 + ((this.jitter[e + 6] ?? .5) - .5) * .3,
          i = l * (.05 + (this.jitter[e + 3] ?? 0) * .2),
          o = l * (.55 + (this.jitter[e + 5] ?? 0) * .45),
          s = c(t * .8, i),
          u = c(t * .5, o);
        this.arcs.draw(this.picks[r.frontArcs + r.upArcs + e] ?? e, {
          ax: s.x,
          ay: s.y,
          bx: u.x,
          by: u.y,
          half: 7 * a,
          stroke: n * .8
        })
      }
      for (let e = 0; e < r.frontArcs; e++) {
        let t = -1 + e / r.frontArcs * 2 - .15,
          i = t + 2 / r.frontArcs + .3,
          o = c(Math.max(-1, t)),
          s = c(Math.min(1, i)),
          l = (this.jitter[e + 1] ?? 0) * 6 * a;
        this.arcs.draw(this.picks[e] ?? e, {
          ax: o.x,
          ay: o.y - l,
          bx: s.x,
          by: s.y - l * .5,
          half: 9 * a,
          stroke: n
        })
      }
      for (let e = 0; e < r.upArcs; e++) {
        let t = c(((this.jitter[e + 4] ?? .5) - .5) * 1.8),
          i = r.upHeight * a * (.5 + (this.jitter[e + 2] ?? .5) * .7);
        this.arcs.draw(this.picks[r.frontArcs + e] ?? e, {
          ax: t.x,
          ay: t.y,
          bx: t.x + ((this.jitter[e] ?? .5) - .5) * 10 * a,
          by: t.y - i,
          half: 6 * a,
          stroke: n * .85
        })
      }
      this.arcs.setZ(this.zOf(this.pos));
      let u = c(0),
        f = c(0, l * .6),
        p = c(-1),
        m = c(1),
        h = Math.hypot(u.x - f.x, u.y - f.y),
        g = Math.hypot(m.x - p.x, m.y - p.y);
      this.glow.visible = !0, this.glow.position.set((u.x + f.x) / 2, (u.y + f.y) / 2 - 4 * a), this.glow.rotation = h > 1 ? Math.atan2(u.y - f.y, u.x - f.x) : 0, this.glow.scale.set((h + this.radio * a * 2.2) / 128, Math.max(g, this.radio * a) * 1.4 / 128), this.glow.alpha = .6 * n, this.glow.zIndex = this.zOf(this.pos) - .001
    }
    reflicker(e) {
      this.time < this.flickerAt && this.picks.length >= e || (this.flickerAt = this.time + d.flicker, this.picks = Array.from({
        length: e
      }, () => Math.floor(Math.random() * 12)), this.jitter = Array.from({
        length: e * 2 + 4
      }, () => Math.random()))
    }
    burstOn(e) {
      let t = o(e),
        n = e.depthScale,
        i = r();
      this.ctx.fx.particles.spawn({
        texture: i.glow,
        x: t.x,
        y: t.y,
        life: .25,
        scaleFrom: t.hh / 64 * 2.4,
        scaleTo: t.hh / 64 * 1.2,
        alphaFrom: .9,
        alphaTo: 0,
        tint: u.yellow,
        blend: `add`,
        depthScale: n
      }), this.ctx.fx.particles.spawn({
        texture: i.ring,
        x: t.x,
        y: t.y + t.hh * .6,
        life: .3,
        scaleFrom: t.hh / 64 * .6,
        scaleTo: t.hh / 64 * 2.6,
        alphaFrom: .9,
        alphaTo: 0,
        tint: u.yellow,
        blend: `add`,
        depthScale: n
      }), this.ctx.fx.flash(16774084, .14, .1), this.ctx.fx.shake(3, .1)
    }
    emitSparks(e, t, n, i, o, s) {
      let c = r();
      for (this.acc += e * s; this.acc >= 1;) {
        --this.acc;
        let e = -Math.PI / 2 + (Math.random() - .5) * 2,
          r = (60 + Math.random() * 140) * o;
        this.ctx.fx.particles.spawn({
          texture: c.streak,
          x: t + (Math.random() - .5) * i * 2,
          y: n - Math.random() * 4 * o,
          vx: Math.cos(e) * r,
          vy: Math.sin(e) * r,
          gravity: 500 * o,
          drag: 1,
          life: .16 + Math.random() * .18,
          scaleFrom: .15 * o,
          scaleTo: .03 * o,
          alphaFrom: 1,
          alphaTo: 0,
          tint: a(u.spark),
          blend: `add`,
          faceVelocity: !0,
          stretch: .7,
          depthScale: o
        })
      }
    }
  },
  p = {
    ...e,
    ...i(`thunder-wave`),
    ...l(f, `thunder-wave`)
  };
export {
  p as
  default
};
