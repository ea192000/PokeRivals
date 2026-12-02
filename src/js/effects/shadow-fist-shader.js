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
var a = {
    dorso: {
      cx: -.08,
      cy: 0,
      hx: .5,
      hy: .58,
      r: .3
    },
    nudillosX: .4,
    nudillosY: [-.45, -.15, .15, .45],
    nudillo: .19,
    dedosX: .56,
    dedo: .13,
    pulgar: {
      ax: -.22,
      ay: .52,
      bx: .28,
      by: .4,
      r: .15
    },
    brazo: {
      ax: -.45,
      bx: -2.6,
      r: .4
    }
  },
  o = {
    front: 1.6,
    side: 1.7,
    back: 3.3
  },
  s = 1.4;

function c(e) {
  let t = 1 + e.burst * .5,
    n = o.front * t,
    r = o.side * t,
    i = o.back * t * (1 + e.smear * s),
    a = Math.hypot(e.dirX, e.dirY) || 1,
    c = e.dirX / a,
    l = e.dirY / a,
    u = c < 0 ? -1 : 1,
    d = (t, n) => [e.x + (c * t - l * n * u) * e.radius, e.y + (l * t + c * n * u) * e.radius];
  return {
    positions: new Float32Array([...d(-i, -r), ...d(n, -r), ...d(n, r), ...d(-i, r)]),
    uvs: new Float32Array([-i, -r, n, -r, n, r, -i, r])
  }
}

function l(e, t) {
  let n = Math.hypot(e, t) || 1,
    r = e / n,
    i = t / n,
    a = r < 0 ? -1 : 1;
  return {
    x: -i,
    y: -r * a
  }
}
var u = e => e.toFixed(3),
  d = a,
  f = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uPower;
uniform float uSmear;
uniform float uBurst;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec2 uUp;
uniform vec4 uColor;

${n}

${t}
float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

const float KX = ${u(d.nudillosX)};
const float KR = ${u(d.nudillo)};
const float FX = ${u(d.dedosX)};
const float FR = ${u(d.dedo)};
const vec4 KY = vec4(${d.nudillosY.map(u).join(`, `)});

float sdHand(vec2 p) {
  float d = sdRoundBox(p - vec2(${u(d.dorso.cx)}, ${u(d.dorso.cy)}), vec2(${u(d.dorso.hx)}, ${u(d.dorso.hy)}), ${u(d.dorso.r)});
  for (int i = 0; i < 4; i++) {
    d = smin(d, length(p - vec2(KX, KY[i])) - KR, 0.07);
    d = smin(d, length(p - vec2(FX, KY[i] * 0.95)) - FR, 0.05);
  }
  d = smin(d, sdCapsule(p, vec2(${u(d.pulgar.ax)}, ${u(d.pulgar.ay)}), vec2(${u(d.pulgar.bx)}, ${u(d.pulgar.by)}), ${u(d.pulgar.r)}), 0.06);
  return d;
}
float sdFist(vec2 p) {
  float arm = sdCapsule(p, vec2(${u(d.brazo.ax)}, 0.0), vec2(${u(d.brazo.bx)}, 0.0), ${u(d.brazo.r)} - 0.04 * clamp(-p.x - 0.5, 0.0, 2.0));
  return smin(sdHand(p), arm, 0.2);
}
/** Surcos: entre dedos (adelante) y el contorno del pulgar sobre la mano. */
float grooves(vec2 p) {
  float g = 0.0;
  for (int i = 0; i < 3; i++) {
    float y = (KY[i] + KY[i + 1]) * 0.5;
    g = max(g, (1.0 - smoothstep(0.0, 0.04, abs(p.y - y))) * smoothstep(0.08, 0.2, p.x) * (1.0 - smoothstep(0.62, 0.7, p.x)));
  }
  float th = sdCapsule(p, vec2(${u(d.pulgar.ax)}, ${u(d.pulgar.ay)}), vec2(${u(d.pulgar.bx)}, ${u(d.pulgar.by)}), ${u(d.pulgar.r)});
  g = max(g, 1.0 - smoothstep(0.0, 0.035, abs(th)));
  // la muñeca: un pliegue entre la mano y el brazo
  g = max(g, (1.0 - smoothstep(0.0, 0.05, abs(p.x + 0.56))) * (1.0 - smoothstep(0.3, 0.45, abs(p.y))));
  return g;
}

