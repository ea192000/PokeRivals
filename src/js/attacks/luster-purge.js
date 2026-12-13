/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { Pi as e, prLusterPurge as t } from "/js/rules/regions.js";
import { Ta as n } from "/js/rules/regions.js";
import { a as r, gt as i, o as a, t as o } from "/js/game/curves.js";
import { a as s, t as c, u as l } from "/js/game/textures.js";
import { S as u } from "/js/game/curves.js";
import { t as d } from "/js/effects/range.js";
import { i as f } from "/js/game/indicator-shapes.js";
import { n as p, t as m } from "/js/game/visual-random.js";
import { r as h } from "/js/game/shader-mesh.js";
import { n as g, t as _ } from "/js/effects/ice-beam-shader.js";
import { a as v, i as y, n as b, t as x } from "/js/effects/beam-shared.js";
import { t as S } from "/js/rules/beam-rule.js";
import { t as C } from "/js/effects/target-center.js";
import { n as w, o as T } from "/js/effects/shot-particles.js";
var E = {
    carga: e.largo,
    giroMax: 2.6,
    sostiene: .38,
    empuje: 32,
    aturde: .22,
    alcance: 260,
    radio: 12,
    velocidad: 2600,
    alGolpear: ({
      ctx: e,
      blanco: t,
      move: r,
      out: i,
      azar: a
    }) => {
      let o = r.bajar;
      i.dano > 0 && o && n(o.prob, a.siguiente) && u(e, t, o.stat, o.etapas, o.segundos)
    }
  },
  D = {
    violeta: 9067775,
    claro: 11841791,
    lila: 13680895,
    blanco: 16184063,
    casterTint: 12628223,
    motas: [13680895, 11841791, 16184063, 9067775]
  },
  O = `#version 300 es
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

const vec3 VIOLETA = vec3(0.52, 0.32, 0.98);
const vec3 CLARO = vec3(0.71, 0.69, 1.00);
const vec3 LILA = vec3(0.82, 0.74, 1.00);
const vec3 BLANCO = vec3(0.98, 0.96, 1.00);

${l}
${s}

void main() {
  float a = vUV.x / uR;
  float r = abs(vUV.y);
  float head = uHead / uR;
  float tail = uTail / uR;
  float t = uTime;
  float fade = clamp(uFade, 0.0, 1.0);
  float over = max(0.0, a - head) + max(0.0, tail - a);
  float rr = length(vec2(r, over));
  float n = fbm(vec2(a * 0.32 - t * 6.0, vUV.y * 1.6) + uSeed);
  float ola = pow(0.5 + 0.5 * cos((a * 0.11 - t * 5.5) * 6.2831853), 8.0) * step(over, 0.0);
  float ancho = (1.0 - 0.8 * fade) * (0.88 + 0.14 * ola + 0.1 * (n - 0.5));
  float y = rr / max(ancho, 0.05);
  float cuerpo = exp(-y * y * 2.0);
  float nucleo = exp(-y * y * 16.0) * (1.0 - 0.6 * fade);
  float halo = exp(-max(rr - ancho, 0.0) * 1.7) * (1.0 - smoothstep(1.0 + uExt * 0.4, 1.0 + uExt * 0.9, rr));
  halo *= (0.2 + 0.2 * ola + 0.35 * uBoost) * (1.0 - fade);
  vec2 celda = floor(vec2(a * 1.3 - t * 14.0, vUV.y * 2.0) + uSeed);
  float mota = step(0.93, hash(celda)) * (1.0 - smoothstep(1.0, 1.0 + uExt * 0.6, rr)) * (1.0 - cuerpo) * (1.0 - fade);
  vec3 col = mix(VIOLETA, CLARO, smoothstep(0.55, 0.95, cuerpo) * (0.7 + 0.3 * n));
  col = mix(col, BLANCO, nucleo);
  float aC = clamp(cuerpo * (0.82 + 0.18 * ola), 0.0, 1.0) * (1.0 - 0.5 * fade) * uAlpha;
  vec3 rgb = col * aC * (1.0 + 0.3 * uBoost) + LILA * (halo + mota * 0.6) * uAlpha;
  finalColor = vec4(rgb, aC * 0.95 + halo * 0.4 * uAlpha) * uColor;
}
`,
  k = class extends g {
    constructor(e = Math.random() * 50) {
      super(O, `luster-purge-beam`, `lusterUniforms`, {
        uTime: h(0),
        uHead: h(1),
        uTail: h(0),
        uR: h(1),
        uExt: h(_),
        uFade: h(0),
        uSeed: h(e),
        uAlpha: h(1),
        uBoost: h(0)
      })
    }
    draw(e, t, n, r, i, a) {
      let o = n > t && i < 1 && e.radio > 0;
      if (!this.armarTira(e, t, n, o, e.radio, e.radio * 2.6)) return;
      let s = this.u;
      s.uTime = r, s.uHead = n, s.uTail = t, s.uR = e.radio, s.uFade = i, s.uBoost = a
    }
  },
  A = {
    apagado: .12,
    boost: .18,
    encandila: .45,
    alturaFin: 18
  },
  j = class {
    ctx;
    regla;
    geo;
    haz = new k;
    boca = w(D.claro, !0);
    nucleo = w(D.blanco, !0);
    punta = w(D.lila, !0);
    encandila = w(D.lila, !0);
    fases;
    t = 0;
    apagoEn = -1;
    golpe = null;
    acc = {
      carga: 0,
      haz: 0
    };
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.geo = new x(e, t, A.alturaFin), this.geo.locateMouth(), e.fx.world.addChild(this.haz.mesh, this.boca, this.nucleo, this.punta, this.encandila), t.caster.flashTint(D.casterTint, E.carga + .1), this.fases = new b(e, t, {
        ahogo: () => v(e, this.geo.screenAt(0), D.motas),
        golpe: () => this.alGolpe(),
        apaga: () => {
          this.apagoEn = this.t
        }
      })
    }
    update(e) {
      if (this.fases.ahogada) return !0;
      if (this.t += e, !this.fases.soltando) return this.cargando(e), !1;
      this.apagoEn < 0 ? this.encendido(e) : this.haz.hide();
      let t = this.dibujarGolpe(),
        n = this.apagoEn >= 0 ? o((this.t - this.apagoEn) / .15) : 0;
      return this.boca.alpha *= 1 - n, this.nucleo.alpha *= 1 - n, this.punta.visible = this.apagoEn < 0, this.apagoEn >= 0 && n >= 1 && !t
    }
    destroy() {
      this.fases.destroy(), this.haz.destroy();
      for (let e of [this.boca, this.nucleo, this.punta, this.encandila]) e.destroy()
    }
    cargando(e) {
      this.geo.locateMouth();
      let t = o(this.t / E.carga),
        n = this.geo.screenAt(0),
        i = .85 + .15 * Math.sin(this.t * 34);
      T(this.boca, n.x, n.y, 30 * n.scale * r(t) * i, .55 * t), T(this.nucleo, n.x, n.y, 10 * n.scale * r(t), .9 * t), this.acc.carga += e * (36 + 70 * t);
      let a = n.scale;
      for (; this.acc.carga >= 1;) {
        --this.acc.carga;
        let e = m(0, Math.PI * 2),
          t = m(34, 60) * a,
          r = m(.16, .26);
        this.ctx.fx.particles.spawn({
          texture: c().glow,
          x: n.x + Math.cos(e) * t,
          y: n.y + Math.sin(e) * t * .8,
          vx: -Math.cos(e) * t / r,
          vy: -Math.sin(e) * t * .8 / r,
          life: r,
          scaleFrom: .04 * a,
          scaleTo: .08 * a,
          alphaFrom: .2,
          alphaTo: .9,
          tint: p(D.motas),
          blend: `normal`,
          depthScale: a
        })
      }
    }
    encendido(e) {
      let t = this.regla;
      t.previsto && !this.golpe && this.geo.aimHeightAt(t.previsto);
      let n = t.sostiene - t.ts,
        r = o(1 - n / A.apagado),
        i = this.golpe ? Math.max(0, 1 - (this.t - this.golpe.t) / A.boost) : 0;
      this.haz.draw(this.geo.beamFrame(), 0, this.geo.frente, this.t, r, i);
      let a = this.geo.screenAt(0),
        s = this.geo.screenAt(this.geo.frente);
      for (T(this.boca, a.x, a.y, 34 * a.scale, .6 * (1 - r)), T(this.nucleo, a.x, a.y, 12 * a.scale, .95 * (1 - r)), T(this.punta, s.x, s.y, this.geo.radio * 4.2 * s.scale, .5 * (1 - r)), this.acc.haz += e * 50; this.acc.haz >= 1;) {
        --this.acc.haz;
        let e = Math.random() * this.geo.frente,
          t = this.geo.screenAt(e),
          n = t.scale;
        this.ctx.fx.particles.spawn({
          texture: c().glow,
          x: t.x,
          y: t.y + m(-1, 1) * this.geo.radio * 1.6 * n,
          vx: m(-20, 20) * n,
          vy: m(-30, 10) * n,
          drag: 2,
          life: m(.2, .35),
          scaleFrom: .05 * n,
          scaleTo: .01 * n,
          alphaFrom: .9,
          alphaTo: 0,
          tint: p(D.motas),
          blend: `normal`,
          depthScale: n
        })
      }
      this.ctx.fx.shake(1.2, .06)
    }
    alGolpe() {
      let e = this.regla.toque,
        t = this.regla.resultado;
      if (!e || !t) return;
      this.geo.aimHeightAt(e);
      let n = e.id,
        r = C(n)?.pantalla ?? this.geo.screenAt(Math.max(1, e.d));
      this.golpe = {
        t: this.t,
        p: r
      }, n.flashTint(D.lila, .3), this.ctx.fx.flash(D.lila, .08, .12), this.ctx.fx.shake(t.efectividad > 1 ? 5 : 3.5, .18);
      let i = n.spriteScreenCenter,
        a = n.depthScale,
        o = y(n) * a;
      this.ctx.fx.particles.burst(20, () => {
        let e = m(0, Math.PI * 2),
          t = m(80, 220) * a;
        return {
          texture: c().spark,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .7 - o,
          drag: 2.4,
          life: m(.25, .4),
          scaleFrom: .14 * a,
          scaleTo: .02 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: p(D.motas),
          blend: `normal`,
          stretch: 2.2,
          faceVelocity: !0,
          depthScale: a
        }
      })
    }
    dibujarGolpe() {
      if (!this.golpe) return this.encandila.visible = !1, !1;
      let e = (this.t - this.golpe.t) / A.encandila;
      if (e >= 1) return this.encandila.visible = !1, !1;
      let t = this.golpe.p,
        n = a(o(e * 3));
      return T(this.encandila, t.x, t.y, (14 + 16 * n) * t.scale, .7 * (1 - o((e - .3) / .7))), !0
    }
  };

function M(e, t, n, r, a) {
  let o = new S(e, t, n, r, E);
  return a?.(o), i(e).add(o), !0
}
var N = {
  ...t,
  cast: (e, t, n, r) => M(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= d(e) * .85
  },
  cast: (e, t, n, r) => M(e, t, n, r, t => e.fx.add(new j(e, t))),
  indicator: f(12)
};
export {
  N as
  default
};
