import {
  $a as e,
  Pi as t,
  Ui as n,
  Un as r,
  Va as i,
  Xi as a,
  eo as o,
  ja as s,
  uo as c,
  zi as l
} from "/js/rules/regions.js";
import {
  $ as u,
  a as d,
  gt as f,
  ht as p,
  n as m,
  o as h,
  t as g,
  v as _,
  vt as v,
  xn as y,
  yt as b
} from "/js/game/curves.js";
import {
  f as x
} from "/js/game/textures.js";
import {
  n as S
} from "/js/engine/canvas-renderer.js";
import {
  r as C
} from "/js/game/indicator-shapes.js";
import {
  n as w,
  t as T
} from "/js/game/floor-shapes.js";
import {
  n as E
} from "/js/engine/color-mix.js";
import {
  n as D,
  r as O
} from "/js/effects/shadow-fist-shader.js";
import {
  i as k,
  n as A,
  r as j,
  t as M
} from "/js/effects/dark-fist.js";
import {
  t as N
} from "/js/effects/shadow-floor.js";
var P = {
  aviso: t.corto,
  sombra: .6,
  zarpazo: .16,
  golpeEn: .06,
  detras: 30,
  distanciaMinima: 40,
  empuje: 36,
  aturdimiento: .32,
  recuperaGolpe: .2,
  recuperaFallo: .42
};

function F(e, t, n, r) {
  let i = t.x - e.x,
    a = t.z - e.z,
    o = Math.hypot(i, a),
    s = o > 1e-6 ? i / o : r.x,
    c = o > 1e-6 ? a / o : r.z,
    l = Math.min(Math.max(0, n), Math.max(P.distanciaMinima, o));
  return {
    x: e.x + s * l,
    z: e.z + c * l
  }
}

function I(e, t, n) {
  let r = t.x - e.x,
    i = t.z - e.z,
    a = Math.hypot(r, i),
    o = a > 1e-6 ? r / a : n.x,
    s = a > 1e-6 ? i / a : n.z;
  return {
    x: t.x + o * P.detras,
    z: t.z + s * P.detras
  }
}

function L(e, t, n, r) {
  return n === `suelo` && l(e, t) <= r
}

