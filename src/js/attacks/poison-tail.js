import { prPoisonTail as e, Pi as t } from "/js/rules/regions.js";
import { Lt as n } from "/js/game/curves.js";
import { Oa as r, Ta as i, Xi as a, zi as o } from "/js/rules/regions.js";
import { Gt as s } from "/js/game/curves.js";
import { gt as c, o as l, t as u } from "/js/game/curves.js";
import { n as d, t as f, u as p } from "/js/game/textures.js";
import { b as m, v as h, $ as g } from "/js/game/curves.js";
import { a as _, l as v } from "/js/game/indicator-shapes.js";
import { r as y } from "/js/game/release.js";
import { t as b } from "/js/game/pixels.js";
import { a as x, i as S, n as C, o as w } from "/js/game/toxic-fx.js";
import { t as T } from "/js/effects/oriented-piece.js";
import { t as E } from "/js/rules/rule-visual.js";
import { t as D } from "/js/rules/phase-rule.js";
import { fanScale } from "/js/effects/range.js";
var O = {
  carga: t.instantaneo,
  giro: .24,
  pegaEn: .5,
  recuperaGolpe: .14,
  recuperaFallo: .28,
  alcance: 34,
  arco: Math.PI / 1.7,
  alcanceExtra: 10,
  quemarropa: 12,
  empuje: 22,
  aturdimiento: .2,
  critico: n.alto
};

function k(e, move) {
  let t = e.alcanceFactor * fanScale(e, move);
  return {
    alcance: O.alcance * t,
    alcanceExtra: O.alcanceExtra * t,
    quemarropa: O.quemarropa * t
  }
}

// e: the sizes k gives
function A(e, t, n) {
  let {
    alcance: i,
    alcanceExtra: a,
    quemarropa: o
  } = e;
  return t > i + a ? !1 : t <= o || n >= r.cos(O.arco / 2)
}
var j = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uHead;
uniform float uSpin;
uniform float uTrail;
uniform float uR;

const vec3 HONDO = vec3(0.16, 0.02, 0.22);
const vec3 CUERPO = vec3(0.48, 0.11, 0.66);
const vec3 VIVO = vec3(0.71, 0.24, 1.0);
const vec3 MAGENTA = vec3(0.88, 0.30, 1.0);
const vec3 CALIENTE = vec3(0.97, 0.75, 1.0);
${p}
${d}

