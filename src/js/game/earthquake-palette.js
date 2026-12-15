import {
  R as e,
  a as t,
  w as n
} from "/js/engine/canvas-pool.js";
import {
  Aa as r,
  Ka as i,
  Pa as a,
  Ra as o,
  _o as s,
  bo as c,
  ja as l,
  ka as u,
  yo as d
} from "/js/rules/regions.js";
import {
  t as f
} from "/js/game/public-version.js";
import {
  t as p
} from "/js/game/arena-route.js";
import {
  DEFAULT_FLOOR,
  arenaImage,
  arenaLayers
} from "/js/game/arena-art.js";
import {
  qt as m
} from "/js/game/curves.js";
import {
  l as h,
  s as g
} from "/js/engine/filter.js";
import {
  S as _,
  _ as v,
  c as ee,
  d as y,
  f as te,
  g as ne,
  h as re,
  l as b,
  m as x,
  o as S,
  p as C,
  r as ie,
  s as w,
  u as T
} from "/js/game/ambush.js";
import {
  _ as ae,
  d as oe,
  g as se
} from "/js/game/textures.js";
import {
  n as ce
} from "/js/engine/canvas-renderer.js";
import {
  piezas as piezasNuevas
} from "/js/game/new-arenas-recipes.js";
import {
  a as le,
  i as ue,
  n as de,
  r as fe
} from "/js/game/index.js";
import {
  C as pe,
  I as E,
  S as me,
  _ as he,
  b as ge,
  c as D,
  d as _e,
  f as ve,
  g as ye,
  i as be,
  l as xe,
  m as Se,
  o as Ce,
  p as we,
  r as Te,
  s as Ee,
  u as De,
  v as Oe,
  x as ke,
  y as Ae
} from "/js/game/layers.js";
import {
  n as O
} from "/js/engine/color-mix.js";
var je = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uTexel;

void main() {
  vec2 uv = vUV;
  // calor: ondas lentas que corren en diagonal, de menos de un texel
  uv.x += sin(vUV.y * 37.0 + uTime * 1.7) * 0.55 * uTexel;
  uv.y += sin(vUV.x * 29.0 - uTime * 1.3) * 0.45 * uTexel;
  vec4 c = texture(uTexture, uv);
  float hot = clamp((c.r - c.b) * 2.2 - 0.7, 0.0, 1.0) * step(0.45, c.r);
  float pulso = 0.5 + 0.5 * sin(uTime * 1.1 + (vUV.x * 3.0 + vUV.y * 2.0) * 6.2831);
  float lento = 0.5 + 0.5 * sin(uTime * 0.37);
  vec3 col = c.rgb * (1.0 + hot * (0.06 + 0.12 * pulso + 0.05 * lento));
  col += hot * vec3(0.10, 0.035, 0.0) * pulso;
  finalColor = vec4(col, 1.0) * c.a;
}
`;

function Me(e) {
  let n = t.from({
      gl: {
        vertex: oe,
        fragment: je,
        name: `lava-piso`
      },
      resources: {
        uTexture: e.source,
        uSampler: e.source.style,
        lavaUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uTexel: {
            value: 1 / Math.max(1, e.width),
            type: `f32`
          }
        }
      }
    }),
    r = n.resources.lavaUniforms.uniforms;
  return {
    shader: n,
    avanzar(e) {
      r.uTime = (r.uTime + e) % 3600
    }
  }
}
var Ne = `#version 300 es
in vec2 aPosition;
in vec2 aUV;
in vec2 aWorld;
out vec2 vUV;
out vec2 vWorld;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() {
  mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
  gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
  vUV = aUV;
  vWorld = aWorld;
}
`,
  Pe = `#version 300 es
precision highp float;
in vec2 vUV;
in vec2 vWorld;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uTexel;
uniform vec2 uMedidas;

// ruido de valor que se repite cada n celdas: la baldosa empalma consigo misma (sin costura cada 200 u)
float hashw(vec2 i, float n) { i = mod(i, n); return fract(sin(dot(i, vec2(12.9898, 78.233))) * 43758.5453); }
float noisew(vec2 p, float n) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hashw(i, n), hashw(i + vec2(1.0, 0.0), n), f.x), mix(hashw(i + vec2(0.0, 1.0), n), hashw(i + vec2(1.0, 1.0), n), f.x), f.y);
}

const float TAU = 6.2831853;
const float ALCANCE = 20.0;
const vec3 ESPUMA_LEJOS = vec3(0.31, 0.58, 0.77);
const vec3 ESPUMA = vec3(0.62, 0.84, 0.94);
const vec3 CRESTA = vec3(0.92, 0.97, 1.0);

// la franja de espuma: d = distancia al borde más cercano (u), a = coordenada a lo largo de ese borde (u)
vec3 espuma(float d, float a, float lado, vec3 agua) {
  float dq = floor(d);
  float aq = floor(a);
  // dos olas que corren a lo largo del borde (cada borde con su fase), en sentidos distintos, más un vaivén lento
  float o1 = noisew(vec2(aq * 0.06 + uTime * 0.45 + lado * 7.0, lado * 3.0), 4096.0);
  float o2 = noisew(vec2(aq * 0.11 - uTime * 0.7 + lado * 11.0, lado * 5.0 + 2.5), 4096.0);
  float vaiven = 0.5 + 0.5 * sin(uTime * 1.1 + aq * 0.02 + lado * 1.7);
  float alcance = floor(5.0 + 7.0 * o1 + 4.0 * o2 * vaiven);
  float cresta = floor(2.0 + 3.0 * o2 + 2.0 * o1 * vaiven);
  if (dq >= alcance) return agua;
  // burbujas sueltas en la franja: puntos que titilan (una celda de texel, 6 veces por segundo)
  float chispa = hashw(vec2(aq, dq + floor(uTime * 6.0) * 31.0), 8192.0);
  if (dq < cresta || chispa > 0.86) return CRESTA;
  if (dq < alcance - 3.0 || chispa > 0.7) return ESPUMA;
  return ESPUMA_LEJOS;
}

void main() {
  // la grilla de texeles de la baldosa: todo se decide por texel, así no se ablanda
  float lado = 1.0 / uTexel;
  vec2 t = floor(vUV * lado) + 0.5;
  // ondas con un número entero de vueltas por baldosa (empalman), que corren lento en diagonal
  vec2 ola = vec2(sin(t.y * TAU * 3.0 / lado + uTime * 0.9), sin(t.x * TAU * 2.0 / lado - uTime * 0.7));
  vec4 c = texture(uTexture, fract(t / lado + ola * 1.5 * uTexel));
  // reflejos: dos capas de ruido que se cruzan, cortadas en escalones
  vec2 a = t / lado * 12.0 + vec2(uTime * 0.18, uTime * 0.07);
  vec2 b = t / lado * 18.0 - vec2(uTime * 0.05, uTime * 0.16);
  float r = noisew(a, 12.0) * noisew(b, 18.0);
  float brillo = step(0.36, r) * 0.08 + step(0.5, r) * 0.1;
  float pulso = 0.5 + 0.5 * sin(uTime * 0.6 + (vUV.x + vUV.y) * TAU);
  vec3 col = c.rgb + brillo * vec3(0.45, 0.75, 1.0) + pulso * 0.015;
  // espuma contra el borde más cercano: los de los costados (x) o los del frente y el fondo (z)
  float dx = min(vWorld.x + uMedidas.x, uMedidas.x - vWorld.x);
  float dz = min(vWorld.y, uMedidas.y - vWorld.y);
  if (min(dx, dz) < ALCANCE) {
    bool costado = dx < dz;
    float lado2 = costado ? (vWorld.x < 0.0 ? 0.0 : 1.0) : (vWorld.y < uMedidas.y * 0.5 ? 2.0 : 3.0);
    col = espuma(costado ? dx : dz, costado ? vWorld.y : vWorld.x, lado2, col);
  }
  finalColor = vec4(col, 1.0) * c.a;
}
`;

var PRAgua_Ve = `#version 300 es
in vec2 aPosition;
in vec2 aUV;
in vec2 aWorld;
out vec2 vUV;
out vec2 vWorld;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() {
  mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
  gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
  vUV = aUV;
  vWorld = aWorld;
}
`,
  PRAgua_He = `#version 300 es
precision highp float;
in vec2 vUV;
in vec2 vWorld;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uTexel;
uniform vec2 uMedidas;
// los remolinos: (x, z, radio, ojo) en u de mundo; los que sobran, en cero
uniform vec4 uRemolino0;
uniform vec4 uRemolino1;
uniform vec4 uRemolino2;
uniform float uRemolinos;

// ruido de valor que se repite cada n celdas: la baldosa empalma consigo misma (sin costura cada 200 u)
float hashw(vec2 i, float n) { i = mod(i, n); return fract(sin(dot(i, vec2(12.9898, 78.233))) * 43758.5453); }
float noisew(vec2 p, float n) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hashw(i, n), hashw(i + vec2(1.0, 0.0), n), f.x), mix(hashw(i + vec2(0.0, 1.0), n), hashw(i + vec2(1.0, 1.0), n), f.x), f.y);
}

const float TAU = 6.2831853;
const float ALCANCE = 20.0;
const vec3 ESPUMA_LEJOS = vec3(0.31, 0.58, 0.77);
const vec3 ESPUMA = vec3(0.62, 0.84, 0.94);
const vec3 CRESTA = vec3(0.92, 0.97, 1.0);

const vec3 SOMBRA_REMOLINO = vec3(0.12, 0.32, 0.52);
const vec3 HONDO = vec3(0.04, 0.13, 0.25);

vec4 remolino(int i) { return i == 0 ? uRemolino0 : i == 1 ? uRemolino1 : uRemolino2; }

// 0 afuera, 1 en el ojo: lo que tira el remolino r en w (la misma rampa que world/remolino.ts)
float fuerzaDe(vec4 r, float d) { return clamp((r.z - d) / max(1.0, r.z - r.w), 0.0, 1.0); }

// el temblor de la lectura de la baldosa: anillos que corren hacia el ojo, de costado (en texeles)
vec2 temblor(vec2 w) {
  vec2 o = vec2(0.0);
  for (int i = 0; i < 3; i++) {
    if (float(i) >= uRemolinos) break;
    vec4 r = remolino(i);
    vec2 v = w - r.xy;
    float d = length(v);
    float k = fuerzaDe(r, d);
    if (k <= 0.0 || d < 0.5) continue;
    o += vec2(-v.y, v.x) / d * k * 1.5 * sin(d * 0.35 + uTime * 4.0);
  }
  return o;
}

vec3 pintarRemolino(vec4 r, vec2 w, vec3 col) {
  vec2 v = w - r.xy;
  float d = length(v);
  if (d >= r.z + 2.5) return col;
  float k = fuerzaDe(r, d);
  float a = atan(v.y, v.x);
  // el agua se hunde hacia el ojo, en cuatro escalones
  col = mix(col, SOMBRA_REMOLINO, floor(k * k * 4.0) / 4.0 * 0.6);
  // tres brazos de espuma en espiral que giran antihorario y se cierran hacia adentro
  float brazo = fract(a * 3.0 / TAU + d * 0.05 - uTime * 0.55);
  float ancho = 0.08 + 0.14 * k;
  if (d >= r.w && d < r.z - 1.0 && brazo < ancho) col = brazo < ancho * 0.4 ? CRESTA : ESPUMA;
  // el ojo: hondo y oscuro, con un anillo de espuma que gira justo en su borde
  if (d < r.w) col = d < r.w * 0.6 ? HONDO : mix(HONDO, SOMBRA_REMOLINO, 0.5);
  if (abs(d - r.w) < 1.0 && fract(a * 4.0 / TAU - uTime * 0.9) < 0.5) col = ESPUMA;
  // el labio del borde respira
  float labio = r.z - d + 1.2 * sin(a * 5.0 + uTime * 1.3);
  if (labio > -1.0 && labio < 1.2) col = ESPUMA_LEJOS;
  // seis gotas de cresta que caen en espiral hasta el ojo
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float s = fract(uTime * 0.3 + fi / 6.0);
    float rd = mix(r.z - 2.0, r.w, s * s);
    float ad = fi * TAU / 6.0 + s * TAU * 0.9 + uTime * 0.2;
    vec2 g = floor(r.xy + rd * vec2(cos(ad), sin(ad))) + 0.5;
    if (abs(w.x - g.x) < 1.0 && abs(w.y - g.y) < 1.0) col = CRESTA;
  }
  return col;
}

// la franja de espuma: d = distancia al borde más cercano (u), a = coordenada a lo largo de ese borde (u)
vec3 espuma(float d, float a, float lado, vec3 agua) {
  float dq = floor(d);
  float aq = floor(a);
  // dos olas que corren a lo largo del borde (cada borde con su fase), en sentidos distintos, más un vaivén lento
  float o1 = noisew(vec2(aq * 0.06 + uTime * 0.45 + lado * 7.0, lado * 3.0), 4096.0);
  float o2 = noisew(vec2(aq * 0.11 - uTime * 0.7 + lado * 11.0, lado * 5.0 + 2.5), 4096.0);
  float vaiven = 0.5 + 0.5 * sin(uTime * 1.1 + aq * 0.02 + lado * 1.7);
  float alcance = floor(5.0 + 7.0 * o1 + 4.0 * o2 * vaiven);
  float cresta = floor(2.0 + 3.0 * o2 + 2.0 * o1 * vaiven);
  if (dq >= alcance) return agua;
  // burbujas sueltas en la franja: puntos que titilan (una celda de texel, 6 veces por segundo)
  float chispa = hashw(vec2(aq, dq + floor(uTime * 6.0) * 31.0), 8192.0);
  if (dq < cresta || chispa > 0.86) return CRESTA;
  if (dq < alcance - 3.0 || chispa > 0.7) return ESPUMA;
  return ESPUMA_LEJOS;
}