function R(e, t, n) {
  let r = Math.min(1, Math.max(0, n)),
    i = r * r * (3 - 2 * r);
  return {
    x: e.x + (t.x - e.x) * i,
    z: e.z + (t.z - e.z) * i
  }
}
var z = {
    poolFade: .4,
    stop: .08,
    burst: .26,
    ringTime: .42,
    splashTime: .9
  },
  B = [`Strike`, `Attack`, `Punch`, `Slap`],
  V = class {
    caster;
    move;
    radio;
    id = p();
    fase = `aviso`;
    t = 0;
    tiempo = 0;
    origen;
    punto;
    llegada;
    dir;
    sombraEn;
    pego = !1;
    golpeo = !1;
    emergioT = -1;
    golpeT = -1;
    ctx;
    hitsAtStart;
    anim;
    recoverFor = 0;
    liberado = !1;
    constructor(t, n, r, i) {
      this.ctx = t, this.caster = n, this.move = r, this.radio = r.radio ?? 40, this.origen = n.pos;
      let s = a(n.direction),
        l = F(this.origen, i, x(r) || 200, s);
      this.punto = o(e(t), l, c.bodyRadius);
      let u = I(this.origen, this.punto, s);
      this.llegada = o(e(t), u, c.bodyRadius);
      let d = this.punto.x - this.origen.x,
        f = this.punto.z - this.origen.z,
        p = Math.hypot(d, f);
      this.dir = p > 1e-6 ? {
        x: d / p,
        z: f / p
      } : s, this.sombraEn = this.origen, this.hitsAtStart = n.hitsTaken, this.anim = B.find(e => n.animNames.includes(e)) ?? `Attack`, n.lockControl(!0), n.faceTowardWorld(this.punto), n.playHold(this.anim, 0)
    }
    update(e) {
      if (this.caster.isRetired) return !0;
      switch (this.liberado || this.caster.setArmored(this.caster.isAlive && y(this.move.id, this.fase)), this.t += e, this.tiempo += e, this.fase) {
        case `aviso`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) {
            this.avisar(`corta`), this.release(), this.fase = `done`;
            break
          }
          this.updateAviso();
          break;
        case `sombra`:
          this.updateSombra();
          break;
        case `zarpazo`:
          this.updateZarpazo();
          break;
        case `recover`:
          this.t >= this.recoverFor && (this.release(), this.fase = `done`)
      }
      return this.fase === `done` && this.terminoLaEstela()
    }
    destroy() {
      this.release()
    }
    terminoLaEstela() {
      let e = z;
      return this.golpeT < 0 ? this.emergioT < 0 || this.tiempo - this.emergioT >= e.poolFade : this.tiempo - this.golpeT >= Math.max(e.stop + e.burst, e.ringTime, e.splashTime) && this.tiempo - this.emergioT >= e.poolFade
    }
    updateAviso() {
      g(this.t / P.aviso) >= 1 && this.vanish()
    }
    vanish() {
      this.fase = `sombra`, this.t = 0;
      let e = this.caster;
      e.setInvulnerable(P.sombra), e.releaseHold(), this.avisar(`sombra`)
    }
    updateSombra() {
      let e = this.caster;
      if (!e.isAlive) {
        this.fase = `done`, this.avisar(`vuelve`);
        return
      }
      let t = g(this.t / P.sombra);
      this.sombraEn = R(this.origen, this.llegada, t), e.x = this.sombraEn.x, e.z = this.sombraEn.z, t >= 1 && this.emerge()
    }
    emerge() {
      this.fase = `zarpazo`, this.t = 0, this.emergioT = this.tiempo;
      let e = this.caster;
      e.x = this.llegada.x, e.z = this.llegada.z, e.faceTowardWorld(this.punto), e.playHold(this.anim, .5), this.avisar(`zarpazo`)
    }
    updateZarpazo() {
      this.caster.isAlive ? (!this.golpeo && this.t >= P.golpeEn && this.golpear(), this.t >= P.zarpazo && (this.fase = `recover`, this.t = 0, this.recoverFor = this.pego ? P.recuperaGolpe : P.recuperaFallo, this.caster.releaseHold())) : this.fase = `done`
    }
    golpear() {
      this.golpeo = !0, this.golpeT = this.tiempo;
      for (let t of u(this.ctx, this.caster)) {
        if (t.isInvulnerable || n(`melee`, t.estado) === 0 || !L(this.punto, t.pos, t.estado, this.radio) || i(e(this.ctx), this.punto, t.pos)) continue;
        let r = _(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: P.empuje,
          stun: P.aturdimiento
        }, this.caster.pos);
        r && r.dano > 0 && (this.pego = !0, b(this.ctx, {
          tipo: `fase`,
          quien: this.caster,
          movimiento: this.move.id,
          proceso: this.id,
          nombre: `golpe`,
          t: this.tiempo,
          a: t,
          dano: r.dano
        }))
      }
      this.avisar(`estalla`)
    }
    release() {
      this.liberado || (this.liberado = !0, this.caster.setArmored(!1), this.caster.releaseHold(), this.avisar(`suelta`), this.caster.isAlive && this.caster.lockControl(!1))
    }
    avisar(e) {
      b(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo
      })
    }
  },
  H = {
    ...z,
    sinkY: .42,
    sinkX: 1.28,
    pool: 22,
    fist: 14,
    reach: P.golpeEn,
    emerge: .12,
    splash: 30,
    ring: 40,
    markFade: .25,
    wisps: 22
  },
  U = H.splash * 1.4 + 10,
  W = class {
    ctx;
    regla;
    caster;
    radio;
    floor = new N;
    fist = new D;
    ring = new O;
    mark = new S;
    area;
    soltarOyente;
    time = 0;
    acc = 0;
    vanishedAt = -1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.radio = t.radio;
      let n = Math.hypot(t.llegada.x - t.origen.x, t.llegada.z - t.origen.z) / 2;
      this.area = {
        center: {
          x: (t.origen.x + t.llegada.x) / 2,
          z: (t.origen.z + t.llegada.z) / 2
        },
        half: n + U
      }, e.fx.floor.addChild(this.floor.mesh, this.mark), e.fx.world.addChild(this.fist.mesh, this.ring.mesh), this.soltarOyente = v(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e)
      })
    }
    get phase() {
      return this.regla.fase
    }
    get t() {
      return this.regla.t
    }
    get punto() {
      return this.regla.punto
    }
    get llegada() {
      return this.regla.llegada
    }
    get dir() {
      return this.regla.dir
    }
    get shadowPos() {
      return this.regla.sombraEn
    }
    get hit() {
      return this.regla.pego
    }
    get emergedAt() {
      return this.regla.emergioT
    }
    get strikeAt() {
      return this.regla.golpeT
    }
    update(e) {
      if (this.caster.isRetired) return !0;
      switch (this.time += e, this.mark.clear(), this.phase) {
        case `aviso`: {
          let e = g(this.t / P.aviso);
          this.sink(m(e) * .6 + .4 * e), this.drawMark(.35 * e);
          let t = this.caster.feetScreenPoint;
          j(this.ctx.fx.particles, t.x, t.y, this.caster.depthScale, 1, 34 * this.caster.depthScale);
          break
        }
        case `sombra`: {
          let t = g(this.t / P.sombra);
          this.caster.reproject(), this.drawMark(.35 + .65 * t), this.emitTravelSmoke(e);
          break
        }
        case `zarpazo`: {
          this.sink(1 - h(this.t / H.emerge));
          let e = 1 - g(this.t / H.markFade);
          e > 0 && this.drawMark(1, e);
          break
        }
      }
      return this.drawFist(), this.drawRing(), this.drawFloor(), this.phase === `done` && this.regla.terminoLaEstela()
    }
    destroy() {
      this.soltarOyente(), this.floor.destroy(), this.fist.destroy(), this.ring.destroy(), this.mark.destroy()
    }
    alFase(e) {
      if (e.tipo !== `fase`) return;
      let t = this.caster;
      switch (e.nombre) {
        case `corta`: {
          let e = t.feetScreenPoint;
          k(this.ctx.fx.particles, {
            x: e.x,
            y: e.y,
            escala: t.depthScale,
            cantidad: 8,
            dispersion: 30 * t.depthScale
          });
          return
        }
        case `sombra`: {
          this.sink(1), this.vanishedAt = this.regla.tiempo;
          let e = t.feetScreenPoint;
          j(this.ctx.fx.particles, e.x, e.y, t.depthScale, 6, 30 * t.depthScale), k(this.ctx.fx.particles, {
            x: e.x,
            y: e.y - 14 * t.depthScale,
            escala: t.depthScale,
            cantidad: 6,
            dispersion: 28 * t.depthScale,
            dirX: 0,
            dirY: 0,
            tamano: 1
          }), t.container.visible = !1, this.ctx.fx.flash(0, .18, .1);
          return
        }
        case `zarpazo`: {
          t.container.visible = !0, t.reproject(), this.sink(1);
          let e = t.feetScreenPoint;
          j(this.ctx.fx.particles, e.x, e.y, t.depthScale, 6, 30 * t.depthScale), this.ctx.fx.flash(0, .3, .12), this.ctx.fx.shake(4, .1);
          return
        }
        case `golpe`:
          e.a && e.a.flashTint(3814982, .24);
          return;
        case `estalla`:
          this.estallar();
          return;
        case `suelta`:
        case `vuelve`:
          this.restore();
          return;
        default:
          return
      }
    }
    estallar() {
      let e = this.fistPose(1),
        t = this.caster.depthScale;
      A(this.ctx.fx.particles, e.x, e.y, t, e.r, e.dx, e.dy, this.hit ? .8 : .5), this.hit ? (this.ctx.fx.shake(12, .3), this.ctx.fx.flash(0, .3, .18)) : this.ctx.fx.shake(6, .16)
    }
    restore() {
      this.caster.isRetired || (this.caster.container.visible = !0, this.sink(0))
    }
    sink(e) {
      let t = g(e),
        n = H;
      this.caster.setSquash(1 - (1 - n.sinkY) * t, 1 + (n.sinkX - 1) * t), this.caster.flashTint(E(16777215, M.sunk, t), t > .01 ? .05 : 0)
    }
    fistPose(e) {
      let t = this.ctx.fx.camX,
        n = s(this.llegada.x, this.llegada.z, t),
        r = s(this.punto.x, this.punto.z, t),
        i = h(e),
        a = n.scale + (r.scale - n.scale) * i,
        o = Math.abs(s(this.punto.x + 10, this.punto.z, t).sx - r.sx) / 10,
        c = this.caster,
        l = Math.max(6, c.feetScreenPoint.y - c.bodyScreenPoint.y) * (a / Math.max(1e-6, n.scale)),
        u = n.sx + (r.sx - n.sx) * i,
        d = n.sy + (r.sy - n.sy) * i - l,
        f = r.sx - n.sx,
        p = r.sy - n.sy,
        m = Math.hypot(f, p),
        g = m > 1 ? f / m : -Math.sign(this.dir.x || 1),
        _ = m > 1 ? p / m : 0;
      return {
        x: u,
        y: d,
        r: H.fist * o,
        dx: g,
        dy: _
      }
    }
    drawFist() {
      if (this.emergedAt < 0) {
        this.fist.hide();
        return
      }
      let e = H,
        t = this.time - this.emergedAt;
      if (this.strikeAt < 0) {
        let n = g(t / e.reach),
          r = this.fistPose(n);
        this.fist.draw({
          x: r.x,
          y: r.y,
          dirX: r.dx,
          dirY: r.dy,
          radius: r.r,
          power: d(n, 2),
          smear: .35 * Math.sin(n * Math.PI * .5),
          burst: 0,
          time: this.time,
          alpha: 1
        }), this.fist.mesh.zIndex = 1e6, n > .2 && k(this.ctx.fx.particles, {
          x: r.x - r.dx * r.r,
          y: r.y - r.dy * r.r,
          escala: this.caster.depthScale,
          cantidad: 1,
          dispersion: r.r * 1.4,
          dirX: r.dx,
          dirY: r.dy
        });
        return
      }
      let n = this.fistPose(1),
        r = this.time - this.strikeAt;
      if (r < e.stop) {
        this.fist.draw({
          x: n.x,
          y: n.y,
          dirX: n.dx,
          dirY: n.dy,
          radius: n.r,
          power: 1,
          smear: 0,
          burst: .06,
          time: this.time,
          alpha: 1
        }), this.fist.mesh.zIndex = 1e6;
        return
      }
      let i = g((r - e.stop) / e.burst);
      if (i >= 1) {
        this.fist.hide();
        return
      }
      let a = this.fistPose(1);
      this.fist.draw({
        x: a.x,
        y: a.y,
        dirX: a.dx,
        dirY: a.dy,
        radius: a.r,
        power: 1,
        smear: 0,
        burst: h(i) * (this.hit ? 1 : .7),
        time: this.time,
        alpha: 1 - i * i
      }), this.fist.mesh.zIndex = 1e6
    }
    drawRing() {
      if (this.strikeAt < 0) return;
      let e = H,
        t = (this.time - this.strikeAt) / e.ringTime;
      if (t >= 1) {
        this.ring.hide();
        return
      }
      let n = this.fistPose(1),
        r = Math.abs(s(this.punto.x + 10, this.punto.z, this.ctx.fx.camX).sx - s(this.punto.x, this.punto.z, this.ctx.fx.camX).sx) / 10;
      this.ring.draw({
        x: n.x,
        y: n.y,
        radius: e.ring * r * (this.hit ? 1 : .7),
        squash: .6,
        k: t,
        time: this.time,
        alpha: 1
      }), this.ring.mesh.zIndex = 1e6
    }
    drawFloor() {
      let e = H,
        t, n = e.pool,
        r = this.shadowPos;
      if (this.phase === `aviso`) {
        let i = g(this.t / P.aviso);
        t = 1, n = e.pool * Math.max(.05, d(i, 1.6)), r = this.caster.pos
      } else this.emergedAt < 0 ? t = +(this.vanishedAt >= 0) : (r = this.llegada, t = Math.max(0, 1 - (this.time - this.emergedAt) / e.poolFade));
      let i = 0,
        a = 0;
      if (this.strikeAt >= 0) {
        let t = this.time - this.strikeAt;
        a = e.splash * (this.hit ? 1 : .7) * h(g(t / .16)), i = t < e.splashTime ? t < e.splashTime * .5 ? 1 : 1 - (t - e.splashTime * .5) / (e.splashTime * .5) : 0
      }
      let o = this.phase === `sombra`;
      this.floor.draw({
        area: this.area,
        camX: this.ctx.fx.camX,
        time: this.time,
        origin: r,
        dir: this.dir,
        poolRadius: n,
        pool: t,
        tendrilLength: o ? 36 : 0,
        tendrilWidth: 12,
        tendrils: +!!o,
        splashAt: this.punto,
        splashRadius: a,
        splash: i
      })
    }
    drawMark(e, t = 1) {
      let n = this.ctx.fx.camX,
        r = .45 + .35 * Math.abs(Math.sin(this.time * 18));
      T(this.mark, this.punto, this.radio, n, M.black, (.18 + .22 * e) * t), w(this.mark, this.punto, this.radio, n, {
        width: 2,
        color: M.coldDim,
        alpha: r * Math.min(1, .35 + e) * t
      })
    }
    emitTravelSmoke(e) {
      this.acc += e * H.wisps;
      let t = Math.floor(this.acc);
      if (t <= 0) return;
      this.acc -= t;
      let n = s(this.shadowPos.x, this.shadowPos.z, this.ctx.fx.camX);
      j(this.ctx.fx.particles, n.sx, n.sy, n.scale, t, 40 * n.scale)
    }
  };

