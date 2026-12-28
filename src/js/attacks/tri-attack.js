import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  $a as n,
  $r as r,
  Gr as i,
  Pi as a,
  Ta as o,
  Ua as s,
  Ui as c,
  Xi as l,
  Ya as u,
  ja as d,
  uo as f
} from "/js/rules/regions.js";
import {
  $ as ee,
  Gt as p,
  J as m,
  _ as h,
  a as g,
  f as _,
  gt as v,
  hn as y,
  ht as b,
  l as x,
  o as S,
  v as te,
  vt as ne,
  y as re,
  yt as ie
} from "/js/game/curves.js";
import {
  _ as ae,
  a as C,
  d as w,
  f as T,
  g as E,
  p as D,
  t as O,
  u as k
} from "/js/game/textures.js";
import {
  o as A,
  r as j
} from "/js/game/release.js";
import {
  a as M
} from "/js/game/stream.js";
import {
  c as N,
  l as P,
  o as F
} from "/js/game/indicator-shapes.js";
import {
  n as I
} from "/js/game/visual-random.js";
import {
  r as L
} from "/js/effects/flame-stream.js";
import {
  zoneScale
} from "/js/effects/range.js";
var R = {
  carga: a.corto,
  entreOrbes: .08,
  giroMax: 4,
  salida: 22,
  radioTriangulo: 18,
  radioOrbe: 11,
  giroCarga: .8,
  giroVuelo: 2.2,
  empuje: 24,
  probEstado: .2
};

function z(e, t, zone) {
  if (!(t > 0)) return 0;
  let n = Math.min(1, Math.max(0, e / t));
  return R.radioTriangulo * zone * (1 - n)
}

function B(e, t, n, zone) {
  return z(e, t, zone) + R.radioOrbe * zone + n
}

function V(e, t, n, i, a, o, s, c, zone) {
  let l = Math.min(o, n + Math.max(0, i * a)),
    u = {
      x: e.x + t.x * n,
      z: e.z + t.z * n
    },
    d = {
      x: e.x + t.x * l,
      z: e.z + t.z * l
    },
    f = r(u, d, s, B(n, o, c, zone));
  return f ? {
    d: n + Math.hypot(f.at.x - u.x, f.at.z - u.z),
    centro: f.at,
    choque: f,
    agotado: !1
  } : {
    d: l,
    centro: d,
    choque: null,
    agotado: l >= o
  }
}
var H = [`quemar`, `paralizar`, `congelar`];

function U(e, t, n) {
  return t < e ? H[Math.min(2, Math.max(0, Math.floor(n * 3)))] ?? null : null
}

function W(e, t, n, r, i, zone) {
  let a = {
      x: e.x + t.x * R.salida,
      z: e.z + t.z * R.salida
    },
    o = i.x - a.x,
    s = i.z - a.z,
    c = o * t.x + s * t.z,
    l = -o * t.z + s * t.x,
    u = Math.max(0, Math.min(n, c));
  return Math.hypot(c - u, l) <= B(u, n, r, zone)
}
var G = .6;

function K(e, t) {
  let n = Math.hypot(t.x, t.y),
    r = G * (n < 1e-6 ? 1 : Math.abs(t.y) / n),
    i = {
      x: t.x + e.x * r,
      y: t.y + e.y * r
    },
    a = Math.hypot(i.x, i.y) || 1;
  return {
    up: {
      x: 0,
      y: -1
    },
    side: {
      x: i.x / a,
      y: i.y / a
    }
  }
}

function q(e, t, n, r) {
  let i = i => {
    let a = n + i * Math.PI * 2 / 3,
      o = Math.sin(a),
      s = Math.cos(a);
    return {
      x: e.x + (r.up.x * o + r.side.x * s) * t,
      y: e.y + (r.up.y * o + r.side.y * s) * t
    }
  };
  return [i(0), i(1), i(2)]
}

function J(e, t) {
  let n = e.map(e => e.x),
    r = e.map(e => e.y),
    i = Math.min(...n) - t,
    a = Math.max(...n) + t,
    o = Math.min(...r) - t,
    s = Math.max(...r) + t;
  return {
    cx: (i + a) / 2,
    cy: (o + s) / 2,
    hw: (a - i) / 2,
    hh: (s - o) / 2
  }
}
var oe = 2.6,
  se = 5.6,
  ce = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uR;
