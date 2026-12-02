import {
  mt as e
} from "/js/rules/regions.js";
import {
  t
} from "/js/game/textures.js";
import {
  n,
  t as r
} from "/js/game/visual-random.js";
import {
  t as i
} from "/js/effects/body-shot.js";
import {
  i as a,
  n as o,
  o as s,
  r as c,
  t as l
} from "/js/effects/shot-particles.js";
import {
  i as u,
  n as d,
  r as f
} from "/js/effects/rock-mesh.js";
import {
  n as p,
  s as m
} from "/js/effects/basics.js";
var h = {
    aura: 16756784,
    luz: 16773312,
    motas: [16769162, 16765803, 16774872],
    piedra: [11569754, 9071172, 13148272],
    polvo: 12098164
  },
  g = [{
    atras: 0,
    lado: 0,
    sube: 0,
    radio: 11,
    semilla: 3,
    desdeX: 18,
    desdeY: 4
  }, {
    atras: 21,
    lado: -17,
    sube: 8,
    radio: 8,
    semilla: 11,
    desdeX: -22,
    desdeY: 6
  }, {
    atras: 19,
    lado: 16,
    sube: -6,
    radio: 7.5,
    semilla: 23,
    desdeX: 6,
    desdeY: -8
  }, {
    atras: 38,
    lado: 2,
    sube: 3,
    radio: 6,
    semilla: 37,
    desdeX: -8,
    desdeY: 10
  }],
  _ = class extends i {
    cola = .2;
    rocas;
    acc = 0;
    constructor(e, t) {
      super(e, t), this.rocas = g.map(e => ({
        malla: this.pieza(new d(f(`roca`, e.semilla))),
        aura: this.pieza(o(h.aura, !0)),
        luz: this.pieza(o(h.luz, !1)),
        giro: r(0, 6.28)
      }));
      for (let t of this.rocas) e.fx.world.addChild(t.aura, t.malla.mesh, t.luz)
    }
    enCarga(e, t) {
      let n = this.caster.feetScreenPoint,
        r = e.s,
        i = t * t * (3 - 2 * t);
      g.forEach((a, o) => {
        let s = this.rocas[o],
          c = a.radio * r,
          l = n.x + a.desdeX * r,
          u = n.y + a.desdeY * r,
          d = this.lugar(e, a),
          f = l + (d.x - l) * i,
          p = u + c + (d.y - u - c) * i;
        this.dibujarRoca(s, a, f, p, u, c, .4 + .6 * t, 1 - i)
      })
    }
    enVuelo(e, i) {
      let o = e.s,
        s = e.y + this.altura * o;
      g.forEach((t, n) => {
        let r = this.lugar(e, t);
        this.dibujarRoca(this.rocas[n], t, r.x, r.y, s, t.radio * o, 1, 0)
      });
      let c = this.ctx.fx,
        l = t();
      for (this.acc += i * 50; this.acc >= 1;) {
        --this.acc;
        let t = n(g),
          i = this.lugar(e, t);
        Math.random() < .8 ? c.particles.spawn({
          texture: l.spark,
          x: i.x + r(-6, 6) * o,
          y: i.y + r(-6, 6) * o,
          vx: -e.ax * r(20, 60) * o,
          vy: -r(20, 60) * o,
          drag: 2,
          life: r(.3, .55),
          scaleFrom: r(.06, .1) * o,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: n(h.motas),
          blend: `add`,
          rotationSpeed: r(-6, 6),
          depthScale: o
        }) : a(c, i.x - e.ax * t.radio * o, i.y, o, {
          n: 1,
          tinte: h.polvo,
          alfa: .35,
          tam: .3,
          vel: 10,
          vida: .5
        })
      }
    }
    alGolpear(e) {
      this.reventar(e, 1), e.blanco && e.dano && e.blanco.flashTint(16765803, .2), this.ctx.fx.shake(2.6, .12)
    }
    alDisipar(e) {
      this.reventar(e, .6)
    }
    esconder() {
      for (let e of this.rocas) e.malla.hide(), e.aura.visible = !1, e.luz.visible = !1
    }
    lugar(e, t) {
      let n = Math.sin(this.time * 13 + t.semilla) * 1.2 * e.s,
        r = t.lado * e.s + n;
      return {
        x: e.x - e.ax * t.atras * e.s + e.nx * r,
        y: e.y - e.ay * t.atras * e.s + e.ny * r - t.sube * e.s
      }
    }
    dibujarRoca(e, t, n, r, i, a, o, c) {
      let l = u(e.giro + this.time * 1.4, this.time * (3 + t.semilla * .05) + e.giro);
      e.malla.draw({
        floorX: n,
        floorY: i,
        unit: a,
        height: i - r,
        rot: l,
        soil: .7 * c,
        dust: .5,
        flash: .08 * o
      });
      let d = .85 + .15 * Math.sin(this.time * 9 + t.semilla);
      s(e.aura, n, r, a * 2.8 * d, .75 * o), s(e.luz, n, r, a * 1.9 * d, .35 * o)
    }
    reventar(e, i) {
      let o = this.ctx.fx;
      c(o, e.x, e.y, e.s, {
        n: Math.round(16 * i),
        ang: e.ang + Math.PI,
        abre: 1.8,
        vel: [70, 220],
        tam: .4,
        tintes: h.piedra,
        roca: !0,
        vida: .6
      }), l(o, e.x, e.y, e.s, {
        tinte: h.aura,
        desde: .2,
        hasta: .85 * i,
        vida: .3,
        alfa: .9,
        normal: !0
      }), l(o, e.x, e.y, e.s, {
        tinte: h.luz,
        desde: .1,
        hasta: .55 * i,
        vida: .22,
        alfa: .6
      }), a(o, e.x, e.y, e.s, {
        n: Math.round(6 * i),
        tinte: h.polvo,
        alfa: .45,
        tam: .5,
        vel: 60,
        vida: .6
      });
      let s = t();
      for (let t = 0; t < 16 * i; t++) {
        let t = r(0, Math.PI * 2),
          i = r(60, 200) * e.s;
        o.particles.spawn({
          texture: s.spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * i,
          vy: Math.sin(t) * i,
          drag: 2.5,
          life: r(.3, .5),
          scaleFrom: .12 * e.s,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: n(h.motas),
          blend: `add`,
          rotationSpeed: r(-8, 8),
          depthScale: e.s
        })
      }
    }
  },
  v = {
    ...e,
    ...m,
    ...p(_)
  };
export {
  v as
  default
};
