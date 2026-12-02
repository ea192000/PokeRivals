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
  i as o,
  n as s,
  s as c
} from "/js/game/lightning-path.js";
var l = {
    cantidad: 5,
    abre: .34,
    sube: .16,
    subeVaria: .1,
    ondulaAmp: .05,
    ondulaVel: 7,
    retrasoMax: .12,
    cola: .38
  },
  u = .618034;

function d(e, t = l.retrasoMax) {
  return t * (e * u % 1)
}

function f(e, t = l.cantidad) {
  let n = [];
  for (let r = 0; r < t; r++) {
    let i = t === 1 ? 0 : r / (t - 1) * 2 - 1,
      a = t === 1 ? 0 : p(r, t);
    n.push({
      abre: l.abre * a + (e() - .5) * .06,
      sube: l.sube + (e() - .5) * 2 * l.subeVaria * (1 - Math.abs(i) * .3),
      fase: e() * Math.PI * 2,
      ondula: l.ondulaVel * (.7 + e() * .6),
      sale: {
        x: (e() - .5) * 1.4,
        y: (e() - .5) * 1.2
      }
    })
  }
  return n
}

function p(e, t) {
  let n = Math.max(1, Math.floor(t / 2)),
    r = Math.ceil(e / 2),
    i = e % 2 == 1 ? 1 : -1;
  return e === 0 ? 0 : i * r / n
}

function m(e, t, n, r, i) {
  let a = t.x - e.x,
    o = t.y - e.y,
    s = Math.hypot(a, o);
  if (s < 1e-6) return {
    x: e.x,
    y: e.y
  };
  let c = -o / s,
    u = a / s,
    d = n.abre * s,
    f = n.sube * s,
    p = {
      x: e.x + a * .3 + c * d,
      y: e.y + o * .3 + u * d - f
    },
    m = {
      x: e.x + a * .7 + c * d * .8,
      y: e.y + o * .7 + u * d * .8 - f * .7
    },
    h = 1 - i,
    g = h * h * h,
    _ = 3 * h * h * i,
    v = 3 * h * i * i,
    y = i * i * i,
    b = Math.sin(r * n.ondula + n.fase + i * 7) * l.ondulaAmp * s * Math.sin(Math.PI * i);
  return {
    x: g * e.x + _ * p.x + v * m.x + y * t.x + c * b,
    y: g * e.y + _ * p.y + v * m.y + y * t.y + u * b
  }
}

function h(e, t, n = l.cola) {
  let r = 0;
  for (let t = 0; t < e; t++) r = Math.max(r, d(t));
  return r + n + t
}

function g(e) {
  let t = Math.min(1, Math.max(0, e));
  return (.45 + .55 * Math.sqrt(Math.sin(Math.PI * t))) * (1.1 - .35 * t)
}
var _ = 26,
  v = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uT;        // segundos desde que se prendió
uniform float uTime;     // reloj para el flujo
uniform float uViaje;
uniform float uCola;
uniform float uRetrasoMax;
uniform float uAlpha;
uniform vec4 uColor;

// paleta de hoja: núcleo amarillo verdoso casi blanco, cuerpo lima y verde, halo verde (v2: sin filo)
const vec3 CORE = vec3(0.96, 1.0, 0.74);
const vec3 LIME = vec3(0.70, 0.98, 0.30);
const vec3 GREEN = vec3(0.30, 0.86, 0.30);
const vec3 HALO = vec3(0.38, 0.96, 0.40);

${a}

// halo gaussiano reescalado para que valga 0 justo en el borde de la tira (|across| = 1)
float halo(float d, float k) {
  return max(0.0, (exp(-d * d * k) - exp(-k)) / (1.0 - exp(-k)));
}

