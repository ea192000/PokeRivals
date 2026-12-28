import { w as e } from "/js/engine/canvas-pool.js";
import { prRockWrecker as t, Ni as n, Mi as r } from "/js/rules/regions.js";
import { ja as i, uo as a, zi as o } from "/js/rules/regions.js";
import { gt as s, l as c, o as l, t as u } from "/js/game/curves.js";
import { l as d, s as f } from "/js/engine/filter.js";
import { o as p, t as m, u as h } from "/js/game/textures.js";
import { n as g } from "/js/engine/canvas-renderer.js";
import { n as ee, t as _ } from "/js/effects/range.js";
import { s as v, r as y, o as b } from "/js/game/indicator-shapes.js";
import { t as x } from "/js/game/floor-shapes.js";
import { n as S, t as C } from "/js/game/visual-random.js";
import { r as w } from "/js/game/shader-mesh.js";
import { i as T } from "/js/effects/beam-shared.js";
import { t as te } from "/js/effects/target-center.js";
import { t as E } from "/js/rules/rule-visual.js";
import { n as D, t as O } from "/js/effects/rock-art.js";
import { i as k, n as A, r as j } from "/js/effects/rock-mesh.js";
import { n as M, t as N } from "/js/effects/ultimates.js";
import { n as P } from "/js/effects/power-light.js";
import { t as F } from "/js/effects/recharge.js";
import { t as I } from "/js/effects/visual-clock.js";
import { t as L } from "/js/effects/floor-disc.js";
import { t as R } from "/js/effects/ground-break-art.js";
import { a as z } from "/js/rules/orb-to-point-rule.js";
import { t as B } from "/js/rules/hydro-cannon-rule.js";
import { n as V, r as H, t as U } from "/js/effects/rock-debris.js";
var W = {
  carga: .8,
  giroMax: N.giroMax,
  minimo: 50,
  radioRoca: 15,
  empuje: 60,
  aturdimiento: .5,
  contacto: `proyectil`
};

function G(e, t, r, i, a) {
  return n(e, t, r, i, W.radioRoca, a)
}
var K = {
  carga: W.carga,
  giroMax: W.giroMax,
  minimo: W.minimo,
  radioOrbe: W.radioRoca,
  choque: G,
  contacto: W.contacto,
  empuje: W.empuje,
  aturdimiento: W.aturdimiento,
  alcance: 240,
  radio: 38,
  velocidad: 900,
  cortaAlRetirarse: !1,
  alCuerpo: !0,
  pushFromBall: !0
};

function q(e, t) {
  let n = Math.min(1, Math.max(0, e));
  return 4 * n * (1 - n) * Math.max(0, t)
}
var J = e => `vec3(${((e>>16&255)/255).toFixed(3)}, ${((e>>8&255)/255).toFixed(3)}, ${((e&255)/255).toFixed(3)})`,
  Y = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uRadio;
uniform float uTime;
uniform float uSeed;
uniform float uFrente;
uniform float uAsienta;
uniform float uAlpha;
uniform vec4 uColor;
${h}
${p}

const vec3 POLVO = ${J(O.dust)};
const vec3 POLVO_OSCURO = ${J(O.dustDark)};
const vec3 TIERRA = ${J(O.crater)};