void main() {
  vec2 p = vUV;
  float t = uTime;
  // mancha de movimiento: detrás de la mano todo se estira; al deshacerse, se infla
  float back = p.x < 0.0 ? 1.0 + uSmear * ${s.toFixed(2)} : 1.0;
  vec2 q = vec2(p.x / back, p.y) / (1.0 + uBurst * 0.45);
  // sale del charco: el humo se condensa desde un puño chico y difuso
  float grow = mix(0.45, 1.0, uPower);
  q /= grow;

  // humo que corre hacia atrás (dominio deformado, dos escalas)
  vec2 flow = vec2(t * 3.4, 0.0);
  vec2 w = vec2(noise(q * 2.1 + flow + uSeed), noise(q * 2.3 - flow * 0.7 + uSeed + 4.1)) - 0.5;
  float n = fbm(q * 3.0 + w * 1.6 + flow);
  float n2 = fbm(q * 6.5 - w + flow * 1.6 + 9.0);

  float d = sdFist(q);
  // el antebrazo se pierde en la sombra: más fino y más comido por el ruido hacia atrás
  float fade = smoothstep(-0.7, -2.6, q.x);
  float erode = (n - 0.5) * (0.16 + fade * 0.7 + uBurst * 1.1 + (1.0 - uPower) * 0.5) + (n2 - 0.5) * 0.08;
  float dd = d + erode + fade * 0.18 + (1.0 - uPower) * 0.25 + uBurst * 0.35;
  // borde blando: se disuelve en humo en vez de cortarse
  float body = 1.0 - smoothstep(-0.07, 0.05, dd);

  // hilachas que se desprenden hacia atrás y un velo de humo alrededor
  float streak = fbm(vec2(q.x * 1.6 + t * 5.0, q.y * 4.5 + w.y * 2.0 + uSeed));
  float wisp = (1.0 - smoothstep(0.0, 0.75 + uSmear * 0.5, dd)) * smoothstep(0.5, 0.78, streak) * (0.55 + 0.35 * step(p.x, 0.0));
  float haze = (1.0 - smoothstep(0.0, 0.85, dd)) * 0.32 * (0.6 + 0.4 * n);
  // tiene que llegar a cero antes del borde del quad
  float g = 1.0 + uBurst * 0.5;
  float ex = p.x >= 0.0 ? p.x / (${u(o.front)} * g) : -p.x / (${u(o.back)} * g * back);
  float edge = 1.0 - smoothstep(0.72, 0.97, max(ex, abs(p.y) / (${u(o.side)} * g)));

  // color: casi negro con remolinos de humo apenas más claros; surcos todavía más negros
  vec3 col = mix(vec3(0.030, 0.027, 0.040), vec3(0.105, 0.100, 0.125), smoothstep(0.35, 0.8, n) * 0.85);
  col = mix(col, vec3(0.0), grooves(q) * body * 0.9 * (1.0 - fade));
  // brillos grises fríos: el filo que mira arriba y un punto en cada nudillo
  vec2 e = vec2(0.012, 0.0);
  vec2 nrm = normalize(vec2(sdFist(q + e.xy) - sdFist(q - e.xy), sdFist(q + e.yx) - sdFist(q - e.yx)) + 1e-5);
  // franja justo adentro del borde
  float rim = smoothstep(-0.14, -0.03, d) * (1.0 - smoothstep(-0.03, 0.02, dd));
  float lit = rim * pow(max(0.0, dot(nrm, uUp)), 1.6) * (1.0 - fade) * body;
  float spec = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 c = vec2(KX, KY[i]) + uUp * (KR * 0.45);
    spec += exp(-dot(q - c, q - c) * 160.0);
  }
  spec *= body * (1.0 - uBurst);
  vec3 cold = vec3(0.62, 0.67, 0.78);
  col = mix(col, cold, clamp(lit * 0.8 + spec * 0.85, 0.0, 0.9) * uPower);

  float a = max(body * 0.97, max(wisp * 0.75, haze)) * edge * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  p = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uK;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

