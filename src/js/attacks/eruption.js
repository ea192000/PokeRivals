/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { prEruption as e } from "/js/rules/regions.js";
import { gt as t, n, o as r, t as i } from "/js/game/curves.js";
import { o as a, r as o, t as s, u as c } from "/js/game/textures.js";
import { r as l } from "/js/game/indicator-shapes.js";
import { n as u, t as d } from "/js/game/visual-random.js";
import { r as f } from "/js/game/shader-mesh.js";
import { i as p } from "/js/effects/beam-shared.js";
import { t as m } from "/js/rules/rule-visual.js";
import { r as h } from "/js/effects/orb-shared.js";
import { n as g } from "/js/effects/power-light.js";
import { t as _ } from "/js/effects/snow-column.js";
import { t as v } from "/js/effects/floor-disc.js";
import { i as y, r as b, t as x } from "/js/rules/area-by-life-rule.js";
var S = {
    carga: .91,
    viaje: 0,
    recupera: .3,
    empuje: 62,
    aturdimiento: .32,
    contacto: `emerger`,
    radio: 64
  },
  C = S.radio,
  w = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uRadio;
uniform float uTime;
uniform float uSeed;
uniform float uCarga;
uniform float uCalor;
uniform float uEnfria;
uniform float uFade;
uniform vec4 uColor;
${c}
${a}

const vec3 CARBON = vec3(0.14, 0.12, 0.11);
const vec3 COSTRA = vec3(0.30, 0.17, 0.10);
const vec3 LAVA_HONDA = vec3(0.62, 0.10, 0.03);
const vec3 LAVA = vec3(1.00, 0.42, 0.07);
const vec3 LAVA_VIVA = vec3(1.00, 0.80, 0.36);

float franja(float r, float c, float w) {
  float d = (r - c) / w;
  return exp(-d * d);
}

