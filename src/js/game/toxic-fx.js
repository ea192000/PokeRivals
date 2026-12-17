import { azarConSemilla as n } from "/js/arenas/common/pixels.js";
import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";

import {
  _ as r,
  d as i,
  g as a,
  n as o,
  t as s,
  u as c
} from "/js/game/textures.js";
import {
  n as l
} from "/js/game/visual-random.js";
import {
  n as u
} from "/js/game/water-puddle.js";
var d = 4,
  f = null;

function p() {
  return f ||= {
    glob: m(48, h),
    bubble: m(32, g),
    gas: Array.from({
      length: d
    }, (e, t) => m(96, (e, n) => _(e, n, 17 + t * 31)))
  }, f
}

function m(e, n) {
  let r = document.createElement(`canvas`);
  r.width = e, r.height = e;
  let i = r.getContext(`2d`);
  if (!i) throw Error(window.PR_CONSOLA.texto(`sinContextoLodo`));
  n(i, e);
  let a = t.from(r);
  return a.source.scaleMode = `linear`, a
}

function h(e, t) {
  let n = t / 2,
    r = t * .44,
    i = e.createRadialGradient(n - r * .35, n - r * .4, r * .1, n, n, r);
  i.addColorStop(0, `#a24ad6`), i.addColorStop(.45, `#5b1a80`), i.addColorStop(1, `#22062e`), e.fillStyle = i, e.beginPath(), e.arc(n, n, r, 0, Math.PI * 2), e.fill(), e.strokeStyle = `rgba(230,110,255,0.85)`, e.lineWidth = t * .05, e.beginPath(), e.arc(n, n, r * .9, Math.PI * .05, Math.PI * .75), e.stroke();
  let a = e.createRadialGradient(n - r * .38, n - r * .42, 0, n - r * .38, n - r * .42, r * .36);
  a.addColorStop(0, `rgba(255,235,255,1)`), a.addColorStop(.4, `rgba(255,190,255,0.7)`), a.addColorStop(1, `rgba(255,190,255,0)`), e.fillStyle = a, e.beginPath(), e.arc(n - r * .38, n - r * .42, r * .36, 0, Math.PI * 2), e.fill()
}

function g(e, t) {
  let n = t / 2,
    r = t * .4;
  e.fillStyle = `rgba(255,255,255,0.18)`, e.beginPath(), e.arc(n, n, r, 0, Math.PI * 2), e.fill(), e.strokeStyle = `rgba(255,255,255,0.95)`, e.lineWidth = t * .09, e.beginPath(), e.arc(n, n, r, 0, Math.PI * 2), e.stroke(), e.fillStyle = `rgba(255,255,255,1)`, e.beginPath(), e.arc(n - r * .4, n - r * .4, r * .22, 0, Math.PI * 2), e.fill()
}

function _(e, t, r) {
  let i = n(r),
    a = t / 2;
  for (let n = 0; n < 26; n++) {
    let n = i() * Math.PI * 2,
      r = i() ** .8 * t * .3,
      o = a + Math.cos(n) * r,
      s = a + Math.sin(n) * r * .85,
      c = t * (.08 + .12 * i()) * (1 - r / t * .9),
      l = Math.round(205 + 50 * Math.min(1, Math.max(0, .5 - (s - a) / t))),
      u = e.createRadialGradient(o, s, 0, o, s, c),
      d = .18 + .3 * i();
    u.addColorStop(0, `rgba(${l},${l},${l},${d})`), u.addColorStop(.6, `rgba(${l},${l},${l},${d*.5})`), u.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = u, e.fillRect(0, 0, t, t)
  }
}
var v = {
    deep: 2754104,
    body: 8002728,
    bright: 11812095,
    magenta: 14699775,
    hot: 16169215,
    gas: 11035366,
    gasDark: 7089300,
    gasLight: 14464759
  },
  y = null;

function b() {
  return y ||= {
    gas: x(128, 128, C),
    drop: x(48, 32, w),
    bubble: x(32, 32, T)
  }, y
}

function x(e, n, r) {
  let i = document.createElement(`canvas`);
  i.width = e, i.height = n;
  let a = i.getContext(`2d`);
  if (!a) throw Error(window.PR_CONSOLA.texto(`sinContextoVeneno`));
  r(a, e, n);
  let o = t.from(i);
  return o.source.scaleMode = `linear`, o
}
var S = [
  [0, .1, .46],
  [-.36, .2, .32],
  [.38, .16, .34],
  [-.18, -.2, .36],
  [.22, -.24, .32],
  [0, -.44, .24],
  [-.42, -.06, .24],
  [.44, -.08, .22]
];