void main() {
  // la grilla de texeles de la baldosa: todo se decide por texel, así no se ablanda
  float lado = 1.0 / uTexel;
  vec2 t = floor(vUV * lado) + 0.5;
  // ondas con un número entero de vueltas por baldosa (empalman), que corren lento en diagonal
  vec2 ola = vec2(sin(t.y * TAU * 3.0 / lado + uTime * 0.9), sin(t.x * TAU * 2.0 / lado - uTime * 0.7));
  vec2 w = floor(vWorld) + 0.5;
  vec2 giro = uRemolinos > 0.0 ? temblor(w) : vec2(0.0);
  vec4 c = texture(uTexture, fract(t / lado + (ola * 1.5 + giro) * uTexel));
  // reflejos: dos capas de ruido que se cruzan, cortadas en escalones
  vec2 a = t / lado * 12.0 + vec2(uTime * 0.18, uTime * 0.07);
  vec2 b = t / lado * 18.0 - vec2(uTime * 0.05, uTime * 0.16);
  float r = noisew(a, 12.0) * noisew(b, 18.0);
  float brillo = step(0.36, r) * 0.08 + step(0.5, r) * 0.1;
  float pulso = 0.5 + 0.5 * sin(uTime * 0.6 + (vUV.x + vUV.y) * TAU);
  vec3 col = c.rgb + brillo * vec3(0.45, 0.75, 1.0) + pulso * 0.015;
  for (int i = 0; i < 3; i++) {
    if (float(i) >= uRemolinos) break;
    col = pintarRemolino(remolino(i), w, col);
  }
  // espuma contra el borde más cercano: los de los costados (x) o los del frente y el fondo (z)
  float dx = min(vWorld.x + uMedidas.x, uMedidas.x - vWorld.x);
  float dz = min(vWorld.y, uMedidas.y - vWorld.y);
  if (min(dx, dz) < ALCANCE) {
    bool costado = dx < dz;
    float lado2 = costado ? (vWorld.x < 0.0 ? 0.0 : 1.0) : (vWorld.y < uMedidas.y * 0.5 ? 2.0 : 3.0);
    col = espuma(costado ? dx : dz, costado ? vWorld.y : vWorld.x, lado2, col);
  }
  finalColor = vec4(col, 1.0) * c.a;
}
`,
  PRAgua_Ue = 3;

function PRAgua_We(e) {
  let t = e.flatMap(e => e.tipo === `remolino` && e.forma.forma === `circulo` ? [new Float32Array([e.forma.x, e.forma.z, e.forma.radio, e.ojo ?? 0])] : []).slice(0, PRAgua_Ue),
    n = Array.from({
      length: PRAgua_Ue
    }, (e, n) => t[n] ?? new Float32Array(4));
  return {
    cantidad: t.length,
    datos: n
  }
}

function PRAgua_Ge(e, n) {
  let r = PRAgua_We(n.obstaculos ?? []),
    i = t.from({
      gl: {
        vertex: PRAgua_Ve,
        fragment: PRAgua_He,
        name: `agua-piso`
      },
      resources: {
        uTexture: e.source,
        uSampler: e.source.style,
        aguaUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uTexel: {
            value: 1 / Math.max(1, e.width),
            type: `f32`
          },
          uMedidas: {
            value: new Float32Array([n.halfWidth, n.depth]),
            type: `vec2<f32>`
          },
          uRemolino0: {
            value: r.datos[0],
            type: `vec4<f32>`
          },
          uRemolino1: {
            value: r.datos[1],
            type: `vec4<f32>`
          },
          uRemolino2: {
            value: r.datos[2],
            type: `vec4<f32>`
          },
          uRemolinos: {
            value: r.cantidad,
            type: `f32`
          }
        }
      }
    }),
    a = i.resources.aguaUniforms.uniforms;
  return {
    shader: i,
    avanzar(e) {
      a.uTime = (a.uTime + e) % 3600;
      if (n.orbitan) {
        window.__PR_REMOLINOS?.orbitar(n);
        let t = PRAgua_We(n.obstaculos ?? []);
        a.uRemolino0 = t.datos[0], a.uRemolino1 = t.datos[1], a.uRemolino2 = t.datos[2]
      }
    }
  }
}

function Fe(e, n) {
  return PRAgua_Ge(e, n);
}
var Ie = [3159595, 3883572, 4673342, 5528649],
  Le = [4603962, 5459011],
  Re = [6048822, 7100992, 4865582],
  ze = 960;

function Be(e) {
  return e.obstaculos.filter(e => e.tipo === `muro` && e.forma.forma === `capsula`).map(e => {
    let t = v(e.forma);
    return {
      centro: o(e.forma),
      ancho: t.xMax - t.xMin
    }
  })
}

function Ve(e) {
  let t = E(0, e),
    n = E(1, e),
    r = [t, {
      x: -120,
      z: 252
    }, {
      x: 0,
      z: 228
    }, {
      x: 140,
      z: 246
    }, n],
    i = r.slice(1).map((e, n) => ({
      a: r[n] ?? t,
      b: e,
      ancho: 20
    })),
    a = e => r.reduce((t, n) => Math.hypot(n.x - e.x, n.z - e.z) < Math.hypot(t.x - e.x, t.z - e.z) ? n : t, t),
    o = Be(e).map(e => {
      let t = {
        x: e.centro.x,
        z: e.centro.z - 20
      };
      return {
        a: a(t),
        b: t,
        ancho: 13
      }
    }),
    s = e.obstaculos.find(e => e.tipo === `muro` && e.forma.forma === `rect`),
    c = s && s.forma.forma === `rect` ? [{
      a: r[3] ?? n,
      b: {
        x: (s.forma.xMin + s.forma.xMax) / 2,
        z: s.forma.zMin - 6
      },
      ancho: 15
    }] : [];
  return [...i, ...o, ...c]
}

function He(e) {
  let t = Math.round(e.halfWidth * 2),
    n = Math.round(e.depth),
    r = T(t, n),
    i = We(r, e, Ve(e));
  return Ge(r, i), Ke(r, i), {
    lienzo: r,
    x0: -e.halfWidth,
    zMax: e.depth
  }
}

function Ue(e, t) {
  let n = 0;
  for (let r of e) n = Math.max(n, 1 - we(t.x, t.z, r.a.x, r.a.z, r.b.x, r.b.z) / r.ancho);
  return n
}

function We(e, t, n) {
  let r = new Uint8Array(e.ancho * e.alto),
    i = w(52800, ze, 70, 2),
    a = w(52801, ze, 18, 3),
    o = w(52802, ze, 14, 2);
  for (let s = 0; s < e.alto; s++)
    for (let c = 0; c < e.ancho; c++) {
      let l = Se(t, c, s),
        u = Math.max(0, Ue(n, {
          x: l.x,
          z: l.z + (i(c, s) - .5) * 30
        }));
      r[s * e.ancho + c] = Math.round(u * 255), !(u <= 0) && (Math.min(.9, u ** .7 * (.55 + a(c, s) * .8)) <= x(c, s) || y(e, c, s, o(c, s) + (x(c, s) - .5) * .2 < .5 ? Le[0] : Le[1]))
    }
  return r
}

function Ge(e, t) {
  let n = w(52816, ze, 64, 3),
    r = w(52817, ze, 22, 2);
  for (let i = 0; i < e.alto; i++)
    for (let a = 0; a < e.ancho; a++) {
      let o = (t[i * e.ancho + a] ?? 0) / 255,
        s = (n(a, i) - .42) * 3.2 - o * 2.4;
      if (s <= x(a, i)) continue;
      let c = r(a, i) * .6 + Math.min(1, s) * .25,
        l = S(a, Math.floor((i + (a & 1)) / 2), 52818);
      y(e, a, i, C(Ie, l < .08 ? .95 : l > .93 ? .02 : c, a, i))
    }
}

function Ke(e, t) {
  let n = m(52832);
  for (let r = 0; r < 420; r++) {
    let r = 3 + Math.floor(n() * (e.ancho - 6)),
      i = 3 + Math.floor(n() * (e.alto - 6)),
      a = Re[Math.floor(n() * Re.length)] ?? Re[0],
      o = n() < .5;
    (t[i * e.ancho + r] ?? 0) > 120 && n() < .75 || (y(e, r, i, a), y(e, r + 1, i, a), o ? y(e, r + 2, i - 1, Re[2]) : y(e, r, i + 1, Re[2]))
  }
}
var qe = {
    ancho: 14,
    alto: 16
  },
  Je = {
    luz: 15526134,
    sombra: 12630234,
    contorno: 9340596,
    ojo: 2761792
  };

function Ye(e) {
  let {
    ancho: t,
    alto: n
  } = qe, r = T(t, n), i = t / 2, a = (t, r) => {
    let a = t + .5 - i;
    if (r + .5 < 7) return a * a + (r + .5 - 7) ** 2 <= 36;
    let o = n - 2 + (Math.floor((t + e * 2) / 2) % 2 == 0 ? 0 : -2);
    return Math.abs(a) <= 6 - (r > n - 5 ? .5 : 0) && r < o
  };
  for (let e = 0; e < n; e++)
    for (let n = 0; n < t; n++) {
      if (!a(n, e)) continue;
      let t = !a(n - 1, e) || !a(n + 1, e) || !a(n, e - 1) || !a(n, e + 1);
      y(r, n, e, t ? Je.contorno : n + .5 > i + 2 ? Je.sombra : Je.luz)
    }
  for (let e of [-3, 1])
    for (let t = 6; t <= 8; t++)
      for (let n = 0; n < 2; n++) y(r, i + e + n, t, Je.ojo);
  return r
}

function Xe() {
  let e = T(128, 128),
    t = [w(47008, 128, 32, 3), w(47009, 128, 32, 3), w(47010, 128, 16, 2)];
  for (let n = 0; n < 128; n++)
    for (let r = 0; r < 128; r++) {
      let [i, a, o] = t.map(e => Math.round(Math.min(1, Math.max(0, e(r, n))) * 255));
      y(e, r, n, (i ?? 0) << 16 | (a ?? 0) << 8 | (o ?? 0))
    }
  return e
}
var Ze = 150;

function Qe(e, t) {
  if (e.forma.forma === `circulo`) return `centro`;
  let n = o(e.forma);
  return Math.hypot(n.x, n.z - t.depth / 2) < Ze ? `petalo` : `anillo`
}
var $e = {
    centro: [{
      petalo: 15911242,
      sombra: 12619818,
      ojo: 8012824
    }, {
      petalo: 15768126,
      sombra: 12347942,
      ojo: 6961172
    }],
    petalo: [{
      petalo: 15764662,
      sombra: 12344970,
      ojo: 16178296
    }, {
      petalo: 14176398,
      sombra: 10236006,
      ojo: 16178296
    }],
    anillo: [{
      petalo: 15920870,
      sombra: 12367044,
      ojo: 15254602
    }, {
      petalo: 12099810,
      sombra: 8679604,
      ojo: 15917200
    }]
  },
  et = [`centro`, `petalo`, `anillo`].flatMap(e => $e[e].flatMap(t => Array.from({
    length: 3
  }, (n, r) => ({
    parte: e,
    color: t,
    forma: r
  }))));

function tt(e, t, n) {
  return et.findIndex(r => r.parte === e && r.color === $e[e][t % $e[e].length] && r.forma === n % 3)
}
var nt = [1919519, 2777384, 3897906, 5937730],
  rt = [9337954, 11573880, 13482132, 15128244],
  it = 7233096,
  at = {
    claro: 10902076,
    oscuro: 8667692,
    junta: 5910050
  },
  ot = [2759186, 3810840, 4862496, 6045736],
  st = {
    ancho: 40,
    color: 11063408,
    alfa: 34,
    ruido: 14
  },
  ct = {
    color: 1454095,
    alfa: 120
  },
  k = {
    borde: 3,
    frente: 4,
    sombra: 3,
    juntaCada: 7
  },
  lt = k.frente + k.sombra + 3;

function ut(e, t, n, r) {
  let i = new Float32Array(n * r).fill(1 / 0),
    a = new Int16Array(n * r).fill(-1);
  return t.forEach((t, o) => {
    let s = v(t.forma),
      c = Math.max(0, Math.floor(s.xMin + e.halfWidth - lt)),
      l = Math.min(n - 1, Math.ceil(s.xMax + e.halfWidth + lt)),
      u = Math.max(0, Math.floor(e.depth - s.zMax - lt)),
      d = Math.min(r - 1, Math.ceil(e.depth - s.zMin + lt));
    for (let r = u; r <= d; r++)
      for (let s = c; s <= l; s++) {
        let c = r * n + s,
          l = D(t.forma, Se(e, s, r));
        l < (i[c] ?? 1 / 0) && (i[c] = l, a[c] = o)
      }
  }), {
    d: i,
    cual: a
  }
}

function dt(e, t) {
  if (e.forma === `circulo`) return (Math.atan2(t.z - e.z, t.x - e.x) + Math.PI) * e.radio;
  if (e.forma !== `capsula`) return t.x + t.z;
  let n = e.x2 - e.x1,
    r = e.z2 - e.z1,
    i = Math.hypot(n, r),
    a = ((t.x - e.x1) * n + (t.z - e.z1) * r) / Math.max(1e-9, i * i);
  if (a > 0 && a < 1) return a * i + ((t.x - e.x1) * r - (t.z - e.z1) * n > 0 ? 1e3 : 0);
  let o = a <= 0 ? {
    x: e.x1,
    z: e.z1
  } : {
    x: e.x2,
    z: e.z2
  };
  return 2e3 + (Math.atan2(t.z - o.z, t.x - o.x) + Math.PI) * e.radio
}

function ft(e) {
  let t = e.obstaculos.filter(e => e.tipo === `cantero`);
  if (t.length === 0) return null;
  let n = Math.round(e.halfWidth * 2),
    r = Math.round(e.depth),
    i = T(n, r),
    a = w(31296, 960, 40, 2),
    o = w(31297, 960, 6, 2),
    s = ut(e, t, n, r),
    c = (e, t) => e >= 0 && t >= 0 && e < n && t < r && (s.d[t * n + e] ?? 1 / 0) < 0;
  for (let l = 0; l < r; l++)
    for (let r = 0; r < n; r++) {
      let u = l * n + r,
        d = s.d[u] ?? 1 / 0,
        f = t[s.cual[u] ?? -1];
      d >= 0 || !f ? (d > lt || !mt(i, r, l, c)) && pt(i, r, l, a) : d > -k.borde ? ht(i, r, l, Se(e, r, l), f.forma) : gt(i, r, l, o(r, l))
    }
  return {
    lienzo: i,
    x0: -e.halfWidth,
    zMax: e.depth
  }
}

function pt(e, t, n, r) {
  Math.floor(t / st.ancho) % 2 != 0 && y(e, t, n, st.color, Math.round(st.alfa + (r(t, n) - .5) * st.ruido))
}

function mt(e, t, n, r) {
  for (let i = 1; i <= k.frente; i++) {
    if (!r(t, n - i)) continue;
    let a = Math.floor((i - 1) / 2),
      o = (i - 1) % 2 == 1 || (t + a * 3) % 6 == 0;
    return y(e, t, n, o ? at.junta : i === k.frente || S(t, n, 31298) < .2 ? at.oscuro : at.claro), !0
  }
  for (let i = 1; i <= k.sombra; i++)
    if (r(t - i, n - i - k.frente) || r(t - i, n - k.frente)) return y(e, t, n, ct.color, Math.round(ct.alfa * (1 - (i - 1) / k.sombra))), !0;
  return !1
}

function ht(e, t, n, r, i) {
  let a = .75,
    o = D(i, {
      x: r.x + a,
      z: r.z
    }) - D(i, {
      x: r.x - a,
      z: r.z
    }),
    s = D(i, {
      x: r.x,
      z: r.z + a
    }) - D(i, {
      x: r.x,
      z: r.z - a
    }),
    c = Math.hypot(o, s) || 1,
    l = (-o + s) / (c * Math.SQRT2);
  dt(i, r) % k.juntaCada < 1 ? y(e, t, n, it) : y(e, t, n, C(rt, .45 + l * .45 + (S(t, n, 31299) - .5) * .15, t, n))
}

function gt(e, t, n, r) {
  let i = S(t, n, 31300);
  i < .3 ? y(e, t, n, C(nt, .15 + r * .5, t, n)) : y(e, t, n, C(ot, r * .85 + (i > .93 ? .2 : 0), t, n))
}
var _t = {
  ancho: 11,
  alto: 10
};

function vt(e) {
  let t = et[e] ?? et[0];
  if (!t) throw Error(window.PR_CONSOLA.texto(`jardinSinMatas`));
  let n = T(_t.ancho, _t.alto),
    r = m(31312 + e * 97),
    i = _t.alto - 1,
    a = Math.floor(_t.ancho / 2);
  for (let e of [-4, -3, -2, -1, 0, 1, 2, 3, 4]) {
    let t = 1 + Math.floor(r() * (4 - Math.abs(e) * .5));
    for (let r = 0; r < t; r++) y(n, a + e + (r > 1 ? Math.sign(e) : 0), i - r, nt[Math.min(3, r + +(e < 0))] ?? nt[0])
  }
  let o = t.forma === 0 ? [
    [-2, 5],
    [2, 6]
  ] : t.forma === 1 ? [
    [0, 7],
    [-3, 4],
    [3, 4]
  ] : [
    [-1, 6],
    [3, 5]
  ];
  for (let [e, r] of o) {
    let o = a + e,
      s = i - r;
    for (let e = s + 1; e < i - 1; e++) y(n, o, e, nt[1]);
    y(n, o, s - 1, t.color.petalo), y(n, o - 1, s, t.color.petalo), y(n, o + 1, s, t.color.sombra), y(n, o, s + 1, t.color.sombra), y(n, o, s, t.color.ojo)
  }
  return n
}

function yt(e, t, n) {
  let r = e.forma;
  if (r.forma !== `circulo` && r.forma !== `capsula`) return [];
  let i = m(n),
    a = r.radio,
    o = r.forma === `circulo` ? [r.x] : [r.x1, r.x2],
    s = r.forma === `circulo` ? [r.z] : [r.z1, r.z2],
    c = [],
    l = 0;
  for (let e = Math.min(...s) - a; e <= Math.max(...s) + a; e += t * .8, l++)
    for (let n = Math.min(...o) - a + l % 2 * (t / 2); n <= Math.max(...o) + a; n += t) {
      let a = {
        x: n + (i() - .5) * t * .5,
        z: e + (i() - .5) * t * .4
      };
      D(r, a) < -(k.borde + 1.5) && c.push(a)
    }
  return c
}
var A = {
    periodo: 20,
    flecha: 4,
    respiro: 3,
    marco: 3,
    rodillo: 2,
    remache: 10,
    liston: 6
  },
  j = {
    marco: 2895926,
    biselMarco: 6186608,
    remache: 12897494,
    sombraRemache: 1382170,
    rodillo: 4672854,
    bordeRodillo: 2303531,
    banda: 2040358,
    liston: 1382170,
    flecha: 15919826,
    cantoFlecha: 9735288
  };

function bt(e, t, n) {
  let r = Math.abs(t - (n - 1) / 2);
  if (r > (n - 2 * A.marco) / 2 - A.respiro) return -1;
  let i = A.periodo,
    a = ((e + Math.floor(r)) % i + i) % i;
  return a < A.flecha ? a : -1
}

function xt(e, t, n, r) {
  let i = e - n,
    a = bt(i, t, r);
  if (a === 0) return j.cantoFlecha;
  if (a > 0) return j.flecha;
  let o = A.liston;
  return (i % o + o) % o === 0 ? j.liston : j.banda
}

function St(e, t) {
  if (t !== 1) return j.marco;
  let n = A.remache;
  return e >= 3 && ((e - 3) % n == 0 || (e - 4) % n == 0) ? (e - 3) % n == 0 ? j.remache : j.sombraRemache : j.biselMarco
}

function Ct(e, t) {
  let {
    periodo: n,
    marco: r,
    rodillo: i
  } = A, a = T(e, t * n);
  for (let o = 0; o < n; o++)
    for (let n = 0; n < t; n++)
      for (let s = 0; s < e; s++) {
        let c = n < r ? n : t - 1 - n,
          l;
        l = c < r ? St(s, c) : s < i || s >= e - i ? s === 0 || s === e - 1 ? j.bordeRodillo : j.rodillo : xt(s, n, o, t), y(a, s, o * t + n, l)
      }
  return a
}
var wt = {
    lado: 40,
    dientes: 10,
    agujeros: 5,
    cuadros: 12,
    foso: 19.5,
    punta: 18,
    raiz: 14,
    cubo: 6,
    bulon: 2.5,
    agujero: {
      a: 9.5,
      r: 2.3
    }
  },
  Tt = [4073996, 8018460, 11569716, 14466146],
  Et = 987412,
  Dt = 10466504;

function Ot(e) {
  let t = wt,
    n = 2 * Math.PI / t.dientes,
    r = (e % n + n) % n / n,
    i = Math.abs(r - .5) * 2;
  return i < .36 ? t.punta : i > .64 ? t.raiz : t.punta - (i - .36) / .28 * (t.punta - t.raiz)
}

function kt(e, t, n, r, i) {
  let a = wt,
    o = Math.hypot(e, t);
  if (o > a.foso) return null;
  let s = Ot(Math.atan2(t, e) - n);
  if (o > s) return Et;
  if (o <= a.bulon) return Dt;
  for (let r = 0; r < a.agujeros; r++) {
    let i = n + r * 2 * Math.PI / a.agujeros;
    if (Math.hypot(e - Math.cos(i) * a.agujero.a, t - Math.sin(i) * a.agujero.a) <= a.agujero.r) return Et
  }
  let c = .5 - .22 * ((e + t) / a.foso),
    l = o > s - 1.2 ? .22 : Math.abs(o - a.cubo) < .7 ? .3 : o < a.cubo ? .12 : 0;
  return C(Tt, c + l, r, i, .4)
}

function At() {
  let e = wt,
    t = T(e.lado, e.lado * e.cuadros),
    n = (e.lado - 1) / 2;
  for (let r = 0; r < e.cuadros; r++) {
    let i = r / e.cuadros * (2 * Math.PI / e.agujeros);
    for (let a = 0; a < e.lado; a++)
      for (let o = 0; o < e.lado; o++) {
        let s = kt(o - n, a - n, i, o, a);
        s !== null && y(t, o, r * e.lado + a, s)
      }
  }
  return t
}
var jt = {
    alto: 10,
    periodo: 20,
    cordon: 2
  },
  M = {
    canto: 9417420,
    cordon: 2501684,
    sombra: 1316893,
    diagonal: 3291716,
    remache: 6977672
  };

function Mt() {
  let e = jt,
    t = T(e.periodo, e.alto);
  for (let n = 0; n < e.periodo; n++) y(t, n, 0, M.canto), y(t, n, 1, M.cordon), y(t, n, e.alto - 2, M.cordon), y(t, n, e.alto - 1, M.sombra);
  let n = e.periodo / 2,
    r = e.alto - 2 * e.cordon;
  for (let i = 0; i < r; i++) {
    let a = e.cordon + i,
      o = (i + .5) / r;
    for (let r of [Math.floor(o * n), Math.floor(e.periodo - 1 - o * n)]) y(t, r, a, M.diagonal), y(t, r + 1, a, M.sombra)
  }
  return y(t, 0, 1, M.remache), y(t, n, e.alto - 2, M.remache), t
}
var Nt = [329483, 659223, 1120549, 1713203],
  Pt = [1053980, 1909806, 2831166, 3818576],
  Ft = {
    claro: 11056065,
    medio: 8226967
  },
  It = {
    luz: 9082533,
    sombra: 2501685
  },
  Lt = 16,
  N = {
    desde: 3,
    hasta: 18,
    densidad: .1
  },
  Rt = 70,
  zt = {
    Firme: 0,
    Hoyo: 1
  },
  Bt = new WeakMap;

function Vt(e) {
  let t = Bt.get(e);
  if (t) return t;
  let n = Ht(e);
  return Bt.set(e, n), n
}

function Ht(e) {
  let t = Math.round(e.halfWidth * 2),
    n = Math.round(e.depth),
    r = -e.halfWidth,
    i = e.obstaculos.filter(e => e.tipo === `hoyo`).map(e => e.forma),
    a = new Uint8Array(t * n),
    o = new Float32Array(t * n).fill(N.hasta + 1),
    s = i.map(v);
  for (let c = 0; c < n; c++)
    for (let n = 0; n < t; n++) {
      let l = {
          x: r + n + .5,
          z: e.depth - c - .5
        },
        u = 1 / 0;
      i.forEach((e, t) => {
        let n = s[t];
        n && (l.x < n.xMin - N.hasta - 1 || l.x > n.xMax + N.hasta + 1 || l.z < n.zMin - N.hasta - 1 || l.z > n.zMax + N.hasta + 1) || (u = Math.min(u, D(e, l)))
      }), u < 0 && (a[c * t + n] = zt.Hoyo), o[c * t + n] = Math.max(0, Math.min(N.hasta + 1, u))
    }
  return {
    ancho: t,
    alto: n,
    x0: r,
    piso: a,
    orilla: o
  }
}

function Ut(e) {
  if (!e.obstaculos.some(e => e.tipo === `hoyo`)) return null;
  let t = Vt(e),
    n = T(t.ancho, t.alto);
  for (let r = 0; r < t.ancho; r++) {
    let i = 1 / 0;
    for (let a = 0; a < t.alto; a++) {
      let o = a * t.ancho + r;
      t.piso[o] === zt.Hoyo ? (i++, i <= Lt ? Gt(n, r, a, i / Lt) : Wt(n, r, a, t, e)) : (i = 0, Kt(n, r, a, t.orilla[o] ?? 1 / 0))
    }
  }
  return {
    lienzo: n,
    x0: t.x0,
    zMax: e.depth
  }
}

function Wt(e, t, n, r, i) {
  let a = {
      x: r.x0 + t + .5,
      z: i.depth - n - .5
    },
    o = 0;
  for (let e of i.obstaculos) e.tipo === `hoyo` && (o = Math.max(o, -D(e.forma, a)));
  let s = Math.max(0, 1 - o / Rt),
    c = (S(t >> 2, n >> 3, 43797) - .5) * .12;
  y(e, t, n, C(Nt, .08 + s * .62 + c, t, n, .8))
}

function Gt(e, t, n, r) {
  let i = (S(t >> 3, n >> 1, 50341) - .5) * .25,
    a = S(t, n >> 2, 50342) < .06 ? -.3 : 0;
  y(e, t, n, C(Pt, .85 - r * .8 + i + a, t, n, .7))
}

function Kt(e, t, n, r) {
  if (r < 1.5) {
    y(e, t, n, Ft.claro);
    return
  }
  if (r < 2.5) {
    S(t, n, 61712) < .7 && y(e, t, n, Ft.medio);
    return
  }
  if (r < N.desde || r > N.hasta) return;
  let i = t >> 2,
    a = n >> 2,
    o = N.densidad * (1.6 - r / N.hasta);
  if (S(i, a, 40535) >= o) return;
  let s = (t & 3) - 1,
    c = (n & 3) - 1;
  s < 0 || c < 0 || s > 1 || c > 1 || y(e, t, n, s + c === 0 ? It.luz : s + c === 2 ? It.sombra : Ft.medio)
}

function qt(e) {
  let t = e.obstaculos.filter(e => e.tipo === `hoyo`).map(e => v(e.forma));
  if (t.length === 0) return null;
  let n = Vt(e),
    r = Math.max(-e.halfWidth, Math.floor(Math.min(...t.map(e => e.xMin)))),
    i = Math.min(e.halfWidth, Math.ceil(Math.max(...t.map(e => e.xMax)))),
    a = Math.max(0, Math.floor(Math.min(...t.map(e => e.zMin)))),
    o = Math.min(e.depth, Math.ceil(Math.max(...t.map(e => e.zMax)))),
    s = T(i - r, o - a),
    c = Math.round(r - n.x0),
    l = Math.round(e.depth - o);
  for (let e = 0; e < s.ancho; e++) {
    let t = 1 / 0;
    for (let r = 0; r < s.alto; r++) {
      let i = (r + l) * n.ancho + e + c;
      n.piso[i] === zt.Hoyo ? (t++, y(s, e, r, 16777215, t <= Lt ? 110 : 255)) : t = 0
    }
  }
  return {
    lienzo: s,
    x0: r,
    zMax: o
  }
}

function Jt() {
  let e = T(5, 3),
    t = [2902556, 4877866, 7246392, 10138704];
  for (let [n, r, i] of [
      [1, 0, .9],
      [2, 0, .8],
      [0, 1, .3],
      [1, 1, .55],
      [2, 1, .5],
      [3, 1, .6],
      [4, 1, .1],
      [1, 2, .4],
      [2, 2, .35]
    ]) y(e, n, r, C(t, i, n, r, 0));
  return e
}
var Yt = 8,
  Xt = {
    cada: 12,
    min: 12,
    max: 28
  },
  P = {
    desde: .24,
    hasta: .93,
    temblor: .035
  },
  Zt = {
    espiral: .1,
    marco: .03
  },
  Qt = .045,
  $t = .07,
  en = {
    alcance: 30,
    tira: .42
  },
  tn = .12;

function nn(e) {
  if (e.forma !== `circulo` && e.forma !== `capsula`) return null;
  let t = e.forma === `circulo` ? {
      x: e.x,
      z: e.z
    } : {
      x: (e.x1 + e.x2) / 2,
      z: (e.z1 + e.z2) / 2
    },
    n = m(Math.floor(Math.abs(t.x * 73 + t.z * 131)) + 7),
    r = e.forma === `capsula` ? 2 * Math.hypot(e.x2 - e.x1, e.z2 - e.z1) : 0,
    i = Math.max(Xt.min, Math.min(Xt.max, Math.round((Math.PI * 2 * e.radio + r) / Xt.cada))),
    a = n() * Math.PI * 2,
    o = Array.from({
      length: i
    }, (r, o) => F(e, t, a + (o + (n() - .5) * .5) / i * Math.PI * 2)),
    s = (e, n) => {
      let r = Math.floor(e),
        a = o[(r % i + i) % i] ?? t,
        s = o[((r + 1) % i + i) % i] ?? a,
        c = e - r,
        l = {
          x: a.x + (s.x - a.x) * c,
          z: a.z + (s.z - a.z) * c
        };
      return {
        x: t.x + (l.x - t.x) * n,
        z: t.z + (l.z - t.z) * n
      }
    },
    c = Math.max(...o.map(e => Math.hypot(e.x - t.x, e.z - t.z))),
    l = rn(i, Math.max(3, Math.round(c * (P.hasta - P.desde) / Yt)), s, t, n),
    u = o.flatMap((e, n) => [e, sn(e, o[(n + 1) % i] ?? e, t, Zt.marco)]),
    d = o.map((e, r) => {
      let i = s(r, .5),
        a = (n() - .5) * 2 * Qt;
      return [s(r, .05), {
        x: i.x - (e.z - t.z) * a,
        z: i.z + (e.x - t.x) * a
      }, e]
    }),
    f = [.06, .1, .15].map(e => o.map((t, r) => s(r, e * (.8 + n() * .4)))),
    p = l.filter((e, t) => t % 2 == 0),
    h = p.flatMap((e, t) => t > i && t < p.length - 1 && n() < $t ? [t] : []),
    g = h.flatMap(e => [an(p[e], p[e + 1], n), an(p[e + 1], p[e], n)]),
    _ = l.filter(() => n() < tn),
    v = p.filter((e, t) => t > i && n() < .08).slice(0, 6).map(e => ({
      en: e,
      color: Math.floor(n() * 4),
      giro: n() * Math.PI
    })),
    ee = n() < .6 ? s(Math.floor(n() * i), .45 + n() * .25) : null;
  return {
    centro: t,
    radios: d,
    espiral: l,
    rotos: h,
    sueltos: g,
    nudo: f,
    marco: u,
    zigzag: n() < .45 ? on(i, s, n) : [],
    gotas: _,
    hojas: v,
    presa: ee
  }
}

function rn(e, t, n, r, i) {
  let a = e * t,
    o = Array.from({
      length: a + 1
    }, (e, t) => {
      let r = P.desde + (P.hasta - P.desde) * t / a;
      return n(t, Math.min(P.hasta + .02, r + (i() - .5) * 2 * P.temblor))
    });
  return o.flatMap((e, t) => {
    let n = o[t + 1];
    return n ? [e, sn(e, n, r, Zt.espiral)] : [e]
  })
}

function an(e, t, n) {
  if (!e || !t) return [];
  let r = (t.x - e.x) * .3,
    i = (t.z - e.z) * .3,
    a = (n() < .5 ? -1 : 1) * (.6 + n() * .5);
  return [e, {
    x: e.x + r * .6,
    z: e.z + i * .6
  }, {
    x: e.x + r - i * a,
    z: e.z + i + r * a - 1.5
  }]
}

function on(e, t, n) {
  let r = Math.floor(n() * e);
  return [r, r + Math.round(e / 2)].map(e => Array.from({
    length: 9
  }, (n, r) => t(e + (r % 2 == 0 ? -.18 : .18), .16 + r * .045)))
}

function sn(e, t, n, r) {
  let i = {
      x: (e.x + t.x) / 2,
      z: (e.z + t.z) / 2
    },
    a = Math.hypot(n.x - i.x, n.z - i.z) || 1,
    o = Math.min(1, r * Math.hypot(t.x - e.x, t.z - e.z) / a);
  return {
    x: i.x + (n.x - i.x) * o,
    z: i.z + (n.z - i.z) * o
  }
}

function F(e, t, n, r = 1) {
  let i = Math.cos(n),
    a = Math.sin(n),
    o = 0,
    s = 400;
  for (let n = 0; n < 30; n++) {
    let n = (o + s) / 2;
    D(e, {
      x: t.x + i * n,
      z: t.z + a * n
    }) < -r ? o = n : s = n
  }
  return {
    x: t.x + i * o,
    z: t.z + a * o
  }
}

function cn(e, t) {
  let n = e.x,
    r = e.z;
  for (let i of t) {
    let t = Math.hypot(i.x - e.x, i.z - e.z);
    if (t >= en.alcance) continue;
    let a = en.tira * (1 - t / en.alcance) ** 2;
    n += (i.x - e.x) * a, r += (i.z - e.z) * a
  }
  return {
    x: n,
    z: r
  }
}
var ln = 64,
  un = 5,
  dn = Math.PI * 2 / 3,
  I = {
    distancia: 14,
    salidas: 40,
    muros: 10,
    telas: 8,
    orilla: 16,
    porTela: 2
  },
  fn = {
    distancia: 7,
    grupos: 4,
    salidas: 30
  },
  pn = {
    arbol: 14,
    tronco: 13,
    arbusto: 9,
    mata: 7,
    piedra: 1
  },
  mn = .32;

function hn(e) {
  let t = e.obstaculos.filter(e => e.tipo === `charco`).map(e => e.forma),
    n = e.obstaculos.filter(e => e.tipo === `muro`).map(e => e.forma),
    r = [0, 1].flatMap(t => [E(t, e), E(t, e, 0, 2), E(t, e, 1, 2)]),
    i = [],
    a = [],
    o = [],
    s = m(43457),
    c = a => Math.abs(a.x) < e.halfWidth - I.orilla && a.z > I.orilla && a.z < e.depth - I.orilla && r.every(e => Math.hypot(e.x - a.x, e.z - a.z) > I.salidas) && n.every(e => D(e, a) > I.muros) && t.every(e => D(e, a) > I.telas) && i.every(e => Math.hypot(e.en.x - a.x, e.en.z - a.z) > 22),
    l = t => Math.abs(t.x) < e.halfWidth - 8 && t.z > 8 && t.z < e.depth - 8 && r.every(e => Math.hypot(e.x - t.x, e.z - t.z) > fn.salidas) && n.every(e => D(e, t) > 4) && i.every(e => Math.hypot(e.en.x - t.x, e.en.z - t.z) > 14);
  return {
    anclas: t.map((e, t) => {
      let r = nn(e);
      if (!r) return [];
      let u = r.centro,
        d = n.flatMap(t => {
          let n = gn(t, u);
          return D(e, n.hasta) < ln ? [n] : []
        }).slice(0, 3);
      for (let t = 0; t < un && d.length < un; t++) {
        let t = _n(d.map(e => Math.atan2(e.hasta.z - u.z, e.hasta.x - u.x)));
        if (d.length >= 3 && t.ancho < dn) break;
        let n = d.filter(e => e.de === `arbusto`).length < I.porTela && d.length % 2 == 0 ? `arbusto` : `mata`;
        d.push(vn({
          t: e,
          c: u,
          ang: t.medio,
          quiere: n
        }, n === `arbusto` ? c : l, s, {
          arbustos: i,
          matas: a,
          piedras: o
        }))
      }
      return yn(e, u, t, l, a), d.map(t => {
        let n = Math.atan2(t.hasta.z - u.z, t.hasta.x - u.x);
        return {
          desde: [F(e, u, n - mn), F(e, u, n + mn)],
          hasta: t.hasta,
          altura: pn[t.de],
          de: t.de
        }
      })
    }),
    arbustos: i,
    matas: a,
    piedras: o
  }
}

function gn(e, t) {
  if (e.forma === `capsula`) {
    let n = e.x2 - e.x1,
      r = e.z2 - e.z1,
      i = Math.max(.1, Math.min(.9, ((t.x - e.x1) * n + (t.z - e.z1) * r) / (n * n + r * r || 1)));
    return {
      hasta: xn({
        x: e.x1 + n * i,
        z: e.z1 + r * i
      }, t, e.radio * .5),
      de: `tronco`
    }
  }
  return {
    hasta: xn(re(e), t, 2),
    de: `arbol`
  }
}

function _n(e) {
  if (e.length === 0) return {
    ancho: Math.PI * 2,
    medio: -Math.PI / 2
  };
  let t = [...e].sort((e, t) => e - t),
    n = {
      ancho: 0,
      medio: 0
    };
  return t.forEach((e, r) => {
    let i = r + 1 < t.length ? t[r + 1] ?? e : (t[0] ?? e) + Math.PI * 2;
    i - e > n.ancho && (n = {
      ancho: i - e,
      medio: (e + i) / 2
    })
  }), n
}

function vn(e, t, n, r) {
  let {
    t: i,
    c: a,
    ang: o,
    quiere: s
  } = e;
  for (let e of [0, .3, -.3, .6, -.6]) {
    let c = xn(F(i, a, o + e, 0), a, -(s === `arbusto` ? I.distancia : fn.distancia));
    if (t(c)) return s === `arbusto` ? r.arbustos.push({
      en: c,
      tamano: Math.floor(n() * 3)
    }) : r.matas.push(c), {
      hasta: c,
      de: s
    }
  }
  let c = r.piedras,
    l = xn(F(i, a, o, 0), a, -6);
  return c.push(l), {
    hasta: l,
    de: `piedra`
  }
}

function yn(e, t, n, r, i) {
  let a = m(43472 + n),
    o = a() * Math.PI * 2;
  for (let n = 0; n < fn.grupos; n++) {
    let s = o + (n + a() * .5) / fn.grupos * Math.PI * 2,
      c = 2 + Math.floor(a() * 2);
    for (let n = 0; n < c; n++) {
      let o = F(e, t, s + (n - (c - 1) / 2) * (14 / Math.max(10, Math.hypot(...bn(e)))), 2 - a() * 6);
      r(o) && i.every(e => Math.hypot(e.x - o.x, e.z - o.z) > 4) && i.push(o)
    }
  }
}

function bn(e) {
  let t = v(e);
  return [t.xMax - t.xMin, t.zMax - t.zMin]
}

function xn(e, t, n) {
  let r = Math.hypot(t.x - e.x, t.z - e.z) || 1;
  return {
    x: e.x + (t.x - e.x) / r * n,
    z: e.z + (t.z - e.z) / r * n
  }
}
var Sn = {
    color: 527621,
    alfa: 72,
    dx: 2,
    dz: -3
  },
  Cn = 659206,
  wn = [2046487, 2904608, 4156458, 5933624],
  Tn = [15262412, 15124558, 10782412],
  En = {
    luz: 10131338,
    medio: 7236706,
    sombra: 4539452,
    piso: 1448976
  },
  Dn = {
    sombrero: 14207920,
    sombra: 10127980,
    pie: 15524552
  },
  On = {
    oscura: 2761247,
    luz: 6969418
  },
  kn = 4863526,
  An = [2769952, 3692586, 4877360, 6193722],
  jn = [5916198, 7099440, 8150060, 9071158];

function Mn(e, t, n) {
  let r = nn(t);
  if (!r) return;
  let i = new Set,
    a = (r, a) => {
      let o = Math.hypot(a.x - r.x, a.z - r.z);
      for (let s = 0; s <= o; s += .5) {
        let c = {
            x: r.x + (a.x - r.x) * s / (o || 1) + Sn.dx,
            z: r.z + (a.z - r.z) * s / (o || 1) + Sn.dz
          },
          [l, u] = n.enPantalla(c),
          d = u * e.ancho + l;
        i.has(d) || D(t, n.mundo(l, u)) >= 0 || (i.add(d), y(e, l, u, Sn.color, Sn.alfa))
      }
    };
  for (let [e, t, n] of r.radios) a(e, t), a(t, n);
  r.espiral.forEach((e, t) => t > 0 && a(r.espiral[t - 1] ?? e, e)), r.marco.forEach((e, t) => a(e, r.marco[(t + 1) % r.marco.length] ?? e))
}

function Nn(e, t, n, r, i) {
  let a = nn(t);
  if (!a) return;
  let o = m(i),
    s = Math.round(a.marco.length * .9);
  for (let i = 0; i < s; i++) {
    let c = i / s * Math.PI * 2 + o() * .2,
      l = F(t, a.centro, c, -(o() * 9 - 2));
    if (!r(l) || o() < .3) continue;
    let [u, d] = n.enPantalla(l), f = o();
    f < .5 ? zn(e, u, d, 2 + Math.floor(o() * 3), o) : f < .68 ? Rn(e, u, d, o) : f < .84 ? Bn(e, u, d) : Vn(e, u, d)
  }
}

function Pn(e, t, n) {
  let r = m(45297);
  for (let i = 0; i < 90; i++) {
    let a = Math.floor(r() * e.ancho),
      o = Math.floor(r() * e.alto);
    n(t.mundo(a, o)) && (i % 3 == 0 ? Rn(e, a, o, r) : Ln(e, a, o, 3 + r() * 5))
  }
  for (let i = 0; i < 900; i++) {
    let i = Math.floor(r() * e.ancho),
      a = Math.floor(r() * e.alto),
      o = r();
    n(t.mundo(i, a)) && (o < .09 ? Hn(e, i, a, r) : o < .14 ? Un(e, i, a, 1 + Math.floor(r() * 2)) : o < .24 ? Wn(e, i, a, r) : o < .3 && zn(e, i, a, 2 + Math.floor(r() * 2), r))
  }
}

function Fn(e, t, n, r) {
  t.anclas.forEach((t, i) => {
    let a = n[i];
    if (a)
      for (let n of t)(n.de === `arbol` || n.de === `tronco`) && In(e, n.hasta, a, r, i * 7 + 3)
  });
  for (let n of t.arbustos) {
    let [t, i] = r.enPantalla(n.en), a = Gn[n.tamano]?.ancho ?? 20;
    for (let n = -3; n <= 3; n++)
      for (let r = -a; r <= a; r++) {
        let o = Math.hypot(r / (a * .62), n / 2.6);
        o < 1 && S(t + r, i + n, 91) < 1.15 - o && y(e, t + r + 2, i + n, Cn, 96)
      }
    let o = m(Math.floor(Math.abs(n.en.x * 13 + n.en.z * 7)) + 1);
    for (let n = 0; n < 10; n++) {
      let n = t + Math.round((o() - .5) * a * 1.8),
        r = i + Math.round((o() - .3) * 8);
      y(e, n, r, o() < .5 ? 5916198 : 7099440)
    }
  }
  for (let n of t.piedras) {
    let [t, i] = r.enPantalla(n);
    Un(e, t, i, 3)
  }
}

function In(e, t, n, r, i) {
  let a = nn(n);
  if (!a) return;
  let o = Math.atan2(t.z - a.centro.z, t.x - a.centro.x),
    s = F(n, a.centro, o, -2),
    [c, l] = r.enPantalla(t),
    [u, d] = r.enPantalla(s),
    f = Math.hypot(u - c, d - l);
  for (let t = 0; t <= f; t += .5) {
    let n = t / (f || 1),
      r = Math.sin(t * .3 + i) * 1.4,
      a = c + (u - c) * n - (d - l) / (f || 1) * r,
      o = l + (d - l) * n + (u - c) / (f || 1) * r;
    y(e, a, o, On.oscura), n < .7 && (y(e, a + 1, o, On.oscura), y(e, a, o - 1, On.luz))
  }
}

function Ln(e, t, n, r) {
  for (let i = -Math.ceil(r * .7); i <= Math.ceil(r * .7); i++)
    for (let a = -Math.ceil(r); a <= Math.ceil(r); a++) {
      let o = Math.hypot(a / r, i / (r * .7));
      o > 1 || S(t + a, n + i, 48) > (1 - o) * 3 || y(e, t + a, n + i, C(An, .75 - (a + i) / (r * 3) - o * .3, t + a, n + i))
    }
}

function Rn(e, t, n, r) {
  let i = 10 + Math.floor(r() * 12);
  for (let a = 0; a < i; a++) {
    let i = t + Math.round((r() - .5) * 9),
      a = n + Math.round((r() - .5) * 5),
      o = jn[Math.floor(r() * jn.length)] ?? jn[0];
    y(e, i, a, o), y(e, i + 1, a, o), r() < .3 && y(e, i, a - 1, 10518600)
  }
}

function zn(e, t, n, r, i) {
  for (let a = 0; a < r; a++) {
    let o = t + a - Math.floor(r / 2),
      s = 2 + Math.floor(i() * 3),
      c = i() < .5 ? -1 : 1;
    for (let t = 0; t < s; t++) y(e, o + (t === s - 1 && s > 2 ? c : 0), n - t, C(wn, .25 + t / s * .7, o, n - t))
  }
}

function Bn(e, t, n) {
  y(e, t, n, Dn.pie), y(e, t - 1, n - 1, Dn.sombrero), y(e, t, n - 1, Dn.sombrero), y(e, t + 1, n - 1, Dn.sombra)
}

function Vn(e, t, n) {
  for (let [r, i] of [
      [0, 0],
      [1, 0],
      [0, -1],
      [-1, 0]
    ]) y(e, t + r, n + i, i < 0 ? wn[3] : wn[2])
}

function Hn(e, t, n, r) {
  let i = Tn[Math.floor(r() * Tn.length)] ?? Tn[0],
    a = 2 + Math.floor(r() * 3);
  for (let o = 0; o < a; o++) {
    let a = t + Math.round((r() - .5) * 6),
      o = n + Math.round((r() - .5) * 4);
    y(e, a, o + 1, wn[1]), y(e, a, o, i)
  }
}

function Un(e, t, n, r) {
  for (let i = 0; i <= r; i++) y(e, t + i + 1, n + 1, En.piso, 140);
  for (let i = 0; i < r; i++) y(e, t + i, n, i === r - 1 ? En.sombra : En.medio), r > 1 && i < r - 1 && y(e, t + i, n - 1, i === 0 ? En.luz : En.medio)
}

function Wn(e, t, n, r) {
  let i = r() * Math.PI,
    a = 3 + r() * 4;
  for (let r = 0; r < a; r += .7) y(e, t + Math.cos(i) * r, n + Math.sin(i) * r * .7, kn)
}
var Gn = [{
    ancho: 18,
    alto: 14
  }, {
    ancho: 23,
    alto: 17
  }, {
    ancho: 28,
    alto: 20
  }],
  Kn = [926744, 1523238, 2447920, 3832378];

function qn(e) {
  let t = Gn[e] ?? Gn[0] ?? {
      ancho: 18,
      alto: 14
    },
    n = T(t.ancho, t.alto),
    r = m(43856 + e),
    i = Array.from({
      length: 5 + e * 2
    }, (n, i) => {
      let a = i / (4 + e * 2);
      return {
        x: t.ancho * (.22 + .56 * r()),
        y: t.alto * (.38 + .3 * a + r() * .12),
        r: t.ancho * (.2 + r() * .1)
      }
    }).sort((e, t) => e.y - t.y);
  for (let e of i)
    for (let r = Math.floor(e.y - e.r); r <= Math.ceil(e.y + e.r); r++)
      for (let i = Math.floor(e.x - e.r); i <= Math.ceil(e.x + e.r); i++) {
        let a = (i + .5 - e.x) / e.r,
          o = (r + .5 - e.y) / e.r,
          s = Math.hypot(a, o);
        if (s > 1 - S(i, r, 2741) * .25 || r >= t.alto - 2) continue;
        let c = .62 - (a + o) * .32 - s * .18 + (S(i, r, 2742) - .5) * .3;
        y(n, i, r, C(Kn, c, i, r))
      }
  for (let e = 0; e < 3; e++) {
    let r = Math.floor(t.ancho * (.35 + e * .15));
    y(n, r, t.alto - 1, 2761247), y(n, r, t.alto - 2, 2761247)
  }
  let a = [];
  for (let e = 0; e < n.alto; e++)
    for (let t = 0; t < n.ancho; t++) b(n, t, e) < 0 || (b(n, t - 1, e) < 0 || b(n, t + 1, e) < 0 || b(n, t, e - 1) < 0) && a.push([t, e]);
  for (let [e, t] of a) y(n, e, t, Kn[0]);
  return n
}
var Jn = [1980952, 3035684, 4353070, 6064698],
  Yn = 9077834;

function Xn(e) {
  let t = T(11, 13),
    n = m(45472 + e),
    r = 5 + e * 2;
  for (let e = 0; e < r; e++) {
    let i = (e / (r - 1) - .5) * 2,
      a = Math.round(10 - Math.abs(i) * 5 - n() * 2),
      o = n() < .3;
    for (let e = 0; e < a; e++) {
      let n = e / a,
        r = 5 + Math.round(i * (1 + n * n * 3.5)),
        s = o && n > .75 ? Yn : C(Jn, .2 + n * .75, r, e);
      y(t, r, 12 - e, s)
    }
  }
  return t
}
var Zn = {
    color: 12110032,
    adentro: 12,
    borde: 26,
    ancho: 2
  },
  Qn = [1848344, 2705696, 3826216, 5406778],
  $n = [5916198, 7099440, 4996130, 8021048],
  er = {
    oscura: 2761247,
    luz: 6969418
  },
  tr = {
    sombrero: 12075052,
    sombra: 8004632,
    pinta: 15786696,
    pie: 14208176
  },
  nr = {
    color: 14212236,
    alpha: 22,
    umbral: .64
  },
  rr = {
    salidas: 46,
    telas: 8
  };

function ir(e) {
  let t = Math.round(e.halfWidth * 2),
    n = Math.round(e.depth),
    r = T(t, n),
    i = -e.halfWidth,
    a = (t, n) => ({
      x: i + t + .5,
      z: e.depth - n - .5
    });
  ar(r, t, n);
  let o = e.obstaculos.filter(e => e.tipo === `muro`),
    s = e.obstaculos.filter(e => e.tipo === `charco`),
    c = [0, 1].flatMap(t => [E(t, e), E(t, e, 0, 2), E(t, e, 1, 2)]),
    l = e => c.every(t => Math.hypot(t.x - e.x, t.z - e.z) > rr.salidas) && s.every(t => D(t.forma, e) > rr.telas),
    u = t => [Math.floor(t.x - i), Math.floor(e.depth - t.z)];
  for (let e of o) e.forma.forma === `circulo` && sr(r, u({
    x: e.forma.x,
    z: e.forma.z
  }), e.forma.radio, S(e.forma.x, e.forma.z, 2821));
  let d = {
    enPantalla: u,
    mundo: a
  };
  Pn(r, d, l), cr(r, e, o, l, a), lr(r, e, o, l, u);
  for (let e of o) e.forma.forma === `capsula` && dr(r, e.forma, u);
  Fn(r, hn(e), s.map(e => e.forma), d);
  let f = e => c.some(t => Math.hypot(t.x - e.x, t.z - e.z) <= rr.salidas);
  return s.forEach((t, n) => {
    or(r, t.forma, e, i), Mn(r, t.forma, d), Nn(r, t.forma, d, e => !f(e), 45280 + n)
  }), {
    lienzo: r,
    x0: i,
    zMax: e.depth
  }
}

function ar(e, t, n) {
  let r = w(45137, 960, 60, 2);
  for (let i = 0; i < n; i++)
    for (let n = 0; n < t; n++) r(n, i) - nr.umbral > (x(n, i) - .5) * .06 && y(e, n, i, nr.color, nr.alpha)
}

function or(e, t, n, r) {
  let i = v(t);
  for (let a = Math.max(0, Math.floor(n.depth - i.zMax)); a <= Math.min(e.alto - 1, Math.ceil(n.depth - i.zMin)); a++)
    for (let o = Math.max(0, Math.floor(i.xMin - r)); o <= Math.min(e.ancho - 1, Math.ceil(i.xMax - r)); o++) {
      let i = D(t, {
        x: r + o + .5,
        z: n.depth - a - .5
      });
      i >= 0 || y(e, o, a, Zn.color, i > -Zn.ancho ? Zn.borde : Zn.adentro)
    }
}

function sr(e, [t, n], r, i) {
  let a = m(Math.floor(i * 1e9)),
    o = 5 + Math.floor(a() * 2);
  for (let i = 0; i < o; i++) {
    let s = i / o * Math.PI * 2 + a() * .6,
      c = r + 10 + a() * 10;
    for (let a = r * .7; a < c; a += .5) {
      let r = Math.sin(a * .35 + i) * 1.2,
        o = t + Math.cos(s) * a - Math.sin(s) * r,
        l = n + (Math.sin(s) * a + Math.cos(s) * r) * .8,
        u = a < c - 5 ? 2 : 1;
      y(e, o, l, er.oscura), u === 2 && y(e, o + 1, l, er.oscura), u === 2 && y(e, o, l - 1, er.luz)
    }
  }
}

function cr(e, t, n, r, i) {
  let a = m(45138);
  for (let o = 0; o < 2600; o++) {
    let o = Math.floor(a() * e.ancho),
      s = Math.floor(a() * e.alto),
      c = i(o, s);
    if (!r(c)) continue;
    let l = Math.min(...n.map(e => D(e.forma, c)), t.halfWidth - Math.abs(c.x), c.z, t.depth - c.z);
    if (a() > .25 + .75 * Math.max(0, 1 - l / 60)) continue;
    let u = $n[Math.floor(a() * $n.length)] ?? $n[0];
    y(e, o, s, u), a() < .6 && y(e, o + 1, s, u)
  }
}

function lr(e, t, n, r, i) {
  let a = m(45139),
    o = [];
  for (let s = 0; s < 1400 && o.length < 40; s++) {
    let s = {
        x: -t.halfWidth + 10 + a() * (t.halfWidth * 2 - 20),
        z: 8 + a() * (t.depth - 16)
      },
      c = Math.min(...n.map(e => D(e.forma, s))),
      l = Math.min(t.halfWidth - Math.abs(s.x), s.z, t.depth - s.z);
    if (!(c > 2 && c < 26 || l < 30 || a() < .12) || !r(s) || o.some(e => Math.hypot(e.x - s.x, e.z - s.z) < 34)) continue;
    o.push(s);
    let [u, d] = i(s), f = 3 + Math.floor(a() * 3);
    for (let t = 0; t < f; t++) ur(e, u, d, -Math.PI / 2 + (t - (f - 1) / 2) * .62 + (a() - .5) * .2, 7 + a() * 5)
  }
}

function ur(e, t, n, r, i) {
  for (let a = 0; a < i; a += .5) {
    let o = r + a / i * .5 * Math.sign(Math.cos(r) || 1),
      s = t + Math.cos(o) * a,
      c = n + Math.sin(o) * a * .8,
      l = a / i;
    if (y(e, s, c, C(Qn, .2 + l * .5, Math.floor(s), Math.floor(c))), Math.floor(a) % 2 == 0 && a > 1 && l < .92) {
      let t = Math.max(1, Math.round((1 - l) * 3));
      for (let n = 1; n <= t; n++) y(e, s - Math.sin(o) * n, c + Math.cos(o) * n * .8, C(Qn, .55 + l * .4, Math.floor(s), Math.floor(c))), y(e, s + Math.sin(o) * n, c - Math.cos(o) * n * .8, C(Qn, .35 + l * .3, Math.floor(s), Math.floor(c)))
    }
  }
}

function dr(e, t, n) {
  let r = t.z1 < t.z2 ? {
      x: t.x1,
      z: t.z1
    } : {
      x: t.x2,
      z: t.z2
    },
    [i, a] = n({
      x: r.x,
      z: r.z - t.radio - 4
    });
  for (let [t, n, r] of [
      [0, 0, 2],
      [5, 2, 1.5],
      [-4, 3, 1]
    ]) {
    let o = i + t,
      s = a + n;
    y(e, o, s + 1, tr.pie), y(e, o, s + 2, tr.pie);
    for (let t = -Math.ceil(r); t <= Math.ceil(r); t++) y(e, o + t, s, t > 0 ? tr.sombra : tr.sombrero), Math.abs(t) < r && y(e, o + t, s - 1, tr.sombrero);
    y(e, o - 1, s - 1, tr.pinta)
  }
}
var fr = [2365972, 4074528, 6046768, 8151110],
  pr = [6965808, 9990216, 12752996, 14597768],
  mr = [1979416, 2903072, 4220972, 5933626],
  hr = .86;

function gr(e, t) {
  let n = t?.forma === `capsula` ? t : {
      forma: `capsula`,
      x1: -e / 2 + 13,
      z1: 0,
      x2: e / 2 - 13,
      z2: 0,
      radio: 13
    },
    i = v(n),
    a = t ? re(n) : {
      x: 0,
      z: 0
    },
    o = u(a.z),
    s = Math.round(n.radio * 2 * hr),
    c = s + 12,
    l = T(e, c + 4),
    d = Math.floor(a.x - i.xMin),
    f = (e, t) => ({
      u: d + (e - a.x) * u(t) / o,
      v: c + (r(t) - r(a.z)) / o
    }),
    p = f(n.x1, n.z1),
    h = f(n.x2, n.z2),
    g = {
      izq: p.u < h.u ? p : h,
      der: p.u < h.u ? h : p,
      corteIzq: (p.u < h.u ? n.z1 : n.z2) <= (p.u < h.u ? n.z2 : n.z1),
      punta: n.radio * .55,
      grueso: s
    },
    _ = m(Math.floor(Math.abs(n.x1 * 31 + n.z2 * 7)) + 1);
  return _r(l, g, Array.from({
    length: s + 1
  }, () => Math.floor(_() * 4))), yr(l, g, n.radio), br(l, fr[0]), {
    lienzo: l,
    pieX: d,
    baseAncho: e
  }
}

function _r(e, t, n) {
  let {
    izq: r,
    der: i,
    punta: a,
    grueso: o,
    corteIzq: s
  } = t;
  for (let t = Math.max(0, Math.floor(r.u - a)); t <= Math.min(e.ancho - 1, Math.ceil(i.u + a)); t++) {
    let c = Math.max(0, Math.min(1, (t - r.u) / Math.max(1, i.u - r.u))),
      l = Math.round(r.v + (i.v - r.v) * c);
    for (let c = 0; c < o; c++)(s ? t > i.u + a - (n[c] ?? 0) : t < r.u - a + (n[c] ?? 0)) || y(e, t, l - c, vr(t, l - c, 1 - c / o))
  }
}

function vr(e, t, n) {
  let r = S(Math.floor(e / 5), Math.floor(n * 6), 1984) < .28 ? -.2 : 0;
  if (n < .34 && S(Math.floor(e / 3), Math.floor((1 - n) * 11), 1985) + (.34 - n) > .72) return C(mr, .8 - n, e, t);
  let i = .86 - n * .78 + (n > .12 && n < .3 ? .14 : 0) - (n > .82 ? .12 : 0);
  return C(fr, i + r, e, t)
}

function yr(e, t, n) {
  let r = t.corteIzq ? t.izq : t.der,
    i = t.corteIzq ? t.izq.u - t.punta + 2 : t.der.u + t.punta - 2,
    a = Math.round(r.v) - t.grueso / 2 + .5,
    o = Math.max(2, n * .32),
    s = t.grueso / 2;
  for (let t = Math.floor(a - s); t <= Math.ceil(a + s); t++)
    for (let n = Math.floor(i - o); n <= Math.ceil(i + o); n++) {
      let r = Math.hypot((n + .5 - i) / o, (t + .5 - a) / s);
      r > 1 || y(e, n, t, r > .8 ? fr[1] : C(pr, Math.floor(r * 6) % 2 == 0 ? .75 - (t - a) / (s * 4) : .4, n, t))
    }
}

function br(e, t) {
  let n = [];
  for (let t = 0; t < e.alto; t++)
    for (let r = 0; r < e.ancho; r++) b(e, r, t) < 0 || (b(e, r - 1, t) < 0 || b(e, r + 1, t) < 0 || b(e, r, t - 1) < 0 || b(e, r, t + 1) < 0) && n.push([r, t]);
  for (let [r, i] of n) y(e, r, i, t)
}
var L = [11022346, 14176270, 15759384, 16754220],
  R = [1969676, 3413522, 5120022, 6958104],
  xr = .7,
  Sr = 16761402,
  Cr = 3,
  wr = {
    alto: 9,
    maxFilas: 26
  };

function Tr(e) {
  let t = r(e) - r(e + 1);
  return Math.max(4, Math.min(wr.maxFilas, Math.round(wr.alto * u(e) / t)))
}
var Er = [1445908, 2497570, 3418160, 4601918],
  Dr = [4200466, 6956052, 9188372, 10503190],
  z = {
    luz: 9072226,
    medio: 6179914,
    sombra: 2760224
  },
  Or = 6,
  kr = new Map([
    [L[3], L[1]],
    [L[2], L[0]],
    [L[1], 8003592],
    [L[0], R[3]],
    [Sr, L[1]],
    [R[3], R[2]],
    [R[2], R[1]],
    [R[1], R[0]]
  ]),
  Ar = {
    radio: 12,
    color: 6954508,
    alfas: [0, 45, 80, 115]
  },
  jr = [1312266, 3017224, 5903882, 9318414],
  Mr = new Map([
    [11056065, 10128014],
    [8226967, 7102050],
    [9082533, 9075326],
    [2501685, 2760740]
  ]),
  Nr = new Map([
    [1053980, Er[0]],
    [1909806, Er[1]],
    [2831166, Er[2]],
    [3818576, Er[3]]
  ]),
  Pr = 16,
  Fr = {
    desde: 14,
    rampa: 40
  },
  B = {
    Afuera: 0,
    Lava: 1,
    Firme: 2
  };

function Ir(e) {
  let t = e.obstaculos.filter(e => e.tipo === `lava` && (e.efecto ?? `lava`) === `lava`).map(e => v(e.forma));
  if (t.length === 0) return null;
  let n = Ar.radio,
    r = Math.max(-e.halfWidth, Math.floor(Math.min(...t.map(e => e.xMin))) - n),
    i = Math.min(e.halfWidth, Math.ceil(Math.max(...t.map(e => e.xMax))) + n),
    a = Math.max(0, Math.floor(Math.min(...t.map(e => e.zMin))) - n),
    o = Math.min(e.depth, Math.ceil(Math.max(...t.map(e => e.zMax))) + Math.max(n, wr.maxFilas + 2)),
    s = Lr(e, r, o, i - r, o - a),
    c = T(s.ancho, s.alto),
    l = w(27258, 480, 32, 2),
    u = te(27259, 480, 30),
    d = te(27260, 480, 5),
    f = (e, t) => Gr(l(e, t), u(e, t) * .9 + d(e, t) * .1, e, t);
  for (let e = 0; e < s.ancho; e++) {
    let t = 1 / 0;
    for (let n = 0; n < s.alto; n++) s.celda(e, n) === B.Lava ? (t++, t <= Or ? y(c, e, n, Ur(f(e, n), t, e, n)) : zr(s.celda, e, n, B.Firme, Cr) ? Wr(c, e, n, zr(s.celda, e, n, B.Firme, 1)) : y(c, e, n, f(e, n))) : (t = 0, Br(c, s, e, n))
  }
  return {
    lienzo: c,
    x0: r,
    zMax: o
  }
}

function Lr(e, t, n, r, a) {
  let o = new Uint8Array(r * a);
  for (let s = 0; s < a; s++)
    for (let a = 0; a < r; a++) o[s * r + a] = i(e, {
      x: t + a + .5,
      z: n - s - .5
    }) ? B.Lava : B.Firme;
  let s = (e, t) => e < 0 || t < 0 || e >= r || t >= a ? B.Firme : o[t * r + e] ?? B.Firme,
    c = new Float32Array(r * a);
  for (let e = 0; e < r; e++) {
    let t = 1 / 0;
    for (let n = a - 1; n >= 0; n--) t = s(e, n) === B.Lava ? 0 : t + 1, c[n * r + e] = t
  }
  let l = Uint8Array.from({
    length: a
  }, (e, t) => Tr(n - t - .5));
  return {
    ancho: r,
    alto: a,
    celda: s,
    aLaLava: Rr(o, r, a),
    hastaLava: c,
    caida: l
  }
}

function Rr(e, t, n) {
  let r = new Float32Array(t * n);
  for (let t = 0; t < r.length; t++) r[t] = e[t] === B.Lava ? 0 : 1 / 0;
  let i = (e, i) => e < 0 || i < 0 || e >= t || i >= n ? 1 / 0 : r[i * t + e] ?? 1 / 0,
    a = (e, n, a) => {
      let o = n * t + e;
      r[o] = Math.min(r[o] ?? 1 / 0, i(e - a, n) + 1, i(e, n - a) + 1, i(e - a, n - a) + Math.SQRT2, i(e + a, n - a) + Math.SQRT2)
    };
  for (let e = 0; e < n; e++)
    for (let n = 0; n < t; n++) a(n, e, 1);
  for (let e = n - 1; e >= 0; e--)
    for (let n = t - 1; n >= 0; n--) a(n, e, -1);
  return r
}

function zr(e, t, n, r, i) {
  for (let a = -i; a <= i; a++)
    for (let o = -i; o <= i; o++)
      if ((o !== 0 || a !== 0) && e(t + o, n + a) === r) return !0;
  return !1
}

function Br(e, t, n, r) {
  let i = r * t.ancho + n,
    a = t.hastaLava[i] ?? 1 / 0,
    o = t.caida[r + a] ?? 0;
  if (a <= o) {
    let i = a === o || t.celda(n, r - 1) === B.Lava;
    Hr(e, n, r, o - a, o, i);
    return
  }
  if (t.celda(n, r - 1) === B.Lava) {
    y(e, n, r, S(n, r, 27266) < .12 ? z.medio : z.luz);
    return
  }
  if (t.celda(n, r - 2) === B.Lava) {
    y(e, n, r, z.medio);
    return
  }
  let s = t.aLaLava[i] ?? 1 / 0;
  s < 1.5 ? y(e, n, r, S(n, r, 27267) < .5 ? z.medio : z.sombra) : Vr(e, n, r, s)
}

function Vr(e, t, n, r) {
  if (r >= Ar.radio) return;
  let i = Math.max(0, Math.min(3, Math.floor((1 - r / Ar.radio) * 3 + x(t, n) * .9))),
    a = Ar.alfas[i] ?? 0;
  a > 0 && y(e, t, n, Ar.color, a)
}

function Hr(e, t, n, r, i, a) {
  if (a) {
    y(e, t, n, S(t, n, 27268) < .15 ? z.medio : z.luz);
    return
  }
  let o = r / (i - 1),
    s = Math.max(0, (o - .2) / .8);
  if (o >= 1 || x(t, n) < s * s * 1.4) {
    y(e, t, n, o >= 1 ? Dr[3] : C(Dr, .15 + s * .9, t, n, .5));
    return
  }
  let c = Math.floor(S(t >> 3, 0, 27261) * 4),
    l = (r + c) % 4 == 0 && S(t >> 2, r, 27272) < .8,
    u = S(t, (n >> 2) + 7, 27269) < .06,
    d = r <= 1 ? .1 : l || u ? .22 : .95 - o * .5 + (S(t >> 2, r + c >> 2, 27271) - .5) * .35;
  y(e, t, n, C(Er, d, t, n, .5))
}

function Ur(e, t, n, r) {
  if (t === 1) return S(n, r, 27270) < .5 ? R[1] : R[2];
  let i = 1 - (t - 1) / Or;
  return x(n, r) < i * .7 ? kr.get(e) ?? e : e
}

function Wr(e, t, n, r) {
  r ? y(e, t, n, C(R, .35 + S(t, n, 27262) * .3, t, n, 0)) : y(e, t, n, S(t, n, 27263) < .55 ? L[1] : C(R, .85, t, n, 0))
}

function Gr(e, t, n, r) {
  return t > xr ? C(R, .25 + (t - xr) * 3, n, r, .4) : t > .6749999999999999 ? Sr : C(L, (e - .25) * 1.6, n, r, .3)
}

function Kr(e, t) {
  let n = t.obstaculos.find(e => e.tipo === `hoyo` && e.forma.forma === `afuera`);
  if (!n) return e;
  let r = T(e.lienzo.ancho, e.lienzo.alto);
  r.datos.set(e.lienzo.datos);
  let i = w(27264, 480, 22, 3),
    a = w(27265, 480, 7, 2);
  for (let t = 0; t < r.ancho; t++) {
    let o = 1 / 0;
    for (let s = 0; s < r.alto; s++) {
      let c = -D(n.forma, {
        x: e.x0 + t + .5,
        z: e.zMax - s - .5
      });
      o = c > 0 ? o + 1 : 0;
      let l = b(r, t, s);
      if (l < 0) continue;
      let u = (c - Fr.desde) / Fr.rampa;
      if (u > 0 && x(t, s) <= u) {
        let e = .12 + Math.max(0, i(t, s) - .5) * 1.9 + (a(t, s) - .5) * .18;
        y(r, t, s, C(jr, e, t, s, .7));
        continue
      }
      let d = Mr.get(l) ?? qr(l, o, t, s);
      d !== void 0 && y(r, t, s, d)
    }
  }
  return {
    lienzo: r,
    x0: e.x0,
    zMax: e.zMax
  }
}

function qr(e, t, n, r) {
  let i = Nr.get(e);
  if (i === void 0) return;
  let a = Math.max(0, (t / Pr - .45) / .55);
  return x(n, r) < a * a * .7 ? C(Dr, .05 + a * .45, n, r, .5) : i
}

function Jr() {
  let e = T(4, 3);
  for (let [t, n, r] of [
      [1, 0, 9076872],
      [2, 0, 6972008],
      [0, 1, 5919320],
      [1, 1, 16747056],
      [2, 1, 9076872],
      [3, 1, 4867144],
      [1, 2, 4867144],
      [2, 2, 5919320]
    ]) y(e, t, n, r);
  return e
}
var V = {
    cara: [1316893, 1843496, 2370098, 2896700],
    lado: 856083,
    empalme: 3291716,
    remache: 6977672,
    filo: 10470110,
    biselFilo: 4675178,
    tapa: 3686732,
    cantoTapa: 9417420,
    contorno: 592654
  },
  Yr = 8;

function Xr(e) {
  let t = T(e, 84),
    n = Math.round(e * .16),
    r = e - 1 - n;
  for (let e = Yr; e < 80; e++) {
    let i = (e - Yr) % 22 >= 19;
    for (let a = n - +!!i; a <= r + +!!i; a++) y(t, a, e, Zr(a, e, n, r, i))
  }
  for (let n = 80; n < 84; n++)
    for (let r = 0; r < e; r++) {
      let i = (r === 3 || r === e - 4) && n === 81;
      y(t, r, n, i ? V.remache : n === 80 ? V.empalme : r < 2 ? V.biselFilo : C(V.cara, .7, r, n))
    }
  for (let n = 0; n < Yr; n++)
    for (let r = 0; r < e; r++) n < Yr / 2 ? y(t, r, n, n === 1 ? V.cantoTapa : V.tapa) : y(t, r, n, r === 1 ? V.filo : n === Yr / 2 ? V.biselFilo : C(V.cara, .8, r, n));
  return ii(t, V.contorno), {
    lienzo: t,
    pieX: Math.floor(e / 2),
    baseAncho: e
  }
}

function Zr(e, t, n, r, i) {
  if (e <= n + 1) return e === n + 1 ? V.filo : V.biselFilo;
  if (e === n + 2) return V.biselFilo;
  if (e >= r - 1) return V.lado;
  if (i) return (e === n + 4 || e === r - 3) && t % 2 == 0 ? V.remache : V.empalme;
  if ((e === n + 4 || e === r - 3) && t % 6 == 0) return V.remache;
  let a = (e - n) / Math.max(1, r - n),
    o = e === n + Math.round((r - n) * .3) ? .25 : 0;
  return C(V.cara, .85 - .75 * a + o + (S(e, t, 41440) - .5) * .1, e, t)
}
var Qr = [2759182, 5584928, 8016428, 10646334],
  $r = {
    cuerpo: 5003368,
    luz: 10467532
  },
  ei = 1708040;

function ti(e) {
  let t = T(e, 50),
    n = Math.floor(e / 2);
  ni(t, 0, 24, n - 1, 20, 6), ni(t, n, 24, e - n, 20, 6);
  let r = Math.round(e * .6);
  return ni(t, Math.round(e * .18), 3, r, 18, 6), ii(t, ei), {
    lienzo: t,
    pieX: Math.floor(e / 2),
    baseAncho: e
  }
}

function ni(e, t, n, r, i, a) {
  for (let i = 0; i < a; i++)
    for (let a = 0; a < r; a++) {
      let o = a % 7 == 6;
      y(e, t + a, n + i, o ? Qr[1] : C(Qr, (i === 0 ? .95 : .78) - a / r * .15, t + a, n + i))
    }
  for (let o = 0; o < i; o++)
    for (let s = 0; s < r; s++) y(e, t + s, n + a + o, ri(s, o, r, i, t + s, n + a + o))
}

function ri(e, t, n, r, i, a) {
  let o = (e, t, n) => e < n || e >= t - n;
  if (o(e, n, 3) && o(t, r, 3)) return (e === 1 || e === n - 2) && (t === 1 || t === r - 2) ? $r.luz : $r.cuerpo;
  if (o(e, n, 2) || o(t, r, 2)) return C(Qr, e < 2 || t < 2 ? .55 : .3, i, a);
  let s = e / (n - 1),
    c = t / (r - 1);
  return Math.abs(s - c) < .07 || Math.abs(s - (1 - c)) < .07 ? C(Qr, .7, i, a) : t % 5 == 0 ? Qr[0] : C(Qr, .42 - s * .12 + (S(i, a, 51824) - .5) * .12, i, a)
}

function ii(e, t) {
  let n = [];
  for (let t = 0; t < e.alto; t++)
    for (let r = 0; r < e.ancho; r++) b(e, r, t) < 0 || (b(e, r - 1, t) < 0 || b(e, r + 1, t) < 0 || b(e, r, t - 1) < 0 || b(e, r, t + 1) < 0) && n.push([r, t]);
  for (let [r, i] of n) y(e, r, i, t)
}
var ai = [6165024, 10232368, 13648440, 15628888],
  oi = [6056052, 10003630, 13423834, 15922679],
  si = [9071120, 13672480, 16177226, 16774320],
  ci = [5514770, 9587228, 13006898, 15642206],
  H = [2106410, 3949130, 6844538, 10923704],
  li = [2761247, 4733490, 6969418, 9732200],
  ui = [2759959, 4665892, 6834740, 9005128],
  di = [1456670, 2383916, 3836988, 6075472],
  fi = [926744, 1523238, 2447920, 3832378],
  pi = [{
    petalo: 15764660,
    sombra: 12081798,
    centro: 16773296
  }, {
    petalo: 16765670,
    sombra: 14192816,
    centro: 16173152
  }],
  mi = {
    cantidad: 16,
    separacion: 6
  },
  hi = [6965808, 9990216, 12752996, 14597768];

function gi(e) {
  let t = Math.max(-1, Math.min(1, e));
  return Math.max(0, Math.min(1, .5 - .42 * t + .25 * Math.sqrt(1 - t * t) - .1))
}

function U(e, t, n, r, i, a, o = 0) {
  let s = n / 2;
  for (let n = r; n <= i; n++)
    for (let r = Math.ceil(t - s); r < t + s; r++) {
      let i = (r + .5 - t) / s;
      y(e, r, n, C(a(n), gi(i) + o, r, n))
    }
}

function W(e, t, n, r, i, a, o = .62) {
  for (let s = Math.floor(n - i); s <= n + i; s++)
    for (let c = Math.floor(t - r); c <= t + r; c++) {
      let l = (c + .5 - t) / r,
        u = (s + .5 - n) / i;
      l * l + u * u > 1 || y(e, c, s, C(a, o - .18 * l - .12 * u, c, s))
    }
}

function _i(e, t) {
  let n = [];
  for (let t = 0; t < e.alto; t++)
    for (let r = 0; r < e.ancho; r++) b(e, r, t) < 0 || (b(e, r - 1, t) < 0 || b(e, r + 1, t) < 0 || b(e, r, t - 1) < 0 || b(e, r, t + 1) < 0) && n.push([r, t]);
  for (let [r, i] of n) y(e, r, i, t[0])
}

function vi(e) {
  let t = e,
    n = T(t, 46),
    r = t / 2;
  return U(n, r, t, 34, 42, () => oi), W(n, r, 42, t / 2, 3.5, oi, .3), W(n, r, 34, t / 2, 4, oi, .8), U(n, r, t * .44, 10, 33, e => (e - 10) % 14 >= 7 && e < 26 ? oi : ai), W(n, r, 10, t * .22, 2, ai, .7), U(n, r, 6, 3, 9, () => si, .2), W(n, r, 3, 3, 1.5, si, .9), _i(n, ai), {
    lienzo: n,
    pieX: Math.floor(r),
    baseAncho: e
  }
}

function yi(e) {
  let t = e,
    n = T(t, 54),
    r = t / 2;
  U(n, r, t * .84, 44, 51, () => H), W(n, r, 51, t * .42, 2.5, H, .25), W(n, r, 44, t * .42, 3.5, H, .7), U(n, r, t * .44, 12, 43, () => ci);
  for (let e = 12; e <= 43; e += 2)
    for (let i = Math.ceil(r - t * .22); i < r + t * .22; i++) {
      let a = (i + .5 - r) / (t * .22);
      y(n, i, e, C(ci, gi(a) - .3, i, e))
    }
  return U(n, r, t * .86, 6, 10, () => H, .15), W(n, r, 10, t * .43, 3, H, .35), W(n, r, 6, t * .43, 4, H, .85), W(n, r, 6, t * .16, 1.5, H, .05), _i(n, H), {
    lienzo: n,
    pieX: Math.floor(r),
    baseAncho: e
  }
}

function bi(e, t = di, n = !0) {
  let r = e + 32,
    i = T(r, 102),
    a = r / 2,
    o = m(42160);
  for (let e = 32; e < 102; e++) {
    let t = (102 - e) / 70,
      n = 12 - 7 * t + (e > 95 ? (e - 95) * 1.6 : 0);
    U(i, a + Math.sin(t * 3) * 1.5, Math.max(3, n), e, e, () => li)
  }
  for (let t of [-1, 1])
    for (let n = 0; n < 7; n++) {
      let r = 101 - Math.floor(n / 3);
      for (let o = 0; o < e / 2 - n * 1.2; o++) y(i, a + t * (6 + o), r, C(li, t < 0 ? .55 : .3, o, r))
    }
  return wi(i, a, 50, -2.2, 22, 3, o), wi(i, a + 1, 42, -.9, 20, 3, o), wi(i, a, 32, -1.55, 16, 2, o), _i(i, li), xi(i, a, 102, r / 72, o, t), n && Si(i, o, t), {
    lienzo: i,
    pieX: Math.floor(a),
    baseAncho: e
  }
}

function xi(e, t, n, r, i, a) {
  let o = [{
      x: -2,
      y: -74,
      r: 16
    }, {
      x: -19,
      y: -70,
      r: 9
    }, {
      x: 17,
      y: -71,
      r: 10
    }, {
      x: -13,
      y: -58,
      r: 15
    }, {
      x: 12,
      y: -56,
      r: 14
    }, {
      x: 0,
      y: -46,
      r: 9
    }].map(e => ({
      x: t + e.x * r,
      y: n + e.y * r,
      r: e.r * r
    })),
    s = o.map(() => Array.from({
      length: 14
    }, () => Math.floor(i() * 4) - 1.5)),
    c = [{
      x: t + 1,
      y: n - 57 * r,
      rx: 4.5 * r,
      ry: 6 * r
    }, {
      x: t - 10 * r,
      y: n - 71 * r,
      rx: 3 * r,
      ry: 2.5 * r
    }],
    l = Math.floor(Math.min(...o.map(e => e.y - e.r)) - 2),
    u = Math.ceil(Math.max(...o.map(e => e.y + e.r)) + 2);
  for (let t = Math.max(0, l); t <= Math.min(e.alto - 1, u); t++)
    for (let n = 0; n < e.ancho; n++) {
      if (c.some(e => ((n + .5 - e.x) / e.rx) ** 2 + ((t + .5 - e.y) / e.ry) ** 2 < 1)) continue;
      let r = -1;
      o.forEach((e, i) => {
        let a = n + .5 - e.x,
          o = t + .5 - e.y,
          c = Math.hypot(a, o),
          l = Math.floor((Math.atan2(o, a) + Math.PI) / (Math.PI * 2) * 14) % 14;
        if (c > e.r + (s[i]?.[l] ?? 0)) return;
        let u = a / e.r,
          d = o / e.r;
        r = .66 - (u + d) * .36 - (c > e.r * .78 && u + d > 0 ? .2 : 0)
      }), !(r < 0) && (r += (S(Math.floor(n / 2), Math.floor(t / 2), 3082) - .5) * .16, y(e, n, t, C(a, Math.max(.26, r), n, t, 0)))
    }
  Ci(e, a)
}

function Si(e, t, n) {
  let r = (t, r) => {
      let i = b(e, t, r);
      return i !== n[0] && n.includes(i)
    },
    i = [];
  for (let n = 0; i.length < mi.cantidad && n < 400; n++) {
    let n = 1 + Math.floor(t() * (e.ancho - 2)),
      a = 1 + Math.floor(t() * (e.alto - 2)),
      o = !0;
    for (let e = -1; e <= 1 && o; e++)
      for (let t = -1; t <= 1; t++) r(n + t, a + e) || (o = !1);
    if (!o || i.some(e => Math.hypot(e.x - n, e.y - a) < mi.separacion)) continue;
    let s = pi[i.length % pi.length] ?? pi[0];
    i.push({
      x: n,
      y: a
    }), y(e, n - 1, a, s.petalo), y(e, n, a - 1, s.petalo), y(e, n + 1, a, s.sombra), y(e, n, a + 1, s.sombra), y(e, n, a, s.centro)
  }
}

function Ci(e, t) {
  let n = [];
  for (let r = 0; r < e.alto; r++)
    for (let i = 0; i < e.ancho; i++) {
      let a = b(e, i, r);
      a < 0 || !t.includes(a) || (b(e, i - 1, r) < 0 || b(e, i + 1, r) < 0 || b(e, i, r - 1) < 0 || b(e, i, r + 1) < 0) && n.push([i, r])
    }
  for (let [r, i] of n) y(e, r, i, t[0])
}

function wi(e, t, n, r, i, a, o) {
  let s = Math.cos(r),
    c = Math.sin(r);
  for (let r = 0; r < i; r++) {
    let o = Math.max(1, Math.round(a * (1 - r / (i * 1.4))));
    for (let i = 0; i < o; i++) {
      let a = t + s * r - c * (i - o / 2),
        l = n + c * r + s * (i - o / 2);
      y(e, a, l, C(li, i === 0 ? .7 : .35, Math.floor(a), Math.floor(l)))
    }
  }
  if (a <= 1 || i < 8) return;
  let l = t + s * i * .7,
    u = n + c * i * .7;
  wi(e, l, u, r - .5 - o() * .3, i * .55, a - 1, o), wi(e, l, u, r + .4 + o() * .3, i * .5, a - 1, o)
}
var Ti = [2763825, 4672081, 6843508, 9343642],
  G = [2697002, 4538954, 6446694, 8814986],
  Ei = [2896678, 3818544, 4871483, 5923912],
  Di = 1315350;

function Oi(e, t) {
  let n = e,
    r = t === `cruz` ? 40 : 32,
    i = T(n, r),
    a = n / 2,
    o = m(6813 + n * 7 + (t === `cruz` ? 1 : t === `losa` ? 2 : 0));
  for (let e = r - 5; e < r; e++)
    for (let t = 1; t < n - 1; t++) y(i, t, e, C(Ti, e === r - 5 ? .62 : t < 3 ? .5 : .3, t, e));
  let s = Ai(t, n, r, o);
  for (let e = 0; e < r - 5; e++)
    for (let t = 0; t < n; t++) {
      let n = s(t, e);
      n !== null && y(i, t, e, C(Ti, n + (S(t, e, 6814) - .5) * .14, t, e))
    }
  return t !== `cruz` && ji(i, a, r, t === `losa` ? 2 : 0), _i(i, Ti), Mi(i, r, o), {
    lienzo: i,
    pieX: Math.floor(a),
    baseAncho: e
  }
}

function ki(e, t, n) {
  return e <= t ? .78 : e >= n ? .22 : .48 - .12 * ((e - t) / Math.max(1, n - t))
}

function Ai(e, t, n, r) {
  let i = t / 2,
    a = n - 5;
  if (e === `cruz`) {
    let e = Math.max(3, Math.round(t * .16)),
      n = Math.round(t * .34);
    return (t, r) => {
      let a = Math.abs(t + .5 - i) <= e && r >= 2,
        o = Math.abs(t + .5 - i) <= n && r >= 9 && r <= 9 + e * 1.6;
      if (!a && !o) return null;
      let s = o && !a ? n : e;
      return ki(t, Math.floor(i - s), Math.ceil(i + s) - 1) + (r === 2 || r === 9 ? .2 : 0)
    }
  }
  let o = Math.round(t * .36),
    s = Math.floor(i - o),
    c = Math.ceil(i + o) - 1;
  if (e === `arco`) return (e, t) => {
    if (e < s || e > c || t >= a) return null;
    let n = o + 1;
    if (t < n) {
      let r = n - t,
        a = e + .5 - i;
      if (a * a + r * r > o * o) return null
    }
    return ki(e, s, c) + (t < n && e + .5 < i ? .12 : 0)
  };
  let l = 3 + Math.floor(r() * 3);
  return (e, t) => {
    let n = Math.floor((a - t) / 4),
      r = s + n,
      i = c + n - 2;
    return e < r || e > i || t < 4 || t >= a || t < 4 + l && e > i - (l - (t - 4)) ? null : ki(e, r, i) + (t === 4 ? .2 : 0)
  }
}

function ji(e, t, n, r) {
  for (let [i, a] of [
      [n - 18, 4],
      [n - 14, 6]
    ])
    for (let n = Math.ceil(t - a); n < t + a; n++) b(e, n + r, i) < 0 || (y(e, n + r, i, Ti[0]), b(e, n + r, i + 1) >= 0 && y(e, n + r, i + 1, Ti[3]))
}

function Mi(e, t, n) {
  let r = Array.from({
    length: 2
  }, () => ({
    x: Math.floor(n() * e.ancho),
    y: Math.floor(n() * (t - 10)),
    r: 2 + n() * 2
  }));
  for (let n = 0; n < e.alto; n++)
    for (let i = 0; i < e.ancho; i++) {
      if (b(e, i, n) < 0) continue;
      let a = n >= t - 7 ? .55 - (t - 1 - n) * .06 : 0,
        o = r.some(e => Math.hypot(i - e.x, n - e.y) < e.r) ? .5 : 0;
      S(i, n, 23216) >= Math.max(a, o) || y(e, i, n, C(Ei, .25 + S(i, n, 23217) * .6, i, n))
    }
}

function Ni(e, t, n, r, i) {
  for (let a = Math.ceil(n); a < r; a++) {
    let o = (a < n + 2 ? .2 : 0) - (a > r - 3 ? .2 : 0);
    y(e, a, t, C(G, i + o + (S(a, t, 14854) - .5) * .12, a, t))
  }
}

function Pi(e) {
  let t = e,
    n = T(t, 86),
    r = t / 2;
  for (let e = 0; e < 3; e++)
    for (let r = 83 - e * 3; r < 86 - e * 3; r++) Ni(n, r, 2 + e * 4, t - 2 - e * 4, r === 83 - e * 3 ? .7 : .35);
  for (let e = 32; e < 77; e++) Ni(n, e, 12, t - 12, (e - 32) % 8 == 0 ? .3 : .5);
  for (let e = 32; e < 77; e++)
    for (let r = 12; r < t - 12; r++)(e - 32) % 8 != 0 && (r + Math.floor((e - 32) / 8) % 2 * 6) % 12 == 0 && y(n, r, e, G[1]);
  for (let e of [r - t * .3, r + t * .3]) {
    U(n, e, 8, 30, 76, () => G, .05);
    for (let t = Math.ceil(e - 6); t < e + 6; t++)
      for (let e of [29, 30]) y(n, t, e, C(G, .7, t, e))
  }
  Fi(n, r, 44, 77, Math.round(t * .12));
  for (let e = 13; e < 29; e++) {
    let i = (e - 13) / 16;
    Ni(n, e, r - (6 + i * (t / 2 - 8)), r + 6 + i * (t / 2 - 8), e === 28 ? .3 : .55 + (1 - i) * .15)
  }
  for (let e = 4; e < 13; e++) y(n, r, e, C(G, .6, Math.floor(r), e));
  for (let e = r - 3; e <= r + 3; e++) y(n, e, 7, C(G, .6, Math.floor(e), 7));
  return _i(n, G), Mi(n, 86, m(14853)), {
    lienzo: n,
    pieX: Math.floor(r),
    baseAncho: e
  }
}

function Fi(e, t, n, r, i) {
  for (let a = n; a < r; a++)
    for (let r = Math.ceil(t - i); r < t + i; r++) {
      let o = n + i - a;
      o > 0 && (r + .5 - t) ** 2 + o * o > i * i || y(e, r, a, Math.round(r - t) % 4 == 0 && a > n + 4 ? G[1] : Di)
    }
}

function Ii(e) {
  let t = e,
    n = T(t, 24),
    r = t / 2,
    i = t / 2 - 2;
  U(n, r, i * 2, 8, 22, () => ui);
  for (let e = Math.ceil(r - i); e < r + i; e += 3)
    for (let t = 10; t < 22; t++) y(n, e, t, ui[0]);
  for (let e of [-1, 1])
    for (let t = 0; t < 4; t++) y(n, r + e * (i + t * .5), 22 - Math.floor(t / 2), ui[1]);
  for (let e = 3; e <= 13; e++)
    for (let t = Math.floor(r - i); t <= r + i; t++) {
      let a = (t + .5 - r) / i,
        o = (e + .5 - 8) / 5,
        s = Math.sqrt(a * a + o * o);
      s > 1 || y(n, t, e, s > .86 ? ui[2] : C(hi, Math.floor(s * 5) % 2 == 0 ? .7 - a * .15 : .4, t, e))
    }
  return _i(n, ui), {
    lienzo: n,
    pieX: Math.floor(r),
    baseAncho: e
  }
}
var Li = {
  boya: e => vi(e),
  bobina: e => yi(e),
  arbol: e => bi(e),
  tocon: e => Ii(e),
  lapida: e => Oi(e, `arco`),
  cruz: e => Oi(e, `cruz`),
  losa: e => Oi(e, `losa`),
  mausoleo: e => Pi(e),
  pilar: e => Xr(e),
  cajones: e => ti(e),
  roble: e => bi(e, fi, !1),
  tronco: (e, t) => gr(e, t),
  columna: e => ie(e),
  copa: e => bi(e, di, !1),
  ...piezasNuevas
};

function Ri(e, t, n) {
  let r = Li[e](Math.round(t), n);
  return {
    ...r,
    lienzo: zi(r.lienzo)
  }
}

function zi(e) {
  let t = t => Array.from({
      length: e.ancho
    }, (n, r) => b(e, r, t)).every(e => e < 0),
    n = 0,
    r = e.alto - 1;
  for (; n < r && t(n);) n++;
  for (; r > n && t(r);) r--;
  if (n === 0 && r === e.alto - 1) return e;
  let i = T(e.ancho, r - n + 1);
  return i.datos.set(e.datos.subarray(n * e.ancho * 4, (r + 1) * e.ancho * 4)), i
}
var Bi = [2364992, 4072560, 6962352, 10120928, 13150463, 15787263];

function Vi(e, t) {
  let n = T(e.ancho, e.alto),
    r = e.datos;
  for (let e = 0; e < r.length; e += 4) {
    let i = r[e + 3] ?? 0;
    if (i === 0) continue;
    let a = (.3 * (r[e] ?? 0) + .55 * (r[e + 1] ?? 0) + .15 * (r[e + 2] ?? 0)) / 255,
      o = t[Math.min(t.length - 1, Math.floor(a * t.length))] ?? 0;
    n.datos.set([o >> 16 & 255, o >> 8 & 255, o & 255, i], e)
  }
  return n
}
var Hi = {
    chico: 22,
    medio: 30,
    grande: 38
  },
  Ui = {
    blanco: [16777215, 14737640, 10526900, 7237256],
    rojo: [16736384, 14688288, 10494016, 8388672],
    contorno: 0
  },
  Wi = {
    achatado: .42,
    tubo: .24,
    pared: .1
  };

function Gi(e) {
  return e <= 8 ? `chico` : e <= 14 ? `medio` : `grande`
}

function Ki(e) {
  let t = e / 2 - 1,
    n = t * Wi.achatado,
    r = t - Math.max(3, Math.round(e * Wi.tubo)),
    i = r * Wi.achatado,
    a = Math.max(2, Math.round(e * Wi.pared)),
    o = Math.ceil(2 * n + a) + 3,
    s = e / 2,
    c = n + 1.5,
    l = T(e, o),
    u = (e, t, n, r, i) => ((e - s) / n) ** 2 + ((t - i) / r) ** 2 <= 1;
  for (let f = 0; f < o; f++)
    for (let o = 0; o < e; o++) {
      let e = o + .5,
        p = f + .5,
        m = u(e, p, t, n, c) && !u(e, p, r, i, c),
        h = !m && u(e, p, t, n, c + a) && !u(e, p, t, n, c) && p > c,
        g = !m && u(e, p, r, i, c) && !u(e, p, r, i, c + a) && p < c;
      if (!m && !h && !g) continue;
      let _ = Math.atan2((p - c) / n, (e - s) / t),
        v = Math.floor((_ + Math.PI / 8 + Math.PI * 2) / (Math.PI / 4)) % 2 == 0 ? Ui.blanco : Ui.rojo;
      y(l, o, f, v[d(m, h, e, p)] ?? v[1])
    }
  return qi(l), {
    lienzo: l,
    centroY: Math.round(c)
  };

  function d(e, i, o, l) {
    if (i) return l > c + n + a * .5 ? 3 : 2;
    if (!e) return 2;
    let u = (Math.hypot((o - s) / t, (l - c) / n) - r / t) / (1 - r / t);
    return u < .22 || u > .85 && l > c ? 2 : u > .35 && u < .72 && l < c + n * .25 && o < s + t * .6 ? 0 : 1
  }
}

function qi(e) {
  let t = [];
  for (let n = 0; n < e.alto; n++)
    for (let r = 0; r < e.ancho; r++) b(e, r, n) < 0 || (b(e, r - 1, n) < 0 || b(e, r + 1, n) < 0 || b(e, r, n - 1) < 0 || b(e, r, n + 1) < 0) && t.push([r, n]);
  for (let [n, r] of t) y(e, n, r, Ui.contorno)
}
var Ji = {
  dragonair: {
    hoja: `0148/Walk-Anim.webp`,
    cuadro: [48, 56],
    izquierda: {
      fila: 7,
      ojo: [5, 12]
    },
    derecha: {
      fila: 1,
      ojo: [17, 12]
    }
  },
  dragonite: {
    hoja: `0149/Idle-Anim.webp`,
    cuadro: [40, 64],
    izquierda: {
      fila: 7,
      ojo: [8, 9]
    },
    derecha: {
      fila: 1,
      ojo: [14, 9]
    }
  }
};

function Yi(e) {
  return Xi(e) !== null
}

function Xi(e) {
  let t = /^estatua-([a-z]+)-(izquierda|derecha)$/.exec(e),
    n = t?.[1];
  return !t || !n || !Object.hasOwn(Ji, n) ? null : {
    especie: n,
    mira: t[2]
  }
}
var Zi = [2761513, 4866374, 7103076, 9602950, 11905186],
  K = [1709596, 3156531, 4866636, 6774376, 8813702],
  Qi = [3022112, 5583663, 8014396],
  $i = 16752704,
  ea = .1,
  ta = e => (.3 * (e >> 16 & 255) + .55 * (e >> 8 & 255) + .15 * (e & 255)) / 255;

function na(e, t, n) {
  let r = Ji[t],
    [i, a] = r.cuadro,
    o = r[n].fila * a,
    s = T(i, a);
  for (let t = 0; t < a; t++)
    for (let n = 0; n < i; n++) {
      let r = b(e, n, o + t);
      r >= 0 && y(s, n, t, r)
    }
  return s
}

function ra(e) {
  let t = e.ancho,
    n = e.alto,
    r = -1,
    i = -1;
  for (let a = 0; a < e.alto; a++)
    for (let o = 0; o < e.ancho; o++) b(e, o, a) < 0 || (t = Math.min(t, o), n = Math.min(n, a), r = Math.max(r, o), i = Math.max(i, a));
  if (r < 0) throw Error(window.PR_CONSOLA.texto(`estatuaSinCuadro`));
  let a = T(r - t + 1, i - n + 1);
  for (let o = n; o <= i; o++)
    for (let i = t; i <= r; i++) {
      let r = b(e, i, o);
      r >= 0 && y(a, i - t, o - n, r)
    }
  return a
}
var ia = 5,
  aa = 8;

function oa(e) {
  let t = new Int8Array(e.ancho * e.alto).fill(-1),
    n = [];
  for (let t = 0; t < e.alto; t++)
    for (let r = 0; r < e.ancho; r++) {
      let i = b(e, r, t);
      i >= 0 && ta(i) >= ea && n.push(ta(i))
    }
  n.sort((e, t) => e - t);
  let r = n[Math.floor(n.length * .03)] ?? 0,
    i = n[Math.floor(n.length * .97)] ?? 1,
    a = (t, n) => b(e, t, n) < 0;
  for (let n = 0; n < e.alto; n++)
    for (let o = 0; o < e.ancho; o++) {
      let s = b(e, o, n);
      if (s < 0) continue;
      let c = ta(s),
        l = n * e.ancho + o;
      t[l] = c >= ea ? 1 + Math.max(0, Math.min(3, Math.floor((c - r) / Math.max(.01, i - r) * 4))) : a(o - 1, n) || a(o, n - 1) ? 1 : 0
    }
  return {
    ancho: e.ancho,
    alto: e.alto,
    tono: t
  }
}
var q = (e, t, n) => t < 0 || n < 0 || t >= e.ancho || n >= e.alto ? -1 : e.tono[n * e.ancho + t] ?? -1;

function sa(e, t, n) {
  let r = m(n),
    i = [];
  for (let t = 0; t < e.tono.length; t++)(e.tono[t] ?? -1) >= 2 && i.push(t);
  for (let n = 0; n < t && i.length > 0; n++) {
    let t = i[Math.floor(r() * i.length)] ?? 0,
      n = t % e.ancho,
      a = Math.floor(t / e.ancho),
      o = 3 + Math.floor(r() * 4);
    for (let t = 0; t < o && q(e, n, a) >= 2; t++) {
      e.tono[a * e.ancho + n] = 1;
      let t = q(e, n + 1, a);
      t >= 1 && t < 4 && (e.tono[a * e.ancho + n + 1] = t + 1), a++, n += Math.floor(r() * 3) - 1
    }
  }
}

function ca(e, t, n) {
  for (let n = 0; n < e.alto; n++)
    for (let r = 0; r < e.ancho; r++) {
      let i = n * e.ancho + r,
        a = e.tono[i] ?? -1;
      if (a < 0) continue;
      let o = a >= 3 && S(r, n, t) < .07 ? a - 1 : a;
      e.tono[i] = o <= 2 && q(e, r, n + 1) < 0 ? ia + o : o
    }
  if (n)
    for (let t = -1; t <= 1; t++)
      for (let r = -1; r <= 1; r++) q(e, n[0] + r, n[1] + t) === 0 && (e.tono[(n[1] + t) * e.ancho + n[0] + r] = aa)
}
var la = e => e === aa ? $i : e >= ia ? Qi[e - ia] ?? Qi[0] : Zi[e] ?? Zi[0];

function ua(e, t, n, r, i, a) {
  let o = n / 2,
    s = Math.max(2, Math.round(3 * n / 44)),
    c = Math.round((r + i) / 2) + 1,
    l = e => e < -.62 ? 0 : e < -.05 ? 1 : e < .52 ? 2 : 3;
  for (let n = r; n <= i; n++) {
    let a = n > i - s || n < r + s ? o + 1 : o;
    for (let o = Math.floor(t - a); o < Math.ceil(t + a); o++) {
      let u = (o + .5 - t) / a,
        d = [3, 2, 1, 1][l(u)] ?? 1;
      o > Math.floor(t - a) && l(u) !== l((o - .5 - t) / a) && d++, (n === r + s || n === c) && d--, (n === i - s + 1 || n === c + 1) && d++;
      let f = Math.max(0, Math.min(4, d));
      y(e, o, n, n === i && f <= 2 ? Qi[f] ?? Qi[0] : K[f] ?? K[0])
    }
  }
  da(e, t, o + 1, r, a)
}

function da(e, t, n, r, i) {
  for (let a = r - i; a <= r + i; a++)
    for (let o = Math.floor(t - n); o < Math.ceil(t + n); o++) {
      let s = (o + .5 - t) / n,
        c = (a + .5 - r) / i;
      if (s * s + c * c > 1) continue;
      let l = c > 0 && s * s + ((a + 1.5 - r) / i) ** 2 > 1;
      y(e, o, a, l ? K[4] : s > .55 ? K[2] : K[3])
    }
}

function fa(e) {
  let t = 0,
    n = 0;
  for (let r = Math.max(0, e.alto - 4); r < e.alto; r++)
    for (let i = 0; i < e.ancho; i++) q(e, i, r) < 0 || (t += i + .5, n++);
  return n > 0 ? t / n : e.ancho / 2
}

function pa(e, t, n, r, i, a) {
  let o = (e, i) => {
      let a = Math.floor((e - r[0]) / n),
        o = Math.floor((i - r[1]) / n);
      return e >= r[0] && i >= r[1] && q(t, a, o) >= 0
    },
    s = K;
  for (let t = i - a; t <= i + a; t++)
    for (let n = 0; n < e.ancho; n++) s.includes(b(e, n, t)) && (o(n - 2, t - 1) || o(n - 3, t - 2)) && y(e, n, t, K[1])
}

function ma(e, t, n = null) {
  let r = Math.max(16, e),
    i = oa(ra(t));
  sa(i, r >= 33 ? 3 : 1, 23834 + r), ca(i, 695 + r, n);
  let a = Math.max(1, Math.floor(Math.min(r * 1.5 / i.ancho, r * 1.6 / i.alto))),
    o = Math.max(8, Math.round(15 * r / 44)),
    s = Math.max(2, Math.round(r * .09)),
    c = fa(i) * a,
    l = Math.ceil(Math.max(r / 2 + 1, c)) + 2,
    u = Math.ceil(Math.max(r / 2 + 1, i.ancho * a - c)) + 2,
    d = Math.round(s * .4),
    f = i.alto * a - d + o + 1,
    p = T(l + u, f),
    m = f - 1,
    h = m - o;
  ua(p, l, r, h, m, s);
  let g = [Math.round(l - c), h + d - i.alto * a];
  pa(p, i, a, g, h, s);
  for (let e = 0; e < i.alto; e++)
    for (let t = 0; t < i.ancho; t++) {
      let n = q(i, t, e);
      if (!(n < 0))
        for (let r = 0; r < a; r++)
          for (let i = 0; i < a; i++) y(p, g[0] + t * a + i, g[1] + e * a + r, la(n))
    }
  return {
    lienzo: p,
    pieX: l,
    baseAncho: e
  }
}
var ha = new Map;

function J(e, t) {
  let r = ha.get(e);
  if (r) return r;
  let i = n.from(de(t()));
  return i.source.scaleMode = `nearest`, ha.set(e, i), i
}

function ga(e) {
  return J(`piso:${e}`, () => le(e).lienzo)
}

function _a() {
  return [J(`fantasma:0`, () => Ye(0)), J(`fantasma:1`, () => Ye(1))]
}

function va() {
  let e = J(`bruma`, Xe),
    t = e.source;
  return t.scaleMode = `linear`, t.addressMode = `repeat`, e
}

function ya(e, t) {
  return J(`cinta:${e}x${t}`, () => Ct(e, t))
}

function ba() {
  return J(`engranaje`, At)
}

function xa() {
  return J(`viga`, Mt)
}

function Sa() {
  return J(`sombra-de-viga`, () => {
    let e = T(2, 2);
    return e.datos.set([0, 0, 0, 64, 0, 0, 0, 64, 0, 0, 0, 64, 0, 0, 0, 64]), e
  })
}
var Ca = new Map;
window.__PR_ARENA_CACHE = {
  limpiar() {
    ha.clear(), Ca.clear()
  }
};

function wa(t) {
  let r = Ca.get(t);
  if (r) return r;
  let i = Ki(Hi[t]),
    a = J(`flotador:${t}`, () => i.lienzo),
    {
      width: o,
      height: s
    } = a,
    c = {
      atras: new n({
        source: a.source,
        frame: new e(0, 0, o, i.centroY)
      }),
      adelante: new n({
        source: a.source,
        frame: new e(0, i.centroY, o, s - i.centroY)
      }),
      centro: {
        x: o / 2,
        y: i.centroY
      }
    };
  return Ca.set(t, c), c
}

function Ta(e, t) {
  if (e.abismo) {
    let n = Ut(t);
    return n && e.guarida ? Kr(n, t) : n
  }
  return e.porCodigo?.piso === `cementerio` ? He(t) : t.obstaculos.some(e => e.tipo === `cantero`) ? ft(t) : e.telas ? ir(t) : Ee(t)
}
async function Ea(e, t) {
  let n = t.porCodigo;
  if (!n) throw Error(window.PR_CONSOLA.texto(`decoradoNoPorCodigo`, [t.carpeta]));
  let r = {},
    i = {},
    a = (e, t, n) => {
      i[e] = t, r[e] = {
        ...n,
        ancho: t.width,
        alto: t.height
      }
    },
    o = t => `${e.id}:${t}`;
  if (a(`piso`, ga(n.piso), {
      tipo: `piso`,
      oscuro: ee(fe[n.piso])
    }), t.marcas) {
    let r = Ce(e, n.pintura);
    a(t.marcas, J(o(`cancha`), () => r.lienzo), {
      tipo: `calco`,
      x0: r.x0,
      zMax: r.zMax
    })
  }
  t.lineaDelMedio && a(t.lineaDelMedio, J(o(`linea`), () => De(n.pintura)), {
    tipo: `tira`
  });
  let s = t.zonas ? Ta(t, e) : null;
  t.zonas && s && a(t.zonas, J(o(`zonas`), () => s.lienzo), {
    tipo: `capa`,
    x0: s.x0,
    zMax: s.zMax
  }), Ma(e, t, a, o), Aa(e, t, a, o), ja(e, t, a);
  for (let t of e.obstaculos) {
    if (t.tipo !== `lava` || t.efecto !== `veneno` || t.forma.forma !== `circulo`) continue;
    let e = t.forma.radio;
    a(`gas-${e}`, J(`gas:${e}`, () => _e(e)), {
      tipo: `nube`
    })
  }
  for (let [r, i] of Object.entries(n.muros)) {
    if (i === `cristal`) {
      let e = await Da();
      a(r, e.textura, e.pieza);
      continue
    }
    let n = t.muros.find(e => e.sprite === r),
      s = n ? e.obstaculos[n.obstaculo] : void 0;
    if (!s) throw Error(window.PR_CONSOLA.texto(`spriteSinMuro`, [r, e.id]));
    let c = v(s.forma),
      l = Yi(i) ? await Oa(i, Math.round(c.xMax - c.xMin)) : Ri(i, c.xMax - c.xMin, s.forma);
    a(r, J(o(r), () => l.lienzo), {
      tipo: `sprite`,
      pieX: l.pieX,
      baseAncho: l.baseAncho
    })
  }
  return {
    piezas: r,
    texturas: i
  }
}
async function Da() {
  let n = await _.load(arenaImage(`hielo`, `cristal3`)),
    r = arenaLayers(`hielo`).cristal3,
    i = J(`cristal-psiquico`, () => Vi(ka(n), Bi));
  return {
    textura: i,
    pieza: {
      tipo: `sprite`,
      pieX: r?.pieX ?? Math.floor(i.width / 2),
      baseAncho: r?.baseAncho ?? i.width
    }
  }
}
async function Oa(e, t) {
  let n = Xi(e);
  if (!n) throw Error(window.PR_CONSOLA.texto(`estatuaDesconocida`, [e]));
  let r = Ji[n.especie];
  return ma(t, na(ka(await _.load(f(`${d}${r.hoja}`))), n.especie, n.mira), r[n.mira].ojo)
}

function ka(e) {
  let t = document.createElement(`canvas`);
  t.width = e.width, t.height = e.height;
  let n = t.getContext(`2d`),
    r = e.source.resource;
  if (!n || !r) throw Error(window.PR_CONSOLA.texto(`noImagenDibujo`));
  n.drawImage(r, 0, 0);
  let i = T(e.width, e.height);
  return i.datos.set(n.getImageData(0, 0, e.width, e.height).data), i
}

function Aa(e, t, n, r) {
  let i = t.guarida?.lago ? Ir(e) : null;
  i && n(`lava`, J(r(`lava`), () => i.lienzo), {
    tipo: `capa`,
    x0: i.x0,
    zMax: i.zMax
  })
}

function ja(e, t, n) {
  if (e.obstaculos.some(e => e.tipo === `charco`) && !t.telas && n(`brizna`, J(`brizna`, be), {
      tipo: `sprite`
    }), t.telas && Gn.forEach((e, t) => n(`arbusto-${t}`, J(`arbusto:${t}`, () => qn(t)), {
      tipo: `sprite`
    })), t.telas)
    for (let e = 0; e < 2; e++) n(`pasto-${e}`, J(`pasto-del-bosque:${e}`, () => Xn(e)), {
      tipo: `sprite`
    });
  if (e.obstaculos.some(e => e.tipo === `cantero`) && et.forEach((e, t) => n(`mata-${t}`, J(`mata:${t}`, () => vt(t)), {
      tipo: `sprite`
    })), e.obstaculos.some(e => e.tipo === `cerco` && e.dana !== !1) && n(`poste`, J(`poste`, ve), {
      tipo: `sprite`,
      pieX: 3
    }), e.obstaculos.some(e => e.tipo === `cerco` && e.dana === !1))
    for (let e of [`rojo`, `azul`, `blanco`]) n(`esquinero-${e}`, J(`esquinero:${e}`, () => xe(e)), {
      tipo: `sprite`,
      pieX: Te.ancho / 2
    })
}

function Ma(e, t, n, r) {
  if (t.abismo) {
    let t = qt(e);
    t && n(`bruma`, J(r(`bruma`), () => t.lienzo), {
      tipo: `capa`,
      x0: t.x0,
      zMax: t.zMax
    })
  }(e.viento || t.abismo) && n(`hoja`, t.guarida ? J(`ceniza`, Jr) : J(`hoja`, Jt), {
    tipo: `sprite`
  })
}
var Na = 12,
  Pa = c.depth,
  Fa = me,
  Ia = ke,
  La = null;

function Ra() {
  if (La) return La;
  let e = n.from(de(pe()));
  return e.source.scaleMode = `nearest`, La = e, e
}

function za(e) {
  let t = Fa.alto,
    n = e + Fa.ancho,
    r = (e, t, n) => ({
      x: e,
      y: t,
      z: n
    }),
    i = (e, n, i) => ({
      esquinas: [r(e, t, 0), r(n, t, 0), r(n, t, Pa), r(e, t, Pa)],
      columnas: [i, i + Fa.ancho],
      filas: [Pa, 0]
    }),
    a = (e, n) => ({
      esquinas: [r(e, 0, 0), r(e, 0, Pa), r(e, t, Pa), r(e, t, 0)],
      columnas: [0, Pa],
      filas: [n + t, n]
    }),
    o = (e, n, i) => ({
      esquinas: [r(e, 0, 0), r(n, 0, 0), r(n, t, 0), r(e, t, 0)],
      columnas: [i, i + Fa.ancho],
      filas: [Ia.caraFrente.fila + t, Ia.caraFrente.fila]
    });
  return [i(-n, -e, 0), i(e, n, Fa.ancho), a(-e, Ia.caraIzquierda.fila), a(e, Ia.caraDerecha.fila), o(-n, -e, 0), o(e, n, Fa.ancho)]
}

function Ba(e, t, n) {
  let [r, i, a, o] = e, s = e => {
    let s = r[e] + (i[e] - r[e]) * t;
    return s + (o[e] + (a[e] - o[e]) * t - s) * n
  };
  return {
    x: s(`x`),
    y: s(`y`),
    z: s(`z`)
  }
}
var Va = class {
    mesh;
    xs;
    escalas;
    posiciones;
    constructor(e = c.halfWidth) {
      let t = [],
        n = [],
        i = [];
      for (let r of za(e)) {
        let [e, a, , o] = r.esquinas, s = Math.max(1, Math.ceil(Math.hypot(a.x - e.x, a.z - e.z) / Na)), c = Math.max(1, Math.ceil(Math.hypot(o.x - e.x, o.z - e.z) / Na)), l = t.length;
        for (let e = 0; e <= c; e++)
          for (let i = 0; i <= s; i++) {
            t.push(Ba(r.esquinas, i / s, e / c));
            let [a, o] = r.columnas, [l, u] = r.filas;
            n.push((a + (o - a) * i / s) / Ia.ancho, (l + (u - l) * e / c) / Ia.alto)
          }
        for (let e = 0; e < c; e++)
          for (let t = 0; t < s; t++) {
            let n = l + e * (s + 1) + t;
            i.push(n, n + 1, n + s + 2, n, n + s + 2, n + s + 1)
          }
      }
      this.xs = Float32Array.from(t, e => e.x), this.escalas = Float32Array.from(t, e => u(e.z)), this.posiciones = new Float32Array(t.length * 2), t.forEach((e, t) => {
        this.posiciones[t * 2 + 1] = r(e.z) - e.y * u(e.z)
      });
      let a = new ae({
        positions: this.posiciones,
        uvs: new Float32Array(n),
        indices: new Uint32Array(i)
      });
      this.mesh = new se({
        geometry: a,
        texture: Ra()
      }), this.mesh.label = `zona-tecnica`
    }
    update(e) {
      let {
        posiciones: t,
        xs: n,
        escalas: r
      } = this, i = s.width / 2;
      for (let a = 0; a < n.length; a++) t[a * 2] = i + ((n[a] ?? 0) - e) * (r[a] ?? 1);
      this.mesh.geometry.positions = t
    }
    destroy() {
      this.mesh.geometry.destroy()
    }
  },
  Y = 40,
  X = s.pixel,
  Ha = [`#0d1430`, `#121c45`, `#1b2a5e`, `#263a78`, `#30488c`, `#3a5699`],
  Ua = 14657117,
  Wa = 13604432,
  Ga = 6121590,
  Ka = 5661039,
  qa = 4863264,
  Ja = 150,
  Ya = {
    luces: `lights.png`,
    gradasAltas: `high-stands.png`,
    gradasBajas: `low-stands.png`,
    muro: `wall.png`,
    primerPlano: `foreground.png`
  },
  // "Audience-less" battles (route, training, events, legendaries): the same empty stands
  XaVacias = {
    gradasAltas: `high-stands-empty.png`,
    gradasBajas: `low-stands-empty.png`
  };
