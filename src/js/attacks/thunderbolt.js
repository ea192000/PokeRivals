import { azarConSemilla as o } from "/js/arenas/common/pixels.js";
import {
  rayoAlInstante
} from "/js/effects/weather.js";
import {
  Ri as e,
  Uo as t,
  ja as n
} from "/js/rules/regions.js";
import {
  $ as r,
  gt as i,
  o as a,
  t as s,
  vt as c
} from "/js/game/curves.js";
import {
  s as l
} from "/js/engine/filter.js";
import {
  f as u,
  t as d
} from "/js/game/textures.js";
import {
  n as f
} from "/js/engine/canvas-renderer.js";
import {
  v as p,
  y as m
} from "/js/game/index.js";
import {
  n as h,
  t as g
} from "/js/game/floor-shapes.js";
import {
  l as _
} from "/js/rules/rules.js";
import {
  n as v
} from "/js/game/visual-random.js";
import {
  a as y,
  o as b,
  t as x
} from "/js/game/lightning-path.js";
import {
  n as S
} from "/js/game/paralysis.js";
import {
  n as C,
  t as w
} from "/js/game/thunder-shaders.js";
import {
  t as T
} from "/js/rules/phase-rule.js";
import {
  n as E
} from "/js/effects/landing.js";
import {
  t as D
} from "/js/effects/overhead-discharge.js";
import {
  a as O,
  c as k,
  i as A,
  l as j,
  n as M,
  o as N,
  r as P,
  s as F,
  t as I,
  u as L
} from "/js/effects/thunder-shared.js";
var R = {
    core: 16777215,
    yellow: 16769354,
    glow: 16761370,
    leader: 16774048,
    rim: 15764490,
    flash: 16774084,
    cloud: 2501180,
    cloudLit: 16771496,
    ring: 16773280,
    spark: [16777215, 16773754, 16764928],
    dust: 6182995,
    hot: [16774870, 16757575, 14701082, 4856332],
    char: 1315864,
    ash: 3815998
  },
  z = {
    topY: -60,
    halfLeader: 13,
    halfStroke: 30,
    core: .13,
    body: .3,
    subida: .09,
    quemaAvanza: .11,
    arcos: .42,
    arcosGruesos: 6,
    crepitar: .16,
    rayosCrepitar: 14,
    domo: .16,
    anilloAbre: .1,
    anilloVive: .4,
    enfria: .35,
    queda: 1.3,
    borra: 1.1,
    parpadeo: .04
  },
  B = {
    avanza: z.quemaAvanza,
    enfria: .9,
    anchos: [1.1, .8, .6],
    colores: R
  },
  V = z.queda + z.borra,
  H = class {
    ctx;
    regla;
    caster;
    target;
    radio;
    rng;
    soltarOyente;
    ahogada = !1;
    topY = z.topY;
    trunk;
    branches;
    scorch;
    floorG = new f;
    arcsG = new f;
    cloudGlow;
    groundGlow;
    dome;
    trazas;
    golpes;
    finDescargas;
    topX;
    casterArcs = [];
    floorArcs = [];
    crackle = [];
    streamers = [];
    flickerAt = 0;
    t = 0;
    reGolpe = 1;
    acc = {
      cloud: 0,
      spark: 0
    };
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.target = t.target, this.radio = t.radio;
      this.thick = t.bolt?.thick ?? 1;
      let n = Math.floor(Math.random() * 1e9);
      this.rng = o(n ^ 1540483477);
      let r = b(o(n));
      this.trunk = new w([r.tronco]), this.topX = r.tronco.points[0]?.x ?? 0, this.branches = new w(r.ramas), this.trazas = y(o(n + 1), this.radio), this.golpes = j(o(n + 2)), this.finDescargas = L(this.golpes), this.scorch = new C(n % 1e3 / 20);
      let i = d();
      this.cloudGlow = new l(i.glow), this.groundGlow = new l(i.glow), this.dome = new l(i.glow);
      for (let e of [this.cloudGlow, this.groundGlow, this.dome]) e.anchor.set(.5), e.blendMode = `add`, e.visible = !1;
      this.cloudGlow.tint = R.cloudLit, this.groundGlow.tint = R.glow, this.dome.tint = R.yellow, this.dome.anchor.set(.5, .62), e.fx.floor.addChild(this.scorch.mesh, this.floorG), e.fx.world.addChild(this.branches.mesh, this.trunk.mesh, this.arcsG, this.groundGlow, this.dome, this.cloudGlow), this.soltarOyente = c(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `golpe` ? this.onStrike() : e.nombre === `ahogo` && (this.ahogada = !0))
      })
    }
    update(e) {
      if (this.ahogada) return !0;
      this.t += this.regla.fase === `golpe` ? e : e / this.regla.slow;
      let t = n(this.target.x, this.target.z, this.ctx.fx.camX),
        r = Math.max(40, t.sy - this.topY);
      this.floorG.clear(), this.arcsG.clear(), this.flicker();
      let i = this.regla.fase;
      if (i === `carga`) return this.drawCharge(e), this.drawTelegraph(t, this.t / O.carga * .3), this.emitCloud(e, t, r, 1), !1;
      if (i === `lider`) {
        let n = this.t - O.carga,
          i = F(n);
        this.drawUpBolt(n), this.drawTelegraph(t, .3 + .7 * i), this.drawStreamers(t, i), this.emitCloud(e, t, r, 1);
        let a = .75 + .25 * this.rng(),
          o = z.halfLeader * t.scale * this.thick,
          s = {
            core: z.core,
            body: z.body * .75
          };
        return this.trunk.draw({
          x: t.sx,
          y: t.sy,
          height: r,
          half: o,
          ...s,
          progress: i,
          leader: a,
          stroke: 0,
          after: 0
        }), this.branches.draw({
          x: t.sx,
          y: t.sy,
          height: r,
          half: o,
          ...s,
          progress: i,
          leader: a * .8,
          stroke: 0,
          after: 0
        }), this.cloudGlow.visible = this.rng() < .25, this.placeCloudGlow(t, r, .35), !1
      }
      let a = this.t - (this.regla.instantaneo ? 0 : A);
      return this.checkRestrikes(a, t), this.drawStrike(a, t, r, e), a >= V
    }
    destroy() {
      this.soltarOyente(), this.trunk.destroy(), this.branches.destroy(), this.scorch.destroy(), this.floorG.destroy(), this.arcsG.destroy(), this.cloudGlow.destroy(), this.groundGlow.destroy(), this.dome.destroy()
    }
    onStrike() {
      let e = n(this.target.x, this.target.z, this.ctx.fx.camX),
        t = this.regla.pego;
      this.ctx.fx.flash(R.flash, .55, .18), this.ctx.fx.shake(t ? 10 : 8, .34), this.burstSparks(e, 1), this.burstRim(e);
      let r = d(),
        i = e.scale;
      this.ctx.fx.smoke.burst(12, () => {
        let t = Math.random() * Math.PI * 2,
          n = (25 + Math.random() * 45) * i;
        return {
          texture: r.puff,
          x: e.sx + Math.cos(t) * this.radio * .3 * i,
          y: e.sy - 2 * i,
          vx: Math.cos(t) * n,
          vy: -(18 + Math.random() * 30) * i,
          drag: 1.2,
          life: .9 + Math.random() * .6,
          scaleFrom: .25 * i,
          scaleTo: .8 * i,
          alphaFrom: .5,
          alphaTo: 0,
          tint: R.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.2
        }
      })
    }
    checkRestrikes(e, t) {
      let n = this.golpes[this.reGolpe];
      !n || e < n.t || (this.reGolpe += 1, this.ctx.fx.flash(R.flash, .3 * n.brillo, .08), this.ctx.fx.shake(3, .1), this.burstSparks(t, n.brillo * .5))
    }
    drawStrike(e, t, n, r) {
      let i = t.scale,
        o = k(e, this.golpes),
        c = e - this.finDescargas,
        l = c <= 0 ? .8 : .8 * s(1 - c / O.persistencia),
        u = (z.halfLeader + (z.halfStroke - z.halfLeader) * Math.min(1, o * 1.4)) * i * this.thick;
      this.trunk.draw({
        x: t.sx,
        y: t.sy,
        height: n,
        half: u,
        core: z.core + .03 * o,
        body: z.body,
        progress: 1,
        leader: 0,
        stroke: o,
        after: l
      });
      let d = e < .05 ? o * .55 : 0;
      this.branches.draw({
        x: t.sx,
        y: t.sy,
        height: n,
        half: u * .85,
        core: z.core,
        body: z.body,
        progress: 1,
        leader: 0,
        stroke: d,
        after: l * .35 * s(1 - e / .25)
      }), this.groundGlow.visible = o > .02, this.groundGlow.position.set(t.sx, t.sy - 4 * i), this.groundGlow.scale.set(this.radio * 2.4 * i / 128 * (.8 + o), this.radio * 1.2 * i / 128 * (.8 + o)), this.groundGlow.alpha = Math.min(1, o * 1.2), this.drawDome(e, t, o), this.cloudGlow.visible = o > .02, this.placeCloudGlow(t, n, o), this.emitCloud(r, t, n, s(1 - e / .4));
      let f = Math.exp(-e / z.enfria),
        p = e <= z.queda ? 0 : s((e - z.queda) / z.borra);
      this.scorch.draw({
        center: this.target,
        radio: this.radio,
        camX: this.ctx.fx.camX,
        heat: f,
        ring: s(1 - e / z.anilloVive) * (.6 + .6 * Math.min(1, o * 2)),
        ringR: this.radio * a(e / z.anilloAbre),
        flash: o,
        fade: p,
        alpha: 1
      }), this.drawLichtenberg(e, i, o, p), e < z.crepitar && this.drawCrackle(t, 1 - e / z.crepitar), e < z.arcos && this.drawFloorArcs(t, Math.max(o, .7 * (1 - e / z.arcos))), e < .5 && this.emitCrackle(r, t, 1 - e / .5)
    }
    drawCharge(e) {
      let t = this.caster,
        n = t.depthScale;
      for (let e of this.casterArcs) this.strokeArc(e, 2.4 * n, .95);
      this.emitBodySparks(e, t, 40)
    }
    drawUpBolt(e) {
      if (e > z.subida) return;
      let t = 1 - e / z.subida,
        n = this.caster,
        r = S(n),
        i = {
          x: r.x,
          y: r.y - r.hh
        },
        a = x(this.rng, i, {
          x: i.x + (this.rng() - .5) * 40,
          y: this.topY
        }, 10, 4);
      this.strokeArc(a, 3.4 * n.depthScale, t)
    }
    drawTelegraph(e, t) {
      let n = this.ctx.fx.camX,
        r = .3 + .35 * Math.abs(Math.sin(this.t * 22)) * t;
      g(this.floorG, this.target, this.radio, n, R.ring, .05 + .12 * t), h(this.floorG, this.target, this.radio, n, {
        width: 1.5 * e.scale,
        color: R.ring,
        alpha: r
      })
    }
    drawStreamers(e, t) {
      let n = s((t - .5) / .5);
      if (!(n <= 0))
        for (let t of this.streamers) {
          if (!t[t.length - 1]) continue;
          let r = Math.max(2, Math.ceil(t.length * n));
          this.strokeArc(t.slice(0, r), 2.2 * e.scale, .5 + .5 * n, R.leader)
        }
    }
    drawLichtenberg(e, t, n, r) {
      M(this.floorG, this.trazas, this.target, this.radio, this.ctx.fx.camX, t, {
        e,
        stroke: n,
        fade: r
      }, B)
    }
    drawFloorArcs(e, t) {
      if (!(t <= .02))
        for (let n of this.floorArcs) this.strokeArc(n, 4.2 * e.scale, t)
    }
    drawCrackle(e, t) {
      for (let n of this.crackle) this.strokeArc(n, 1.6 * e.scale, t)
    }
    drawDome(e, t, n) {
      I(this.dome, t, this.radio, e, n, {
        domo: z.domo,
        crece: .08,
        aspecto: .7,
        alfaMax: .7
      })
    }
    strokeArc(e, t, n, r = R.yellow) {
      P(this.arcsG, e, t, n, r, R)
    }
    placeCloudGlow(e, t, n) {
      let r = e.scale;
      this.cloudGlow.position.set(e.sx + this.topX * t, 18), this.cloudGlow.scale.set(160 * r / 128, 70 * r / 128), this.cloudGlow.alpha = Math.min(1, n)
    }
    emitCloud(e, t, n, r) {
      let i = d(),
        a = t.scale,
        o = t.sx + this.topX * n;
      for (this.acc.cloud += e * 30 * r; this.acc.cloud >= 1;) --this.acc.cloud, this.ctx.fx.smoke.spawn({
        texture: i.puff,
        x: o + (Math.random() - .5) * 150 * a,
        y: 4 + Math.random() * 26,
        vx: (Math.random() - .5) * 24,
        vy: 4,
        life: 1.1,
        scaleFrom: .7 * a,
        scaleTo: 1.3 * a,
        alphaFrom: .55,
        alphaTo: 0,
        tint: R.cloud,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * .8,
        depthScale: a
      })
    }
    emitBodySparks(e, t, n) {
      let r = d(),
        i = t.depthScale,
        a = S(t);
      for (this.acc.spark += e * n; this.acc.spark >= 1;) {
        --this.acc.spark;
        let e = Math.random() * Math.PI * 2,
          t = (50 + Math.random() * 70) * i;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: a.x + Math.cos(e) * a.hw,
          y: a.y + Math.sin(e) * a.hh,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 3,
          life: .16 + Math.random() * .1,
          scaleFrom: .16 * i,
          scaleTo: .04 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: v(R.spark),
          blend: `add`,
          faceVelocity: !0,
          stretch: .7,
          depthScale: i
        })
      }
    }
    burstSparks(e, t) {
      let r = d(),
        i = e.scale;
      this.ctx.fx.particles.burst(Math.round(90 * t), () => {
        let n = -Math.PI / 2 + (Math.random() - .5) * 2.8,
          a = (160 + Math.random() * 320) * i * (.6 + .4 * t);
        return {
          texture: r.streak,
          x: e.sx + (Math.random() - .5) * 10 * i,
          y: e.sy - 2 * i,
          vx: Math.cos(n) * a,
          vy: Math.sin(n) * a,
          gravity: 700 * i,
          drag: .6,
          life: .35 + Math.random() * .45,
          scaleFrom: .32 * i,
          scaleTo: .06 * i,
          alphaFrom: 1,
          alphaTo: .2,
          tint: v(R.spark),
          blend: `add`,
          faceVelocity: !0,
          stretch: .8
        }
      }), this.ctx.fx.particles.burst(Math.round(20 * t), () => {
        let e = Math.random() * Math.PI * 2,
          t = Math.sqrt(Math.random()) * this.radio * .9,
          a = n(this.target.x + Math.cos(e) * t, this.target.z + Math.sin(e) * t, this.ctx.fx.camX);
        return {
          texture: r.glow,
          x: a.sx,
          y: a.sy - Math.random() * 8 * i,
          life: .16 + Math.random() * .14,
          scaleFrom: .35 * i,
          scaleTo: .06 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: R.yellow,
          blend: `add`
        }
      })
    }
    burstRim(e) {
      let t = d(),
        r = e.scale,
        i = this.ctx.fx.camX;
      this.ctx.fx.particles.burst(28, () => {
        let a = Math.random() * Math.PI * 2,
          o = n(this.target.x + Math.cos(a) * this.radio, this.target.z + Math.sin(a) * this.radio, i),
          s = o.sx - e.sx,
          c = o.sy - e.sy,
          l = Math.hypot(s, c) || 1,
          u = (90 + Math.random() * 120) * r;
        return {
          texture: t.streak,
          x: o.sx,
          y: o.sy,
          vx: s / l * u,
          vy: c / l * u * .5 - (60 + Math.random() * 80) * r,
          gravity: 500 * r,
          drag: 1.2,
          life: .22 + Math.random() * .2,
          scaleFrom: .22 * r,
          scaleTo: .04 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: v(R.spark),
          blend: `add`,
          faceVelocity: !0,
          stretch: .7
        }
      })
    }
    emitCrackle(e, t, r) {
      let i = d(),
        a = t.scale;
      for (this.acc.spark += e * 50 * r; this.acc.spark >= 1;) {
        --this.acc.spark;
        let e = Math.random() * Math.PI * 2,
          t = Math.sqrt(Math.random()) * this.radio * .9,
          r = n(this.target.x + Math.cos(e) * t, this.target.z + Math.sin(e) * t, this.ctx.fx.camX),
          o = -Math.PI / 2 + (Math.random() - .5) * 1.6,
          s = (40 + Math.random() * 90) * a;
        this.ctx.fx.particles.spawn({
          texture: i.streak,
          x: r.sx,
          y: r.sy,
          vx: Math.cos(o) * s,
          vy: Math.sin(o) * s,
          gravity: 400 * a,
          drag: 1,
          life: .15 + Math.random() * .15,
          scaleFrom: .12 * a,
          scaleTo: .03 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: v(R.spark),
          blend: `add`,
          faceVelocity: !0,
          stretch: .6
        })
      }
    }
    flicker() {
      if (this.t < this.flickerAt) return;
      this.flickerAt = this.t + z.parpadeo;
      let e = this.regla.fase;
      e === `carga` ? this.arcosDeCarga(this.rng) : e === `lider` ? this.arcosDelLider(this.rng) : this.arcosDelPiso(this.rng)
    }
    arcosDeCarga(e) {
      let t = S(this.caster),
        n = () => {
          let n = e() * Math.PI * 2;
          return {
            x: t.x + Math.cos(n) * t.hw,
            y: t.y + Math.sin(n) * t.hh
          }
        };
      this.casterArcs = [0, 1, 2].map(() => x(e, n(), n(), t.hh * .25, 3))
    }
    arcosDelLider(e) {
      let t = n(this.target.x, this.target.z, this.ctx.fx.camX).scale,
        r = [{
          x: 0,
          z: 0
        }, ...[0, 1, 2].map(() => {
          let t = e() * Math.PI * 2,
            n = (.35 + e() * .55) * this.radio;
          return {
            x: Math.cos(t) * n,
            z: Math.sin(t) * n
          }
        })];
      this.streamers = r.map((r, i) => {
        let a = n(this.target.x + r.x, this.target.z + r.z, this.ctx.fx.camX),
          o = (i === 0 ? 34 : 16 + e() * 12) * t;
        return x(e, {
          x: a.sx,
          y: a.sy
        }, {
          x: a.sx + (e() - .5) * 10 * t,
          y: a.sy - o
        }, 4 * t, 3)
      })
    }
    arcosDelPiso(e) {
      let t = this.ctx.fx.camX,
        r = n(this.target.x, this.target.z, t).scale,
        i = (i, a, o, s, c) => {
          let l = n(this.target.x + Math.cos(i) * a, this.target.z + Math.sin(i) * a, t),
            u = n(this.target.x + Math.cos(i) * o, this.target.z + Math.sin(i) * o, t),
            d = x(e, {
              x: l.sx,
              y: l.sy
            }, {
              x: u.sx,
              y: u.sy
            }, s * r, 3);
          return d.map((e, t) => ({
            x: e.x,
            y: e.y - Math.sin(Math.PI * t / (d.length - 1)) * c * r
          }))
        },
        a = z.arcosGruesos,
        o = e() * Math.PI * 2;
      this.floorArcs = [];
      for (let t = 0; t < a; t++) {
        let n = o + t / a * Math.PI * 2 + (e() - .5) * .5;
        this.floorArcs.push(i(n, this.radio * .08, this.radio, 6, 7 + e() * 9));
        let r = n + (e() < .5 ? -1 : 1) * (.3 + e() * .3);
        this.floorArcs.push(i(r, this.radio * .45, this.radio * (.75 + e() * .25), 3, 3 + e() * 4))
      }
      this.crackle = [];
      for (let t = 0; t < z.rayosCrepitar; t++) {
        let t = e() * Math.PI * 2;
        this.crackle.push(i(t, this.radio * .05, this.radio * (.5 + e() * .5), 2.5, 1))
      }
    }
  },
  // bolt ({ warning, push, stun, thick, drawing }): what changes from Thunderbolt's. slow: how much longer its warning is
  U = class extends T {
    target;
    radio;
    fase = `carga`;
    pego = !1;
    constructor(e, t, n, r, bolt) {
      super(e, t, n), this.bolt = bolt, this.slow = bolt ? bolt.warning / A : 1, this.target = r, this.radio = n.radio ?? 37, this.instantaneo = rayoAlInstante(e) || !!(e.fx && e.fx.climaId === `lluvia` && !e.__aclimatado), t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Emit`, `Idle`), m(e).add(this)
    }
    amenazaPara(t, n = 0) {
      if (this.fase !== `lider` || !r(this.ctx, this.caster).includes(t)) return null;
      let i = p(this.target, this.radio + n, t.pos, e(this.caster.pos, this.target));
      return i ? {
        salidas: i,
        falta: Math.max(0, A - this.t) * this.slow
      } : null
    }
    destroy() {
      m(this.ctx).delete(this), super.destroy()
    }
    update(e) {
      if (this.fase === `golpe`) return !0;
      if (!this.caster.isAlive) return this.ahogar();
      if (this.instantaneo) return this.fase = `golpe`, this.strike(), !0;
      return this.t += e / this.slow * (this.fase === `carga` || this.fase === `lider` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.fase === `carga` ? (this.t >= O.carga && (this.fase = `lider`, this.caster.playOnce(`Shock`, `Shoot`, `Attack`)), !1) : this.t >= A && (this.fase = `golpe`, this.strike(), !0)
    }
    strike() {
      this.pego = D(this.ctx, this.caster, this.move, this.target, {
        alcanza: e => N(this.target, this.radio, e.pos, e.estado),
        empuje: this.bolt?.push ?? O.empuje,
        aturdimiento: this.bolt?.stun ?? O.aturdimiento
      }), this.liberar(), this.emitirFase(`golpe`, {
        en: this.target
      })
    }
    ahogar() {
      return this.fase = `ahogo`, this.emitirFase(`ahogo`), this.liberar(), !0
    }
  };

function W(e, t, n, r, bolt) {
  let o = new U(e, t, n, _(e, t, r, u(n)), bolt);
  return e.fx.add(new(bolt?.drawing ?? H)(e, o)), i(e).add(o), !0
}
export const lightning = (rules, bolt) => ({
  ...rules,
  bot: {
    wants: (e, {
      d: t
    }) => t <= u(e),
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => W(e, t, n, r, bolt),
  indicator: E(`proyectil`, 26, u)
});
export { H as BoltDrawing };
export default lightning(t);
