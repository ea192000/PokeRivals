import {
  $a as e,
  Oa as t,
  Pi as n,
  Vi as r,
  W as i,
  Xi as a,
  no as o,
  uo as s
} from "/js/rules/regions.js";
import {
  Y as c,
  gt as l,
  o as u,
  t as d,
  v as f,
  vt as p
} from "/js/game/curves.js";
import {
  n as m,
  p as h,
  t as g,
  u as _
} from "/js/game/textures.js";
import {
  r as v
} from "/js/game/release.js";
import {
  l as y
} from "/js/game/indicator-shapes.js";
import {
  t as b
} from "/js/rules/phase-rule.js";
import {
  d as x
} from "/js/effects/charge-shared.js";
import {
  i as S,
  n as C,
  r as w,
  t as T
} from "/js/effects/oriented-piece.js";
var E = {
  carga: n.instantaneo,
  ventana: 3,
  tope: 2,
  alcance: 40,
  crece: 7,
  arco: Math.PI * .72,
  paso: 14,
  empuje: 18,
  aturdimiento: .2,
  tajo: .16,
  recuperaGolpe: .14,
  recuperaFallo: .28
};

function D(e) {
  return 2 ** k(e)
}

function O(e) {
  return E.alcance + E.crece * k(e)
}

function k(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(E.tope, Math.trunc(e))) : 0
}

function A(e, t) {
  return !e || t !== void 0 && (t < e.ultimo || t - e.ultimo > E.ventana) ? 0 : e.nivel
}

function j(e, t, n) {
  return t ? {
    nivel: Math.min(E.tope, k(e) + 1),
    ultimo: n
  } : {
    nivel: 0,
    ultimo: n
  }
}

function M(e, n, r, i, a) {
  let o = a.x - e.x,
    s = a.z - e.z,
    c = Math.hypot(o, s);
  return c > r + i ? !1 : c <= i || (o * n.x + s * n.z) / c >= t.cos(E.arco / 2)
}
var N = new WeakMap;

function P(e, t) {
  return A(N.get(t), e.reloj?.())
}
var F = class extends b {
    fase = `carga`;
    dir;
    nivel;
    alcance;
    lado;
    conecto = !1;
    recuperaHasta = 0;
    constructor(e, t, n, r) {
      super(e, t, n), this.nivel = P(e, t), this.alcance = O(this.nivel), this.lado = this.nivel % 2 == 0 ? 1 : -1, this.dir = h(t.pos, r, a(t.direction)), t.lockControl(!0), t.faceTowardWorld(r), t.playHold(`Attack`, .1)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? (this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0) : (this.t >= E.carga && this.tajo(), !1);
        case `tajo`:
          return this.t >= E.tajo && (this.fase = `recupera`, this.recuperaHasta = this.t + (this.conecto ? E.recuperaGolpe : E.recuperaFallo), this.caster.releaseHold()), !1;
        case `recupera`:
          return this.t >= this.recuperaHasta && (this.fase = `fin`, this.liberar()), this.fase === `fin`;
        case `fin`:
          return !0
      }
    }
    alSoltar() {
      v(this.caster)
    }
    tajo() {
      if (!this.caster.isAlive) {
        this.fase = `fin`, this.liberar();
        return
      }
      this.fase = `tajo`, this.t = 0;
      let t = {
          x: this.caster.x + this.dir.x * E.paso,
          z: this.caster.z + this.dir.z * E.paso
        },
        n = o(e(this.ctx), this.caster.pos, t, s.bodyRadius);
      this.caster.x = n.x, this.caster.z = n.z, this.caster.playHold(`Attack`, .7), this.emitirFase(`sale`);
      let i = this.caster.pos;
      for (let e of c(this.ctx, this.caster)) {
        if (!M(i, this.dir, this.alcance, s.bodyRadius + r(e), e.pos)) continue;
        let t = f(this.ctx, this.caster, e.id, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          factor: D(this.nivel),
          knockback: E.empuje,
          stun: E.aturdimiento
        }, i);
        t && !t.bloqueado && !t.fallo && (this.conecto = !0), this.emitirFase(`tajo`, {
          a: e.id,
          en: e.pos,
          dano: t?.dano ?? 0
        })
      }
      N.set(this.caster, j(this.nivel, this.conecto, this.ctx.reloj?.() ?? 0)), this.conecto || this.emitirFase(`fallo`, {
        en: {
          x: i.x + this.dir.x * this.alcance * .7,
          z: i.z + this.dir.z * this.alcance * .7
        }
      })
    }
  },
  I = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uSweep;