async function Xa(e = a) {
  // The floor is embedded in the code (arena-art.js), the other layers are files
  let t = [...Object.entries(e?.publico === !1 ? {
      ...Ya,
      ...XaVacias
    } : Ya), [`piso`, null]],
    n = ne(e),
    r = n?.pisoDeEstadio ? void 0 : n?.carpeta,
    i = n?.porCodigo && !n.porCodigo.imagenes?.includes(`piso`) ? n.porCodigo.piso : null,
    o = (e, t) => e === `piso` ? r ? arenaImage(r, `piso`) : DEFAULT_FLOOR : f(p + t),
    s = await Promise.all(t.map(([e, t]) => e === `piso` && i ? ga(i) : _.load(o(e, t)))),
    c = {};
  return t.forEach(([e], t) => {
    let n = s[t];
    if (!n) throw Error(window.PR_CONSOLA.texto(`noCapaArena`, [e]));
    c[e] = n
  }), c
}
var Z = {
  escalaFondo: 1,
  escalaFrente: X,
  factores: {
    luces: .7,
    gradasAltas: .84,
    gradasBajas: .92,
    muro: 1,
    primerPlano: 1.6
  }
};

function Za(e, t) {
  let n = Math.floor((e + c.halfWidth) / Y),
    r = Math.floor(t / Y),
    i = n >= 0 && n < Math.ceil(c.halfWidth * 2 / Y),
    a = ((r + n) % 2 + 2) % 2 == 0;
  return i ? a ? Ua : Wa : a ? Ga : Ka
}
var Qa = class {
    back = new h;
    floor = new h;
    front = new h;
    layers = [];
    zona;
    edge = new ce;
    lines = new ce;
    courtLines;
    pokeball;
    mesh;
    positions;
    w;
    cols;
    rows = Math.ceil(c.depth / Y);
    tileCells;
    lava;
    constructor(e, t = a) {
      let n = ne(t);
      this.w = t.halfWidth, this.cols = Math.ceil(this.w * 2 / Y), this.zona = new Va(this.w), this.tileCells = {
        x: Math.max(1, Math.round(e.piso.width / Y)),
        z: Math.max(1, Math.round(e.piso.height / Y))
      }, this.back.addChild(this.sky());
      let r = Z.escalaFondo,
        i = s.horizonY - e.muro.height * r;
      this.addImageLayer(this.back, e.muro, r, i, Z.factores.muro), i -= e.gradasBajas.height * r, this.addImageLayer(this.back, e.gradasBajas, r, i, Z.factores.gradasBajas), i -= e.gradasAltas.height * r, this.addImageLayer(this.back, e.gradasAltas, r, i, Z.factores.gradasAltas), i -= e.luces.height * r, this.addImageLayer(this.back, e.luces, r, i, Z.factores.luces), this.back.setChildIndex(this.back.children[1], this.back.children.length - 1);
      let o = this.cols * this.rows;
      this.positions = new Float32Array(o * 8);
      let l = new ae({
        positions: this.positions,
        uvs: this.floorUvs(),
        indices: this.floorIndices()
      });
      n?.agua && l.addAttribute(`aWorld`, {
        buffer: this.floorWorld(),
        format: `float32x2`
      }), this.lava = n?.lava ? Me(e.piso) : n?.agua ? Fe(e.piso, t) : null, this.mesh = this.lava ? new se({
        geometry: l,
        shader: this.lava.shader,
        texture: e.piso
      }) : new se({
        geometry: l,
        texture: e.piso
      });
      let u = n === null || n.pisoDeEstadio === !0,
        d = n?.pisoDeEstadio ? he(Ja, void 0, ge) : he(Ja);
      this.pokeball = new ye(d, {
        x: 0,
        z: c.depth / 2
      }, Ja), this.pokeball.sprite.alpha = n?.pokebola === !0 ? 1 : .9, this.courtLines = Ae(c.halfWidth, c.depth, 12, this.pokeball.coveredDepth()), this.floor.addChild(this.zona.mesh, this.mesh, this.edge, this.lines, this.pokeball.sprite), this.lines.visible = u, this.pokeball.sprite.visible = u || n?.pokebola === !0, window.__PR_POKEBOLA = n?.pokebola === !0 ? this.pokeball.sprite : null;
      let f = Z.escalaFrente;
      this.addImageLayer(this.front, e.primerPlano, f, s.height - e.primerPlano.height * f, Z.factores.primerPlano), this.front.addChild(this.vignette())
    }
    update(e, t = 0) {
      this.lava?.avanzar(t);
      for (let t of this.layers) {
        let n = -(e * t.factor);
        t.node.x = (n % t.period + t.period) % t.period - t.period
      }
      this.zona.update(e), this.drawFloor(e), this.drawLines(e), this.pokeball.update(e)
    }
    destroy() {
      this.mesh.geometry.destroy(), this.zona.destroy();
      for (let e of [this.back, this.floor, this.front]) e.destroy({
        children: !0
      })
    }
    drawLines(e) {
      let t = this.lines;
      t.clear();
      for (let n of this.courtLines) {
        let r = n.points.map(t => l(t.x, t.z, e)),
          i = [];
        for (let e of r) i.push(e.sx, e.sy);
        t.poly(i, n.closed).stroke({
          width: Oe.width,
          color: Oe.color,
          alpha: Oe.alpha,
          join: `round`,
          cap: `round`
        })
      }
    }
    addImageLayer(e, t, n, r, i) {
      let a = t.width * n,
        o = new h,
        c = Math.ceil(s.width / a) + 2;
      for (let e = 0; e < c; e++) {
        let r = new g(t);
        r.scale.set(n), r.x = e * a, o.addChild(r)
      }
      o.y = Math.round(r), this.layers.push({
        node: o,
        factor: i,
        period: a
      }), e.addChild(o)
    }
    sky() {
      let e = new ce,
        t = Math.ceil(s.horizonY / Ha.length) + X;
      return Ha.forEach((n, r) => {
        e.rect(0, r * t, s.width, t).fill(n)
      }), e
    }
    vignette() {
      let e = new ce;
      for (let t = 0; t < 6; t++) {
        let n = .05 * (6 - t);
        e.rect(t * 3 * X, 0, 3 * X, s.height).fill({
          color: 0,
          alpha: n
        }), e.rect(s.width - (t + 1) * 3 * X, 0, 3 * X, s.height).fill({
          color: 0,
          alpha: n
        })
      }
      return e
    }
    floorUvs() {
      let e = new Float32Array(this.cols * this.rows * 8),
        t = 0;
      for (let n = 0; n < this.rows; n++)
        for (let r = 0; r < this.cols; r++) {
          let {
            x: i,
            z: a
          } = this.tileCells, o = r % i / i, s = (a - 1 - n % a) / a, c = o + 1 / i, l = s + 1 / a;
          e.set([o, l, c, l, c, s, o, s], t), t += 8
        }
      return e
    }
    floorWorld() {
      let e = new Float32Array(this.cols * this.rows * 8),
        t = 0;
      for (let n = 0; n < this.rows; n++) {
        let r = n * Y,
          i = Math.min(c.depth, r + Y);
        for (let n = 0; n < this.cols; n++) {
          let a = -this.w + n * Y;
          e.set([a, r, a + Y, r, a + Y, i, a, i], t), t += 8
        }
      }
      return e
    }
    floorIndices() {
      let e = new Uint32Array(this.cols * this.rows * 6);
      for (let t = 0; t < this.cols * this.rows; t++) {
        let n = t * 4;
        e.set([n, n + 1, n + 2, n, n + 2, n + 3], t * 6)
      }
      return e
    }
    drawFloor(e) {
      let t = this.positions,
        n = 0;
      for (let r = 0; r < this.rows; r++) {
        let i = r * Y,
          a = Math.min(c.depth, i + Y);
        for (let r = 0; r < this.cols; r++) {
          let o = -this.w + r * Y,
            s = l(o, i, e),
            c = l(o + Y, i, e),
            u = l(o + Y, a, e),
            d = l(o, a, e);
          t.set([s.sx, s.sy, c.sx, c.sy, u.sx, u.sy, d.sx, d.sy], n), n += 8
        }
      }
      this.mesh.geometry.positions = t;
      let r = this.edge;
      r.clear();
      let i = l(-this.w, 0, e),
        a = l(-this.w, c.depth, e),
        o = l(this.w, 0, e),
        s = l(this.w, c.depth, e);
      r.moveTo(i.sx, i.sy).lineTo(a.sx, a.sy).lineTo(s.sx, s.sy).lineTo(o.sx, o.sy).closePath(), r.stroke({
        color: qa,
        width: X
      })
    }
  },
  $a = {
    nucleo: 232,
    claro: 235,
    brasa: 185
  },
  eo = 4,
  to = 90,
  no = {
    desde: .1,
    hasta: .9
  },
  ro = {
    desde: .3,
    hasta: .7
  },
  io = [5, 12],
  ao = .35;