void main() {
  vec2 d = vUV * uHalf / uRadio;
  float r = length(d);
  float n = fbm(d * 2.1 + uSeed);
  // vetas: ruido "ridged" (lo más cerca de 0,5 es la grieta) que se abre del centro hacia afuera con la carga
  float v1 = abs(fbm(d * 2.8 + vec2(uSeed, -uSeed)) - 0.5);
  float v2 = abs(fbm(d * 6.0 + vec2(-uSeed, uSeed * 1.3)) - 0.5);
  float abre = smoothstep(0.0, 1.0, uCarga * 1.25 - r * 0.85 + 0.15);
  float ancho = 0.022 + 0.035 * abre;
  float veta = (1.0 - smoothstep(0.0, ancho, v1)) + 0.55 * (1.0 - smoothstep(0.0, ancho * 0.6, v2));
  float dentro = 1.0 - smoothstep(0.9, 1.04, r + (n - 0.5) * 0.08);
  veta = clamp(veta, 0.0, 1.0) * dentro * abre;
  // late más rápido a medida que se acerca el reventón; el calor sube por las vetas
  float late = 0.75 + 0.25 * sin(uTime * (6.0 + 16.0 * uCarga) + n * 6.0);
  float calor = uCalor * (1.0 - uEnfria);
  float brasa = veta * clamp(calor * late, 0.0, 1.0);
  float costra = dentro * (0.12 + 0.3 * uCarga + 0.35 * uEnfria) * (0.65 + 0.5 * n);
  float borde = franja(r, 1.0, 0.07) * (0.5 + 0.5 * n) * uCalor * (1.0 - uEnfria) * 0.75;
  vec3 lava = mix(LAVA_HONDA, LAVA, smoothstep(0.15, 0.6, brasa));
  lava = mix(lava, LAVA_VIVA, smoothstep(0.7, 1.0, brasa * (0.8 + 0.4 * uCarga)));
  vec3 piso = mix(COSTRA, CARBON, uEnfria);
  vec3 col = piso * costra;
  float a = costra;
  float aVeta = clamp(veta * (0.35 + 0.65 * calor) + veta * uEnfria * 0.6, 0.0, 1.0);
  vec3 cVeta = mix(CARBON, lava, clamp(calor * 1.4, 0.0, 1.0));
  col = cVeta * aVeta + col * (1.0 - aVeta);
  a = aVeta + a * (1.0 - aVeta);
  col = LAVA * borde + col * (1.0 - borde);
  a = borde + a * (1.0 - borde);
  // el carbón se va en manchas: el ruido decide qué se borra primero
  float seVa = smoothstep(uFade - 0.15, uFade + 0.15, n);
  float edge = 1.0 - smoothstep(0.88, 0.99, max(abs(vUV.x), abs(vUV.y)));
  float k = seVa * edge * step(uFade, 0.999);
  finalColor = vec4(col * k, a * k) * uColor;
}
`,
  T = class extends v {
    constructor(e = Math.random() * 50) {
      super({
        fragment: w,
        name: `eruption-magma-floor`,
        uniforms: {
          uHalf: f(1),
          uRadio: f(1),
          uTime: f(0),
          uSeed: f(e),
          uCarga: f(0),
          uCalor: f(0),
          uEnfria: f(0),
          uFade: f(0)
        }
      }, 30)
    }
    draw(e) {
      if (!this.colocar(e.centro, e.radio, e.camX, e.fade < 1)) return;
      let t = this.u;
      t.uTime = e.time, t.uCarga = e.carga, t.uCalor = e.calor, t.uEnfria = e.enfria, t.uFade = e.fade
    }
  },
  E = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;
uniform float uH;
uniform float uFront;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uGrow;
uniform float uFall;
uniform vec4 uColor;

const vec3 HUMO = vec3(0.20, 0.15, 0.13);
const vec3 LAVA_HONDA = vec3(0.55, 0.08, 0.02);
const vec3 ROJO = vec3(0.86, 0.20, 0.04);
const vec3 NARANJA = vec3(1.00, 0.50, 0.09);
const vec3 AMARILLO = vec3(1.00, 0.82, 0.38);

${c}
${o}

void main() {
  float X = vUV.x;
  float Y = vUV.y;
  float t = uTime;
  float side = uFront > 0.5 ? 1.0 : -1.0;
  // el cascarón: solo la superficie del cilindro (un muro, no una columna llena)
  float z = side * sqrt(max(0.0, 1.0 - min(1.0, X * X)));
  float h = (z * uK - Y) / uH;
  float th = atan(X, z);
  float rim = 1.0 - abs(X);
  // lenguas que suben: el ruido estirado en alto corre hacia arriba y decide hasta dónde llega cada una
  float lengua = fbm(vec2(th * 3.4 + uSeed, h * 1.6 - t * 3.8));
  float detalle = fbm(vec2(th * 9.0 - uSeed, h * 5.0 - t * 7.5));
  float alto = mix(0.35, 1.0, lengua) * mix(1.0, 0.3, uFall);
  float cuerpo = 1.0 - smoothstep(alto - 0.25, alto + 0.02, h + (detalle - 0.5) * 0.25);
  float base = smoothstep(-0.05, 0.05, h);
  float sube = 1.0 - smoothstep(uGrow - 0.12, uGrow, h);
  float lados = smoothstep(0.0, 0.12, rim);
  float dens = clamp(cuerpo * (0.6 + 0.6 * detalle), 0.0, 1.0) * base * sube * lados;
  // calor: máximo al pie y en el núcleo de cada lengua; arriba se vuelve humo oscuro
  float calor = clamp((1.0 - h / max(alto, 0.05)) * (0.7 + 0.5 * detalle), 0.0, 1.0) * (1.0 - 0.6 * uFall);
  vec3 col = mix(ROJO, NARANJA, smoothstep(0.25, 0.6, calor));
  col = mix(col, AMARILLO, smoothstep(0.72, 0.98, calor) * 0.85);
  col = mix(col, LAVA_HONDA, (1.0 - smoothstep(0.0, 0.1, h)) * 0.6);
  float humo = smoothstep(0.55, 1.0, h / max(alto, 0.05)) * (1.0 - calor);
  col = mix(col, HUMO, humo * 0.85);
  if (uFront < 0.5) col *= 0.85;
  float alpha = clamp(dens * (uFront > 0.5 ? 0.62 : 0.9), 0.0, 1.0);
  finalColor = vec4(col * alpha, alpha) * uAlpha * uColor;
}
`,
  D = {
    wide: 1.05,
    top: 1.15,
    bottom: 1.3
  },
  O = class extends _ {
    constructor(e, t) {
      super({
        fragment: E,
        name: `eruption-fire-wall`,
        uniforms: {
          uK: f(.5),
          uH: f(4),
          uFront: f(+!!e),
          uTime: f(0),
          uSeed: f(t),
          uAlpha: f(1),
          uGrow: f(0),
          uFall: f(0)
        }
      })
    }
    draw(e) {
      let t = this.placeColumn(e, D);
      if (!t) return;
      let n = this.u;
      n.uK = t.ry / t.rx, n.uH = t.hs / t.rx, n.uTime = e.time, n.uAlpha = e.alpha, n.uGrow = e.grow, n.uFall = e.fall
    }
  },
  k = {
    lavaHonda: 11545098,
    lava: 16738836,
    viva: 16762976,
    rojo: 14168074,
    humo: 3812906,
    ceniza: 6969938,
    casterTint: 16742970,
    brasas: [16738836, 16762976, 14168074]
  },
  A = {
    sube: .1,
    sostiene: .3,
    cae: .45,
    altoMin: 52,
    altoMax: 114,
    enfria: 1.1,
    seVa: 1.4,
    bombas: 20
  },
  j = class extends m {
    magma = this.pieza(new T);
    atras;
    frente;
    golpeEn = null;
    apagadoEn = null;
    fuerza = 1;
    acc = {
      brasas: 0
    };
    luz;
    constructor(e, t) {
      super(e, t);
      let n = Math.random() * 40;
      this.atras = this.pieza(new O(!1, n)), this.frente = this.pieza(new O(!0, n)), (t.caster.container.parent ?? e.fx.world).addChild(this.atras.mesh, this.frente.mesh), e.fx.floor.addChild(this.magma.mesh), this.luz = this.pieza(new g(e, t.caster, {
        halo: k.lava,
        nucleo: k.viva,
        sombra: 1312260
      })), this.caster.flashTint(k.casterTint, S.carga + .05)
    }
    destroy() {
      this.caster.isAlive && this.caster.setSquash(1), super.destroy()
    }
    alFase(e) {
      e.nombre === `golpe` ? this.reventar() : e.nombre === `ahogo` && (this.apagadoEn = this.time, this.luz.cortar())
    }
    dibujar(e) {
      let t = this.luz.update(e);
      return this.dibujarVolcan(e) && !t
    }
    dibujarVolcan(e) {
      let t = this.regla,
        n = this.ctx.fx.camX;
      if (this.golpeEn !== null) return this.despues();
      if (this.apagadoEn !== null) {
        let e = i((this.time - this.apagadoEn) / .35);
        return this.magma.draw({
          centro: t.centro,
          radio: t.radio,
          camX: n,
          time: this.time,
          carga: .4,
          calor: .4 * (1 - e),
          enfria: e,
          fade: e
        }), this.caster.setSquash(1), e >= 1
      }
      this.fuerza = b(t.poderAhora);
      let a = i(t.t / S.carga);
      this.luz.cargar(a * (.7 + .3 * this.fuerza)), this.magma.draw({
        centro: t.centro,
        radio: t.radio,
        camX: n,
        time: this.time,
        carga: r(a),
        calor: (.45 + .55 * a) * (.6 + .4 * this.fuerza),
        enfria: 0,
        fade: 0
      });
      let o = Math.sin(this.time * (10 + 18 * a)) * .04 * a;
      return this.caster.setSquash(1 - o - .06 * a, 1 + o + .05 * a), this.brasasQueSuben(e, a), Math.random() < e * (6 + 14 * a) && this.ctx.fx.shake(.8 + 2 * a * (.5 + .5 * this.fuerza), .06), !1
    }
    reventar() {
      this.golpeEn = this.time;
      let e = this.regla;
      this.fuerza = b(e.poder), this.caster.setSquash(1.12, .92);
      let t = e.golpeados.length > 0;
      for (let t of e.golpeados) t.flashTint(k.lava, .2);
      this.luz.impactar(e.centro, p(this.caster) * .8, t), this.ctx.fx.shake((t ? 7 : 5) + 7 * this.fuerza * (e.fuerte ? 1.2 : 1), .4), this.volcan()
    }
    despues() {
      let e = this.regla,
        t = A,
        a = this.time - (this.golpeEn ?? 0);
      a > .12 && this.caster.setSquash(1);
      let o = r(i(a / t.sube)),
        s = i((a - t.sube - t.sostiene) / t.cae),
        c = {
          center: e.centro,
          radio: e.radio,
          alto: t.altoMin + (t.altoMax - t.altoMin) * this.fuerza,
          camX: this.ctx.fx.camX,
          time: this.time,
          alpha: 1 - i((s - .6) / .4),
          grow: Math.max(.02, o),
          fall: n(s)
        };
      this.atras.draw(c), this.frente.draw(c), this.atras.mesh.zIndex = -e.centro.z - e.radio, this.frente.mesh.zIndex = -e.centro.z + e.radio;
      let l = i(a / t.enfria),
        u = i((a - t.enfria) / t.seVa);
      return this.magma.draw({
        centro: e.centro,
        radio: e.radio,
        camX: this.ctx.fx.camX,
        time: this.time,
        carga: 1,
        calor: 1,
        enfria: r(l),
        fade: u
      }), s < 1 && Math.random() < .6 && this.humo(), s >= 1 && u >= 1
    }
    brasasQueSuben(e, t) {
      let n = this.regla;
      for (this.acc.brasas += e * (20 + 60 * t) * (.6 + .4 * this.fuerza); this.acc.brasas >= 1;) {
        --this.acc.brasas;
        let e = d(0, Math.PI * 2),
          r = Math.sqrt(Math.random()) * n.radio * Math.min(1, .3 + t),
          i = h(this.ctx.fx.camX, {
            x: n.centro.x + Math.cos(e) * r,
            z: n.centro.z + Math.sin(e) * r
          }, 0),
          a = i.scale;
        this.ctx.fx.particles.spawn({
          texture: s().spark,
          x: i.x,
          y: i.y,
          vx: d(-10, 10) * a,
          vy: -d(40, 110) * a,
          drag: .6,
          life: d(.35, .6),
          scaleFrom: .1 * a,
          scaleTo: .02 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: u(k.brasas),
          blend: `normal`,
          depthScale: a
        })
      }
    }
    volcan() {
      let e = s(),
        t = this.regla,
        n = h(this.ctx.fx.camX, t.centro, 0),
        r = n.scale,
        i = t.radio * r,
        a = .7 + .5 * this.fuerza,
        o = n.y - p(this.caster) * r;
      this.ctx.fx.particles.burst(Math.round(A.bombas * a), () => {
        let t = d(0, Math.PI * 2),
          a = d(.7, 1),
          s = Math.sqrt(Math.random()) * i * .95,
          c = -d(360, 520) * r;
        return {
          texture: e.rock,
          x: n.x,
          y: o,
          vx: Math.cos(t) * s / a,
          vy: c,
          gravity: 2 * (n.y + Math.sin(t) * s * .45 - o - c * a) / (a * a),
          life: a,
          scaleFrom: d(.22, .34) * r,
          scaleTo: .2 * r,
          alphaFrom: 1,
          alphaTo: .85,
          tint: u([k.lavaHonda, k.rojo]),
          blend: `normal`,
          rotation: d(0, 6.28),
          rotationSpeed: d(-10, 10),
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(Math.round(30 * a), () => ({
        texture: e.spark,
        x: n.x + d(-6, 6) * r,
        y: o,
        vx: d(-90, 90) * r,
        vy: -d(260, 520) * r,
        gravity: 760 * r,
        drag: .3,
        life: d(.6, .95),
        scaleFrom: d(.14, .24) * r,
        scaleTo: .04 * r,
        alphaFrom: 1,
        alphaTo: .2,
        tint: u(k.brasas),
        blend: `normal`,
        depthScale: r
      })), this.ctx.fx.smoke.burst(Math.round(18 * a), () => {
        let t = d(0, Math.PI * 2),
          a = i * d(2.2, 3.2);
        return {
          texture: e.puff,
          x: n.x + Math.cos(t) * i * .3,
          y: n.y + Math.sin(t) * i * .14,
          vx: Math.cos(t) * a,
          vy: Math.sin(t) * a * .42 - 8 * r,
          drag: 3.4,
          life: d(.7, 1),
          scaleFrom: .3 * r,
          scaleTo: .9 * r,
          alphaFrom: .5,
          alphaTo: 0,
          tint: u([k.humo, k.ceniza]),
          rotation: d(0, 6.28),
          depthScale: r
        }
      })
    }
    humo() {
      let e = this.regla,
        t = d(0, Math.PI * 2),
        n = h(this.ctx.fx.camX, {
          x: e.centro.x + Math.cos(t) * e.radio,
          z: e.centro.z + Math.sin(t) * e.radio
        }, d(20, 60)),
        r = n.scale;
      this.ctx.fx.smoke.spawn({
        texture: s().puff,
        x: n.x,
        y: n.y,
        vx: d(-15, 15) * r,
        vy: -d(40, 80) * r,
        drag: 1.2,
        life: d(.7, 1.1),
        scaleFrom: .3 * r,
        scaleTo: .8 * r,
        alphaFrom: .4,
        alphaTo: 0,
        tint: k.humo,
        rotation: d(0, 6.28),
        depthScale: r
      })
    }
  };

function M(e, n, r, i, a) {
  let o = new x(e, n, r, n.pos, S);
  return a?.(o), t(e).add(o), !0
}
var N = {
  ...e,
  cast: (e, t, n, r) => M(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: n
    }) => t <= (e.radio ?? C) * .7 && y(n.hp, n.maxHp) >= 100
  },
  cast: (e, t, n, r) => M(e, t, n, r, t => e.fx.add(new j(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      facing: r
    }) {
      e.ring(t.pos, r, n.radio ?? C, {
        gap: 0,
        fill: .2
      })
    },
    wouldHit: e => l(e, `emerger`, e.caster.pos, e.move.radio ?? C)
  }
};
export {
  N as
  default
};
