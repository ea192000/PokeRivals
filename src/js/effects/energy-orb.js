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
var s = 2.6,
  c = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uTrail;
uniform float uBurst;
uniform float uStretch;
uniform float uVeins;
uniform vec2 uBack;
uniform vec3 uCore;
uniform vec3 uBody;
uniform vec3 uHalo;
uniform vec4 uColor;
${o}
${a}

void main() {
  vec2 p = vUV;
  float along = dot(p, uBack);
  float side = dot(p, vec2(-uBack.y, uBack.x));
  // cuerpo: comprimido sobre el eje del vuelo cuando es esquirla
  vec2 q = vec2(along / (1.0 + uStretch * step(0.0, along) * 1.4 + uStretch * 0.3), side);
  float r = length(q);
  float grow = mix(0.3, 1.0, uPower) * (1.0 + uBurst * 1.5);
  float rr = r / grow;
  float ang = atan(q.y, q.x);
  float n = fbm(q * 2.2 + vec2(uSeed, -uTime * 1.6));
  // energía que gira adentro: vetas en espiral (las hojas de Energibola, los filos de Psicocarga)
  float swirl = fbm(vec2(ang * 2.0 + uTime * 3.2 + rr * 2.5, rr * 3.0 - uTime * 2.2) + uSeed);
  float veins = smoothstep(0.55, 0.8, swirl) * uVeins;
  float body = 1.0 - smoothstep(0.62, 1.04, rr + (n - 0.5) * 0.3);
  // estallido: el centro se vacía en un aro que se deshace
  float hollow = uBurst * (1.0 - smoothstep(0.0, 0.92, rr));
  body = clamp(body - hollow * 1.2, 0.0, 1.0);
  float core = (1.0 - smoothstep(0.0, 0.55, rr)) * (1.0 - uBurst) * (0.85 + 0.15 * sin(uTime * 11.0));
  float halo = exp(-max(rr - 0.75, 0.0) * 2.4) * (1.0 - smoothstep(${(s*.68).toFixed(2)}, ${(s*.95).toFixed(2)}, length(p)));
  float trail = smoothstep(0.0, 0.45, along) * (1.0 - smoothstep(0.3, 2.4, along)) * (1.0 - smoothstep(0.18, 0.7 - along * 0.16, abs(side))) * uTrail;
  trail *= 0.6 + 0.4 * fbm(vec2(along * 2.5 - uTime * 6.0, side * 4.0) + uSeed);
  vec3 col = mix(uBody, uCore, clamp(core + veins * 0.7, 0.0, 1.0));
  float aBody = body * 0.95;
  float aGlow = clamp(halo * 0.55 + trail * 0.65, 0.0, 1.0) * (1.0 - aBody);
  float fade = 1.0 - uBurst * uBurst;
  vec3 rgb = col * aBody + mix(uHalo, uCore, trail * 0.35) * aGlow;
  float a = (aBody + aGlow * 0.6) * uPower * fade;
  finalColor = vec4(rgb * uPower * fade, a) * uColor;
}
`;

function l(e) {
  return new Float32Array([(e >> 16 & 255) / 255, (e >> 8 & 255) / 255, (e & 255) / 255])
}
var u = class {
  mesh;
  geometry = new n({
    positions: new Float32Array([-2.6, -2.6, s, -2.6, s, s, -2.6, s]),
    uvs: new Float32Array([-2.6, -2.6, s, -2.6, s, s, -2.6, s]),
    indices: new Uint32Array([0, 1, 2, 0, 2, 3])
  });
  shader;
  u;
  constructor(n, a = Math.random() * 50) {
    let o = e => ({
      value: e,
      type: `f32`
    });
    this.shader = e.from({
      gl: {
        vertex: r,
        fragment: c,
        name: `energy-orb`
      },
      resources: {
        orbUniforms: {
          uTime: o(0),
          uSeed: o(a),
          uPower: o(0),
          uTrail: o(0),
          uBurst: o(0),
          uStretch: o(0),
          uVeins: o(n.veins),
          uBack: {
            value: new Float32Array([-1, 0]),
            type: `vec2<f32>`
          },
          uCore: {
            value: l(n.core),
            type: `vec3<f32>`
          },
          uBody: {
            value: l(n.body),
            type: `vec3<f32>`
          },
          uHalo: {
            value: l(n.halo),
            type: `vec3<f32>`
          }
        }
      }
    }), this.u = this.shader.resources.orbUniforms.uniforms, this.mesh = new i({
      geometry: this.geometry,
      shader: this.shader,
      texture: t.WHITE
    }), this.mesh.visible = !1
  }
  draw(e) {
    let t = e.power > .002 && e.radius > 0 && e.burst < 1;
    if (this.mesh.visible = t, !t) return;
    this.mesh.position.set(e.x, e.y), this.mesh.scale.set(e.radius, e.radius * e.squash);
    let n = this.u;
    n.uTime = e.time, n.uPower = e.power, n.uTrail = e.trail, n.uBurst = e.burst, n.uStretch = e.stretch;
    let r = e.backY / Math.max(.05, e.squash),
      i = Math.hypot(e.backX, r) || 1;
    n.uBack = new Float32Array([e.backX / i, r / i])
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
