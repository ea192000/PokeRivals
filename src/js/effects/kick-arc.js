// Kick arc of Triple Kick: a red band that sweeps around the kicker (shader), with the look of each of its kicks.
// Also used by Double Kick and Low Kick (basics.js).
import {
  u as m
} from "/js/game/textures.js";
import {
  i as y,
  n as b,
  r as x
} from "/js/game/shader-mesh.js";
import {
  n as w
} from "/js/effects/superpower-art.js";
var A = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHead;
uniform float uLargo;
uniform float uGrosor;
uniform float uAlpha;
uniform float uLado;
uniform float uFuerza;
uniform float uTime;
uniform float uSeed;
uniform vec4 uColor;

${m}
${w}

const float TAU = 6.2831853;

void main() {
  vec2 p = vUV;
  float r = length(p);
  float ang = atan(p.y, p.x);
  // cuánto queda detrás de la cabeza, en el sentido del giro (ángulos crecientes)
  float rel = mod(uHead - ang + TAU * 4.0, TAU);
  float dentro = 1.0 - smoothstep(uLargo * 0.8, uLargo, rel);
  float cola = exp(-rel * 1.6 / max(uLargo, 0.3));
  float n = noise(vec2(rel * 5.0 - uTime * 14.0 + uSeed, r * 7.0)) * 0.6 + noise(vec2(rel * 13.0 - uTime * 22.0, r * 15.0 + uSeed)) * 0.4;
  // la banda: maciza en el centro y con caída suave al borde; gruesa cerca del pie, fina en la cola
  float ancho = uGrosor * mix(0.3, 1.0, cola) * (0.85 + 0.3 * n);
  float d = abs(r - 1.0 + (n - 0.5) * 0.06 * (1.0 - cola));
  float banda = 1.0 - smoothstep(ancho * 0.3, ancho, d);
  float nucleo = (1.0 - smoothstep(0.0, ancho * 0.35, d)) * cola;
  // vetas a lo largo del giro (la velocidad), más marcadas en la cola
  float vetas = smoothstep(0.35, 0.75, noise(vec2(rel * 3.0 - uTime * 9.0, (r - 1.0) * 40.0 + uSeed)));
  float cuerpo = banda * dentro * mix(0.6 + 0.4 * vetas, 1.0, cola);
  // el pie: una masa caliente en la cabeza, un poco más afuera (la pierna estirada)
  float pie = (1.0 - smoothstep(0.0, 0.45, rel)) * (1.0 - smoothstep(0.0, uGrosor * 1.8, abs(r - 1.04)));
  float a = clamp(cuerpo * (0.55 + 0.45 * cola) + pie, 0.0, 1.0);
  // mitad de atrás (arriba en pantalla) o de adelante, con fundido a los costados
  a *= smoothstep(-0.18, 0.18, p.y * uLado);
  vec3 col = kiRamp(clamp(0.42 + 0.35 * cola + 0.25 * nucleo + 0.35 * pie * uFuerza + 0.1 * n, 0.0, 1.0));
  // la cola se enfría al rojo del golpe de Lucha antes de apagarse
  col = mix(col, vec3(0.78, 0.14, 0.06), (1.0 - cola) * 0.5 * banda);
  a *= (1.0 - smoothstep(1.28, 1.43, r)) * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  j = 1.45,
  M = class extends b {
    constructor(e, t = Math.random() * 50) {
      super(y({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: A,
        name: `kick-arc`,
        grupo: `kickArcUniforms`,
        uniforms: {
          uHead: x(0),
          uLargo: x(1),
          uGrosor: x(.1),
          uAlpha: x(1),
          uLado: x(e),
          uFuerza: x(0),
          uTime: x(0),
          uSeed: x(t)
        }
      })
    }
    draw(e) {
      let t = e.alpha > .003 && e.rx > .5;
      if (this.mesh.visible = t, !t) return;
      let n = j,
        r = e.x - e.rx * n,
        i = e.x + e.rx * n,
        a = e.y - e.ry * n,
        o = e.y + e.ry * n;
      this.geometry.positions = new Float32Array([r, a, i, a, i, o, r, o]), this.geometry.uvs = new Float32Array([-1.45, -1.45, n, -1.45, n, n, -1.45, n]);
      let s = this.u;
      s.uHead = e.head, s.uLargo = e.largo, s.uGrosor = e.grosor, s.uFuerza = e.fuerza, s.uTime = e.time, s.uAlpha = e.alpha
    }
  },
  N = [{
    altura: .28,
    grosor: .15,
    vuelta: 3,
    fuerza: .3,
    sacudida: 1.6,
    chispas: 9
  }, {
    altura: .46,
    grosor: .21,
    vuelta: 3.8,
    fuerza: .6,
    sacudida: 2.6,
    chispas: 13
  }, {
    altura: .62,
    grosor: .28,
    vuelta: 4.8,
    fuerza: 1,
    sacudida: 5.5,
    chispas: 22
  }],
  P = {
    llega: .05,
    apaga: .2
  };

// The sweep covers from behind the kicker to the front: its center goes this fraction of the reach towards the kick,
// so the kicker stands in the middle of the band
var ADELANTE = .35;

export {
  ADELANTE as adelanteArco,
  M as ArcoPatada,
  N as patadasArco,
  P as tiemposArco
};
