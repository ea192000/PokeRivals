import {
  w as e
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as t,
  u as n
} from "/js/game/textures.js";
import {
  i as r,
  n as i,
  s as a
} from "/js/game/lightning-path.js";
import {
  n as o,
  r as s
} from "/js/game/shader-mesh.js";
var c = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uAlpha;
/** Escamas a lo largo de la cinta (cantidad entre la cabeza y la cola). */
uniform float uEscamas;
/** Cuánto se apaga hacia la cola (0: pareja, 1: se deshace en la mitad de atrás). */
uniform float uCola;
/** Brillo de la cabeza (0..1): la punta que pega va al rojo blanco. */
uniform float uCabeza;

// paleta: núcleo índigo profundo, cuerpo violeta, vetas cian verdoso y magenta, cabeza casi blanca
const vec3 DEEP = vec3(0.13, 0.05, 0.36);
const vec3 INDIGO = vec3(0.27, 0.13, 0.66);
const vec3 VIOLET = vec3(0.56, 0.32, 1.0);
const vec3 CYAN = vec3(0.24, 0.98, 0.86);
const vec3 MAGENTA = vec3(1.0, 0.30, 0.80);
const vec3 HOT = vec3(0.94, 0.92, 1.0);

${n}

// halo gaussiano reescalado para que valga 0 justo en el borde de la tira (|across| = 1)
float halo(float d, float k) {
  return max(0.0, (exp(-d * d * k) - exp(-k)) / (1.0 - exp(-k)));
}

// banda suave por distancia: 1 adentro de r0, 0 desde r1, con antialias de un píxel
float band(float d, float r0, float r1) {
  float w = fwidth(d) + 1e-4;
  return 1.0 - smoothstep(r0 - w, r1 + w, d);
}

