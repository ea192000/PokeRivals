import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  a as r,
  d as i,
  g as a,
  u as o
} from "/js/game/textures.js";
import {
  n as s,
  r as c,
  t as l
} from "/js/effects/headbutt-shapes.js";
var u = {
    normal: `
const vec3 CORE = vec3(1.00, 1.00, 1.00);
const vec3 HOT = vec3(1.00, 0.97, 0.86);
const vec3 GOLD = vec3(1.00, 0.83, 0.45);
const vec3 AMBER = vec3(1.00, 0.62, 0.24);
`,
    psiquica: `
const vec3 CORE = vec3(1.00, 1.00, 1.00);
const vec3 HOT = vec3(0.90, 0.82, 1.00);
const vec3 GOLD = vec3(0.72, 0.44, 1.00);
const vec3 AMBER = vec3(0.46, 0.18, 0.95);
`
  },
  d = 1.9,
  f = e => `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;   // 0..1: el casco se forma
uniform float uFront;   // 0..1: cuánto mira adelante (escorzo)
uniform float uBoost;   // golpe: se aclara
uniform float uAlpha;
uniform vec4 uColor;

${u[e]}
${o}
${r}

void main() {
  vec2 p = vUV;
  float rho = length(p);
  float t = uTime;
  float cosA = p.x / max(rho, 1e-3);           // 1 adelante, -1 atrás
  float side = abs(atan(p.y, p.x));             // 0 adelante, π atrás
  // vetas que corren del frente hacia atrás por los costados
  float flow = fbm(vec2(side * 2.2 - t * 7.0, rho * 3.5 + sign(p.y) * 3.0 + uSeed));
  float n = fbm(p * 2.4 + vec2(t * 1.5, uSeed) + (flow - 0.5) * 0.8);

  // adelante: media luna gruesa; atrás: la cáscara se afina y se deshace (de frente, pareja)
  float fwd = mix(1.0, smoothstep(-0.7, 0.85, cosA), uFront);
  float thick = mix(0.18, 0.5, fwd) * (0.6 + 0.4 * uPower);
  float r0 = mix(0.9, 1.0, uPower) + 0.12 * fwd * uFront;
  float d = (rho - r0) + (n - 0.5) * 0.3;
  float band = exp(-d * d / (thick * thick));
  band *= mix(0.25, 1.0, fwd) * smoothstep(0.15, 0.6, flow + 0.35 * fwd);
  // por dentro, un velo tenue (la cabeza se sigue viendo)
  float fill = (1.0 - smoothstep(0.3, 1.05, rho)) * 0.3 * mix(0.6, 1.0, fwd);
  // el frente: núcleo blanco que embiste
  vec2 cap = p - vec2(0.95 * uFront, 0.0);
  float core = exp(-dot(cap, cap) * mix(2.2, 5.0, uFront)) * (0.7 + 0.3 * sin(t * 28.0));

  float dens = clamp(band * 1.35 + fill + core * 0.8, 0.0, 1.0) * uPower;
  float heat = 0.35 + 0.5 * fwd + 0.4 * core + (n - 0.5) * 0.4 + 0.3 * uBoost;
  vec3 col = mix(AMBER, GOLD, smoothstep(0.1, 0.45, heat));
  col = mix(col, HOT, smoothstep(0.45, 0.8, heat));
  col = mix(col, CORE, smoothstep(0.8, 1.1, heat));
  float a = clamp(dens * (0.75 + 0.35 * uBoost), 0.0, 1.0);
  // halo: luz cálida alrededor, a cero antes del borde del quad
  float halo = exp(-max(rho - r0, 0.0) * 3.0) * (1.0 - smoothstep(1.2, 1.8, rho)) * (1.0 - a) * 0.4 * uPower * mix(0.4, 1.0, fwd);
  vec3 rgb = col * a + mix(AMBER, GOLD, 0.6) * halo;
  finalColor = vec4(rgb, a * 0.85) * uAlpha * uColor;
}
`,
  p = 1.15,
  m = e => `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uR;       // radio actual de la onda (0..1)
uniform float uFade;    // 0..1
uniform vec4 uColor;

${u[e]}
${o}
${r}

void main() {
  vec2 p = vUV;
  float rho = length(p);
  float th = atan(p.y, p.x);
  float t = uTime;
  // aire roto: el ruido se muestrea sobre el círculo (sin costura en ±π)
  float n = fbm(vec2(cos(th), sin(th)) * 2.2 + vec2(uSeed, rho * 3.0 - t * 2.0));
  float w = 0.12 + 0.2 * uR;
  float d = rho - uR + (n - 0.5) * 0.12;
  float band = exp(-d * d / (w * w)) * smoothstep(0.2, 0.65, n + 0.25 - 0.3 * uFade);
  // por dentro de la onda, el aire empujado se aclara (más fuerte al principio)
  float inner = (1.0 - smoothstep(0.0, uR, rho)) * 0.25 * (1.0 - uR);
  float flash = exp(-rho * rho * 18.0) * smoothstep(0.45, 0.0, uR);
  float edge = 1.0 - smoothstep(0.95, 1.12, rho);
  float k = (1.0 - uFade);
  float a = clamp((band * 0.8 + inner + flash) * k * edge, 0.0, 1.0);
  vec3 col = mix(HOT, CORE, clamp(flash + band * 0.4, 0.0, 1.0));
  col = mix(GOLD, col, smoothstep(0.0, 0.5, band + flash));
  finalColor = vec4(col * a, a * 0.8) * uColor;
}
`;

