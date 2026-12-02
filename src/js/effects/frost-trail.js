import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  ja as n
} from "/js/rules/regions.js";
import {
  n as r
} from "/js/game/curves.js";
import {
  _ as i,
  d as a,
  g as o,
  n as s,
  u as c
} from "/js/game/textures.js";
import {
  t as l
} from "/js/engine/strip-indices.js";
var u = {
    hold: 1.3,
    melt: 1.5
  },
  d = u.hold + u.melt;

function f(e) {
  return e > u.hold ? r(Math.min(1, (e - u.hold) / u.melt)) : 0
}

function p(e) {
  return Math.max(e.ancho, e.mancha) * 1.35 + 2
}
var m = 8;

function h(e, t = 20) {
  let r = new Float32Array((t + 1) * 4),
    i = new Float32Array((t + 1) * 4),
    a = p(e),
    o = {
      x: -e.dir.z,
      z: e.dir.x
    },
    s = Math.max(e.largo, e.dMancha + e.mancha) + m;
  for (let c = 0; c <= t; c++) {
    let l = -8 + (s - -8) * c / t,
      u = e.boca.x + e.dir.x * l,
      d = e.boca.z + e.dir.z * l,
      f = n(u - o.x * a, d - o.z * a, e.camX),
      p = n(u + o.x * a, d + o.z * a, e.camX);
    r.set([f.sx, f.sy, p.sx, p.sy], c * 4), i.set([l, -a, l, a], c * 4)
  }
  return {
    positions: r,
    uvs: i
  }
}
var g = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uReach;    // hasta dónde llegó el frente (la escarcha existe hasta acá)
uniform float uAncho;
uniform float uMancha;
uniform float uDMancha;
uniform float uGlow;     // luz fría sobre la arena (0..1)
uniform float uGlowTo;   // hasta dónde llega esa luz
uniform float uMelt;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 PLATE = vec3(0.84, 0.95, 1.00);
const vec3 PLATE_DEEP = vec3(0.56, 0.80, 1.00);
const vec3 EDGE = vec3(1.00, 1.00, 1.00);
const vec3 RIM = vec3(0.36, 0.64, 0.95);
const vec3 WET = vec3(0.32, 0.46, 0.58);
const vec3 LIGHT = vec3(0.35, 0.75, 1.00);
const float CELL = 5.5;

${c}

${s}

// Voronoi: distancia al punto más cercano, al segundo, y la celda del más cercano
vec3 voronoi(vec2 p, out vec2 id) {
  vec2 c = floor(p);
  float f1 = 8.0;
  float f2 = 8.0;
  id = c;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = c + vec2(float(i), float(j));
      vec2 o = g + 0.15 + 0.7 * hash2(g + uSeed);
      float d = length(p - o);
      if (d < f1) {
        f2 = f1;
        f1 = d;
        id = g;
      } else if (d < f2) {
        f2 = d;
      }
    }
  }
  return vec3(f1, f2, 0.0);
}

