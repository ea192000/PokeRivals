import {
  $a as e,
  $r as t,
  Pi as n,
  Ta as r,
  Ui as i,
  Vi as a,
  Xi as o,
  ja as s,
  no as c,
  pr as l,
  uo as u,
  zi as d
} from "/js/rules/regions.js";
import {
  $ as f,
  Gt as p,
  J as m,
  S as h,
  a as g,
  gt as _,
  l as v,
  o as y,
  t as b,
  v as x,
  vt as S,
  xn as C
} from "/js/game/curves.js";
import {
  p as w,
  t as T
} from "/js/game/textures.js";
import {
  i as E,
  r as D
} from "/js/game/release.js";
import {
  nt as O
} from "/js/game/index.js";
import {
  l as k,
  o as ee
} from "/js/game/indicator-shapes.js";
import {
  At as A
} from "/js/rules/rules.js";
import {
  n as j
} from "/js/game/visual-random.js";
import {
  n as M,
  r as N,
  t as P
} from "/js/effects/play-rough-art.js";
import {
  t as F
} from "/js/rules/phase-rule.js";
import {
  t as I
} from "/js/effects/gleam-textures.js";
var L = {
  carga: n.corto,
  giroMax: 5,
  carrera: .24,
  paso: 110,
  golpes: 3,
  entreGolpes: .16,
  empujeFinal: 46,
  aturdimientoFinal: .22,
  recuperaGolpe: .18,
  recuperaFallo: .33,
  contacto: `melee`
};

function R(e, t = L.paso) {
  if (!(e > 0)) return 0;
  let n = Math.min(1, e);
  return t * (1 - (1 - n) * (1 - n))
}

function z(e, t, n, r = L.paso) {
  let i = R(n, r);
  return {
    x: e.x + t.x * i,
    z: e.z + t.z * i
  }
}

function B(e, n, r, i, a, o, s = L.paso) {
  let c = z(e, n, r, s),
    l = z(e, n, i, s),
    u = a.filter(t => O(e, n, t.pos)),
    f = t(c, l, u, o);
  if (!f) return null;
  let p = d(c, l),
    m = p > 1e-6 ? d(c, f.at) / p : 0;
  return {
    id: f.id,
    cuerpo: f.at,
    k: r + (i - r) * m
  }
}

function V(e, t, n, r, i = L.paso) {
  if (!O(e, t, r)) return !1;
  let a = r.x - e.x,
    o = r.z - e.z,
    s = a * t.x + o * t.z,
    c = -a * t.z + o * t.x;
  return Math.hypot(s - Math.max(0, Math.min(i, s)), c) <= n
}

function H(e = L.golpes) {
  return e >= 1 ? 1 / Math.floor(e) : 1
}

function U(e, t, n = L.golpes, r = L.entreGolpes) {
  let i = [];
  for (let a = 0; a < n; a++) {
    let n = a * r;
    n > e && n <= t && i.push(a)
  }
  return i
}

function W(e = L.golpes, t = L.entreGolpes) {
  return Math.max(0, e - 1) * t
}

