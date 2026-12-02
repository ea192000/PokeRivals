import { o as e, u as t } from "/js/game/textures.js";
import { i as n, n as r, r as i } from "/js/game/shader-mesh.js";
import { t as a } from "/js/engine/strip-indices.js";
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

// Void / umbra — darker than Dragon Claw's lilac-magenta.
const vec3 VOIDC  = vec3(0.03, 0.02, 0.06);
const vec3 INK    = vec3(0.08, 0.04, 0.14);
const vec3 PLUM   = vec3(0.22, 0.08, 0.32);
const vec3 EDGE   = vec3(0.38, 0.16, 0.48);
const vec3 CORE   = vec3(0.55, 0.28, 0.62);
const vec3 GHOST  = vec3(0.70, 0.45, 0.78);

${t}
${e}

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float r = abs(v);
  float t = uTime;
  float perfil = pow(clamp(sin(3.14159 * clamp(u, 0.0, 1.0)), 0.0, 1.0), 0.55) * (1.0 - 0.75 * uFade);
  float n = fbm(vec2(u * uAspect * 0.6 - t * 6.0, v * 1.7 + uSeed));
  float borde = perfil * (0.94 + (n - 0.5) * 0.22);
  float d = r / max(borde, 1e-3);
  float cuerpo = 1.0 - smoothstep(0.86, 1.0, d);
  float nucleo = exp(-pow(d / 0.24, 2.0)) * perfil;
  float vena = fbm(vec2(u * uAspect * 1.4 - t * 10.0, v * 3.2 - uSeed * 0.7));
  float venas = smoothstep(0.62, 0.74, vena) * cuerpo * (1.0 - nucleo);
  vec3 venaCol = mix(PLUM, EDGE, smoothstep(0.3, 0.7, fbm(vec2(u * 2.0 + t * 1.5, uSeed))));
  vec3 col = mix(VOIDC, INK, smoothstep(1.0, 0.35, d));
  col = mix(col, PLUM, smoothstep(0.7, 0.25, d) * 0.85);
  col = mix(col, venaCol, venas * 0.75);
  col = mix(col, CORE, nucleo * 0.7 * (1.0 - uFade));
  col = mix(col, GHOST, nucleo * 0.25 * (1.0 - uFade));
  col = mix(col, VOIDC, uFade * 0.7);
  float a = cuerpo * (0.9 + 0.1 * nucleo) * uAlpha;
  float halo = exp(-max(d - 0.9, 0.0) * 1.5) * (1.0 - smoothstep(1.0, 2.6, d)) * 0.35 * perfil * uAlpha * (1.0 - uFade);
  finalColor = vec4(col * a + PLUM * halo, a * 0.92) * uColor;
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
        name: `garra-umbria-tajo`,
        grupo: `tajoUniformsShadow`,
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
