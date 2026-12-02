import {
  $a as e,
  Oa as t,
  Ui as r,
  Vn as i,
  Xi as a,
  eo as o,
  ja as s,
  uo as c,
  zi as l
} from "/js/rules/regions.js";
import {
  $ as u,
  D as d,
  gt as f,
  ht as p,
  o as m,
  t as h,
  v as g,
  vt as _,
  xn as v,
  yt as y
} from "/js/game/curves.js";
import {
  s as b
} from "/js/engine/filter.js";
import {
  f as x,
  t as S
} from "/js/game/textures.js";
import {
  n as C
} from "/js/engine/canvas-renderer.js";
import {
  r as w,
  t as T
} from "/js/game/release.js";
import {
  r as E
} from "/js/game/indicator-shapes.js";
import {
  n as D,
  t as O
} from "/js/game/floor-shapes.js";
import {
  t as k
} from "/js/game/battle-events.js";
import {
  t as A
} from "/js/effects/superpower-shapes.js";
import {
  i as j,
  r as M
} from "/js/effects/superpower-art.js";
import {
  t as N
} from "/js/effects/superpower-floor.js";
import {
  r as P
} from "/js/effects/electric-kit.js";
var F = {
  carga: .39,
  salto: .5,
  cima: .55,
  altura: 96,
  distanciaMinima: 30,
  empuje: 70,
  aturdimiento: .36,
  recuperaGolpe: .22,
  estrellon: {
    fraccion: 1 / 4,
    expuesto: 1
  }
};

function I(e, t, n, r) {
  let i = t.x - e.x,
    a = t.z - e.z,
    o = Math.hypot(i, a),
    s = o > 1e-6 ? i / o : r.x,
    c = o > 1e-6 ? a / o : r.z,
    l = Math.min(Math.max(0, n), Math.max(F.distanciaMinima, o));
  return {
    x: e.x + s * l,
    z: e.z + c * l
  }
}

function L(e, n, r) {
  let i = F,
    a = Math.min(1, Math.max(0, r)),
    o = a * a * (3 - 2 * a),
    s = {
      x: e.x + (n.x - e.x) * o,
      z: e.z + (n.z - e.z) * o
    },
    c = a <= i.cima ? i.altura * t.sin(a / i.cima * (Math.PI / 2)) : i.altura * (1 - ((a - i.cima) / (1 - i.cima)) ** 2);
  return {
    pos: s,
    altura: Math.max(0, c)
  }
}

function R(e, t, n, r) {
  return n === `suelo` && l(e, t) <= r
}

function z(e) {
  return Math.max(1, Math.floor(e * F.estrellon.fraccion))
}

function B(e) {
  return !e.some(e => e > 0)
}
var V = 1.2;