${n}

${t}

void main() {
  vec2 p = vUV;
  float r = length(p);
  float ang = atan(p.y, p.x);
  float k = clamp(uK, 0.0, 1.0);
  float rr = 1.0 - pow(1.0 - k, 3.0);
  float n = fbm(vec2(ang * 2.2 + uSeed, r * 3.0 - uTime * 4.0));
  float n2 = fbm(vec2(ang * 5.0 - uSeed, r * 7.0 + uTime * 3.0));
  float th = mix(0.42, 0.1, k);
  float ring = 1.0 - smoothstep(0.0, th, abs(r - rr * 0.92) + (n - 0.5) * 0.35);
  ring *= smoothstep(0.25, 0.55, n2 + 0.25) * pow(1.0 - k, 0.8);
  float core = (1.0 - smoothstep(0.0, 0.25 + rr * 0.55, r + (n - 0.5) * 0.3)) * pow(1.0 - k, 2.2);
  float a = clamp(ring * 0.95 + core * 0.95, 0.0, 1.0);
  // un filo gris frío afuera del aro, apenas
  float rim = (1.0 - smoothstep(0.0, 0.05, abs(r - rr * 0.92 - th * 0.55))) * pow(1.0 - k, 1.5) * smoothstep(0.5, 0.7, n2);
  vec3 col = mix(vec3(0.02, 0.018, 0.028), vec3(0.11, 0.105, 0.13), n * 0.8);
  col = mix(col, vec3(0.6, 0.65, 0.75), rim * 0.55);
  a = max(a, rim * 0.5);
  a *= (1.0 - smoothstep(1.1, 1.25, r)) * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  m = 1.3,
  h = class extends r {
    constructor(t = Math.random() * 50) {
      let n = c({
        x: 0,
        y: 0,
        dirX: 1,
        dirY: 0,
        radius: 1,
        smear: 0,
        burst: 0
      });
      super(new e({
        positions: n.positions,
        uvs: n.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: f,
        name: `shadow-fist`,
        grupo: `shadowUniforms`,
        uniforms: {
          uPower: i(0),
          uSmear: i(0),
          uBurst: i(0),
          uTime: i(0),
          uSeed: i(t),
          uAlpha: i(1),
          uUp: {
            value: new Float32Array([0, -1]),
            type: `vec2<f32>`
          }
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > 0 && e.radius > 0;
      if (this.mesh.visible = t, !t) return;
      let n = c(e);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs;
      let r = l(e.dirX, e.dirY);
      this.u.uUp = new Float32Array([r.x, r.y]), this.u.uPower = e.power, this.u.uSmear = e.smear, this.u.uBurst = e.burst, this.u.uTime = e.time, this.u.uAlpha = e.alpha
    }
  },
  g = class extends r {
    constructor(t = Math.random() * 50) {
      let n = m;
      super(new e({
        positions: new Float32Array([-1.3, -1.3, n, -1.3, n, n, -1.3, n]),
        uvs: new Float32Array([-1.3, -1.3, n, -1.3, n, n, -1.3, n]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: p,
        name: `smoke-ring`,
        grupo: `shadowUniforms`,
        uniforms: {
          uK: i(0),
          uTime: i(0),
          uSeed: i(t),
          uAlpha: i(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.k < 1 && e.radius > 0;
      this.mesh.visible = t, t && (this.mesh.position.set(e.x, e.y), this.mesh.scale.set(e.radius, e.radius * e.squash), this.u.uK = e.k, this.u.uTime = e.time, this.u.uAlpha = e.alpha)
    }
  };
export {
  h as n, g as r, a as t
};
