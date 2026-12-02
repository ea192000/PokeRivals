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
  t as s
} from "/js/effects/rock-art.js";
import {
  a as c,
  c as l,
  i as u,
  l as d,
  o as f,
  s as p,
  t as m
} from "/js/effects/rock-shapes.js";
var h = new Map;

function g(e) {
  let t = Math.abs(Math.floor(e)) % 2147483646 + 1;
  return () => (t = t * 16807 % 2147483647) / 2147483647
}

function _(e, t) {
  let n = `${e}:${t}`,
    r = h.get(n);
  if (r) return r;
  let i = g(t * 7919 + (e === `pilar` ? 101 : e === `esquirla` ? 57 : 3));
  for (let e = 0; e < 4; e++) i();
  let a = e === `pilar` ? c(i, v) : e === `esquirla` ? u(i) : f(i),
    o = new Float32Array(72);
  a.forEach((e, t) => o.set([e.n[0], e.n[1], e.n[2], e.d], t * 4));
  let s = {
    planes: o,
    count: a.length,
    bound: p(a),
    kind: e
  };
  return h.set(n, s), s
}
var v = 3.2,
  y = e => `vec3(${((e>>16&255)/255).toFixed(3)}, ${((e>>8&255)/255).toFixed(3)}, ${((e&255)/255).toFixed(3)})`,
  b = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform vec4 uPlanes[18];
uniform float uCount;
uniform mat3 uRotT;
uniform vec3 uInvScale;
uniform vec3 uUp;
uniform float uGround;
uniform float uPx;
uniform float uAlpha;
uniform float uFlash;
uniform float uCrack;
uniform float uDust;
uniform float uSoil;
uniform float uSeed;
uniform vec4 uColor;
${o}
${a}
const vec3 C_DEEP = ${y(s.tones[3])};
const vec3 C_DARK = ${y(s.tones[2])};
const vec3 C_MID = ${y(s.tones[1])};
const vec3 C_LIGHT = ${y(s.tones[0])};
const vec3 C_RIM = ${y(s.rim)};
const vec3 C_CRACK = ${y(s.crack)};
const vec3 C_DUST = ${y(s.dust)};
const vec3 C_SOIL = ${y(s.crater)};
// luz fija de la vista: arriba a la izquierda y hacia el que mira
const vec3 L = vec3(-0.58, 0.72, 0.28);

vec3 tone(float k) {
  vec3 c = mix(C_DEEP, C_DARK, smoothstep(0.0, 0.34, k));
  c = mix(c, C_MID, smoothstep(0.3, 0.66, k));
  return mix(c, C_LIGHT, smoothstep(0.62, 1.0, k));
}

