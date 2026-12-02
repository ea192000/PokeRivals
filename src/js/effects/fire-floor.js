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
import {
  r as c
} from "/js/effects/flame-stream.js";
var l = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uMode;
uniform float uRadius;
uniform vec4 uArm[5];
uniform float uArms;
uniform float uOpen;
uniform float uHeat;
uniform float uScorch;
uniform float uFade;
uniform float uRing;
uniform float uRingMax;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec2 uDir;
uniform float uHalfAng;
uniform vec4 uColor;

const vec3 CHAR = vec3(0.10, 0.065, 0.045);
const vec3 BURNT = vec3(0.24, 0.13, 0.07);
const vec3 LIGHT = vec3(1.00, 0.46, 0.12);

${o}
${c}

${a}

// distancia con signo a la forma, en unidades de mundo (negativa adentro)
float shapeDist(vec2 P) {
  if (uMode < 0.5) return length(P) - uRadius * uOpen;
  float best = 1e5;
  for (int i = 0; i < 5; i++) {
    if (float(i) >= uArms) break;
    vec4 a = uArm[i];
    vec2 b = a.xy * uOpen;
    float h = clamp(dot(P, b) / max(dot(b, b), 1e-4), 0.0, 1.0);
    float w = mix(a.z, a.w, h);
    best = min(best, length(P - b * h) - w);
  }
  return best;
}

