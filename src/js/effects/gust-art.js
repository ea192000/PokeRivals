import {
  w as e
} from "/js/engine/canvas-pool.js";
import "/js/game/curves.js";
import {
  _ as t,
  a as n,
  u as r
} from "/js/game/textures.js";
import {
  n as i
} from "/js/game/shader-mesh.js";
var a = {
  lados: 1.45,
  abajo: .08,
  arriba: .1
};

function o(e) {
  return .28 + .72 * Math.max(0, Math.min(1, Number.isFinite(e) ? e : 0)) ** 1.5
}

function s(e, t, n, r, i) {
  let o = e - r * a.lados + Math.min(0, i),
    s = e + r * a.lados + Math.max(0, i),
    c = t + n * a.abajo,
    l = t - n * (1 + a.arriba),
    u = (i, a) => [(i - e) / r, (t - a) / n];
  return {
    positions: new Float32Array([o, l, s, l, s, c, o, c]),
    uvs: new Float32Array([...u(o, l), ...u(s, l), ...u(s, c), ...u(o, c)])
  }
}

function c(e, t) {
  return -(Number.isFinite(e) ? Math.max(-1, Math.min(1, e)) : 0) * t * .45
}
var l = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uLean;    // corrimiento de la punta, en anchos de la boca
uniform float uRatio;   // alto / medio ancho de la boca: la falda de polvo se mide en anchos, no en alturas
uniform float uPower;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 AIR = vec3(0.96, 0.99, 1.00);
const vec3 PALE = vec3(0.84, 0.94, 1.00);
const vec3 SKY = vec3(0.62, 0.82, 0.96);
const vec3 SHADE = vec3(0.47, 0.6, 0.76);
const vec3 DUST = vec3(0.85, 0.76, 0.62);
const float PI = 3.14159265;

${r}

${n}

