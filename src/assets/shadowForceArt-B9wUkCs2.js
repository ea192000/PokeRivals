import { o as e, u as t } from "./textures-B2S6_JIH.js";
import { r as n, t as r } from "./shaderMesh-IfYWiGQI.js";
import { t as i } from "./discoDePiso-BZcuaAAt.js";

function a(e, t, n, r, i, a) {
  let o = -r,
    s = n,
    c = (c, l) => [e + n * i * c + o * a * l, t + r * i * c + s * a * l];
  return {
    positions: new Float32Array([...c(-1, -1), ...c(1, -1), ...c(1, 1), ...c(-1, 1)]),
    uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1])
  }
}
var o = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uRadio;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uOpen;
uniform float uMark;
uniform vec4 uColor;
${t}
${e}

const vec3 NEGRO = vec3(0.025, 0.012, 0.045);
const vec3 HONDO = vec3(0.16, 0.06, 0.26);
const vec3 PURPURA = vec3(0.38, 0.16, 0.58);
const vec3 LILA = vec3(0.72, 0.58, 0.95);

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

void main() {
  vec2 d = vUV * uHalf / uRadio;
  float r = length(d);
  // el remolino: adentro gira hacia un lado y afuera hacia el otro
  float giro = (1.4 - r) * 3.2 - uTime * (1.6 + 2.0 * uPower);
  vec2 q = rot(giro * sign(0.6 - r)) * d;
  float n = fbm(q * 2.4 + uSeed);
  float brazos = 0.5 + 0.5 * sin(atan(q.y, q.x) * 3.0 + n * 4.0 + r * 6.0);
  float abierto = uOpen * (0.85 + 0.25 * (n - 0.5));
  float dentro = 1.0 - smoothstep(abierto * 0.7, abierto, r);
  float a = dentro * (0.55 + 0.4 * n) * uPower;
  vec3 col = mix(NEGRO, HONDO, brazos * n);
  col = mix(col, PURPURA, smoothstep(0.6, 1.0, brazos * n) * 0.6);
  // el filo del remolino: lila apagado, roto por el ruido
  float filo = exp(-pow((r - abierto) / (0.07 + 0.05 * n), 2.0)) * step(0.01, uOpen) * uPower;
  // la marca del zarpazo: el borde real que respira
  float marca = exp(-pow((r - 1.0) / (0.06 + 0.015 * sin(uTime * 7.0)), 2.0)) * uMark * (0.6 + 0.4 * n);
  float velo = (1.0 - smoothstep(0.0, 1.0, r)) * uMark * 0.28 * (0.6 + 0.4 * n);
  vec3 rgb = col * a;
  float aF = clamp(filo * 0.75 + marca * 0.85, 0.0, 1.0);
  rgb = rgb * (1.0 - aF) + mix(PURPURA, LILA, 0.4 + 0.6 * n) * aF;
  float aT = aF + a * (1.0 - aF);
  rgb = rgb * (1.0 - velo) + HONDO * velo;
  aT = velo + aT * (1.0 - velo);
  float edge = 1.0 - smoothstep(0.86, 0.99, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(rgb, aT) * edge * uColor;
}
`,
  s = class extends i {
    constructor(e = Math.random() * 50) {
      super({
        fragment: o,
        name: `shadow-force-portal`,
        uniforms: {
          uHalf: n(1),
          uRadio: n(1),
          uTime: n(0),
          uSeed: n(e),
          uPower: n(0),
          uOpen: n(0),
          uMark: n(0)
        }
      }, 22, 1.3)
    }
    draw(e, t, n, r) {
      if (!this.colocar(e, t, n, r.power > .002 || r.mark > .002)) return;
      let i = this.u;
      i.uTime = r.time, i.uPower = r.power, i.uOpen = r.open, i.uMark = r.mark
    }
  },
  c = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uOpen;
uniform float uAlpha;
uniform vec4 uColor;
${t}
${e}

const vec3 NEGRO = vec3(0.02, 0.01, 0.04);
const vec3 HONDO = vec3(0.17, 0.06, 0.28);
const vec3 PURPURA = vec3(0.42, 0.18, 0.64);
const vec3 LILA = vec3(0.78, 0.64, 1.0);

void main() {
  // vUV.x a lo largo (−1 abajo .. 1 arriba), vUV.y de costado
  float l = vUV.x;
  float w = vUV.y;
  // el eje torcido en ese
  float eje = 0.22 * sin(l * 2.6 + 0.6) + 0.06 * sin(l * 7.0 + uTime * 2.0);
  float perfil = pow(max(0.0, 1.0 - l * l), 0.7);
  float n = fbm(vec2(l * 3.0 - uTime * 0.8, w * 2.0) + uSeed);
  float ancho = uOpen * perfil * (0.42 + 0.3 * n);
  float d = abs(w - eje);
  float dentro = 1.0 - smoothstep(ancho * 0.6, ancho, d);
  // adentro: humo que gira al revés, vetas púrpura
  float giro = fbm(vec2(l * 2.0 + uTime * 1.4, (w - eje) * 6.0 - uTime * 2.2) + uSeed * 1.7);
  vec3 col = mix(NEGRO, HONDO, giro);
  col = mix(col, PURPURA, smoothstep(0.62, 0.9, giro) * 0.7);
  float a = dentro * 0.95;
  float filo = exp(-pow((d - ancho) / (0.05 + 0.05 * n), 2.0)) * step(0.005, ancho) * (0.6 + 0.4 * n);
  float jiron = smoothstep(0.55, 0.85, noise(vec2(l * 9.0 - uTime * 3.0, d * 8.0 + uSeed))) * exp(-max(d - ancho, 0.0) * 6.0) * uOpen;
  float bruma = exp(-max(d - ancho, 0.0) * 2.4) * perfil * uOpen * 0.35 * (1.0 - smoothstep(0.7, 1.0, abs(w)));
  vec3 rgb = col * a;
  float aF = clamp(filo * 0.9 + jiron * 0.5, 0.0, 1.0);
  rgb = rgb * (1.0 - aF) + mix(PURPURA, LILA, filo) * aF;
  float aT = aF + a * (1.0 - aF);
  rgb = rgb * (1.0 - bruma) + HONDO * bruma;
  aT = bruma + aT * (1.0 - bruma);
  float edge = (1.0 - smoothstep(0.9, 1.0, abs(l))) * (1.0 - smoothstep(0.85, 1.0, abs(w)));
  finalColor = vec4(rgb, aT) * edge * uAlpha * uColor;
}
`,
  l = class extends r {
    constructor(e = Math.random() * 50) {
      super(a(0, 0, 0, -1, 1, 1), c, `shadow-force-rift`, `grietaUniforms`, {
        uTime: n(0),
        uSeed: n(e),
        uOpen: n(0),
        uAlpha: n(1)
      })
    }
    draw(e, t, n, r, i, o) {
      let s = o.alpha > .005 && o.open > .002;
      if (this.mesh.visible = s, !s) return;
      let c = Math.sin(i),
        l = -Math.cos(i);
      this.setQuad(a(e + c * n * .5, t + l * n * .5, c, l, n * .5, r * .5));
      let u = this.u;
      u.uTime = o.time, u.uOpen = o.open, u.uAlpha = o.alpha
    }
  },
  u = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uK;
uniform float uAlpha;
uniform vec4 uColor;
${t}
${e}

const vec3 NEGRO = vec3(0.03, 0.015, 0.05);
const vec3 PURPURA = vec3(0.40, 0.16, 0.62);
const vec3 LILA = vec3(0.82, 0.70, 1.0);

void main() {
  float x = vUV.x;
  float y = vUV.y;
  float n = fbm(vec2(x * 2.5 - uTime * 2.0, y * 2.0) + uSeed);
  float total = 0.0;
  float filo = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i) - 1.0;
    // cada garra es una medialuna: la curva del arco, separada de costado y un poco atrasada
    float curva = 0.38 * (1.0 - x * x) + fi * 0.42;
    float dy = y - curva;
    float k = uK - abs(fi) * 0.08;
    float punta = -1.0 + 2.2 * k;
    float largo = smoothstep(punta - 1.4, punta - 0.2, x) * (1.0 - smoothstep(punta - 0.05, punta + 0.05, x));
    float grosor = 0.11 * (1.0 - x * x * 0.6) * (0.85 + 0.3 * n);
    float g = exp(-pow(dy / grosor, 2.0)) * largo;
    total = max(total, g);
    filo = max(filo, exp(-pow((abs(dy) - grosor * 0.85) / 0.03, 2.0)) * largo);
  }
  float humo = smoothstep(0.3, 0.8, n) * total * (1.0 - smoothstep(0.0, 1.0, uK - 0.6));
  vec3 rgb = mix(NEGRO, PURPURA, humo) * total;
  float a = total;
  float aF = clamp(filo * 0.9, 0.0, 1.0);
  rgb = rgb * (1.0 - aF) + LILA * aF;
  a = aF + a * (1.0 - aF);
  float edge = (1.0 - smoothstep(0.9, 1.0, abs(x))) * (1.0 - smoothstep(0.88, 1.0, abs(y)));
  finalColor = vec4(rgb, a) * edge * uAlpha * uColor;
}
`,
  d = class extends r {
    constructor(e = Math.random() * 50) {
      super(a(0, 0, 1, 0, 1, 1), u, `shadow-force-claws`, `tajoUniforms`, {
        uTime: n(0),
        uSeed: n(e),
        uK: n(0),
        uAlpha: n(1)
      })
    }
    draw(e, t, n, r, i, o, s) {
      let c = s.alpha > .005;
      if (this.mesh.visible = c, !c) return;
      this.setQuad(a(e, t, n, r, i * .5, o * .5));
      let l = this.u;
      l.uTime = s.time, l.uK = s.k, l.uAlpha = s.alpha
    }
  };
export {
  a as i, s as n, d as r, l as t
};