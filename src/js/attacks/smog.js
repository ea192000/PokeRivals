import {
  Qt as e,
  ja as t
} from "/js/rules/regions.js";
import {
  t as n
} from "/js/game/curves.js";
import {
  n as r,
  t as i
} from "/js/game/visual-random.js";
import {
  a,
  c as o,
  l as s,
  s as c
} from "/js/game/toxic-fx.js";
import {
  t as l
} from "/js/effects/body-shot.js";
import {
  n as u,
  s as d
} from "/js/effects/basics.js";
var f = {
    tintes: [4865112, 6180462, 7233650, 3813446],
    claro: 9075346
  },
  p = {
    desde: 10,
    hasta: 26,
    bocanadas: 90
  },
  m = class extends l {
    cola = .2;
    acc = 0;
    constructor(e, t) {
      super(e, t)
    }
    enCarga(e, t, n) {
      for (this.acc += n * 40; this.acc >= 1;) {
        --this.acc;
        let n = i(0, Math.PI * 2),
          a = i(16, 26) * e.s * (1 - .5 * t);
        s(this.ctx.fx, {
          x: e.x + Math.cos(n) * a,
          y: e.y + Math.sin(n) * a * .7,
          vx: -Math.cos(n) * a * 3,
          vy: -Math.sin(n) * a * 2,
          from: .3 * e.s,
          to: .15 * e.s,
          life: .25,
          alpha: .6,
          depth: e.s,
          drag: .5,
          tint: r(f.tintes)
        })
      }
    }
    enVuelo(e, t) {
      let a = n(this.regla.t / Math.max(.05, this.regla.vuelo)),
        c = (p.desde + (p.hasta - p.desde) * a) * e.s,
        l = this.ctx.fx;
      for (this.acc += t * p.bocanadas; this.acc >= 1;) {
        --this.acc;
        let t = i(-1, 1) * c,
          n = i(-.4, 1) * c;
        s(l, {
          x: e.x - e.ax * n + e.nx * t,
          y: e.y - e.ay * n + e.ny * t * .7,
          vx: e.ax * i(40, 110) * e.s + e.nx * t * 1.5,
          vy: e.ay * i(40, 110) * e.s - i(5, 20) * e.s,
          from: (.25 + .3 * a) * e.s,
          to: (.55 + .6 * a) * e.s,
          life: i(.6, 1),
          alpha: .55,
          depth: e.s,
          drag: 2.2,
          front: Math.random() < .35,
          tint: r(f.tintes)
        })
      }
      Math.random() < .25 && o(l, {
        x: e.x + i(-c, c) * .6,
        y: e.y + i(-c, c) * .4,
        tamano: .4 * e.s,
        vida: i(.4, .7),
        alfa: .18,
        profundidad: e.s,
        vy: -10 * e.s
      })
    }
    alGolpear(e) {
      this.volcar(e, 1), e.blanco && e.dano && e.blanco.flashTint(f.claro, .2)
    }
    alDisipar(e) {
      this.volcar(e, .6)
    }
    esconder() {}
    volcar(e, n) {
      let o = this.ctx.fx,
        l = t(e.en.x, e.en.z, o.camX);
      c(o, {
        x: l.sx,
        y: l.sy,
        radius: 42 * n * l.scale,
        depth: l.scale,
        count: Math.round(14 * n),
        life: 1.2,
        alpha: .55
      });
      for (let t = 0; t < 14 * n; t++) {
        let t = i(0, Math.PI * 2);
        s(o, {
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * i(40, 120) * e.s,
          vy: Math.sin(t) * i(20, 60) * e.s - 15 * e.s,
          from: .3 * e.s,
          to: .8 * e.s,
          life: i(.7, 1.1),
          alpha: .6,
          depth: e.s,
          drag: 2,
          front: Math.random() < .4,
          tint: r(f.tintes)
        })
      }
      n >= 1 && a(o, e.x, e.y, e.s, 6, 14, .26)
    }
  },
  h = {
    ...e,
    ...d,
    ...u(m)
  };
export {
  h as
  default
};
