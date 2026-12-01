import { prKnockOff as e } from "./regiones-Cx0SmwiM.js";
import { i as t } from "./catalogo-DkFXwXF5.js";
import { r as n } from "./nombres-DVc5gvfg.js";
import { n as r, t as i, u as a } from "./textures-B2S6_JIH.js";
import { D as o } from "./curvas-BnplgdOw.js";
import { t as s } from "./combateEventos-BQBeQY6p.js";
import { r as c, t as l } from "./piezaOrientada-2uHDhOOU.js";
import { n as u, r as d, t as f } from "./zarpazoHoenn-ja6JAkMU.js";
import { i as p, n as m, t as h } from "./darkFist-e2aTtj03.js";
var g = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uSweep;
uniform float uLado;
uniform float uFuerza;

const vec3 NEGRO = vec3(0.020, 0.018, 0.030);
const vec3 HUMO = vec3(0.075, 0.068, 0.095);
const vec3 FRIO = vec3(0.79, 0.82, 0.89);
${a}
${r}

void main() {
  // el centro del barrido queda junto al cuerpo (atrás en el quad); la mano va de un costado al otro por delante
  vec2 p = vec2(vUV.x + 0.85, vUV.y * uLado);
  // el humo tiembla: domain warp chico que corre hacia atrás del barrido
  vec2 w = vec2(fbm(p * 2.3 + vec2(uTime * 1.7, uSeed)), fbm(p * 2.3 + vec2(uSeed, -uTime * 1.9))) - 0.5;
  p += w * 0.16;
  float rho = length(p);
  float th = atan(p.y, p.x);
  float desde = 1.25;
  float cabeza = mix(desde, -1.2, uSweep);
  float u = th - cabeza;
  float largo = max(desde - cabeza, 0.02);
  float along = clamp(u / largo, 0.0, 1.0);
  float R = 1.32;
  float ancho = (0.34 + 0.1 * uFuerza) * mix(1.0, 0.45, along);
  float dr = (rho - R) / ancho;
  float n = fbm(vec2(th * 3.2 - uTime * 2.5, rho * 3.6) + uSeed);
  // la estela: humo que se deshace hacia el arranque y hacia los bordes (densidad por distancia + ruido que se mueve)
  float frente = smoothstep(-0.06, 0.05, u);
  float cola = 1.0 - smoothstep(0.55, 1.0, along + 0.25 * (n - 0.5));
  float cuerpo = (1.0 - smoothstep(0.45, 1.0, abs(dr) + 0.45 * (n - 0.5))) * frente * cola;
  // la mano: cuatro surcos paralelos al barrido, solo cerca de la cabeza
  float mano = exp(-pow(u / 0.32, 2.0)) * frente;
  float surcos = smoothstep(0.35, 0.9, 0.5 + 0.5 * cos(dr * 3.14159 * 1.9 + 0.4)) * (1.0 - smoothstep(0.7, 1.05, abs(dr)));
  float filo = mano * surcos * smoothstep(0.62, 0.95, 0.5 + 0.5 * cos(dr * 3.14159 * 1.9 + 0.4 - 0.5)) * (0.55 + 0.45 * n);
  float dens = clamp(cuerpo * (0.55 + 0.3 * n) + mano * surcos * 0.35, 0.0, 1.0);
  vec3 col = mix(HUMO, NEGRO, smoothstep(0.25, 0.9, dens));
  col = mix(col, FRIO, clamp(filo * 0.9, 0.0, 1.0));
  float a = clamp(dens * 0.55 + filo * 0.55, 0.0, 0.72);
  // nada toca el borde del quad
  float borde = 1.0 - smoothstep(0.9, 1.0, max(abs(vUV.x), abs(vUV.y)) / 1.2);
  finalColor = vec4(col * a, a) * borde * uAlpha;
}
`,
  _ = class extends l {
    constructor() {
      super(g, `knock-off-swat`, {
        uSweep: 0,
        uLado: 1,
        uFuerza: 0
      })
    }
  },
  v = {
    adelante: .32,
    medio: .78,
    uv: 1.2,
    vuelo: .75,
    alto: 46,
    lejos: 70
  },
  y = class extends d {
    pieza1 = this.pieza(new _);
    arrancados = [];
    fuerza = 0;
    lado = 1;
    constructor(e, t) {
      super(e, t), (this.caster.container.parent ?? e.fx.world).addChild(this.pieza1.mesh)
    }
    alCargar() {
      if (Math.random() < .5) {
        let e = this.caster.bodyScreenPoint,
          t = this.caster.depthScale;
        p(this.ctx.fx.particles, {
          x: e.x,
          y: e.y,
          escala: t,
          cantidad: 1,
          dispersion: 22 * t,
          tamano: .7
        })
      }
    }
    alSalir() {
      let e = this.apoyo(v.adelante, v.medio, v.uv);
      this.lado = e.axis.x >= 0 ? -1 : 1, this.caster.flashTint(h.sunk, .18)
    }
    alTajear(e, t) {
      let n = this.apoyo(v.adelante, v.medio, v.uv);
      this.pieza1.dibujar(n.marco, this.time, t);
      let r = this.pieza1.uni;
      r.uSweep = e, r.uLado = this.lado, r.uFuerza = this.fuerza, this.pieza1.mesh.zIndex = n.zIndex, this.volarArrancados()
    }
    alGolpe(e, t) {
      if (t <= 0) return;
      let n = e.bodyScreenPoint,
        r = e.depthScale,
        i = this.regla.dir;
      m(this.ctx.fx.particles, n.x, n.y, r, 14 * r, i.x, i.z * .5, .7), e.flashTint(3814982, .18), this.ctx.fx.shake(3.2, .12)
    }
    alFallo(e) {
      let t = c(e, 14, this.ctx.fx.camX);
      p(this.ctx.fx.particles, {
        x: t.x,
        y: t.y,
        escala: t.s,
        cantidad: 6,
        dispersion: 26 * t.s,
        dirX: -this.regla.dir.x,
        dirY: 0
      })
    }
    alDesarme(e) {
      this.fuerza = 1;
      let r = this.regla.desarmados.get(e),
        i = r === void 0 ? void 0 : t(r),
        a = e.bodyScreenPoint,
        c = e.depthScale,
        l = this.regla.dir.x >= 0 ? 1 : -1;
      this.arrancados.push({
        x: a.x,
        y: a.y,
        piso: e.feetScreenPoint.y,
        vx: l,
        s: c,
        t0: this.time,
        cayo: !1
      }), m(this.ctx.fx.particles, a.x, a.y, c, 18 * c, this.regla.dir.x, 0, 1.05), this.ctx.fx.shake(4.5, .16), i && this.ctx.fx.floatingText(o(e), s().objeto(n(i)), h.cold, c * 1.15)
    }
    ocultar() {
      this.pieza1.hide()
    }
    restosTerminados() {
      return this.arrancados.every(e => this.time - e.t0 >= v.vuelo)
    }
    volarArrancados() {
      let e = i();
      for (let t of this.arrancados) {
        let n = (this.time - t.t0) / v.vuelo;
        if (n >= 1) continue;
        let r = t.x + t.vx * v.lejos * t.s * n,
          i = t.y + (t.piso - t.y) * n,
          a = i - v.alto * t.s * 4 * n * (1 - n),
          o = this.time * 22;
        this.ctx.fx.particles.spawn({
          texture: e.glow,
          x: r,
          y: a,
          life: .05,
          scaleFrom: .34 * t.s,
          scaleTo: .3 * t.s,
          alphaFrom: .55,
          alphaTo: 0,
          tint: h.cold,
          blend: `add`,
          depthScale: t.s
        }), this.ctx.fx.particles.spawn({
          texture: e.spark,
          x: r,
          y: a,
          life: .05,
          scaleFrom: .42 * t.s,
          scaleTo: .36 * t.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: 16777215,
          blend: `add`,
          rotation: o,
          depthScale: t.s
        }), Math.random() < .6 && this.ctx.fx.particles.spawn({
          texture: e.spark,
          x: r,
          y: a,
          vx: -t.vx * 30 * t.s,
          vy: 20 * t.s,
          drag: 3,
          life: .22,
          scaleFrom: .12 * t.s,
          scaleTo: .02 * t.s,
          alphaFrom: .9,
          alphaTo: 0,
          tint: h.coldDim,
          blend: `add`,
          depthScale: t.s
        }), n > .94 && !t.cayo && (this.ctx.fx.particles.burst(5, () => ({
          texture: e.spark,
          x: r,
          y: i,
          vx: (Math.random() - .5) * 120 * t.s,
          vy: -(40 + Math.random() * 80) * t.s,
          gravity: 420 * t.s,
          drag: 1.5,
          life: .3,
          scaleFrom: .12 * t.s,
          scaleTo: .02 * t.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: h.cold,
          blend: `add`,
          depthScale: t.s
        })), t.cayo = !0)
      }
    }
  },
  b = {
    ...e,
    ...u,
    ...f(y)
  };
export {
  b as
  default
};