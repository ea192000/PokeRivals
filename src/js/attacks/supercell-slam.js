import { azarConSemilla as h } from "/js/arenas/common/pixels.js";
import {
  $a as e,
  Ua as t,
  Ui as n,
  Xi as r,
  eo as i,
  er as a,
  ja as o,
  uo as s,
  zi as c
} from "/js/rules/regions.js";
import {
  $ as l,
  D as u,
  gt as d,
  ht as f,
  l as p,
  o as m,
  t as g,
  v as _,
  vt as v,
  xn as y,
  yt as b
} from "/js/game/curves.js";
import {
  s as x
} from "/js/engine/filter.js";
import {
  f as S,
  p as C,
  t as w
} from "/js/game/textures.js";
import {
  n as T
} from "/js/engine/canvas-renderer.js";
import {
  r as E,
  t as D
} from "/js/game/release.js";
import {
  r as O
} from "/js/game/indicator-shapes.js";
import {
  n as k,
  t as ee
} from "/js/game/floor-shapes.js";
import {
  Ct as A,
  Et as j,
  Ot as M,
  S as N,
  Tt as P,
  xt as F
} from "/js/rules/rules.js";
import {
  t as I
} from "/js/game/battle-events.js";
import {
  a as L
} from "/js/game/lightning-path.js";
import {
  n as R
} from "/js/game/thunder-shaders.js";
import {
  n as z
} from "/js/game/electric-arcs.js";
import {
  a as B,
  c as V,
  i as H,
  n as U,
  o as W,
  r as G,
  s as K
} from "/js/effects/electric-kit.js";
import {
  zoneScale
} from "/js/effects/range.js";
var q = 16769354;

function J(e, n, r, i, a, o) {
  let s = i.find(e => c(r, e) <= o) ?? r,
    l = c(n, s),
    u = l > a ? {
      x: n.x + (s.x - n.x) * a / l,
      z: n.z + (s.z - n.z) * a / l
    } : s;
  return t(e, u)
}

