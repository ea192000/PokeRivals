import {
  Ta as PRprob
} from "/js/rules/regions.js";
import {
  Gt as PRazar,
  S as PRetapa
} from "/js/game/curves.js";
import {
  $a as e,
  Fa as t,
  Ia as n,
  Pi as r,
  Ui as i,
  Vi as a,
  Xi as o,
  Ya as s,
  rs as c,
  uo as l,
  zi as u
} from "/js/rules/regions.js";
import {
  $ as d,
  X as f,
  a as p,
  c as m,
  gt as h,
  hn as g,
  ht as _,
  l as v,
  o as y,
  v as b,
  vt as x,
  yt as S
} from "/js/game/curves.js";
import {
  l as C
} from "/js/engine/filter.js";
import {
  f as w,
  h as T,
  t as E
} from "/js/game/textures.js";
import {
  n as D
} from "/js/engine/canvas-renderer.js";
import {
  a as O,
  o as k,
  s as A
} from "/js/game/release.js";
import {
  m as j
} from "/js/game/index.js";
import {
  o as M,
  s as N
} from "/js/game/indicator-shapes.js";
import {
  n as P,
  r as F,
  t as I
} from "/js/game/floor-shapes.js";
import {
  O as L,
  k as R
} from "/js/rules/rules.js";
import {
  n as z
} from "/js/effects/easing.js";
import {
  t as B
} from "/js/engine/tinted-sprite.js";
import {
  n as V,
  r as H
} from "/js/effects/blotch-dissolve.js";
import {
  t as U
} from "/js/effects/lightning.js";
import {
  zoneScale
} from "/js/effects/range.js";
// Official secondary effect (stats rework): the move's "bajar" chance when the hit deals damage.
// Sheer Force / Shield Dust skip it, as in the other moves.
function PRbajaAlPegar(ctx, caster, rival, golpe, move) {
  let b = move?.bajar;
  golpe && golpe.dano > 0 && b && rival?.isAlive && !window.__PR_PASIVAS_COMBATE?.sinEfectoExtra?.(caster, {
    moveId: move.id
  }, rival) && PRprob(b.prob, PRazar(ctx).siguiente) && PRetapa(ctx, rival, b.stat, b.etapas, b.segundos);
  return golpe
}

