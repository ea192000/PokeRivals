import {
  ja as e
} from "/js/rules/regions.js";
import "/js/game/curves.js";
import {
  _ as t,
  r as n,
  u as r
} from "/js/game/textures.js";
import {
  t as i
} from "/js/effects/easing.js";
import {
  n as a
} from "/js/game/shader-mesh.js";
import {
  t as o
} from "/js/engine/strip-indices.js";
import {
  r as s
} from "/js/effects/flame-stream.js";

function c(e, t = 48) {
  let n = e[0];
  if (!n) return [];
  let r = [0];
  for (let t = 1; t < e.length; t++) {
    let n = e[t - 1],
      i = e[t];
    r.push(r[t - 1] + Math.hypot(i.p.x - n.p.x, i.p.z - n.p.z))
  }
  let i = r[r.length - 1],
    a = [],
    o = 1;
  for (let s = 0; s <= t; s++) {
    if (i <= 1e-9 || e.length < 2) {
      let r = e[e.length - 1];
      a.push({
        p: n.p,
        t: n.t + (r.t - n.t) * s / t,
        h: n.h
      });
      continue
    }
    let c = i * s / t;
    for (; o < e.length - 1 && r[o] < c;) o++;
    let l = e[o - 1],
      u = e[o],
      d = r[o - 1],
      f = r[o],
      p = f - d > 1e-9 ? Math.min(1, Math.max(0, (c - d) / (f - d))) : 1;
    a.push({
      p: {
        x: l.p.x + (u.p.x - l.p.x) * p,
        z: l.p.z + (u.p.z - l.p.z) * p
      },
      t: l.t + (u.t - l.t) * p,
      h: l.h + (u.h - l.h) * p
    })
  }
  return a
}
var l = 2,
  u = 3,
  d = .85;

function f(e, t) {
  let n = e[Math.max(0, t - u)],
    r = e[t],
    i = e[Math.min(e.length - 1, t + u)];
  if (!n || !r || !i || n === r || r === i) return 1 / 0;
  let a = Math.hypot(r.x - n.x, r.y - n.y),
    o = Math.hypot(i.x - r.x, i.y - r.y),
    s = Math.hypot(n.x - i.x, n.y - i.y),
    c = Math.abs((r.x - n.x) * (i.y - n.y) - (r.y - n.y) * (i.x - n.x));
  return c < 1e-9 ? 1 / 0 : a * o * s / (2 * c)
}

