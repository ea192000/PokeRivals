/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { prMagmaStorm as e } from "/js/rules/regions.js";
import { Ui as t, zi as n, Ri as r } from "/js/rules/regions.js";
import { gt as i, n as a, o, t as s, Gt as prAzar, yt as prEmitir } from "/js/game/curves.js";
import { o as c, r as l, t as u, u as d } from "/js/game/textures.js";
import { v as f, $ as p } from "/js/game/curves.js";
import { y as m, v as h } from "/js/game/index.js";
import { t as g } from "/js/effects/range.js";
import { l as _ } from "/js/rules/rules.js";
import { n as v, t as y } from "/js/game/visual-random.js";
import { r as b } from "/js/game/shader-mesh.js";
import { i as x } from "/js/effects/beam-shared.js";
import { t as S } from "/js/rules/rule-visual.js";
import { t as C } from "/js/rules/phase-rule.js";
import { n as w } from "/js/effects/slow-down.js";
import { r as T } from "/js/effects/orb-shared.js";
import { t as E } from "/js/effects/snow-column.js";
import { n as D } from "/js/effects/landing.js";
import { t as O } from "/js/effects/floor-disc.js";
// Same trap as Fire Spin / Whirlpool (atrapa in disparoRegla-*.js): 1 to 3 burns of 5% max HP
var k = {
  carga: .4,
  atrapa: 3,
  quemaduras: [1, 3],
  cada: 1,
  // 5% of max HP (it was 1/16 until 12/12/2026; user decision)
  fraccionPs: .05,
  frena: .75,
  recupera: .25,
  empuje: 0,
  alcance: 220,
  contacto: `emerger`
};

function A(e, r, i, a) {
  return t(k.contacto, a) > 0 && n(e, i) <= r
}
var M = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uRadio;
uniform float uTime;
uniform float uSeed;
uniform float uCarga;
uniform float uBrota;
uniform float uEnfria;
uniform float uFade;
uniform vec4 uColor;
${d}
${c}

const vec3 CARBON = vec3(0.13, 0.12, 0.11);
const vec3 COSTRA = vec3(0.16, 0.07, 0.05);
const vec3 LAVA_HONDA = vec3(0.60, 0.09, 0.03);
const vec3 LAVA = vec3(1.00, 0.42, 0.07);
const vec3 LAVA_VIVA = vec3(1.00, 0.78, 0.34);

