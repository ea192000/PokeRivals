import { $a as e, eo as t, prPounce as n, Pi as r } from "./regiones-Cx0SmwiM.js";
import { Oa as i, Ta as a, ja as o, Ui as s, uo as c, Xi as l, zi as u } from "./regiones-Cx0SmwiM.js";
import { Gt as d } from "./curvas-BnplgdOw.js";
import { gt as f, o as p, t as m } from "./curvas-BnplgdOw.js";
import { m as h, n as g, t as _, u as v } from "./textures-B2S6_JIH.js";
import { xn as y, v as b, S as x, $ as S } from "./curvas-BnplgdOw.js";
import { n as C, t as w } from "./range-DC-rMSFh.js";
import { r as T } from "./indicatorShapes-JI5Tpk-x.js";
import { r as E, t as D } from "./soltar-C-BGb-xG.js";
import { n as O, t as k } from "./azarDeVista-fzsAg90c.js";
import { n as A } from "./waterPuddle-DJkIS7aL.js";
import { n as j, r as M } from "./shaderMesh-IfYWiGQI.js";
import { t as N } from "./vistaDeRegla-DL6Iibsz.js";
import { t as P } from "./reglaPorFases-ZUVsn6_W.js";
import { n as F, t as I } from "./plantaBichoHoenn-l_4zJCQ4.js";
var L = {
  carga: r.corto,
  aire: .34,
  cima: .42,
  altura: 30,
  distanciaMinima: 20,
  empuje: 20,
  aturdimiento: .26,
  recuperaGolpe: .14,
  recuperaFallo: .32
};

function R(e, t, n, r) {
  let a = t.x - e.x,
    o = t.z - e.z,
    s = i.hypot(a, o),
    c = s > 1e-6 ? a / s : r.x,
    l = s > 1e-6 ? o / s : r.z,
    u = Math.min(n, Math.max(L.distanciaMinima, s));
  return {
    x: e.x + c * u,
    z: e.z + l * u
  }
}

function z(e, t, n) {
  let r = Math.min(1, Math.max(0, n)),
    a = 1 - (1 - r) * (1 - r) * (1 - .35 * r),
    o = {
      x: e.x + (t.x - e.x) * a,
      z: e.z + (t.z - e.z) * a
    },
    s = L.cima,
    c = r <= s ? L.altura * i.sin(r / s * (Math.PI / 2)) : L.altura * (1 - i.pow((r - s) / (1 - s), 2));
  return {
    pos: o,
    altura: Math.max(0, c)
  }
}

function B(e, t, n, r) {
  return r === `suelo` && u(e, n) <= t
}
var V = .06;

