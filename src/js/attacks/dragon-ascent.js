/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { prDragonAscent as e } from "/js/rules/regions.js";
import { ja as t } from "/js/rules/regions.js";
import { gt as n, yt as r, o as i, vt as a, t as o } from "/js/game/curves.js";
import { o as s, t as c, u as l } from "/js/game/textures.js";
import { S as u } from "/js/game/curves.js";
import { r as d } from "/js/game/indicator-shapes.js";
import { n as f, t as p } from "/js/game/visual-random.js";
import { r as m } from "/js/game/shader-mesh.js";
import { n as h, o as g } from "/js/effects/shot-particles.js";
import { i as _, n as v, r as y, t as b } from "/js/effects/fly-shared.js";
import { t as x } from "/js/effects/wake-ribbon.js";
var S = [{
    stat: `defensa`,
    etapas: -1,
    en: .1
  }, {
    stat: `defensaEspecial`,
    etapas: -1,
    en: .45
  }],
  C = class {
    vuelo;
    tiempo = 0;
    aterrizoEn = -1;
    ctx;
    pendientes = null;
    vueloTermino = !1;
    constructor(e, t, n) {
      this.ctx = e, this.vuelo = new _(e, t, n)
    }
    get id() {
      return this.vuelo.id
    }
    get caster() {
      return this.vuelo.caster
    }
    get move() {
      return this.vuelo.move
    }
    pedirSalida() {
      this.vuelo.pedirSalida()
    }
    update(e) {
      return this.tiempo += e, this.vueloTermino || (this.vueloTermino = this.vuelo.update(e), this.vueloTermino && this.vuelo.destroy()), this.pendientes === null && this.vuelo.aterrizo && (this.pendientes = this.vuelo.pegoA ? [...S] : [], this.aterrizoEn = this.tiempo), this.pendientes && this.aplicarBajas(), this.vueloTermino && (this.pendientes?.length ?? 0) === 0
    }
    destroy() {
      this.vueloTermino || this.vuelo.destroy()
    }
    aplicarBajas() {
      let e = this.tiempo - this.aterrizoEn,
        t = (this.pendientes ?? []).filter(t => e >= t.en);
      this.pendientes = (this.pendientes ?? []).filter(t => e < t.en);
      for (let e of t) this.caster.isAlive && u(this.ctx, this.caster, e.stat, e.etapas, e.segundos) !== 0 && r(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: `baja`,
        t: this.tiempo
      })
    }
  },
  w = {
    hondo: 1972830,
    indigo: 4865240,
    claro: 9076991,
    cian: 4251903,
    magenta: 16730832,
    blanco: 16052991,
    casterTint: 13156607,
    chispas: [4251903, 16730832, 9076991, 4865240]
  },
  T = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAspect;
uniform float uNose;
uniform float uTail;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 HONDO = vec3(0.12, 0.10, 0.37);
const vec3 INDIGO = vec3(0.29, 0.24, 0.85);
const vec3 CLARO = vec3(0.54, 0.50, 1.00);
const vec3 CIAN = vec3(0.25, 0.88, 1.00);
const vec3 MAGENTA = vec3(1.00, 0.29, 0.82);
const vec3 BLANCO = vec3(0.96, 0.95, 1.00);

