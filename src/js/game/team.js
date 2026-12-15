import "/js/rules/regions.js";
import {
  m as e,
  p as t,
  v as n
} from "/js/game/catalog.js";
var r = [
    [-372, 8, 58],
    [-300, -6, 54],
    [-377, -6.7, 23.4],
    [-348.3, -7.2, 29.3],
    [-314.7, -2.9, 35.6],
    [-282.5, -6.1, 37.4],
    [-249.4, -4.2, 22.1],
    [-213.1, -.2, 34.6],
    [-171.2, -6.9, 35.6],
    [-137.8, -3.7, 28.1],
    [-111.2, -3.3, 35.5],
    [-72.8, -1.8, 30.9],
    [-43.4, -3.7, 36],
    [-2.4, -3.5, 36],
    [33, -9.2, 25.5],
    [64.9, -3.6, 33],
    [96.4, -7.2, 29],
    [132, -7.8, 35.4],
    [161.8, -9.7, 26.7],
    [203.2, -3.5, 35.2],
    [227.2, -3.2, 31],
    [265.4, -2.3, 28],
    [295.3, -2.5, 28.1],
    [332.7, -6.2, 23.1],
    [370.2, -8.2, 25.9],
    [-386.4, 39, 36.6],
    [-386.5, 68.2, 23.4],
    [-389.5, 103, 27.8],
    [-382.5, 141.4, 32.4],
    [-386.6, 171, 34.3],
    [-388.4, 210.1, 37.6],
    [-384.1, 241.1, 32.6],
    [-384.3, 279.2, 27.6],
    [-384.5, 308.2, 27.5],
    [-384.4, 340.1, 35.8],
    [-389.6, 383.7, 24.8],
    [-389.1, 418.6, 22.2],
    [140.5, -12, 31.8],
    [137.5, 4.2, 34.4],
    [157.2, 0, 21.8],
    [136.5, 20.4, 30.3],
    [132.4, 36.6, 28.1],
    [153, 42.5, 13.8],
    [129.7, 52.8, 28.7],
    [151.6, 47, 14.9],
    [122.6, 69, 25.8],
    [105.7, 68.4, 16.4],
    [121, 85.2, 22.1],
    [106.2, 84, 14.3],
    [116.4, 101.4, 22.4],
    [132.8, 106.3, 12.4],
    [113.7, 117.6, 19],
    [109.7, 133.8, 15.4],
    [118.3, 137.2, 8.5],
    [115.5, 150, 14.2],
    [123.9, 155.2, 6.7],
    [-165, 165, 32],
    [-138.8, 175.5, 16.2],
    [-149.9, 189.7, 23.3],
    [-173.7, 186.7, 23.7],
    [-186.7, 172.5, 16.4],
    [-169.2, 138.2, 23.3],
    [-160.9, 140.6, 17],
    [372, 472, 58],
    [300, 486, 54],
    [377, 486.7, 23.4],
    [348.3, 487.2, 29.3],
    [314.7, 482.9, 35.6],
    [282.5, 486.1, 37.4],
    [249.4, 484.2, 22.1],
    [213.1, 480.2, 34.6],
    [171.2, 486.9, 35.6],
    [137.8, 483.7, 28.1],
    [111.2, 483.3, 35.5],
    [72.8, 481.8, 30.9],
    [43.4, 483.7, 36],
    [2.4, 483.5, 36],
    [-33, 489.2, 25.5],
    [-64.9, 483.6, 33],
    [-96.4, 487.2, 29],
    [-132, 487.8, 35.4],
    [-161.8, 489.7, 26.7],
    [-203.2, 483.5, 35.2],
    [-227.2, 483.2, 31],
    [-265.4, 482.3, 28],
    [-295.3, 482.5, 28.1],
    [-332.7, 486.2, 23.1],
    [-370.2, 488.2, 25.9],
    [386.4, 441, 36.6],
    [386.5, 411.8, 23.4],
    [389.5, 377, 27.8],
    [382.5, 338.6, 32.4],
    [386.6, 309, 34.3],
    [388.4, 269.9, 37.6],
    [384.1, 238.9, 32.6],
    [384.3, 200.8, 27.6],
    [384.5, 171.8, 27.5],
    [384.4, 139.9, 35.8],
    [389.6, 96.3, 24.8],
    [389.1, 61.4, 22.2],
    [-140.5, 492, 31.8],
    [-137.5, 475.8, 34.4],
    [-157.2, 480, 21.8],
    [-136.5, 459.6, 30.3],
    [-132.4, 443.4, 28.1],
    [-153, 437.5, 13.8],
    [-129.7, 427.2, 28.7],
    [-151.6, 433, 14.9],
    [-122.6, 411, 25.8],
    [-105.7, 411.6, 16.4],
    [-121, 394.8, 22.1],
    [-106.2, 396, 14.3],
    [-116.4, 378.6, 22.4],
    [-132.8, 373.7, 12.4],
    [-113.7, 362.4, 19],
    [-109.7, 346.2, 15.4],
    [-118.3, 342.8, 8.5],
    [-115.5, 330, 14.2],
    [-123.9, 324.8, 6.7],
    [165, 315, 32],
    [138.8, 304.5, 16.2],
    [149.9, 290.3, 23.3],
    [173.7, 293.3, 23.7],
    [186.7, 307.5, 16.4],
    [169.2, 341.8, 23.3],
    [160.9, 339.4, 17]
  ],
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
  r as _, _ as a, x as c, g as d, y as f, C as g, d as h, S as i, E as l, c as m, o as n, l as o, v as p, h as r, D as s, i as t, O as u
};