void main() {
  vec2 p = vUV;
  float rho = length(p);
  float th = atan(p.y, p.x);
  // cuánto detrás de la cabeza está este ángulo, en el sentido del giro (0 en la cabeza)
  float u = (uHead - th) * uSpin;
  u = mod(u + 3.14159, 6.28318) - 3.14159;
  if (u < -0.15 || u > uTrail) { finalColor = vec4(0.0); return; }
  float along = clamp(u / max(uTrail, 0.05), 0.0, 1.0);
  // el líquido corre hacia la cola de la hoja y tiene celdas que se mueven
  float n = fbm(vec2(u * 6.0 + uTime * 7.0, rho * 6.0) + uSeed);
  float n2 = noise(vec2(u * 14.0 + uTime * 11.0, rho * 12.0 - uSeed));
  float ancho = mix(0.2, 0.03, along) * (0.9 + 0.25 * n);
  float d = (rho - uR) / ancho;
  float frente = smoothstep(-0.15, 0.02, u);
  float dens = (1.0 - smoothstep(0.5, 1.0, abs(d) + 0.3 * (n - 0.5))) * frente * (1.0 - smoothstep(0.7, 1.0, along + 0.2 * (n2 - 0.5)));
  // el brillo mojado: una banda fina hacia afuera, que se corta en gotas
  float moja = exp(-pow((d - 0.45) / 0.22, 2.0)) * smoothstep(0.35, 0.8, n2) * dens;
  float cabeza = exp(-pow(u / 0.12, 2.0)) * exp(-pow(d / 0.8, 2.0));
  vec3 col = mix(HONDO, CUERPO, smoothstep(0.1, 0.6, dens + 0.15 * n));
  col = mix(col, VIVO, smoothstep(0.55, 1.0, dens) * 0.7);
  col = mix(col, MAGENTA, clamp(moja * 1.2 + cabeza * 0.5, 0.0, 1.0));
  col = mix(col, CALIENTE, clamp(moja * 0.6 + cabeza * 0.35, 0.0, 1.0));
  float a = clamp(dens * 0.9 + cabeza * 0.4, 0.0, 0.95);
  float borde = 1.0 - smoothstep(0.92, 1.0, max(abs(vUV.x), abs(vUV.y)) / 1.3);
  finalColor = vec4(col * a, a) * borde * uAlpha;
}
`,
  M = class extends T {
    constructor() {
      super(j, `poison-tail-blade`, {
        uHead: 0,
        uSpin: 1,
        uTrail: 1.3,
        uR: .78
      })
    }
  },
  N = {
    radio: 20,
    aplastado: .6,
    giro: Math.PI * 1.05,
    estela: 1.3,
    uv: 1.3,
    apagado: .18,
    gotasPorSegundo: 55
  },
  P = class extends E {
    hoja = this.pieza(new M);
    spin;
    factor;
    inicio = 0;
    radio = 0;
    giroListo = !1;
    colaAntes = null;
    salio = -1;
    finEn = -1;
    gotas = 0;
    constructor(e, t) {
      super(e, t), this.spin = t.dir.x >= 0 ? 1 : -1, this.factor = this.caster.alcanceFactor * (this.caster.__dinamax ? 1 : fanScale(this.caster, t.move)), this.caster.flashTint(C.gasLight, O.carga + O.giro), e.fx.world.addChild(this.hoja.mesh)
    }
    alFase(e) {
      e.nombre === `giro` ? this.salio = this.time : e.nombre === `golpe` && e.a ? this.salpica(e.a, e.dano ?? 0) : e.nombre === `aire` && this.ctx.fx.shake(1, .06)
    }
    dibujar(e) {
      let t = this.caster.bodyScreenPoint,
        n = this.caster.depthScale;
      if (this.salio < 0) {
        if (this.regla.fase === `fin`) return !0;
        let e = this.puntaDeLaCola(t);
        return this.colaAntes = {
          x: e.x - t.x,
          y: e.y - t.y
        }, this.brilloDeCola(e, n, .8), !1
      }
      this.giroListo || this.empezarGiro(t, n);
      let r = this.time - this.salio,
        i = l(u(r / O.giro));
      this.regla.fase === `fin` && this.finEn < 0 && (this.finEn = this.time);
      let a = u((r - O.giro) / N.apagado),
        o = this.radio,
        s = this.inicio + this.spin * N.giro * i;
      this.hoja.dibujar({
        cx: t.x,
        cy: t.y,
        ax: 1,
        ay: 0,
        halfAlong: o * N.uv / .78,
        halfAcross: o * N.aplastado * N.uv / .78,
        uv: N.uv
      }, this.time, (1 - a) * (1 - a));
      let c = this.hoja.uni;
      c.uHead = s, c.uSpin = this.spin, c.uTrail = N.estela * Math.min(1, i * 2.2 + .15), this.hoja.mesh.zIndex = this.caster.container.zIndex + .002;
      let d = {
        x: t.x + Math.cos(s) * o,
        y: t.y + Math.sin(s) * o * N.aplastado
      };
      return i < 1 && (this.brilloDeCola(d, n, 1 - .4 * i), this.desprenderGotas(e, d, s, n)), a >= 1 && this.regla.fase === `fin`
    }
    empezarGiro(e, t) {
      this.giroListo = !0;
      let n = this.colaAntes ? {
          x: e.x + this.colaAntes.x,
          y: e.y + this.colaAntes.y
        } : this.puntaDeLaCola(e),
        r = N.radio * t * this.factor,
        i = n.x - e.x,
        a = (n.y - e.y) / N.aplastado,
        o = O.alcance * this.factor * t * .72;
      this.radio = Math.max(r, o, Math.min(Math.hypot(i, a), r * 1.4)), this.inicio = Math.atan2(a, i)
    }
    puntaDeLaCola(e) {
      let t = this.regla.dir.x >= 0 ? -1 : 1,
        n = b(this.caster.currentTexture, t),
        r = this.caster.renderScale;
      return n ? {
        x: e.x + n.dx * r.x,
        y: e.y + n.dy * r.y
      } : {
        x: e.x + t * N.radio * .75 * r.x,
        y: e.y
      }
    }
    brilloDeCola(e, t, n) {
      let r = f(),
        i = this.ctx.fx;
      i.particles.spawn({
        texture: r.glow,
        x: e.x,
        y: e.y,
        life: .04,
        scaleFrom: .32 * t * n * this.factor,
        scaleTo: .3 * t * n,
        alphaFrom: .6,
        alphaTo: 0,
        tint: C.bright,
        depthScale: t
      }), i.particles.spawn({
        texture: r.glow,
        x: e.x,
        y: e.y,
        life: .04,
        scaleFrom: .16 * t * n * this.factor,
        scaleTo: .15 * t * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: C.hot,
        blend: `add`,
        depthScale: t
      })
    }
    desprenderGotas(e, t, n, r) {
      this.gotas += e * N.gotasPorSegundo;
      let i = Math.floor(this.gotas);
      if (i <= 0) return;
      this.gotas -= i;
      let a = n + this.spin * Math.PI / 2;
      w(this.ctx.fx, t.x, t.y, r, {
        count: i,
        angle: Math.atan2(Math.sin(a) * N.aplastado, Math.cos(a)),
        spread: .9,
        speedMin: 90,
        speedMax: 200,
        sizeMin: .18,
        sizeMax: .32,
        gravity: 520,
        life: .45,
        stretch: 2.2
      })
    }
    salpica(e, t) {
      if (t <= 0) return;
      let n = e.bodyScreenPoint,
        r = e.depthScale,
        i = this.ctx.fx,
        a = f(),
        o = this.regla.dir.x >= 0 ? 0 : Math.PI;
      i.particles.spawn({
        texture: a.glow,
        x: n.x,
        y: n.y,
        life: .16,
        scaleFrom: .7 * r,
        scaleTo: .25 * r,
        alphaFrom: .6,
        alphaTo: 0,
        tint: C.magenta,
        depthScale: r
      }), w(i, n.x, n.y, r, {
        count: 16,
        angle: o - Math.PI / 4,
        spread: 2.2,
        speedMin: 120,
        speedMax: 280,
        sizeMin: .2,
        sizeMax: .4,
        gravity: 600,
        lift: 60,
        life: .6,
        stretch: 2.6
      }), S(i, n.x, n.y + 6 * r, r, {
        count: 7,
        spread: 18,
        rise: 26,
        sizeFrom: .18,
        sizeTo: .46,
        life: .9,
        alpha: .55,
        front: .3
      }), x(i, e.feetScreenPoint.x, e.feetScreenPoint.y - 4 * r, r, 5, 16), e.flashTint(C.gasLight, .16), i.shake(2.4, .1)
    }
  },
  F = class extends D {
    fase = `carga`;
    dir;
    golpeados = [];
    golpeo = !1;
    recuperaHasta = 0;
    constructor(e, t, n, r) {
      super(e, t, n), this.medida = k(t, n), t.faceTowardWorld(r), this.dir = a(t.direction), t.lockControl(!0), t.playOnce(`Charge`, `Idle`)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? (this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0) : (this.t >= O.carga && (this.fase = `giro`, this.t = 0, this.caster.playOnce(`Swing`, `Attack`), this.emitirFase(`giro`)), !1);
        case `giro`:
          return !this.golpeo && this.t >= O.giro * O.pegaEn && this.coletazo(), this.t >= O.giro && (this.fase = `recupera`, this.recuperaHasta = this.t + (this.golpeados.length > 0 ? O.recuperaGolpe : O.recuperaFallo)), !1;
        case `recupera`:
          return this.t >= this.recuperaHasta && (this.fase = `fin`, this.liberar()), this.fase === `fin`;
        case `fin`:
          return !0
      }
    }
    alSoltar() {
      y(this.caster)
    }
    coletazo() {
      if (this.golpeo = !0, !this.caster.isAlive) return;
      let e = this.caster;
      for (let t of g(this.ctx, e)) {
        if (t.isInvulnerable) continue;
        let n = o(e.pos, t.pos);
        if (!A(this.medida, n, ((t.x - e.x) * this.dir.x + (t.z - e.z) * this.dir.z) / (n || 1))) continue;
        let r = this.move,
          a = h(this.ctx, e, t, {
            moveId: r.id,
            poder: r.poder,
            clase: r.clase,
            tipo: r.tipo,
            contacto: `melee`,
            knockback: O.empuje,
            stun: O.aturdimiento,
            critico: O.critico
          }, e.pos);
        !a || a.bloqueado || a.fallo || (this.golpeados.push(t), this.emitirFase(`golpe`, {
          a: t,
          en: t.pos,
          dano: a.dano
        }), a.dano > 0 && t.isAlive && i(r.envenenar ?? 0, s(this.ctx).siguiente) && m(this.ctx, t))
      }
      this.golpeados.length === 0 && this.emitirFase(`aire`)
    }
  },
  I = (e, t, n, r, i) => {
    let a = new F(e, t, n, r);
    return i?.(a), c(e).add(a), !0
  },
  L = {
    ...e,
    cast: (e, t, n, r) => I(e, t, n, r),
    bot: {
      wants: (e, {
        d: t,
        self: n
      }) => {
        let {
          alcance: r,
          alcanceExtra: i
        } = k(n, e);
        return t <= r + i
      }
    },
    cast: (e, t, n, r) => I(e, t, n, r, t => e.fx.add(new P(e, t))),
    indicator: {
      draw(e, {
        caster: t,
        cursor: n,
        move: a
      }) {
        let {
          alcance: r,
          alcanceExtra: i
        } = k(t, a);
        e.ring(t.pos, _(t, n), r + i, {
          gap: 0,
          fill: .2,
          sector: O.arco / 2
        })
      },
      wouldHit(e) {
        let {
          caster: t
        } = e, n = _(t, e.cursor), s = k(t, e.move);
        return v(e, `melee`).some(e => {
          let r = o(t.pos, e.pos),
            i = ((e.x - t.x) * n.x + (e.z - t.z) * n.z) / (r || 1);
          return A(s, r, i)
        })
      }
    }
  };
export {
  L as
  default
};