function C(e, t) {
  let n = t / 2;
  for (let [r, i, a] of S) {
    let o = n + r * n,
      s = n + i * n,
      c = Math.round(150 + 105 * Math.min(1, Math.max(0, .45 - i))),
      l = e.createRadialGradient(o - a * n * .25, s - a * n * .3, 0, o, s, a * n);
    l.addColorStop(0, `rgba(255,255,255,0.85)`), l.addColorStop(.5, `rgba(${c},${c},${c},0.55)`), l.addColorStop(.82, `rgba(${c-20},${c-20},${c-20},0.2)`), l.addColorStop(1, `rgba(128,128,128,0)`), e.fillStyle = l, e.fillRect(0, 0, t, t)
  }
}

function w(e, t, n) {
  let r = n / 2,
    i = () => {
      e.beginPath(), e.moveTo(t - 3, r), e.bezierCurveTo(t * .6, r - n * .18, t * .5, 2, t * .3, 2), e.arc(t * .3, r, r - 2, -Math.PI / 2, Math.PI / 2, !0), e.bezierCurveTo(t * .5, n - 2, t * .6, r + n * .18, t - 3, r), e.closePath()
    },
    a = e.createRadialGradient(t * .26, r - n * .12, 1, t * .32, r, n * .6);
  a.addColorStop(0, `#e9a0ff`), a.addColorStop(.45, `#8e24c4`), a.addColorStop(1, `#33063f`), i(), e.fillStyle = a, e.fill(), e.save(), i(), e.clip(), e.strokeStyle = `rgba(255,90,255,0.85)`, e.lineWidth = 3, e.beginPath(), e.arc(t * .3, r + 1, r - 4, Math.PI * .15, Math.PI * .85), e.stroke(), e.restore(), e.fillStyle = `rgba(255,255,255,0.95)`, e.beginPath(), e.ellipse(t * .26, r - n * .18, t * .08, n * .09, -.3, 0, Math.PI * 2), e.fill()
}

function T(e, t) {
  let n = t / 2,
    r = e.createRadialGradient(n, n, n * .5, n, n, n * .95);
  r.addColorStop(0, `rgba(255,255,255,0.08)`), r.addColorStop(.75, `rgba(255,255,255,0.75)`), r.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = r, e.beginPath(), e.arc(n, n, n * .95, 0, Math.PI * 2), e.fill(), e.fillStyle = `rgba(255,255,255,1)`, e.beginPath(), e.arc(n * .7, n * .66, n * .18, 0, Math.PI * 2), e.fill()
}

function E(e, t, n, r, i) {
  let a = b().gas;
  for (let o = 0; o < i.count; o++) {
    let o = Math.random() * Math.PI * 2,
      s = Math.random() * i.spread * r,
      c = Math.random() < (i.front ?? .3),
      u = i.life * (.75 + Math.random() * .5),
      d = .8 + Math.random() * .4;
    (c ? e.particles : e.smoke).spawn({
      texture: a,
      x: t + Math.cos(o) * s,
      y: n + Math.sin(o) * s * .6,
      vx: ((i.vx ?? 0) + (Math.random() - .5) * i.rise * .6) * r,
      vy: ((i.vy ?? 0) - i.rise * (.6 + Math.random() * .6)) * r,
      drag: 1.4,
      life: u,
      scaleFrom: i.sizeFrom * r * d,
      scaleTo: i.sizeTo * r * d,
      alphaFrom: (i.alpha ?? .7) * (c ? .55 : 1),
      alphaTo: 0,
      tint: l([v.gas, v.gasDark, v.gasLight, v.gas]),
      rotation: Math.random() * 6.28,
      rotationSpeed: (Math.random() - .5) * 1.2,
      depthScale: r
    })
  }
}

function D(e, t, n, r, i) {
  let a = b().drop;
  for (let o = 0; o < i.count; o++) {
    let o = i.angle + (Math.random() - .5) * i.spread,
      s = (i.speedMin + Math.random() * (i.speedMax - i.speedMin)) * r,
      c = (i.sizeMin + Math.random() * (i.sizeMax - i.sizeMin)) * r,
      l = (i.stretch ?? 1) > 1 && Math.random() < .45;
    e.particles.spawn({
      texture: a,
      x: t,
      y: n,
      vx: Math.cos(o) * s,
      vy: Math.sin(o) * s - (i.lift ?? 0) * r,
      gravity: (i.gravity ?? 520) * r,
      drag: .8,
      life: (i.life ?? .6) * (.7 + Math.random() * .6),
      scaleFrom: c,
      scaleTo: c * .55,
      alphaFrom: 1,
      alphaTo: .5,
      faceVelocity: !0,
      stretch: l ? i.stretch ?? 1 : 1 + Math.random() * .3,
      depthScale: r
    })
  }
}