void main() {
  float s = clamp(vUV.y, 0.0, 1.0);
  float x = vUV.x;
  float d = abs(x);
  if (d >= 1.0) discard;

  // se apaga hacia la cola (estela) y se abre suave en la cabeza
  float along = 1.0 - smoothstep(1.0 - 0.75 * uCola, 1.0, s);
  along *= smoothstep(0.0, 0.035, s + 0.012);
  if (along <= 0.002) discard;
  float head = exp(-s / 0.09) * uCabeza;

  // escamas: filas desfasadas de medialunas a lo largo de s; el borde de cada una es un brillo
  // fino medido en distancia dentro de la celda (no un cociente), con la luz que corre hacia la cola
  vec2 q = vec2(s * uEscamas - uTime * 1.5, x * 2.2);
  q.x += 0.5 * mod(floor(q.y + 0.5), 2.0);
  vec2 f = fract(q) - vec2(0.5, 0.0);
  float r = length(vec2(f.x, f.y * 0.85));
  float rim = smoothstep(0.36, 0.47, r) * (1.0 - smoothstep(0.47, 0.6, r));
  float sheen = 0.5 + 0.5 * sin(s * 9.0 - uTime * 7.0);

  // vetas: una cian y una magenta que serpentean a cada lado del eje y se cortan con ruido
  float w1 = 0.30 + 0.16 * (noise(vec2(s * 6.0 - uTime * 3.0, 1.7)) - 0.5);
  float w2 = -0.32 + 0.16 * (noise(vec2(s * 7.0 - uTime * 3.6, 8.3)) - 0.5);
  float m1 = smoothstep(0.35, 0.75, noise(vec2(s * 10.0 - uTime * 9.0, 4.1)));
  float m2 = smoothstep(0.35, 0.75, noise(vec2(s * 12.0 - uTime * 11.0, 9.7)));
  float c1 = exp(-(x - w1) * (x - w1) / 0.0035) * m1;
  float c2 = exp(-(x - w2) * (x - w2) / 0.0035) * m2;

  float glow = halo(d, 3.2);                 // halo violeta que vale 0 en el borde del quad
  float body = band(d, 0.48, 0.62);           // cuerpo índigo: lo que tapa la arena
  float core = exp(-d * d / 0.02);            // hilo violeta del medio

  float k = along * uAlpha;
  float glowA = glow * 0.42 * k;
  float bodyA = body * 0.9 * k;
  vec3 bodyCol = mix(DEEP, INDIGO, 0.35 + 0.65 * (1.0 - d / 0.62));
  bodyCol += VIOLET * rim * (0.35 + 0.45 * sheen) * body;
  bodyCol = mix(bodyCol, VIOLET, core * 0.55);
  float streakA = clamp(c1 + c2, 0.0, 1.0) * body * k;
  vec3 streakCol = (CYAN * c1 + MAGENTA * c2) / max(1e-3, c1 + c2);
  float hotA = head * band(d, 0.25, 0.55) * k;

  // premultiplicado: cada capa suma su luz por su alfa; el cuerpo tapa, las vetas y la cabeza brillan
  vec3 rgb = VIOLET * glowA * (1.0 - body) + bodyCol * bodyA;
  rgb = mix(rgb, streakCol * bodyA, streakA * 0.85) + streakCol * streakA * 0.35;
  rgb = mix(rgb, HOT * max(bodyA, hotA), hotA);
  float a = clamp(glowA * (1.0 - body) + bodyA, 0.0, 1.0);
  finalColor = vec4(rgb, a);
}
`,
  l = class extends o {
    positions;
    uvs;
    n;
    constructor(e, n) {
      let i = Math.max(2, e),
        o = a(i),
        l = new Float32Array(o * 2),
        u = new Float32Array(o * 2);
      for (let e = 0; e < i - 1; e++) {
        let t = e / (i - 1),
          n = (e + 1) / (i - 1);
        u.set([1, t, -1, t, 1, n, -1, n], e * 8)
      }
      let d = [];
      r(i, 0, d), super(new t({
        positions: l,
        uvs: u,
        indices: new Uint32Array(d)
      }), {
        fragment: c,
        name: `dragon-tail-ribbon`,
        grupo: `ribbonUniforms`,
        uniforms: {
          uTime: s(0),
          uAlpha: s(1),
          uEscamas: s(n.escamas),
          uCola: s(n.cola),
          uCabeza: s(n.cabeza)
        }
      }), this.n = i, this.positions = l, this.uvs = u
    }
    get puntos() {
      return this.n
    }
    draw(e, t, n, r, a) {
      let o = a > .004;
      this.mesh.visible = o, o && (i(e, t, n, this.n, this.positions, this.uvs, 0), this.geometry.getBuffer(`aPosition`).update(), this.geometry.getBuffer(`aUV`).update(), this.u.uTime = r, this.u.uAlpha = a)
    }
  },
  u = null;

function d() {
  if (u) return u;
  let t = document.createElement(`canvas`);
  t.width = 48, t.height = 48;
  let n = t.getContext(`2d`);
  if (!n) throw Error(`Sin contexto 2D para generar la escama de Cola Dragón`);
  let r = 16.32,
    i = e => {
      n.beginPath(), n.moveTo(7.68 + e, 24 - r * .35), n.quadraticCurveTo(7.68 + e, 24 - r * 1.05 + e, 24, 24 - r * 1.05 + e), n.quadraticCurveTo(40.32 - e, 24 - r * 1.05 + e, 40.32 - e, 24 - r * .35), n.quadraticCurveTo(32.976 - e, 32.976, 24, 42.768 - e * 1.4), n.quadraticCurveTo(24 - r * .55 + e, 32.976, 7.68 + e, 24 - r * .35), n.closePath()
    };
  i(0), n.fillStyle = `rgba(190,200,230,1)`, n.fill(), i(3);
  let a = n.createLinearGradient(7.68, 7.68, 40.32, 40.32);
  a.addColorStop(0, `rgba(255,255,255,1)`), a.addColorStop(1, `rgba(215,222,245,1)`), n.fillStyle = a, n.fill(), n.beginPath(), n.ellipse(24 - r * .32, 24 - r * .5, r * .26, r * .14, -.5, 0, Math.PI * 2), n.fillStyle = `rgba(255,255,255,1)`, n.fill();
  let o = e.from(t);
  return o.source.scaleMode = `linear`, u = o, o
}
export {
  d as n, l as t
};
