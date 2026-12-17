import "/js/rules/regions.js";
import {
  m as e,
  p as t,
  v as n
} from "/js/game/catalog.js";
var 
  i = {
    porJugador: 3,
    equipoArmado: 6
  },
  a = {
    ppCada: 5
  },
  o = {
    quemadura: null,
    veneno: null,
    paralisis: null,
    sueno: null,
    congelado: null
  };

function s(e) {
  let n = {};
  for (let r of e) {
    let e = t(r);
    e > 1 && r.recargaS !== void 0 && (n[r.id] = {
      n: e,
      max: e,
      recargaS: r.recargaS
    })
  }
  return Object.keys(n).length > 0 ? n : void 0
}

function c(e, t, n, r = 50, i = n) {
  if (!(n > 0)) throw Error(window.PR_CONSOLA.texto(`psMaximosInvalidos`, [e, n]));
  let a = {},
    c = {};
  for (let e of t) a[e.id] = e.ppArena, c[e.id] = 0;
  let l = s(t);
  return {
    key: e,
    nivel: r,
    movimientos: t.map(e => e.id),
    hp: Math.min(n, i),
    maxHp: n,
    pp: a,
    ppMax: {
      ...a
    },
    cooldowns: c,
    estados: o,
    ko: !1,
    visto: !1,
    bancoT: 0,
    ...l ? {
      cargas: l
    } : {}
  }
}

function l(e) {
  let t = !(e.hp > 0),
    n = {},
    r = {},
    i = {};
  for (let t of e.moves) n[t.id] = Math.max(0, e.ppOf(t.id)), r[t.id] = t.ppArena, i[t.id] = Math.max(0, e.cooldownOf(t.id));
  let a = t ? void 0 : u(e);
  return {
    key: e.key,
    nivel: e.nivel,
    movimientos: e.moves.map(e => e.id),
    hp: t ? 0 : Math.min(e.maxHp, e.hp),
    maxHp: e.maxHp,
    pp: n,
    ppMax: r,
    cooldowns: i,
    estados: t ? o : e.estadosCongelables(),
    ko: t,
    visto: !0,
    bancoT: 0,
    ...!t && (e.dashCooldown ?? 0) > 0 ? {
      esquiva: e.dashCooldown
    } : {},
    ...a ? {
      cargas: a
    } : {}
  }
}

function u(e) {
  let t = s(e.moves);
  if (!t || !e.cargasGuardadas) return t;
  let n = {};
  for (let [r, i] of Object.entries(t)) n[r] = e.cargasGuardadas(r) ?? i;
  return n
}

function d(e) {
  if (e.ko) throw Error(window.PR_CONSOLA.texto(`estaKo`, [e.key]));
  return {
    hp: e.hp,
    pp: {
      ...e.pp
    },
    cooldowns: {
      ...e.cooldowns
    },
    estados: e.estados,
    energia: 1,
    esquiva: e.esquiva ?? 0,
    ...e.cargas ? {
      cargas: {
        ...e.cargas
      }
    } : {}
  }
}

function f(e, t) {
  if (e.ko || !(t > 0) || !n()) return e;
  let r = e.bancoT + t,
    i = Math.floor(r / a.ppCada);
  if (i === 0) return {
    ...e,
    bancoT: r
  };
  let o = {};
  for (let t of e.movimientos) o[t] = Math.min(e.ppMax[t] ?? 0, (e.pp[t] ?? 0) + i);
  return {
    ...e,
    pp: o,
    bancoT: r - i * a.ppCada
  }
}

function p(e, t) {
  let n = m(e, t),
    r = n.esquiva ?? 0;
  if (!(t > 0) || r <= 0 && !n.movimientos.some(e => (n.cooldowns[e] ?? 0) > 0)) return n;
  let i = {};
  for (let e of n.movimientos) i[e] = Math.max(0, (n.cooldowns[e] ?? 0) - t);
  return r > 0 ? {
    ...n,
    cooldowns: i,
    esquiva: Math.max(0, r - t)
  } : {
    ...n,
    cooldowns: i
  }
}

function m(t, n) {
  let r = t.cargas;
  if (!r || t.ko || !(n > 0) || !Object.values(r).some(e => e.n < e.max)) return t;
  let i = {};
  for (let [t, a] of Object.entries(r)) i[t] = {
    ...a,
    n: e(a, n)
  };
  return {
    ...t,
    cargas: i
  }
}

function h(e, t) {
  if (!(t > 0)) return e;
  let n = !1,
    r = e.equipo.map((r, i) => {
      if (i === e.activo) return r;
      let a = p(f(r, t), t);
      return a !== r && (n = !0), a
    });
  return n ? {
    ...e,
    equipo: r
  } : e
}

function g(e, t) {
  let n = e.equipo[t];
  return !n || n.visto ? e : {
    ...e,
    equipo: e.equipo.map((e, n) => n === t ? {
      ...e,
      visto: !0
    } : e)
  }
}

function _(e, t, n) {
  if (!e.equipo[t]) throw Error(window.PR_CONSOLA.texto(`slotInexistente`, [t]));
  return {
    ...e,
    equipo: e.equipo.map((e, r) => r === t ? n : e)
  }
}

function v(e, t, n) {
  if (n.length === 0 || n.length > i.equipoArmado) throw Error(window.PR_CONSOLA.texto(`equipoTamano`, [n.length, i.equipoArmado]));
  return {
    id: e,
    ladoId: t,
    equipo: n,
    activo: null,
    cooldownCambio: 0,
    anterior: null
  }
}

function y(e) {
  let t = new Set;
  for (let n of e) {
    if (t.has(n.id)) throw Error(window.PR_CONSOLA.texto(`jugadorRepetido`, [n.id]));
    if (t.add(n.id), n.ladoId !== 0 && n.ladoId !== 1) throw Error(window.PR_CONSOLA.texto(`ladoInvalido`, [n.id, n.ladoId]))
  }
  let n = t => ({
      id: t,
      jugadores: e.filter(e => e.ladoId === t)
    }),
    r = [n(0), n(1)];
  if (r.some(e => e.jugadores.length === 0)) throw Error(window.PR_CONSOLA.texto(`ladoSinJugador`));
  return {
    lados: r
  }
}

function b(e) {
  return e.lados.flatMap(e => e.jugadores)
}

function x(e, t) {
  return b(e).find(e => e.id === t)
}

function S(e, t) {
  return {
    lados: e.lados.map(e => ({
      ...e,
      jugadores: e.jugadores.map(e => e.id === t.id ? t : e)
    }))
  }
}

function C(e, t) {
  return e.lados.filter(e => e.id !== t).flatMap(e => e.jugadores)
}

function w(e) {
  return e.equipo.every(e => e.ko)
}

function T(e) {
  return e.jugadores.every(w)
}

function E(e) {
  let t = e.lados.filter(e => !T(e));
  return t.length === 1 ? t[0]?.id ?? null : null
}

function D(e) {
  return e.lados.every(T)
}

function O(e, t) {
  return C(e, t).map(e => ({
    id: e.id,
    ladoId: e.ladoId,
    slots: e.equipo.map((t, n) => {
      if (!t.visto) return {
        visto: !1
      };
      let r = t.ko ? `ko` : t.hp < t.maxHp ? `herido` : `sano`;
      return {
        visto: !0,
        key: t.key,
        estado: r,
        activo: n === e.activo
      }
    })
  }))
}
export {
  _ as a, x as c, g as d, y as f, C as g, d as h, S as i, E as l, c as m, l as o, v as p, h as r, D as s, i as t, O as u
};
