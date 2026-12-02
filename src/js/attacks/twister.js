import {
  Zt as e,
  ja as t
} from "/js/rules/regions.js";
import {
  o as n,
  t as r
} from "/js/game/curves.js";
import {
  t as i
} from "/js/game/textures.js";
import {
  n as a,
  t as o
} from "/js/game/visual-random.js";
import {
  t as s
} from "/js/effects/body-shot.js";
import {
  n as c,
  s as l
} from "/js/effects/basics.js";
import {
  n as u
} from "/js/effects/dragon-tail-art.js";
import {
  t as d
} from "/js/effects/gust-art.js";
var f = {
    embudo: 11570431,
    vetas: [9392895, 11832575, 6961888],
    escamas: [4061915, 16731596, 9392895],
    polvo: 12098680
  },
  p = {
    ancho: 18,
    alto: 62,
    traga: .45,
    lleno: 1.35
  },
  m = class extends s {
    cola = p.traga;
    tornado = this.pieza(new d);
    acc = {
      veta: 0,
      polvo: 0
    };
    final = null;
    constructor(e, t) {
      super(e, t), this.tornado.mesh.tint = f.embudo, e.fx.world.addChild(this.tornado.mesh)
    }
    enCarga(e, t) {
      let r = this.regla.dir,
        i = this.regla.origen;
      this.dibujarEmbudo({
        x: i.x + r.x * 10,
        z: i.z + r.z * 10
      }, .25 + .75 * n(t), .6 + .4 * t, 0, 1)
    }
    enVuelo(e, t) {
      let n = this.dibujarEmbudo(this.regla.info.pos, 1, 1, -e.ax, 1),
        r = this.ctx.fx,
        s = i();
      for (this.acc.veta += t * 55; this.acc.veta >= 1;) {
        --this.acc.veta;
        let e = o(.1, .9),
          t = n.ancho * (.35 + .65 * e),
          i = o(0, Math.PI * 2),
          c = n.x + Math.cos(i) * t,
          l = n.y - e * n.alto + Math.sin(i) * t * .25,
          d = Math.sin(i) > 0;
        r.particles.spawn({
          texture: s.streak,
          x: c,
          y: l,
          vx: -Math.sin(i) * 160 * n.s,
          vy: -60 * n.s,
          drag: 4,
          life: o(.16, .26),
          scaleFrom: .16 * n.s,
          scaleTo: .04 * n.s,
          alphaFrom: d ? .9 : .45,
          alphaTo: 0,
          tint: a(f.vetas),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: n.s
        }), Math.random() < .12 && r.particles.spawn({
          texture: u(),
          x: c,
          y: l,
          vx: -Math.sin(i) * 120 * n.s,
          vy: -o(40, 90) * n.s,
          drag: 2,
          life: o(.35, .5),
          scaleFrom: .18 * n.s,
          scaleTo: .08 * n.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: a(f.escamas),
          blend: `normal`,
          rotation: o(0, 6.28),
          rotationSpeed: o(-10, 10),
          depthScale: n.s
        })
      }
      for (this.acc.polvo += t * 24; this.acc.polvo >= 1;) {
        --this.acc.polvo;
        let t = o(0, Math.PI * 2);
        r.smoke.spawn({
          texture: s.puff,
          x: n.x + Math.cos(t) * n.ancho * .5,
          y: n.y + Math.sin(t) * 3 * n.s,
          vx: -Math.sin(t) * 50 * n.s - e.ax * 30 * n.s,
          vy: -o(10, 30) * n.s,
          drag: 2,
          life: o(.4, .6),
          scaleFrom: .18 * n.s,
          scaleTo: .42 * n.s,
          alphaFrom: .4,
          alphaTo: 0,
          tint: f.polvo,
          rotation: o(0, 6.28),
          rotationSpeed: 2,
          depthScale: n.s
        })
      }
    }
    alGolpear(e) {
      this.final = {
        en: e.en,
        fuerza: 1
      }, this.escamas(e, 14), e.blanco && e.dano && e.blanco.flashTint(14140671, .2)
    }
    alDisipar(e) {
      this.final = {
        en: e.en,
        fuerza: .7
      }, this.escamas(e, 5)
    }
    esconder() {}
    despues(e, t) {
      let i = this.final;
      if (!i) {
        this.tornado.hide();
        return
      }
      let a = r(t / p.traga);
      a >= 1 ? this.tornado.hide() : this.dibujarEmbudo(i.en, 1 + (p.lleno - 1) * n(Math.min(1, a * 3)) * i.fuerza, 1 - a, 0, 1 - a * a)
    }
    dibujarEmbudo(e, n, r, i, a) {
      let o = t(e.x, e.z, this.ctx.fx.camX),
        s = p.ancho * o.scale * n,
        c = p.alto * o.scale * Math.min(1.15, n);
      return this.tornado.draw({
        bx: o.sx,
        by: o.sy,
        alto: c,
        ancho: s,
        lean: i * s * .35,
        time: this.time,
        power: r,
        alpha: a
      }), {
        x: o.sx,
        y: o.sy,
        s: o.scale,
        ancho: s,
        alto: c
      }
    }
    escamas(e, t) {
      for (let n = 0; n < t; n++) {
        let t = -Math.PI / 2 + o(-1.2, 1.2),
          n = o(100, 240) * e.s;
        this.ctx.fx.particles.spawn({
          texture: u(),
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n,
          gravity: 300 * e.s,
          drag: 1.4,
          life: o(.45, .7),
          scaleFrom: .26 * e.s,
          scaleTo: .1 * e.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: a(f.escamas),
          blend: `normal`,
          rotation: o(0, 6.28),
          rotationSpeed: o(-10, 10),
          depthScale: e.s
        })
      }
    }
  },
  h = {
    ...e,
    ...l,
    ...c(m)
  };
export {
  h as
  default
};