function h(r, o, s) {
  let l = c(0, 0, 1, 0, 1, 1, 1),
    u = new n({
      positions: l.positions,
      uvs: l.uvs,
      indices: new Uint32Array([0, 1, 2, 0, 2, 3])
    }),
    d = e.from({
      gl: {
        vertex: i,
        fragment: r,
        name: o
      },
      resources: {
        u: s
      }
    }),
    f = new a({
      geometry: u,
      shader: d,
      texture: t.WHITE
    });
  return f.visible = !1, {
    geometry: u,
    shader: d,
    mesh: f
  }
}
var g = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(e = Math.random() * 50, t = `normal`) {
      let n = h(f(t), t === `normal` ? `headbutt-shell` : `headbutt-shell-${t}`, {
        uTime: {
          value: 0,
          type: `f32`
        },
        uSeed: {
          value: e,
          type: `f32`
        },
        uPower: {
          value: 0,
          type: `f32`
        },
        uFront: {
          value: 1,
          type: `f32`
        },
        uBoost: {
          value: 0,
          type: `f32`
        },
        uAlpha: {
          value: 1,
          type: `f32`
        }
      });
      this.geometry = n.geometry, this.shader = n.shader, this.mesh = n.mesh, this.u = this.shader.resources.u.uniforms
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > 0 && e.radius > .5;
      if (this.mesh.visible = t, !t) return;
      let n = e.radius * d,
        r = c(e.cx, e.cy, e.axisX, e.axisY, n, n, d);
      this.geometry.positions = r.positions, this.geometry.uvs = r.uvs, this.u.uTime = e.time, this.u.uPower = e.power, this.u.uFront = s(e.foreshorten), this.u.uBoost = e.boost, this.u.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  _ = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(e = Math.random() * 50, t = `normal`) {
      let n = h(m(t), t === `normal` ? `headbutt-bonk` : `headbutt-bonk-${t}`, {
        uTime: {
          value: 0,
          type: `f32`
        },
        uSeed: {
          value: e,
          type: `f32`
        },
        uR: {
          value: 0,
          type: `f32`
        },
        uFade: {
          value: 0,
          type: `f32`
        }
      });
      this.geometry = n.geometry, this.shader = n.shader, this.mesh = n.mesh, this.u = this.shader.resources.u.uniforms
    }
    draw(e) {
      let t = e.progress >= 0 && e.progress < 1 && e.radius > .5;
      if (this.mesh.visible = t, !t) return;
      let n = e.radius * p,
        r = e.floor === void 0 ? c(e.cx, e.cy, e.axisX, e.axisY, n * l(e.foreshorten), n, p) : c(e.cx, e.cy, 1, 0, n, n * e.floor, p);
      this.geometry.positions = r.positions, this.geometry.uvs = r.uvs;
      let i = Math.max(0, Math.min(1, e.progress));
      this.u.uTime = e.time, this.u.uR = 1 - (1 - i) * (1 - i) * (1 - i), this.u.uFade = Math.max(0, (i - .35) / .65)
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };
export {
  g as n, _ as t
};
