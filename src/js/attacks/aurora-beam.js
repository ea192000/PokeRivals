import {
  in as e
} from "/js/rules/regions.js";
import {
  gt as t
} from "/js/game/curves.js";
import {
  f as n,
  t as r
} from "/js/game/textures.js";
import {
  i
} from "/js/game/indicator-shapes.js";
import {
  n as a,
  t as o
} from "/js/game/visual-random.js";
import {
  t as s
} from "/js/effects/basic-beam.js";
import {
  t as c
} from "/js/rules/beam-rule.js";
import {
  t as l
} from "/js/effects/basic-beam-shader.js";
import {
  c as u
} from "/js/effects/beam-profiles.js";
var d = [3994234, 16769082, 16729792, 3834623, 16777215],
  f = {
    carga: 55,
    haz: 60
  },
  p = class extends s {
    acc = 0;
    constructor(e, t) {
      super(e, t, new l, {
        radioVisual: 8,
        alturaFin: 15,
        apagado: .1,
        cola: .5,
        boca: 10485720,
        destello: 12580607,
        chispas: d
      })
    }
    alCargar(e, t, n) {
      let i = r(),
        s = t.scale;
      for (this.acc += e * f.carga * (.4 + .6 * n); this.acc >= 1;) {
        --this.acc;
        let e = o(0, Math.PI * 2),
          n = o(20, 34) * s,
          r = o(.2, .28);
        this.ctx.fx.particles.spawn({
          texture: i.glow,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n,
          vx: -Math.cos(e) * n / r,
          vy: -Math.sin(e) * n / r,
          life: r,
          scaleFrom: .12 * s,
          scaleTo: .04 * s,
          alphaFrom: .9,
          alphaTo: .3,
          tint: a(d),
          blend: `add`,
          depthScale: s
        })
      }
    }
    aLoLargo(e, t, n) {
      let i = r();
      for (this.acc += e * f.haz; this.acc >= 1;) {
        --this.acc;
        let e = this.puntoDelHaz(t, n, 1.5);
        this.ctx.fx.particles.spawn({
          texture: i.spark,
          x: e.x,
          y: e.y,
          vx: e.nx * o(-25, 25) * e.s,
          vy: -o(15, 45) * e.s,
          drag: 2,
          life: o(.3, .5),
          scaleFrom: o(.1, .18) * e.s,
          scaleTo: .02 * e.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: a(d),
          blend: `add`,
          rotation: o(0, 6.28),
          rotationSpeed: o(-6, 6),
          depthScale: e.s
        })
      }
    }
    alGolpear(e, t) {
      let n = r(),
        i = e.depthScale,
        a = e.bodyScreenPoint;
      for (let e = 0; e < (t ? 22 : 16); e++) {
        let t = o(0, Math.PI * 2),
          r = o(60, 200) * i;
        this.ctx.fx.particles.spawn({
          texture: n.spark,
          x: a.x,
          y: a.y,
          vx: Math.cos(t) * r,
          vy: Math.sin(t) * r,
          drag: 3.5,
          life: o(.3, .5),
          scaleFrom: .2 * i,
          scaleTo: .02 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: d[e % d.length] ?? 16777215,
          blend: `add`,
          rotation: o(0, 6.28),
          rotationSpeed: o(-8, 8),
          depthScale: i
        })
      }
      this.ctx.fx.particles.spawn({
        texture: n.glow,
        x: a.x,
        y: a.y,
        life: .2,
        scaleFrom: .7 * i,
        scaleTo: .2 * i,
        alphaFrom: .8,
        alphaTo: 0,
        tint: 12580607,
        blend: `add`,
        depthScale: i
      }), this.ctx.fx.particles.spawn({
        texture: n.ring,
        x: a.x,
        y: a.y,
        life: .3,
        scaleFrom: .15 * i,
        scaleTo: 1.1 * i,
        alphaFrom: .7,
        alphaTo: 0,
        tint: 7077816,
        blend: `add`,
        depthScale: i
      }), e.flashTint(12580607, .14)
    }
    alDeshacerse(e) {
      let t = r(),
        n = e.scale;
      for (let r = 0; r < 8; r++) {
        let r = o(0, Math.PI * 2),
          i = o(20, 90) * n;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          drag: 3,
          life: o(.25, .4),
          scaleFrom: .14 * n,
          scaleTo: .02 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: a(d),
          blend: `add`,
          depthScale: n
        })
      }
    }
  };

function m(e, n, r, i, a) {
  let o = new c(e, n, r, i, u);
  return a?.(o), t(e).add(o), !0
}
var h = {
  ...e,
  cast: (e, t, n, r) => m(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= n(e) * .9
  },
  cast: (e, t, n, r) => m(e, t, n, r, t => e.fx.add(new p(e, t))),
  indicator: i(10)
};
export {
  h as
  default
};
