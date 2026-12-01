import { e3_icicle as e } from "./regiones-Cx0SmwiM.js";
import { ja as t } from "./regiones-Cx0SmwiM.js";
import { a as n } from "./curvas-BnplgdOw.js";
import { s as r } from "./Filter-DcApWjwm.js";
import { t as i } from "./textures-B2S6_JIH.js";
import { t as a } from "./azarDeVista-fzsAg90c.js";
import { d as o, t as s, u as c } from "./iceShapes-DgermMYV.js";
import { t as l } from "./iceBlock-Bq7E_6de.js";
import { a as u, i as d, o as f, t as p } from "./iceShards-DbjfJ7lW.js";
import { n as m, r as h, t as g } from "./rafagaDeProyectiles-tfsJZe-3.js";
import { t as _ } from "./iceShardShapes-Dg7N3rmu.js";
var v = {
  punta: 5.2,
  base: 2.1
};

function y(e) {
  let t = () => (e() - .5) * .16,
    n = [{
      x: v.punta,
      y: t() * .3
    }, {
      x: 2.2 + t(),
      y: -.5 + t() * .5
    }, {
      x: .2 + t(),
      y: -.95
    }, {
      x: -v.base * .7 + t(),
      y: -1 + t()
    }, {
      x: -v.base,
      y: -.3 + t()
    }, {
      x: -v.base * .85 + t(),
      y: .55 + t()
    }, {
      x: -.4 + t(),
      y: 1
    }, {
      x: 2.4 + t(),
      y: .45 + t() * .5
    }];
  return o(n)
}
var b = {
    radio: 8,
    sobre: 26,
    separacion: 11,
    abanico: .12,
    hilos: 60,
    bruma: 18,
    cola: .7
  },
  x = class extends h {
    cola = b.cola;
    lanzas;
    constructor(e, t) {
      super(e, t);
      let n = i();
      this.lanzas = t.proyectiles.map(() => {
        let t = new r(n.glow);
        t.anchor.set(.5), t.tint = 1845818, t.visible = !1, e.fx.floor.addChild(t);
        let i = this.pieza(new l);
        return e.fx.world.addChild(i.mesh), {
          block: i,
          sombra: t,
          forma: y(Math.random),
          acc: {
            hilos: 0,
            bruma: 0
          }
        }
      }), this.caster.flashTint(13627391, .12)
    }
    destroy() {
      super.destroy();
      for (let e of this.lanzas) e.sombra.destroy()
    }
    lugarEnTanda(e, t) {
      let n = this.enPantalla(this.boca, this.altura + b.sobre),
        r = e - (t - 1) / 2,
        i = r * b.separacion * n.s,
        a = Math.abs(r) * 4 * n.s,
        o = n.ang + r * b.abanico * (n.nx < 0 ? -1 : 1);
      return {
        ...n,
        x: n.x - n.ax * a + n.nx * i * .6,
        y: n.y - n.ay * a + Math.abs(r) * 3 * n.s - i * .25,
        ang: o,
        ax: Math.cos(o),
        ay: Math.sin(o)
      }
    }
    dibujarEnTanda(e, t, r) {
      let i = this.lanzas[e.i];
      if (!i) return;
      let a = n(Math.max(0, Math.min(1, t.forma)), 1.6);
      this.dibujarLanza(i, t, Math.max(.05, a), 0, Math.min(1, t.forma * 3), t.acorte), i.block.mesh.zIndex = this.caster.container.zIndex + .01, i.sombra.visible = !1, t.forma > .05 && t.forma < .99 && Math.random() < r * 22 && (d(this.ctx.fx.smoke, t.x, t.y + 4 * t.s, t.s, 1, 8), f(this.ctx.fx.particles, t.x, t.y, t.s, 1, 30))
    }
    dibujarEnVuelo(e, n, r) {
      let i = this.lanzas[e.i];
      if (!i) return;
      this.dibujarLanza(i, n, 1, 0, 1, this.escorzo(e.pos));
      let a = t(e.pos.x, e.pos.z, this.ctx.fx.camX);
      i.block.mesh.zIndex = a.sy, this.sombra(i, a.sx, a.sy, a.scale, 1), this.estela(i, n, r)
    }
    alSalir(e, t) {
      f(this.ctx.fx.particles, t.x, t.y, t.s, 5, 120), d(this.ctx.fx.smoke, t.x, t.y, t.s, 2, 8)
    }
    alGolpear(e, t) {
      let n = this.ctx.fx;
      u(n.particles, {
        x: t.x,
        y: t.y,
        s: t.s,
        count: 11,
        dirX: -t.ax,
        dirY: -t.ay,
        bias: .35,
        speed: 210,
        size: .42
      }), f(n.particles, t.x, t.y, t.s, 7, 140), d(n.smoke, t.x, t.y, t.s, 3, 12), n.particles.spawn({
        texture: i().glow,
        x: t.x,
        y: t.y,
        life: .12,
        scaleFrom: .2 * t.s,
        scaleTo: .55 * t.s,
        alphaFrom: .75,
        alphaTo: 0,
        tint: p.light,
        blend: `add`,
        depthScale: t.s
      }), t.blanco && t.dano && t.blanco.flashTint(12118271, .1), n.shake(1.4, .06);
      let r = this.lanzas[e.i];
      r && (r.sombra.visible = !1)
    }
    alDisipar(e, n) {
      let r = t(n.en.x, n.en.z, this.ctx.fx.camX);
      u(this.ctx.fx.particles, {
        x: r.sx,
        y: r.sy - 2 * r.scale,
        s: r.scale,
        count: 8,
        dirX: n.ax,
        dirY: -.6,
        bias: .3,
        speed: 150,
        size: .36
      }), d(this.ctx.fx.smoke, r.sx, r.sy, r.scale, 2, 10);
      let i = this.lanzas[e.i];
      i && (i.sombra.visible = !1)
    }
    esconder(e) {
      this.lanzas[e.i]?.block.hide()
    }
    dibujarLanza(e, t, n, r, i, a) {
      let o = s(_(e.forma, a), {
        x: t.ax,
        y: t.ay
      }, b.radio * n);
      e.block.setShape(o, c(o), []), e.block.draw({
        cx: t.x,
        cy: t.y,
        scaleX: t.s,
        scaleY: t.s,
        solid: 1,
        frost: .25,
        time: this.time * 3,
        grow: 1,
        damage: 0,
        flash: r,
        alpha: i
      })
    }
    escorzo(e) {
      let n = this.ctx.fx.camX,
        r = this.regla.dir,
        i = t(e.x, e.z, n),
        a = t(e.x + r.x * 10, e.z + r.z * 10, n);
      return Math.min(1, Math.hypot(a.sx - i.sx, a.sy - i.sy) / (i.scale * 10))
    }
    sombra(e, t, n, r, i) {
      e.sombra.visible = i > 0, e.sombra.position.set(t, n), e.sombra.scale.set(b.radio * 4.5 * r / 128, b.radio * 1.1 * r / 128), e.sombra.alpha = .28 * i
    }
    estela(e, t, n) {
      let r = i(),
        o = b.radio * t.s,
        s = {
          x: t.x - t.ax * o * 2.2,
          y: t.y - t.ay * o * 2.2
        };
      for (e.acc.hilos += n * b.hilos; e.acc.hilos >= 1;) {
        --e.acc.hilos;
        let n = a(-.6, .6) * o,
          i = a(60, 140) * t.s;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: s.x + t.nx * n,
          y: s.y + t.ny * n,
          vx: -t.ax * i,
          vy: -t.ay * i,
          drag: 4,
          life: a(.14, .24),
          scaleFrom: .26 * t.s,
          scaleTo: .05 * t.s,
          alphaFrom: .75,
          alphaTo: 0,
          tint: Math.random() < .5 ? p.light : p.mid,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: t.s
        })
      }
      for (e.acc.bruma += n * b.bruma; e.acc.bruma >= 1;) --e.acc.bruma, d(this.ctx.fx.smoke, s.x, s.y, t.s, 1, 6)
    }
  },
  S = {
    ...e,
    ...m,
    ...g(x)
  };
export {
  S as
  default
};