${l}
${s}

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float t = uTime;
  float s = u * uAspect;
  float uc = clamp(u, 0.0, 1.0);
  float w = 0.22 + 0.78 * pow(uc, 1.3);
  float n = fbm(vec2(s * 0.25 - t * 9.0, v * 1.6 + uSeed));
  float across = v / w;
  float cuerpo = exp(-across * across * 1.4) * (0.55 + 0.45 * smoothstep(0.3, 0.75, n));
  float halo = exp(-across * across * 0.45) * 0.25;
  // las dos vetas en hélice: se cruzan a lo largo de la cinta y corren hacia la cola
  float fase = s * 0.55 - t * 14.0;
  float y1 = 0.55 * sin(fase);
  float y2 = 0.55 * sin(fase + 3.14159265);
  float veta1 = exp(-pow((across - y1) / 0.12, 2.0)) * (0.6 + 0.4 * cos(fase));
  float veta2 = exp(-pow((across - y2) / 0.12, 2.0)) * (0.6 - 0.4 * cos(fase));
  float nucleo = exp(-across * across * 12.0) * smoothstep(0.6, 1.0, uc);
  float tailCut = smoothstep(uTail - 0.02, uTail + 0.3, u + (n - 0.5) * 0.2);
  float headCut = 1.0 - smoothstep(0.96, 1.0 + 0.5 / max(uAspect, 0.6), u);
  vec2 q = vec2((u - 1.0) * uAspect, v);
  float nariz = exp(-dot(q - vec2(0.4, 0.0), q - vec2(0.4, 0.0)) * 1.2) * uNose;
  float mask = (1.0 - smoothstep(1.15, 1.55, abs(v))) * (1.0 - smoothstep(1.5, 2.1, q.x));
  float k = tailCut * headCut * mask;
  float aC = clamp(cuerpo + halo, 0.0, 1.0) * k;
  vec3 col = mix(HONDO, INDIGO, smoothstep(0.1, 0.5, cuerpo));
  col = mix(col, CLARO, smoothstep(0.5, 0.9, cuerpo) * 0.6);
  vec3 rgb = col * aC;
  float aV = clamp((veta1 + veta2) * 0.9, 0.0, 1.0) * k;
  vec3 cV = (CIAN * veta1 + MAGENTA * veta2) / max(veta1 + veta2, 1e-3);
  rgb = cV * aV + rgb * (1.0 - aV);
  float aN = clamp(nucleo * 0.45 + nariz * 0.35, 0.0, 1.0) * mask;
  rgb = BLANCO * aN + rgb * (1.0 - aN);
  float a = aN + (aV + aC * (1.0 - aV)) * (1.0 - aN);
  finalColor = vec4(rgb, a) * 0.85 * uAlpha * uColor;
}
`,
  E = class extends x {
    constructor(e = Math.random() * 50) {
      super(T, `dragon-ascent-stream`, {
        uTime: m(0),
        uSeed: m(e),
        uAspect: m(1),
        uNose: m(0),
        uTail: m(0),
        uAlpha: m(1)
      })
    }
    draw(e) {
      this.place(e)
    }
  },
  D = {
    ancho: 1.3,
    recoge: .3,
    chispas: 60
  },
  O = class {
    ctx;
    regla;
    vuelo;
    estela = new E;
    aura = h(w.indigo, !1);
    soltarOyente;
    time = 0;
    vueloSigue = !0;
    recogeEn = -1;
    tramo = `nada`;
    desde = {
      x: 0,
      y: 0
    };
    hasta = {
      x: 0,
      y: 0
    };
    arribaY = 0;
    reventon = -1;
    acc = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.vuelo = new b(e, t.vuelo), e.fx.behind.addChild(this.estela.mesh), e.fx.world.addChild(this.aura), this.soltarOyente = a(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.alFase(e.nombre)
      })
    }
    update(e) {
      this.time += e, this.vueloSigue && this.vuelo.update(e) && this.terminarVuelo();
      let t = this.dibujarEstela();
      this.dibujarAura(e);
      let n = this.reventon >= 0 && this.time - this.reventon < .5;
      return !this.vueloSigue && !t && !n
    }
    destroy() {
      this.soltarOyente(), this.vueloSigue && this.vuelo.destroy(), this.estela.destroy(), this.aura.destroy()
    }
    terminarVuelo() {
      this.vueloSigue = !1, this.vuelo.destroy()
    }
    alFase(e) {
      let n = this.regla.caster;
      if (e === `despega`) {
        this.tramo = `sube`, this.recogeEn = -1;
        let e = t(this.regla.vuelo.origen.x, this.regla.vuelo.origen.z, this.ctx.fx.camX);
        this.desde = {
          x: e.sx,
          y: e.sy - 4 * n.depthScale
        }, n.flashTint(w.casterTint, .5)
      } else e === `hover` ? this.recoger() : e === `dive` ? (this.tramo = `cae`, this.recogeEn = -1, this.arribaY = n.spriteScreenCenter.y, n.flashTint(w.casterTint, .6)) : e === `impacto` ? this.reventar() : e === `corta` && (this.tramo = `nada`, this.estela.hide())
    }
    recoger() {
      if (this.tramo === `nada`) return;
      let e = this.regla.caster;
      this.hasta = this.tramo === `cae` ? {
        x: e.spriteScreenCenter.x,
        y: e.feetScreenPoint.y - 6 * e.depthScale
      } : e.spriteScreenCenter, this.tramo === `cae` && (this.desde = {
        x: this.hasta.x,
        y: this.arribaY - 60 * e.depthScale
      }), this.recogeEn = this.time
    }
    dibujarEstela() {
      if (this.tramo === `nada`) return !1;
      let e = this.regla.caster,
        t = e.depthScale,
        n = v.medioAncho * t * D.ancho * (this.tramo === `cae` ? 1.5 : 1);
      if (this.recogeEn >= 0) {
        let e = o((this.time - this.recogeEn) / D.recoge);
        return e >= 1 ? (this.estela.hide(), this.tramo = `nada`, !1) : (this.estela.draw({
          tx: this.desde.x,
          ty: this.desde.y,
          hx: this.hasta.x,
          hy: this.hasta.y,
          half: n,
          nose: 1 - e,
          tail: i(e),
          time: this.time,
          alpha: 1
        }), !0)
      }
      let r = e.spriteScreenCenter,
        a = this.tramo === `cae` ? {
          x: r.x,
          y: this.arribaY - 60 * t
        } : this.desde;
      return this.estela.draw({
        tx: a.x,
        ty: a.y,
        hx: r.x,
        hy: r.y,
        half: n,
        nose: 1,
        tail: 0,
        time: this.time,
        alpha: 1
      }), !0
    }
    dibujarAura(e) {
      let t = this.regla.caster;
      if (!(this.tramo !== `nada` && this.recogeEn < 0 && t.isAlive)) {
        this.aura.visible = !1;
        return
      }
      let n = t.spriteScreenCenter,
        r = t.depthScale;
      for (g(this.aura, n.x, n.y, 34 * r * (.9 + .1 * Math.sin(this.time * 30)), .45), this.acc += e * D.chispas; this.acc >= 1;) {
        --this.acc;
        let e = p(0, Math.PI * 2),
          t = p(10, 24) * r;
        this.ctx.fx.particles.spawn({
          texture: c().spark,
          x: n.x + Math.cos(e) * t,
          y: n.y + Math.sin(e) * t,
          vx: Math.cos(e) * 30 * r,
          vy: (this.tramo === `cae` ? -1 : 1) * p(60, 140) * r,
          drag: 1.5,
          life: p(.2, .35),
          scaleFrom: .1 * r,
          scaleTo: .02 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: f(w.chispas),
          blend: `normal`,
          stretch: 1.8,
          faceVelocity: !0,
          depthScale: r
        })
      }
    }
    reventar() {
      this.recoger(), this.reventon = this.time;
      let e = this.regla.vuelo,
        n = t(e.aterrizaEn.x, e.aterrizaEn.z, this.ctx.fx.camX),
        r = e.caster.depthScale,
        i = e.radio * r;
      this.ctx.fx.flash(w.indigo, e.pegoA ? .14 : .08, .16), this.ctx.fx.particles.burst(e.pegoA ? 34 : 24, () => {
        let e = p(0, Math.PI * 2),
          t = p(1.6, 3.2) * i;
        return {
          texture: c().spark,
          x: n.sx,
          y: n.sy - 4 * r,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .45 - p(20, 90) * r,
          drag: 3,
          life: p(.3, .5),
          scaleFrom: .16 * r,
          scaleTo: .03 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: f(w.chispas),
          blend: `normal`,
          stretch: 2.2,
          faceVelocity: !0,
          depthScale: r
        }
      }), this.ctx.fx.smoke.burst(10, () => {
        let e = p(0, Math.PI * 2),
          t = p(1.4, 2.2) * i;
        return {
          texture: c().puff,
          x: n.sx,
          y: n.sy,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .42 - 6 * r,
          drag: 3.2,
          life: p(.4, .6),
          scaleFrom: .2 * r,
          scaleTo: .55 * r,
          alphaFrom: .4,
          alphaTo: 0,
          tint: f([w.hondo, w.indigo]),
          rotation: p(0, 6.28),
          depthScale: r
        }
      })
    }
  };

function k(e, t, r, i, a) {
  let o = new C(e, t, r);
  return a?.(o), n(e).add(o), !0
}
var A = {
  ...e,
  cast: (e, t, n, r) => k(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: n
    }) => t <= n.speed * y.speedFactor * y.hover * .75
  },
  cast: (e, t, n, r) => k(e, t, n, r, t => e.fx.add(new O(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      facing: r
    }) {
      e.ring(t.pos, r, n.radio ?? 48, {
        gap: 0,
        fill: .2
      })
    },
    wouldHit: e => d(e, `picado`, e.caster.pos, e.move.radio ?? 48)
  }
};
export {
  A as
  default
};