function O(e, t, n, r, i, a, o = .32) {
  let s = b().bubble;
  for (let c = 0; c < i; c++) {
    let i = Math.random() * Math.PI * 2,
      c = Math.random() * a * r,
      u = o * (.4 + Math.random() * .8) * r;
    e.particles.spawn({
      texture: s,
      x: t + Math.cos(i) * c,
      y: n + Math.sin(i) * c * .7,
      vx: (Math.random() - .5) * 30 * r,
      vy: -(30 + Math.random() * 60) * r,
      drag: 2,
      life: .25 + Math.random() * .3,
      scaleFrom: u * .4,
      scaleTo: u,
      alphaFrom: .95,
      alphaTo: 0,
      tint: l([v.hot, v.magenta, v.bright]),
      blend: `add`,
      depthScale: r
    })
  }
}
var k = {
    deep: 4855408,
    mid: 8073144,
    light: 11759856,
    glow: 11685375
  },
  A = [k.deep, k.mid, k.mid, k.light];

function j(e, t) {
  let n = p().gas,
    r = l(n) ?? s().puff;
  (t.front ? e.particles : e.smoke).spawn({
    texture: r,
    x: t.x,
    y: t.y,
    vx: t.vx,
    vy: t.vy,
    drag: t.drag ?? 1.1,
    gravity: t.lift ?? 0,
    life: t.life,
    scaleFrom: t.from,
    scaleTo: t.to,
    alphaFrom: t.alpha,
    alphaTo: 0,
    tint: t.tint ?? l(A),
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - .5) * 1.4,
    depthScale: t.depth
  })
}

function M(e, t) {
  e.particles.spawn({
    texture: s().glow,
    x: t.x,
    y: t.y,
    vx: t.vx ?? 0,
    vy: t.vy ?? 0,
    drag: 1.2,
    life: t.vida,
    scaleFrom: t.tamano * .7,
    scaleTo: t.tamano,
    alphaFrom: t.alfa,
    alphaTo: 0,
    tint: k.glow,
    blend: `add`,
    depthScale: t.profundidad
  })
}

function N(e, t) {
  let n = t.depth;
  for (let r = 0; r < t.count; r++) {
    let i = Math.random() * Math.PI * 2,
      a = (.4 + Math.random() * .8) * t.radius,
      o = (.45 + Math.random() * .4) * (t.radius / 48);
    j(e, {
      x: t.x + Math.cos(i) * t.radius * .2,
      y: t.y - Math.random() * t.radius * .25,
      vx: Math.cos(i) * a * 2.2,
      vy: Math.sin(i) * a * .9 - (30 + Math.random() * 60) * n,
      from: o * .5,
      to: o * (1.6 + Math.random() * .8),
      life: t.life * (.6 + Math.random() * .5),
      alpha: t.alpha * (.7 + Math.random() * .3),
      depth: n,
      drag: 2.2,
      lift: -12 * n,
      front: r % 4 == 0
    })
  }
}
var P = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uSpread;  // 0..1: cuánto se abrió
uniform float uAlpha;
uniform float uWorld;   // unidades de mundo por unidad de uv (bordes medidos en el mundo)
uniform vec2 uDir;      // hacia dónde salió el golpe (en el piso): la salpicadura se estira para ese lado
uniform vec4 uColor;

const vec3 DEEP = vec3(0.10, 0.02, 0.14);
const vec3 BODY = vec3(0.38, 0.07, 0.52);
const vec3 LIT = vec3(0.70, 0.26, 0.92);
const vec3 RIM = vec3(0.95, 0.40, 1.00);
const vec3 STAIN = vec3(0.12, 0.04, 0.10);

${c}

${o}

// distancia (en el mundo) al borde: cuerpo de lóbulos estirado hacia uDir y gotas satélite; negativo adentro
float sdSplat(vec2 p) {
  vec2 perp = vec2(-uDir.y, uDir.x);
  vec2 q = vec2(dot(p, uDir) * 0.8, dot(p, perp));
  float r = length(q);
  vec2 dir = q / max(r, 1e-4);
  float lobes = (fbm(dir * 2.2 + uSeed) - 0.5) * 0.5 + (noise(p * 7.0 + uSeed) - 0.5) * 0.08;
  float sd = (r - 0.55 * uSpread * (0.85 + lobes)) * uWorld;
  const float CELLS = 0.16;
  vec2 cell = floor(p / CELLS);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      vec2 h = hash2(c + uSeed * 1.3);
      if (h.x > 0.42) continue;
      vec2 center = (c + 0.2 + 0.6 * hash2(c * 2.3 + uSeed)) * CELLS;
      float dc = length(center);
      if (dc < 0.5 || dc > 0.86) continue;
      float rad = (0.025 + 0.045 * h.y) * smoothstep(0.25, 0.9, uSpread);
      sd = min(sd, (length(p - center) - rad) * uWorld);
    }
  }
  return sd;
}