function G(e, t, n, r, i) {
  let a = new V(e, t, n, r);
  return i?.(a), f(e).add(a), !0
}
var K = {
  ...r,
  cast: (e, t, n, r) => G(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= x(e) && t >= 60
  }
};

function q(t) {
  let n = F(t.caster.pos, t.cursor, x(t.move), t.facing);
  return o(e(t.ctx), n, c.bodyRadius)
}
var J = {
  ...K,
  cast: (e, t, n, r) => G(e, t, n, r, t => e.fx.add(new W(e, t))),
  indicator: {
    draw(t, n) {
      let {
        caster: r,
        move: i,
        toCursor: a,
        facing: s
      } = n, l = q(n), u = I(r.pos, l, s);
      t.rangeCircle(r.pos, x(i)), t.target(l, a, i.radio ?? 40, {
        gap: 0,
        fill: .22
      });
      let d = o(e(n.ctx), u, c.bodyRadius),
        f = Math.hypot(d.x - r.pos.x, d.z - r.pos.z);
      f > 1 && t.flatLane(r.pos, {
        x: (d.x - r.pos.x) / f,
        z: (d.z - r.pos.z) / f
      }, f, c.bodyRadius * .5), t.feetRing(r, a)
    },
    wouldHit: e => C(e, `melee`, q(e), e.move.radio ?? 40)
  }
};
export {
  J as
  default
};
