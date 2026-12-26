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
import {
  t as c
} from "/js/effects/rock-art.js";
var l = 36,
  u = e => `vec3(${((e>>16&255)/255).toFixed(3)}, ${((e>>8&255)/255).toFixed(3)}, ${((e&255)/255).toFixed(3)})`,
  d = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uGrid;
uniform vec4 uPitA[10];
uniform vec4 uPitB[10];
uniform float uPitFade[10];
uniform float uCount;
uniform float uFade;
uniform float uTime;
uniform float uGrain;
uniform vec4 uColor;
${o}
${a}
float hash1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
// distancia al borde de celda más cercano (Voronoi de bordes, la de Íñigo Quílez)
float voronoiEdge(vec2 x, float seed, out vec2 cell) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  vec2 mg = vec2(0.0);
  vec2 mr = vec2(0.0);
  float md = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash2(n + g + seed);
      vec2 r = g + o - f;
      float dd = dot(r, r);
      if (dd < md) { md = dd; mr = r; mg = g; }
    }
  }
  cell = n + mg;
  md = 8.0;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 o = hash2(n + g + seed);
      vec2 r = g + o - f;
      if (dot(mr - r, mr - r) > 0.00001) md = min(md, dot(0.5 * (mr + r), normalize(r - mr)));
    }
  }
  return md;
}
const vec3 C_CRACK = ${u(c.crack)};
const vec3 C_CRATER = ${u(c.crater)};
const vec3 C_DUST = ${u(c.dust)};
const vec3 C_DARK = ${u(c.dustDark)};
const vec3 C_LIP = ${u(c.lip)};
// la luz del piso viene de arriba a la izquierda de la pantalla: -x y hacia el fondo (+z)
const vec2 LUZ = vec2(-0.6, 0.8);

