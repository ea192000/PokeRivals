import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  ja as n
} from "/js/rules/regions.js";
import "/js/game/curves.js";
import {
  _ as r,
  d as i,
  g as a,
  u as o
} from "/js/game/textures.js";
var s = {
    navy: [.06, .2, .33],
    teal: [.12, .56, .7],
    cyan: [0, .9, 1],
    light: [.56, .96, 1]
  },
  c = {
    navy: [.32, .05, .04],
    teal: [.86, .2, .1],
    cyan: [1, .45, .14],
    light: [1, .84, .56]
  },
  l = 7,
  u = 10;

function d(e, t) {
  let n = e.length > 0 ? Math.min(1, Math.max(0, t / e.length)) : 1;
  return e.half0 + (e.half1 - e.half0) * n ** +e.pow
}

function f(e, t) {
  let r = {
      x: -e.dir.z,
      z: e.dir.x
    },
    i = e.length + u,
    a = new Float32Array(132),
    o = new Float32Array(132);
  for (let s = 0; s <= 32; s++) {
    let c = -4 + (i - -4) * s / 32,
      u = c >= e.length - e.head * 1.4,
      f = Math.max(d(e, c), u ? e.headHalf * 1.15 : 0) + l;
    for (let i = 0; i < 2; i++) {
      let l = i === 0 ? -f : f,
        u = n(e.origin.x + e.dir.x * c + r.x * l, e.origin.z + e.dir.z * c + r.z * l, t),
        d = (s * 2 + i) * 2;
      a[d] = u.sx, a[d + 1] = u.sy, o[d] = c, o[d + 1] = l
    }
  }
  let s = new Uint32Array(192);
  for (let e = 0; e < 32; e++) {
    let t = e * 2;
    s.set([t, t + 1, t + 3, t, t + 3, t + 2], e * 6)
  }
  return {
    positions: a,
    uvs: o,
    indices: s
  }
}
var p = 1.15;

function m(e, t, r, i) {
  let a = {
      x: -t.z,
      z: t.x
    },
    o = new Float32Array(578),
    s = new Float32Array(578);
  for (let c = 0; c <= 16; c++)
    for (let l = 0; l <= 16; l++) {
      let u = (-1 + 2 * l / 16) * p,
        d = (-1 + 2 * c / 16) * p,
        f = n(e.x + (t.x * u + a.x * d) * r, e.z + (t.z * u + a.z * d) * r, i),
        m = (c * 17 + l) * 2;
      o[m] = f.sx, o[m + 1] = f.sy, s[m] = u, s[m + 1] = d
    }
  let c = new Uint32Array(1536);
  for (let e = 0; e < 16; e++)
    for (let t = 0; t < 16; t++) {
      let n = e * 17 + t;
      c.set([n, n + 1, n + 16 + 2, n, n + 16 + 2, n + 16 + 1], (e * 16 + t) * 6)
    }
  return {
    positions: o,
    uvs: s,
    indices: c
  }
}
var h = e => `vec3(${e.map(e=>e.toFixed(3)).join(`, `)})`,
  g = `
const vec3 C_NAVY = ${h(s.navy)};
const vec3 C_TEAL = ${h(s.teal)};
const vec3 C_CYAN = ${h(s.cyan)};
const vec3 C_LIGHT = ${h(s.light)};
const vec3 H_NAVY = ${h(c.navy)};
const vec3 H_TEAL = ${h(c.teal)};
const vec3 H_CYAN = ${h(c.cyan)};
const vec3 H_LIGHT = ${h(c.light)};
`,
  _ = `
  vec3 NAVY = mix(C_NAVY, H_NAVY, uHit);
  vec3 TEAL = mix(C_TEAL, H_TEAL, uHit);
  vec3 CYAN = mix(C_CYAN, H_CYAN, uHit);
  vec3 LIGHT = mix(C_LIGHT, H_LIGHT, uHit);
`,
  v = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uLength;
uniform float uHalf0;
uniform float uHalf1;
uniform float uPow;
uniform float uHead;
uniform float uHeadHalf;
uniform float uTime;
uniform float uAlpha;
uniform float uHit;
uniform vec4 uColor;

${o}
${g}

float hwAt(float a) {
  float k = clamp(a / max(uLength, 1e-3), 0.0, 1.0);
  return uHalf0 + (uHalf1 - uHalf0) * pow(k, uPow);
}

// línea de medio ancho w (unidades de mundo), nunca más fina que ~1 píxel
float line(float d, float w, float px) {
  float ww = max(w, px * 0.6);
  return 1.0 - smoothstep(ww, ww + px, d);
}