void main() {
  vec2 d = vUV * uHalf / uRadio;
  float r = length(d);
  float th = atan(d.y, d.x);
  float n = fbm(d * 2.4 + uSeed);
  // jirones: ruido estirado en el radio, que corre hacia afuera con el frente
  float jiron = fbm(vec2(th * 5.0 + uSeed, r * 2.2 - uTime * 2.6));
  float borde = uFrente + (n - 0.5) * 0.22 + (jiron - 0.5) * 0.18;
  // el frente: denso adelante, se deshace hacia atrás (nunca una línea)
  float adelante = 1.0 - smoothstep(borde - 0.02, borde + 0.16, r);
  float atras = smoothstep(borde - 0.55, borde - 0.02, r);
  float frente = adelante * atras * (0.55 + 0.6 * jiron);
  // la bruma que queda detrás y se asienta; el centro, tierra removida
  float bruma = adelante * (1.0 - atras) * (0.28 + 0.3 * n) * (1.0 - uAsienta);
  float centro = (1.0 - smoothstep(0.0, 0.45, r + (n - 0.5) * 0.2)) * 0.5;
  vec3 col = mix(POLVO_OSCURO, POLVO, smoothstep(0.35, 0.8, jiron));
  float a = clamp(frente * 0.85 + bruma, 0.0, 1.0);
  vec3 c = col * a;
  float aT = centro * (1.0 - 0.6 * uAsienta);
  c = TIERRA * aT + c * (1.0 - aT);
  a = aT + a * (1.0 - aT);
  float edge = 1.0 - smoothstep(0.86, 0.99, max(abs(vUV.x), abs(vUV.y)));
  float k = edge * uAlpha;
  finalColor = vec4(c * k, a * k) * uColor;
}
`,
  X = class extends L {
    constructor(e = Math.random() * 50) {
      super({
        fragment: Y,
        name: `rock-wrecker-dust-wave`,
        uniforms: {
          uHalf: w(1),
          uRadio: w(1),
          uTime: w(0),
          uSeed: w(e),
          uFrente: w(0),
          uAsienta: w(0),
          uAlpha: w(1)
        }
      }, 24, 1.35)
    }
    draw(e) {
      if (!this.colocar(e.centro, e.radio, e.camX, e.alpha > .002)) return;
      let t = this.u;
      t.uTime = e.time, t.uFrente = e.frente, t.uAsienta = e.asienta, t.uAlpha = e.alpha
    }
  },
  Z = {
    roca: 20,
    arranca: .32,
    sube: .78,
    sobreCabeza: 14,
    pico: 16,
    giro: 7,
    onda: .38,
    asienta: .9,
    crater: 1.7,
    craterSeVa: .6,
    pedazos: 7,
    astillas: 18,
    gravity: 1100,
    bounce: .32
  },
  ne = {
    halo: 14723144,
    nucleo: 16769704,
    sombra: 1182726
  },
  re = class extends E {
    roca;
    tierra = this.pieza(new R);
    onda = this.pieza(new X);
    sombra = new g;
    pedazos = new d;
    astillas = new d;
    cuerpos = [];
    luz;
    recarga;
    reloj = new I;
    semilla = Math.floor(Math.random() * 1e3);
    acc = {
      polvo: 0,
      astilla: 0
    };
    arranque;
    reventon = null;
    ahogada = null;
    giro = Math.random() * 6.28;
    salidaH = 0;
    ultimo = null;
    constructor(e, t) {
      super(e, t);
      let n = t.bala.dir,
        r = a.bodyRadius + Z.roca * 1.15;
      this.arranque = {
        x: this.caster.x + n.x * r,
        z: this.caster.z + n.z * r
      }, this.roca = this.pieza(new A(j(`roca`, this.semilla))), this.pedazos.sortableChildren = !0, e.fx.floor.addChild(this.sombra, this.tierra.mesh, this.onda.mesh), e.fx.world.addChild(this.roca.mesh, this.pedazos, this.astillas), this.luz = this.pieza(new P(e, t.caster, ne)), this.recarga = this.pieza(new F(e, this.caster)), this.grava(this.arranque, 10, 6, .7, 0)
    }
    destroy() {
      for (let e of this.cuerpos) e.piece?.destroy(), e.sprite?.destroy();
      this.cuerpos.length = 0, this.sombra.destroy(), this.pedazos.destroy({
        children: !0
      }), this.astillas.destroy({
        children: !0
      }), super.destroy()
    }
    alFase(e) {
      e.nombre === `ahogo` ? this.fizzle() : e.nombre === `suelta` ? this.lanzo() : e.nombre === `estalla` && e.en ? this.partir(e.en, e.a) : e.nombre === `apaga` ? this.roca.hide() : e.nombre === `listo` && this.recarga.end()
    }
    dibujar(e) {
      this.reloj.avanzar(this.regla, e);
      let t = this.regla,
        n = this.ctx.fx.camX;
      this.sombra.clear(), this.roca.hide(), this.giro += Z.giro * e * (t.fase === `vuelo` ? 1 : .15);
      let r = this.luz.update(e);
      this.ahogada ? this.dibujarAhogo(e) : t.fase === `carga` ? this.dibujarCarga(e) : (t.fase === `vuelo` || t.fase === `recarga` && !this.reventon) && this.dibujarVuelo(e), t.fase === `recarga` && this.recarga.update(e, M(t.t, t.salioEn)), this.pasarCuerpos(e, n), this.tierra.draw(this.pozos(), n, 1, this.time);
      let i = this.dibujarOnda(e),
        a = this.reventon ? this.reventon.e < Z.crater : !this.ahogada && t.fase !== `fin`;
      return t.fase === `fin` && !i && !a && this.cuerpos.length === 0 && !r
    }
    enCarga() {
      let e = Z,
        t = u(this.reloj.t / W.carga),
        n = l(u(t / e.arranca)),
        r = l(u((t - e.arranca) / (e.sube - e.arranca))),
        i = this.regla.bala.dir,
        o = (a.bodyRadius + e.roca * 1.15) * (1 - r) + 6 * r,
        s = {
          x: this.caster.x + i.x * o,
          z: this.caster.z + i.z * o
        },
        c = T(this.caster) * 1.6 + e.sobreCabeza,
        d = Math.sin(this.time * 47) * 1.2 * t;
      return {
        pos: s,
        h: c * r + d,
        grow: .55 + .45 * l(u(t / e.sube)),
        emerge: n
      }
    }
    dibujarCarga(e) {
      let t = u(this.reloj.t / W.carga);
      this.luz.cargar(t);
      let n = this.enCarga(),
        r = i(n.pos.x, n.pos.z, this.ctx.fx.camX),
        a = Z.roca * r.scale * n.grow;
      for (this.roca.mesh.zIndex = -n.pos.z + 1, this.roca.draw({
          floorX: r.sx,
          floorY: r.sy,
          unit: a,
          height: n.h * r.scale + a * (-1 + 1.7 * n.emerge),
          rot: k(this.giro * .4, this.giro),
          soil: .85 * (1 - t),
          dust: .5,
          crack: .6 + .3 * t
        }), this.ultimo = {
          pos: n.pos,
          h: n.h
        }, this.salidaH = n.h, this.sombraDeRoca(n.pos, n.h, n.grow), this.acc.astilla += e * (6 + 16 * t); this.acc.astilla >= 1;) --this.acc.astilla, this.grava(n.pos, Z.roca * .7, 1, .25, Math.max(0, n.h));
      Math.random() < e * 14 && this.polvoQueSube(this.arranque, 10, 1), this.ctx.fx.shake(.5 + 2.2 * t * t, .05)
    }
    enVuelo() {
      let e = this.regla.bala,
        t = e.largo > 0 ? u(e.recorrido / e.largo) : 1,
        n = T(this.caster) * .6,
        r = this.salidaH + (n - this.salidaH) * t + q(t, Z.pico);
      return {
        pos: e.at(e.recorrido),
        h: r
      }
    }
    dibujarVuelo(e) {
      let t = this.enVuelo(),
        n = i(t.pos.x, t.pos.z, this.ctx.fx.camX),
        r = Z.roca * n.scale,
        a = this.regla.bala.dir;
      this.roca.mesh.zIndex = -t.pos.z, this.roca.draw({
        floorX: n.sx,
        floorY: n.sy,
        unit: r,
        height: t.h * n.scale + r * .7,
        rot: k(Math.atan2(a.x, a.z), this.giro),
        dust: .4,
        crack: .75
      }), this.sombraDeRoca(t.pos, t.h, 1), this.estela(n, r, t, e), this.ultimo = t
    }
    estela(e, t, n, r) {
      let i = e.scale,
        a = m(),
        o = e.sy - (n.h * i + t * .7);
      for (this.acc.polvo += r * 60; this.acc.polvo >= 1;) --this.acc.polvo, this.ctx.fx.smoke.spawn({
        texture: a.puff,
        x: e.sx + C(-.6, .6) * t,
        y: o + C(-.5, .5) * t,
        vx: C(-12, 12) * i,
        vy: C(4, 18) * i,
        drag: 2,
        life: C(.3, .5),
        scaleFrom: .14 * i,
        scaleTo: C(.3, .42) * i,
        alphaFrom: .5,
        alphaTo: 0,
        tint: Math.random() < .35 ? O.dustDark : O.dust,
        rotation: C(0, 6.28),
        rotationSpeed: C(-1, 1),
        depthScale: i
      });
      for (this.acc.astilla += r * 14; this.acc.astilla >= 1;) --this.acc.astilla, this.grava(n.pos, Z.roca * .5, 1, .2, n.h)
    }
    lanzo() {
      this.luz.soltar(), this.ctx.fx.shake(7, .22), this.polvoQueSube(this.caster.pos, 16, 6)
    }
    partir(e, t) {
      let n = t ? te(t) : null,
        r = n?.en ?? e;
      this.reventon = {
        at: r,
        e: 0
      };
      let i = this.regla.bala.fuerte;
      this.ctx.fx.shake(i ? 13 : 11, .38), this.luz.impactar(r, n?.altura ?? 18, i);
      for (let e of this.regla.bala.golpeados) e.flashTint(16773328, .12);
      let a = this.ultimo?.h ?? 18,
        o = Z;
      for (let e = 0; e < o.pedazos; e++) {
        let t = this.giro + e / o.pedazos * Math.PI * 2 + C(-.3, .3),
          n = C(35, 85),
          i = new A(j(e % 3 == 0 ? `esquirla` : `roca`, this.semilla + 31 + e));
        this.pedazos.addChild(i.mesh), this.cuerpos.push({
          x: r.x + Math.cos(t) * o.roca * .3,
          z: r.z + Math.sin(t) * o.roca * .2,
          h: Math.max(4, a * .6),
          vx: Math.cos(t) * n,
          vz: Math.sin(t) * n * .6,
          vh: C(170, 290),
          rot: this.giro,
          spin: C(-12, 12),
          age: 0,
          life: C(.9, 1.3),
          size: o.roca * C(.3, .45),
          bounces: 0,
          piece: i,
          yaw: C(0, 6.28)
        })
      }
      this.grava(r, o.roca, o.astillas, 1.3, Math.max(4, a * .5)), this.polvoQueSube(r, this.regla.bala.radio * .8, 10), this.estallidoDePolvo(r, a)
    }
    estallidoDePolvo(e, t) {
      let n = m(),
        r = i(e.x, e.z, this.ctx.fx.camX),
        a = r.scale,
        o = r.sy - t * a;
      this.ctx.fx.smoke.burst(18, () => {
        let e = C(0, Math.PI * 2),
          t = C(60, 160) * a;
        return {
          texture: n.puff,
          x: r.sx,
          y: o,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .6 - 20 * a,
          drag: 3,
          life: C(.6, .95),
          scaleFrom: .3 * a,
          scaleTo: C(.7, 1) * a,
          alphaFrom: .7,
          alphaTo: 0,
          tint: Math.random() < .4 ? O.dustDark : O.dust,
          rotation: C(0, 6.28),
          rotationSpeed: C(-1.5, 1.5),
          depthScale: a
        }
      })
    }
    dibujarOnda(e) {
      let t = this.reventon;
      if (!t) return this.onda.hide(), !1;
      t.e += e;
      let n = Z,
        r = t.e;
      return r < n.onda + n.asienta ? (this.onda.draw({
        centro: t.at,
        radio: this.regla.bala.radio,
        camX: this.ctx.fx.camX,
        time: this.time,
        frente: 1.05 * l(u(r / n.onda)),
        asienta: u((r - n.onda) / n.asienta),
        alpha: 1 - u((r - n.onda - n.asienta * .4) / (n.asienta * .6))
      }), !0) : (this.onda.hide(), !1)
    }
    pozos() {
      let e = Z,
        t = [],
        n = this.reloj.t,
        r = u(n / (W.carga * e.arranca)),
        i = 1 - c(n, W.carga + .4, W.carga + 1.1);
      t.push({
        at: this.arranque,
        radius: e.roca * 1.6,
        open: l(r),
        crater: .6 * r,
        heave: r,
        glow: 1 - r * .6,
        seed: this.semilla * .11,
        fade: i
      });
      let a = this.reventon;
      if (a) {
        let n = l(c(a.e, 0, .1)),
          r = 1 - c(a.e, e.crater - e.craterSeVa, e.crater);
        t.push({
          at: a.at,
          radius: this.regla.bala.radio * .95,
          open: n,
          crater: .85 * n,
          heave: n,
          glow: 1 - c(a.e, .05, .4),
          seed: this.semilla * .37 + 3,
          fade: r
        })
      }
      return t
    }
    sombraDeRoca(e, t, n) {
      let r = 1 - Math.min(1, t / 90),
        i = Z.roca * n * (.75 + .25 * r);
      x(this.sombra, e, i * 1.25, this.ctx.fx.camX, 1971212, .08 + .1 * r), x(this.sombra, e, i * .8, this.ctx.fx.camX, 1971212, .1 + .16 * r)
    }
    grava(t, n, r, i, a) {
      let o = D();
      for (let s = 0; s < r; s++) {
        let r = C(0, Math.PI * 2),
          s = C(60, 170) * i,
          c = new f(S(o) ?? e.WHITE);
        c.anchor.set(.5), this.astillas.addChild(c), this.cuerpos.push({
          x: t.x + Math.cos(r) * n * .5,
          z: t.z + Math.sin(r) * n * .5,
          h: a,
          vx: Math.cos(r) * s,
          vz: Math.sin(r) * s,
          vh: C(140, 340) * i,
          rot: C(0, 6.28),
          spin: C(-8, 8),
          age: 0,
          life: C(.55, .9),
          size: C(1.6, 3.6),
          bounces: 0,
          sprite: c
        })
      }
    }
    pasarCuerpos(e, t) {
      for (let t = this.cuerpos.length - 1; t >= 0; t--) {
        let n = this.cuerpos[t];
        H(n, e, Z, e => this.polvoQueSube({
          x: e.x,
          z: e.z
        }, e.size, 1)) || this.cuerpos.splice(t, 1)
      }
      for (let e of this.cuerpos) e.piece ? U(e, t) : V(e, t)
    }
    polvoQueSube(e, t, n) {
      let r = m(),
        a = i(e.x, e.z, this.ctx.fx.camX),
        o = a.scale;
      this.ctx.fx.smoke.burst(n, () => ({
        texture: r.puff,
        x: a.sx + C(-.5, .5) * t * o,
        y: a.sy - C(2, 2 + t * .5) * o,
        vx: C(-15, 15) * o,
        vy: -C(14, 34) * o,
        drag: 1.4,
        life: C(.7, 1.1),
        scaleFrom: .18 * o,
        scaleTo: C(.4, .62) * o,
        alphaFrom: .55,
        alphaTo: 0,
        tint: O.dust,
        rotation: C(0, 6.28),
        rotationSpeed: C(-.6, .6),
        depthScale: o
      }))
    }
    fizzle() {
      this.luz.cortar();
      let e = this.ultimo ?? {
        pos: this.arranque,
        h: 0
      };
      this.ahogada = {
        e: 0,
        desde: e
      }
    }
    dibujarAhogo(e) {
      let t = this.ahogada;
      if (!t) return;
      t.e += e;
      let n = .22;
      if (t.e < n) {
        let e = t.e / n,
          r = t.desde.h * (1 - e * e),
          a = i(t.desde.pos.x, t.desde.pos.z, this.ctx.fx.camX),
          o = Z.roca * a.scale * .9;
        this.roca.mesh.zIndex = -t.desde.pos.z, this.roca.draw({
          floorX: a.sx,
          floorY: a.sy,
          unit: o,
          height: r * a.scale + o * .6,
          rot: k(0, this.giro),
          soil: .4
        })
      } else t.e - e < n && (this.ctx.fx.shake(4, .15), this.grava(t.desde.pos, Z.roca, 8, .8, 4), this.polvoQueSube(t.desde.pos, Z.roca, 5))
    }
  };

function Q(e, t, n, r, i) {
  let a = new B(e, t, n, r, K);
  return i?.(a), s(e).add(a), !0
}
var ie = {
  ...t,
  cast: (e, t, n, r) => Q(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t >= W.minimo && t <= _(e) * .85
  }
};

function $(e, t, n, i) {
  let a = _(t) || 240,
    s = z(e.pos, n, a, i, W.minimo),
    c = ee(e.pos, s, i),
    l = Math.min(o(e.pos, s), r(e.pos, c, a, e.mapa));
  return {
    dir: c,
    largo: l,
    centro: {
      x: e.pos.x + c.x * l,
      z: e.pos.z + c.z * l
    }
  }
}
var ae = {
  ...ie,
  cast: (e, t, n, r) => Q(e, t, n, r, t => e.fx.add(new re(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      cursor: r,
      toCursor: i
    }) {
      let a = $(t, n, r, i);
      e.arrow(t.pos, a.dir, a.largo, b(W.radioRoca)), e.target(a.centro, a.dir, n.radio ?? 38, {
        gap: 0,
        fill: .24
      })
    },
    wouldHit(e) {
      let t = $(e.caster, e.move, e.cursor, e.toCursor);
      return v(e, W.contacto, e.caster.pos, t.dir, t.largo, () => W.radioRoca + a.bodyRadius) || y(e, W.contacto, t.centro, e.move.radio ?? 38)
    }
  }
};
export {
  ae as
  default
};