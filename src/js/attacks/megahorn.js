import {
  $a as e,
  $r as t,
  Pi as n,
  Pn as r,
  Ui as i,
  Vi as a,
  Xi as o,
  no as s,
  uo as c
} from "/js/rules/regions.js";
import {
  $ as l,
  J as u,
  a as d,
  gt as f,
  ht as p,
  o as m,
  t as h,
  v as g,
  xn as _,
  yt as v
} from "/js/game/curves.js";
import {
  f as y,
  m as b,
  p as x,
  t as S
} from "/js/game/textures.js";
import {
  o as C,
  r as w
} from "/js/game/release.js";
import {
  nt as T
} from "/js/game/index.js";
import {
  l as E,
  n as D
} from "/js/game/indicator-shapes.js";
import {
  r as O
} from "/js/rules/rules.js";
import {
  n as k
} from "/js/game/visual-random.js";
import {
  c as A,
  d as j,
  t as M
} from "/js/effects/charge-shared.js";
import {
  n as N
} from "/js/effects/axis-quad.js";
import {
  t as P
} from "/js/effects/gleam-textures.js";
import {
  t as F
} from "/js/effects/visible-body.js";
import {
  n as I,
  r as L,
  t as R
} from "/js/effects/megahorn-art.js";
import {
  r as z
} from "/js/effects/electric-kit.js";
import { killParams, grounded, contactState } from "/js/effects/instant-kill.js";
var B = {
  carga: n.corto,
  velocidad: 620,
  punta: 30,
  empuje: 76,
  aturdimiento: .3,
  parada: .08,
  recuperaGolpe: .22,
  recuperaFallo: .46,
  contacto: `melee`
};

function V(e, t, n, r = B.punta) {
  return {
    cuerpo: {
      x: e.x + t.x * n,
      z: e.z + t.z * n
    },
    punta: {
      x: e.x + t.x * (n + r),
      z: e.z + t.z * (n + r)
    }
  }
}

function H(e, t = B.punta) {
  return e + t
}

function U(e, t = B.velocidad) {
  return e / Math.max(1, t)
}

