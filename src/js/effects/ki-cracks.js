import {
  w as Texture
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as e,
  o as t,
  u as n
} from "/js/game/textures.js";
import {
  n as r
} from "/js/game/water-puddle.js";
import {
  n as i,
  r as a
} from "/js/game/shader-mesh.js";
var o = 40,
  s = {
    half: 2.5,
    reach: 2.1
  },
  CRACKS = 14,
  // How jagged each crack is, worked out beforehand: a row per crack, along it (perUnit columns per unit of the floor).
  // Calculating that noise in every pixel for every crack slowed phones down
  PROFILE = {
    units: 256,
    perUnit: 2,
    rows: 32,
    range: 18.4
  },
  profile = null,
  fract = e => e - Math.floor(e),
  hash = (e, t) => fract(Math.sin(e * 12.9898 + t * 78.233) * 43758.5453),
  noise = (e, t) => {
    let n = Math.floor(e),
      r = Math.floor(t),
      i = fract(e),
      a = fract(t);
    i = i * i * (3 - 2 * i), a = a * a * (3 - 2 * a);
    let o = hash(n, r) * (1 - i) + hash(n + 1, r) * i,
      s = hash(n, r + 1) * (1 - i) + hash(n + 1, r + 1) * i;
    return o * (1 - a) + s * a
  },
  fbm = (e, t) => noise(e, t) * .5 + noise(e * 2.03 + 1.7, t * 2.03 + 1.7) * .28 + noise(e * 4.1 + 5.3, t * 4.1 + 5.3) * .15 + noise(e * 8.3 + 2.1, t * 8.3 + 2.1) * .07;

function profileTexture() {
  if (profile) return profile;
  let e = document.createElement(`canvas`),
    t = e.width = PROFILE.units * PROFILE.perUnit,
    n = e.height = PROFILE.rows,
    r = e.getContext(`2d`),
    i = r.createImageData(t, n);
  for (let e = 0; e < n; e++) {
    let n = Math.random() * 50;
    for (let r = 0; r < t; r++) {
      let a = (r + .5) / PROFILE.perUnit,
        // low noise bends it, a stepped one breaks it and a fine one makes it rough
        o = (fbm(a * .07 + n, n * 1.7) - .5) * 13 + (noise(Math.floor(a * .22) + n, n) - .5) * 3.2 + (noise(a * .4, n) - .5) * 2,
        s = (e * t + r) * 4;
      i.data[s] = i.data[s + 1] = i.data[s + 2] = Math.round((o / PROFILE.range + .5) * 255), i.data[s + 3] = 255
    }
  }
  return r.putImageData(i, 0, 0), profile = Texture.from(e), profile.source.scaleMode = `linear`, profile
}
// The cracks: one along the hit, a short one backwards and six around with a branch each. A: direction, length (over
// the opening) and width; B: where it starts (over the opening) and its row of the profile
function cracksOf(e, t, n, r) {
  let i = Math.atan2(e.z, e.x),
    a = Math.hypot(e.x, e.z) || 1,
    o = (e, i, a, o, s, c, l) => {
      n.set([i, a, o, s], e * 4), r.set([c, l, ((Math.floor(t * 7) + e * 5) % PROFILE.rows + .5) / PROFILE.rows, 0], e * 4)
    };
  o(0, e.x / a, e.z / a, 1, 3.8, 0, 0), o(1, -e.x / a, -e.z / a, .5, 3, 0, 0);
  for (let e = 0; e < 6; e++) {
    let n = i + .55 + e * .95 + (hash(e, t) - .5) * .5,
      r = .45 + .4 * hash(e + 3, t),
      a = Math.cos(n),
      s = Math.sin(n),
      // the branch opens halfway
      c = n + (hash(e + 7, t) < .5 ? -1 : 1) * (.5 + .4 * hash(e + 11, t)),
      l = r * (.35 + .2 * hash(e + 5, t));
    o(2 + e * 2, a, s, r, 2.5, 0, 0), o(3 + e * 2, Math.cos(c), Math.sin(c), r * .45, 1.6, a * l, s * l)
  }
}
var c = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uR;       // radio que pega
uniform float uWarn;    // 0..1: aviso (el área se enciende)
uniform float uCrack;   // 0..1: cuánto se abrieron las grietas
uniform float uHeat;    // 1..0: ki al rojo que se enfría
uniform float uDent;    // 0..1: hundimiento del centro
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;
uniform sampler2D uProfile;
uniform vec4 uCrackA[${CRACKS}];
uniform vec4 uCrackB[${CRACKS}];