void main() {
  vec2 wp = vUV;               // (a lo largo, a lo ancho) en mundo
  float d = wp.x;
  float w = wp.y;
  float n = fbm(wp * 0.08 + uSeed);

  // forma: franja angosta en la boca que se abre, solo donde ya pasó el frente; mancha donde pegó
  float widen = mix(0.4, 1.0, smoothstep(0.0, 50.0, d));
  float band = 1.0 - abs(w) / (uAncho * widen) + (n - 0.5) * 1.6;
  band = min(band, uReach > 0.0 ? (uReach - d) / 5.0 + (n - 0.5) * 0.5 : -1.0);
  band = min(band, d / 4.0 + 0.5);
  float splash = uMancha > 0.0 ? 1.0 - length(vec2(d - uDMancha, w)) / uMancha + (n - 0.5) * 0.9 : -1.0;
  float f = max(band, splash);
  // hacia el borde de la tira la forma va a "nada": nunca se ve el rectángulo
  f = min(f, (1.0 - abs(w) / (max(uAncho, uMancha) * 1.3)) * 3.0);

  // placas de hielo: cada una se derrite a su tiempo
  vec2 id;
  vec3 vo = voronoi(wp / CELL, id);
  float edgeD = (vo.y - vo.x) * CELL;          // distancia a la arista (mundo)
  float hc = hash(id + uSeed * 0.7);
  float alive = step(uMelt * 1.02, hc * 0.88 + 0.1 * clamp(f, 0.0, 1.0));
  float frost = cut(0.0, f) * alive;
  float wet = cut(0.0, f) * (1.0 - alive) * (1.0 - smoothstep(0.6, 1.0, uMelt));

  vec3 col = mix(PLATE, PLATE_DEEP, smoothstep(0.2, 1.0, hc) * 0.7);
  col = mix(col, EDGE, cut(0.0, 0.75 - edgeD));
  col = mix(RIM, col, cut(0.0, f - 0.12));     // contorno azul del borde de la escarcha
  float a = frost * mix(0.8, 1.0, cut(0.0, 0.9 - edgeD)) * uAlpha;
  // destellos: un punto de cada tanto titila en cruz
  vec2 cp = (id + 0.15 + 0.7 * hash2(id + uSeed)) * CELL;
  vec2 q = abs(wp - cp);
  float tw = step(0.8, hc) * (0.5 + 0.5 * sin(uTime * (6.0 + 6.0 * hc) + hc * 40.0));
  float star = max(exp(-q.x * 1.6) * exp(-q.y * 0.35), exp(-q.y * 1.6) * exp(-q.x * 0.35)) * tw * frost;

  // luz fría sobre la arena (aditiva): campana a lo ancho, hasta donde llega
  float along = smoothstep(-4.0, 6.0, d) * (1.0 - smoothstep(uGlowTo - 10.0, uGlowTo + 4.0, d));
  float glow = exp(-w * w / (uAncho * uAncho * 0.45)) * along * uGlow;

  vec3 rgb = col * a + EDGE * star * 0.8 * uAlpha + LIGHT * glow * 0.24 * uAlpha;
  float wa = wet * 0.22 * uAlpha;
  finalColor = vec4(rgb + WET * wa, a + wa) * uColor;
}
`,
  _ = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(n = Math.random() * 50) {
      let r = h({
        boca: {
          x: 0,
          z: 0
        },
        dir: {
          x: 1,
          z: 0
        },
        largo: 1,
        ancho: 1,
        mancha: 0,
        dMancha: 0,
        camX: 0
      });
      this.geometry = new i({
        positions: r.positions,
        uvs: r.uvs,
        indices: l(20)
      }), this.shader = e.from({
        gl: {
          vertex: a,
          fragment: g,
          name: `frost-trail`
        },
        resources: {
          frostUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uReach: {
              value: 0,
              type: `f32`
            },
            uAncho: {
              value: 1,
              type: `f32`
            },
            uMancha: {
              value: 0,
              type: `f32`
            },
            uDMancha: {
              value: 0,
              type: `f32`
            },
            uGlow: {
              value: 0,
              type: `f32`
            },
            uGlowTo: {
              value: 0,
              type: `f32`
            },
            uMelt: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.frostUniforms.uniforms, this.mesh = new o({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t, n, r, i, a, o = 1) {
      let s = o > 0 && i < 1 && (t > 0 || n > 0);
      if (this.mesh.visible = s, !s) return;
      let c = h(e);
      this.geometry.positions = c.positions, this.geometry.uvs = c.uvs;
      let l = this.uniforms;
      l.uTime = a, l.uReach = t, l.uAncho = e.ancho, l.uMancha = e.mancha, l.uDMancha = e.dMancha, l.uGlow = n, l.uGlowTo = r, l.uMelt = i, l.uAlpha = o
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  _ as n, f as r, d as t
};
