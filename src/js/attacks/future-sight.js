import {
  Pi as e,
  Ri as t,
  S as n,
  Ui as r,
  zi as i
} from "/js/rules/regions.js";
import {
  $ as a,
  gt as o,
  n as s,
  o as c,
  t as l
} from "/js/game/curves.js";
import {
  s as u
} from "/js/engine/filter.js";
import {
  _ as d,
  f,
  o as p,
  t as m,
  u as h
} from "/js/game/textures.js";
import {
  v as g,
  y as _
} from "/js/game/index.js";
import {
  l as v
} from "/js/rules/rules.js";
import {
  n as y,
  t as b
} from "/js/game/visual-random.js";
import {
  n as x
} from "/js/game/water-puddle.js";
import {
  n as S,
  r as C
} from "/js/game/shader-mesh.js";
import {
  i as w
} from "/js/effects/beam-shared.js";
import {
  t as T
} from "/js/rules/rule-visual.js";
import {
  n as E,
  o as D
} from "/js/effects/shot-particles.js";
import {
  t as O
} from "/js/rules/phase-rule.js";
import {
  r as k
} from "/js/effects/orb-shared.js";
import {
  n as A
} from "/js/effects/landing.js";
import {
  t as j
} from "/js/effects/overhead-discharge.js";
var M = {
  carga: e.corto,
  espera: 2,
  empuje: 34,
  aturdimiento: .24
};

