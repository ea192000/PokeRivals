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
  o,
  u as s
} from "/js/game/textures.js";
import {
  o as c
} from "/js/game/stream.js";
import {
  t as l
} from "/js/engine/strip-indices.js";

function u(e) {
  if (e.piso) return d(e);
  let t = Math.max(1, e.eje.length - 1),
    r = new Float32Array((t + 1) * 4),
    i = new Float32Array((t + 1) * 4),
    a = [];
  for (let r = 0; r <= t; r++) {
    let t = e.eje[Math.min(r, e.eje.length - 1)] ?? {
        p: {
          x: 0,
          z: 0
        },
        d: 0
      },
      i = t.d,
      o = e.alcance > 0 ? i / e.alcance : 0,
      s = n(t.p.x, t.p.z, e.camX),
      l = e.alturaBoca + (e.alturaPunta - e.alturaBoca) * Math.min(1, o),
      u = c(i, e.alcance, e.radioPunta) * s.scale * (1 + e.ext) * (e.ancho ?? 1);
    a.push({
      x: s.sx,
      y: s.sy - l * s.scale,
      hw: u,
      u: o
    })
  }
  let o = 1 + e.ext;
  return a.forEach((e, n) => {
    let s = a[Math.max(0, n - 1)] ?? e,
      c = a[Math.min(t, n + 1)] ?? e,
      l = c.x - s.x,
      u = c.y - s.y,
      d = Math.hypot(l, u);
    d < 1e-6 ? (l = 1, u = 0) : (l /= d, u /= d);
    let f = -u,
      p = l;
    r.set([e.x - f * e.hw, e.y - p * e.hw, e.x + f * e.hw, e.y + p * e.hw], n * 4), i.set([e.u, -o, e.u, o], n * 4)
  }), {
    positions: r,
    uvs: i
  }
}

function d(e) {
  let t = Math.max(1, e.eje.length - 1),
    r = new Float32Array((t + 1) * 4),
    i = new Float32Array((t + 1) * 4),
    a = 1 + e.ext;
  for (let o = 0; o <= t; o++) {
    let s = e.eje[Math.min(o, e.eje.length - 1)] ?? {
        p: {
          x: 0,
          z: 0
        },
        d: 0
      },
      l = e.eje[Math.max(0, o - 1)] ?? s,
      u = e.eje[Math.min(t, o + 1)] ?? s,
      d = u.p.x - l.p.x,
      f = u.p.z - l.p.z,
      p = Math.hypot(d, f) || 1,
      m = {
        x: -f / p,
        z: d / p
      },
      h = c(s.d, e.alcance, e.radioPunta) * (1 + e.ext) * (e.ancho ?? 1),
      g = n(s.p.x - m.x * h, s.p.z - m.z * h, e.camX),
      _ = n(s.p.x + m.x * h, s.p.z + m.z * h, e.camX),
      v = e.alcance > 0 ? s.d / e.alcance : 0;
    r.set([g.sx, g.sy, _.sx, _.sy], o * 4), i.set([v, -a, v, a], o * 4)
  }
  return {
    positions: r,
    uvs: i
  }
}
var f = `
vec3 fireRamp(float h) {
  vec3 c = mix(vec3(0.50, 0.05, 0.02), vec3(1.00, 0.30, 0.03), smoothstep(0.12, 0.42, h));
  c = mix(c, vec3(1.00, 0.66, 0.12), smoothstep(0.42, 0.68, h));
  c = mix(c, vec3(1.00, 0.95, 0.74), smoothstep(0.74, 1.00, h));
  return c;
}
`,
  p = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;    // frente, en fracciones del alcance
uniform float uTail;    // cola (0 mientras sale de la boca)
uniform float uExt;
uniform float uAspect;  // alcance / radio de la punta: el ruido es igual de grande a lo largo y a lo ancho
uniform float uSeed;
uniform float uFlicker;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 SOOT = vec3(0.15, 0.10, 0.08);
const vec3 HALO = vec3(1.00, 0.42, 0.08);

${s}
${f}

${o}