function H(e, t, n, r, i) {
  let a = I(t, n, r, i);
  return o(e, a, c.bodyRadius)
}
var U = class {
    caster;
    move;
    destino;
    radio;
    id = p();
    fase = `carga`;
    t = 0;
    tiempo = 0;
    origen;
    victimas = [];
    golpeo = !1;
    estrellado = !1;
    cancelada = !1;
    terminada = !1;
    ctx;
    hitsAtStart;
    tAterrizaje = 0;
    released = !1;
    constructor(t, n, r, i) {
      this.ctx = t, this.caster = n, this.move = r, this.radio = r.radio ?? 34, this.origen = n.pos, this.destino = H(e(t), n.pos, i, x(r) || 190, a(n.direction)), this.hitsAtStart = n.hitsTaken, n.lockControl(!0), n.faceTowardWorld(this.destino), n.play(`Charge`, !0)
    }
    update(e) {
      if (this.caster.isRetired) return this.cancelada = !0, this.terminar();
      switch (this.released || this.caster.setArmored(this.caster.isAlive && v(this.move.id, this.fase)), this.t += e, this.tiempo += e, this.fase) {
        case `carga`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) {
            this.cancelada = !0, this.fase = `fin`, this.release(), this.emitirFase(`cancela`);
            break
          }
          h(this.t / F.carga) >= 1 && this.saltar();
          break;
        case `salto`:
          if (!this.caster.isAlive) {
            T(this.caster), this.release(), this.fase = `fin`;
            break
          }
          this.updateSalto();
          break;
        case `patada`:
          this.fase = `recupera`, this.t = 0;
          break;
        case `recupera`:
          this.updateRecupera()
      }
      return this.cerrarSiTermino()
    }
    destroy() {
      this.fase === `salto` && T(this.caster), this.release()
    }
    terminar() {
      return this.terminada = !0, !0
    }
    cerrarSiTermino() {
      let e = this.fase === `fin` && (this.released || this.tiempo - this.tAterrizaje >= 1.2);
      return e && (this.terminada = !0), e
    }
    saltar() {
      this.fase = `salto`, this.t = 0, this.origen = this.caster.pos, this.caster.estado = `aire`, this.caster.playOnce(`Attack`, `Strike`), this.emitirFase(`salto`)
    }
    updateSalto() {
      let e = h(this.t / F.salto),
        t = L(this.origen, this.destino, e);
      this.caster.x = t.pos.x, this.caster.z = t.pos.z, this.caster.altura = t.altura, e >= 1 && this.aterrizar()
    }
    aterrizar() {
      this.fase = `patada`, this.t = 0, this.caster.isAlive && (this.caster.x = this.destino.x, this.caster.z = this.destino.z), T(this.caster), this.tAterrizaje = this.tiempo;
      let e = [];
      for (let t of u(this.ctx, this.caster)) {
        if (t.isInvulnerable || r(`melee`, t.estado) === 0 || !R(this.destino, t.pos, t.estado, this.radio)) continue;
        let n = g(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: F.empuje,
          stun: F.aturdimiento
        }, this.destino);
        e.push(n?.dano ?? 0), n && n.dano > 0 && this.victimas.push(t)
      }
      this.estrellado = B(e), this.golpeo = !this.estrellado, this.emitirFase(`aterriza`), this.estrellado && this.estrellar()
    }
    estrellar() {
      let e = this.caster;
      if (!e.isAlive) {
        this.emitirFase(`estrello`, 0);
        return
      }
      let t = e.takeStatusDamage(z(e.maxHp), 16777215);
      e.immobilize(F.estrellon.expuesto), this.emitirFase(`estrello`, t), this.release()
    }
    updateRecupera() {
      this.estrellado ? h(this.t / F.estrellon.expuesto) >= 1 && (this.fase = `fin`) : this.t >= F.recuperaGolpe && (this.release(), this.fase = `fin`)
    }
    emitirFase(e, t) {
      y(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo,
        dano: t
      })
    }
    release() {
      this.released || (this.released = !0, w(this.caster, !0))
    }
  },
  W = {
    crouchY: .8,
    crouchX: 1.12,
    aura: .55,
    head: 12,
    headStretch: 2.6,
    trail: 80,
    gather: 90,
    dome: 1.25,
    domeTime: .34,
    ring: 1.35,
    ringWidth: 12,
    ringTime: .36,
    craterTime: V,
    dust: 22,
    rocks: 12,
    splatY: .62,
    splatX: 1.3
  },
  G = class {
    ctx;
    regla;
    aura = new M;
    dome = new j;
    floor = new N;
    mark = new C;
    head;
    core;
    soltarOyente;
    acc = {
      trail: 0,
      gather: 0
    };
    time = 0;
    landedAt = -1;
    aterrizajeAhora = !1;
    cerrado = !1;
    prevBox = null;
    vel = {
      x: 0,
      y: 1
    };
    constructor(e, t) {
      this.ctx = e, this.regla = t;
      let n = S();
      this.head = new b(n.glow), this.core = new b(n.glow);
      for (let e of [this.head, this.core]) e.anchor.set(.5), e.blendMode = `add`, e.visible = !1;
      this.head.tint = A.hot, this.core.tint = A.core;
      let r = t.caster.container.parent ?? e.fx.world;
      e.fx.floor.addChild(this.floor.mesh, this.mark), r.addChild(this.aura.mesh), e.fx.world.addChild(this.dome.mesh, this.head, this.core), this.soltarOyente = _(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `cancela` ? this.cancelar() : e.nombre === `salto` ? this.saltar() : e.nombre === `aterriza` ? this.aterrizar() : e.nombre === `estrello` && this.estrellar(e.dano ?? 0))
      })
    }
    get caster() {
      return this.regla.caster
    }
    get destino() {
      return this.regla.destino
    }
    get radio() {
      return this.regla.radio
    }
    update(e) {
      let t = this.regla;
      if (t.cancelada) return !0;
      switch (this.time += e, this.aterrizajeAhora &&= (this.landedAt = this.time, !1), this.mark.clear(), t.fase) {
        case `carga`:
          this.updateCarga(e);
          break;
        case `salto`:
          this.caster.isAlive && this.updateSalto(e);
          break;
        case `recupera`:
          this.updateRecupera();
          break;
        case `fin`:
          this.cerrado || (this.cerrado = !0, this.caster.isAlive && this.caster.setSquash(1))
      }
      let n = this.drawLanding();
      return t.terminada && !n
    }
    destroy() {
      this.soltarOyente(), this.aura.destroy(), this.dome.destroy(), this.floor.destroy(), this.mark.destroy(), this.head.destroy(), this.core.destroy()
    }
    cancelar() {
      this.caster.setSquash(1), this.aura.hide()
    }
    saltar() {
      this.caster.setSquash(1.12, .9);
      let e = this.caster.feetScreenPoint;
      this.emitDust(e.x, e.y, this.caster.depthScale, 8, .6), this.ctx.fx.flash(A.hot, .06, .06)
    }
    aterrizar() {
      let e = this.regla;
      this.aterrizajeAhora = !0, this.head.visible = !1, this.core.visible = !1, this.aura.hide();
      for (let t of e.victimas) t.flashTint(16769200, .2);
      this.caster.isAlive && this.caster.reproject();
      let t = s(this.destino.x, this.destino.z, this.ctx.fx.camX);
      this.emitDust(t.sx, t.sy, t.scale, W.dust, 1), e.golpeo && (this.emitRocks(t.sx, t.sy, t.scale), this.ctx.fx.shake(16, .4), this.ctx.fx.flash(A.core, .2, .12))
    }
    estrellar(e) {
      let t = this.caster;
      if (this.ctx.fx.shake(10, .32), !t.isAlive) return;
      let n = t.bodyScreenPoint;
      e > 0 && this.ctx.fx.floatingText({
        x: n.x + 26 * t.depthScale,
        y: n.y
      }, `${e}`, A.hot, t.depthScale * .95), t.flashTint(16777215, .25), this.ctx.fx.floatingText(d(t), k().seEstrello, A.hot, t.depthScale * .95)
    }
    updateCarga(e) {
      let t = W,
        n = h(this.regla.t / F.carga),
        r = m(n);
      this.caster.setSquash(1 - (1 - t.crouchY) * r, 1 + (t.crouchX - 1) * r), this.drawAura(t.aura * r, .4 * n, {
        x: 0,
        y: -1
      }, 4), this.drawMark(.4 * n), this.emitGather(e, n)
    }
    updateSalto(e) {
      let t = W,
        n = h(this.regla.t / F.salto);
      this.caster.reproject();
      let r = h(this.regla.t / .12);
      this.caster.setSquash(1.12 - .12 * r, .9 + .1 * r);
      let i = P(this.caster);
      if (this.prevBox) {
        let e = i.x - this.prevBox.x,
          t = i.y - this.prevBox.y,
          n = Math.hypot(e, t);
        n > .01 && (this.vel = {
          x: e / n,
          y: t / n
        })
      }
      this.prevBox = {
        x: i.x,
        y: i.y
      };
      let a = h((n - F.cima) / (1 - F.cima));
      this.drawAura(t.aura, .15 + .25 * a, this.vel, 8 + 14 * a), this.drawHead(i, .45 + .55 * a), this.drawMark(.4 + .6 * n), this.emitTrail(e, i, .4 + .6 * a)
    }
    updateRecupera() {
      let e = this.regla,
        t = this.caster;
      if (e.estrellado) {
        let n = h(e.t / F.estrellon.expuesto),
          r = W;
        t.isAlive && t.setSquash(r.splatY + (1 - r.splatY) * m(n), r.splatX + (1 - r.splatX) * m(n));
        return
      }
      let n = h(e.t / .1);
      t.isAlive && t.setSquash(.82 + .18 * n, 1.12 - .12 * n)
    }
    drawAura(e, t, n, r) {
      if (!this.caster.isAlive || e <= .01) {
        this.aura.hide();
        return
      }
      let i = this.caster.spriteScreenCenter,
        a = this.caster.renderScale;
      this.aura.draw({
        cx: i.x,
        cy: i.y,
        scaleX: a.x,
        scaleY: a.y,
        texture: this.caster.currentTexture,
        time: this.time,
        power: e,
        pulse: t,
        sputter: 0,
        windX: -n.x * r,
        windY: -n.y * r,
        alpha: 1
      }), this.aura.mesh.zIndex = this.caster.container.zIndex + .001
    }
    drawHead(e, t) {
      let n = this.caster.depthScale,
        r = W.head * n,
        i = e.x + this.vel.x * e.hh * .6,
        a = e.y + e.hh * .75 + this.vel.y * e.hh * .3,
        o = Math.atan2(this.vel.y, this.vel.x);
      for (let [e, n, s] of [
          [this.head, 1, .45],
          [this.core, .5, .6]
        ]) e.visible = !0, e.position.set(i, a), e.rotation = o, e.scale.set(r * n * W.headStretch / 64, r * n / 64), e.alpha = t * s, e.zIndex = 1e6
    }
    drawMark(e) {
      let t = this.ctx.fx.camX,
        n = .4 + .35 * Math.abs(Math.sin(this.time * 20));
      O(this.mark, this.destino, this.radio, t, A.body, .06 + .16 * e), D(this.mark, this.destino, this.radio, t, {
        width: 2,
        color: A.hot,
        alpha: n * Math.min(1, .4 + e)
      })
    }
    drawLanding() {
      if (this.landedAt < 0) return !1;
      let e = W,
        t = this.time - this.landedAt,
        n = this.ctx.fx.camX,
        r = s(this.destino.x, this.destino.z, n),
        i = Math.abs(s(this.destino.x + 10, this.destino.z, n).sx - r.sx) / 10,
        a = this.regla.golpeo ? 1 : .55;
      this.regla.golpeo && (this.dome.draw({
        x: r.sx,
        y: r.sy - 6 * r.scale,
        radius: this.radio * e.dome * i,
        dirX: 0,
        dirY: -1,
        stretch: 1,
        k: t / e.domeTime,
        time: this.time,
        alpha: 1
      }), this.dome.mesh.zIndex = 1e6);
      let o = h(t / e.ringTime),
        c = h(t / e.craterTime);
      return this.floor.draw({
        center: this.destino,
        grid: this.radio * e.ring + 20,
        camX: n,
        dir: {
          x: 1,
          z: 0
        },
        time: this.time,
        ring: {
          radius: 6 + (this.radio * e.ring - 6) * m(o),
          width: e.ringWidth * (1 - .5 * o),
          strength: o < 1 ? (1 - o) ** 1.2 * a : 0
        },
        crater: {
          strength: (1 - m(c)) * a,
          radius: this.radio
        },
        glow: {
          strength: Math.max(0, 1 - t / .22) * a,
          radius: this.radio
        },
        alpha: +(c < 1)
      }), c < 1 || this.regla.golpeo && t < e.domeTime
    }
    emitGather(e, t) {
      if (!this.caster.isAlive) return;
      let n = S(),
        r = this.caster.depthScale,
        i = this.caster.feetScreenPoint,
        a = this.caster.spriteScreenCenter;
      for (this.acc.gather += e * W.gather * (.4 + t); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          t = (26 + Math.random() * 20) * r,
          o = a.x,
          s = (a.y + i.y) / 2,
          c = .18 + Math.random() * .08;
        this.ctx.fx.particles.spawn({
          texture: n.glow,
          x: o + Math.cos(e) * t,
          y: s + Math.sin(e) * t * .8,
          vx: -Math.cos(e) * t / c,
          vy: -Math.sin(e) * t * .8 / c,
          life: c,
          scaleFrom: .05 * r,
          scaleTo: .12 * r,
          alphaFrom: .2,
          alphaTo: .9,
          tint: Math.random() < .4 ? A.core : A.hot,
          blend: `add`,
          depthScale: r
        })
      }
    }
    emitTrail(e, t, n) {
      let r = S(),
        i = this.caster.depthScale;
      for (this.acc.trail += e * W.trail * n; this.acc.trail >= 1;) {
        --this.acc.trail;
        let e = (Math.random() - .5) * t.hw * 1.6,
          n = (Math.random() - .3) * t.hh * 1.6,
          a = (120 + Math.random() * 160) * i;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: t.x - this.vel.y * e - this.vel.x * n,
          y: t.y + this.vel.x * e - this.vel.y * n,
          vx: -this.vel.x * a,
          vy: -this.vel.y * a,
          drag: 4,
          life: .14 + Math.random() * .1,
          scaleFrom: .22 * i,
          scaleTo: .06 * i,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Math.random() < .3 ? A.core : Math.random() < .6 ? A.hot : A.body,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: i
        })
      }
    }
    emitDust(e, t, n, r, i) {
      let a = S();
      for (let o = 0; o < r; o++) {
        let s = o / r * Math.PI * 2 + Math.random() * .2,
          c = this.radio * .4 * n;
        (Math.sin(s) < 0 ? this.ctx.fx.smoke : this.ctx.fx.particles).spawn({
          texture: a.puff,
          x: e + Math.cos(s) * c,
          y: t + Math.sin(s) * c * .45,
          vx: Math.cos(s) * 150 * n * i,
          vy: Math.sin(s) * 55 * n * i - 24 * n,
          drag: 3,
          life: .6 + Math.random() * .35,
          scaleFrom: .22 * n * i,
          scaleTo: .65 * n * i,
          alphaFrom: .6,
          alphaTo: 0,
          tint: Math.random() < .65 ? A.dust : A.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: n
        })
      }
    }
    emitRocks(e, t, n) {
      let r = S();
      this.ctx.fx.particles.burst(W.rocks, () => {
        let i = -Math.PI / 2 + (Math.random() - .5) * 2.4,
          a = (150 + Math.random() * 170) * n;
        return {
          texture: r.rock,
          x: e + (Math.random() - .5) * 20 * n,
          y: t,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a,
          gravity: 520 * n,
          drag: .6,
          life: .5 + Math.random() * .3,
          scaleFrom: (.12 + Math.random() * .12) * n,
          scaleTo: .08 * n,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: Math.random() * 6,
          rotationSpeed: (Math.random() - .5) * 8,
          tint: Math.random() < .5 ? A.dustDark : A.dust,
          depthScale: n
        }
      })
    }
  };

function K(e, t, n, r, i) {
  let a = new U(e, t, n, r);
  return i?.(a), f(e).add(a), !0
}
var q = {
  ...i,
  cast: (e, t, n, r) => K(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= x(e),
    lead: () => F.carga + F.salto
  },
  cast: (e, t, n, r) => K(e, t, n, r, t => e.fx.add(new G(e, t))),
  indicator: {
    draw(t, {
      ctx: n,
      caster: r,
      move: i,
      cursor: a,
      facing: o,
      toCursor: s
    }) {
      let c = x(i);
      t.rangeCircle(r.pos, c), t.target(H(e(n), r.pos, a, c, o), s, i.radio ?? 34, {
        gap: 0,
        fill: .22
      }), t.feetRing(r, s)
    },
    wouldHit: t => E(t, `melee`, H(e(t.ctx), t.caster.pos, t.cursor, x(t.move), t.facing), t.move.radio ?? 34)
  }
};
export {
  q as
  default
};
