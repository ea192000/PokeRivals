import { o as e, u as t } from "./textures-B2S6_JIH.js";
import { i as n, n as r, r as i } from "./shaderMesh-IfYWiGQI.js";
import { t as a } from "./stripIndices-DGnaN6Nm.js";
var o = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uAspect;
uniform float uFade;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 INDIGO = vec3(0.17, 0.06, 0.45);
const vec3 VIOLET = vec3(0.56, 0.32, 1.00);
const vec3 LAV    = vec3(0.80, 0.72, 1.00);
const vec3 HOT    = vec3(0.96, 0.93, 1.00);
const vec3 TEAL   = vec3(0.24, 0.98, 0.86);
const vec3 MAGENTA = vec3(1.00, 0.30, 0.80);

${t}
${e}

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float r = abs(v);
  float t = uTime;
  // ancho del tajo a lo largo: fino al nacer, grueso en el medio, aguja en la punta
  float perfil = pow(clamp(sin(3.14159 * clamp(u, 0.0, 1.0)), 0.0, 1.0), 0.55) * (1.0 - 0.75 * uFade);
  float n = fbm(vec2(u * uAspect * 0.6 - t * 6.0, v * 1.7 + uSeed));
  // definido (ajuste 2026-11-06): el borde casi no tiembla y corta neto; el hilo del núcleo, más marcado
  float borde = perfil * (0.94 + (n - 0.5) * 0.22);
  float d = r / max(borde, 1e-3);
  float cuerpo = 1.0 - smoothstep(0.86, 1.0, d);
  float nucleo = exp(-pow(d / 0.24, 2.0)) * perfil;
  // venas: dos hilos que corren por el tajo y cambian de turquesa a magenta
  float vena = fbm(vec2(u * uAspect * 1.4 - t * 10.0, v * 3.2 - uSeed * 0.7));
  float venas = smoothstep(0.62, 0.74, vena) * cuerpo * (1.0 - nucleo);
  vec3 venaCol = mix(TEAL, MAGENTA, smoothstep(0.3, 0.7, fbm(vec2(u * 2.0 + t * 1.5, uSeed))));
  vec3 col = mix(INDIGO, VIOLET, smoothstep(1.0, 0.35, d));
  col = mix(col, LAV, smoothstep(0.55, 0.15, d) * 0.8);
  col = mix(col, venaCol, venas * 0.85);
  col = mix(col, HOT, nucleo * (1.0 - uFade));
  col = mix(col, INDIGO, uFade * 0.6);
  float a = cuerpo * (0.86 + 0.14 * nucleo) * uAlpha;
  float halo = exp(-max(d - 0.9, 0.0) * 1.4) * (1.0 - smoothstep(1.0, 2.6, d)) * 0.48 * perfil * uAlpha * (1.0 - uFade);
  finalColor = vec4(col * a + VIOLET * halo, a * 0.9) * uColor;
}
`,
  s = 1.6,
  c = class extends r {
    constructor(e = Math.random() * 50) {
      super(n({
        positions: new Float32Array(48),
        uvs: new Float32Array(48),
        indices: a(11)
      }), {
        fragment: o,
        name: `garra-dragon-tajo`,
        grupo: `tajoUniforms`,
        uniforms: {
          uTime: i(0),
          uAspect: i(6),
          uFade: i(0),
          uSeed: i(e),
          uAlpha: i(1)
        }
      })
    }
    draw(e, t, n, r, i) {
      let a = i > .003 && e.positions.length === 48;
      if (this.mesh.visible = a, !a) return;
      this.geometry.positions = e.positions, this.geometry.uvs = e.uvs;
      let o = this.u;
      o.uTime = n, o.uAspect = Math.max(1, t), o.uFade = r, o.uAlpha = i
    }
  };
export {
  c as n, s as t
};