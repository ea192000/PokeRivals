/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { prSpacialRend as e } from "/js/rules/regions.js";
import { Lt as t } from "/js/game/curves.js";
import { gt as n, o as r, t as i } from "/js/game/curves.js";
import { s as a } from "/js/engine/filter.js";
import { a as o, t as s, u as c } from "/js/game/textures.js";
import { t as l } from "/js/effects/range.js";
import { i as u } from "/js/game/indicator-shapes.js";
import { n as d, t as f } from "/js/game/visual-random.js";
import { r as p } from "/js/game/shader-mesh.js";
import { n as m, t as h } from "/js/effects/ice-beam-shader.js";
import { a as g, i as _, n as v, s as y, t as b } from "/js/effects/beam-shared.js";
import { t as x } from "/js/rules/beam-rule.js";
import { t as S } from "/js/effects/target-center.js";
import { n as C, o as w } from "/js/effects/shot-particles.js";
import { n as T, t as E } from "/js/effects/power-light.js";
var D = {
    carga: .32,
    giroMax: 3.4,
    sostiene: .2,
    empuje: 22,
    aturde: .26
  },
  O = {
    carga: D.carga,
    giroMax: D.giroMax,
    sostiene: D.sostiene,
    empuje: D.empuje,
    aturde: D.aturde,
    critico: t.alto,
    alcance: 420,
    radio: 7,
    velocidad: 3e4
  },
  k = {
    magenta: 13778120,
    rosa: 15902446,
    indigo: 4863672,
    cian: 7002367,
    blanco: 16510975,
    casterTint: 15247103,
    motas: [15902446, 13778120, 9075967, 7002367]
  },
  A = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;
uniform float uTail;
uniform float uR;
uniform float uExt;
uniform float uSeed;
uniform float uAlpha;
uniform float uOpen;
uniform float uSeam;
uniform float uClose;
uniform vec4 uColor;

const vec3 NEGRO = vec3(0.015, 0.01, 0.04);
const vec3 INDIGO = vec3(0.29, 0.21, 0.72);
const vec3 MAGENTA = vec3(0.82, 0.24, 0.78);
const vec3 ROSA = vec3(0.95, 0.70, 0.94);
const vec3 BLANCO = vec3(0.99, 0.95, 1.0);
const vec3 CIAN = vec3(0.42, 0.85, 1.0);

${c}
${o}

