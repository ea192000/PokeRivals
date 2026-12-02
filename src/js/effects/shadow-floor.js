import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  d as r,
  g as i,
  o as a,
  u as o
} from "/js/game/textures.js";
import {
  n as s
} from "/js/game/water-puddle.js";
var c = 34;

function l(e, t, n, r) {
  let i = n / 2;
  return {
    center: {
      x: e.x + t.x * i,
      z: e.z + t.z * i
    },
    half: i + r
  }
}
var u = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uTime;
uniform float uSeed;
uniform vec2 uOrigin;
uniform vec2 uDir;
uniform vec3 uPool;    // radio, cantidad
uniform vec3 uTend;    // largo, ancho, cantidad
uniform vec4 uSplash;  // x, z, radio, cantidad
uniform vec4 uColor;

${o}

${a}

void main() {
  vec2 w = vUV * uHalf;
  float t = uTime;

  // charco: borde con lenguas que giran despacio
  vec2 rp = w - uOrigin;
  float r = length(rp);
  float ang = atan(rp.y, rp.x);
  float pr = uPool.x * (0.82 + 0.38 * fbm(vec2(ang * 2.4 + t * 0.9 + uSeed, t * 0.6)));
  float pool = (1.0 - smoothstep(pr * 0.72, pr, r)) * uPool.y;
  float swirl = fbm(vec2(ang * 3.0 - t * 2.0, r * 0.12 + uSeed));

  // tentáculos: cinco, en abanico angosto, ondulando hacia el blanco y afinándose en la punta
  vec2 perp = vec2(-uDir.y, uDir.x);
  float a = dot(rp, uDir);
  float b = dot(rp, perp);
  float L = max(uTend.x, 1e-3);
  float s = clamp(a / L, 0.0, 1.0);
  float tend = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float off = (fi - 2.0) * 0.12 * a + sin(a * 0.11 + fi * 1.9 + t * 9.0 + uSeed) * 3.2 * s;
    float wdt = uTend.y * mix(1.0, 0.12, s) * (0.75 + 0.25 * fract(fi * 0.37 + 0.2));
    float m = 1.0 - smoothstep(wdt * 0.35, wdt, abs(b - off));
    m *= step(0.0, a) * (1.0 - smoothstep(L - 4.0, L, a));
    m *= smoothstep(0.2, 0.45, noise(vec2(a * 0.09 - t * 7.0, fi * 3.7 + uSeed)) + 0.25);
    tend = max(tend, m);
  }
  tend *= uTend.z;

  // salpicadura: manchón con puntas, gotas y un aro que se abre
  vec2 sp = w - uSplash.xy;
  float sr = length(sp);
  float sa = atan(sp.y, sp.x);
  float R = max(uSplash.z, 1e-3);
  float spikes = 0.7 + 0.5 * fbm(vec2(sa * 3.2 + uSeed, 1.3)) + 0.25 * pow(noise(vec2(sa * 9.0, uSeed)), 3.0);
  float splat = 1.0 - smoothstep(R * spikes * 0.8, R * spikes, sr);
  float drops = smoothstep(0.74, 0.8, noise(sp * 0.22 + uSeed)) * (1.0 - smoothstep(R * 1.1, R * 1.45, sr)) * step(R * 0.7, sr);
  float ring = 1.0 - smoothstep(0.0, 2.2, abs(sr - R * 1.25));
  float splash = max(splat, drops) * uSplash.w;

  float shade = max(max(pool, tend), splash);
  vec3 col = mix(vec3(0.015, 0.012, 0.022), vec3(0.075, 0.07, 0.09), swirl * pool * 0.7);
  float a0 = shade * 0.88;
  // aro gris frío de la salpicadura, apenas
  float rim = ring * uSplash.w * 0.45;
  col = mix(col, vec3(0.55, 0.6, 0.7), rim * (1.0 - a0));
  float alpha = clamp(a0 + rim * 0.4, 0.0, 1.0);
  // se apaga antes del borde de la grilla
  vec2 e = abs(vUV);
  alpha *= 1.0 - smoothstep(0.88, 1.0, max(e.x, e.y));
  finalColor = vec4(col * alpha, alpha) * uColor;
}
`,
  d = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(a = Math.random() * 50) {
      let o = s({
        x: 0,
        z: 0
      }, 1, 0, c);
      this.geometry = new n({
        positions: o.positions,
        uvs: o.uvs,
        indices: o.indices
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: u,
          name: `shadow-floor`
        },
        resources: {
          floorUniforms: {
            uHalf: {
              value: 1,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: a,
              type: `f32`
            },
            uOrigin: {
              value: new Float32Array(2),
              type: `vec2<f32>`
            },
            uDir: {
              value: new Float32Array([1, 0]),
              type: `vec2<f32>`
            },
            uPool: {
              value: new Float32Array(3),
              type: `vec3<f32>`
            },
            uTend: {
              value: new Float32Array(3),
              type: `vec3<f32>`
            },
            uSplash: {
              value: new Float32Array(4),
              type: `vec4<f32>`
            }
          }
        }
      }), this.u = this.shader.resources.floorUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.pool > .001 || e.tendrils > .001 || e.splash > .001;
      if (this.mesh.visible = t, !t) return;
      let n = e.area.center;
      this.geometry.positions = s(n, e.area.half, e.camX, c).positions;
      let r = this.u;
      r.uHalf = e.area.half, r.uTime = e.time, r.uOrigin = new Float32Array([e.origin.x - n.x, e.origin.z - n.z]), r.uDir = new Float32Array([e.dir.x, e.dir.z]), r.uPool = new Float32Array([e.poolRadius, e.pool, 0]), r.uTend = new Float32Array([e.tendrilLength, e.tendrilWidth, e.tendrils]), r.uSplash = new Float32Array([e.splashAt.x - n.x, e.splashAt.z - n.z, e.splashRadius, e.splash])
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  l as n, d as t
};