void main() {
${_}
  float a = vUV.x;
  float c = vUV.y;
  float ac = abs(c);
  float L = uLength;
  float t = uTime;
  float px = max(fwidth(c), 1e-3);
  float hw = hwAt(a);
  float headStart = L - uHead;
  // crece desde el lanzador y no pasa de la punta
  float startF = smoothstep(-2.0, 12.0, a);
  float inRange = step(a, L);

  // --- área que pega: banda tenue con rieles y muescas en el borde exacto ---
  float band = cut(0.0, hw - ac) * inRange * step(a, headStart + uHead * 0.35);
  float railZone = step(a, headStart + uHead * 0.2);
  float rail = line(abs(ac - hw), 0.45, px) * railZone;
  float sp = max(16.0, L / 8.0);
  float tk = abs(fract(a / sp) - 0.5) * sp;
  float tick = line(tk, 0.5, px) * (1.0 - smoothstep(2.8, 3.4, abs(ac - hw))) * railZone * step(8.0, a);

  // --- asta: núcleo blanco-celeste, brillo, de oscuro (atrás) a brillante (adelante) ---
  float shaftEnd = headStart + uHead * 0.55;
  float onShaft = step(a, shaftEnd);
  float core = line(ac, 1.3, px) * onShaft;
  float glow = exp(-ac / 3.2) * onShaft;
  float along = smoothstep(0.0, L, a);
  vec3 shaftCol = mix(TEAL, CYAN, along);

  // chevrones en V que corren hacia la punta
  float q = (a + ac * 1.3) / 10.0 - t * 1.4;
  float f = fract(q);
  float chev = (1.0 - smoothstep(0.16, 0.16 + px / 10.0 * 2.0, f)) * (1.0 - smoothstep(3.4, 4.0, ac)) * step(12.0, a) * step(a, headStart);

  // --- punta de plumas: triángulo con cola de golondrina y plumas en V paralelas al borde ---
  float dist = L - a;                 // distancia a la punta
  float x = dist / max(uHead, 1e-3);  // 0 en la punta, 1 atrás
  float edge = x * uHeadHalf - ac;    // >0 adentro del triángulo
  float notch = x > 0.72 ? ac - (x - 0.72) * uHeadHalf * 2.4 - 1.2 : 1.0; // >0 fuera de la muesca
  float head = cut(0.0, edge) * cut(0.0, notch) * step(0.0, dist) * step(x, 1.3);
  float s = dist - ac * (uHead / max(uHeadHalf, 1e-3));
  float g = abs(fract(s / 9.0 - t * 0.6) - 0.5);
  float feather = 1.0 - smoothstep(0.14, 0.14 + px / 9.0 * 2.0, g);
  float rim = head * (1.0 - smoothstep(0.0, 1.6 * px + 0.5, min(edge, notch)));
  float tipHot = exp(-dist / 7.0) * head;
  float tipGlow = exp(-length(vec2(a - L, c)) / 5.0) * 0.5;

  // --- composición: la banda tapa (oscura, para leerse sobre la arena clara), lo demás brilla ---
  float bandA = band * 0.2;
  vec3 col = NAVY * bandA;
  float lightA = rail * 0.6 + tick * 0.85 + core * 0.95 + glow * 0.4 + chev * 0.9;
  col += CYAN * (rail * 0.6 + tick * 0.85) + mix(shaftCol, LIGHT, 0.6) * core * 0.95 + shaftCol * glow * 0.45 + mix(CYAN, LIGHT, 0.6) * chev * 0.9;
  // la punta: cuerpo celeste saturado, plumas claras, filo y punta blancos
  float headA = head * (0.6 + 0.35 * feather) + rim * 0.7;
  col += mix(CYAN * 0.85, LIGHT, feather) * head * (0.6 + 0.35 * feather) + vec3(1.0) * (rim * 0.7 + tipHot * 0.45);
  col += CYAN * tipGlow;
  float alpha = clamp(bandA + lightA * 0.8 + headA * 0.85, 0.0, 1.0);
  finalColor = vec4(col, alpha) * startF * uAlpha * uColor;
}
`,
  y = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uGap;
uniform float uFill;
uniform float uThick; // medio grosor máximo de la medialuna, en radios
uniform float uSector; // >0: solo el abanico de ese medio ángulo hacia +x (golpes en arco)
uniform float uTime;
uniform float uAlpha;
uniform float uHit;
uniform vec4 uColor;

${g}

const float PI = 3.14159265;

float line(float d, float w, float px) {
  float ww = max(w, px * 0.6);
  return 1.0 - smoothstep(ww, ww + px, d);
}

void main() {
${_}
  vec2 p = vUV;
  float r = length(p);
  float aa = abs(atan(p.y, p.x)); // 0 hacia donde apunta
  float px = max(fwidth(r), 1e-4);
  bool open = uGap > 0.0;
  // la medialuna se afina hasta una punta en cada lado del hueco
  float k = open ? smoothstep(uGap, uGap + 1.5, aa) : 1.0;
  float visible = open ? step(uGap, aa) : 1.0;
  float main = line(abs(r - 0.84), mix(uThick * 0.18, uThick, k), px) * visible;
  // anillo de adorno punteado, que gira despacio
  float dash = step(0.45, fract(atan(p.y, p.x) * 16.0 / (2.0 * PI) + uTime * 0.12));
  float inner = line(abs(r - 0.68), 0.012, px) * dash * (open ? step(uGap + 0.45, aa) : 1.0);
  // filo fino de afuera
  float outer = line(abs(r - 0.96), 0.008, px) * (open ? step(uGap + 0.7, aa) : 1.0);
  // rombos sobre la medialuna
  float seg = abs(fract(atan(p.y, p.x) * 8.0 / (2.0 * PI)) - 0.5) * 2.0 * PI / 8.0 * 0.84;
  float dsz = uThick * 0.8;
  float diamond = (1.0 - smoothstep(0.0, px * 1.5 / dsz, seg / dsz + abs(r - 0.84) / dsz - 1.0)) * k * visible;
  float glow = exp(-abs(r - 0.84) / (uThick * 1.6)) * (open ? smoothstep(uGap, uGap + 0.9, aa) : 1.0) * 0.35;
  float fill = uFill * (1.0 - smoothstep(0.84 - px, 0.84, r));
  // abanico: solo el arco hacia donde apunta, con sus dos lados marcados
  float sideLine = 0.0;
  if (uSector > 0.0) {
    float inSector = 1.0 - smoothstep(uSector, uSector + px * 2.0, aa);
    main *= inSector;
    fill *= inSector;
    inner *= inSector;
    outer = 0.0;
    diamond *= inSector;
    glow *= inSector;
    float dSide = r * abs(sin(aa - uSector));
    sideLine = line(dSide, uThick * 0.35, px) * step(r, 0.84) * step(aa, uSector + 0.3) * step(uSector - 0.3, aa);
  }

  vec3 col = NAVY * fill + mix(CYAN, LIGHT, 0.5) * (main + sideLine) + vec3(1.0) * diamond * 0.8 + TEAL * inner * 0.9 + CYAN * outer * 0.6 + CYAN * glow;
  float alpha = clamp(fill + (main + sideLine) * 0.9 + diamond * 0.8 + inner * 0.7 + outer * 0.5 + glow * 0.5, 0.0, 1.0);
  finalColor = vec4(col, alpha) * uAlpha * uColor;
}
`,
  b = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(n, o, s, c) {
      this.geometry = new r({
        positions: c.positions,
        uvs: c.uvs,
        indices: c.indices
      }), this.shader = e.from({
        gl: {
          vertex: i,
          fragment: n,
          name: o
        },
        resources: {
          aimUniforms: s
        }
      }), this.uniforms = this.shader.resources.aimUniforms.uniforms, this.mesh = new a({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    set hit(e) {
      this.uniforms.uHit = Math.max(0, Math.min(1, e))
    }
    place(e) {
      this.geometry.positions = e.positions, this.geometry.uvs = e.uvs, this.mesh.visible = !0
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  x = class extends b {
    constructor() {
      let e = e => ({
          value: e,
          type: `f32`
        }),
        t = f({
          origin: {
            x: 0,
            z: 0
          },
          dir: {
            x: 1,
            z: 0
          },
          length: 1,
          half0: 1,
          half1: 1,
          pow: 1,
          head: 1,
          headHalf: 1
        }, 0);
      super(v, `aim-lane`, {
        uHit: e(0),
        uLength: e(1),
        uHalf0: e(1),
        uHalf1: e(1),
        uPow: e(1),
        uHead: e(1),
        uHeadHalf: e(1),
        uTime: e(0),
        uAlpha: e(1)
      }, t)
    }
    draw(e, t, n, r = 1) {
      if (!(e.length > 0)) {
        this.hide();
        return
      }
      this.place(f(e, t));
      let i = this.uniforms;
      i.uLength = e.length, i.uHalf0 = e.half0, i.uHalf1 = e.half1, i.uPow = e.pow, i.uHead = e.head, i.uHeadHalf = e.headHalf, i.uTime = n, i.uAlpha = r
    }
  },
  S = 2.2,
  C = class extends b {
    constructor() {
      let e = e => ({
        value: e,
        type: `f32`
      });
      super(y, `aim-ring`, {
        uHit: e(0),
        uSector: e(0),
        uGap: e(0),
        uFill: e(0),
        uThick: e(.07),
        uTime: e(0),
        uAlpha: e(1)
      }, m({
        x: 0,
        z: 0
      }, {
        x: 1,
        z: 0
      }, 1, 0))
    }
    draw(e, t, n, r, i) {
      if (!(n > 0)) {
        this.hide();
        return
      }
      let a = n / .84;
      this.place(m(e, t, a, r));
      let o = this.uniforms;
      o.uThick = Math.min(.07, S / a), o.uGap = i.gap, o.uSector = i.sector ?? 0, o.uFill = i.fill, o.uTime = i.time, o.uAlpha = i.alpha ?? 1
    }
  };
export {
  C as n, m as r, x as t
};
