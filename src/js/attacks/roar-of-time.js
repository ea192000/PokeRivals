/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { prRoarOfTime as e } from "/js/rules/regions.js";
import { a as t, gt as n, o as r, t as i } from "/js/game/curves.js";
import { a, t as o, u as s } from "/js/game/textures.js";
import { t as c } from "/js/effects/range.js";
import { i as l } from "/js/game/indicator-shapes.js";
import { n as u, t as d } from "/js/game/visual-random.js";
import { r as f } from "/js/game/shader-mesh.js";
import { n as p, t as m } from "/js/effects/ice-beam-shader.js";
import { a as h, i as g, n as _, s as v, t as y } from "/js/effects/beam-shared.js";
import { t as b } from "/js/rules/beam-rule.js";
import { t as x } from "/js/effects/target-center.js";
import { n as S, o as C } from "/js/effects/shot-particles.js";
import { n as w } from "/js/effects/slow-down.js";
import { n as T, r as E } from "/js/effects/ultimates.js";
import { n as D, t as O } from "/js/effects/power-light.js";
import { t as k } from "/js/effects/recharge.js";
import { t as A } from "/js/effects/visual-clock.js";
var j = {
  carga: .84,
  giroMax: 2.2,
  sostiene: .55,
  cierra: .2,
  anchoFinal: .25,
  empuje: 36,
  aturde: .3,
  frena: .6,
  frenaSegundos: 1
};

function M(e) {
  if (!(e >= 0) || e >= j.sostiene) return 0;
  let t = j.sostiene - j.cierra;
  if (e <= t) return 1;
  let n = (e - t) / j.cierra;
  return 1 - (1 - j.anchoFinal) * n
}
var N = {
    carga: j.carga,
    giroMax: j.giroMax,
    sostiene: j.sostiene,
    empuje: j.empuje,
    aturde: j.aturde,
    alcance: 270,
    radio: 15,
    velocidad: 1800,
    ancho: M,
    recargaLista: (e, t) => E(e, t),
    alGolpear: ({
      ctx: e,
      blanco: t,
      out: n
    }) => {
      n.dano > 0 && t.isAlive && w(e, t, j.frena, j.frenaSegundos)
    }
  },
  P = {
    indigo: 3878046,
    violeta: 6965984,
    cian: 6283519,
    magenta: 14702808,
    nucleo: 15131391,
    casterTint: 9075967,
    motas: [6283519, 14702808, 10127615, 15131391]
  },
  F = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;
uniform float uTail;
uniform float uR;
uniform float uExt;
uniform float uFade;
uniform float uSeed;
uniform float uAlpha;
uniform float uBoost;
uniform vec4 uColor;

const vec3 HONDO = vec3(0.13, 0.08, 0.36);
const vec3 INDIGO = vec3(0.24, 0.18, 0.64);
const vec3 VIOLETA = vec3(0.45, 0.32, 0.90);
const vec3 CIAN = vec3(0.38, 0.88, 1.00);
const vec3 MAGENTA = vec3(0.90, 0.36, 0.86);
const vec3 NUCLEO = vec3(0.92, 0.90, 1.00);

${s}
${a}