void main() {
  vec2 wp = vUV * uGrid;
  float aCrack = 0.0;
  float aGlow = 0.0;
  float aCrater = 0.0;
  float lipLit = 0.0;
  float lipDark = 0.0;
  float debris = 0.0;
  float debrisDark = 0.0;
  float plateLit = 0.0;
  float plateDark = 0.0;
  // con uGrain la ruptura se borra grano a grano (como la quemadura de Rayo) en vez de bajar el alfa
  float grain = hash(floor(wp * 1.2) + 17.0);
  for (int i = 0; i < 10; i++) {
    if (float(i) >= uCount) break;
    vec4 A = uPitA[i];
    vec4 B = uPitB[i];
    vec2 d = wp - A.xy;
    float R = max(A.z, 1.0);
    float open = A.w;
    float seed = B.w;
    float pf = uPitFade[i];
    if (uGrain > 0.5) pf = step(1.0 - pf, grain * 0.98 + 0.01);
    float r = length(d) / R;
    if (r > 1.25 || pf <= 0.002) continue;
    // la fractura: red de celdas (bordes de Voronoi), más chicas cerca del centro, que se abre hasta
    // open con un frente roído; más dos o tres grietas mayores quebradas que salen más lejos
    float reach = open * (0.85 + 0.15 * hash1(seed * 3.3));
    // each layer is skipped where it would come out as exactly zero: this runs per pixel and per pit
    float net = 0.0;
    float main_ = 0.0;
    if (r - 0.11 < reach * 1.05) {
    float front = r + (fbm(d * 0.12 + seed) - 0.5) * 0.22;
    if (front < reach * 0.62) {
    float cellK = R * mix(0.15, 0.32, clamp(r, 0.0, 1.0));
    vec2 cell;
    float edgeD = voronoiEdge(d / cellK, seed, cell) * cellK;
    // la red se rompe en tramos (no todas las aristas se abren) y se afina hacia afuera: grieta, no tela
    float broken = smoothstep(0.28, 0.55, noise(d * 0.16 + seed * 5.0));
    float wNet = mix(1.0, 0.3, clamp(r / max(reach * 0.75, 0.01), 0.0, 1.0)) * (0.6 + 0.6 * noise(d * 0.3 + seed));
    net = (1.0 - smoothstep(wNet * 0.35, wNet, edgeD)) * broken * (1.0 - smoothstep(reach * 0.62 - 0.08, reach * 0.62, front)) * smoothstep(0.04, 0.14, r);
    // las placas entre grietas se levantan torcidas: unas miran a la luz, otras a la sombra
    vec2 tilt = hash2(cell + seed * 1.3) * 2.0 - 1.0;
    float plateIn = pf * (1.0 - smoothstep(reach * 0.5, reach * 0.62, front)) * smoothstep(0.3, 1.2, edgeD) * B.y;
    float plateTurn = dot(normalize(tilt + 1e-4), normalize(LUZ)) * length(tilt);
    plateLit = max(plateLit, plateIn * smoothstep(0.15, 0.8, plateTurn));
    plateDark = max(plateDark, plateIn * smoothstep(-0.15, -0.8, plateTurn));
    }
    float n = 3.0 + floor(hash1(seed) * 3.0);
    float ang = atan(d.y, d.x);
    float f = ang / 6.2832 * n + (fbm(vec2(r * 7.0, seed * 1.7)) - 0.5) * 0.7 + seed * 0.37;
    float spoke = floor(f + 0.5);
    float len = 0.75 + 0.3 * hash1(spoke + seed * 13.0);
    float dist = abs(f - spoke) / n * 6.2832 * length(d);
    float width = mix(1.9, 0.35, clamp(r / max(len * reach, 0.01), 0.0, 1.0));
    main_ = (1.0 - smoothstep(width * 0.45, width, dist)) * (1.0 - smoothstep(len * reach - 0.08, len * reach, front)) * smoothstep(0.08, 0.18, r);
    }
    float crack = max(net, main_);
    aCrack = max(aCrack, crack * pf);
    aGlow = max(aGlow, crack * pf * B.z * (1.0 - smoothstep(0.0, reach + 0.05, r) * 0.5));
    // hundimiento del centro con borde de ruido
    float cr = B.x * 0.42;
    float lipR = max(cr, 0.22);
    if ((B.x > 0.0 || B.y > 0.0) && r - 0.125 < lipR * 1.75 + 0.15) {
    float nEdge = fbm(d * 0.11 + seed * 3.0);
    float pit = (1.0 - smoothstep(cr * 0.7, cr, r + (nEdge - 0.5) * 0.18)) * step(0.001, B.x);
    aCrater = max(aCrater, pit * 0.85 * pf);
    // labio levantado: anillo alrededor del hundimiento (o del centro si no hay), claro hacia la luz
    float ring = smoothstep(lipR * 0.75, lipR, r + (nEdge - 0.5) * 0.2) * (1.0 - smoothstep(lipR * 1.15, lipR * 1.75 + 0.15, r + (nEdge - 0.5) * 0.25));
    float facing = dot(normalize(d + 1e-4), normalize(LUZ));
    lipLit = max(lipLit, ring * pf * B.y * smoothstep(-0.2, 0.7, facing));
    lipDark = max(lipDark, ring * pf * B.y * smoothstep(0.2, -0.7, facing) * 0.8);
    }
    // escombro chico: motas dentro de lo abierto
    if (r < reach * 0.9 + 0.12) {
    float sp = noise(d * 0.55 + seed * 7.0);
    float inside = pf - pf * smoothstep(reach * 0.9, reach * 0.9 + 0.12, r);
    debris = max(debris, smoothstep(0.8, 0.9, sp) * inside * max(B.y, open));
    debrisDark = max(debrisDark, smoothstep(0.2, 0.1, sp) * inside * max(B.y, open) * 0.8);
    }
  }
  // capas: hundimiento, sombra del labio, polvo claro del labio, grietas (con luz de polvo), escombro
  vec3 col = vec3(0.0);
  float a = 0.0;
  col = mix(col, C_CRATER, aCrater); a = max(a, aCrater * 0.7);
  col = mix(col, C_DARK, lipDark * (1.0 - aCrater)); a = max(a, lipDark * 0.65);
  col = mix(col, C_LIP, lipLit * (1.0 - aCrater)); a = max(a, lipLit * 0.75);
  col = mix(col, C_LIP, plateLit * (1.0 - aCrater)); a = max(a, plateLit * 0.4);
  col = mix(col, C_DARK, plateDark * (1.0 - aCrater)); a = max(a, plateDark * 0.4);
  vec3 crackCol = mix(C_CRACK, C_LIP, aGlow * 0.9);
  col = mix(col, crackCol, aCrack); a = max(a, aCrack * 0.95);
  col = mix(col, C_DUST, debris); a = max(a, debris * 0.85);
  col = mix(col, C_CRACK, debrisDark * (1.0 - debris)); a = max(a, debrisDark * 0.7);
  vec2 e = abs(vUV);
  a *= (1.0 - smoothstep(0.9, 1.0, max(e.x, e.y))) * uFade;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  f = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(a = {}) {
      let o = s({
        x: 0,
        z: 0
      }, 1, 0, l);
      this.geometry = new n({
        positions: o.positions,
        uvs: o.uvs,
        indices: o.indices
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: d,
          name: `ground-break`
        },
        resources: {
          breakUniforms: {
            uGrid: {
              value: 1,
              type: `f32`
            },
            uPitA: {
              value: new Float32Array(40),
              type: `vec4<f32>`,
              size: 10
            },
            uPitB: {
              value: new Float32Array(40),
              type: `vec4<f32>`,
              size: 10
            },
            uPitFade: {
              value: new Float32Array(10),
              type: `f32`,
              size: 10
            },
            uCount: {
              value: 0,
              type: `f32`
            },
            uFade: {
              value: 1,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uGrain: {
              value: +!!a.grain,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.breakUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t, n = 1, r = 0) {
      let i = e.filter(e => (e.fade ?? 1) > .002 && (e.open > .001 || e.crater > .001 || e.heave > .001)).slice(0, 10),
        a = i.length > 0 && n > .002;
      if (this.mesh.visible = a, !a) return;
      let o = 1 / 0,
        c = -1 / 0,
        u = 1 / 0,
        d = -1 / 0;
      for (let e of i) {
        let t = e.radius * 1.3;
        o = Math.min(o, e.at.x - t), c = Math.max(c, e.at.x + t), u = Math.min(u, e.at.z - t), d = Math.max(d, e.at.z + t)
      }
      let f = {
          x: (o + c) / 2,
          z: (u + d) / 2
        },
        p = Math.max(c - o, d - u) / 2 + 4;
      this.geometry.positions = s(f, p, t, l).positions;
      let m = new Float32Array(40),
        h = new Float32Array(40),
        g = new Float32Array(10);
      i.forEach((e, t) => {
        m.set([e.at.x - f.x, e.at.z - f.z, e.radius, Math.max(0, Math.min(1, e.open))], t * 4), g[t] = Math.max(0, Math.min(1, e.fade ?? 1)), h.set([Math.max(0, Math.min(1, e.crater)), Math.max(0, Math.min(1, e.heave)), Math.max(0, Math.min(1, e.glow)), e.seed], t * 4)
      });
      let _ = this.u;
      _.uGrid = p, _.uPitA = m, _.uPitB = h, _.uPitFade = g, _.uCount = i.length, _.uFade = n, _.uTime = r
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  f as t
};