function W(e, n, r, i, a, o, s = B.punta) {
  let c = V(e, n, r, s),
    l = V(e, n, i, s),
    u = r <= 0 ? c.cuerpo : c.punta,
    d = a.filter(t => T(e, n, t.pos)),
    f = t(u, l.punta, d, o);
  if (!f) return null;
  let p = (f.at.x - e.x) * n.x + (f.at.z - e.z) * n.z,
    m = Math.min(i, Math.max(r <= 0 ? 0 : r, p - s));
  return {
    id: f.id,
    at: f.at,
    cuerpo: V(e, n, m, s).cuerpo,
    recorrido: m
  }
}
var G = {
    ki: [R.body, R.lime, R.hot],
    lime: R.lime,
    dust: 14268810,
    flash: 14221210,
    casterTint: 13172618,
    hitTint: 15007664
  },
  K = {
    adelante: .35,
    arriba: .3,
    fade: .22,
    hitFade: .18
  },
  q = {
    gather: 70,
    run: 90
  },
  J = class extends M {
    horn;
    pal;
    acc = {
      gather: 0,
      run: 0
    };
    time = 0;
    grow = 0;
    hitAt = -1;
    fadeFrom = -1;
    // estilo (createHornAttack): another horn drawing (megahorn-art.js) and its colors; none = Megahorn's green
    constructor(e, t, estilo) {
      super(e, t), this.pal = estilo?.pal ?? G, this.horn = new L(void 0, estilo?.arte), e.fx.world.addChild(this.horn.mesh), this.caster.flashTint(this.pal.casterTint, B.carga)
    }
    get phase() {
      return this.regla.fase
    }
    update(e) {
      this.time += e, this.phase === `carrera` && this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX);
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a, e.dano ?? 0);
      if (this.ahogado) return !0;
      switch (this.phase) {
        case `carga`:
          this.updateCharge(e);
          break;
        case `carrera`:
          this.emitRun(e), this.drawHorn();
          break;
        case `cornada`:
        case `recupera`:
          this.drawHorn();
          break;
        case `fin`:
          return this.soltarOyente(), !this.drawHorn()
      }
      return !1
    }
    destroy() {
      this.soltarOyente(), this.horn.destroy()
    }
    alFase(e, t, n) {
      switch (e) {
        case `ahogo`:
          this.horn.hide(), this.caster.isRetired || this.caster.setSquash(1, 1), this.ahogado = !0;
          break;
        case `carrera`:
          this.caster.setSquash(1, 1), A(this.ctx, this.caster, 8, 90, this.pal.dust), this.ctx.fx.shake(2.2, .08);
          break;
        case `golpe`: {
          if (!t) break;
          let e = this.regla.golpe;
          this.hitAt = this.time, n > 0 && t.flashTint(this.pal.hitTint, .14), this.ctx.fx.shake(e && e.efectividad > 1 ? 11 : 9, .3), this.ctx.fx.flash(this.pal.flash, .13, .12), this.emitGore();
          break
        }
        case `fallo`:
          A(this.ctx, this.caster, 12, 110, this.pal.dust), this.emitSparks(10, .6), this.caster.setSquash(1.06, .92);
          break;
        case `recupera`:
          this.fadeFrom = this.time;
          break;
        case `fin`:
          this.caster.isRetired || this.caster.setSquash(1, 1)
      }
    }
    updateCharge(e) {
      let t = h(this.t / B.carga),
        n = m(t);
      this.grow = Math.max(.02, d(t, 1.6)), this.caster.setSquash(1 + .1 * n, 1 - .12 * n), this.emitGather(e, t), this.drawHorn()
    }
    drawHorn() {
      if (!this.caster.isAlive && this.phase === `carga`) return this.horn.hide(), !1;
      let e = this.fadeFrom < 0 ? 1 : 1 - h((this.time - this.fadeFrom) / K.fade);
      if (e <= 0) return this.horn.hide(), !1;
      let t = this.axis(),
        n = this.hornBase(t),
        r = this.hitAt < 0 ? 0 : Math.max(0, 1 - (this.time - this.hitAt) / K.hitFade);
      return this.horn.draw({
        cx: n.x,
        cy: n.y,
        axisX: t.x,
        axisY: t.y,
        unit: t.scale,
        foreshorten: t.foreshorten,
        grow: this.grow * (.75 + .25 * e),
        bend: N(t.x, t.y),
        hit: r,
        time: this.time,
        alpha: e
      }), !0
    }
    axis() {
      return j(this.caster, this.dir, this.ctx.fx.camX)
    }
    hornBase(e) {
      let t = z(this.caster),
        n = F(this.caster),
        r = t.hw * K.adelante * Math.max(.5, Math.min(1, e.foreshorten));
      return {
        x: n.x + e.x * r,
        y: n.top + (n.feet - n.top) * K.arriba + e.y * r
      }
    }
    hornTip() {
      let e = this.axis(),
        t = this.hornBase(e),
        n = Math.max(.5, Math.min(1, e.foreshorten)),
        r = I.largo * this.grow,
        i = N(e.x, e.y) * I.curva * r;
      return {
        x: t.x + e.x * r * e.scale * n - e.y * i * e.scale,
        y: t.y + e.y * r * e.scale * n + e.x * i * e.scale,
        scale: e.scale,
        axis: e
      }
    }
    emitGather(e, t) {
      let n = S(),
        r = this.caster.depthScale,
        i = this.hornBase(this.axis());
      for (this.acc.gather += e * q.gather * (.6 + t); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          t = (24 + Math.random() * 18) * r,
          a = .14 + Math.random() * .06;
        this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: i.x + Math.cos(e) * t,
          y: i.y + Math.sin(e) * t * .75,
          vx: -Math.cos(e) * t / a,
          vy: -Math.sin(e) * t * .75 / a,
          life: a,
          scaleFrom: .16 * r,
          scaleTo: .05 * r,
          alphaFrom: .5,
          alphaTo: 1,
          tint: k(this.pal.ki),
          blend: `normal`,
          rotation: Math.random() * 6.28,
          depthScale: r
        })
      }
    }
    emitRun(e) {
      let t = S(),
        n = this.caster.depthScale,
        r = this.hornTip(),
        i = F(this.caster),
        a = -r.axis.x,
        o = -r.axis.y;
      for (this.acc.run += e * q.run; this.acc.run >= 1;) {
        --this.acc.run;
        let e = Math.random(),
          s = (Math.random() - .5) * 26 * n,
          c = i.x + (r.x - i.x) * e - o * s,
          l = i.y + (r.y - i.y) * e + a * s;
        this.ctx.fx.particles.spawn({
          texture: t.streak,
          x: c,
          y: l,
          vx: a * 220 * n,
          vy: o * 220 * n,
          drag: 5,
          life: .14 + Math.random() * .1,
          scaleFrom: .34 * n,
          scaleTo: .06 * n,
          alphaFrom: .9,
          alphaTo: 0,
          tint: k(this.pal.ki),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: n
        })
      }
      Math.random() < e * 30 && A(this.ctx, this.caster, 1, 60, this.pal.dust)
    }
    emitGore() {
      let e = S(),
        t = P(),
        n = this.hornTip(),
        r = this.caster.depthScale;
      this.ctx.fx.particles.spawn({
        texture: t,
        x: n.x,
        y: n.y,
        vx: 0,
        vy: 0,
        life: .2,
        scaleFrom: 1.5 * r,
        scaleTo: .4 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: 16777215,
        blend: `add`,
        rotation: Math.random() * .5 - .25,
        depthScale: r
      }), this.ctx.fx.particles.spawn({
        texture: e.glow,
        x: n.x,
        y: n.y,
        vx: 0,
        vy: 0,
        life: .26,
        scaleFrom: .6 * r,
        scaleTo: 1.9 * r,
        alphaFrom: .85,
        alphaTo: 0,
        tint: this.pal.lime,
        blend: `normal`,
        depthScale: r
      });
      let i = Math.atan2(n.axis.y, n.axis.x);
      this.ctx.fx.particles.burst(22, () => {
        let t = i + (Math.random() - .5) * 1.9,
          a = (260 + Math.random() * 300) * r;
        return {
          texture: e.streak,
          x: n.x,
          y: n.y,
          vx: Math.cos(t) * a,
          vy: Math.sin(t) * a * .8,
          drag: 5,
          life: .2 + Math.random() * .14,
          scaleFrom: .5 * r,
          scaleTo: .08 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .3 ? 16777215 : k(this.pal.ki),
          blend: Math.random() < .3 ? `add` : `normal`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: r
        }
      }), this.emitSparks(14, 1)
    }
    emitSparks(e, t) {
      let n = S(),
        r = this.hornTip(),
        i = this.caster.depthScale;
      this.ctx.fx.particles.burst(e, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
          a = (120 + Math.random() * 200) * i * t;
        return {
          texture: n.spark,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a,
          gravity: 420 * i,
          drag: 1.2,
          life: .3 + Math.random() * .2,
          scaleFrom: .16 * i,
          scaleTo: .04 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: k(this.pal.ki),
          blend: `normal`,
          rotation: Math.random() * 6.28,
          depthScale: i
        }
      })
    }
  },
  Y = {
    carga: .15,
    carrera: .6
  },
  X = class {
    caster;
    move;
    radio;
    alcance;
    velocidad;
    dir;
    origen;
    fase = `carga`;
    tFase = 0;
    tiempo = 0;
    d = 0;
    golpe = null;
    id = p();
    ctx;
    hitsAtStart;
    info;
    recuperaPor = 0;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.radio = n.radio ?? 12, this.alcance = n.alcance ?? 110, this.velocidad = n.velocidad ?? B.velocidad, this.dir = x(t.pos, r, o(t.direction)), this.origen = t.pos, this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: t.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: c.bodyRadius,
        contacto: B.contacto
      }, t.lockControl(!0), t.faceTowardWorld({
        x: t.x + this.dir.x * 50,
        z: t.z + this.dir.z * 50
      }), t.playHold(`Attack`, Y.carga), this.emitirFase(`carga`)
    }
    update(e) {
      switch (this.released || this.caster.setArmored(this.caster.isAlive && _(this.move.id, this.fase)), this.tFase += e, this.tiempo += e, this.fase) {
        case `carga`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) return this.release(), this.fase = `fin`, this.emitirFase(`ahogo`), !0;
          this.updateCarga();
          break;
        case `carrera`:
          this.updateCarrera();
          break;
        case `cornada`:
          this.tFase >= B.parada && this.enterRecupera(B.recuperaGolpe);
          break;
        case `recupera`:
          this.tFase >= this.recuperaPor && (this.release(), this.fase = `fin`, this.emitirFase(`fin`))
      }
      return this.fase === `fin`
    }
    destroy() {
      this.release()
    }
    updateCarga() {
      this.origen = this.caster.pos, !(h(this.tFase / B.carga) < 1) && (this.fase = `carrera`, this.tFase = 0, this.origen = this.caster.pos, this.caster.playHold(`Attack`, Y.carrera), C(this.ctx).add(this.info), this.emitirFase(`carrera`))
    }
    updateCarrera() {
      if (!this.caster.isAlive) {
        this.endRun(), this.emitirFase(`cae`), this.enterRecupera(B.recuperaFallo);
        return
      }
      let t = this.d,
        n = Math.min(this.alcance, this.tFase * this.velocidad),
        r = l(this.ctx, this.caster).filter(e => i(B.contacto, this.move.danoFijo === `fulminante` ? contactState(e) : e.estado) > 0 && !e.isInvulnerable && (this.move.danoFijo !== `fulminante` || grounded(e, this.caster))).map(u),
        a = W(this.origen, this.dir, t, n, r, this.radio + c.bodyRadius);
      this.d = a ? a.recorrido : n;
      let o = a ? a.cuerpo : V(this.origen, this.dir, this.d).cuerpo;
      this.moveCaster(s(e(this.ctx), this.caster.pos, o, c.bodyRadius)), this.info.pos = this.caster.pos, this.info.vel = {
        x: this.dir.x * this.velocidad,
        z: this.dir.z * this.velocidad
      }, a ? this.gore(a.id) : (n >= this.alcance || this.tFase >= U(this.alcance, this.velocidad) + .05) && this.miss()
    }
    gore(e) {
      this.endRun(), this.fase = `cornada`, this.tFase = 0;
      let t = g(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: B.contacto,
        knockback: B.empuje,
        stun: B.aturdimiento,
        ...this.move.danoFijo === `fulminante` ? killParams(e) : {}
      }, this.caster.pos);
      this.golpe = t, this.emitirFase(`golpe`, {
        a: e,
        dano: t?.dano ?? 0
      })
    }
    miss() {
      this.endRun(), this.emitirFase(`fallo`), this.enterRecupera(B.recuperaFallo)
    }
    endRun() {
      C(this.ctx).delete(this.info)
    }
    enterRecupera(e) {
      this.fase = `recupera`, this.tFase = 0, this.recuperaPor = e, this.caster.releaseHold(), this.caster.isAlive && this.caster.play(`Idle`, !0), this.emitirFase(`recupera`)
    }
    release() {
      this.released || (this.released = !0, this.endRun(), w(this.caster, !0))
    }
    moveCaster(e) {
      this.caster.isAlive && (this.caster.x = e.x, this.caster.z = e.z)
    }
    emitirFase(e, t = {}) {
      v(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo,
        ...t
      })
    }
  };

