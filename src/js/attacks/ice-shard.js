import {
  $a as e,
  Fa as t,
  Ia as n,
  Pi as r,
  Ui as i,
  Xi as a,
  Ya as o,
  ja as s,
  uo as c,
  yr as l,
  zi as u
} from "/js/rules/regions.js";
import {
  $ as d,
  J as f,
  a as p,
  gt as m,
  hn as h,
  ht as g,
  l as _,
  v,
  yt as y
} from "/js/game/curves.js";
import {
  s as b
} from "/js/engine/filter.js";
import {
  f as x,
  p as S,
  t as C
} from "/js/game/textures.js";
import {
  o as w
} from "/js/game/release.js";
import {
  C as T,
  S as ee,
  T as E,
  b as D,
  l as O,
  y as k
} from "/js/game/indicator-shapes.js";
import {
  O as A,
  k as j
} from "/js/rules/rules.js";
import {
  d as M,
  t as N,
  u as P
} from "/js/game/ice-shapes.js";
import {
  t as F
} from "/js/game/ice-block.js";
import {
  a as I,
  i as L,
  o as R,
  t as z
} from "/js/game/ice-shards.js";
import {
  n as B,
  r as V,
  t as H
} from "/js/effects/frost-trail.js";
var U = {
  cuchillas: 3,
  paso: .07,
  carga: r.instantaneo,
  entreCuchillas: .04,
  salida: 14,
  factor: 1 / 3,
  golpesMax: 3,
  empuje: 8,
  aturdimiento: .1
};

function W(e, t, n) {
  let r = U;
  return T(r.cuchillas).map((i, a) => {
    let o = ee(t, i * r.paso);
    return {
      carril: i,
      dir: o,
      origen: {
        x: e.x + o.x * r.salida,
        z: e.z + o.z * r.salida
      },
      sale: r.carga + a * r.entreCuchillas,
      recorrido: Math.max(0, n - r.salida)
    }
  })
}

function G() {
  return U.carga + (U.cuchillas - 1) * U.entreCuchillas
}

function K(e, t, n) {
  return D(e, t, n, U.golpesMax)
}
var q = {
  punta: 3.2,
  cola: 1.6,
  escorzoMin: .5
};

function J(e) {
  let t = () => (e() - .5) * .18,
    n = [{
      x: q.punta,
      y: t() * .5
    }, {
      x: 1.1 + t(),
      y: -.82 + t()
    }, {
      x: -.3 + t(),
      y: -1
    }, {
      x: -q.cola * .8 + t(),
      y: -.55 + t()
    }, {
      x: -q.cola,
      y: t()
    }, {
      x: -q.cola * .75 + t(),
      y: .6 + t()
    }, {
      x: -.1 + t(),
      y: 1
    }, {
      x: 1.3 + t(),
      y: .7 + t()
    }];
  return M(n)
}

function Y(e, t) {
  let n = Math.min(1, Math.max(q.escorzoMin, Number.isFinite(t) ? t : 1));
  return e.map(e => ({
    x: e.x * n,
    y: e.y
  }))
}

