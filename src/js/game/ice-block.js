import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  d as r,
  g as i,
  u as a
} from "/js/game/textures.js";
import {
  p as o
} from "/js/game/ice-shapes.js";
var s = .52,
  c = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform vec4 uFrame;
uniform vec2 uSize;
uniform vec2 uPoly[12];
uniform float uCount;
uniform vec2 uCore;
uniform vec4 uBox;
uniform vec4 uCracks[24];
uniform vec4 uCrackT[6];
uniform float uTime;
uniform float uGrow;
uniform float uDamage;
uniform float uFlash;
uniform float uSeed;
uniform float uAlpha;
uniform float uSolid;
uniform float uFrost;
uniform vec4 uColor;

const vec3 DEEP = vec3(0.10, 0.38, 0.78);
const vec3 MID = vec3(0.34, 0.74, 0.98);
const vec3 LIGHT = vec3(0.74, 0.94, 1.00);
const vec3 OUTLINE = vec3(0.11, 0.29, 0.52);
const vec3 L = normalize(vec3(-0.55, -0.7, 0.55));

${a}

float body(vec2 px) {
  if (px.x < 0.0 || px.y < 0.0 || px.x >= uSize.x || px.y >= uSize.y) return 0.0;
  return texture(uTexture, uFrame.xy + (px / uSize) * uFrame.zw).a;
}

float segDist(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-5), 0.0, 1.0);
  return length(p - a - ab * t);
}

float cr(vec2 a, vec2 b) { return a.x * b.y - a.y * b.x; }

