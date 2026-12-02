import {
  $a as e,
  Eo as t,
  Fa as n,
  Ia as r,
  Ta as i,
  Ui as a,
  Xi as o,
  Ya as s,
  ja as c,
  uo as l
} from "/js/rules/regions.js";
import {
  $ as u,
  D as d,
  Gt as f,
  J as p,
  c as m,
  gt as h,
  hn as g,
  ht as _,
  l as v,
  o as y,
  v as b,
  vt as x,
  yt as S
} from "/js/game/curves.js";
import {
  s as C
} from "/js/engine/filter.js";
import {
  f as w,
  p as T,
  t as E
} from "/js/game/textures.js";
import {
  o as D
} from "/js/game/release.js";
import {
  T as O,
  _ as k,
  g as A,
  l as j,
  v as M,
  w as N,
  x as P,
  y as F
} from "/js/game/indicator-shapes.js";
import {
  O as I,
  k as L
} from "/js/rules/rules.js";
import {
  t as R
} from "/js/game/battle-events.js";
import {
  a as z,
  i as B,
  o as V
} from "/js/effects/air-blade-shapes.js";
import {
  n as H,
  t as U
} from "/js/effects/air-blade.js";
var W = {
    parada: .045,
    corte: .28,
    disipa: .2,
    rafaga: .42
  },
  G = .04,
  K = class {
    caster;
    move;
    radio;
    velocidad;
    dir;
    cuchillas;
    id = _();
    t = 0;
    bloqueado = !0;
    ctx;
    soltarEn;
    hitsAtStart;
    golpes = new Map;
    tirados = new Set;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.radio = n.radio ?? 16, this.velocidad = n.velocidad ?? 600, this.dir = T(t.pos, r, o(t.direction));
      let i = N(t.pos, this.dir, w(n) || 220);
      this.soltarEn = P() + G, this.hitsAtStart = t.hitsTaken, this.cuchillas = i.map(e => ({
        plan: e,
        info: {
          owner: t,
          move: n,
          pos: e.origen,
          vel: {
            x: 0,
            z: 0
          },
          radio: this.radio
        },
        estado: `espera`,
        pos: e.origen,
        since: 0,
        blanco: null
      })), t.faceTowardWorld(r), t.playOnce(`Shoot`, `Charge`, `Attack`), t.lockControl(!0)
    }
    update(e) {
      this.t += e;
      let t = !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart;
      if (t && this.bloqueado)
        for (let e of this.cuchillas) e.estado === `espera` && (e.estado = `fin`);
      this.bloqueado && (t || this.t >= this.soltarEn) && this.desbloquear();
      for (let e of this.cuchillas) this.updateCuchilla(e);
      return !this.bloqueado && this.cuchillas.every(e => e.estado === `fin`)
    }
    destroy() {
      this.desbloquear();
      for (let e of this.cuchillas) D(this.ctx).delete(e.info)
    }
    updateCuchilla(e) {
      switch (e.estado) {
        case `espera`:
          if (this.t < e.plan.sale) return;
          this.lanzar(e), this.volar(e);
          return;
        case `vuelo`:
          this.volar(e);
          return;
        case `corte`:
          this.corteTerminado(e) && (e.estado = `fin`);
          return;
        case `disipa`:
          v(this.t - e.since, 0, W.disipa) >= 1 && (e.estado = `fin`);
          return;
        case `fin`:
          return
      }
    }
    corteTerminado(e) {
      let t = this.t - e.since,
        n = t <= W.parada ? .04 : v(t, W.parada, W.corte),
        r = v(t, 0, W.rafaga);
      return n >= 1 && r >= 1
    }
    lanzar(e) {
      e.estado = `vuelo`, e.since = this.t, e.pos = e.plan.origen, e.info.vel = {
        x: e.plan.dir.x * this.velocidad,
        z: e.plan.dir.z * this.velocidad
      }, D(this.ctx).add(e.info), this.emitirCuchilla(e, `lanza`)
    }
    volar(t) {
      let i = t.pos,
        o = F(t.plan, this.t, this.velocidad),
        c = u(this.ctx, this.caster).filter(e => !e.isInvulnerable && a(`proyectil`, e.estado) > 0).map(p),
        d = s(e(this.ctx), i, o.pos),
        f = O(i, d.pos, c, this.radio + l.bodyRadius, this.golpes);
      if (f) {
        t.pos = f.pos, this.cortar(t, f.id, f.pos);
        return
      }
      t.pos = d.pos, t.info.pos = d.pos;
      let m = r(e(this.ctx), d.pos, n.tramo);
      d.choco && g(`proyectilesEnMuro`), (o.agotada || m || d.choco) && this.terminarVuelo(t, `disipa`)
    }
    cortar(e, t, n) {
      this.terminarVuelo(e, `corte`);
      let r = !this.tirados.has(t);
      this.tirados.add(t);
      let a = r && i(this.move.amedrentar ?? 0, f(this.ctx).siguiente),
        o = b(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `proyectil`,
          factor: M.factor,
          knockback: M.empuje,
          stun: a ? M.retroceso : M.aturdimiento
        }, n);
      this.golpes.set(t, (this.golpes.get(t) ?? 0) + 1), e.blanco = t, o && o.dano > 0 && a && this.emitirCuchilla(e, `retrocede`, {
        a: t,
        dano: o.dano
      }), this.emitirCuchilla(e, `corte`, {
        a: t,
        dano: o?.dano ?? 0
      })
    }
    terminarVuelo(e, t) {
      e.estado = t, e.since = this.t, D(this.ctx).delete(e.info), t === `disipa` && this.emitirCuchilla(e, `disipa`)
    }
    desbloquear() {
      this.bloqueado && (this.bloqueado = !1, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirCuchilla(e, t, n = {}) {
      S(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: t,
        t: this.t,
        en: e.pos,
        ...n
      })
    }
  },
  q = {
    white: 15924223,
    sky: 12576511,
    skyDeep: 9424373,
    dust: 15130578,
    flash: 15267583,
    text: 14217471
  },
  J = {
    altura: 17,
    forma: .07,
    estela: .14,
    radioRafaga: 34,
    abre: .12,
    bamboleo: .14,
    bamboleoVel: 12
  },
  Y = {
    streak: 55,
    spiral: 26,
    feather: 5,
    dust: 14,
    windup: 90
  },
  X = class {
    ctx;
    regla;
    caster;
    blades;
    glow;
    soltarOyente;
    windupAcc = 0;
    flashed = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.blades = t.cuchillas.map((e, t) => ({
        mesh: new U,
        ring: new H,
        phase: t * 1.7,
        axes: {
          fx: 1,
          fy: 0,
          ax: 0,
          ay: 1
        },
        cutAt: {
          x: 0,
          z: 0
        },
        cutScreen: {
          x: 0,
          y: 0
        },
        acc: {
          streak: 0,
          spiral: 0,
          feather: 0,
          dust: 0
        },
        visto: `espera`
      }));
      let n = E();
      this.glow = new C(n.glow), this.glow.anchor.set(.5), this.glow.tint = q.sky, this.glow.blendMode = `normal`, this.glow.visible = !1;
      for (let t of this.blades) e.fx.floor.addChild(t.ring.mesh), e.fx.world.addChild(t.mesh.mesh);
      e.fx.world.addChild(this.glow), this.soltarOyente = x(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && e.nombre === `retrocede` && e.a && (e.a.reproject(), this.ctx.fx.floatingText(d(e.a), R().retrocede, q.text, e.a.depthScale))
      })
    }
    update(e) {
      return this.updateWindup(e), this.regla.cuchillas.forEach((t, n) => {
        let r = this.blades[n];
        r && this.updateBlade(t, r, e)
      }), !this.regla.bloqueado && this.regla.cuchillas.every(e => e.estado === `fin`)
    }
    destroy() {
      this.soltarOyente();
      for (let e of this.blades) e.mesh.destroy(), e.ring.destroy();
      this.glow.destroy()
    }
    wingPoint() {
      let e = this.regla.dir,
        t = c(this.caster.x + e.x * M.salida, this.caster.z + e.z * M.salida, this.ctx.fx.camX);
      return {
        x: t.sx,
        y: t.sy - J.altura * t.scale,
        scale: t.scale
      }
    }
    updateWindup(e) {
      let t = this.regla.cuchillas.some(e => e.estado === `espera`),
        n = this.regla.bloqueado && t;
      if (this.glow.visible = n, !n) return;
      let r = this.wingPoint(),
        i = v(this.regla.t, 0, M.carga);
      this.glow.position.set(r.x, r.y), this.glow.scale.set((.18 + .2 * y(i)) * r.scale * (.9 + Math.random() * .2)), this.glow.alpha = .35;
      let a = E();
      for (this.windupAcc += e * Y.windup; this.windupAcc >= 1;) {
        --this.windupAcc;
        let e = Math.random() * Math.PI * 2,
          t = (22 + Math.random() * 16) * r.scale,
          n = .16 + Math.random() * .08,
          i = .9,
          o = -Math.cos(e) * t / n - Math.sin(e) * t * i / n,
          s = (-Math.sin(e) * t / n + Math.cos(e) * t * i / n) * .6;
        this.ctx.fx.particles.spawn({
          texture: a.streak,
          x: r.x + Math.cos(e) * t,
          y: r.y + Math.sin(e) * t * .6,
          vx: o,
          vy: s,
          life: n,
          scaleFrom: .16 * r.scale,
          scaleTo: .05 * r.scale,
          alphaFrom: .6,
          alphaTo: 0,
          tint: Math.random() < .5 ? q.white : q.sky,
          faceVelocity: !0,
          stretch: 1.2,
          depthScale: r.scale
        })
      }
    }
    updateBlade(e, t, n) {
      let r = t.visto;
      switch (t.visto = e.estado, r === `espera` && e.estado !== `espera` && e.estado !== `fin` && this.lanzamiento(e, t), e.estado === `corte` && r !== `corte` && this.corte(e, t), e.estado) {
        case `espera`:
          return;
        case `vuelo`:
          this.drawFly(e, t, n);
          return;
        case `corte`:
          this.drawCut(e, t);
          return;
        case `disipa`:
          this.drawFade(e, t);
          return;
        case `fin`:
          t.mesh.hide(), t.ring.hide();
          return
      }
    }
    axesFor(e, t, n) {
      let r = Math.sin((this.regla.t - e.since) * J.bamboleoVel + t.phase) * J.bamboleo;
      return B(n, e.plan.dir, this.regla.radio, this.ctx.fx.camX, e.plan.carril * J.abre + r)
    }
    screenOf(e) {
      let t = c(e.x, e.z, this.ctx.fx.camX);
      return {
        x: t.sx,
        y: t.sy - J.altura * t.scale,
        scale: t.scale
      }
    }
    lanzamiento(e, t) {
      this.ctx.fx.shake(.9, .06);
      let n = this.wingPoint(),
        r = this.axesFor(e, t, e.plan.origen),
        i = V(r),
        a = E();
      this.ctx.fx.particles.burst(5, () => {
        let e = (Math.random() - .5) * 1.4,
          t = (180 + Math.random() * 140) * n.scale;
        return {
          texture: a.streak,
          x: n.x,
          y: n.y,
          vx: (i.x - i.y * e) * t,
          vy: (i.y + i.x * e) * t,
          drag: 5,
          life: .14 + Math.random() * .06,
          scaleFrom: .2 * n.scale,
          scaleTo: .05 * n.scale,
          alphaFrom: .7,
          alphaTo: 0,
          tint: q.sky,
          faceVelocity: !0,
          stretch: 1.3,
          depthScale: n.scale
        }
      })
    }
    drawFly(e, t, n) {
      let r = this.screenOf(e.pos);
      t.axes = this.axesFor(e, t, e.pos);
      let i = this.regla.t - e.since;
      t.mesh.draw({
        x: r.x,
        y: r.y,
        axes: t.axes,
        power: y(i / J.forma),
        burst: 0,
        fade: 0,
        trail: m(.25, 1, y(i / J.estela)),
        time: this.regla.t + t.phase,
        alpha: 1
      }), this.emitFlight(e, t, n, r)
    }
    corte(e, t) {
      let n = e.blanco;
      if (!n) return;
      t.cutAt = {
        ...n.pos
      };
      let r = this.screenOf(e.pos),
        i = n.bodyScreenPoint;
      t.cutScreen = {
        x: m(r.x, i.x, .7),
        y: m(r.y, i.y, .7)
      }, t.axes = this.axesFor(e, t, n.pos), this.ctx.fx.shake(2.6, .09), this.flashed || (this.flashed = !0, this.ctx.fx.flash(q.flash, .07, .08)), this.burstParticles(t, n), this.drawCut(e, t)
    }
    drawCut(e, t) {
      let n = this.regla.t - e.since,
        r = n <= W.parada ? .04 : v(n, W.parada, W.corte);
      t.mesh.draw({
        x: t.cutScreen.x,
        y: t.cutScreen.y,
        axes: t.axes,
        power: 1,
        burst: Math.max(.02, y(r)),
        fade: Math.max(0, r * 1.4 - .4),
        trail: .4,
        time: this.regla.t + t.phase,
        alpha: 1 - Math.max(0, (r - .7) / .3)
      });
      let i = v(n, 0, W.rafaga);
      t.ring.draw(t.cutAt, e.plan.dir, J.radioRafaga, this.ctx.fx.camX, i, this.regla.t + t.phase)
    }
    drawFade(e, t) {
      let n = v(this.regla.t - e.since, 0, W.disipa),
        r = this.regla.velocidad * W.disipa * .25 * y(n),
        i = {
          x: e.pos.x + e.plan.dir.x * r,
          z: e.pos.z + e.plan.dir.z * r
        },
        a = this.screenOf(i);
      t.mesh.draw({
        x: a.x,
        y: a.y,
        axes: this.axesFor(e, t, i),
        power: 1,
        burst: 0,
        fade: n,
        trail: 1 - n * .6,
        time: this.regla.t + t.phase,
        alpha: 1 - n * n
      })
    }
    emitFlight(e, t, n, r) {
      let i = this.vueloDe(t, r);
      this.emitFlightStreaks(t, n, i), this.emitFlightSpirals(t, n, i), this.emitFlightFeathers(t, n, i), this.emitFlightDust(e, t, n, i)
    }
    vueloDe(e, t) {
      let n = E(),
        r = e.axes;
      return {
        tex: n,
        u: V(r),
        v: this.regla.velocidad * t.scale,
        tip: z(),
        at: (e, n) => ({
          x: t.x + r.fx * e + r.ax * n,
          y: t.y + r.fy * e + r.ay * n
        }),
        s: t
      }
    }
    emitFlightStreaks(e, t, n) {
      let {
        tex: r,
        u: i,
        v: a,
        tip: o,
        at: s,
        s: c
      } = n;
      for (e.acc.streak += t * Y.streak; e.acc.streak >= 1;) {
        --e.acc.streak;
        let t = s(o.x - Math.random() * .6, (Math.random() * 2 - 1) * .95);
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: t.x,
          y: t.y,
          vx: i.x * a * .25,
          vy: i.y * a * .25,
          drag: 6,
          life: .14 + Math.random() * .08,
          scaleFrom: (.16 + Math.random() * .1) * c.scale,
          scaleTo: .04 * c.scale,
          alphaFrom: .45,
          alphaTo: 0,
          tint: Math.random() < .5 ? q.white : q.sky,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: c.scale
        })
      }
    }
    emitFlightSpirals(e, t, n) {
      let {
        tex: r,
        u: i,
        v: a,
        tip: o,
        at: s,
        s: c
      } = n;
      for (e.acc.spiral += t * Y.spiral; e.acc.spiral >= 1;) {
        --e.acc.spiral;
        let t = Math.random() < .5 ? -1 : 1,
          n = this.regla.t * 24 + e.phase + (t > 0 ? 0 : Math.PI),
          l = s(o.x, t * (o.y + Math.cos(n) * .18)),
          u = Math.sin(n) * 5 * c.scale;
        this.ctx.fx.particles.spawn({
          texture: r.disc,
          x: l.x,
          y: l.y + u,
          vx: i.x * a * .08 - Math.sin(n) * 30 * c.scale,
          vy: i.y * a * .08 + Math.cos(n) * 18 * c.scale,
          drag: 3,
          life: .2 + Math.random() * .1,
          scaleFrom: .022 * c.scale,
          scaleTo: .008 * c.scale,
          alphaFrom: .8,
          alphaTo: 0,
          tint: q.white,
          depthScale: c.scale
        })
      }
    }
    emitFlightFeathers(e, t, n) {
      let {
        tex: r,
        u: i,
        v: a,
        tip: o,
        at: s,
        s: c
      } = n;
      for (e.acc.feather += t * Y.feather; e.acc.feather >= 1;) {
        --e.acc.feather;
        let t = s(o.x - .3, (Math.random() * 2 - 1) * .8);
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: t.x,
          y: t.y,
          vx: i.x * a * .12 + (Math.random() - .5) * 40 * c.scale,
          vy: i.y * a * .12 - 20 * c.scale,
          gravity: 45 * c.scale,
          drag: 2.2,
          life: .6 + Math.random() * .3,
          scaleFrom: .07 * c.scale,
          scaleTo: .05 * c.scale,
          alphaFrom: .85,
          alphaTo: 0,
          tint: q.white,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 14,
          stretch: .5,
          depthScale: c.scale
        })
      }
    }
    emitFlightDust(e, t, n, r) {
      let {
        tex: i,
        u: a,
        v: o
      } = r;
      t.acc.dust += n * Y.dust;
      let s = c(e.pos.x, e.pos.z, this.ctx.fx.camX);
      for (; t.acc.dust >= 1;) --t.acc.dust, this.ctx.fx.smoke.spawn({
        texture: i.puff,
        x: s.sx + (Math.random() - .5) * 14 * s.scale,
        y: s.sy - 2 * s.scale,
        vx: a.x * o * .12,
        vy: -(10 + Math.random() * 14) * s.scale,
        drag: 1.6,
        life: .5 + Math.random() * .3,
        scaleFrom: .1 * s.scale,
        scaleTo: .32 * s.scale,
        alphaFrom: .2,
        alphaTo: 0,
        tint: q.dust,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2,
        depthScale: s.scale
      })
    }
    burstParticles(e, t) {
      let n = E(),
        r = t.depthScale,
        i = e.cutScreen;
      this.ctx.fx.particles.burst(12, () => {
        let e = Math.random() * Math.PI * 2,
          t = (160 + Math.random() * 180) * r;
        return {
          texture: n.streak,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .7,
          drag: 5,
          life: .16 + Math.random() * .1,
          scaleFrom: .26 * r,
          scaleTo: .05 * r,
          alphaFrom: .85,
          alphaTo: 0,
          tint: Math.random() < .5 ? q.white : q.sky,
          faceVelocity: !0,
          stretch: 1.5,
          depthScale: r
        }
      });
      let a = Math.hypot(e.axes.ax, e.axes.ay) || 1,
        o = e.axes.ax / a,
        s = e.axes.ay / a;
      this.ctx.fx.particles.burst(6, e => {
        let t = e % 2 == 0 ? 1 : -1,
          a = (260 + Math.random() * 160) * r;
        return {
          texture: n.streak,
          x: i.x,
          y: i.y,
          vx: o * a * t,
          vy: s * a * t,
          drag: 7,
          life: .12 + Math.random() * .05,
          scaleFrom: .22 * r,
          scaleTo: .06 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: e < 2 ? q.white : q.sky,
          faceVelocity: !0,
          stretch: 1.4,
          depthScale: r
        }
      });
      let c = t.feetScreenPoint;
      this.ctx.fx.smoke.burst(4, () => {
        let e = (Math.random() - .5) * Math.PI;
        return {
          texture: n.puff,
          x: c.x + (Math.random() - .5) * 16 * r,
          y: c.y - 3 * r,
          vx: Math.sin(e) * 50 * r,
          vy: -(14 + Math.random() * 20) * r,
          drag: 1.8,
          life: .55 + Math.random() * .25,
          scaleFrom: .16 * r,
          scaleTo: .48 * r,
          alphaFrom: .28,
          alphaTo: 0,
          tint: q.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(3, () => ({
        texture: n.streak,
        x: i.x,
        y: i.y,
        vx: (Math.random() - .5) * 120 * r,
        vy: -(40 + Math.random() * 60) * r,
        gravity: 60 * r,
        drag: 2,
        life: .7 + Math.random() * .3,
        scaleFrom: .08 * r,
        scaleTo: .06 * r,
        alphaFrom: .9,
        alphaTo: 0,
        tint: q.white,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 12,
        stretch: .5,
        depthScale: r
      }))
    }
  };

function Z(e, t, n, r, i) {
  let a = new K(e, t, n, L(e, t, n, r));
  return i?.(a), h(e).add(a), !0
}
var Q = {
  ...t,
  cast: (e, t, n, r) => Z(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= w(e) * .75,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => Z(e, t, n, r, t => e.fx.add(new X(e, t))),
  indicator: {
    draw(e, t) {
      let n = I(t, t.facing);
      e.fan.draw(A(t.caster.pos, n, t.move), t.move, l.bodyRadius, e.cam, e.time, e.hitK), e.feetRing(t.caster, n)
    },
    wouldHit(e) {
      let t = A(e.caster.pos, I(e, e.toCursor), e.move);
      return j(e, `proyectil`).some(n => k(t, e.move.radio ?? 16, n.radioDeGolpe, n.pos))
    }
  }
};
export {
  Q as
  default
};
