import {
  an as e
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
  t as a
} from "/js/game/visual-random.js";
import {
  t as o
} from "/js/effects/basic-beam.js";
import {
  t as s
} from "/js/rules/beam-rule.js";
import {
  n as c
} from "/js/effects/basic-beam-shader.js";
import {
  l
} from "/js/effects/beam-profiles.js";
var u = {
    agua: 4037631,
    palido: 14218239,
    burbuja: 12577023,
    blanco: 16777215,
    bruma: 13626111
  },
  d = {
    carga: 40,
    chorro: 46
  },
  f = class extends o {
    acc = 0;
    constructor(e, t) {
      super(e, t, new c, {
        radioVisual: 6.5,
        alturaFin: 15,
        apagado: .12,
        cola: .6,
        boca: 9425919,
        destello: 10476799,
        chispas: [u.palido, u.burbuja, u.blanco]
      })
    }
    alCargar(e, t, n) {
      let i = r(),
        o = t.scale;
      for (this.acc += e * d.carga * (.4 + .6 * n); this.acc >= 1;) {
        --this.acc;
        let e = a(0, Math.PI * 2),
          n = a(18, 32) * o,
          r = a(.22, .3);
        this.ctx.fx.particles.spawn({
          texture: i.ring,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n,
          vx: -Math.cos(e) * n / r,
          vy: -Math.sin(e) * n / r,
          life: r,
          scaleFrom: .1 * o,
          scaleTo: .04 * o,
          alphaFrom: .9,
          alphaTo: .3,
          tint: u.burbuja,
          blend: `add`,
          depthScale: o
        })
      }
    }
    aLoLargo(e, t, n) {
      let i = r();
      for (this.acc += e * d.chorro; this.acc >= 1;) {
        --this.acc;
        let e = this.puntoDelHaz(t, n, 1.4);
        this.ctx.fx.particles.spawn({
          texture: i.ring,
          x: e.x,
          y: e.y,
          vx: e.nx * a(-30, 30) * e.s,
          vy: -a(20, 50) * e.s,
          drag: 1.2,
          life: a(.35, .6),
          scaleFrom: a(.05, .1) * e.s,
          scaleTo: .11 * e.s,
          alphaFrom: .85,
          alphaTo: 0,
          tint: u.burbuja,
          blend: `add`,
          depthScale: e.s
        }), Math.random() < .4 && this.ctx.fx.particles.spawn({
          texture: i.drop,
          x: e.x,
          y: e.y,
          vx: e.nx * a(-40, 40) * e.s,
          vy: a(-30, 10) * e.s,
          gravity: 520 * e.s,
          drag: .8,
          life: .4,
          scaleFrom: .08 * e.s,
          scaleTo: .03 * e.s,
          alphaFrom: .9,
          alphaTo: 0,
          tint: u.blanco,
          faceVelocity: !0,
          stretch: 1.5,
          depthScale: e.s
        })
      }
    }
    alGolpear(e, t) {
      let n = r(),
        i = e.depthScale,
        o = e.bodyScreenPoint,
        s = t ? 18 : 12;
      for (let e = 0; e < s; e++) {
        let t = a(0, Math.PI * 2),
          r = a(40, 150) * i;
        this.ctx.fx.particles.spawn({
          texture: n.ring,
          x: o.x,
          y: o.y,
          vx: Math.cos(t) * r,
          vy: Math.sin(t) * r - 20 * i,
          drag: 2.5,
          life: a(.3, .5),
          scaleFrom: a(.08, .16) * i,
          scaleTo: .2 * i,
          alphaFrom: .9,
          alphaTo: 0,
          tint: e % 3 ? u.burbuja : u.palido,
          blend: `add`,
          depthScale: i
        })
      }
      for (let e = 0; e < 14; e++) {
        let e = -Math.PI / 2 + a(-1.4, 1.4),
          t = a(80, 220) * i;
        this.ctx.fx.particles.spawn({
          texture: n.drop,
          x: o.x,
          y: o.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          gravity: 620 * i,
          drag: .6,
          life: a(.4, .6),
          scaleFrom: .14 * i,
          scaleTo: .05 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: u.blanco,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: i
        })
      }
      this.ctx.fx.particles.spawn({
        texture: n.ring,
        x: o.x,
        y: o.y,
        life: .22,
        scaleFrom: .15 * i,
        scaleTo: .95 * i,
        alphaFrom: .8,
        alphaTo: 0,
        tint: u.palido,
        blend: `add`,
        depthScale: i
      });
      for (let e = 0; e < 4; e++) this.ctx.fx.smoke.spawn({
        texture: n.puff,
        x: o.x + a(-8, 8) * i,
        y: o.y,
        vx: a(-30, 30) * i,
        vy: a(-20, 0) * i,
        drag: 1.4,
        life: a(.5, .8),
        scaleFrom: .16 * i,
        scaleTo: .45 * i,
        alphaFrom: .3,
        alphaTo: 0,
        tint: u.bruma,
        rotation: a(0, 6.28),
        depthScale: i
      });
      e.flashTint(u.agua, .14)
    }
    alDeshacerse(e) {
      let t = r(),
        n = e.scale;
      for (let r = 0; r < 9; r++) {
        let r = a(0, Math.PI * 2),
          i = a(20, 80) * n;
        this.ctx.fx.particles.spawn({
          texture: t.ring,
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i - 15 * n,
          drag: 2,
          life: a(.3, .5),
          scaleFrom: a(.06, .12) * n,
          scaleTo: .15 * n,
          alphaFrom: .8,
          alphaTo: 0,
          tint: u.burbuja,
          blend: `add`,
          depthScale: n
        })
      }
    }
  };

function p(e, n, r, i, a) {
  let o = new s(e, n, r, i, l);
  return a?.(o), t(e).add(o), !0
}
var m = {
  ...e,
  cast: (e, t, n, r) => p(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= n(e) * .9
  },
  cast: (e, t, n, r) => p(e, t, n, r, t => e.fx.add(new f(e, t))),
  indicator: i(10)
};
export {
  m as
  default
};
