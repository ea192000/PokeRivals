import { Pi as e } from "/js/rules/regions.js";
import { J as t } from "/js/game/index.js";
import { ja as n, Ui as r, uo as i, Xi as a, ea as PRdur } from "/js/rules/regions.js";
import { Gt as o } from "/js/game/curves.js";
import { S as subirEtapa } from "/js/game/curves.js";
import { gt as s, l as c, o as l } from "/js/game/curves.js";
import { J as u, v as d, $ as f } from "/js/game/curves.js";
import { n as p } from "/js/effects/projectiles.js";
import { n as m, t as h } from "/js/effects/range.js";
import { a as g, n as _ } from "/js/game/stream.js";
import { s as v, n as y, o as b } from "/js/game/indicator-shapes.js";
import { t as x } from "/js/game/floor-shapes.js";
import { O as S, k as C } from "/js/rules/rules.js";
import { n as w } from "/js/effects/flamethrower-shared.js";
import { t as T } from "/js/effects/target-center.js";
import { t as E } from "/js/rules/rule-visual.js";
import { t as D } from "/js/rules/phase-rule.js";
import { i as O, n as k, r as A } from "/js/effects/poison-sting-shared.js";
var j = {
    carga: e.corto,
    giroMax: 7,
    intervalo: .16,
    recupera: .12,
    aturdimiento: .12
  },
  M = {
    "bullet-seed": {
      empuje: 5
    },
    "icicle-spear": {
      empuje: 7
    },
    "scale-shot": {
      empuje: 8,
      // Stage rebalance (12/12/2026): both changes last the standard medium duration (they were 10 s and 8 s)
      alFinal: [{
        stat: `velocidad`,
        etapas: 1,
        segundos: PRdur.media
      }, {
        stat: `defensa`,
        etapas: -1,
        segundos: PRdur.media
      }]
    },
    "rock-blast": {
      empuje: 11
    }
  },
  N = {
    velocidad: 640,
    alcance: 200,
    radio: 8
  };

function P(e) {
  return t(e)
}

function F(e, t = j.intervalo) {
  return Math.max(0, e) * t
}