void main() {
  vec2 d = vUV * uHalf / uRadio;
  float r = length(d);
  float th = atan(d.y, d.x);
  float n = fbm(d * 2.3 + uSeed);
  float dentro = 1.0 - smoothstep(0.9, 1.05, r + (n - 0.5) * 0.1);
  // remolino: el ángulo se tuerce con el radio y gira con el tiempo (las vetas van hacia el centro)
  float giro = th + r * 4.2 - uTime * (1.2 + 3.0 * uBrota);
  vec2 q = vec2(cos(giro), sin(giro)) * r;
  float v = abs(fbm(q * 3.1 + vec2(uSeed, -uSeed)) - 0.5);
  float abre = smoothstep(0.0, 1.0, uCarga * 1.3 - r * 0.8 + 0.2);
  float veta = (1.0 - smoothstep(0.0, 0.03 + 0.04 * abre, v)) * dentro * max(abre, uBrota);
  float late = 0.7 + 0.3 * sin(uTime * (8.0 + 14.0 * uCarga) + n * 6.0);
  // el pozo: lava que gira con placas de costra (el ruido del remolino decide dónde flota la costra)
  float placa = smoothstep(0.48, 0.62, fbm(q * 2.2 + vec2(-uSeed, uSeed * 0.7)));
  float pozo = dentro * uBrota * (1.0 - smoothstep(0.55, 1.0, r));
  float calor = (1.0 - uEnfria);
  vec3 lava = mix(LAVA_HONDA, LAVA, smoothstep(0.1, 0.6, (1.0 - placa) * (1.0 - r * 0.6)));
  lava = mix(lava, LAVA_VIVA, smoothstep(0.75, 1.0, (1.0 - placa) * (1.0 - r)) * late);
  vec3 piso = mix(COSTRA, CARBON, uEnfria);
  float aBase = dentro * (0.18 + 0.32 * max(uCarga, uBrota) + 0.3 * uEnfria) * (0.7 + 0.4 * n);
  vec3 col = piso * aBase;
  float a = aBase;
  float aPozo = clamp(pozo * (0.55 + 0.45 * calor), 0.0, 1.0);
  vec3 cPozo = mix(mix(COSTRA, CARBON, uEnfria), lava, (1.0 - placa) * calor);
  col = cPozo * aPozo + col * (1.0 - aPozo);
  a = aPozo + a * (1.0 - aPozo);
  float aVeta = clamp(veta * (0.4 + 0.6 * calor * late), 0.0, 1.0);
  vec3 cVeta = mix(CARBON, mix(LAVA, LAVA_VIVA, 0.4 * uCarga), clamp(calor * 1.5, 0.0, 1.0));
  col = cVeta * aVeta + col * (1.0 - aVeta);
  a = aVeta + a * (1.0 - aVeta);
  float seVa = smoothstep(uFade - 0.15, uFade + 0.15, n);
  float edge = 1.0 - smoothstep(0.88, 0.99, max(abs(vUV.x), abs(vUV.y)));
  float k = seVa * edge * step(uFade, 0.999);
  finalColor = vec4(col * k, a * k) * uColor;
}
`,
  N = class extends O {
    constructor(e = Math.random() * 50) {
      super({
        fragment: M,
        name: `magma-storm-pool`,
        uniforms: {
          uHalf: b(1),
          uRadio: b(1),
          uTime: b(0),
          uSeed: b(e),
          uCarga: b(0),
          uBrota: b(0),
          uEnfria: b(0),
          uFade: b(0)
        }
      }, 26, 1.25)
    }
    draw(e) {
      if (!this.colocar(e.centro, e.radio, e.camX, e.fade < 1)) return;
      let t = this.u;
      t.uTime = e.time, t.uCarga = e.carga, t.uBrota = e.brota, t.uEnfria = e.enfria, t.uFade = e.fade
    }
  },
  P = `#version 300 es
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

const vec3 HUMO = vec3(0.17, 0.12, 0.11);
const vec3 BASALTO = vec3(0.13, 0.05, 0.04);
const vec3 LAVA_HONDA = vec3(0.58, 0.08, 0.02);
const vec3 LAVA = vec3(1.00, 0.44, 0.08);
const vec3 LAVA_VIVA = vec3(1.00, 0.80, 0.38);

${d}
${l}

