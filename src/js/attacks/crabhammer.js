import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  $a as n,
  $r as r,
  Pi as i,
  Vi as a,
  Xi as o,
  br as s,
  ja as c,
  no as l,
  uo as u,
  zi as d
} from "/js/rules/regions.js";
import {
  D as ee,
  Gt as te,
  Lt as CR,
  Y as f,
  a as ne,
  gt as p,
  ht as re,
  l as m,
  ln as ie,
  o as h,
  t as g,
  v as ae,
  vt as oe,
  yt as se
} from "/js/game/curves.js";
import {
  _,
  d as v,
  g as y,
  o as b,
  p as ce,
  t as x,
  u as S
} from "/js/game/textures.js";
import {
  i as le,
  r as ue
} from "/js/game/release.js";
import {
  nt as C
} from "/js/game/index.js";
import {
  l as de,
  o as fe
} from "/js/game/indicator-shapes.js";
import {
  At as pe
} from "/js/rules/rules.js";
import {
  t as me
} from "/js/game/battle-events.js";
import {
  n as w,
  t as T
} from "/js/game/water-puddle.js";
import {
  c as E
} from "/js/effects/beam-shared.js";
import {
  a as D,
  c as O,
  i as k,
  l as A,
  n as j,
  o as M,
  r as N,
  s as P,
  t as F,
  u as I
} from "/js/effects/chop-mesh-shared.js";
import {
  a as L,
  i as R,
  n as z,
  r as B,
  t as he
} from "/js/effects/crabhammer-shapes.js";
import {
  t as V
} from "/js/effects/splash-crown.js";
var H = {
  carga: i.corto,
  giroMax: 5,
  golpe: .12,
  paso: 16,
  separacion: 28,
  empuje: 36,
  aturdimiento: .3,
  parada: .12,
  recuperaGolpe: .2,
  recuperaFallo: .4,
  critico: CR.alto,
  factorCritico: CR.factor
};

function U(e) {
  return H.paso + e
}

function W(e, t, n) {
  let r = U(n);
  return {
    x: e.x + t.x * r,
    z: e.z + t.z * r
  }
}

function ge(e, t, n, r) {
  let i = H.paso;
  for (let o of n) {
    let n = o.pos.x - e.x,
      s = o.pos.z - e.z,
      c = n * t.x + s * t.z,
      l = Math.abs(-n * t.z + s * t.x);
    c <= 0 || l > r + a(o) || (i = Math.min(i, Math.max(0, c - H.separacion)))
  }
  return i
}

function _e(e, t, n, r) {
  let i = n * ie(r);
  return {
    x: e.x + t.x * i,
    z: e.z + t.z * i
  }
}

function ve(e, t, n, i, a) {
  let o = i.filter(n => C(e, t, n.pos)),
    s = r(e, W(e, t, n), o, a);
  return s ? {
    id: s.id,
    at: s.at
  } : null
}

function ye(e, t, n, r, i) {
  if (!C(e, t, i)) return !1;
  let a = U(n),
    o = i.x - e.x,
    s = i.z - e.z,
    c = o * t.x + s * t.z,
    l = -o * t.z + s * t.x;
  return Math.hypot(c - Math.max(0, Math.min(a, c)), l) <= r
}

function be(e) {
  return e() < H.critico ? H.factorCritico : 1
}

function G(e, t) {
  let n = Math.min(1, Math.max(0, t));
  if (e === `carga`) {
    let e = Math.min(1, n / .6) - 1;
    return 1 + 2.7 * e * e * e + 1.7 * e * e
  }
  let r = Math.min(1, n / .55);
  return 1 - r * r
}
var K = .55,
  xe = [`Slam`, `Strike`, `Swing`, `Attack`],
  Se = class {
    caster;
    move;
    id = re();
    alcance;
    radio;
    dir;
    origin;
    fase = `charge`;
    t = 0;
    impacto = null;
    critico = !1;
    cortada = !1;
    ctx;
    hitsAtStart;
    anim;
    lastAim;
    step = 0;
    recoverFor = 0;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.alcance = n.alcance ?? 44, this.radio = n.radio ?? 26, this.dir = ce(t.pos, r, o(t.direction)), this.lastAim = r, this.origin = t.pos, this.hitsAtStart = t.hitsTaken, this.anim = xe.find(e => t.animNames.includes(e)) ?? `Attack`, t.lockControl(!0), t.faceTowardWorld(r), t.playHold(this.anim, .05)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `charge`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) return this.cortada = !0, this.release(), this.fase = `done`, !0;
          this.steer(e), m(this.t, 0, H.carga) >= 1 && this.startSlam();
          break;
        case `slam`:
          this.updateSlam();
          break;
        case `stuck`:
          this.t >= H.parada && this.enterRecover(H.recuperaGolpe);
          break;
        case `recover`:
          this.t >= this.recoverFor && (this.release(), this.fase = `done`)
      }
      return this.fase === `done`
    }
    destroy() {
      this.release()
    }
    startSlam() {
      this.fase = `slam`, this.t = 0, this.origin = this.caster.pos, this.step = ge(this.origin, this.dir, f(this.ctx, this.caster), this.radio + u.bodyRadius), this.caster.playHold(this.anim, K), this.emitirFase(`slam`)
    }
    updateSlam() {
      if (!this.caster.isAlive) {
        this.land(!1);
        return
      }
      let e = Math.min(1, this.t / H.golpe),
        t = _e(this.origin, this.dir, this.step, e),
        r = l(n(this.ctx), this.caster.pos, t, u.bodyRadius);
      this.caster.x = r.x, this.caster.z = r.z, e >= 1 && this.land(!0)
    }
    land(e) {
      let t = W(this.origin, this.dir, this.alcance),
        n = e ? ve(this.origin, this.dir, this.alcance, f(this.ctx, this.caster), this.radio + u.bodyRadius) : null;
      this.impacto = {
        at: t,
        hit: n !== null
      }, this.emitirFase(`cae`, {
        en: t,
        a: n?.id
      }), n ? (this.strike(n.id), this.fase = `stuck`, this.t = 0) : this.enterRecover(H.recuperaFallo)
    }
    strike(e) {
      let t = be(te(this.ctx).siguiente);
      this.critico = t > 1;
      let n = ae(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `melee`,
        knockback: H.empuje,
        stun: H.aturdimiento,
        factor: t
      }, this.caster.pos);
      this.emitirFase(`golpe`, {
        a: e,
        dano: n?.dano ?? 0
      })
    }
    enterRecover(e) {
      this.fase = `recover`, this.t = 0, this.recoverFor = e, le(this.caster)
    }
    steer(e) {
      let t = pe(this.ctx, this.caster, this.dir, this.lastAim, H.giroMax * e);
      this.dir = t.dir, this.lastAim = t.aim
    }
    release() {
      this.released || (this.released = !0, ue(this.caster))
    }
    emitirFase(e, t = {}) {
      se(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        ...t
      })
    }
  },
  q = 1.35,
  J = 10,
  Ce = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uWarn;  // 0..1: cuánto se cargó (ondas más rápidas y claras)
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 WATER = vec3(0.22, 0.60, 0.95);
const vec3 FOAM  = vec3(0.90, 0.97, 1.00);
const vec3 WET   = vec3(0.30, 0.19, 0.09);

