import {
  Kn as e,
  ei as t,
  ja as n
} from "/js/rules/regions.js";
import {
  c as r,
  l as i,
  o as a,
  t as o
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
  a as d,
  yt as f
} from "/js/rules/rules.js";
import {
  n as p
} from "/js/game/visual-random.js";
import {
  t as m
} from "/js/effects/fire-torpedo.js";
import {
  a as h,
  d as g,
  f as _,
  i as v,
  l as y,
  n as b,
  r as x,
  s as S
} from "/js/effects/charge-shared.js";
import {
  t as C
} from "/js/effects/loading.js";
import {
  t as w
} from "/js/effects/fire-burst.js";
import {
  t as T
} from "/js/effects/fire-floor.js";
import {
  t as E
} from "/js/effects/fire-cloak.js";
import {
  zoneScale
} from "/js/effects/range.js";
var D = {
    embers: [16765503, 16754219, 16742938],
    smoke: 3484455,
    heat: 16742938,
    ring: 16761963,
    flash: 16747069
  },
  O = {
    size: .82,
    tailMin: 1.2,
    tailMax: 3,
    tailGrowth: 50,
    stretchIn: .1,
    radiusOfFrame: .32,
    burstRadius: 38,
    estelaAncho: 13,
    lenguas: 150,
    queda: .5,
    borra: .8
  },
  k = {
    embers: 60,
    smoke: 8,
    ignite: 55
  },
  A = class extends b {
    alcance;
    cloak = new E;
    torpedo = new m;
    trail = new T;
    burst = new w;
    marks = new c;
    acc = {
      embers: 0,
      smoke: 0,
      ignite: 0,
      tongues: 0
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
    fireOutAt = -1;
    hit = null;
    constructor(e, t) {
      super(e, t), this.alcance = t.alcance, this.zone = zoneScale(this.caster), e.fx.floor.addChild(this.trail.mesh, this.marks), e.fx.world.addChild(this.cloak.mesh, this.torpedo.mesh, this.burst.mesh)
    }
    get phase() {
      return this.regla.nombreDeFase
    }
    update(e) {
      this.time += e, this.marks.clear();
      let n = this.regla.fase;
      n === `carrera` && (this.traveled = t(this.origin, this.pos)), (n === `carrera` || n === `impacto`) && this.caster.isAlive && this.caster.reproject();
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a);
      if (this.ahogado) return !0;
      switch (this.phase) {
        case `ignite`:
          this.updateIgnite(e);
          break;
        case `rush`: {
          S(this.cloak, this.caster, this.time, 1, .5, _(this.pos, this.dir, this.ctx.fx.camX, 14));
          let t = a(i(this.time - this.rushStart, 0, O.stretchIn));
          this.drawTorpedo(t, 1, 1), this.emitRush(e), this.ctx.fx.shake(1.2, .1);
          break
        }
        case `impact`: {
          let e = i(this.t, 0, f.impacto);
          S(this.cloak, this.caster, this.time, 1, 1 - .4 * e, _(this.pos, this.dir, this.ctx.fx.camX, 6)), this.drawTorpedoFade(f.impacto), this.drawShock(e);
          break
        }
        case `recover`: {
          let e = i(this.t, 0, this.regla.recuperaPor);
          S(this.cloak, this.caster, this.time, 1 - e, (1 - e) * .6, {
            x: 0,
            y: -9
          }), this.drawTorpedoFade(f.impacto);
          break
        }
      }
      this.drawBurst();
      let r = this.drawTrail(e);
      return n === `fin` && this.soltarOyente(), n === `fin` && r && this.burstProgress() >= 1
    }
    destroy() {
      this.soltarOyente(), this.cloak.destroy(), this.torpedo.destroy(), this.trail.destroy(), this.burst.destroy(), this.marks.destroy()
    }
    alFase(e, n) {
      switch (e) {
        case `ahogo`:
          this.ahogado = !0;
          break;
        case `carrera`: {
          this.rushStart = this.time;
          let e = O;
          this.trail.setShape({
            center: this.origin,
            half: this.alcance + 30 * this.zone,
            trazos: [{
              dx: this.dir.x * this.alcance,
              dz: this.dir.z * this.alcance,
              anchoCentro: e.estelaAncho * this.zone,
              anchoPunta: e.estelaAncho * .85 * this.zone
            }]
          }), this.ctx.fx.flash(D.flash, .06, .08);
          break
        }
        case `golpe`:
          if (!n) break;
          this.hit = n, this.traveled = t(this.origin, this.pos), this.endRush(), this.burstAt = {
            x: (this.pos.x + n.x) / 2,
            z: (this.pos.z + n.z) / 2
          }, this.burstAltura = x(this.caster, this.ctx.fx.camX), this.burstStart = this.time, this.ctx.fx.shake(8, .3), this.ctx.fx.flash(D.flash, .2, .14), this.explode(!0);
          break;
        case `fallo`:
          this.traveled = t(this.origin, this.pos), this.endRush(), this.burstAt = this.pos, this.burstAltura = x(this.caster, this.ctx.fx.camX), this.burstStart = this.time, this.explode(!1);
          break;
        case `fin`:
          this.cloak.hide(), this.torpedo.hide()
      }
    }
    updateIgnite(e) {
      let t = i(this.t, 0, f.aviso);
      S(this.cloak, this.caster, this.time, a(t), 1, {
        x: 0,
        y: -7
      });
      let n = i(this.t, f.aviso * .3, f.aviso);
      this.drawTorpedo(0, .95 * a(n), .6 + .4 * a(n));
      let r = this.ctx.fx.camX;
      u(this.marks, this.caster.pos, (15 + 6 * t) * this.zone, r, D.heat, .24 * t), y(this.ctx, this.caster, this.acc, k.ignite, D.embers, e)
    }
    endRush() {
      this.fadeFrom = this.time, this.fireOutAt = this.time
    }
    screenAxis() {
      return g(this.pos, this.dir, this.ctx.fx.camX)
    }
    drawTorpedo(e, t, n) {
      if (!this.caster.isAlive) {
        this.torpedo.hide();
        return
      }
      let i = O,
        a = this.caster.spriteScreenCenter,
        o = this.screenAxis(),
        s = v(this.caster, i.radiusOfFrame) * n * i.size,
        c = r(i.tailMin, i.tailMax, Math.min(1, this.traveled / i.tailGrowth));
      this.torpedo.draw({
        ...h(a, o, s, e),
        axisX: o.x,
        axisY: o.y,
        radius: s,
        foreshorten: o.foreshorten,
        tail: c,
        stretch: e,
        time: this.time,
        alpha: t
      })
    }
    drawTorpedoFade(e) {
      let t = Math.min(1, (this.time - this.fadeFrom) / e);
      t >= 1 ? this.torpedo.hide() : this.drawTorpedo(1 - t, (1 - t) * (1 - t), 1 + .35 * t)
    }
    drawTrail(e) {
      if (this.phase === `ignite`) return !1;
      let t = O,
        n = this.fireOutAt < 0 ? 0 : this.time - this.fireOutAt,
        r = this.fireOutAt < 0 ? 1 : o(1 - n / f.estela),
        i = Math.max(0, n - f.estela),
        a = i <= t.queda ? 0 : o((i - t.queda) / t.borra);
      return this.trail.draw({
        open: o(this.traveled / this.alcance),
        heat: .25 + .75 * r,
        scorch: 1,
        fade: a,
        ring: -1,
        ringMax: 0,
        time: this.time,
        alpha: 1
      }, this.ctx.fx.camX), r > 0 && this.emitTongues(e, r), a >= 1
    }
    burstProgress() {
      return this.burstStart < 0 ? 1 : (this.time - this.burstStart) / (this.hit ? .8 : .5)
    }
    drawBurst() {
      let e = this.burstProgress();
      if (e >= 1) {
        this.burst.hide();
        return
      }
      let t = n(this.burstAt.x, this.burstAt.z, this.ctx.fx.camX),
        r = O.burstRadius * this.zone * t.scale * (this.hit ? 1 : .5);
      this.burst.draw(t.sx, t.sy - this.burstAltura * t.scale, r, e)
    }
    drawShock(e) {
      let t = this.ctx.fx.camX,
        n = 56 * this.zone * a(e);
      u(this.marks, this.burstAt, n, t, D.heat, .22 * (1 - e)), l(this.marks, this.burstAt, n, t, {
        width: 3,
        color: D.ring,
        alpha: .8 * (1 - e)
      })
    }
    emitRush(e) {
      let t = s(),
        n = this.caster.spriteScreenCenter,
        r = this.caster.depthScale,
        i = _(this.pos, this.dir, this.ctx.fx.camX, 1);
      for (this.acc.embers += e * k.embers; this.acc.embers >= 1;) --this.acc.embers, this.ctx.fx.particles.spawn({
        texture: t.disc,
        x: n.x + (Math.random() - .5) * 22 * r,
        y: n.y + (Math.random() - .5) * 18 * r,
        vx: i.x * (60 + Math.random() * 120) * r,
        vy: -(40 + Math.random() * 90) * r,
        gravity: -60 * r,
        drag: 1.4,
        life: .3 + Math.random() * .35,
        scaleFrom: (.03 + Math.random() * .03) * r,
        scaleTo: .01 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: p(D.embers),
        blend: `add`,
        depthScale: r
      });
      for (this.acc.smoke += e * k.smoke; this.acc.smoke >= 1;) --this.acc.smoke, this.ctx.fx.smoke.spawn({
        texture: t.puff,
        x: n.x + i.x * 18 * r,
        y: n.y - 6 * r,
        vx: i.x * 30 * r,
        vy: -(25 + Math.random() * 25) * r,
        drag: .9,
        life: .8 + Math.random() * .4,
        scaleFrom: .22 * r,
        scaleTo: .7 * r,
        alphaFrom: .34,
        alphaTo: 0,
        tint: D.smoke,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 1.2,
        depthScale: r
      })
    }
    emitTongues(e, t) {
      let r = this.traveled;
      if (r < 4) return;
      let i = s(),
        a = this.ctx.fx.camX,
        o = O;
      for (this.acc.tongues += e * o.lenguas * t * Math.min(1, r / 60); this.acc.tongues >= 1;) {
        --this.acc.tongues;
        let e = Math.random() * r,
          s = (Math.random() - .5) * o.estelaAncho * 1.4 * this.zone,
          c = {
            x: this.origin.x + this.dir.x * e - this.dir.z * s,
            z: this.origin.z + this.dir.z * e + this.dir.x * s
          },
          l = n(c.x, c.z, a),
          u = l.scale;
        this.ctx.fx.particles.spawn({
          texture: i.streak,
          x: l.sx,
          y: l.sy - 2 * u,
          vx: (Math.random() - .5) * 30 * u,
          vy: -(110 + Math.random() * 120) * u,
          drag: 2.5,
          life: .22 + Math.random() * .22,
          scaleFrom: (.45 + Math.random() * .3) * u * (.6 + .4 * t),
          scaleTo: .1 * u,
          alphaFrom: .95,
          alphaTo: 0,
          tint: p(D.embers),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.3,
          depthScale: u
        }), Math.random() < .12 && this.ctx.fx.smoke.spawn({
          texture: i.puff,
          x: l.sx,
          y: l.sy - 10 * u,
          vx: (Math.random() - .5) * 16 * u,
          vy: -(24 + Math.random() * 20) * u,
          drag: .8,
          life: .8 + Math.random() * .4,
          scaleFrom: .18 * u,
          scaleTo: .55 * u,
          alphaFrom: .28,
          alphaTo: 0,
          tint: D.smoke,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.2,
          depthScale: u
        })
      }
    }
    explode(e) {
      let t = s(),
        r = n(this.burstAt.x, this.burstAt.z, this.ctx.fx.camX),
        i = r.scale,
        a = r.sx,
        o = r.sy - this.burstAltura * i,
        c = e ? .85 : .35;
      this.ctx.fx.particles.burst(Math.round(24 * c), () => {
        let e = Math.random() * Math.PI * 2,
          n = (200 + Math.random() * 260) * i;
        return {
          texture: t.streak,
          x: a,
          y: o,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n * .7 - 40 * i,
          drag: 3.5,
          gravity: -30 * i,
          life: .28 + Math.random() * .22,
          scaleFrom: .45 * i,
          scaleTo: .1 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: p(D.embers),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: i
        }
      }), this.ctx.fx.particles.burst(Math.round(26 * c), () => {
        let e = Math.random() * Math.PI * 2,
          n = (60 + Math.random() * 150) * i;
        return {
          texture: t.disc,
          x: a,
          y: o,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n - 80 * i,
          gravity: 260 * i,
          drag: .8,
          life: .45 + Math.random() * .35,
          scaleFrom: .05 * i,
          scaleTo: .015 * i,
          alphaFrom: 1,
          alphaTo: .2,
          tint: p(D.embers),
          blend: `add`,
          depthScale: i
        }
      }), this.ctx.fx.smoke.burst(Math.round(8 * c), () => {
        let e = Math.random() * Math.PI * 2,
          n = (30 + Math.random() * 70) * i;
        return {
          texture: t.puff,
          x: a,
          y: o,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n * .6 - 35 * i,
          drag: 2,
          life: .9 + Math.random() * .5,
          scaleFrom: .3 * i,
          scaleTo: 1 * i,
          alphaFrom: .45,
          alphaTo: 0,
          tint: D.smoke,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.5,
          depthScale: i
        }
      })
    }
  },
  j = {
    ...e,
    ...d(f.aviso, 600)
  },
  M = C(j, A);
export {
  M as
  default
};
