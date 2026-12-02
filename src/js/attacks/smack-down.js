import {
  w as e
} from "/js/engine/canvas-pool.js";
import {
  ja as t,
  k as n
} from "/js/rules/regions.js";
import {
  l as r,
  o as i
} from "/js/game/curves.js";
import {
  l as a,
  s as o
} from "/js/engine/filter.js";
import {
  t as s
} from "/js/game/textures.js";
import {
  n as c,
  t as l
} from "/js/game/visual-random.js";
import {
  t as u
} from "/js/effects/body-shot.js";
import {
  i as d,
  r as f
} from "/js/effects/shot-particles.js";
import {
  n as p,
  t as m
} from "/js/effects/rock-art.js";
import {
  i as h,
  n as g,
  r as _
} from "/js/effects/rock-mesh.js";
import {
  n as v,
  s as y
} from "/js/effects/basics.js";
import {
  t as b
} from "/js/effects/ground-break-art.js";
import {
  n as x,
  r as S
} from "/js/effects/rock-debris.js";
var C = {
    rock: 11,
    spin: 16,
    adelante: 22,
    caida: .14,
    alturaDelPorrazo: 90,
    marca: 1.5,
    marcaFade: .5,
    cola: 1.5,
    gravity: 1100,
    bounce: .34
  },
  w = class extends u {
    cola = C.cola;
    seed = Math.floor(Math.random() * 1e3);
    roca;
    piso;
    astillas = new a;
    cuerpos = [];
    origen;
    rot = Math.random() * 6.28;
    acc = {
      polvo: 0,
      hilo: 0
    };
    derribo = null;
    constructor(e, t) {
      super(e, t);
      let {
        pos: n
      } = t.caster;
      this.origen = {
        x: n.x + t.dir.x * C.adelante,
        z: n.z + t.dir.z * C.adelante
      }, this.roca = this.pieza(new g(_(`roca`, this.seed))), this.piso = this.pieza(new b), e.fx.floor.addChild(this.piso.mesh), e.fx.world.addChild(this.roca.mesh, this.astillas), this.arranque()
    }
    destroy() {
      super.destroy(), this.astillas.destroy({
        children: !0
      })
    }
    alFase(e) {
      e.nombre === `derriba` && e.a && (this.derribo = {
        a: e.a,
        en: e.a.pos,
        desde: C.alturaDelPorrazo,
        t: this.time
      }, this.porrazo(this.derribo)), super.alFase(e)
    }
    enCarga(e, n, r) {
      this.rot += C.spin * .4 * r;
      let a = t(this.origen.x, this.origen.z, this.ctx.fx.camX),
        o = a.scale,
        s = i(n),
        c = C.rock * o * (.45 + .55 * s),
        l = a.sx + (e.x - a.sx) * s,
        u = a.sy + c + (e.y - a.sy - c) * s;
      this.roca.draw({
        floorX: l,
        floorY: a.sy,
        unit: c,
        height: a.sy - u,
        rot: h(this.rot * .5, this.rot),
        soil: .8 * (1 - s),
        dust: .5
      }), this.pasoDeCuerpos(r), this.dibujarPiso()
    }
    enVuelo(e, t) {
      this.rot += C.spin * t;
      let n = e.s,
        r = C.rock * n,
        i = e.y + this.altura * n;
      this.roca.draw({
        floorX: e.x,
        floorY: i,
        unit: r,
        height: i - e.y,
        rot: h(this.rot * .35 + e.ang, this.rot),
        dust: .4
      });
      let a = this.ctx.fx,
        o = s();
      for (this.acc.hilo += t * 46; this.acc.hilo >= 1;) {
        --this.acc.hilo;
        let t = l(-.9, .9) * r;
        a.particles.spawn({
          texture: o.streak,
          x: e.x - e.ax * r * 1.2 + e.nx * t,
          y: e.y - e.ay * r * 1.2 + e.ny * t,
          vx: -e.ax * 90 * n,
          vy: -e.ay * 90 * n,
          drag: 7,
          life: l(.09, .15),
          scaleFrom: .26 * n * e.acorte,
          scaleTo: .06 * n,
          alphaFrom: .42,
          alphaTo: 0,
          tint: 16774886,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: n
        })
      }
      for (this.acc.polvo += t * 40; this.acc.polvo >= 1;) --this.acc.polvo, a.smoke.spawn({
        texture: o.puff,
        x: e.x - e.ax * r + l(-.5, .5) * r,
        y: e.y - e.ay * r + l(-.5, .5) * r,
        vx: -e.ax * 30 * n,
        vy: 8 * n,
        drag: 2,
        life: l(.25, .45),
        scaleFrom: .1 * n,
        scaleTo: l(.22, .32) * n,
        alphaFrom: .45,
        alphaTo: 0,
        tint: Math.random() < .3 ? m.dustDark : m.dust,
        rotation: l(0, 6.28),
        rotationSpeed: l(-1, 1),
        depthScale: n
      });
      this.pasoDeCuerpos(t), this.dibujarPiso()
    }
    alGolpear(e) {
      this.reventar(e, 1), e.blanco && e.dano && e.blanco.flashTint(14076077, .14), this.ctx.fx.shake(this.derribo ? 5.5 : 3, this.derribo ? .2 : .1)
    }
    alDisipar(e) {
      this.reventar(e, .55)
    }
    esconder() {
      this.roca.hide()
    }
    despues(e, t) {
      this.pasoDeCuerpos(e), this.dibujarPiso(), this.derribo && this.columna(this.derribo, e)
    }
    reventar(e, t) {
      let n = this.ctx.fx;
      f(n, e.x, e.y, e.s, {
        n: Math.round(14 * t),
        ang: e.ang + Math.PI,
        abre: 2,
        vel: [80, 230],
        tam: .38,
        tintes: m.tones,
        roca: !0,
        vida: .55
      }), d(n, e.x, e.y, e.s, {
        n: Math.round(6 * t),
        tinte: m.dust,
        alfa: .5,
        tam: .45,
        vel: 50,
        vida: .55
      })
    }
    porrazo(e) {
      let n = t(e.en.x, e.en.z, this.ctx.fx.camX),
        r = n.scale;
      this.grava(e.en, 12, 1.1);
      let i = s(),
        a = this.ctx.fx;
      for (let e = 0; e < 16; e++) {
        let t = e / 16 * Math.PI * 2 + l(0, .4),
          o = Math.sin(t) < -.2;
        (o ? a.particles : a.smoke).spawn({
          texture: i.puff,
          x: n.sx + Math.cos(t) * 6 * r,
          y: n.sy + Math.sin(t) * 3 * r,
          vx: Math.cos(t) * l(90, 150) * r,
          vy: Math.sin(t) * l(40, 70) * r - 10 * r,
          drag: 3.2,
          life: l(.5, .8),
          scaleFrom: .16 * r,
          scaleTo: l(.4, .55) * r,
          alphaFrom: o ? .5 : .7,
          alphaTo: 0,
          tint: Math.random() < .35 ? m.dustDark : m.dust,
          rotation: l(0, 6.28),
          rotationSpeed: l(-1.5, 1.5),
          depthScale: r
        })
      }
      e.a.flashTint(12101776, .2)
    }
    columna(e, n) {
      let r = this.time - e.t;
      if (r > C.caida) return;
      let i = t(e.en.x, e.en.z, this.ctx.fx.camX),
        a = i.scale,
        o = s(),
        u = Math.max(1, Math.round(n * 160));
      for (let t = 0; t < u; t++) {
        let t = e.desde * a * l(.2, 1) * (1 - r / C.caida);
        this.ctx.fx.particles.spawn({
          texture: o.streak,
          x: i.sx + l(-7, 7) * a,
          y: i.sy - t,
          vx: 0,
          vy: 520 * a,
          drag: 1,
          life: Math.min(.12, Math.max(.03, t / (520 * a))),
          scaleFrom: .34 * a,
          scaleTo: .1 * a,
          alphaFrom: .55,
          alphaTo: 0,
          tint: c([m.dust, 16774886, m.dustDark]),
          faceVelocity: !0,
          stretch: 3.2,
          depthScale: a
        })
      }
    }
    arranque() {
      this.grava(this.origen, 5, .55);
      let e = t(this.origen.x, this.origen.z, this.ctx.fx.camX);
      d(this.ctx.fx, e.sx, e.sy - 2 * e.scale, e.scale, {
        n: 3,
        tinte: m.dust,
        alfa: .45,
        tam: .35,
        vel: 18,
        vida: .5
      })
    }
    grava(t, n, r) {
      let i = p();
      for (let a = 0; a < n; a++) {
        let n = Math.random() * Math.PI * 2,
          a = l(60, 170) * r,
          s = new o(c(i) ?? e.WHITE);
        s.anchor.set(.5), this.astillas.addChild(s), this.cuerpos.push({
          x: t.x + Math.cos(n) * 4,
          z: t.z + Math.sin(n) * 4,
          h: 2,
          vx: Math.cos(n) * a,
          vz: Math.sin(n) * a,
          vh: l(140, 320) * r,
          rot: l(0, 6.28),
          spin: l(-8, 8),
          age: 0,
          life: l(.5, .85),
          size: l(1.4, 3),
          bounces: 0,
          sprite: s
        })
      }
    }
    pasoDeCuerpos(e) {
      let t = this.ctx.fx.camX;
      for (let n = this.cuerpos.length - 1; n >= 0; n--) {
        let r = this.cuerpos[n];
        S(r, e, C, () => void 0) ? x(r, t) : (r.sprite?.destroy(), this.cuerpos.splice(n, 1))
      }
    }
    dibujarPiso() {
      let e = [],
        t = Math.min(1, this.time / .12),
        n = 1 - r(this.time, .5, .95);
      e.push({
        at: this.origen,
        radius: C.rock * 1.2,
        open: i(t),
        crater: .45 * t,
        heave: t,
        glow: 1 - .7 * t,
        seed: this.seed * .13,
        fade: n
      });
      let a = this.derribo;
      if (a) {
        let t = this.time - a.t,
          n = i(r(t, 0, .1)),
          o = 1 - r(t, C.marca - C.marcaFade, C.marca);
        e.push({
          at: a.en,
          radius: 26,
          open: n,
          crater: .85 * n,
          heave: n,
          glow: 1 - r(t, .04, .3),
          seed: this.seed * .31 + 7,
          fade: o
        })
      }
      this.piso.draw(e, this.ctx.fx.camX)
    }
  },
  T = {
    ...n,
    ...y,
    ...v(w)
  };
export {
  T as
  default
};
