import { azarConSemilla as a } from "/js/arenas/common/pixels.js";
import { a as e, w as t } from "/js/engine/canvas-pool.js";
import { prDrainingKiss as n } from "/js/rules/regions.js";
import { uo as r, zi as i } from "/js/rules/regions.js";

import { c as o, gt as s, l as c, o as l, t as u } from "/js/game/curves.js";
import { l as d, s as f } from "/js/engine/filter.js";
import { d as p, g as m, _ as h, t as g, u as _ } from "/js/game/textures.js";
import { n as v } from "/js/engine/canvas-renderer.js";
import { Nn as y } from "/js/game/curves.js";
import { t as b } from "/js/effects/range.js";
import { r as x, t as S } from "/js/game/floor-shapes.js";
import { l as C } from "/js/rules/rules.js";
import { n as w } from "/js/game/visual-random.js";
import { i as T, n as E, s as D } from "/js/game/lightning-path.js";
import { n as O } from "/js/game/paralysis.js";
import { n as k, r as A, t as j } from "/js/rules/drain-rule.js";
import { a as M, i as N, n as P, o as F, r as I, t as L } from "/js/effects/drain-shapes.js";
import { t as R } from "/js/rules/rule-visual.js";
import { n as z } from "/js/effects/play-rough-art.js";
var B = 26,
  V = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uT;
uniform float uTime;
uniform float uViaje;
uniform float uCola;
uniform float uRetrasoMax;
uniform float uAlpha;

const vec3 BLANCO = vec3(1.0, 0.96, 0.98);
const vec3 ROSA = vec3(1.0, 0.62, 0.80);
const vec3 HONDO = vec3(0.90, 0.36, 0.62);
const vec3 LILA = vec3(0.86, 0.72, 1.0);

${_}

float halo(float d, float k) {
  return max(0.0, (exp(-d * d * k) - exp(-k)) / (1.0 - exp(-k)));
}

