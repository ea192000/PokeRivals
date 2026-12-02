import {
  ct as e
} from "/js/rules/regions.js";
import {
  o as t,
  t as n
} from "/js/game/curves.js";
import {
  t as r
} from "/js/game/textures.js";
import {
  t as i
} from "/js/game/visual-random.js";
import {
  i as a
} from "/js/effects/air-blade-shapes.js";
import {
  n as o,
  t as s
} from "/js/effects/air-blade.js";
import {
  t as c
} from "/js/effects/body-shot.js";
import {
  t as l
} from "/js/effects/shot-particles.js";
import {
  n as u,
  s as d
} from "/js/effects/basics.js";
var f = {
    onda: 14085375,
    honda: 10473461,
    destello: 16777215
  },
  p = {
    cuerda: 24,
    cadaOnda: .03,
    remolino: 32,
    golpe: .4
  },
  m = class extends c {
    cola = p.golpe;
    cuchilla = this.pieza(new s);
    remolino = this.pieza(new o);
    proxOnda = 0;
    recorrido = 0;
    final = null;
    constructor(e, t) {
      super(e, t), e.fx.floor.addChild(this.remolino.mesh), e.fx.world.addChild(this.cuchilla.mesh)
    }
    enCarga(e, t) {
      t < 1 && Math.random() < .5 && l(this.ctx.fx, e.x + e.ax * 6 * e.s, e.y + e.ay * 6 * e.s, e.s, {
        tinte: f.onda,
        desde: .35,
        hasta: .08,
        vida: .08,
        alfa: .7,
        normal: !0
      })
    }
    alSalir(e) {
      let t = this.ctx.fx;
      l(t, e.x, e.y, e.s, {
        tinte: f.onda,
        desde: .1,
        hasta: .6,
        vida: .18,
        alfa: .85,
        normal: !0
      }), this.rayas(e, 8, 1)
    }
    enVuelo(e, i) {
      this.recorrido += i;
      let o = t(n(this.recorrido / .06)),
        s = a(this.regla.info.pos, this.regla.dir, p.cuerda, this.ctx.fx.camX);
      this.cuchilla.draw({
        x: e.x,
        y: e.y,
        axes: s,
        power: o,
        burst: 0,
        fade: 0,
        trail: .6 + .6 * o,
        time: this.time,
        alpha: 1
      }), this.time >= this.proxOnda && (this.proxOnda = this.time + p.cadaOnda, this.ctx.fx.particles.spawn({
        texture: r().ring,
        x: e.x - e.ax * 6 * e.s,
        y: e.y - e.ay * 6 * e.s,
        life: .26,
        scaleFrom: .22 * e.s,
        scaleTo: .58 * e.s,
        alphaFrom: .75,
        alphaTo: 0,
        tint: f.onda,
        blend: `normal`,
        rotation: e.ang,
        stretch: .38,
        depthScale: e.s
      })), Math.random() < .6 && this.rayas(e, 1, .7)
    }
    alGolpear(e) {
      this.reventar(e, 1), e.blanco && e.dano && e.blanco.flashTint(f.destello, .16), this.ctx.fx.shake(2.4, .1)
    }
    alDisipar(e) {
      this.reventar(e, .5)
    }
    esconder() {
      this.cuchilla.hide()
    }
    despues(e, t) {
      let r = this.final;
      if (!r) return;
      let i = n(t / p.golpe);
      this.remolino.draw(r.en, this.regla.dir, p.remolino * r.fuerza, this.ctx.fx.camX, i, this.time, 1 - i * i)
    }
    rayas(e, t, n) {
      let a = r();
      for (let r = 0; r < t; r++) {
        let t = i(-1, 1) * p.cuerda * .8 * e.s,
          r = i(250, 500) * e.s;
        this.ctx.fx.particles.spawn({
          texture: a.streak,
          x: e.x + e.nx * t,
          y: e.y + e.ny * t,
          vx: e.ax * r,
          vy: e.ay * r,
          drag: 6,
          life: i(.1, .18),
          scaleFrom: .14 * e.s,
          scaleTo: .05 * e.s,
          alphaFrom: n,
          alphaTo: 0,
          tint: f.destello,
          blend: `add`,
          faceVelocity: !0,
          stretch: 3,
          depthScale: e.s
        })
      }
    }
    reventar(e, t) {
      this.final = {
        en: e.en,
        fuerza: t
      };
      let n = this.ctx.fx;
      for (let r = 0; r < 3; r++) l(n, e.x, e.y, e.s, {
        tinte: r === 1 ? f.honda : f.onda,
        desde: .1 + r * .05,
        hasta: (.55 + r * .3) * t,
        vida: .18 + r * .08,
        alfa: .85 - r * .2,
        normal: !0
      });
      let a = r();
      for (let r = 0; r < 14 * t; r++) {
        let t = i(0, Math.PI * 2),
          r = i(200, 420) * e.s;
        n.particles.spawn({
          texture: a.streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * r,
          vy: Math.sin(t) * r * .7,
          drag: 7,
          life: i(.12, .22),
          scaleFrom: .16 * e.s,
          scaleTo: .04 * e.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: f.destello,
          blend: `add`,
          faceVelocity: !0,
          stretch: 3,
          depthScale: e.s
        })
      }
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