function Y(e, t, n, r, a, o) {
  let c = J(e, t, n, r, a, s.aimAssistRadius),
    l = j(t, c, a, o);
  return i(e, l, s.bodyRadius)
}
var X = class {
    caster;
    move;
    destino;
    id = f();
    fase = `carga`;
    t = 0;
    tiempo = 0;
    origen;
    cayoSobreAlguien = !1;
    cancelada = !1;
    terminada = !1;
    ctx;
    hitsAtStart;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.zone = zoneScale(t), this.destino = r, this.origen = t.pos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.tipos.includes(`electric`) && t.play(`Shock`, !0) || t.play(`Charge`, !0)
    }
    update(e) {
      switch (this.released || this.caster.setArmored(this.caster.isAlive && y(this.move.id, this.fase)), this.t += e, this.tiempo += e, this.fase) {
        case `carga`:
          return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.cancelada = !0, this.release(), this.terminar()) : (p(this.t, 0, F.carga) >= 1 && this.saltar(), !1);
        case `salto`:
          return this.caster.isAlive ? this.updateSalto() >= 1 && (this.aterrizar(), this.terminar()) : (this.fase = `fin`, this.release(), this.terminar());
        default:
          return !1
      }
    }
    destroy() {
      this.fase === `salto` && D(this.caster), this.release()
    }
    terminar() {
      return this.terminada = !0, !0
    }
    saltar() {
      this.fase = `salto`, this.t = 0, this.origen = this.caster.pos, this.caster.estado = `aire`, this.caster.playOnce(`Attack`, `Shoot`), this.emitirFase(`salto`)
    }
    updateSalto() {
      let e = g(this.t / F.salto),
        t = M(this.origen, this.destino, e);
      return this.caster.x = t.pos.x, this.caster.z = t.pos.z, this.caster.altura = t.altura, e
    }
    aterrizar() {
      this.fase = `aplasta`, this.caster.isAlive && (this.caster.x = this.destino.x, this.caster.z = this.destino.z), D(this.caster);
      for (let e of l(this.ctx, this.caster)) e.isInvulnerable || n(`melee`, e.estado) === 0 || A(this.destino, e.pos, e.estado, this.zone) && (this.cayoSobreAlguien = !0, _(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `melee`,
        knockback: F.empuje,
        stun: F.aturdimiento
      }, this.destino));
      this.emitirFase(`aterriza`), this.cayoSobreAlguien || this.estrellar(), this.release()
    }
    estrellar() {
      let e = this.caster;
      if (!e.isAlive) return;
      let t = e.takeStatusDamage(P(e.maxHp), q);
      e.immobilize(F.estrellon.aturdimiento), this.emitirFase(`estrello`, t)
    }
    emitirFase(e, t) {
      b(this.ctx, {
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
      this.released || (this.released = !0, E(this.caster, !0))
    }
  },
  Z = {
    shellArcs: 7,
    flicker: .05,
    halfShell: 4,
    halfGround: 5.6,
    floorArcs: 9,
    arcs: .5,
    crawl: .14,
    dome: .2,
    ringOpen: .12,
    ringLive: .42,
    cool: .4,
    hold: 1.1,
    fade: .9,
    dust: 16
  },
  Q = class {
    ctx;
    regla;
    floorG = new T;
    bolts;
    groundBolts;
    halo;
    dome;
    scorch;
    host;
    rng = h(Math.floor(Math.random() * 1e9));
    trazas;
    soltarOyente;
    time = 0;
    flickerAt = -1;
    shell = [];
    ground = [];
    landedAt = -1;
    aterrizajeAhora = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.radio = F.radio * t.zone, this.host = t.caster.container.parent ?? e.fx.world, this.trazas = L(h(Math.floor(Math.random() * 1e9)), this.radio), this.scorch = new R(Math.random() * 50);
      let n = w();
      this.halo = new x(n.glow), this.dome = new x(n.glow);
      for (let e of [this.halo, this.dome]) e.anchor.set(.5), e.blendMode = `add`, e.visible = !1;
      this.halo.tint = U.glow, this.dome.tint = U.yellow, this.dome.anchor.set(.5, .62), e.fx.floor.addChild(this.scorch.mesh, this.floorG), this.host.addChild(this.halo), this.bolts = new z(this.host, 8), e.fx.world.addChild(this.dome), this.groundBolts = new z(e.fx.world, Z.floorArcs + 1), this.soltarOyente = v(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `salto` ? this.saltar() : e.nombre === `aterriza` ? this.aterrizar() : e.nombre === `estrello` && this.estrellar(e.dano ?? 0))
      })
    }
    get caster() {
      return this.regla.caster
    }
    update(e) {
      let t = this.regla;
      if (t.cancelada) return !0;
      this.time += e, this.aterrizajeAhora &&= (this.landedAt = this.time, !1), this.floorG.clear();
      let n = Math.floor(this.time / Z.flicker) * 5;
      if (this.bolts.begin(n), this.groundBolts.begin(n), this.landedAt >= 0) return this.drawLanding(e);
      switch (t.fase) {
        case `carga`:
          this.updateCarga(e);
          break;
        case `salto`:
          this.caster.isAlive && this.updateSalto(e);
          break;
        case `fin`:
          this.halo.visible = !1
      }
      return t.fase === `fin`
    }
    destroy() {
      this.soltarOyente(), this.floorG.destroy(), this.bolts.destroy(), this.groundBolts.destroy(), this.halo.destroy(), this.dome.destroy(), this.scorch.destroy()
    }
    saltar() {
      this.ctx.fx.flash(U.flash, .06, .08)
    }
    aterrizar() {
      let e = this.regla;
      this.aterrizajeAhora = !0;
      let t = this.ctx.fx.camX;
      this.halo.visible = !1, this.ground = K(this.rng, e.destino, 6, this.radio, Z.floorArcs, t);
      let n = o(e.destino.x, e.destino.z, t);
      W(this.ctx, n.sx, n.sy - 6 * n.scale, this.radio * n.scale * .6, n.scale, 70, 1.5), this.emitDust(n.sx, n.sy, n.scale), this.ctx.fx.shake(e.cayoSobreAlguien ? 15 : 11, .4), this.ctx.fx.flash(U.flash, .4, .16)
    }
    estrellar(e) {
      let t = this.caster;
      e > 0 && this.ctx.fx.floatingText(t.bodyScreenPoint, `${e}`, U.ring, t.depthScale * .85), t.flashTint(16777215, .25), this.ctx.fx.floatingText(u(t), I().seEstrello, U.ring, t.depthScale * .9)
    }
    updateCarga(e) {
      let t = p(this.regla.t, 0, F.carga);
      this.drawShell(m(t)), this.drawMark(.4 * t), this.crackle(e, 50)
    }
    updateSalto(e) {
      let t = g(this.regla.t / F.salto);
      this.caster.reproject(), this.drawShell(1), this.drawMark(.4 + .6 * t), this.crackle(e, 70)
    }
    drawShell(e) {
      if (!this.caster.isAlive || e <= .01) {
        this.halo.visible = !1;
        return
      }
      let t = G(this.caster),
        n = this.caster.depthScale;
      this.time >= this.flickerAt && (this.flickerAt = this.time + Z.flicker, this.shell = V(this.rng, t, Z.shellArcs, 1.1 + .3 * e)), H(this.bolts, this.shell, Z.halfShell * n, e), this.bolts.setZ(-this.caster.z + .003), this.halo.visible = !0, this.halo.position.set(t.x, t.y), this.halo.scale.set(t.hw * 3.4 / 64, t.hh * 3 / 64), this.halo.alpha = (.5 + .15 * Math.sin(this.time * 40)) * e, this.halo.zIndex = -this.caster.z - .001
    }
    drawMark(e) {
      let t = this.ctx.fx.camX,
        n = .4 + .35 * Math.abs(Math.sin(this.time * 20));
      ee(this.floorG, this.regla.destino, this.radio, t, U.glow, .06 + .16 * e), k(this.floorG, this.regla.destino, this.radio, t, {
        width: 2,
        color: U.ring,
        alpha: n * Math.min(1, .4 + e)
      })
    }
    drawLanding(e) {
      let t = Z,
        n = this.time - this.landedAt,
        r = this.ctx.fx.camX,
        i = this.regla.destino,
        a = o(i.x, i.z, r),
        s = Math.exp(-n / t.cool),
        c = n <= t.hold ? 0 : g((n - t.hold) / t.fade),
        l = g(1 - n / .12);
      if (this.scorch.draw({
          center: i,
          radio: this.radio,
          camX: r,
          heat: s,
          ring: g(1 - n / t.ringLive),
          ringR: this.radio * m(n / t.ringOpen),
          flash: l,
          fade: c,
          alpha: .75
        }), B(this.floorG, this.trazas, i, r, this.radio * g(n / t.crawl), s, Math.min(1, s * 1.6) * (1 - c)), n < t.arcs) {
        n > t.crawl && this.rng() < e * 25 && (this.ground = K(this.rng, i, 6, this.radio, t.floorArcs, r));
        let o = g(n / t.crawl),
          s = n < t.crawl ? 1 : 1 - (n - t.crawl) / (t.arcs - t.crawl);
        H(this.groundBolts, this.ground, t.halfGround * a.scale, s, o)
      }
      let u = g(1 - n / t.dome);
      if (this.dome.visible = u > .02, this.dome.visible) {
        let e = this.radio * 2 * 1.5 * a.scale * (.6 + .4 * m(n / .08));
        this.dome.position.set(a.sx, a.sy), this.dome.scale.set(e / 128, e * .7 / 128), this.dome.alpha = .95 * u
      }
      return c >= 1
    }
    crackle(e, t) {
      if (!this.caster.isAlive || this.rng() > e * t * .3) return;
      let n = G(this.caster);
      W(this.ctx, n.x, n.y, n.hw * 1.6, this.caster.depthScale, 3, .7)
    }
    emitDust(e, t, n) {
      let r = w(),
        i = Z.dust;
      for (let a = 0; a < i; a++) {
        let o = a / i * Math.PI * 2,
          s = this.radio * .4 * n;
        this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: e + Math.cos(o) * s,
          y: t + Math.sin(o) * s * .45,
          vx: Math.cos(o) * 130 * n,
          vy: Math.sin(o) * 50 * n - 20 * n,
          drag: 3,
          life: .6 + Math.random() * .3,
          scaleFrom: .2 * n,
          scaleTo: .6 * n,
          alphaFrom: .5,
          alphaTo: 0,
          tint: 9075302,
          rotation: Math.random() * 6.28,
          depthScale: n
        })
      }
    }
  };

function $(t, n, i, a, o) {
  let s = C(n.pos, a, r(n.direction)),
    c = new X(t, n, i, Y(e(t), n.pos, a, N(t, n), S(i), s));
  return o?.(c), d(t).add(c), !0
}
var te = {
  ...a,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= S(e)
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new Q(e, t))),
  indicator: {
    draw(t, {
      ctx: n,
      caster: r,
      move: i,
      cursor: a,
      toCursor: o
    }) {
      let s = S(i);
      t.rangeCircle(r.pos, s), t.target(Y(e(n), r.pos, a, N(n, r), s, o), o, F.radio * zoneScale(r), {
        gap: 0,
        fill: .22
      }), t.feetRing(r, o)
    },
    wouldHit: t => O(t, `melee`, Y(e(t.ctx), t.caster.pos, t.cursor, N(t.ctx, t.caster), S(t.move), t.toCursor), F.radio * zoneScale(t.caster))
  }
};
export {
  te as
  default
};
