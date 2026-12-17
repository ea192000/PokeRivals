import { azarConSemilla as a } from "/js/arenas/common/pixels.js";
import {
  E as e,
  Pi as t
} from "/js/rules/regions.js";
import {
  a as n,
  gt as r,
  o as i,
  t as o,
  y as s
} from "/js/game/curves.js";
import {
  l as c
} from "/js/engine/filter.js";
import {
  f as l,
  t as u
} from "/js/game/textures.js";
import {
  n as d
} from "/js/engine/canvas-renderer.js";
import {
  k as f
} from "/js/rules/rules.js";
import {
  t as p
} from "/js/game/visual-random.js";
import {
  a as m
} from "/js/game/lightning-path.js";
import {
  n as h
} from "/js/game/paralysis.js";
import {
  n as g
} from "/js/game/electric-arcs.js";
import {
  i as _
} from "/js/effects/beam-shared.js";
import {
  t as v
} from "/js/rules/rule-visual.js";
import {
  n as y,
  o as b,
  t as x
} from "/js/effects/shot-particles.js";
import {
  r as S
} from "/js/effects/orb-shared.js";
import {
  a as C,
  c as w,
  i as T,
  n as E,
  o as D,
  s as O,
  t as k
} from "/js/effects/electric-kit.js";
import {
  n as A,
  t as j
} from "/js/effects/orb.js";
import {
  t as M
} from "/js/effects/plasma-orb.js";
var N = {
    carga: t.largo,
    giroMax: 6,
    mano: 16,
    empuje: 30,
    aturdimiento: .22,
    poseCarga: [`Shock`, `Charge`, `Shoot`],
    poseSuelta: [`Shoot`, `Shock`, `Attack`]
  },
  P = class extends A {
    constructor(e, t, n, r) {
      super(e, t, n, r, N)
    }
    alPegar(e) {
      s(this.ctx, e, this.caster)
    }
  },
  F = {
    cuerpo: 1.6,
    salta: 30,
    altura: .9,
    orbitan: 4,
    vuelta: 2.6,
    cargaAlPiso: .09,
    retroceso: .22,
    aplasta: .14,
    rodean: 7,
    alPiso: .06,
    estela: 7,
    estallido: .4,
    rayos: .42,
    frente: .16,
    alAire: 10,
    porElPiso: 11,
    largoPiso: 1.7,
    electrocuta: .85,
    saltoCuerpo: .05,
    quemadura: 44,
    hollin: .75,
    caliente: .8,
    queda: 1.8,
    seVa: 1.2,
    apagado: .2
  },
  I = class extends v {
    capa = new c;
    orbe = this.pieza(new M);
    luz = this.pieza(y(E.glow, !1));
    arcos;
    piso = this.pieza(new d);
    rng = a(Math.floor(Math.random() * 1e9));
    trazas = [];
    rayosDelPiso = [];
    final = null;
    alturaVuelo = 20;
    ultimo = {
      x: 0,
      y: 0,
      scale: 1
    };
    accPiso = 0;
    bajada = null;
    rastro = [];
    tSuelta = -1;
    cuerpoDelBlanco = [];
    accCuerpo = 0;
    constructor(e, t) {
      super(e, t), this.arcos = new g(this.capa, 30), this.pieza({
        destroy: () => {
          this.arcos.destroy(), this.capa.destroy()
        }
      }), this.pieza({
        destroy: () => {
          this.caster.isRetired || this.caster.setSquash(1, 1)
        }
      }), e.fx.floor.addChild(this.piso), e.fx.world.addChild(this.luz, this.capa, this.orbe.mesh), this.caster.flashTint(E.yellow, N.carga)
    }
    alFase(e) {
      e.nombre === `travel` ? this.soltar() : e.nombre === `golpe` || e.nombre === `disipa` ? this.estallar(e.en ?? this.regla.pos, e.nombre === `golpe` && (e.dano ?? 0) > 0, !!e.a) : e.nombre === `ahogo` && (this.final = {
        en: this.regla.pos,
        altura: _(this.caster) * F.altura,
        pego: !1,
        t0: this.time,
        ahogo: !0,
        blanco: null
      })
    }
    dibujar(e) {
      return this.arcos.begin(Math.floor(this.time * F.salta)), this.piso.clear(), this.retroceder(), this.final ? this.despues(e) : (this.regla.fase === `charge` ? this.cargando(e) : this.volando(e), !1)
    }
    cargando(e) {
      let t = o(this.regla.t / N.carga),
        r = S(this.ctx.fx.camX, this.regla.pos, _(this.caster) * F.altura);
      this.ultimo = r;
      let a = this.regla.radio * F.cuerpo * r.scale * (.25 + .75 * n(t));
      this.orbe.draw({
        x: r.x,
        y: r.y,
        radius: a,
        power: .35 + .65 * i(t),
        burst: 0,
        boil: .6 + t * 1.2,
        backX: 0,
        backY: 0,
        time: this.time
      }), b(this.luz, r.x, r.y, a * 1.8, .14 + .2 * t);
      let s = 2 + Math.round(4 * t);
      for (let e = 0; e < s; e++) {
        let e = p(0, Math.PI * 2),
          n = a * p(2.2, 3.6);
        this.arcos.drawNext({
          ax: r.x + Math.cos(e) * n,
          ay: r.y + Math.sin(e) * n * .8,
          bx: r.x + Math.cos(e) * a * .6,
          by: r.y + Math.sin(e) * a * .5,
          half: 5 * r.scale,
          stroke: .55 + .45 * t,
          ...k
        })
      }
      if (this.orbitar(r, a, t), this.accPiso += e, this.accPiso >= F.cargaAlPiso * (1.6 - t)) {
        this.accPiso = 0;
        let e = S(this.ctx.fx.camX, {
          x: this.regla.pos.x + p(-20, 20),
          z: this.regla.pos.z + p(-12, 12)
        }, 0);
        this.bajada = {
          a: {
            x: r.x,
            y: r.y + a * .4
          },
          b: {
            x: e.x,
            y: e.y
          }
        }, D(this.ctx, e.x, e.y, 5 * e.scale, e.scale, 2 + Math.round(3 * t), .5)
      }
      this.bajada && t > .15 && this.accPiso < F.cargaAlPiso * .6 && T(this.arcos, [this.bajada], 5 * r.scale, .6 + .4 * t), Math.random() < e * 60 && this.chispaQueEntra(r, a)
    }
    orbitar(e, t, n) {
      let r = u();
      for (let i = 0; i < F.orbitan; i++) {
        let a = this.time * F.vuelta * Math.PI * 2 * (i % 2 ? -1 : 1) + i / F.orbitan * Math.PI * 2,
          o = t * (1.35 + i % 2 * .25),
          s = o * .45,
          c = i % 2 ? .5 : -.4,
          l = Math.cos(a) * o,
          u = Math.sin(a) * s,
          d = e.x + l * Math.cos(c) - u * Math.sin(c),
          f = e.y + l * Math.sin(c) + u * Math.cos(c),
          p = F.vuelta * Math.PI * 2 * o * (i % 2 ? -1 : 1);
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: d,
          y: f,
          vx: -Math.sin(a) * p * Math.cos(c),
          vy: -Math.sin(a) * p * Math.sin(c) + Math.cos(a) * p * .45,
          life: .09,
          scaleFrom: (.12 + .08 * n) * e.scale,
          scaleTo: .03 * e.scale,
          alphaFrom: .5 + .5 * n,
          alphaTo: 0,
          tint: i % 2 ? E.core : E.yellow,
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.2,
          depthScale: e.scale
        })
      }
    }
    soltar() {
      this.alturaVuelo = _(this.caster) * F.altura, this.tSuelta = this.time;
      let e = this.ultimo,
        t = this.regla.radio * F.cuerpo * e.scale;
      this.ctx.fx.flash(E.flash, .14, .1), this.ctx.fx.shake(6, .16), x(this.ctx.fx, e.x, e.y, e.scale, {
        tinte: E.ring,
        desde: .3,
        hasta: 1.6,
        vida: .16,
        alfa: .9
      }), this.ctx.fx.particles.spawn({
        texture: u().glow,
        x: e.x,
        y: e.y,
        life: .14,
        scaleFrom: .5 * e.scale,
        scaleTo: 1.3 * e.scale,
        alphaFrom: .85,
        alphaTo: 0,
        tint: E.flash,
        blend: `add`,
        depthScale: e.scale
      });
      let n = Math.atan2(-this.regla.dir.z * .6, -this.regla.dir.x);
      for (let r = 0; r < 4; r++) {
        let r = n + p(-1.1, 1.1),
          i = t * p(1.6, 2.6);
        this.arcos.drawNext({
          ax: e.x,
          ay: e.y,
          bx: e.x + Math.cos(r) * i,
          by: e.y + Math.sin(r) * i,
          half: 6 * e.scale,
          stroke: 1,
          ...k
        })
      }
      D(this.ctx, e.x, e.y, t, e.scale, 16, 1.2)
    }
    retroceder() {
      if (this.tSuelta < 0 || this.caster.isRetired) return;
      let e = o((this.time - this.tSuelta) / F.retroceso),
        t = Math.sin(Math.PI * Math.min(1, e * 1.6)) * (1 - e);
      this.caster.setSquash(1 - F.aplasta * t, 1 + F.aplasta * .7 * t), e >= 1 && (this.caster.setSquash(1, 1), this.tSuelta = -1)
    }
    volando(e) {
      let t = this.ctx.fx.camX,
        n = S(t, this.regla.pos, this.alturaVuelo),
        r = {
          x: this.ultimo.x - n.x,
          y: this.ultimo.y - n.y
        };
      this.ultimo = n, this.rastro = [n, ...this.rastro].slice(0, F.estela);
      let i = this.regla.radio * F.cuerpo * n.scale * (.95 + .08 * Math.sin(this.time * 41));
      this.orbe.draw({
        x: n.x,
        y: n.y,
        radius: i,
        power: 1,
        burst: 0,
        boil: 1.6,
        backX: r.x,
        backY: r.y,
        time: this.time
      }), b(this.luz, n.x, n.y, i * 2.4, .34);
      let a = Math.atan2(r.y, r.x);
      for (let e = 0; e < F.rodean; e++) {
        let t = e < 3 ? a + p(-1, 1) : p(0, Math.PI * 2),
          r = i * p(1.5, 2.8);
        this.arcos.drawNext({
          ax: n.x + Math.cos(t) * i * .55,
          ay: n.y + Math.sin(t) * i * .55,
          bx: n.x + Math.cos(t) * r,
          by: n.y + Math.sin(t) * r,
          half: 5.5 * n.scale,
          stroke: .7 + .3 * Math.random(),
          ...k
        })
      }
      if (this.estela(n, i, e), this.accPiso += e, this.accPiso >= F.alPiso) {
        this.accPiso = 0;
        let e = S(t, {
          x: this.regla.pos.x + p(-16, 16),
          z: this.regla.pos.z + p(-10, 10)
        }, 0);
        this.bajada = {
          a: {
            x: n.x,
            y: n.y + i * .5
          },
          b: {
            x: e.x,
            y: e.y
          }
        }, D(this.ctx, e.x, e.y, 6 * e.scale, e.scale, 4, .7)
      }
      this.bajada && this.accPiso < F.alPiso * .6 && T(this.arcos, [this.bajada], 6 * n.scale, .95)
    }
    estela(e, t, n) {
      let r = this.rastro[this.rastro.length - 1],
        i = this.rastro[Math.floor(this.rastro.length / 2)];
      for (let n of [i, r]) !n || Math.hypot(n.x - e.x, n.y - e.y) < t || this.arcos.drawNext({
        ax: e.x,
        ay: e.y,
        bx: n.x + p(-t, t) * .5,
        by: n.y + p(-t, t) * .4,
        half: 5 * e.scale,
        stroke: .75,
        ...k
      });
      if (!r) return;
      let a = u(),
        o = Math.max(1, Math.round(n * 160));
      for (let n = 0; n < o; n++) {
        let n = Math.random();
        this.ctx.fx.particles.spawn({
          texture: a.streak,
          x: e.x + (r.x - e.x) * n + p(-t, t) * .5,
          y: e.y + (r.y - e.y) * n + p(-t, t) * .4,
          vx: p(-90, 90) * e.scale,
          vy: p(-110, 40) * e.scale,
          gravity: 380 * e.scale,
          drag: 1.4,
          life: p(.12, .26),
          scaleFrom: p(.1, .18) * e.scale,
          scaleTo: .02 * e.scale,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? E.core : E.yellow,
          blend: `add`,
          faceVelocity: !0,
          stretch: .8,
          depthScale: e.scale
        })
      }
      this.ctx.fx.particles.spawn({
        texture: a.glow,
        x: e.x,
        y: e.y,
        life: .16,
        scaleFrom: t / 64 * 1.4,
        scaleTo: t / 64 * .6,
        alphaFrom: .3,
        alphaTo: 0,
        tint: E.glow,
        blend: `add`,
        depthScale: e.scale
      })
    }
    estallar(e, t, n) {
      let r = n ? this.regla.blanco : null;
      this.final = {
        en: e,
        altura: this.alturaVuelo,
        pego: t,
        t0: this.time,
        ahogo: !1,
        blanco: r
      }, this.orbe.hide(), this.trazas = m(this.rng, F.quemadura), this.rayosDelPiso = O(this.rng, e, 5, F.quemadura * F.largoPiso, F.porElPiso, this.ctx.fx.camX);
      let i = this.ctx.fx.camX,
        a = S(i, e, this.alturaVuelo),
        o = S(i, e, 0);
      r && r.flashTint(E.core, t ? .5 : .25), this.ctx.fx.flash(E.flash, t ? .5 : .24, t ? .26 : .16), this.ctx.fx.shake(t ? 18 : 9, t ? .5 : .3), D(this.ctx, a.x, a.y, 18 * a.scale, a.scale, t ? 70 : 34, t ? 1.9 : 1.4);
      let s = t ? 1 : .65;
      x(this.ctx.fx, o.x, o.y, o.scale, {
        tinte: E.ring,
        desde: .4,
        hasta: 3.4 * s,
        vida: .36,
        alfa: .95,
        aplasta: .42
      }), x(this.ctx.fx, o.x, o.y, o.scale, {
        tinte: E.glow,
        desde: .2,
        hasta: 2.2 * s,
        vida: .28,
        alfa: .8,
        aplasta: .42
      }), x(this.ctx.fx, a.x, a.y, a.scale, {
        tinte: E.flash,
        desde: .3,
        hasta: 2.4 * s,
        vida: .22,
        alfa: .9
      });
      let c = u();
      this.ctx.fx.particles.spawn({
        texture: c.glow,
        x: a.x,
        y: a.y,
        life: .3,
        scaleFrom: .7 * a.scale,
        scaleTo: 2.4 * a.scale * s,
        alphaFrom: .9,
        alphaTo: 0,
        tint: E.yellow,
        blend: `add`,
        depthScale: a.scale
      }), this.ctx.fx.particles.spawn({
        texture: c.glow,
        x: a.x,
        y: a.y,
        life: .12,
        scaleFrom: .5 * a.scale,
        scaleTo: 1.2 * a.scale,
        alphaFrom: 1,
        alphaTo: 0,
        tint: E.core,
        blend: `add`,
        depthScale: a.scale
      })
    }
    despues(e) {
      let t = this.final;
      if (!t) return !0;
      let n = this.time - t.t0,
        r = this.ctx.fx.camX,
        a = S(r, t.en, t.altura),
        s = this.regla.radio * F.cuerpo * a.scale;
      if (t.ahogo) {
        let e = o(n / F.apagado);
        return this.orbe.draw({
          x: a.x,
          y: a.y,
          radius: s * (1 - .7 * e),
          power: 1 - e,
          burst: 0,
          boil: 2,
          backX: 0,
          backY: 0,
          time: this.time
        }), b(this.luz, a.x, a.y, s * 2.4 * (1 - e), .5 * (1 - e)), e >= 1
      }
      let c = o(n / F.estallido);
      c < 1 ? this.orbe.draw({
        x: a.x,
        y: a.y,
        radius: s * 1.3,
        power: 1,
        burst: i(c),
        boil: 2.2,
        backX: 0,
        backY: 0,
        time: this.time
      }) : this.orbe.hide(), b(this.luz, a.x, a.y, s * 4 * (1 - .4 * c), .5 * (1 - c));
      let l = o(n / F.rayos);
      if (l < 1) {
        for (let e = 0; e < F.alAire; e++) {
          let n = e / F.alAire * Math.PI * 2 + p(-.3, .3),
            r = p(60, 100) * a.scale * (t.pego ? 1 : .65);
          this.arcos.drawNext({
            ax: a.x,
            ay: a.y,
            bx: a.x + Math.cos(n) * r,
            by: a.y + Math.sin(n) * r * .85,
            half: 7.5 * a.scale,
            stroke: 1 - l * l,
            ...k
          })
        }
        T(this.arcos, this.rayosDelPiso, 6.5 * a.scale, (1 - l) * .95, i(o(n / F.frente)))
      }
      this.electrocutar(t, n, e);
      let u = F.quemadura * i(o(n / F.frente)),
        d = 1 - o(n / F.caliente),
        f = 1 - o((n - F.queda) / F.seVa);
      return C(this.piso, this.trazas, t.en, r, u, d, f * F.hollin), f <= 0 && c >= 1
    }
    electrocutar(e, t, n) {
      let r = e.blanco;
      if (!r || r.isRetired || t >= F.electrocuta) return;
      let i = 1 - t / F.electrocuta,
        a = h(r);
      this.accCuerpo += n, (this.accCuerpo >= F.saltoCuerpo || this.cuerpoDelBlanco.length === 0) && (this.accCuerpo = 0, this.cuerpoDelBlanco = w(this.rng, a, e.pego ? 6 : 3, 1.3), D(this.ctx, a.x, a.y, a.hw, r.depthScale, e.pego ? 4 : 2, .9)), T(this.arcos, this.cuerpoDelBlanco, 5.5 * r.depthScale, .4 + .6 * i)
    }
    chispaQueEntra(e, t) {
      let n = p(0, Math.PI * 2),
        r = t * p(2.5, 3.6),
        i = .16;
      this.ctx.fx.particles.spawn({
        texture: u().streak,
        x: e.x + Math.cos(n) * r,
        y: e.y + Math.sin(n) * r,
        vx: -Math.cos(n) * r / i,
        vy: -Math.sin(n) * r / i,
        life: i,
        scaleFrom: .14 * e.scale,
        scaleTo: .04 * e.scale,
        alphaFrom: .2,
        alphaTo: 1,
        tint: p(0, 1) < .5 ? E.core : E.yellow,
        blend: `add`,
        faceVelocity: !0,
        stretch: .9,
        depthScale: e.scale
      })
    }
  };

function L(e, t, n, i, a) {
  let o = new P(e, t, n, f(e, t, n, i));
  return a?.(o), r(e).add(o), !0
}
var R = {
  ...e,
  cast: (e, t, n, r) => L(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= l(e) * .7 && !n.isParalyzed,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => L(e, t, n, r, t => e.fx.add(new I(e, t))),
  indicator: j
};
export {
  R as
  default
};