function oo(e, t = .65) {
  let n = e => Math.min(255, Math.round(e + (255 - e) * t));
  return n(e >> 16 & 255) << 16 | n(e >> 8 & 255) << 8 | n(e & 255)
}

function so(e, t, n, r) {
  let i = Math.floor(e.x),
    a = Math.floor(e.z),
    o = Math.floor(t.x),
    s = Math.floor(t.z),
    c = Math.abs(o - i),
    l = Math.abs(s - a),
    u = i < o ? 1 : -1,
    d = a < s ? 1 : -1,
    f = Math.hypot(t.x - e.x, t.z - e.z) || 1,
    p = (t.x - e.x) / f,
    m = -(t.z - e.z) / f,
    h = c - l,
    g = !0;
  for (; g && r || n.push({
      c: i,
      r: -a,
      dc: p,
      dr: m
    }), g = !1, i !== o || a !== s;) {
    let e = 2 * h;
    e > -l && (h -= l, i += u), e < c && (h += c, a += d)
  }
}

function co(e, t) {
  let n = [],
    r = [],
    i = 0;
  for (let t = 1; t < e.length; t++) {
    let a = e[t - 1],
      o = e[t];
    i += Math.hypot(o.x - a.x, o.z - a.z), so(a, o, n, t > 1), t < e.length - 1 && r.push(n.length - 1)
  }
  return {
    pasos: n,
    ancha: !t && i >= to,
    quiebres: r
  }
}