function Z(e, t, n, r, i) {
  let a = new X(e, t, n, r);
  return i?.(a), f(e).add(a), !0
}
function createHornAttack(reglas, estilo) {
  return {
    ...reglas,
    cast: (e, t, n, r) => Z(e, t, n, r, t => e.fx.add(new J(e, t, estilo))),
    bot: {
      wants: (e, {
        d: t,
        player: n
      }) => t >= 20 && t <= H(y(e)) + c.bodyRadius * .5 + a(n),
      lead: (e, t) => O(B.carga, e.velocidad ?? B.velocidad, t)
    },
    indicator: {
      draw(e, {
        caster: t,
        move: n,
        toCursor: r
      }) {
        // Same distance for line and circle (reach + tip), like chargeLane.
        let i = (n.radio ?? 12) + c.bodyRadius * (1 - D.bodyShare),
          a = H(y(n));
        e.flatLane(t.pos, r, a, i), e.target({
          x: t.x + r.x * a,
          z: t.z + r.z * a
        }, r, i, {
          gap: 0,
          fill: .14
        }), e.feetRing(t, r)
      },
      wouldHit(e) {
        let {
          caster: t,
          move: n,
          toCursor: r
        } = e;
        return E(e, `melee`).some(e => (n.danoFijo !== `fulminante` || grounded(e, t)) && T(t.pos, r, e.pos) && b(t.pos, r, H(y(n)), () => (n.radio ?? 12) + c.bodyRadius + a(e), e.pos))
      }
    }
  }
}
var Q = createHornAttack(r);
export {
  createHornAttack,
  Q as
  default
};