function N(e, t, n, a) {
  return r(`proyectil`, a) > 0 && i(e, n) <= t
}
var P = class extends O {
    target;
    radio;
    fase = `carga`;
    tMina = 0;
    pego = !1;
    constructor(e, t, n, r) {
      super(e, t, n), this.target = r, this.radio = n.radio ?? 46, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Emit`, `Idle`), _(e).add(this)
    }
    amenazaPara(e, n = 0) {
      if (this.fase !== `mina` || !a(this.ctx, this.caster).includes(e)) return null;
      let r = g(this.target, this.radio + n, e.pos, t(this.caster.pos, this.target));
      return r ? {
        salidas: r,
        falta: Math.max(0, M.espera - this.tMina)
      } : null
    }
    destroy() {
      _(this.ctx).delete(this), super.destroy()
    }
    update(e) {
      let k = window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1;
      return this.fase === `estalla` || this.fase === `ahogo` || (this.t += e * k, this.fase === `carga` ? this.cortadoEnElAviso ? this.ahogar() : (this.t >= M.carga && this.plantar(), !1) : this.caster.isAlive ? (this.tMina += e * k, this.tMina < M.espera ? !1 : (this.estallar(), !0)) : this.ahogar())
    }
    plantar() {
      this.fase = `mina`, this.caster.playOnce(`Shoot`, `Attack`, `Special`), this.liberar(), this.emitirFase(`mina`, {
        en: this.target
      })
    }
    estallar() {
      this.fase = `estalla`, _(this.ctx).delete(this), this.pego = j(this.ctx, this.caster, this.move, this.target, {
        alcanza: e => N(this.target, this.radio, e.pos, e.estado),
        empuje: M.empuje,
        aturdimiento: M.aturdimiento
      }), this.emitirFase(`estalla`, {
        en: this.target
      })
    }
    ahogar() {
      return this.fase = `ahogo`, _(this.ctx).delete(this), this.emitirFase(`ahogo`, {
        en: this.target
      }), this.liberar(), !0
    }
  },
  F = 20,
  I = 1.3,
  L = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uRadio;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uCarga;
uniform float uEstalla;
uniform float uFade;
uniform vec4 uColor;
${h}
${p}

const vec3 HONDO = vec3(0.2, 0.06, 0.42);
const vec3 VIOLETA = vec3(0.52, 0.27, 0.98);
const vec3 LILA = vec3(0.78, 0.64, 1.0);
const vec3 BLANCO = vec3(0.96, 0.93, 1.0);

float franja(float r, float c, float w) {
  float d = (r - c) / w;
  return exp(-d * d);
}

void main() {
  vec2 d = vUV * uHalf / uRadio;
  float r = length(d);
  float ang = atan(d.y, d.x);
  // presión que gira: ruido en coordenadas polares que rotan, más rápido cuanto más cerca del golpe
  float giro = uTime * (0.6 + 1.6 * uCarga);
  vec2 q = vec2(cos(ang + giro + r * 2.2), sin(ang + giro + r * 2.2)) * r;
  float n = fbm(q * 2.6 + vec2(uSeed, -uTime * 0.4));
  float m = fbm(vec2(ang * 1.5 - uTime * 1.1, r * 3.0) + uSeed);
  float dentro = 1.0 - smoothstep(0.92, 1.02, r);
  float presion = dentro * (0.18 + 0.42 * uCarga) * (0.45 + 0.75 * n);
  // el borde real: una franja blanda que respira y se rompe apenas con el ruido (no cambia de radio)
  float borde = franja(r, 1.0, 0.07 + 0.015 * sin(uTime * 6.0)) * (0.65 + 0.45 * m);
  // lo que queda: una franja que se cierra del borde al centro
  float queda = franja(r, max(0.0, 1.0 - uCarga), 0.06) * (1.0 - smoothstep(0.92, 1.0, uCarga)) * (0.6 + 0.4 * n) * 0.8;
  // estallido: el disco que se enciende y la onda que sale hasta el radio
  float onda = franja(r, uEstalla * 1.02, 0.1) * (1.0 - uEstalla) * step(0.001, uEstalla);
  float disco = dentro * smoothstep(0.0, 0.15, uEstalla) * (1.0 - uEstalla) * (0.6 + 0.4 * n);
  float aBorde = borde * 0.85;
  float aQueda = queda;
  float aPres = presion;
  float aEst = clamp(onda * 1.1 + disco * 0.9, 0.0, 1.0);
  vec3 col = HONDO * aPres;
  float a = aPres;
  col = VIOLETA * aQueda + col * (1.0 - aQueda);
  a = aQueda + a * (1.0 - aQueda);
  col = mix(VIOLETA, LILA, m) * aBorde + col * (1.0 - aBorde);
  a = aBorde + a * (1.0 - aBorde);
  col = mix(LILA, BLANCO, onda) * aEst + col * (1.0 - aEst);
  a = aEst + a * (1.0 - aEst);
  float edge = 1.0 - smoothstep(0.88, 0.99, max(abs(vUV.x), abs(vUV.y)));
  float k = uPower * (1.0 - uFade) * edge;
  finalColor = vec4(col * k, a * k) * uColor;
}
`,
  R = class extends S {
    constructor(e = Math.random() * 50) {
      let t = x({
        x: 0,
        z: 0
      }, 1, 0, F);
      super(new d({
        positions: t.positions,
        uvs: t.uvs,
        indices: t.indices
      }), {
        fragment: L,
        name: `future-sight-mine`,
        grupo: `mineUniforms`,
        uniforms: {
          uHalf: C(1),
          uRadio: C(1),
          uTime: C(0),
          uSeed: C(e),
          uPower: C(0),
          uCarga: C(0),
          uEstalla: C(0),
          uFade: C(0)
        }
      })
    }
    draw(e) {
      let t = e.power > .003 && e.fade < 1;
      if (this.mesh.visible = t, !t) return;
      let n = e.radio * I;
      this.geometry.positions.set(x(e.centro, n, e.camX, F).positions), this.geometry.getBuffer(`aPosition`).update();
      let r = this.u;
      r.uHalf = n, r.uRadio = e.radio, r.uTime = e.time, r.uPower = e.power, r.uCarga = e.carga, r.uEstalla = e.estalla, r.uFade = e.fade
    }
  },
  z = {
    hondo: 3806848,
    violeta: 9063679,
    lila: 13150463,
    blanco: 16051967,
    casterTint: 11832575,
    motas: [9063679, 11039999, 13150463]
  },
  B = {
    chupa: .28,
    estallido: .34,
    columna: .4,
    seVa: .5,
    alto: 130,
    motas: [8, 40],
    apagado: .25
  },
  V = class extends T {
    mina = this.pieza(new R);
    columna;
    nucleo = this.pieza(E(z.blanco, !1));
    cabeza = this.pieza(E(z.violeta, !0));
    estallo = null;
    apagado = null;
    accMotas = 0;
    constructor(e, t) {
      super(e, t), this.columna = this.pieza(new u(m().glow)), this.columna.anchor.set(.5, .92), this.columna.tint = z.violeta, this.columna.visible = !1, e.fx.floor.addChild(this.mina.mesh), e.fx.world.addChild(this.columna, this.nucleo, this.cabeza), this.caster.flashTint(z.casterTint, M.carga + .1)
    }
    alFase(e) {
      e.nombre === `estalla` ? this.estallar() : e.nombre === `ahogo` && (this.apagado = this.time)
    }
    dibujar(e) {
      let t = this.regla;
      if (this.estallo !== null) return this.despues();
      if (this.apagado !== null) return this.apagar();
      if (t.fase === `carga`) return this.cargando(), !1;
      this.cabeza.visible = !1;
      let n = l(t.tMina / M.espera);
      return this.mina.draw({
        centro: t.target,
        radio: t.radio,
        camX: this.ctx.fx.camX,
        time: this.time,
        power: c(l(t.tMina / .15)),
        carga: n,
        estalla: 0,
        fade: 0
      }), this.motasQueSuben(e, n), !1
    }
    cargando() {
      let e = l(this.regla.t / M.carga),
        t = k(this.ctx.fx.camX, this.caster.pos, w(this.caster) * 1.5);
      D(this.cabeza, t.x, t.y, 16 * t.scale * (.5 + .5 * e), .55 * e);
      let n = this.regla.target,
        r = {
          x: this.caster.x + (n.x - this.caster.x) * e,
          z: this.caster.z + (n.z - this.caster.z) * e
        },
        i = k(this.ctx.fx.camX, r, 2);
      this.mota(i.x, i.y, i.scale, 0, -20, .3)
    }
    motasQueSuben(e, t) {
      let [n, r] = B.motas;
      this.accMotas += e * (n + (r - n) * t);
      let i = this.regla,
        a = M.espera - i.tMina < B.chupa;
      for (; this.accMotas >= 1;) {
        --this.accMotas;
        let e = b(0, Math.PI * 2),
          n = Math.sqrt(Math.random()) * i.radio * (a ? 1.15 : .95),
          r = {
            x: i.target.x + Math.cos(e) * n,
            z: i.target.z + Math.sin(e) * n
          },
          o = k(this.ctx.fx.camX, r, 0);
        if (a) {
          let e = k(this.ctx.fx.camX, i.target, 6);
          this.mota(o.x, o.y, o.scale, (e.x - o.x) * 5, (e.y - o.y) * 5, .2)
        } else this.mota(o.x, o.y, o.scale, b(-6, 6) * o.scale, -b(30, 70) * o.scale * (1 + t), b(.5, .9))
      }
    }
    estallar() {
      this.estallo = this.time;
      let e = this.regla,
        t = k(this.ctx.fx.camX, e.target, 10);
      this.ctx.fx.flash(z.lila, e.pego ? .12 : .08, .16), this.ctx.fx.shake(e.pego ? 7.5 : 4.5, .28);
      for (let e of this.golpeados()) e.flashTint(z.lila, .24);
      for (let e = 0; e < 26; e++) {
        let e = b(0, Math.PI * 2),
          n = b(80, 240) * t.scale;
        this.mota(t.x, t.y, t.scale, Math.cos(e) * n, Math.sin(e) * n * .55 - b(40, 140) * t.scale, b(.35, .6))
      }
    }
    golpeados() {
      if (!this.regla.pego) return [];
      let e = this.regla;
      return a(this.ctx, this.caster).filter(t => Math.hypot(t.x - e.target.x, t.z - e.target.z) <= e.radio)
    }
    despues() {
      let e = this.regla,
        t = this.time - (this.estallo ?? 0),
        n = this.ctx.fx.camX,
        r = l(t / B.estallido),
        i = l((t - B.estallido) / B.seVa);
      this.mina.draw({
        centro: e.target,
        radio: e.radio,
        camX: n,
        time: this.time,
        power: 1,
        carga: 1,
        estalla: Math.max(.001, c(r)),
        fade: i
      });
      let a = l(t / B.columna),
        o = k(n, e.target, 0),
        u = e.radio * 1.3 * o.scale / 64;
      this.columna.visible = a < 1, this.columna.position.set(o.x, o.y), this.columna.scale.set(u * (1 - .6 * a), B.alto * o.scale / 64 * c(l(a * 2.5))), this.columna.alpha = .75 * (1 - s(a));
      let d = k(n, e.target, 14);
      return D(this.nucleo, d.x, d.y, e.radio * .9 * d.scale * (1 - .5 * r), .8 * (1 - r)), i >= 1 && a >= 1
    }
    apagar() {
      let e = l((this.time - (this.apagado ?? 0)) / B.apagado);
      this.cabeza.visible = !1;
      let t = this.regla;
      return this.mina.draw({
        centro: t.target,
        radio: t.radio,
        camX: this.ctx.fx.camX,
        time: this.time,
        power: +(t.tMina > 0),
        carga: l(t.tMina / M.espera),
        estalla: 0,
        fade: e
      }), e >= 1
    }
    mota(e, t, n, r, i, a) {
      this.ctx.fx.particles.spawn({
        texture: m().glow,
        x: e,
        y: t,
        vx: r,
        vy: i,
        drag: 1.2,
        life: a,
        scaleFrom: .09 * n,
        scaleTo: .02 * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: y(z.motas),
        blend: `normal`,
        depthScale: n
      })
    }
  };

function H(e, t, n, r, i) {
  let a = new P(e, t, n, v(e, t, r, f(n)));
  return i?.(a), o(e).add(a), !0
}
var U = {
  ...n,
  cast: (e, t, n, r) => H(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= f(e)
  },
  cast: (e, t, n, r) => H(e, t, n, r, t => e.fx.add(new V(e, t))),
  indicator: A(`proyectil`, 46, f)
};
export {
  U as
  default
};
