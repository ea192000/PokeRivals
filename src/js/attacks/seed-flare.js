/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { w as e } from "/js/engine/canvas-pool.js";
import { prSeedFlare as t } from "/js/rules/regions.js";
import { Ta as n, Ui as r, Xi as i, zi as a } from "/js/rules/regions.js";
import { Gt as o } from "/js/game/curves.js";
import { gt as s, o as c, t as l } from "/js/game/curves.js";
import { o as u, t as d, u as f } from "/js/game/textures.js";
import { v as p, S as m, $ as h } from "/js/game/curves.js";
import { y as g, v as _ } from "/js/game/index.js";
import { r as v } from "/js/game/indicator-shapes.js";
import { n as y, t as b } from "/js/game/visual-random.js";
import { r as x } from "/js/game/shader-mesh.js";
import { i as S } from "/js/effects/beam-shared.js";
import { t as C } from "/js/rules/rule-visual.js";
import { t as w } from "/js/rules/phase-rule.js";
import { r as T } from "/js/effects/orb-shared.js";
import { n as E, t as D } from "/js/effects/power-light.js";
import { t as O } from "/js/effects/floor-disc.js";
var k = {
    carga: .3,
    viaje: .1,
    recupera: .3,
    empuje: 44,
    aturdimiento: .25,
    contacto: `haz`
  },
  A = () => k.carga + k.viaje;

function j(e, t, n, i) {
  return r(k.contacto, i) > 0 && a(e, n) <= t
}
var M = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uRadio;
uniform float uTime;
uniform float uSeed;
uniform float uCarga;
uniform float uFrente;
uniform float uSeVa;
uniform float uAlpha;
uniform vec4 uColor;
${f}
${u}

const vec3 VERDE_HONDO = vec3(0.08, 0.36, 0.10);
const vec3 VERDE = vec3(0.30, 0.74, 0.22);
const vec3 LIMA = vec3(0.70, 0.94, 0.38);
const vec3 FILO = vec3(0.93, 1.00, 0.84);

float franja(float r, float c, float w) {
  float d = (r - c) / w;
  return exp(-d * d);
}

