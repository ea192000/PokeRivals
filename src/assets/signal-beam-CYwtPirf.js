import { prSignalBeam as e, Pi as t } from "./regiones-Cx0SmwiM.js";
import { Ta as n } from "./regiones-Cx0SmwiM.js";
import { gt as r } from "./curvas-BnplgdOw.js";
import { n as i, t as a, u as o } from "./textures-B2S6_JIH.js";
import { p as s } from "./curvas-BnplgdOw.js";
import { t as c } from "./range-DC-rMSFh.js";
import { i as l } from "./indicatorShapes-JI5Tpk-x.js";
import { n as u, t as d } from "./azarDeVista-fzsAg90c.js";
import { r as f } from "./iceBeamShader-BEEF1NOb.js";
import { t as p } from "./hazBasico-mhLWYHIs.js";
import { t as m } from "./hazRegla-I_oPFP5E.js";
import { n as h, t as g } from "./plantaBichoHoenn-l_4zJCQ4.js";
var _ = {
    carga: t.corto,
    giroMax: 3.1,
    sostiene: .34,
    empuje: 16
  },
  v = {
    carga: _.carga,
    giroMax: _.giroMax,
    sostiene: _.sostiene,
    empuje: _.empuje,
    alcance: 240,
    radio: 10,
    velocidad: 2300,
    alGolpear: ({
      ctx: e,
      blanco: t,
      move: r,
      out: i,
      azar: a
    }) => {
      i.dano > 0 && n(r.confundir ?? 0, a.siguiente) && s(e, t)
    }
  },
  y = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;
uniform float uTail;
uniform float uR;
uniform float uExt;
uniform float uUp;
uniform float uFade;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;
${o}
${i}
${h}

// un tren de pulsos que corre hacia adelante: 1 en el paquete, 0 entre paquetes
float tren(float a, float paso, float vel, float ancho, float fase) {
  float x = fract((a - uTime * vel) / paso + fase);
  return exp(-pow((x - 0.5) / ancho, 2.0));
}

