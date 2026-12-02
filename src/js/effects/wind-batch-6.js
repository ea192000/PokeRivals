import {
  c as e,
  t
} from "/js/game/curves.js";
import {
  l as n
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
} from "/js/effects/air-blade.js";
import {
  t as s
} from "/js/effects/basic-beam.js";
import {
  n as c,
  r as l
} from "/js/effects/play-rough-art.js";
import {
  n as u
} from "/js/effects/dragon-tail-art.js";
import {
  t as d
} from "/js/effects/fly-art.js";
var f = {
    medidas: {
      radioVisual: 11,
      alturaFin: 15,
      apagado: .14,
      cola: .6,
      boca: 6972560,
      destello: 15263992,
      chispas: [16777215, 14209279]
    },
    rafaga: 11840748,
    arrastra: u,
    tonos: [15527672, 13222636, 11120856, 14208255],
    tam: .26,
    aditivo: !1,
    porSegundo: 60,
    chispas: [16777215, 14735615],
    tinte: 14736639,
    abre: 1.6,
    frentes: 4,
    ancho: 2.4
  },
  p = {
    medidas: {
      radioVisual: 10,
      alturaFin: 15,
      apagado: .12,
      cola: .55,
      boca: 9058918,
      destello: 16769266,
      chispas: [16777215, 16759008]
    },
    rafaga: 16746184,
    arrastra: c,
    tonos: [16743108, 16752598, 16762084],
    tam: .24,
    aditivo: !1,
    porSegundo: 45,
    chispas: [16777215, 16766700, 16752598],
    tinte: 16759008,
    abre: 0,
    frentes: 0,
    ancho: 1.3
  },
  m = {
    n: 6,
    tramos: 4,
    largo: .42,
    vueltas: 2.2
  },
  h = {
    desde: 1.1,
    hasta: 3.4,
    grueso: .9,
    vueltas: 1.7
  },
  g = class {
    mesh = new n;
    cintas;
    frentes;
    abre;
    fade = 0;
    constructor(e, t, n) {
      this.abre = t;
      let r = () => {
        let t = new d;
        return t.mesh.tint = e, this.mesh.addChild(t.mesh), t
      };
      this.cintas = Array.from({
        length: m.n * m.tramos
      }, r), this.frentes = Array.from({
        length: n
      }, () => {
        let t = new o;
        return t.mesh.tint = e, this.mesh.addChild(t.mesh), t
      })
    }
    draw(e, t, n, r, i) {
      this.fade = i, this.mesh.visible = !0
    }
    colocar(n, r, i, a) {
      let o = Math.hypot(r.x - n.x, r.y - n.y) || 1,
        s = -(r.y - n.y) / o,
        c = (r.x - n.x) / o;
      for (let o = 0; o < m.n; o++) {
        let l = (i * m.vueltas + o / m.n) % 1,
          u = Math.min(1, l * (1 + m.largo)),
          d = Math.max(0, u - m.largo),
          f = (o % 3 - 1) * .7 + Math.sin(o * 2.3) * .25,
          p = t => {
            let l = e(n.scale, r.scale, t),
              u = (f * (1 + this.abre * t) + Math.sin(t * 11 - i * 14 + o * 1.7) * .55) * a * l;
            return {
              x: e(n.x, r.x, t) + s * u,
              y: e(n.y, r.y, t) + c * u,
              s: l
            }
          },
          h = Math.sin(Math.PI * t(l)) * (1 - this.fade);
        for (let t = 0; t < m.tramos; t++) {
          let n = p(e(d, u, t / m.tramos)),
            r = p(e(d, u, (t + 1) / m.tramos)),
            a = Math.sin(Math.PI * ((t + .5) / m.tramos));
          this.cintas[o * m.tramos + t]?.draw({
            tx: n.x,
            ty: n.y,
            hx: r.x,
            hy: r.y,
            half: (3 + o % 2 * 2.5) * r.s * (.5 + .5 * a),
            nose: 0,
            tail: 0,
            time: i + o,
            alpha: h
          })
        }
      }
      this.colocarFrentes(n, r, i, a, {
        nx: s,
        ny: c
      })
    }
    colocarFrentes(t, n, r, i, a) {
      let o = Math.hypot(n.x - t.x, n.y - t.y) || 1,
        s = (n.x - t.x) / o,
        c = (n.y - t.y) / o;
      this.frentes.forEach((o, l) => {
        let u = (r * h.vueltas + l / this.frentes.length) % 1,
          d = e(t.scale, n.scale, u),
          f = e(h.desde, h.hasta, u) * i * d,
          p = h.grueso * i * d * (1 - .4 * u),
          m = Math.sin(Math.PI * Math.min(1, u * 1.4)) * (1 - this.fade) * (1 - .5 * u);
        o.draw({
          x: e(t.x, n.x, u),
          y: e(t.y, n.y, u),
          axes: {
            fx: s * p,
            fy: c * p,
            ax: a.nx * f,
            ay: a.ny * f
          },
          power: 1,
          burst: 0,
          fade: u * .5,
          trail: 1.4,
          time: r + l,
          alpha: Math.min(1, m * 1.3)
        })
      })
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      for (let e of this.cintas) e.destroy();
      for (let e of this.frentes) e.destroy();
      this.mesh.destroy()
    }
  },
  _ = class extends s {
    viento;
    rafagas;
    acc = 0;
    constructor(e, t, n) {
      let r = new g(n.rafaga, n.abre, n.frentes);
      super(e, t, r, n.medidas), this.viento = n, this.rafagas = r
    }
    alCargar(e, t, n) {
      let i = t.scale;
      for (this.acc += e * 50 * (.4 + .6 * n); this.acc >= 1;) {
        --this.acc;
        let e = a(0, Math.PI * 2),
          n = a(18, 30) * i,
          o = .2;
        this.ctx.fx.particles.spawn({
          texture: r().streak,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n,
          vx: -Math.cos(e) * n / o,
          vy: -Math.sin(e) * n / o,
          life: o,
          scaleFrom: .14 * i,
          scaleTo: .05 * i,
          alphaFrom: .8,
          alphaTo: .2,
          tint: this.viento.rafaga,
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: i
        })
      }
    }
    aLoLargo(e, t, n) {
      let o = this.viento;
      this.rafagas.colocar(t, n, this.t, o.medidas.radioVisual);
      let s = Math.hypot(n.x - t.x, n.y - t.y) || 1,
        c = (n.x - t.x) / s,
        u = (n.y - t.y) / s;
      for (this.acc += e * o.porSegundo; this.acc >= 1;) {
        --this.acc;
        let e = this.puntoDelHaz(t, n, o.ancho),
          s = a(180, 320) * e.s,
          d = a(-60, 60) * e.s;
        this.ctx.fx.particles.spawn({
          texture: o.arrastra(),
          x: e.x,
          y: e.y,
          vx: c * s + e.nx * d,
          vy: u * s + e.ny * d,
          drag: 2.2,
          life: a(.3, .5),
          scaleFrom: a(.7, 1.2) * o.tam * e.s,
          scaleTo: .4 * o.tam * e.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i(o.tonos),
          blend: o.aditivo ? `add` : `normal`,
          rotation: a(0, 6.28),
          rotationSpeed: a(-14, 14),
          stretch: a(.5, 1.1),
          depthScale: e.s
        }), a(0, 1) < .5 && this.ctx.fx.particles.spawn({
          texture: a(0, 1) < .5 ? l() : r().spark,
          x: e.x,
          y: e.y,
          vx: c * s * .8,
          vy: u * s * .8,
          drag: 2.5,
          life: a(.2, .35),
          scaleFrom: .08 * e.s,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i(o.chispas),
          blend: `add`,
          rotationSpeed: a(-8, 8),
          depthScale: e.s
        })
      }
    }
    alGolpear(e, t) {
      let n = this.viento,
        o = e.depthScale,
        s = e.bodyScreenPoint,
        c = Math.atan2(s.y - this.geo.screenAt(0).y, s.x - this.geo.screenAt(0).x);
      for (let e = 0; e < (t ? 24 : 16); e++) {
        let e = c + a(-1.3, 1.3),
          t = a(80, 240) * o;
        this.ctx.fx.particles.spawn({
          texture: n.arrastra(),
          x: s.x + a(-6, 6) * o,
          y: s.y + a(-6, 6) * o,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t - 30 * o,
          drag: 2.5,
          life: a(.35, .6),
          scaleFrom: n.tam * 1.2 * o,
          scaleTo: .3 * n.tam * o,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i(n.tonos),
          blend: n.aditivo ? `add` : `normal`,
          rotation: a(0, 6.28),
          rotationSpeed: a(-12, 12),
          depthScale: o
        })
      }
      for (let e = 0; e < 8; e++) {
        let e = c + a(-.7, .7),
          t = a(250, 420) * o;
        this.ctx.fx.particles.spawn({
          texture: r().streak,
          x: s.x,
          y: s.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 6,
          life: a(.14, .22),
          scaleFrom: .18 * o,
          scaleTo: .05 * o,
          alphaFrom: .9,
          alphaTo: 0,
          tint: n.rafaga,
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.8,
          depthScale: o
        })
      }
      e.flashTint(n.tinte, .14)
    }
    alDeshacerse(e) {
      let t = this.viento,
        n = e.scale;
      for (let r = 0; r < 8; r++) {
        let r = a(-.8, .8) + Math.atan2(e.y - this.geo.screenAt(0).y, e.x - this.geo.screenAt(0).x),
          o = a(40, 120) * n;
        this.ctx.fx.particles.spawn({
          texture: t.arrastra(),
          x: e.x,
          y: e.y,
          vx: Math.cos(r) * o,
          vy: Math.sin(r) * o,
          drag: 2.5,
          life: a(.3, .45),
          scaleFrom: t.tam * n,
          scaleTo: .3 * t.tam * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i(t.tonos),
          blend: t.aditivo ? `add` : `normal`,
          rotation: a(0, 6.28),
          rotationSpeed: a(-10, 10),
          depthScale: n
        })
      }
    }
  };
export {
  f as n, _ as r, p as t
};
