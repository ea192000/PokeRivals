import {
  $a as e,
  Oa as t,
  Pi as n,
  Ta as r,
  Ui as i,
  Wn as a,
  Xi as o,
  eo as s,
  ja as c,
  uo as l,
  zi as u
} from "/js/rules/regions.js";
import {
  $ as d,
  Gt as f,
  gt as p,
  ht as m,
  l as h,
  o as g,
  t as _,
  v,
  vt as y,
  xn as b,
  y as x,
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
  n as D
} from "/js/engine/canvas-renderer.js";
import {
  r as O
} from "/js/game/release.js";
import {
  r as k
} from "/js/game/indicator-shapes.js";
import {
  n as A,
  t as j
} from "/js/game/floor-shapes.js";
import {
  n as M
} from "/js/effects/air-blade.js";
import {
  a as N,
  i as P,
  n as F,
  o as I,
  r as L,
  s as R,
  t as z
} from "/js/effects/air-kit.js";
var B = {
  carga: n.corto,
  aire: .7,
  cima: .55,
  altura: 95,
  distanciaMinima: 24,
  empuje: 40,
  aturdimiento: .34,
  recuperaGolpe: .18,
  recuperaFallo: .36
};

function V(e, t, n, r) {
  let i = t.x - e.x,
    a = t.z - e.z,
    o = Math.hypot(i, a),
    s = o > 1e-6 ? i / o : r.x,
    c = o > 1e-6 ? a / o : r.z,
    l = Math.min(n, Math.max(B.distanciaMinima, o));
  return {
    x: e.x + s * l,
    z: e.z + c * l
  }
}

function H(e, n, r) {
  let i = Math.min(1, Math.max(0, r)),
    a = i * i * (3 - 2 * i),
    o = {
      x: e.x + (n.x - e.x) * a,
      z: e.z + (n.z - e.z) * a
    },
    s = B.cima,
    c = i <= s ? B.altura * t.sin(i / s * (Math.PI / 2)) : B.altura * (1 - ((i - s) / (1 - s)) ** 2);
  return {
    pos: o,
    altura: Math.max(0, c)
  }
}

function U(e, t, n, r) {
  return r === `suelo` && u(e, n) <= t
}
var W = .08;