function lo(e, t) {
  let n = -t,
    r = e;
  n + r < 0 && (n = -n, r = -r);
  let i = .6 + .4 * Math.max(0, (n + r) / Math.SQRT2);
  return {
    oc: Math.round(n),
    or: Math.round(r),
    fuerza: i
  }
}
var Q = (e, t) => (t + 32768) * 65536 + (e + 32768),
  uo = e => e % 65536 - 32768,
  fo = e => Math.floor(e / 65536) - 32768;

function po(e, t, n, r, i, a) {
  let o = e.pasos.length,
    s = 0,
    c = 1;
  for (let l = 0; l < o; l++) {
    let u = e.pasos[l],
      d = o > 1 ? l / (o - 1) : 0,
      f = u.c - t,
      p = u.r - n;
    if (a.nucleo.add(Q(f, p)), s === 0 && (s = io[0] + Math.floor(r() * (io[1] - io[0] + 1)), c = r() < .5 ? -1 : 1), s--, e.ancha && d > no.desde && d < no.hasta) {
      let t = Math.abs(u.dr) > Math.abs(u.dc);
      a.nucleo.add(Q(t ? f + c : f, t ? p : p + c)), e.quiebres.includes(l) && (a.nucleo.add(Q(f + c, p)), a.nucleo.add(Q(f, p + c)), a.nucleo.add(Q(f + c, p + c))), i && d > ro.desde && d < ro.hasta && a.brasas.push(Q(f, p))
    }
    let {
      oc: m,
      or: h,
      fuerza: g
    } = lo(u.dc, u.dr), _ = Q(f + m, p + h);
    a.claros.set(_, Math.max(a.claros.get(_) ?? 0, Math.round($a.claro * g)))
  }
  let l = e.pasos[o - 1];
  o >= 4 && r() < .5 && a.nucleo.add(Q(l.c - t + Math.round(l.dc * 2.5), l.r - n + Math.round(l.dr * 2.5)));
  for (let i of e.quiebres) {
    if (r() >= ao) continue;
    let o = e.pasos[i],
      {
        oc: s,
        or: c
      } = lo(o.dc, o.dr),
      l = 2 + Math.floor(r() * 2),
      u = c === 0 ? 0 : Math.round((r() - .5) * 2);
    a.piedritas.push({
      c: o.c - t + s * l + u,
      r: o.r - n + c * l,
      grande: r() < .6
    })
  }
}

