import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  d as r,
  g as i,
  n as a,
  u as o
} from "/js/game/textures.js";
var s = {
    start: .3,
    end: 1.15
  },
  c = 1.5;

function l(e, t, n) {
  if (e <= t) return s.start;
  let r = n <= 0 ? 1 : Math.min(1, (e - t) / n);
  return s.start + (s.end - s.start) * r ** +c
}
var u = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uCut;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 VOID  = vec3(0.04, 0.01, 0.07);
const vec3 SHARD = vec3(0.13, 0.03, 0.22);
const vec3 EMBER = vec3(0.70, 0.24, 1.00);
const float RIM = 0.03;

${o}

${a}

void main() {
  vec2 p = vUV;
  float r = length(p * vec2(1.0, 1.15));
  // las manchas se abren hacia afuera (el ruido se muestrea cada vez más chico) y suben apenas
  vec2 q = p / (1.0 + 0.6 * uTime) + vec2(uSeed, uSeed * 1.7);
  q.y += uTime * 0.35;
  // el ruido manda sobre la forma redonda: así se parte en islas en vez de achicarse entera;
  // el factor radial llega a cero antes del borde del quad (nunca se ve el cuadrado)
  float field = (fbm(q * 5.6) * 1.0 + 0.22) * (1.0 - smoothstep(0.25, 0.98, r));
  float body = cut(uCut, field);
  float rim = body - cut(uCut + RIM, field);
  float deep = cut(uCut + 0.24, field);
  vec3 col = mix(SHARD, VOID, deep);
  col = mix(col, EMBER, rim);
  float a = body * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  d = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(a = Math.random() * 100) {
      this.geometry = new n({
        positions: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: u,
          name: `blotch-cloud`
        },
        resources: {
          blotchUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uCut: {
              value: s.start,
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
      }), this.uniforms = this.shader.resources.blotchUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t, n, r = 1) {
      let i = e > 0 && n < s.end && r > 0;
      if (this.mesh.visible = i, !i) return;
      this.mesh.scale.set(e);
      let a = this.uniforms;
      a.uTime = t, a.uCut = n, a.uAlpha = r
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  d as n, l as r, s as t
};