uniform float uO0x;
uniform float uO0y;
uniform float uO1x;
uniform float uO1y;
uniform float uO2x;
uniform float uO2y;
uniform float uG0;
uniform float uG1;
uniform float uG2;
uniform float uLink;
uniform float uBurst;   // 0: nada; 0..1: estallido
uniform float uAlpha;
uniform vec4 uColor;

const vec3 WHITE = vec3(1.0);
const vec3 YELLOW = vec3(1.0, 0.88, 0.29);
const vec3 RIM = vec3(0.96, 0.55, 0.04);
const vec3 DEEP = vec3(0.10, 0.38, 0.78);
const vec3 MID = vec3(0.34, 0.74, 0.98);
const vec3 PALE = vec3(0.80, 0.96, 1.00);
const vec3 FIRE = vec3(1.00, 0.45, 0.08);

${k}
${L}

${C}

// distancia a un segmento y parámetro a lo largo
vec2 segment(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float h = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
  return vec2(length(p - a - ab * h), h);
}

// fuego: llamas que suben (en radios de orbe)
vec4 fireOrb(vec2 q, float t, float g) {
  float r = length(q);
  float n = fbm(vec2(q.x * 2.2, q.y * 1.6 + t * 4.0) + uSeed);
  // se estira hacia arriba (y negativo en pantalla) y el borde lame con el ruido
  vec2 qf = vec2(q.x * (1.0 + 0.25 * max(0.0, -q.y)), q.y * (q.y < 0.0 ? 0.62 : 1.0));
  float fr = length(qf) + (0.5 - n) * 0.7;
  float body = 1.0 - smoothstep(0.55, 1.05, fr);
  float heat = 1.05 - fr * 0.75 + (n - 0.5) * 0.35;
  vec3 col = fireRamp(heat);
  float halo = exp(-max(fr - 0.7, 0.0) * 2.6) * (1.0 - smoothstep(1.6, 2.3, r)) * 0.4;
  float a = body * 0.95 * g;
  return vec4(col * a + FIRE * halo * g * (1.0 - a), a);
}

// rayo: núcleo blanco amarillo y arcos quebrados
vec4 elecOrb(vec2 q, float t, float g) {
  float r = length(q);
  float th = atan(q.y, q.x);
  float tick = floor(t * 24.0);
  float n = fbm(q * 2.5 + vec2(tick * 0.37, uSeed));
  float body = 1.0 - smoothstep(0.45, 0.95, r + (n - 0.5) * 0.25);
  // arcos: crestas de ruido muestreado sobre el círculo (sin costura), que cambian a saltos
  float ridge = 1.0 - abs(noise(vec2(cos(th), sin(th)) * 2.4 + vec2(r * 3.2, tick * 1.7 + uSeed)) * 2.0 - 1.0);
  float arcs = pow(ridge, 10.0) * smoothstep(1.9, 0.7, r) * smoothstep(0.3, 0.6, r);
  float core = exp(-r * r * 6.0);
  vec3 col = mix(RIM, YELLOW, smoothstep(0.95, 0.5, r));
  col = mix(col, WHITE, max(core, arcs * 0.6));
  float flick = 0.85 + 0.15 * step(0.5, fract(t * 31.0));
  float halo = exp(-max(r - 0.6, 0.0) * 2.8) * (1.0 - smoothstep(1.6, 2.3, r)) * 0.38;
  float a = clamp(body * 0.95 + arcs * 0.9, 0.0, 1.0) * g * flick;
  return vec4(col * a + YELLOW * halo * g * (1.0 - a), a);
}

