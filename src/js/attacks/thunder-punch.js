import {
  Go as e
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
  x as o
} from "/js/rules/rules.js";
import {
  n as s
} from "/js/game/visual-random.js";
import {
  n as c
} from "/js/game/paralysis.js";
import {
  n as l
} from "/js/game/thunder-shaders.js";
import {
  n as u,
  t as d
} from "/js/game/electric-arcs.js";
import {
  t as f
} from "/js/effects/elemental-punch.js";
import {
  t as p
} from "/js/effects/punch.js";
import {
  t as m
} from "/js/effects/hyper-beam-shader.js";
import {
  t as h
} from "/js/effects/element-fist.js";
var g = {
    white: 16777215,
    yellow: 16769354,
    amber: 15764490,
    sparks: [16777215, 16774832, 16769354]
  },
  _ = {
    stop: .07,
    vanish: .12,
    orbRadius: 1.6,
    orbTime: .42,
    blastArcs: 7,
    blastReach: 3.1,
    blastTime: .3,
    scorchRadius: 24,
    ringTime: .18,
    scorchHold: .9,
    scorchFade: 1,
    fizzle: .22,
    crackle: .05,
    gather: 120,
    trail: 120
  },
  v = class extends f {
    fist = new h(`electric`);
    arcs;
    blastArcs;
    orb = new m;
    floor = new l;
    acc = {
      gather: 0,
      trail: 0
    };
    chargeP = 0;
    tick = -1;
    picks = [];
    end = null;
    exploded = -1;
    floorAt = null;
    blastAngles = [];
    constructor(e, t) {
      super(e, t, 16773792), this.host.addChild(this.fist.mesh), this.arcs = new u(this.host, 12), this.blastArcs = new u(e.fx.world, 10, void 0, {
        ...d,
        probRama: .75,
        probRamita: .5
      }), e.fx.floor.addChild(this.floor.mesh), this.orb.mesh.tint = 16769126, e.fx.world.addChild(this.orb.mesh), this.start()
    }
    onCharge(e, r, i) {
      this.chargeP = i;
      let a = t(n(i, 0, .8), 1.6);
      this.drawFist(r, {
        power: a,
        smear: 0,
        burst: 0,
        heat: .2 + .6 * i,
        alpha: 1
      }), this.arcs.begin(), this.crackleFist(r, 1 + Math.round(i), .6 + .4 * i, .7 + .3 * i), this.crackleBody(1), this.emitGather(e, r, i)
    }
    onLunge(e, t, n) {
      let r = Math.sin(Math.min(1, n * 1.4) * Math.PI * .5);
      this.drawFist(t, {
        power: 1,
        smear: r,
        burst: 0,
        heat: .8,
        alpha: 1
      }), this.arcs.begin(), this.crackleFist(t, 2, .9, 1), this.emitTrail(e, t)
    }
    onStrike(e, t, n, r) {
      t && t.dano > 0 && e.flashTint(16774832, .2), this.end = {
        at: this.time,
        o: r,
        kind: `hit`,
        target: e
      }, this.floorAt = n, this.ctx.fx.shake(6, .12), this.ctx.fx.flash(g.white, .22, .07)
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
      }, this.sparks(e.x, e.y, e.s, 14, 160)
    }
    updateAfter() {
      let e = !1;
      return this.end && (this.arcs.begin(), e = this.updateEnd() || e), e = this.updateBlast() || e, e = this.updateFloor() || e, e
    }
    dispose() {
      this.fist.destroy(), this.arcs.destroy(), this.blastArcs.destroy(), this.orb.destroy(), this.floor.destroy()
    }
    updateEnd() {
      let e = this.end;
      if (!e) return !1;
      let t = this.time - e.at,
        n = e.o,
        r = _;
      if (e.kind === `hit`) {
        if (t < r.stop) {
          let i = t / r.stop;
          return this.drawFist(n, {
            power: 1,
            smear: 0,
            burst: .12 * i,
            heat: 1,
            alpha: 1
          }), this.crackleFist(n, 2, 1, 1), this.crackleInto(n, e.target), !0
        }
        this.exploded < 0 && this.explode(n);
        let a = i((t - r.stop) / r.vanish);
        return a >= 1 ? (this.fist.hide(), !1) : (this.drawFist(n, {
          power: 1,
          smear: 0,
          burst: .12 + .88 * a,
          heat: 1,
          alpha: 1 - a
        }), !0)
      }
      let a = e.kind === `miss` ? r.fizzle : r.fizzle * .7,
        o = i(t / a);
      return o >= 1 ? (this.fist.hide(), !1) : (this.drawFist(n, {
        power: 1 - .3 * o,
        smear: 0,
        burst: .6 * o,
        heat: .5 * (1 - o),
        alpha: (1 - o) * (.6 + .4 * Math.random())
      }), e.kind === `miss` && this.groundArcs(n, 1 - o), !0)
    }
    explode(e) {
      this.exploded = this.time;
      let t = _.blastArcs,
        n = Math.atan2(e.dy, e.dx);
      this.blastAngles = Array.from({
        length: t
      }, (e, r) => r < 2 ? n + (r - .5) * .7 : r / t * Math.PI * 2 + Math.random() * .5), this.ctx.fx.shake(10, .3), this.ctx.fx.flash(g.yellow, .22, .12), this.sparks(e.x, e.y, e.s, 70, 360)
    }
    updateBlast() {
      let e = this.end;
      if (this.exploded < 0 || !e) return !1;
      let t = _,
        n = this.time - this.exploded,
        a = e.o,
        o = n / t.orbTime;
      o < 1 ? this.orb.draw({
        x: a.x,
        y: a.y,
        radius: a.r * t.orbRadius * (.55 + .45 * r(i(o * 3))),
        time: this.time,
        spin: 6,
        flow: -5,
        erode: o ** .8,
        bright: .8 * (1 - o * o),
        ring: r(i(o * 1.5)) * .85,
        rays: .5
      }) : this.orb.hide();
      let s = n / t.blastTime;
      if (this.blastArcs.begin(), s < 1) {
        let e = r(i(s * 2.5)),
          o = Math.floor(n / t.crackle);
        this.blastAngles.forEach((n, r) => {
          if (Math.random() < s * .4) return;
          let i = a.r * t.blastReach * (.75 + .25 * (r * 37 % 7) / 6) * e;
          this.blastArcs.draw(r * 3 + o, {
            ax: a.x,
            ay: a.y,
            bx: a.x + Math.cos(n) * i,
            by: a.y + Math.sin(n) * i * .8,
            half: a.r * .32 * (1 - s * .5),
            stroke: 1 - s * .6
          })
        })
      }
      return o < 1 || s < 1
    }
    updateFloor() {
      let e = this.floorAt;
      if (!e || this.exploded < 0) return !1;
      let t = _,
        n = this.time - this.exploded,
        a = i((n - t.scorchHold) / t.scorchFade);
      return a >= 1 ? (this.floor.mesh.visible = !1, !1) : (this.floor.draw({
        center: e,
        radio: t.scorchRadius,
        camX: this.ctx.fx.camX,
        heat: Math.exp(-n / .25),
        ring: Math.max(0, 1 - n / .45),
        ringR: t.scorchRadius * r(i(n / t.ringTime)),
        flash: Math.max(0, 1 - n / .2),
        fade: a,
        alpha: 1
      }), !0)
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
      }), this.sortFist(this.fist.mesh, e), this.arcs.setZ(this.fist.mesh.zIndex + 1e-4)
    }
    repick(e) {
      let t = Math.floor(this.time / _.crackle);
      t === this.tick && this.picks.length >= e || (this.tick = t, this.picks = Array.from({
        length: e
      }, () => Math.floor(Math.random() * 1e3)))
    }
    crackleFist(e, t, n, r) {
      this.repick(8);
      for (let i = 0; i < t; i++) {
        let t = this.picks[i] ?? i,
          a = t % 360 / 360 * Math.PI * 2,
          o = e.r * .55,
          s = e.r * (.9 + n * (.4 + (t >> 3) % 10 / 16));
        this.arcs.draw(t, {
          ax: e.x + Math.cos(a) * o,
          ay: e.y + Math.sin(a) * o,
          bx: e.x + Math.cos(a) * s - e.dx * e.r * .3,
          by: e.y + Math.sin(a) * s - e.dy * e.r * .3,
          half: e.r * .11,
          stroke: r
        })
      }
    }
    crackleBody(e) {
      if (!this.caster.isAlive) return;
      let t = c(this.caster);
      for (let n = 0; n < e; n++) {
        let e = this.picks[4 + n] ?? n,
          r = e % 97 / 97 * Math.PI * 2,
          i = r + 1.2 + e % 13 / 13 * 1.5;
        this.arcs.draw(e + 5, {
          ax: t.x + Math.cos(r) * t.hw,
          ay: t.y + Math.sin(r) * t.hh,
          bx: t.x + Math.cos(i) * t.hw * .9,
          by: t.y + Math.sin(i) * t.hh * .9,
          half: 2.4 * this.caster.depthScale,
          stroke: .5 + .4 * this.chargeP
        })
      }
    }
    crackleInto(e, t) {
      if (!t || !t.isAlive) return;
      let n = c(t);
      for (let t = 0; t < 3; t++) {
        let r = this.picks[t] ?? t,
          i = n.x + (r % 11 / 10 * 2 - 1) * n.hw * .8,
          a = n.y + (r % 7 / 6 * 2 - 1) * n.hh * .7;
        this.arcs.draw(r + 9, {
          ax: e.x,
          ay: e.y,
          bx: i,
          by: a,
          half: e.r * .22,
          stroke: 1
        })
      }
    }
    groundArcs(e, t) {
      this.repick(4);
      let n = this.caster.feetScreenPoint.y;
      for (let r = 0; r < 2; r++) {
        let i = this.picks[r] ?? r,
          a = (i % 9 / 8 * 2 - 1) * e.r * 1.4;
        this.arcs.draw(i, {
          ax: e.x,
          ay: e.y,
          bx: e.x + a,
          by: Math.max(e.y + e.r, n + 2),
          half: e.r * .18,
          stroke: t
        })
      }
    }
    emitGather(e, t, n) {
      let r = a(),
        i = t.s;
      for (this.acc.gather += e * _.gather * (.5 + n); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          n = t.r * (2 + Math.random() * 1.8),
          a = .12 + Math.random() * .08;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n * .85,
          vx: -Math.cos(e) * n / a,
          vy: -Math.sin(e) * n * .85 / a,
          life: a,
          scaleFrom: .12 * i,
          scaleTo: .05 * i,
          alphaFrom: .6,
          alphaTo: 1,
          tint: s(g.sparks),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.4,
          depthScale: i
        })
      }
    }
    emitTrail(e, t) {
      let n = a(),
        r = t.s;
      for (this.acc.trail += e * _.trail; this.acc.trail >= 1;) {
        --this.acc.trail;
        let e = (Math.random() - .5) * t.r * 1.4,
          i = t.r * (.5 + Math.random() * 1.2);
        this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: t.x - t.dx * i - t.dy * e,
          y: t.y - t.dy * i + t.dx * e,
          vx: -t.dx * 60 * r,
          vy: -t.dy * 60 * r,
          drag: 5,
          life: .18 + Math.random() * .1,
          scaleFrom: .22 * r,
          scaleTo: .04 * r,
          tint: s(g.sparks),
          blend: `add`,
          depthScale: r
        })
      }
    }
    sparks(e, t, n, r, i) {
      let o = a();
      this.ctx.fx.particles.burst(r, () => {
        let r = Math.random() * Math.PI * 2,
          a = (.3 + Math.random() * .7) * i * n;
        return {
          texture: o.streak,
          x: e,
          y: t,
          vx: Math.cos(r) * a,
          vy: Math.sin(r) * a - 60 * n,
          gravity: 420 * n,
          drag: 1.5,
          life: .25 + Math.random() * .3,
          scaleFrom: (.14 + Math.random() * .12) * n,
          scaleTo: .03 * n,
          alphaFrom: 1,
          alphaTo: .3,
          tint: s(g.sparks),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: n
        }
      })
    }
  },
  y = {
    ...e,
    ...o({
      animCarga: `Shock`
    }),
    ...p(v, {
      animCarga: `Shock`
    })
  };
export {
  y as
  default
};