void main() {
  vec2 P = vUV * uHalf;
  float r = length(P);
  float ang = atan(P.y, P.x);
  float n = fbm(P * 0.11 + uSeed);
  float n2 = fbm(P * 0.33 - uSeed * 0.7);
  // borde roído de la quemadura
  float sd = shapeDist(P) + (n - 0.5) * 7.0 + (n2 - 0.5) * 2.5;

  // arena chamuscada: carbón adentro, tostado en una franja de afuera que se desvanece
  float inside = 1.0 - smoothstep(-2.0, 1.5, sd);
  float band = (1.0 - smoothstep(0.0, 11.0, sd)) * (1.0 - inside);
  // vetas quemadas que irradian del centro, más allá de la forma
  float rays = smoothstep(0.55, 0.85, noise(vec2(ang * 7.0 + uSeed, r * 0.04))) * (1.0 - smoothstep(2.0, 20.0, sd)) * smoothstep(-4.0, 4.0, sd);
  vec3 col = mix(BURNT, CHAR, smoothstep(0.3, 0.7, n2 + inside * 0.4));
  float charA = (inside * (0.62 + 0.25 * n2) + band * 0.42 + rays * 0.35) * uScorch;

  // se borra grano a grano (granos del tamaño de un par de unidades), de afuera hacia adentro
  float grain = hash(floor(P * 0.9) + uSeed);
  float keep = 1.0 - step(grain, uFade * 1.25 - inside * 0.25 + sd * 0.004);
  charA *= keep;

  // brasas: puntos sueltos adentro que arden con la rampa del fuego, titilan y se enfrían
  vec2 cell = floor(P * 0.42);
  vec2 off = hash2(cell + uSeed) - 0.5;
  float ember = (1.0 - smoothstep(0.0, 0.32, length(fract(P * 0.42) - 0.5 - off * 0.5))) * step(0.62, hash(cell * 1.7 + uSeed));
  ember *= (1.0 - smoothstep(-1.0, 3.0, sd)) * keep;
  float flick = 0.65 + 0.35 * noise(vec2(cell.x * 3.1 + uTime * 6.0, cell.y * 2.7));
  vec3 emberCol = fireRamp(0.35 + 0.6 * uHeat * flick);
  float emberA = ember * clamp(uHeat * 1.4, 0.0, 1.0) * flick;

  // luz del fuego sobre la arena (aditiva): fuerte adentro, se apaga con la distancia
  float light = exp(-max(sd, 0.0) / 12.0) * (0.55 + 0.45 * n) * uHeat;

  // anillo de llamas rasante que se abre desde el centro
  float ringA = 0.0;
  vec3 ringCol = vec3(0.0);
  if (uRing > 0.0 && uRing < 1.0) {
    float rr = uRing * uRingMax;
    float th = mix(9.0, 3.0, uRing);
    float rn = fbm(vec2(ang * 3.5 + uSeed, r * 0.08 - uTime * 3.0));
    float band2 = 1.0 - smoothstep(0.0, th, abs(r - rr) + (rn - 0.5) * 7.0);
    band2 *= smoothstep(0.25, 0.55, rn + 0.15) * pow(1.0 - uRing, 0.8);
    ringA = band2;
    ringCol = fireRamp(0.45 + 0.5 * band2 * (1.0 - uRing));
  }

  // todo llega a cero antes del borde de la grilla
  float edge = 1.0 - smoothstep(0.82, 0.98, max(abs(vUV.x), abs(vUV.y)));
  // abanico (Onda Ígnea): fuera del ángulo se apaga, con el borde medido en distancia y roído
  if (uHalfAng < 3.1) {
    float ang2 = acos(clamp(dot(P / max(r, 1e-3), uDir), -1.0, 1.0));
    edge *= 1.0 - smoothstep(-6.0, 8.0, (ang2 - uHalfAng) * max(r, 1.0) + (n - 0.5) * 10.0);
  }
  float a = charA * edge * uAlpha;
  vec3 add = (LIGHT * light * 0.55 + emberCol * emberA + ringCol * ringA * 0.9) * edge * uAlpha;
  finalColor = vec4(col * a + add, a * 0.85) * uColor;
}
`,
  u = 22,
  d = class {
    mesh;
    geometry;
    shader;
    u;
    shape = null;
    lastCam = NaN;
    constructor(a = Math.random() * 50) {
      let o = s({
        x: 0,
        z: 0
      }, 1, 0, u);
      this.geometry = new n({
        positions: o.positions,
        uvs: o.uvs,
        indices: o.indices
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: l,
          name: `fire-floor`
        },
        resources: {
          fireFloorUniforms: {
            uHalf: {
              value: 1,
              type: `f32`
            },
            uMode: {
              value: 0,
              type: `f32`
            },
            uRadius: {
              value: 10,
              type: `f32`
            },
            uArm: {
              value: new Float32Array(20),
              type: `vec4<f32>`,
              size: 5
            },
            uArms: {
              value: 0,
              type: `f32`
            },
            uOpen: {
              value: 1,
              type: `f32`
            },
            uHeat: {
              value: 0,
              type: `f32`
            },
            uScorch: {
              value: 0,
              type: `f32`
            },
            uFade: {
              value: 0,
              type: `f32`
            },
            uRing: {
              value: -1,
              type: `f32`
            },
            uRingMax: {
              value: 40,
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
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uDir: {
              value: new Float32Array([1, 0]),
              type: `vec2<f32>`
            },
            uHalfAng: {
              value: 3.2,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.fireFloorUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    setShape(e) {
      this.shape = e, this.lastCam = NaN;
      let t = this.u;
      t.uHalf = e.half;
      let n = e.trazos ?? [];
      t.uMode = +(n.length > 0), t.uRadius = e.radio ?? 0, t.uArms = Math.min(5, n.length);
      let r = new Float32Array(20);
      n.slice(0, 5).forEach((e, t) => r.set([e.dx, e.dz, e.anchoCentro, e.anchoPunta], t * 4)), t.uArm = r, t.uDir = new Float32Array([e.sector?.dir.x ?? 1, e.sector?.dir.z ?? 0]), t.uHalfAng = e.sector?.half ?? 3.2
    }
    draw(e, t) {
      let n = this.shape,
        r = n !== null && e.alpha > 0 && e.fade < 1;
      if (this.mesh.visible = r, !r || !n) return;
      if (t !== this.lastCam) {
        this.lastCam = t;
        let e = s(n.center, n.half, t, u);
        this.geometry.positions = e.positions
      }
      let i = this.u;
      i.uOpen = e.open, i.uHeat = e.heat, i.uScorch = e.scorch, i.uFade = e.fade, i.uRing = e.ring, i.uRingMax = e.ringMax, i.uTime = e.time, i.uAlpha = e.alpha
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