uniform float uLado;
uniform float uLevel;

const vec3 DEEP = vec3(0.08, 0.34, 0.06);
const vec3 BODY = vec3(0.30, 0.72, 0.12);
const vec3 LIME = vec3(0.74, 1.00, 0.26);
const vec3 WHITE = vec3(1.0, 1.0, 1.0);
${_}
${m}

// una guadaña: radio r, avance s (0..1); densidad y filo
vec2 guadana(vec2 q, float r, float s, float ancho) {
  float rho = length(q);
  float th = atan(q.y, q.x);
  float thL = mix(1.45, -1.45, s);
  float u = (th - thL) / 2.0;
  if (u < -0.06 || u > 1.0) return vec2(0.0);
  float w = ancho * mix(0.25, 1.0, smoothstep(0.0, 0.35, u)) * (1.0 - smoothstep(0.55, 1.0, u));
  float n = fbm(vec2(u * 7.0 - uTime * 4.0, uSeed + r * 3.0));
  float d = r - rho;
  float body = smoothstep(-0.012, 0.012, d) * smoothstep(w * (1.0 + 0.6 * n), w * 0.2, d) * smoothstep(-0.06, 0.02, u);
  float filo = exp(-pow(d / 0.012, 2.0)) * smoothstep(0.8, 0.0, u) * smoothstep(-0.06, 0.02, u);
  return vec2(body, filo);
}