function p(t) {
  let n = t.puntos.length,
    r = new Float32Array(n * 4),
    i = new Float32Array(n * 4),
    a = 1 + t.ext,
    o = t.medioAncho * (1 + t.ext);
  if (t.piso) {
    let s = t.puntos.map(e => ({
      x: e.p.x,
      y: e.p.z
    }));
    for (let c = 0; c < n; c++) {
      let u = t.puntos[c],
        p = t.puntos[Math.max(0, c - l)] ?? u,
        m = t.puntos[Math.min(n - 1, c + l)] ?? u,
        h = m.p.x - p.p.x,
        g = m.p.z - p.p.z,
        _ = Math.hypot(h, g),
        v = _ > 1e-9 ? {
          x: -g / _,
          z: h / _
        } : {
          x: 0,
          z: 1
        },
        y = Math.min(o, f(s, c) * d),
        b = e(u.p.x - v.x * y, u.p.z - v.z * y, t.camX),
        x = e(u.p.x + v.x * y, u.p.z + v.z * y, t.camX);
      r.set([b.sx, b.sy, x.sx, x.sy], c * 4), i.set([u.t, -a, u.t, a], c * 4)
    }
    return {
      positions: r,
      uvs: i
    }
  }
  let s = t.puntos.map(n => {
    let r = e(n.p.x, n.p.z, t.camX);
    return {
      x: r.sx,
      y: r.sy - n.h * r.scale,
      hw: o * r.scale,
      t: n.t
    }
  });
  return s.forEach((e, t) => {
    let o = s[Math.max(0, t - l)] ?? e,
      c = s[Math.min(n - 1, t + l)] ?? e,
      u = Math.min(e.hw, f(s, t) * d),
      p = c.x - o.x,
      m = c.y - o.y,
      h = Math.hypot(p, m);
    h < 1e-6 ? (p = 1, m = 0) : (p /= h, m /= h), r.set([e.x + m * u, e.y - p * u, e.x - m * u, e.y + p * u], t * 4), i.set([e.t, -a, e.t, a], t * 4)
  }), {
    positions: r,
    uvs: i
  }
}
var m = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uTail;
uniform float uStretch;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;
`,
  h = [0, 1, 2, 0, 2, 3],
  g = class extends a {
    quadOf;
    constructor(e, n, r, i) {
      let a = r({
          cx: 0,
          cy: 0,
          axisX: 1,
          axisY: 0,
          radius: 1,
          foreshorten: 1,
          tail: 1,
          stretch: 0
        }),
        o = new t({
          positions: a.positions,
          uvs: a.uvs,
          indices: new Uint32Array(h)
        });
      super(o, {
        fragment: e,
        name: n,
        uniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uTail: {
            value: 1,
            type: `f32`
          },
          uStretch: {
            value: 0,
            type: `f32`
          },
          uSeed: {
            value: i,
            type: `f32`
          },
          uAlpha: {
            value: 1,
            type: `f32`
          }
        }
      }), this.quadOf = r
    }
    draw(e) {
      let t = e.alpha > 0 && e.radius > 0;
      if (this.mesh.visible = t, !t) return;
      let n = this.quadOf(e);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs;
      let r = this.u;
      r.uTime = e.time, r.uTail = e.tail, r.uStretch = e.stretch, r.uAlpha = e.alpha
    }
  },
  _ = .6,
  v = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uLife;
uniform float uBirth0;
uniform float uBirth1;
uniform float uSeed;
uniform float uFloor;
uniform float uAlpha;
uniform vec4 uColor;
`,
  y = class extends a {
    floor;
    constructor(e, n, r, i) {
      let a = p({
          puntos: Array.from({
            length: 49
          }, (e, t) => ({
            p: {
              x: t,
              z: 0
            },
            t,
            h: 0
          })),
          camX: 0,
          medioAncho: 1,
          ext: _,
          piso: e
        }),
        s = new t({
          positions: a.positions,
          uvs: a.uvs,
          indices: o(48)
        });
      super(s, {
        fragment: n,
        name: r,
        uniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uLife: {
            value: .6,
            type: `f32`
          },
          uBirth0: {
            value: 0,
            type: `f32`
          },
          uBirth1: {
            value: 1,
            type: `f32`
          },
          uSeed: {
            value: i,
            type: `f32`
          },
          uFloor: {
            value: +!!e,
            type: `f32`
          },
          uAlpha: {
            value: 1,
            type: `f32`
          }
        }
      }), this.floor = e
    }
    draw(e, t, n, r = 1) {
      let i = e.puntos[0],
        a = e.puntos[e.puntos.length - 1],
        o = e.puntos.length === 49 && r > 0 && i !== void 0 && a !== void 0 && t - a.t < n;
      if (this.mesh.visible = o, !o || !i || !a) return;
      let s = p({
        ...e,
        ext: _,
        piso: this.floor
      });
      this.geometry.positions = s.positions, this.geometry.uvs = s.uvs;
      let c = this.u;
      c.uTime = t, c.uLife = n, c.uBirth0 = i.t, c.uBirth1 = a.t, c.uAlpha = r
    }
  };

function b(e, t, n, r, i, a) {
  if (n.length < 2) {
    e.hide(), t.hide();
    return
  }
  let o = c(n);
  e.draw({
    puntos: o,
    camX: r,
    medioAncho: a.aire
  }, i, a.vida), t.draw({
    puntos: o,
    camX: r,
    medioAncho: a.piso
  }, i, a.vidaPiso, .9)
}
var x = {
  ancho: 1.5,
  nariz: .4,
  cola: .4
};

function S(e) {
  return 1.08 + .14 * i(e)
}

function C(e, t) {
  let n = i(t);
  return 1.08 + (Math.max(1.08, e) - 1.08) * n
}

