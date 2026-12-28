import {
  Mi as e,
  On as t,
  ja as n,
  uo as r,
  zi as i
} from "/js/rules/regions.js";
import {
  a,
  c as o,
  gt as s,
  l as c,
  o as l,
  t as u,
  vt as d
} from "/js/game/curves.js";
import {
  f,
  p,
  t as m
} from "/js/game/textures.js";
import {
  o as h,
  r as g,
  s as _
} from "/js/game/indicator-shapes.js";
import {
  i as v
} from "/js/effects/beam-shared.js";
import {
  t as y
} from "/js/effects/superpower-shapes.js";
import {
  i as b,
  r as x
} from "/js/effects/superpower-art.js";
import {
  t as S
} from "/js/effects/superpower-floor.js";
import {
  i as C,
  n as w,
  r as T
} from "/js/effects/orb-shared.js";
import {
  t as E
} from "/js/effects/ki-orb-art.js";
import {
  t as D
} from "/js/effects/ki-cracks.js";
import {
  a as O,
  o as k,
  r as A,
  t as j
} from "/js/rules/orb-to-point-rule.js";
var M = {
    bola: 22,
    bolaVuelo: 20,
    delante: 20,
    alturaEstallido: 18,
    charco: 34,
    domo: .5,
    grietas: 1.1,
    apagado: .22
  },
  N = {
    gather: 60,
    trail: 70,
    smoke: 22
  },
  P = class {
    ctx;
    regla;
    caster;
    orb = new E({
      rough: .9,
      rings: 0
    });
    aura = new x;
    dome = new b;
    floor = new S;
    cracks = new D;
    acc = {
      gather: 0,
      trail: 0,
      smoke: 0
    };
    soltarOyente;
    phase = `concentra`;
    alturaSalida = 30;
    centro = {
      x: 0,
      z: 0
    };
    alturaCentro = M.alturaEstallido;
    t = 0;
    te = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.cracks.mesh.tint = 16760970, e.fx.floor.addChild(this.floor.mesh, this.cracks.mesh), (this.caster.container.parent ?? e.fx.world).addChild(this.aura.mesh), e.fx.world.addChild(this.orb.mesh, this.dome.mesh), this.caster.flashTint(y.hot, k.carga), this.soltarOyente = d(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre, e.a, e.en)
      })
    }
    update(e) {
      switch (this.t += e, this.phase) {
        case `concentra`:
          return this.updateGather(e), !1;
        case `vuelo`:
          return this.updateFlight(e), !1;
        case `estallido`:
          return this.te += e, this.updateBurst();
        case `apaga`:
          return this.updateFade(e);
        case `fin`:
          return !0
      }
    }
    destroy() {
      this.soltarOyente(), this.orb.destroy(), this.aura.destroy(), this.dome.destroy(), this.floor.destroy(), this.cracks.destroy()
    }
    alFase(e, t, n) {
      e === `vuelo` ? this.alSoltar() : e === `estalla` ? this.explode(n ?? this.regla.at(this.regla.recorrido), t ? v(t) : M.alturaEstallido) : e === `apaga` ? (this.cracks.hide(), this.phase = `apaga`, this.te = 0) : e === `ahogo` && (this.fizzle(), this.phase = `fin`)
    }
    updateGather(e) {
      let t = c(this.t, 0, k.carga),
        n = this.ballInHands(),
        r = .92 + .08 * Math.sin(this.t * 31) + .04 * Math.sin(this.t * 53);
      this.orb.draw({
        x: n.x,
        y: n.y,
        radius: M.bola * n.scale * (.3 + .7 * a(t)) * r,
        power: .3 + .7 * l(t),
        gather: 1,
        trail: 0,
        backX: 0,
        backY: 1,
        time: this.t
      }), this.drawAura(.3 + .35 * t, .15 + .3 * t), this.floor.draw({
        center: this.caster.pos,
        grid: M.charco * 1.6,
        camX: this.ctx.fx.camX,
        dir: this.regla.dir,
        time: this.t,
        glow: {
          strength: l(t),
          radius: M.charco
        },
        pulse: {
          radius: M.charco * (1 - this.t * 3 % 1),
          strength: .5 * t
        },
        alpha: 1
      }), this.emitGather(e, n, t)
    }
    alSoltar() {
      this.phase = `vuelo`;
      let e = this.ballInHands();
      this.alturaSalida = (e.y - n(this.regla.origen.x, this.regla.origen.z, this.ctx.fx.camX).sy) / -e.scale, this.ctx.fx.flash(y.hot, .1, .12), this.ctx.fx.shake(3, .12), this.burstAtLaunch(e), this.aura.hide()
    }
    updateFlight(e) {
      let t = this.regla,
        n = this.t - k.carga;
      this.floor.draw({
        center: t.origen,
        grid: M.charco * 1.6,
        camX: this.ctx.fx.camX,
        dir: t.dir,
        time: this.t,
        glow: {
          strength: 1 - u(n / .3),
          radius: M.charco
        },
        // once it has gone out there is nothing to draw
        alpha: +(n < .3)
      }), this.cracks.draw({
        center: t.destino,
        radio: t.radio,
        dir: t.dir,
        camX: this.ctx.fx.camX,
        time: this.t,
        warn: .35 + .35 * u(n / Math.max(.2, t.largo / t.speed)),
        crack: 0,
        heat: 0,
        dent: 0,
        alpha: u(n / .15)
      });
      let r = this.screenOfBall(),
        i = this.screenOfBall(Math.min(t.largo, t.recorrido + 20));
      this.orb.draw({
        x: r.x,
        y: r.y,
        radius: M.bolaVuelo * r.scale * (.95 + .05 * Math.sin(this.t * 29)),
        power: 1,
        gather: 0,
        trail: 1,
        backX: r.x - i.x,
        backY: r.y - i.y,
        time: this.t
      }), this.emitTrail(e, r, i)
    }
    explode(e, t) {
      this.phase = `estallido`, this.te = 0, this.centro = e, this.alturaCentro = t, this.orb.hide();
      let n = this.regla;
      for (let e of n.golpeados) e.flashTint(y.hot, .18);
      let r = n.golpeados.length > 0;
      this.ctx.fx.flash(y.hot, r ? .24 : .14, .2), this.ctx.fx.shake(r ? n.fuerte ? 11 : 8 : 5, .28), this.burstParticles(r ? 1 : .7)
    }
    updateBurst() {
      let e = this.regla,
        t = this.screenOf(this.centro, this.alturaCentro),
        n = this.radioEnPantalla(),
        r = u(this.te / M.domo);
      this.dome.draw({
        x: t.x,
        y: t.y,
        radius: n * 1.05,
        dirX: e.dir.x,
        dirY: -e.dir.z * .5,
        stretch: 1,
        k: r,
        time: this.t,
        alpha: .85
      });
      let i = u(this.te / M.grietas);
      return this.cracks.draw({
        center: this.centro,
        radio: e.radio,
        dir: e.dir,
        camX: this.ctx.fx.camX,
        time: this.t,
        warn: Math.max(0, .5 - this.te * 4),
        crack: l(u(this.te / .18)),
        heat: .75 * (1 - i),
        dent: .8 * l(u(this.te / .12)),
        alpha: 1 - u((this.te - M.grietas * .75) / (M.grietas * .25))
      }), this.te >= Math.max(M.domo, M.grietas)
    }
    updateFade(e) {
      this.te += e;
      let t = u(this.te / M.apagado),
        n = this.screenOfBall();
      return this.orb.draw({
        x: n.x,
        y: n.y,
        radius: M.bolaVuelo * n.scale * (1 + .4 * t),
        power: 1 - t,
        gather: 0,
        trail: 0,
        backX: 0,
        backY: 1,
        time: this.t
      }), t >= 1
    }
    ballInHands() {
      let e = this.regla.dir,
        t = this.caster.depthScale || 1,
        r = this.caster.bodyScreenPoint,
        i = n(this.caster.x, this.caster.z, this.ctx.fx.camX),
        a = n(this.caster.x + e.x * 10, this.caster.z + e.z * 10, this.ctx.fx.camX),
        o = a.sx - i.sx,
        s = a.sy - i.sy,
        c = Math.hypot(o, s) || 1;
      return {
        x: r.x + o / c * M.delante * t,
        y: r.y + s / c * M.delante * t * .6 - 4 * t,
        scale: t
      }
    }
    screenOfBall(e = this.regla.recorrido) {
      return this.screenOf(this.regla.at(e), o(this.alturaSalida, M.alturaEstallido, w(e, this.regla.largo)))
    }
    screenOf(e, t) {
      return T(this.ctx.fx.camX, e, t)
    }
    radioEnPantalla() {
      return C(this.ctx.fx.camX, this.centro, this.regla.radio)
    }
    drawAura(e, t) {
      if (!this.caster.isAlive || this.caster.isRetired) {
        this.aura.hide();
        return
      }
      let n = this.caster.spriteScreenCenter,
        r = this.caster.renderScale;
      this.aura.draw({
        cx: n.x,
        cy: n.y,
        scaleX: r.x,
        scaleY: r.y,
        texture: this.caster.currentTexture,
        time: this.t,
        power: e,
        pulse: t,
        sputter: 0,
        windX: 0,
        windY: -4 * e,
        alpha: .7
      }), this.aura.mesh.zIndex = this.caster.container.zIndex + .001
    }
    emitGather(e, t, n) {
      let r = m(),
        i = t.scale,
        a = this.caster.feetScreenPoint;
      for (this.acc.gather += e * N.gather * (.6 + n); this.acc.gather >= 1;)
        if (--this.acc.gather, Math.random() < .5) {
          let e = a.x + (Math.random() - .5) * 56 * i,
            n = .3 + Math.random() * .12;
          this.ctx.fx.particles.spawn({
            texture: r.spark,
            x: e,
            y: a.y - Math.random() * 6 * i,
            vx: (t.x - e) / n,
            vy: (t.y - a.y) / n,
            life: n,
            scaleFrom: .13 * i,
            scaleTo: .05 * i,
            alphaFrom: .4,
            alphaTo: 1,
            tint: Math.random() < .5 ? y.hot : y.body,
            blend: `normal`,
            depthScale: i
          })
        } else {
          let e = Math.random() * Math.PI * 2,
            n = (34 + Math.random() * 20) * i,
            a = .2 + Math.random() * .1;
          this.ctx.fx.particles.spawn({
            texture: r.streak,
            x: t.x + Math.cos(e) * n,
            y: t.y + Math.sin(e) * n * .8,
            vx: -Math.cos(e) * n / a,
            vy: -Math.sin(e) * n * .8 / a,
            life: a,
            scaleFrom: .2 * i,
            scaleTo: .05 * i,
            alphaFrom: .5,
            alphaTo: .9,
            tint: Math.random() < .3 ? y.core : y.hot,
            blend: `normal`,
            faceVelocity: !0,
            stretch: 1.6,
            depthScale: i
          })
        }
    }
    burstAtLaunch(e) {
      let t = m(),
        n = e.scale;
      this.ctx.fx.particles.burst(14, () => {
        let r = Math.random() * Math.PI * 2,
          i = (140 + Math.random() * 120) * n;
        return {
          texture: t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i * .8,
          drag: 5,
          life: .28 + Math.random() * .14,
          scaleFrom: .2 * n,
          scaleTo: .04 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .4 ? y.core : y.hot,
          blend: `add`,
          depthScale: n
        }
      })
    }
    emitTrail(e, t, n) {
      let r = m(),
        i = t.scale,
        a = t.x - n.x,
        o = t.y - n.y,
        s = Math.hypot(a, o) || 1;
      for (this.acc.trail += e * N.trail; this.acc.trail >= 1;) {
        --this.acc.trail;
        let e = (10 + Math.random() * 22) * i,
          n = (Math.random() - .5) * 22 * i,
          c = t.x + a / s * e - o / s * n,
          l = t.y + o / s * e + a / s * n,
          u = Math.random() < .3;
        this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: c,
          y: l,
          vx: (Math.random() - .5) * 30 * i + a / s * 30 * i,
          vy: -10 * i,
          gravity: 60 * i,
          drag: 1.5,
          life: .35 + Math.random() * .3,
          scaleFrom: (u ? .16 : .12) * i,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: u ? y.hot : Math.random() < .6 ? y.body : y.deep,
          blend: `normal`,
          depthScale: i
        })
      }
      for (this.acc.smoke += e * N.smoke; this.acc.smoke >= 1;) --this.acc.smoke, this.ctx.fx.smoke.spawn({
        texture: r.puff,
        x: t.x + a / s * 16 * i,
        y: t.y + o / s * 16 * i,
        vx: a / s * 20 * i,
        vy: -18 * i,
        drag: 1.4,
        life: .5 + Math.random() * .25,
        scaleFrom: .22 * i,
        scaleTo: .55 * i,
        alphaFrom: .3,
        alphaTo: 0,
        tint: y.ember,
        rotation: Math.random() * 6.28,
        depthScale: i
      })
    }
    burstParticles(e) {
      let t = m(),
        n = this.screenOf(this.centro, this.alturaCentro),
        r = this.screenOf(this.centro, 0),
        i = n.scale,
        a = this.radioEnPantalla();
      this.ctx.fx.particles.burst(Math.round(20 * e), () => {
        let e = Math.random() * Math.PI * 2,
          r = (300 + Math.random() * 280) * i;
        return {
          texture: t.streak,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * r,
          vy: Math.sin(e) * r * .7,
          drag: 6,
          life: .2 + Math.random() * .12,
          scaleFrom: .34 * i,
          scaleTo: .06 * i,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .3 ? y.core : y.hot,
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: i
        }
      }), this.ctx.fx.particles.burst(Math.round(26 * e), () => {
        let e = Math.random() * Math.PI * 2,
          r = (120 + Math.random() * 200) * i;
        return {
          texture: t.spark,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * r,
          vy: Math.sin(e) * r * .6 - 120 * i,
          gravity: 380 * i,
          drag: 1.2,
          life: .5 + Math.random() * .4,
          scaleFrom: .15 * i,
          scaleTo: .02 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .4 ? y.hot : Math.random() < .6 ? y.body : y.deep,
          blend: `normal`,
          depthScale: i
        }
      }), this.ctx.fx.smoke.burst(Math.round(16 * e), () => {
        let e = Math.random() * Math.PI * 2,
          n = (a * 2.4 + Math.random() * a) * 1;
        return {
          texture: t.puff,
          x: r.x + Math.cos(e) * a * .2,
          y: r.y + Math.sin(e) * a * .1,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n * .45 - 10 * i,
          drag: 3.2,
          life: .6 + Math.random() * .3,
          scaleFrom: .3 * i,
          scaleTo: .85 * i,
          alphaFrom: .35,
          alphaTo: 0,
          tint: Math.random() < .6 ? y.dust : 12618332,
          rotation: Math.random() * 6.28,
          depthScale: i
        }
      })
    }
    fizzle() {
      let e = m();
      if (this.caster.isRetired) return;
      let t = this.ballInHands(),
        n = t.scale;
      this.ctx.fx.particles.burst(14, () => {
        let r = Math.random() * Math.PI * 2,
          i = (30 + Math.random() * 70) * n;
        return {
          texture: e.spark,
          x: t.x,
          y: t.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          gravity: 120 * n,
          drag: 2,
          life: .4,
          scaleFrom: .14 * n,
          scaleTo: .02 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? y.hot : y.body,
          blend: `normal`,
          depthScale: n
        }
      }), this.caster.flashTint(y.hot, 0)
    }
  };