void main() {
  vec2 q = vec2(vUV.x, vUV.y * uLado);
  vec2 g0 = guadana(q, 0.9, uSweep, 0.12 + 0.03 * uLevel);
  vec2 g1 = guadana(q, 0.76, clamp(uSweep - 0.18, 0.0, 1.0), 0.09) * step(0.5, uLevel) * 0.6;
  vec2 g2 = guadana(q, 0.62, clamp(uSweep - 0.34, 0.0, 1.0), 0.07) * step(1.5, uLevel) * 0.45;
  float body = max(g0.x, max(g1.x, g2.x));
  float filo = max(g0.y, max(g1.y, g2.y));
  float n = fbm(q * 4.0 + vec2(uTime * 2.0, uSeed));
  vec3 col = mix(DEEP, BODY, smoothstep(0.1, 0.7, body + 0.2 * n));
  col = mix(col, LIME, smoothstep(0.55, 1.0, body) * 0.85);
  col = mix(col, WHITE, clamp(filo, 0.0, 1.0));
  float a = clamp(body * 0.92 + filo * 0.6, 0.0, 1.0);
  float border = 1.0 - smoothstep(1.05, 1.18, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(col * a, a) * border * uAlpha;
}
`,
  L = class extends T {
    constructor() {
      super(I, `fury-cutter-scythe`, {
        uSweep: 0,
        uLado: 1,
        uLevel: 0
      })
    }
  },
  R = {
    half: .55,
    uv: 1.15,
    fade: .2
  },
  z = class {
    ctx;
    regla;
    caster;
    guadana = new L;
    pendientes = [];
    soltarOyente;
    time = 0;
    salio = -1;
    desde = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, (this.caster.container.parent ?? e.fx.world).addChild(this.guadana.mesh), this.soltarOyente = p(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push({
          nombre: e.nombre,
          ...e.en ? {
            en: e.en
          } : {}
        })
      })
    }
    update(e) {
      this.time += e;
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.en);
      if (this.salio < 0) return this.regla.fase === `fin` ? (this.soltarOyente(), !0) : (this.guadana.hide(), !1);
      let t = this.time - this.salio,
        n = u(d(t / E.tajo)),
        r = d((t - E.tajo) / R.fade);
      return this.dibujar(n, (1 - r) * (1 - r)), this.regla.fase === `fin` && this.soltarOyente(), this.regla.fase === `fin` && r >= 1
    }
    destroy() {
      this.soltarOyente(), this.guadana.destroy()
    }
    alFase(e, t) {
      e === `sale` ? (this.salio = this.time, this.desde = this.caster.pos, this.regla.nivel >= 2 && this.fogonazo()) : e === `tajo` && t && this.corte(t)
    }
    dibujar(e, t) {
      let n = this.desde;
      if (!n || t <= 0) {
        this.guadana.hide();
        return
      }
      let r = this.regla,
        i = r.alcance * R.half,
        a = {
          x: n.x + r.dir.x * (r.alcance - .9 * i),
          z: n.z + r.dir.z * (r.alcance - .9 * i)
        },
        o = w(a, C(this.caster), this.ctx.fx.camX),
        s = x(a, r.dir, this.ctx.fx.camX),
        c = i * o.s / .9;
      this.guadana.dibujar({
        cx: o.x,
        cy: o.y,
        ax: s.x,
        ay: s.y,
        halfAlong: c * S(s.foreshorten),
        halfAcross: c,
        uv: R.uv
      }, this.time, t);
      let l = this.guadana.uni;
      l.uSweep = e, l.uLado = (s.x >= 0 ? -1 : 1) * r.lado, l.uLevel = r.nivel, this.guadana.mesh.zIndex = Math.max(this.caster.container.zIndex, -a.z) + .002
    }
    corte(e) {
      let t = w(e, 14, this.ctx.fx.camX),
        n = t.s,
        r = .7 + .35 * this.regla.nivel,
        i = g(),
        a = x(e, this.regla.dir, this.ctx.fx.camX);
      this.ctx.fx.shake(2 + 2 * this.regla.nivel, .12), this.ctx.fx.particles.burst(Math.round(10 * r), () => {
        let e = Math.atan2(a.y, a.x) + (Math.random() - .5) * 2.2,
          o = (160 + Math.random() * 220) * n * r;
        return {
          texture: i.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * o,
          vy: Math.sin(e) * o * .8,
          drag: 4,
          life: .18 + Math.random() * .12,
          scaleFrom: .3 * n * r,
          scaleTo: .06 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? 13172592 : 7130922,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: n
        }
      })
    }
    fogonazo() {
      let e = this.regla,
        t = this.desde ?? this.caster.pos,
        n = {
          x: t.x + e.dir.x * e.alcance * .6,
          z: t.z + e.dir.z * e.alcance * .6
        },
        r = w(n, C(this.caster), this.ctx.fx.camX);
      this.ctx.fx.particles.spawn({
        texture: g().glow,
        x: r.x,
        y: r.y,
        life: .22,
        scaleFrom: .6 * r.s,
        scaleTo: 1.5 * r.s,
        alphaFrom: .5,
        alphaTo: 0,
        tint: 10217532,
        depthScale: r.s
      })
    }
  },
  B = (e, t, n, r, i) => {
    let a = new F(e, t, n, r);
    return i?.(a), l(e).add(a), !0
  },
  V = {
    ...i,
    cast: (e, t, n, r) => B(e, t, n, r),
    bot: {
      wants: (e, {
        ctx: t,
        self: n,
        d: i,
        player: a
      }) => i <= O(P(t, n)) + s.bodyRadius + r(a)
    },
    cast: (e, t, n, r) => B(e, t, n, r, t => e.fx.add(new z(e, t))),
    indicator: {
      draw(e, {
        ctx: t,
        caster: n,
        toCursor: r
      }) {
        let i = O(P(t, n));
        e.ring(n.pos, r, i + s.bodyRadius, {
          gap: 0,
          fill: .22,
          sector: E.arco / 2
        })
      },
      wouldHit(e) {
        let t = O(P(e.ctx, e.caster));
        return y(e, `melee`).some(n => M(e.caster.pos, e.toCursor, t, s.bodyRadius + r(n), n.pos))
      }
    }
  };
export {
  V as
  default
};