void main() {
  vec3 p0 = vec3(vUV.x, -vUV.y, 0.0);
  vec3 o0 = (uRotT * p0) * uInvScale;
  vec3 v = (uRotT * vec3(0.0, 0.0, 1.0)) * uInvScale;
  float tUp = 1e5;
  float t2 = 1e5;
  float tLo = -1e5;
  vec3 nK = vec3(0.0, 0.0, 1.0);
  bool outside = false;
  for (int i = 0; i < 18; i++) {
    if (float(i) >= uCount) break;
    vec4 P = uPlanes[i];
    float a = dot(P.xyz, v);
    float b = P.w - dot(P.xyz, o0);
    if (a > 1e-5) {
      float t = b / a;
      if (t < tUp) { t2 = tUp; tUp = t; nK = P.xyz; }
      else if (t < t2) { t2 = t; }
    } else if (a < -1e-5) {
      tLo = max(tLo, b / a);
    } else if (b < 0.0) {
      outside = true;
    }
  }
  float thick = tUp - tLo;
  if (outside || thick <= 0.0 || tUp > 1e4) { finalColor = vec4(0.0); return; }
  // el borde de la silueta se suaviza en ~1,5 px
  float cov = smoothstep(0.0, 2.2 * uPx, thick);
  vec3 ph = vec3(p0.xy, tUp);
  // el piso: lo que queda debajo no se ve (la línea es la elipse del piso sobre la roca)
  float h = dot(ph, uUp) - uGround;
  float above = smoothstep(-0.8 * uPx, 0.8 * uPx, h);
  if (above <= 0.0) { finalColor = vec4(0.0); return; }
  vec3 N = normalize(transpose(uRotT) * (nK * uInvScale));
  float lam = dot(N, normalize(L));
  vec3 oh = o0 + v * tUp;
  // tono por cara: cuatro bandas de celdas con un poco de degradé, más el grano de la piedra
  // la cara más clara llega al tono claro solo de lleno a la luz: la piedra no se lee blanca
  float k = 0.26 * smoothstep(-0.42, -0.24, lam) + 0.26 * smoothstep(0.1, 0.24, lam) + 0.24 * smoothstep(0.58, 0.7, lam) + 0.1 * clamp(lam, 0.0, 1.0);
  float grain = fbm(vec2(oh.x * 3.1 + oh.z * 2.3, oh.y * 3.4 - oh.z * 1.7) + uSeed);
  k += (grain - 0.5) * 0.22;
  float speck = noise(vec2(oh.x * 17.0 + oh.z * 11.0, oh.y * 19.0 + uSeed * 3.0));
  k += smoothstep(0.86, 0.95, speck) * 0.12 - smoothstep(0.1, 0.03, speck) * 0.14;
  vec3 col = tone(clamp(k, 0.0, 1.0));
  // grietas finas (crestas de ruido) con un labio claro del lado de la luz
  float cr = abs(fbm(vec2(oh.x * 1.9 + oh.z * 1.3 + uSeed, oh.y * 1.7 - oh.z * 0.9)) - 0.5);
  float mask = smoothstep(0.42, 0.62, noise(vec2(oh.x * 0.9 - oh.y * 0.6, oh.z * 0.8 + uSeed * 1.7)));
  float crack = (1.0 - smoothstep(0.006, 0.02, cr)) * mask * uCrack;
  float lip = smoothstep(0.02, 0.03, cr) * (1.0 - smoothstep(0.03, 0.045, cr)) * mask * uCrack * smoothstep(0.0, 0.4, lam);
  col = mix(col, C_CRACK, crack * 0.85);
  col = mix(col, C_LIGHT, lip * 0.4);
  // polvo en lo que mira arriba; barro cerca de donde entra en la tierra
  float up = dot(N, uUp);
  col = mix(col, C_DUST, uDust * 0.45 * smoothstep(0.35, 0.8, up) * (0.6 + 0.4 * grain));
  col = mix(col, C_SOIL, uSoil * 0.65 * (1.0 - smoothstep(0.0, 0.55, h)) * (0.7 + 0.3 * grain));
  // aristas con luz: donde se juntan dos caras visibles (el segundo límite cerca), si miran a la luz
  float edge = 1.0 - smoothstep(0.0, 3.2 * uPx, t2 - tUp);
  col = mix(col, C_RIM, edge * smoothstep(-0.05, 0.45, lam) * 0.75);
  col *= 1.0 - edge * 0.18 * (1.0 - smoothstep(-0.3, 0.1, lam));
  // la silueta: un poco más honda del lado de la sombra y con brillo del lado de la luz
  float sil = 1.0 - smoothstep(0.0, 7.0 * uPx, thick);
  col *= 1.0 - sil * 0.28 * (1.0 - smoothstep(-0.1, 0.4, lam));
  col = mix(col, C_RIM, sil * 0.35 * smoothstep(0.35, 0.8, lam));
  col = mix(col, vec3(1.0), uFlash * 0.55);
  float alpha = cov * above * uAlpha;
  finalColor = vec4(col * alpha, alpha) * uColor;
}
`,
  x = new Float32Array([0, Math.cos(m), Math.sin(m)]);

function S(e) {
  return {
    x: e.floorX,
    y: e.floorY - e.height
  }
}
var C = class {
  mesh;
  geometry;
  shader;
  u;
  look;
  constructor(a, o = Math.random() * 50) {
    this.look = a, this.geometry = new n({
      positions: new Float32Array(8),
      uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
      indices: new Uint32Array([0, 1, 2, 0, 2, 3])
    }), this.shader = e.from({
      gl: {
        vertex: r,
        fragment: b,
        name: `rock-mesh`
      },
      resources: {
        rockUniforms: {
          uPlanes: {
            value: new Float32Array(a.planes),
            type: `vec4<f32>`,
            size: 18
          },
          uCount: {
            value: a.count,
            type: `f32`
          },
          uRotT: {
            value: new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]),
            type: `mat3x3<f32>`
          },
          uInvScale: {
            value: new Float32Array([1, 1, 1]),
            type: `vec3<f32>`
          },
          uUp: {
            value: x,
            type: `vec3<f32>`
          },
          uGround: {
            value: -1e4,
            type: `f32`
          },
          uPx: {
            value: .05,
            type: `f32`
          },
          uAlpha: {
            value: 1,
            type: `f32`
          },
          uFlash: {
            value: 0,
            type: `f32`
          },
          uCrack: {
            value: .6,
            type: `f32`
          },
          uDust: {
            value: .4,
            type: `f32`
          },
          uSoil: {
            value: 0,
            type: `f32`
          },
          uSeed: {
            value: o,
            type: `f32`
          }
        }
      }
    }), this.u = this.shader.resources.rockUniforms.uniforms, this.mesh = new i({
      geometry: this.geometry,
      shader: this.shader,
      texture: t.WHITE
    }), this.mesh.visible = !1
  }
  setLook(e) {
    e !== this.look && (this.look = e, this.u.uPlanes = new Float32Array(e.planes), this.u.uCount = e.count)
  }
  draw(e) {
    let t = e.alpha ?? 1,
      n = t > .002 && e.unit > .3;
    if (this.mesh.visible = n, !n) return;
    let r = e.scale ?? [1, 1, 1],
      i = this.look.bound * Math.max(r[0], r[1], r[2]) + 2 / e.unit,
      a = S(e),
      o = a.x - i * e.unit,
      s = a.x + i * e.unit,
      c = a.y - i * e.unit,
      l = a.y + i * e.unit;
    this.geometry.positions = new Float32Array([o, c, s, c, s, l, o, l]), this.geometry.uvs = new Float32Array([-i, -i, i, -i, i, i, -i, i]);
    let u = this.u;
    u.uRotT = new Float32Array(e.rot), u.uInvScale = new Float32Array([1 / r[0], 1 / r[1], 1 / r[2]]), u.uGround = e.clip === !1 ? -1e4 : -e.height / (Math.cos(m) * e.unit), u.uPx = 1 / e.unit, u.uAlpha = t, u.uFlash = e.flash ?? 0, u.uCrack = e.crack ?? .6, u.uDust = e.dust ?? .4, u.uSoil = e.soil ?? 0
  }
  hide() {
    this.mesh.visible = !1
  }
  destroy() {
    this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
  }
};

function w(e, t) {
  return d({
    yaw: e,
    rueda: l(t)
  })
}
export {
  w as i, C as n, _ as r, v as t
};
