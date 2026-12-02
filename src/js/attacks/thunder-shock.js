import {
  xn as e
} from "/js/rules/regions.js";
import {
  t
} from "/js/game/curves.js";
import {
  l as n
} from "/js/engine/filter.js";
import {
  t as r
} from "/js/game/textures.js";
import {
  t as i
} from "/js/game/visual-random.js";
import {
  n as a
} from "/js/game/electric-arcs.js";
import {
  t as o
} from "/js/effects/body-shot.js";
import {
  n as s,
  o as c
} from "/js/effects/shot-particles.js";
import {
  n as l,
  s as u
} from "/js/effects/basics.js";
var d = {
    amarillo: 16773754,
    oro: 16765498,
    blanco: 16777215
  },
  f = {
    ancho: 9,
    anchoChico: 4,
    salta: 30,
    descarga: .22
  },
  p = class extends o {
    cola = f.descarga + .05;
    capa = new n;
    arcos;
    punta = this.pieza(s(d.amarillo, !1));
    boca = this.pieza(s(d.oro, !1));
    bocaEn = null;
    final = null;
    constructor(e, t) {
      super(e, t), this.arcos = new a(this.capa, 8), this.pieza({
        destroy: () => {
          this.arcos.destroy(), this.capa.destroy()
        }
      }), e.fx.world.addChild(this.capa, this.boca, this.punta)
    }
    enCarga(e, t) {
      if (this.bocaEn = e, c(this.boca, e.x, e.y, 14 * e.s * (.5 + .5 * t), .8), this.arcos.begin(Math.floor(this.time * f.salta)), Math.random() < .6) {
        let t = i(0, Math.PI * 2);
        this.arcos.drawNext({
          ax: e.x,
          ay: e.y,
          bx: e.x + Math.cos(t) * 14 * e.s,
          by: e.y + Math.sin(t) * 10 * e.s,
          half: f.anchoChico * e.s,
          stroke: .8
        })
      }
    }
    enVuelo(e) {
      let t = this.enPantalla(this.regla.origen);
      this.bocaEn = t;
      let n = this.ctx.fx;
      this.arcos.begin(Math.floor(this.time * f.salta)), this.arcos.drawNext({
        ax: t.x,
        ay: t.y,
        bx: e.x,
        by: e.y,
        half: f.ancho * e.s,
        stroke: .85 + .15 * Math.random()
      });
      for (let t = 0; t < 2; t++) {
        let t = e.ang + i(-.9, .9),
          n = i(10, 20) * e.s;
        this.arcos.drawNext({
          ax: e.x,
          ay: e.y,
          bx: e.x + Math.cos(t) * n,
          by: e.y + Math.sin(t) * n,
          half: f.anchoChico * e.s,
          stroke: .7
        })
      }
      if (c(this.boca, t.x, t.y, 12 * t.s, .7), c(this.punta, e.x, e.y, 13 * e.s, .75), Math.random() < .7) {
        let t = r();
        n.particles.spawn({
          texture: t.spark,
          x: e.x + i(-6, 6) * e.s,
          y: e.y + i(-6, 6) * e.s,
          vx: i(-80, 80) * e.s,
          vy: i(-80, 40) * e.s,
          drag: 3,
          life: i(.1, .2),
          scaleFrom: .1 * e.s,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? d.amarillo : d.blanco,
          blend: `add`,
          depthScale: e.s
        })
      }
    }
    alGolpear(e) {
      this.final = {
        f: e,
        desde: this.bocaEn ?? this.enPantalla(this.regla.origen)
      }, e.blanco && e.dano && e.blanco.flashTint(d.amarillo, .2), this.ctx.fx.flash(d.amarillo, .1, .08), this.ctx.fx.shake(2.2, .1)
    }
    alDisipar(e) {
      this.final = {
        f: e,
        desde: this.bocaEn ?? this.enPantalla(this.regla.origen)
      }
    }
    esconder() {
      this.arcos.begin(), this.boca.visible = !1, this.punta.visible = !1
    }
    despues(e, n) {
      let r = this.final;
      if (this.arcos.begin(Math.floor(this.time * f.salta)), !r) return;
      let a = t(n / f.descarga);
      if (a >= 1) return;
      let {
        f: o,
        desde: s
      } = r, l = !!o.blanco;
      if (this.arcos.drawNext({
          ax: s.x,
          ay: s.y,
          bx: o.x,
          by: o.y,
          half: f.ancho * o.s * (l ? 1.3 : .9),
          stroke: (1 - a) * (l ? 1 : .6)
        }), l) {
        for (let e = 0; e < 3; e++) {
          let e = i(0, Math.PI * 2),
            t = i(10, 22) * o.s;
          this.arcos.drawNext({
            ax: o.x,
            ay: o.y,
            bx: o.x + Math.cos(e) * t,
            by: o.y + Math.sin(e) * t * .8,
            half: f.anchoChico * o.s,
            stroke: 1 - a
          })
        }
        c(this.punta, o.x, o.y, 22 * o.s * (1 - .5 * a), .8 * (1 - a))
      }
    }
  },
  m = {
    ...e,
    ...u,
    ...l(p)
  };
export {
  m as
  default
};
