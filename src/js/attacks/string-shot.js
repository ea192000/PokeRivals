import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
// ea as PRdur: standard stage durations (stage rebalance 12/12/2026)
import {
  Rn as n,
  Ui as r,
  Xi as i,
  ja as a,
  uo as o,
  ea as PRdur
} from "/js/rules/regions.js";
import {
  $ as s,
  gt as c,
  ht as l,
  l as u,
  o as d,
  t as f,
  vt as p,
  yt as m
} from "/js/game/curves.js";
import {
  _ as h,
  d as g,
  f as _,
  g as v,
  p as y,
  t as b,
  u as x
} from "/js/game/textures.js";
import {
  c as S,
  s as C
} from "/js/game/indicator-shapes.js";
import {
  n as w
} from "/js/game/visual-random.js";
import {
  t as T
} from "/js/engine/strip-indices.js";
import {
  a as E,
  n as D
} from "/js/effects/power-whip-shapes.js";
import {
  e as O,
  t as k
} from "/js/effects/slow-down.js";
var A = {
    carga: .14,
    radioBoca: 4,
    apertura: .85,
    adelante: 14,
    // Official: −2 Speed stages (stats rework 12/12/2026; it was "60% of its speed")
    etapas: 2,
    // Stage rebalance (12/12/2026): standard high duration (it was 2.5 s)
    segundos: PRdur.alta,
    enElPiso: 1,
    recupera: .12
  },
  j = {
    velocidad: 760,
    alcance: 130,
    radio: 14,
    duracion: .45
  };

function M(e, t) {
  return e >= 0 ? e < A.carga ? `carga` : e < A.carga + t ? `echa` : e < A.carga + t + A.enElPiso ? `piso` : `fin` : `fin`
}

function N(e) {
  return A.carga + e + A.recupera
}

function P(e, t, n) {
  return e > 0 ? Math.min(n, e * t) : 0
}

function F(e, t) {
  return {
    x: e.x + t.x * A.adelante,
    z: e.z + t.z * A.adelante
  }
}

function I(e, t, n) {
  let r = t <= 0 ? 1 : Math.min(1, Math.max(0, e / t));
  return A.radioBoca + (n - A.radioBoca) * r ** +A.apertura
}

function L(e, t, n, r, i, a, o) {
  if (!(n > 0)) return !1;
  let s = o.x - e.x,
    c = o.z - e.z,
    l = s * t.x + c * t.z;
  return l < -a || l > n + a ? !1 : Math.abs(s * -t.z + c * t.x) <= I(Math.min(Math.max(l, 0), n), r, i) + a
}
var R = .5,
  z = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uMode;    // 0 chorro, 1 piso, 2 vuelta
uniform float uAspect;  // largo / ancho
uniform float uFade;    // 0..1 se deshace
uniform vec4 uColor;

${x}

