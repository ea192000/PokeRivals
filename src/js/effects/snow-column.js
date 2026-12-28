import {
  ja as e
} from "/js/rules/regions.js";
import "/js/game/curves.js";
import {
  _ as t,
  s as n,
  u as r
} from "/js/game/textures.js";
import {
  n as i
} from "/js/game/shader-mesh.js";
var a = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;       // achatado del piso (radio en y / radio en x)
uniform float uH;       // alto / radio en x
uniform float uFront;   // 1: cara de adelante; 0: cara de atrás
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uGrow;    // 0..1 cuánto se levantó (al formarse sube desde el piso)
uniform float uSpin;    // vueltas: rad por segundo
uniform vec4 uColor;

const vec3 DEEP = vec3(0.30, 0.52, 0.82);
const vec3 MID = vec3(0.62, 0.82, 0.98);
const vec3 SNOW = vec3(0.95, 0.98, 1.00);

${r}

${n}

void main() {
  float X = vUV.x;
  float Y = vUV.y;
  float t = uTime;
  float side = uFront > 0.5 ? 1.0 : -1.0;
  // altura aproximada con la pared sin deformar (para saber cuánto se abre la columna ahí)
  float z0 = side * sqrt(max(0.0, 1.0 - min(1.0, X * X)));
  float h0 = (z0 * uK - Y) / uH;
  // la columna respira: se ensancha en la base (remolino) y arriba (la nube), y ondula con el viento
  float wob = (fbm(vec2(h0 * 3.0 - t * 1.3, uSeed)) - 0.5) * 0.36;
  float r = 1.0 + 0.4 * (1.0 - smoothstep(0.0, 0.16, h0)) + 0.45 * smoothstep(0.62, 1.0, h0) + wob;
  float xs = X / r;
  float inside = 1.0 - abs(xs);
  float z = side * sqrt(max(0.0, 1.0 - min(1.0, xs * xs)));
  float h = (z * uK * r - Y) / uH;
  // coordenadas sobre la pared: ángulo (con el giro y la espiral) y altura
  // the back half goes round its far side without a jump: with atan(xs, z) the angle went from +PI to -PI in the middle and the snow looked cut there
  float th = uFront > 0.5 ? atan(xs, z) : 3.14159265 - atan(xs, -z);
  float a = th + t * uSpin + h * 3.2;
  float bands = fbm(vec2(a * 1.6 + uSeed, h * 4.5 - t * 1.6));
  float swirl = fbm(vec2(a * 3.0 - t * 0.7, h * 9.0 + bands * 2.0));
  // hilos de viento: bandas finas que dan la vuelta casi horizontales
  float wind = smoothstep(0.55, 0.95, noise(vec2(a * 5.0, h * 34.0 + a * 4.0 - t * 2.0)));
  float dens = 0.42 + 0.5 * bands + 0.3 * swirl + 0.25 * wind;
  // borde de la silueta en jirones; base que se apoya blanda; punta que se deshace en nube
  float edge = smoothstep(0.0, 0.55, inside + (swirl - 0.5) * 0.5);
  float base = smoothstep(-0.02, 0.06, h);
  float top = 1.0 - smoothstep(0.7, 1.05, h + (bands - 0.5) * 0.4);
  float grow = 1.0 - smoothstep(uGrow - 0.18, uGrow, h);
  float a0 = dens * edge * base * top * grow * (inside > -0.25 ? 1.0 : 0.0);
  // de adelante más transparente (se ve al que queda adentro); la de atrás más honda y azul
  float alpha = clamp(a0 * (uFront > 0.5 ? 0.82 : 0.95), 0.0, 1.0);
  vec3 col = mix(MID, SNOW, clamp(dens - 0.2 + wind * 0.3, 0.0, 1.0));
  col = mix(col, DEEP, (uFront > 0.5 ? 0.08 : 0.3) * (1.0 - wind) * (1.0 - bands));
  finalColor = vec4(col * alpha, alpha) * uAlpha * uColor;
}
`;

function o(t, n, r, i) {
  let a = e(t.x, t.z, i),
    o = e(t.x + n, t.z, i),
    s = e(t.x, t.z - n, i),
    c = e(t.x, t.z + n, i);
  return {
    cx: a.sx,
    cy: (s.sy + c.sy) / 2,
    rx: Math.max(1, Math.abs(o.sx - a.sx)),
    ry: Math.max(1, (s.sy - c.sy) / 2),
    hs: r * a.scale
  }
}
var s = class extends i {
    positions;
    uvs;
    constructor(e) {
      let n = new Float32Array(8),
        r = new Float32Array(8);
      super(new t({
        positions: n,
        uvs: r,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), e), this.positions = n, this.uvs = r
    }
    placeColumn(e, t) {
      let n = e.alpha > .002 && e.grow > .01;
      if (this.mesh.visible = n, !n) return null;
      let r = o(e.center, e.radio, e.alto, e.camX),
        i = -(r.hs / r.rx) * t.top,
        a = r.ry / r.rx * t.bottom + .1;
      return [
        [-t.wide, i],
        [t.wide, i],
        [t.wide, a],
        [-t.wide, a]
      ].forEach(([e, t], n) => {
        this.positions[n * 2] = r.cx + e * r.rx, this.positions[n * 2 + 1] = r.cy + t * r.rx, this.uvs[n * 2] = e, this.uvs[n * 2 + 1] = t
      }), this.geometry.positions = this.positions, this.geometry.uvs = this.uvs, r
    }
  },
  c = {
    wide: 2.4,
    top: 1.3,
    bottom: 1.6
  },
  l = class extends s {
    constructor(e, t, n = 3.2) {
      super({
        fragment: a,
        name: `snow-column`,
        uniforms: {
          uK: {
            value: .5,
            type: `f32`
          },
          uH: {
            value: 4,
            type: `f32`
          },
          uFront: {
            value: +!!e,
            type: `f32`
          },
          uTime: {
            value: 0,
            type: `f32`
          },
          uSeed: {
            value: t,
            type: `f32`
          },
          uAlpha: {
            value: 1,
            type: `f32`
          },
          uGrow: {
            value: 1,
            type: `f32`
          },
          uSpin: {
            value: n,
            type: `f32`
          }
        }
      })
    }
    draw(e) {
      let t = this.placeColumn(e, c);
      if (!t) return;
      let n = this.u;
      n.uK = t.ry / t.rx, n.uH = t.hs / t.rx, n.uTime = e.time, n.uAlpha = e.alpha, n.uGrow = e.grow
    }
  };
export {
  l as n, o as r, s as t
};