${S}

void main() {
  vec2 p = vUV * ${q.toFixed(2)};
  float r = length(p);
  float n = noise(p * 5.0 + uSeed + uTime * 0.6);
  float rr = r + (n - 0.5) * 0.12;
  // arena mojada adentro del área
  float inside = 1.0 - smoothstep(0.92, 1.04, rr);
  // ondas que se cierran hacia el centro
  float speed = 1.2 + 2.6 * uWarn;
  float rings = pow(0.5 + 0.5 * sin((rr * 7.0 + uTime * speed * 6.2832 * 0.5) * 3.1416), 6.0) * inside * smoothstep(0.05, 0.4, rr);
  // franja de espuma en el borde del área
  float rim = exp(-pow((rr - 0.98) / 0.07, 2.0)) * (0.6 + 0.4 * noise(vec2(atan(p.y, p.x) * 6.0 + uSeed, uTime * 3.0)));
  vec3 col = mix(WATER, FOAM, rings * 0.7 + rim * 0.8);
  float a = inside * (0.12 + 0.18 * uWarn) + rings * (0.25 + 0.35 * uWarn) + rim * (0.35 + 0.45 * uWarn);
  // la arena oscura debajo del agua
  float wet = inside * 0.25;
  vec3 outCol = col * a + WET * wet * (1.0 - a);
  float outA = clamp(a + wet * (1.0 - a), 0.0, 1.0) * uAlpha;
  finalColor = vec4(outCol * uAlpha, outA) * uColor;
}
`,
  we = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n = Math.random() * 50) {
      let r = w({
        x: 0,
        z: 0
      }, 1, 0, J);
      this.geometry = new _({
        positions: r.positions,
        uvs: r.uvs,
        indices: r.indices
      }), this.shader = e.from({
        gl: {
          vertex: v,
          fragment: Ce,
          name: `tide-mark`
        },
        resources: {
          tideUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uWarn: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uAlpha: {
              value: 1,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.tideUniforms.uniforms, this.mesh = new y({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      let t = e.alpha > .002 && e.radio > 0;
      this.mesh.visible = t, t && (this.geometry.positions = w(e.center, e.radio * q, e.camX, J).positions, this.u.uTime = e.time, this.u.uWarn = e.warn, this.u.uAlpha = e.alpha)
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  Y = {
    pad: 12
  },
  Te = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uR;      // del hombro a la punta de la pinza
uniform float uH;      // altura del hombro sobre el piso (el piso es v = -uH)
uniform float uL;      // largo de la pinza (muñeca a punta)
uniform float uW;      // medio ancho de la palma
uniform float uPhi;    // ángulo actual (desde adelante hacia arriba)
uniform float uFrom;   // ángulo donde arrancó el golpe (la pinza levantada)
uniform float uOpen;   // 0..1: cuánto se abre la pinza
uniform float uClaw;   // 0..1: cuánto se ve la pinza (se forma / se deshace)
uniform float uPress;  // 0..1: presión (el agua se bate más en la carga)
uniform float uTrail;  // 0..1: la estela del arco
uniform float uBurst;  // 0..1: reventón del impacto
uniform vec2 uTip;     // punto del golpe (local)
uniform vec4 uBounds;  // uMin, uMax, vMin, vMax del quad
uniform float uPad;
uniform float uSide;   // 1 si adelante va a la derecha de la pantalla, -1 si a la izquierda
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 DEEP  = vec3(0.05, 0.25, 0.52);
const vec3 WATER = vec3(0.20, 0.56, 0.90);
const vec3 CYAN  = vec3(0.50, 0.82, 1.00);
const vec3 FOAM  = vec3(0.90, 0.96, 1.00);
const vec3 SKY   = vec3(0.80, 0.91, 1.00);
const vec3 LIGHT = vec3(-0.55, 0.45, 0.70);

${S}

${b}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// cápsula que se afina: radio ra en a, rb en b (aproximada; alcanza para un campo que se disuelve)
float sdTaper(vec2 p, vec2 a, vec2 b, float ra, float rb) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - mix(ra, rb, h);
}

vec2 rot(vec2 p, vec2 c, float a) {
  vec2 d = p - c;
  float s = sin(a);
  float k = cos(a);
  return c + vec2(d.x * k - d.y * s, d.x * s + d.y * k);
}

// dedo curvo hacia adentro (tres tramos que se afinan) desde la bisagra h hasta la punta tip;
// bend > 0 lo curva hacia +y local del dedo. Devuelve la distancia y, en .y, cuánto está del lado de adentro
vec2 finger(vec2 p, vec2 h, vec2 tip, float r0, float bend) {
  vec2 ax = tip - h;
  vec2 nrm = normalize(vec2(-ax.y, ax.x));
  vec2 m1 = h + ax * 0.36 + nrm * bend * 0.75;
  vec2 m2 = h + ax * 0.72 + nrm * bend * 0.85;
  float d = sdTaper(p, h, m1, r0, r0 * 0.78);
  d = smin(d, sdTaper(p, m1, m2, r0 * 0.78, r0 * 0.5), r0 * 0.25);
  d = smin(d, sdTaper(p, m2, tip, r0 * 0.5, r0 * 0.08), r0 * 0.2);
  return vec2(d, dot(p - h, nrm));
}

// la pinza en su marco: x a lo largo del brazo desde la muñeca (0..uL), y de costado (>0 atrás)
// devuelve distancia, cuánto está en el filo de adentro de los dedos (dientes) y en la palma
vec3 claw(vec2 p) {
  float L = uL;
  float W = uW;
  // palma: un óvalo hinchado, más ancho atrás (el dedo fijo nace de ahí)
  vec2 pc = p - vec2(L * 0.3, W * 0.06);
  float palm = length(vec2(pc.x / (L * 0.34), pc.y / (W * 1.08))) - 1.0;
  palm *= min(L * 0.34, W * 1.08);
  // abertura: los dedos giran alrededor de sus bisagras, el móvil (adelante) mucho, el fijo poco
  float open = uOpen * 0.82;
  vec2 hingeF = vec2(L * 0.48, W * 0.46);
  vec2 hingeM = vec2(L * 0.5, -W * 0.52);
  vec2 tipC = vec2(L, -W * 0.08);
  // cerrados se tocan en la punta, que cae justo en el punto del golpe (x = uL)
  vec2 pf = rot(p, hingeF, -open * 0.38);
  vec2 pm = rot(p, hingeM, open);
  vec2 fF = finger(pf, hingeF, tipC + vec2(0.0, W * 0.05), W * 0.78, W * 0.38);
  vec2 fM = finger(pm, hingeM, tipC - vec2(0.0, W * 0.02), W * 0.66, -W * 0.34);
  float d = smin(palm, fF.x, W * 0.3);
  d = smin(d, fM.x, W * 0.3);
  // dientes: festón en el filo de adentro de cada dedo
  float teethF = smoothstep(W * 0.05, -W * 0.35, fF.y) * (1.0 - smoothstep(-W * 0.1, W * 0.25, fF.x));
  float teethM = smoothstep(-W * 0.05, W * 0.35, fM.y) * (1.0 - smoothstep(-W * 0.1, W * 0.25, fM.x));
  float along = p.x / L;
  float bumps = 0.5 + 0.5 * cos(along * 46.0);
  d += W * 0.1 * bumps * max(teethF, teethM) * smoothstep(0.55, 0.7, along);
  float palmK = 1.0 - smoothstep(-W * 0.2, W * 0.2, palm - min(fF.x, fM.x));
  return vec3(d, max(teethF, teethM), palmK);
}

void main() {
  vec2 q = vUV;
  float t = uTime;
  float r = length(q);
  float th = atan(q.y, q.x);

  // ---- marco de la pinza: hx a lo largo del brazo (desde el hombro), hy de costado (>0 atrás) ----
  vec2 er = vec2(cos(uPhi), sin(uPhi));
  vec2 et = vec2(-er.y, er.x);
  float hx = dot(q, er);
  float hy = dot(q, et);
  float wrist = uR - uL;
  vec2 cp = vec2(hx - wrist, hy);
  vec3 c = claw(cp);
  float d = c.x;

  // relieve del agua que corre hacia la punta (cuatro capas, como la columna de Cascada)
  float flow = t * (2.6 + uPress * 1.4);
  float H = noise(vec2(cp.x * 0.05 - flow, cp.y * 0.32 + uSeed)) * 0.45
          + noise(vec2(cp.x * 0.1 - flow * 1.5 + 3.1, cp.y * 0.6)) * 0.3
          + noise(vec2(cp.x * 0.2 - flow * 2.2 + 7.7, cp.y * 1.1 + 1.3)) * 0.17
          + noise(vec2(cp.x * 0.4 - flow * 3.0 + 1.9, cp.y * 2.0)) * 0.08;
  // el borde se disuelve con ruido medido en distancia (espuma y gotas, nunca un contorno)
  float edgeN = fbm(vec2(cp.x * 0.22 - t * 3.5, cp.y * 0.22 + uSeed));
  float dn = -d / (uW * 0.22) + (edgeN - 0.5) * 0.55;
  // lenguas de rocío que se despegan del lado de atrás (el movimiento las tira para atrás)
  float back = smoothstep(-uW * 0.3, uW * 1.6, hy) * smoothstep(-uW, uL * 0.3, cp.x);
  float tongue = fbm(vec2(cp.x * 0.2 - t * 4.0 + uSeed, cp.y * 0.12 - t * 7.0));
  dn = max(dn, (tongue - 0.6) * 2.0 * back * (0.25 + uTrail) - max(0.0, d) / (uW * 0.9));
  float clawM = smoothstep(0.0, 0.7, dn) * uClaw;

  // volumen: abombado según la distancia al borde, con la normal del relieve encima
  float bulge = sqrt(clamp(-d / (uW * 0.7), 0.0, 1.0));
  float e = 0.5;
  float dx = claw(cp + vec2(e, 0.0)).x - d;
  float dy = claw(cp + vec2(0.0, e)).x - d;
  vec2 g = vec2(dx, dy) / e;
  // la normal en pantalla: el marco de la pinza gira con el golpe (gradiente local -> plano del ataque)
  vec2 gs = er * g.x + et * g.y;
  vec3 n = normalize(vec3((gs.x * (1.0 - bulge) * 1.4 - (H - 0.5) * 0.5) * uSide, gs.y * (1.0 - bulge) * 1.4 + (H - 0.5) * 0.35, 0.35 + bulge));
  vec3 Ld = normalize(LIGHT);
  float diff = max(0.0, dot(n, Ld));
  float spec = pow(max(0.0, dot(n, normalize(Ld + vec3(0.0, 0.0, 1.0)))), 60.0);
  float fres = pow(1.0 - max(0.0, n.z), 3.0);
  // agua aireada: crestas blancas; más espuma con la presión y en los dientes (el agua se rompe en el filo)
  float aer = smoothstep(0.6 - uPress * 0.05, 0.72, H) * 0.7 + c.y * 0.55 * smoothstep(0.4, 0.7, edgeN);
  vec3 col = mix(DEEP, WATER, 0.05 + 0.95 * diff);
  col = mix(col, CYAN, smoothstep(0.55, 1.0, bulge) * 0.25 * c.z);
  col = mix(col, FOAM * (0.62 + 0.38 * diff), clamp(aer, 0.0, 1.0) * 0.85);
  col *= 0.7 + 0.3 * bulge;
  col += SKY * fres * 0.6;
  col += vec3(spec * 1.4);
  // espuma en el borde que se deshace
  float rim = smoothstep(0.55, 0.0, dn) * clawM;
  col = mix(col, FOAM, rim * 0.6);

  // ---- el brazo: un chorro más fino del hombro a la muñeca ----
  float dArm = sdTaper(vec2(hx, hy), vec2(uW * 0.3, 0.0), vec2(wrist + uW * 0.4, uW * 0.1), uW * 0.38, uW * 0.62);
  float an = fbm(vec2(hx * 0.2 - t * 4.5, hy * 0.3 + uSeed + 9.0));
  float armD = -dArm / (uW * 0.4) + (an - 0.5) * 1.2;
  float armM = smoothstep(0.0, 0.9, armD) * 0.9 * uClaw * (1.0 - clawM);
  vec3 armC = mix(WATER, FOAM, smoothstep(0.55, 0.75, an)) * (0.8 + 0.2 * smoothstep(0.0, 1.5, armD));

  // ---- la estela: lámina de agua pulverizada en el arco entre la pinza y donde arrancó ----
  float span = max(uFrom - uPhi, 1e-3);
  float sa = (th - uPhi) / span;
  float band = (r - (uR - uL * 0.4)) / (uL * 0.62);
  float inArc = smoothstep(-0.03, 0.05, sa) * (1.0 - smoothstep(0.65, 1.0, sa));
  float fade = pow(clamp(1.0 - sa, 0.0, 1.0), 1.4);
  float streak = fbm(vec2(r * 0.28 + uSeed, (th - uPhi) * 3.2 - t * 2.5));
  float arcD = 1.0 - band * band * 1.25 + (streak - 0.5) * 1.6;
  float trailM = smoothstep(0.0, 0.8, arcD) * inArc * fade * uTrail * (1.0 - clawM);
  vec3 trailC = mix(CYAN, FOAM, smoothstep(0.45, 0.75, streak) * 0.8 + fade * 0.2);

  // ---- el reventón: flor de espuma en la punta y un abanico de agua a ras del piso ----
  vec2 tp = q - uTip;
  float fr = length(tp) / uR;
  float bn = fbm(vec2(atan(tp.y, tp.x) * 2.5 + uSeed, fr * 6.0 - t * 4.0));
  float blob = exp(-fr * fr * 7.0) * (0.75 + 0.5 * bn);
  float ground = exp(-pow((q.y + uH) / (uR * 0.08 + 0.6), 2.0)) * exp(-pow(tp.x / (uR * 0.95), 2.0)) * (0.7 + 0.6 * bn);
  float burst = uBurst * (blob * 0.8 + ground * 0.7);
  vec3 burstC = mix(WATER, FOAM, clamp(blob * 1.2 + (bn - 0.5) * 0.8, 0.0, 1.0));

  // resplandor húmedo alrededor (bruma), llega a 0 lejos de la pinza
  float halo = (1.0 - clawM) * exp(-max(0.0, d) / (uW * 0.8)) * (0.18 + 0.25 * uPress) * uClaw;

  // todo se apaga antes del borde del quad (nunca se ve el rectángulo)
  float edge = min(min(q.x - uBounds.x, uBounds.y - q.x), min(q.y - uBounds.z, uBounds.w - q.y));
  float frame = smoothstep(0.0, uPad, edge);

  vec3 rgb = col * clawM + armC * armM + trailC * trailM + burstC * burst + SKY * halo;
  float cover = clawM * clamp(0.82 + 0.12 * aer + 0.1 * fres, 0.0, 1.0) + armM * 0.7 + trailM * 0.45 + burst * 0.6 + halo * 0.5;
  float a = uAlpha * frame;
  finalColor = vec4(min(rgb, vec3(1.0)) * a, clamp(cover, 0.0, 1.0) * a) * uColor;
}
`,
  Ee = class extends F {
    constructor(e = Math.random() * 50) {
      super({
        fragment: Te,
        name: `water-claw`,
        uniforms: j(e, Y.pad, {
          uOpen: {
            value: 0,
            type: `f32`
          },
          uClaw: {
            value: 0,
            type: `f32`
          },
          uPress: {
            value: 0,
            type: `f32`
          },
          uTrail: {
            value: 0,
            type: `f32`
          },
          uBurst: {
            value: 0,
            type: `f32`
          },
          uSide: {
            value: 1,
            type: `f32`
          }
        })
      })
    }
    bounds(e, t) {
      let n = O(e, t, Y.pad);
      return {
        ...n,
        vMax: n.vMax + e.radio * .25
      }
    }
    draw(e) {
      let t = e.alpha > .002 && (e.claw > .002 || e.trail > .002 || e.burst > .002);
      if (this.mesh.visible = t, !t) return;
      this.writeFrame(e);
      let n = this.u;
      n.uOpen = e.open, n.uClaw = e.claw, n.uPress = e.press, n.uTrail = e.trail, n.uBurst = e.burst, n.uSide = e.axes.u.x < 0 ? -1 : 1
    }
  },
  X = {
    deep: 2060226,
    water: 4169704,
    sheet: 8374527,
    foam: 15399167,
    mist: 13231871,
    flash: 14677247,
    crit: 10478847
  },
  Z = {
    pose: K,
    clawLength: .82,
    clawWidth: .34,
    shoulder: 1.4,
    shoulderMin: 20,
    shoulderMax: 50,
    clawOut: .26,
    trailOut: .2,
    burstTime: .36,
    miss: .7
  },
  Q = {
    gather: 45,
    drip: 22,
    spray: 110
  },
  De = class {
    ctx;
    regla;
    caster;
    alcance;
    radio;
    claw = new Ee;
    tide = new we;
    puddle = new T;
    crownBack = new V(-1);
    crownFront = new V(1);
    flash;
    acc = {
      gather: 0,
      drip: 0,
      spray: 0
    };
    soltarOyente;
    altura;
    time = 0;
    fxTime = 0;
    angle = 0;
    open = 0;
    impact = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t;
      let n = t.caster;
      this.caster = n, this.alcance = t.alcance, this.radio = t.radio;
      let r = Z;
      this.altura = N(n, r), this.angle = k.raised, this.flash = E(x().glow, X.flash), (n.container.parent ?? e.fx.world).addChild(this.crownBack.mesh, this.claw.mesh, this.crownFront.mesh), e.fx.floor.addChild(this.puddle.mesh, this.tide.mesh), e.fx.world.addChild(this.flash), n.flashTint(13625599, H.carga), this.soltarOyente = oe(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre, e.a, e.dano)
      })
    }
    update(e) {
      let t = this.regla;
      if (t.cortada) return this.collapse(), !0;
      switch (this.time += e, t.fase !== `stuck` && (this.fxTime += e), t.fase) {
        case `charge`:
          this.updateCharge(e);
          break;
        case `slam`:
          this.updateSlam(e);
          break;
        case `stuck`:
          this.drawClaw(1, 0, .6, 1);
          break;
        case `recover`:
        case `done`:
          this.drawAfter(e)
      }
      this.drawFloor(), this.drawCrown(), this.drawFlash();
      let n = this.impact ? this.time - this.impact.start : 0;
      return t.fase === `done` && n >= Math.max(z, B.gone, Z.burstTime)
    }
    destroy() {
      this.soltarOyente(), this.claw.destroy(), this.tide.destroy(), this.puddle.destroy(), this.crownBack.destroy(), this.crownFront.destroy(), this.flash.destroy()
    }
    alFase(e, t, n) {
      let r = this.regla.impacto;
      if (e === `cae` && r) this.land(r.at, r.hit);
      else if (e === `golpe` && t) {
        let e = this.regla.critico;
        (n ?? 0) > 0 && (t.flashTint(12117247, .26), e && (t.reproject(), this.ctx.fx.floatingText(ee(t), me().critico, X.crit, t.depthScale))), this.ctx.fx.shake(e ? 15 : 12, .36), this.ctx.fx.flash(X.flash, e ? .24 : .16, .14)
      }
    }
    updateCharge(e) {
      let t = m(this.regla.t, 0, H.carga);
      this.angle = k.raised + .1 * h(t) + Math.sin(this.time * 64) * .012 * t, this.open = G(`carga`, t);
      let n = this.drawClaw(g(ne(t, 2)), 0, 0, .4 + .6 * t);
      n && (this.emitGather(e, n, t), this.emitDrip(e, n, .6 + t))
    }
    updateSlam(e) {
      this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX);
      let t = Math.min(1, this.regla.t / H.golpe),
        n = this.currentArc();
      this.angle = D({
        ...n,
        desde: n.desde + .1
      }, t), this.open = G(`golpe`, t);
      let r = this.drawClaw(1, Math.min(1, t * 3), 0, 1);
      r && this.emitSpray(e, r)
    }
    land(e, t) {
      let n = t ? 1 : Z.miss;
      this.impact = {
        at: e,
        start: this.time,
        hit: t,
        size: n
      }, this.open = 0, this.emitImpact(e, n), !t && (this.ctx.fx.shake(6, .22), this.ctx.fx.flash(X.flash, .08, .1))
    }
    collapse() {
      this.claw.hide(), this.tide.hide();
      let e = this.view();
      if (!e) return;
      let t = this.clawPoint(e, .5),
        n = x(),
        r = e.scale;
      this.ctx.fx.particles.burst(26, () => this.dropSpec(t.x + (Math.random() - .5) * 30 * r, t.y + (Math.random() - .5) * 24 * r, (Math.random() - .5) * 140 * r, -(30 + Math.random() * 120) * r, r, 1)), this.ctx.fx.smoke.burst(8, () => ({
        texture: n.puff,
        x: t.x + (Math.random() - .5) * 30 * r,
        y: t.y,
        vx: (Math.random() - .5) * 40 * r,
        vy: 20 * r,
        drag: 1.2,
        life: .6 + Math.random() * .3,
        scaleFrom: .25 * r,
        scaleTo: .6 * r,
        alphaFrom: .4,
        alphaTo: 0,
        tint: X.mist,
        depthScale: r
      }))
    }
    impactPoint() {
      return this.regla.fase === `charge` || this.regla.cortada ? W(this.caster.pos, this.regla.dir, this.alcance) : this.impact?.at ?? W(this.regla.origin, this.regla.dir, this.alcance)
    }
    currentArc() {
      return M(Math.max(4, d(this.caster.pos, this.impactPoint())), this.altura)
    }
    view() {
      let e = this.ctx.fx.camX,
        t = this.caster.pos,
        n = this.impactPoint(),
        r = Math.max(4, d(t, n)),
        i = c(t.x, t.z, e),
        a = c(n.x, n.z, e),
        o = {
          x: (a.sx - i.sx) / r,
          y: (a.sy - i.sy) / r
        },
        s = Oe(o, i.scale, this.regla.dir.x),
        l = P(s, i.scale, this.regla.dir.x),
        u = A({
          x: i.sx,
          y: i.sy
        }, l, this.altura);
      return {
        pivot: {
          x: u.x - (s.x - o.x) * r,
          y: u.y - (s.y - o.y) * r
        },
        axes: l,
        arc: M(r, this.altura),
        scale: i.scale
      }
    }
    drawClaw(e, t, n, r, i = 1) {
      let a = this.view();
      if (!a) return this.claw.hide(), null;
      let o = Z,
        s = this.regla.fase,
        c = s === `charge` || s === `slam` ? this.angle : a.arc.hasta,
        l = s === `charge` ? a.arc : {
          ...a.arc,
          desde: a.arc.desde + .1
        };
      this.claw.draw({
        pivot: a.pivot,
        axes: a.axes,
        arc: l,
        altura: this.altura,
        largo: a.arc.radio * o.clawLength,
        ancho: a.arc.radio * o.clawWidth,
        angle: c,
        open: this.open,
        claw: e,
        press: r,
        trail: t,
        burst: n,
        time: this.fxTime,
        alpha: i
      });
      let u = this.impact?.at.z ?? this.caster.z;
      return this.claw.mesh.zIndex = Math.max(this.caster.container.zIndex, -u) + .002, a
    }
    drawAfter(e) {
      if (!this.impact) {
        this.claw.hide();
        return
      }
      let t = Z,
        n = this.impact.hit ? H.parada : 0,
        r = this.time - this.impact.start - n,
        i = 1 - g(r / t.clawOut),
        a = 1 - g(r / t.trailOut),
        o = this.impact.size * (1 - g(r / t.burstTime)) ** 2,
        s = this.drawClaw(i * i, a * a, o, .6 * i);
      s && i > .2 && this.emitDrip(e, s, i * 1.5)
    }
    drawFloor() {
      let e = this.ctx.fx.camX;
      if (!this.impact) {
        let t = m(this.regla.t, 0, H.carga),
          n = this.regla.fase === `charge` ? t : 1;
        this.tide.draw({
          center: this.impactPoint(),
          radio: this.radio,
          camX: e,
          time: this.fxTime,
          warn: n,
          alpha: Math.min(1, .3 + 2 * t)
        }), this.puddle.mesh.visible = !1;
        return
      }
      let t = this.time - this.impact.start;
      this.tide.draw({
        center: this.impact.at,
        radio: this.radio,
        camX: e,
        time: this.fxTime,
        warn: 1,
        alpha: Math.max(0, 1 - t / .1)
      });
      let n = R(t);
      this.puddle.draw({
        center: this.impact.at,
        radio: this.radio * he.radio * (.75 + .25 * this.impact.size),
        camX: e,
        time: this.time,
        spread: n.spread,
        dry: n.dry,
        foam: n.foam,
        alpha: n.alpha
      })
    }
    drawCrown() {
      if (!this.impact) {
        this.crownBack.hide(), this.crownFront.hide();
        return
      }
      let e = this.impact.at,
        t = this.ctx.fx.camX,
        n = L(this.time - this.impact.start),
        r = c(e.x, e.z, t),
        i = c(e.x, e.z + this.radio, t),
        a = r.scale,
        o = this.impact.size,
        s = {
          x: r.sx,
          y: r.sy,
          radius: this.radio * n.radius * a * o,
          squash: Math.max(.2, (r.sy - i.sy) / Math.max(1, this.radio * a)),
          height: this.radio * n.height * a * o,
          flare: B.flare,
          breakup: n.breakup,
          time: this.time,
          alpha: n.alpha
        };
      this.crownBack.draw(s), this.crownFront.draw(s), this.crownBack.mesh.zIndex = -e.z - this.radio * .6, this.crownFront.mesh.zIndex = -e.z + this.radio * .6
    }
    drawFlash() {
      if (!this.impact) return;
      let e = (this.time - this.impact.start) / Z.burstTime;
      if (this.flash.visible = e < 1, e >= 1) return;
      let t = c(this.impact.at.x, this.impact.at.z, this.ctx.fx.camX),
        n = t.scale,
        r = this.impact.size;
      this.flash.position.set(t.sx, t.sy - 8 * n), this.flash.scale.set(this.radio * 4.4 * n * r * (.6 + .6 * h(e)) / 128, this.radio * 1.9 * n * r / 128), this.flash.alpha = .28 * (1 - e) * (1 - e)
    }
    clawPoint(e, t, n = 0) {
      let r = Z,
        i = e.arc.radio * (1 - r.clawLength * (1 - t)),
        a = {
          x: Math.cos(this.angle),
          y: Math.sin(this.angle)
        },
        o = a.x * i - a.y * n * r.clawWidth * e.arc.radio,
        s = a.y * i + a.x * n * r.clawWidth * e.arc.radio;
      return I(e.pivot, e.axes, o, s)
    }
    emitGather(e, t, n) {
      let r = t.scale,
        i = this.caster.feetScreenPoint;
      for (this.acc.gather += e * Q.gather * (.5 + n); this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = this.clawPoint(t, .4 + Math.random() * .4, (Math.random() - .5) * 1.6),
          n = Math.random() * Math.PI * 2,
          a = i.x + Math.cos(n) * 18 * r,
          o = i.y + Math.sin(n) * 7 * r,
          s = .18 + Math.random() * .1;
        this.ctx.fx.particles.spawn({
          ...this.dropSpec(a, o, (e.x - a) / s + Math.cos(n + 1.6) * 60 * r, (e.y - o) / s, r, .55),
          gravity: 0,
          life: s,
          alphaFrom: .5,
          alphaTo: .95
        })
      }
    }
    emitDrip(e, t, n) {
      let r = t.scale;
      for (this.acc.drip += e * Q.drip * n; this.acc.drip >= 1;) {
        --this.acc.drip;
        let e = this.clawPoint(t, Math.random(), (Math.random() - .5) * 2.2);
        this.ctx.fx.particles.spawn(this.dropSpec(e.x, e.y, (Math.random() - .5) * 50 * r, -(Math.random() * 60) * r, r, .6))
      }
    }
    emitSpray(e, t) {
      let n = t.scale;
      for (this.acc.spray += e * Q.spray; this.acc.spray >= 1;) {
        --this.acc.spray;
        let e = this.clawPoint(t, .4 + Math.random() * .6, (Math.random() - .3) * 2),
          r = I(t.pivot, t.axes, -Math.sin(this.angle), Math.cos(this.angle)),
          i = r.x - t.pivot.x,
          a = r.y - t.pivot.y,
          o = Math.hypot(i, a) || 1,
          s = (120 + Math.random() * 200) * n;
        this.ctx.fx.particles.spawn(this.dropSpec(e.x, e.y, i / o * s, a / o * s, n, 1))
      }
    }
    emitImpact(e, t) {
      let n = c(e.x, e.z, this.ctx.fx.camX),
        r = n.scale,
        i = {
          x: n.sx,
          y: n.sy,
          s: r,
          r: this.radio * r
        };
      this.emitImpactDrops(i, t), this.emitImpactRings(i, t), this.emitImpactMist(i, t), this.emitImpactLens(i, t)
    }
    emitImpactDrops(e, t) {
      let n = x(),
        {
          x: r,
          y: i,
          s: a,
          r: o
        } = e;
      this.ctx.fx.particles.burst(Math.round(54 * t), () => {
        let e = Math.random() < .5 ? -1 : 1,
          n = -Math.PI / 2 + e * (.25 + Math.random() * 1.1),
          s = (200 + Math.random() * 320) * a * t;
        return this.dropSpec(r + e * o * (.5 + Math.random() * .6), i - Math.random() * 6 * a, Math.cos(n) * s, Math.sin(n) * s, a, 1.3)
      }), this.ctx.fx.particles.burst(Math.round(22 * t), () => {
        let e = Math.random() * Math.PI * 2,
          s = (90 + Math.random() * 160) * a * t;
        return {
          texture: n.disc,
          x: r + Math.cos(e) * o * .5,
          y: i + Math.sin(e) * o * .2,
          vx: Math.cos(e) * s,
          vy: Math.sin(e) * s * .35 - 40 * a,
          drag: 3,
          life: .4 + Math.random() * .25,
          scaleFrom: .07 * a,
          scaleTo: .02 * a,
          alphaFrom: .95,
          alphaTo: 0,
          tint: X.foam,
          depthScale: a
        }
      })
    }
    emitImpactRings(e, t) {
      let n = x(),
        {
          x: r,
          y: i,
          s: a
        } = e;
      this.ctx.fx.particles.spawn({
        texture: n.ring,
        x: r,
        y: i,
        life: .34,
        scaleFrom: .4 * a * t,
        scaleTo: 2.2 * a * t,
        alphaFrom: .6,
        alphaTo: 0,
        tint: X.foam,
        stretch: 2.4,
        depthScale: a
      }), this.ctx.fx.smoke.spawn({
        texture: n.ring,
        x: r,
        y: i,
        life: .55,
        scaleFrom: .5 * a * t,
        scaleTo: 2.8 * a * t,
        alphaFrom: .5,
        alphaTo: 0,
        tint: X.sheet,
        stretch: 2.4,
        depthScale: a
      })
    }
    emitImpactMist(e, t) {
      let n = x(),
        {
          x: r,
          y: i,
          s: a,
          r: o
        } = e;
      this.ctx.fx.smoke.burst(Math.round(16 * t), () => {
        let e = Math.random() * Math.PI * 2,
          s = (50 + Math.random() * 110) * a * t;
        return {
          texture: n.puff,
          x: r + Math.cos(e) * o * .5,
          y: i + Math.sin(e) * o * .18,
          vx: Math.cos(e) * s,
          vy: Math.sin(e) * s * .3 - 20 * a,
          drag: 2.2,
          life: .9 + Math.random() * .5,
          scaleFrom: .3 * a,
          scaleTo: (.9 + Math.random() * .4) * a * t,
          alphaFrom: .4,
          alphaTo: 0,
          rotation: Math.random() * 6,
          rotationSpeed: (Math.random() - .5) * 1.2,
          tint: X.mist,
          depthScale: a
        }
      }), this.ctx.fx.particles.burst(Math.round(4 * t), () => ({
        texture: n.puff,
        x: r + (Math.random() - .5) * o * 1.6,
        y: i - (4 + Math.random() * 14) * a,
        vx: (Math.random() - .5) * 70 * a,
        vy: -(20 + Math.random() * 30) * a,
        drag: .6,
        life: 1 + Math.random() * .4,
        scaleFrom: .35 * a,
        scaleTo: 1.1 * a,
        alphaFrom: .12,
        alphaTo: 0,
        tint: 16777215,
        blend: `add`,
        rotation: Math.random() * 6.28
      }))
    }
    emitImpactLens(e, t) {
      let {
        x: n,
        y: r
      } = e, i = Math.round(6 * t);
      for (let e = 0; e < i; e++) this.ctx.fx.lens.add({
        x: n + (Math.random() - .5) * 460,
        y: 30 + Math.random() * Math.max(60, r - 30),
        r: 14 + Math.random() * 18,
        slide: Math.random() < .4 ? 12 + Math.random() * 24 : 0,
        life: 1 + Math.random() * 1.1
      })
    }
    dropSpec(e, t, n, r, i, a) {
      let o = x(),
        s = Math.random() < .33,
        c = Math.random() < .25,
        l = (c ? .05 : s ? .13 : .09) * i * a;
      return {
        texture: c ? o.disc : o.drop,
        x: e,
        y: t,
        vx: n,
        vy: r,
        gravity: 800 * i,
        life: .4 + Math.random() * .3,
        scaleFrom: l,
        scaleTo: l * .6,
        alphaFrom: .9,
        alphaTo: .3,
        tint: c ? X.foam : 16777215,
        faceVelocity: !0,
        stretch: s ? 1.5 : 1.9,
        depthScale: i
      }
    }
  };

function Oe(e, t, n) {
  let r = Math.hypot(e.x, e.y),
    i = ke * t;
  if (r >= i) return {
    ...e
  };
  let a = n < 0 ? -1 : 1;
  return {
    x: e.x + a * Math.sqrt(i * i - r * r),
    y: e.y
  }
}
var ke = .85;

function $(e, t, n, r, i) {
  let a = new Se(e, t, n, r);
  return i?.(a), p(e).add(a), !0
}
var Ae = {
  ...s,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= U(e.alcance ?? 44) + u.bodyRadius + a(n)
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new De(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = n.alcance ?? 44,
        a = fe(n.radio ?? 26);
      e.flatLane(t.pos, r, U(i), a), e.target(W(t.pos, r, i), r, a, {
        gap: 0,
        fill: .26
      }), e.feetRing(t, r)
    },
    wouldHit(e) {
      let t = (e.move.radio ?? 26) + u.bodyRadius;
      return de(e, `melee`).some(n => ye(e.caster.pos, e.toCursor, e.move.alcance ?? 44, t + a(n), n.pos))
    }
  }
};
export {
  Ae as
  default
};
