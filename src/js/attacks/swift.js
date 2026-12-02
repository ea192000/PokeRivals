import {
  ln as e
} from "/js/rules/regions.js";
import {
  o as t
} from "/js/game/curves.js";
import {
  s as n
} from "/js/engine/filter.js";
import {
  t as r
} from "/js/game/textures.js";
import {
  n as i,
  t as a
} from "/js/game/visual-random.js";
import {
  t as o
} from "/js/effects/body-shot.js";
import {
  t as s
} from "/js/effects/shot-particles.js";
import {
  n as c,
  s as l
} from "/js/effects/basics.js";
import {
  r as u
} from "/js/effects/play-rough-art.js";
import {
  t as d
} from "/js/effects/fly-art.js";
var f = {
    oro: 16765498,
    amarillo: 16773280,
    blanco: 16777215,
    estela: 16773808
  },
  p = {
    estrellas: 5,
    tam: .6,
    atraso: .035,
    abre: 7
  },
  m = class extends o {
    cola = .1;
    estrellas;
    estela = this.pieza(new d);
    huellas = [];
    constructor(e, t) {
      super(e, t), this.estela.mesh.tint = f.estela, e.fx.world.addChild(this.estela.mesh), this.estrellas = Array.from({
        length: p.estrellas
      }, (t, r) => {
        let i = this.pieza(new n(u())),
          o = this.pieza(new n(u()));
        for (let e of [i, o]) e.anchor.set(.5), e.visible = !1;
        return i.tint = r % 2 ? f.amarillo : f.oro, o.tint = f.blanco, o.blendMode = `add`, e.fx.world.addChild(i, o), {
          cuerpo: i,
          luz: o,
          giro: a(0, 6.28),
          lado: (r % 2 ? 1 : -1) * (.4 + .6 * Math.random())
        }
      })
    }
    enCarga(e, n) {
      this.ponerEstrella(0, e.x, e.y, e.s * (.4 + .6 * t(n)), 1)
    }
    enVuelo(e) {
      this.huellas.unshift({
        t: this.time,
        p: e
      });
      let t = p.atraso * p.estrellas + .05;
      for (; this.huellas.length > 2 && (this.huellas[this.huellas.length - 1]?.t ?? this.time) < this.time - t;) this.huellas.pop();
      let n = this.enPantalla(this.regla.origen);
      if (this.estela.draw({
          tx: n.x,
          ty: n.y,
          hx: e.x,
          hy: e.y,
          half: 8 * e.s,
          nose: .4,
          tail: 0,
          time: this.time,
          alpha: .9
        }), this.estrellas.forEach((e, t) => {
          let n = this.huellaA(this.time - t * p.atraso);
          if (!n) {
            e.cuerpo.visible = !1, e.luz.visible = !1;
            return
          }
          let r = Math.sin(this.time * 14 + t * 1.9) * p.abre * e.lado * n.s;
          this.ponerEstrella(t, n.x + n.nx * r, n.y + n.ny * r, n.s * (1 - t * .08), 1)
        }), Math.random() < .6) {
        let t = r();
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: e.x + a(-8, 8) * e.s,
          y: e.y + a(-8, 8) * e.s,
          vx: -e.ax * 60 * e.s,
          vy: -e.ay * 60 * e.s,
          drag: 3,
          life: a(.2, .35),
          scaleFrom: .12 * e.s,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i([f.amarillo, f.blanco]),
          blend: `add`,
          rotationSpeed: 6,
          depthScale: e.s
        })
      }
    }
    alGolpear(e) {
      this.reventar(e, 1), e.blanco && e.dano && e.blanco.flashTint(f.amarillo, .16)
    }
    alDisipar(e) {
      this.reventar(e, .5)
    }
    esconder() {
      this.estela.hide();
      for (let e of this.estrellas) e.cuerpo.visible = !1, e.luz.visible = !1
    }
    ponerEstrella(e, t, n, r, i) {
      let a = this.estrellas[e];
      if (!a) return;
      let o = a.giro + this.time * 9 * (e % 2 ? -1 : 1),
        s = p.tam * r;
      a.cuerpo.visible = !0, a.cuerpo.position.set(t, n), a.cuerpo.rotation = o, a.cuerpo.scale.set(s), a.cuerpo.alpha = i, a.luz.visible = !0, a.luz.position.set(t, n), a.luz.rotation = o, a.luz.scale.set(s * .55), a.luz.alpha = .9 * i
    }
    huellaA(e) {
      let t = this.huellas;
      for (let n = 0; n < t.length - 1; n++) {
        let r = t[n],
          i = t[n + 1];
        if (i.t <= e) {
          let t = r.t > i.t ? (e - i.t) / (r.t - i.t) : 0;
          return {
            ...r.p,
            x: i.p.x + (r.p.x - i.p.x) * t,
            y: i.p.y + (r.p.y - i.p.y) * t,
            s: i.p.s + (r.p.s - i.p.s) * t
          }
        }
      }
      return e >= (t[0]?.t ?? 1 / 0) ? t[0]?.p ?? null : null
    }
    reventar(e, t) {
      let n = this.ctx.fx;
      for (let r = 0; r < 14 * t; r++) {
        let t = a(0, Math.PI * 2),
          o = a(90, 240) * e.s;
        n.particles.spawn({
          texture: u(),
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * o,
          vy: Math.sin(t) * o - 30 * e.s,
          drag: 2.5,
          life: a(.35, .55),
          scaleFrom: .28 * e.s,
          scaleTo: .06 * e.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i([f.oro, f.amarillo, f.blanco]),
          blend: r % 3 == 0 ? `add` : `normal`,
          rotation: a(0, 6.28),
          rotationSpeed: a(-10, 10),
          depthScale: e.s
        })
      }
      s(n, e.x, e.y, e.s, {
        tinte: f.amarillo,
        desde: .15,
        hasta: .8 * t,
        vida: .22,
        alfa: .85
      })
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
