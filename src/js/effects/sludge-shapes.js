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
} from "/js/engine/strip-indices.js";
var l = {
    hondo: [.09, .02, .13],
    cuerpo: [.32, .07, .46],
    luz: [.64, .25, .88],
    borde: [.95, .38, 1],
    brillo: [1, .88, 1],
    halo: [.42, .1, .62]
  },
  u = {
    hondo: [.1, .06, .03],
    cuerpo: [.33, .2, .09],
    luz: [.55, .38, .2],
    borde: [.74, .55, .32],
    brillo: [.96, .9, .78],
    halo: [.2, .12, .05]
  },
  d = e => `vec3(${e.map(e=>e.toFixed(2)).join(`, `)})`;

function f(e) {
  return `
const vec3 DEEP = ${d(e.hondo)};
const vec3 BODY = ${d(e.cuerpo)};
const vec3 LIGHTC = ${d(e.luz)};
const vec3 RIM = ${d(e.borde)};
const vec3 SPEC = ${d(e.brillo)};
const vec3 HALOC = ${d(e.halo)};
`
}
var p = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uDome;    // 1: solo la mitad de arriba, base plana (la salpicadura)
uniform float uAlpha;
uniform vec2 uDir;      // dirección del vuelo en pantalla (unitaria)
uniform float uStretch; // estirado a lo largo del vuelo (1 = redonda)
uniform float uBubble;  // 0..1: cuánto burbujea la superficie
uniform vec4 uColor;

PALETA
${o}

// radio del cuerpo en la uv del quad (-1..1): el estirado (hasta 1,25) y el halo entran sin tocar el borde
const float R = 0.56;
const float HALO = 0.14;

// burbujas de la superficie: celdas con una burbuja cada una que crece y revienta.
// Devuelve cuánto levanta (0..1) y en 'ring' el anillo del reventón.
float bubbles(vec2 q, out vec2 bump, out float ring) {
  const float CELLS = 0.2;
  bump = vec2(0.0);
  ring = 0.0;
  float best = 0.0;
  vec2 cell = floor(q / CELLS);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      vec2 h = hash2(c + uSeed);
      if (h.x > uBubble * 0.8) continue;
      vec2 center = (c + 0.25 + 0.5 * hash2(c * 1.7 + uSeed)) * CELLS;
      float ph = fract(uTime * (0.9 + 1.1 * h.y) + h.x * 7.0);
      float maxR = CELLS * (0.18 + 0.22 * h.y);
      vec2 d = q - center;
      float dl = length(d);
      if (ph < 0.8) {
        float br = maxR * smoothstep(0.0, 0.8, ph);
        float k = 1.0 - dl / max(br, 1e-4);
        if (k > best) {
          best = k;
          bump = d / max(br, 1e-4);
        }
      } else {
        float pr = (ph - 0.8) / 0.2;
        ring = max(ring, (1.0 - pr) * (1.0 - smoothstep(0.0, 0.018, abs(dl - maxR * (1.0 + pr)))));
      }
    }
  }
  return best;
}

float fbm(vec2 p) {
  return noise(p) * 0.5 + noise(p * 2.03 + 3.1) * 0.3 + noise(p * 4.1 + 7.7) * 0.2;
}

// lodo que se revuelve por dentro: ruido con el dominio deformado por otro ruido que corre
float churn(vec2 q, float t) {
  vec2 w = vec2(fbm(q * 2.2 + vec2(t * 0.7, uSeed)), fbm(q * 2.2 + vec2(uSeed, -t * 0.6) + 5.2));
  return fbm(q * 3.0 + (w - 0.5) * 2.2 + vec2(0.0, t * 0.35));
}

