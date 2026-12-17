import { azarConSemilla as a } from "/js/arenas/common/pixels.js";
import { Pi as e, prShockWave as t } from "/js/rules/regions.js";
import { ja as n, uo as r, Xi as i } from "/js/rules/regions.js";

import { gt as o, t as s } from "/js/game/curves.js";
import { t as c } from "/js/game/textures.js";
import { n as l } from "/js/engine/canvas-renderer.js";
import { Q as u, v as d } from "/js/game/curves.js";
import { n as f, t as p } from "/js/effects/range.js";
import { a as m } from "/js/game/stream.js";
import { r as h } from "/js/game/release.js";
import { t as g } from "/js/game/visual-random.js";
import { a as _ } from "/js/game/lightning-path.js";
import { n as v } from "/js/game/paralysis.js";
import { n as y } from "/js/game/electric-arcs.js";
import { a as b, r as x, t as S } from "/js/effects/aerial-ace-shared.js";
import { t as C } from "/js/rules/rule-visual.js";
import { t as w } from "/js/rules/phase-rule.js";
import { a as T, c as E, i as D, n as O, o as k, r as A } from "/js/effects/electric-kit.js";
var j = {
    carga: e.corto,
    giroMax: 8,
    cono: S.cono,
    viaje: .09,
    espera: S.espera,
    empuje: 14,
    aturdimiento: .2,
    recupera: .16,
    recuperaFallo: .26
  },
  M = e => p(e) || 125;

