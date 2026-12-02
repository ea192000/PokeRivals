import {
  Ta as e,
  gr as t,
  ja as n
} from "/js/rules/regions.js";
import {
  $ as r,
  D as i,
  Gt as a,
  a as o,
  gt as s,
  ht as c,
  l,
  o as u,
  v as d,
  vt as f,
  yt as p
} from "/js/game/curves.js";
import {
  t as m
} from "/js/game/textures.js";
import {
  l as h
} from "/js/game/indicator-shapes.js";
import {
  t as g
} from "/js/game/battle-events.js";
import {
  r as _
} from "/js/effects/shadow-fist-shader.js";
import {
  a as v,
  c as y,
  d as b,
  f as x,
  i as S,
  l as C,
  n as w,
  o as T,
  p as E,
  r as D,
  s as O,
  t as k,
  u as A
} from "/js/effects/dark-pulse-art.js";
import {
  i as j,
  n as M,
  t as N
} from "/js/effects/dark-fist.js";
var P = {
    core: 30,
    wall: 36,
    darken: .22,
    darkenFor: .26,
    total: (S[2] ?? .2) + y.expansion + v + .55,
    stainFade: .5,
    hitRing: .42
  },
  F = {
    gather: 70,
    front: 150
  },
  I = class {
    ctx;
    regla;
    caster;
    origen;
    radio;
    floor = new w;
    walls = S.map(() => new D);
    core = new k;
    hitRings = [];
    acc = {
      gather: 0,
      front: 0
    };
    soltarOyente;
    t = 0;
    e = 0;
    burst = !1;
    acabada = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.origen = t.origen, this.radio = t.radio, e.fx.floor.addChild(this.floor.mesh);
      for (let t of this.walls) e.fx.behind.addChild(t.back), e.fx.world.addChildAt(t.front, 0);
      e.fx.behind.addChild(this.core.mesh), this.caster.flashTint(N.sunk, y.carga), this.soltarOyente = f(e).escuchar(e => this.onFase(e))
    }
    update(e) {
      if (this.acabada) return !0;
      if (this.t += e, !this.burst) return this.updateCharge(e);
      this.e += e;
      let t = this.e;
      return this.drawPulse(t), this.updateHitRings(e), this.emitFront(e, t), t >= P.total && this.hitRings.length === 0
    }
    destroy() {
      this.soltarOyente(), this.floor.destroy();
      for (let e of this.walls) e.destroy();
      this.core.destroy();
      for (let e of this.hitRings) e.mesh.destroy();
      this.hitRings.length = 0
    }
    onFase(e) {
      e.tipo === `fase` && e.proceso === this.regla.id && (e.nombre === `suelta` ? this.startPulse() : e.nombre === `golpe` && e.a ? this.engulf(e.a) : e.nombre === `retrocede` && e.a ? (e.a.reproject(), this.ctx.fx.floatingText(i(e.a), g().retrocede, N.cold, e.a.depthScale)) : e.nombre === `ahogo` && (this.fizzle(), this.caster.flashTint(N.sunk, 0), this.acabada = !0))
    }
    updateCharge(e) {
      let t = l(this.t, 0, y.carga);
      this.drawFloor(u(Math.min(1, t * 1.5)), [-1, -1, -1], [0, 0, 0], 0);
      let n = this.chest();
      return this.core.draw({
        x: n.x,
        y: n.y,
        radius: P.core * n.scale,
        power: .25 + .75 * u(t),
        burst: 0,
        time: this.t,
        alpha: 1
      }), this.emitGather(e, n, t), !1
    }
    startPulse() {
      this.burst = !0, this.e = 0, this.ctx.fx.flash(N.black, P.darken, P.darkenFor), this.ctx.fx.shake(5, .2);
      let e = this.chest();
      M(this.ctx.fx.smoke, e.x, e.y, e.scale, P.core * e.scale * .6, 0, 0, 1.3)
    }
    drawPulse(e) {
      let t = O(e, this.radio),
        n = t.map(e => e.frente),
        r = t.map(e => e.fuerza),
        i = Math.max(0, e - (S[2] ?? 0) - y.expansion),
        a = Math.min(1, e / .1) * Math.max(0, 1 - i / (v + P.stainFade));
      this.drawFloor(Math.max(0, 1 - e / .08), n, r, a), t.forEach((e, t) => {
        this.walls[t]?.draw({
          centro: this.origen,
          radio: Math.max(0, e.frente),
          altura: T(e, t, P.wall),
          strength: e.fuerza,
          camX: this.ctx.fx.camX,
          time: this.t + t * 1.7
        })
      });
      let s = this.chest(),
        c = o(Math.min(1, e / .12), 1.6),
        l = Math.max(0, 1 - e / .32);
      this.core.draw({
        x: s.x,
        y: s.y,
        radius: P.core * s.scale,
        power: l,
        burst: c,
        time: this.t,
        alpha: 1
      })
    }
    drawFloor(e, t, n, r) {
      this.floor.draw({
        origen: this.origen,
        radio: this.radio,
        camX: this.ctx.fx.camX,
        time: this.t,
        charge: e,
        fronts: t,
        force: n,
        stain: r,
        alpha: 1
      })
    }
    engulf(e) {
      e.reproject();
      let t = e.bodyScreenPoint,
        n = e.depthScale,
        r = e.x - this.origen.x,
        i = e.z - this.origen.z,
        a = Math.hypot(r, i) || 1;
      M(this.ctx.fx.particles, t.x, t.y, n, 10 * n, r / a, -i / a * .6, .9);
      let o = new _;
      this.ctx.fx.world.addChild(o.mesh), this.hitRings.push({
        mesh: o,
        target: e,
        age: 0
      }), e.flashTint(N.sunk, .18), this.ctx.fx.shake(4, .14)
    }
    updateHitRings(e) {
      for (let t = this.hitRings.length - 1; t >= 0; t--) {
        let n = this.hitRings[t];
        n.age += e;
        let r = n.age / P.hitRing;
        if (r >= 1) {
          n.mesh.destroy(), this.hitRings.splice(t, 1);
          continue
        }
        let i = n.target.bodyScreenPoint,
          a = n.target.depthScale;
        n.mesh.draw({
          x: i.x,
          y: i.y,
          radius: 34 * a,
          squash: .5,
          k: r,
          time: this.t,
          alpha: 1
        })
      }
    }
    chest() {
      let e = this.caster.bodyScreenPoint;
      return {
        x: e.x,
        y: e.y,
        scale: this.caster.depthScale
      }
    }
    emitGather(e, t, r) {
      let i = m(),
        a = t.scale;
      for (this.acc.gather += e * F.gather * (.5 + r); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          n = (34 + Math.random() * 30) * a,
          r = .2 + Math.random() * .1,
          o = -Math.cos(e) * n / r - Math.sin(e) * 40 * a,
          s = -Math.sin(e) * n * .7 / r + Math.cos(e) * 28 * a;
        this.ctx.fx.particles.spawn({
          texture: Math.random() < .7 ? i.puff : i.streak,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n * .7,
          vx: o,
          vy: s,
          life: r,
          scaleFrom: .2 * a,
          scaleTo: .06 * a,
          alphaFrom: .2,
          alphaTo: .85,
          tint: Math.random() < .6 ? N.black : N.smoke,
          faceVelocity: !0,
          stretch: 1.3,
          depthScale: a
        })
      }
      if (Math.random() < e * 14) {
        let e = n(this.origen.x, this.origen.z, this.ctx.fx.camX);
        j(this.ctx.fx.smoke, {
          x: e.sx,
          y: e.sy - 4 * a,
          escala: a,
          cantidad: 1,
          dispersion: 30 * a
        })
      }
    }
    emitFront(e, t) {
      let r = O(t, this.radio)[0];
      if (!r || r.frente < 0 || r.fuerza < .2) return;
      let i = m();
      for (this.acc.front += e * F.front * r.fuerza; this.acc.front >= 1;) {
        --this.acc.front;
        let e = Math.random() * Math.PI * 2,
          t = r.frente * (.92 + Math.random() * .1),
          a = n(this.origen.x + Math.cos(e) * t, this.origen.z + Math.sin(e) * t, this.ctx.fx.camX),
          o = a.scale,
          s = Math.sin(e) < 0,
          c = 26 * o;
        (s ? this.ctx.fx.particles : this.ctx.fx.smoke).spawn({
          texture: i.puff,
          x: a.sx,
          y: a.sy - Math.random() * 10 * o,
          vx: Math.cos(e) * c,
          vy: -Math.sin(e) * c * .5 - (24 + Math.random() * 34) * o,
          drag: 1.6,
          life: .45 + Math.random() * .35,
          scaleFrom: .16 * o,
          scaleTo: (.34 + Math.random() * .16) * o,
          alphaFrom: .62,
          alphaTo: 0,
          tint: Math.random() < .5 ? N.black : Math.random() < .8 ? N.smoke : N.smokeLight,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: o
        }), Math.random() < .08 && this.ctx.fx.particles.spawn({
          texture: i.spark,
          x: a.sx,
          y: a.sy - (6 + Math.random() * 18) * o,
          vx: Math.cos(e) * 60 * o,
          vy: -(40 + Math.random() * 40) * o,
          drag: 3,
          life: .2 + Math.random() * .12,
          scaleFrom: .1 * o,
          scaleTo: .02 * o,
          tint: Math.random() < .5 ? N.cold : N.coldDim,
          depthScale: o
        })
      }
    }
    fizzle() {
      let e = this.chest();
      j(this.ctx.fx.smoke, {
        x: e.x,
        y: e.y,
        escala: e.scale,
        cantidad: 8,
        dispersion: 20 * e.scale
      })
    }
  },
  L = class {
    caster;
    move;
    id = c();
    origen;
    radio;
    t = 0;
    soltado = !1;
    ctx;
    hitsAtStart;
    passed = new Set;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.origen = t.pos, this.radio = n.radio ?? 84, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Special`, `Idle`)
    }
    update(e) {
      if (this.t += e, !this.soltado) return this.updateCarga();
      let t = this.t - y.carga;
      return !this.released && this.t >= C && this.unlock(), this.updateHits(t), this.released && t > y.expansion + .05
    }
    destroy() {
      this.unlock()
    }
    updateCarga() {
      return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.emitirFase(`ahogo`), !0) : (l(this.t, 0, y.carga) >= 1 && this.soltar(), !1)
    }
    soltar() {
      this.soltado = !0, this.caster.playOnce(`Special`, `Shoot`, `Attack`), this.emitirFase(`suelta`)
    }
    updateHits(t) {
      if (t > y.expansion + .05) return;
      let n = E(t, this.radio);
      for (let t of r(this.ctx, this.caster)) {
        if (this.passed.has(t) || !A(this.origen, t.pos, t.estado, n, this.radio)) continue;
        this.passed.add(t);
        let r = e(this.move.amedrentar ?? 0, a(this.ctx).siguiente),
          i = d(this.ctx, this.caster, t, {
            moveId: this.move.id,
            poder: this.move.poder,
            clase: this.move.clase,
            tipo: this.move.tipo,
            contacto: y.contacto,
            knockback: y.empuje,
            stun: b(r)
          }, this.origen);
        i && (this.emitirFase(`golpe`, t, i.dano), i.dano > 0 && r && this.emitirFase(`retrocede`, t))
      }
    }
    unlock() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirFase(e, t, n) {
      p(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        dano: n
      })
    }
  };

function R(e, t, n, r, i) {
  let a = new L(e, t, n, r);
  return i?.(a), s(e).add(a), !0
}
var z = {
  ...t,
  cast: (e, t, n, r) => R(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= (e.radio ?? 84) * .75
  },
  cast: (e, t, n, r) => R(e, t, n, r, t => e.fx.add(new I(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.ring(t.pos, r, n.radio ?? 84, {
        gap: 0,
        fill: .2
      })
    },
    wouldHit: e => h(e, y.contacto).some(t => x(e.caster.pos, t.pos, e.move.radio ?? 84))
  }
};
export {
  z as
  default
};
