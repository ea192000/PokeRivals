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
  c as i,
  d as a,
  g as o,
  u as s
} from "/js/game/textures.js";
import {
  n as c
} from "/js/game/water-puddle.js";
var l = `
${s}
${i}
`,
  u = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uGrid;     // medio lado de la grilla (mundo)
uniform float uR;        // radio de la nube ahora (mundo)
uniform float uTime;
uniform float uSeed;
uniform float uDensity;  // 0..1
uniform float uGlint;    // 0..1 destellitos
uniform vec3 uDeep;
uniform vec3 uBody;
uniform vec3 uLight;
uniform vec3 uGlintC;
uniform vec4 uColor;

${l}

void main() {
  vec2 wp = vUV * uGrid;
  float d = length(wp);
  // remolino lento: el dominio gira más cerca del centro
  float ang = 0.35 * uTime * (1.0 - smoothstep(0.0, uR * 1.2, d));
  mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 q = rot * wp * 0.045;
  vec2 w = vec2(fbm(q + uSeed + uTime * 0.12), fbm(q - uSeed + vec2(3.1, -uTime * 0.1))) - 0.5;
  float n = fbm(q * 1.6 + w * 1.8 + vec2(uTime * 0.08, -uTime * 0.05));
  // borde que se deshace en jirones (nunca un círculo)
  float edge = d + (n - 0.5) * uR * 0.55 + w.x * uR * 0.25;
  float body = 1.0 - smoothstep(uR * 0.62, uR * 1.1, edge);
  float dens = body * (0.55 + 0.45 * smoothstep(0.25, 0.75, n));
  float a = clamp(dens * uDensity, 0.0, 0.82);
  vec3 col = mix(uDeep, uBody, smoothstep(0.15, 0.6, dens));
  col = mix(col, uLight, smoothstep(0.55, 0.9, n) * 0.7);
  // destellitos: una celda de cada tanto titila
  float cs = 7.0;
  vec2 cell = floor(wp / cs);
  vec2 h = hash2(cell + uSeed);
  vec2 at = (cell + 0.25 + 0.5 * hash2(cell + 7.3)) * cs;
  float tw = max(0.0, sin(uTime * (4.0 + 6.0 * h.y) + h.x * 30.0));
  float g = step(h.x, 0.45) * exp(-dot(wp - at, wp - at) / 2.2) * tw * tw * body * uGlint;
  vec2 e = abs(vUV);
  float frame = 1.0 - smoothstep(0.86, 1.0, max(e.x, e.y));
  finalColor = vec4(col * a + uGlintC * g * 1.4, a) * frame * uColor;
}
`,
  d = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uDensity;
uniform float uGlint;
uniform vec3 uDeep;
uniform vec3 uBody;
uniform vec3 uLight;
uniform vec3 uGlintC;
uniform vec4 uColor;

${l}

void main() {
  // u: −1..1 a lo ancho; v: 0 abajo (el borde de adelante de la nube), 1 arriba
  float u = vUV.x;
  float v = vUV.y;
  vec2 q = vec2(u * 2.2, v * 2.6);
  vec2 w = vec2(fbm(q + uSeed + vec2(0.0, -uTime * 0.25)), fbm(q * 1.3 - uSeed + vec2(uTime * 0.15, 0.0))) - 0.5;
  float n = fbm(q * 1.4 + w * 1.6 + vec2(uTime * 0.1, -uTime * 0.3));
  // cúmulos: el techo de la nube sube y baja a lo ancho, más alto en el medio
  float top = (1.0 - u * u) * (0.55 + 0.45 * n) + w.y * 0.15;
  float body = (1.0 - smoothstep(top - 0.32, top + 0.06, v)) * (1.0 - smoothstep(0.4, 0.95, abs(u) + (n - 0.5) * 0.3));
  // más denso abajo, apenas un velo arriba; abajo se funde con la capa del piso
  float dens = body * (0.25 + 0.75 * smoothstep(0.25, 0.75, n)) * mix(1.0, 0.45, v) * smoothstep(0.0, 0.12, v + 0.04);
  float a = clamp(dens * uDensity * 0.8, 0.0, 0.62);
  vec3 col = mix(uDeep, uBody, smoothstep(0.1, 0.5, dens));
  col = mix(col, uLight, smoothstep(0.5, 0.85, n) * 0.8);
  // motas que suben despacio dentro del volumen
  vec2 cell = floor(vec2(u * 9.0, v * 6.0 - uTime * 0.6));
  vec2 h = hash2(cell + uSeed * 1.7);
  vec2 f = fract(vec2(u * 9.0, v * 6.0 - uTime * 0.6)) - 0.5 - (h - 0.5) * 0.6;
  float tw = max(0.0, sin(uTime * (3.0 + 5.0 * h.y) + h.x * 20.0));
  float g = step(h.x, 0.25) * exp(-dot(f, f) * 40.0) * tw * body * uGlint;
  finalColor = vec4(col * a + uGlintC * g * 1.2, a) * uColor;
}
`,
  f = 22,
  p = e => new Float32Array([(e >> 16 & 255) / 255, (e >> 8 & 255) / 255, (e & 255) / 255]);