void main() {
  float X = vUV.x;
  float Y = vUV.y;
  float t = uTime;
  float side = uFront > 0.5 ? 1.0 : -1.0;
  float z = side * sqrt(max(0.0, 1.0 - min(1.0, X * X)));
  float h = (z * uK - Y) / uH;
  float th = atan(X, z);
  float rim = 1.0 - abs(X);
  // hélice: el ángulo se tuerce con la altura y gira; tres brazos de magma que suben
  float hel = th + h * 6.5 - t * 5.5;
  float brazo = 0.5 + 0.5 * sin(hel * 3.0 + fbm(vec2(h * 3.0 + uSeed, t * 0.7)) * 2.0);
  float lengua = fbm(vec2(hel * 1.4 + uSeed, h * 3.2 - t * 2.4));
  float alto = mix(0.55, 1.0, lengua) * mix(1.0, 0.25, uFall);
  // atrás un muro de magma casi lleno (detrás del sprite); adelante cintas sueltas con huecos (R59)
  float cinta = uFront > 0.5 ? smoothstep(0.52, 0.86, brazo + (lengua - 0.5) * 0.5) : smoothstep(0.12, 0.5, brazo + (lengua - 0.5) * 0.6);
  float cuerpo = 1.0 - smoothstep(alto - 0.2, alto + 0.02, h);
  float base = smoothstep(-0.04, 0.04, h);
  float sube = 1.0 - smoothstep(uGrow - 0.1, uGrow, h);
  float lados = smoothstep(0.0, 0.14, rim);
  // la columna se afina hacia arriba: las cintas se adelgazan (R8: fina donde el objeto es fino)
  float fino = mix(1.0, 0.55, smoothstep(0.2, 0.9, h));
  float dens = clamp(cinta * fino * (0.65 + 0.55 * lengua), 0.0, 1.0) * cuerpo * base * sube * lados;
  // costra y vetas: la roca fundida es oscura con grietas al rojo; el núcleo de cada cinta, lava viva
  float grieta = 1.0 - smoothstep(0.0, 0.06, abs(fbm(vec2(hel * 4.0 - uSeed, h * 9.0 - t * 3.0)) - 0.5));
  float nucleo = smoothstep(0.7, 1.0, brazo) * (1.0 - h * 0.7);
  float pie = 0.4 * (1.0 - smoothstep(0.0, 0.45, h));
  float calor = clamp(nucleo + grieta * 0.9 + pie, 0.0, 1.0) * (1.0 - 0.7 * uFall);
  vec3 col = mix(BASALTO, LAVA_HONDA, smoothstep(0.1, 0.4, calor));
  col = mix(col, LAVA, smoothstep(0.4, 0.75, calor));
  col = mix(col, LAVA_VIVA, smoothstep(0.85, 1.0, calor) * 0.8);
  float humo = smoothstep(0.6, 1.0, h / max(alto, 0.05)) * (1.0 - calor);
  col = mix(col, HUMO, humo * 0.85);
  if (uFront < 0.5) col *= 0.82;
  float alpha = clamp(dens * (uFront > 0.5 ? 0.5 : 0.92), 0.0, 1.0);
  finalColor = vec4(col * alpha, alpha) * uAlpha * uColor;
}
`,
  F = {
    wide: 1.05,
    top: 1.12,
    bottom: 1.3
  },
  I = class extends E {
    constructor(e, t) {
      super({
        fragment: P,
        name: `magma-storm-column`,
        uniforms: {
          uK: b(.5),
          uH: b(4),
          uFront: b(+!!e),
          uTime: b(0),
          uSeed: b(t),
          uAlpha: b(1),
          uGrow: b(0),
          uFall: b(0)
        }
      })
    }
    draw(e) {
      let t = this.placeColumn(e, F);
      if (!t) return;
      let n = this.u;
      n.uK = t.ry / t.rx, n.uH = t.hs / t.rx, n.uTime = e.time, n.uAlpha = e.alpha, n.uGrow = e.grow, n.uFall = e.fall
    }
  },
  L = {
    lava: [16738836, 16752704, 14168074],
    bombas: [11545098, 14168074],
    humo: [3812906, 5917252],
    tinte: 16738836
  },
  R = {
    columna: 22,
    altoPorCuerpo: 3.4,
    altoMin: 92,
    sube: .12,
    cae: .4,
    enfria: 1,
    seVa: 1,
    lluvia: 22,
    cielo: 40,
    altoDelCielo: 170
  },
  z = class extends S {
    pozo = this.pieza(new N);
    tormentas = [];
    brotoEn = null;
    ahogoEn = null;
    accCielo = 0;
    host;
    constructor(e, t) {
      super(e, t), this.host = t.caster.container.parent ?? e.fx.world, e.fx.floor.addChild(this.pozo.mesh)
    }
    alFase(e) {
      e.nombre === `brota` ? this.brotar() : e.nombre === `atrapa` && e.a ? this.atrapar(e.a) : e.nombre === `tic` && e.a ? this.tic(e.a) : e.nombre === `suelta` && e.a ? this.soltar(e.a) : e.nombre === `ahogo` && (this.ahogoEn = this.time)
    }
    dibujar(e) {
      let t = this.dibujarPozo(e),
        n = !1;
      for (let t of this.tormentas) n = this.dibujarTormenta(t, e) || n;
      let r = this.regla.fase === `carga` || this.regla.fase === `tormenta`;
      return !t && !n && !r
    }
    dibujarPozo(e) {
      let t = this.regla,
        n = this.ctx.fx.camX;
      if (this.ahogoEn !== null) {
        let e = s((this.time - this.ahogoEn) / .35);
        return this.pozo.draw({
          centro: t.centro,
          radio: t.radio,
          camX: n,
          time: this.time,
          carga: .5,
          brota: 0,
          enfria: e,
          fade: e
        }), e < 1
      }
      if (this.brotoEn === null) {
        let e = s(t.t / k.carga);
        return this.pozo.draw({
          centro: t.centro,
          radio: t.radio,
          camX: n,
          time: this.time,
          carga: o(e),
          brota: 0,
          enfria: 0,
          fade: 0
        }), Math.random() < .5 && this.brasasDelAviso(e), !0
      }
      let r = R,
        i = this.time - this.brotoEn,
        a = 1 - s((i - .35) / .6),
        c = s((i - k.atrapa * .5) / r.enfria),
        l = s((i - k.atrapa * .5 - r.enfria) / r.seVa);
      return this.pozo.draw({
        centro: t.centro,
        radio: t.radio,
        camX: n,
        time: this.time,
        carga: 1,
        brota: a,
        enfria: c,
        fade: l
      }), i < k.atrapa && this.lluviaDelCielo(e), l < 1
    }
    lluviaDelCielo(e) {
      let t = R,
        n = this.regla;
      this.accCielo += e * t.cielo;
      let r = u();
      for (; this.accCielo >= 1;) {
        --this.accCielo;
        let e = y(0, Math.PI * 2),
          i = Math.sqrt(Math.random()) * n.radio * 1.15,
          a = {
            x: n.centro.x + Math.cos(e) * i,
            z: n.centro.z + Math.sin(e) * i
          },
          o = T(this.ctx.fx.camX, a, 0),
          s = T(this.ctx.fx.camX, {
            x: a.x + y(-18, 18),
            z: a.z
          }, t.altoDelCielo * y(.8, 1.2)),
          c = y(.3, .42),
          l = o.scale;
        this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: s.x,
          y: s.y,
          vx: (o.x - s.x) / c,
          vy: (o.y - s.y) / c,
          gravity: 0,
          life: c,
          scaleFrom: y(.1, .16) * l,
          scaleTo: .08 * l,
          alphaFrom: .9,
          alphaTo: 1,
          tint: v(L.lava),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: l
        }), this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: o.x,
          y: o.y,
          vx: y(-30, 30) * l,
          vy: -y(40, 90) * l,
          gravity: 500 * l,
          life: y(.18, .28),
          scaleFrom: .08 * l,
          scaleTo: .02 * l,
          alphaFrom: 0,
          alphaTo: 1,
          tint: v(L.lava),
          blend: `normal`,
          depthScale: l
        })
      }
    }
    brasasDelAviso(e) {
      let t = this.regla,
        n = y(0, Math.PI * 2),
        r = Math.sqrt(Math.random()) * t.radio * Math.min(1, .4 + e),
        i = T(this.ctx.fx.camX, {
          x: t.centro.x + Math.cos(n) * r,
          z: t.centro.z + Math.sin(n) * r
        }, 0),
        a = i.scale;
      this.ctx.fx.particles.spawn({
        texture: u().spark,
        x: i.x,
        y: i.y,
        vx: y(-10, 10) * a,
        vy: -y(40, 120) * a,
        drag: .6,
        life: y(.3, .5),
        scaleFrom: .1 * a,
        scaleTo: .02 * a,
        alphaFrom: 1,
        alphaTo: 0,
        tint: v(L.lava),
        blend: `normal`,
        depthScale: a
      }), Math.random() < .3 && this.ctx.fx.shake(.6 + 1.6 * e, .05)
    }
    brotar() {
      this.brotoEn = this.time;
      let e = this.regla,
        t = u(),
        n = T(this.ctx.fx.camX, e.centro, 0),
        r = n.scale,
        i = e.radio * r;
      this.ctx.fx.shake(8, .32), this.ctx.fx.particles.burst(34, () => {
        let e = y(0, Math.PI * 2),
          a = Math.sqrt(Math.random()) * i;
        return {
          texture: t.spark,
          x: n.x + Math.cos(e) * a,
          y: n.y + Math.sin(e) * a * .45,
          vx: y(-50, 50) * r,
          vy: -y(240, 460) * r,
          gravity: 780 * r,
          drag: .3,
          life: y(.55, .9),
          scaleFrom: y(.08, .14) * r,
          scaleTo: .03 * r,
          alphaFrom: 1,
          alphaTo: .2,
          tint: v(L.lava),
          blend: `normal`,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(12, () => {
        let e = y(0, Math.PI * 2),
          a = Math.sqrt(Math.random()) * i * .8;
        return {
          texture: t.rock,
          x: n.x + Math.cos(e) * a,
          y: n.y + Math.sin(e) * a * .45,
          vx: Math.cos(e) * y(40, 110) * r,
          vy: -y(200, 340) * r,
          gravity: 900 * r,
          life: y(.6, .9),
          scaleFrom: y(.2, .32) * r,
          scaleTo: .18 * r,
          alphaFrom: 1,
          alphaTo: .8,
          tint: v(L.bombas),
          blend: `normal`,
          rotation: y(0, 6.28),
          rotationSpeed: y(-10, 10),
          depthScale: r
        }
      }), this.ctx.fx.smoke.burst(14, () => {
        let e = y(0, Math.PI * 2);
        return {
          texture: t.puff,
          x: n.x + Math.cos(e) * i * .4,
          y: n.y + Math.sin(e) * i * .2 - 6 * r,
          vx: Math.cos(e) * i * 2,
          vy: -y(20, 60) * r,
          drag: 2.4,
          life: y(.7, 1.1),
          scaleFrom: .3 * r,
          scaleTo: y(.8, 1.1) * r,
          alphaFrom: .55,
          alphaTo: 0,
          tint: v(L.humo),
          rotation: y(0, 6.28),
          depthScale: r
        }
      })
    }
    atrapar(e) {
      let t = y(0, 40),
        n = {
          quien: e,
          atras: this.pieza(new I(!1, t)),
          frente: this.pieza(new I(!0, t)),
          pozo: this.pieza(new N(t + 7)),
          desde: this.time,
          sueltoEn: null,
          en: e.pos,
          acc: 0
        };
      this.host.addChild(n.atras.mesh, n.frente.mesh), this.ctx.fx.floor.addChild(n.pozo.mesh), this.tormentas.push(n), e.flashTint(L.tinte, .18)
    }
    tic(e) {
      let t = this.tormentas.find(t => t.quien === e);
      e.flashTint(L.tinte, .1), this.ctx.fx.shake(2.5, .08);
      let n = T(this.ctx.fx.camX, t?.en ?? e.pos, x(e) * .5),
        r = n.scale;
      this.ctx.fx.particles.burst(10, () => {
        let e = y(0, Math.PI * 2),
          t = y(60, 140) * r;
        return {
          texture: u().spark,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .6 - 60 * r,
          gravity: 420 * r,
          life: y(.3, .5),
          scaleFrom: .09 * r,
          scaleTo: .02 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: v(L.lava),
          blend: `normal`,
          depthScale: r
        }
      })
    }
    soltar(e) {
      let t = this.tormentas.find(t => t.quien === e && t.sueltoEn === null);
      if (!t) return;
      t.sueltoEn = this.time, e.isRetired || (t.en = e.pos);
      let n = T(this.ctx.fx.camX, t.en, 0),
        r = n.scale;
      this.ctx.fx.smoke.burst(10, () => ({
        texture: u().puff,
        x: n.x + y(-14, 14) * r,
        y: n.y - y(10, 60) * r,
        vx: y(-20, 20) * r,
        vy: -y(30, 70) * r,
        drag: 1.4,
        life: y(.7, 1.1),
        scaleFrom: .3 * r,
        scaleTo: .8 * r,
        alphaFrom: .5,
        alphaTo: 0,
        tint: v(L.humo),
        rotation: y(0, 6.28),
        depthScale: r
      }))
    }
    dibujarTormenta(e, t) {
      let n = R,
        r = this.ctx.fx.camX;
      e.sueltoEn === null && !e.quien.isRetired && (e.en = e.quien.pos);
      let i = this.time - e.desde,
        c = e.sueltoEn === null ? 0 : s((this.time - e.sueltoEn) / n.cae),
        l = Math.max(n.altoMin, x(e.quien) * n.altoPorCuerpo),
        u = {
          center: e.en,
          radio: n.columna,
          alto: l,
          camX: r,
          time: this.time,
          alpha: 1 - s((c - .55) / .45),
          grow: Math.max(.02, o(s(i / n.sube))),
          fall: a(c)
        };
      e.atras.draw(u), e.frente.draw(u), e.atras.mesh.zIndex = -e.en.z - n.columna, e.frente.mesh.zIndex = -e.en.z + n.columna;
      let d = s((c - .2) / .8),
        f = e.sueltoEn === null ? 0 : s((this.time - e.sueltoEn - n.cae) / n.seVa);
      return e.pozo.draw({
        centro: e.en,
        radio: n.columna * 1.2,
        camX: r,
        time: this.time,
        carga: 1,
        brota: 1 - d,
        enfria: d,
        fade: f
      }), e.sueltoEn === null && this.lluviaDeLava(e, l, t), f < 1
    }
    lluviaDeLava(e, t, n) {
      e.acc += n * R.lluvia;
      let r = u();
      for (; e.acc >= 1;) {
        --e.acc;
        let n = y(0, Math.PI * 2),
          i = T(this.ctx.fx.camX, {
            x: e.en.x + Math.cos(n) * 8,
            z: e.en.z + Math.sin(n) * 6
          }, t * y(.6, .95)),
          a = T(this.ctx.fx.camX, {
            x: e.en.x + Math.cos(n) * R.columna * 1.1,
            z: e.en.z + Math.sin(n) * R.columna * 1.1
          }, 0),
          o = y(.45, .65),
          s = i.scale,
          c = -y(40, 120) * s;
        this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: i.x,
          y: i.y,
          vx: (a.x - i.x) / o,
          vy: c,
          gravity: 2 * (a.y - i.y - c * o) / (o * o),
          life: o,
          scaleFrom: y(.12, .2) * s,
          scaleTo: .06 * s,
          alphaFrom: 1,
          alphaTo: .6,
          tint: v(L.lava),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.4,
          depthScale: s
        }), Math.random() < .18 && this.ctx.fx.particles.spawn({
          texture: r.rock,
          x: a.x,
          y: a.y,
          vx: (i.x - a.x) * .6,
          vy: -y(160, 260) * s,
          gravity: 620 * s,
          life: y(.5, .75),
          scaleFrom: y(.16, .26) * s,
          scaleTo: .14 * s,
          alphaFrom: 1,
          alphaTo: .7,
          tint: v(L.bombas),
          blend: `normal`,
          rotation: y(0, 6.28),
          rotationSpeed: y(-9, 9),
          depthScale: s
        })
      }
    }
  },
  B = class extends C {
    centro;
    radio;
    fase = `carga`;
    atrapados = [];
    brotoEn = -1;
    constructor(e, t, n, r) {
      super(e, t, n), this.centro = r, this.radio = n.radio ?? 36, t.faceTowardWorld(r), t.playOnce(`Charge`, `Special`, `Attack`), t.lockControl(!0), m(e).add(this)
    }
    amenazaPara(e, t = 0) {
      if (this.fase !== `carga` || !p(this.ctx, this.caster).includes(e)) return null;
      let n = h(this.centro, this.radio + t, e.pos, r(this.caster.pos, this.centro));
      return n ? {
        salidas: n,
        falta: Math.max(0, k.carga - this.t)
      } : null
    }
    destroy() {
      m(this.ctx).delete(this), super.destroy()
    }
    update(e) {
      if (this.fase === `ahogo` || this.fase === `fin`) return !0;
      if (this.t += e, this.fase === `carga`) {
        if (this.cortadoEnElAviso || this.caster.isRetired) return this.ahogar();
        if (this.t < k.carga) return !1;
        this.brotar()
      }
      return this.t >= this.brotoEn + k.recupera && this.liberar(), this.quemar(), (this.t >= this.brotoEn + k.atrapa || this.atrapados.every(e => e.suelto)) && this.liberada ? (this.fase = `fin`, !0) : !1
    }
    brotar() {
      this.fase = `tormenta`, this.brotoEn = this.t, m(this.ctx).delete(this), this.caster.playOnce(`Shoot`, `Special`, `Attack`), this.emitirFase(`brota`, {
        en: this.centro
      });
      for (let e of p(this.ctx, this.caster)) {
        if (e.isInvulnerable || !A(this.centro, this.radio, e.pos, e.estado)) continue;
        let r = this.golpe(e);
        if (!r || !(r.dano > 0) || !e.isAlive) continue;
        let [a, o] = k.quemaduras,
          t = {
            quien: e,
            quemaduras: a + Math.floor(prAzar(this.ctx).siguiente() * (o - a + 1)),
            hechas: 0,
            suelto: !1
          };
        this.atrapados.push(t), w(this.ctx, e, k.frena, t.quemaduras * k.cada, `atrapado`), this.emitirFase(`atrapa`, {
          a: e,
          en: e.pos
        })
      }
    }
    quemar() {
      let e = this.t - this.brotoEn;
      for (let t of this.atrapados) {
        if (t.suelto) continue;
        if (!t.quien.isAlive || t.quien.isRetired) {
          this.soltarAtrapado(t);
          continue
        }
        let n = Math.min(t.quemaduras, Math.floor(e / k.cada + 1e-9));
        for (; t.quien.isAlive && t.hechas < n;) {
          t.hechas++;
          let r = t.quien.takeStatusDamage(Math.max(1, Math.round(t.quien.maxHp * k.fraccionPs)));
          prEmitir(this.ctx, {
            tipo: `dano-de-estado`,
            a: t.quien,
            cual: `quemadura`,
            dano: r,
            n: 0
          }), this.emitirFase(`tic`, {
            a: t.quien,
            en: t.quien.pos,
            dano: r
          })
        }(t.hechas >= t.quemaduras || !t.quien.isAlive) && this.soltarAtrapado(t)
      }
    }
    golpe(e) {
      let t = f(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: k.contacto,
        knockback: k.empuje,
        stun: 0
      }, e.pos);
      return t && this.emitirFase(`tic`, {
        a: e,
        en: e.pos,
        dano: t.dano
      }), t
    }
    soltarAtrapado(e) {
      e.suelto = !0, this.emitirFase(`suelta`, {
        a: e.quien,
        en: e.quien.pos
      })
    }
    ahogar() {
      return this.fase = `ahogo`, m(this.ctx).delete(this), this.emitirFase(`ahogo`, {
        en: this.centro
      }), this.liberar(), !0
    }
  };

function V(e, t, n, r, a) {
  let o = new B(e, t, n, _(e, t, r, g(n) || k.alcance));
  return a?.(o), i(e).add(o), !0
}
var H = {
  ...e,
  cast: (e, t, n, r) => V(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= g(e) + (e.radio ?? 36) * .5,
    lead: () => k.carga
  },
  cast: (e, t, n, r) => V(e, t, n, r, t => e.fx.add(new z(e, t))),
  indicator: D(k.contacto, 36, e => g(e) || k.alcance)
};
export {
  H as
  default
};
