/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
import {
  w as e
} from "/js/engine/canvas-pool.js";
import {
  $a as t,
  P as n,
  Pi as r,
  ja as i
} from "/js/rules/regions.js";
import {
  Lt as a,
  gt as o
} from "/js/game/curves.js";
import {
  f as s,
  t as c,
  u as l
} from "/js/game/textures.js";
import {
  i as u
} from "/js/game/indicator-shapes.js";
import {
  n as d,
  t as f
} from "/js/game/visual-random.js";
import {
  r as p
} from "/js/game/shader-mesh.js";
import {
  t as m
} from "/js/game/earthquake-palette.js";
import {
  n as h,
  t as g
} from "/js/effects/ice-beam-shader.js";
import {
  o as _
} from "/js/effects/beam-shared.js";
import {
  t as v
} from "/js/effects/basic-beam.js";
import {
  t as y
} from "/js/rules/beam-rule.js";
var b = `#version 300 es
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
uniform float uBoost;
uniform vec4 uColor;

const vec3 EYE    = vec3(0.98, 0.99, 1.00);
const vec3 AIR    = vec3(0.86, 0.94, 1.00);
const vec3 SKY    = vec3(0.54, 0.79, 1.00);
const vec3 SILVER = vec3(0.64, 0.71, 0.80);
const vec3 SHADE  = vec3(0.24, 0.36, 0.54);

${l}

float fbm(vec2 p) {
  return 0.55 * noise(p) + 0.3 * noise(p * 2.07 + vec2(7.3, 1.7)) + 0.15 * noise(p * 4.31 + vec2(3.1, 5.9));
}

void main() {
  float a = vUV.x / uR;
  float v = vUV.y;
  float t = uTime;
  float head = uHead / uR;
  float tail = uTail / uR;
  float fade = clamp(uFade, 0.0, 1.0);
  float upSide = v * uUp;
  float along = clamp((a - tail) / max(head - tail, 1.0), 0.0, 1.0);
  float overHead = max(0.0, a - head);
  float overTail = max(0.0, tail - a);

  // el abanico: el aire de afuera se abre hacia la punta (en radios del haz)
  float open = mix(1.0, 2.4, smoothstep(0.0, 1.0, along)) + overHead * 0.35;
  vec2 q = vec2(a * 0.28 - t * 9.0, upSide * 0.7 + uSeed);
  vec2 warp = vec2(noise(q), noise(q + vec2(5.2, 1.3))) - 0.5;
  float turb = fbm(vec2(a * 0.5 - t * 13.0, upSide * 1.2 + uSeed) + warp * 2.0);
  float rr = length(vec2(abs(v), overTail * 1.2 + overHead * 0.6));
  float d = rr / open + (turb - 0.5) * 0.3;   // 1 = el borde del abanico
  float dEye = rr + (turb - 0.5) * 0.3;       // 1 = el radio de las reglas

  // el cuerpo del remolino: translúcido, más espeso hacia adentro, se deshace afuera
  float body = 1.0 - smoothstep(0.45, 1.0, d);
  body *= 1.0 - smoothstep(-0.5, 1.8, overHead + (turb - 0.5) * 1.2);
  body *= 1.0 - smoothstep(1.0 + uExt * 0.75, 1.0 + uExt * 0.98, rr);

  // líneas de corriente en hélice: la fase gira con la posición a lo ancho y corre hacia adelante
  float x = clamp(upSide / (open * 0.95), -0.99, 0.99);
  float ang = asin(x);
  float w = ang * 3.0 + a * 0.55 - t * 34.0 + uSeed;
  float vetaN = noise(vec2(a * 0.35 - t * 16.0, ang * 2.5 + uSeed));
  float veta = pow(0.5 + 0.5 * sin(w), 3.0) * smoothstep(0.12, 0.5, vetaN);
  // el lomo de sombra que acompaña a cada veta: da el giro en volumen (la veta clara sobre su sombra)
  float lomo = pow(0.5 + 0.5 * sin(w - 1.3), 4.0) * smoothstep(0.12, 0.5, vetaN);
  // una segunda capa, más fina y en contra (el aire se cruza)
  float w2 = -ang * 5.0 + a * 0.9 - t * 41.0 + uSeed * 1.7;
  float veta2 = pow(0.5 + 0.5 * sin(w2), 22.0) * smoothstep(0.45, 0.85, noise(vec2(a * 0.5 - t * 20.0, ang * 4.0 + 3.1)));
  // la cara de adelante del remolino se ve más que la de atrás
  float frente = 0.55 + 0.45 * cos(ang);

  // frentes de presión: medialunas que corren hacia la punta, curvadas hacia atrás en los bordes
  float paso = 3.4;
  float fa = (a - t * 52.0) + (x * x) * 1.6;
  float fr = fract(fa / paso + uSeed);
  float media = smoothstep(0.0, 0.06, fr) * (1.0 - smoothstep(0.06, 0.5, fr));
  media *= smoothstep(0.3, 0.8, noise(vec2(a * 0.6 - t * 20.0, x * 3.0 + uSeed))) * smoothstep(0.15, 0.85, along + 0.2);

  // el ojo del remolino: el aire más apretado, en el radio de las reglas
  float eye = (1.0 - smoothstep(0.15, 1.0, dEye)) * (1.0 - smoothstep(-0.3, 1.2, overHead));
  float eyeCore = (1.0 - smoothstep(0.0, 0.35, dEye)) * (0.7 + 0.3 * noise(vec2(a * 0.8 - t * 30.0, uSeed)));

  // el filo del remolino: una banda plateada que lo recorta sobre la arena clara (v2: "no parece tener animación")
  float borde = smoothstep(0.5, 0.82, d) * (1.0 - smoothstep(0.82, 1.02, d));

  // color: aire pálido con sombra fría del lado de abajo, vetas claras sobre su lomo azul, filo plata, el ojo blanco
  float sombra = smoothstep(0.1, 0.9, -upSide / open) * 0.7 + 0.3 * (1.0 - frente);
  vec3 col = mix(AIR, SKY, 0.35 + 0.3 * (1.0 - frente));
  col = mix(col, SHADE, sombra * 0.6);
  col = mix(col, SHADE, lomo * 0.75 * frente);
  col = mix(col, mix(SILVER, SHADE, sombra), borde * 0.85);
  col = mix(col, EYE, clamp(veta * frente + veta2 * 0.7 + media * 0.85, 0.0, 1.0));
  col = mix(col, EYE, eyeCore * 0.85);

  float k = (1.0 - 0.6 * fade) * uAlpha;
  if (fade > 0.0) k *= smoothstep(fade, fade + 0.35, noise(vec2(a * 0.3 - t * 10.0, uSeed)) + 0.1);
  float alpha = body * (0.4 + 0.3 * eye + 0.5 * veta * frente + 0.55 * lomo * frente + 0.3 * veta2 + 0.6 * media + 0.5 * borde + 0.3 * uBoost) + eyeCore * 0.5;
  alpha = clamp(alpha * k, 0.0, 0.95);
  finalColor = vec4(col * alpha, alpha) * uColor;
}
`,
  x = class extends h {
    boost = 0;
    constructor(e = Math.random() * 50) {
      super(b, `aeroblast`, `aeroblastUniforms`, {
        uTime: p(0),
        uHead: p(1),
        uTail: p(0),
        uR: p(1),
        uExt: p(g),
        uUp: p(1),
        uFade: p(0),
        uSeed: p(e),
        uAlpha: p(1),
        uBoost: p(0)
      })
    }
    draw(e, t, n, r, i, a = 1) {
      let o = n > t && i < 1 && a > 0 && e.radio > 0,
        s = this.armarTira(e, t, n, o, e.radio, e.radio * (1 + g) * 1.4);
      if (!s) return;
      let c = this.u;
      c.uTime = r, c.uHead = n, c.uTail = t, c.uR = e.radio, c.uUp = s.up, c.uFade = i, c.uAlpha = a, c.uBoost = this.boost
    }
  },
  S = {
    blanco: 16777215,
    palido: 15135743,
    celeste: 10474234,
    plata: 11122376,
    sombra: 7309992,
    pluma: [16777215, 15660026, 14148334, 12899042]
  },
  C = {
    radioVisual: 14,
    alturaFin: 16,
    apagado: .14,
    cola: .7,
    boca: 13625599,
    destello: 15661055,
    chispas: [16777215, 13625599]
  },
  w = {
    remolino: 50,
    rayasCarga: 150,
    aroCarga: .14,
    plumas: 44,
    polvo: 60,
    anillo: .06,
    anilloVel: 1100,
    vetas: 90,
    estela: .5,
    boost: .25,
    rafaga: .4
  },
  T = null;

