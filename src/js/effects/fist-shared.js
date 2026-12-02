import "/js/game/curves.js";
import {
  _ as e
} from "/js/game/textures.js";
import {
  n as t
} from "/js/game/shader-mesh.js";
import {
  t as n
} from "/js/effects/shadow-fist-shader.js";
import {
  c as r
} from "/js/effects/superpower-shapes.js";
var i = e => e.toFixed(3),
  a = n,
  o = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uPower;
uniform float uSmear;
uniform float uBurst;
uniform float uHeat;
uniform float uFacing;
uniform float uMirror;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec2 uU;
uniform vec2 uN;
uniform vec2 uUp;
uniform vec4 uColor;
`,
  s = `
float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
`,
  c = `
const float KX = ${i(a.nudillosX)};
const float KR = ${i(a.nudillo)};
const float FX = ${i(a.dedosX)};
const float FR = ${i(a.dedo)};
const vec4 KY = vec4(${a.nudillosY.map(i).join(`, `)});
const vec2 TA = vec2(${i(a.pulgar.ax)}, ${i(a.pulgar.ay)});
const vec2 TB = vec2(${i(a.pulgar.bx)}, ${i(a.pulgar.by)});
const float TR = ${i(a.pulgar.r)};

// de perfil (x hacia adelante, y de costado): dorso, nudillos, dedos plegados, pulgar y antebrazo
float sdSide(vec2 p) {
  float d = sdRoundBox(p - vec2(${i(a.dorso.cx)}, ${i(a.dorso.cy)}), vec2(${i(a.dorso.hx)}, ${i(a.dorso.hy)}), ${i(a.dorso.r)});
  for (int i = 0; i < 4; i++) {
    d = smin(d, length(p - vec2(KX, KY[i])) - KR, 0.07);
    d = smin(d, length(p - vec2(FX, KY[i] * 0.95)) - FR, 0.05);
  }
  d = smin(d, sdCapsule(p, TA, TB, TR), 0.06);
  float arm = sdCapsule(p, vec2(${i(a.brazo.ax)}, 0.0), vec2(${i(a.brazo.bx)}, 0.0), ${i(a.brazo.r)} - 0.04 * clamp(-p.x - 0.5, 0.0, 2.0));
  return smin(d, arm, 0.2);
}
// de frente (pantalla, y hacia abajo): fila de nudillos arriba, dedos plegados, pulgar cruzado abajo
float sdFront(vec2 p) {
  float d = sdRoundBox(p - vec2(0.0, 0.04), vec2(0.6, 0.46), 0.3);
  for (int i = 0; i < 4; i++) {
    float x = -0.42 + 0.28 * float(i);
    d = smin(d, length(p - vec2(x, -0.36)) - 0.2, 0.08);
    d = smin(d, length(p - vec2(x, 0.0)) - 0.17, 0.06);
  }
  return smin(d, sdCapsule(p, vec2(-0.5, 0.36), vec2(0.2, 0.4), 0.15), 0.06);
}
vec2 toScreen(vec2 q) {
  vec2 s = uU * q.x + uN * q.y;
  return vec2(s.x * uMirror, s.y);
}
float sdMix(vec2 q) {
  return mix(sdSide(vec2(q.x, q.y * uMirror)), sdFront(toScreen(q)), uFacing);
}
`;

function l(e) {
  let t = -e.u.y,
    n = -e.n.y,
    r = Math.hypot(t, n) || 1;
  return {
    x: t / r,
    y: n / r
  }
}
var u = class extends t {
  constructor(t, n, r) {
    let i = new e({
      positions: new Float32Array(8),
      uvs: new Float32Array(8),
      indices: new Uint32Array([0, 1, 2, 0, 2, 3])
    });
    super(i, {
      fragment: t,
      name: n,
      uniforms: {
        uPower: {
          value: 0,
          type: `f32`
        },
        uSmear: {
          value: 0,
          type: `f32`
        },
        uBurst: {
          value: 0,
          type: `f32`
        },
        uHeat: {
          value: 0,
          type: `f32`
        },
        uFacing: {
          value: 0,
          type: `f32`
        },
        uMirror: {
          value: 1,
          type: `f32`
        },
        uTime: {
          value: 0,
          type: `f32`
        },
        uSeed: {
          value: r,
          type: `f32`
        },
        uAlpha: {
          value: 1,
          type: `f32`
        },
        uU: {
          value: new Float32Array([1, 0]),
          type: `vec2<f32>`
        },
        uN: {
          value: new Float32Array([0, 1]),
          type: `vec2<f32>`
        },
        uUp: {
          value: new Float32Array([0, -1]),
          type: `vec2<f32>`
        }
      }
    })
  }
  draw(e) {
    let t = e.alpha > 0 && e.power > 0 && e.radius > 0;
    if (this.mesh.visible = t, !t) return;
    let n = e.smear * (1 - .75 * e.ejes.frente),
      i = r(e.x, e.y, e.radius, e.ejes, n, e.burst);
    this.geometry.positions = i.positions, this.geometry.uvs = i.uvs;
    let {
      u: a,
      n: o,
      acorte: s,
      frente: c
    } = e.ejes, u = this.u;
    u.uU.set([a.x * s, a.y * s]), u.uN.set([o.x, o.y]);
    let d = l(e.ejes);
    u.uUp.set([d.x, d.y]), u.uPower = e.power, u.uSmear = n, u.uBurst = e.burst, u.uHeat = e.heat, u.uFacing = c, u.uMirror = e.mirror, u.uTime = e.time, u.uAlpha = e.alpha
  }
};
export {
  c as i, o as n, s as r, u as t
};
