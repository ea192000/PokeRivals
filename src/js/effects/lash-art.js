import {
  n as c,
  u
} from "/js/game/textures.js";
import {
  t as v
} from "/js/effects/oriented-piece.js";
// Feint Attack's lash (an upward scratch of smoke), shared with Slam in white
var FINTA = `const vec3 INK = vec3(0.03, 0.03, 0.04);
const vec3 SMOKE = vec3(0.12, 0.12, 0.14);
const vec3 COLD = vec3(0.52, 0.56, 0.62);
const vec3 BONE = vec3(0.86, 0.87, 0.88);`,
  NORMAL = `const vec3 INK = vec3(0.86, 0.86, 0.82);
const vec3 SMOKE = vec3(0.96, 0.96, 0.93);
const vec3 COLD = vec3(1.0, 1.0, 1.0);
const vec3 BONE = vec3(1.0, 1.0, 1.0);`,
  shader = colores => `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uSweep;
uniform float uUp;
uniform float uHit;

${colores}
${u}
${c}

void main() {
  vec2 q = vec2(vUV.x, vUV.y * uUp);
  float rho = length(q);
  float th = atan(q.y, q.x);
  // the head starts behind (pi) and makes a full turn the same way: under, the front, over the top and back
  float thL = mix(3.14159, 9.42478, uSweep);
  float dd = mod(thL - th, 6.28318);
  if (dd > 6.04) dd -= 6.28318;
  float u = dd / 2.4;
  if (u < -0.1 || u > 1.2 || dd > thL - 3.14159 + 0.24) { finalColor = vec4(0.0); return; }
  float flow = fbm(vec2((thL - dd) * 2.6 + uTime * 5.0, rho * 4.0 + uSeed));
  float grain = fbm(q * 5.0 + vec2(-uTime * 2.0, uSeed));
  // grueso atrás de la cabeza del azote y afinado en la cola; el borde se deshace en humo
  float w = mix(0.26, 0.05, smoothstep(0.0, 1.0, u)) * (0.75 + 0.5 * flow);
  float r0 = 1.0 + (flow - 0.5) * 0.12;
  float d = abs(rho - r0);
  float dens = smoothstep(w, w * 0.25, d) * smoothstep(-0.1, 0.06, u) * smoothstep(1.2, 0.55, u);
  dens *= smoothstep(0.25, 0.6, grain + 0.35);
  // el filo: un hilo de gris frío del lado de afuera, más vivo en la cabeza; hueso solo en la punta
  float rim = exp(-pow((rho - r0 - w * 0.55) / 0.03, 2.0)) * smoothstep(0.7, 0.0, u) * dens;
  float head = exp(-u * u * 60.0) * smoothstep(w, 0.0, d);
  vec3 col = mix(INK, SMOKE, grain * 0.8);
  col = mix(col, COLD, clamp(rim * 1.4, 0.0, 1.0));
  col = mix(col, BONE, clamp(head * 0.45 + uHit * rim * 0.4, 0.0, 1.0));
  float a = clamp(dens * 0.9, 0.0, 1.0);
  float border = 1.0 - smoothstep(1.3, 1.45, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(col * a, a) * border * uAlpha;
}
`,
  Azote = class extends v {
    constructor(normal = !1) {
      super(shader(normal ? NORMAL : FINTA), normal ? `slam-lash` : `feint-attack-lash`, {
        uSweep: 0,
        uUp: 1,
        uHit: 0
      })
    }
  };
export {
  Azote
};