function mo(e, t, n) {
  t.grande ? (y(e, t.c, t.r, n.claro), y(e, t.c + 1, t.r, n.claro), y(e, t.c, t.r + 1, n.oscuro), y(e, t.c + 1, t.r + 1, n.oscuro)) : y(e, t.c, t.r, n.oscuro)
}

function ho(e, t, n) {
  let r = e.filter(e => e.length >= 2).map(e => co(e, n.finas === !0));
  if (r.length === 0) return null;
  let i = r.flatMap(e => e.pasos),
    a = Math.min(...i.map(e => e.c)),
    o = Math.min(...i.map(e => e.r)),
    s = a - eo,
    c = o - eo,
    l = T(Math.max(...i.map(e => e.c)) - a + 1 + 8, Math.max(...i.map(e => e.r)) - o + 1 + 8),
    u = m(t ^ 40503),
    d = {
      nucleo: new Set,
      claros: new Map,
      brasas: [],
      piedritas: []
    };
  for (let e of r) po(e, s, c, u, n.brasa !== void 0, d);
  for (let [e, t] of d.claros) d.nucleo.has(e) || y(l, uo(e), fo(e), n.claro, t);
  for (let e of d.nucleo) y(l, uo(e), fo(e), n.oscuro, $a.nucleo);
  if (n.brasa !== void 0)
    for (let e of d.brasas) y(l, uo(e), fo(e), go(n.oscuro, n.brasa, $a.brasa / 255), $a.nucleo);
  for (let e of d.piedritas) d.nucleo.has(Q(e.c, e.r)) || d.nucleo.has(Q(e.c + 1, e.r + 1)) || mo(l, e, n);
  return {
    lienzo: l,
    x0: s,
    zMax: 1 - c
  }
}

