import {
  Yt as e,
  uo as t
} from "/js/rules/regions.js";
import {
  a as n,
  gt as r,
  n as i,
  o as a,
  t as o,
  vt as s
} from "/js/game/curves.js";
import {
  f as c,
  t as l
} from "/js/game/textures.js";
import {
  o as u,
  s as d
} from "/js/game/indicator-shapes.js";
import {
  n as f,
  t as p
} from "/js/game/visual-random.js";
import {
  d as m
} from "/js/effects/charge-shared.js";
import {
  r as h,
  t as g
} from "/js/rules/bite-rule.js";
import {
  t as _
} from "/js/effects/visible-body.js";
import {
  n as v,
  r as y,
  t as b
} from "/js/effects/megahorn-art.js";
var x = {
    hondo: b.deep,
    cuerpo: b.body,
    lima: b.lime,
    caliente: b.hot,
    nucleo: b.core
  },
  S = {
    carga: .42,
    estocada: .62,
    atras: .15,
    adelante: .55,
    altura: .5,
    golpe: .16,
    sale: .2
  },
  C = class {
    ctx;
    regla;
    aguijon = new y;
    soltarOyente;
    time = 0;
    golpeEn = -1;
    saleEn = -1;
    grow = 0;
    acc = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, e.fx.world.addChild(this.aguijon.mesh), this.soltarOyente = s(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `golpe` && e.a ? this.alPicar(e.a, (e.dano ?? 0) > 0) : (e.nombre === `fallo` || e.nombre === `ahogo` || e.nombre === `cae`) && (this.saleEn = this.time))
      })
    }
    get caster() {
      return this.regla.caster
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      if ((t.fase === `charge` || t.fase === `lunge`) && this.caster.isAlive && this.caster.reproject(), this.caster.isRetired) return !0;
      let r, s = 1;
      if (t.fase === `charge`) {
        let t = o(this.tFase / .2);
        this.grow = S.carga * n(t, 1.6), r = -S.atras * t + Math.sin(this.time * 70) * .03, this.juntar(e)
      } else if (t.fase === `lunge`) {
        let n = a(t.k);
        this.grow = S.carga + (S.estocada - S.carga) * n, r = -S.atras + (S.adelante + S.atras) * n, this.estela(e)
      } else {
        this.saleEn = this.saleEn < 0 ? this.time : this.saleEn, this.grow = S.estocada;
        let e = o((this.time - this.saleEn - (this.golpeEn >= 0 ? S.golpe : 0)) / S.sale);
        s = 1 - i(e), r = S.adelante * (1 - .5 * e)
      }
      this.dibujar(r, s);
      let c = t.fase === `done` && s <= .01;
      return c && this.soltarOyente(), c
    }
    destroy() {
      this.soltarOyente(), this.aguijon.destroy()
    }
    get tFase() {
      return this.regla.tFase
    }
    eje() {
      return m(this.caster, this.regla.dir, this.ctx.fx.camX)
    }
    base(e, t) {
      let n = _(this.caster),
        r = Math.max(8, n.feet - n.top) * .5 * t * Math.max(.5, Math.min(1, e.foreshorten));
      return {
        x: n.x + e.x * r,
        y: n.top + (n.feet - n.top) * S.altura + e.y * r
      }
    }
    punta() {
      let e = this.eje(),
        t = this.base(e, S.adelante),
        n = v.largo * this.grow * e.scale * Math.max(.5, Math.min(1, e.foreshorten));
      return {
        x: t.x + e.x * n,
        y: t.y + e.y * n,
        s: e.scale,
        a: e
      }
    }
    dibujar(e, t) {
      let n = this.eje(),
        r = this.base(n, e),
        i = this.golpeEn < 0 ? 0 : Math.max(0, 1 - (this.time - this.golpeEn) / S.golpe);
      this.aguijon.draw({
        cx: r.x,
        cy: r.y,
        axisX: n.x,
        axisY: n.y,
        unit: n.scale,
        foreshorten: n.foreshorten,
        grow: this.grow,
        bend: 0,
        hit: i,
        time: this.time,
        alpha: t
      }), this.aguijon.mesh.zIndex = this.caster.container.zIndex + .002
    }
    juntar(e) {
      this.acc += e * 60;
      let t = this.punta();
      for (; this.acc >= 1;) {
        --this.acc;
        let e = p(0, Math.PI * 2),
          n = p(16, 28) * t.s;
        this.ctx.fx.particles.spawn({
          texture: l().spark,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n,
          vx: -Math.cos(e) * n * 5,
          vy: -Math.sin(e) * n * 5,
          life: .2,
          scaleFrom: .1 * t.s,
          scaleTo: .02 * t.s,
          alphaFrom: .9,
          alphaTo: 0,
          tint: f([x.lima, x.caliente]),
          blend: `add`,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: t.s
        })
      }
    }
    estela(e) {
      this.acc += e * 140;
      let t = this.punta();
      for (; this.acc >= 1;) --this.acc, this.ctx.fx.particles.spawn({
        texture: l().glow,
        x: t.x - t.a.x * p(0, 14) * t.s,
        y: t.y - t.a.y * p(0, 14) * t.s + p(-2, 2) * t.s,
        vx: -t.a.x * 60 * t.s,
        vy: -t.a.y * 60 * t.s,
        life: .14,
        scaleFrom: .12 * t.s,
        scaleTo: .02 * t.s,
        alphaFrom: .8,
        alphaTo: 0,
        tint: f([x.lima, x.cuerpo]),
        blend: `add`,
        depthScale: t.s
      })
    }
    alPicar(e, t) {
      this.golpeEn = this.time, this.saleEn = this.time;
      let n = this.punta(),
        r = this.ctx.fx,
        i = l();
      r.particles.spawn({
        texture: i.glow,
        x: n.x,
        y: n.y,
        life: .16,
        scaleFrom: .7 * n.s,
        scaleTo: .15 * n.s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: x.nucleo,
        blend: `add`,
        depthScale: n.s
      }), r.particles.spawn({
        texture: i.spark,
        x: n.x,
        y: n.y,
        life: .18,
        scaleFrom: .9 * n.s,
        scaleTo: .3 * n.s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: x.caliente,
        blend: `add`,
        rotation: p(0, 1),
        depthScale: n.s
      }), r.particles.spawn({
        texture: i.ring,
        x: n.x,
        y: n.y,
        life: .22,
        scaleFrom: .15 * n.s,
        scaleTo: .8 * n.s,
        alphaFrom: .9,
        alphaTo: 0,
        tint: x.lima,
        blend: `add`,
        depthScale: n.s
      });
      let a = Math.atan2(n.a.y, n.a.x);
      for (let e = 0; e < 12; e++) {
        let e = a + p(-.7, .7),
          t = p(140, 280) * n.s;
        r.particles.spawn({
          texture: i.spark,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 4,
          life: p(.18, .32),
          scaleFrom: .14 * n.s,
          scaleTo: .02 * n.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: f([x.lima, x.caliente, x.cuerpo]),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: n.s
        })
      }
      t && e.flashTint(15007664, .18), r.shake(2.4, .1)
    }
  };

function w(e, t, n, i, a) {
  let o = new g(e, t, n, i);
  return a?.(o), r(e).add(o), !0
}
var T = {
  ...e,
  cast: (e, t, n, r) => w(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= h(c(e), e.pasoMordida) + (e.radio ?? 18)
  },
  cast: (e, t, n, r) => w(e, t, n, r, t => e.fx.add(new C(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = h(c(n), n.pasoMordida),
        a = u(n.radio ?? 24);
      e.flatLane(t.pos, r, i, a), e.target({
        x: t.x + r.x * i,
        z: t.z + r.z * i
      }, r, a, {
        gap: 0,
        fill: .22
      }), e.feetRing(t, r)
    },
    wouldHit(e) {
      let n = (e.move.radio ?? 24) + t.bodyRadius;
      return d(e, `melee`, e.caster.pos, e.toCursor, h(c(e.move), e.move.pasoMordida), () => n)
    }
  }
};
export {
  T as
  default
};
