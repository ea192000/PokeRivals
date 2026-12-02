import {
  u as e
} from "/js/game/textures.js";
import {
  r as t
} from "/js/game/aim-arrow.js";
import {
  r as n,
  t as r
} from "/js/game/shader-mesh.js";
import {
  t as i
} from "/js/effects/wake-ribbon.js";
var a = `
float fbm(vec2 p) {
  return 0.5 * noise(p) + 0.28 * noise(p * 2.03 + 1.7) + 0.15 * noise(p * 4.1 + 5.3) + 0.07 * noise(p * 8.3 + 2.1);
}
`,
  o = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAspect;  // largo de la cinta en medios anchos
uniform float uNose;    // 0..1: cono de choque delante del cuerpo
uniform float uTail;    // 0..1: hasta dónde se recogió la cola
uniform float uAlpha;
uniform vec4 uColor;

const vec3 C_DEEP = vec3(0.56, 0.80, 0.96);
const vec3 C_SKY = vec3(0.75, 0.90, 1.00);
const vec3 C_ICE = vec3(0.90, 0.97, 1.00);
const vec3 C_WHITE = vec3(1.0);

${e}

${a}

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float t = uTime;
  float s = u * uAspect;
  float uc = clamp(u, 0.0, 1.0);
  // cono: fina atrás, entera en el cuerpo
  float w = 0.18 + 0.82 * pow(uc, 1.5);
  float n = fbm(vec2(s * 0.22 - t * 16.0, v * 1.8 + uSeed));
  float across = v / w;
  float core = exp(-across * across * 10.0);
  float body = exp(-across * across * 1.7);
  float halo = exp(-across * across * 0.5);
  float torn = 0.55 + 0.45 * smoothstep(0.25, 0.75, n);
  float lanes = smoothstep(0.58, 0.9, noise(vec2(s * 0.05 + t * 22.0, v * 6.5 + uSeed))) * exp(-v * v * 0.5);
  float tailCut = smoothstep(uTail - 0.02, uTail + 0.3, u + (n - 0.5) * 0.2);
  float headCut = 1.0 - smoothstep(0.96, 1.0 + 0.5 / max(uAspect, 0.6), u);
  float trail = (core * 0.85 + body * 0.42 * torn + halo * 0.2 * torn + lanes * 0.45 * halo) * tailCut * headCut;

  // cono de choque: cáscara de aire apretado delante del cuerpo, abierta hacia atrás
  vec2 q = vec2((u - 1.0) * uAspect, v);
  float shellX = 0.95 - 0.34 * q.y * q.y;
  float dsh = q.x - shellX;
  float flick = 0.6 + 0.4 * fbm(vec2(q.y * 3.0 - t * 12.0, q.x * 2.0 + uSeed));
  float shell = exp(-pow(dsh / 0.2, 2.0)) * exp(-q.y * q.y * 0.35) * smoothstep(-1.8, -0.3, q.x) * flick;
  vec2 nq = q - vec2(0.5, 0.0);
  float press = exp(-dot(nq, nq) * 1.5);
  float shock = (shell * 0.95 + press * 0.55) * uNose;

  float lum = trail + shock;
  // todo llega a cero antes del borde del quad
  float mask = (1.0 - smoothstep(1.15, 1.55, abs(v))) * (1.0 - smoothstep(1.5, 2.1, q.x));
  float a = clamp(lum, 0.0, 1.0) * mask;
  vec3 col = mix(C_DEEP, C_SKY, smoothstep(0.0, 0.35, lum));
  col = mix(col, C_ICE, smoothstep(0.35, 0.75, lum));
  col = mix(col, C_WHITE, smoothstep(0.75, 1.15, lum));
  finalColor = vec4(col * a, a * 0.5) * uAlpha * uColor;
}
`,
  s = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uCore;
uniform float uSoft;
uniform float uDark;
uniform float uSwirl;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 C_SHADOW = vec3(0.14, 0.09, 0.06);
const vec3 C_DUST = vec3(0.95, 0.89, 0.78);
const vec3 C_AIR = vec3(0.86, 0.94, 1.00);

${e}

${a}

void main() {
  vec2 p = vUV / 0.84;          // 1 = el radio que pega
  float rad = length(p);
  float ang = atan(p.y, p.x);
  float t = uTime;
  // la sombra: disco de borde blando, deshilachado por ruido que se mueve despacio
  float n = fbm(p * 3.2 + vec2(t * 0.7, -t * 0.5) + uSeed);
  float d = rad - uCore + (n - 0.5) * 0.25 * uSoft;
  float disc = 1.0 - smoothstep(-uSoft * 0.5, uSoft * 0.5, d);
  float core = exp(-pow(rad / max(uCore * 0.55, 0.05), 2.0));
  float aSh = clamp(disc * uDark + core * uDark * 0.3, 0.0, 0.85);

  // el borde del radio: polvo y aire que giran en arcos rotos, más rápido cuanto más cerca está la picada
  float spin = ang + t * (1.6 + 2.6 * uSwirl) + rad * 1.4;
  float arcs = smoothstep(0.46, 0.78, fbm(vec2(spin * 1.6, rad * 4.0 - t * 1.4) + uSeed));
  float band = exp(-pow((rad - 0.86) / 0.075, 2.0));
  float inner = exp(-pow((rad - 0.6) / 0.09, 2.0)) * smoothstep(0.55, 0.85, fbm(vec2(spin * 2.4 + 1.3, rad * 5.0) + uSeed * 1.7)) * 0.45;
  float edge = 1.0 - smoothstep(0.95, 1.0, rad);
  float aSw = clamp((band * arcs + inner) * uSwirl * edge * 0.6, 0.0, 1.0);
  vec3 swCol = mix(C_DUST, C_AIR, arcs * 0.6);

  // el polvo encima de la sombra
  float a = aSw + aSh * (1.0 - aSw);
  vec3 pc = swCol * aSw + C_SHADOW * aSh * (1.0 - aSw);
  finalColor = vec4(pc, a) * uAlpha * uColor;
}
`,
  c = class extends i {
    constructor(e = Math.random() * 50) {
      super(o, `fly-stream`, {
        uTime: n(0),
        uSeed: n(e),
        uAspect: n(1),
        uNose: n(0),
        uTail: n(0),
        uAlpha: n(1)
      })
    }
    draw(e) {
      this.place(e)
    }
  },
  l = class extends r {
    last = {
      x: NaN,
      z: 0,
      cam: 0,
      r: 0
    };
    constructor(e = Math.random() * 50) {
      super(t({
        x: 0,
        z: 0
      }, {
        x: 1,
        z: 0
      }, 1, 0), s, `fly-shadow`, `u`, {
        uCore: n(.4),
        uSoft: n(.3),
        uDark: n(.5),
        uSwirl: n(0),
        uTime: n(0),
        uSeed: n(e),
        uAlpha: n(1)
      })
    }
    draw(e, n, r, i, a, o) {
      let s = o > .005 && n > 0;
      if (this.mesh.visible = s, !s) return;
      let c = this.last;
      (c.x !== e.x || c.z !== e.z || c.cam !== r || c.r !== n) && (this.setQuad(t(e, {
        x: 1,
        z: 0
      }, n / .84, r)), this.last = {
        x: e.x,
        z: e.z,
        cam: r,
        r: n
      });
      let l = this.u;
      l.uCore = i.nucleo, l.uSoft = i.blando, l.uDark = i.oscuro, l.uSwirl = i.remolino, l.uTime = a, l.uAlpha = o
    }
  };
export {
  l as n, c as t
};