function E() {
  if (T) return T;
  let t = document.createElement(`canvas`);
  t.width = 44, t.height = 16;
  let n = t.getContext(`2d`);
  if (!n) throw Error(window.PR_CONSOLA.texto(`sinContextoAerochorro`));
  n.filter = `blur(0.7px)`;
  let r = n.createLinearGradient(0, 0, 44, 0);
  return r.addColorStop(0, `rgba(255,255,255,0.95)`), r.addColorStop(.7, `rgba(236,242,250,0.92)`), r.addColorStop(1, `rgba(150,170,196,0.9)`), n.beginPath(), n.moveTo(2, 8), n.quadraticCurveTo(17.6, -2.4, 42, 7.04), n.quadraticCurveTo(44 * .55, 18.4, 2, 8), n.closePath(), n.fillStyle = r, n.fill(), n.beginPath(), n.moveTo(1, 8), n.lineTo(38, 7.36), n.lineWidth = 1, n.strokeStyle = `rgba(140,160,190,0.55)`, n.stroke(), T = e.from(t), T.source.scaleMode = `linear`, T
}
var D = class extends v {
    vortice;
    polvoTinte;
    golpeT = -1;
    blanco = null;
    tramo = null;
    apagadoT = -1;
    acc = {
      carga: 0,
      aroCarga: 0,
      plumas: 0,
      polvo: 0,
      anillo: 0,
      vetas: 0,
      rafaga: 0
    };
    constructor(e, n) {
      let r = new x;
      super(e, n, r, C), this.vortice = r, this.polvoTinte = m(t(e)).dust
    }
    update(e) {
      let t = super.update(e);
      return this.vortice.boost = this.golpeT >= 0 ? Math.max(0, 1 - (this.t - this.golpeT) / w.boost) : 0, this.tramo && !this.vortice.mesh.visible && this.apagadoT < 0 && (this.apagadoT = this.t), this.apagadoT >= 0 && this.estela(e), this.blanco && this.t - this.golpeT < w.rafaga && this.arrastre(e, this.blanco), t
    }
    alCargar(e, t, n) {
      let r = t.scale;
      for (this.remolinoDeCarga(e, t, n), this.acc.aroCarga += e / (w.aroCarga * (1.4 - .6 * n)); this.acc.aroCarga >= 1;) --this.acc.aroCarga, this.ctx.fx.particles.spawn({
        texture: c().ring,
        x: t.x,
        y: t.y,
        life: .18,
        scaleFrom: (.55 + .25 * n) * r,
        scaleTo: .08 * r,
        alphaFrom: 0,
        alphaTo: .85,
        tint: d([S.plata, S.celeste]),
        rotation: f(0, 6.28),
        stretch: 1.2,
        depthScale: r
      });
      if (f(0, 1) < .35 * n && this.soltarPluma(t.x + f(-16, 16) * r, t.y + f(-6, 12) * r, f(-40, 40) * r, -f(10, 50) * r, r, .7), f(0, 1) < .5 * n) {
        let e = f(0, Math.PI * 2),
          n = f(50, 80) * r,
          i = t.x + Math.cos(e) * n,
          a = t.y + 30 * r + Math.abs(Math.sin(e)) * 16 * r;
        this.ctx.fx.smoke.spawn({
          texture: c().puff,
          x: i,
          y: a,
          vx: (t.x - i) * 2.2,
          vy: (t.y - a) * 2.2,
          drag: 1,
          life: .4,
          scaleFrom: .35 * r,
          scaleTo: .12 * r,
          alphaFrom: .4,
          alphaTo: 0,
          tint: this.polvoTinte,
          rotation: f(0, 6.28),
          depthScale: r
        })
      }
    }
    aLoLargo(e, t, n) {
      this.tramo || this.estampido(t, n), this.tramo = {
        boca: t,
        punta: n
      };
      let r = _(t, n);
      for (this.anillos(e, t, n), this.vetasDeViento(e, t, n, 1), this.acc.plumas += e * w.plumas; this.acc.plumas >= 1;) {
        --this.acc.plumas;
        let e = this.puntoDelHaz(t, n, 2.2),
          i = f(260, 460) * e.s;
        this.soltarPluma(e.x, e.y, r.tx * i + e.nx * f(-80, 80) * e.s, r.ty * i + e.ny * f(-80, 80) * e.s, e.s, 1.1)
      }
      this.polvoDelPiso(e, r), this.ctx.fx.shake(1.4, .06)
    }
    alGolpear(e, t) {
      this.golpeT = this.t, this.blanco = e;
      let n = this.ctx.fx,
        r = e.depthScale,
        i = e.bodyScreenPoint,
        a = t ? 1.3 : 1,
        o = this.geo.screenAxis();
      e.flashTint(15267071, .18), this.arosDelGolpe(e, o, a);
      for (let e = 0; e < 18; e++) {
        let t = o.angle + f(-1.8, 1.8),
          s = f(100, 260) * r * a;
        (e % 3 == 0 ? n.smoke : n.particles).spawn({
          texture: c().puff,
          x: i.x + f(-8, 8) * r,
          y: i.y + f(-8, 8) * r,
          vx: Math.cos(t) * s,
          vy: Math.sin(t) * s * .7,
          drag: 3,
          life: f(.4, .75),
          scaleFrom: .4 * r,
          scaleTo: 1.3 * r * a,
          alphaFrom: .6,
          alphaTo: 0,
          tint: d([S.palido, S.celeste, S.plata, S.sombra]),
          rotation: f(0, 6.28),
          depthScale: r
        })
      }
      n.particles.burst(Math.round(30 * a), () => {
        let e = f(0, 1) < .6 ? o.angle + f(-.6, .6) : f(0, Math.PI * 2),
          t = f(260, 520) * r * a;
        return {
          texture: c().streak,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .75,
          drag: 4,
          life: f(.18, .34),
          scaleFrom: .44 * r,
          scaleTo: .08 * r,
          alphaFrom: .9,
          alphaTo: 0,
          tint: d([S.blanco, S.celeste, S.plata]),
          faceVelocity: !0,
          stretch: 3,
          depthScale: r
        }
      });
      for (let e = 0; e < Math.round(16 * a); e++) {
        let e = f(0, Math.PI * 2),
          t = f(140, 300) * r;
        this.soltarPluma(i.x, i.y, Math.cos(e) * t + o.tx * 120 * r, Math.sin(e) * t - 60 * r, r, 1.2)
      }
      n.shake(6 * a, .3)
    }
    alDeshacerse(e) {
      let t = this.ctx.fx,
        n = e.scale,
        r = this.geo.screenAxis();
      t.particles.spawn({
        texture: c().ring,
        x: e.x,
        y: e.y,
        vx: r.tx * 80,
        vy: r.ty * 80,
        life: .3,
        scaleFrom: .3 * n,
        scaleTo: n,
        alphaFrom: .8,
        alphaTo: 0,
        tint: S.plata,
        faceVelocity: !0,
        stretch: .4,
        depthScale: n
      }), t.particles.burst(18, () => {
        let t = r.angle + f(-.9, .9),
          i = f(220, 400) * n;
        return {
          texture: c().streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * i,
          vy: Math.sin(t) * i,
          drag: 4,
          life: f(.18, .3),
          scaleFrom: .36 * n,
          scaleTo: .06 * n,
          alphaFrom: .8,
          alphaTo: 0,
          tint: d([S.palido, S.plata]),
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: n
        }
      });
      for (let t = 0; t < 8; t++) this.soltarPluma(e.x, e.y, r.tx * f(150, 260) * n + f(-60, 60) * n, r.ty * f(150, 260) * n - 30 * n, n, .9)
    }
    remolinoDeCarga(e, t, n) {
      let r = t.scale;
      for (this.acc.carga += e * w.rayasCarga * (.4 + .6 * n); this.acc.carga >= 1;) {
        --this.acc.carga;
        let e = f(0, Math.PI * 2),
          i = w.remolino * f(.7, 1.15) * r * (1 - .35 * n),
          a = .22,
          o = i / a;
        this.ctx.fx.particles.spawn({
          texture: c().streak,
          x: t.x + Math.cos(e) * i,
          y: t.y + Math.sin(e) * i * .7,
          vx: -Math.cos(e) * o * .8 - Math.sin(e) * o,
          vy: (-Math.sin(e) * o * .8 + Math.cos(e) * o) * .7,
          life: a,
          scaleFrom: .28 * r,
          scaleTo: .08 * r,
          alphaFrom: .9,
          alphaTo: .2,
          tint: d([S.blanco, S.celeste, S.plata, S.sombra]),
          faceVelocity: !0,
          stretch: 2.8,
          depthScale: r
        })
      }
    }
    estampido(e, t) {
      let n = this.ctx.fx,
        r = c(),
        i = e.scale,
        a = _(e, t),
        o = Math.atan2(a.ty, a.tx);
      for (let [t, o, s] of [
          [1, S.plata, `normal`],
          [1.5, S.blanco, `add`],
          [2.1, S.celeste, `normal`]
        ]) n.particles.spawn({
        texture: r.ring,
        x: e.x,
        y: e.y,
        vx: a.tx * 60 * t,
        vy: a.ty * 60 * t,
        life: .22 + .06 * t,
        scaleFrom: .12 * i,
        scaleTo: .75 * t * i,
        alphaFrom: .95,
        alphaTo: 0,
        tint: o,
        blend: s,
        faceVelocity: !0,
        stretch: .4,
        depthScale: i
      });
      n.particles.burst(20, () => {
        let t = o + Math.PI + f(-1.3, 1.3),
          n = f(260, 480) * i;
        return {
          texture: r.streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n * .8,
          drag: 5,
          life: f(.16, .28),
          scaleFrom: .38 * i,
          scaleTo: .06 * i,
          alphaFrom: .9,
          alphaTo: 0,
          tint: d([S.blanco, S.plata, S.celeste]),
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: i
        }
      });
      for (let t = 0; t < 8; t++) this.soltarPluma(e.x, e.y, Math.cos(o + Math.PI + f(-1.2, 1.2)) * f(120, 220) * i, -f(40, 120) * i, i, .9);
      n.shake(4, .2)
    }
    anillos(e, t, n) {
      let r = _(t, n);
      for (this.acc.anillo += e / w.anillo; this.acc.anillo >= 1;) {
        --this.acc.anillo;
        let e = t.scale,
          i = w.anilloVel * e,
          a = f(0, 1) < .5;
        this.ctx.fx.particles.spawn({
          texture: c().ring,
          x: t.x,
          y: t.y,
          vx: r.tx * i,
          vy: r.ty * i,
          life: Math.max(.08, r.len / i),
          scaleFrom: .3 * e,
          scaleTo: .72 * n.scale,
          alphaFrom: a ? .9 : .75,
          alphaTo: .15,
          tint: a ? S.blanco : S.plata,
          blend: a ? `add` : `normal`,
          faceVelocity: !0,
          stretch: .34,
          depthScale: e
        })
      }
    }
    vetasDeViento(e, t, n, r) {
      let i = _(t, n);
      for (this.acc.vetas += e * w.vetas * r; this.acc.vetas >= 1;) {
        --this.acc.vetas;
        let e = this.puntoDelHaz(t, n, 0),
          a = f(0, Math.PI * 2),
          o = Math.sin(a) * C.radioVisual * 2 * e.s,
          s = Math.cos(a) * 90 * e.s,
          l = f(380, 700) * e.s * r;
        this.ctx.fx.particles.spawn({
          texture: c().streak,
          x: e.x + e.nx * o,
          y: e.y + e.ny * o,
          vx: i.tx * l - e.nx * s,
          vy: i.ty * l - e.ny * s,
          drag: 2.4,
          life: f(.25, .5),
          scaleFrom: .42 * e.s,
          scaleTo: .1 * e.s,
          alphaFrom: .85,
          alphaTo: 0,
          tint: d([S.blanco, S.palido, S.plata, S.sombra]),
          faceVelocity: !0,
          stretch: 3.4,
          depthScale: e.s
        })
      }
    }
    polvoDelPiso(e, t) {
      let n = this.ctx.fx,
        r = this.geo.dir,
        a = this.geo.boca;
      for (this.acc.polvo += e * w.polvo; this.acc.polvo >= 1;) {
        --this.acc.polvo;
        let e = f(.05, 1) * this.geo.frente,
          o = i(a.x + r.x * e + f(-16, 16), a.z + r.z * e + f(-16, 16), n.camX),
          s = f(140, 280) * o.scale;
        n.smoke.spawn({
          texture: c().puff,
          x: o.sx,
          y: o.sy,
          vx: t.tx * s,
          vy: t.ty * s * .4 - f(10, 40) * o.scale,
          drag: 2.2,
          life: f(.45, .8),
          scaleFrom: .25 * o.scale,
          scaleTo: .7 * o.scale,
          alphaFrom: .5,
          alphaTo: 0,
          tint: this.polvoTinte,
          rotation: f(0, 6.28),
          depthScale: o.scale
        })
      }
    }
    estela(e) {
      let t = this.tramo,
        n = this.t - this.apagadoT;
      !t || n >= w.estela || this.vetasDeViento(e, t.boca, t.punta, .6 * (1 - n / w.estela))
    }
    arosDelGolpe(e, t, n) {
      let r = this.ctx.fx,
        a = c(),
        o = e.depthScale,
        s = e.bodyScreenPoint;
      for (let [e, i, c] of [
          [1, S.plata, `normal`],
          [1.6, S.blanco, `add`]
        ]) r.particles.spawn({
        texture: a.ring,
        x: s.x,
        y: s.y,
        vx: t.tx * 40,
        vy: t.ty * 40,
        life: .24 + .08 * e,
        scaleFrom: .2 * o,
        scaleTo: 1.1 * e * o * n,
        alphaFrom: .95,
        alphaTo: 0,
        tint: i,
        blend: c,
        faceVelocity: !0,
        stretch: .45,
        depthScale: o
      });
      r.particles.spawn({
        texture: a.glow,
        x: s.x,
        y: s.y,
        life: .18,
        scaleFrom: .5 * o,
        scaleTo: 1.2 * o * n,
        alphaFrom: .85,
        alphaTo: 0,
        tint: S.blanco,
        blend: `add`,
        depthScale: o
      });
      let l = i(e.x, e.z, r.camX);
      for (let e of [1, 1.7]) r.particles.spawn({
        texture: a.ring,
        x: l.sx,
        y: l.sy,
        life: .3 + .1 * e,
        scaleFrom: .2 * l.scale,
        scaleTo: .9 * e * l.scale * n,
        alphaFrom: .8,
        alphaTo: 0,
        tint: e > 1 ? S.sombra : S.plata,
        stretch: 2.2,
        depthScale: l.scale
      });
      for (let e = 0; e < 14; e++) {
        let t = e / 14 * Math.PI * 2 + f(-.3, .3),
          n = f(110, 210) * l.scale;
        r.smoke.spawn({
          texture: a.puff,
          x: l.sx,
          y: l.sy,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n * .45,
          drag: 2.6,
          life: f(.5, .8),
          scaleFrom: .28 * l.scale,
          scaleTo: .8 * l.scale,
          alphaFrom: .55,
          alphaTo: 0,
          tint: this.polvoTinte,
          rotation: f(0, 6.28),
          depthScale: l.scale
        })
      }
    }
    arrastre(e, t) {
      let n = this.ctx.fx,
        r = t.feetScreenPoint,
        i = t.depthScale,
        a = this.geo.screenAxis();
      for (this.acc.rafaga += e * 50; this.acc.rafaga >= 1;) --this.acc.rafaga, n.smoke.spawn({
        texture: c().puff,
        x: r.x + f(-10, 10) * i,
        y: r.y,
        vx: -a.tx * f(30, 80) * i,
        vy: -f(20, 50) * i,
        drag: 2.5,
        life: f(.35, .6),
        scaleFrom: .2 * i,
        scaleTo: .6 * i,
        alphaFrom: .5,
        alphaTo: 0,
        tint: this.polvoTinte,
        rotation: f(0, 6.28),
        depthScale: i
      }), !(f(0, 1) >= .5) && n.particles.spawn({
        texture: c().streak,
        x: r.x - a.tx * 30 * i,
        y: r.y - (20 + f(0, 30)) * i,
        vx: a.tx * 520 * i,
        vy: a.ty * 520 * i,
        drag: 3,
        life: .16,
        scaleFrom: .36 * i,
        scaleTo: .08 * i,
        alphaFrom: .8,
        alphaTo: 0,
        tint: d([S.blanco, S.plata]),
        faceVelocity: !0,
        stretch: 3,
        depthScale: i
      })
    }
    soltarPluma(e, t, n, r, i, a) {
      this.ctx.fx.particles.spawn({
        texture: E(),
        x: e,
        y: t,
        vx: n,
        vy: r,
        drag: 2.4,
        gravity: 30 * i,
        life: f(.6, 1),
        scaleFrom: f(.36, .5) * i * a,
        scaleTo: .24 * i * a,
        alphaFrom: 1,
        alphaTo: 0,
        tint: d(S.pluma),
        rotation: f(0, 6.28),
        rotationSpeed: f(-12, 12),
        stretch: f(.7, 1.1),
        depthScale: i
      })
    }
  },
  O = {
    carga: r.largo,
    giroMax: 2.8,
    sostiene: .45,
    empuje: 40,
    aturde: .2,
    critico: a.alto,
    alcance: 280,
    radio: 14,
    velocidad: 2400
  };

function k(e, t, n, r, i) {
  let a = new y(e, t, n, r, O);
  return i?.(a), o(e).add(a), !0
}
var A = {
  ...n,
  cast: (e, t, n, r) => k(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= s(e) * .9
  },
  cast: (e, t, n, r) => k(e, t, n, r, t => e.fx.add(new D(e, t))),
  indicator: u(14)
};
export {
  A as
  default
};