void main() {
  vec2 d = vUV * uHalf / uRadio;
  float r = length(d);
  float th = atan(d.y, d.x);
  float n = fbm(d * 2.6 + uSeed);
  float dentro = 1.0 - smoothstep(0.94, 1.06, r + (n - 0.5) * 0.06);
  // la carga: vetas de luz que corren por el piso hacia el cuerpo, más vivas cerca del final
  float veta = fbm(vec2(th * 6.0 + uSeed, r * 3.4 + uTime * 3.2));
  float vetas = smoothstep(0.5, 0.78, veta) * dentro * uCarga * (0.35 + 0.65 * (1.0 - r));
  float borde = franja(r, 1.0, 0.08) * (0.55 + 0.45 * n) * uCarga * (1.0 - step(0.001, uFrente));
  // el frente: ancho, con jirones de semillas que se adelantan; filo claro solo adelante
  float jiron = fbm(vec2(th * 9.0 - uSeed, r * 2.0 - uTime * 4.0));
  float lim = uFrente + (n - 0.5) * 0.16 + (jiron - 0.5) * 0.14;
  float adelante = 1.0 - smoothstep(lim - 0.02, lim + 0.12, r);
  float atras = smoothstep(lim - 0.5, lim - 0.02, r);
  float frente = adelante * atras * step(0.001, uFrente) * (0.6 + 0.5 * jiron);
  float filo = adelante * smoothstep(lim - 0.12, lim - 0.01, r) * step(0.001, uFrente);
  // lo que queda detrás: verdor que se apaga en manchas
  float verdor = adelante * (1.0 - atras) * step(0.001, uFrente) * (0.1 + 0.22 * n);
  float mancha = smoothstep(uSeVa - 0.15, uSeVa + 0.15, n);
  vec3 col = mix(VERDE_HONDO, VERDE, smoothstep(0.2, 0.7, veta));
  float a = vetas * 0.7 + borde * 0.55;
  vec3 c = mix(VERDE, LIMA, smoothstep(0.55, 0.9, veta)) * a;
  float aF = clamp(frente * 0.8, 0.0, 1.0);
  vec3 cF = mix(VERDE, LIMA, smoothstep(0.35, 0.85, jiron));
  cF = mix(cF, FILO, filo * 0.75);
  c = cF * aF + c * (1.0 - aF);
  a = aF + a * (1.0 - aF);
  float aV = clamp(verdor * mancha, 0.0, 1.0);
  c = c + col * aV * (1.0 - a);
  a = a + aV * (1.0 - a);
  float edge = 1.0 - smoothstep(0.86, 0.99, max(abs(vUV.x), abs(vUV.y)));
  float k = edge * uAlpha;
  finalColor = vec4(c * k, a * k) * uColor;
}
`,
  N = class extends O {
    constructor(e = Math.random() * 50) {
      super({
        fragment: M,
        name: `seed-flare-wave`,
        uniforms: {
          uHalf: x(1),
          uRadio: x(1),
          uTime: x(0),
          uSeed: x(e),
          uCarga: x(0),
          uFrente: x(0),
          uSeVa: x(0),
          uAlpha: x(1)
        }
      }, 26, 1.3)
    }
    draw(e) {
      if (!this.colocar(e.centro, e.radio, e.camX, e.alpha > .002)) return;
      let t = this.u;
      t.uTime = e.time, t.uCarga = e.carga, t.uFrente = e.frente, t.uSeVa = e.seVa, t.uAlpha = e.alpha
    }
  },
  P = null;

function F() {
  if (!P) {
    let t = document.createElement(`canvas`);
    t.width = 18, t.height = 12;
    let n = t.getContext(`2d`);
    if (!n) throw Error(window.PR_CONSOLA.texto(`sinContextoPetalo`));
    n.filter = `blur(0.7px)`;
    let r = n.createLinearGradient(0, 0, 18, 0);
    r.addColorStop(0, `rgba(240,120,170,1)`), r.addColorStop(.6, `rgba(255,196,220,1)`), r.addColorStop(1, `rgba(255,246,250,1)`), n.beginPath(), n.moveTo(2, 6), n.bezierCurveTo(6.3, -12 * .05, 18 * .85, 12 * .1, 16, 6), n.bezierCurveTo(18 * .85, 10.8, 6.3, 12 * 1.05, 2, 6), n.closePath(), n.fillStyle = r, n.fill(), P = e.from(t), P.source.scaleMode = `linear`
  }
  return P
}
var I = {
    semillas: [7327818, 11070560, 4168236],
    luz: [14221232, 11070560],
    tinte: 10285178
  },
  L = {
    frente: k.viaje + .12,
    queda: .25,
    seVa: .6,
    semillas: 34,
    petalos: 26
  },
  R = class extends C {
    onda = this.pieza(new N);
    luz;
    suelta = null;
    ahogo = null;
    aplastado = !1;
    acc = {
      motas: 0
    };
    constructor(e, t) {
      super(e, t), e.fx.floor.addChild(this.onda.mesh), this.luz = this.pieza(new E(e, t.caster, {
        halo: 6080574,
        nucleo: 14876616,
        sombra: 397834
      }, D.casi))
    }
    destroy() {
      this.aplastar(1), super.destroy()
    }
    alFase(e) {
      e.nombre === `suelta` ? this.soltar() : e.nombre === `golpe` ? this.golpe() : e.nombre === `ahogo` && (this.ahogo = this.time, this.luz.cortar())
    }
    dibujar(e) {
      let t = this.luz.update(e),
        n = this.regla,
        r = this.ctx.fx.camX;
      if (this.ahogo !== null) {
        let e = l((this.time - this.ahogo) / .3);
        return this.onda.draw({
          centro: n.centro,
          radio: n.radio,
          camX: r,
          time: this.time,
          carga: .6 * (1 - e),
          frente: 0,
          seVa: 0,
          alpha: 1 - e
        }), this.aplastar(1), e >= 1 && !t
      }
      if (this.suelta === null) {
        let t = l(n.t / k.carga);
        this.luz.cargar(t), this.onda.draw({
          centro: n.centro,
          radio: n.radio,
          camX: r,
          time: this.time,
          carga: c(t),
          frente: 0,
          seVa: 0,
          alpha: 1
        });
        let i = Math.sin(this.time * (12 + 16 * t)) * .035 * t;
        return this.aplastar(1 - i - .05 * t, 1 + i + .04 * t), this.motasQueConvergen(e, t), !1
      }
      let i = L,
        a = this.time - this.suelta;
      a > .1 && this.aplastado && this.aplastar(1);
      let o = l((a - i.frente - i.queda) / i.seVa);
      return this.onda.draw({
        centro: n.centro,
        radio: n.radio,
        camX: r,
        time: this.time,
        carga: Math.max(0, 1 - a / .15),
        frente: 1.04 * c(l(a / i.frente)),
        seVa: o,
        alpha: 1 - l((o - .7) / .3)
      }), o >= 1 && !t && n.fase !== `carga` && n.fase !== `onda`
    }
    motasQueConvergen(e, t) {
      let n = this.regla,
        r = d(),
        i = S(this.caster) * .5;
      for (this.acc.motas += e * (40 + 90 * t); this.acc.motas >= 1;) {
        --this.acc.motas;
        let e = b(0, Math.PI * 2),
          t = n.radio * b(.7, 1.05),
          a = T(this.ctx.fx.camX, {
            x: n.centro.x + Math.cos(e) * t,
            z: n.centro.z + Math.sin(e) * t
          }, b(0, 10)),
          o = T(this.ctx.fx.camX, n.centro, i),
          s = b(.22, .34),
          c = a.scale;
        this.ctx.fx.particles.spawn({
          texture: Math.random() < .6 ? r.spark : r.streak,
          x: a.x,
          y: a.y,
          vx: (o.x - a.x) / s,
          vy: (o.y - a.y) / s,
          life: s,
          scaleFrom: .12 * c,
          scaleTo: .05 * c,
          alphaFrom: .4,
          alphaTo: 1,
          tint: y(I.semillas),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.5,
          depthScale: c
        })
      }
      Math.random() < e * (8 + 20 * t) && this.ctx.fx.shake(.5 + 1.4 * t, .05)
    }
    aplastar(e, t = 1) {
      !this.caster.isRetired && this.caster.isAlive && (e !== 1 || t !== 1 || this.aplastado) && (this.caster.setSquash(e, t), this.aplastado = e !== 1 || t !== 1)
    }
    soltar() {
      this.suelta = this.time, this.luz.soltar(), this.aplastar(.9, 1.12), this.ctx.fx.shake(6, .24), this.semillasQueSalen()
    }
    golpe() {
      let e = this.regla,
        t = e.golpeados.length > 0;
      for (let t of e.golpeados) t.flashTint(I.tinte, .2);
      this.luz.impactar(e.centro, S(this.caster) * .6, e.fuerte), this.ctx.fx.shake(t ? e.fuerte ? 10 : 9 : 6, .3), this.petalos()
    }
    semillasQueSalen() {
      let e = this.regla,
        t = d(),
        n = T(this.ctx.fx.camX, e.centro, S(this.caster) * .45),
        r = n.scale;
      this.ctx.fx.particles.burst(L.semillas, i => {
        let a = i / L.semillas * Math.PI * 2 + b(-.12, .12),
          o = T(this.ctx.fx.camX, {
            x: e.centro.x + Math.cos(a) * e.radio,
            z: e.centro.z + Math.sin(a) * e.radio
          }, 6),
          s = b(.16, .24);
        return {
          texture: t.spark,
          x: n.x,
          y: n.y,
          vx: (o.x - n.x) / (s * .8),
          vy: (o.y - n.y) / (s * .8),
          drag: 2.2,
          life: s,
          scaleFrom: .3 * r,
          scaleTo: .14 * r,
          alphaFrom: 1,
          alphaTo: .6,
          tint: y(I.semillas),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: r
        }
      }), this.ctx.fx.particles.burst(3, () => ({
        texture: t.glow,
        x: n.x + b(-4, 4) * r,
        y: n.y + b(-4, 4) * r,
        life: b(.12, .18),
        scaleFrom: .3 * r,
        scaleTo: .8 * r,
        alphaFrom: .3,
        alphaTo: 0,
        tint: y(I.luz),
        depthScale: r
      }))
    }
    petalos() {
      let e = this.regla,
        t = d(),
        n = F();
      for (let r = 0; r < L.petalos; r++) {
        let i = b(0, Math.PI * 2),
          a = e.radio * b(.5, 1),
          o = T(this.ctx.fx.camX, {
            x: e.centro.x + Math.cos(i) * a,
            z: e.centro.z + Math.sin(i) * a
          }, b(4, 16)),
          s = o.scale,
          c = r % 3 != 0;
        this.ctx.fx.smoke.spawn({
          texture: c ? n : t.spark,
          x: o.x,
          y: o.y,
          vx: Math.cos(i) * b(20, 60) * s,
          vy: -b(90, 170) * s,
          gravity: 160 * s,
          drag: 1.6,
          life: b(.9, 1.4),
          scaleFrom: (c ? .55 : .12) * s,
          scaleTo: (c ? .45 : .04) * s,
          alphaFrom: 1,
          alphaTo: 0,
          rotation: b(0, 6.28),
          rotationSpeed: b(-7, 7),
          tint: c ? 16777215 : y(I.semillas),
          blend: `normal`,
          depthScale: s
        })
      }
    }
  },
  z = class extends w {
    centro;
    radio;
    dir;
    fase = `carga`;
    golpeados = [];
    fuerte = !1;
    constructor(e, t, n) {
      super(e, t, n), this.centro = t.pos, this.radio = n.radio ?? 45, this.dir = i(t.direction), t.lockControl(!0), t.playOnce(`Charge`, `Special`, `Attack`), g(e).add(this)
    }
    amenazaPara(e, t = 0) {
      if (this.fase !== `carga` && this.fase !== `onda` || !h(this.ctx, this.caster).includes(e)) return null;
      let n = _(this.centro, this.radio + t, e.pos, this.dir);
      return n ? {
        salidas: n,
        falta: Math.max(0, A() - this.t)
      } : null
    }
    destroy() {
      g(this.ctx).delete(this), super.destroy()
    }
    update(e) {
      if (this.fase === `ahogo`) return !0;
      this.t += e * (this.fase === `carga` ? (window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1) : 1);
      let t = k.carga + k.recupera;
      if (this.fase === `golpe`) return this.t >= t && this.liberar(), this.liberada;
      if (this.fase === `carga`) {
        if (this.cortadoEnElAviso || this.caster.isRetired) return this.ahogar();
        if (this.t < k.carga) return !1;
        this.fase = `onda`, this.caster.playOnce(`Shoot`, `Special`, `Attack`), this.emitirFase(`suelta`, {
          en: this.centro
        })
      }
      return !this.caster.isAlive || this.caster.isRetired ? this.ahogar() : (this.t >= t && this.liberar(), this.t < A() ? !1 : (this.golpear(), this.liberada))
    }
    golpear() {
      this.fase = `golpe`, g(this.ctx).delete(this);
      let e = this.move.bajar;
      for (let t of h(this.ctx, this.caster)) {
        if (t.isInvulnerable || !j(this.centro, this.radio, t.pos, t.estado)) continue;
        let r = p(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: k.contacto,
          knockback: k.empuje,
          stun: k.aturdimiento
        }, this.centro);
        r && (this.golpeados.push(t), this.fuerte ||= r.efectividad > 1, r.dano > 0 && e && n(e.prob, o(this.ctx).siguiente) && m(this.ctx, t, e.stat, e.etapas, e.segundos) !== 0 && this.emitirFase(`baja`, {
          a: t,
          en: t.pos
        }))
      }
      this.emitirFase(`golpe`, {
        en: this.centro
      })
    }
    ahogar() {
      return this.fase = `ahogo`, g(this.ctx).delete(this), this.emitirFase(`ahogo`, {
        en: this.centro
      }), this.liberar(), !0
    }
  };

function B(e, t, n, r, i) {
  let a = new z(e, t, n);
  return i?.(a), s(e).add(a), !0
}
var V = {
  ...t,
  cast: (e, t, n, r) => B(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= (e.radio ?? 45) * .7
  },
  cast: (e, t, n, r) => B(e, t, n, r, t => e.fx.add(new R(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      facing: r
    }) {
      e.ring(t.pos, r, n.radio ?? 45, {
        gap: 0,
        fill: .2
      })
    },
    wouldHit: e => v(e, k.contacto, e.caster.pos, e.move.radio ?? 45)
  }
};
export {
  V as
  default
};