// hielo: cristal facetado (celdas) con destellos
vec4 iceOrb(vec2 q, float t, float g) {
  float r = length(q);
  float c = cos(t * 0.8), s = sin(t * 0.8);
  vec2 qr = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
  // silueta de cristal: hexágono blando
  vec2 aq = abs(qr);
  float hex = max(aq.x * 0.866 + aq.y * 0.5, aq.y);
  float n = fbm(qr * 3.0 + uSeed);
  float body = 1.0 - smoothstep(0.62, 0.92, hex + (n - 0.5) * 0.12);
  // facetas: celdas de un voronoi barato, cada una con su luz
  vec2 cp = qr * 2.6 + uSeed;
  vec2 ci = floor(cp);
  float d1 = 9.0, d2 = 9.0;
  vec2 best = vec2(0.0);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = vec2(float(i), float(j));
    vec2 pt = o + hash2(ci + o);
    float d = length(cp - ci - pt);
    if (d < d1) { d2 = d1; d1 = d; best = ci + o; } else if (d < d2) { d2 = d; }
  }
  float face = hash(best);
  float seam = 1.0 - smoothstep(0.0, 0.12, d2 - d1);
  vec3 col = mix(DEEP, MID, face);
  col = mix(col, PALE, smoothstep(0.55, 1.0, face) * 0.8 + seam * 0.5);
  float spark = pow(max(0.0, 1.0 - length(qr - vec2(-0.3, -0.35)) * 3.0), 3.0) * (0.6 + 0.4 * sin(t * 9.0));
  col = mix(col, WHITE, spark);
  float halo = exp(-max(r - 0.6, 0.0) * 2.4) * (1.0 - smoothstep(1.6, 2.3, r)) * 0.4;
  float a = body * 0.92 * g;
  return vec4(col * a + MID * halo * g * (1.0 - a), a);
}