function go(e, t, n) {
  let r = r => Math.round((e >> r & 255) + ((t >> r & 255) - (e >> r & 255)) * n);
  return r(16) << 16 | r(8) << 8 | r(0)
}
var _o = 16757575,
  vo = 0,
  yo = 40,
  bo = {
    warn: _o,
    fissure: 2824974,
    fissureDeep: 1182212,
    lip: 15981739,
    slabSide: 7031598,
    slabSideDark: 4139544,
    shadow: 2759176,
    dust: 11901546,
    dustDark: 7230518,
    rock: 5915440,
    flash: 15260864
  };

function $(e, t) {
  let n = ue[e];
  return {
    cara: [n[2], n[1]],
    oscuro: fe[e],
    material: t
  }
}
var xo = {
    roca: {
      cara: [7963271, 7042171],
      oscuro: 4145991,
      material: `suelo`
    },
    fuego: {
      cara: [3685438, 2302759],
      oscuro: 921106,
      material: `basalto`
    },
    hielo: {
      cara: [11786999, 9814756],
      oscuro: 2839413,
      material: `hielo`
    },
    agua: $(`agua`, `agua`),
    electrica: $(`electrica`, `suelo`),
    planta: $(`planta`, `pasto`),
    veneno: $(`veneno`, `suelo`),
    psiquica: $(`psiquica`, `suelo`),
    dojo: $(`dojo`, `madera`),
    nido: $(`nido`, `suelo`),
    cementerio: $(`cementerio`, `suelo`),
    "psiquica-dura": $(`psiquica`, `suelo`),
    "veneno-dura": $(`veneno`, `suelo`)
  },
  So = [15685635, 14371334];

