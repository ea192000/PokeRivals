import {
  w as e
} from "/js/engine/canvas-pool.js";
import {
  $a as t,
  Ri as n,
  Ta as r,
  Ui as i,
  Vi as a,
  Xi as o,
  ja as s,
  uo as c,
  zi as l,
  zo as u
} from "/js/rules/regions.js";
import {
  $ as d,
  Gt as f,
  J as p,
  Q as m,
  gt as h,
  ht as g,
  l as _,
  o as v,
  v as y,
  vt as b,
  yt as x
} from "/js/game/curves.js";
import {
  l as S,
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
  v as O,
  y as k
} from "/js/game/index.js";
import {
  n as A,
  r as ee
} from "/js/game/indicator-shapes.js";
import {
  n as j,
  t as M
} from "/js/game/floor-shapes.js";
import {
  t as N
} from "/js/game/battle-events.js";
import {
  n as P,
  t as F
} from "/js/effects/rock-art.js";
import {
  i as I,
  n as L,
  r as R
} from "/js/effects/rock-mesh.js";
import {
  t as z
} from "/js/effects/ground-break-art.js";
import {
  a as B,
  i as V,
  n as H,
  o as U,
  r as W,
  s as G,
  t as K
} from "/js/effects/rock-slide-shared.js";
import {
  n as q,
  r as J,
  t as Y
} from "/js/effects/rock-debris.js";

