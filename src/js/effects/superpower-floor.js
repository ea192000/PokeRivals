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
import {
  n as s
} from "/js/game/water-puddle.js";
var c = 16,
  l = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uGrid;
uniform vec2 uDir;
uniform vec4 uLane;     // (fuerza, largo, medio ancho, -)
uniform vec2 uGlow;     // (fuerza, radio)
uniform vec2 uPulse;    // (radio, fuerza)
uniform vec3 uRing;     // (radio, ancho, fuerza)
uniform vec2 uCrater;   // (fuerza, radio)
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${o}

vec3 kiRamp(float h) {
  vec3 c = mix(vec3(0.42, 0.07, 0.03), vec3(0.88, 0.27, 0.09), smoothstep(0.05, 0.33, h));
  c = mix(c, vec3(1.00, 0.54, 0.18), smoothstep(0.30, 0.58, h));
  c = mix(c, vec3(1.00, 0.80, 0.47), smoothstep(0.56, 0.80, h));
  return mix(c, vec3(1.00, 0.96, 0.89), smoothstep(0.80, 1.00, h));
}
${a}

void main() {
  vec2 wp = vUV * uGrid;
  float d = length(wp);
  float nz = fbm(wp * 0.06 + uSeed + vec2(uTime * 0.5, -uTime * 0.3));
  float nz2 = fbm(wp * 0.15 - uSeed + vec2(-uTime * 0.8, uTime * 0.4));
  vec3 col = vec3(0.0);
  float a = 0.0;

  // carril de la embestida (el aviso): lo que pega, con energía que corre hacia adelante
  if (uLane.x > 0.0) {
    float along = dot(wp, uDir);
    float side = abs(dot(wp, vec2(-uDir.y, uDir.x)));
    float ax = clamp(along, 0.0, uLane.y);
    float sd = length(vec2(along - ax, side)) - uLane.z;
    float m = 1.0 - smoothstep(-uLane.z * 0.7, 4.0, sd + (nz - 0.5) * 10.0);
    m *= smoothstep(-6.0, 12.0, along);
    float flow = 0.55 + 0.45 * sin((along - uTime * 150.0) * 0.11 + nz * 4.0);
    float tip = smoothstep(uLane.y * 0.5, uLane.y, along);
    float la = m * uLane.x * (0.14 + 0.16 * flow + 0.22 * tip);
    col += kiRamp(0.32 + 0.3 * flow + 0.25 * tip) * la;
    a += la;
  }

  // charco de ki bajo el lanzador
  float gm = (1.0 - smoothstep(uGlow.y * 0.15, uGlow.y, d + (nz - 0.5) * 16.0)) * uGlow.x;
  col += kiRamp(0.5 + 0.35 * nz) * gm * 0.5;
  a += gm * 0.5;

  // onda de presión de cada bombeo
  float pr = (1.0 - smoothstep(0.0, 12.0, abs(d - uPulse.x) + (nz2 - 0.5) * 10.0)) * uPulse.y;
  col += kiRamp(0.72) * pr * 0.5;
  a += pr * 0.5;

  // marca del impacto: tierra oscurecida con vetas de ki que se enfrían
  if (uCrater.x > 0.0) {
    float cm = 1.0 - smoothstep(uCrater.y * 0.4, uCrater.y, d + (nz - 0.5) * 18.0);
    float da = cm * 0.36 * uCrater.x;
    col = col * (1.0 - da) + vec3(0.30, 0.20, 0.13) * da;
    a = a + da * (1.0 - a);
    float ang = atan(wp.y, wp.x);
    float vein = 1.0 - smoothstep(0.0, 0.07, abs(noise(vec2(ang * 5.0 + uSeed, d * 0.05)) - 0.5));
    vein *= cm * smoothstep(uCrater.y * 0.08, uCrater.y * 0.35, d) * (0.5 + 0.5 * nz2) * uCrater.x;
    col += kiRamp(0.55 + 0.35 * uCrater.x) * vein * 0.55;
    a += vein * 0.4;
  }

  // anillo de choque rasante y el piso iluminado adentro
  if (uRing.z > 0.0) {
    float ring = (1.0 - smoothstep(0.0, uRing.y, abs(d - uRing.x) + (nz2 - 0.5) * uRing.y * 0.9)) * uRing.z;
    float inner = (1.0 - smoothstep(uRing.x * 0.5, uRing.x, d)) * uRing.z * 0.3;
    col += kiRamp(0.55 + 0.3 * nz2) * ring * 0.75 + kiRamp(0.8) * inner * 0.35;
    a += ring * 0.7 + inner * 0.3;
  }

  // nada llega al borde de la grilla
  float edge = 1.0 - smoothstep(0.8, 0.98, max(abs(vUV.x), abs(vUV.y)));
  float k = edge * uAlpha;
  a = clamp(a, 0.0, 1.0) * k;
  finalColor = vec4(min(col * k, vec3(a)), a) * uColor;
}
`,
  u = {
    strength: 0,
    length: 0,
    half: 0
  },
  d = {
    strength: 0,
    radius: 1
  },
  f = {
    radius: 0,
    strength: 0
  },
  p = {
    radius: 0,
    width: 1,
    strength: 0
  },
  m = {
    strength: 0,
    radius: 1
  },
  h = class {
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
          fragment: l,
          name: `ki-floor`
        },
        resources: {
          kiFloorUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uGrid: {
              value: 1,
              type: `f32`
            },
            uDir: {
              value: new Float32Array([1, 0]),
              type: `vec2<f32>`
            },
            uLane: {
              value: new Float32Array([0, 0, 0, 0]),
              type: `vec4<f32>`
            },
            uGlow: {
              value: new Float32Array([0, 1]),
              type: `vec2<f32>`
            },
            uPulse: {
              value: new Float32Array([0, 0]),
              type: `vec2<f32>`
            },
            uRing: {
              value: new Float32Array([0, 1, 0]),
              type: `vec3<f32>`
            },
            uCrater: {
              value: new Float32Array([0, 1]),
              type: `vec2<f32>`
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
      }), this.u = this.shader.resources.kiFloorUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002;
      if (this.mesh.visible = t, !t) return;
      this.geometry.positions = s(e.center, e.grid, e.camX, c).positions;
      let n = this.u,
        r = Math.hypot(e.dir.x, e.dir.z) || 1;
      n.uTime = e.time, n.uGrid = e.grid, n.uDir.set([e.dir.x / r, e.dir.z / r]);
      let i = e.lane ?? u,
        a = e.glow ?? d,
        o = e.pulse ?? f,
        l = e.ring ?? p,
        h = e.crater ?? m;
      n.uLane.set([i.strength, i.length, i.half, 0]), n.uGlow.set([a.strength, a.radius]), n.uPulse.set([o.radius, o.strength]), n.uRing.set([l.radius, l.width, l.strength]), n.uCrater.set([h.strength, h.radius]), n.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  h as t
};