const vec3 DEEP = vec3(0.34, 0.05, 0.02);
const vec3 RED = vec3(0.80, 0.17, 0.06);
const vec3 ORANGE = vec3(1.00, 0.43, 0.10);
const vec3 AMBER = vec3(1.00, 0.68, 0.26);
const vec3 CORE = vec3(1.00, 0.96, 0.86);
const vec3 COLD = vec3(0.10, 0.06, 0.04);

${n}

${t}

vec3 kiRamp(float h) {
  vec3 c = mix(DEEP, RED, smoothstep(0.0, 0.28, h));
  c = mix(c, ORANGE, smoothstep(0.28, 0.55, h));
  c = mix(c, AMBER, smoothstep(0.55, 0.8, h));
  return mix(c, CORE, smoothstep(0.86, 1.05, h));
}

// one crack along c from the center: core (x) and glow (y). Jagged, from its row of the profile
vec2 crack(vec2 w, vec2 c, float len, float width, float row) {
  float along = dot(w, c);
  // outside its length it is exactly 0, and this far to the side it no longer shows
  if (along < 0.0 || along >= len) return vec2(0.0);
  float k = along / len;
  float wd = width * mix(1.0, 0.25, k) + 0.25;
  float glow = wd * 3.5 + 1.2;
  float across = dot(w, vec2(-c.y, c.x));
  if (abs(across) > 10.0 * k + 6.0 * glow) return vec2(0.0);
  float wob = (textureLod(uProfile, vec2(along / ${PROFILE.units.toFixed(1)}, row), 0.0).r - 0.5) * ${PROFILE.range.toFixed(1)} * k;
  float d = abs(across - wob);
  return vec2(exp(-d * d / (wd * wd)), exp(-d / glow)) * (1.0 - smoothstep(len * 0.7, len, along));
}