function Co(e) {
  let [t, n] = e.cara, {
    oscuro: r
  } = e;
  return {
    warn: _o,
    fissure: O(r, vo, .3),
    fissureDeep: O(r, vo, .65),
    lip: oo(t, .5),
    slabSide: O(n, r, .5),
    slabSideDark: O(r, vo, .2),
    shadow: O(r, vo, .45),
    dust: oo(t, .3),
    dustDark: O(n, r, .4),
    rock: O(n, r, .55),
    flash: oo(t, .8)
  }
}
var wo = {
  suelo: {},
  hielo: {
    fissure: 4163264,
    fissureDeep: 1789826,
    lip: 16055295,
    slabSide: 8369116,
    slabSideDark: 5211832,
    dust: 15661311,
    dustDark: 12114160,
    rock: 14085371,
    flash: 15792895
  },
  basalto: {
    fissure: 9181698,
    fissureDeep: 16752688,
    lip: 6972518,
    slabSide: 2762280,
    slabSideDark: 1314576,
    dust: 6972518,
    dustDark: 3814454,
    rock: 3025452,
    flash: 16763024,
    brasa: 16742938
  },
  pasto: {
    fissure: 2365196,
    fissureDeep: 1050884,
    slabSide: 5914148,
    slabSideDark: 3811094,
    dust: 10126424,
    dustDark: 6179372,
    rock: 4863008
  },
  madera: {
    fissure: 4861462,
    fissureDeep: 2233354,
    slabSide: 9068084,
    slabSideDark: 6175774,
    dust: 14862236,
    dustDark: 10779210,
    rock: 10119738,
    shadow: 5913118
  },
  agua: {
    lip: 14677247,
    slabSide: 2320538,
    slabSideDark: 1264244,
    dust: 15136511,
    dustDark: 10473710,
    rock: 12576507,
    flash: 15399167
  }
};

function To(e, t) {
  return ((Math.floor(t.x / yo) + Math.floor(t.z / yo)) % 2 + 2) % 2 == 0 ? e[0] : e[1]
}

function Eo(e) {
  let t = e.dibujo ?? e.id,
    n = Object.hasOwn(xo, t) ? xo[t] : void 0;
  if (!n) return {
    ...bo,
    caraEn: e => Za(e.x, e.z)
  };
  let r = {
      ...Co(n),
      ...wo[n.material]
    },
    a = n.material === `basalto`;
  return {
    ...r,
    caraEn: t => To(a && i(e, t) ? So : n.cara, t)
  }
}
export {
  yt as C, tt as S, Me as T, nn as _, Xa as a, A as b, ba as c, xa as d, _a as f, cn as g, hn as h, Qa as i, va as l, Gi as m, oo as n, Ea as o, wa as p, ho as r, ya as s, Eo as t, Sa as u, wt as v, Qe as w, $e as x, jt as y, Ut, qt
};