function G(e, t, n, r, i) {
  let a = V(t, n, r, i);
  return s(e, a, l.bodyRadius)
}
var K = class {
    caster;
    move;
    destino;
    radio;
    id = m();
    fase = `carga`;
    t = 0;
    tiempo = 0;
    origen;
    cayoSobreAlguien = !1;
    cancelada = !1;
    terminada = !1;
    ctx;
    hitsAtStart;
    recoverFor = 0;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.destino = r, this.radio = n.radio ?? 40, this.origen = t.pos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.play(`Charge`, !0)
    }
    update(e) {
      switch (this.released || this.caster.setArmored(this.caster.isAlive && b(this.move.id, this.fase)), this.t += e, this.tiempo += e, this.fase) {
        case `carga`:
          return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.cancelada = !0, this.release(), this.terminar()) : (h(this.t, 0, B.carga) >= 1 && this.despegar(), !1);
        case `aire`:
          return this.caster.isAlive ? this.caster.derribado ? (this.ground(), this.cancelada = !0, this.fase = `linger`, this.release(), this.emitirFase(`corta`), this.terminar()) : (this.updateAire(), !1) : (this.fase = `linger`, this.release(), this.terminar());
        case `aterriza`:
          return this.t >= W && this.enterRecover(), !1;
        case `recover`:
          return this.t >= this.recoverFor && (this.fase = `linger`, this.release(), this.terminar());
        default:
          return !1
      }
    }
    destroy() {
      this.fase === `aire` && this.ground(), this.release()
    }
    terminar() {
      return this.terminada = !0, !0
    }
    despegar() {
      this.fase = `aire`, this.t = 0, this.origen = this.caster.pos, this.caster.estado = `aire`, this.caster.playOnce(`Attack`, `Strike`, `Shoot`), this.emitirFase(`aire`)
    }
    updateAire() {
      let e = _(this.t / B.aire),
        t = H(this.origen, this.destino, e);
      this.caster.x = t.pos.x, this.caster.z = t.pos.z, this.caster.altura = t.altura, e >= 1 && this.aterrizar()
    }
    aterrizar() {
      this.fase = `aterriza`, this.t = 0, this.caster.isAlive && (this.caster.x = this.destino.x, this.caster.z = this.destino.z), this.ground();
      for (let e of d(this.ctx, this.caster)) {
        if (e.isInvulnerable || i(`melee`, e.estado) === 0 || !U(this.destino, this.radio, e.pos, e.estado)) continue;
        let t = v(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: B.empuje,
          stun: B.aturdimiento
        }, this.destino);
        t && !t.bloqueado && (this.cayoSobreAlguien = !0, t.dano > 0 && r(this.move.paralizar ?? 0, f(this.ctx).siguiente) && x(this.ctx, e, this.caster))
      }
      this.emitirFase(`aterriza`)
    }
    enterRecover() {
      this.fase = `recover`, this.t = 0, this.recoverFor = this.cayoSobreAlguien ? B.recuperaGolpe : B.recuperaFallo, this.caster.isAlive && this.caster.play(`Idle`, !0)
    }
    ground() {
      this.caster.isAlive && (this.caster.altura = 0, this.caster.estado = `suelo`)
    }
    emitirFase(e) {
      S(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo
      })
    }
    release() {
      this.released || (this.released = !0, O(this.caster, !0))
    }
  },
  q = z,
  J = {
    despegue: 34,
    onda: .42,
    domo: .18,
    polvo: 18
  },
  Y = class {
    ctx;
    regla;
    floorG = new D;
    gust = new M;
    shock = new M;
    dome;
    acc = {
      wind: 0,
      fall: 0
    };
    soltarOyente;
    time = 0;
    takeoffAt = -1;
    landedAt = -1;
    despegueAhora = !1;
    aterrizajeAhora = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.dome = new C(E().glow), this.dome.anchor.set(.5, .62), this.dome.blendMode = `add`, this.dome.tint = q.flash, this.dome.visible = !1, e.fx.floor.addChild(this.floorG, this.gust.mesh, this.shock.mesh), e.fx.world.addChild(this.dome), this.soltarOyente = y(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `aire` ? this.despegar() : e.nombre === `aterriza` && this.aterrizar())
      })
    }
    get caster() {
      return this.regla.caster
    }
    get phase() {
      return this.regla.fase
    }
    get t() {
      return this.regla.t
    }
    get origin() {
      return this.regla.origen
    }
    get destino() {
      return this.regla.destino
    }
    get radio() {
      return this.regla.radio
    }
    update(e) {
      if (this.regla.cancelada) return !0;
      switch (this.time += e, this.despegueAhora &&= (this.takeoffAt = this.time, !1), this.aterrizajeAhora &&= (this.landedAt = this.time, !1), this.floorG.clear(), this.phase) {
        case `carga`:
          this.updateCarga(e);
          break;
        case `aire`:
          this.updateAire(e)
      }
      let t = this.drawTakeoff(),
        n = this.drawLanding();
      return this.phase === `linger` && t && n
    }
    destroy() {
      this.soltarOyente(), this.floorG.destroy(), this.gust.destroy(), this.shock.destroy(), this.dome.destroy()
    }
    despegar() {
      this.despegueAhora = !0, this.ctx.fx.flash(q.flash, .05, .08), this.ctx.fx.shake(3, .12), this.emitTakeoff()
    }
    aterrizar() {
      this.aterrizajeAhora = !0, this.caster.isAlive && this.caster.reproject();
      let e = c(this.destino.x, this.destino.z, this.ctx.fx.camX);
      this.emitDust(e.sx, e.sy, e.scale), this.emitImpact(e.sx, e.sy, e.scale), this.ctx.fx.shake(this.regla.cayoSobreAlguien ? 13 : 9, .36), this.ctx.fx.flash(q.flash, this.regla.cayoSobreAlguien ? .3 : .16, .14)
    }
    updateCarga(e) {
      let t = h(this.t, 0, B.carga);
      this.gust.draw(this.caster.pos, {
        x: 1,
        z: 0
      }, J.despegue, this.ctx.fx.camX, 1 - t * .9, this.time, .5 + .5 * t), this.drawMark(.3 * t), this.emitGather(e)
    }
    updateAire(e) {
      if (!this.caster.isAlive) return;
      let t = _(this.t / B.aire);
      this.caster.reproject(), this.drawMark(.3 + .7 * t), t > B.cima ? this.emitFall(e, (t - B.cima) / (1 - B.cima)) : this.emitRise(e, 1 - t / B.cima)
    }
    drawMark(e) {
      let t = this.ctx.fx.camX,
        n = .75 + .25 * Math.sin(this.time * 18);
      j(this.floorG, this.destino, this.radio, t, q.skyDeep, (.1 + .24 * e) * n), j(this.floorG, this.destino, this.radio * .55, t, q.white, .1 + .18 * e), A(this.floorG, this.destino, this.radio, t, {
        width: 2.5,
        color: q.white,
        alpha: (.35 + .55 * e) * n
      })
    }
    drawTakeoff() {
      if (this.takeoffAt < 0) return this.phase !== `carga`;
      let e = _((this.time - this.takeoffAt) / .36);
      return this.gust.draw(this.origin, {
        x: 1,
        z: 0
      }, J.despegue * 1.4, this.ctx.fx.camX, e, this.time, .9), e >= 1
    }
    drawLanding() {
      if (this.landedAt < 0) return this.phase === `linger`;
      let e = this.time - this.landedAt,
        t = this.ctx.fx.camX,
        n = _(e / J.onda);
      this.shock.draw(this.destino, {
        x: 1,
        z: 0
      }, this.radio * 1.15, t, n, this.time, this.regla.cayoSobreAlguien ? 1 : .7), j(this.floorG, this.destino, this.radio * (.6 + .4 * g(n)), t, q.white, .22 * (1 - n));
      let r = _(1 - e / J.domo);
      if (this.dome.visible = r > .02, this.dome.visible) {
        let n = c(this.destino.x, this.destino.z, t),
          i = this.radio * 2 * 1.5 * n.scale * (.6 + .4 * g(e / .08));
        this.dome.position.set(n.sx, n.sy), this.dome.scale.set(i / 128, i * .75 / 128), this.dome.alpha = .9 * r, this.dome.zIndex = -this.destino.z + .02
      }
      return n >= 1 && r <= .02
    }
    emitGather(e) {
      let t = this.caster.feetScreenPoint,
        n = this.caster.depthScale;
      for (this.acc.wind += e * 70; this.acc.wind >= 1;) --this.acc.wind, P(this.ctx.fx, t.x, t.y, n)
    }
    emitTakeoff() {
      let e = this.caster.feetScreenPoint,
        t = this.caster.depthScale;
      I(this.ctx.fx, e.x, e.y, t), this.emitDust(e.x, e.y, t, .5)
    }
    emitRise(e, t) {
      let n = this.caster.spriteScreenCenter,
        r = this.caster.depthScale;
      for (this.acc.wind += e * 70 * t; this.acc.wind >= 1;) --this.acc.wind, R(this.ctx.fx, n.x, n.y, r)
    }
    emitFall(e, t) {
      let n = this.caster.spriteScreenCenter,
        r = this.caster.depthScale;
      for (this.acc.fall += e * (40 + 120 * t); this.acc.fall >= 1;) --this.acc.fall, L(this.ctx.fx, n.x, n.y, r)
    }
    emitImpact(e, t, n) {
      N(this.ctx.fx, e, t, n, this.regla.cayoSobreAlguien ? 32 : 20)
    }
    emitDust(e, t, n, r = 1) {
      F(this.ctx.fx, e, t, n, Math.round(J.polvo * r), {
        r: this.radio * .4 * n,
        speed: 140 * n
      })
    }
  };

function X(t, n, r, i, a) {
  let s = T(n.pos, i, o(n.direction)),
    c = new K(t, n, r, G(e(t), n.pos, i, w(r), s));
  return a?.(c), p(t).add(c), !0
}
var Z = {
  ...a,
  cast: (e, t, n, r) => X(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= w(e),
    lead: () => B.carga + B.aire
  },
  cast: (e, t, n, r) => X(e, t, n, r, t => e.fx.add(new Y(e, t))),
  indicator: {
    draw(t, {
      ctx: n,
      caster: r,
      move: i,
      cursor: a,
      toCursor: o
    }) {
      let s = w(i);
      t.rangeCircle(r.pos, s), t.target(G(e(n), r.pos, a, s, o), o, i.radio ?? 40, {
        gap: 0,
        fill: .22
      }), t.feetRing(r, o)
    },
    wouldHit: t => k(t, `melee`, G(e(t.ctx), t.caster.pos, t.cursor, w(t.move), t.toCursor), t.move.radio ?? 40)
  }
};
export {
  Z as
  default
};