void main() {
  vec2 w = vUV * uHalf;
  float r = length(w);
  float R = uR;
  float t = uTime;

  // ---- aviso: el área que pega late en el piso, con ondas que se cierran ----
  float disc = 0.0;
  if (uWarn > 0.0 && r < R * 1.18) {
    float edgeN = (fbm(vec2(atan(w.y, w.x) * 2.0 + uSeed, t * 1.5)) - 0.5) * R * 0.3;
    disc = 1.0 - smoothstep(R * 0.55, R * 1.02, r + edgeN);
  }
  float ripple = 0.5 + 0.5 * sin(r * 0.42 + t * 16.0);
  float warn = uWarn * disc * (0.3 + 0.45 * ripple);

  // ---- grietas ----
  float spread = uCrack * R * ${s.reach.toFixed(2)};
  vec2 cr = vec2(0.0);
  if (uCrack > 0.0 && r < spread + 100.0) {
    for (int i = 0; i < ${CRACKS}; i++) {
      vec4 a = uCrackA[i];
      vec4 b = uCrackB[i];
      cr = max(cr, crack(w - b.xy * spread, a.xy, a.z * spread, a.w, b.z));
    }
  }
  // lajas en el centro: bordes entre celdas (distancia al segundo punto menos al primero)
  if (uCrack > 0.15 && r < R * 1.05) {
    vec2 g = w / (R * 0.42);
    vec2 gi = floor(g);
    float f1 = 9.0;
    float f2 = 9.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 o = vec2(float(x), float(y));
        vec2 p = o + hash2(gi + o + uSeed) - fract(g);
        float dd = dot(p, p);
        if (dd < f1) { f2 = f1; f1 = dd; } else if (dd < f2) { f2 = dd; }
      }
    }
    float slab = sqrt(f2) - sqrt(f1);
    float inner = (1.0 - smoothstep(R * 0.55, R * 1.05, r)) * smoothstep(0.15, 0.5, uCrack);
    cr = max(cr, vec2(exp(-slab * slab / 0.006), exp(-slab / 0.09) * 0.6) * inner);
  }

  // ---- hundimiento ----
  float dent = uDent <= 0.0 || r > R * 1.03 ? 0.0 : (1.0 - smoothstep(R * 0.3, R * 0.85, r + (fbm(w * 0.12 + uSeed) - 0.5) * R * 0.35)) * uDent;

  // composición: hundimiento oscuro, encima la grieta (al rojo o ya fría) y la luz que suma
  vec3 rgb = COLD * dent * 0.35;
  float alpha = dent * 0.32;
  float core = cr.x;
  vec3 crackC = mix(COLD, kiRamp(0.5 + 0.5 * core * uHeat), smoothstep(0.0, 0.35, uHeat));
  float crackA = core * mix(0.9, 0.75, uHeat);
  rgb = crackC * crackA + rgb * (1.0 - crackA);
  alpha = crackA + alpha * (1.0 - crackA);
  // luz: el resplandor de las grietas y del centro sobre la arena (aditivo, alfa casi 0)
  float light = cr.y * uHeat * 1.3 + exp(-r * r / (R * R * 1.6)) * uHeat * uCrack * 0.55;
  rgb += mix(ORANGE, AMBER, cr.y) * light * 0.6;
  alpha += light * 0.08;
  // aviso: luz anaranjada que también tapa un poco (se lee sobre la arena clara)
  rgb += mix(RED, AMBER, ripple * disc) * warn * 0.85;
  alpha += warn * 0.35;

  // se apaga antes del borde de la grilla
  vec2 e = abs(vUV);
  float frame = 1.0 - smoothstep(0.86, 1.0, max(e.x, e.y));
  float a = uAlpha * frame;
  finalColor = vec4(rgb * a, clamp(alpha, 0.0, 1.0) * a) * uColor;
}
`,
  l = class extends i {
    layoutDir = null;
    constructor(t = Math.random() * 50) {
      let n = r({
        x: 0,
        z: 0
      }, 1, 0, o);
      super(new e({
        positions: n.positions,
        uvs: n.uvs,
        indices: n.indices
      }), {
        fragment: c,
        name: `ki-cracks`,
        grupo: `kiCracksUniforms`,
        uniforms: {
          uHalf: a(1),
          uR: a(1),
          uCrackA: {
            value: new Float32Array(CRACKS * 4),
            type: `vec4<f32>`,
            size: CRACKS
          },
          uCrackB: {
            value: new Float32Array(CRACKS * 4),
            type: `vec4<f32>`,
            size: CRACKS
          },
          uWarn: a(0),
          uCrack: a(0),
          uHeat: a(0),
          uDent: a(0),
          uTime: a(0),
          uSeed: a(t),
          uAlpha: a(1)
        },
        textures: {
          uProfile: profileTexture().source
        }
      })
    }
    draw(e) {
      let t = e.alpha > .002 && (e.warn > .002 || e.crack > .002 || e.dent > .002);
      if (this.mesh.visible = t, !t) return;
      let n = e.radio * s.half;
      this.geometry.positions = r(e.center, n, e.camX, o).positions;
      let i = this.u,
        l = this.layoutDir;
      (!l || l.x !== e.dir.x || l.z !== e.dir.z) && (this.layoutDir = {
        x: e.dir.x,
        z: e.dir.z
      }, cracksOf(e.dir, i.uSeed, i.uCrackA, i.uCrackB)), i.uHalf = n, i.uR = e.radio, i.uWarn = e.warn, i.uCrack = e.crack, i.uHeat = e.heat, i.uDent = e.dent, i.uTime = e.time, i.uAlpha = e.alpha
    }
  };
export {
  l as t
};
