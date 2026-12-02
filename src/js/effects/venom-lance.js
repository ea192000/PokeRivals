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
var s = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform vec2 uHalf;     // medio quad en píxeles (x: a lo largo del eje, y: de costado)
uniform float uLen;     // largo de la lanza en píxeles, de la base a la punta
uniform float uWidth;   // medio ancho de la hoja (el radio que pega), en píxeles
uniform float uPad;     // del borde izquierdo del quad a la base, en píxeles
uniform float uGlow;    // margen del vaho, en píxeles
uniform vec2 uDown;     // abajo de la pantalla en el marco del quad (x: a lo largo, y: de costado)
uniform float uLight;   // +1 / -1: de qué lado del eje queda la luz
uniform float uTime;
uniform float uSeed;
uniform float uHeat;    // 0..1: cuánto arde
uniform float uBoil;    // 0..1: cuánto hierve (burbujas)
uniform float uAlpha;
uniform vec4 uColor;

const vec3 DEEP = vec3(0.16, 0.02, 0.24);
const vec3 BODY = vec3(0.48, 0.08, 0.68);
const vec3 MAG = vec3(0.86, 0.22, 0.98);
const vec3 HOT = vec3(1.00, 0.64, 1.00);
const vec3 CORE = vec3(1.00, 0.93, 1.00);
const vec3 HALO = vec3(0.62, 0.12, 0.92);

${o}

${a}

vec3 venomRamp(float h) {
  vec3 c = mix(DEEP, BODY, smoothstep(0.05, 0.35, h));
  c = mix(c, MAG, smoothstep(0.35, 0.6, h));
  c = mix(c, HOT, smoothstep(0.62, 0.82, h));
  c = mix(c, CORE, smoothstep(0.86, 1.0, h));
  return c;
}

// medio ancho a la altura u: un asta que sale de una gota en el miembro y una hoja de lanza ancha
// (del ancho del radio que pega, uWidth) cuyo centro cae sobre el círculo de las reglas, en aguja
float widthAt(float u) {
  float t = clamp(u / max(uLen, 1.0), 0.0, 1.0);
  float shaft = uWidth * 0.36 * (1.0 + 0.45 * exp(-pow(t / 0.08, 2.0))) * (1.0 - smoothstep(0.5, 0.85, t));
  // hoja: sube de a poco desde el asta, el ancho máximo en t = 0,68 y una punta larga y fina
  float x = clamp((t - 0.38) / 0.62, 0.0, 1.0);
  float head = uWidth * sin(3.14159265 * pow(x, 0.58)) * mix(1.0, 0.9, x);
  return max(shaft, head);
}

// hilos que cuelgan del lado de abajo: celdas a lo largo de la lanza, cada una con un hilo que crece
float drips(vec2 q, out float tip) {
  tip = 0.0;
  float side = sign(uDown.y + 1e-4);
  float hang = abs(uDown.y);
  if (hang < 0.25) return 1e4;
  const float CELL = 16.0;
  float best = 1e4;
  float ci = floor(q.x / CELL);
  for (int i = -1; i <= 1; i++) {
    float c = ci + float(i);
    vec2 h = hash2(vec2(c, uSeed));
    if (h.x > 0.55) continue;
    float uc = (c + 0.25 + 0.5 * h.y) * CELL;
    if (uc < uWidth * 0.3 || uc > uLen * 0.85) continue;
    float ph = fract(uTime * (0.9 + 0.8 * h.x) + h.y * 3.0);
    float len = uWidth * (0.5 + 1.1 * h.x) * smoothstep(0.0, 0.7, ph) * hang;
    vec2 a = vec2(uc, side * widthAt(uc) * 0.7);
    vec2 b = a + normalize(uDown) * len;
    vec2 pa = q - a;
    vec2 ba = b - a;
    float k = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
    // hilo fino que termina en una gota redonda
    float r = mix(2.4, 1.2, k) + 2.2 * smoothstep(0.75, 1.0, k);
    float d = length(pa - ba * k) - r;
    if (d < best) {
      best = d;
      tip = k;
    }
  }
  return best;
}