// burbujas que suben como cúpulas y revientan en un anillo
float bubbles(vec2 p, out float ring) {
  const float CELLS = 0.11;
  ring = 0.0;
  float best = 0.0;
  vec2 cell = floor(p / CELLS);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      vec2 h = hash2(c + uSeed);
      if (h.x > 0.6) continue;
      vec2 center = (c + 0.25 + 0.5 * hash2(c * 1.7 + uSeed)) * CELLS;
      float ph = fract(uTime * (0.8 + 1.2 * h.y) + h.x * 5.0);
      float maxR = CELLS * (0.16 + 0.24 * h.y);
      float dl = length(p - center);
      if (ph < 0.8) {
        float br = maxR * smoothstep(0.0, 0.8, ph);
        float k = 1.0 - dl / max(br, 1e-4);
        if (k > 0.0) best = max(best, sqrt(k * (2.0 - k)));
      } else {
        float pr = (ph - 0.8) / 0.2;
        ring = max(ring, (1.0 - pr) * (1.0 - smoothstep(0.0, 0.012, abs(dl - maxR * (1.0 + pr)))));
      }
    }
  }
  return best;
}

void main() {
  vec2 p = vUV;
  float sd = sdSplat(p);
  float aa = fwidth(sd) + 1e-3;
  float cover = 1.0 - smoothstep(-aa, aa, sd);
  float frame = 1.0 - smoothstep(0.9, 0.98, max(abs(p.x), abs(p.y)));
  float thick = smoothstep(0.0, 4.0, -sd);
  float ring;
  float bub = bubbles(p, ring) * thick;
  // el veneno corre: manchas más claras que se mueven despacio y un brillo que pasa
  float flow = fbm(p * 4.0 + vec2(uTime * 0.6, -uTime * 0.4) + uSeed);
  vec3 col = mix(DEEP, BODY, smoothstep(0.2, 0.75, flow) * (0.5 + 0.5 * thick));
  col = mix(col, LIT, smoothstep(0.62, 0.85, flow) * 0.55 + bub * 0.6);
  float lip = (1.0 - smoothstep(0.0, 2.5, -sd)) * cover;
  col += RIM * (lip * 0.45 + ring * thick * 0.8);
  float spec = smoothstep(0.82, 0.95, noise(p * 9.0 + vec2(uTime * 1.5, 0.0) + uSeed)) * thick;
  col += vec3(1.0, 0.9, 1.0) * spec * 0.7 + vec3(1.0) * pow(bub, 6.0) * 0.6;
  float stain = (1.0 - smoothstep(0.0, 6.0, sd)) * (1.0 - cover) * 0.35;
  vec3 outCol = col * cover + STAIN * stain;
  float outA = (cover * 0.96 + stain) * frame * uAlpha;
  finalColor = vec4(outCol * frame * uAlpha, outA) * uColor;
}
`,
  F = 12,
  I = class {
    mesh;
    geometry;
    shader;
    uniforms;
    constructor(n = Math.random() * 50) {
      let o = u({
        x: 0,
        z: 0
      }, 1, 0, F);
      this.geometry = new r({
        positions: o.positions,
        uvs: o.uvs,
        indices: o.indices
      }), this.shader = e.from({
        gl: {
          vertex: i,
          fragment: P,
          name: `venom-splatter`
        },
        resources: {
          splatUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uSpread: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uWorld: {
              value: 40,
              type: `f32`
            },
            uDir: {
              value: new Float32Array([1, 0]),
              type: `vec2<f32>`
            }
          }
        }
      }), this.uniforms = this.shader.resources.splatUniforms.uniforms, this.mesh = new a({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.spread > 0 && e.alpha > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.radio / .55;
      this.geometry.positions = u(e.center, n, e.camX, F).positions;
      let r = this.uniforms;
      r.uTime = e.time, r.uSpread = e.spread, r.uAlpha = e.alpha, r.uWorld = n, r.uDir[0] = e.dir.x, r.uDir[1] = e.dir.z
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  O as a, M as c, E as i, j as l, v as n, D as o, I as r, N as s, k as t, p as u
};
