// Generic drawing helpers of the arena parts drawn by code (textures from pixels, meshes, texture cache...)
import { punto as PRI_emb_d, leer as PRI_emb_l } from "/js/arenas/common/pixels.js";
import { d as At, g as Mt, u as Pt, _ as kt } from "/js/game/textures.js";
import { XT as Xt } from "/js/game/pixels-to-canvas.js";
import { ja as _ } from "/js/rules/regions.js";
import { a as n, w as o } from "/js/engine/canvas-pool.js";

var Bi = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform vec2 uTam;
uniform float uCorrido;
uniform float uRafaga;
${Pt}

const vec3 BRUMA = vec3(0.26, 0.32, 0.42);
const vec3 BRUMA_CLARA = vec3(0.40, 0.48, 0.60);

float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x / 2.0 + a.y * a.y * 0.75);
}
float bayer(vec2 a) {
  return bayer2(0.5 * a) * 0.25 + bayer2(a);
}

void main() {
  vec2 t = floor(vUV * uTam) + 0.5;
  float m = texture(uTexture, t / uTam).a;
  if (m < 0.02) discard;
  vec2 q = vec2(t.x - uCorrido, t.y);
  // two rising layers: the wide slow one and the thin fast one (pushed more by the wind)
  float a = noise(vec2(q.x * 0.03, q.y * 0.05 + uTime * 0.42));
  float b = noise(vec2((q.x - uCorrido * 0.6) * 0.075 + 3.1, q.y * 0.11 + uTime * 0.95));
  float d = clamp((a * 0.62 + b * 0.38 - 0.52) * (2.6 + uRafaga * 0.8), 0.0, 1.0);
  float nivel = clamp(floor(d * 3.0 + bayer(t)) / 3.0, 0.0, 1.0);
  float alfa = nivel * 0.3 * m;
  if (alfa <= 0.0) discard;
  vec3 c = mix(BRUMA, BRUMA_CLARA, step(0.99, nivel));
  finalColor = vec4(c * alfa, alfa);
}
`;

function Vi(e) {
  let t = n.from({
      gl: {
        vertex: At,
        fragment: Bi,
        name: `bruma-abismo`
      },
      resources: {
        uTexture: e.source,
        uSampler: e.source.style,
        brumaUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uTam: {
            value: new Float32Array([e.width, e.height]),
            type: `vec2<f32>`
          },
          uCorrido: {
            value: 0,
            type: `f32`
          },
          uRafaga: {
            value: 0,
            type: `f32`
          }
        }
      }
    }),
    r = t.resources.brumaUniforms.uniforms;
  return {
    shader: t,
    avanzar(e, t, n) {
      r.uTime = (r.uTime + e) % 3600, r.uCorrido = (r.uCorrido + (4 + t * .7) * e) % 1e5, r.uRafaga = n
    }
  }
}

var PRal_n = n;

function PR_tex_Hi(t) {

  let n = o.from(Xt(t));

  return n.source.scaleMode = `nearest`, n

}

function PR_ens_Sl(e, t, n, r, i) {

  if (e.a === `x`) {

    let a = e.eje + e.filaEje,

      o = a - e.altoTex;

    return {

      mundo: [{

        x: t,

        z: o

      }, {

        x: n,

        z: o

      }, {

        x: n,

        z: a

      }, {

        x: t,

        z: a

      }],

      uv: [{

        x: r,

        z: 1

      }, {

        x: i,

        z: 1

      }, {

        x: i,

        z: 0

      }, {

        x: r,

        z: 0

      }]

    }

  }

  let a = e.eje - e.filaEje,

    o = a + e.altoTex;

  return {

    mundo: [{

      x: a,

      z: t

    }, {

      x: o,

      z: t

    }, {

      x: o,

      z: n

    }, {

      x: a,

      z: n

    }],

    uv: [{

      x: r,

      z: 0

    }, {

      x: r,

      z: 1

    }, {

      x: i,

      z: 1

    }, {

      x: i,

      z: 0

    }]

  }

}

function PR_ens_xl(e, t, n, r) {

  let i = [];

  for (let a = t; a < n - 1e-6; a += r) {

    let t = Math.min(n, a + r);

    i.push(PR_ens_Sl(e, a, t, 0, (t - a) / r))

  }

  return i

}

var PR_ens_gl = 12;

function PR_ens__l(e, t, n) {

  let [r, i, a, o] = e, s = r.x + (i.x - r.x) * t, c = r.z + (i.z - r.z) * t, l = o.x + (a.x - o.x) * t, u = o.z + (a.z - o.z) * t;

  return {

    x: s + (l - s) * n,

    z: c + (u - c) * n

  }

}

var PR_ens_vl = class {

  mesh;

  puntos = [];

  posiciones;

  uvBase;

  constructor(e, t, n) {

    let r = [],

      i = [];

    for (let e of t) {

      let [t, n, , a] = e.mundo, o = Math.max(1, Math.ceil(Math.hypot(n.x - t.x, n.z - t.z) / PR_ens_gl)), s = Math.max(1, Math.ceil(Math.hypot(a.x - t.x, a.z - t.z) / PR_ens_gl)), c = this.puntos.length;

      for (let t = 0; t <= s; t++)

        for (let n = 0; n <= o; n++) {

          this.puntos.push(PR_ens__l(e.mundo, n / o, t / s));

          let i = PR_ens__l(e.uv, n / o, t / s);

          r.push(i.x, i.z)

        }

      for (let e = 0; e < s; e++)

        for (let t = 0; t < o; t++) {

          let n = c + e * (o + 1) + t,

            r = n + 1,

            a = n + o + 2,

            s = n + o + 1;

          i.push(n, r, a, n, a, s)

        }

    }

    this.posiciones = new Float32Array(this.puntos.length * 2), this.uvBase = new Float32Array(r);

    let a = new kt({

      positions: this.posiciones,

      uvs: new Float32Array(r),

      indices: new Uint32Array(i)

    });

    this.mesh = n ? new Mt({

      geometry: a,

      shader: n,

      texture: e

    }) : new Mt({

      geometry: a,

      texture: e

    })

  }

  update(e, t = 0, n = 0) {

    let r = this.posiciones;

    this.puntos.forEach((i, a) => {

      let o = _(i.x + t, i.z + n, e);

      r[a * 2] = o.sx, r[a * 2 + 1] = o.sy

    }), this.mesh.geometry.positions = r

  }

  correrUv(e, t) {

    let n = this.mesh.geometry.uvs;

    for (let r = 0; r < this.uvBase.length; r += 2) n[r] = (this.uvBase[r] ?? 0) + e, n[r + 1] = (this.uvBase[r + 1] ?? 0) + t;

    this.mesh.geometry.uvs = n

  }

};

function PR_ens_yl(e, t, n, r) {

  return {

    mundo: [{

      x: e,

      z: n

    }, {

      x: t,

      z: n

    }, {

      x: t,

      z: r

    }, {

      x: e,

      z: r

    }],

    uv: [{

      x: 0,

      z: 1

    }, {

      x: 1,

      z: 1

    }, {

      x: 1,

      z: 0

    }, {

      x: 0,

      z: 0

    }]

  }

}

function PR_ens_bl(e, t, n) {

  let r = e.width / 2,

    i = e.height / 2;

  return new PR_ens_vl(e, [PR_ens_yl(t.x - r, t.x + r, t.z - i, t.z + i)], n)

}

var PR_tex_Ir = [{

  dx: -9,

  alto: 44

}, {

  dx: 0,

  alto: 52

}, {

  dx: 9,

  alto: 44

}];

var PR_seg_qc = new Map;

function PR_seg_Y(e, t, n = {}) {
  let r = PR_seg_qc.get(e);
  if (r) return r;
  let i = o.from(Xt(t())),
    a = i.source;
  return a.scaleMode = n.suave ? `linear` : `nearest`, n.repetir && (a.addressMode = `repeat`), PR_seg_qc.set(e, i), i
}

function PR_min_A(e, t, n = () => !0) {

  let r = [];

  for (let t = 0; t < e.alto; t++)

    for (let i = 0; i < e.ancho; i++) {

      let a = PRI_emb_l(e, i, t);

      a < 0 || !n(a) || (PRI_emb_l(e, i - 1, t) < 0 || PRI_emb_l(e, i + 1, t) < 0 || PRI_emb_l(e, i, t - 1) < 0 || PRI_emb_l(e, i, t + 1) < 0) && r.push([i, t])

    }

  for (let [n, i] of r) PRI_emb_d(e, n, i, t)

}

export { Vi, PRal_n, PR_tex_Hi, PR_ens_Sl, PR_ens_xl, PR_ens_vl, PR_ens_yl, PR_ens_bl, PR_tex_Ir, PR_seg_Y, PR_min_A };
