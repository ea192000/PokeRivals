import {
  gt as e,
  ja as t
} from "/js/rules/regions.js";
import {
  n,
  o as r,
  t as i,
  vt as a
} from "/js/game/curves.js";
import {
  f as o,
  t as s
} from "/js/game/textures.js";
import {
  n as c
} from "/js/engine/canvas-renderer.js";
import {
  f as l
} from "/js/game/index.js";
import {
  t as u
} from "/js/game/floor-shapes.js";
import {
  n as d,
  t as f
} from "/js/game/visual-random.js";
import {
  a as p,
  i as m,
  t as h
} from "/js/effects/shot-particles.js";
import {
  n as g
} from "/js/effects/landing.js";
import {
  n as _,
  t as v
} from "/js/rules/night-shade-rule.js";
var y = {
    cintas: [6956232, 2754120, 9060592, 3804792, 5905072, 1967160],
    luz: 13148415,
    sombra: 3017294,
    nucleo: 8011992,
    violeta: 9064672,
    piso: 1180190,
    charco: 3804768,
    oscuro: 655634,
    humo: 1968176,
    fatuo: 10111231,
    luzFatuo: 14731519
  },
  b = {
    cintas: 6,
    vuelta: 26,
    vueltas: 1.4,
    espiral: l.call,
    subeEspiral: 64,
    alCielo: .17,
    cielo: -80,
    bajan: 7,
    abre: 1.1,
    charco: 1.25,
    apaga: .5
  },
  x = class {
    ctx;
    regla;
    piso = new c;
    cintas;
    bajadas;
    quitarOyente;
    time = 0;
    bajanDesde = -1;
    finDesde = -1;
    acc = {
      fatuos: 0,
      columna: 0,
      lluvia: 0
    };
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.cintas = Array.from({
        length: b.cintas
      }, (e, t) => ({
        a0: t / b.cintas * Math.PI * 2,
        sentido: t % 2 ? -1 : 1,
        tinte: y.cintas[t % y.cintas.length],
        antes: null
      })), this.bajadas = Array.from({
        length: b.bajan
      }, (e, t) => ({
        dx: (t / (b.bajan - 1) * 2 - 1) * b.abre,
        retraso: f(0, .05),
        tinte: d(y.cintas),
        antes: null
      })), e.fx.floor.addChild(this.piso), this.quitarOyente = a(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `golpe` ? this.alTocar() : e.nombre === `fin` && (this.finDesde = this.time))
      })
    }
    update(e) {
      return this.regla.cortada ? !0 : (this.time += e, this.regla.fase === `fall` && this.bajanDesde < 0 && (this.bajanDesde = this.time), this.piso.clear(), this.dibujarCharcos(), this.subir(e), this.bajanDesde >= 0 && this.bajar(), this.regla.fase === `pour` && this.alCaer(e), this.finDesde >= 0 && this.time - this.finDesde >= b.apaga)
    }
    destroy() {
      this.quitarOyente(), this.piso.destroy()
    }
    dibujarCharcos() {
      let e = this.ctx.fx.camX,
        t = this.regla.radio * b.charco,
        n = i(this.time / b.espiral),
        a = this.bajanDesde < 0 ? 1 : 1 - i((this.time - this.bajanDesde) / .4);
      if (a > 0 && (u(this.piso, this.regla.caster.pos, t * (.5 + .5 * r(n)), e, y.piso, .55 * a), u(this.piso, this.regla.caster.pos, t * .55 * r(n), e, y.charco, .35 * a)), this.regla.fase !== `pour` && this.finDesde < 0) return;
      let o = this.finDesde < 0 ? 1 : 1 - i((this.time - this.finDesde) / b.apaga);
      u(this.piso, this.regla.target, t, e, y.piso, .6 * o), u(this.piso, this.regla.target, t * .6, e, y.charco, .4 * o)
    }
    subir(e) {
      let t = b.espiral + b.alCielo;
      if (this.time > t + .05) return;
      let n = this.regla.caster.feetScreenPoint,
        r = this.regla.caster.depthScale || 1;
      for (let e of this.cintas) {
        let i = this.cabezaDeCinta(e, n.x, n.y, r);
        e.antes && this.trazo(e.antes.x, e.antes.y, i.x, i.y, r, e.tinte, this.time > b.espiral ? 2 : 1.8), this.time <= t && this.cabezaDeLuz(i.x, i.y, r, e.tinte), e.antes = this.time > t ? null : i
      }
      this.time <= b.espiral && this.fatuos(n.x, n.y - 30 * r, r, e, 40, 30)
    }
    cabezaDeLuz(e, t, n, r) {
      let i = s();
      this.ctx.fx.particles.spawn({
        texture: i.glow,
        x: e,
        y: t,
        life: .12,
        scaleFrom: .2 * n,
        scaleTo: .08 * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: r,
        blend: `normal`,
        depthScale: n
      }), this.ctx.fx.particles.spawn({
        texture: i.glow,
        x: e,
        y: t,
        life: .1,
        scaleFrom: .1 * n,
        scaleTo: .03 * n,
        alphaFrom: .7,
        alphaTo: 0,
        tint: y.luz,
        blend: `add`,
        depthScale: n
      })
    }
    cabezaDeCinta(e, t, a, o) {
      let s = i(this.time / b.espiral),
        c = e.a0 + e.sentido * s * b.vueltas * Math.PI * 2,
        l = b.vuelta * o * (1 - .35 * s),
        u = t + Math.cos(c) * l,
        d = a - r(s) * b.subeEspiral * o + Math.sin(c) * l * .4;
      if (this.time <= b.espiral) return {
        x: u,
        y: d
      };
      let f = n(i((this.time - b.espiral) / b.alCielo));
      return {
        x: u + (t - u) * .6 * f,
        y: d + (b.cielo - d) * f
      }
    }
    bajar() {
      let e = t(this.regla.target.x, this.regla.target.z, this.ctx.fx.camX),
        r = this.regla.radio * e.scale;
      for (let t of this.bajadas) {
        let a = i((this.time - this.bajanDesde - t.retraso) / l.fall);
        if (a <= 0) continue;
        let o = e.sx + t.dx * r * (1 - .3 * a),
          s = b.cielo + (e.sy - b.cielo) * n(a);
        t.antes && this.trazo(t.antes.x, t.antes.y, o, s, e.scale, t.tinte, 1.6), t.antes = a >= 1 ? null : {
          x: o,
          y: s
        }
      }
    }
    trazo(e, t, n, r, i, a, o) {
      let c = n - e,
        l = r - t,
        u = Math.hypot(c, l);
      if (u < .5) return;
      let d = s(),
        f = 6 * i * o / 27,
        p = {
          texture: d.streak,
          x: (e + n) / 2,
          y: (t + r) / 2,
          rotation: Math.atan2(l, c),
          depthScale: i
        },
        m = (u * 1.5 + 6 * i) / (96 * f);
      this.ctx.fx.particles.spawn({
        ...p,
        stretch: m,
        life: .32,
        scaleFrom: f,
        scaleTo: f * .5,
        alphaFrom: .95,
        alphaTo: 0,
        tint: a,
        blend: `normal`
      }), this.ctx.fx.particles.spawn({
        ...p,
        stretch: m * 1.6,
        life: .2,
        scaleFrom: f * .5,
        scaleTo: f * .25,
        alphaFrom: .6,
        alphaTo: 0,
        tint: y.luz,
        blend: `add`
      })
    }
    fatuos(e, t, n, r, i, a) {
      for (this.acc.fatuos += r * i; this.acc.fatuos >= 1;) {
        --this.acc.fatuos;
        let r = e + f(-a, a) * n,
          i = t + f(-a, a) * n * .8;
        p(this.ctx.fx, r, i, n, {
          tinte: y.fatuo,
          luz: y.luzFatuo,
          tam: f(.14, .22),
          vida: .5,
          sube: 1.1
        }), f(0, 1) < .3 && m(this.ctx.fx, r, i, n, {
          n: 1,
          tinte: y.oscuro,
          alfa: .45,
          tam: .4,
          vel: 12,
          vida: .55
        })
      }
    }
    alTocar() {
      let e = this.ctx.fx,
        n = t(this.regla.target.x, this.regla.target.z, e.camX),
        r = n.scale,
        i = this.regla.radio * r;
      for (let e of this.regla.golpeados) e.flashTint(y.violeta, .25);
      e.shake(this.regla.golpesAlTocar > 0 ? 6 : 4, .25);
      for (let e = 0; e < 9; e++) this.nubeDeSombra(n.sx + f(-1, 1) * i, n.sy - f(4, 30) * r, r, 1);
      this.esquirlas(n.sx, n.sy - 10 * r, r);
      for (let t = 0; t < 16; t++) p(e, n.sx, n.sy - 16 * r, r, {
        tinte: y.fatuo,
        luz: y.luzFatuo,
        tam: .24,
        vida: .7,
        abre: 160,
        sube: 1.4
      });
      h(e, n.sx, n.sy, r, {
        tinte: y.sombra,
        desde: .3,
        hasta: 1.6,
        vida: .35,
        alfa: .8,
        aplasta: .4,
        normal: !0
      }), h(e, n.sx, n.sy - 4 * r, r, {
        tinte: y.violeta,
        desde: .2,
        hasta: 1.1,
        vida: .28,
        alfa: .9,
        aplasta: .45
      }), m(e, n.sx, n.sy, r, {
        n: 12,
        tinte: y.oscuro,
        alfa: .7,
        tam: 1,
        vel: 70,
        vida: .9
      })
    }
    nubeDeSombra(e, t, n, r) {
      let i = s(),
        a = f(0, Math.PI * 2),
        o = f(20, 60) * n * r,
        c = f(.55, .85),
        l = {
          x: e,
          y: t,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o * .5 - f(20, 50) * n,
          drag: 1.8,
          depthScale: n
        };
      this.ctx.fx.particles.spawn({
        ...l,
        texture: i.puff,
        life: c,
        scaleFrom: .35 * n * r,
        scaleTo: .75 * n * r,
        alphaFrom: .85,
        alphaTo: 0,
        tint: f(0, 1) < .5 ? y.sombra : y.charco,
        blend: `normal`,
        rotation: f(0, 6.28),
        rotationSpeed: f(-1.5, 1.5)
      }), this.ctx.fx.particles.spawn({
        ...l,
        texture: i.glow,
        life: c * .6,
        scaleFrom: .2 * n * r,
        scaleTo: .08 * n * r,
        alphaFrom: .5,
        alphaTo: 0,
        tint: y.nucleo,
        blend: `add`
      })
    }
    esquirlas(e, t, n) {
      let r = s();
      for (let i = 0; i < 14; i++) {
        let a = -Math.PI / 2 + f(-1.3, 1.3),
          o = f(150, 320) * n;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: e,
          y: t,
          vx: Math.cos(a) * o,
          vy: Math.sin(a) * o,
          gravity: 600 * n,
          drag: 1.2,
          life: f(.35, .6),
          scaleFrom: f(.14, .24) * n,
          scaleTo: .08 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i % 3 ? y.oscuro : y.sombra,
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.4,
          depthScale: n
        })
      }
    }
    alCaer(e) {
      let n = t(this.regla.target.x, this.regla.target.z, this.ctx.fx.camX),
        r = n.scale,
        i = this.regla.radio * r;
      for (this.acc.columna += e * 34; this.acc.columna >= 1;) {
        --this.acc.columna;
        let e = this.time * 9 + f(-.4, .4),
          t = f(0, 70) * r,
          a = n.sx + Math.cos(e) * i * .7,
          o = n.sy - t + Math.sin(e) * i * .25;
        this.acc.columna < .5 ? this.nubeDeSombra(a, o, r, .6) : m(this.ctx.fx, a, o, r, {
          n: 1,
          tinte: f(0, 1) < .5 ? y.humo : y.oscuro,
          alfa: .55,
          tam: .7,
          vel: 20,
          vida: .7
        })
      }
      for (this.fatuos(n.sx, n.sy - 40 * r, r, e, 26, 34), this.acc.lluvia += e * 10; this.acc.lluvia >= 1;) {
        --this.acc.lluvia;
        let e = n.sx + f(-1, 1) * i,
          t = n.sy - f(60, 160) * r;
        this.trazo(e, t - 40 * r, e, t, r, d(y.cintas), 1)
      }
    }
  },
  S = {
    ..._,
    ...e,
    cast: (e, t, n, r) => v(e, t, n, r, t => e.fx.add(new x(e, t))),
    indicator: g(`picado`, 38, e => o(e) || l.alcance)
  };
export {
  S as
  default
};