function N(e, t, n, r) {
  let i = u(e, t).map(e => ({
    id: e,
    pos: e.pos,
    estado: e.estado
  }));
  return x(t.pos, n, i, r)?.id ?? null
}
var P = class extends w {
    fase = `carga`;
    dir;
    alcance;
    blanco = null;
    pego = null;
    tf = 0;
    lastAim;
    constructor(e, t, n, r) {
      super(e, t, n), this.alcance = M(n), this.dir = f(t.pos, r, i(t.direction)), this.lastAim = r, t.lockControl(!0), t.faceTowardWorld(r), !t.playHold(`Shock`, .2) && !t.playHold(`Charge`, .3) && t.playHold(`Shoot`, .2)
    }
    update(e) {
      switch (this.t += e, this.tf += e, this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? this.ahogar() : (this.apuntar(e), this.t >= j.carga && this.soltar(), !1);
        case `viaje`:
          return this.tf >= j.viaje && this.llegar(), !1;
        case `espera`:
          return this.esperar(), !1;
        case `recupera`:
          return this.tf >= (this.pego ? j.recupera : j.recuperaFallo) && (this.fase = `fin`, this.liberar()), this.fase === `fin`;
        case `fin`:
          return !0
      }
    }
    alSoltar() {
      h(this.caster)
    }
    ahogar() {
      return this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0
    }
    apuntar(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = m(this.dir, f(this.caster.pos, t, this.dir), j.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    soltar() {
      this.blanco = N(this.ctx, this.caster, this.dir, this.alcance), this.caster.playHold(`Shock`, .7) || this.caster.playHold(`Shoot`, .7), this.blanco ? (this.emitirFase(`sale`, {
        a: this.blanco
      }), this.fase = `viaje`, this.tf = 0) : (this.emitirFase(`sale`), this.emitirFase(`abre`, {
        en: {
          x: this.caster.x + this.dir.x * this.alcance,
          z: this.caster.z + this.dir.z * this.alcance
        }
      }), this.recuperar(!1))
    }
    llegar() {
      let e = this.blanco;
      if (!this.caster.isAlive || !e?.isAlive) return this.recuperar(!1);
      if (b(e.estado, e.isInvulnerable)) return this.pegar(e);
      this.fase = `espera`, this.tf = 0
    }
    esperar() {
      let e = this.blanco;
      if (!this.caster.isAlive || !e?.isAlive) return this.recuperar(!1);
      if (b(e.estado, e.isInvulnerable)) return this.pegar(e);
      this.tf >= j.espera && (this.emitirFase(`suelta`, {
        a: e,
        en: e.pos
      }), this.recuperar(!1))
    }
    pegar(e) {
      let t = d(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `haz`,
        knockback: j.empuje,
        stun: j.aturdimiento
      }, this.caster.pos);
      this.emitirFase(`golpe`, {
        a: e,
        en: e.pos,
        dano: t?.dano ?? 0
      }), this.recuperar(t !== null && !t.bloqueado)
    }
    recuperar(e) {
      this.pego = e, this.fase = `recupera`, this.tf = 0, this.caster.releaseHold()
    }
  },
  F = 16,
  I = 4,
  L = {
    piso: 7,
    cuerpo: 6
  },
  R = {
    radio: 22,
    dura: 1.6
  },
  z = .05,
  B = class extends C {
    pool;
    rng = a(Math.floor(Math.random() * 1e6));
    camino = [];
    caparazon = [];
    cuerpoPropio = [];
    parpadeo = 0;
    base = 0;
    finEn = -1;
    abiertoEn = -1;
    abanico = [];
    constructor(e, t) {
      super(e, t), this.pool = this.pieza(new y(t.caster.container.parent ?? e.fx.world, F)), this.caster.flashTint(O.flash, j.carga + .05)
    }
    alFase(e) {
      e.nombre === `sale` ? this.rehacer() : e.nombre === `golpe` && e.a && (e.dano ?? 0) > 0 ? this.alPegar(e.a) : e.nombre === `abre` && e.en ? this.abrir(e.en) : e.nombre === `suelta` && e.a ? this.soltarse(e.a) : e.nombre === `ahogo` && this.chisporrotear(this.caster, 6)
    }
    dibujar(e) {
      let t = this.regla;
      if (this.parpadeo += e, this.parpadeo >= z && (this.parpadeo = 0, this.base += 3, this.rehacer()), this.pool.begin(this.base), this.pool.setZ(this.caster.container.zIndex + .002), t.fase === `carga` && this.caster.isAlive && D(this.pool, this.cuerpoPropio, L.cuerpo * this.caster.depthScale, .4 + .6 * s(t.t / j.carga)), (t.fase === `viaje` || t.fase === `espera`) && t.blanco) {
        let e = t.fase === `viaje` ? s(t.tf / j.viaje) : 1;
        this.dibujarCamino(e), t.fase === `espera` && D(this.pool, this.caparazon, L.cuerpo * t.blanco.depthScale, .55, 1)
      }
      if (this.abiertoEn >= 0) {
        let e = (this.time - this.abiertoEn) / .22;
        e < 1 && D(this.pool, this.abanico, L.piso * this.caster.depthScale * (1 - e * .5), 1 - e, Math.min(1, e * 3))
      }
      t.fase === `fin` && this.finEn < 0 && (this.finEn = this.time);
      let n = this.abiertoEn < 0 || this.time - this.abiertoEn > .22;
      return this.finEn >= 0 && n
    }
    rehacer() {
      let e = this.regla,
        t = this.caster;
      t.isRetired || (this.cuerpoPropio = E(this.rng, v(t), 2, 1.15));
      let r = e.blanco;
      if (!r || r.isRetired) return;
      this.caparazon = E(this.rng, A(r), 3, 1.2);
      let i = [],
        a = this.ctx.fx.camX,
        o = r.pos.x - t.pos.x,
        s = r.pos.z - t.pos.z,
        c = Math.hypot(o, s) || 1,
        l = -s / c,
        u = o / c;
      for (let e = 0; e <= I; e++) {
        let r = e / I,
          c = e === 0 || e === I ? 0 : (this.rng() - .5) * 16,
          d = n(t.pos.x + o * r + l * c, t.pos.z + s * r + u * c, a);
        i.push({
          x: d.sx,
          y: d.sy
        })
      }
      let d = A(r);
      i.push({
        x: d.x + (this.rng() - .5) * d.hw * .6,
        y: d.y - d.hh * .3
      }), this.camino = [];
      for (let e = 0; e + 1 < i.length; e++) {
        let t = i[e],
          n = i[e + 1];
        t && n && this.camino.push({
          a: t,
          b: n
        })
      }
    }
    dibujarCamino(e) {
      let t = this.camino.length;
      if (t === 0) return;
      let n = this.caster.depthScale,
        r = e * t;
      for (let e = 0; e < t; e++) {
        let t = s(r - e);
        if (t <= 0) break;
        let i = this.camino[e];
        i && D(this.pool, [i], L.piso * n, .95, t)
      }
    }
    alPegar(e) {
      let t = A(e),
        n = e.depthScale;
      k(this.ctx, t.x, t.y, t.hw, n, 18, 1.1);
      let r = c();
      this.ctx.fx.particles.spawn({
        texture: r.glow,
        x: t.x,
        y: t.y,
        life: .08,
        scaleFrom: .32 * n,
        scaleTo: .14 * n,
        alphaFrom: .8,
        alphaTo: 0,
        tint: O.flash,
        blend: `add`,
        depthScale: n
      }), e.flashTint(O.flash, .14), this.ctx.fx.shake(2.6, .08), this.ctx.fx.add(new V(this.ctx, e.pos))
    }
    abrir(e) {
      this.abiertoEn = this.time;
      let t = this.caster.pos,
        r = this.ctx.fx.camX,
        i = Math.atan2(e.z - t.z, e.x - t.x),
        a = Math.hypot(e.x - t.x, e.z - t.z) * .55;
      this.abanico = [-1, 0, 1].map(e => {
        let o = i + e * j.cono * .6,
          s = n(t.x + Math.cos(o) * 14, t.z + Math.sin(o) * 14, r),
          c = n(t.x + Math.cos(o) * a, t.z + Math.sin(o) * a, r);
        return {
          a: {
            x: s.sx,
            y: s.sy
          },
          b: {
            x: c.sx,
            y: c.sy
          }
        }
      });
      let o = n(t.x + Math.cos(i) * a, t.z + Math.sin(i) * a, r);
      k(this.ctx, o.sx, o.sy, 10 * o.scale, o.scale, 6, .6)
    }
    soltarse(e) {
      let t = e.feetScreenPoint;
      k(this.ctx, t.x, t.y, 12 * e.depthScale, e.depthScale, 8, .7)
    }
    chisporrotear(e, t) {
      if (e.isRetired) return;
      let n = e.spriteScreenCenter;
      k(this.ctx, n.x + g(-4, 4), n.y, 10 * e.depthScale, e.depthScale, t, .5)
    }
  },
  V = class {
    ctx;
    g = new l;
    trazas;
    centro;
    t = 0;
    constructor(e, t) {
      this.ctx = e, this.centro = {
        x: t.x,
        z: t.z
      }, this.trazas = _(a(Math.floor(Math.random() * 1e6)), R.radio), e.fx.floor.addChild(this.g)
    }
    update(e) {
      this.t += e;
      let t = this.t / R.dura;
      this.g.clear();
      let n = R.radio * s(this.t / .08),
        r = 1 - s(this.t / .35);
      return T(this.g, this.trazas, this.centro, this.ctx.fx.camX, n, r, 1 - s((t - .6) / .4)), t >= 1
    }
    destroy() {
      this.g.destroy()
    }
  };

function H(e, t, n, r, i) {
  let a = new P(e, t, n, r);
  return i?.(a), o(e).add(a), !0
}
var U = {
  ...t,
  cast: (e, t, n, r) => H(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= M(e) * .9
  },
  cast: (e, t, n, r) => H(e, t, n, r, t => e.fx.add(new B(e, t))),
  indicator: {
    draw(e, {
      ctx: t,
      caster: n,
      move: i,
      toCursor: a
    }) {
      let o = M(i);
      e.ring(n.pos, a, o, {
        gap: 0,
        fill: .16,
        sector: j.cono
      });
      let s = N(t, n, a, o);
      s && e.target(s.pos, a, r.bodyRadius * 1.3, {
        gap: 0,
        fill: .26
      })
    },
    wouldHit(e) {
      let t = N(e.ctx, e.caster, e.toCursor, M(e.move));
      return t !== null && t.estado === `suelo`
    }
  }
};
export {
  U as
  default
};