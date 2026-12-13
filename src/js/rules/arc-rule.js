// ea as PRdur: standard stage durations (stage rebalance 12/12/2026)
import {
  $a as e,
  Oa as t,
  Pi as n,
  Ta as r,
  Ua as i,
  Ui as a,
  Xi as o,
  eo as s,
  uo as c,
  zi as l,
  ea as PRdur
} from "/js/rules/regions.js";
import {
  $ as u,
  Gt as d,
  Q as f,
  b as p,
  ht as m,
  v as h,
  yt as g
} from "/js/game/curves.js";
import {
  f as _
} from "/js/game/textures.js";
import {
  e as v
} from "/js/effects/slow-down.js";
import {
  i as y,
  n as b,
  o as x,
  s as S,
  t as C
} from "/js/effects/rock-throw-shared.js";
var w = {
    carga: n.corto,
    velocidad: 420,
    vueloMin: .24,
    alturaSalida: 20,
    alturaArco: 22,
    alturaPorDistancia: .14,
    empuje: 4,
    // Electroweb, official: −1 Speed stage (stats rework 12/12/2026; it was "60% of its speed")
    etapas: 1,
    // Stage rebalance (12/12/2026): standard medium duration (it was 2 s)
    segundos: PRdur.media,
    apaga: .5
  },
  T = `picado`;

function E(e) {
  let t = Number.isFinite(e) ? Math.max(0, e) : 0;
  return Math.max(w.vueloMin, t / w.velocidad)
}

function D(e) {
  return w.carga + E(e)
}

function O(e, t) {
  let n = Math.min(1, Math.max(0, t)),
    r = w.alturaArco + Math.max(0, e) * w.alturaPorDistancia;
  return Math.max(0, w.alturaSalida * (1 - n) + 4 * n * (1 - n) * r)
}

function k(e) {
  return .25 + .75 * (1 - (1 - Math.min(1, Math.max(0, e))) ** 3)
}

function A(e, t, n, r) {
  return a(`picado`, r) > 0 && l(e, n) <= t
}

function j(e) {
  return e.includes(`ground`)
}
var M = {
    carga: n.corto,
    velocidad: 340,
    vueloMin: .3,
    alturaBoca: 18,
    alturaArco: 30,
    alturaPorDistancia: .25,
    salida: 14,
    alcanceMin: 36,
    empuje: 16,
    charco: 3.4,
    charcoApagado: .8
  },
  N = `picado`;

function P(e, t, n, r, a, o, s) {
  let c = r.find(e => l(n, e) <= o) ?? n,
    u = l(t, c),
    d = u > 1e-6 ? {
      x: (c.x - t.x) / u,
      z: (c.z - t.z) / u
    } : s,
    f = Math.min(a, Math.max(Math.min(M.alcanceMin, a), u));
  return i(e, {
    x: t.x + d.x * f,
    z: t.z + d.z * f
  })
}

function F(e, t) {
  let n = l(e, t);
  if (n < 1e-6) return {
    ...e
  };
  let r = Math.min(M.salida, n * .5) / n;
  return {
    x: e.x + (t.x - e.x) * r,
    z: e.z + (t.z - e.z) * r
  }
}

function I(e) {
  return Math.max(M.vueloMin, Math.max(0, e) / M.velocidad)
}

function L(e) {
  return M.carga + I(e)
}

function R(e) {
  return M.alturaArco + Math.max(0, e) * M.alturaPorDistancia
}

function z(e, t, n) {
  let r = Math.min(1, Math.max(0, n)),
    i = {
      x: e.x + (t.x - e.x) * r,
      z: e.z + (t.z - e.z) * r
    },
    a = M.alturaBoca * (1 - r) + 4 * r * (1 - r) * R(l(e, t));
  return {
    pos: i,
    altura: Math.max(0, a)
  }
}

function B(e, t, n, r) {
  return a(`picado`, r) > 0 && l(e, n) <= t
}

function V(e) {
  return e >= 0 && e < M.charco - M.charcoApagado
}

function H(e, t, n, r, i) {
  return V(i) && B(e, t, n, r)
}

function U(e) {
  if (e < 0 || e >= M.charco) return {
    spread: 0,
    burbujeo: 0,
    alpha: 0
  };
  let n = Math.min(1, e / .22);
  return {
    spread: 1 - (1 - n) * (1 - n) * (1 - n),
    burbujeo: .35 + .65 * t.exp(-e / 1.2),
    alpha: Math.min(1, (M.charco - e) / M.charcoApagado)
  }
}

function W(t, n, r, i) {
  let a = f(t, n).map(e => e.pos),
    l = e(t);
  return s(l, P(l, n.pos, i, a, _(r) || 220, c.aimAssistRadius, o(n.direction)), 0)
}

function G(t, n, r, i) {
  let a = f(t, n).map(e => e.pos);
  return P(e(t), n.pos, i, a, _(r) || 200, c.aimAssistRadius, o(n.direction))
}

