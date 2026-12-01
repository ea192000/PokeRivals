import { prCrushClaw as e } from "./regiones-Cx0SmwiM.js";
import { ja as t } from "./regiones-Cx0SmwiM.js";
import { t as n } from "./curvas-BnplgdOw.js";
import { n as r, t as i, u as a } from "./textures-B2S6_JIH.js";
import { i as o, n as s, r as c, t as l } from "./piezaOrientada-2uHDhOOU.js";
import { n as u, r as d, t as f } from "./zarpazoHoenn-ja6JAkMU.js";
var p = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uSweep;
uniform float uSpread;
uniform float uStagger;
uniform float uLado;

const vec3 ORO = vec3(1.0, 0.80, 0.42);
const vec3 CREMA = vec3(1.0, 0.94, 0.78);
const vec3 BLANCO = vec3(1.0, 1.0, 1.0);
const vec3 AMBAR = vec3(0.86, 0.55, 0.22);
${a}
${r}

// una garra que cae: y va de -1 (arriba) a 0.85 (la punta); densidad, filo y uña
vec3 garra(vec2 p, float cx, float cy, float k) {
  float y = p.y - cy;
  float t = clamp((y + 1.0) / 1.85, 0.0, 1.0);
  // curva de garra: se abre hacia adelante y vuelve en la punta
  float curva = 0.16 * sin(t * 2.6) * uLado;
  float x = p.x - cx - curva;
  float ancho = mix(0.22, 0.02, pow(t, 1.3));
  float cabeza = mix(-1.0, 0.85, k);
  if (y > cabeza + 0.05) return vec3(0.0);
  float atras = cabeza - y;
  float n = fbm(vec2(x * 7.0, y * 3.0 - uTime * 6.0) + uSeed);
  float d = abs(x) / ancho;
  // definido (ajuste 2026-11-06): borde neto, el ruido apenas lo mueve
  float cuerpo = (1.0 - smoothstep(0.78, 1.0, d + 0.1 * (n - 0.5))) * smoothstep(0.05, -0.02, y - cabeza);
  // la estela de la caída: se deshace hacia arriba
  cuerpo *= 1.0 - smoothstep(0.6, 1.5, atras + 0.3 * n);
  float filo = exp(-pow(x / (ancho * 0.24), 2.0)) * cuerpo;
  float una = exp(-pow((y - cabeza) / 0.12, 2.0)) * exp(-pow(x / 0.08, 2.0));
  return vec3(cuerpo, filo, una);
}

