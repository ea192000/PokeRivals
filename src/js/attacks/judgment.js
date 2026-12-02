/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { $a as e, Pi as t, prJudgment as n, Ua as r } from "/js/rules/regions.js";
import { Oa as i, ja as a, Ui as o, uo as s, zi as c, Vi as l, Ri as u } from "/js/rules/regions.js";
import { Gt as d } from "/js/game/curves.js";
import { gt as f, o as p, t as m } from "/js/game/curves.js";
import { o as h, t as g, u as _ } from "/js/game/textures.js";
import { J as v, v as y, $ as b } from "/js/game/curves.js";
import { y as x, v as S } from "/js/game/index.js";
import { n as C, t as w } from "/js/effects/range.js";
import { n as T, r as ee } from "/js/game/indicator-shapes.js";
import { n as E, t as D } from "/js/game/visual-random.js";
import { r as O, t as k } from "/js/game/shader-mesh.js";
import { i as A } from "/js/effects/beam-shared.js";
import { t as j } from "/js/rules/rule-visual.js";
import { n as M, o as N } from "/js/effects/shot-particles.js";
import { t as P } from "/js/rules/phase-rule.js";
import { r as F } from "/js/effects/orb-shared.js";
import { n as I, t as L } from "/js/effects/power-light.js";
import { t as R } from "/js/effects/floor-disc.js";
import { i as z, o as B, r as V } from "/js/effects/rock-slide-shared.js";
import { n as H } from "/js/rules/rock-slide-rule.js";
import { i as U } from "/js/effects/shadow-force-art.js";
var W = {
  invocacion: t.largo,
  avisoDesde: t.largo,
  primeraCaida: .78,
  entreColumnas: .035,
  ultimaPausa: .09,
  anillo: 7,
  radioAnillo: .62,
  columna: .38,
  columnaCentro: .4,
  jitterAngulo: .06,
  empuje: 22,
  aturde: .3
};

function G(e, t, n, a) {
  let o = W.anillo,
    s = a() * Math.PI * 2,
    c = Array.from({
      length: o
    }, (e, t) => t);
  for (let e = o - 1; e > 0; e--) {
    let t = Math.floor(a() * (e + 1)),
      n = c[e];
    c[e] = c[t], c[t] = n
  }
  let l = c.map((c, l) => {
      let u = s + c / o * Math.PI * 2 + (a() * 2 - 1) * W.jitterAngulo,
        d = n * W.radioAnillo;
      return {
        pos: r(e, {
          x: t.x + i.cos(u) * d,
          z: t.z + i.sin(u) * d
        }),
        radio: n * W.columna,
        cae: W.primeraCaida + l * W.entreColumnas,
        centro: !1
      }
    }),
    u = W.primeraCaida + (o - 1) * W.entreColumnas + W.ultimaPausa;
  return l.push({
    pos: r(e, t),
    radio: n * W.columnaCentro,
    cae: u,
    centro: !0
  }), l
}

function K(e, t) {
  return t < W.avisoDesde || t > e.cae ? 0 : .25 + .75 * ((t - W.avisoDesde) / Math.max(1e-6, e.cae - W.avisoDesde))
}
var q = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uCae;
uniform float uFade;
uniform float uAlpha;
uniform vec4 uColor;
${_}
${h}

const vec3 ORO = vec3(1.0, 0.76, 0.36);
const vec3 DORADO = vec3(1.0, 0.86, 0.52);
const vec3 CREMA = vec3(1.0, 0.96, 0.84);
const vec3 BLANCO = vec3(1.0, 1.0, 0.97);

