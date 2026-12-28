import {
  Yo as e,
  ei as t,
  ja as n,
  uo as r
} from "/js/rules/regions.js";
import {
  c as i,
  l as a,
  o
} from "/js/game/curves.js";
import {
  t as s
} from "/js/game/textures.js";
import {
  n as c
} from "/js/engine/canvas-renderer.js";
import {
  n as l,
  t as u
} from "/js/game/floor-shapes.js";
import {
  _t as d,
  a as f
} from "/js/rules/rules.js";
import {
  n as p
} from "/js/game/visual-random.js";
import {
  a as m,
  i as h,
  r as g
} from "/js/effects/flamethrower-shared.js";
import {
  n as _
} from "/js/effects/flame-stream.js";
import {
  t as v
} from "/js/effects/fire-torpedo.js";
import {
  a as y,
  d as b,
  f as x,
  i as S,
  l as C,
  n as w,
  r as T,
  s as E
} from "/js/effects/charge-shared.js";
import {
  t as D
} from "/js/effects/loading.js";
import {
  t as O
} from "/js/effects/fire-burst.js";
import {
  t as k
} from "/js/effects/fire-cloak.js";
import {
  zoneScale
} from "/js/effects/range.js";
var A = {
    embers: [16765503, 16754219, 16742938],
    smoke: 3484455,
    heat: 16742938,
    ring: 16761963,
    flash: 16747069,
    recoil: 16757370
  },
  j = {
    ignite: d.aviso,
    impact: d.impacto,
    recoverHit: d.recuperaGolpe,
    recoverMiss: d.recuperaFallo,
    tailMin: 1.4,
    tailMax: 3.4,
    tailGrowth: 60,
    stretchIn: .12,
    radiusOfFrame: .32,
    glowTrail: 40,
    burstRadius: 48,
    scorchRadius: 16
  },
  M = {
    embers: 70,
    smoke: 10,
    ignite: 60
  },
  N = class extends w {
    alcance;
    cloak = new k;
    torpedo = new v;
    glow = new _;
    scorch = new h;
    burst = new O;
    marks = new c;
    acc = {
      embers: 0,
      smoke: 0,
      ignite: 0
    };
    time = 0;
    traveled = 0;
    rushStart = 0;
    fadeFrom = 0;
    burstAt = {
      x: 0,
      z: 0
    };
    burstAltura = 0;
    burstStart = -1;
    fireOutAt = 0;
    hit = null;
    constructor(e, t) {
      super(e, t), this.alcance = t.alcance, this.zone = zoneScale(this.caster), e.fx.floor.addChild(this.scorch.mesh, this.glow.mesh, this.marks), e.fx.world.addChild(this.cloak.mesh, this.torpedo.mesh, this.burst.mesh)
    }
    get phase() {
      return this.regla.nombreDeFase
    }
    update(e) {
      this.time += e, this.marks.clear();
      let n = this.regla.fase;
      (n === `carrera` || n === `impacto`) && (this.traveled = t(this.origin, this.pos), this.caster.isAlive && this.caster.reproject());
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a, e.dano ?? 0);
      if (this.ahogado) return !0;
      switch (this.phase) {
        case `ignite`:
          this.updateIgnite(e);
          break;
        case `rush`:
          this.drawRush(e);
          break;
        case `impact`:
          this.updateImpact();
          break;
        case `recover`:
          this.updateRecover()
      }
      return this.drawBurst(), this.drawScorch(), n === `fin` && this.soltarOyente(), n === `fin` && this.time - this.fireOutAt >= g && this.burstDone()
    }
    destroy() {
      this.soltarOyente(), this.ctx.fx.heat.set(this, null), this.cloak.destroy(), this.torpedo.destroy(), this.glow.destroy(), this.scorch.destroy(), this.burst.destroy(), this.marks.destroy()
    }
    alFase(e, t, n) {
      switch (e) {
        case `ahogo`:
          this.ahogado = !0;
          break;
        case `carrera`:
          this.rushStart = this.time, this.ctx.fx.flash(A.flash, .08, .1);
          break;
        case `golpe`:
          if (!t) break;
          this.hit = t, this.endRush(), this.burstAt = {
            x: (this.pos.x + t.x) / 2,
            z: (this.pos.z + t.z) / 2
          }, this.burstAltura = T(this.caster, this.ctx.fx.camX), this.burstStart = this.time, this.ctx.fx.shake(10, .35), this.ctx.fx.flash(A.flash, .26, .16), this.explode(this.regla.golpe !== null);
          break;
        case `retroceso`:
          this.ctx.fx.floatingText(this.caster.bodyScreenPoint, `${n}`, A.recoil, this.caster.depthScale * .85);
          break;
        case `fallo`:
          this.endRush(), this.burstAt = this.pos, this.burstAltura = T(this.caster, this.ctx.fx.camX), this.burstStart = this.time, this.explode(!1);
          break;
        case `fin`:
          this.cloak.hide(), this.torpedo.hide()
      }
    }
    updateIgnite(e) {
      let t = a(this.t, 0, j.ignite);
      E(this.cloak, this.caster, this.time, o(t), 1, {
        x: 0,
        y: -7
      });
      let n = a(this.t, j.ignite * .35, j.ignite);
      this.drawTorpedo(0, .95 * o(n), .6 + .4 * o(n));
      let r = .25 + .2 * Math.abs(Math.sin(this.time * 18));
      this.glow.draw(this.laneFrame(this.caster.pos, 0, this.alcance), this.time, 1, r * t);
      let i = this.ctx.fx.camX;
      u(this.marks, this.caster.pos, (16 + 6 * t) * this.zone, i, A.heat, .22 * t), C(this.ctx, this.caster, this.acc, M.ignite, A.embers, e)
    }
    updateImpact() {
      let e = a(this.t, 0, j.impact);
      E(this.cloak, this.caster, this.time, 1, 1 - .4 * e, x(this.pos, this.dir, this.ctx.fx.camX, 6)), this.drawTorpedoFade(j.impact), this.drawShock(e)
    }
    updateRecover() {
      let e = a(this.t, 0, this.regla.recuperaPor);
      E(this.cloak, this.caster, this.time, 1 - e, (1 - e) * .6, {
        x: 0,
        y: -9
      }), this.drawTorpedoFade(j.impact)
    }
    endRush() {
      this.fadeFrom = this.time, this.glow.hide(), this.ctx.fx.heat.set(this, null), this.fireOutAt = this.time
    }
    lane(e, t, n, r, i) {
      return Array.from({
        length: 25
      }, (a, o) => {
        let s = r + (i - r) * o / 24,
          c = (n + s) * t;
        return {
          p: {
            x: e.x + this.dir.x * c,
            z: e.z + this.dir.z * c
          },
          d: s
        }
      })
    }
    laneFrame(e, t, n) {
      return {
        eje: this.lane(e, 1, t, 0, n),
        cola: 0,
        frente: n,
        alcance: n,
        radioPunta: r.bodyRadius * 1.3 * this.zone,
        camX: this.ctx.fx.camX
      }
    }
    drawRush(e) {
      E(this.cloak, this.caster, this.time, 1, .5, x(this.pos, this.dir, this.ctx.fx.camX, 14));
      let t = o(a(this.time - this.rushStart, 0, j.stretchIn));
      this.drawTorpedo(t, 1, 1);
      let n = Math.min(this.traveled, j.glowTrail);
      if (n > 2) {
        let e = {
          eje: this.lane(this.pos, -1, 0, -3, n + 12),
          cola: 0,
          frente: n,
          alcance: j.glowTrail,
          radioPunta: r.bodyRadius * this.zone,
          camX: this.ctx.fx.camX
        };
        this.glow.draw(e, this.time, 1, .7)
      }
      this.publishHaze(), this.emitRush(e), this.ctx.fx.shake(1.6, .1)
    }
    tail() {
      let e = Math.min(1, this.traveled / j.tailGrowth);
      return i(j.tailMin, j.tailMax, e)
    }
    screenAxis() {
      return b(this.pos, this.dir, this.ctx.fx.camX)
    }
    drawTorpedo(e, t, n) {
      if (!this.caster.isAlive) {
        this.torpedo.hide();
        return
      }
      let r = this.caster.spriteScreenCenter,
        i = this.screenAxis(),
        a = S(this.caster, j.radiusOfFrame) * n;
      this.torpedo.draw({
        ...y(r, i, a, e),
        axisX: i.x,
        axisY: i.y,
        radius: a,
        foreshorten: i.foreshorten,
        tail: this.tail(),
        stretch: e,
        time: this.time,
        alpha: t
      })
    }
    drawTorpedoFade(e) {
      let t = Math.min(1, (this.time - this.fadeFrom) / e);
      t >= 1 ? this.torpedo.hide() : this.drawTorpedo(1 - t, (1 - t) * (1 - t), 1 + .35 * t)
    }
    drawScorch() {
      if (this.phase === `ignite`) return;
      let e = m(this.phase === `rush` ? -1 : this.time - this.fireOutAt);
      this.scorch.draw({
        boca: this.origin,
        dir: this.dir,
        sweep: {
          min: 0,
          max: 0
        },
        alcance: this.alcance,
        radioPunta: j.scorchRadius * this.zone,
        reach: this.traveled,
        camX: this.ctx.fx.camX,
        time: this.time,
        heat: e.heat,
        fade: e.fade,
        alpha: 1
      })
    }
    burstProgress() {
      return this.burstStart < 0 ? 1 : (this.time - this.burstStart) / (this.hit ? .9 : .55)
    }
    burstDone() {
      return this.burstProgress() >= 1
    }
    drawBurst() {
      let e = this.burstProgress();
      if (e >= 1) {
        this.burst.hide();
        return
      }
      let t = n(this.burstAt.x, this.burstAt.z, this.ctx.fx.camX),
        r = j.burstRadius * this.zone * t.scale * (this.hit ? 1 : .5);
      this.burst.draw(t.sx, t.sy - this.burstAltura * t.scale, r, e)
    }
    drawShock(e) {
      let t = this.ctx.fx.camX,
        n = 70 * this.zone * o(e);
      u(this.marks, this.burstAt, n, t, A.heat, .25 * (1 - e)), l(this.marks, this.burstAt, n, t, {
        width: 3,
        color: A.ring,
        alpha: .85 * (1 - e)
      })
    }
    publishHaze() {
      if (!this.caster.isAlive) return;
      let e = this.caster.spriteScreenCenter,
        t = this.screenAxis(),
        n = S(this.caster, j.radiusOfFrame),
        r = n * this.tail() * t.foreshorten,
        i = this.torpedo.mesh,
        a = i.toGlobal({
          x: e.x,
          y: e.y
        }),
        o = i.toGlobal({
          x: e.x - t.x * r,
          y: e.y - t.y * r
        }),
        s = i.toGlobal({
          x: e.x + 100,
          y: e.y
        }),
        c = Math.hypot(s.x - a.x, s.y - a.y) / 100 || 1;
      this.ctx.fx.heat.set(this, {
        ax: a.x,
        ay: a.y,
        bx: o.x,
        by: o.y,
        ra: n * .9 * c,
        rb: n * .6 * c,
        strength: .5
      })
    }
    emitRush(e) {
      let t = s(),
        n = this.caster.spriteScreenCenter,
        r = this.caster.depthScale,
        i = x(this.pos, this.dir, this.ctx.fx.camX, 1);
      for (this.acc.embers += e * M.embers; this.acc.embers >= 1;) --this.acc.embers, this.ctx.fx.particles.spawn({
        texture: t.disc,
        x: n.x + (Math.random() - .5) * 24 * r,
        y: n.y + (Math.random() - .5) * 20 * r,
        vx: i.x * (60 + Math.random() * 120) * r,
        vy: -(40 + Math.random() * 90) * r,
        gravity: -60 * r,
        drag: 1.4,
        life: .35 + Math.random() * .4,
        scaleFrom: (.035 + Math.random() * .03) * r,
        scaleTo: .01 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: p(A.embers),
        blend: `add`,
        depthScale: r
      });
      for (this.acc.smoke += e * M.smoke; this.acc.smoke >= 1;) --this.acc.smoke, this.ctx.fx.smoke.spawn({
        texture: t.puff,
        x: n.x + i.x * 20 * r,
        y: n.y - 6 * r,
        vx: i.x * 30 * r,
        vy: -(25 + Math.random() * 25) * r,
        drag: .9,
        life: .9 + Math.random() * .4,
        scaleFrom: .25 * r,
        scaleTo: .8 * r,
        alphaFrom: .38,
        alphaTo: 0,
        tint: A.smoke,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 1.2,
        depthScale: r
      })
    }
    explode(e) {
      let t = s(),
        r = n(this.burstAt.x, this.burstAt.z, this.ctx.fx.camX),
        i = r.scale,
        a = r.sx,
        o = r.sy - this.burstAltura * i,
        c = e ? 1 : .4;
      this.ctx.fx.particles.burst(Math.round(26 * c), () => {
        let e = Math.random() * Math.PI * 2,
          n = (220 + Math.random() * 300) * i;
        return {
          texture: t.streak,
          x: a,
          y: o,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n * .7 - 40 * i,
          drag: 3.5,
          gravity: -30 * i,
          life: .3 + Math.random() * .25,
          scaleFrom: .5 * i,
          scaleTo: .1 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: p(A.embers),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: i
        }
      }), this.ctx.fx.particles.burst(Math.round(30 * c), () => {
        let e = Math.random() * Math.PI * 2,
          n = (60 + Math.random() * 160) * i;
        return {
          texture: t.disc,
          x: a,
          y: o,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n - 80 * i,
          gravity: 260 * i,
          drag: .8,
          life: .5 + Math.random() * .4,
          scaleFrom: .05 * i,
          scaleTo: .015 * i,
          alphaFrom: 1,
          alphaTo: .2,
          tint: p(A.embers),
          blend: `add`,
          depthScale: i
        }
      }), this.ctx.fx.smoke.burst(Math.round(9 * c), () => {
        let e = Math.random() * Math.PI * 2,
          n = (30 + Math.random() * 80) * i;
        return {
          texture: t.puff,
          x: a,
          y: o,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n * .6 - 35 * i,
          drag: 2,
          life: 1 + Math.random() * .5,
          scaleFrom: .35 * i,
          scaleTo: 1.1 * i,
          alphaFrom: .5,
          alphaTo: 0,
          tint: A.smoke,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.5,
          depthScale: i
        }
      })
    }
  },
  P = {
    ...e,
    ...f(d.aviso, 640)
  },
  F = D(P, N);
export {
  F as
  default
};
