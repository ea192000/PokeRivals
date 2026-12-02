import {
  nr as e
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
  a as i,
  c as a,
  l as o,
  n as s,
  o as c,
  s as l,
  t as u
} from "/js/game/toxic-fx.js";
import {
  n as d,
  t as f
} from "/js/effects/status.js";
var p = {
    gather: 70,
    puffs: 90,
    puffSize: .034,
    drips: 10,
    cloudPuffs: 34,
    cloudLife: 1.2,
    swirl: 45,
    impact: .75,
    fizzle: .6
  },
  m = class extends d {
    acc = {
      gather: 0,
      puff: 0,
      drip: 0,
      swirl: 0
    };
    last = null;
    burstDone = !1;
    constructor(e, t) {
      super(e, t), this.caster.flashTint(s.magenta, .3)
    }
    onWindup(e, t) {
      let n = this.mouthScreen(),
        r = n.scale;
      for (this.acc.gather += e * p.gather; this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          t = (26 + Math.random() * 18) * r,
          i = .22 + Math.random() * .1;
        o(this.ctx.fx, {
          x: n.x + Math.cos(e) * t,
          y: n.y + Math.sin(e) * t * .7,
          vx: -Math.cos(e) * t / i,
          vy: -Math.sin(e) * t * .7 / i,
          from: .22 * r,
          to: .08 * r,
          life: i,
          alpha: .6,
          depth: r,
          drag: 0,
          front: Math.random() < .5
        })
      }
      a(this.ctx.fx, {
        x: n.x,
        y: n.y,
        tamano: (.12 + .3 * t) * r,
        vida: .06,
        alfa: .6,
        profundidad: r
      })
    }
    onFlight(e, t, n) {
      this.last = t;
      let r = t.scale,
        i = this.radio * r,
        s = this.ctx.fx;
      for (this.acc.puff += e * p.puffs; this.acc.puff >= 1;) {
        --this.acc.puff;
        let e = Math.random() * Math.PI * 2,
          n = Math.sqrt(Math.random()) * .75,
          a = 30 + Math.random() * 60,
          c = this.radio * p.puffSize;
        o(s, {
          x: t.x + Math.cos(e) * i * n,
          y: t.y + Math.sin(e) * i * n * .8,
          vx: (-t.dx * a + (Math.random() - .5) * 30) * r,
          vy: (-t.dy * a - 10 - Math.random() * 20) * r,
          from: c * .7 * r,
          to: c * (1.5 + Math.random() * .7) * r,
          life: .45 + Math.random() * .35,
          alpha: .62,
          depth: r,
          drag: 1.6,
          front: Math.random() < .4,
          tint: Math.random() < .15 ? u.light : void 0
        })
      }
      for (a(s, {
          x: t.x,
          y: t.y,
          tamano: this.radio / 26 * r,
          vida: .08,
          alfa: .55,
          profundidad: r
        }), this.acc.drip += e * p.drips; this.acc.drip >= 1;) --this.acc.drip, c(s, t.x + (Math.random() - .5) * i, t.y + i * .3, r, {
        count: 1,
        angle: Math.PI / 2,
        spread: .6,
        speedMin: 20,
        speedMax: 60,
        sizeMin: .1,
        sizeMax: .18,
        gravity: 420,
        life: .5
      });
      n < 1 && a(s, {
        x: t.x,
        y: t.y,
        tamano: .5 * r,
        vida: .15,
        alfa: .6,
        profundidad: r
      })
    }
    onImpact(e, t) {
      let n = this.target,
        i = this.ctx.fx;
      if (n && !this.burstDone && (this.burstDone = !0, this.burst(n)), n && n.isAlive && t < p.impact * .8) {
        let t = r(n),
          a = n.depthScale;
        for (this.acc.swirl += e * p.swirl; this.acc.swirl >= 1;) {
          --this.acc.swirl;
          let e = this.time * 6 + Math.random() * 1.2;
          o(i, {
            x: t.x + Math.cos(e) * t.hw * 1.3,
            y: t.y + Math.sin(e) * t.hh * .6,
            vx: -Math.sin(e) * 90 * a,
            vy: Math.cos(e) * 40 * a - 15 * a,
            from: .2 * a,
            to: .5 * a,
            life: .5,
            alpha: .55,
            depth: a,
            drag: 2,
            front: Math.sin(e) > 0
          })
        }
      }
      return t >= p.impact
    }
    onFizzle(e, t) {
      if (this.last) {
        let e = this.last;
        l(this.ctx.fx, {
          x: e.x,
          y: e.y,
          radius: this.radio * e.scale * 1.2,
          depth: e.scale,
          count: 14,
          life: .7,
          alpha: .45
        }), this.last = null
      }
      return t >= p.fizzle
    }
    burst(e) {
      let n = r(e),
        o = e.depthScale,
        u = this.ctx.fx;
      l(u, {
        x: n.x,
        y: n.y + n.hh * .4,
        radius: Math.max(n.hw, n.hh) * 1.9,
        depth: o,
        count: p.cloudPuffs,
        life: p.cloudLife,
        alpha: .7
      }), a(u, {
        x: n.x,
        y: n.y,
        tamano: n.hh / 40 * 2.4,
        vida: .4,
        alfa: .8,
        profundidad: o
      }), u.particles.spawn({
        texture: t().ring,
        x: n.x,
        y: n.y,
        life: .4,
        scaleFrom: n.hh / 64 * .8,
        scaleTo: n.hh / 64 * 3.2,
        alphaFrom: .9,
        alphaTo: 0,
        tint: s.magenta,
        blend: `add`,
        depthScale: o
      }), c(u, n.x, n.y, o, {
        count: 18,
        angle: -Math.PI / 2,
        spread: Math.PI * 1.6,
        speedMin: 90,
        speedMax: 220,
        sizeMin: .14,
        sizeMax: .3,
        lift: 60,
        stretch: 1.8
      }), i(u, n.x, n.y, o, 16, n.hw * 1.2 / o, .4), e.flashTint(s.magenta, .35), u.flash(s.bright, .12, .12)
    }
  },
  h = {
    ...e,
    ...n(`toxic`),
    ...f(m, `toxic`)
  };
export {
  h as
  default
};