// burbujas adentro: celdas que se hinchan y revientan en un anillo
float boil(vec2 q, out float ring) {
  const float CELL = 11.0;
  ring = 0.0;
  float best = 0.0;
  vec2 cell = floor(q / CELL);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      vec2 h = hash2(c + uSeed);
      if (h.x > 0.25 + 0.55 * uBoil) continue;
      vec2 center = (c + 0.25 + 0.5 * hash2(c * 1.7 + uSeed)) * CELL;
      float ph = fract(uTime * (1.4 + 1.6 * h.y) + h.x * 7.0);
      float maxR = CELL * (0.2 + 0.25 * h.y);
      float dl = length(q - center);
      if (ph < 0.8) {
        float br = maxR * smoothstep(0.0, 0.8, ph);
        best = max(best, 1.0 - smoothstep(br * 0.6, br, dl));
      } else {
        float pr = (ph - 0.8) / 0.2;
        ring = max(ring, (1.0 - pr) * (1.0 - smoothstep(0.0, 1.2, abs(dl - maxR * (1.0 + pr)))));
      }
    }
  }
  return best;
}

void main() {
  vec2 p = vUV * uHalf;
  vec2 q = vec2(p.x + uHalf.x - uPad, p.y);
  float t = clamp(q.x / max(uLen, 1.0), 0.0, 1.0);
  float tm = uTime;

  // flujo hacia la punta: un campo que tuerce a otro, dos capas a distinta velocidad
  vec2 w = vec2(noise(vec2(q.x * 0.035 - tm * 5.0, q.y * 0.06 + uSeed)), noise(vec2(q.x * 0.03 - tm * 4.0 + 3.1, q.y * 0.07 - 2.3)));
  float n1 = fbm(vec2(q.x * 0.05 - tm * 9.0, q.y * 0.08 + (w.x - 0.5) * 1.6 + uSeed));
  float n2 = fbm(vec2(q.x * 0.11 - tm * 14.0 + 7.0, q.y * 0.16 + (w.y - 0.5) * 2.0));
  float n = n1 * 0.62 + n2 * 0.38;

  // forma: tubo con borde líquido; la base es una gota redonda y la punta una aguja, y lejos de la
  // base el ruido le saca lenguas (el veneno se desprende)
  float wid = max(widthAt(max(q.x, 0.0)), 0.5);
  float r = abs(q.y) / wid;
  float baseCap = max(0.0, -q.x) / max(uWidth, 1.0);
  float tipCap = max(0.0, q.x - uLen) / max(uWidth, 1.0) * 14.0;
  float cap = length(vec2(r, baseCap + tipCap));
  float body = 1.0 - cap + (n - 0.5) * mix(0.24, 0.34, t);
  // distancia en píxeles: lo que falta para el borde, medido en anchos del tubo a esa altura
  float sdBody = -body * wid;
  float dtip;
  float sdDrip = drips(q, dtip);
  float sd = min(sdBody, sdDrip);
  float aa = fwidth(sd) * 0.75 + 1e-3;
  float mask = 1.0 - smoothstep(-aa, aa, sd);

  // temperatura: espesor del tubo, más caliente al centro y hacia la punta; el ruido le saca vetas
  float thick = sqrt(max(0.0, 1.0 - min(1.0, r * r)));
  float h = thick * (0.42 + 0.22 * t) + (n - 0.5) * 0.45 + uHeat * 0.06;
  vec3 col = venomRamp(clamp(h, 0.0, 1.0));
  // vetas calientes: las crestas del flujo (donde el ruido cruza el medio) corren hacia la punta
  float vein = (1.0 - smoothstep(0.0, 0.05, abs(n1 - 0.5))) * smoothstep(0.15, 0.6, thick);
  float vein2 = (1.0 - smoothstep(0.0, 0.035, abs(n2 - 0.52))) * smoothstep(0.3, 0.8, thick);
  col = mix(col, HOT, vein * 0.75);
  col = mix(col, MAG, vein2 * 0.6);
  // el núcleo: una línea caliente por el eje que se enciende en la hoja
  float core = (1.0 - smoothstep(0.0, 0.22, r)) * smoothstep(0.35, 0.65, t) * (0.6 + 0.4 * uHeat);
  col = mix(col, CORE, core * 0.85);
  // hilos: veneno más frío y oscuro, con la gota de la punta brillante
  float onDrip = step(sdDrip, sdBody);
  col = mix(col, mix(BODY, MAG, smoothstep(0.7, 1.0, dtip)), onDrip);

  // vetas de brillo que corren rápido por el lado de la luz
  float s = clamp(q.y / wid, -1.0, 1.0) * uLight;
  float band = 1.0 - smoothstep(0.05, 0.16, abs(s - 0.5));
  float streak = smoothstep(0.55, 0.85, noise(vec2(q.x * 0.06 - tm * 22.0, 3.0 + uSeed)));
  col += vec3(1.0) * band * streak * (1.0 - onDrip) * smoothstep(0.05, 0.2, t) * 0.9;
  // brillo fijo más ancho debajo de las vetas: el líquido es brilloso
  col = mix(col, HOT, (1.0 - smoothstep(0.1, 0.3, abs(s - 0.42))) * 0.25 * (1.0 - onDrip));

  // burbujas que hierven adentro
  float ring;
  float bub = boil(q, ring) * thick * (1.0 - onDrip);
  col = mix(col, MAG, bub * 0.35);
  col += HOT * ring * thick * 0.9 + CORE * pow(bub, 5.0) * 0.5;

  // cuerpo opaco, núcleo casi aditivo (suma luz); vaho alrededor aditivo puro.
  // el vaho y todo lo de afuera se apaga antes del borde del quad (nunca se ve el rectángulo)
  float frame = 1.0 - smoothstep(0.82, 0.97, max(abs(vUV.x), abs(vUV.y)));
  float a = mask * uAlpha * frame;
  float cover = mix(0.97, 0.8, smoothstep(0.8, 1.0, h));
  float hd = max(sd, 0.0) / (uGlow * 0.6);
  float halo = (1.0 - mask) * (1.0 - smoothstep(0.0, 1.0, hd)) * (1.0 - smoothstep(0.0, 1.0, hd)) * (0.18 + 0.22 * uHeat) * uAlpha * frame;
  finalColor = vec4(col * a + HALO * halo, a * cover) * uColor;
}
`,
  c = new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
  l = new Uint32Array([0, 1, 2, 0, 2, 3]),
  u = {
    factor: 1.6,
    min: 10
  };

function d(e, t) {
  let n = Math.max(u.min, t * u.factor),
    r = t,
    i = t * .5;
  return {
    halfX: (r + e + i) / 2 + n,
    halfY: t * 1.4 + t * 1.6 + n,
    pad: n + r,
    glow: n
  }
}

function f(e, t) {
  return t - e >= 0 ? 1 : -1
}

function p(e, t) {
  return {
    x: t,
    y: e
  }
}
var m = class {
  mesh;
  geometry;
  shader;
  uniforms;
  constructor(a = Math.random() * 50) {
    this.geometry = new n({
      positions: c.slice(),
      uvs: c.slice(),
      indices: l.slice()
    }), this.shader = e.from({
      gl: {
        vertex: r,
        fragment: s,
        name: `venom-lance`
      },
      resources: {
        lanceUniforms: {
          uHalf: {
            value: new Float32Array([1, 1]),
            type: `vec2<f32>`
          },
          uLen: {
            value: 1,
            type: `f32`
          },
          uWidth: {
            value: 1,
            type: `f32`
          },
          uPad: {
            value: 1,
            type: `f32`
          },
          uGlow: {
            value: 1,
            type: `f32`
          },
          uDown: {
            value: new Float32Array([0, 1]),
            type: `vec2<f32>`
          },
          uLight: {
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
          uHeat: {
            value: 0,
            type: `f32`
          },
          uBoil: {
            value: 0,
            type: `f32`
          },
          uAlpha: {
            value: 1,
            type: `f32`
          }
        }
      }
    }), this.uniforms = this.shader.resources.lanceUniforms.uniforms, this.mesh = new i({
      geometry: this.geometry,
      shader: this.shader,
      texture: t.WHITE
    }), this.mesh.visible = !1
  }
  draw(e) {
    let t = e.tipX - e.baseX,
      n = e.tipY - e.baseY,
      r = Math.hypot(t, n),
      i = r > .5 && e.width > .3 && e.alpha > 0;
    if (this.mesh.visible = i, !i) return;
    let a = t / r,
      o = n / r,
      s = d(r, e.width),
      c = s.halfX - s.pad;
    this.mesh.position.set(e.baseX + a * c, e.baseY + o * c), this.mesh.rotation = Math.atan2(o, a), this.mesh.scale.set(s.halfX, s.halfY);
    let l = this.uniforms,
      u = p(a, o);
    l.uHalf[0] = s.halfX, l.uHalf[1] = s.halfY, l.uLen = r, l.uWidth = e.width, l.uPad = s.pad, l.uGlow = s.glow, l.uDown[0] = u.x, l.uDown[1] = u.y, l.uLight = f(a, o), l.uTime = e.time, l.uHeat = e.heat, l.uBoil = e.boil, l.uAlpha = e.alpha
  }
  hide() {
    this.mesh.visible = !1
  }
  destroy() {
    this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
  }
};
export {
  m as t
};
