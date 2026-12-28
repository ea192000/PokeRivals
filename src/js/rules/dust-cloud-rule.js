// ea as PRdur: standard stage durations
import {
  Sa as e,
  xa as t,
  zi as n,
  ea as PRdur
} from "/js/rules/regions.js";
import {
  $ as r,
  S as i,
  b as a,
  ht as o,
  x as s,
  y as c,
  yt as l
} from "/js/game/curves.js";
var u = {
  sacude: .3,
  vuelo: .45,
  activa: 3.5,
  apaga: .8
};

function d(e, t) {
  return e >= 0 ? e < t.sacude ? `sacude` : e < t.sacude + t.vuelo ? `vuelo` : e < t.sacude + t.vuelo + t.activa ? `nube` : e < t.sacude + t.vuelo + t.activa + t.apaga ? `apaga` : `fin` : `fin`
}

function f(e) {
  return e.includes(`grass`)
}

function estadoGolpePolvo(e) {
  return window.__PR_CLIMA?.estadoParaGolpe?.(e) ?? e.estado
}
function p(e, t, r, i, a) {
  return i === `suelo` && !f(a) && n(e, r) <= t
}
var m = {
  sacude: .26,
  vuelo: .5,
  activa: 3.5,
  apaga: 1,
  etapas: -2,
  // Cotton Spore: standard high stage duration (same 10 s as before)
  segundos: PRdur.alta
};

function h(e) {
  return f(e)
}

function g(e, t, r, i, a) {
  return i === `suelo` && !h(a) && n(e, r) <= t
}
var _ = {
  sacude: .3,
  vuelo: .45,
  activa: 3,
  apaga: .8
};

function v(t) {
  return f(t) || !e(t)
}

function y(e, t, r, i, a) {
  return i === `suelo` && !v(a) && n(e, r) <= t
}
var b = {
  sacude: .3,
  vuelo: .45,
  activa: 3,
  apaga: .8
};

function x(e) {
  return f(e) || !t(e)
}

function S(e, t, r, i, a) {
  return i === `suelo` && !x(a) && n(e, r) <= t
}
var C = {
    "sleep-powder": {
      tiempos: u,
      radioPorDefecto: 40,
      inmune: e => f(e.tipos),
      // Gravity: Fly/Bounce count as grounded for the powder (estadoParaGolpe)
      alcanza: (e, t, n) => p(e, t, n.pos, estadoGolpePolvo(n), n.tipos),
      aplicar: (e, t) => s(e, t)
    },
    "stun-spore": {
      tiempos: _,
      radioPorDefecto: 40,
      inmune: e => v(e.tipos),
      alcanza: (e, t, n) => y(e, t, n.pos, estadoGolpePolvo(n), n.tipos),
      aplicar: (e, t, n) => c(e, t, n)
    },
    "poison-powder": {
      tiempos: b,
      radioPorDefecto: 40,
      inmune: e => x(e.tipos),
      alcanza: (e, t, n) => S(e, t, n.pos, estadoGolpePolvo(n), n.tipos),
      aplicar: (e, t) => a(e, t)
    },
    "cotton-spore": {
      tiempos: m,
      radioPorDefecto: 52,
      inmune: e => h(e.tipos),
      alcanza: (e, t, n) => g(e, t, n.pos, estadoGolpePolvo(n), n.tipos),
      aplicar: (e, t) => i(e, t, `velocidad`, m.etapas, m.segundos) !== 0
    }
  },
  w = class {
    id = o();
    caster;
    move;
    tipo;
    centro;
    radio;
    tiempos;
    fase = `sacude`;
    t = 0;
    fizzled = !1;
    soltado = !1;
    ctx;
    config;
    hitsAtStart;
    tocados = new Set;
    constructor(e, t, n, r, i) {
      this.ctx = e, this.caster = t, this.move = n, this.tipo = i, this.config = C[i], this.centro = r, this.radio = n.radio ?? this.config.radioPorDefecto, this.tiempos = this.config.tiempos, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Emit`, `Idle`)
    }
    update(e) {
      this.t += e;
      let t = d(this.t, this.tiempos);
      return this.fase = t, t === `sacude` ? this.updateSacude() : (this.soltado || this.soltar(), t === `nube` && this.afectarAQuienEntra(), t === `fin`)
    }
    destroy() {
      this.soltar()
    }
    updateSacude() {
      return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.fizzled = !0, this.fase = `fin`, this.soltar(), !0) : !1
    }
    soltar() {
      this.soltado || (this.soltado = !0, this.caster.isAlive && (this.caster.lockControl(!1), this.fizzled || this.caster.playOnce(`Shoot`, `Attack`, `Idle`)))
    }
    afectarAQuienEntra() {
      for (let e of r(this.ctx, this.caster)) this.tocados.has(e) || e.isInvulnerable || (this.config.inmune(e) && e.estado === `suelo` && Math.hypot(e.x - this.centro.x, e.z - this.centro.z) <= this.radio ? (this.tocados.add(e), this.emitirFase(`inmune`, e)) : this.config.alcanza(this.centro, this.radio, e) && (this.tocados.add(e), e.__statusFrom = this.caster, this.config.aplicar(this.ctx, e, this.caster) && this.emitirFase(`entra`, e), e.__statusFrom = null))
    }
    emitirFase(e, t) {
      l(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: this.centro
      })
    }
  };
export {
  y as a, p as c, v as i, f as l, S as n, g as o, x as r, h as s, w as t
};
