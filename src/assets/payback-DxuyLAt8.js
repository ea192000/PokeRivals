import { prPayback as e } from "./regiones-Cx0SmwiM.js";
import { n as t, t as n, u as r } from "./textures-B2S6_JIH.js";
import { D as i } from "./curvas-BnplgdOw.js";
import { t as a } from "./combateEventos-BQBeQY6p.js";
import { r as o, t as s } from "./piezaOrientada-2uHDhOOU.js";
import { n as c, r as l, t as u } from "./zarpazoHoenn-ja6JAkMU.js";
import { i as d, n as f, t as p } from "./darkFist-e2aTtj03.js";
var m = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uSweep;
uniform float uLado;
uniform float uCastigo;

const vec3 NEGRO = vec3(0.018, 0.016, 0.026);
const vec3 HUMO = vec3(0.085, 0.080, 0.105);
const vec3 FRIO = vec3(0.80, 0.83, 0.90);
${r}
${t}

// un gancho: arco de radio R que va del ángulo 'desde' (detrás) hasta la cabeza (adelante); densidad y filo
vec2 gancho(vec2 p, float R, float s, float grueso) {
  float rho = length(p);
  float th = atan(p.y, p.x);
  float desde = 2.7;
  float cabeza = mix(desde, -0.55, s);
  float u = th - cabeza;
  if (u < -0.12) return vec2(0.0);
  float largo = max(desde - cabeza, 0.02);
  float along = clamp(u / largo, 0.0, 1.0);
  float n = fbm(vec2(th * 3.0 + uTime * 3.0, rho * 5.0) + uSeed);
  float w = grueso * mix(1.0, 0.25, along);
  float d = abs(rho - R) / w;
  float frente = smoothstep(-0.12, 0.06, u);
  float cola = 1.0 - smoothstep(0.5, 1.0, along + 0.3 * (n - 0.5));
  float dens = (1.0 - smoothstep(0.4, 1.0, d + 0.5 * (n - 0.5))) * frente * cola;
  float filo = exp(-pow((rho - (R + w * 0.55)) / (0.03 + 0.02 * uCastigo), 2.0)) * exp(-pow(u / 0.5, 2.0)) * frente;
  return vec2(dens * (0.55 + 0.35 * n), filo);
}

