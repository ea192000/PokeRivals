/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { prDarkVoid as e, $a as t } from "/js/rules/regions.js";
import { Xi as n, zi as r, Ri as i } from "/js/rules/regions.js";
import { gt as a, n as o, o as s, t as c } from "/js/game/curves.js";
import { o as l, t as u, u as d } from "/js/game/textures.js";
import { Q as f, x as p, $ as m } from "/js/game/curves.js";
import { p as h, y as g, v as _ } from "/js/game/index.js";
import { n as v, t as y } from "/js/effects/range.js";
import { t as b } from "/js/game/visual-random.js";
import { r as x } from "/js/game/shader-mesh.js";
import { i as S } from "/js/effects/beam-shared.js";
import { t as C } from "/js/rules/rule-visual.js";
import { t as w } from "/js/rules/phase-rule.js";
import { r as T } from "/js/effects/orb-shared.js";
import { i as E, r as D, t as O } from "/js/effects/dark-fist.js";
import { i as k } from "/js/effects/yawn-visual.js";
import { t as A } from "/js/effects/floor-disc.js";
var j = {
  carga: .6,
  abre: 1
};

function M(e, t, n, i) {
  return i === `suelo` && r(e, n) <= t
}

function N(e, n, r, i) {
  return h(t(e), n.pos, i, [], y(r) || 200, 0)
}
var P = class extends w {
    radio;
    fase = `carga`;
    fin = null;
    centro;
    tAbierta = 0;
    dormidos = [];
    lastAim;
    vigilados = [];
    constructor(e, t, n, r) {
      super(e, t, n), this.radio = n.radio ?? 67, this.lastAim = r, this.centro = N(e, t, n, r), t.faceTowardWorld(this.centro), t.playOnce(`Charge`, `Attack`, `Shoot`), t.lockControl(!0), g(e).add(this)
    }
    get apertura() {
      return Math.min(1, this.tAbierta / j.abre)
    }
    amenazaPara(e, t = 0) {
      if (this.fase !== `abre`) return null;
      let n = this.vigilados.find(t => t.quien === e);
      if (!n || n.salvado || e.isAsleep) return null;
      let r = this.radio + t;
      if (!M(this.centro, r, e.pos, e.estado)) return null;
      let a = _(this.centro, r, e.pos, i(this.caster.pos, this.centro));
      return a ? {
        salidas: a,
        falta: Math.max(0, j.abre - this.tAbierta)
      } : null
    }
    update(e) {
      // Quick Draw: only the windup clock runs faster
      switch (this.t += e * (this.fase === `carga` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? (this.liberar(), this.terminar(`ahogo`)) : (this.apuntar(), this.t >= j.carga && this.abrir(), !1);
        case `abre`:
          return this.tAbierta += e, this.vigilar(), this.tAbierta < j.abre ? !1 : (this.cerrar(), !0);
        case `fin`:
          return !0
      }
    }
    destroy() {
      g(this.ctx).delete(this), super.destroy()
    }
    apuntar() {
      let e = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = e, this.centro = N(this.ctx, this.caster, this.move, e);
      let t = v(this.caster.pos, this.centro, n(this.caster.direction));
      this.caster.faceTowardWorld({
        x: this.caster.x + t.x * 50,
        z: this.caster.z + t.z * 50
      })
    }
    abrir() {
      this.fase = `abre`, this.tAbierta = 0;
      for (let e of m(this.ctx, this.caster)) this.vigilados.push({
        quien: e,
        esquivaAntes: e.dashCooldown,
        salvado: !1
      });
      this.liberar(), this.emitirFase(`abre`, {
        en: this.centro
      })
    }
    vigilar() {
      for (let e of this.vigilados) {
        if (e.salvado) continue;
        let t = e.quien,
          n = k(e.esquivaAntes, t.dashCooldown);
        e.esquivaAntes = t.dashCooldown, (!t.isAlive || t.isRetired || n || t.estado !== `suelo`) && (e.salvado = !0, t.isAlive && !t.isRetired && this.emitirFase(`salva`, {
          a: t,
          en: t.pos
        }))
      }
    }
    cerrar() {
      for (let e of this.vigilados) {
        let t = e.quien;
        t.__statusFrom = this.caster;
        e.salvado || t.isInvulnerable || t.isAsleep || !M(this.centro, this.radio, t.pos, t.estado) || p(this.ctx, t, void 0, this.caster) && (this.dormidos.push(t), this.emitirFase(`duerme`, {
          a: t,
          en: t.pos
        }));
        t.__statusFrom = null
      }
      this.emitirFase(`cierra`, {
        en: this.centro
      }), this.terminar(this.dormidos.length > 0 ? `duerme` : `vacia`)
    }
    terminar(e) {
      return this.fin = e, this.fase = `fin`, e === `ahogo` && this.emitirFase(`ahogo`, {
        en: this.centro
      }), !0
    }
  },
  F = {
    ceniza: 9212574,
    gris: 4869720,
    casterTint: 2763828
  },
  I = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uRadio;
uniform float uTime;
uniform float uSeed;
uniform float uOpen;
uniform float uCierra;
uniform float uSeVa;
uniform float uMarca;
uniform vec4 uColor;
${d}
${l}

const vec3 NEGRO = vec3(0.012, 0.012, 0.018);
const vec3 HONDO = vec3(0.04, 0.042, 0.055);
const vec3 GRIS = vec3(0.29, 0.31, 0.35);
const vec3 CENIZA = vec3(0.55, 0.57, 0.62);

void main() {
  vec2 d = vUV * uHalf / uRadio;
  // domain warp: las lenguas de la tinta
  vec2 w = d + 0.22 * vec2(fbm(d * 2.2 + uSeed + uTime * 0.25), fbm(d * 2.2 - uSeed - uTime * 0.2)) - 0.11;
  float r = length(w);
  float ang = atan(w.y, w.x);
  float lenguas = 0.12 * (fbm(vec2(ang * 1.6, uTime * 0.4) + uSeed) - 0.5);
  float hasta = uOpen * (1.0 - uCierra) + lenguas * uOpen;
  float tinta = 1.0 - smoothstep(hasta - 0.08, hasta, r);
  // adentro: un hondo más negro y volutas gris frías que giran despacio
  float giro = uTime * 0.6;
  vec2 q = mat2(cos(giro), -sin(giro), sin(giro), cos(giro)) * d;
  float voluta = smoothstep(0.58, 0.82, fbm(q * 3.2 + uSeed * 1.3)) * (1.0 - smoothstep(0.0, hasta, r)) * 0.55;
  vec3 col = mix(HONDO, NEGRO, smoothstep(0.0, hasta * 0.7, hasta - r));
  col = mix(col, GRIS, voluta);
  float a = tinta * 0.94;
  // el borde de la tinta, en ceniza fría y roto
  float borde = exp(-pow((r - hasta) / (0.045 + 0.03 * fbm(vec2(ang * 3.0, uTime))), 2.0)) * step(0.02, hasta);
  // el radio real que duerme, apenas marcado y respirando
  float marca = exp(-pow((length(d) - 1.0) / (0.05 + 0.012 * sin(uTime * 6.0)), 2.0)) * uMarca * (1.0 - uCierra);
  float seVa = smoothstep(uSeVa - 0.18, uSeVa + 0.18, fbm(d * 3.0 + uSeed));
  vec3 rgb = col * a;
  float aB = clamp(borde * 0.7 + marca * 0.45, 0.0, 1.0);
  rgb = rgb * (1.0 - aB) + mix(GRIS, CENIZA, borde) * aB;
  float aT = (aB + a * (1.0 - aB)) * seVa;
  float edge = 1.0 - smoothstep(0.86, 0.99, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(rgb * seVa, aT) * edge * uColor;
}
`,
  L = class extends A {
    constructor(e = Math.random() * 50) {
      super({
        fragment: I,
        name: `dark-void-stain`,
        uniforms: {
          uHalf: x(1),
          uRadio: x(1),
          uTime: x(0),
          uSeed: x(e),
          uOpen: x(0),
          uCierra: x(0),
          uSeVa: x(0),
          uMarca: x(0)
        }
      }, 24, 1.35)
    }
    draw(e, t, n, r) {
      if (!this.colocar(e, t, n, r.seVa < 1 && (r.open > .002 || r.marca > .002))) return;
      let i = this.u;
      i.uTime = r.time, i.uOpen = r.open, i.uCierra = r.cierra, i.uSeVa = r.seVa, i.uMarca = r.marca
    }
  },
  R = {
    colapsa: .22,
    seVa: .8,
    humo: 30
  },
  z = class extends C {
    mancha = this.pieza(new L);
    abrioEn = -1;
    cerroEn = -1;
    ahogada = !1;
    acc = 0;
    accCarga = 0;
    constructor(e, t) {
      super(e, t), e.fx.floor.addChild(this.mancha.mesh), this.caster.flashTint(F.casterTint, j.carga + .1)
    }
    alFase(e) {
      if (e.nombre === `abre`) this.abrioEn = this.time, this.ctx.fx.flash(0, .12, .12);
      else if (e.nombre === `ahogo`) {
        this.ahogada = !0;
        let e = this.caster.feetScreenPoint;
        E(this.ctx.fx.particles, {
          x: e.x,
          y: e.y - 10,
          escala: this.caster.depthScale,
          cantidad: 8,
          dispersion: 30 * this.caster.depthScale
        })
      } else if (e.nombre === `cierra`) this.cerroEn = this.time, this.ctx.fx.shake(this.regla.dormidos.length > 0 ? 5 : 2.5, .18), this.regla.dormidos.length > 0 && this.ctx.fx.flash(0, .2, .16);
      else if (e.nombre === `duerme` && e.a) {
        let t = e.a;
        t.flashTint(O.sunk, .4);
        let n = t.spriteScreenCenter,
          r = t.depthScale;
        E(this.ctx.fx.particles, {
          x: n.x,
          y: n.y,
          escala: r,
          cantidad: 14,
          dispersion: S(t) * r * 1.2,
          tamano: 1.3
        })
      } else if (e.nombre === `salva` && e.a) {
        let t = e.a.feetScreenPoint,
          n = e.a.depthScale;
        this.ctx.fx.particles.burst(6, () => ({
          texture: u().puff,
          x: t.x + b(-10, 10) * n,
          y: t.y,
          vx: b(-30, 30) * n,
          vy: -b(20, 50) * n,
          drag: 2,
          life: b(.35, .5),
          scaleFrom: .1 * n,
          scaleTo: .24 * n,
          alphaFrom: .6,
          alphaTo: 0,
          tint: F.gris,
          rotation: b(0, 6.28),
          rotationSpeed: b(-1, 1),
          depthScale: n
        }))
      }
    }
    dibujar(e) {
      if (this.ahogada) return this.mancha.hide(), !0;
      let t = this.regla,
        n = this.ctx.fx.camX;
      if (this.abrioEn < 0) {
        let r = c(t.t / j.carga);
        return this.mancha.draw(t.centro, t.radio, n, {
          time: this.time,
          open: .12 * s(r),
          cierra: 0,
          seVa: 0,
          marca: .4 * r
        }), this.humoDelLanzador(e, r), !1
      }
      if (this.cerroEn < 0) {
        let r = .15 + .85 * s(t.apertura);
        return this.mancha.draw(t.centro, t.radio, n, {
          time: this.time,
          open: r,
          cierra: 0,
          seVa: 0,
          marca: 1
        }), this.humoDeLaMancha(e, r), !1
      }
      let r = this.time - this.cerroEn,
        i = o(c(r / R.colapsa)) * .7,
        a = c((r - R.colapsa * .5) / R.seVa);
      return this.mancha.draw(t.centro, t.radio, n, {
        time: this.time,
        open: 1,
        cierra: i,
        seVa: a,
        marca: 0
      }), a >= 1
    }
    humoDelLanzador(e, t) {
      this.accCarga += e * (14 + 30 * t);
      let n = this.caster,
        r = n.depthScale;
      for (; this.accCarga >= 1;) {
        --this.accCarga;
        let e = n.feetScreenPoint;
        D(this.ctx.fx.particles, e.x, e.y, r, 1, S(n) * r * 1.2)
      }
    }
    humoDeLaMancha(e, t) {
      let n = this.regla;
      for (this.acc += e * R.humo; this.acc >= 1;) {
        --this.acc;
        let e = b(0, Math.PI * 2),
          r = Math.sqrt(Math.random()) * n.radio * t * .9,
          i = T(this.ctx.fx.camX, {
            x: n.centro.x + Math.cos(e) * r,
            z: n.centro.z + Math.sin(e) * r
          }, 0);
        D(this.ctx.fx.particles, i.x, i.y, i.scale, 1, 8 * i.scale)
      }
    }
  };

function B(e, t, n, r, i) {
  let o = new P(e, t, n, r);
  return i?.(o), a(e).add(o), !0
}
var V = {
  ...e,
  cast: (e, t, n, r) => B(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= y(e) && !n.isAsleep
  },
  cast: (e, t, n, r) => B(e, t, n, r, t => e.fx.add(new z(e, t))),
  indicator: {
    draw(e, {
      ctx: t,
      caster: n,
      move: r,
      cursor: i,
      toCursor: a
    }) {
      e.rangeCircle(n.pos, y(r)), e.target(N(t, n, r, i), a, r.radio ?? 67, {
        gap: 0,
        fill: .22
      }), e.feetRing(n, a)
    },
    wouldHit(e) {
      let t = N(e.ctx, e.caster, e.move, e.cursor);
      return f(e.ctx, e.caster).some(n => !n.isInvulnerable && !n.isAsleep && M(t, e.move.radio ?? 67, n.pos, n.estado))
    }
  }
};
export {
  V as
  default
};