function w(e) {
  let t = Math.hypot(e.axisX, e.axisY) || 1,
    n = e.axisX / t,
    r = e.axisY / t,
    i = -r,
    a = n,
    o = Math.max(.3, Math.min(1, e.foreshorten)),
    s = -(C(e.tail, e.stretch) + x.cola),
    c = S(e.stretch) + x.nariz,
    l = x.ancho,
    u = (t, s) => [e.cx + n * t * e.radius * o + i * s * e.radius, e.cy + r * t * e.radius * o + a * s * e.radius];
  return {
    positions: new Float32Array([...u(s, -l), ...u(c, -l), ...u(c, l), ...u(s, l)]),
    uvs: new Float32Array([s, -l, c, -l, c, l, s, l])
  }
}
var T = `${m}
const vec3 RIM = vec3(0.95, 0.30, 0.80);
const vec3 HALO = vec3(1.00, 0.45, 0.10);
const float PI = 3.14159265;

${r}
${s}

${n}

// medio ancho del caparazón en s (radios): círculo en la nariz, cola que se afina hacia atrás
float profile(float s, float nose, float lt, float st) {
  if (s >= 0.0) return sqrt(max(0.0, 1.0 - (s / nose) * (s / nose)));
  float x = clamp(-s / lt, 0.0, 1.0);
  return pow(max(0.0, 1.0 - pow(x, mix(2.0, 1.25, st))), mix(0.5, 0.9, st));
}

void main() {
  float s = vUV.x;
  float r = vUV.y;
  float t = uTime;
  float st = clamp(uStretch, 0.0, 1.0);
  float nose = 1.08 + 0.14 * st;
  float lt = mix(1.08, max(1.08, uTail), st);
  float tailF = clamp(-s / lt, 0.0, 1.0);

  // el borde en lenguas que corren hacia atrás (más rápido cuanto más estirado), más roto en la cola
  float en = fbm(vec2(s * 2.2 + t * mix(3.0, 9.0, st), r * 1.4 + sign(r) * 4.0 + uSeed));
  float rho = profile(s, nose, lt, st) * (1.0 + (en - 0.5) * mix(0.3, 1.0, tailF)) + (en - 0.5) * 0.1;
  // el borde se mide en distancia (r − perfil), no en r / perfil: donde el perfil se hace cero
  // (pasada la nariz, punta de la cola) el cociente explota y el corte dibuja rayas
  float edge = rho - abs(r);
  float shell = cut(0.0, edge);
  float y = clamp(r / max(rho, 0.05), -1.0, 1.0);
  float ay = abs(y);
  // la cola se deshace en jirones
  shell *= cut(0.35, en + 1.0 - tailF * 1.1);

  // sección: ángulo sobre la cara de adelante y la de atrás; dos cintas en espiral que giran
  // alrededor del eje (las de adelante brillan y tapan; las de atrás se ven tenues a través)
  float th = asin(y);
  float twist = 4.5 * st;
  float spin = t * 16.0;
  float nb = fbm(vec2(s * 1.5 + t * 5.0, th * 1.3 + uSeed));
  float waveF = 0.5 + 0.5 * sin(th * 2.0 + s * twist - spin + (nb - 0.5) * 2.4);
  float waveB = 0.5 + 0.5 * sin((PI - th) * 2.0 + s * twist - spin + (nb - 0.5) * 2.4);
  float ribbonF = cut(0.72, waveF);
  float broadF = smoothstep(0.25, 0.85, waveF);
  float ribbonB = cut(0.72, waveB);

  // temperatura: la nariz y las cintas, calientes; la cola y el borde, más rojos
  float noseF = smoothstep(-0.3, nose, s);
  float core = exp(-((s - 0.35) * (s - 0.35) * 2.5 + r * r * 3.0));
  float heat = 0.42 + 0.3 * noseF + 0.34 * ribbonF + 0.1 * broadF + 0.22 * core - 0.5 * tailF + (nb - 0.5) * 0.4 - ay * 0.1;
  vec3 col = fireRamp(heat);

  // traslúcido al medio (se ve el cuerpo) y espeso en el borde; las cintas tapan más
  float fres = ay * ay;
  float a = shell * (0.1 + 0.4 * fres + 0.22 * broadF + 0.5 * ribbonF + 0.16 * ribbonB) * (1.0 - 0.4 * tailF);
  // filo violeta en el borde de la nariz
  float rim = shell * step(0.0, s) * smoothstep(0.65, 1.0, length(vec2(s / nose, r)));
  col = mix(col, RIM, rim * 0.45 * st);
  // halo suave afuera del caparazón (pura luz), también medido en distancia
  float body = max(profile(s, nose, lt, st), 0.0);
  // se apaga del todo antes del borde del quad (si no, el rectángulo se nota sobre la arena)
  float halo = (1.0 - shell) * exp(-max(-edge, 0.0) * 6.0) * (1.0 - smoothstep(0.15, 0.32, -edge)) * smoothstep(0.0, 0.3, body) * (1.0 - tailF) * 0.35;

  vec3 rgb = col * a + HALO * halo;
  finalColor = vec4(rgb, a * 0.7) * uAlpha * uColor;
}
`,
  E = class extends g {
    constructor(e = Math.random() * 50) {
      super(T, `fire-torpedo`, w, e)
    }
  };
export {
  g as a, y as c, w as i, b as l, x as n, m as o, C as r, v as s, E as t
};