void main() {
  float a = vUV.x / uR;
  float v = vUV.y;
  float r = abs(v);
  float head = uHead / uR;
  float tail = uTail / uR;
  float t = uTime;
  float fade = clamp(uFade, 0.0, 1.0);
  float thin = 1.0 - 0.8 * fade;
  float over = max(0.0, a - head) + max(0.0, tail - a);
  float rr = length(vec2(r, over));
  float tapa = 1.0 - smoothstep(0.0, 1.2, over);
  float halo = exp(-max(rr - 0.5, 0.0) * 2.0) * (1.0 - smoothstep(1.0 + uExt * 0.45, 1.0 + uExt * 0.9, rr)) * 0.24 * thin;

  // la señal: tres trenes de pulsos a destiempo
  float p1 = tren(a, 7.0, 46.0, 0.09, 0.0);
  float p2 = tren(a, 11.0, 34.0, 0.07, 0.37 + uSeed * 0.01);
  float p3 = tren(a, 4.5, 58.0, 0.12, 0.71);
  float pulso = clamp(p1 + 0.8 * p2 + 0.5 * p3, 0.0, 1.0);
  // el haz se ensancha un poco al paso de cada paquete
  float ancho = (0.62 + 0.22 * pulso) * thin;
  float cuerpo = exp(-pow(rr / ancho, 2.0) * 2.0) * tapa;
  float nucleo = exp(-pow(rr / (0.16 * thin), 2.0) * 2.0) * tapa;
  // la onda: dos hebras finas en contrafase enroscadas en el tubo
  float fw = a * 1.4 - t * 38.0;
  float h1 = exp(-pow((v - 0.55 * sin(fw)) * 10.0 / thin, 2.0)) * (0.5 + 0.5 * cos(fw));
  float h2 = exp(-pow((v + 0.55 * sin(fw)) * 10.0 / thin, 2.0)) * (0.5 - 0.5 * cos(fw));
  float hebras = (h1 + h2) * tapa * smoothstep(0.0, 0.5, 1.0 - r);
  // al apagarse, los paquetes se cortan en granos
  float grano = step(fade * 1.05, hash(floor(vec2(a * 2.0, v * 3.0)) + uSeed) * 0.9 + 0.08);
  float n = fbm(vec2(a * 0.6 - t * 9.0, v * 2.0 + uSeed));
  float tono = clamp(0.35 + 0.35 * cuerpo + 0.4 * pulso * cuerpo + 0.15 * n, 0.0, 1.0);
  vec3 col = bichoRamp(tono);
  col = mix(col, B_NUCLEO, clamp(nucleo * (0.7 + 0.3 * pulso) + hebras * 0.6, 0.0, 1.0));
  float cubre = clamp(cuerpo * (0.55 + 0.4 * pulso) * grano + nucleo * 0.8 + hebras * 0.5 * grano, 0.0, 1.0);
  vec3 rgb = col * cubre + B_CUERPO * halo * (0.6 + 0.6 * pulso);
  float alpha = clamp(cubre + halo * 0.6, 0.0, 1.0);
  finalColor = vec4(rgb * uAlpha, alpha * uAlpha) * uColor;
}
`,
  b = class extends f {
    constructor(e = Math.random() * 50) {
      super(y, `signal-beam`, e)
    }
  },
  x = {
    radioVisual: 10,
    alturaFin: 15,
    apagado: .1,
    cola: .45,
    boca: g.cuerpo,
    destello: g.nucleo,
    chispas: [g.nucleo, g.lima, g.cuerpo]
  },
  S = [g.nucleo, g.lima, g.cuerpo],
  C = {
    carga: 70,
    haz: 60,
    latido: .09
  },
  w = class extends p {
    acc = 0;
    latido = 0;
    constructor(e, t) {
      super(e, t, new b, x)
    }
    alCargar(e, t, n) {
      let r = t.scale;
      for (this.acc += e * C.carga * (.4 + .6 * n); this.acc >= 1;) {
        --this.acc;
        let e = d(0, Math.PI * 2),
          n = d(16, 30) * r,
          i = d(.16, .24);
        this.ctx.fx.particles.spawn({
          texture: a().spark,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n,
          vx: -Math.cos(e) * n / i,
          vy: -Math.sin(e) * n / i,
          life: i,
          scaleFrom: .16 * r,
          scaleTo: .05 * r,
          alphaFrom: .9,
          alphaTo: .4,
          tint: u(S),
          depthScale: r
        })
      }
      this.latido += e * (1 + 2 * n), this.latido >= C.latido && (this.latido = 0, this.ctx.fx.particles.spawn({
        texture: a().ring,
        x: t.x,
        y: t.y,
        life: .14,
        scaleFrom: .06 * r,
        scaleTo: .3 * r,
        alphaFrom: .8 * n,
        alphaTo: 0,
        tint: g.lima,
        depthScale: r
      }))
    }
    aLoLargo(e, t, n) {
      for (this.acc += e * C.haz; this.acc >= 1;) {
        --this.acc;
        let e = this.puntoDelHaz(t, n, 1.3),
          r = Math.random() < .5 ? 1 : -1;
        this.ctx.fx.particles.spawn({
          texture: a().spark,
          x: e.x,
          y: e.y,
          vx: e.nx * r * d(40, 110) * e.s,
          vy: e.ny * r * d(40, 110) * e.s,
          drag: 6,
          life: d(.08, .16),
          scaleFrom: d(.1, .18) * e.s,
          scaleTo: .02 * e.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: u(S),
          depthScale: e.s
        })
      }
    }
    alGolpear(e, t) {
      let n = a(),
        r = e.depthScale,
        i = e.bodyScreenPoint;
      for (let e = 0; e < (t ? 20 : 14); e++) {
        let e = d(0, Math.PI * 2),
          t = d(70, 210) * r;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 4,
          life: d(.2, .34),
          scaleFrom: .2 * r,
          scaleTo: .04 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: u(S),
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: r
        })
      }
      for (let e = 0; e < 3; e++) this.ctx.fx.particles.spawn({
        texture: n.ring,
        x: i.x,
        y: i.y,
        life: .22 + e * .07,
        scaleFrom: .1 * r,
        scaleTo: (.7 + e * .25) * r,
        alphaFrom: .75 - e * .15,
        alphaTo: 0,
        tint: e === 1 ? g.nucleo : g.lima,
        depthScale: r
      });
      this.ctx.fx.particles.spawn({
        texture: n.glow,
        x: i.x,
        y: i.y,
        life: .2,
        scaleFrom: .55 * r,
        scaleTo: .2 * r,
        alphaFrom: .7,
        alphaTo: 0,
        tint: g.lima,
        depthScale: r
      }), e.flashTint(g.nucleo, .14)
    }
    alDeshacerse(e) {
      let t = e.scale;
      for (let n = 0; n < 9; n++) {
        let n = d(0, Math.PI * 2),
          r = d(20, 90) * t;
        this.ctx.fx.particles.spawn({
          texture: a().spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(n) * r,
          vy: Math.sin(n) * r,
          drag: 3,
          life: d(.2, .34),
          scaleFrom: .14 * t,
          scaleTo: .03 * t,
          alphaFrom: 1,
          alphaTo: 0,
          tint: u(S),
          depthScale: t
        })
      }
    }
  };

function T(e, t, n, i, a) {
  let o = new m(e, t, n, i, v);
  return a?.(o), r(e).add(o), !0
}
var E = {
  ...e,
  cast: (e, t, n, r) => T(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= c(e) * .9
  },
  cast: (e, t, n, r) => T(e, t, n, r, t => e.fx.add(new w(e, t))),
  indicator: l(10)
};
export {
  E as
  default
};