void main() {
  // el quad va de pie: su eje largo (vUV.x) es lo alto, de abajo (−1) a arriba (1)
  float x = vUV.y;
  float y = vUV.x;
  float h = (y + 1.0) * 0.5;
  float fade = clamp(uFade, 0.0, 1.0);
  // abajo se abre al tocar el piso; arriba se pierde en el cielo
  float abre = 1.0 + 0.6 * exp(-h * 9.0) * uCae;
  float ancho = mix(0.12, 1.0, uCae) * (1.0 - 0.8 * fade) / abre;
  float n = fbm(vec2(x * 3.0 + uSeed, y * 2.0 + uTime * 6.0));
  float estria = smoothstep(0.45, 0.85, noise(vec2(x * 7.0 + uSeed, y * 1.5 + uTime * 9.0)));
  float q = x / max(ancho, 0.02);
  float cuerpo = exp(-q * q * 2.2) * (0.8 + 0.2 * n);
  float nucleo = exp(-q * q * 18.0) * uCae * (1.0 - 0.7 * fade);
  float arriba = 1.0 - smoothstep(0.75, 1.0, h);
  float aviso = (1.0 - uCae) * (0.55 + 0.45 * sin(uTime * 22.0 + uSeed)) * exp(-q * q * 3.0);
  float a = (cuerpo * uCae * (0.7 + 0.3 * estria) + aviso * 0.5) * arriba;
  vec3 col = mix(ORO, DORADO, n);
  col = mix(col, CREMA, smoothstep(0.5, 1.0, cuerpo) * uCae);
  vec3 rgb = col * a * 0.95 + BLANCO * nucleo * arriba * 0.9;
  float aT = clamp(a * 0.85 + nucleo * 0.4, 0.0, 1.0);
  finalColor = vec4(rgb, aT) * uAlpha * uColor;
}
`,
  J = class extends k {
    constructor(e = Math.random() * 50) {
      super(U(0, 0, 0, -1, 1, 1), q, `judgment-column`, `columnaUniforms`, {
        uTime: O(0),
        uSeed: O(e),
        uCae: O(0),
        uFade: O(0),
        uAlpha: O(1)
      })
    }
    draw(e, t, n, r, i) {
      let a = i.alpha > .005 && i.fade < 1;
      if (this.mesh.visible = a, !a) return;
      this.setQuad(U(e, t - n * .5, 0, -1, n * .5, r * .5));
      let o = this.u;
      o.uTime = i.time, o.uCae = i.cae, o.uFade = i.fade, o.uAlpha = i.alpha
    }
  },
  Y = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uRadio;
uniform float uTime;
uniform float uSeed;
uniform float uAviso;
uniform float uLuz;
uniform float uSeVa;
uniform vec4 uColor;
${_}
${h}

const vec3 ORO = vec3(0.95, 0.68, 0.28);
const vec3 DORADO = vec3(1.0, 0.85, 0.5);
const vec3 CREMA = vec3(1.0, 0.95, 0.82);

void main() {
  vec2 d = vUV * uHalf / uRadio;
  float r = length(d);
  float n = fbm(d * 2.6 + uSeed + uTime * 0.6);
  float dentro = 1.0 - smoothstep(0.85, 1.02, r + (n - 0.5) * 0.12);
  float borde = exp(-pow((r - 1.0) / (0.07 + 0.015 * sin(uTime * 9.0 + uSeed)), 2.0)) * (0.6 + 0.4 * n);
  float aviso = uAviso * (dentro * 0.16 * (0.6 + 0.4 * n) + borde * 0.55);
  float luz = uLuz * dentro * (0.35 + 0.65 * (1.0 - r * r)) * (0.75 + 0.25 * n);
  float seVa = smoothstep(uSeVa - 0.2, uSeVa + 0.2, n);
  float a = clamp(aviso + luz * seVa, 0.0, 1.0);
  vec3 col = mix(ORO, DORADO, n);
  col = mix(col, CREMA, smoothstep(0.4, 1.0, 1.0 - r) * uLuz);
  float edge = 1.0 - smoothstep(0.86, 0.99, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(col * a, a) * edge * uColor;
}
`,
  X = class extends R {
    constructor(e = Math.random() * 50) {
      super({
        fragment: Y,
        name: `judgment-floor`,
        uniforms: {
          uHalf: O(1),
          uRadio: O(1),
          uTime: O(0),
          uSeed: O(e),
          uAviso: O(0),
          uLuz: O(0),
          uSeVa: O(0)
        }
      }, 16, 1.25)
    }
    draw(e, t, n, r) {
      if (!this.colocar(e, t, n, (r.aviso > .002 || r.luz > .002) && r.seVa < 1)) return;
      let i = this.u;
      i.uTime = r.time, i.uAviso = r.aviso, i.uLuz = r.luz, i.uSeVa = r.seVa
    }
  },
  Z = {
    oro: 16761946,
    dorado: 16767370,
    crema: 16773844,
    blanco: 16776692,
    casterTint: 16770728,
    motas: [16773844, 16767370, 16761946, 16776692]
  },
  Q = {
    alto: 520,
    apaga: .42,
    seVa: .9,
    cielo: 210
  },
  te = class extends j {
    columnas;
    pisos;
    cielo = this.pieza(M(Z.dorado, !0));
    cieloNucleo = this.pieza(M(Z.crema, !0));
    luz;
    cayoEn;
    soltoEn = -1;
    ahogoEn = -1;
    accMotas = 0;
    constructor(e, t) {
      super(e, t), this.luz = this.pieza(new I(e, t.caster, {
        halo: Z.oro,
        nucleo: Z.crema,
        sombra: 788741
      }, L.casi)), this.columnas = t.columnas.map(() => this.pieza(new J)), this.pisos = t.columnas.map(() => this.pieza(new X)), this.cayoEn = t.columnas.map(() => -1), e.fx.floor.addChild(...this.pisos.map(e => e.mesh)), e.fx.world.addChild(...this.columnas.map(e => e.mesh), this.cielo, this.cieloNucleo), this.caster.flashTint(Z.casterTint, W.invocacion + .1)
    }
    alFase(e) {
      e.nombre === `suelta` ? (this.soltoEn = this.time, this.luz.soltar()) : e.nombre === `ahogo` ? (this.ahogoEn = this.time, this.luz.cortar()) : e.nombre === `caida` && e.en ? this.caer(e.en) : e.nombre === `golpe` && e.a && e.a.flashTint(Z.crema, .3)
    }
    dibujar(e) {
      let t = this.luz.update(e);
      if (this.ahogoEn >= 0) {
        for (let e of this.columnas) e.hide();
        for (let e of this.pisos) e.hide();
        return this.cielo.visible = !1, this.cieloNucleo.visible = !1, !t
      }
      let n = this.regla;
      if (this.soltoEn < 0) return this.luz.cargar(.3 + .7 * m(n.t / W.invocacion)), this.motasQueSuben(e), !1;
      let r = !1;
      for (let [e, t] of n.columnas.entries()) r = this.dibujarColumna(e, t.columna, n.t) || r;
      let i = this.dibujarCielo();
      return !r && !i && !t
    }
    dibujarColumna(e, t, n) {
      let r = this.ctx.fx.camX,
        i = this.columnas[e],
        o = this.pisos[e];
      if (!i || !o) return !1;
      let s = a(t.pos.x, t.pos.z, r),
        c = Math.abs(a(t.pos.x + 10, t.pos.z, r).sx - s.sx) / 10,
        l = t.radio * 2 * c * (t.centro ? 1.1 : 1),
        u = Q.alto * s.scale,
        d = this.cayoEn[e] ?? -1;
      if (d < 0) {
        let a = K(t, n);
        return i.draw(s.sx, s.sy, u, l, {
          time: this.time + e,
          cae: 0,
          fade: 0,
          alpha: .55 * a
        }), o.draw(t.pos, t.radio, r, {
          time: this.time,
          aviso: a,
          luz: 0,
          seVa: 0
        }), !0
      }
      let f = this.time - d,
        h = m(f / Q.apaga),
        g = p(m(f / .04));
      i.draw(s.sx, s.sy, u, l, {
        time: this.time + e,
        cae: g,
        fade: h * h,
        alpha: 1
      });
      let _ = m((f - .15) / Q.seVa);
      return o.draw(t.pos, t.radio, r, {
        time: this.time,
        aviso: 0,
        luz: 1 - .3 * h,
        seVa: _
      }), _ < 1 || h < 1
    }
    dibujarCielo() {
      let e = this.regla,
        t = this.cayoEn.every(e => e >= 0) ? Math.max(...this.cayoEn) : -1,
        n = t >= 0 ? m((this.time - t) / .3) : 0;
      if (n >= 1) return this.cielo.visible = !1, this.cieloNucleo.visible = !1, !1;
      let r = p(m((this.time - this.soltoEn) / .25)),
        i = F(this.ctx.fx.camX, e.centro, Q.cielo),
        a = .88 + .12 * Math.sin(this.time * 18);
      return N(this.cielo, i.x, i.y, e.radio * 1.6 * i.scale * r * a, .45 * r * (1 - n)), N(this.cieloNucleo, i.x, i.y, e.radio * .5 * i.scale * r, .7 * r * (1 - n)), !0
    }
    caer(e) {
      let t = this.regla,
        n = t.columnas.findIndex((t, n) => (this.cayoEn[n] ?? 0) < 0 && t.columna.pos.x === e.x && t.columna.pos.z === e.z);
      if (n < 0) return;
      this.cayoEn[n] = this.time;
      let r = t.columnas[n]?.columna;
      if (!r) return;
      let i = F(this.ctx.fx.camX, e, 0),
        a = i.scale;
      r.centro ? (this.luz.impactar(e, 18, t.pego), this.ctx.fx.shake(t.pego ? 9 : 6.5, .3)) : this.ctx.fx.shake(2.4, .08), this.ctx.fx.particles.burst(r.centro ? 26 : 10, () => {
        let e = D(0, Math.PI * 2),
          t = D(60, r.centro ? 260 : 160) * a;
        return {
          texture: g().spark,
          x: i.x,
          y: i.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .4 - D(40, 160) * a,
          gravity: 320 * a,
          drag: 1.6,
          life: D(.3, .55),
          scaleFrom: .13 * a,
          scaleTo: .02 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: E(Z.motas),
          blend: `normal`,
          stretch: 1.8,
          faceVelocity: !0,
          depthScale: a
        }
      })
    }
    motasQueSuben(e) {
      this.accMotas += e * 18;
      let t = this.caster,
        n = t.depthScale,
        r = A(t) * n;
      for (; this.accMotas >= 1;) {
        --this.accMotas;
        let e = t.feetScreenPoint;
        this.ctx.fx.particles.spawn({
          texture: g().glow,
          x: e.x + D(-1, 1) * r * .8,
          y: e.y - D(0, .4) * r,
          vx: D(-4, 4) * n,
          vy: -D(50, 110) * n,
          drag: .6,
          life: D(.4, .7),
          scaleFrom: .08 * n,
          scaleTo: .02 * n,
          alphaFrom: .9,
          alphaTo: 0,
          tint: E(Z.motas),
          blend: `normal`,
          depthScale: n
        })
      }
    }
  },
  ne = class extends P {
    centro;
    radio;
    columnas;
    end;
    ahogada = !1;
    pego = !1;
    suelta = !1;
    golpeados = new Set;
    constructor(t, n, r, i) {
      super(t, n, r), this.centro = i, this.radio = r.radio ?? 80, this.columnas = G(e(t), i, this.radio, d(t).siguiente).map(e => ({
        columna: e,
        cayo: !1
      })), this.end = V(this.columnas.map(e => e.columna)), n.faceTowardWorld(i), n.playOnce(`Charge`, `Shoot`, `Attack`), n.lockControl(!0), x(t).add(this)
    }
    amenazaPara(e, t = 0) {
      if (this.ahogada || this.t < W.avisoDesde || this.golpeados.has(e) || !b(this.ctx, this.caster).includes(e)) return null;
      let n = s.bodyRadius + l(e) + t,
        r = 1 / 0;
      for (let t of this.columnas) !t.cayo && B(t.columna, e.pos, n) && (r = Math.min(r, t.columna.cae - this.t));
      if (r === 1 / 0) return null;
      let i = this.columnas.reduce((e, t) => Math.max(e, c(this.centro, t.columna.pos) + t.columna.radio), 0),
        a = S(this.centro, i + n, e.pos, u(this.caster.pos, this.centro));
      return a ? {
        salidas: a,
        falta: Math.max(0, r)
      } : null
    }
    update(e) {
      // Quick Draw: only the summoning (before the columns are released) runs faster
      if (this.t += e * (this.suelta ? 1 : window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1), !this.suelta) {
        if (this.cortadoEnElAviso) return this.ahogada = !0, this.emitirFase(`ahogo`), this.liberar(), !0;
        this.t >= W.invocacion && (this.suelta = !0, this.liberar(), this.emitirFase(`suelta`, {
          en: this.centro
        }))
      }
      for (let e of this.columnas) !e.cayo && this.t >= e.columna.cae && this.caer(e);
      return this.columnas.every(e => e.cayo)
    }
    destroy() {
      x(this.ctx).delete(this), super.destroy()
    }
    caer(e) {
      e.cayo = !0;
      let t = e.columna,
        n = b(this.ctx, this.caster).filter(e => !e.isInvulnerable && o(`proyectil`, e.estado) > 0).map(v);
      for (let e of z(t, n, s.bodyRadius, this.golpeados)) {
        this.golpeados.add(e);
        let n = y(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `proyectil`,
          knockback: W.empuje,
          stun: W.aturde
        }, t.pos);
        n && n.dano > 0 && (this.pego = !0, this.emitirFase(`golpe`, {
          a: e,
          en: t.pos,
          dano: n.dano
        }))
      }
      this.emitirFase(`caida`, {
        en: t.pos
      })
    }
  };

function $(e, t, n, r, i) {
  let a = new ne(e, t, n, H(e, t, n, r));
  return i?.(a), f(e).add(a), !0
}
var re = {
  ...n,
  cast: (e, t, n, r) => $(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= w(e) + (e.radio ?? 80) * .5,
    lead: () => W.primeraCaida
  },
  cast: (e, t, n, r) => $(e, t, n, r, t => e.fx.add(new te(e, t))),
  indicator: {
    draw(e, {
      ctx: t,
      caster: n,
      move: r,
      cursor: i,
      toCursor: a
    }) {
      let o = H(t, n, r, i);
      e.rangeCircle(n.pos, w(r)), e.target(o, C(n.pos, o, a), r.radio ?? 80, {
        gap: 0,
        fill: .24
      }), e.feetRing(n, C(n.pos, o, a))
    },
    wouldHit(e) {
      return ee(e, `proyectil`, H(e.ctx, e.caster, e.move, e.cursor), (e.move.radio ?? 80) + s.bodyRadius * T.bodyShare, !0)
    }
  }
};
export {
  re as
  default
};
