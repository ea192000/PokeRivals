import {
  nt as e
} from "/js/rules/regions.js";
import {
  a as t
} from "/js/game/curves.js";
import {
  t as n
} from "/js/game/textures.js";
import {
  n as r,
  t as i
} from "/js/game/visual-random.js";
import {
  t as a
} from "/js/effects/body-shot.js";
import {
  a as o,
  i as s,
  n as c,
  o as l
} from "/js/effects/shot-particles.js";
import {
  n as u,
  s as d
} from "/js/effects/basics.js";
import {
  n as f
} from "/js/effects/fire-blast-art.js";
import {
  t as p
} from "/js/effects/fire-burst.js";
var m = {
    brasas: [16765562, 16751162, 16738847],
    lengua: 16734740,
    luz: 16765562,
    resplandor: 16742954,
    hollin: 3023904
  },
  h = {
    cuerpo: 14,
    estallido: 40,
    apagado: .5
  },
  g = class extends a {
    cola = h.apagado + .4;
    bola = this.pieza(new f);
    estallido = this.pieza(new p);
    resplandor = this.pieza(c(m.resplandor, !0));
    acc = {
      brasa: 0,
      humo: 0
    };
    final = null;
    constructor(e, t) {
      super(e, t), e.fx.world.addChild(this.resplandor, this.bola.mesh, this.estallido.mesh)
    }
    enCarga(e, n, r) {
      let a = h.cuerpo * e.s * t(n, 1.4) * .8;
      for (this.bola.draw({
          x: e.x,
          y: e.y,
          radius: a,
          dirX: e.ax,
          dirY: e.ay,
          acorte: e.acorte,
          power: .5 + .5 * n,
          tail: .2,
          swell: 1,
          time: this.time,
          alpha: 1
        }), l(this.resplandor, e.x, e.y, a * 2.4, .35 * n), this.acc.brasa += r * 40; this.acc.brasa >= 1;) --this.acc.brasa, o(this.ctx.fx, e.x + i(-a, a), e.y + i(-a, a) * .5, e.s, {
        tinte: m.lengua,
        luz: m.luz,
        tam: .18,
        vida: .25
      })
    }
    enVuelo(e, t) {
      let a = h.cuerpo * e.s,
        c = .25 + .15 * Math.sin(this.time * 23);
      this.bola.draw({
        x: e.x,
        y: e.y,
        radius: a,
        dirX: e.ax,
        dirY: e.ay,
        acorte: e.acorte,
        power: 1,
        tail: 1,
        swell: c,
        time: this.time,
        alpha: 1
      }), l(this.resplandor, e.x, e.y + 4 * e.s, a * 2.6, .32);
      let u = this.ctx.fx,
        d = n();
      for (this.acc.brasa += t * 55; this.acc.brasa >= 1;) {
        --this.acc.brasa;
        let t = e.x - e.ax * a * i(.4, 1.6) + e.nx * i(-.7, .7) * a,
          n = e.y - e.ay * a * i(.4, 1.6) + e.ny * i(-.7, .7) * a;
        u.particles.spawn({
          texture: d.spark,
          x: t,
          y: n,
          vx: -e.ax * i(20, 70) * e.s + i(-30, 30) * e.s,
          vy: -i(40, 110) * e.s,
          drag: 1.8,
          life: i(.3, .55),
          scaleFrom: i(.06, .11) * e.s,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: r(m.brasas),
          blend: `add`,
          rotationSpeed: i(-6, 6),
          depthScale: e.s
        }), Math.random() < .35 && o(u, t, n, e.s, {
          tinte: m.lengua,
          luz: m.luz,
          tam: .2,
          vida: .22
        })
      }
      for (this.acc.humo += t * 16; this.acc.humo >= 1;) --this.acc.humo, s(u, e.x - e.ax * a * 2, e.y - e.ay * a * 2 - 4 * e.s, e.s, {
        n: 1,
        tinte: m.hollin,
        alfa: .4,
        tam: .45,
        vel: 15,
        vida: .7
      })
    }
    alGolpear(e) {
      this.estallar(e, h.estallido), e.blanco && e.dano && e.blanco.flashTint(m.resplandor, .25), this.ctx.fx.shake(2.6, .14)
    }
    alDisipar(e) {
      this.estallar(e, h.estallido * .55)
    }
    esconder() {
      this.bola.hide(), this.resplandor.visible = !1
    }
    despues(e, t) {
      let n = this.final;
      if (!n) return;
      let r = t / h.apagado;
      r >= 1 ? this.estallido.hide() : this.estallido.draw(n.f.x, n.f.y, n.radio * n.f.s, r, 1)
    }
    estallar(e, t) {
      this.final = {
        f: e,
        radio: t
      };
      let a = this.ctx.fx,
        c = n(),
        l = Math.round(t * .6);
      for (let t = 0; t < l; t++) {
        let t = i(0, Math.PI * 2),
          n = i(80, 260) * e.s;
        a.particles.spawn({
          texture: c.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n - 60 * e.s,
          gravity: 380 * e.s,
          drag: 1.6,
          life: i(.4, .75),
          scaleFrom: i(.08, .14) * e.s,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: r(m.brasas),
          blend: `add`,
          depthScale: e.s
        })
      }
      for (let n = 0; n < l / 2; n++) o(a, e.x, e.y, e.s, {
        tinte: m.lengua,
        luz: m.luz,
        tam: .3,
        vida: .35,
        abre: t * 4
      });
      s(a, e.x, e.y - 6 * e.s, e.s, {
        n: Math.round(t / 6),
        tinte: m.hollin,
        alfa: .5,
        tam: t / 50,
        vel: 60,
        vida: .9
      })
    }
  },
  _ = {
    ...e,
    ...d,
    ...u(g)
  };
export {
  _ as
  default
};