const vec3 PEARL = vec3(0.97, 0.96, 0.92);
const vec3 SHEEN = vec3(0.82, 0.9, 1.0);
const vec3 SHADE = vec3(0.7, 0.68, 0.66);
const float EXT = ${1.5.toFixed(4)};

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float t = uTime;
  float along = u * uAspect;
  float floorMode = step(0.5, uMode) * (1.0 - step(1.5, uMode));
  float wrapMode = step(1.5, uMode);
  // en la punta las hebras se abren y se sueltan
  float open = mix(1.0, 1.35, smoothstep(0.6, 1.0, u) * (1.0 - wrapMode));
  float sum = 0.0;
  float lit = 0.0;
  float shadeAcc = 0.0;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float base = (fi / 6.0 - 0.5) * 1.3;
    float twist = sin(along * (1.7 + fi * 0.37) - t * (5.0 + fi) * (1.0 - floorMode) + fi * 2.1 + uSeed) * 0.42;
    float drift = (noise(vec2(along * 0.9 + fi * 4.3, t * 0.7 + uSeed)) - 0.5) * (0.5 + floorMode * 0.8);
    float off = (base * 0.75 + twist + drift) * open;
    float w = 0.2 + 0.08 * noise(vec2(along * 2.0 + fi * 7.0, uSeed));
    float strand = exp(-pow((v - off) / w, 2.0));
    // fibras: la hebra se corta y se afina en tramos
    float fiber = smoothstep(0.2, 0.55, noise(vec2(along * 3.3 + fi * 11.0, fi + uSeed * 0.3)));
    float s = strand * mix(0.55, 1.0, fiber);
    sum += s;
    // reflejo: el lado de arriba de cada hebra (v menor) brilla frío
    lit += exp(-pow((v - off + w * 0.45) / (w * 0.5), 2.0)) * fiber;
    // el lado de abajo en sombra: volumen sin contorno
    shadeAcc += exp(-pow((v - off - w * 0.55) / (w * 0.45), 2.0)) * fiber;
  }
  sum = clamp(sum, 0.0, 1.6);
  // velo entre las hebras (el volumen del chorro) y borde que se disuelve
  float veil = exp(-pow(v / 0.95, 2.0)) * 0.34 * (1.0 - floorMode * 0.4);
  float edgeN = noise(vec2(along * 1.5 - t * 2.0, v * 2.0 + uSeed));
  float mask = 1.0 - smoothstep(EXT * 0.75, EXT * 0.98, abs(v) + (edgeN - 0.5) * 0.2);
  // el frente del chorro se deshilacha; la base sale de la boca
  float ends = smoothstep(0.0, 0.05, u) * (1.0 - smoothstep(0.9 + 0.08 * edgeN, 1.0, u)) * (1.0 - wrapMode) + wrapMode;
  // la vuelta: la mitad de atrás (detrás del cuerpo) casi no se ve
  float back = wrapMode * smoothstep(-0.1, 0.4, sin(u * 6.2831853));
  float fade = 1.0 - uFade * (0.6 + 0.6 * edgeN);
  float dens = clamp(sum * 0.85 + veil, 0.0, 1.0) * mask * ends * clamp(fade, 0.0, 1.0) * (1.0 - back * 0.75);
  vec3 col = mix(SHADE, PEARL, clamp(sum, 0.0, 1.0));
  col = mix(col, SHADE * 0.82, clamp(shadeAcc * 0.45, 0.0, 0.55));
  col = mix(col, SHEEN, clamp(lit * 0.35, 0.0, 0.6) * (1.0 - floorMode * 0.5));
  float a = dens * mix(0.97, 0.78, floorMode);
  vec3 pc = col * a + PEARL * clamp(lit, 0.0, 1.0) * 0.12 * dens * (1.0 - floorMode);
  float k = uAlpha;
  finalColor = vec4(pc * k, a * k) * uColor;
}
`,
  B = e => ({
    value: e,
    type: `f32`
  }),
  V = class {
    mesh;
    geometry;
    shader;
    u;
    n;
    constructor(n, r, i = Math.random() * 50) {
      this.n = n, this.geometry = new h({
        positions: new Float32Array(n * 4),
        uvs: new Float32Array(n * 4),
        indices: T(n - 1)
      }), this.shader = e.from({
        gl: {
          vertex: g,
          fragment: z,
          name: `string-shot-silk-${r}`
        },
        resources: {
          silkUniforms: {
            uTime: B(0),
            uSeed: B(i),
            uAlpha: B(1),
            uMode: B(r),
            uAspect: B(8),
            uFade: B(0)
          }
        }
      }), this.u = this.shader.resources.silkUniforms.uniforms, this.mesh = new v({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e, t) {
      let n = t.alpha > .002 && e.positions.length === this.n * 4;
      this.mesh.visible = n, n && (this.geometry.positions = e.positions, this.geometry.uvs = e.uvs, this.u.uTime = t.time, this.u.uAlpha = t.alpha, this.u.uAspect = t.aspect, this.u.uFade = t.fade ?? 0)
    }
    hide() {
      this.mesh.visible = !1
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  H = {
    alturaPunta: 8,
    comba: 5
  };

function U(e, t, n, r, i, a) {
  let o = [],
    s = 1 - Math.min(1, Math.max(0, i));
  for (let i = 0; i <= a; i++) {
    let c = i / a,
      l = c * Math.max(0, n),
      u = r + (H.alturaPunta - r) * c - H.comba * Math.sin(Math.PI * c);
    o.push({
      x: e.x + t.x * l,
      z: e.z + t.z * l,
      h: Math.max(0, u) * s,
      s: c
    })
  }
  return o
}

function W(e, t, n, r) {
  let i = e.length,
    o = new Float32Array(i * 4),
    s = new Float32Array(i * 4),
    c = 1 + r;
  for (let r = 0; r < i; r++) {
    let l = e[r],
      u = e[Math.max(0, r - 1)],
      d = e[Math.min(i - 1, r + 1)],
      f = d.x - u.x,
      p = d.z - u.z,
      m = Math.hypot(f, p);
    m < 1e-6 ? (f = 1, p = 0) : (f /= m, p /= m);
    let h = t(l.s) * c,
      g = a(l.x - p * h, l.z + f * h, n),
      _ = a(l.x + p * h, l.z - f * h, n);
    o.set([g.sx, g.sy, _.sx, _.sy], r * 4), s.set([l.s, -c, l.s, c], r * 4)
  }
  return {
    positions: o,
    uvs: s
  }
}

function G(e, t, n, r, i, a) {
  let o = [];
  for (let s = 0; s <= a; s++) {
    let c = s / a,
      l = i + c * Math.PI * 2;
    o.push({
      x: e.x + Math.cos(l) * t,
      z: e.z + Math.sin(l) * t,
      h: Math.max(0, n + r * Math.cos(l)),
      s: c
    })
  }
  return o
}
var K = [16777215, 16052714, 14674175],
  q = {
    puntos: 24,
    vuelta: 20,
    cae: .12,
    vueltaRadio: 1.2,
    vueltaAlturas: [9, 19],
    vueltaInclinacion: 5,
    ciñe: .16,
    vueltaAncho: 5,
    hebrasSueltas: 4,
    motas: 50
  },
  J = class {
    ctx;
    regla;
    caster;
    stream;
    floorSilk;
    atrapados = [];
    pecho;
    soltarOyente;
    t = 0;
    moteAcc = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.stream = new V(q.puntos + 1, 0), this.floorSilk = new V(q.puntos + 1, 1), e.fx.floor.addChild(this.floorSilk.mesh), e.fx.world.addChild(this.stream.mesh);
      let n = this.caster.depthScale || 1;
      this.pecho = Math.max(8, Math.min(30, (this.caster.feetScreenPoint.y - this.caster.bodyScreenPoint.y) / n)), this.soltarOyente = p(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && e.a && e.nombre === `atrapa` && this.atrapar(e.a, e.t)
      })
    }
    update(e) {
      this.t += e;
      let t = this.regla;
      if (t.fizzled) return !0;
      let n = M(this.t, t.duracion);
      if (n === `carga`) return this.emitMotes(e * .5, 4), !1;
      let r = this.t - A.carga,
        i = P(Math.min(r, t.duracion), t.velocidad, t.alcance);
      return this.drawStream(r, i), this.drawFloor(r, i), n === `echa` && this.emitMotes(e, i), this.updateWraps(), n === `fin` && this.atrapados.every(e => this.t - e.t >= A.segundos || !e.r.isAlive)
    }
    destroy() {
      this.soltarOyente(), this.stream.destroy(), this.floorSilk.destroy();
      for (let e of this.atrapados)
        for (let t of e.vueltas) t.destroy()
    }
    ancho(e) {
      return t => I(t * e, this.regla.alcance, this.regla.radioPunta) + q.hebrasSueltas
    }
    drawStream(e, t) {
      let n = this.regla,
        r = e > n.duracion ? f((e - n.duracion) / q.cae) : 0;
      if (r >= 1 || t <= 1) {
        this.stream.hide();
        return
      }
      let i = U(n.boca, n.dir, t, this.pecho, d(r), q.puntos),
        a = E(D(i, this.ctx.fx.camX, this.ancho(t)), R);
      this.stream.draw(a, {
        time: this.t,
        alpha: 1 - r * .6,
        aspect: t / (n.radioPunta * 2)
      })
    }
    drawFloor(e, t) {
      let n = this.regla,
        r = n.duracion + q.cae * .5;
      if (e < r || t <= 1) {
        this.floorSilk.hide();
        return
      }
      let i = e - r,
        a = A.enElPiso - q.cae * .5,
        o = f(i / .08) * (1 - u(i, a * .55, a)),
        s = W(U(n.boca, n.dir, t, 0, 1, q.puntos), this.ancho(t), this.ctx.fx.camX, R);
      this.floorSilk.draw(s, {
        time: this.t,
        alpha: o,
        aspect: t / (n.radioPunta * 2),
        fade: u(i, a * .4, a)
      })
    }
    atrapar(e, t) {
      let n = q.vueltaAlturas.map((e, t) => new V(q.vuelta + 1, 2, this.t * 13 + t * 5));
      for (let e of n) this.ctx.fx.world.addChild(e.mesh);
      this.atrapados.push({
        r: e,
        t,
        vueltas: n
      }), this.burst(e.bodyScreenPoint, e.depthScale, 12)
    }
    updateWraps() {
      let e = q;
      for (let t of this.atrapados) {
        let n = this.t - t.t,
          r = t.r.isAlive && n < A.segundos;
        t.vueltas.forEach((i, a) => {
          if (!r) {
            i.hide();
            return
          }
          let s = d(n / e.ciñe),
            c = o.bodyRadius * e.vueltaRadio * (1.7 - .7 * s),
            l = e.vueltaAlturas[a] ?? 12,
            p = this.t * (a === 0 ? .9 : -.7) + a * 1.3,
            m = G(t.r.pos, c, l, e.vueltaInclinacion * (a === 0 ? 1 : -1), p, e.vuelta),
            h = E(D(m, this.ctx.fx.camX, () => e.vueltaAncho), R),
            g = f(n / .06) * (1 - u(n, A.segundos - .4, A.segundos));
          i.draw(h, {
            time: this.t,
            alpha: g,
            aspect: Math.PI * 2 * c / (e.vueltaAncho * 2),
            fade: u(n, A.segundos - .5, A.segundos)
          })
        })
      }
    }
    emitMotes(e, t) {
      let n = b(),
        r = this.regla;
      this.moteAcc += e * q.motas;
      let i = D(U(r.boca, r.dir, Math.max(1, t), this.pecho, 0, 6), this.ctx.fx.camX);
      for (; this.moteAcc >= 1;) {
        --this.moteAcc;
        let e = w(i);
        if (!e) continue;
        let t = this.caster.depthScale;
        this.ctx.fx.particles.spawn({
          texture: Math.random() < .5 ? n.disc : n.streak,
          x: e.x + (Math.random() - .5) * 8 * t,
          y: e.y + (Math.random() - .5) * 6 * t,
          vx: r.dir.x * 30 * t + (Math.random() - .5) * 20 * t,
          vy: (Math.random() - .2) * 14 * t,
          drag: 2,
          life: .3 + Math.random() * .3,
          scaleFrom: (.03 + Math.random() * .03) * t,
          scaleTo: .01 * t,
          alphaFrom: .9,
          alphaTo: 0,
          tint: w(K),
          blend: `normal`,
          depthScale: t
        })
      }
    }
    burst(e, t, n) {
      let r = b();
      for (let i = 0; i < n; i++) {
        let n = Math.random() * Math.PI * 2,
          i = (20 + Math.random() * 40) * t;
        this.ctx.fx.particles.spawn({
          texture: r.disc,
          x: e.x,
          y: e.y,
          vx: Math.cos(n) * i,
          vy: Math.sin(n) * i * .6 - 8 * t,
          drag: 3,
          life: .3 + Math.random() * .3,
          scaleFrom: .05 * t,
          scaleTo: .015 * t,
          alphaFrom: .95,
          alphaTo: 0,
          tint: w(K),
          blend: `normal`,
          depthScale: t
        })
      }
    }
  },
  Y = class {
    id = l();
    caster;
    move;
    dir;
    boca;
    velocidad;
    alcance;
    radioPunta;
    duracion;
    fase = `carga`;
    t = 0;
    fizzled = !1;
    ctx;
    hitsAtStart;
    atrapados = new Set;
    liberado = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.dir = y(t.pos, r, i(t.direction)), this.boca = F(t.pos, this.dir), this.velocidad = n.velocidad ?? j.velocidad, this.alcance = n.alcance ?? j.alcance, this.radioPunta = n.radio ?? j.radio, this.duracion = n.duracion ?? j.duracion, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Shoot`, `Idle`)
    }
    update(e) {
      this.t += e;
      let t = M(this.t, this.duracion);
      if (this.fase = t, t === `carga`) return this.updateCarga();
      if (this.t >= N(this.duracion) && this.liberar(), t === `echa` || t === `piso`) {
        let e = this.t - A.carga,
          n = P(Math.min(e, this.duracion), this.velocidad, this.alcance);
        this.atrapar(n, t === `piso`)
      }
      return t === `fin`
    }
    destroy() {
      this.liberar()
    }
    updateCarga() {
      return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.fizzled = !0, this.liberar(), !0) : !1
    }
    atrapar(e, t) {
      for (let n of s(this.ctx, this.caster)) n.isInvulnerable || this.atrapados.has(n) || r(`chorro`, n.estado) !== 0 && L(this.boca, this.dir, e, this.alcance, this.radioPunta, n.radioDeGolpe, n.pos) && (t && (window.__PR_CLIMA?.estadoParaGolpe?.(n) ?? n.estado) !== `suelo` || (O(this.ctx, n, A.etapas, A.segundos), this.atrapados.add(n), m(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: `atrapa`,
        t: this.t,
        a: n,
        en: n.pos
      })))
    }
    liberar() {
      this.liberado || (this.liberado = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
  };

function X(e, t, n, r, i) {
  let a = new Y(e, t, n, r);
  return i?.(a), c(e).add(a), !0
}
var Z = {
  ...n,
  cast: (e, t, n, r) => X(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= _(e) * .8 && n.stageOf(`velocidad`) > -A.etapas
  },
  cast: (e, t, n, r) => X(e, t, n, r, t => e.fx.add(new J(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = (n.radio ?? j.radio) + o.bodyRadius,
        a = S(F(t.pos, r), r, _(n), A.radioBoca + o.bodyRadius, i, A.apertura);
      e.lane({
        ...a,
        headHalf: i * 1.05
      }), e.feetRing(t, r)
    },
    wouldHit(e) {
      let t = _(e.move),
        n = e.move.radio ?? j.radio;
      return C(e, `chorro`, F(e.caster.pos, e.toCursor), e.toCursor, t, e => I(e, t, n) + o.bodyRadius)
    }
  }
};
export {
  Z as
  default
};