void main() {
  vec2 p = vUV;
  vec2 perp = vec2(-uDir.y, uDir.x);
  // marco del vuelo: más largo en la dirección en que va, más finito de costado
  vec2 q = vec2(dot(p, uDir) / uStretch, dot(p, perp) * uStretch);
  float r = length(q);
  vec2 dir = q / max(r, 1e-4);
  // borde que ondula: el lodo es espeso, con lóbulos que se mueven (ruido sobre la dirección, sin costura)
  float wob = 0.06 * sin(3.0 * atan(q.y, q.x) + uTime * 5.0 + uSeed)
            + 0.1 * (fbm(dir * 1.9 + vec2(uTime * 1.1, uSeed)) - 0.5);
  float edge = R * (1.0 + wob);
  float sd = r - edge;
  float aa = fwidth(sd) + 1e-4;
  float body = 1.0 - smoothstep(-aa, aa, sd);
  // domo: la mitad de arriba (en pantalla la y crece hacia abajo), con la base plana
  float aay = fwidth(p.y) + 1e-4;
  float base = mix(1.0, 1.0 - smoothstep(-aay, aay, p.y), uDome);
  body *= base;

  // normal de una esfera, con el relieve del lodo revuelto y de las burbujas
  vec2 nq = q / max(edge, 1e-3);
  float nz = sqrt(max(0.0, 1.0 - dot(nq, nq)));
  float v = churn(q, uTime);
  vec2 dv = vec2(dFdx(v), dFdy(v)) / (fwidth(q.x) + fwidth(q.y) + 1e-4);
  vec2 bump;
  float ring;
  float bub = bubbles(q, bump, ring);
  vec3 n = normalize(vec3(nq + bump * bub * 0.6 - dv * 0.05, nz + 0.08));
  vec3 L = normalize(vec3(-0.55, -0.65, 0.55));
  float dif = max(0.0, dot(n, L));
  // vetas: lo hondo del remolino es casi negro, las crestas violeta claro
  vec3 col = mix(DEEP, BODY, smoothstep(0.0, 0.55, dif) * (0.45 + 0.9 * v));
  col = mix(col, LIGHTC, smoothstep(0.6, 1.0, dif) * smoothstep(0.45, 0.8, v) * 0.8);
  // brillo tóxico propio en las grietas del remolino (suma luz)
  float vein = smoothstep(0.58, 0.72, v) * (1.0 - smoothstep(0.72, 0.9, v));
  col += RIM * vein * 0.55 * (0.6 + 0.4 * sin(uTime * 9.0 + v * 12.0));
  // reflejo magenta en el borde opuesto a la luz (abajo a la derecha)
  float rim = pow(1.0 - nz, 2.0) * smoothstep(-0.3, 0.7, dot(nq, vec2(0.55, 0.8)));
  col += RIM * rim * 1.0;
  // en el domo, la base se oscurece (toca el piso)
  col *= mix(1.0, 0.55 + 0.45 * smoothstep(0.0, -0.18, p.y), uDome);
  // brillos: uno grande y filoso arriba a la izquierda y uno chico de rebote abajo
  vec3 R1 = reflect(-L, n);
  float spec = pow(max(0.0, R1.z), 30.0) * 1.5 + pow(max(0.0, dot(n, normalize(vec3(0.5, 0.6, 0.62)))), 60.0) * 0.6;
  col += SPEC * spec;
  col += RIM * ring * 0.9;

  // halo violeta alrededor (no en el domo): suma luz (color con poco alfa) y se apaga antes del borde del quad
  float halo = (1.0 - smoothstep(0.0, HALO, sd)) * (1.0 - body) * (1.0 - uDome);
  halo *= halo;
  vec3 outCol = col * body + HALOC * halo * 0.8;
  float outA = body + halo * 0.25;
  finalColor = vec4(outCol, outA) * uAlpha * uColor;
}
`,
  m = e => p.replace(`PALETA`, f(e)),
  h = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uSpread;  // 0..1: cuánto se abrió
uniform float uBubble;  // 0..1: cuánto burbujea
uniform float uAlpha;
uniform float uRatio;   // radio del golpe en la uv de la grilla (el lodo no pasa de ahí)
uniform float uWorld;   // unidades de mundo por unidad de uv (para medir bordes en el mundo)
uniform float uWave;    // segundos desde que cayó (la onda que se abre)
uniform vec4 uColor;

${f(l)}
const vec3 STAIN = vec3(0.10, 0.04, 0.09);
const vec3 VIEW = vec3(0.0, 0.55, 0.83);
const vec3 LIGHT = vec3(-0.3, 0.55, -0.78);

${o}

${a}

// distancia (en el mundo) al borde del lodo: el cuerpo con lóbulos y gotas satélite; negativo adentro
float sdSludge(vec2 p) {
  float r = length(p);
  vec2 dir = p / max(r, 1e-4);
  float lobes = (fbm(dir * 1.8 + uSeed) - 0.5) * 0.22 + (noise(p * 6.0 + uSeed) - 0.5) * 0.06;
  float rr = uRatio * uSpread * (0.84 + lobes);
  float sd = (r - rr) * uWorld;
  // gotas satélite: manchitas redondas entre el cuerpo y el radio del golpe
  // (none reaches the middle of the puddle)
  if (r < uRatio * 0.3) return sd;
  const float CELLS = 0.17;
  vec2 cell = floor(p / CELLS);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      vec2 h = hash2(c + uSeed * 1.3);
      if (h.x > 0.3) continue;
      vec2 center = (c + 0.2 + 0.6 * hash2(c * 2.3 + uSeed)) * CELLS;
      float dc = length(center);
      if (dc < uRatio * 0.72 || dc > uRatio * 0.9) continue;
      float rad = uRatio * (0.035 + 0.05 * h.y) * smoothstep(0.3, 0.9, uSpread);
      sd = min(sd, (length(p - center) - rad) * uWorld);
    }
  }
  return sd;
}

// burbujas del charco: suben como cúpulas y revientan en un anillo que se abre
float bubbleField(vec2 p, out float ring) {
  const float CELLS = 0.095;
  ring = 0.0;
  float best = 0.0;
  vec2 cell = floor(p / CELLS);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      vec2 h = hash2(c + uSeed);
      if (h.x > uBubble * 0.85) continue;
      vec2 center = (c + 0.25 + 0.5 * hash2(c * 1.7 + uSeed)) * CELLS;
      float ph = fract(uTime * (0.45 + 0.8 * h.y) + h.x * 5.0);
      float maxR = CELLS * (0.16 + 0.24 * h.y);
      float dl = length(p - center);
      if (ph < 0.82) {
        float br = maxR * smoothstep(0.0, 0.82, ph);
        float k = 1.0 - dl / max(br, 1e-4);
        if (k > 0.0) best = max(best, sqrt(k * (2.0 - k)) * br / CELLS);
      } else {
        float pr = (ph - 0.82) / 0.18;
        ring = max(ring, (1.0 - pr) * (1.0 - smoothstep(0.0, 0.01, abs(dl - maxR * (1.0 + 0.9 * pr)))));
      }
    }
  }
  return best;
}

float height(vec2 p, float inside, out float ring) {
  ring = 0.0;
  // bubbles only show inside the sludge
  float bub = inside > 0.0 ? bubbleField(p, ring) * inside : 0.0;
  return fbm(p * 5.0 + uSeed + uTime * 0.04) * 0.25 + bub * 1.4;
}

void main() {
  vec2 p = vUV;
  float sd = sdSludge(p);
  float aa = fwidth(sd) + 1e-3;
  float cover = 1.0 - smoothstep(-aa, aa, sd);
  // nunca toca el borde de la grilla (no se ve el cuadrado)
  float frame = 1.0 - smoothstep(0.9, 0.98, max(abs(p.x), abs(p.y)));
  // outside the sludge only the stain is left: nothing else is computed there
  if (cover <= 0.0) {
    float only = (1.0 - smoothstep(0.0, 5.0, sd)) * 0.4;
    finalColor = vec4(STAIN * only * frame * uAlpha, only * frame * uAlpha) * uColor;
    return;
  }
  // espesor: el borde es un menisco (sube en las primeras unidades de mundo)
  float thick = smoothstep(0.0, 3.5, -sd);
  float inside = smoothstep(1.0, 4.0, -sd);

  float ring;
  float unused;
  float h = height(p, inside, ring);
  float e = 0.012;
  vec2 g = vec2(height(p + vec2(e, 0.0), inside, unused) - h, height(p + vec2(0.0, e), inside, unused) - h) / e;
  vec3 n = normalize(vec3(-g.x * 0.05, 1.0, -g.y * 0.05));
  vec3 view = normalize(VIEW);
  vec3 L = normalize(LIGHT);
  // luz rasante: el lodo plano queda en violeta oscuro y solo los flancos de las burbujas se aclaran
  float dif = max(0.0, dot(n, normalize(vec3(-0.6, 0.5, 0.6))));
  float spec = pow(max(0.0, dot(n, normalize(L + view))), 90.0);
  float fres = pow(1.0 - max(0.0, dot(n, view)), 3.0);
  // manchas más espesas y más finas que se revuelven despacio: el lodo no es parejo ni quieto
  vec2 warp = vec2(fbm(p * 2.5 + vec2(uTime * 0.12, uSeed)), fbm(p * 2.5 + vec2(uSeed, -uTime * 0.1) + 4.3));
  float blotch = fbm(p * 3.2 + (warp - 0.5) * 1.6 + uSeed * 0.7);

  vec3 col = mix(DEEP, BODY, smoothstep(0.15, 0.85, dif) * (0.55 + 0.45 * thick) * (0.7 + 0.5 * blotch));
  col = mix(col, LIGHTC, smoothstep(0.7, 0.95, dif) * 0.6);
  // menisco: el labio del borde agarra la luz
  float lip = (1.0 - smoothstep(0.0, 2.5, -sd)) * cover;
  col += RIM * (lip * 0.3 + fres * 0.1);
  col += SPEC * spec * (0.6 + 0.6 * thick);
  col += RIM * ring * inside * 0.8;
  // vetas con brillo tóxico propio entre las manchas (suma luz) y que laten
  float vein = smoothstep(0.6, 0.7, blotch) * (1.0 - smoothstep(0.7, 0.82, blotch)) * inside;
  vec3 glow = RIM * vein * (0.35 + 0.15 * sin(uTime * 4.0 + blotch * 20.0));
  // la onda del golpe: un anillo brillante que se abre desde el centro y se apaga
  float waveR = uRatio * (0.15 + uWave * 2.6);
  float wave = (1.0 - smoothstep(0.0, 0.04, abs(length(p) - waveR))) * exp(-uWave * 4.0) * cover;
  col += RIM * wave * 0.9;

  // mancha oscura en la arena, justo afuera del lodo
  float stain = (1.0 - smoothstep(0.0, 5.0, sd)) * (1.0 - cover) * 0.4;
  vec3 outCol = col * cover + glow * cover + STAIN * stain;
  float outA = (cover * 0.97 + stain) * frame * uAlpha;
  finalColor = vec4(outCol * frame * uAlpha, outA) * uColor;
}
`,
  g = new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
  _ = new Uint32Array([0, 1, 2, 0, 2, 3]),
  v = .56,
  y = class {
    mesh;
    geometry;
    shader;
    uniforms;
    dome;
    constructor(a = !1, o = Math.random() * 50, s = l) {
      this.dome = a, this.geometry = new n({
        positions: g.slice(),
        uvs: g.slice(),
        indices: _.slice()
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: m(s),
          name: `sludge-glob`
        },
        resources: {
          globUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: o,
              type: `f32`
            },
            uDome: {
              value: +!!a,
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
            uStretch: {
              value: 1,
              type: `f32`
            },
            uBubble: {
              value: .6,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.globUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.radius > .2 && e.alpha > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.radius / v;
      this.mesh.position.set(e.x, e.y), this.mesh.scale.set(n, this.dome ? n * (e.domeHeight ?? 1) : n);
      let r = this.uniforms;
      r.uTime = e.time, r.uDir[0] = e.dirX, r.uDir[1] = e.dirY, r.uStretch = Math.min(1.25, Math.max(1, e.stretch)), r.uBubble = e.bubble, r.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  b = 12,
  x = 1.25,
  S = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(a = Math.random() * 50) {
      let o = s({
        x: 0,
        z: 0
      }, 1, 0, b);
      this.geometry = new n({
        positions: o.positions,
        uvs: o.uvs,
        indices: o.indices
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: h,
          name: `sludge-puddle`
        },
        resources: {
          sludgeUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: a,
              type: `f32`
            },
            uSpread: {
              value: 0,
              type: `f32`
            },
            uBubble: {
              value: 1,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uRatio: {
              value: 1 / x,
              type: `f32`
            },
            uWorld: {
              value: 40,
              type: `f32`
            },
            uWave: {
              value: 0,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.sludgeUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.spread > 0 && e.alpha > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.radio * x;
      this.geometry.positions = s(e.center, n, e.camX, b).positions;
      let r = this.uniforms;
      r.uTime = e.time, r.uSpread = e.spread, r.uBubble = e.bubble, r.uAlpha = e.alpha, r.uWorld = n, r.uWave = e.wave ?? 10
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  C = e => `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uRx;     // medio ancho de la base (px)
uniform float uRy;     // medio alto de la base (px)
uniform float uH;      // alto de la pared ahora (px)
uniform float uBreak;  // 0..1: cuánto se rompió
uniform float uFront;  // 1: pared de adelante; 0: la de atrás (el interior)
uniform float uAlpha;
uniform vec4 uColor;

${f(e)}
${o}

const float SPIKES = 9.0;
const float FLARE = 0.22;   // cuánto se abre la pared arriba

// alto de la pared en el ángulo a (con puntas y desorden), en px
float wallHeight(float a) {
  float spikes = pow(max(0.0, cos(SPIKES * a + uSeed)), 2.5);
  // lenguas entre las puntas: el borde de arriba es despeinado, no una banda pareja
  float wob = noise(vec2(a * 4.0 + uSeed, uTime * 2.0)) * 0.7 + noise(vec2(a * 11.0 - uSeed, uTime * 3.0)) * 0.3;
  return uH * (0.28 + 0.42 * wob + 0.62 * spikes);
}

void main() {
  vec2 p = vUV;               // px desde el centro de la base, y hacia arriba
  float side = uFront > 0.5 ? -1.0 : 1.0;   // la de adelante tiene la base abajo de la elipse
  // la pared se abre hacia arriba: a la altura y el radio es mayor; se aproxima con la altura sobre el centro
  float k = clamp((p.y + uRy) / max(uH * 1.4, 1.0), 0.0, 1.0);
  float rx = uRx * (1.0 + FLARE * k);
  float s = p.x / rx;
  float inside = 1.0 - abs(s);
  float c = sqrt(max(0.0, 1.0 - s * s));
  float a = atan(side * c, s);
  float baseY = side * uRy * c;
  float h = wallHeight(a);
  float y = p.y - baseY;      // altura sobre el pie de la pared en esta columna
  // distancia (px) al borde de la pared: arriba la punta, abajo el piso, a los costados la silueta
  float dTop = h - y;
  float dSide = inside * rx;
  float d = min(min(dTop, y + 2.0), dSide);
  float aa = 1.0;
  float wall = smoothstep(-aa, aa, d);
  // al romperse: agujeros que crecen y las puntas se cortan
  float holes = noise(vec2(a * 7.0 + uSeed, y * 0.08 - uTime * 3.0));
  wall *= 1.0 - smoothstep(1.0 - uBreak * 1.1, 1.05 - uBreak * 1.1, holes);

  // luz: la pared es un cilindro; la de adelante recibe luz de la izquierda, la de atrás es el interior
  float nx = s;
  float lit = clamp(0.55 - 0.45 * nx * (uFront > 0.5 ? 1.0 : -1.0), 0.0, 1.0);
  float hk = clamp(y / max(h, 1.0), 0.0, 1.0);
  float streak = noise(vec2(a * 10.0 + uSeed, y * 0.05 - uTime * 6.0));
  vec3 col = mix(DEEP, BODY, lit * (0.6 + 0.6 * streak));
  col = mix(col, LIGHTC, smoothstep(0.55, 0.95, lit * streak) * 0.6);
  // el labio de arriba agarra la luz y el borde de la silueta refleja magenta
  col += SPEC * (1.0 - smoothstep(0.0, 5.0, dTop)) * 0.45 * lit;
  col += RIM * (1.0 - smoothstep(0.0, 4.0, dSide)) * 0.6;
  col += RIM * hk * hk * 0.25;
  // brillo húmedo: una veta vertical de luz en la pared de adelante, del lado de la luz
  float wet = (1.0 - smoothstep(0.0, 0.16, abs(s + 0.45))) * (0.55 + 0.45 * streak) * uFront;
  col += SPEC * wet * 0.55;
  // el interior (pared de atrás) en sombra
  col *= mix(0.55, 1.0, uFront);
  // la lámina se afina hacia arriba: se ve más fina y deja pasar algo (las puntas siguen enteras)
  float sheet = mix(1.0, 0.72 + 0.28 * streak, smoothstep(0.35, 0.95, hk));
  float cov = wall * sheet;
  finalColor = vec4(col * cov, cov) * uAlpha * uColor;
}
`,
  w = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(a, o = Math.random() * 50, s = l) {
      this.geometry = new n({
        positions: new Float32Array(8),
        uvs: new Float32Array(8),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: C(s),
          name: `sludge-crown`
        },
        resources: {
          crownUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: o,
              type: `f32`
            },
            uRx: {
              value: 1,
              type: `f32`
            },
            uRy: {
              value: 1,
              type: `f32`
            },
            uH: {
              value: 0,
              type: `f32`
            },
            uBreak: {
              value: 0,
              type: `f32`
            },
            uFront: {
              value: +!!a,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.crownUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.h > .5 && e.alpha > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.rx * 1.3 + 2,
        r = e.ry + e.hMax * 1.4 + 2,
        i = e.ry + 2;
      this.geometry.positions = new Float32Array([e.x - n, e.y - r, e.x + n, e.y - r, e.x + n, e.y + i, e.x - n, e.y + i]), this.geometry.uvs = new Float32Array([-n, r, n, r, n, -i, -n, -i]);
      let a = this.uniforms;
      a.uTime = e.time, a.uRx = e.rx, a.uRy = e.ry, a.uH = e.h, a.uBreak = e.rotura, a.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };

function T(e, t = e.length) {
  let n = Math.max(2, t),
    r = new Float32Array(n * 4),
    i = new Float32Array(n * 4),
    a = t => e[Math.min(e.length - 1, Math.max(0, t))] ?? {
      x: 0,
      y: 0,
      hw: 0
    };
  for (let t = 0; t < n; t++) {
    let o = a(t),
      s = a(t - 1),
      c = a(t + 1),
      l = c.x - s.x,
      u = c.y - s.y,
      d = Math.hypot(l, u),
      f = e.length < 2 || d < 1e-6 ? 0 : o.hw;
    d >= 1e-6 && (l /= d, u /= d);
    let p = t * 4;
    r[p] = o.x - u * f, r[p + 1] = o.y + l * f, r[p + 2] = o.x + u * f, r[p + 3] = o.y - l * f;
    let m = t / (n - 1);
    i[p] = m, i[p + 1] = -1, i[p + 2] = m, i[p + 3] = 1
  }
  return {
    positions: r,
    uvs: i,
    indices: c(n - 1)
  }
}
var E = {
  sube: .13,
  arriba: .1,
  cae: .42
};

function D(e) {
  if (e < 0) return {
    alto: 0,
    rotura: 0,
    alpha: 0
  };
  let {
    sube: t,
    arriba: n,
    cae: r
  } = E;
  if (e < t) {
    let n = e / t;
    return {
      alto: 1 - (1 - n) * (1 - n) * (1 - n),
      rotura: 0,
      alpha: 1
    }
  }
  if (e < t + n) return {
    alto: 1,
    rotura: .15 * ((e - t) / n),
    alpha: 1
  };
  let i = Math.min(1, (e - t - n) / r);
  return {
    alto: Math.max(0, 1 - i * i),
    rotura: .15 + .85 * i,
    alpha: i >= 1 ? 0 : 1 - i * i * i
  }
}
var O = E.sube + E.arriba + E.cae;

function k(e, t, n) {
  let r = e.vh - t * n,
    i = e.h + (e.vh + r) * .5 * n;
  if (i > 0) return {
    gota: {
      x: e.x + e.vx * n,
      z: e.z + e.vz * n,
      h: i,
      vx: e.vx,
      vz: e.vz,
      vh: r
    },
    toco: !1
  };
  let a = e.h > 0 ? e.h / (e.h - i) : 0;
  return {
    gota: {
      x: e.x + e.vx * n * a,
      z: e.z + e.vz * n * a,
      h: 0,
      vx: e.vx,
      vz: e.vz,
      vh: r
    },
    toco: !0
  }
}
export {
  w as a, y as c, T as i, S as l, D as n, u as o, k as r, l as s, O as t, f as u
};
