import { a as e, w as t } from "/js/engine/canvas-pool.js";

import { a as n, d as r, g as i, _ as a, u as o } from "/js/game/textures.js";
import { r as s } from "/js/effects/headbutt-shapes.js";
var c = 1.3,
  l = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uFall;    // 0..1: cuánto falta para que caiga (1 = ya cae)
uniform float uBurst;   // 0..1: el aplastón (el borde estalla y se apaga)
uniform float uAlpha;
uniform vec4 uColor;

const vec3 SHADE = vec3(0.36, 0.28, 0.20);
const vec3 DUST = vec3(0.92, 0.84, 0.70);
const vec3 HOT = vec3(1.00, 0.97, 0.86);
const vec3 GOLD = vec3(1.00, 0.83, 0.45);

${o}

${n}

void main() {
  vec2 p = vUV;
  float rho = length(p);
  float th = atan(p.y, p.x);
  float t = uTime;
  float n = fbm(vec2(cos(th), sin(th)) * 2.0 + vec2(uSeed, rho * 2.5 - t * 1.5));
  // la sombra: más oscura al centro y a medida que cae
  float shade = (1.0 - smoothstep(0.0, 1.0, rho + (n - 0.5) * 0.15)) * mix(0.15, 0.5, uFall) * (1.0 - uBurst);
  // el borde: banda de polvo en el radio, más apretada y clara cuanto más cerca está de caer
  float w = mix(0.2, 0.09, uFall) + 0.18 * uBurst;
  float r = 1.0 + 0.12 * uBurst;
  float d = rho - r + (n - 0.5) * 0.1;
  float band = exp(-d * d / (w * w)) * smoothstep(0.25, 0.7, n + 0.25);
  float rim = band * mix(0.35, 0.85, uFall) * (1.0 - uBurst) + band * 1.2 * uBurst * (1.0 - uBurst) * 4.0;
  float edge = 1.0 - smoothstep(1.1, MARK_UV_F, rho);
  float aShade = shade * edge;
  float aRim = clamp(rim, 0.0, 1.0) * edge;
  vec3 rimCol = mix(DUST, HOT, uFall * 0.6 + uBurst);
  rimCol = mix(rimCol, GOLD, 0.25 * uBurst);
  // sombra multiplicativa en premultiplicado: color oscuro con su alfa; el borde, encima
  vec3 rgb = SHADE * aShade * (1.0 - aRim) + rimCol * aRim;
  float a = clamp(aShade + aRim - aShade * aRim, 0.0, 1.0);
  finalColor = vec4(rgb, a) * uAlpha * uColor;
}
`.replace(`MARK_UV_F`, c.toFixed(2)),
  u = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let o = s(0, 0, 1, 0, 1, 1, c);
      this.geometry = new a({
        positions: o.positions,
        uvs: o.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: l,
          name: `body-slam-mark`
        },
        resources: {
          u: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uFall: {
              value: 0,
              type: `f32`
            },
            uBurst: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.u.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > 0 && e.rx > .5 && e.ry > .2;
      if (this.mesh.visible = t, !t) return;
      let n = s(e.cx, e.cy, 1, 0, e.rx * c, e.ry * c, c);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs, this.u.uTime = e.time, this.u.uFall = Math.max(0, Math.min(1, e.fall)), this.u.uBurst = Math.max(0, Math.min(1, e.burst)), this.u.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  u as t
};