import {
  n as e,
  u as t
} from "/js/game/textures.js";
import {
  r as n
} from "/js/effects/ice-beam-shader.js";
var r = `#version 300 es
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
${t}
${e}
`,
  i = `${r}
const vec3 HONDO = vec3(0.12, 0.42, 0.95);
const vec3 PALIDO = vec3(0.72, 0.92, 1.00);
const vec3 BLANCO = vec3(1.0);

void main() {
  float a = vUV.x / uR;
  float v = vUV.y;
  float r = abs(v);
  float head = uHead / uR;
  float tail = uTail / uR;
  float t = uTime;
  float fade = clamp(uFade, 0.0, 1.0);
  float thin = 1.0 - 0.75 * fade;
  float over = max(0.0, a - head) + max(0.0, tail - a);
  float rr = length(vec2(r, over));

  // el chorro: un tubo blando con corrientes que corren hacia adelante
  float tubo = exp(-pow(rr / (0.8 * thin), 2.0) * 2.2);
  float corriente = fbm(vec2(a * 0.7 - t * 9.0, v * 2.4 + uSeed));
  vec3 col = mix(HONDO, PALIDO, clamp(tubo * 0.85 + (corriente - 0.5) * 0.6, 0.0, 1.0));
  float alfaTubo = tubo * (0.45 + 0.3 * corriente);

  // burbujas en una grilla que corre con el chorro (dos burbujas de cada tres celdas)
  vec2 g = vec2((a - t * 11.0) / 1.25, v * 1.5);
  vec2 ci = floor(g);
  float borde = 0.0;
  float brillo = 0.0;
  float relleno = 0.0;
  float enTramo = 1.0 - smoothstep(0.0, 0.6, over);
  for (int dx = -1; dx <= 1; dx++) {
    for (int dy = -1; dy <= 1; dy++) {
      vec2 c = ci + vec2(float(dx), float(dy));
      vec2 h = hash2(c + uSeed);
      vec2 centro = c + 0.2 + 0.6 * h;
      float cv = centro.y / 1.5;
      float existe = step(0.33, hash(c * 1.37 + uSeed)) * step(abs(cv), 1.15) * step(fade * 1.1, hash(c + 3.1));
      float rad = (0.22 + 0.22 * hash(c + 7.3)) * (1.0 + 0.08 * sin(t * 14.0 + h.x * 6.28));
      vec2 d = (g - centro) * vec2(1.25, 1.0 / 1.5);
      float q = length(d) / rad;
      float dentro = (1.0 - smoothstep(0.92, 1.04, q)) * existe;
      borde += dentro * smoothstep(0.45, 1.0, q);
      relleno += dentro;
      vec2 luz = d / rad - vec2(-0.38, -0.38 * uUp);
      brillo += dentro * exp(-dot(luz, luz) * 22.0);
    }
  }
  borde = min(borde, 1.0) * enTramo;
  brillo = min(brillo, 1.0) * enTramo;
  relleno = min(relleno, 1.0) * enTramo;

  vec3 rgb = col * alfaTubo + PALIDO * borde * 0.9 + BLANCO * brillo;
  float alfa = alfaTubo * 0.8 + borde * 0.45 + brillo * 0.6 + relleno * 0.06;
  // halo húmedo que se apaga antes del borde de la tira
  float halo = exp(-max(rr - 0.9, 0.0) * 2.4) * (1.0 - smoothstep(1.0 + uExt * 0.45, 1.0 + uExt * 0.9, rr)) * 0.22 * thin;
  finalColor = vec4((rgb + HONDO * halo) * uAlpha, alfa * uAlpha) * uColor;
}
`,
  a = `${r}
const vec3 VERDE = vec3(0.15, 0.95, 0.45);
const vec3 AMARILLO = vec3(1.00, 0.88, 0.18);
const vec3 MAGENTA = vec3(1.00, 0.25, 0.75);
const vec3 AZUL = vec3(0.22, 0.50, 1.00);
const vec3 BLANCO = vec3(1.0);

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
  float tiembla = 0.7 + 0.3 * fbm(vec2(a * 0.45 - t * 6.0, v * 1.8 + uSeed));

  // la trenza: cuatro cintas desfasadas un cuarto de vuelta, cerradas en la boca y abiertas a lo largo
  float abre = smoothstep(0.0, 3.0, a);
  float amp = 0.62 * abre * thin;
  vec3 tonos[4] = vec3[4](VERDE, AMARILLO, MAGENTA, AZUL);
  vec3 rgb = vec3(0.0);
  float cintas = 0.0;
  for (int i = 0; i < 4; i++) {
    float ph = a * 0.5 - t * 9.0 + float(i) * 1.5708 + uSeed;
    float prof = 0.55 + 0.45 * cos(ph);
    float ancho = (0.17 + 0.07 * prof) * thin;
    float cinta = exp(-pow((v - sin(ph) * amp) / ancho, 2.0)) * tapa;
    rgb += tonos[i] * cinta * prof * tiembla;
    cintas = max(cintas, cinta * prof);
  }
  // el núcleo blanco: grueso donde nace en la boca, fino a lo largo
  float grosor = mix(0.6, 0.18, abre) * thin;
  float nucleo = exp(-pow(rr / grosor, 2.0) * 2.0);
  rgb += BLANCO * nucleo * 0.9;
  // destellos finos que corren por las cintas
  float sp = hash(floor(vec2(a * 2.2 - t * 16.0, v * 3.0) + uSeed));
  rgb += BLANCO * step(0.965, sp) * cintas * (1.0 - fade);
  vec3 tonoHalo = mix(mix(VERDE, AZUL, 0.5 + 0.5 * sin(a * 0.2 - t * 3.0)), MAGENTA, 0.5 + 0.5 * sin(a * 0.13 + t * 2.0 + uSeed));
  float halo = exp(-max(rr - 0.6, 0.0) * 2.0) * (1.0 - smoothstep(1.0 + uExt * 0.45, 1.0 + uExt * 0.9, rr)) * 0.25 * thin;
  rgb += tonoHalo * halo;
  float cubre = max(nucleo * 0.55, cintas * tiembla * 0.7);
  finalColor = vec4(rgb * uAlpha, cubre * uAlpha) * uColor;
}
`,
  o = `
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
  float halo = exp(-max(rr - 0.5, 0.0) * 2.0) * (1.0 - smoothstep(1.0 + uExt * 0.45, 1.0 + uExt * 0.9, rr)) * 0.22 * thin;
`,
  s = `${r}
void main() {
  ${o}
  float nucleo = exp(-pow(rr / (0.28 * thin), 2.0) * 2.0);
  float cuerpo = exp(-pow(rr / (0.85 * thin), 2.0) * 1.6) * tapa;
  vec2 g = vec2(a * 0.9 - t * 4.0 + v * 0.7, v * 2.2 - a * 0.3);
  vec2 c = floor(g);
  float h = hash(c + uSeed);
  vec3 tono = 0.55 + 0.45 * cos(6.2831 * (h + vec3(0.0, 0.33, 0.67)));
  vec2 f = fract(g) - 0.5;
  float filo = smoothstep(0.4, 0.5, max(abs(f.x), abs(f.y)));
  float destella = step(0.9, hash(c * 1.7 + floor(t * 12.0)));
  vec3 rgb = tono * cuerpo * 0.8 + vec3(1.0) * (nucleo * 0.9 + (filo * 0.45 + destella * 0.6) * cuerpo * (1.0 - fade));
  rgb += vec3(0.85, 0.9, 1.0) * halo;
  float cubre = max(nucleo * 0.5, cuerpo * 0.5);
  finalColor = vec4(rgb * uAlpha, cubre * uAlpha) * uColor;
}
`,
  c = `${r}
const vec3 AMARILLO = vec3(1.0, 0.84, 0.18);
const vec3 PALIDO = vec3(1.0, 0.98, 0.8);

void main() {
  ${o}
  float nucleo = exp(-pow(rr / (0.22 * thin), 2.0) * 2.0);
  float cuerpo = exp(-pow(rr / (0.7 * thin), 2.0) * 2.0) * tapa;
  float salta = floor(t * 14.0);
  float b1 = (noise(vec2(a * 0.8 - t * 30.0, uSeed + salta)) - 0.5) * 1.6;
  float b2 = (noise(vec2(a * 1.3 + t * 24.0, uSeed + 7.0 + salta)) - 0.5) * 1.5;
  float rayo1 = exp(-pow((v - b1) * 9.0 / thin, 2.0)) * tapa;
  float rayo2 = exp(-pow((v - b2) * 11.0 / thin, 2.0)) * tapa * step(0.4, hash(vec2(salta, uSeed)));
  vec3 rgb = AMARILLO * cuerpo * 0.6 + PALIDO * (nucleo + (rayo1 + rayo2) * 0.9) + AMARILLO * halo;
  float cubre = max(nucleo * 0.5, min(1.0, cuerpo * 0.3 + (rayo1 + rayo2) * 0.5));
  finalColor = vec4(rgb * uAlpha, cubre * uAlpha) * uColor;
}
`,
  l = class extends n {
    constructor(e = Math.random() * 50) {
      super(i, `bubble-beam`, e)
    }
  },
  u = class extends n {
    constructor(e = Math.random() * 50) {
      super(a, `aurora-beam`, e)
    }
  },
  d = class extends n {
    constructor(e = Math.random() * 50) {
      super(s, `power-gem`, e)
    }
  },
  f = class extends n {
    constructor(e = Math.random() * 50) {
      super(c, `charge-beam`, e)
    }
  };
export {
  f as i, l as n, d as r, u as t
};
