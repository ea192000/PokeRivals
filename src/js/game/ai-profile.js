import {
  v as e,
  w as t,
  x as n
} from "/js/game/trainers.js";
import {
  t as r
} from "/js/game/combos.js";
var i = [`T1`, `T2`, `T3`, `T4`, `T5`, `T6`],
  a = {
    usaNiebla: !1,
    prefiereGas: !1,
    castigo: !1
  },
  o = {
    usaNiebla: !0,
    prefiereGas: !0,
    castigo: !0
  },
  s = .3,
  c = {
    T1: {
      ritmo: [`normal`, `dificil`, .3],
      reaccion: .4,
      errorPunteria: 5,
      lectura: .4,
      areas: 0,
      tipos: .05,
      cambios: [],
      movimiento: `directo`,
      kitea: !1,
      cubreContacto: !0,
      acecho: .2,
      alejaSalida: .2,
      ...a
    },
    T2: {
      ritmo: [`normal`, `dificil`, .5],
      reaccion: .33,
      errorPunteria: 4,
      lectura: .6,
      areas: 0,
      tipos: .2,
      cambios: [`vidaBaja`, `desventaja`],
      movimiento: `mantiene`,
      kitea: !1,
      cubreContacto: !0,
      acecho: .3,
      alejaSalida: .36,
      ...a
    },
    T3: {
      ritmo: [`normal`, `dificil`, .6],
      reaccion: .28,
      errorPunteria: 3,
      lectura: .7,
      areas: .1,
      tipos: .35,
      cambios: [`vidaBaja`, `estado`, `desventaja`],
      movimiento: `kitea`,
      kitea: !0,
      cubreContacto: !0,
      usaNiebla: !1,
      prefiereGas: !0,
      castigo: !1,
      acecho: .45,
      alejaSalida: .52
    },
    T4: {
      ritmo: [`normal`, `dificil`, .8],
      reaccion: .23,
      errorPunteria: 1.5,
      lectura: .85,
      areas: .18,
      tipos: .5,
      cambios: [`vidaBaja`, `estado`, `desventaja`, `amenaza`, `reserva`],
      movimiento: `kitea`,
      kitea: !0,
      cubreContacto: !0,
      usaNiebla: !1,
      prefiereGas: !0,
      castigo: !0,
      acecho: .6,
      alejaSalida: .68
    },
    T5: {
      ritmo: [`normal`, `dificil`, .95],
      reaccion: .21,
      errorPunteria: .5,
      lectura: .95,
      areas: .26,
      tipos: .6,
      cambios: [`estado`, `vidaBaja`, `desventaja`, `amenaza`, `reserva`],
      movimiento: `kitea`,
      kitea: !0,
      cubreContacto: !0,
      acecho: .8,
      alejaSalida: .84,
      ...o
    },
    T6: {
      ritmo: [`normal`, `dificil`, 1],
      reaccion: .2,
      errorPunteria: 0,
      lectura: 1,
      areas: .33,
      tipos: .7,
      cambios: [`estado`, `vidaBaja`, `desventaja`, `amenaza`, `reserva`],
      movimiento: `kitea`,
      kitea: !0,
      cubreContacto: !0,
      acecho: 1,
      alejaSalida: 1,
      // <15% HP: heal no matter what; if the heal is on cooldown, switch to the reserve
      curaCritica: !0,
      // Chains moves like a quick player (1, 2, 3…): ~0.3-0.4 s between casts instead of ~0.8-1.3 s.
      // Move cooldowns still apply.
      cadencia: .35,
      apuntar: .12,
      pisoEntreTiros: .3,
      ...o
    }
  };

function l(r) {
  let [i, a, o] = r.ritmo;
  return {
    ...t(n[i], n[a], o),
    reaccion: r.reaccion,
    ruidoReaccion: s,
    errorPunteria: r.errorPunteria,
    esquiva: r.lectura / e,
    saleDeAreas: r.areas,
    pesaTipos: r.tipos,
    cambios: r.cambios,
    leeTipos: r.cambios.length > 0,
    movimiento: r.movimiento,
    dashOut: r.kitea,
    escapa: r.kitea,
    descansa: r.kitea,
    leeContacto: r.cubreContacto,
    sufreNiebla: !0,
    usaNiebla: r.usaNiebla,
    prefiereGas: r.prefiereGas,
    castigo: r.castigo,
    acecho: r.acecho,
    alejaSalida: r.alejaSalida,
    curaCritica: !!r.curaCritica,
    ...r.cadencia !== void 0 ? {
      cadencia: r.cadencia
    } : {},
    ...r.apuntar !== void 0 ? {
      apuntar: r.apuntar
    } : {},
    ...r.pisoEntreTiros !== void 0 ? {
      pisoEntreTiros: r.pisoEntreTiros
    } : {}
  }
}
var u = {
    T1: l(c.T1),
    T2: l(c.T2),
    T3: l(c.T3),
    T4: l(c.T4),
    T5: l(c.T5),
    T6: l(c.T6)
  },
  d = i.length;

function f(e) {
  if (!Number.isFinite(e) || e < 1 || e > d) throw RangeError(window.PR_CONSOLA.texto(`habilidadFuera`, [e]));
  let t = Math.floor(e),
    n = u[i[t - 1] ?? `T6`],
    r = u[i[Math.min(t, i.length - 1)] ?? `T6`],
    a = e - t,
    o = {};
  for (let e of Object.keys(n)) {
    let t = n[e],
      i = r[e];
    o[e] = typeof t == `number` && typeof i == `number` ? t + (i - t) * a : t
  }
  return o
}

function p(e, t = `balanceado`, n = []) {
  return {
    ...f(e),
    personalidad: t,
    combos: n
  }
}

function m(e) {
  // DIFFICULTY (server/logic/game-rules.js)
  let h = window.__PR_REGLAS_JUEGO?.habilidad?.(e.habilidad) ?? e.habilidad;
  return p(h, e.personalidad, e.combo ? [r[e.combo]] : [])
}
export {
  m as t
};