function m(e) {
  return e * 1.35 + 8
}
var h = class {
  floor;
  puff;
  floorGeo;
  puffGeo;
  floorShader;
  puffShader;
  fu;
  pu;
  puffPos = new Float32Array(8);
  constructor(n, i, s = Math.random() * 50) {
    let l = {
        uDeep: {
          value: p(n.deep),
          type: `vec3<f32>`
        },
        uBody: {
          value: p(n.body),
          type: `vec3<f32>`
        },
        uLight: {
          value: p(n.light),
          type: `vec3<f32>`
        },
        uGlintC: {
          value: p(n.glint),
          type: `vec3<f32>`
        }
      },
      m = c({
        x: 0,
        z: 0
      }, 1, 0, f);
    this.floorGeo = new r({
      positions: m.positions,
      uvs: m.uvs,
      indices: m.indices
    }), this.floorShader = e.from({
      gl: {
        vertex: a,
        fragment: u,
        name: `${i}-floor`
      },
      resources: {
        mistFloorUniforms: {
          uGrid: {
            value: 1,
            type: `f32`
          },
          uR: {
            value: 1,
            type: `f32`
          },
          uTime: {
            value: 0,
            type: `f32`
          },
          uSeed: {
            value: s,
            type: `f32`
          },
          uDensity: {
            value: 0,
            type: `f32`
          },
          uGlint: {
            value: 0,
            type: `f32`
          },
          ...l
        }
      }
    }), this.fu = this.floorShader.resources.mistFloorUniforms.uniforms, this.floor = new o({
      geometry: this.floorGeo,
      shader: this.floorShader,
      texture: t.WHITE
    }), this.floor.visible = !1, this.puffGeo = new r({
      positions: this.puffPos,
      uvs: new Float32Array([-1, 1, 1, 1, 1, 0, -1, 0]),
      indices: new Uint32Array([0, 1, 2, 0, 2, 3])
    }), this.puffShader = e.from({
      gl: {
        vertex: a,
        fragment: d,
        name: `${i}-puff`
      },
      resources: {
        mistPuffUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uSeed: {
            value: s + 13,
            type: `f32`
          },
          uDensity: {
            value: 0,
            type: `f32`
          },
          uGlint: {
            value: 0,
            type: `f32`
          },
          ...l
        }
      }
    }), this.pu = this.puffShader.resources.mistPuffUniforms.uniforms, this.puff = new o({
      geometry: this.puffGeo,
      shader: this.puffShader,
      texture: t.WHITE
    }), this.puff.visible = !1
  }
  draw(e) {
    let t = e.density > .003 && e.radio > .5;
    if (this.floor.visible = t, this.puff.visible = t && e.alto > 0, !t) return;
    let r = m(e.radio);
    if (this.floorGeo.positions = c(e.center, r, e.camX, f).positions, this.fu.uGrid = r, this.fu.uR = e.radio, this.fu.uTime = e.time, this.fu.uDensity = e.density, this.fu.uGlint = e.glint, !this.puff.visible) return;
    let i = n(e.center.x, e.center.z - e.radio * .85, e.camX),
      a = n(e.center.x, e.center.z + e.radio * .4, e.camX),
      o = e.radio * 1.15 * i.scale,
      s = a.sy - e.alto * a.scale;
    this.puffPos.set([i.sx - o, s, i.sx + o, s, i.sx + o, i.sy, i.sx - o, i.sy]), this.puffGeo.getBuffer(`aPosition`).update(), this.pu.uTime = e.time, this.pu.uDensity = e.density, this.pu.uGlint = e.glint
  }
  hide() {
    this.floor.visible = !1, this.puff.visible = !1
  }
  destroy() {
    this.floor.destroyed || this.floor.destroy(), this.puff.destroyed || this.puff.destroy(), this.floorGeo.destroy(!0), this.puffGeo.destroy(!0), this.floorShader.destroy(), this.puffShader.destroy()
  }
};
export {
  h as t
};