void main() {
  float a = vUV.x / uR;
  float y = vUV.y;
  float r = abs(y);
  float head = uHead / uR;
  float tail = uTail / uR;
  float t = uTime;
  float fade = clamp(uFade, 0.0, 1.0);
  float over = max(0.0, a - head) + max(0.0, tail - a);
  // la cabeza: un bulbo que la ensancha cerca del frente
  float cerca = exp(-pow(max(0.0, head - a) * 0.22, 2.0));
  float bulbo = 1.0 + 0.55 * cerca;
  float rr = length(vec2(r / bulbo, over * 0.8));
  // frentes de presión que viajan hacia adelante (más juntos cerca de la boca, más anchos lejos)
  float frente = pow(0.5 + 0.5 * cos((a * 0.085 - t * 4.2) * 6.2831853), 6.0) * step(over, 0.0);
  float n = fbm(vec2(a * 0.18 - t * 3.0, y * 1.3) + uSeed);
  float ancho = (1.0 - 0.75 * fade) * (0.86 + 0.22 * frente + 0.14 * (n - 0.5));
  float q = rr / max(ancho, 0.05);
  float cuerpo = exp(-q * q * 1.7);
  float nucleo = exp(-q * q * 14.0) * (1.0 - 0.7 * fade) * (0.55 + 0.45 * cerca);
  // vetas cian y magenta que corren a lo largo, finas y quebradas por el ruido
  float v1 = exp(-pow((y - 0.42 * sin(a * 0.21 - t * 6.0 + n * 3.0)) * 3.2, 2.0));
  float v2 = exp(-pow((y + 0.38 * sin(a * 0.17 + t * 5.0 + n * 2.0 + 1.7)) * 3.2, 2.0));
  float vetas = (v1 + v2) * cuerpo * (0.5 + 0.5 * n);
  // el espacio estirado: estrías largas que se arrastran hacia la boca, en el halo y detrás de la cabeza
  float estria = noise(vec2(a * 0.04 + t * 2.4, y * 3.4 + uSeed));
  estria = smoothstep(0.55, 0.95, estria) * smoothstep(0.0, 1.2, head - a);
  float enHalo = exp(-max(rr - ancho * 0.6, 0.0) * 1.3) * (1.0 - smoothstep(1.0 + uExt * 0.35, 1.0 + uExt * 0.9, rr));
  float estirado = estria * enHalo * (1.0 - fade) * (0.75 + 0.5 * uBoost);
  float halo = enHalo * (0.12 + 0.18 * frente) * (1.0 - fade);
  vec3 col = mix(HONDO, INDIGO, smoothstep(0.1, 0.6, cuerpo));
  col = mix(col, VIOLETA, smoothstep(0.55, 0.95, cuerpo) * (0.6 + 0.4 * n));
  col = mix(col, mix(CIAN, MAGENTA, step(0.0, y)), clamp(vetas, 0.0, 1.0) * 0.8);
  col = mix(col, NUCLEO, nucleo);
  float aC = clamp(cuerpo * (0.86 + 0.14 * frente), 0.0, 1.0) * (1.0 - 0.45 * fade) * uAlpha;
  vec3 tintaEstria = mix(CIAN, VIOLETA, 0.5 + 0.5 * sign(y));
  vec3 rgb = col * aC + (tintaEstria * estirado * 0.55 + VIOLETA * halo) * uAlpha + NUCLEO * nucleo * 0.25 * uBoost;
  float aT = aC * 0.95 + (estirado * 0.45 + halo * 0.5) * uAlpha;
  finalColor = vec4(rgb, aT) * uColor;
}
`,
  I = class extends p {
    constructor(e = Math.random() * 50) {
      super(F, `roar-of-time-wave`, `distorsionUniforms`, {
        uTime: f(0),
        uHead: f(1),
        uTail: f(0),
        uR: f(1),
        uExt: f(m),
        uFade: f(0),
        uSeed: f(e),
        uAlpha: f(1),
        uBoost: f(0)
      })
    }
    draw(e, t, n, r, i, a) {
      let o = n > t && i < 1 && e.radio > 0;
      if (!this.armarTira(e, t, n, o, e.radio * 1.55, e.radio * 2.6 * 1.4)) return;
      let s = this.u;
      s.uTime = r, s.uHead = n, s.uTail = t, s.uR = e.radio, s.uFade = i, s.uBoost = a
    }
  },
  L = {
    apagado: .14,
    boost: .2,
    fueraDeTiempo: j.frenaSegundos,
    alturaFin: 18
  },
  R = class {
    ctx;
    regla;
    geo;
    onda = new I;
    boca = S(P.violeta, !0);
    bocaNucleo = S(P.nucleo, !1);
    punta = S(P.violeta, !0);
    luz;
    recarga;
    fases;
    reloj = new A;
    t = 0;
    apagoEn = -1;
    libre = !1;
    golpe = null;
    acc = {
      carga: 0,
      onda: 0,
      traba: 0
    };
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.geo = new y(e, t, L.alturaFin), this.geo.locateMouth(), this.luz = new D(e, t.caster, {
        halo: P.violeta,
        nucleo: P.nucleo,
        sombra: 328718
      }, O.final), this.recarga = new k(e, t.caster), e.fx.world.addChild(this.onda.mesh, this.boca, this.bocaNucleo, this.punta), t.caster.flashTint(P.casterTint, j.carga + .1), this.fases = new _(e, t, {
        ahogo: () => {
          this.luz.cortar(), h(e, this.geo.screenAt(0), P.motas)
        },
        golpe: () => this.alGolpe(),
        apaga: () => {
          this.apagoEn = this.t
        },
        listo: () => {
          this.libre = !0, this.recarga.end()
        }
      })
    }
    update(e) {
      this.reloj.avanzar(this.regla, e), this.t += e;
      let t = this.luz.update(e);
      if (this.fases.ahogada) {
        this.onda.hide();
        for (let e of [this.boca, this.bocaNucleo, this.punta]) e.visible = !1;
        return !t
      }
      if (!this.fases.soltando) return this.cargando(e), !1;
      this.apagoEn < 0 ? this.encendida(e) : (this.onda.hide(), this.punta.visible = !1, this.libre || this.recarga.update(e, T(this.reloj.t, this.regla.apagadoEn)));
      let n = this.apagoEn >= 0 ? i((this.t - this.apagoEn) / .18) : 0;
      this.boca.alpha *= 1 - n, this.bocaNucleo.alpha *= 1 - n;
      let r = this.dibujarTraba(e);
      return this.apagoEn >= 0 && n >= 1 && this.libre && !r && !t
    }
    destroy() {
      this.fases.destroy(), this.recarga.destroy(), this.luz.destroy(), this.onda.destroy();
      for (let e of [this.boca, this.bocaNucleo, this.punta]) e.destroy()
    }
    cargando(e) {
      this.geo.locateMouth();
      let n = i(this.regla.t / j.carga);
      this.luz.cargar(.25 + .75 * n);
      let r = this.geo.screenAt(0),
        a = .82 + .18 * Math.sin(this.t * (12 + 26 * n));
      C(this.boca, r.x, r.y, 34 * r.scale * t(n) * a, .55 * n), C(this.bocaNucleo, r.x, r.y, 9 * r.scale * t(n), .85 * n), this.acc.carga += e * (30 + 60 * n);
      let s = r.scale;
      for (; this.acc.carga >= 1;) {
        --this.acc.carga;
        let e = d(0, Math.PI * 2),
          t = d(40, 72) * s,
          n = d(.22, .34);
        this.ctx.fx.particles.spawn({
          texture: o().glow,
          x: r.x + Math.cos(e) * t,
          y: r.y + Math.sin(e) * t * .8,
          vx: -Math.cos(e) * t * 1.6 / n,
          vy: -Math.sin(e) * t * 1.3 / n,
          drag: 4,
          life: n,
          scaleFrom: .07 * s,
          scaleTo: .03 * s,
          alphaFrom: .25,
          alphaTo: .95,
          tint: u(P.motas),
          blend: `normal`,
          depthScale: s
        })
      }
    }
    encendida(e) {
      let t = this.regla;
      this.luz.soltar(), t.previsto && !this.golpe && this.geo.aimHeightAt(t.previsto);
      let n = 1 - t.ancho,
        r = this.golpe ? Math.max(0, 1 - (this.t - this.golpe.t) / L.boost) : 0;
      this.onda.draw(this.geo.beamFrame(), 0, this.geo.frente, this.t, i(n), r);
      let a = this.geo.screenAt(0),
        s = this.geo.screenAt(this.geo.frente);
      for (C(this.boca, a.x, a.y, 36 * a.scale, .55 * t.ancho), C(this.bocaNucleo, a.x, a.y, 10 * a.scale, .8 * t.ancho), C(this.punta, s.x, s.y, this.geo.radio * 3.2 * s.scale, .4 * t.ancho), this.acc.onda += e * 46; this.acc.onda >= 1;) {
        --this.acc.onda;
        let e = Math.random() * this.geo.frente,
          t = this.geo.screenAt(e),
          n = t.scale;
        this.ctx.fx.particles.spawn({
          texture: o().glow,
          x: t.x,
          y: t.y + d(-1, 1) * this.geo.radio * 1.8 * n,
          vx: d(-8, 8) * n,
          vy: d(-12, 4) * n,
          drag: 3,
          life: d(.3, .5),
          scaleFrom: .06 * n,
          scaleTo: .015 * n,
          alphaFrom: .85,
          alphaTo: 0,
          tint: u(P.motas),
          blend: `normal`,
          depthScale: n
        })
      }
      this.ctx.fx.shake(1.6, .06)
    }
    alGolpe() {
      let e = v(this.regla, this.geo);
      if (!e) return;
      let t = e.toque.id,
        n = x(t)?.pantalla ?? this.geo.screenAt(Math.max(1, e.toque.d));
      this.golpe = {
        t: this.t,
        p: n,
        quien: t
      }, this.luz.impactar(t.pos, g(t), e.efectividad > 1), t.flashTint(P.violeta, .35), this.ctx.fx.shake(e.efectividad > 1 ? 10 : 8.5, .24);
      let r = t.depthScale,
        i = t.spriteScreenCenter,
        a = g(t) * r;
      this.ctx.fx.particles.burst(26, () => {
        let e = d(0, Math.PI * 2),
          t = d(90, 260) * r;
        return {
          texture: o().spark,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .7 - a,
          drag: 2.6,
          life: d(.28, .45),
          scaleFrom: .16 * r,
          scaleTo: .02 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: u(P.motas),
          blend: `normal`,
          stretch: 2.4,
          faceVelocity: !0,
          depthScale: r
        }
      })
    }
    dibujarTraba(e) {
      let t = this.golpe;
      if (!t?.quien) return !1;
      let n = this.t - t.t;
      if (n >= L.fueraDeTiempo || !t.quien.isAlive) return !1;
      let i = t.quien,
        a = i.depthScale,
        s = i.spriteScreenCenter,
        c = g(i) * a;
      for (this.acc.traba += e * 26 * (1 - n / L.fueraDeTiempo); this.acc.traba >= 1;) {
        --this.acc.traba;
        let e = d(0, Math.PI * 2),
          t = d(.6, 1.2) * c;
        this.ctx.fx.particles.spawn({
          texture: o().glow,
          x: s.x + Math.cos(e) * t,
          y: s.y + Math.sin(e) * t * .7,
          vx: -Math.sin(e) * 6 * a,
          vy: Math.cos(e) * 4 * a,
          drag: 5,
          life: d(.4, .6),
          scaleFrom: .05 * a,
          scaleTo: .09 * a,
          alphaFrom: .9,
          alphaTo: 0,
          tint: u(P.motas),
          blend: `normal`,
          depthScale: a
        })
      }
      return n < .05 && i.flashTint(P.violeta, r(1 - n / .05) * .2), !0
    }
  };

function z(e, t, r, i, a) {
  let o = new b(e, t, r, i, N);
  return a?.(o), n(e).add(o), !0
}
var B = {
  ...e,
  cast: (e, t, n, r) => z(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= c(e) * .75
  },
  cast: (e, t, n, r) => z(e, t, n, r, t => e.fx.add(new R(e, t))),
  indicator: l(15)
};
export {
  B as
  default
};