function X(e, n, r, i) {
  let a = m(e, n).map(e => e.pos);
  return H(t(e), n.pos, i, a, w(r) || 210, c.aimAssistRadius, o(n.direction))
}
var Z = class {
    caster;
    move;
    centro;
    rocas;
    end;
    id = g();
    t = 0;
    fin = null;
    ctx;
    hitsAtStart;
    golpeados = new Set;
    released = !1;
    constructor(e, n, r, i) {
      this.ctx = e, this.caster = n, this.move = r, this.centro = i, this.rocas = B(t(e), i, r.radio ?? 60, f(e).siguiente).map(e => ({
        roca: e,
        landed: !1
      })), this.end = W(this.rocas.map(e => e.roca)), this.hitsAtStart = n.hitsTaken, n.faceTowardWorld(i), n.playOnce(`Charge`, `Shoot`, `Attack`), n.lockControl(!0), k(e).add(this)
    }
    amenazaPara(e, t = 0) {
      if (this.fin || this.t < K.avisoDesde || this.golpeados.has(e) || !d(this.ctx, this.caster).includes(e)) return null;
      let r = c.bodyRadius + a(e) + t,
        i = 1 / 0;
      for (let t of this.rocas) !t.landed && U(t.roca, e.pos, r) && (i = Math.min(i, t.roca.cae - this.t));
      if (i === 1 / 0) return null;
      let o = this.rocas.reduce((e, t) => Math.max(e, l(this.centro, t.roca.pos) + t.roca.radio), 0),
        s = O(this.centro, o + r, e.pos, n(this.caster.pos, this.centro));
      return s ? {
        salidas: s,
        falta: Math.max(0, i)
      } : null
    }
    update(e) {
      if (this.t += e, !this.released) {
        if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) return this.fin = {
          tipo: `ahogo`,
          t: this.t
        }, this.avisar(`ahogo`), this.release(), !0;
        this.t >= K.invocacion && this.release()
      }
      for (let e of this.rocas) !e.landed && this.t >= e.roca.cae && this.caer(e);
      return this.rocas.every(e => e.landed)
    }
    destroy() {
      k(this.ctx).delete(this), this.release()
    }
    caer(e) {
      e.landed = !0;
      let t = e.roca,
        n = d(this.ctx, this.caster).filter(e => !e.isInvulnerable && i(`proyectil`, e.estado) > 0).map(p);
      for (let e of V(t, n, c.bodyRadius, this.golpeados)) {
        this.golpeados.add(e);
        let n = r(this.move.amedrentar ?? 0, f(this.ctx).siguiente),
          i = y(this.ctx, this.caster, e, {
            moveId: this.move.id,
            poder: this.move.poder,
            clase: this.move.clase,
            tipo: this.move.tipo,
            contacto: `proyectil`,
            knockback: K.empuje,
            stun: n ? K.aturdimiento : void 0
          }, t.pos);
        i && i.dano > 0 && n && this.avisar(`retrocede`, {
          en: t.pos,
          a: e
        })
      }
      this.avisar(`caida`, {
        en: t.pos
      })
    }
    avisar(e, t = {}) {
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
    release() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
  },
  Q = {
    fall: .34,
    embed: .08,
    holdRing: .12,
    holdCenter: .34,
    crater: 1.7,
    craterFade: .6,
    above: 60,
    gravity: 1100,
    bounce: .34,
    rest: .62,
    look: 1.35
  },
  te = class {
    ctx;
    caster;
    regla;
    rocks;
    end;
    floorG = new D;
    ground = new z;
    rocksC = new S;
    chips = new S;
    bodies = [];
    soltarOyente;
    t = 0;
    dt = 0;
    cancelled = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.end = t.end, this.summonBurst();
      let n = Math.floor(Math.random() * 1e3);
      this.rocks = t.rocas.map((e, t) => {
        let r = n + t * 7,
          i = new L(R(`roca`, r));
        return this.rocksC.addChild(i.mesh), {
          roca: e.roca,
          mesh: i,
          seed: r,
          yaw: Math.random() * 6.28,
          rot: Math.random() * 6.28,
          spin: (Math.random() - .5) * 5,
          landed: !1,
          split: !1
        }
      }), this.rocksC.sortableChildren = !0, e.fx.floor.addChild(this.floorG, this.ground.mesh), e.fx.world.addChild(this.rocksC, this.chips), this.soltarOyente = b(e).escuchar(e => this.alEmitir(e))
    }
    update(e) {
      if (this.t += e, this.dt = e, this.cancelled) return !0;
      for (let e of this.rocks) e.landed && !e.split && this.t >= e.roca.cae + (e.roca.centro ? Q.holdCenter : Q.holdRing) && this.splitRock(e);
      return this.stepBodies(e), this.draw(), this.t >= this.end + Q.crater && this.bodies.length === 0
    }
    destroy() {
      this.soltarOyente(), this.floorG.destroy(), this.ground.destroy();
      for (let e of this.rocks) e.mesh.destroy();
      for (let e of this.bodies) e.piece?.destroy();
      this.rocksC.destroy({
        children: !0
      }), this.chips.destroy({
        children: !0
      })
    }
    alEmitir(e) {
      if (e.tipo === `fase` && e.proceso === this.regla.id) {
        if (e.nombre === `ahogo`) this.cancelled = !0;
        else if (e.nombre === `retrocede` && e.a) e.a.reproject(), this.ctx.fx.floatingText(e.a.bodyScreenPoint, N().retrocede, 15129803, e.a.depthScale);
        else if (e.nombre === `caida` && e.en) {
          let t = this.rocks.find(t => t.roca.pos === e.en);
          if (!t) return;
          t.landed = !0, this.land(t)
        }
      }
    }
    land(e) {
      let t = e.roca,
        n = s(t.pos.x, t.pos.z, this.ctx.fx.camX);
      this.ctx.fx.shake(t.centro ? 8 : 3.5, t.centro ? .3 : .14), t.centro && this.ctx.fx.flash(16773852, .08, .1), this.dustRing(t.pos, t.radio, n.scale, t.centro ? 1.4 : 1), this.gravel(t.pos, t.radio, t.centro ? 5 : 3, 1)
    }
    splitRock(e) {
      e.split = !0, e.mesh.hide();
      let t = e.roca,
        n = t.centro ? 4 : 3;
      for (let r = 0; r < n; r++) {
        let i = e.rot + r / n * Math.PI * 2 + Math.random() * .5,
          a = 25 + Math.random() * 35,
          o = new L(R(`roca`, e.seed + 31 + r));
        this.rocksC.addChild(o.mesh), this.bodies.push({
          x: t.pos.x + Math.cos(i) * t.radio * .35,
          z: t.pos.z + Math.sin(i) * t.radio * .2,
          h: t.radio * Q.rest * .5,
          vx: Math.cos(i) * a,
          vz: Math.sin(i) * 22,
          vh: 80 + Math.random() * 90,
          rot: e.rot,
          spin: (Math.random() - .5) * 9,
          age: 0,
          life: .45 + Math.random() * .25,
          size: t.radio * .36 * Q.look,
          bounces: 0,
          piece: o,
          yaw: Math.random() * 6.28
        })
      }
      let r = s(t.pos.x, t.pos.z, this.ctx.fx.camX);
      this.puffs(t.pos, r.scale, t.radio, 5), t.centro && this.gravel(t.pos, t.radio, 2, .7)
    }
    gravel(t, n, r, i) {
      let a = P();
      for (let o = 0; o < r; o++) {
        let r = Math.random() * Math.PI * 2,
          s = (60 + Math.random() * 110) * i,
          c = new C(a[o % a.length] ?? e.WHITE);
        c.anchor.set(.5), this.chips.addChild(c), this.bodies.push({
          x: t.x + Math.cos(r) * n * .5,
          z: t.z + Math.sin(r) * n * .5,
          h: n * .4,
          vx: Math.cos(r) * s,
          vz: Math.sin(r) * s,
          vh: (140 + Math.random() * 220) * i,
          rot: Math.random() * 6.28,
          spin: (Math.random() - .5) * 16,
          age: 0,
          life: .6 + Math.random() * .4,
          size: 1.6 + Math.random() * 2.2,
          bounces: 0,
          sprite: c
        })
      }
    }
    stepBodies(e) {
      for (let t = this.bodies.length - 1; t >= 0; t--) {
        let n = this.bodies[t];
        J(n, e, Q, e => {
          let t = s(e.x, e.z, this.ctx.fx.camX);
          this.puffs({
            x: e.x,
            z: e.z
          }, t.scale, e.size, 2)
        }) || this.bodies.splice(t, 1)
      }
    }
    dustRing(e, t, n, r) {
      let i = E(),
        a = this.ctx.fx.camX,
        o = Math.round(16 * r);
      for (let c = 0; c < o; c++) {
        let l = c / o * Math.PI * 2 + Math.random() * .3,
          u = s(e.x + Math.cos(l) * t * .8, e.z + Math.sin(l) * t * .8, a),
          d = s(e.x + Math.cos(l) * t * 1.8, e.z + Math.sin(l) * t * 1.8, a),
          f = (1.8 + Math.random() * 1.6) * r,
          p = Math.sin(l) < -.2;
        (p ? this.ctx.fx.particles : this.ctx.fx.smoke).spawn({
          texture: i.puff,
          x: u.sx,
          y: u.sy - 3 * n,
          vx: (d.sx - u.sx) * f,
          vy: (d.sy - u.sy) * f - 14 * n,
          drag: 3.2,
          life: .55 + Math.random() * .4,
          scaleFrom: .14 * n * r,
          scaleTo: (.42 + Math.random() * .2) * n * r,
          alphaFrom: p ? .55 : .75,
          alphaTo: 0,
          tint: Math.random() < .35 ? F.dustDark : F.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.6,
          depthScale: n
        })
      }
      this.puffs(e, n, t, Math.round(4 * r))
    }
    puffs(e, t, n, r) {
      let i = E(),
        a = s(e.x, e.z, this.ctx.fx.camX);
      this.ctx.fx.smoke.burst(r, () => ({
        texture: i.puff,
        x: a.sx + (Math.random() - .5) * n * t,
        y: a.sy - (2 + Math.random() * n * .5) * t,
        vx: (Math.random() - .5) * 30 * t,
        vy: -(14 + Math.random() * 22) * t,
        drag: 1.4,
        life: .8 + Math.random() * .5,
        scaleFrom: .2 * t,
        scaleTo: (.5 + Math.random() * .25) * t,
        alphaFrom: .6,
        alphaTo: 0,
        tint: F.dust,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 1.2,
        depthScale: t
      }))
    }
    summonBurst() {
      let t = this.caster.feetScreenPoint,
        n = this.caster.depthScale,
        r = P();
      this.ctx.fx.particles.burst(9, i => {
        let a = Math.random() * Math.PI * 2,
          o = (10 + Math.random() * 12) * n,
          s = (.12 + Math.random() * .1) * n;
        return {
          texture: r[i % r.length] ?? e.WHITE,
          x: t.x + Math.cos(a) * o,
          y: t.y + Math.sin(a) * o * .45,
          vx: 0,
          vy: -(120 + Math.random() * 140) * n,
          drag: 1.5,
          life: .35 + Math.random() * .15,
          scaleFrom: s,
          scaleTo: s * .7,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 10,
          depthScale: n
        }
      }), this.puffs(this.caster.pos, n, 12, 4)
    }
    draw() {
      let e = this.ctx.fx.camX;
      this.floorG.clear();
      for (let t of this.rocks) this.drawFloor(t, e);
      this.ground.draw(this.pits(), e);
      for (let t of this.rocks) t.split || this.drawFalling(t, e);
      for (let t of this.bodies) t.piece ? Y(t, e) : q(t, e)
    }
    pits() {
      let e = [];
      for (let t of this.rocks) {
        if (!t.landed) continue;
        let n = this.t - t.roca.cae,
          r = v(_(n, 0, .12)),
          i = 1 - _(n, Q.crater - Q.craterFade, Q.crater);
        e.push({
          at: t.roca.pos,
          radius: t.roca.radio * (t.roca.centro ? 1.5 : 1.35),
          open: r,
          crater: .7 * r,
          heave: r,
          glow: 1 - _(n, .05, .4),
          seed: t.seed * .17,
          fade: i
        })
      }
      return e
    }
    drawFloor(e, t) {
      let n = e.roca,
        r = this.floorG,
        i = G(n, this.t);
      if (i > 0) {
        let e = _(this.t, n.cae - Q.fall, n.cae);
        M(r, n.pos, n.radio * i, t, 2759954, .16 + .34 * e), j(r, n.pos, n.radio * i, t, {
          width: 1.2,
          color: 2759954,
          alpha: .25 + .4 * e
        })
      }
      if (!e.landed) return;
      let a = this.t - n.cae;
      if (Math.min(1, a / .08) * (1 - _(a, Q.crater - Q.craterFade, Q.crater)) <= 0) return;
      let o = _(a, 0, .26);
      o < 1 && j(r, n.pos, n.radio * (1 + 1.8 * v(o)), t, {
        width: 3 * (1 - o) + .5,
        color: F.dust,
        alpha: .8 * (1 - o)
      })
    }
    drawFalling(e, t) {
      let n = e.roca,
        r = n.cae - Q.fall;
      if (this.t < r) {
        e.mesh.hide();
        return
      }
      let i = s(n.pos.x, n.pos.z, t),
        a = n.radio * Q.look * i.scale,
        o = a * Q.rest;
      if (e.mesh.mesh.zIndex = -n.pos.z, !e.landed) {
        let t = _(this.t, r, n.cae),
          s = o + (i.sy + Q.above) * (1 - t * t);
        e.rot += e.spin * this.dt, this.fallStreaks(i.sx, i.sy - s, a, t, i.scale), e.mesh.draw({
          floorX: i.sx,
          floorY: i.sy,
          unit: a,
          height: s,
          rot: I(e.yaw, e.rot),
          dust: .5
        });
        return
      }
      let c = this.t - n.cae,
        l = v(_(c, 0, Q.embed)),
        u = Math.sin(Math.min(1, c / Q.embed) * Math.PI);
      e.mesh.draw({
        floorX: i.sx,
        floorY: i.sy,
        unit: a,
        height: o - a * .22 * l,
        rot: I(e.yaw, e.rot),
        scale: [1 + .08 * u, 1 - .14 * u, 1 + .08 * u],
        flash: (n.centro ? .6 : .4) * (1 - _(c, 0, .12)),
        soil: .6,
        dust: .5
      })
    }
    fallStreaks(e, t, n, r, i) {
      if (this.dt <= 0 || Math.random() > .35 + .65 * r) return;
      let a = E();
      this.ctx.fx.particles.spawn({
        texture: a.streak,
        x: e + (Math.random() - .5) * n * 1.2,
        y: t - n * (.6 + Math.random() * .5),
        vx: 0,
        vy: 900 * i,
        drag: 8,
        life: .09 + Math.random() * .05,
        scaleFrom: (.3 + .3 * r) * i,
        scaleTo: .1 * i,
        alphaFrom: .5,
        alphaTo: 0,
        tint: 16774886,
        faceVelocity: !0,
        stretch: 2.6 + 2 * r,
        depthScale: i
      })
    }
  };

function $(e, t, n, r, i) {
  let a = new Z(e, t, n, X(e, t, n, r));
  return i?.(a), h(e).add(a), !0
}
var ne = {
  ...u,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= w(e) + (e.radio ?? 60) * .5,
    lead: () => K.primeraCaida
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new te(e, t))),
  indicator: {
    draw(e, {
      ctx: t,
      caster: n,
      move: r,
      cursor: i,
      toCursor: a
    }) {
      let o = X(t, n, r, i);
      e.rangeCircle(n.pos, w(r)), e.target(o, T(n.pos, o, a), r.radio ?? 60, {
        gap: 0,
        fill: .24
      }), e.feetRing(n, T(n.pos, o, a))
    },
    wouldHit(e) {
      return ee(e, `proyectil`, X(e.ctx, e.caster, e.move, e.cursor), (e.move.radio ?? 60) + c.bodyRadius * A.bodyShare, !0)
    }
  }
};
export {
  ne as
  default
};
