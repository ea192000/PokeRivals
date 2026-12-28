import {
  $a as e,
  Mo as t,
  Vi as n,
  Xi as r,
  ja as i,
  no as a,
  uo as o
} from "/js/rules/regions.js";
import {
  Gt as s,
  Y as c,
  a as l,
  an as u,
  gt as d,
  ht as f,
  in as p,
  l as m,
  nn as h,
  o as g,
  on as _,
  rn as v,
  v as y,
  vt as b,
  yt as x
} from "/js/game/curves.js";
import {
  s as S
} from "/js/engine/filter.js";
import {
  f as C,
  p as w
} from "/js/game/textures.js";
import {
  o as T,
  s as E
} from "/js/game/indicator-shapes.js";
import {
  At as D
} from "/js/rules/rules.js";
import {
  t as O
} from "/js/game/battle-events.js";
import {
  n as k
} from "/js/game/pixels.js";
import {
  s as A
} from "/js/game/ice-shapes.js";
import {
  n as j
} from "/js/engine/color-mix.js";
import {
  n as M,
  r as N
} from "/js/effects/shadow-fist-shader.js";
import {
  i as P,
  n as F,
  r as I,
  t as L
} from "/js/effects/dark-fist.js";
import {
  n as R,
  t as z
} from "/js/effects/shadow-floor.js";
var B = .5,
  V = [`Punch`, `Strike`, `Slap`, `Attack`],
  H = .1,
  U = class {
    caster;
    move;
    id = f();
    alcance;
    radio;
    dir;
    origin;
    fase = `charge`;
    t = 0;
    tiempo = 0;
    k = 0;
    golpe = null;
    empuje = null;
    ctx;
    anim;
    hitsAtStart;
    lastAim;
    recoverFor = 0;
    released = !1;
    constructor(e, t, n, i) {
      this.ctx = e, this.caster = t, this.move = n, this.alcance = C(n) || 28, this.radio = n.radio ?? 18, this.dir = w(t.pos, i, r(t.direction)), this.lastAim = i, this.origin = t.pos, this.hitsAtStart = t.hitsTaken, this.anim = V.find(e => t.animNames.includes(e)) ?? `Attack`, t.lockControl(!0), t.faceTowardWorld(i), t.playHold(this.anim, 0)
    }
    update(e) {
      switch (this.t += e, this.tiempo += e, this.fase) {
        case `charge`:
          if (!this.caster.isAlive) return this.fase = `done`, !0;
          if (this.caster.hitsTaken > this.hitsAtStart) {
            this.release(), this.fase = `done`, this.emitirFase(`ahogo`);
            break
          }
          this.steer(e), this.origin = this.caster.pos, m(this.t, 0, h.carga) >= 1 && this.startLunge();
          break;
        case `lunge`:
          this.updateLunge();
          break;
        case `stop`:
          this.t >= (this.golpe?.parada ?? 0) && this.enterRecover(h.recuperaGolpe);
          break;
        case `recover`:
          this.t >= this.recoverFor && (this.release(), this.fase = `done`)
      }
      return this.updatePush(), this.fase === `done` && this.empuje === null
    }
    destroy() {
      this.release()
    }
    startLunge() {
      this.fase = `lunge`, this.t = 0, this.k = 0, this.origin = this.caster.pos, this.caster.playHold(this.anim, B), this.emitirFase(`lunge`)
    }
    updateLunge() {
      if (!this.caster.isAlive) {
        this.fase = `done`, this.emitirFase(`cayo`);
        return
      }
      let t = this.k;
      this.k = Math.min(1, this.t / h.zancada);
      let n = c(this.ctx, this.caster),
        r = _(this.origin, this.dir, this.alcance, t, this.k, n, this.radio + o.bodyRadius),
        i = r ? r.cuerpo : u(this.origin, this.dir, this.alcance, this.k).cuerpo,
        s = a(e(this.ctx), this.caster.pos, i, o.bodyRadius);
      this.caster.x = s.x, this.caster.z = s.z, r ? this.strike(r.id, r.at) : this.k >= 1 && (this.emitirFase(`fallo`), this.enterRecover(h.recuperaFallo))
    }
    strike(t, n) {
      let r = p(t.isAttacking);
      this.golpe = r;
      let i = y(this.ctx, this.caster, t, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `melee`,
        knockback: 0,
        stun: r.aturdimiento,
        factor: r.factor
      }, this.caster.pos);
      if (i && i.dano > 0) {
        let n = Math.hypot(t.x - this.caster.x, t.z - this.caster.z) || 1,
          i = a(e(this.ctx), t.pos, {
            x: t.x + (t.x - this.caster.x) / n * r.empuje,
            z: t.z + (t.z - this.caster.z) / n * r.empuje
          }, o.bodyRadius);
        this.empuje = {
          target: t,
          from: t.pos,
          to: i,
          start: this.tiempo + r.parada
        }
      }
      this.emitirFase(`golpe`, {
        a: t,
        dano: i?.dano ?? 0,
        en: n
      }), this.fase = `stop`, this.t = 0
    }
    enterRecover(e) {
      this.fase = `recover`, this.t = 0, this.recoverFor = e, this.caster.releaseHold()
    }
    release() {
      this.released || (this.released = !0, this.caster.releaseHold(), this.caster.isAlive && this.caster.lockControl(!1))
    }
    updatePush() {
      let e = this.empuje;
      if (!e) return;
      if (!e.target.isAlive) {
        this.empuje = null;
        return
      }
      let t = this.tiempo - e.start;
      if (t < 0) return;
      let n = g(Math.min(1, t / H));
      e.target.x = e.from.x + (e.to.x - e.from.x) * n, e.target.z = e.from.z + (e.to.z - e.from.z) * n, n >= 1 && (this.empuje = null)
    }
    steer(e) {
      let t = D(this.ctx, this.caster, this.dir, this.lastAim, h.giroMax * e);
      this.dir = t.dir, this.lastAim = t.aim
    }
    emitirFase(e, t = {}) {
      x(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        ...t
      })
    }
  },
  W = {
    posePunch: B,
    sinkY: .5,
    sinkX: 1.22,
    pool: 34,
    poolFade: .45,
    tendrilWidth: 10,
    tendrilAtCharge: .6,
    tendrilFade: .38,
    ghosts: 60,
    ghostLife: .32,
    wisps: 55,
    burst: .24,
    splash: 26,
    splashCastigo: 46,
    splashTime: .8,
    splashTimeCastigo: 1.05,
    ring: 34,
    ringCastigo: 64,
    ringTime: .4,
    ringTimeCastigo: .56
  },
  G = W.splashCastigo * 1.5 + 6,
  K = class {
    ctx;
    regla;
    caster;
    alcance;
    radio;
    fist = new M;
    ring = new N;
    floor = new z;
    acc = {
      ghosts: 0,
      wisps: 0
    };
    soltarOyente;
    area;
    areaFija = !1;
    time = 0;
    endAt = {
      x: 0,
      y: 0,
      r: 0,
      dx: 1,
      dy: 0
    };
    endStart = -1;
    endHit = !1;
    lungeEnd = -1;
    splashAt = {
      x: 0,
      z: 0
    };
    splashStart = -1;
    ringPose = {
      x: 0,
      y: 0,
      r: 0,
      dx: 1,
      dy: 0
    };
    suelto = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.alcance = t.alcance, this.radio = t.radio, this.area = this.floorArea(), e.fx.floor.addChild(this.floor.mesh), e.fx.world.addChild(this.fist.mesh, this.ring.mesh), this.soltarOyente = b(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre, e.a, e.dano, e.en)
      })
    }
    get dir() {
      return this.regla.dir
    }
    get origin() {
      return this.regla.origin
    }
    get golpe() {
      return this.regla.golpe
    }
    update(e) {
      let t = this.regla;
      switch (this.time += e, t.fase) {
        case `charge`:
          this.updateCharge(e);
          break;
        case `lunge`:
          this.updateLunge(e);
          break;
        case `stop`:
        case `recover`:
          break;
        case `done`:
          if (this.lungeEnd < 0 && this.endStart < 0) return !0;
          this.soltar()
      }
      let n = t.empuje;
      return n && n.target.isAlive && t.tiempo >= n.start && n.target.reproject(), this.drawEnd(), this.drawRing(), this.drawFloor(), t.fase === `done` && t.empuje === null && this.lingerDone()
    }
    destroy() {
      this.soltarOyente(), this.soltar(), this.fist.destroy(), this.ring.destroy(), this.floor.destroy()
    }
    alFase(e, t, n, r) {
      e === `lunge` ? (this.area = this.floorArea(), this.areaFija = !0) : e === `ahogo` ? (this.endWith(this.fistAt(0, 1), !1), this.lungeEnd = this.time, this.soltar()) : e === `cayo` ? (this.fist.hide(), this.lungeEnd = this.time) : e === `fallo` ? (this.caster.reproject(), this.lungeEnd = this.time, this.endWith(this.fistAt(this.regla.k, 1), !1)) : e === `golpe` && t && r && this.strike(t, n ?? 0, r)
    }
    soltar() {
      this.suelto || (this.suelto = !0, this.sink(0))
    }
    updateCharge(e) {
      let t = m(this.regla.t, 0, h.carga);
      this.areaFija || (this.area = this.floorArea()), this.sink(g(t));
      let n = this.fistAt(0, g(t));
      this.fist.draw(this.frame(n, {
        power: Math.min(1, l(t, 2)),
        smear: 0
      })), this.emitWisps(e, n, 1.6);
      let r = this.caster.feetScreenPoint;
      I(this.ctx.fx.particles, r.x, r.y, this.caster.depthScale, 1, 30 * this.caster.depthScale)
    }
    updateLunge(e) {
      this.caster.reproject();
      let t = this.regla.k;
      this.sink(1 - g(Math.min(1, t / .75)));
      let n = this.fistAt(t, 1),
        r = Math.sin(Math.min(1, t * 1.5) * Math.PI * .5);
      this.fist.draw(this.frame(n, {
        power: 1,
        smear: r
      })), this.emitWisps(e, n, 1), this.emitGhosts(e)
    }
    strike(e, t, n) {
      let r = this.golpe;
      if (!r) return;
      this.caster.reproject();
      let i = this.fistAt(this.regla.k, 1);
      this.lungeEnd = this.time, this.sink(0);
      let a = this.caster.depthScale;
      t > 0 && e.flashTint(r.castigo ? 3814982 : 6973048, r.castigo ? .32 : .16), r.castigo ? (this.ctx.fx.floatingText({
        ...this.caster.bodyScreenPoint,
        x: i.x,
        y: i.y - i.r * 1.5
      }, O().castigo, L.cold, a * 1.3), this.ctx.fx.shake(14, .36), this.ctx.fx.flash(0, .55, .32)) : (this.ctx.fx.shake(8, .22), this.ctx.fx.flash(0, .22, .14)), this.endWith(i, !0), this.splashAt = n, this.splashStart = this.time, this.ringPose = {
        ...i
      }
    }
    endWith(e, t) {
      this.endAt = {
        ...e
      }, this.endStart = this.time, this.endHit = t;
      let n = this.caster.depthScale;
      t ? F(this.ctx.fx.particles, e.x, e.y, n, e.r, e.dx, e.dy, this.golpe?.castigo ? 1.9 : 1) : P(this.ctx.fx.particles, {
        x: e.x,
        y: e.y,
        escala: n,
        cantidad: 14,
        dispersion: e.r * 1.8,
        dirX: e.dx,
        dirY: e.dy,
        tamano: 1.3
      })
    }
    sink(e) {
      if (!this.caster.isAlive || this.caster.isRetired) return;
      let t = Math.min(1, Math.max(0, e));
      this.caster.setSquash(1 - (1 - W.sinkY) * t, 1 + (W.sinkX - 1) * t), this.caster.flashTint(j(16777215, L.sunk, t), t > .01 ? .05 : 0)
    }
    floorArea() {
      let e = v(this.alcance) + this.radio + o.bodyRadius;
      return R(this.origin, this.dir, e, G)
    }
    fistAt(e, t) {
      let n = this.ctx.fx.camX,
        r = u(this.origin, this.dir, this.alcance, e).punta,
        a = i(r.x, r.z, n),
        o = i(this.caster.x, this.caster.z, n),
        s = i(this.caster.x + this.dir.x * 20, this.caster.z + this.dir.z * 20, n),
        c = Math.hypot(s.sx - o.sx, s.sy - o.sy) || 1,
        l = this.radio * this.unitAt(r),
        d = -l * .5 + (this.armHeight() + l * .5) * t;
      return {
        x: a.sx,
        y: a.sy - d,
        r: l,
        dx: (s.sx - o.sx) / c,
        dy: (s.sy - o.sy) / c
      }
    }
    unitAt(e) {
      let t = this.ctx.fx.camX;
      return Math.abs(i(e.x + 10, e.z, t).sx - i(e.x, e.z, t).sx) / 10
    }
    armHeight() {
      let e = this.caster.spriteScreenCenter,
        t = this.caster.feetScreenPoint,
        n = this.caster.renderScale,
        r = k(this.caster.currentTexture),
        i = r ? A(r, 1, 0) : null,
        a = i ? e.y + i.dy * n.y : this.caster.bodyScreenPoint.y;
      return Math.max(6 * this.caster.depthScale, t.y - a)
    }
    frame(e, t) {
      return {
        x: e.x,
        y: e.y,
        dirX: e.dx,
        dirY: e.dy,
        radius: e.r,
        power: t.power,
        smear: t.smear,
        burst: t.burst ?? 0,
        time: this.time,
        alpha: t.alpha ?? 1
      }
    }
    emitWisps(e, t, n) {
      this.acc.wisps += e * W.wisps * n;
      let r = Math.floor(this.acc.wisps);
      r <= 0 || (this.acc.wisps -= r, P(this.ctx.fx.particles, {
        x: t.x - t.dx * t.r * .9,
        y: t.y - t.dy * t.r * .9,
        escala: this.caster.depthScale,
        cantidad: r,
        dispersion: t.r * 1.5,
        dirX: t.dx,
        dirY: t.dy
      }))
    }
    emitGhosts(e) {
      for (this.acc.ghosts += e * W.ghosts; this.acc.ghosts >= 1;) --this.acc.ghosts, this.spawnGhost()
    }
    spawnGhost() {
      let e = this.caster.spriteScreenCenter,
        t = this.caster.renderScale,
        n = new S(this.caster.currentTexture);
      n.anchor.set(.5), n.position.set(e.x, e.y), n.scale.set(t.x, t.y), n.tint = L.ghost, n.alpha = .6, this.ctx.fx.world.addChild(n);
      let r = this.caster.depthScale;
      Math.random() < .5 && P(this.ctx.fx.particles, {
        x: e.x,
        y: e.y,
        escala: r,
        cantidad: 1,
        dispersion: 18 * r,
        dirX: this.dir.x,
        dirY: 0,
        tamano: 1.1
      });
      let i = W.ghostLife,
        a = 0;
      this.ctx.fx.add({
        update: o => {
          a += o;
          let s = a / i;
          return n.alpha = .6 * (1 - s) * (1 - s), n.scale.set(t.x * (1 + s * .25), t.y * (1 - s * .2)), n.y = e.y - s * 6 * r, a >= i
        },
        destroy: () => n.destroy()
      })
    }
    drawEnd() {
      if (this.endStart < 0) return;
      let e = this.time - this.endStart,
        t = this.endAt,
        n = this.endHit ? this.golpe?.parada ?? 0 : 0;
      if (e < n) {
        this.fist.draw(this.frame(t, {
          power: 1,
          smear: 0,
          burst: .08
        }));
        return
      }
      let r = Math.min(1, (e - n) / W.burst);
      if (r >= 1) {
        this.fist.hide();
        return
      }
      let i = this.endHit && this.golpe?.castigo ? 1 : .75;
      this.fist.draw(this.frame(t, {
        power: 1,
        smear: 0,
        burst: g(r) * i,
        alpha: 1 - r * r
      }))
    }
    drawRing() {
      if (this.splashStart < 0) return;
      let e = this.golpe?.castigo ?? !1,
        t = e ? W.ringTimeCastigo : W.ringTime,
        n = (this.time - this.splashStart) / t;
      if (n >= 1) {
        this.ring.hide();
        return
      }
      let r = this.ringPose,
        i = (e ? W.ringCastigo : W.ring) * this.unitAt(this.splashAt);
      this.ring.draw({
        x: r.x,
        y: r.y,
        radius: i,
        squash: .72,
        k: n,
        time: this.time,
        alpha: 1
      })
    }
    drawFloor() {
      let e = W,
        t = v(this.alcance) + this.radio + o.bodyRadius,
        n = 1,
        r = e.pool,
        i = 1,
        a = t;
      if (this.regla.fase === `charge`) {
        let n = m(this.regla.t, 0, h.carga);
        r = e.pool * Math.max(.05, l(n, 1.6)), a = t * e.tendrilAtCharge * g(n)
      } else if (this.lungeEnd < 0) a = t * (e.tendrilAtCharge + (1 - e.tendrilAtCharge) * g(Math.min(1, this.regla.k / .5)));
      else {
        let t = this.time - this.lungeEnd;
        n = Math.max(0, 1 - t / e.poolFade), i = Math.max(0, 1 - t / e.tendrilFade)
      }
      let s = 0,
        c = 0;
      if (this.splashStart >= 0) {
        let t = this.golpe?.castigo ?? !1,
          n = this.time - this.splashStart,
          r = t ? e.splashTimeCastigo : e.splashTime;
        c = (t ? e.splashCastigo : e.splash) * g(Math.min(1, n / .16)), s = n < r ? n < r * .5 ? 1 : 1 - (n - r * .5) / (r * .5) : 0
      }
      this.floor.draw({
        area: this.area,
        camX: this.ctx.fx.camX,
        time: this.time,
        origin: this.origin,
        dir: this.dir,
        poolRadius: r,
        pool: n,
        tendrilLength: a,
        tendrilWidth: e.tendrilWidth,
        tendrils: i,
        splashAt: this.splashAt,
        splashRadius: c,
        splash: s
      })
    }
    lingerDone() {
      let e = W,
        t = this.time,
        n = this.endStart < 0 || t - this.endStart >= e.burst + (this.golpe?.parada ?? 0),
        r = this.lungeEnd < 0 || t - this.lungeEnd >= Math.max(e.poolFade, e.tendrilFade),
        i = this.splashStart < 0 || t - this.splashStart >= Math.max(e.splashTimeCastigo, e.ringTimeCastigo);
      return n && r && i
    }
  };

function q(e, t, n, r, i) {
  let a = new U(e, t, n, r);
  return i?.(a), d(e).add(a), !0
}
var J = {
  ...t,
  cast: (e, t, n, r) => q(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: r,
      ctx: i
    }) => t <= v(C(e)) + o.bodyRadius + n(r) && (r.isAttacking || s(i).siguiente() < .35)
  },
  cast: (e, t, n, r) => q(e, t, n, r, t => e.fx.add(new K(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = n.radio ?? 18;
      e.arrow(t.pos, r, v(C(n)) + i, T(i))
    },
    wouldHit(e) {
      let t = (e.move.radio ?? 18) + o.bodyRadius;
      return E(e, `melee`, e.caster.pos, e.toCursor, v(C(e.move)), () => t)
    }
  }
};
export {
  J as
  default
};
