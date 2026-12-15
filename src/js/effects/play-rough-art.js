import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as n,
  d as r,
  g as i,
  n as a,
  u as o
} from "/js/game/textures.js";
var s = 1.7,
  c = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPuff;   // 0..1: la nube se forma
uniform float uPop;    // 0..1: el puf (se infla y se deshace)
uniform float uHit;    // 0..1: fogonazo del último golpe (decae)
uniform vec4 uColor;
${o}
${a}
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
const vec3 PINK = vec3(1.0, 0.6, 0.84);
const vec3 SOFT = vec3(1.0, 0.82, 0.93);
const vec3 LILAC = vec3(0.78, 0.6, 0.98);

void main() {
  float t = uTime;
  float grow = mix(0.45, 1.0, uPuff) * (1.0 + 0.35 * uPop);
  vec2 p = vUV / grow;
  // bultos que ruedan alrededor del centro y laten (la trifulca); cada uno con su brillo arriba a la
  // izquierda (el volumen de caricatura) y un pliegue blando donde se juntan
  float d = length(p * vec2(1.0, 1.15)) - 0.5;
  float raw = d;
  float hl = (1.0 - smoothstep(0.0, 0.45, length(p - vec2(-0.14, -0.2)))) * 0.7;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float a = fi * 0.898 + t * (2.4 + 0.35 * fi) * (mod(fi, 2.0) < 1.0 ? 1.0 : -1.0) + uSeed;
    float rr = 0.5 + 0.08 * sin(t * 7.0 + fi * 1.7);
    vec2 c = vec2(cos(a), sin(a) * 0.8) * rr;
    float r = 0.34 + 0.07 * sin(t * 11.0 + fi * 2.3);
    float di = length(p - c) - r;
    d = smin(d, di, 0.18);
    raw = min(raw, di);
    float inside = 1.0 - smoothstep(-0.04, 0.02, di);
    hl = max(hl, (1.0 - smoothstep(0.0, r * 0.95, length(p - c - vec2(-0.3, -0.38) * r))) * inside);
  }
  float crease = smoothstep(0.0, 0.07, raw - d);
  // el borde se disuelve en ruido; en el puf, el ruido se come la nube
  float n = fbm(p * 3.0 + vec2(uSeed, t * 1.5));
  d += (n - 0.5) * 0.16 + uPop * (0.25 + 0.5 * n);
  float body = 1.0 - smoothstep(-0.08, 0.05, d);
  // volumen blando: sombra lila abajo, brillo de cada bulto, polvo que gira adentro
  float swirl = fbm(vec2(atan(p.y, p.x) * 1.5 + t * 2.0, length(p) * 4.0 - t * 3.0) + uSeed);
  vec3 col = mix(PINK * 0.95, LILAC, smoothstep(0.0, 0.9, p.y) * 0.55);
  col = mix(col, SOFT, hl * 0.85);
  col = mix(col, vec3(1.0), pow(hl, 3.0) * 0.45);
  col = mix(col, SOFT, smoothstep(0.6, 0.85, swirl) * 0.25);
  col *= 1.0 - crease * 0.16;
  // purpurina que titila
  float glitter = smoothstep(0.93, 0.99, noise(p * 22.0 + floor(t * 14.0) * 7.1 + uSeed)) * body;
  col = mix(col, vec3(1.0), clamp(glitter + uHit * 0.65 * (1.0 - smoothstep(-0.6, 0.0, d)), 0.0, 1.0));
  // halo rosado fuera del cuerpo
  float halo = exp(-max(d, 0.0) * 7.0) * (1.0 - body) * 0.45 * (1.0 + uHit);
  float edge = 1.0 - smoothstep(${(s*.82).toFixed(2)}, ${(s*.98).toFixed(2)}, length(vUV));
  float a = clamp(body * 0.93 + halo, 0.0, 1.0) * edge * uPuff * (1.0 - smoothstep(0.55, 1.0, uPop));
  vec3 rgb = mix(PINK, col, body / max(body + halo, 1e-3));
  finalColor = vec4(rgb * a, a * mix(1.0, 0.75, 1.0 - body)) * uColor;
}
`,
  l = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(a = Math.random() * 50) {
      let o = s;
      this.geometry = new n({
        positions: new Float32Array([-1.7, -1.7, o, -1.7, o, o, -1.7, o]),
        uvs: new Float32Array([-1.7, -1.7, o, -1.7, o, o, -1.7, o]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: c,
          name: `fight-cloud`
        },
        resources: {
          fightCloudUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: a,
              type: `f32`
            },
            uPuff: {
              value: 0,
              type: `f32`
            },
            uPop: {
              value: 0,
              type: `f32`
            },
            uHit: {
              value: 0,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.fightCloudUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.puff > .002 && e.pop < 1 && e.radius > 0;
      this.mesh.visible = t, t && (this.mesh.position.set(e.x, e.y), this.mesh.scale.set(e.radius, e.radius * e.squash), this.u.uTime = e.time, this.u.uPuff = e.puff, this.u.uPop = e.pop, this.u.uHit = e.hit)
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  u = 96,
  d = null,
  f = null;

function p(e, n) {
  let r = document.createElement(`canvas`);
  r.width = u, r.height = u;
  let i = r.getContext(`2d`);
  if (!i) throw Error(window.PR_CONSOLA.texto(`sinContextoCarantona`, [n]));
  i.fillStyle = `#ffffff`, i.filter = `blur(9px)`, i.globalAlpha = .55, e(i), i.fill(), i.filter = `blur(2px)`, i.globalAlpha = .85, e(i), i.fill(), i.filter = `blur(4px)`, i.globalAlpha = 1, i.save(), i.translate(u / 2, u / 2), i.scale(.55, .55), i.translate(-48, -48), e(i), i.fill(), i.restore();
  let a = t.from(r);
  return a.source.scaleMode = `linear`, a
}

function m() {
  return d || (d = p(e => {
    let t = u / 2,
      n = u * .3;
    e.beginPath(), e.moveTo(t, 75.36), e.bezierCurveTo(t - n * 1.45, 49.44, t - n * .85, t - n * 1.05, t, t - n * .42), e.bezierCurveTo(72.47999999999999, t - n * 1.05, 89.75999999999999, 49.44, t, 75.36), e.closePath()
  }, window.PR_CONSOLA.texto(`corazon`)), d)
}

function h() {
  return f || (f = p(e => {
    let t = u / 2,
      n = u * .32,
      r = n * .48;
    e.beginPath();
    for (let i = 0; i < 10; i++) {
      let a = -Math.PI / 2 + i * Math.PI / 5,
        o = i % 2 == 0 ? n : r;
      i === 0 ? e.moveTo(t + Math.cos(a) * o, t + Math.sin(a) * o) : e.lineTo(t + Math.cos(a) * o, t + Math.sin(a) * o)
    }
    e.closePath()
  }, `la estrella`), f)
}
export {
  m as n, h as r, l as t
};