void main() {
  float idx = floor(vUV.y * 0.25 + 1e-3);
  float s = vUV.y - idx * 4.0;
  float delay = uRetrasoMax * fract(idx * 0.618034);
  float head = (uT - delay) / uViaje;
  float tail = (uT - delay - uCola) / uViaje;
  float shown = smoothstep(tail, tail + 0.18, s) * (1.0 - smoothstep(head - 0.04, head, s));
  if (shown <= 0.002) discard;
  float tip = exp(-max(head - s, 0.0) / 0.08);
  float d = abs(vUV.x);
  // el latido: pulsos que corren hacia el lanzador (la vida que se lleva), con una iridiscencia lila que pasa
  float pulso = pow(0.5 + 0.5 * sin(s * 22.0 - uTime * 16.0 + idx * 1.7), 3.0);
  float n = noise(vec2(s * 9.0 - uTime * 6.0, vUV.x * 3.0 + idx * 2.3));
  float wob = (n - 0.5) * 0.2 * sin(3.14159 * clamp(s, 0.0, 1.0));
  float dc = abs(vUV.x - wob);
  float edge = 1.0 - smoothstep(0.75, 1.0, d);
  float wide = halo(d, 2.4);
  float inner = halo(d, 7.0) * (0.55 + 0.45 * pulso);
  float w = 0.07 + 0.05 * pulso + 0.05 * tip;
  float core = exp(-dc * dc / (w * w)) * edge;
  float k = shown * uAlpha;
  float wideA = wide * 0.2 * k;
  float innerA = inner * (0.42 + 0.2 * tip) * k;
  float coreA = core * clamp(0.45 + 0.35 * pulso + 0.4 * tip, 0.0, 1.0) * k;
  vec3 innerCol = mix(HONDO, ROSA, 0.35 + 0.5 * pulso);
  innerCol = mix(innerCol, LILA, 0.25 * smoothstep(0.5, 0.9, n));
  vec3 coreCol = mix(ROSA, BLANCO, clamp(0.35 + 0.5 * tip + 0.3 * pulso, 0.0, 1.0));
  vec3 rgb = ROSA * wideA + innerCol * innerA + coreCol * coreA * 1.1;
  float a = clamp(wideA * 0.75 + innerA * 0.8 + coreA * 0.8, 0.0, 1.0);
  finalColor = vec4(rgb, a);
}
`,
  H = class {
    mesh;
    geometry;
    shader;
    hebras;
    positions;
    uvs;
    xs = new Float32Array(B);
    ys = new Float32Array(B);
    hs = new Float32Array(B);
    uniforms;
    constructor(n) {
      this.hebras = n;
      let r = D(B),
        i = Math.max(4, r * n.length);
      this.positions = new Float32Array(i * 2), this.uvs = new Float32Array(i * 2);
      let a = [];
      n.forEach((e, t) => {
        let n = t * r;
        for (let e = 0; e < 25; e++) {
          let r = t * 4 + e / 25,
            i = t * 4 + (e + 1) / 25;
          this.uvs.set([1, r, -1, r, 1, i, -1, i], (n + e * 4) * 2)
        }
        T(B, n, a)
      }), this.geometry = new h({
        positions: this.positions,
        uvs: this.uvs,
        indices: new Uint32Array(a.length > 0 ? a : [0, 0, 0])
      }), this.shader = e.from({
        gl: {
          vertex: p,
          fragment: V,
          name: `draining-kiss-strands`
        },
        resources: {
          besoUniforms: {
            uT: {
              value: 0,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uViaje: {
              value: .5,
              type: `f32`
            },
            uCola: {
              value: L.cola,
              type: `f32`
            },
            uRetrasoMax: {
              value: L.retrasoMax,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.besoUniforms.uniforms, this.mesh = new m({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    punto(e, t, n) {
      let r = this.hebras[t];
      return r ? M(this.salida(e, r), e.hasta, r, e.time, n) : e.hasta
    }
    draw(e) {
      let t = this.hebras.length > 0 && e.alpha > .004 && e.t > 0;
      if (this.mesh.visible = t, !t) return;
      let n = D(B);
      this.hebras.forEach((t, r) => {
        let i = this.salida(e, t);
        for (let n = 0; n < B; n++) {
          let r = n / 25,
            a = M(i, e.hasta, t, e.time, r);
          this.xs[n] = a.x, this.ys[n] = a.y, this.hs[n] = e.medio * (e.escalaDesde + (e.escalaHasta - e.escalaDesde) * r) * P(r)
        }
        E(this.xs, this.ys, this.hs, B, this.positions, this.uvs, r * n)
      }), this.geometry.getBuffer(`aPosition`).update(), this.geometry.getBuffer(`aUV`).update();
      let r = this.uniforms;
      r.uT = e.t, r.uTime = e.time, r.uViaje = Math.max(.001, e.viaje), r.uAlpha = e.alpha
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
    salida(e, t) {
      return {
        x: e.desde.x + t.sale.x * e.cuerpo.x * .6,
        y: e.desde.y + t.sale.y * e.cuerpo.y * .6
      }
    }
  },
  U = {
    rosa: 16748480,
    palido: 16765412,
    hondo: 15755942,
    blanco: 16777215,
    lila: 14468095,
    drenado: 14267332,
    absorbe: 16769262,
    chispas: [16777215, 16765412, 16748480]
  },
  W = {
    hebra: 14,
    corazones: 22,
    marcaDesde: 1.8,
    beso: .32,
    florece: .55,
    suben: 9,
    resto: .55,
    falla: .45
  },
  G = class extends R {
    radio;
    hebrasDeBeso = N(a(Math.floor(Math.random() * 1e9)));
    hilos;
    nodo = new d;
    nodoCorazones = new d;
    piso = new v;
    corazones = [];
    pool = [];
    fin;
    target;
    d = 0;
    fallaT = 0;
    prendida = !1;
    fallando = !1;
    curoEn = -1;
    acc = 0;
    ultimoRival;
    ultimoLanzador;
    piesDelRival;
    constructor(e, t) {
      super(e, t), this.radio = A(t.move), this.fin = I(this.hebrasDeBeso.length, y.viaje), this.hilos = this.pieza(new H(this.hebrasDeBeso)), this.ultimoLanzador = O(this.caster), this.piesDelRival = {
        ...t.punto
      }, this.ultimoRival = this.puntoComoCuerpo(), e.fx.floor.addChild(this.piso), this.nodo.addChild(this.hilos.mesh, this.nodoCorazones), e.fx.world.addChild(this.nodo)
    }
    destroy() {
      super.destroy(), this.nodo.destroy({
        children: !0
      }), this.piso.destroy();
      for (let e of this.pool) e.destroy()
    }
    alFase(e) {
      e.nombre === `prende` ? this.alPrender() : e.nombre === `absorbe` ? this.alAbsorber(e.dano ?? 0) : e.nombre === `falla` && (this.fallando = !0, this.fallaT = 0, this.chispasDeLaMarca())
    }
    dibujar(e) {
      if (this.caster.isRetired) return !0;
      if (this.seguir(), this.fallando) {
        this.fallaT += e;
        let t = c(this.fallaT, 0, W.falla);
        return this.marca(this.radio * o(1, 1.5, l(t)), (1 - t) * .7, 0), t >= 1
      }
      if (this.prendida) return this.drenando(e);
      let t = c(this.time, 0, y.carga);
      return this.marca(this.radio * o(W.marcaDesde, 1, l(t)), .4 + .6 * t, t), Math.random() < .7 && this.chispaQueSeJunta(this.ultimoLanzador), !1
    }
    seguir() {
      this.target && !this.target.isRetired && (this.ultimoRival = O(this.target), this.piesDelRival = {
        ...this.target.pos
      }), this.caster.isAlive && (this.ultimoLanzador = O(this.caster))
    }
    puntoComoCuerpo() {
      let e = x(this.regla.punto, this.ctx.fx.camX),
        t = r.bodyRadius * e.scale;
      return {
        x: e.x,
        y: e.y - t * .4,
        hw: t,
        hh: t * .5
      }
    }
    marca(e, t, n) {
      let r = this.piso,
        i = this.ctx.fx.camX;
      r.clear(), !(t <= .01) && (S(r, this.piesDelRival, e * 1.18, i, U.rosa, .07 * t), S(r, this.piesDelRival, e, i, U.palido, (.16 + .12 * n) * t), S(r, this.piesDelRival, e * .55, i, U.blanco, .1 * t * n))
    }
    alPrender() {
      let e = this.regla.target;
      if (!e) return;
      this.target = e, this.ultimoRival = O(e), this.piesDelRival = {
        ...e.pos
      }, this.prendida = !0, this.d = 0, e.flashTint(U.drenado, .6);
      let t = this.ultimoRival,
        n = e.depthScale,
        r = z(),
        i = g(),
        a = {
          x: this.ultimoLanzador.x - t.x,
          y: this.ultimoLanzador.y - t.y
        },
        o = Math.hypot(a.x, a.y) || 1,
        s = Math.atan2(a.y, a.x) * .15,
        c = this.ctx.fx;
      c.particles.spawn({
        texture: r,
        x: t.x,
        y: t.y - t.hh * .2,
        life: W.beso,
        scaleFrom: .5 * n,
        scaleTo: .95 * n,
        alphaFrom: .85,
        alphaTo: 0,
        tint: U.rosa,
        rotation: s,
        depthScale: n
      }), c.particles.spawn({
        texture: r,
        x: t.x,
        y: t.y - t.hh * .2,
        vx: a.x / o * 90 * n,
        vy: a.y / o * 90 * n,
        life: W.beso,
        scaleFrom: .42 * n,
        scaleTo: .12 * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: U.blanco,
        blend: `add`,
        rotation: s,
        depthScale: n
      }), c.particles.spawn({
        texture: i.glow,
        x: t.x,
        y: t.y,
        life: .22,
        scaleFrom: .6 * n,
        scaleTo: 1.2 * n,
        alphaFrom: .45,
        alphaTo: 0,
        tint: U.palido,
        depthScale: n
      }), c.particles.burst(12, () => {
        let e = Math.random() * Math.PI * 2,
          r = (60 + Math.random() * 100) * n;
        return {
          texture: i.spark,
          x: t.x + Math.cos(e) * t.hw * .6,
          y: t.y + Math.sin(e) * t.hh * .6,
          vx: Math.cos(e) * r,
          vy: Math.sin(e) * r * .8,
          drag: 4,
          life: .28,
          scaleFrom: .18 * n,
          scaleTo: 0,
          alphaFrom: 1,
          alphaTo: 0,
          tint: w(U.chispas),
          blend: `add`,
          depthScale: n
        }
      }), c.shake(1.6, .08)
    }
    drenando(e) {
      this.d += e;
      let t = this.d,
        n = this.frame(this.caster.isAlive ? 1 : u(1 - (t - y.viaje) / .2));
      this.hilos.draw(n);
      let r = 1 - c(t, .08, .45);
      return this.marca(this.radio * (1 + .12 * (1 - r)), r, 1), this.soltarCorazones(e), this.moverCorazones(n), this.florecer(), t >= this.fin + W.resto && this.corazones.length === 0
    }
    frame(e) {
      let t = this.ultimoRival,
        n = this.ultimoLanzador;
      return {
        desde: {
          x: t.x,
          y: t.y
        },
        hasta: {
          x: n.x,
          y: n.y
        },
        cuerpo: {
          x: t.hw,
          y: t.hh
        },
        escalaDesde: !this.target || this.target.isRetired ? this.caster.depthScale : this.target.depthScale,
        escalaHasta: this.caster.depthScale,
        medio: W.hebra,
        t: this.d,
        time: this.time,
        viaje: y.viaje,
        alpha: e
      }
    }
    alAbsorber(e) {
      if (this.curoEn = this.d, !this.caster.isAlive) return;
      this.caster.flashTint(U.absorbe, .3);
      let t = this.caster.depthScale,
        n = this.ultimoLanzador,
        r = z(),
        i = e > 0 ? W.suben : 3;
      this.ctx.fx.particles.burst(i, () => ({
        texture: r,
        x: n.x + (Math.random() - .5) * n.hw * 2.2,
        y: n.y + (Math.random() - .2) * n.hh * 1.4,
        vx: (Math.random() - .5) * 14 * t,
        vy: -(26 + Math.random() * 30) * t,
        drag: .6,
        life: .8 + Math.random() * .4,
        scaleFrom: (.14 + Math.random() * .08) * t,
        scaleTo: .05 * t,
        alphaFrom: .95,
        alphaTo: 0,
        tint: w([U.rosa, U.palido, U.hondo]),
        depthScale: t
      }))
    }
    florecer() {
      if (this.curoEn < 0 || !this.caster.isAlive) return;
      let e = c(this.d - this.curoEn, 0, W.florece);
      if (e >= 1 || Math.random() > .5) return;
      let t = this.ultimoLanzador,
        n = this.caster.depthScale;
      this.ctx.fx.particles.spawn({
        texture: g().glow,
        x: t.x,
        y: t.y,
        life: .06,
        scaleFrom: (t.hw + t.hh) / 64 * o(1.3, 2.2, e),
        scaleTo: (t.hw + t.hh) / 64 * 2.2,
        alphaFrom: .3 * (1 - e),
        alphaTo: 0,
        tint: U.rosa,
        depthScale: n
      })
    }
    soltarCorazones(e) {
      if (!(this.d > L.retrasoMax + L.cola || !this.caster.isAlive))
        for (this.acc += e * W.corazones; this.acc >= 1;) {
          --this.acc;
          let e = Math.floor(Math.random() * this.hebrasDeBeso.length),
            t = this.pool.pop() ?? new f;
          t.texture = z(), t.anchor.set(.5), t.tint = w([U.rosa, U.palido, U.blanco]), t.visible = !1, this.nodoCorazones.addChild(t), this.corazones.push({
            sprite: t,
            hebra: e,
            sale: Math.max(this.d, F(e)),
            viaje: y.viaje * (.9 + Math.random() * .3),
            escala: .1 + Math.random() * .07
          })
        }
    }
    moverCorazones(e) {
      for (let t = this.corazones.length - 1; t >= 0; t--) {
        let n = this.corazones[t],
          r = (this.d - n.sale) / n.viaje;
        if (r >= 1 || !this.caster.isAlive) {
          this.reciclar(t);
          continue
        }
        if (r < 0) continue;
        let i = this.hilos.punto(e, n.hebra, r),
          a = o(e.escalaDesde, e.escalaHasta, r);
        n.sprite.visible = !0, n.sprite.position.set(i.x, i.y);
        let s = 1 + .18 * Math.sin(this.time * 14 + t);
        n.sprite.scale.set(n.escala * a * s * Math.min(1, r / .12) * (1 - Math.max(0, (r - .8) / .2) * .7)), n.sprite.alpha = Math.min(1, r / .08) * (1 - Math.max(0, (r - .9) / .1))
      }
    }
    reciclar(e) {
      let t = this.corazones[e];
      t.sprite.visible = !1, this.nodoCorazones.removeChild(t.sprite), this.pool.push(t.sprite);
      let n = this.corazones.pop();
      e < this.corazones.length && (this.corazones[e] = n)
    }
    chispaQueSeJunta(e) {
      let t = this.caster.depthScale,
        n = Math.random() * Math.PI * 2,
        r = (e.hw + e.hh) * (.9 + Math.random() * .4),
        i = .2 + Math.random() * .08;
      this.ctx.fx.particles.spawn({
        texture: g().spark,
        x: e.x + Math.cos(n) * r,
        y: e.y + Math.sin(n) * r * .8,
        vx: -Math.cos(n) * r / i,
        vy: -Math.sin(n) * r * .8 / i,
        life: i,
        scaleFrom: .14 * t,
        scaleTo: .04 * t,
        alphaFrom: .9,
        alphaTo: .3,
        tint: w(U.chispas),
        blend: `add`,
        depthScale: t
      })
    }
    chispasDeLaMarca() {
      let e = this.target ? this.ultimoRival : this.puntoComoCuerpo(),
        t = x(this.piesDelRival, this.ctx.fx.camX).scale,
        n = g();
      this.ctx.fx.particles.burst(10, () => {
        let r = Math.random() * Math.PI * 2;
        return {
          texture: n.spark,
          x: e.x + Math.cos(r) * e.hw * 1.3,
          y: e.y + e.hh * .9 + Math.sin(r) * 4 * t,
          vx: Math.cos(r) * 30 * t,
          vy: -(30 + Math.random() * 30) * t,
          drag: 1.5,
          life: .5,
          scaleFrom: .16 * t,
          scaleTo: 0,
          alphaFrom: .9,
          alphaTo: 0,
          tint: w(U.chispas),
          blend: `add`,
          depthScale: t
        }
      })
    }
  },
  K = (e, t, n, r, i) => {
    let a = new j(e, t, n, C(e, t, r, b(n)));
    return i?.(a), s(e).add(a), !0
  },
  q = {
    ...n,
    cast: (e, t, n, r) => K(e, t, n, r),
    bot: {
      wants: (e, {
        d: t
      }) => t <= b(e) * .9,
      lead: () => y.carga
    },
    cast: (e, t, n, r) => K(e, t, n, r, t => e.fx.add(new G(e, t))),
    indicator: {
      draw(e, {
        ctx: t,
        caster: n,
        move: r,
        cursor: a,
        toCursor: o
      }) {
        e.rangeCircle(n.pos, b(r));
        let s = C(t, n, a, b(r));
        e.flatLane(n.pos, o, i(n.pos, s), 6), e.target(s, o, A(r), {
          gap: 0,
          fill: .2
        }), e.feetRing(n, o)
      },
      wouldHit: e => k(e.ctx, e.caster, e.move, C(e.ctx, e.caster, e.cursor, b(e.move))) !== void 0
    }
  };
export {
  q as
  default
};