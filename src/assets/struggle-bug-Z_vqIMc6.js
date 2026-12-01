import { prStruggleBug as e, Br as t, Pi as n } from "./regiones-Cx0SmwiM.js";
import { Ta as r, ja as i, Ui as a, Xi as o } from "./regiones-Cx0SmwiM.js";
import { Gt as s } from "./curvas-BnplgdOw.js";
import { gt as c, o as l, t as u } from "./curvas-BnplgdOw.js";
import { t as d } from "./textures-B2S6_JIH.js";
import { v as f, S as p, $ as m } from "./curvas-BnplgdOw.js";
import { n as h } from "./range-DC-rMSFh.js";
import { a as g } from "./stream-697BeKah.js";
import { u as _ } from "./indicatorShapes-JI5Tpk-x.js";
import { n as v, t as y } from "./azarDeVista-fzsAg90c.js";
import { t as b } from "./vistaDeRegla-DL6Iibsz.js";
import { t as x } from "./reglaPorFases-ZUVsn6_W.js";
import { n as S, t as C } from "./plantaBichoHoenn-l_4zJCQ4.js";
import { i as w, n as T, r as E, t as D } from "./waveWallShared-4L0Stf_E.js";
var O = {
    carga: n.corto,
    inicio: 12,
    expansion: .23,
    recupera: .12,
    arco: 110 / 180 * Math.PI,
    empuje: 18,
    aturdimiento: .2,
    contacto: `proyectil`
  },
  k = O.carga + O.expansion + O.recupera;

function A(e, t) {
  if (!(e > 0)) return 0;
  let n = Math.min(1, e / O.expansion);
  return O.inicio + (t - O.inicio) * (1 - (1 - n) * (1 - n))
}

function j(e, n, r, i) {
  return t(e, n, r, i, O.arco)
}

function M(e, t, n, r, i) {
  return a(O.contacto, r) > 0 && j(e, t, n, i)
}
var N = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
${T}
uniform float uFrente;  // radio del frente (mundo); 0: todavía no salió
uniform float uFuerza;  // 0..1 cuánto se ve lo que salió (se apaga al final)

${w}
${S}