function H(e, n, r, i, a) {
  return t(e, R(n, r, i, a), c.bodyRadius)
}
var U = class extends P {
    destino;
    radio;
    fase = `carga`;
    tFase = 0;
    origen;
    k = 0;
    cayoSobreAlguien = !1;
    recoverFor = 0;
    constructor(e, t, n, r) {
      super(e, t, n), this.destino = r, this.radio = n.radio ?? 28, this.origen = t.pos, t.lockControl(!0), t.faceTowardWorld(r), t.playHold(`Charge`, .4)
    }
    update(e) {
      switch (this.liberada || this.caster.setArmored(this.caster.isAlive && y(this.move.id, this.fase)), this.t += e, this.tFase += e, this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? this.terminar(`ahogo`) : (this.tFase >= L.carga && this.despegar(), !1);
        case `aire`:
          return this.caster.isAlive ? this.caster.derribado ? (D(this.caster), this.terminar(`corta`)) : (this.volar(), !1) : this.terminar();
        case `aterriza`:
          return this.tFase >= V && (this.fase = `recover`, this.tFase = 0, this.recoverFor = this.cayoSobreAlguien ? L.recuperaGolpe : L.recuperaFallo, this.caster.releaseHold(), this.caster.isAlive && this.caster.play(`Idle`, !0)), !1;
        case `recover`:
          return this.tFase >= this.recoverFor && this.terminar();
        case `fin`:
          return !0
      }
    }
    destroy() {
      this.fase === `aire` && D(this.caster), super.destroy()
    }
    alSoltar() {
      E(this.caster, !0)
    }
    terminar(e) {
      return this.fase = `fin`, this.liberar(), e && this.emitirFase(e), !0
    }
    despegar() {
      this.fase = `aire`, this.tFase = 0, this.origen = this.caster.pos, this.caster.estado = `aire`, this.caster.playHold(`Attack`, .5), this.emitirFase(`aire`, {
        en: this.destino
      })
    }
    volar() {
      this.k = Math.min(1, this.tFase / L.aire);
      let e = z(this.origen, this.destino, this.k);
      this.caster.x = e.pos.x, this.caster.z = e.pos.z, this.caster.altura = e.altura, this.k >= 1 && this.aterrizar()
    }
    aterrizar() {
      this.fase = `aterriza`, this.tFase = 0, this.caster.isAlive && (this.caster.x = this.destino.x, this.caster.z = this.destino.z), D(this.caster), this.emitirFase(`aterriza`, {
        en: this.destino
      });
      for (let e of S(this.ctx, this.caster)) {
        if (e.isInvulnerable || s(`melee`, e.estado) === 0 || !B(this.destino, this.radio, e.pos, e.estado)) continue;
        let t = b(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: L.empuje,
          stun: L.aturdimiento
        }, this.origen);
        if (!t || t.bloqueado) continue;
        this.cayoSobreAlguien = !0, this.emitirFase(`golpe`, {
          a: e,
          en: e.pos,
          dano: t.dano
        });
        let n = this.move.bajar;
        t.dano > 0 && n && a(n.prob, d(this.ctx).siguiente) && x(this.ctx, e, n.stat, n.etapas)
      }
    }
  },
  W = 16,
  G = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uGrid;
uniform float uR;
uniform float uAviso;
uniform float uAplasta;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
${v}
${g}
${F}