var W = {
    charge: r.corto,
    maxTravel: 2.2,
    radio: 10
  },
  G = {
    carga: W.charge,
    radio: W.radio,
    maxViaje: W.maxTravel,
    velocidad: 420,
    mano: 14
  },
  K = class {
    caster;
    move;
    perfil;
    id = _();
    fase = `charge`;
    t = 0;
    pos;
    vel;
    blanco = null;
    ctx;
    info;
    origen = {
      x: 0,
      z: 0
    };
    hitsAtStart;
    constructor(e, t, n, r, i) {
      this.ctx = e, this.caster = t, this.move = n, this.perfil = i, this.zone = zoneScale(t), t.faceTowardWorld(r), t.playOnce(`Shoot`);
      let a = u(t.pos, r),
        s = n.velocidad ?? i.velocidad,
        c = a < .001 ? o(t.direction) : {
          x: (r.x - t.x) / a,
          z: (r.z - t.z) / a
        };
      this.vel = {
        x: c.x * s,
        z: c.z * s
      }, this.pos = this.handPoint(), this.info = {
        owner: t,
        move: n,
        pos: this.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: i.radio * this.zone
      }, this.hitsAtStart = t.hitsTaken
    }
    update(e) {
      if (!this.caster.isAlive) return this.terminar();
      switch (this.t += e, this.fase) {
        case `charge`:
          return this.updateCharge(e);
        case `travel`:
          return this.updateTravel(e);
        case `impact`:
          return this.explotar();
        case `done`:
          return !0
      }
    }
    destroy() {
      k(this.ctx).delete(this.info)
    }
    handPoint() {
      let e = Math.hypot(this.vel.x, this.vel.z) || 1;
      return {
        x: this.caster.x + this.vel.x / e * this.perfil.mano,
        z: this.caster.z + this.vel.z / e * this.perfil.mano
      }
    }
    updateCharge(e) {
      if (j(this.caster, this.hitsAtStart, this.t - e, this.perfil.carga)) return this.emitirFase(`ahogo`), this.terminar();
      this.pos = this.handPoint();
      let t = this.perfil.carga;
      return (t <= 0 ? +(this.t >= t) : Math.min(1, Math.max(0, this.t / t))) >= 1 && (this.fase = `travel`, this.t = 0, this.origen = {
        ...this.caster.pos
      }, k(this.ctx).add(this.info), this.emitirFase(`travel`)), !1
    }
    updateTravel(r) {
      let i = this.move.giro ?? 0;
      if (i > 0) {
        let e = f(this.ctx, this.caster, this.pos);
        if (e) {
          let t = A({
            x: this.pos.x,
            y: this.pos.z
          }, {
            x: this.vel.x,
            y: this.vel.z
          }, {
            x: e.x,
            y: e.z
          }, Math.hypot(this.vel.x, this.vel.z), i, r);
          this.vel = {
            x: t.x,
            z: t.y
          }
        }
      }
      let a = T(this.origen, this.pos, {
          x: this.pos.x + this.vel.x * r,
          z: this.pos.z + this.vel.z * r
        }, w(this.move)),
        o = s(e(this.ctx), this.pos, a.pos),
        c = o.pos,
        l = this.findHit(this.pos, c);
      this.pos = l ? l.pos : c, this.info.pos = this.pos, this.info.vel = this.vel;
      let u = n(e(this.ctx), this.pos, t.cuerpo),
        d = !l && o.choco;
      return d && g(`proyectilesEnMuro`), (l || u || d || a.agotado || this.t >= this.perfil.maxViaje) && (this.blanco = l?.target ?? null, this.fase = `impact`, this.t = 0), !1
    }
    explotar() {
      k(this.ctx).delete(this.info);
      let e = this.blanco;
      return e && PRbajaAlPegar(this.ctx, this.caster, e, b(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `proyectil`
      }, this.pos), this.move), this.emitirFase(e ? `golpe` : `disipa`, e ?? void 0), this.terminar()
    }
    findHit(e, t) {
      let n = this.perfil.radio * this.zone + l.bodyRadius,
        r = null;
      for (let o of d(this.ctx, this.caster)) {
        if (i(`proyectil`, o.estado) === 0 || o.isInvulnerable) continue;
        let s = O(e, t, o.pos),
          c = {
            x: e.x + (t.x - e.x) * s,
            z: e.z + (t.z - e.z) * s
          };
        u(c, o.pos) <= n + a(o) && (!r || s < r.k) && (r = {
          target: o,
          pos: c,
          k: s
        })
      }
      return r
    }
    emitirFase(e, t) {
      S(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: this.pos
      })
    }
    terminar() {
      return this.fase = `done`, !0
    }
  },
  q = {
    core: 1180700,
    ring: 16731632,
    glow: 11681023,
    sparkle: 16766719,
    arc: 14987519,
    arcGlow: 10103807,
    smoke: 2755130,
    flash: 14257407,
    voidCore: 655890,
    shard: 1836592,
    darkFlash: 852760,
    shock: 2361400
  },
  J = 64,
  Y = {
    grow: .3,
    voidScale: .95,
    bolts: 7,
    boltsUntil: .2,
    shockRadius: 80,
    cloudScale: .85,
    cloudHold: .16
  },
  X = {
    ...W,
    impact: .45,
    dissolve: .75,
    altura: 18
  },
  Z = X.radio,
  Q = class {
    ctx;
    regla;
    caster;
    node = new C;
    glow;
    core;
    ring;
    ring2;
    arcs = new D;
    shock = new D;
    cloud = new V;
    soltarOyente;
    t = null;
    pos;
    vel;
    screen = {
      x: 0,
      y: 0
    };
    size = 1;
    trailAccumulator = 0;
    arcTimer = 0;
    impactDone = !1;
    ahogada = !1;
    hitTarget = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.pos = t.pos, this.vel = t.vel;
      let n = E();
      this.glow = B(n.glow, q.glow, `add`), this.core = B(n.disc, q.core, `normal`), this.ring = B(n.ring, q.ring, `add`), this.ring2 = B(n.ring, q.glow, `add`), this.ring.alpha = 0, this.ring2.alpha = 0, this.node.addChild(this.cloud.mesh, this.glow, this.core, this.ring2, this.ring, this.arcs), this.ctx.fx.world.addChild(this.node), this.syncScreen(), this.soltarOyente = x(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `ahogo` ? (this.ahogada = !0, this.fizzle()) : (e.nombre === `golpe` || e.nombre === `disipa`) && (this.t = 0, this.hitTarget = e.a ?? null, e.en && (this.pos = e.en)))
      })
    }
    update(e) {
      if (!this.caster.isAlive || this.ahogada) return !0;
      let t = this.regla;
      return this.t === null ? (this.pos = t.pos, this.vel = t.vel, this.syncScreen(), t.fase === `charge` ? this.drawCharge(t.t, e) : (this.drawBall(1, t.t + X.charge, e), this.emitTrail(e)), !1) : (this.t += e, this.updateImpact(this.t))
    }
    destroy() {
      this.soltarOyente(), this.node.destroy({
        children: !0
      }), this.cloud.destroy(), this.shock.destroy()
    }
    syncScreen() {
      let e = F(this.pos, this.ctx.fx.camX, X.altura);
      this.screen = {
        x: e.x,
        y: e.y
      }, this.size = e.scale, this.node.position.set(e.x, e.y)
    }
    drawCharge(e, t) {
      let n = v(e, 0, X.charge);
      this.drawBall(p(n) * .85, e, t), this.trailAccumulator += t * 90;
      let r = E();
      for (; this.trailAccumulator >= 1;) {
        --this.trailAccumulator;
        let e = Math.random() * Math.PI * 2,
          t = (26 + Math.random() * 18) * this.size * this.regla.zone,
          n = .22 + Math.random() * .1;
        this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: this.screen.x + Math.cos(e) * t,
          y: this.screen.y + Math.sin(e) * t,
          vx: -Math.cos(e) * t / n,
          vy: -Math.sin(e) * t / n,
          life: n,
          scaleFrom: .16 * this.size,
          scaleTo: .04 * this.size,
          alphaFrom: .9,
          alphaTo: .2,
          tint: Math.random() < .5 ? q.ring : q.sparkle,
          blend: `add`
        })
      }
    }
    fizzle() {
      let e = E(),
        t = this.size;
      this.ctx.fx.smoke.burst(6, () => ({
        texture: e.puff,
        x: this.screen.x + (Math.random() - .5) * 16 * t,
        y: this.screen.y + (Math.random() - .5) * 16 * t,
        vx: (Math.random() - .5) * 40 * t,
        vy: -(10 + Math.random() * 20) * t,
        drag: 1.5,
        life: .35 + Math.random() * .15,
        scaleFrom: .18 * t,
        scaleTo: .45 * t,
        alphaFrom: .5,
        alphaTo: 0,
        tint: q.smoke,
        rotation: Math.random() * 6.28
      })), this.ctx.fx.particles.burst(10, () => {
        let n = Math.random() * Math.PI * 2,
          r = (40 + Math.random() * 60) * t;
        return {
          texture: e.spark,
          x: this.screen.x,
          y: this.screen.y,
          vx: Math.cos(n) * r,
          vy: Math.sin(n) * r,
          drag: 2,
          life: .3,
          scaleFrom: .12 * t,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? q.sparkle : q.ring,
          blend: `add`
        }
      })
    }
    emitTrail(e) {
      let t = E(),
        size = this.size * this.regla.zone;
      this.trailAccumulator += e * 110;
      let n = Math.atan2(-this.vel.z, -this.vel.x);
      for (; this.trailAccumulator >= 1;) {
        --this.trailAccumulator;
        let e = (Math.random() - .5) * 10 * size,
          r = this.screen.x + Math.cos(n) * 6 * size + e,
          i = this.screen.y - Math.sin(n) * 3 * size + e;
        Math.random() < .65 ? this.ctx.fx.smoke.spawn({
          texture: t.puff,
          x: r,
          y: i,
          vx: Math.cos(n) * 30,
          vy: -12,
          drag: 1.5,
          life: .45 + Math.random() * .2,
          scaleFrom: .22 * size,
          scaleTo: .6 * size,
          alphaFrom: .55,
          alphaTo: 0,
          tint: q.smoke,
          rotation: Math.random() * 6.28,
          rotationSpeed: 1.5
        }) : this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: r,
          y: i,
          vx: (Math.random() - .5) * 60,
          vy: (Math.random() - .5) * 60 - 20,
          drag: 2,
          life: .3 + Math.random() * .2,
          scaleFrom: .14 * this.size,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? q.sparkle : q.ring,
          blend: `add`,
          rotationSpeed: 4
        })
      }
    }
    drawBall(e, t, n) {
      let r = this.size * this.regla.zone * e,
        i = 1 + .06 * Math.sin(t * 22);
      this.glow.scale.set(.5 * r * (1 + .1 * z(t, 3))), this.glow.alpha = .4, this.core.scale.set(.3 * r * i), this.drawArcs(.3 * r * i, n)
    }
    drawArcs(e, t) {
      if (this.arcTimer -= t, this.arcTimer > 0) return;
      this.arcTimer = .03 + Math.random() * .025;
      let n = this.arcs;
      if (n.clear(), Math.random() < .12) return;
      let r = e * 64,
        i = (e, t = 1.05) => ({
          x: Math.cos(e) * r * t,
          y: Math.sin(e) * r * t * .92
        }),
        a = {
          core: q.arc,
          glow: q.arcGlow,
          coreWidth: 1.8 * this.size,
          glowWidth: 8 * this.size,
          alpha: 1
        },
        o = 2 + Math.floor(Math.random() * 3);
      for (let e = 0; e < o; e++) {
        let e = Math.random() * Math.PI * 2,
          t = e + (.6 + Math.random() * 1.2) * (Math.random() < .5 ? -1 : 1);
        U(n, i(e), i(t, 1 + Math.random() * .25), {
          displace: r * .3,
          depth: 3,
          branchChance: .2,
          branchScale: .5,
          style: a
        })
      }
      let s = 1 + Math.floor(Math.random() * 3);
      for (let e = 0; e < s; e++) {
        let e = Math.random() * Math.PI * 2,
          t = e + Math.PI + (Math.random() - .5) * 1.2;
        U(n, i(e, .85 + Math.random() * .15), i(t, .85 + Math.random() * .15), {
          displace: r * .28,
          depth: 3,
          branchChance: .3,
          branchScale: .4,
          style: a
        })
      }
      let c = Math.random() < .7 ? 1 + Math.floor(Math.random() * 2) : 0,
        l = E();
      for (let e = 0; e < c; e++) {
        let e = Math.random() * Math.PI * 2,
          t = i(e + (Math.random() - .5) * .6, 1.7 + Math.random() * .8);
        U(n, i(e), t, {
          displace: r * .35,
          depth: 3,
          branchChance: .35,
          branchScale: .5,
          style: {
            ...a,
            alpha: .8
          }
        }), this.ctx.fx.particles.spawn({
          texture: l.spark,
          x: this.screen.x + t.x,
          y: this.screen.y + t.y,
          vx: t.x * 2,
          vy: t.y * 2 - 20,
          drag: 3,
          life: .18 + Math.random() * .1,
          scaleFrom: .2 * this.size,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: q.arc,
          blend: `add`,
          rotation: Math.random() * Math.PI
        })
      }
    }
    updateImpact(e) {
      this.syncScreen(), this.impactDone || (this.impactDone = !0, this.explode());
      let t = v(e, 0, X.impact),
        n = this.hitTarget ? 1 : .55,
        r = this.size * this.regla.zone * n,
        i = 1 - (1 - Math.min(1, t / Y.grow)) ** 4,
        a = t <= Y.grow ? 0 : (t - Y.grow) / (1 - Y.grow),
        o = m(.3, Y.voidScale, i) * (1 - y(a));
      this.core.scale.set(Math.max(.01, o) * r), this.core.visible = t < 1;
      let s = J * r * Y.voidScale * Y.cloudScale * m(.45, 1, i);
      if (this.cloud.draw(s, e, H(e, Y.cloudHold, X.impact + X.dissolve - Y.cloudHold)), this.glow.scale.set(m(.6, 1.6, i) * r), this.glow.alpha = .9 * (1 - t), this.ring.scale.set(m(.5, 2.6, y(t)) * r), this.ring.alpha = .9 * (1 - t), this.ring2.scale.set(m(.4, 1.6, i) * r), this.ring2.alpha = .6 * (1 - t), this.arcs.clear(), t < Y.boltsUntil) {
        let e = J * r * Y.voidScale * i,
          n = {
            core: q.arc,
            glow: q.arcGlow,
            coreWidth: 2.4 * r,
            glowWidth: 9 * r,
            alpha: 1 - t / Y.boltsUntil
          };
        for (let t = 0; t < Y.bolts; t++) {
          let r = t / Y.bolts * Math.PI * 2 + Math.random() * .6,
            i = e * (.9 + Math.random() * .8);
          U(this.arcs, {
            x: 0,
            y: 0
          }, {
            x: Math.cos(r) * i,
            y: Math.sin(r) * i * .7
          }, {
            displace: i * .25,
            depth: 3,
            branchChance: .3,
            branchScale: .5,
            style: n
          })
        }
      }
      let c = this.shock;
      if (c.clear(), this.hitTarget) {
        let e = Y.shockRadius * this.regla.zone * n * y(t);
        I(c, this.pos, e, this.ctx.fx.camX, q.shock, .35 * (1 - t)), P(c, this.pos, e, this.ctx.fx.camX, {
          width: 3,
          color: q.glow,
          alpha: .8 * (1 - t)
        }), P(c, this.pos, e * .6, this.ctx.fx.camX, {
          width: 2,
          color: q.shard,
          alpha: .7 * (1 - t)
        })
      }
      return e >= X.impact + X.dissolve
    }
    explode() {
      let e = E(),
        t = this.size,
        n = this.hitTarget;
      n && (this.ctx.fx.shake(9, .32), this.ctx.fx.flash(q.darkFlash, .4, .2), this.ctx.fx.floor.addChild(this.shock));
      let r = n ? 1 : .4;
      this.ctx.fx.particles.burst(Math.round(26 * r), () => {
        let n = Math.random() * Math.PI * 2,
          r = (260 + Math.random() * 320) * t;
        return {
          texture: e.streak,
          x: this.screen.x,
          y: this.screen.y,
          depthScale: this.size,
          vx: Math.cos(n) * r,
          vy: Math.sin(n) * r * .75,
          drag: 4,
          life: .3 + Math.random() * .25,
          scaleFrom: .7 * t,
          scaleTo: .15 * t,
          alphaFrom: 1,
          alphaTo: 0,
          tint: q.shard,
          faceVelocity: !0,
          stretch: 2.4
        }
      }), this.ctx.fx.particles.burst(Math.round(12 * r), () => {
        let n = Math.random() * Math.PI * 2,
          r = (160 + Math.random() * 220) * t;
        return {
          texture: e.streak,
          x: this.screen.x,
          y: this.screen.y,
          depthScale: this.size,
          vx: Math.cos(n) * r,
          vy: Math.sin(n) * r * .75,
          drag: 3.5,
          life: .3 + Math.random() * .2,
          scaleFrom: .4 * t,
          scaleTo: .1 * t,
          alphaFrom: .9,
          alphaTo: 0,
          tint: q.arcGlow,
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6
        }
      }), this.ctx.fx.particles.burst(Math.round(18 * r), () => {
        let n = Math.random() * Math.PI * 2,
          r = (60 + Math.random() * 140) * t;
        return {
          texture: e.spark,
          x: this.screen.x,
          y: this.screen.y,
          depthScale: this.size,
          vx: Math.cos(n) * r,
          vy: Math.sin(n) * r - 40 * t,
          gravity: 160 * t,
          drag: 1.2,
          life: .5 + Math.random() * .3,
          scaleFrom: .22 * t,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: q.sparkle,
          blend: `add`,
          rotationSpeed: 6
        }
      }), this.ctx.fx.smoke.burst(Math.round(7 * r), () => {
        let n = Math.random() * Math.PI * 2,
          r = (40 + Math.random() * 110) * t;
        return {
          texture: e.puff,
          x: this.screen.x,
          y: this.screen.y,
          depthScale: this.size,
          vx: Math.cos(n) * r,
          vy: Math.sin(n) * r * .8 - 30 * t,
          drag: 2.5,
          life: .8 + Math.random() * .5,
          scaleFrom: .4 * t,
          scaleTo: 1.3 * t,
          alphaFrom: .85,
          alphaTo: 0,
          tint: Math.random() < .5 ? q.smoke : q.voidCore,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2
        }
      })
    }
  };

function $(e, t, n, r, i) {
  let a = new K(e, t, n, R(e, t, n, r), G);
  return i?.(a), h(e).add(a), !0
}
var ee = {
  ...c,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= w(e) * .9,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new Q(e, t))),
  indicator: {
    draw(e, t) {
      e.arrow(t.caster.pos, L(t, t.facing), w(t.move), M(Z * zoneScale(t.caster)))
    },
    wouldHit(e) {
      return N(e, `proyectil`, e.caster.pos, L(e, e.toCursor), w(e.move), () => Z * zoneScale(e.caster) + l.bodyRadius)
    }
  }
};
export {
  ee as
  default
};