function K(t, n, r, i) {
  let a = f(t, n).map(e => e.pos);
  return y(e(t), n.pos, i, a, _(r) || 190, c.aimAssistRadius, o(n.direction))
}
var q = class {
    caster;
    move;
    perfil;
    id = m();
    target;
    origin;
    dist;
    flight;
    radio;
    fase = `carga`;
    t = 0;
    landedAt = 0;
    cancelada = !1;
    ctx;
    hitsAtStart;
    released = !1;
    constructor(e, t, n, r, i, a) {
      this.ctx = e, this.caster = t, this.move = n, this.perfil = a, this.target = r, this.radio = i, this.origin = a.salida(t.pos, r), this.dist = l(this.origin, r), this.flight = a.vuelo(this.dist), this.hitsAtStart = t.hitsTaken, t.faceTowardWorld(r), t.playOnce(...a.anim), t.lockControl(!0)
    }
    update(e) {
      return this.t += e, this.fase === `carga` && this.updateCarga(), this.fase === `vuelo` && this.updateVuelo(), this.fase === `piso` ? this.updatePiso(this.t - this.landedAt) : this.fase === `fin`
    }
    destroy() {
      this.release()
    }
    progreso() {
      return Math.min(1, (this.t - this.perfil.carga) / this.flight)
    }
    updatePiso(e) {
      return this.fase = `fin`, !0
    }
    updateCarga() {
      !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.release(), this.cancelada = !0, this.fase = `fin`, this.emitirFase(`ahogo`)) : this.t >= this.perfil.carga && (this.release(), this.perfil.animAlSoltar && this.caster.playOnce(...this.perfil.animAlSoltar), this.fase = `vuelo`, this.emitirFase(`vuelo`))
    }
    updateVuelo() {
      this.progreso() < 1 || (this.fase = `piso`, this.landedAt = this.t, this.caer(), this.emitirFase(`cae`, this.target))
    }
    release() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirFase(e, t, n) {
      g(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: n,
        en: t
      })
    }
  },
  J = {
    carga: M.carga,
    salida: F,
    vuelo: I,
    anim: [`Shoot`, `Attack`, `Charge`]
  },
  Y = class extends q {
    rolled = new Set;
    constructor(e, t, n, r) {
      super(e, t, n, r, n.radio ?? 44, J)
    }
    caer() {
      for (let e of u(this.ctx, this.caster)) {
        if (e.isInvulnerable || !B(this.target, this.radio, e.pos, e.estado)) continue;
        this.rolled.add(e);
        let t = h(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: N,
          knockback: M.empuje
        }, this.target);
        t && t.dano > 0 && r(this.move.envenenar ?? 0, d(this.ctx).siguiente) && p(this.ctx, e)
      }
    }
    updatePiso(e) {
      for (let t of u(this.ctx, this.caster)) this.rolled.has(t) || t.isInvulnerable || !H(this.target, this.radio, t.pos, t.estado, e) || (this.rolled.add(t), r(this.move.envenenar ?? 0, d(this.ctx).siguiente) && p(this.ctx, t));
      return e < M.charco ? !1 : (this.fase = `fin`, !0)
    }
  },
  X = {
    carga: w.carga,
    salida: F,
    vuelo: E,
    anim: [`Shock`, `Charge`, `Shoot`, `Idle`],
    animAlSoltar: [`Shoot`, `Attack`, `Idle`]
  },
  Z = class extends q {
    atrapados = [];
    constructor(e, t, n, r) {
      super(e, t, n, r, n.radio ?? 44, X)
    }
    progreso() {
      return Math.min(1, Math.max(0, (this.t - w.carga) / this.flight))
    }
    caer() {
      for (let e of u(this.ctx, this.caster)) {
        if (e.isInvulnerable || !A(this.target, this.radio, e.pos, e.estado)) continue;
        let t = h(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: T,
          knockback: w.empuje
        }, this.target);
        !t || t.bloqueado || j(e.tipos) || (v(this.ctx, e, w.etapas, w.segundos), this.atrapados.push({
          r: e,
          hasta: this.t + w.segundos
        }))
      }
    }
  },
  Q = {
    carga: C.carga,
    salida: x,
    vuelo: S,
    anim: [`Charge`, `Shoot`, `Attack`],
    animAlSoltar: [`Shoot`, `Attack`]
  },
  $ = class extends q {
    constructor(e, t, n, r) {
      super(e, t, n, r, n.radio ?? 24, Q)
    }
    caer() {
      for (let e of u(this.ctx, this.caster)) !e.isInvulnerable && b(this.target, this.radio, e.pos, e.estado) && h(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: C.contacto,
        knockback: C.empuje,
        stun: C.aturdimiento
      }, this.target)
    }
  };
export {
  O as _, G as a, M as c, P as d, U as f, w as g, T as h, $ as i, N as l, F as m, Y as n, K as o, z as p, Z as r, W as s, q as t, L as u, k as v, D as y
};