void main() {
  vec2 p = vUV;
  float t = uTime;
  float R = max(uR, 1.0);
  vec2 o0 = vec2(uO0x, uO0y);
  vec2 o1 = vec2(uO1x, uO1y);
  vec2 o2 = vec2(uO2x, uO2y);
  vec3 rgb = vec3(0.0);
  float a = 0.0;

  // hilos entre los orbes, de un color al otro, que ondulan; velo blanco adentro del triángulo
  if (uLink > 0.0) {
    vec3 cols[3] = vec3[3](vec3(1.0, 0.55, 0.15), YELLOW, MID);
    vec2 os[3] = vec2[3](o0, o1, o2);
    for (int k = 0; k < 3; k++) {
      vec2 A = os[k];
      vec2 B = os[(k + 1) % 3];
      vec2 sh = segment(p, A, B);
      float wob = (noise(vec2(sh.y * 6.0 - t * 9.0, float(k) * 4.0 + uSeed)) - 0.5) * R * 0.35;
      float w = R * (0.2 + 0.12 * noise(vec2(sh.y * 3.0 + t * 5.0, float(k))));
      float ridge = exp(-pow((sh.x - abs(wob)) / w, 2.0)) * smoothstep(0.0, 0.15, sh.y) * smoothstep(1.0, 0.85, sh.y);
      vec3 c = mix(cols[k], cols[(k + 1) % 3], sh.y);
      c = mix(c, WHITE, 0.5 * ridge);
      float glow = exp(-pow(sh.x / (w * 3.0), 2.0)) * 0.3;
      float la = (ridge + glow) * 0.9 * uLink;
      rgb += c * la;
      a += la * 0.8;
    }
    // adentro del triángulo (coordenadas baricéntricas)
    vec2 v0 = o1 - o0, v1 = o2 - o0, v2 = p - o0;
    float den = v0.x * v1.y - v1.x * v0.y;
    if (abs(den) > 1.0) {
      float b1 = (v2.x * v1.y - v1.x * v2.y) / den;
      float b2 = (v0.x * v2.y - v2.x * v0.y) / den;
      float b0 = 1.0 - b1 - b2;
      float inside = smoothstep(0.0, 0.18, min(b0, min(b1, b2)));
      float veil = inside * (0.22 + 0.14 * fbm(p / R * 1.5 + vec2(t * 2.0, uSeed))) * uLink;
      rgb += WHITE * veil * 0.7;
      a += veil * 0.4;
    }
  }

  vec4 f = fireOrb((p - o0) / R, t, uG0);
  vec4 e = elecOrb((p - o1) / R, t, uG1);
  vec4 i = iceOrb((p - o2) / R, t, uG2);
  // cada orbe tapa lo de atrás (los hilos); entre orbes se suman (no se pisan)
  rgb = rgb * (1.0 - max(f.a, max(e.a, i.a))) + f.rgb + e.rgb + i.rgb;
  a = max(a, max(f.a, max(e.a, i.a)));

  // estallido: corona de tres colores (cada tercio, el de su orbe) y fogonazo blanco
  if (uBurst > 0.0) {
    vec2 c = (o0 + o1 + o2) / 3.0;
    vec2 d = (p - c) / (R * 4.4);
    float rho = length(d);
    float th = atan(d.y, d.x);
    float b = uBurst;
    float rad = 0.15 + 0.8 * (1.0 - (1.0 - b) * (1.0 - b));
    float n = fbm(vec2(cos(th), sin(th)) * 2.0 + vec2(rho * 3.0 - t * 3.0, uSeed));
    float band = exp(-pow((rho - rad + (n - 0.5) * 0.14) / (0.14 + 0.14 * b), 2.0)) * (1.0 - smoothstep(0.92, 1.05, rho));
    // humo de color que llena la corona por dentro
    band = max(band, (1.0 - smoothstep(0.0, rad, rho)) * 0.3 * smoothstep(0.3, 0.7, n));
    // tercio del color de cada orbe, según el ángulo hacia cada uno
    vec2 d0 = normalize(o0 - c + 1e-3), d1 = normalize(o1 - c + 1e-3), d2 = normalize(o2 - c + 1e-3);
    vec2 u = rho > 1e-4 ? d / rho : vec2(1.0, 0.0);
    vec3 w = vec3(dot(u, d0), dot(u, d1), dot(u, d2));
    w = exp((w - max(w.x, max(w.y, w.z))) * 9.0);
    vec3 tri = (vec3(1.0, 0.5, 0.12) * w.x + YELLOW * w.y + MID * w.z) / (w.x + w.y + w.z);
    float flash = exp(-rho * rho * 40.0) * (1.0 - b) * 0.85;
    float k = (1.0 - b * b) * smoothstep(0.25, 0.6, n + 0.2);
    float ba = clamp(band * k + flash, 0.0, 1.0);
    vec3 bc = mix(tri, WHITE, clamp(flash, 0.0, 1.0));
    rgb = rgb * (1.0 - ba) + bc * ba;
    a = max(a, ba);
  }
  finalColor = vec4(rgb, clamp(a, 0.0, 1.0) * 0.9) * uAlpha * uColor;
}
`,
  le = class {
    mesh;
    geometry;
    shader;
    positions = new Float32Array(8);
    uvs = new Float32Array(8);
    u;
    constructor(n = Math.random() * 50) {
      this.geometry = new ae({
        positions: this.positions,
        uvs: this.uvs,
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      });
      let r = e => ({
        value: e,
        type: `f32`
      });
      this.shader = e.from({
        gl: {
          vertex: w,
          fragment: ce,
          name: `tri-attack-orbs`
        },
        resources: {
          triUniforms: {
            uTime: r(0),
            uSeed: r(n),
            uR: r(1),
            uO0x: r(0),
            uO0y: r(0),
            uO1x: r(0),
            uO1y: r(0),
            uO2x: r(0),
            uO2y: r(0),
            uG0: r(0),
            uG1: r(0),
            uG2: r(0),
            uLink: r(0),
            uBurst: r(0),
            uAlpha: r(1)
          }
        }
      }), this.u = this.shader.resources.triUniforms.uniforms, this.mesh = new E({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > 0 && e.radius > .5 && (e.grow.some(e => e > 0) || e.burst > 0);
      if (this.mesh.visible = t, !t) return;
      let {
        cx: n,
        cy: r,
        hw: i,
        hh: a
      } = J(e.orbes, e.radius * (e.burst > 0 ? se : oe));
      this.positions.set([n - i, r - a, n + i, r - a, n + i, r + a, n - i, r + a]), this.uvs.set([-i, -a, i, -a, i, a, -i, a]), this.geometry.positions = this.positions, this.geometry.uvs = this.uvs;
      let o = this.u;
      o.uTime = e.time, o.uR = e.radius, o.uO0x = e.orbes[0].x - n, o.uO0y = e.orbes[0].y - r, o.uO1x = e.orbes[1].x - n, o.uO1y = e.orbes[1].y - r, o.uO2x = e.orbes[2].x - n, o.uO2y = e.orbes[2].y - r, o.uG0 = e.grow[0], o.uG1 = e.grow[1], o.uG2 = e.grow[2], o.uLink = e.link, o.uBurst = e.burst, o.uAlpha = e.alpha
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  Y = {
    fire: [16765503, 16754219, 16742938],
    elec: [16775088, 16769354, 16762394],
    ice: [15400191, 10479871, 6080767],
    flash: 16776168
  },
  X = {
    heightOfBody: 1.05,
    orbScale: 1.35,
    collapse: .06,
    burst: .5,
    fizzle: .22
  },
  Z = {
    fire: 40,
    elec: 30,
    ice: 26
  },
  ue = class {
    ctx;
    regla;
    caster;
    orbs = new le;
    acc = {
      fire: 0,
      elec: 0,
      ice: 0
    };
    soltarOyente;
    spin = 0;
    time = 0;
    altura = 20;
    ahogado = !1;
    cierre = null;
    tCierre = 0;
    finAt = {
      x: 0,
      z: 0
    };
    lastOrbs = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, e.fx.world.addChild(this.orbs.mesh), this.soltarOyente = ne(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `ahogo` ? (this.ahogado = !0, this.orbs.hide()) : e.nombre === `golpe` ? (this.abrirCierre(`burst`, e.en), this.ctx.fx.shake(6, .2), this.ctx.fx.flash(Y.flash, .16, .12), this.emitBurst(!0)) : e.nombre === `disipa` && (this.abrirCierre(`fizzle`, e.en), this.emitBurst(!1)))
      })
    }
    update(e) {
      return this.time += e, this.ahogado ? !0 : this.cierre === null ? (this.regla.fase === `charge` ? this.updateCharge(e) : this.regla.fase === `flight` && this.updateFlight(e), !1) : (this.tCierre += e, this.cierre === `burst` ? this.updateBurst() : this.updateFizzle())
    }
    destroy() {
      this.soltarOyente(), this.orbs.destroy()
    }
    abrirCierre(e, t) {
      this.cierre = e, this.tCierre = 0, t && (this.finAt = t)
    }
    updateCharge(e) {
      let t = x(this.regla.t, 0, R.carga);
      this.spin += e * Math.PI * 2 * R.giroCarga * (.4 + 1.2 * t), this.altura = this.bodyAltura();
      let n = [0, 1, 2].map(e => g(x(this.regla.t, e * R.entreOrbes, e * R.entreOrbes + .16), 2)),
        r = x(this.regla.t, .2, R.carga);
      this.drawOrbs(0, n, r, 0, 1)
    }
    updateFlight(e) {
      this.spin += e * Math.PI * 2 * R.giroVuelo, this.drawOrbs(this.regla.d, [1, 1, 1], 1, 0, 1), this.emitTrails(e)
    }
    updateBurst() {
      let e = x(this.tCierre, 0, X.collapse),
        t = x(this.tCierre, X.collapse, X.collapse + X.burst),
        n = 1 - S(t);
      return this.drawOrbs(this.regla.d, [n, n, n], 1 - e, t > 0 ? t : .001, 1, 1 - .7 * S(e)), t >= 1 && (this.orbs.hide(), !0)
    }
    updateFizzle() {
      let e = x(this.tCierre, 0, X.fizzle);
      return this.drawOrbs(this.regla.d, [1 - e, 1 - e, 1 - e], 1 - e, 0, 1 - e), e >= 1 && (this.orbs.hide(), !0)
    }
    salidaDesde() {
      return this.regla.salida
    }
    bodyAltura() {
      let e = d(this.caster.x, this.caster.z, this.ctx.fx.camX).scale;
      return Math.max(10, (this.caster.feetScreenPoint.y - this.caster.spriteScreenCenter.y) / e * X.heightOfBody)
    }
    centerScreen(e) {
      let t = this.salidaDesde(),
        n = this.regla.dir,
        r = this.cierre === null ? {
          x: t.x + n.x * e,
          z: t.z + n.z * e
        } : this.finAt,
        i = d(r.x, r.z, this.ctx.fx.camX);
      return {
        x: i.sx,
        y: i.sy - this.altura * i.scale,
        scale: i.scale
      }
    }
    bases(e) {
      let t = this.ctx.fx.camX,
        n = this.regla.dir,
        r = d(e.x, e.z, t),
        i = d(e.x + n.x * 10, e.z + n.z * 10, t),
        a = d(e.x - n.z * 10, e.z + n.x * 10, t),
        o = Math.hypot(i.sx - r.sx, i.sy - r.sy) || 1;
      return K({
        x: (i.sx - r.sx) / o,
        y: (i.sy - r.sy) / o
      }, {
        x: (a.sx - r.sx) / (10 * r.scale),
        y: (a.sy - r.sy) / (10 * r.scale)
      })
    }
    drawOrbs(e, t, n, r, i, a = 1) {
      let o = this.centerScreen(e),
        s = z(e, this.regla.alcance, this.regla.zone) * o.scale * a,
        c = this.salidaDesde(),
        l = this.regla.dir,
        u = {
          x: c.x + l.x * e,
          z: c.z + l.z * e
        },
        d = q(o, s, this.spin, this.bases(u));
      this.lastOrbs = d, this.orbs.draw({
        orbes: d,
        radius: R.radioOrbe * this.regla.zone * o.scale * X.orbScale,
        grow: t,
        link: n,
        burst: r,
        time: this.time,
        alpha: i
      })
    }
    emitTrails(e) {
      let t = this.lastOrbs;
      if (!t) return;
      let n = O(),
        r = this.centerScreen(this.regla.d).scale,
        zone = this.regla.zone,
        [i, a, o] = t;
      for (this.acc.fire += e * Z.fire; this.acc.fire >= 1;) --this.acc.fire, this.ctx.fx.particles.spawn({
        texture: n.disc,
        x: i.x + (Math.random() - .5) * 8 * r * zone,
        y: i.y + (Math.random() - .5) * 8 * r * zone,
        vx: (Math.random() - .5) * 30 * r,
        vy: -(40 + Math.random() * 60) * r,
        gravity: -40 * r,
        drag: 1.2,
        life: .3 + Math.random() * .25,
        scaleFrom: .05 * r,
        scaleTo: .012 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: I(Y.fire),
        blend: `add`,
        depthScale: r
      });
      for (this.acc.elec += e * Z.elec; this.acc.elec >= 1;) {
        --this.acc.elec;
        let e = Math.random() * Math.PI * 2,
          t = (120 + Math.random() * 160) * r;
        this.ctx.fx.particles.spawn({
          texture: n.streak,
          x: a.x,
          y: a.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 7,
          life: .08 + Math.random() * .08,
          scaleFrom: .22 * r,
          scaleTo: .06 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: I(Y.elec),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.5,
          depthScale: r
        })
      }
      for (this.acc.ice += e * Z.ice; this.acc.ice >= 1;) --this.acc.ice, this.ctx.fx.particles.spawn({
        texture: n.spark,
        x: o.x + (Math.random() - .5) * 10 * r * zone,
        y: o.y + (Math.random() - .5) * 10 * r * zone,
        vx: (Math.random() - .5) * 20 * r,
        vy: (10 + Math.random() * 30) * r,
        gravity: 50 * r,
        drag: 1,
        life: .35 + Math.random() * .3,
        scaleFrom: .12 * r,
        scaleTo: .03 * r,
        alphaFrom: 1,
        alphaTo: 0,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 6,
        tint: I(Y.ice),
        blend: `add`,
        depthScale: r
      })
    }
    emitBurst(e) {
      let t = O(),
        n = this.centerScreen(this.regla.d),
        r = n.scale,
        i = e ? 1 : .3,
        a = [{
          tint: Y.fire,
          a0: -Math.PI / 2,
          tex: t.disc,
          grav: -60
        }, {
          tint: Y.elec,
          a0: Math.PI / 6,
          tex: t.streak,
          grav: 0
        }, {
          tint: Y.ice,
          a0: 5 * Math.PI / 6,
          tex: t.spark,
          grav: 160
        }];
      for (let e of a) this.ctx.fx.particles.burst(Math.round(18 * i), () => {
        let i = e.a0 + (Math.random() - .5) * 2.4,
          a = (140 + Math.random() * 260) * r;
        return {
          texture: e.tex,
          x: n.x,
          y: n.y,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a,
          gravity: e.grav * r,
          drag: 3,
          life: .3 + Math.random() * .3,
          scaleFrom: (e.tex === t.disc ? .06 : e.tex === t.spark ? .18 : .4) * r,
          scaleTo: .02 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: I(e.tint),
          blend: `add`,
          faceVelocity: e.tex === t.streak,
          stretch: e.tex === t.streak ? 2.2 : 1,
          rotation: Math.random() * 6.28,
          rotationSpeed: e.tex === t.spark ? 8 : 0,
          depthScale: r
        }
      });
      e && this.ctx.fx.particles.spawn({
        texture: t.glow,
        x: n.x,
        y: n.y,
        life: .25,
        scaleFrom: .4 * r * this.regla.zone,
        scaleTo: 1.1 * r * this.regla.zone,
        alphaFrom: .6,
        alphaTo: 0,
        tint: Y.flash,
        blend: `add`,
        depthScale: r
      })
    }
  },
  Q = class {
    caster;
    move;
    alcance;
    velocidad;
    id = b();
    info;
    fase = `charge`;
    t = 0;
    dir;
    salida;
    d = 0;
    fin = null;
    blanco = null;
    ctx;
    hitsAtStart;
    lastAim;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.zone = zoneScale(t), this.alcance = T(n) || 230, this.velocidad = n.velocidad ?? 760, this.dir = D(t.pos, r, l(t.direction)), this.lastAim = r, this.salida = this.salidaDesde(t.pos), this.hitsAtStart = t.hitsTaken, this.info = {
        owner: t,
        move: n,
        pos: this.salida,
        vel: {
          x: 0,
          z: 0
        },
        radio: (R.radioTriangulo + R.radioOrbe) * this.zone
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playHold(`Shoot`, .3) || t.playHold(`Attack`, .3)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `charge`:
          return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.fase = `done`, this.release(), this.emitirFase(`ahogo`), !0) : (this.updateCharge(e), !1);
        case `flight`:
          return this.updateFlight(e), !1;
        case `burst`:
        case `fizzle`:
        case `done`:
          return !0
      }
    }
    destroy() {
      this.release(), A(this.ctx).delete(this.info)
    }
    updateCharge(e) {
      let t = x(this.t, 0, R.carga);
      this.steer(e), this.salida = this.salidaDesde(this.caster.pos), t >= 1 && this.startFlight()
    }
    startFlight() {
      this.fase = `flight`, this.t = 0, this.d = 0, this.caster.releaseHold(), this.release(), A(this.ctx).add(this.info), this.emitirFase(`travel`)
    }
    updateFlight(e) {
      let t = ee(this.ctx, this.caster).filter(e => c(`proyectil`, e.estado) > 0 && !e.isInvulnerable).map(m),
        r = V(this.salida, this.dir, this.d, this.velocidad, e, this.alcance, t, f.bodyRadius, this.zone);
      this.d = r.d;
      let i = s(n(this.ctx), r.centro),
        a = u(n(this.ctx), this.info.pos, r.centro),
        o = i.x !== r.centro.x || i.z !== r.centro.z || a.choco;
      this.info.pos = a.pos, this.info.vel = {
        x: this.dir.x * this.velocidad,
        z: this.dir.z * this.velocidad
      }, r.choque ? this.strike(r.choque.id, r.centro) : (r.agotado || o) && (a.choco && y(`proyectilesEnMuro`), this.fizzle(a.pos))
    }
    strike(e, t) {
      this.fase = `burst`, this.t = 0, this.fin = t, this.blanco = e, A(this.ctx).delete(this.info);
      let n = te(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `proyectil`,
        knockback: R.empuje
      }, t);
      n && n.dano > 0 && this.estadoDelGolpe(e), this.emitirFase(`golpe`, {
        a: e,
        en: t,
        dano: n?.dano ?? 0
      })
    }
    estadoDelGolpe(e) {
      let t = o(R.probEstado, p(this.ctx).siguiente) ? U(1, 0, p(this.ctx).siguiente()) : null;
      t === `quemar` ? _(this.ctx, e) : t === `paralizar` ? re(this.ctx, e) : t === `congelar` && h(this.ctx, e)
    }
    fizzle(e) {
      this.fase = `fizzle`, this.t = 0, this.fin = e, A(this.ctx).delete(this.info), this.emitirFase(`disipa`, {
        en: e
      })
    }
    steer(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = M(this.dir, D(this.caster.pos, t, this.dir), R.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    salidaDesde(e) {
      return {
        x: e.x + this.dir.x * R.salida,
        z: e.z + this.dir.z * R.salida
      }
    }
    emitirFase(e, t = {}) {
      ie(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        ...t
      })
    }
    release() {
      this.released || (this.released = !0, j(this.caster))
    }
  };

function $(e, t, n, r, i) {
  let a = new Q(e, t, n, r);
  return i?.(a), v(e).add(a), !0
}
var de = {
  ...i,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= T(e) * .85,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new ue(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = T(n),
        a = {
          x: t.x + r.x * R.salida,
          z: t.z + r.z * R.salida
        },
        zone = zoneScale(t),
        o = F(R.radioOrbe * zone);
      e.lane(N(a, r, i, z(0, i, zone) + o, o, 1)), e.feetRing(t, r)
    },
    wouldHit: e => P(e, `proyectil`).some(t => W(e.caster.pos, e.toCursor, T(e.move), t.radioDeGolpe, t.pos, zoneScale(e.caster)))
  }
};
export {
  de as
  default
};