void main() {
  vec2 px = vUV;
  int count = int(uCount + 0.5);
  float d = 1e5;        // distancia al borde (positiva adentro)
  vec2 nFacet = vec2(0.0);
  float tableD = -1e5;  // distancia al borde de la mesa dentro de la faceta (positiva: en la mesa)
  float seam = 1e5;     // distancia a la arista entre facetas más cercana
  for (int i = 0; i < 12; i++) {
    if (i >= count) break;
    vec2 a = uPoly[i];
    vec2 b = (i + 1 < count) ? uPoly[i + 1] : uPoly[0];
    vec2 e = b - a;
    float len = max(length(e), 1e-4);
    vec2 n = vec2(e.y, -e.x) / len;
    d = min(d, dot(a - px, n));
    seam = min(seam, segDist(px, uCore + (a - uCore) * ${s}, a));
    // ¿cae en el triángulo núcleo-a-b del abanico?
    float s0 = cr(a - uCore, b - uCore);
    if (cr(a - uCore, px - uCore) * s0 >= 0.0 && cr(px - uCore, b - uCore) * s0 >= 0.0) {
      nFacet = n;
      vec2 at = uCore + (a - uCore) * ${s};
      tableD = dot(at - px, n);
    }
  }
  seam = min(seam, abs(tableD));

  // se forma desde los pies: arriba de la línea de crecimiento todavía no hay hielo
  float h = uBox.w - uBox.y;
  float front = uBox.w - uGrow * (h + 6.0) + (noise(vec2(px.x * 0.5, uSeed)) - 0.5) * 3.0;
  float grown = cut(0.0, px.y - front);
  float inside = cut(0.0, d) * grown;
  if (inside <= 0.0) {
    finalColor = vec4(0.0);
    return;
  }

  // tono plano según la faceta: la mesa mira a la cámara, el bisel se inclina hacia su borde
  bool onTable = tableD > 0.0;
  vec3 N = onTable ? vec3(0.0, 0.0, 1.0) : normalize(vec3(nFacet * 0.95, 0.5));
  float lit = dot(N, L);
  // sobre la arena naranja un celeste claro y translúcido se ve gris: tonos saturados y bisel casi opaco
  vec3 col = onTable ? mix(MID, LIGHT, 0.15) : (lit > 0.62 ? LIGHT : (lit > 0.2 ? MID : DEEP));
  float a = onTable ? mix(0.55, 0.9, uSolid) : (lit > 0.62 ? 0.82 : 0.76);

  // el Pokémon adentro: su contorno se escarcha de blanco
  float b0 = body(px);
  float edgeMin = 1.0;
  for (int i = 0; i < 8; i++) {
    float ang = 6.2831853 * (float(i) + 0.5) / 8.0;
    edgeMin = min(edgeMin, body(px + vec2(cos(ang), sin(ang)) * 1.2));
  }
  float rim = step(0.5, b0) * (1.0 - step(0.5, edgeMin));
  col = mix(col, vec3(1.0), rim * 0.35);
  a = max(a, rim * 0.4);

  // escarcha en la base: manchas blancas de borde nítido que suben poco
  float fy = (px.y - uBox.y) / max(h, 1.0);
  float frost = cut(1.02, noise(px * 0.32 + uSeed) * 0.7 + noise(px * 0.9 + uSeed * 2.0) * 0.3 + fy * 0.75);
  frost *= uFrost;
  col = mix(col, vec3(0.95, 0.99, 1.0), frost * 0.85);
  a = max(a, frost * 0.75);

  // aristas entre facetas: una línea clara de un píxel
  float seamLine = 1.0 - cut(0.45, seam);
  col = mix(col, vec3(1.0), seamLine * 0.45);
  a = max(a, seamLine * 0.5);

  // brillo que barre la mesa en diagonal cada tanto
  float sweep = mod(uTime * 34.0 + uSeed * 9.0, 140.0) - 30.0;
  float s = px.x - uBox.x + (px.y - uBox.y) * 0.55 - sweep;
  float shine = (1.0 - cut(1.6, abs(s))) + (1.0 - cut(0.6, abs(s - 4.0))) * 0.7;
  shine *= onTable ? 1.0 : 0.35;
  col = mix(col, vec3(1.0), shine * 0.6);
  a = max(a, shine * 0.55);

  // grietas: núcleo blanco fino y un velo lechoso alrededor (el hielo roto dispersa la luz)
  float crack = 1e5;
  for (int i = 0; i < 24; i++) {
    float th = uCrackT[i / 4][i % 4];
    if (th > uDamage) continue;
    crack = min(crack, segDist(px, uCracks[i].xy, uCracks[i].zw));
  }
  // grietas: núcleo blanco, un canto azul oscuro pegado (se lee como corte) y un velo lechoso
  // alrededor (el hielo roto dispersa la luz)
  float crackCore = 1.0 - cut(0.6, crack);
  float crackEdge = (1.0 - cut(1.15, crack)) * (1.0 - crackCore);
  float crackHaze = (1.0 - smoothstep(1.0, 3.2, crack)) * 0.45;
  col = mix(col, vec3(1.0), crackHaze);
  col = mix(col, OUTLINE, crackEdge * 0.75);
  col = mix(col, vec3(1.0), crackCore);
  a = max(a, max(max(crackCore, crackEdge * 0.85), crackHaze));

  // borde: filo blanco del lado de la luz, contorno azul oscuro del otro
  vec2 nEdge = nFacet;
  float litEdge = step(0.0, dot(nEdge, normalize(L.xy)));
  float outline = 1.0 - cut(0.8, d);
  float hi = (1.0 - cut(1.9, d)) * (1.0 - outline) * litEdge;
  col = mix(col, vec3(1.0), hi * 0.85);
  a = max(a, hi * 0.8);
  col = mix(col, OUTLINE, outline);
  a = mix(a, 0.92, outline);

  // la línea de crecimiento brilla mientras sube
  float growLine = (1.0 - cut(1.2, abs(px.y - front))) * step(uGrow, 0.999);
  col = mix(col, vec3(1.0), growLine);
  a = max(a, growLine * 0.9);

  col = mix(col, vec3(1.0), uFlash * 0.6);
  a = max(a, uFlash * 0.5);

  float alpha = a * inside * uAlpha;
  finalColor = vec4(col * alpha, alpha) * uColor;
}
`,
  l = class {
    mesh;
    geometry;
    shader;
    uniforms;
    source = null;
    poly = [];
    constructor(a = Math.random() * 50) {
      let s = o([], {
        cx: 0,
        cy: 0,
        scaleX: 1,
        scaleY: 1
      }, 1, 1);
      this.geometry = new n({
        positions: s.positions,
        uvs: s.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: c,
          name: `ice-block`
        },
        resources: {
          uTexture: t.EMPTY.source,
          uSampler: t.EMPTY.source.style,
          iceUniforms: {
            uFrame: {
              value: new Float32Array([0, 0, 1, 1]),
              type: `vec4<f32>`
            },
            uSize: {
              value: new Float32Array([1, 1]),
              type: `vec2<f32>`
            },
            uPoly: {
              value: new Float32Array(24),
              type: `vec2<f32>`,
              size: 12
            },
            uCount: {
              value: 0,
              type: `f32`
            },
            uCore: {
              value: new Float32Array([0, 0]),
              type: `vec2<f32>`
            },
            uBox: {
              value: new Float32Array([0, 0, 1, 1]),
              type: `vec4<f32>`
            },
            uCracks: {
              value: new Float32Array(96),
              type: `vec4<f32>`,
              size: 24
            },
            uCrackT: {
              value: new Float32Array(24).fill(2),
              type: `vec4<f32>`,
              size: 6
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uGrow: {
              value: 0,
              type: `f32`
            },
            uDamage: {
              value: 0,
              type: `f32`
            },
            uFlash: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: a,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            uSolid: {
              value: 0,
              type: `f32`
            },
            uFrost: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.iceUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    setShape(e, t, n) {
      this.poly = e.slice(0, 12);
      let r = this.uniforms;
      r.uPoly.fill(0), this.poly.forEach((e, t) => r.uPoly.set([e.x, e.y], t * 2)), r.uCount = this.poly.length, r.uCore.set([t.x, t.y]);
      let i = 1 / 0,
        a = 1 / 0,
        o = -1 / 0,
        s = -1 / 0;
      for (let e of this.poly) i = Math.min(i, e.x), a = Math.min(a, e.y), o = Math.max(o, e.x), s = Math.max(s, e.y);
      r.uBox.set(Number.isFinite(i) ? [i, a, o, s] : [0, 0, 1, 1]), r.uCracks.fill(0), r.uCrackT.fill(2), n.slice(0, 24).forEach((e, t) => {
        r.uCracks.set([e.a.x, e.a.y, e.b.x, e.b.y], t * 4), r.uCrackT[t] = e.umbral
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.grow > 0 && this.poly.length >= 3;
      if (this.mesh.visible = t, !t) return;
      let n = this.uniforms,
        r = e.texture;
      if (r) {
        let e = r.frame,
          t = r.source;
        t !== this.source && (this.source = t, this.shader.resources.uTexture = t, this.shader.resources.uSampler = t.style), n.uFrame.set([e.x / t.width, e.y / t.height, e.width / t.width, e.height / t.height]), n.uSize.set([e.width, e.height])
      } else n.uSize.set([0, 0]);
      let i = o(this.poly, e, r?.frame.width ?? 0, r?.frame.height ?? 0, 2);
      this.geometry.positions = i.positions, this.geometry.uvs = i.uvs, n.uSolid = e.solid ?? 0, n.uFrost = e.frost ?? 1, n.uTime = e.time, n.uGrow = e.grow, n.uDamage = e.damage, n.uFlash = e.flash, n.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  l as t
};