void main() {
  float s = vUV.x;
  float v = vUV.y;
  float t = uTime;
  float along = s * uAspect;
  // flujo hacia afuera: un campo que tuerce a otro (dominio deformado), dos capas a distinta
  // velocidad; la de adelante más fina y más rápida: se lee como volumen que rueda
  vec2 w = vec2(noise(vec2(along * 1.1 - t * 6.0, v * 1.4 + uSeed)), noise(vec2(along * 0.9 - t * 5.0 + 3.1, v * 1.6 - 2.3)));
  float n1 = fbm(vec2(along * 1.5 - t * 10.0, v * 1.8 + (w.x - 0.5) * 1.8 + uSeed));
  float n2 = fbm(vec2(along * 3.1 - t * 15.0 + 7.0, v * 3.4 + (w.y - 0.5) * 2.2));
  float n = n1 * 0.62 + n2 * 0.38;

  // forma: tubo con lenguas en el borde (más salvajes lejos de la boca); pasado el frente y antes
  // de la cola se cierra con una tapa redonda (distancia al extremo, en radios), que el ruido
  // deshilacha: la cabeza se enrula al avanzar y nunca se ve el corte recto de la tira
  float r = abs(v);
  float over = max(0.0, (s - uHead) * uAspect * 1.15) + max(0.0, (uTail - s) * uAspect * 1.6);
  float cap = length(vec2(r, over));
  float body = 1.0 - cap + (n - 0.5) * mix(0.5, 1.3, clamp(s, 0.0, 1.0)) + (n2 - 0.5) * 0.5 * step(0.001, over);
  float front = clamp((uHead - s) * uAspect, 0.0, 1.0);
  float shape = body * 2.5;
  float mask = cut(0.0, shape);

  // temperatura: espesor del tubo, se enfría hacia la punta y el ruido le saca lenguas más frías
  float thick = sqrt(max(0.0, 1.0 - min(1.0, r * r)));
  float heat = (thick * (1.22 - 0.85 * s) + (n - 0.5) * 0.7 - 0.15 * (1.0 - clamp(front, 0.0, 1.0))) * uFlicker;
  vec3 col = fireRamp(heat);
  // lo frío de la punta se vuelve hollín, que tapa en vez de sumar luz
  float soot = smoothstep(0.45, 0.9, s) * (1.0 - smoothstep(0.08, 0.32, heat));
  col = mix(col, SOOT, soot);

  float a = mask * uAlpha;
  float cover = mix(0.38, 0.9, soot); // el fuego casi suma, el hollín tapa
  // un halo blando alrededor de las lenguas: puro aditivo (alfa 0)
  float halo = (1.0 - mask) * smoothstep(-1.4, 0.0, shape) * 0.28 * uAlpha * (1.0 - soot);
  finalColor = vec4(col * a + HALO * halo, a * cover) * uColor;
}
`,
  m = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;
uniform float uTail;
uniform float uExt;
uniform float uFlicker;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 LIGHT = vec3(1.00, 0.46, 0.12);

${s}

void main() {
  float s = vUV.x;
  float v = vUV.y / (1.0 + uExt);
  // luz del fuego sobre la arena: campana a lo ancho, que titila y se apaga hacia la cola y el frente
  float along = smoothstep(uTail - 0.04, uTail + 0.08, s) * (1.0 - smoothstep(uHead - 0.12, uHead + 0.02, s));
  float flick = 0.75 + 0.25 * noise(vec2(s * 7.0 - uTime * 5.0, uTime * 3.0));
  float g = exp(-v * v * 4.5) * along * flick * uFlicker * uAlpha;
  finalColor = vec4(LIGHT * g * 0.55, 0.0) * uColor; // aditivo puro
}
`,
  h = class {
    mesh;
    uniforms;
    geometry;
    shader;
    constructor(n, o, s) {
      let c = u({
        eje: Array.from({
          length: 25
        }, (e, t) => ({
          p: {
            x: t,
            z: 0
          },
          d: t
        })),
        cola: 0,
        frente: 24,
        alcance: 24,
        radioPunta: 1,
        camX: 0,
        alturaBoca: 0,
        alturaPunta: 0,
        ext: 0
      });
      this.geometry = new r({
        positions: c.positions,
        uvs: c.uvs,
        indices: l(24)
      }), this.shader = e.from({
        gl: {
          vertex: i,
          fragment: n,
          name: o
        },
        resources: {
          stripUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uHead: {
              value: 1,
              type: `f32`
            },
            uTail: {
              value: 0,
              type: `f32`
            },
            uExt: {
              value: 0,
              type: `f32`
            },
            uFlicker: {
              value: 1,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            },
            ...s
          }
        }
      }), this.uniforms = this.shader.resources.stripUniforms.uniforms, this.mesh = new a({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    place(e, t, n, r) {
      let {
        cola: i,
        frente: a
      } = e, o = e.eje.length === 25 && a > i && r > 0;
      if (this.mesh.visible = o, !o) return !1;
      let s = u(e);
      this.geometry.positions = s.positions, this.geometry.uvs = s.uvs;
      let c = this.uniforms;
      return c.uTime = t, c.uHead = e.alcance > 0 ? a / e.alcance : 1, c.uTail = e.alcance > 0 ? i / e.alcance : 0, c.uExt = e.ext, c.uFlicker = n, c.uAlpha = r, !0
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  g = class extends h {
    constructor(e = Math.random() * 50) {
      super(p, `flame-stream`, {
        uAspect: {
          value: 8,
          type: `f32`
        },
        uSeed: {
          value: e,
          type: `f32`
        }
      })
    }
    draw(e, t, n, r = 1) {
      this.place({
        ...e,
        ext: .7
      }, t, n, r) && (this.uniforms.uAspect = e.alcance / Math.max(1, e.radioPunta))
    }
  },
  _ = 2.3,
  v = .4,
  y = class extends h {
    constructor() {
      super(m, `flame-floor-glow`, {})
    }
    draw(e, t, n, r = 1) {
      this.place({
        ...e,
        ext: v,
        alturaBoca: 0,
        alturaPunta: 0,
        ancho: _,
        piso: !0
      }, t, n, r)
    }
  };
export {
  y as n, f as r, g as t
};
