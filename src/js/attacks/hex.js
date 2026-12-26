import {
  ja as e,
  st as t
} from "/js/rules/regions.js";
import {
  a as n,
  l as r,
  n as i,
  t as a,
  vt as o
} from "/js/game/curves.js";
import {
  s
} from "/js/engine/filter.js";
import {
  f as c,
  t as l
} from "/js/game/textures.js";
import {
  n as u,
  t as d
} from "/js/game/visual-random.js";
import {
  a as f,
  i as p,
  n as m,
  o as h,
  t as g
} from "/js/effects/shot-particles.js";
import {
  n as _
} from "/js/rules/shot-rule.js";
import {
  n as v,
  o as y,
  r as b,
  t as x
} from "/js/effects/wave-indicator.js";
import {
  n as S,
  r as C,
  t as w
} from "/js/effects/blotch-dissolve.js";
var T = {
    aura: 6954936,
    velo: 8010456,
    luzVelo: 12095743,
    iris: 16726736,
    bordeIris: 16751344,
    pupila: 655890,
    brillo: 16777215,
    humo: 2755130,
    jiron: 5909128,
    fatuo: 11563263,
    luz: 15780095,
    chispas: [16751344, 14723327, 16726736]
  },
  E = {
    esfera: 24,
    altura: 30,
    cadaParpadeo: 1.3,
    parpadeo: .12,
    deshace: .5,
    velos: 7,
    veloRadio: .55,
    pulso: .35,
    fatuos: 18,
    jirones: 16,
    cadaOnda: .55,
    orbitantes: 5,
    orbita: 1.75,
    giroOrbita: 3.2,
    motas: 34
  },
  D = class {
    ctx;
    regla;
    esfera = new S;
    halo = m(T.aura, !1);
    velos;
    iris = m(T.iris, !0);
    bordeIris = new s(l().ring);
    pupila = new s(l().disc);
    reflejo = new s(l().spark);
    anillos;
    ondas;
    orbitantes;
    piezas;
    quitarOyente;
    time = 0;
    pulsoDesde = -1;
    rompioEn = -1;
    acc = {
      fatuo: 0,
      jiron: 0,
      mota: 0
    };
    ultima = {
      x: 0,
      y: 0,
      r: 0
    };
    vel = {
      x: 0,
      y: 0
    };
    constructor(e, t) {
      this.ctx = e, this.regla = t;
      for (let e of [this.bordeIris, this.pupila, this.reflejo]) e.anchor.set(.5), e.visible = !1;
      this.bordeIris.tint = T.bordeIris, this.bordeIris.blendMode = `add`, this.pupila.tint = T.pupila, this.reflejo.tint = T.brillo, this.reflejo.blendMode = `add`, this.velos = Array.from({
        length: E.velos
      }, (e, t) => m(t % 2 ? T.velo : T.aura, !1));
      let n = (e, t) => {
        let n = new s(l().ring);
        return n.anchor.set(.5), n.tint = e, n.blendMode = t, n.visible = !1, n
      };
      this.anillos = [n(T.luzVelo, `add`), n(T.bordeIris, `add`)], this.ondas = [n(T.velo, `normal`), n(T.velo, `normal`)], this.orbitantes = Array.from({
        length: E.orbitantes
      }, () => ({
        cuerpo: m(T.fatuo, !0),
        luz: m(T.luz, !1)
      }));
      let r = this.orbitantes.flatMap(e => [e.cuerpo, e.luz]);
      e.fx.world.addChild(...this.velos, ...this.ondas, this.halo, this.esfera.mesh, this.iris, this.bordeIris, this.pupila, this.reflejo, ...this.anillos, ...r), this.piezas = [this.esfera, this.halo, ...this.velos, this.iris, this.bordeIris, this.pupila, this.reflejo, ...this.anillos, ...this.ondas, ...r], this.quitarOyente = o(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `golpe` && e.a ? this.alGolpear(e.a) : e.nombre === `rompe` && (this.rompioEn = this.time))
      })
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      if (t.fase === `rise`) {
        let i = r(t.t, 0, y.carga);
        return this.dibujar(n(i, 1.4), Math.min(1, i * 2), e), !1
      }
      if (t.fase === `roll`) return this.dibujar(1, 1, e), !1;
      if (t.fase === `crash`) {
        let n = r(t.t, 0, y.rompe);
        return this.dibujar(1, 1 - i(n), e), !1
      }
      this.esconder();
      let a = this.rompioEn < 0 ? E.deshace : this.time - this.rompioEn;
      return this.esfera.mesh.position.set(this.ultima.x, this.ultima.y), this.esfera.draw(this.ultima.r, this.time, C(a, 0, E.deshace)), a >= E.deshace || t.fase === `fin`
    }
    destroy() {
      this.quitarOyente();
      for (let e of this.piezas) e.destroy()
    }
    enFrente(t, n) {
      let r = this.regla,
        i = Math.max(0, r.front - y.grosor * .35),
        a = r.origin.x + r.dir.x * i - r.dir.z * t * r.mitad,
        o = r.origin.z + r.dir.z * i + r.dir.x * t * r.mitad,
        s = e(a, o, this.ctx.fx.camX);
      return {
        x: s.sx,
        y: s.sy - n * s.scale,
        s: s.scale
      }
    }
    dibujar(e, t, n) {
      let r = this.pulsoDesde < 0 ? 0 : 1 - a((this.time - this.pulsoDesde) / E.pulso);
      this.dibujarVelo(t, r);
      let i = this.enFrente(0, E.altura + Math.sin(this.time * 5) * 2),
        o = E.esfera * i.s * e * (1 + .2 * r);
      n > 0 && this.ultima.r > 0 && (this.vel = {
        x: (i.x - this.ultima.x) / n,
        y: (i.y - this.ultima.y) / n
      }), this.ultima = {
        x: i.x,
        y: i.y,
        r: o
      }, this.esfera.mesh.position.set(i.x, i.y), this.esfera.draw(o, this.time, w.start, t);
      let s = .9 + .1 * Math.sin(this.time * 9);
      h(this.halo, i.x, i.y, o * 2.6 * s, (.3 + .25 * r) * t);
      let c = this.time % E.cadaParpadeo,
        l = c < E.parpadeo ? .12 + .88 * Math.abs(Math.cos(c / E.parpadeo * Math.PI)) : 1;
      this.dibujarOjo(i.x, i.y, o, l, t, r), this.dibujarAlrededor(i.x, i.y, o, t, r), this.emitir(t, n), this.juntarEnergia(i.x, i.y, o, i.s, t, n)
    }
    dibujarAlrededor(e, t, n, r, i) {
      let a = 27.5;
      this.anillos.forEach((o, s) => {
        o.visible = r > .01 && n > .5, o.position.set(e, t), o.rotation = (s ? -1 : 1) * (.45 + .15 * Math.sin(this.time * 2 + s));
        let c = n * (1.45 + .25 * s) * (1 + .15 * i);
        o.scale.set(c / a, c * (.28 + .1 * Math.sin(this.time * 3 + s * 2)) / a), o.alpha = (.55 + .35 * i) * r
      }), this.ondas.forEach((i, o) => {
        let s = (this.time / E.cadaOnda + o / this.ondas.length) % 1;
        i.visible = r > .01 && n > .5, i.position.set(e, t), i.rotation = 0, i.scale.set(n * (1.05 + 1.6 * s) / a), i.alpha = .55 * (1 - s) * r
      });
      let o = this.orbitantes.length;
      this.orbitantes.forEach((i, a) => {
        let s = this.time * E.giroOrbita + a * Math.PI * 2 / o,
          c = Math.sin(s) < 0,
          l = e + Math.cos(s) * n * E.orbita,
          u = t + Math.sin(s) * n * E.orbita * .4 + Math.sin(this.time * 4 + a) * n * .25,
          p = n * .34 * (c ? .75 : 1);
        h(i.cuerpo, l, u, p, (c ? .45 : .9) * r), i.cuerpo.scale.set(p / 64, p * 1.6 / 64), h(i.luz, l, u + p * .2, p * .45, (c ? .4 : .9) * r), r > .3 && d(0, 1) < .35 && f(this.ctx.fx, l, u, Math.max(.6, n / E.esfera), {
          tinte: T.fatuo,
          luz: T.luz,
          tam: .12,
          vida: .3,
          sube: .8
        })
      })
    }
    juntarEnergia(e, t, n, r, i, a) {
      this.acc.mota += a * E.motas * i;
      let o = l();
      for (; this.acc.mota >= 1;) {
        --this.acc.mota;
        let i = d(0, Math.PI * 2),
          a = n * d(2.4, 3.4),
          s = d(.28, .4);
        this.ctx.fx.particles.spawn({
          texture: o.glow,
          x: e + Math.cos(i) * a,
          y: t + Math.sin(i) * a * .6,
          vx: this.vel.x - Math.cos(i) * a / s,
          vy: this.vel.y - Math.sin(i) * a * .6 / s,
          life: s,
          scaleFrom: .05 * r,
          scaleTo: .015 * r,
          alphaFrom: .2,
          alphaTo: 1,
          tint: u([T.luzVelo, T.bordeIris, T.luz]),
          blend: `add`,
          depthScale: r
        })
      }
    }
    dibujarVelo(e, t) {
      let n = this.velos.length;
      this.velos.forEach((r, i) => {
        let a = i / (n - 1) * 2 - 1,
          o = this.enFrente(a * .85, E.altura * (.75 - .25 * Math.abs(a))),
          s = .8 + .2 * Math.sin(this.time * 4 + i * 1.3),
          c = this.regla.mitad * E.veloRadio * o.s * s * (1 + .25 * t);
        h(r, o.x, o.y, c * 2, (.22 + .25 * t) * e * (1 - .3 * Math.abs(a))), r.scale.y *= 1.25
      })
    }
    dibujarOjo(e, t, n, r, i, a) {
      let o = this.mirada(),
        s = .92 + .08 * Math.sin(this.time * 11),
        c = n * .55,
        l = e + o.ax * n * .18,
        u = t + o.ay * n * .1;
      h(this.iris, l, u, c * s * (1 + .2 * a), i), this.iris.scale.y *= Math.max(.1, r);
      let d = c > .5 && i > 0;
      this.bordeIris.visible = d, this.bordeIris.position.set(l, u), this.bordeIris.scale.set(c * 1.05 / 27.5, c * 1.05 / 27.5 * Math.max(.1, r)), this.bordeIris.alpha = .8 * i, this.pupila.visible = d && r > .3, this.pupila.position.set(l + o.ax * c * .15, u), this.pupila.scale.set(n * .13 / 64, c * .95 * r / 64), this.pupila.alpha = i, this.reflejo.visible = d && r > .6, this.reflejo.position.set(e - n * .35, t - n * .4), this.reflejo.scale.set(n * .35 / 32), this.reflejo.alpha = .85 * i
    }
    esconder() {
      let e = this.orbitantes.flatMap(e => [e.cuerpo, e.luz]);
      for (let t of [this.halo, ...this.velos, this.iris, this.bordeIris, this.pupila, this.reflejo, ...this.anillos, ...this.ondas, ...e]) t.visible = !1
    }
    mirada() {
      let t = this.enFrente(0, 0),
        n = this.regla,
        r = e(n.origin.x + n.dir.x * (n.front + 20), n.origin.z + n.dir.z * (n.front + 20), this.ctx.fx.camX),
        i = Math.hypot(r.sx - t.x, r.sy - t.y) || 1;
      return {
        ax: (r.sx - t.x) / i,
        ay: (r.sy - t.y) / i
      }
    }
    emitir(e, t) {
      let n = this.ctx.fx;
      for (this.acc.fatuo += t * E.fatuos * e; this.acc.fatuo >= 1;) {
        --this.acc.fatuo;
        let e = this.enFrente(d(-.9, .9), d(4, E.altura));
        f(n, e.x, e.y, e.s, {
          tinte: u([T.fatuo, T.velo]),
          luz: T.luzVelo,
          tam: .16,
          vida: .55,
          sube: .9
        })
      }
      this.acc.jiron += t * E.jirones * e;
      let r = l();
      for (; this.acc.jiron >= 1;) {
        --this.acc.jiron;
        let e = this.enFrente(d(-1, 1), d(0, 10));
        n.smoke.spawn({
          texture: r.puff,
          x: e.x,
          y: e.y,
          vx: d(-15, 15) * e.s,
          vy: -d(6, 20) * e.s,
          drag: 1.6,
          life: d(.45, .7),
          scaleFrom: .25 * e.s,
          scaleTo: .55 * e.s,
          alphaFrom: .4,
          alphaTo: 0,
          tint: d(0, 1) < .6 ? T.humo : T.jiron,
          rotation: d(0, 6.28),
          rotationSpeed: d(-2, 2),
          depthScale: e.s
        })
      }
    }
    alGolpear(e) {
      this.pulsoDesde = this.time;
      let t = _(e);
      e.flashTint(T.iris, t ? .35 : .2);
      let n = e.spriteScreenCenter,
        r = e.depthScale || 1;
      p(this.ctx.fx, n.x, n.y, r, {
        n: 6,
        tinte: T.humo,
        alfa: .55,
        tam: .6,
        vel: 60,
        vida: .6
      }), g(this.ctx.fx, n.x, n.y, r, {
        tinte: T.velo,
        desde: .2,
        hasta: .9,
        vida: .35,
        alfa: .7,
        normal: !0
      });
      for (let e = 0; e < 6; e++) f(this.ctx.fx, n.x + d(-12, 12) * r, n.y + d(-8, 8) * r, r, {
        tinte: T.fatuo,
        luz: T.luz,
        tam: .2,
        vida: .5,
        sube: 1.2
      });
      t && this.maldecir(e), this.ctx.fx.shake(t ? 3.2 : 2, .14)
    }
    maldecir(e) {
      let t = this.ctx.fx,
        n = e.depthScale || 1,
        r = e.feetScreenPoint;
      g(t, r.x, r.y, n, {
        tinte: T.fatuo,
        desde: 1.1,
        hasta: .35,
        vida: .45,
        alfa: .95,
        aplasta: .38,
        normal: !0
      }), g(t, r.x, r.y, n, {
        tinte: T.luz,
        desde: .9,
        hasta: .25,
        vida: .4,
        alfa: .6,
        aplasta: .38
      });
      for (let e = 0; e < 10; e++) {
        let i = e / 10 * Math.PI * 2;
        f(t, r.x + Math.cos(i) * 26 * n, r.y + Math.sin(i) * 10 * n, n, {
          tinte: T.fatuo,
          luz: T.luz,
          tam: .24,
          vida: .6,
          sube: 1.4
        })
      }
      t.flash(T.humo, .1, .12);
      for (let e = 0; e < 6; e++) {
        let e = d(0, Math.PI * 2),
          i = d(40, 110) * n;
        t.particles.spawn({
          texture: l().spark,
          x: r.x,
          y: r.y - 14 * n,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i * .6,
          drag: 3,
          life: .4,
          scaleFrom: .12 * n,
          scaleTo: .02 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: u(T.chispas),
          blend: `add`,
          depthScale: n
        })
      }
    }
  },
  O = {
    ...t,
    cast: (e, t, n, r) => v(e, t, n, r, b),
    bot: {
      wants: (e, {
        d: t
      }) => t <= c(e) * .85
    },
    cast: (e, t, n, r) => v(e, t, n, r, b, t => e.fx.add(new D(e, t))),
    indicator: x(b, { arrow: true })
  };
export {
  O as
  default
};
