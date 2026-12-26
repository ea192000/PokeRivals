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
  c = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uR;       // radio que pega
uniform vec2 uDir;      // dirección del golpe
uniform float uWarn;    // 0..1: aviso (el área se enciende)
uniform float uCrack;   // 0..1: cuánto se abrieron las grietas
uniform float uHeat;    // 1..0: ki al rojo que se enfría
uniform float uDent;    // 0..1: hundimiento del centro
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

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

// una grieta a lo largo de c desde el centro: núcleo (x) y resplandor (y). Quebrada: el ruido de
// baja frecuencia la tuerce y uno escalonado le da quiebres
vec2 crack(vec2 w, vec2 c, float len, float width, float seed) {
  float along = dot(w, c);
  // outside its length it is exactly 0, and this far to the side it no longer shows: without the noise, which is what
  // costs (14 cracks per pixel froze phones for a moment)
  if (along < 0.0 || along >= len) return vec2(0.0);
  float across = dot(w, vec2(-c.y, c.x));
  if (abs(across) > 10.0 + 6.0 * ((width + 0.25) * 3.5 + 1.2)) return vec2(0.0);
  float k = clamp(along / max(len, 1e-3), 0.0, 1.0);
  float steps = noise(vec2(floor(along * 0.22) + seed, seed)) - 0.5;
  float wob = (fbm(vec2(along * 0.07 + seed, seed * 1.7)) - 0.5) * 13.0 * k + steps * 3.2 * k + (noise(vec2(along * 0.4, seed)) - 0.5) * 2.0 * k;
  float d = abs(across - wob);
  float wd = width * mix(1.0, 0.25, k) + 0.25;
  float alive = step(0.0, along) * (1.0 - smoothstep(len * 0.7, len, along));
  return vec2(exp(-d * d / (wd * wd)), exp(-d / (wd * 3.5 + 1.2))) * alive;
}

void main() {
  vec2 w = vUV * uHalf;
  float r = length(w);
  float R = uR;
  vec2 dir = uDir;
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
    // two along the hit, and six around with a branch each: a single call inside the loop compiles much faster
    float base = atan(dir.y, dir.x);
    for (int i = 0; i < 14; i++) {
      vec2 o = vec2(0.0);
      vec2 c = i == 1 ? -dir : dir;
      float len = i == 1 ? spread * 0.5 : spread;
      float width = i == 1 ? 3.0 : 3.8;
      float seed = i == 1 ? uSeed + 3.1 : uSeed;
      if (i > 1) {
        int n = (i - 2) / 2;
        float fi = float(n);
        float ang = base + 0.55 + fi * 0.95 + (hash(vec2(fi, uSeed)) - 0.5) * 0.5;
        c = vec2(cos(ang), sin(ang));
        len = spread * (0.45 + 0.4 * hash(vec2(fi + 3.0, uSeed)));
        width = 2.5;
        seed = uSeed + fi * 5.3;
        if (i - 2 - n * 2 == 1) {
          // una rama que se abre a mitad de camino
          if (dot(w, c) < 0.0) continue;
          float side = hash(vec2(fi + 7.0, uSeed)) < 0.5 ? -1.0 : 1.0;
          float ba = ang + side * (0.5 + 0.4 * hash(vec2(fi + 11.0, uSeed)));
          o = c * len * (0.35 + 0.2 * hash(vec2(fi + 5.0, uSeed)));
          c = vec2(cos(ba), sin(ba));
          len *= 0.45;
          width = 1.6;
          seed = uSeed + fi * 9.1;
        }
      }
      cr = max(cr, crack(w - o, c, len, width, seed));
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
          uDir: {
            value: new Float32Array([1, 0]),
            type: `vec2<f32>`
          },
          uWarn: a(0),
          uCrack: a(0),
          uHeat: a(0),
          uDent: a(0),
          uTime: a(0),
          uSeed: a(t),
          uAlpha: a(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > .002 && (e.warn > .002 || e.crack > .002 || e.dent > .002);
      if (this.mesh.visible = t, !t) return;
      let n = e.radio * s.half;
      this.geometry.positions = r(e.center, n, e.camX, o).positions;
      let i = this.u;
      i.uHalf = n, i.uR = e.radio, i.uDir[0] = e.dir.x, i.uDir[1] = e.dir.z, i.uWarn = e.warn, i.uCrack = e.crack, i.uHeat = e.heat, i.uDent = e.dent, i.uTime = e.time, i.uAlpha = e.alpha
    }
  };
export {
  l as t
};
