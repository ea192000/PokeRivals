import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  d as r,
  g as i,
  u as a
} from "/js/game/textures.js";
import "/js/game/ice-shards.js";

function o(e) {
  let t = Math.min(1, Math.max(0, Number.isFinite(e) ? e : 0)) - 1;
  return 1 + t * t * (2.4 * t + 1.4)
}
var s = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uMode;    // 0 estrella, 1 brote
uniform float uGrow;
uniform float uShatter;
uniform float uSpin;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

uniform vec3 uLit;
uniform vec3 uMid;
uniform vec3 uShade;
uniform vec3 uLine;
uniform vec3 uHalo;
#define LIT uLit
#define MID uMid
#define SHADE uShade
#define LINE uLine
#define HALO uHalo
const float PI = 3.14159265;
const int SPIKES = 9;

${a}

// una púa: prisma de ancho w que termina en punta en el último 30 %; devuelve la distancia con
// signo al borde (positiva adentro) y en .y la cara (+1 iluminada, -1 sombra) y en .z cuánto de punta
vec3 spike(vec2 p, float ang, float len, float w) {
  vec2 dir = vec2(cos(ang), sin(ang));
  float a = dot(p, dir);
  float c = dir.x * p.y - dir.y * p.x;
  float tipStart = len * 0.68;
  float hw = w * (a < tipStart ? 1.0 : max(0.0, 1.0 - (a - tipStart) / (len - tipStart)));
  // medido en distancia, no en cociente: en la punta el ancho llega a cero sin rayas
  float dSide = hw - abs(c);
  float dEnds = min(a + w * 0.6, len - a);
  float d = min(dSide, dEnds);
  // luz desde arriba a la izquierda: la cara cuya normal mira hacia ella es la iluminada
  vec2 nrm = vec2(-dir.y, dir.x) * sign(c);
  float lit = dot(nrm, normalize(vec2(-0.55, -0.83))) > 0.0 ? 1.0 : -1.0;
  return vec3(d, lit, smoothstep(tipStart, len, a));
}

void main() {
  vec2 p = vUV;
  float g = clamp(uGrow, 0.0, 1.4);
  float best = -10.0;
  vec3 hit = vec3(-10.0, 1.0, 0.0);
  for (int i = 0; i < SPIKES; i++) {
    float fi = float(i);
    float h1 = hash(vec2(fi, uSeed));
    float h2 = hash(vec2(fi + 7.1, uSeed * 1.7));
    float ang;
    float len;
    float w;
    vec2 base = vec2(0.0);
    if (uMode < 0.5) {
      if (i >= 6) continue;
      ang = uSpin + fi * PI / 3.0;
      len = (mod(fi, 2.0) < 0.5 ? 0.95 : 0.55) * g;
      w = 0.075;
    } else {
      // abanico hacia arriba, con dos púas bajas a los costados; brotan de un poco más abajo
      float k = fi / float(SPIKES - 1) - 0.5;
      ang = -PI * 0.5 + k * 2.7 + (h1 - 0.5) * 0.25;
      float delay = h2 * 0.35;
      float gi = clamp((g - delay) / (1.0 - delay), 0.0, 1.3);
      len = (0.5 + 0.42 * (1.0 - abs(k) * 1.2) + 0.12 * h1) * gi;
      w = 0.07 + 0.08 * h2;
      base = vec2((h1 - 0.5) * 0.18, 0.28);
    }
    if (len <= 0.02) continue;
    // se quiebra en pedazos a lo largo: cada pedazo se va a su tiempo, corrido hacia afuera y abajo
    vec2 dir = vec2(cos(ang), sin(ang));
    float along = dot(p - base, dir);
    float cell = floor(along / 0.16);
    float hc = hash(vec2(cell, fi + uSeed));
    vec2 drift = (dir * 0.12 + vec2(0.0, 0.25 * hc)) * uShatter * uMode;
    vec3 s = spike(p - base - drift, ang, len, w);
    float gone = step(hc * 0.85 + 0.1, uShatter);
    s.x = mix(s.x, -10.0, gone);
    if (s.x > best) {
      best = s.x;
      hit = s;
    }
  }
  // núcleo hexagonal de la estrella
  if (uMode < 0.5) {
    vec2 q = abs(vec2(p.x * cos(uSpin) - p.y * sin(uSpin), p.x * sin(uSpin) + p.y * cos(uSpin)));
    float hex = 0.2 * g - max(q.x * 0.866 + q.y * 0.5, q.y);
    if (hex > best) {
      best = hex;
      hit = vec3(hex, p.y < 0.0 ? 1.0 : -1.0, 0.5);
    }
  }
  float px = fwidth(best) + 1e-4;
  float mask = cut(0.0, best);
  float inner = cut(0.0, best - px * 1.3);
  // facetas planas: iluminada, sombra, y la punta más clara
  vec3 col = hit.y > 0.0 ? mix(MID, LIT, 0.6 + 0.4 * hit.z) : mix(SHADE, MID, hit.z * 0.7);
  col = mix(LINE, col, inner);
  float fade = uMode < 0.5 ? (1.0 - uShatter) : 1.0;
  float a = mask * uAlpha * fade;
  // halo frío: llega a cero antes del borde del quad
  float r = length(p);
  float halo = (1.0 - mask) * exp(-max(-best, 0.0) * 9.0) * (1.0 - smoothstep(0.75, 0.97, r)) * 0.55 * uAlpha * fade * (1.0 - uShatter);
  float glow = uMode < 0.5 ? exp(-r * r * 9.0) * 0.6 * uAlpha * fade : 0.0;
  finalColor = vec4(col * a + HALO * (halo + glow), a * 0.92) * uColor;
}
`,
  // The crystals' tones: the ice's, unless others are given ({ lit, mid, shade, line, halo }, each one [r, g, b])
  ICE = {
    lit: [.93, .99, 1],
    mid: [.58, .86, 1],
    shade: [.3, .62, .95],
    line: [.1, .3, .66],
    halo: [.45, .85, 1]
  },
  tone = e => ({
    value: new Float32Array(e),
    type: `vec3<f32>`
  }),
  c = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(a, o = Math.random() * 50, colors = ICE) {
      this.geometry = new n({
        positions: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: s,
          name: `ice-crystals`
        },
        resources: {
          crystalUniforms: {
            uMode: {
              value: a === `estrella` ? 0 : 1,
              type: `f32`
            },
            uGrow: {
              value: 0,
              type: `f32`
            },
            uShatter: {
              value: 0,
              type: `f32`
            },
            uSpin: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: o,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uLit: tone(colors.lit),
            uMid: tone(colors.mid),
            uShade: tone(colors.shade),
            uLine: tone(colors.line),
            uHalo: tone(colors.halo)
          }
        }
      }), this.uniforms = this.shader.resources.crystalUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > 0 && e.radius > 0 && e.grow > 0 && e.shatter < 1;
      if (this.mesh.visible = t, !t) return;
      this.mesh.position.set(e.x, e.y), this.mesh.scale.set(e.radius);
      let n = this.uniforms;
      n.uGrow = e.grow, n.uShatter = e.shatter, n.uSpin = e.spin, n.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  o as n, c as t
};