function I(e, t = j.intervalo, n = j.recupera) {
  return F(Math.max(1, e) - 1, t) + n
}
var L = class extends D {
    perfil;
    velocidad;
    alcance;
    radio;
    golpes;
    proyectiles;
    fase = `carga`;
    dir;
    tDisparo = 0;
    lastAim;
    salidos = 0;
    constructor(e, t, n, r) {
      super(e, t, n);
      let i = M[n.id];
      if (!i) throw Error(window.PR_CONSOLA.texto(`noEsRafaga`, [n.id]));
      this.perfil = i, this.velocidad = n.velocidad ?? N.velocidad, this.alcance = n.alcance ?? N.alcance, this.radio = n.radio ?? N.radio, this.golpes = (sorteo => window.__PR_PASIVAS_COMBATE?.alMaximo?.(t, 5, sorteo) ?? sorteo)(P(o(e).siguiente())), this.dir = m(t.pos, r, a(t.direction)), this.lastAim = r, this.proyectiles = Array.from({
        length: this.golpes
      }, (e, r) => ({
        i: r,
        estado: `espera`,
        origen: t.pos,
        pos: t.pos,
        t: 0,
        blanco: null,
        dano: 0,
        salioEn: -1,
        terminoEn: -1,
        info: {
          owner: t,
          move: n,
          pos: t.pos,
          vel: {
            x: 0,
            z: 0
          },
          radio: this.radio
        }
      })), t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Shoot`, `Attack`)
    }
    get vuelo() {
      return O(this.velocidad, this.alcance)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? this.ahogar() : (this.apuntar(e), c(this.t, 0, j.carga) >= 1 && this.empezar(), !1);
        case `dispara`:
          return this.tDisparo += e, this.disparar(), this.volar(e), this.tDisparo >= I(this.golpes) && (this.liberar(), this.fase = `vuelan`), this.terminarSiNoQueda();
        case `vuelan`:
          return this.tDisparo += e, this.volar(e), this.terminarSiNoQueda();
        case `fin`:
          return !0
      }
    }
    destroy() {
      super.destroy();
      for (let e of this.proyectiles) p(this.ctx).delete(e.info)
    }
    apuntar(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = g(this.dir, m(this.caster.pos, t, this.dir), j.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    ahogar() {
      this.fase = `fin`, this.liberar();
      for (let e of this.proyectiles) e.estado = `nunca`;
      return this.emitirFase(`ahogo`), !0
    }
    empezar() {
      this.fase = `dispara`, this.tDisparo = 0, this.emitirFase(`sale`, {
        en: this.caster.pos
      })
    }
    // Each shot also sends the per-piece sound (`sonido-pieza`, listened to in ensayo-*.js for the volleys listed there)
    disparar() {
      for (; this.salidos < this.golpes && this.tDisparo >= F(this.salidos);) {
        let e = this.proyectiles[this.salidos];
        if (this.salidos++, !e) continue;
        if (!this.caster.isAlive || this.caster.isRetired) {
          e.estado = `nunca`;
          continue
        }
        let t = this.tDisparo - F(e.i);
        e.estado = `vuela`, e.origen = _(this.caster.pos, this.dir), e.t = t, e.pos = k(e.origen, this.dir, this.velocidad, this.alcance, e.t), e.salioEn = this.t - t, e.info.pos = e.pos, e.info.vel = {
          x: this.dir.x * this.velocidad,
          z: this.dir.z * this.velocidad
        }, p(this.ctx).add(e.info), this.caster.playOnce(`Shoot`, `Attack`), this.emitirFase(`dispara`, {
          en: e.origen
        }), this.emitirFase(`sonido-pieza`)
      }
    }
    volar(e) {
      for (let t of this.proyectiles) {
        if (t.estado !== `vuela`) continue;
        let n = t.t;
        t.t += e;
        let a = f(this.ctx, this.caster).filter(e => r(`proyectil`, e.estado) > 0 && !e.isInvulnerable).map(u),
          o = A(t.origen, this.dir, this.velocidad, this.alcance, n, Math.min(t.t, this.vuelo), a, this.radio + i.bodyRadius);
        t.pos = o ? o.at : k(t.origen, this.dir, this.velocidad, this.alcance, t.t), t.info.pos = t.pos, o ? this.golpear(t, o.id) : t.t >= this.vuelo && this.terminar(t, `disipa`)
      }
    }
    golpear(e, t) {
      let n = this.move,
        r = d(this.ctx, this.caster, t, {
          moveId: n.id,
          poder: n.poder,
          clase: n.clase,
          tipo: n.tipo,
          contacto: `proyectil`,
          knockback: this.perfil.empuje,
          stun: j.aturdimiento
        }, e.origen);
      e.blanco = t, e.dano = r?.dano ?? 0, this.terminar(e, `golpe`)
    }
    terminar(e, t) {
      e.estado = t, e.terminoEn = this.t, p(this.ctx).delete(e.info), this.emitirFase(t, {
        en: e.pos,
        ...e.blanco ? {
          a: e.blanco,
          dano: e.dano
        } : {}
      })
    }
    terminarSiNoQueda() {
      return this.fase === `dispara` || this.proyectiles.some(e => e.estado === `vuela` || e.estado === `espera`) ? !1 : (this.fase = `fin`, this.cambiosAlFinal(), !0)
    }
    // Scale Shot: once the volley is over, if any scale hit, the user changes its own stats
    cambiosAlFinal() {
      let c = this.caster;
      if (!this.perfil.alFinal || !c.isAlive || !this.proyectiles.some(p => p.dano > 0)) return;
      for (let b of this.perfil.alFinal) subirEtapa(this.ctx, c, b.stat, b.etapas, b.segundos)
    }
  },
  R = .07,
  z = 6,
  B = .25,
  V = class extends E {
    altura = 16;
    boca;
    salidos = new Set;
    cerrados = new Set;
    ahogadoEn = -1;
    ultimoFin = -1;
    constructor(e, t) {
      super(e, t), this.boca = t.caster.pos
    }
    get cuantos() {
      return this.regla.golpes
    }
    alFase(e) {
      e.nombre === `ahogo` && (this.ahogadoEn = this.time)
    }
    dibujar(e) {
      if (this.time > z) return !0;
      let t = this.regla,
        {
          boca: n,
          altura: r
        } = w(this.caster, t.dir, this.ctx.fx.camX);
      if (this.boca = n, this.altura = r, this.ahogadoEn >= 0) {
        let n = c(this.time - this.ahogadoEn, 0, B);
        for (let r of t.proyectiles) this.dibujarEnTanda(r, {
          ...this.lugarEnTanda(r.i, t.golpes),
          forma: 1 - n
        }, e);
        return this.despues(e), n >= 1
      }
      for (let n of t.proyectiles) this.dibujarUno(n, e);
      return this.despues(e), t.fase === `fin` && (this.ultimoFin < 0 && (this.ultimoFin = this.time), this.time - this.ultimoFin >= this.cola)
    }
    dibujarUno(e, t) {
      let n = this.regla;
      if (e.estado === `espera`) {
        let r = l(c(this.time, e.i * .035, j.carga));
        this.dibujarEnTanda(e, {
          ...this.lugarEnTanda(e.i, n.golpes),
          forma: r
        }, t);
        return
      }
      if (e.estado === `vuela`) {
        let r = this.enPantalla(e.pos),
          i = l(Math.min(1, e.t / R)),
          a = this.lugarEnTanda(e.i, n.golpes),
          o = i >= 1 ? r : {
            ...r,
            x: a.x + (r.x - a.x) * i,
            y: a.y + (r.y - a.y) * i
          };
        this.salidos.has(e.i) || (this.salidos.add(e.i), this.alSalir(e, a)), this.dibujarEnVuelo(e, o, t);
        return
      }
      if (this.cerrados.has(e.i) || (this.cerrados.add(e.i), this.esconder(e), e.estado === `nunca`)) return;
      let r = e.estado === `golpe` ? e.blanco ?? void 0 : void 0,
        i = r ? T(r) : null,
        a = i ? {
          ...this.enPantalla(i.en, i.altura),
          en: i.en,
          blanco: r,
          dano: e.dano > 0
        } : {
          ...this.enPantalla(e.pos),
          en: e.pos,
          blanco: r,
          dano: e.dano > 0
        };
      e.estado === `golpe` ? this.alGolpear(e, a) : this.alDisipar(e, a)
    }
    enPantalla(e, t = this.altura) {
      let r = this.ctx.fx.camX,
        i = n(e.x, e.z, r),
        a = this.regla.dir,
        o = n(e.x + a.x * 40, e.z + a.z * 40, r),
        s = Math.atan2(o.sy - i.sy, o.sx - i.sx),
        c = Math.max(.3, Math.min(1, Math.hypot(o.sx - i.sx, o.sy - i.sy) / (40 * i.scale))),
        l = Math.cos(s),
        u = Math.sin(s);
      return {
        x: i.sx,
        y: i.sy - t * i.scale,
        s: i.scale,
        ax: l,
        ay: u,
        nx: u,
        ny: -l,
        ang: s,
        acorte: c
      }
    }
    despues(e) {}
  },
  H = (e, t, n, r, i) => {
    let a = new L(e, t, n, C(e, t, n, r));
    return i?.(a), s(e).add(a), !0
  },
  U = {
    cast: (e, t, n, r) => H(e, t, n, r),
    bot: {
      wants: (e, {
        d: t
      }) => t <= h(e) * .8,
      alcanzaAire: !0
    }
  },
  W = {
    motas: 5,
    seguras: 2,
    desde: 30,
    paso: 9,
    radio: 3.2,
    llena: .9,
    apagada: .32
  };

function G(e, t, n) {
  let r = Math.max(0, Math.min(1, n)),
    i = n => Math.round((e >> n & 255) + ((t >> n & 255) - (e >> n & 255)) * r);
  return i(16) << 16 | i(8) << 8 | i(0)
}

function K(e, t, n, r) {
  let i = W,
    a = G(y.rangeEdge, y.hitEdge, e.hitK);
  for (let o = 0; o < i.motas; o++) {
    let s = i.desde + o * i.paso;
    if (s > r - i.radio) break;
    x(e.graphics, {
      x: t.x + n.x * s,
      z: t.z + n.z * s
    }, i.radio, e.cam, a, o < i.seguras ? i.llena : i.apagada)
  }
}
var q = {
  draw(e, t) {
    let n = S(t, t.facing),
      r = h(t.move);
    e.arrow(t.caster.pos, n, r, b(t.move.radio ?? 8)), K(e, t.caster.pos, n, r)
  },
  wouldHit(e) {
    let t = (e.move.radio ?? 8) + i.bodyRadius;
    return v(e, `proyectil`, e.caster.pos, S(e, e.toCursor), h(e.move), () => t)
  }
};

function J(e) {
  return {
    cast: (t, n, r, i) => H(t, n, r, i, n => t.fx.add(new e(t, n))),
    indicator: q
  }
}
export {
  U as n, V as r, J as t
};