void main() {
  float x = vUV.x;
  float y = vUV.y;
  float t = uTime;
  float ty = clamp(y, 0.0, 1.0);
  float pw = clamp(uPower, 0.0, 1.0);
  // el embudo crece desde abajo al formarse
  float h = mix(0.25, 1.0, pw);
  float yy = ty / h;
  // trompeta: tallo angosto que se abre arriba (como un tornado de verdad)
  float w = (0.28 + 0.72 * pow(clamp(yy, 0.0, 1.0), 1.5)) * mix(0.6, 1.0, pw);
  // la columna se mece en S (alta: dos curvas)
  float cx = uLean * yy * yy + sin(t * 3.3 + yy * 7.0 + uSeed) * 0.16 * yy;
  float dx = x - cx;
  float n = fbm(vec2(dx * 1.6, y * 5.0 - t * 2.0) + uSeed);
  // altura en "anchos" (para la falda de polvo de abajo, que no crece con el alto)
  float ys = y * uRatio / 2.1;
  // borde gaseoso: cada lado con su ruido, que cambia rápido con la altura (nada de líneas rectas)
  float side = dx < 0.0 ? 0.0 : 1.0;
  float en = fbm(vec2(y * 12.0 - t * 3.0, side * 3.7 + uSeed));
  float en2 = noise(vec2(y * 30.0 - t * 6.0, side * 5.1 + uSeed));
  float edge = w * (1.0 + (en - 0.5) * 0.7 + (en2 - 0.5) * 0.3) - abs(dx);
  float u = clamp(dx / max(w, 0.05), -1.0, 1.0);
  float th = asin(u);
  float spin = t * 12.0;

  // bandas que dan la vuelta y suben (adelante claras, atrás tenues) y vetas de ruido
  float bandF = 0.5 + 0.5 * sin(th * 2.0 + yy * 20.0 - spin + (n - 0.5) * 2.0);
  float bandB = 0.5 + 0.5 * sin((PI - th) * 2.0 + yy * 20.0 - spin + (n - 0.5) * 2.0);
  float streak = smoothstep(0.55, 0.9, noise(vec2(th * 2.4 - spin * 0.35, yy * 30.0 - t * 7.0 + uSeed)));
  float body = smoothstep(-0.12, 0.34, edge);
  float topF = 1.0 - smoothstep(0.8 * h, 1.04 * h, y + (n - 0.5) * 0.14);
  float botF = smoothstep(-0.06, 0.05, ys);
  float fres = u * u;
  // el canto se ve más denso, pero cortado en jirones que giran (un borde parejo parece una lámina)
  float rim = fres * smoothstep(0.3, 0.75, noise(vec2(th * 1.5 - spin * 0.3, yy * 16.0 - t * 5.0 + uSeed)));
  float a = body * (0.46 + 0.22 * fres + 0.4 * rim + 0.3 * smoothstep(0.45, 1.0, bandF) + 0.24 * smoothstep(0.6, 1.0, bandB) + 0.45 * streak);
  a *= topF * botF;
  // sombra azul gris atrás y en las bandas de atrás: el aire se lee sobre blanco y sobre arena
  vec3 col = mix(SHADE, SKY, smoothstep(0.2, 0.8, 1.0 - bandB * (1.0 - bandF)));
  col = mix(col, PALE, smoothstep(0.4, 0.95, bandF));
  col = mix(col, AIR, streak * 0.8 + rim * 0.4);

  // falda de polvo abajo: arena que se levanta girando
  float sk = exp(-pow((ys - 0.04) / 0.15, 2.0)) * (1.0 - smoothstep(0.65, 1.3, abs(x) + (n - 0.5) * 0.4));
  float dust = sk * smoothstep(0.35, 0.75, fbm(vec2(atan(x, 0.4) * 2.0 + t * 5.0, ys * 6.0 + uSeed))) * 0.8;
  col = mix(col, DUST, clamp(dust * 1.4 + (1.0 - smoothstep(0.0, 0.25, ys)) * 0.4, 0.0, 1.0) * step(a, dust + 0.3));

  // halo blando (refracción de aire claro), a cero antes del borde del quad
  float halo = (1.0 - body) * exp(-max(-edge, 0.0) * 6.0) * (1.0 - smoothstep(0.1, 0.32, -edge)) * topF * botF * 0.12;

  float alpha = clamp(a + dust * 0.6, 0.0, 1.0) * pw;
  vec3 rgb = col * alpha + PALE * halo * pw;
  finalColor = vec4(rgb, alpha) * uAlpha * uColor;
}
`,
  u = class extends i {
    constructor(e = Math.random() * 50) {
      let n = s(0, 0, 1, 1, 0);
      super(new t({
        positions: n.positions,
        uvs: n.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: l,
        name: `gust-tornado`,
        uniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uSeed: {
            value: e,
            type: `f32`
          },
          uLean: {
            value: 0,
            type: `f32`
          },
          uRatio: {
            value: 2.1,
            type: `f32`
          },
          uPower: {
            value: 0,
            type: `f32`
          },
          uAlpha: {
            value: 1,
            type: `f32`
          }
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > 0 && e.alto > 1 && e.ancho > .5;
      if (this.mesh.visible = t, !t) return;
      let n = s(e.bx, e.by, e.alto, e.ancho, e.lean);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs, this.u.uTime = e.time, this.u.uLean = e.lean / e.ancho, this.u.uRatio = e.alto / e.ancho, this.u.uPower = e.power, this.u.uAlpha = e.alpha
    }
  },
  d = null;

function f() {
  if (!d) {
    let t = document.createElement(`canvas`);
    t.width = 28, t.height = 14;
    let n = t.getContext(`2d`);
    if (!n) throw Error(window.PR_CONSOLA.texto(`sinContextoHoja`));
    n.filter = `blur(0.6px)`;
    let r = n.createLinearGradient(0, 0, 0, 14);
    r.addColorStop(0, `rgba(255,255,255,1)`), r.addColorStop(1, `rgba(175,175,175,1)`), n.beginPath(), n.moveTo(2, 7), n.quadraticCurveTo(14, -14 * .2, 26, 7), n.quadraticCurveTo(14, 16.8, 2, 7), n.closePath(), n.fillStyle = r, n.fill(), d = e.from(t), d.source.scaleMode = `linear`
  }
  return d
}
export {
  c as i, f as n, o as r, u as t
};