function X(e, t, n, r) {
  return !(n > 0) || !(r > 0) ? 1 : Math.min(1, Math.hypot(e, t) / (n * r))
}
var Z = {
    altura: 16,
    forma: .05,
    parada: .04,
    cae: .12,
    franja: 5,
    mancha: 12
  },
  Q = {
    streak: 70,
    mist: 22,
    sparkle: 18
  },
  te = class {
    ctx;
    regla;
    caster;
    radio;
    shards;
    frost = new B;
    frostReach = 0;
    frostHit = 0;
    frostEndAt = -1;
    t = 0;
    flashed = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.radio = t.radio;
      let n = C();
      this.shards = t.esquirlas.map(e => {
        let t = new b(n.glow);
        return t.anchor.set(.5), t.tint = 1845818, t.visible = !1, {
          plan: e.plan,
          rs: e,
          block: new F,
          shadow: t,
          shape: J(Math.random),
          state: `espera`,
          pos: e.plan.origen,
          since: 0,
          end: {
            x: 0,
            y: 0,
            dx: 1,
            dy: 0,
            s: 1
          },
          acc: {
            streak: 0,
            mist: 0,
            sparkle: 0
          }
        }
      }), e.fx.floor.addChild(this.frost.mesh);
      for (let t of this.shards) e.fx.floor.addChild(t.shadow), e.fx.world.addChild(t.block.mesh);
      this.caster.flashTint(13627391, .12), this.mouthBurst()
    }
    update(e) {
      this.t += e;
      for (let t of this.shards) this.updateShard(t, e);
      this.drawFrost();
      let t = this.shards.some(e => e.state !== `fin`),
        n = this.frostEndAt < 0 ? !t && this.frostReach <= 0 : this.t - this.frostEndAt >= H;
      return !this.regla.locked && !t && n
    }
    destroy() {
      for (let e of this.shards) e.block.destroy(), e.shadow.destroy();
      this.frost.destroy()
    }
    updateShard(e, t) {
      let n = e.rs;
      switch (e.state) {
        case `espera`:
          if (n.estado === `espera`) return;
          if (n.estado === `cortada`) {
            this.finish(e);
            return
          }
          this.launch(e), this.fly(e, t);
          return;
        case `vuelo`:
          this.fly(e, t);
          return;
        case `clavada`:
          this.drawStuck(e);
          return;
        case `cae`:
          this.drawFall(e);
          return;
        case `fin`:
          return
      }
    }
    launch(e) {
      e.state = `vuelo`, e.since = e.rs.since, e.pos = e.plan.origen;
      let t = this.screenOf(e.plan.origen);
      R(this.ctx.fx.particles, t.x, t.y, t.s, 4, 120), L(this.ctx.fx.smoke, t.x, t.y, t.s, 2, 8)
    }
    fly(e, t) {
      let n = e.rs;
      if (e.pos = n.pos, e.plan.carril === 0 && (this.frostReach = Math.max(this.frostReach, u(e.plan.origen, n.pos))), n.estado === `clavada` && n.blanco) {
        this.strike(e, n.blanco, n.pos);
        return
      }
      if (n.estado === `cae`) {
        this.endFlight(e, `cae`), this.drawFall(e);
        return
      }
      let r = p(_(this.t - e.since, 0, Z.forma), 2),
        i = this.drawShard(e, e.pos, r, 0, 1);
      this.emitTrail(e, t, i)
    }
    endFlight(e, t) {
      e.state = t, e.since = e.rs.since, e.plan.carril === 0 && this.frostEndAt < 0 && (this.frostEndAt = this.t)
    }
    strike(e, t, n) {
      this.endFlight(e, `clavada`);
      let r = e.rs.out;
      r && r.dano > 0 && t.flashTint(12118271, .12), e.plan.carril === 0 && (this.frostHit = Z.mancha);
      let i = t.bodyScreenPoint,
        a = this.drawShard(e, n, 1, 1, 1);
      e.end = {
        x: a.x + (i.x - a.x) * .22,
        y: a.y + (i.y - a.y) * .22,
        dx: a.dx,
        dy: a.dy,
        s: a.s
      }, this.ctx.fx.shake(2.4, .08), this.flashed || (this.flashed = !0, this.ctx.fx.flash(z.light, .08, .08)), this.drawStuck(e)
    }
    drawStuck(e) {
      let t = this.t - e.since;
      t < Z.parada ? this.drawAt(e, e.end, 1, 1 - t / Z.parada * .3, 1) : this.shatter(e, 1)
    }
    drawFall(e) {
      let t = this.t - e.since,
        n = _(t, 0, Z.cae),
        r = s(e.pos.x + e.plan.dir.x * 18 * n, e.pos.z + e.plan.dir.z * 18 * n, this.ctx.fx.camX),
        i = r.sy - Z.altura * r.scale * (1 - n * n),
        a = this.flightAxes(e),
        o = a.dy + .9 * n;
      this.drawAt(e, {
        x: r.sx,
        y: i,
        dx: a.dx,
        dy: o,
        s: r.scale
      }, 1, 0, 1), this.placeShadow(e, r.sx, r.sy, r.scale, 1 - n), n >= 1 && this.shatter(e, .6)
    }
    shatter(e, t) {
      let n = e.state === `cae` ? this.screenOf(e.pos, 0) : e.end,
        r = e.state === `cae` ? s(e.pos.x, e.pos.z, this.ctx.fx.camX).scale : e.end.s;
      I(this.ctx.fx.particles, {
        x: n.x,
        y: n.y,
        s: r,
        count: Math.round(14 * t),
        dirX: e.end.dx,
        dirY: e.end.dy,
        bias: .35,
        speed: 220 * t,
        size: .46
      }), R(this.ctx.fx.particles, n.x, n.y, r, Math.round(8 * t), 140), L(this.ctx.fx.smoke, n.x, n.y, r, Math.round(4 * t), 12), this.finish(e)
    }
    finish(e) {
      e.state = `fin`, e.block.hide(), e.shadow.visible = !1
    }
    screenOf(e, t = Z.altura) {
      let n = s(e.x, e.z, this.ctx.fx.camX);
      return {
        x: n.sx,
        y: n.sy - t * n.scale,
        s: n.scale
      }
    }
    flightAxes(e) {
      let t = this.ctx.fx.camX,
        n = s(e.pos.x, e.pos.z, t),
        r = s(e.pos.x + e.plan.dir.x * 10, e.pos.z + e.plan.dir.z * 10, t),
        i = r.sx - n.sx,
        a = r.sy - n.sy,
        o = Math.hypot(i, a) || 1;
      return {
        dx: i / o,
        dy: a / o,
        k: X(i, a, n.scale, 10)
      }
    }
    drawShard(e, t, n, r, i) {
      let a = this.screenOf(t),
        o = this.flightAxes(e),
        c = {
          x: a.x,
          y: a.y,
          dx: o.dx,
          dy: o.dy,
          s: a.s
        };
      this.drawAt(e, c, n, r, i, o.k);
      let l = s(t.x, t.z, this.ctx.fx.camX);
      return this.placeShadow(e, l.sx, l.sy, l.scale, 1), c
    }
    drawAt(e, t, n, r, i, a = this.flightAxes(e).k) {
      let o = N(Y(e.shape, a), {
        x: t.dx,
        y: t.dy
      }, this.radio * Math.max(.05, n));
      e.block.setShape(o, P(o), []), e.block.draw({
        cx: t.x,
        cy: t.y,
        scaleX: t.s,
        scaleY: t.s,
        solid: 1,
        frost: .2,
        time: this.t * 3 + e.plan.carril,
        grow: 1,
        damage: 0,
        flash: r,
        alpha: i
      })
    }
    placeShadow(e, t, n, r, i) {
      e.shadow.visible = i > 0, e.shadow.position.set(t, n), e.shadow.scale.set(this.radio * 3.4 * r / 128, this.radio * 1.1 * r / 128), e.shadow.alpha = .3 * i
    }
    drawFrost() {
      let e = this.shards.find(e => e.plan.carril === 0);
      if (!e || this.frostReach <= 0) {
        this.frost.hide();
        return
      }
      let t = {
          boca: e.plan.origen,
          dir: e.plan.dir,
          largo: e.plan.recorrido,
          ancho: Z.franja,
          mancha: this.frostHit,
          dMancha: this.frostReach,
          camX: this.ctx.fx.camX
        },
        n = this.frostEndAt < 0 ? 0 : V(this.t - this.frostEndAt);
      this.frost.draw(t, this.frostReach, 0, 0, n, this.t)
    }
    emitTrail(e, t, n) {
      let r = C(),
        i = n.s,
        a = {
          x: n.x - n.dx * this.radio * 1.4 * i,
          y: n.y - n.dy * this.radio * 1.4 * i
        };
      for (e.acc.streak += t * Q.streak; e.acc.streak >= 1;) {
        --e.acc.streak;
        let t = (Math.random() - .5) * this.radio * 1.2 * i,
          o = (60 + Math.random() * 90) * i;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: a.x - n.dy * t,
          y: a.y + n.dx * t,
          vx: -n.dx * o,
          vy: -n.dy * o,
          drag: 4,
          life: .16 + Math.random() * .1,
          scaleFrom: .28 * i,
          scaleTo: .05 * i,
          alphaFrom: .75,
          alphaTo: 0,
          tint: Math.random() < .5 ? 16777215 : z.light,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: i
        })
      }
      for (e.acc.mist += t * Q.mist; e.acc.mist >= 1;) --e.acc.mist, L(this.ctx.fx.smoke, a.x, a.y, i, 1, 6);
      for (e.acc.sparkle += t * Q.sparkle; e.acc.sparkle >= 1;) --e.acc.sparkle, R(this.ctx.fx.particles, a.x, a.y, i, 1, 40)
    }
    mouthBurst() {
      let e = this.regla.dir,
        t = this.screenOf({
          x: this.caster.x + e.x * U.salida,
          z: this.caster.z + e.z * U.salida
        });
      R(this.ctx.fx.particles, t.x, t.y, t.s, 10, 110), L(this.ctx.fx.smoke, t.x, t.y, t.s, 5, 14);
      let n = C();
      this.ctx.fx.particles.spawn({
        texture: n.glow,
        x: t.x,
        y: t.y,
        life: .12,
        scaleFrom: .15 * t.s,
        scaleTo: .45 * t.s,
        alphaFrom: .7,
        alphaTo: 0,
        tint: z.light,
        blend: `add`,
        depthScale: t.s
      })
    }
  },
  ne = class {
    caster;
    move;
    id = g();
    dir;
    radio;
    esquirlas;
    t = 0;
    locked = !0;
    ctx;
    speed;
    golpes = new Map;
    hitsAtStart;
    releaseAt;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.radio = n.radio ?? 9, this.speed = n.velocidad ?? 900;
      let i = x(n) || 200;
      this.dir = S(t.pos, r, a(t.direction)), this.releaseAt = G() + .03, this.hitsAtStart = t.hitsTaken, this.esquirlas = W(t.pos, this.dir, i).map(e => ({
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
        blanco: null,
        out: null
      })), t.faceTowardWorld(r), t.playOnce(`Shoot`, `Attack`), t.lockControl(!0)
    }
    update(e) {
      this.t += e;
      let t = !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart;
      if (t && this.locked)
        for (let e of this.esquirlas) e.estado === `espera` && (e.estado = `cortada`);
      this.locked && (t || this.t >= this.releaseAt) && this.unlock();
      for (let e of this.esquirlas) this.updateShard(e);
      return !this.locked && this.esquirlas.every(e => e.estado !== `espera` && e.estado !== `vuelo`)
    }
    destroy() {
      this.unlock();
      for (let e of this.esquirlas) w(this.ctx).delete(e.info)
    }
    unlock() {
      this.locked && (this.locked = !1, this.caster.isAlive && this.caster.lockControl(!1))
    }
    updateShard(e) {
      if (e.estado === `espera`) {
        if (this.t < e.plan.sale) return;
        this.launch(e), this.fly(e)
      } else e.estado === `vuelo` && this.fly(e)
    }
    launch(e) {
      e.estado = `vuelo`, e.since = this.t, e.pos = e.plan.origen, e.info.vel = {
        x: e.plan.dir.x * this.speed,
        z: e.plan.dir.z * this.speed
      }, w(this.ctx).add(e.info)
    }
    fly(r) {
      let a = k(r.plan, this.t, this.speed),
        s = d(this.ctx, this.caster).filter(e => !e.isInvulnerable && i(`proyectil`, e.estado) > 0).map(f),
        l = o(e(this.ctx), r.pos, a.pos),
        u = E(r.pos, l.pos, s, this.radio + c.bodyRadius, this.golpes, U.golpesMax);
      if (u) {
        r.pos = u.pos, this.strike(r, u.id, u.pos);
        return
      }
      r.pos = l.pos, r.info.pos = l.pos;
      let p = n(e(this.ctx), l.pos, t.tramo);
      l.choco && h(`proyectilesEnMuro`), (a.agotada || p || l.choco) && (this.endFlight(r, `cae`), this.emitirFase(`cae`, void 0, r.pos))
    }
    endFlight(e, t) {
      e.estado = t, e.since = this.t, w(this.ctx).delete(e.info)
    }
    strike(e, t, n) {
      this.endFlight(e, `clavada`), e.out = v(this.ctx, this.caster, t, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `proyectil`,
        factor: U.factor,
        knockback: U.empuje,
        stun: U.aturdimiento
      }, n), e.blanco = t, this.golpes.set(t, (this.golpes.get(t) ?? 0) + 1), this.emitirFase(`golpe`, t, n)
    }
    emitirFase(e, t, n) {
      y(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: n
      })
    }
  };

function $(e, t, n, r, i) {
  let a = new ne(e, t, n, j(e, t, n, r));
  return i?.(a), m(e).add(a), !0
}
var re = {
  ...l,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= x(e) * .9,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new te(e, t))),
  indicator: {
    draw(e, t) {
      let n = A(t, t.facing),
        r = W(t.caster.pos, n, x(t.move) || 200);
      e.fan.draw(r, {
        radio: t.move.radio ?? 9
      }, c.bodyRadius, e.cam, e.time, e.hitK), e.feetRing(t.caster, n)
    },
    wouldHit(e) {
      let t = W(e.caster.pos, A(e, e.toCursor), x(e.move) || 200);
      return O(e, `proyectil`).some(n => K(t, n.pos, (e.move.radio ?? 9) + n.radioDeGolpe) > 0)
    }
  }
};
export {
  re as
  default
};
