import "/js/game/curves.js";
import {
  _ as e,
  o as t,
  u as n
} from "/js/game/textures.js";
import {
  n as r,
  r as i
} from "/js/game/shader-mesh.js";
import {
  r as a
} from "/js/effects/flame-stream.js";
var o = e => e.toFixed(3),
  s = new Uint32Array([0, 1, 2, 0, 2, 3]),
  c = {
    front: 1.7,
    side: 1.7,
    back: 1.7,
    tail: 3.6
  },
  l = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;  // 0..1: se forma (en la boca)
uniform float uTail;   // 0..1: largo de la cola (0 quieta, 1 en vuelo)
uniform float uSwell;  // 0..1: se infla y se pone blanca antes de reventar
uniform float uAlpha;
uniform vec4 uColor;

const vec3 HALO = vec3(1.00, 0.42, 0.08);

${n}
${a}
${t}

void main() {
  vec2 p = vUV / max(0.2, mix(0.35, 1.0, uPower) * (1.0 + uSwell * 0.25));
  float t = uTime;
  // la cabeza hierve: el borde se mide con ruido en polares que gira
  float ang = atan(p.y, p.x);
  float boil = fbm(vec2(cos(ang + t * 3.0), sin(ang + t * 3.0)) * 1.8 + vec2(t * 2.5, uSeed));
  float head = length(p) - (0.92 + (boil - 0.5) * 0.3);
  // cola: cono que se afina hacia atrás, comido por llamas que corren hacia atrás
  float tailLen = 0.4 + uTail * ${o(c.tail-.6)};
  float back = clamp(-p.x / tailLen, 0.0, 1.0);
  vec2 flow = vec2(p.x * 1.4 + t * (4.0 + 8.0 * uTail), p.y * 2.2 + uSeed);
  float n = fbm(flow + vec2(0.0, sin(p.x * 2.0 + t * 5.0) * 0.4));
  float n2 = fbm(flow * 2.1 + 4.0);
  float width = (1.0 - back) * (0.85 + (n - 0.5) * 0.9);
  float tail = p.x < 0.0 ? abs(p.y) - width + back * 0.25 : 1e3;
  float d = min(head, tail) + (n2 - 0.5) * 0.18;
  float body = 1.0 - smoothstep(-0.1, 0.08, d);

  // temperatura: núcleo blanco amarillento, naranja, rojo afuera y en la cola que se enfría
  float r = length(p);
  float h = 1.0 - r * 0.55 + (n - 0.5) * 0.5 - back * 0.65 + uSwell * 0.5;
  h = clamp(h, 0.0, 1.0);
  vec3 col = fireRamp(h);
  float a = body * smoothstep(0.08, 0.3, h);
  // halo aditivo alrededor de la cabeza; llega a cero antes del borde del quad
  float halo = (1.0 - smoothstep(0.0, 0.7, head)) * (0.35 + uSwell * 0.4) * (1.0 - body);
  float edge = 1.0 - smoothstep(0.75, 0.98, max(abs(vUV.y) / ${o(c.side)}, vUV.x > 0.0 ? vUV.x / ${o(c.front)} : 0.0));
  float cover = mix(0.92, 0.55, smoothstep(0.65, 1.0, h));
  finalColor = vec4(col * a + HALO * halo, a * cover) * edge * uAlpha * uColor;
}
`,
  u = class extends r {
    positions;
    uvs;
    constructor(t = Math.random() * 50) {
      let n = new Float32Array(8),
        r = new Float32Array(8);
      super(new e({
        positions: n,
        uvs: r,
        indices: s.slice()
      }), {
        fragment: l,
        name: `fire-blast-ball`,
        grupo: `ballUniforms`,
        uniforms: {
          uTime: i(0),
          uSeed: i(t),
          uPower: i(0),
          uTail: i(0),
          uSwell: i(0),
          uAlpha: i(1)
        }
      }), this.positions = n, this.uvs = r
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > 0 && e.radius > 0;
      if (this.mesh.visible = t, !t) return;
      let n = Math.hypot(e.dirX, e.dirY) || 1,
        r = e.dirX / n,
        i = e.dirY / n,
        a = c,
        o = a.back + e.tail * a.tail,
        s = (t, n) => {
          let a = t < 0 ? Math.max(.35, e.acorte) : 1;
          return [e.x + (r * t * a - i * n) * e.radius, e.y + (i * t * a + r * n) * e.radius]
        };
      this.positions.set([...s(-o, -a.side), ...s(a.front, -a.side), ...s(a.front, a.side), ...s(-o, a.side)]), this.uvs.set([-o, -a.side, a.front, -a.side, a.front, a.side, -o, a.side]), this.geometry.getBuffer(`aPosition`).update(), this.geometry.getBuffer(`aUV`).update();
      let l = this.u;
      l.uTime = e.time, l.uPower = e.power, l.uTail = e.tail, l.uSwell = e.swell, l.uAlpha = e.alpha
    }
  },
  d = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uH;        // alto de la figura (unidades locales = píxeles de sprite a escala 1)
uniform float uS;        // medio ancho de los brazos
uniform float uW;        // medio ancho de los trazos en el cruce
uniform float uPower;    // 0..1: los trazos crecen del cruce hacia las puntas
uniform float uSwell;    // 0..1: arde de más y se pone blanca al frenar
uniform vec2 uTrail;     // hacia atrás del movimiento, en coordenadas locales (unitario)
uniform float uTrailLen; // largo de la estela (unidades locales)
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 HALO = vec3(1.00, 0.42, 0.08);

${n}
${a}
${t}

float segd(vec2 p, vec2 a, vec2 b, float wa, float wb) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
  return length(pa - ba * h) - mix(wa, wb, h);
}

// el 大: todos los trazos salen del cruce (así crecen del centro hacia las puntas)
float figure(vec2 p) {
  float k = uPower;
  vec2 C = vec2(0.0, uH * 0.6);
  float W = uW;
  float d = segd(p, C, C + vec2(0.0, uH * 0.4) * k, W, W * 0.72);
  d = min(d, segd(p, C, C + vec2(-uS, 1.5) * k, W, W * 0.68));
  d = min(d, segd(p, C, C + vec2(uS, 1.5) * k, W, W * 0.68));
  d = min(d, segd(p, C, C + (vec2(-uS * 0.86, 2.0) - C) * k, W, W * 0.8));
  d = min(d, segd(p, C, C + (vec2(uS * 0.86, 2.0) - C) * k, W, W * 0.8));
  return d;
}

void main() {
  vec2 p = vUV;
  float t = uTime;
  float dens = 0.0;
  vec3 acc = vec3(0.0);
  float n = 0.0;
  float base = 0.0;
  for (int k = 0; k < 12; k++) {
    float f = float(k) / float(11);
    // el punto de la figura que pasó por acá hace un rato: la estela se arrastra hacia atrás
    vec2 q = p - uTrail * (f * uTrailLen);
    // lenguas que suben: se mira la figura un poco más abajo, con ruido que corre hacia arriba
    // without a trail the 12 samples fall on the same point: it is measured once
    if (k == 0 || uTrailLen > 0.0) {
      base = figure(q);
      // too far for any tongue of fire to reach this pixel (16 of lift, 4.5 of noise, 2.5 of edge)
      if (base > 21.5 + uW * 0.4 - f * 7.0) {
        if (uTrailLen > 0.0) continue;
        break;
      }
      float lift = fbm(vec2(q.x * 0.11 + uSeed, q.y * 0.05 - t * 2.4));
      n = fbm(q * 0.09 + vec2(uSeed, -t * 2.0) + uTrail * t * 1.6);
      base = min(base, figure(q - vec2(0.0, lift * lift * 16.0)) + 2.0);
    }
    float d = base;
    d += (n - 0.5) * 9.0 + f * 7.0;
    float inside = 1.0 - smoothstep(-2.5, 2.5, d);
    if (inside <= 0.0) continue;
    float core = clamp(-d / (uW * 0.9), 0.0, 1.0);
    float heat = clamp(0.3 + core * 0.85 - f * 0.8 + (n - 0.5) * 0.4 + uSwell * 0.3, 0.0, 1.0);
    float w = inside * (k == 0 ? 1.4 : 0.42 * (1.0 - f * 0.75));
    acc += fireRamp(heat) * w;
    dens += w * smoothstep(0.04, 0.22, heat);
  }
  float a = 1.0 - exp(-dens * 2.3);
  vec3 col = dens > 0.0 ? acc / max(dens, 1e-3) : vec3(0.0);
  // halo cálido alrededor: llega a cero antes del borde del quad
  float d0 = figure(p);
  float halo = exp(-max(d0, 0.0) / 7.0) * (1.0 - smoothstep(8.0, 18.0, d0)) * (0.3 + uSwell * 0.35) * (1.0 - a) * uPower;
  finalColor = vec4(col * a + HALO * halo, a * 0.93) * uAlpha * uColor;
}
`,
  f = {
    side: 26,
    below: 22,
    above: 32
  },
  p = class extends r {
    positions;
    uvs;
    size;
    constructor(t, n = Math.random() * 50) {
      let r = new Float32Array(8),
        a = new Float32Array(8);
      super(new e({
        positions: r,
        uvs: a,
        indices: s.slice()
      }), {
        fragment: d,
        name: `fire-blast-figure`,
        grupo: `figureUniforms`,
        uniforms: {
          uH: i(t.alto),
          uS: i(t.brazo),
          uW: i(t.ancho),
          uPower: i(0),
          uSwell: i(0),
          uTrail: {
            value: new Float32Array([-1, 0]),
            type: `vec2<f32>`
          },
          uTrailLen: i(0),
          uTime: i(0),
          uSeed: i(n),
          uAlpha: i(1)
        }
      }), this.positions = r, this.uvs = a, this.size = t
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > .01 && e.scale > 0;
      if (this.mesh.visible = t, !t) return;
      let n = this.size.alto * e.grow,
        r = this.size.brazo * e.grow * (e.arms ?? 1),
        i = Math.cos(e.lean),
        a = Math.sin(e.lean),
        o = Math.sin(e.lean),
        s = -Math.cos(e.lean),
        c = e.backX * i + e.backY * a,
        l = e.backX * o + e.backY * s,
        u = Math.hypot(c, l) || 1,
        d = c / u,
        p = l / u,
        m = f,
        h = -r - m.side,
        g = r + m.side,
        _ = -m.below,
        v = n + m.above,
        y = d * e.trail,
        b = p * e.trail;
      h = Math.min(h, h + y), g = Math.max(g, g + y), _ = Math.min(_, _ + b), v = Math.max(v, v + b);
      let x = (t, n) => [e.x + (t * i + n * o) * e.scale, e.y + (t * a + n * s) * e.scale];
      this.positions.set([...x(h, v), ...x(g, v), ...x(g, _), ...x(h, _)]), this.uvs.set([h, v, g, v, g, _, h, _]), this.geometry.getBuffer(`aPosition`).update(), this.geometry.getBuffer(`aUV`).update();
      let S = this.u;
      S.uH = n, S.uS = r, S.uW = this.size.ancho * e.grow, S.uPower = e.power, S.uSwell = e.swell, S.uTrail[0] = d, S.uTrail[1] = p, S.uTrailLen = e.trail, S.uTime = e.time, S.uAlpha = e.alpha
    }
  };
export {
  u as n, p as t
};