void main() {
  // el quad va con el eje hacia abajo de la pantalla: vUV.x es lo vertical (positivo abajo), vUV.y lo horizontal
  vec2 p = vec2(-vUV.y, vUV.x);
  vec3 g = vec3(0.0);
  for (int i = -1; i <= 1; i++) {
    float f = float(i);
    vec3 gi = garra(p, f * 0.4 * uSpread, f * 0.16 * uStagger, clamp(uSweep * 1.08 - abs(f) * 0.04, 0.0, 1.0));
    g = max(g, gi);
  }
  float n = fbm(p * 3.0 + vec2(0.0, -uTime * 4.0) + uSeed);
  vec3 col = mix(AMBAR, ORO, smoothstep(0.1, 0.6, g.x + 0.2 * n));
  col = mix(col, CREMA, smoothstep(0.4, 0.95, g.y));
  col = mix(col, BLANCO, clamp(g.z * 1.2 + g.y * 0.25, 0.0, 1.0));
  float a = clamp(g.x * 0.95 + g.z * 0.5, 0.0, 0.97);
  float borde = 1.0 - smoothstep(0.92, 1.0, max(abs(vUV.x), abs(vUV.y)) / 1.15);
  finalColor = vec4(col * a, a) * borde * uAlpha;
}
`,
  m = class extends l {
    constructor() {
      super(p, `crush-claw-claws`, {
        uSweep: 0,
        uSpread: 1,
        uStagger: 0,
        uLado: 1
      })
    }
  },
  h = {
    adelante: .6,
    sobre: 22,
    alto: .95,
    ancho: .72,
    marcaAlto: .85,
    marcaAncho: .7,
    marcaDura: .5,
    uv: 1.15,
    polvo: 14271392,
    polvoOscuro: 12098680,
    crema: 16773577,
    oro: 16766067
  },
  g = class extends d {
    garras = this.pieza(new m);
    marca = this.pieza(new m);
    marcaEn = null;
    constructor(e, t) {
      super(e, t), (this.caster.container.parent ?? e.fx.world).addChild(this.garras.mesh, this.marca.mesh)
    }
    restosTerminados() {
      return this.dibujarMarca()
    }
    dibujarMarca() {
      let e = this.marcaEn;
      if (!e) return !0;
      let t = n((this.time - e.at) / h.marcaDura);
      if (t >= 1 || e.a.isRetired) return this.marca.hide(), !0;
      let r = e.a.bodyScreenPoint,
        i = e.a.depthScale,
        a = Math.max(12, e.a.feetScreenPoint.y - r.y) / Math.max(1e-6, i),
        o = h;
      this.marca.dibujar({
        cx: r.x,
        cy: r.y,
        ax: 0,
        ay: 1,
        halfAlong: a * o.marcaAlto * i * (1 + .08 * t),
        halfAcross: a * o.marcaAncho * i,
        uv: o.uv
      }, this.time, (1 - t) * (1 - t));
      let s = this.marca.uni;
      return s.uSweep = 1, s.uSpread = 1, s.uStagger = 0, s.uLado = e.lado, this.marca.mesh.zIndex = e.a.container.zIndex + .003, !1
    }
    alCargar() {
      if (Math.random() < .6) {
        let e = this.caster.bodyScreenPoint,
          t = this.caster.depthScale;
        this.ctx.fx.particles.spawn({
          texture: i().spark,
          x: e.x + (Math.random() - .5) * 24 * t,
          y: e.y - (14 + Math.random() * 10) * t,
          vy: -30 * t,
          life: .16,
          scaleFrom: .1 * t,
          scaleTo: .24 * t,
          alphaFrom: .9,
          alphaTo: 0,
          tint: h.oro,
          blend: `add`,
          depthScale: t
        })
      }
    }
    alTajear(e, n) {
      this.dibujarMarca();
      let r = this.desde ?? this.caster.pos,
        i = this.regla,
        a = h,
        l = {
          x: r.x + i.dir.x * i.alcance * a.adelante,
          z: r.z + i.dir.z * i.alcance * a.adelante
        },
        u = c(l, s(this.caster) + a.sobre, this.ctx.fx.camX),
        d = t(l.x, l.z, this.ctx.fx.camX),
        f = t(l.x - i.dir.z * 10, l.z + i.dir.x * 10, this.ctx.fx.camX),
        p = (f.sx - d.sx) / (10 * d.scale),
        m = (f.sy - d.sy) / (10 * d.scale);
      this.garras.dibujar({
        cx: u.x,
        cy: u.y,
        ax: 0,
        ay: 1,
        halfAlong: i.alcance * a.alto * u.s,
        halfAcross: i.alcance * a.ancho * u.s,
        uv: a.uv
      }, this.time, n);
      let g = this.garras.uni;
      g.uSweep = e, g.uSpread = o(Math.abs(p), .55), g.uStagger = m * Math.sign(p || 1), g.uLado = i.dir.x >= 0 ? -1 : 1, this.garras.mesh.zIndex = Math.max(this.caster.container.zIndex, -l.z) + .002
    }
    alGolpe(e, t) {
      if (t <= 0) return;
      let n = e.bodyScreenPoint,
        r = e.feetScreenPoint,
        a = e.depthScale,
        o = i(),
        s = h,
        c = this.ctx.fx;
      c.particles.spawn({
        texture: o.glow,
        x: n.x,
        y: n.y,
        life: .18,
        scaleFrom: .8 * a,
        scaleTo: .25 * a,
        alphaFrom: .7,
        alphaTo: 0,
        tint: s.crema,
        blend: `add`,
        stretch: 1.6,
        depthScale: a
      }), c.particles.burst(20, () => {
        let e = Math.PI / 2 + (Math.random() - .5) * 2.4,
          t = (180 + Math.random() * 220) * a;
        return {
          texture: o.streak,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 6,
          life: .16,
          scaleFrom: .3 * a,
          scaleTo: .04 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .4 ? s.oro : s.crema,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: a
        }
      }), c.smoke.spawn({
        texture: o.glow,
        x: r.x,
        y: r.y,
        life: .5,
        scaleFrom: .2 * a,
        scaleTo: .95 * a,
        alphaFrom: .5,
        alphaTo: 0,
        tint: s.polvoOscuro,
        stretch: 2.1,
        depthScale: a
      });
      for (let e = 0; e < 6; e++) {
        let t = Math.random() * Math.PI * 2;
        c.smoke.spawn({
          texture: o.puff,
          x: r.x + Math.cos(t) * 10 * a,
          y: r.y + Math.sin(t) * 4 * a,
          vx: Math.cos(t) * 90 * a,
          vy: Math.sin(t) * 30 * a - 12 * a,
          drag: 2.6,
          life: .5 + Math.random() * .2,
          scaleFrom: .12 * a,
          scaleTo: .36 * a,
          alphaFrom: .42,
          alphaTo: 0,
          tint: e % 2 ? s.polvo : s.polvoOscuro,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: a
        })
      }
      c.particles.burst(7, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.2,
          t = (110 + Math.random() * 150) * a;
        return {
          texture: o.spark,
          x: r.x + (Math.random() - .5) * 16 * a,
          y: r.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          gravity: 700 * a,
          drag: 1,
          life: .45,
          scaleFrom: .13 * a,
          scaleTo: .05 * a,
          alphaFrom: 1,
          alphaTo: .3,
          tint: s.polvoOscuro,
          depthScale: a
        }
      }), e.flashTint(s.crema, .18), c.shake(8, .2), c.flash(s.crema, .1, .08), this.marcaEn = {
        a: e,
        at: this.time,
        lado: this.regla.dir.x >= 0 ? -1 : 1
      }
    }
    alFallo(e) {
      let n = t(e.x, e.z, this.ctx.fx.camX),
        r = n.scale;
      this.ctx.fx.smoke.spawn({
        texture: i().glow,
        x: n.sx,
        y: n.sy,
        life: .4,
        scaleFrom: .15 * r,
        scaleTo: .6 * r,
        alphaFrom: .35,
        alphaTo: 0,
        tint: h.polvoOscuro,
        stretch: 2.1,
        depthScale: r
      }), this.ctx.fx.shake(1.2, .06)
    }
    ocultar() {
      this.garras.hide(), this.marca.hide()
    }
  },
  _ = {
    ...e,
    ...u,
    ...f(g)
  };
export {
  _ as
  default
};