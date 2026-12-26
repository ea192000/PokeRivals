import {
  o as e,
  u as t
} from "/js/game/textures.js";
import {
  r as n,
  t as r
} from "/js/game/shader-mesh.js";
import {
  t as i
} from "/js/effects/axis-quad.js";
// Sharpened + slight upward arc (~14° at the tip; curve 0.24 ≈ tan of that angle).
var a = {
    largo: 56,
    base: 10,
    curva: .24
  },
  o = {
    atras: 12,
    adelante: 8,
    ancho: 22
  },
  s = e => `vec3(${((e >> 16 & 255) / 255).toFixed(3)}, ${((e >> 8 & 255) / 255).toFixed(3)}, ${((e & 255) / 255).toFixed(3)})`,
  c = {
    deep: 3107336,
    body: 7127568,
    lime: 10285855,
    hot: 13434731,
    core: 16056284
  },
  // Horn shader with its colors; taladro = the drill of Horn Drill
  l = (k, taladro) => `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uLen;
uniform float uBase;
uniform float uBend;
uniform float uHit;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;
${t}
${e}
const vec3 C_DEEP = ${s(k.deep)};
const vec3 C_BODY = ${s(k.body)};
const vec3 C_LIME = ${s(k.lime)};
const vec3 C_HOT = ${s(k.hot)};
const vec3 C_CORE = ${s(k.core)};

vec3 ramp(float h) {
  vec3 c = mix(C_DEEP, C_BODY, smoothstep(0.0, 0.3, h));
  c = mix(c, C_LIME, smoothstep(0.28, 0.55, h));
  c = mix(c, C_HOT, smoothstep(0.52, 0.78, h));
  return mix(c, C_CORE, smoothstep(0.76, 1.0, h));
}

void main() {
  float s = vUV.x;
  float r = vUV.y;
  float t = uTime;
  float L = max(uLen, 0.5);
  float x = clamp(s / L, 0.0, 1.0);
  // Eje casi recto; afilado fuerte hacia la punta (pow > 1 = cono limpio).
  float c = uBend * ${a.curva.toFixed(3)} * L * x * x;
  float rr = r - c;
  float w = s >= 0.0
    ? uBase * pow(max(0.0, 1.0 - x), 2.15)
    : uBase * sqrt(max(0.0, 1.0 - (s * s) / (uBase * uBase * 1.2)));
  w *= 1.0 + 0.14 * uHit;
  float e = w - abs(rr);
  // Menos ruido cerca de la punta para que no se deforme el vértice.
  float flick = (fbm(vec2(s * 0.14 + t * 7.0, rr * 0.3 + uSeed)) - 0.5) * (1.0 - x * x) * 1.0;
  float baseFray = 1.0 - smoothstep(-uBase * 0.4, uBase * 0.6, s);
  float soft = smoothstep(-1.2, 1.6 + 3.0 * baseFray, e + flick * (4.0 + 5.0 * baseFray));
  float y = clamp(rr / max(w, 0.35), -1.0, 1.0);
  float ay = abs(y);
  float th = asin(clamp(y, -1.0, 1.0));
  vec2 wq = vec2(noise(vec2(s * 0.07 - t * 5.0, th * 1.2 + uSeed)), noise(vec2(s * 0.05 - t * 4.0 + 7.0, th * 0.9)));
  float rings = smoothstep(0.5, 0.9, fbm(vec2(th * 2.6 + s * 0.06 + (wq.x - 0.5) * 2.2, s * 0.09 - t * 9.0 + (wq.y - 0.5) * 1.5))) * (1.0 - 0.5 * ay) * (1.0 - x * 0.65);
  float veins = smoothstep(0.55, 0.9, fbm(vec2(s * 0.04 - t * 3.5, th * 3.4 + uSeed))) * (1.0 - x);
  float coreLine = exp(-ay * ay * 9.0);
  float lit = clamp(0.5 + 0.35 * y * sign(uBend + 0.0001), 0.0, 1.0);
  float heat = 0.3 * (1.0 - ay * ay) + 0.3 * coreLine + 0.16 * lit + 0.2 * rings + 0.1 * veins + 0.4 * x * x + 0.35 * uHit;
  // Punta aguda: brillo chico y cerrado, no bola blanda.
  vec2 tipD = vec2((s - L) * 1.15, rr * 1.4);
  float tip = exp(-length(tipD) * 0.55) * (0.75 + 0.25 * sin(t * 40.0));
  heat += tip * 0.55;
  float tongues = smoothstep(0.62, 0.9, fbm(vec2(s * 0.09 + t * 7.0, rr * 0.12 + uSeed * 2.0))) * smoothstep(0.0, 6.0, -e) * (1.0 - smoothstep(6.0, 14.0, -e)) * (1.0 - x) * 0.55;
  float out_ = max(-e, 0.0);
  float halo = exp(-out_ * 0.28) * (1.0 - smoothstep(8.0, 16.0, out_)) * smoothstep(-${o.atras.toFixed(1)}, -4.0, s) * (1.0 - smoothstep(L + 1.0, L + ${o.adelante.toFixed(1)}, s)) * (0.18 + 0.22 * uHit);
  // Drill (Horn Drill): spiral grooves that turn instead of the ki rings
  if (${taladro ? 1 : 0} == 1) {
    float helice = smoothstep(0.3, 0.7, abs(fract(s * 0.11 + th * 0.48 - t * 7.0) - 0.5) * 2.0);
    heat = heat * (0.7 + 0.45 * helice);
    rings = 0.0;
  }
  float density = soft * (0.82 + 0.18 * rings);
  vec3 col = ramp(clamp(heat, 0.0, 1.0));
  vec3 rgb = col * density + C_LIME * tongues + C_HOT * halo + C_CORE * tip * 0.55 * soft;
  float alpha = clamp(density + tongues * 0.7 + halo + tip * 0.4 * soft, 0.0, 1.0);
  finalColor = vec4(rgb, alpha) * uAlpha * uColor;
}
`,

  // Other looks for the horn (createHornAttack in megahorn.js): colors, and the drill of Horn Drill
  estiloTaladro = {
    colores: { deep: 6969413, body: 12099198, lime: 14733224, hot: 16182484, core: 16777215 },
    taladro: !0,
    nombre: `horn-drill-horn`
  },
  // Horn Attack: Megahorn's horn in Normal colors
  estiloCuernoNormal = {
    colores: { deep: 6969413, body: 12099198, lime: 14733224, hot: 16182484, core: 16777215 },
    taladro: !1,
    nombre: `normal-horn`
  },
  // Pluck: Bug Bite's stinger as a sky blue beak
  estiloPico = {
    colores: { deep: 2054796, body: 5220576, lime: 9427199, hot: 13168895, core: 16055551 },
    taladro: !1,
    nombre: `beak-horn`
  },
  u = class extends r {
    taladro;
    constructor(e = Math.random() * 50, estilo) {
      super(i({
        cx: 0,
        cy: 0,
        axisX: 1,
        axisY: 0,
        unit: 1,
        foreshorten: 1
      }, -1, 1, 1), l(estilo?.colores ?? c, !!estilo?.taladro), estilo?.nombre ?? `megahorn-horn`, `hornUniforms`, {
        uLen: n(1),
        uBase: n(a.base),
        uBend: n(0),
        uHit: n(0),
        uTime: n(0),
        uSeed: n(e),
        uAlpha: n(1)
      }), this.taladro = !!estilo?.taladro
    }
    draw(e) {
      let t = e.alpha > .002 && e.grow > .01 && e.unit > 0;
      if (this.mesh.visible = t, !t) return;
      let n = a.largo * e.grow,
        r = a.base * (.45 + .55 * e.grow),
        s = i(e, -r - o.atras, n + o.adelante, Math.max(r, a.curva * n) + o.ancho);
      this.setQuad(s);
      let c = this.u;
      c.uLen = n, c.uBase = r, c.uBend = e.bend, c.uHit = e.hit, c.uTime = e.time, c.uAlpha = e.alpha
    }
  };
export {
  a as n,
  u as r,
  c as t,
  estiloTaladro,
  estiloCuernoNormal,
  estiloPico
};