void main() {${D}
  float paso = floor(uTime * 22.0);
  // aviso: cuadros de luz que prenden y apagan a destiempo
  vec2 celda = floor(wp / 9.0);
  float prende = step(0.62, hash(celda + paso * 0.37 + uSeed));
  float warn = uCharge * (0.12 + 0.3 * prende * (1.0 - 0.6 * k)) * (0.6 + 0.4 * step(0.5, fract(uTime * 11.0)));

  // ráfagas: arcos cortos y gruesos que saltan hacia afuera a tirones
  float raf = 0.0;
  float nuc = 0.0;
  float sector = floor((ang / max(uArco, 0.01) + 0.5) * 7.0);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float h = hash(vec2(sector + fi * 13.0, paso + uSeed));
    float r0 = mix(uR * 0.2, uFrente, h);
    float x = (d - r0) / 4.5;
    float arco = exp(-x * x) * step(0.35, hash(vec2(sector * 3.1 + fi, paso * 1.7 + uSeed)));
    raf += arco * step(d, uFrente + 2.0);
    nuc += pow(arco, 4.0) * step(d, uFrente + 2.0);
  }
  // el frente: banda rota en tramos
  float xf = (d - uFrente) / 5.0;
  float tramo = step(0.3, hash(vec2(floor(ang * 9.0 + uSeed), paso)));
  float frente = exp(-xf * xf) * tramo * step(1.0, uFrente);
  // chispitas que quedan detrás
  float chispa = step(0.93, hash(floor(wp / 3.0) + paso * 0.11)) * step(d, uFrente) * 0.6;

  float I = (warn + (raf * 0.8 + frente + chispa) * uFuerza) * mask * uAlpha;
  float W = (nuc * 0.4 + pow(frente, 3.0) * 0.35) * uFuerza * mask * uAlpha;
  vec3 col = bichoRamp(clamp(0.3 + 0.35 * raf + 0.25 * frente, 0.0, 0.8)) * I + B_NUCLEO * W;
  finalColor = vec4(col, clamp(I * 0.8 + W * 0.5, 0.0, 0.85)) * uColor;
}
`,
  P = class extends E {
    constructor(e = Math.random() * 50) {
      super(N, `struggle-bug-floor`, e, {
        uFrente: {
          value: 0,
          type: `f32`
        },
        uFuerza: {
          value: 0,
          type: `f32`
        }
      })
    }
    draw(e) {
      this.placeCone(e, e.radio * 1.18 + 10) && (this.u.uFrente = e.frente, this.u.uFuerza = e.fuerza)
    }
  },
  F = [C.nucleo, C.lima, C.cuerpo],
  I = {
    rafagasCarga: 40,
    rafagasSalida: 140,
    rafagasHasta: .7,
    apaga: .4,
    sacudon: .06
  },
  L = class extends b {
    piso = new P;
    acc = 0;
    soltado = !1;
    finEn = null;
    constructor(e, t) {
      super(e, t), this.pieza(this.piso), e.fx.floor.addChild(this.piso.mesh), this.caster.flashTint(14217344, O.carga)
    }
    destroy() {
      this.soltado || this.caster.setSquash(1), super.destroy()
    }
    alFase(e) {
      e.nombre === `golpe` && e.a ? this.sacudir(e.a, (e.dano ?? 0) > 0) : e.nombre === `ahogo` ? this.finEn = this.time - I.apaga : e.nombre === `onda` && this.ctx.fx.shake(1.5, .1)
    }
    dibujar(e) {
      let t = this.regla;
      if (t.fase === `carga`) {
        let n = u(t.t / O.carga);
        return this.forcejear(n), this.ponerPiso(l(Math.min(1, n * 1.5)), 0, 0), this.rafagas(e, I.rafagasCarga * (.4 + .6 * n), t.radio * .35), !1
      }
      if (this.soltado || (this.soltado = !0, this.caster.setSquash(1)), this.finEn !== null || t.fase === `fin`) {
        this.finEn ??= this.time;
        let e = u((this.time - this.finEn) / I.apaga);
        return this.ponerPiso(0, t.radio, 1 - e), e >= 1
      }
      let n = A(t.e, t.radio),
        r = 1 - u((t.e - O.expansion) / (1 - O.expansion)) * .6;
      this.ponerPiso(0, n, r);
      let i = 1 * I.rafagasHasta;
      if (t.e < i) {
        let r = t.e < O.expansion + O.recupera ? 1 : 1 - u((t.e - O.expansion) / i) * .7;
        this.rafagas(e, I.rafagasSalida * r, n)
      }
      return !1
    }
    forcejear(e) {
      let t = Math.floor(this.time * 18),
        n = Math.sin(t * 12.9898) * 43758.5453,
        r = (n - Math.floor(n) - .5) * 2 * I.sacudon * (.4 + .6 * e);
      this.caster.setSquash(1 + r, 1 - r * .7)
    }
    ponerPiso(e, t, n) {
      let r = this.regla,
        i = r.fase === `carga` ? this.caster.pos : r.origen;
      this.piso.draw({
        origen: i,
        dir: r.dir,
        arco: O.arco,
        radio: r.radio,
        camX: this.ctx.fx.camX,
        time: this.time,
        charge: e,
        alpha: +(e > 0 || n > 0),
        frente: t,
        fuerza: n
      })
    }
    rafagas(e, t, n) {
      let r = this.regla,
        a = r.fase === `carga` ? this.caster.pos : r.origen,
        o = Math.atan2(r.dir.z, r.dir.x),
        s = (this.caster.feetScreenPoint.y - this.caster.spriteScreenCenter.y) / Math.max(.001, this.caster.depthScale);
      for (this.acc += e * t; this.acc >= 1;) {
        --this.acc;
        let e = o + y(-.5, .5) * O.arco,
          t = y(O.inicio, Math.max(O.inicio + 1, n)),
          r = i(a.x + Math.cos(e) * t, a.z + Math.sin(e) * t, this.ctx.fx.camX),
          c = r.scale,
          l = i(a.x + Math.cos(e) * (t + 10), a.z + Math.sin(e) * (t + 10), this.ctx.fx.camX),
          u = (l.sx - r.sx) * y(14, 26),
          f = (l.sy - r.sy) * y(14, 26) - y(10, 40) * c;
        this.ctx.fx.particles.spawn({
          texture: d().streak,
          x: r.sx,
          y: r.sy - y(.2, .9) * s * c,
          vx: u,
          vy: f,
          drag: 7,
          life: y(.08, .16),
          scaleFrom: y(.14, .24) * c,
          scaleTo: .03 * c,
          alphaFrom: 1,
          alphaTo: 0,
          tint: v(F),
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: c
        })
      }
    }
    sacudir(e, t) {
      let n = e.spriteScreenCenter,
        r = e.depthScale,
        i = d();
      for (let e = 0; e < 12; e++) {
        let e = y(0, Math.PI * 2),
          t = y(60, 170) * r;
        this.ctx.fx.particles.spawn({
          texture: i.streak,
          x: n.x + y(-8, 8) * r,
          y: n.y + y(-8, 8) * r,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 5,
          life: y(.12, .22),
          scaleFrom: .18 * r,
          scaleTo: .03 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: v(F),
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: r
        })
      }
      this.ctx.fx.particles.spawn({
        texture: i.glow,
        x: n.x,
        y: n.y,
        life: .16,
        scaleFrom: .4 * r,
        scaleTo: .8 * r,
        alphaFrom: .55,
        alphaTo: 0,
        tint: C.lima,
        depthScale: r
      }), t && e.flashTint(C.nucleo, .14)
    }
  },
  R = 6,
  z = class extends x {
    fase = `carga`;
    dir;
    origen;
    radio;
    e = 0;
    lastAim;
    pasados = new Set;
    constructor(e, t, n, r) {
      super(e, t, n), this.dir = h(t.pos, r, o(t.direction)), this.origen = t.pos, this.radio = n.radio ?? 80, this.lastAim = r, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Double`, `Idle`)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? (this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0) : (this.apuntar(e), this.t >= O.carga && this.soltar(), !1);
        case `onda`:
          return this.e += e, this.t >= k && this.liberar(), this.pegar(), this.e >= 1 && (this.fase = `fin`, this.liberar(), !0);
        case `fin`:
          return !0
      }
    }
    apuntar(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = g(this.dir, h(this.caster.pos, t, this.dir), R * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    soltar() {
      this.fase = `onda`, this.e = 0, this.origen = this.caster.pos, this.caster.playOnce(`Shoot`, `Attack`, `Special`), this.emitirFase(`onda`, {
        en: this.origen
      })
    }
    pegar() {
      if (this.e > O.expansion + .05) return;
      let e = A(this.e, this.radio);
      for (let t of m(this.ctx, this.caster)) {
        if (this.pasados.has(t) || !M(this.origen, this.dir, t.pos, t.estado, e)) continue;
        this.pasados.add(t);
        let n = f(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: O.contacto,
          knockback: O.empuje,
          stun: O.aturdimiento
        }, this.origen);
        if (!n) continue;
        this.emitirFase(`golpe`, {
          a: t,
          en: t.pos,
          dano: n.dano
        });
        let i = this.move.bajar;
        n.dano > 0 && i && r(i.prob, s(this.ctx).siguiente) && p(this.ctx, t, i.stat, i.etapas)
      }
    }
  };

function B(e, t, n, r, i) {
  let a = new z(e, t, n, r);
  return i?.(a), c(e).add(a), !0
}
var V = {
  ...e,
  cast: (e, t, n, r) => B(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= (e.radio ?? 80) * .85
  },
  cast: (e, t, n, r) => B(e, t, n, r, t => e.fx.add(new L(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.ring(t.pos, r, n.radio ?? 80, {
        gap: 0,
        fill: .2,
        sector: O.arco / 2
      })
    },
    wouldHit: e => _(e, O.contacto).some(t => j(e.caster.pos, e.toCursor, t.pos, e.move.radio ?? 80))
  }
};
export {
  V as
  default
};