void main() {
  vec2 wp = vUV * uGrid;
  float d = length(wp);
  float ang = atan(wp.y, wp.x);
  float n = fbm(wp * 0.08 + uSeed + vec2(uTime * 0.6, -uTime * 0.4));
  float x = d / uR;

  // aviso: sombra que crece y borde de tramos que corren
  float rs = 0.35 + 0.6 * uAviso;
  float sombra = (1.0 - smoothstep(rs * 0.6, rs, x + (n - 0.5) * 0.12)) * uAviso * 0.45;
  float tramos = step(0.45, fract(ang * 3.0 / 3.14159 + uTime * 1.8 + uSeed));
  float borde = exp(-pow((x - 1.0) / 0.06, 2.0)) * mix(tramos, 1.0, uAviso * uAviso) * uAviso;

  // aplastón: onda, rayos que salpican y mancha
  float a = uAplasta;
  float vivo = step(0.001, a) * (1.0 - a);
  float ro = 0.4 + 1.1 * (1.0 - (1.0 - a) * (1.0 - a));
  float onda = exp(-pow((x - ro) / (0.08 + 0.1 * a), 2.0)) * vivo;
  float sector = floor(ang * 7.0 / 3.14159 + uSeed);
  float largo = 0.6 + 0.7 * hash(vec2(sector, uSeed));
  float centroRayo = (sector + 0.5) * 3.14159 / 7.0 - uSeed * 3.14159 / 7.0;
  float rayo = exp(-pow((ang - centroRayo) * d / 3.0, 2.0)) * smoothstep(0.3, 0.5, x) * (1.0 - smoothstep(largo * ro, largo * ro + 0.2, x)) * step(0.4, hash(vec2(sector + 9.0, uSeed))) * vivo;
  float mancha = (1.0 - smoothstep(0.35, 0.75, x + (n - 0.5) * 0.3)) * step(0.001, a) * smoothstep(a * 1.1, a * 1.1 + 0.15, n * 0.9 + 0.1);

  float luz = clamp(borde * 0.9 + onda * 0.85 + rayo * 0.8 + mancha * 0.45, 0.0, 1.0);
  vec3 col = bichoRamp(clamp(0.45 + 0.4 * onda + 0.35 * rayo + 0.2 * borde, 0.0, 1.0));
  col = mix(col, B_NUCLEO, clamp(pow(onda, 3.0) * 0.7 + pow(rayo, 3.0) * 0.5, 0.0, 1.0));
  vec3 rgb = col * luz;
  float alpha = clamp(luz + sombra * (1.0 - luz), 0.0, 0.9);
  float marco = 1.0 - smoothstep(0.86, 0.98, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(rgb, alpha) * marco * uAlpha;
}
`,
  K = class extends j {
    constructor(e = Math.random() * 50) {
      let t = A({
        x: 0,
        z: 0
      }, 1, 0, W);
      super(new h({
        positions: t.positions,
        uvs: t.uvs,
        indices: t.indices
      }), {
        fragment: G,
        name: `pounce-floor`,
        grupo: `pounceFloorUniforms`,
        uniforms: {
          uGrid: M(1),
          uR: M(1),
          uAviso: M(0),
          uAplasta: M(0),
          uTime: M(0),
          uSeed: M(e),
          uAlpha: M(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > .002 && (e.aviso > .002 || e.aplasta > 0 && e.aplasta < 1);
      if (this.mesh.visible = t, !t) return;
      let n = e.radio * 1.7 + 8;
      this.geometry.positions = A(e.centro, n, e.camX, W).positions;
      let r = this.u;
      r.uGrid = n, r.uR = e.radio, r.uAviso = e.aviso, r.uAplasta = e.aplasta, r.uTime = e.time, r.uAlpha = e.alpha
    }
  },
  q = [I.nucleo, I.lima, I.cuerpo],
  J = {
    agazapa: .82,
    estira: 1.14,
    aplaston: .42,
    salpica: 16,
    estela: 70
  },
  Y = class extends N {
    piso = new K;
    cayoEn = null;
    finEn = null;
    acc = 0;
    aplastado = !0;
    constructor(e, t) {
      super(e, t), this.pieza(this.piso), e.fx.floor.addChild(this.piso.mesh), this.caster.flashTint(14217344, L.carga)
    }
    destroy() {
      this.aplastado || this.caster.setSquash(1), super.destroy()
    }
    alFase(e) {
      e.nombre === `aterriza` ? this.aterrizar() : e.nombre === `golpe` && e.a ? this.pisar(e.a, (e.dano ?? 0) > 0) : (e.nombre === `ahogo` || e.nombre === `corta`) && (this.finEn = this.time)
    }
    dibujar(e) {
      let t = this.regla,
        n = J;
      if (t.fase === `carga`) {
        let e = m(t.tFase / L.carga),
          r = e > .5 ? Math.sin(this.time * 60) * .02 : 0;
        return this.aplastar(1 - (1 - n.agazapa) * p(e) + r, 1 + (1 - n.agazapa) * .6 * p(e)), this.ponerPiso(.25 + .5 * p(e), 0, 1), !1
      }
      if (t.fase === `aire`) {
        let r = t.k < L.cima ? n.estira : 1 + (n.estira - 1) * (1 - t.k);
        return this.aplastar(r, 1 / r), this.ponerPiso(.75 + .25 * t.k, 0, 1), this.estela(e), !1
      }
      if (this.aplastado || (this.aplastado = !0, this.caster.setSquash(1)), this.cayoEn !== null) {
        let e = m((this.time - this.cayoEn) / n.aplaston);
        return this.ponerPiso(0, e, 1), this.finEn === null && t.fase === `fin` && (this.finEn = this.time), e >= 1 && this.finEn !== null
      }
      this.finEn ??= this.time;
      let r = m((this.time - this.finEn) / .15);
      return this.ponerPiso(.6 * (1 - r), 0, 1), r >= 1
    }
    aplastar(e, t) {
      this.aplastado = !1, this.caster.setSquash(e, t)
    }
    ponerPiso(e, t, n) {
      let r = this.regla;
      this.piso.draw({
        centro: r.destino,
        radio: r.radio,
        aviso: e,
        aplasta: t,
        camX: this.ctx.fx.camX,
        time: this.time,
        alpha: n
      })
    }
    estela(e) {
      let t = this.caster.spriteScreenCenter,
        n = this.caster.depthScale;
      for (this.acc += e * J.estela; this.acc >= 1;) --this.acc, this.ctx.fx.particles.spawn({
        texture: _().spark,
        x: t.x + k(-10, 10) * n,
        y: t.y + k(-8, 8) * n,
        vx: k(-20, 20) * n,
        vy: k(-10, 20) * n,
        drag: 3,
        life: k(.12, .22),
        scaleFrom: k(.12, .2) * n,
        scaleTo: .02 * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: O(q),
        depthScale: n
      })
    }
    aterrizar() {
      this.cayoEn = this.time;
      let e = this.regla,
        t = o(e.destino.x, e.destino.z, this.ctx.fx.camX),
        n = t.scale,
        r = _();
      for (let e = 0; e < J.salpica; e++) {
        let i = e / J.salpica * Math.PI * 2 + k(-.2, .2),
          a = k(90, 200) * n;
        this.ctx.fx.particles.spawn({
          texture: r.disc,
          x: t.sx,
          y: t.sy - 4 * n,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * .45 - k(60, 140) * n,
          gravity: 520 * n,
          drag: 1.5,
          life: k(.28, .42),
          scaleFrom: k(.08, .14) * n,
          scaleTo: .03 * n,
          alphaFrom: 1,
          alphaTo: .2,
          tint: O(q),
          depthScale: n
        })
      }
      for (let i = 0; i < 8; i++) {
        let i = k(0, Math.PI * 2);
        this.ctx.fx.particles.spawn({
          texture: r.puff,
          x: t.sx + Math.cos(i) * e.radio * .6 * n,
          y: t.sy + Math.sin(i) * e.radio * .25 * n,
          vx: Math.cos(i) * 50 * n,
          vy: -k(5, 20) * n,
          drag: 3,
          life: k(.3, .45),
          scaleFrom: .3 * n,
          scaleTo: .55 * n,
          alphaFrom: .4,
          alphaTo: 0,
          tint: 13153930,
          depthScale: n
        })
      }
      this.ctx.fx.shake(3, .12)
    }
    pisar(e, t) {
      let n = e.spriteScreenCenter,
        r = e.depthScale,
        i = _();
      this.ctx.fx.particles.spawn({
        texture: i.glow,
        x: n.x,
        y: n.y,
        life: .2,
        scaleFrom: .5 * r,
        scaleTo: 1 * r,
        alphaFrom: .65,
        alphaTo: 0,
        tint: I.lima,
        depthScale: r
      });
      for (let e = 0; e < 10; e++) {
        let e = k(-Math.PI, 0),
          t = k(80, 180) * r;
        this.ctx.fx.particles.spawn({
          texture: i.streak,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 4,
          life: k(.14, .24),
          scaleFrom: .2 * r,
          scaleTo: .04 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: O(q),
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: r
        })
      }
      t && e.flashTint(I.nucleo, .16), this.ctx.fx.shake(4, .14)
    }
  };

function X(t, n, r, i, a) {
  let o = C(n.pos, i, l(n.direction)),
    s = new U(t, n, r, H(e(t), n.pos, i, w(r), o));
  return a?.(s), f(t).add(s), !0
}
var Z = {
  ...n,
  cast: (e, t, n, r) => X(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= w(e),
    lead: () => L.carga + L.aire
  },
  cast: (e, t, n, r) => X(e, t, n, r, t => e.fx.add(new Y(e, t))),
  indicator: {
    draw(t, {
      ctx: n,
      caster: r,
      move: i,
      cursor: a,
      toCursor: o
    }) {
      let s = w(i);
      t.rangeCircle(r.pos, s), t.target(H(e(n), r.pos, a, s, o), o, i.radio ?? 28, {
        gap: 0,
        fill: .22
      }), t.feetRing(r, o)
    },
    wouldHit: t => T(t, `melee`, H(e(t.ctx), t.caster.pos, t.cursor, w(t.move), t.toCursor), t.move.radio ?? 28)
  }
};
export {
  Z as
  default
};