void main() {
  float a = vUV.x / uR;
  float y = vUV.y;
  float head = uHead / uR;
  float tail = uTail / uR;
  float largo = max(head - tail, 1e-3);
  float k = clamp((a - tail) / largo, 0.0, 1.0);
  float t = uTime;
  // se cierra desde las puntas: el tramo abierto se angosta hacia los dos extremos
  float puntas = smoothstep(0.0, 0.08 + 0.42 * uClose, k) * smoothstep(0.0, 0.08 + 0.42 * uClose, 1.0 - k);
  float over = max(0.0, a - head) + max(0.0, tail - a);
  // el filo roto: el ancho y el centro del tajo los mueve el ruido (tela rasgada)
  float n = fbm(vec2(a * 0.55 + uSeed, t * 1.5));
  float n2 = noise(vec2(a * 2.4 - t * 3.0, uSeed));
  float centro = (n - 0.5) * 0.35;
  float ancho = uOpen * puntas * (0.55 + 0.6 * n + 0.25 * n2);
  float d = abs(y - centro);
  // adentro: el vacío, con polvo de estrellas frías que corre a lo largo
  float dentro = 1.0 - smoothstep(ancho * 0.75, ancho, d);
  vec2 celda = floor(vec2(a * 1.6 + t * 9.0, y * 3.0) + uSeed);
  float estrella = step(0.965, hash(celda)) * dentro * (0.5 + 0.5 * sin(t * 30.0 + hash(celda + 3.1) * 6.28));
  // el filo: índigo a magenta, con el hilo rosa-blanco justo en el borde
  float borde = exp(-pow((d - ancho) / max(0.06 + 0.12 * ancho, 0.02), 2.0)) * step(0.002, ancho) * step(over, 0.0);
  float hilo = exp(-pow((d - ancho) / 0.05, 2.0)) * step(0.002, ancho) * step(over, 0.0);
  // la costura de la carga: un hilo finísimo y quebrado que titila
  float costura = exp(-pow((y - centro * 0.6) / 0.07, 2.0)) * uSeam * (0.55 + 0.45 * n2) * step(over, 0.0) * puntas;
  // el espacio corrido a los lados: velos que se deslizan en sentidos opuestos
  float lado = step(0.0, y - centro);
  float velo = noise(vec2(a * 0.12 + (lado * 2.0 - 1.0) * t * 2.2, y * 1.2 + uSeed));
  float fuera = (1.0 - dentro) * exp(-max(d - ancho, 0.0) * 1.1) * (1.0 - smoothstep(1.0 + uExt * 0.3, 1.0 + uExt * 0.8, d)) * step(over, 0.0);
  float corrido = fuera * smoothstep(0.35, 0.9, velo) * uOpen * puntas * 0.55;
  vec3 colBorde = mix(INDIGO, MAGENTA, smoothstep(0.0, 1.0, borde));
  float aIn = dentro * 0.92 * uOpen;
  vec3 rgb = NEGRO * aIn + vec3(0.75, 0.82, 1.0) * estrella * 0.8;
  float aB = clamp(borde * 0.85, 0.0, 1.0);
  rgb = rgb * (1.0 - aB) + colBorde * aB;
  float a2 = aB + aIn * (1.0 - aB);
  rgb += mix(ROSA, BLANCO, 0.5) * hilo * 0.9 + mix(MAGENTA, ROSA, n2) * costura;
  a2 += hilo * 0.5 + costura * 0.6;
  vec3 colVelo = mix(CIAN, MAGENTA, lado);
  rgb += colVelo * corrido * 0.6;
  a2 += corrido * 0.35;
  finalColor = vec4(rgb, clamp(a2, 0.0, 1.0)) * uAlpha * uColor;
}
`,
  j = class extends m {
    constructor(e = Math.random() * 50) {
      super(A, `spacial-rend-rift`, `grietaUniforms`, {
        uTime: p(0),
        uHead: p(1),
        uTail: p(0),
        uR: p(1),
        uExt: p(h),
        uSeed: p(e),
        uAlpha: p(1),
        uOpen: p(0),
        uSeam: p(0),
        uClose: p(0)
      })
    }
    draw(e, t, n, r, i) {
      let a = n > t && (i.abre > .001 || i.costura > .001) && e.radio > 0;
      if (!this.armarTira(e, t, n, a, e.radio * 2.2, e.radio * 2)) return;
      let o = this.u;
      o.uTime = r, o.uHead = n, o.uTail = t, o.uR = e.radio * 2.2, o.uOpen = i.abre, o.uSeam = i.costura, o.uClose = i.cierra
    }
  },
  M = {
    abre: .05,
    cierra: .16,
    cicatriz: .45,
    tajo: .26,
    largoTajo: 70,
    alturaFin: 18
  },
  N = class {
    ctx;
    regla;
    geo;
    grieta = new j;
    mano = C(k.rosa, !0);
    tajoA;
    tajoB;
    destello = C(k.magenta, !0);
    luz;
    fases;
    t = 0;
    abrioEn = -1;
    apagoEn = -1;
    largoAbierto = 0;
    golpe = null;
    acc = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.geo = new b(e, t, M.alturaFin), this.geo.locateMouth(), this.luz = new T(e, t.caster, {
        halo: k.magenta,
        nucleo: k.rosa,
        sombra: 525326
      }, E.casi);
      let n = s();
      this.tajoA = new a(n.streak), this.tajoB = new a(n.streak);
      for (let e of [this.tajoA, this.tajoB]) e.anchor.set(.5), e.blendMode = `add`, e.tint = k.rosa, e.visible = !1;
      e.fx.world.addChild(this.grieta.mesh, this.mano, this.destello, this.tajoA, this.tajoB), t.caster.flashTint(k.casterTint, D.carga + .1), this.fases = new v(e, t, {
        ahogo: () => {
          this.luz.cortar(), g(e, this.geo.screenAt(0), k.motas)
        },
        golpe: () => this.alGolpe(),
        apaga: () => {
          this.apagoEn = this.t
        }
      })
    }
    update(e) {
      this.t += e;
      let t = this.luz.update(e);
      if (this.fases.ahogada) return this.grieta.hide(), this.mano.visible = !1, !t;
      if (!this.fases.soltando) return this.cargando(), !1;
      this.abrioEn < 0 && this.abrir();
      let n = this.dibujarGrieta(e),
        r = this.dibujarGolpe();
      return !n && !r && !t
    }
    destroy() {
      this.fases.destroy(), this.luz.destroy(), this.grieta.destroy();
      for (let e of [this.mano, this.destello, this.tajoA, this.tajoB]) e.destroy()
    }
    cargando() {
      this.geo.locateMouth();
      let e = i(this.regla.t / D.carga);
      this.luz.cargar(.3 + .7 * e);
      let t = this.geo.screenAt(0);
      w(this.mano, t.x, t.y, (10 + 14 * e) * t.scale * (.85 + .15 * Math.sin(this.t * 40)), .7 * e), this.grieta.draw(this.geo.beamFrame(), 0, this.geo.largo, this.t, {
        abre: 0,
        costura: .25 + .75 * e * e,
        cierra: 0
      })
    }
    abrir() {
      this.abrioEn = this.t, this.largoAbierto = Math.max(this.geo.frente, this.geo.largo), this.luz.soltar(), this.ctx.fx.shake(5, .12), this.ctx.fx.flash(k.magenta, .08, .08);
      for (let e = 0; e < 26; e++) {
        let e = this.geo.screenAt(Math.random() * this.largoAbierto),
          t = e.scale,
          n = Math.random() < .5 ? -1 : 1;
        this.ctx.fx.particles.spawn({
          texture: s().spark,
          x: e.x,
          y: e.y,
          vx: f(-30, 30) * t,
          vy: n * f(40, 110) * t,
          drag: 3.5,
          life: f(.22, .4),
          scaleFrom: .1 * t,
          scaleTo: .02 * t,
          alphaFrom: 1,
          alphaTo: 0,
          tint: d(k.motas),
          blend: `normal`,
          stretch: 1.8,
          faceVelocity: !0,
          depthScale: t
        })
      }
    }
    dibujarGrieta(e) {
      let t = this.t - this.abrioEn,
        n = r(i(t / M.abre)),
        a = this.apagoEn >= 0 ? i((this.t - this.apagoEn) / M.cierra) : 0,
        o = Number.isFinite(this.regla.corte) ? this.regla.corte + this.geo.radio * 2 : this.largoAbierto,
        c = this.geo.screenAt(0);
      if (w(this.mano, c.x, c.y, 18 * c.scale, .6 * (1 - a)), a < 1) return this.grieta.draw(this.geo.beamFrame(), 0, o, this.t, {
        abre: n * (1 - .6 * a),
        costura: 0,
        cierra: a
      }), !0;
      this.grieta.hide(), this.mano.visible = !1;
      let l = (this.t - this.apagoEn - M.cierra) / M.cicatriz;
      if (l >= 1) return !1;
      for (this.acc += e * 60 * (1 - l); this.acc >= 1;) {
        --this.acc;
        let e = this.geo.screenAt(Math.random() * o),
          t = e.scale;
        this.ctx.fx.particles.spawn({
          texture: s().glow,
          x: e.x,
          y: e.y + f(-2, 2) * t,
          vx: f(-6, 6) * t,
          vy: -f(4, 14) * t,
          drag: 2,
          life: f(.25, .4),
          scaleFrom: .05 * t,
          scaleTo: .01 * t,
          alphaFrom: .8,
          alphaTo: 0,
          tint: d(k.motas),
          blend: `normal`,
          depthScale: t
        })
      }
      return !0
    }
    alGolpe() {
      let e = y(this.regla, this.geo);
      if (!e) return;
      let t = e.toque.id,
        n = S(t)?.pantalla ?? this.geo.screenAt(Math.max(1, e.toque.d));
      this.golpe = {
        t: this.t,
        p: n,
        angulo: this.geo.screenAxis().angle
      }, this.luz.impactar(t.pos, _(t), e.efectividad > 1), t.flashTint(k.rosa, .25), this.ctx.fx.shake(e.efectividad > 1 ? 7 : 5.5, .16);
      let r = t.depthScale;
      this.ctx.fx.particles.burst(18, () => {
        let e = f(0, Math.PI * 2),
          t = f(100, 240) * r;
        return {
          texture: s().spark,
          x: n.x,
          y: n.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .7,
          drag: 2.8,
          life: f(.2, .36),
          scaleFrom: .14 * r,
          scaleTo: .02 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: d(k.motas),
          blend: `normal`,
          stretch: 2.2,
          faceVelocity: !0,
          depthScale: r
        }
      })
    }
    dibujarGolpe() {
      let e = this.golpe;
      if (!e) return !1;
      let t = (this.t - e.t) / M.tajo;
      if (t >= 1) {
        for (let e of [this.tajoA, this.tajoB, this.destello]) e.visible = !1;
        return !1
      }
      let n = e.p.scale,
        a = M.largoTajo * n * (.6 + .4 * r(i(t * 4))) / 96,
        o = (1 - t) * (1 - t);
      for (let [t, r] of [this.tajoA, this.tajoB].entries()) r.visible = !0, r.position.set(e.p.x, e.p.y), r.rotation = e.angulo + (t === 0 ? .5 : -.5), r.scale.set(a, .32 * n), r.alpha = .95 * o;
      return w(this.destello, e.p.x, e.p.y, 22 * n * (.7 + .5 * t), .6 * o), !0
    }
  };

function P(e, t, r, i, a) {
  let o = new x(e, t, r, i, O);
  return a?.(o), n(e).add(o), !0
}
var F = {
  ...e,
  cast: (e, t, n, r) => P(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= l(e) * .9 && t >= 40
  },
  cast: (e, t, n, r) => P(e, t, n, r, t => e.fx.add(new N(e, t))),
  indicator: u(7)
};
export {
  F as
  default
};