void main() {
  float idx = floor(vUV.y * 0.25 + 1e-3);
  float s = vUV.y - idx * 4.0;
  float delay = uRetrasoMax * fract(idx * 0.618034);
  float head = (uT - delay) / uViaje;
  float tail = (uT - delay - uCola) / uViaje;
  // solo el tramo vivo: la cola se deshace suave, la cabeza es un frente con punta brillante
  float shown = smoothstep(tail, tail + 0.18, s) * (1.0 - smoothstep(head - 0.04, head, s));
  if (shown <= 0.002) discard;
  float tip = exp(-max(head - s, 0.0) / 0.08);

  // v2 (pedido de Ivan: menos sólidas): sin bordes ni contorno. Todo es densidad que cae suave con
  // la DISTANCIA al eje y vale 0 en el borde de la tira; la opacidad total es baja (la luz se suma
  // más de lo que tapa) y solo un hilo fino del núcleo queda brillante para que se lea como energía
  float d = abs(vUV.x);
  // el hilo del núcleo serpentea un poco dentro de la cinta
  float wob = (noise(vec2(s * 6.0 - uTime * 4.0, idx * 5.1)) - 0.5) * 0.22 * sin(3.14159 * clamp(s, 0.0, 1.0));
  float dc = abs(vUV.x - wob);
  // corrientes: vetas que corren hacia el lanzador a dos velocidades y rompen el "tubo"
  float n1 = noise(vec2(s * 11.0 - uTime * 9.0, vUV.x * 2.5 + idx * 3.7));
  float n2 = noise(vec2(s * 23.0 - uTime * 15.0, vUV.x * 4.0 - idx * 1.9));
  float streak = smoothstep(0.3, 0.85, n1 * 0.65 + n2 * 0.35);
  float flow = 0.5 + 0.5 * sin(s * 17.0 - uTime * 13.0 + idx * 2.1);

  float edge = 1.0 - smoothstep(0.75, 1.0, d);        // asegura 0 antes del borde del quad
  float wide = halo(d, 2.6);                          // bruma ancha, casi transparente
  float inner = halo(d, 8.0) * mix(0.45, 1.0, streak); // cuerpo suave con vetas
  float w = 0.06 + 0.03 * flow + 0.05 * tip;
  float core = exp(-dc * dc / (w * w)) * edge;        // el hilo brillante, gaussiano (sin corte)

  float k = shown * uAlpha;
  float wideA = wide * 0.16 * k;
  float innerA = inner * (0.34 + 0.15 * tip) * k;
  float coreA = core * clamp(0.5 + 0.25 * flow + 0.4 * tip, 0.0, 1.0) * k;
  vec3 innerCol = mix(GREEN, LIME, 0.2 + 0.4 * streak);
  vec3 coreCol = mix(LIME, CORE, clamp(0.25 + 0.55 * tip + 0.2 * flow, 0.0, 1.0));

  // premultiplicado y medio aditivo: cada capa suma su luz y cubre bastante menos (alpha bajo)
  vec3 rgb = HALO * wideA + innerCol * innerA + coreCol * coreA * 1.2;
  float a = clamp(wideA * 0.5 + innerA * 0.6 + coreA * 0.75, 0.0, 1.0);
  finalColor = vec4(rgb, a) * uColor;
}
`,
  y = class {
    mesh;
    geometry;
    shader;
    hebras;
    positions;
    uvs;
    xs = new Float32Array(_);
    ys = new Float32Array(_);
    hs = new Float32Array(_);
    uniforms;
    constructor(a) {
      this.hebras = a;
      let s = c(_),
        u = Math.max(4, s * a.length);
      this.positions = new Float32Array(u * 2), this.uvs = new Float32Array(u * 2);
      let d = [];
      a.forEach((e, t) => {
        let n = t * s;
        for (let e = 0; e < 25; e++) {
          let r = t * 4 + e / 25,
            i = t * 4 + (e + 1) / 25;
          this.uvs.set([1, r, -1, r, 1, i, -1, i], (n + e * 4) * 2)
        }
        o(_, n, d)
      }), this.geometry = new n({
        positions: this.positions,
        uvs: this.uvs,
        indices: new Uint32Array(d.length > 0 ? d : [0, 0, 0])
      }), this.shader = e.from({
        gl: {
          vertex: r,
          fragment: v,
          name: `mega-drain-strands`
        },
        resources: {
          drainUniforms: {
            uT: {
              value: 0,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uViaje: {
              value: .5,
              type: `f32`
            },
            uCola: {
              value: l.cola,
              type: `f32`
            },
            uRetrasoMax: {
              value: l.retrasoMax,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.uniforms = this.shader.resources.drainUniforms.uniforms, this.mesh = new i({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    punto(e, t, n) {
      let r = this.hebras[t];
      return r ? m(this.salida(e, r), e.hasta, r, e.time, n) : e.hasta
    }
    draw(e) {
      let t = this.hebras.length > 0 && e.alpha > .004 && e.t > 0;
      if (this.mesh.visible = t, !t) return;
      let n = c(_);
      this.hebras.forEach((t, r) => {
        let i = this.salida(e, t);
        for (let n = 0; n < _; n++) {
          let r = n / 25,
            a = m(i, e.hasta, t, e.time, r);
          this.xs[n] = a.x, this.ys[n] = a.y, this.hs[n] = e.medio * (e.escalaDesde + (e.escalaHasta - e.escalaDesde) * r) * g(r)
        }
        s(this.xs, this.ys, this.hs, _, this.positions, this.uvs, r * n)
      }), this.geometry.getBuffer(`aPosition`).update(), this.geometry.getBuffer(`aUV`).update();
      let r = this.uniforms;
      r.uT = e.t, r.uTime = e.time, r.uViaje = Math.max(.001, e.viaje), r.uAlpha = e.alpha
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
    salida(e, t) {
      return {
        x: e.desde.x + t.sale.x * e.cuerpo.x * .6,
        y: e.desde.y + t.sale.y * e.cuerpo.y * .6
      }
    }
  },
  b = null;

function x() {
  return b ||= {
    leaf: S(40, C),
    plus: S(48, w)
  }, b
}

function S(e, n) {
  let r = document.createElement(`canvas`);
  r.width = e, r.height = e;
  let i = r.getContext(`2d`);
  if (!i) throw Error(`Sin contexto 2D para generar las texturas del drenaje`);
  n(i, e);
  let a = t.from(r);
  return a.source.scaleMode = `linear`, a
}

function C(e, t) {
  let n = t / 2,
    r = t * .44,
    i = t * .2;
  e.beginPath(), e.moveTo(n - r, n), e.quadraticCurveTo(n - r * .1, n - i * 1.6, n + r, n), e.quadraticCurveTo(n - r * .1, n + i * 1.6, n - r, n), e.closePath();
  let a = e.createLinearGradient(0, n - i, 0, n + i);
  a.addColorStop(0, `rgba(255,255,255,1)`), a.addColorStop(1, `rgba(190,220,190,1)`), e.fillStyle = a, e.fill(), e.strokeStyle = `rgba(120,170,120,0.9)`, e.lineWidth = t * .04, e.beginPath(), e.moveTo(n - r * .9, n), e.lineTo(n + r * .8, n), e.stroke()
}

function w(e, t) {
  let n = t / 2,
    r = e.createRadialGradient(n, n, 0, n, n, n);
  r.addColorStop(0, `rgba(255,255,255,0.55)`), r.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = r, e.fillRect(0, 0, t, t);
  let i = t * .3,
    a = t * .13;
  e.fillStyle = `rgba(255,255,255,1)`, T(e, n - a, n - i, a * 2, i * 2, a), T(e, n - i, n - a, i * 2, a * 2, a)
}

function T(e, t, n, r, i, a) {
  e.beginPath(), e.moveTo(t + a, n), e.arcTo(t + r, n, t + r, n + i, a), e.arcTo(t + r, n + i, t, n + i, a), e.arcTo(t, n + i, t, n, a), e.arcTo(t, n, t + r, n, a), e.closePath(), e.fill()
}
export {
  f as a, h as i, x as n, d as o, l as r, y as t
};
