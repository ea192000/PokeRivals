import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  d as r,
  g as i,
  r as a,
  u as o
} from "/js/game/textures.js";
import {
  r as s
} from "/js/effects/flame-stream.js";
var c = .22;

function l(e) {
  return .35 + .65 * (1 - (1 - Math.min(1, Math.max(0, e) / c)) ** 3)
}
var u = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uP;      // progreso 0..1
uniform float uSize;   // tamaño relativo (burstSize)
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 SOOT = vec3(0.14, 0.09, 0.07);
const vec3 RING = vec3(1.00, 0.80, 0.45);

${o}
${s}

${a}

void main() {
  vec2 p = vUV;
  float k = uP;
  // el fuego rueda hacia arriba: el ruido se muestrea corrido hacia abajo con el tiempo
  vec2 q = p * 2.4 + vec2(uSeed, uSeed * 1.3) + vec2(0.0, k * 2.2);
  float n = fbm(q);
  float n2 = noise(q * 3.1 - vec2(0.0, k * 4.0));
  vec2 c = p + vec2(0.0, k * 0.25); // la bola sube apenas al enfriarse
  float r = length(c * vec2(1.0, 1.08));
  // se rompe en lenguas: el ruido manda cada vez más sobre la forma redonda
  float breakup = smoothstep(0.25, 1.0, k);
  float field = (uSize - r) / max(uSize, 1e-3) + (n - 0.5) * (0.5 + 1.1 * breakup) - breakup * 0.75;
  // el borde de la forma llega a "nada" antes del borde del quad
  field = min(field, (0.98 - length(p)) * 4.0);
  float body = cut(0.0, field);
  float heat = field * 1.7 * (1.0 - 0.75 * k) + 0.3 * (1.0 - k) + (n2 - 0.5) * 0.4;
  vec3 col = fireRamp(heat);
  float soot = smoothstep(0.35, 0.85, k) * (1.0 - smoothstep(0.05, 0.4, heat));
  col = mix(col, SOOT, soot);
  float a = body * uAlpha;
  // anillo de luz en el borde mientras se infla (aditivo)
  float ring = exp(-pow((r - uSize * 1.08) / 0.05, 2.0)) * (1.0 - smoothstep(0.0, 0.3, k)) * uAlpha;
  finalColor = vec4(col * a + RING * ring * 0.8, a * mix(0.5, 0.9, soot)) * uColor;
}
`,
  d = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(a = Math.random() * 50) {
      this.geometry = new n({
        positions: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: u,
          name: `fire-burst`
        },
        resources: {
          burstUniforms: {
            uP: {
              value: 0,
              type: `f32`
            },
            uSize: {
              value: .35,
              type: `f32`
            },
            uSeed: {
              value: a,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.burstUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t, n, r, i = 1) {
      let a = r < 1 && n > 0 && i > 0;
      if (this.mesh.visible = a, !a) return;
      this.mesh.position.set(e, t), this.mesh.scale.set(n);
      let o = this.uniforms;
      o.uP = r, o.uSize = l(r), o.uAlpha = i
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  d as t
};