function F(e, t, n, r, i) {
  let a = new j(e, t, n, r, A);
  return i?.(a), s(e).add(a), !0
}
var I = {
  ...t,
  cast: (e, t, n, r) => F(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t >= 70 && t <= f(e) * .85,
    alcanzaAire: !0
  }
};

function L(t, n, r, a) {
  let o = f(n) || 240,
    s = O(t.pos, r, o, a, k.minimo),
    c = p(t.pos, s, a),
    l = Math.min(i(t.pos, s), e(t.pos, c, o, t.mapa));
  return {
    dir: c,
    largo: l,
    centro: {
      x: t.pos.x + c.x * l,
      z: t.pos.z + c.z * l
    }
  }
}
var R = {
  ...I,
  cast: (e, t, n, r) => F(e, t, n, r, t => e.fx.add(new P(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      cursor: r,
      toCursor: i
    }) {
      let a = L(t, n, r, i);
      e.arrow(t.pos, a.dir, a.largo, h(k.radioBola)), e.target(a.centro, a.dir, n.radio ?? 55, {
        gap: 0,
        fill: .24
      })
    },
    wouldHit(e) {
      let t = L(e.caster, e.move, e.cursor, e.toCursor);
      return _(e, k.contacto, e.caster.pos, t.dir, t.largo, () => k.radioBola + r.bodyRadius) || g(e, k.contacto, t.centro, e.move.radio ?? 55)
    }
  }
};
export {
  R as
  default
};