void main() {
  vec2 p = vec2(vUV.x, vUV.y * uLado);
  vec2 w = vec2(fbm(p * 2.0 + vec2(uTime * 1.5, uSeed)), fbm(p * 2.0 + vec2(-uTime * 1.3, uSeed + 4.0))) - 0.5;
  p += w * 0.12;
  vec2 g0 = gancho(p, 0.86, uSweep, 0.28 + 0.14 * uCastigo);
  vec2 g1 = gancho(p * 1.22, 0.86, clamp(uSweep - 0.22, 0.0, 1.0), 0.2) * uCastigo * 0.85;
  float dens = clamp(max(g0.x, g1.x), 0.0, 1.0);
  float filo = clamp(max(g0.y, g1.y * 0.7), 0.0, 1.0);
  vec3 col = mix(HUMO, NEGRO, smoothstep(0.2, 0.85, dens));
  // más contraste (ajuste 2026-11-06): el negro más denso y el filo frío más vivo, y más todavía al castigar
  col = mix(col, FRIO, filo * (0.9 + 0.1 * uCastigo));
  float a = clamp(dens * (0.7 + 0.15 * uCastigo) + filo * 0.6, 0.0, 0.84 + 0.1 * uCastigo);
  float borde = 1.0 - smoothstep(0.92, 1.0, max(abs(vUV.x), abs(vUV.y)) / 1.2);
  finalColor = vec4(col * a, a) * borde * uAlpha;
}
`,
  h = class extends s {
    constructor() {
      super(m, `payback-hook`, {
        uSweep: 0,
        uLado: 1,
        uCastigo: 0
      })
    }
  },
  g = {
    adelante: .08,
    medio: 1,
    uv: 1.2,
    esquirlas: 14
  },
  _ = class extends l {
    gancho = this.pieza(new h);
    lado = 1;
    constructor(e, t) {
      super(e, t), (this.caster.container.parent ?? e.fx.world).addChild(this.gancho.mesh)
    }
    alCargar() {
      let e = this.caster.bodyScreenPoint,
        t = this.caster.depthScale,
        r = n();
      for (let n = 0; n < 2; n++) {
        let n = Math.random() * Math.PI * 2,
          i = (22 + Math.random() * 10) * t,
          a = .12;
        this.ctx.fx.particles.spawn({
          texture: r.puff,
          x: e.x + Math.cos(n) * i,
          y: e.y + Math.sin(n) * i * .7,
          vx: -Math.cos(n) * i / a,
          vy: -Math.sin(n) * i * .7 / a,
          life: a,
          scaleFrom: .22 * t,
          scaleTo: .08 * t,
          alphaFrom: .5,
          alphaTo: .2,
          tint: p.smoke,
          depthScale: t
        })
      }
    }
    alSalir() {
      let e = this.apoyo(g.adelante, g.medio, g.uv);
      this.lado = e.axis.x >= 0 ? -1 : 1, this.caster.flashTint(p.sunk, this.regla.castiga ? .3 : .16), this.regla.castiga && this.esquirlasDelCuerpo()
    }
    alTajear(e, t) {
      let n = this.apoyo(g.adelante, g.medio, g.uv);
      this.gancho.dibujar(n.marco, this.time, t);
      let r = this.gancho.uni;
      r.uSweep = e, r.uLado = this.lado, r.uCastigo = +!!this.regla.castiga, this.gancho.mesh.zIndex = n.zIndex
    }
    alGolpe(e, t) {
      if (t <= 0) return;
      let r = e.bodyScreenPoint,
        i = e.depthScale,
        a = this.regla.castiga,
        o = a ? 1.9 : 1.15,
        s = this.ctx.fx,
        c = n();
      f(s.particles, r.x, r.y, i, 20 * i, this.regla.dir.x, this.regla.dir.z * .5, o), s.smoke.spawn({
        texture: c.glow,
        x: r.x,
        y: r.y,
        life: a ? .42 : .3,
        scaleFrom: .3 * i,
        scaleTo: (a ? 1.5 : 1.05) * i,
        alphaFrom: a ? .85 : .65,
        alphaTo: 0,
        tint: p.black,
        depthScale: i
      });
      let l = Math.atan2(this.regla.dir.z * .5, this.regla.dir.x);
      s.particles.burst(a ? 16 : 9, () => {
        let e = l + (Math.random() - .5) * 1.6,
          t = (260 + Math.random() * 260) * i;
        return {
          texture: c.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 6,
          life: .14 + Math.random() * .08,
          scaleFrom: (a ? .42 : .32) * i,
          scaleTo: .04 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .6 ? p.cold : 16777215,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: i
        }
      }), a && s.particles.spawn({
        texture: c.glow,
        x: r.x,
        y: r.y,
        life: .1,
        scaleFrom: .5 * i,
        scaleTo: .2 * i,
        alphaFrom: .8,
        alphaTo: 0,
        tint: p.cold,
        blend: `add`,
        depthScale: i
      }), e.flashTint(a ? 1315354 : 2762548, a ? .36 : .22), s.flash(0, a ? .26 : .16, a ? .16 : .1), s.shake(a ? 10 : 6, a ? .26 : .16)
    }
    alFallo(e) {
      let t = o(e, 14, this.ctx.fx.camX);
      d(this.ctx.fx.particles, {
        x: t.x,
        y: t.y,
        escala: t.s,
        cantidad: 5,
        dispersion: 22 * t.s
      })
    }
    alCastigo(e) {
      let t = e.feetScreenPoint,
        r = e.depthScale,
        o = n();
      for (let [e, n, i] of [
          [.95, .46, .65],
          [1.35, .7, .36]
        ]) this.ctx.fx.smoke.spawn({
        texture: o.glow,
        x: t.x,
        y: t.y,
        life: n,
        scaleFrom: .15 * r,
        scaleTo: e * r,
        alphaFrom: i,
        alphaTo: 0,
        tint: p.black,
        stretch: 2,
        depthScale: r
      });
      d(this.ctx.fx.particles, {
        x: t.x,
        y: t.y - 6 * r,
        escala: r,
        cantidad: 16,
        dispersion: 50 * r,
        tamano: 1.4
      }), this.ctx.fx.floatingText(i(e), a().castigo, p.cold, r * 1.25)
    }
    ocultar() {
      this.gancho.hide()
    }
    esquirlasDelCuerpo() {
      let e = this.caster.bodyScreenPoint,
        t = this.caster.depthScale,
        r = n(),
        i = this.regla.dir.x >= 0 ? 1 : -1;
      this.ctx.fx.particles.burst(g.esquirlas, () => {
        let n = Math.PI + (Math.random() - .5) * 1.6,
          a = (150 + Math.random() * 160) * t;
        return {
          texture: r.streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(n) * a * i,
          vy: Math.sin(n) * a * .6 - 30 * t,
          drag: 5,
          life: .18 + Math.random() * .1,
          scaleFrom: .26 * t,
          scaleTo: .05 * t,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? p.cold : p.coldDim,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: t
        }
      })
    }
  },
  v = {
    ...e,
    ...c,
    ...u(_)
  };
export {
  v as
  default
};