function G(e, t = L.golpes, n = L.entreGolpes) {
  return e >= t - 1 ? L.aturdimientoFinal : n + .06
}
var K = {
    carga: .15,
    carrera: .55
  },
  q = class extends F {
    radio;
    dir;
    origin;
    fase = `carga`;
    k = 0;
    target = null;
    golpeado = -1;
    ultimaEfectividad = 1;
    reventada = !1;
    cortada = !1;
    lastAim;
    danoTotal = 0;
    recoverFor = 0;
    constructor(e, t, n, r) {
      super(e, t, n), this.radio = n.radio ?? 8, this.dir = w(t.pos, r, o(t.direction)), this.lastAim = r, this.origin = t.pos, t.lockControl(!0), t.faceTowardWorld(r), t.playHold(`Attack`, K.carga)
    }
    update(e) {
      switch (this.liberada || this.caster.setArmored(this.caster.isAlive && C(this.move.id, this.fase)), this.t += e, this.fase) {
        case `carga`:
          if (this.cortadoEnElAviso) return this.cortada = !0, this.liberar(), this.fase = `fin`, !0;
          this.updateCharge(e);
          break;
        case `carrera`:
          this.updateRun();
          break;
        case `nube`:
          this.updateCloud(e);
          break;
        case `recupera`:
          this.t >= this.recoverFor && (this.liberar(), this.fase = `fin`)
      }
      return this.fase === `fin`
    }
    updateCharge(e) {
      let t = v(this.t, 0, L.carga);
      this.steer(e), this.origin = this.caster.pos, t >= 1 && (this.fase = `carrera`, this.t = 0, this.origin = this.caster.pos, this.caster.playHold(`Attack`, K.carrera), this.emitirFase(`carrera`))
    }
    updateRun() {
      if (!this.caster.isAlive) {
        this.enterRecover(L.recuperaFallo);
        return
      }
      let t = this.k,
        n = Math.min(1, this.t / L.carrera),
        r = f(this.ctx, this.caster).filter(e => i(L.contacto, e.estado) > 0 && !e.isInvulnerable).map(m),
        a = B(this.origin, this.dir, t, n, r, u.bodyRadius * 2 + this.radio);
      this.k = a ? a.k : n;
      let o = a ? a.cuerpo : z(this.origin, this.dir, this.k),
        s = c(e(this.ctx), this.caster.pos, o, u.bodyRadius);
      this.caster.x = s.x, this.caster.z = s.z, a ? this.startCloud(a.id) : n >= 1 && (this.emitirFase(`frena`), this.enterRecover(L.recuperaFallo))
    }
    startCloud(e) {
      this.fase = `nube`, this.t = 0, this.target = e, this.emitirFase(`nube`, {
        a: e
      }), this.strikes(-1, 0)
    }
    updateCloud(e) {
      let t = this.t - e;
      this.strikes(t, this.t);
      let n = !this.caster.isAlive || !this.target?.isAlive;
      (this.t >= W() || n) && (this.pop(), this.enterRecover(L.recuperaGolpe))
    }
    strikes(e, t) {
      let n = this.target;
      if (n)
        for (let i of U(e, t)) {
          if (i <= this.golpeado) continue;
          this.golpeado = i;
          let e = i >= L.golpes - 1,
            t = x(this.ctx, this.caster, n, {
              moveId: this.move.id,
              poder: this.move.poder,
              clase: this.move.clase,
              tipo: this.move.tipo,
              contacto: L.contacto,
              factor: H(),
              knockback: e ? L.empujeFinal : 0,
              stun: G(i)
            }, this.caster.pos);
          if (t ? (this.danoTotal += t.dano, this.ultimaEfectividad = t.efectividad, this.emitirFase(`golpe`, {
              a: n,
              dano: t.dano
            })) : this.emitirFase(`aire`, {
              a: n
            }), e) {
            let e = this.move.bajar;
            this.danoTotal > 0 && e && r(e.prob, p(this.ctx).siguiente) && h(this.ctx, n, e.stat, e.etapas, e.segundos), this.pop()
          }
        }
    }
    pop() {
      this.reventada || (this.reventada = !0, this.emitirFase(`puf`))
    }
    enterRecover(e) {
      this.fase = `recupera`, this.t = 0, this.recoverFor = e, E(this.caster)
    }
    steer(e) {
      let t = A(this.ctx, this.caster, this.dir, this.lastAim, L.giroMax * e);
      this.dir = t.dir, this.lastAim = t.aim
    }
    alSoltar() {
      D(this.caster, !0)
    }
  },
  J = {
    pastel: [16746188, 16756958, 13933823, 16761048, 16777215],
    hearts: [16743108, 16752598, 16762084],
    stars: [16777215, 16769778, 14861567],
    dust: 16763112,
    flash: 16767216,
    casterTint: 16762086,
    hitTint: 16769268
  },
  Y = {
    nube: 46,
    achatado: .82,
    forma: .08,
    puf: .3,
    fogonazo: .12,
    poseCarga: K.carga,
    poseCarrera: K.carrera
  },
  X = {
    gather: 60,
    run: 70,
    cloud: 34
  },
  Z = class {
    ctx;
    regla;
    caster;
    cloud = new P;
    acc = {
      gather: 0,
      run: 0,
      cloud: 0
    };
    soltarOyente;
    time = 0;
    cloudAt = {
      x: 0,
      z: 0
    };
    cloudHeight = 16;
    hitAt = -1;
    popAt = -1;
    terminado = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t;
      let n = t.caster;
      this.caster = n, e.fx.world.addChild(this.cloud.mesh), n.flashTint(J.casterTint, L.carga), this.soltarOyente = S(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre, e.a)
      })
    }
    get dir() {
      return this.regla.dir
    }
    update(e) {
      let t = this.regla;
      if (this.time += e, t.cortada) return this.enderezar(), !0;
      switch (t.fase) {
        case `carga`:
          return this.updateCharge(e), !1;
        case `carrera`:
          return this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX), this.emitRun(e), !1;
        case `nube`:
          return this.caster.isAlive && t.target?.isAlive && this.locateCloud(), this.drawCloud(0), this.emitCloud(e), !1;
        case `recupera`:
          return this.drawPop(), !1;
        case `fin`:
          return this.terminado || (this.terminado = !0, this.enderezar()), this.drawPop()
      }
    }
    destroy() {
      this.soltarOyente(), this.enderezar(), this.cloud.destroy()
    }
    alFase(e, t) {
      e === `carrera` ? (this.caster.setSquash(1, 1), this.emitDustPuff(this.caster, 7, 90)) : e === `frena` ? this.emitDustPuff(this.caster, 8, 70) : e === `nube` ? (this.locateCloud(), this.ctx.fx.flash(J.flash, .1, .1)) : (e === `golpe` || e === `aire`) && t ? this.strike(t, e === `golpe`) : e === `puf` && this.pop()
    }
    enderezar() {
      this.caster.isRetired || this.caster.setSquash(1, 1)
    }
    updateCharge(e) {
      let t = v(this.regla.t, 0, L.carga);
      this.caster.setSquash(1 - .12 * y(t), 1 + .08 * y(t)), this.emitGather(e, t)
    }
    strike(e, t) {
      let n = this.regla.golpeado >= L.golpes - 1;
      this.hitAt = this.time, t && (e.flashTint(J.hitTint, .08), this.ctx.fx.shake(n ? this.regla.ultimaEfectividad > 1 ? 8 : 6 : 3.2, n ? .22 : .1)), this.emitStrike(n), n && e.reproject()
    }
    pop() {
      this.popAt >= 0 || (this.popAt = this.time, this.ctx.fx.flash(J.flash, .18, .16), this.emitPop())
    }
    drawPop() {
      if (this.popAt < 0) return this.cloud.hide(), this.regla.fase === `fin`;
      let e = b((this.time - this.popAt) / Y.puf);
      return e >= 1 ? (this.cloud.hide(), this.regla.fase === `fin`) : (this.drawCloud(y(e)), !1)
    }
    drawCloud(e) {
      let t = this.cloudScreen(),
        n = this.popAt >= 0 ? 1 : g(b(this.regla.t / Y.forma), 2),
        r = this.hitAt >= 0 ? Math.max(0, 1 - (this.time - this.hitAt) / Y.fogonazo) : 0,
        i = 1 + .05 * Math.sin(this.time * 38) + .08 * r;
      this.cloud.draw({
        x: t.x,
        y: t.y,
        radius: t.r * i,
        squash: Y.achatado,
        puff: Math.min(1, n),
        pop: e,
        hit: r,
        time: this.time
      })
    }
    locateCloud() {
      let e = this.regla.target;
      e && (this.cloudAt = {
        x: (this.caster.x + e.x) / 2,
        z: (this.caster.z + e.z) / 2
      }, this.cloudHeight = (this.bodyHeight(this.caster) + this.bodyHeight(e)) / 2 * 1.3)
    }
    bodyHeight(e) {
      let t = e.depthScale || 1;
      return Math.max(8, (e.feetScreenPoint.y - e.bodyScreenPoint.y) / t)
    }
    cloudScreen() {
      let e = this.ctx.fx.camX,
        t = s(this.cloudAt.x, this.cloudAt.z, e);
      return {
        x: t.sx,
        y: t.sy - this.cloudHeight * t.scale,
        r: Y.nube * t.scale,
        scale: t.scale
      }
    }
    emitGather(e, t) {
      let n = T(),
        r = I(),
        i = this.caster.depthScale,
        a = this.caster.bodyScreenPoint;
      for (this.acc.gather += e * X.gather * (.6 + t); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          t = (26 + Math.random() * 16) * i,
          o = .16 + Math.random() * .06,
          s = Math.random() < .4;
        this.ctx.fx.particles.spawn({
          texture: s ? r : n.spark,
          x: a.x + Math.cos(e) * t,
          y: a.y + Math.sin(e) * t * .75,
          vx: -Math.cos(e) * t / o - Math.sin(e) * 50 * i,
          vy: -Math.sin(e) * t * .75 / o + Math.cos(e) * 40 * i,
          life: o,
          scaleFrom: (s ? .2 : .12) * i,
          scaleTo: .04 * i,
          alphaFrom: .4,
          alphaTo: 1,
          ...Q(j(J.pastel)),
          rotation: Math.random() * 6.28,
          depthScale: i
        })
      }
    }
    emitRun(e) {
      let t = T(),
        n = this.caster.depthScale,
        r = this.caster.bodyScreenPoint,
        i = this.ctx.fx.camX,
        a = s(this.caster.x, this.caster.z, i),
        o = s(this.caster.x - this.dir.x * 10, this.caster.z - this.dir.z * 10, i),
        c = Math.hypot(o.sx - a.sx, o.sy - a.sy) || 1,
        l = (o.sx - a.sx) / c,
        u = (o.sy - a.sy) / c;
      for (this.acc.run += e * X.run; this.acc.run >= 1;) {
        --this.acc.run;
        let e = (Math.random() - .5) * 22 * n,
          i = Math.random() < .5;
        this.ctx.fx.particles.spawn({
          texture: i ? t.streak : t.spark,
          x: r.x - u * e,
          y: r.y + l * e,
          vx: l * 160 * n,
          vy: u * 160 * n,
          drag: 4,
          life: .18 + Math.random() * .12,
          scaleFrom: (i ? .3 : .12) * n,
          scaleTo: .04 * n,
          alphaFrom: .9,
          alphaTo: 0,
          ...Q(j(J.pastel)),
          faceVelocity: i,
          stretch: 1.6,
          depthScale: n
        })
      }
    }
    emitCloud(e) {
      let t = this.cloudScreen();
      for (this.acc.cloud += e * X.cloud; this.acc.cloud >= 1;) --this.acc.cloud, this.spawnToy(t, .7 + Math.random() * .4, 90 + Math.random() * 80);
      if (Math.random() < e * 22) {
        let e = T(),
          n = Math.random() * Math.PI * 2,
          r = t.scale;
        this.ctx.fx.smoke.spawn({
          texture: e.puff,
          x: t.x + Math.cos(n) * t.r * .7,
          y: t.y + Math.sin(n) * t.r * .55,
          vx: Math.cos(n) * 50 * r,
          vy: Math.sin(n) * 40 * r - 15 * r,
          drag: 3,
          life: .35 + Math.random() * .2,
          scaleFrom: .25 * r,
          scaleTo: .55 * r,
          alphaFrom: .55,
          alphaTo: 0,
          tint: J.dust,
          rotation: Math.random() * 6.28,
          depthScale: r
        })
      }
    }
    emitStrike(e) {
      let t = this.cloudScreen(),
        n = I(),
        r = t.scale,
        i = Math.random() * Math.PI * 2,
        a = (e ? 0 : .25 + Math.random() * .35) * t.r;
      this.ctx.fx.particles.spawn({
        texture: n,
        x: t.x + Math.cos(i) * a,
        y: t.y + Math.sin(i) * a * .7,
        vx: 0,
        vy: 0,
        life: .16,
        scaleFrom: (e ? 1.2 : .8) * r,
        scaleTo: .3 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: 16777215,
        blend: `add`,
        rotation: Math.random() * .6 - .3,
        depthScale: r
      });
      for (let n = 0; n < (e ? 0 : 4); n++) this.spawnToy(t, .9 + Math.random() * .4, 150 + Math.random() * 100)
    }
    emitPop() {
      let e = this.cloudScreen(),
        t = T(),
        n = I(),
        r = e.scale;
      for (let t = 0; t < 14; t++) this.spawnToy(e, 1 + Math.random() * .5, 220 + Math.random() * 160);
      this.ctx.fx.particles.burst(18, () => {
        let i = Math.random() * Math.PI * 2,
          a = (160 + Math.random() * 220) * r;
        return {
          texture: Math.random() < .5 ? n : t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * .75,
          drag: 4,
          life: .35 + Math.random() * .25,
          scaleFrom: .22 * r,
          scaleTo: .04 * r,
          alphaFrom: 1,
          alphaTo: 0,
          ...Q(j(J.pastel)),
          rotation: Math.random() * 6.28,
          rotationSpeed: 4,
          depthScale: r
        }
      }), this.ctx.fx.smoke.burst(9, () => {
        let n = Math.random() * Math.PI * 2,
          i = (70 + Math.random() * 90) * r;
        return {
          texture: t.puff,
          x: e.x + Math.cos(n) * e.r * .4,
          y: e.y + Math.sin(n) * e.r * .3,
          vx: Math.cos(n) * i,
          vy: Math.sin(n) * i * .6 - 20 * r,
          drag: 2.8,
          life: .5 + Math.random() * .3,
          scaleFrom: .4 * r,
          scaleTo: .9 * r,
          alphaFrom: .6,
          alphaTo: 0,
          tint: J.dust,
          rotation: Math.random() * 6.28,
          depthScale: r
        }
      })
    }
    spawnToy(e, t, n) {
      let r = e.scale,
        i = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.6,
        a = Math.random() < .5,
        o = (a ? .36 : .3) * t * r;
      this.ctx.fx.particles.spawn({
        texture: a ? M() : N(),
        x: e.x + Math.cos(i) * e.r * .75,
        y: e.y + Math.sin(i) * e.r * .6,
        vx: Math.cos(i) * n * r,
        vy: Math.sin(i) * n * r * .8,
        gravity: 260 * r,
        drag: 1.5,
        life: .45 + Math.random() * .25,
        scaleFrom: o,
        scaleTo: o * .5,
        alphaFrom: 1,
        alphaTo: 0,
        ...Q(j(a ? J.hearts : J.stars)),
        rotation: a ? (Math.random() - .5) * .6 : Math.random() * 6.28,
        rotationSpeed: a ? (Math.random() - .5) * 3 : (Math.random() - .5) * 9,
        depthScale: r
      })
    }
    emitDustPuff(e, t, n) {
      let r = T(),
        i = e.depthScale,
        a = e.feetScreenPoint;
      this.ctx.fx.smoke.burst(t, () => {
        let e = Math.PI + (Math.random() - .5) * Math.PI,
          t = (n * .5 + Math.random() * n) * i;
        return {
          texture: r.puff,
          x: a.x,
          y: a.y - 3 * i,
          vx: Math.cos(e) * t * (Math.random() < .5 ? -1 : 1),
          vy: -Math.abs(Math.sin(e)) * t * .3,
          drag: 3,
          life: .4 + Math.random() * .2,
          scaleFrom: .2 * i,
          scaleTo: .45 * i,
          alphaFrom: .5,
          alphaTo: 0,
          tint: J.dust,
          rotation: Math.random() * 6.28,
          depthScale: i
        }
      })
    }
  };

function Q(e) {
  return {
    tint: e,
    blend: e === 16777215 ? `add` : `normal`
  }
}

function $(e, t, n, r, i) {
  let a = new q(e, t, n, r);
  return i?.(a), _(e).add(a), !0
}
var te = {
  ...l,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= L.paso + u.bodyRadius * 2 + (e.radio ?? 8) - 6 + a(n)
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new Z(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = n.radio ?? 8;
      e.arrow(t.pos, r, L.paso + u.bodyRadius + i, u.bodyRadius + ee(i)), e.target({
        x: t.x + r.x * L.paso,
        z: t.z + r.z * L.paso
      }, r, u.bodyRadius, {
        gap: 0,
        fill: .14
      })
    },
    wouldHit(e) {
      let t = u.bodyRadius + (e.move.radio ?? 8) + u.bodyRadius;
      return k(e, L.contacto).some(n => V(e.caster.pos, e.toCursor, t + a(n), n.pos))
    }
  }
};
export {
  te as
  default
};
