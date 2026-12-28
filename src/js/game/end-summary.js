import {
  n as e
} from "/js/game/trainers.js";
import {
  i as n
} from "/js/game/language.js";
import {
  Bi as r
} from "/js/rules/regions.js";
import {
  c as a,
  l as s,
  t as c,
  u as l
} from "/js/game/catalog.js";
import {
  r as f,
  t as p
} from "/js/game/names.js";
import {
  t as m
} from "/js/game/public-version.js";
import {
  Bt as h,
  Wt as ee,
  Y as g,
  et as _,
  h as ne,
  it as re,
  ot as v,
  p as ie,
  v as oe,
  y as se
} from "/js/game/hud-stages.js";
import { CAPAS, FONDO, LucesVivas, cieloCss, desfaseDe, urlCapa } from "/js/game/stadium-art.js";
import {
  DEFAULT_FLOOR
} from "/js/game/arena-art.js";
// The stadium of the screens' background, top to bottom (stadium-art.js draws it; shown at twice its size): each
// layer with its top; the railing stands on the strip of plates
var b = [
    [`lights`, `luces`],
    [`high-stands`, `gradasAltas`],
    [`low-stands`, `gradasBajas`],
    [`strip`, `franja`],
    [`wall`, `muro`]
  ].reduce((capas, [capa, nombre]) => {
    let antes = capas[capas.length - 1],
      arriba = antes ? antes[4] + antes[3] : 0;
    return capas.push([capa, nombre, CAPAS[nombre].ancho, CAPAS[nombre].alto, arriba]), capas
  }, []),
  le = (b[b.length - 1][4] + b[b.length - 1][3]) * 2,
  // The railing at the back stands halfway across the strip, as in battle
  barandaFondo = (b.find(c => c[1] === `franja`)[4] + Math.floor(FONDO.franja / 2) - FONDO.baranda) * 2;

// The lights of a background, alive while the background is on screen; its big screen stays off (only battles
// show the advert). e.quieto: lamps off and nothing moves. hora (a photo: the HALL OF FAME's): drawn once at that
// time of day, the lamps as they were then and the big screen on
function animarLuces(lienzo, quieto, hora) {
  let g = lienzo.getContext(`2d`);
  if (typeof hora == `number`) {
    // 4.5 s into the advert: the logo is in and the pokéball has stopped wobbling (upright)
    let foto = new LucesVivas({ pantalla: !0, desfase: desfaseDe(hora) });
    return foto.pintar(4.5), g.drawImage(foto.canvas, 0, 0)
  }
  let vivas = new LucesVivas({ pantalla: !1, apagadas: quieto });
  // Still (training's arena preview): the lamps off, drawn once
  if (quieto) return g.drawImage(vivas.canvas, 0, 0);
  let minuto = new Date().getMinutes(),
    paso = () => {
      if (!lienzo.isConnected && lienzo.dataset.visto) return;
      // The sky follows the time of day
      new Date().getMinutes() !== minuto && lienzo.parentElement && (minuto = new Date().getMinutes(), lienzo.parentElement.style.background = cieloCss(CAPAS.luces.alto * 2));
      lienzo.isConnected && (lienzo.dataset.visto = `1`), vivas.pintar(performance.now() / 1e3) && (g.clearRect(0, 0, lienzo.width, lienzo.height), g.drawImage(vivas.canvas, 0, 0)), requestAnimationFrame(paso)
    };
  requestAnimationFrame(paso)
}

function ue(e) {
  return e === `lectura` ? [`tono`, `oscuro`, `rayas`] : e === `apagado` ? [`oscuro suave`] : []
}

// Each layer centred, but the lights: their px 480 (the middle of the big screen) in the middle
function de(e = {}) {
  // The loading background / screens follows __PR_FONDO (how full the stands are, the arena's seats)
  let publico = window.__PR_FONDO?.porcentaje?.() ?? 1,
    n = b.map(([capa, nombre, ancho, alto, arriba]) => {
      // The lights' canvas also holds the glow above them (CAPAS.luces.halo)
      let halo = capa === `lights` ? CAPAS.luces.halo : 0,
        i = capa === `lights` ? v(`canvas`, {
        class: `capa`,
        width: ancho,
        height: alto + halo,
        "data-capa": capa
      }) : v(`img`, {
        class: `capa`,
        src: urlCapa(nombre, publico, 1, window.__PR_FONDO?.butacas?.()),
        alt: ``,
        draggable: `false`,
        "data-capa": capa
      });
      return capa === `lights` && animarLuces(i, !!e.quieto, e.hora), i.style.top = `calc(${(arriba - halo)*2}px + var(--sky-offset, 0px))`, i.style.width = `${ancho*2}px`, i.style.height = `${(alto + halo)*2}px`, i.style.marginLeft = `${capa === `lights` ? -960 : -ancho}px`, i
    }),
    r = v(`div`, {
      class: `piso`
    });
  r.style.top = `calc(${le}px + var(--sky-offset, 0px))`, r.style.backgroundImage = `url("${DEFAULT_FLOOR}")`, window.__PR_FONDO?.aplicar(r);
  // The railing's image: only the one at the back (the screens have no railing in front)
  let baranda = `url("${urlCapa(`primerPlano`)}")`;
  // The railing at the back, on the strip of plates (the battle's front railing)
  let atras = v(`div`, {
    class: `baranda-fondo`
  });
  atras.style.top = `calc(${barandaFondo}px + var(--sky-offset, 0px))`, atras.style.backgroundImage = baranda;
  let a = v(`div`, {
    class: `velo-gradas`
  });
  a.style.height = `calc(${le}px + var(--sky-offset, 0px))`;
  let o = e.modo ?? `natural`,
    estadio = v(`div`, {
      class: `estadio`,
      "data-modo": o
    }, ...n, atras, a, r, ...ue(o).map(e => v(`div`, {
      class: `encima-estadio ${e}`,
      "aria-hidden": `true`
    })));
  // The sky by the real time of day (or e.hora's), over the lights (twice their size here)
  return estadio.style.background = cieloCss(CAPAS.luces.alto * 2, e.hora), estadio
}

function fe(e = ``) {
  return v(`div`, {
    class: `banda-ctx ${e}`.trim(),
    "data-forma": `| /`,
    "aria-hidden": `true`
  })
}
var pe = [1, 1, 10, 16];

function x(e) {
  return Math.min(4, pe.filter(t => t <= e).length)
}
var me = e => pe[e] ?? 1 / 0;

function he(e, t) {
  let n = t => Object.hasOwn(e, t) ? e[t] : void 0;
  return {
    tipos: Object.keys(t),
    poderDe: e => n(e)?.poder ?? 0,
    pegaA: (e, i) => {
      let a = n(e);
      return a !== void 0 && a.poder > 0 && r(t, a.tipo, [i]) > 0
    }
  }
}

function S(e, t) {
  return e.some(e => t.poderDe(e) > 0) ? t.tipos.filter(n => !e.some(e => t.pegaA(e, n))) : []
}

function ge(e, t, n, r, i) {
  let a = [...n];
  for (let n of S(a, i)) {
    if (!S(a, i).includes(n)) continue;
    let o = r.filter(o => !a.includes(o) && C(e, t, o, [], r) && i.pegaA(o, n)).sort((e, t) => i.poderDe(t) - i.poderDe(e))[0];
    if (o === void 0) continue;
    let s = [...a.slice(0, -1), o];
    S(s, i).length < S(a, i).length && (a = s)
  }
  return a
}

function _e(e, t) {
  return [...new Set([...e.legalesDe(t), ...e.basicosDe?.(t) ?? []])]
}

function ve(e, t) {
  return [...new Set([...e.porDefecto(t), ...e.basicosDe?.(t) ?? []])]
}
var ye = (e, t) => l(e, t);

function C(e, t, n, r, i) {
  if (!i.includes(n)) return !1;
  if (r.includes(n)) return !0;
  let a = ye(e, n);
  return a === void 0 || a <= t
}

function be(e, t, n, r, i) {
  let a = n.filter(n => C(e, t, n, [], r)),
    o = n.filter(e => !a.includes(e) && r.includes(e)),
    s = [...a, ...o].slice(0, x(t));
  return i ? ge(e, t, s, r, i) : s
}

function xe(e, t, n, r) {
  return be(t, n, ve(e, r), _e(e, r), e.inmunidad)
}

function Se(e, t, n, r, i) {
  return r.length < 1 || r.length > x(t) ? `cuantos` : new Set(r).size === r.length ? r.every(r => C(e, t, r, n, i)) ? null : `noPuede` : `repetido`
}
var Ce = (e = 24) => `/${e} /${e}`;

function we(e, ...t) {
  let n = e.titulo === void 0 ? null : v(`div`, {
    class: `cabeza-bloque`
  }, v(`span`, {
    class: `titulo-bloque dato10`
  }, e.titulo), ...e.enLaCabeza ?? []);
  return v(`div`, {
    ...e.attrs,
    class: `bloque ${e.clase??``}`.trim(),
    "data-acento": e.acento ?? `linea`
  }, v(`div`, {
    class: `marco-bloque`,
    "data-forma": Ce(e.chaflan)
  }, n, v(`div`, {
    class: `cuerpo-bloque`
  }, ...t.filter(e => e !== null))))
}
var Te = [14, 21, 26, 31, 37, 42, 47, 50, 54, 56, 58, 60, 63],
  T = window.__PR_ENTRENADORES,
  E = [`historia`, `vuelta`, `tope5`, `sinObjetos`, `sinEvolucionar`, `monotipo`, `rosterDe3`, `sinRecuperacion`, `ultima`, `torneoDobles`, `torneoIndividual`],
  Ee = E.length - 1,
  D = {
    topeMenos: 5,
    boletosVuelta: 100,
    boletosDesafio: 50
  },
  O = {
    historia: {
      boletos: 0
    },
    vuelta: {
      boletos: D.boletosVuelta
    },
    tope5: {
      boletos: D.boletosDesafio
    },
    sinObjetos: {
      boletos: D.boletosDesafio
    },
    sinEvolucionar: {
      boletos: D.boletosDesafio
    },
    monotipo: {
      boletos: D.boletosDesafio
    },
    rosterDe3: {
      boletos: D.boletosDesafio
    },
    sinRecuperacion: {
      boletos: D.boletosDesafio
    },
    ultima: {
      boletos: 0
    },
    torneoDobles: {
      boletos: 0
    },
    torneoIndividual: {
      boletos: 0
    }
  },
  De = new Set([6]),
  Oe = e => e >= 1 && e <= Ee && !De.has(e),
  k = e => E[e] ?? `historia`,
  A = e => e === 1 || k(e) === `ultima` || window.__PR_TORNEO?.es(e) ? 1 : 9,
  ke = e => e - 1,
  Ae = (e, t) => t > 0 && !!(e & 1 << ke(t)),
  j = e => k(e) === `sinRecuperacion`;

// The team rule a mode asks for that is not met (key of gym.faltas), or null. Doubles tournament: at least 2 Pokémon
function je(e, t) {
  let n = k(e);
  return n === `torneoDobles` && t.length < 2 ? `torneoDobles` : n === `sinObjetos` && t.some(e => e.conObjeto) ? `sinObjetos` : n === `sinEvolucionar` && !t.every(e => e.evoluciona) ? `sinEvolucionar` : n === `monotipo` && !(t[0]?.tipos ?? []).some(e => t.every(t => t.tipos.includes(e))) ? `monotipo` : null
}
var M = 13,
  N = 9,
  P = Object.keys(T),
  F = {
    region: `kanto`,
    etapas: M,
    etapaFinal: null,
    primeraEtapaDeLaElite: N,
    ids: P,
    entrenadores: T,
    entrenadoresDeEtapa: Array.from({
      length: M
    }, (t, n) => {
      let r = P.map(e => T[e]).find(e => e.etapa === n + 1)?.mapa;
      if (!r) throw Error(window.PR_CONSOLA.texto(`etapaSinEntrenadores`, [n+1]));
      return e[r]
    }),
    topeDeEtapa: Te,
  };

// The only region of the game
function Be(e) {
  return F
}
var Ve = e => e.etapaFinal ?? e.etapas;

function He(e, t) {
  return Object.hasOwn(e.entrenadores, t) ? e.entrenadores[t] : void 0
}
var I = F.etapas;
F.ids;
var Ue = F.entrenadoresDeEtapa;

function L(e, t = F) {
  let n = Ve(t),
    r = 0;
  for (; r < n && e & 1 << r;) r++;
  return r
}
var R = (e, t) => !!(e & 1 << t);

function Ge(e, t = F) {
  return t.ids.indexOf(e)
}

function Ke(e, t = F) {
  let n = He(t, e);
  return (n ? t.entrenadoresDeEtapa[n.etapa - 1] ?? [] : []).at(-1) === e
}

function qe(e, t = F) {
  return t.topeDeEtapa[L(e, t)] ?? 100
}
var Je = F.primeraEtapaDeLaElite,
  Ye = (e, t = F) => e >= t.primeraEtapaDeLaElite && e <= t.etapas,
  Xe = (e, t = F) => Ye(e, t) ? t.primeraEtapaDeLaElite : e;

function Ze(e, t) {
  return t.flatMap(t => (e.entrenadoresDeEtapa[t - 1] ?? []).map((e, n) => ({
    entrenador: e,
    etapa: t,
    paso: n
  })))
}
var Qe = (e, t) => Array.from({
  length: t - e + 1
}, (t, n) => e + n);

function $e(e, t = F) {
  return Ze(t, Ye(e, t) ? Qe(t.primeraEtapaDeLaElite, t.etapas) : [e])
}

function et(e, t, n = F) {
  return e === 0 ? $e(t, n) : n.region === `kanto` ? window.__PR_TORNEO?.es(e) ? window.__PR_TORNEO.pasos(e) : k(e) === `ultima` && window.__PR_ULTIMA ? window.__PR_ULTIMA.pasos() : e === 1 ? Ze(n, Qe(1, n.etapas)) : $e(A(e), n) : []
}
var z = {
  caramelos: {
    medallaPorEtapa: [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]
  },
  oro: {
    perdido: 5,
    ganado: 45,
    factorLider: 2
  },
  boletos: {
    primeraVictoria: 1,
    primeraVictoriaLider: 2,
    primeraVictoriaElite: 3,
    primeraVictoriaCampeon: 5,
    llegarAlLider: 3,
    medalla: 0
  },
  boletoEnMarket: {
    // 150 → 100; same value as PRECIO_BOLETO in local-server.js
    precio: 100,
    paso: 0,
    tope: 1
  },
  carameloEnMarket: {
    precio: 10,
    paso: 0,
    tope: 1
  },
  shinyEnMarket: {
    precio: 1000
  },
  combatesQuePaganPorDia: 100,
  abandonoSinPago: 10,
  topeDeRecurso: 1e6,
  ruta: {
    boletos: {
      ganado: 2,
      perdido: 1
    },
    oro: {
      ganado: 25,
      perdido: 10
    }
  }
};

function tt(e) {
  return z.caramelos.medallaPorEtapa[e - 1] ?? 0
}
var nt = [9, 10, 11, 12];

function rt(e) {
  let t = z.boletos;
  return e.lider ? e.etapa >= 13 ? t.primeraVictoriaCampeon : nt.includes(e.etapa) ? t.primeraVictoriaElite : t.primeraVictoriaLider : t.primeraVictoria
}

function it(e) {
  let {
    oro: t
  } = z, n = e.ganado && !e.yaLeGano, r = e.ganado && e.lider && !e.yaTeniaMedalla, i = e.lider && !e.yaLlego && e.etapa <= 8, a = e.pagaHoy ? (e.ganado ? t.ganado : t.perdido) * (e.lider ? t.factorLider : 1) : 0;
  return {
    caramelos: r ? tt(e.etapa) : 0,
    oro: a,
    boletos: (n ? rt(e) : 0) + (i ? z.boletos.llegarAlLider : 0) + (r ? z.boletos.medalla : 0),
    medalla: r,
    primeraVictoria: n,
    llegoAlLider: i,
    sinPago: e.pagaHoy ? null : `tope`
  }
}
var at = ({
  precio: e,
  paso: t,
  tope: n
}, r) => Math.round(e * Math.min(n, 1 + t * Math.max(0, r)) / 5) * 5;

function ot(e) {
  return at(z.boletoEnMarket, e)
}

function st(e) {
  return at(z.carameloEnMarket, e)
}

function ct(e, t) {
  let n = 0;
  for (let r = 0; r < t; r++) n += st(e + r);
  return n
}
var lt = [`articuno`, `zapdos`, `moltres`, `mewtwo`, `mew`],
  B = {
    articuno: {
      dex: 144,
      nombre: `Articuno`,
      mapa: `hielo`,
      hito: `blaine`
    },
    zapdos: {
      dex: 145,
      nombre: `Zapdos`,
      mapa: `electrica`,
      hito: `sabrina`
    },
    moltres: {
      dex: 146,
      nombre: `Moltres`,
      mapa: `fuego`,
      hito: `giovanni`
    },
    mewtwo: {
      dex: 150,
      nombre: `Mewtwo`,
      mapa: `psiquica`,
      hito: `azul`
    },
    mew: {
      dex: 151,
      nombre: `Mew`,
      mapa: `psiquica`,
      hito: `azul`
    },
    // Paradox Pokémon: milestones too, but they are not among the 5 legendaries (`lt`): their challenge is in MISSIONS
    "scream-tail": {
      dex: 985,
      nombre: `Colagrito`,
      mapa: `copas`,
      hito: `azul`,
      paradoja: !0
    },
    "sandy-shocks": {
      dex: 989,
      nombre: `Pelarena`,
      mapa: `meteoro`,
      hito: `azul`,
      paradoja: !0
    }
  },
  dt = Array.from({
    length: 150
  }, (e, t) => t + 1);

function ft(e, t, n) {
  switch (e) {
    case `articuno`:
      return R(t, 6);
    case `zapdos`:
      return R(t, 5);
    case `moltres`:
      return R(t, 7);
    case `mewtwo`:
      return R(t, 12);
    case `mew`:
      return dt.every(e => n.has(e))
  }
}

function pt(e) {
  return Object.keys(B).find(t => B[t].dex === e)
}
var V = window.PR_IDIOMA.dicc("gym"),
  H = e => window.PR_IDIOMA.t(`trainers.${e}`) ?? void 0,
  ht = e => {
    let t = V().modos[k(e)];
    return {
      nombre: t.nombre,
      regla: typeof t.regla == `function` ? t.regla(D) : t.regla ?? ``
    }
  },
  _t = {
    costoPorTirada: 1,
    tasaIntermedia: .1,
    medallasParaIntermedias: 2,
    oroPorRepetido: 20,
    divisorDelTope: 2,
    nivelMinimo: 5
  },
  vt = [
    [16, 19, 21, 10, 13, 29, 32, 25, 56, 39, 23, 27],
    [41, 74, 46, 35, 138, 140],
    [1, 4, 43, 69, 63, 48, 52, 132],
    [7, 50, 96, 54, 60, 118, 129, 98],
    [58, 37, 66, 92, 104, 133, 81, 100],
    [111, 102, 84, 79, 147, 72, 116, 88, 109, 115, 123, 127, 128, 113, 83, 95, 108, 114, 143],
    [86, 90, 120, 131, 106, 107, 122, 124, 137],
    [77, 125, 126, 142]
  ],
  bt = {
    caramelos: `caramelo`,
    oro: `moneda`,
    boletos: `boleto`,
    medallas: `medalla`
  },
  xt = {
    caramelos: `caramelo`,
    oro: `oro`,
    boletos: `boleto`,
    repelentes: `repelente`,
    superrepelentes: `superrepelente`,
    pociones: `99`,
    superpociones: `100`,
    hiperpociones: `101`,
    shiny: `polvo`
  },
  St = 24;

function Ct(e, t = 1) {
  let n = xt[e];
  if (!n) return se(bt[e], t);
  let r = String(St * Math.max(1, Math.floor(t * 9 / St)));
  return v(`span`, {
    class: `px sprite-recurso`
  }, v(`img`, {
    src: m(`/items/${n}.png`),
    alt: ``,
    width: r,
    height: r,
    draggable: `false`
  }))
}

function U(e) {
  let t = window.PR_IDIOMA.miles(Math.trunc(Math.abs(e)));
  return e < 0 ? `−${t}` : t
}

function wt(e, t = {}) {
  return t.de === void 0 ? t.delta ? e < 0 ? U(e) : `+${U(e)}` : U(e) : `${U(e)}/${U(t.de)}`
}

function Tt(e, t, n = {}) {
  let [r, i] = g().recursos.nombre[e];
  return n.de === void 0 ? `${wt(t,n)} ${Math.abs(t)===1?r:i}` : g().recursos.progreso(U(t), U(n.de), i)
}

function W(e, t, n = {}) {
  let r = n.delta ? t < 0 ? ` gasto` : ` gana` : ``,
    i = Tt(e, t, n);
  return v(`span`, {
    class: `recurso${r}`,
    "data-recurso": e,
    role: `img`,
    "aria-label": i
  }, Ct(e, n.escala ?? 1), v(`b`, {
    class: `num-recurso`
  }, wt(t, n)), n.conNombre ? v(`span`, {
    class: `nombre-recurso`
  }, g().recursos.visible[e][Math.abs(t) === 1 && n.de === void 0 ? 0 : 1]) : null)
}
// What comes back between fights (closing a fight, server/logic/local-server.js): half of the HP lost, and the % a
// fainted one returns with
var Et = {
    deLoPerdido: .5,
    debilitado: 25
  },
  Dt = e => (1 << e) - 1;

function Ot(e) {
  let t = c.filter(t => t.desde === e),
    n = t.filter(e => e.clase === `equipable` && e.efecto.k === `tipo`),
    r = t.filter(e => !n.includes(e)).map(e => e.nombre);
  return n.length > 0 ? [...r, `${n.length} objetos de tipo`] : r
}

function kt(e, t) {
  let n = x(e),
    r = x(t);
  return r > n ? r : null
}

function At(e, t = `kanto`) {
  let n = Be(t),
    r = t === `kanto`,
    i = n.topeDeEtapa[e - 1] ?? 100,
    a = n.topeDeEtapa[e] ?? 100,
    o = n.entrenadoresDeEtapa[e]?.at(-1),
    s = new Set;
  return {
    etapa: e,
    tope: a,
    hueco: kt(i, a),
    arena: (o && He(n, o)?.mapa) ?? null,
    objetos: r ? Ot(e) : [],
    safari: vt[e]?.length ?? 0,
    intermedias: e === _t.medallasParaIntermedias,
    legendarios: r ? lt.filter(t => ft(t, Dt(e), s) && !ft(t, Dt(e - 1), s)) : [],
    despuesDeBlue: r && e === n.etapas
  }
}

function jt(e) {
  return Array.from({
    length: Ve(Be(e))
  }, (t, n) => At(n + 1, e))
}
jt(`kanto`);

function Mt(e) {
  return {
    medallas: L(e.medallas),
    de: I,
    caramelos: e.caramelos,
    oro: e.oro,
    boletos: e.boletos,
    tope: qe(e.medallas)
  }
}

function Nt(e, t, n = 0) {
  let r = t ? t.modo ?? 0 : n,
    i = r === 0 ? Xe(t?.etapa ?? Math.min(I, L(e.medallas) + 1)) : A(r),
    a = et(r, i),
    o = t ? Math.max(0, a.findIndex(e => e.etapa === t.etapa && e.paso === t.paso)) : r === 0 && a.length > 1 && a[0].etapa > 8 ? Math.max(0, Math.min(a.length - 1, window.__PR_LIGA?.paso() ?? 0)) : 0,
    s = a[o] ?? a[0],
    c = s?.entrenador ?? `camper`;
  return {
    etapa: s?.etapa ?? i,
    entrenador: c,
    nombre: H(c),
    paso: o,
    pasos: a.length,
    lider: a.at(-1)?.entrenador ?? c,
    inicio: i,
    enRun: t !== null,
    modo: r
  }
}

function Pt(e) {
  let t = Ue[e - 1]?.at(-1),
    n = t ? H(t).toUpperCase() : `?`,
    r = V();
  return e <= 8 ? r.gimnasioDe(n) : e < I ? r.altoMando(n) : r.campeon(n)
}

function Ft(e) {
  let t = V().lecturas;
  return e.nivel === void 0 ? e.piedra ? (window.PR_IDIOMA.t(`items.${piedraItem(e.piedra)}`) ?? e.piedra).toUpperCase() : t.intercambio : t.nv(e.nivel)
}

// The item of an evolution stone (catalog: efecto { k: "piedra", piedra }): its name and gender are in the language files
function piedraItem(e) {
  return c.find(t => t.efecto?.k === `piedra` && t.efecto.piedra === e)?.id
}

function It(e, t) {
  let n = V().lecturas,
    r = pt(e);
  if (r) return B[r].paradoja ? n.origenParadoja(V().comoSeAbre[r], V().comoSeAbre[r + `:linea`]) : n.origenLegendario(V().comoSeAbre[r]);
  let i = a(e);
  if (!i) return Rt(e);
  let {
    evolucion: o
  } = i;
  return o.nivel === void 0 ? o.piedra ? n.evolucionaConPiedra(t(i.de), {
    ref: `items.${piedraItem(o.piedra)}`
  }) : n.evolucionaPorCambio(t(i.de)) : n.evolucionaPorNivel(t(i.de), o.nivel)
}

function Lt(e) {
  let t = z.combatesQuePaganPorDia,
    n = Math.min(t, e?.pagadosHoy ?? 0);
  return {
    pagados: n,
    tope: t,
    quedan: t - n
  }
}

function Rt(e) {
  let t = V().lecturas,
    n = vt.findIndex(t => t.includes(e));
  return e === 1e3 ? t.safariCompleto : n < 0 ? t.safariNada : n === 0 ? t.safariDesdeElPrincipio : t.safariConMedallas(n)
}

function zt(e) {
  let t = [
    [{
      dex: e,
      como: null
    }]
  ];
  for (let e = 0; e < 3; e++) {
    let e = (t.at(-1) ?? []).flatMap(e => s(e.dex).map(e => ({
      dex: e.a,
      como: Ft(e),
      piedra: e.piedra
    })));
    if (e.length === 0) break;
    e.filter(e => e.piedra).length > 1 && e.forEach(e => {
      e.piedra && (e.como = V().lecturas.piedra.toUpperCase())
    });
    t.push(e)
  }
  return t
}
var Bt = e => ee(e) ? h(e) : e;

function prGrupoTienda(e) {
  let t = e.efecto?.k ?? ``;
  return e.clase === `baya` ? `bayas` : e.clase === `evolucion` ? `evolutivos` : e.clase === `consumible` ? t.startsWith(`hierba`) ? `hierbas` : t.startsWith(`semilla`) ? `semillas` : t === `gema` ? `gemas` : `consumibles` : e.clase === `cristal` ? t.startsWith(`z`) ? `cristalesZ` : `seguros` : t === `mega` ? `megas` : t === `tipo` ? `tipo` : t === `dinamax` || t.startsWith(`tera`) ? `especiales` : e.efecto?.especies ? `exclusivos` : `equipables`
}

function Vt(e) {
  let t = c.filter(t => t.desde === e && t.clase !== `pocion`),
    n = V().lecturas.grupos,
    r = new Map;
  for (let e of t) {
    let t = prGrupoTienda(e);
    r.has(t) || r.set(t, []), r.get(t).push(e)
  }
  return Object.keys(n).filter(e => r.has(e)).map(e => {
    let t = r.get(e);
    return t.length === 1 ? f(t[0]) : typeof n[e] == `function` ? n[e](t.length) : n[e]
  }).concat(window.__PR_TIENDA_ENT?.gimnasio(e) ?? [])
}

function Ht(e, t = Bt, n = !0) {
  let r = At(e),
    i = V().lecturas,
    a = Vt(e);
  return [r.despuesDeBlue ? i.vueltaYDesafios : n ? i.tope(r.tope) : null, r.hueco ? i.hueco(r.hueco) : null, e <= 8 && e % 2 === 0 ? i.lugarEquipo(2 + e / 2) : null, r.arena ? i.arena(t(r.arena).toUpperCase()) : null, a.length > 0 ? i.market(a.join(`, `).toUpperCase()) : null, r.safari > 0 || r.intermedias ? i.safari(window.PR_IDIOMA.unir([r.safari > 0 ? i.especiesNuevas(r.safari) : null, r.intermedias ? i.intermedias : null].filter(Boolean)).toUpperCase()) : null, ...r.legendarios.map(e => i.legendario(p(e, B[e].nombre).toUpperCase())), e === 1 ? i.abreMenu.laboratorio : e === 2 ? i.abreMenu.entrenamiento : null].filter(e => e !== null).join(` · `)
}

function Ut(e) {
  let t = V().lecturas.sinPago;
  return e.sinPago === `abandono` ? t.abandono : e.sinPago === `tope` ? t.tope : e.sinPago === `base` ? t.base : null
}

function Wt(e, t) {
  return e ? {
    caramelos: e.caramelos + t.caramelos,
    oro: e.oro + t.oro,
    boletos: e.boletos + t.boletos,
    medalla: e.medalla || t.medalla,
    primeraVictoria: e.primeraVictoria || t.primeraVictoria,
    llegoAlLider: e.llegoAlLider || t.llegoAlLider,
    sinPago: t.sinPago ?? e.sinPago,
    ...t.cinta !== void 0 || e.cinta !== void 0 ? {
      cinta: t.cinta ?? e.cinta
    } : {}
  } : t
}

function Gt(e, t = 0) {
  return j(t) ? e <= 0 : e === Et.debilitado
}

// What a mode heals between fights, for the "?" of the gym screen and of the send-out order. In a hardcore profile the
// fainted ones are lost, so nothing is said about them coming back
function Kt(e = 0) {
  let t = V().lecturas,
    p = window.__PR_PERFILES,
    x = !!p?.hardcore(p.activo()),
    r = x ? t.conRecuperacionExtremo : t.conRecuperacion;
  return window.__PR_TORNEO?.es(e) ? x ? t.curaTorneoExtremo : t.curaTorneo : j(e) ? t.sinRecuperacion : k(e) === `ultima` ? `${r} ${t.curaUltima}` : r
}
var G = window.PR_IDIOMA.dicc("matchFlow");

var Jt = 3e3;

function Yt(e = Jt) {
  let t = null,
    n = n => t !== null && n - t < e;
  return {
    tocar(e) {
      return n(e) ? (t = null, `confirmado`) : (t = e, `armado`)
    },
    armado: n,
    desarmar() {
      t = null
    }
  }
}

var K = (e, t) => v(`span`, {
  class: `chip-premio ${t}`,
  "data-forma": `/ /`
}, e);

function Zt(e) {
  if (!e) return v(`div`, {
    class: `premio-encuentro`
  }, v(`span`, {
    class: `sin-premio`
  }, G().premio.sinPago));
  let t = G().premio,
    n = [e.caramelos > 0 ? K(W(`caramelos`, e.caramelos, {
      delta: !0,
      conNombre: !0
    }), `caramelos`) : null, e.oro > 0 ? K(W(`oro`, e.oro, {
      delta: !0,
      conNombre: !0
    }), `oro`) : null, e.boletos > 0 ? K(W(`boletos`, e.boletos, {
      delta: !0,
      conNombre: !0
    }), `boletos`) : null, e.primeraVictoria ? K(t.primeraVictoria, `hito`) : null, e.llegoAlLider ? K(t.llegasteAlLider, `hito`) : null, e.cinta === void 0 ? null : K(t.cinta(ht(e.cinta).nombre.toUpperCase()), `hito`)].filter(e => e !== null),
    r = Ut(e),
    i = n.length === 0 && !r ? t.noPago : null;
  return v(`div`, {
    class: `premio-encuentro`
  }, ...n, ...[r ?? i].flatMap(e => e ? [v(`span`, {
    class: `sin-premio`
  }, e)] : []))
}
var Qt = e => e !== null && e.sinPago !== `base` && e.caramelos + e.oro + e.boletos > 0,
  q = window.PR_IDIOMA.dicc("donate"),
  J = e => ({
    href: oe(n()),
    target: `_blank`,
    rel: `noopener noreferrer`,
    class: e
  });

function Y(e = `enlace-cafecito`, t = q().enlace) {
  return v(`a`, J(e), t)
}

function $t(e) {
  let t = q();
  return e === `victoria` ? v(`p`, {
    class: `linea-cafecito victoria`
  }, t.victoria, ` `, Y(`enlace-cafecito`, t.victoriaEnlace)) : v(`p`, {
    class: `linea-cafecito ${e}`
  }, t[e], ` `, Y())
}


function tn(e) {
  return ne(e) ? an() : null
}

function nn(e, t) {
  return e ? e.abierta && window.__PR_KEYS.es(t, `volver`) ? (e.cerrar(), !0) : e.contiene(t.target) : !1
}
var rn = 1500;

function an() {
  let e = q().tarjeta,
    t = !0,
    n, r = () => {
      t = !1, clearTimeout(n), c.remove()
    },
    i = v(`a`, {
      ...J(re({
        chico: !0,
        clase: `invitar-cafecito`
      })),
      "data-forma": `/ /`
    }, e.invitar);
  i.addEventListener(`click`, () => l(`invito`));
  let a = v(`p`, {
      class: `texto-cafecito`
    }, e.texto),
    o = v(`div`, {
      class: `acciones-cafecito sombra-chica`
    }, i, _(e.ahoraNo, r, {
      chico: !0
    })),
    s = _(e.yaInvite, () => {
      ie(`invito`), a.textContent = e.gracias, o.remove(), n = setTimeout(r, rn)
    }, {
      rol: `fantasma`,
      clase: `ya-invite-cafecito`
    }),
    c = we({
      acento: `ctx`,
      titulo: e.titulo,
      clase: `tarjeta-cafecito`,
      chaflan: 12,
      attrs: {
        role: `complementary`,
        "aria-label": e.aria
      }
    }, a, o, v(`div`, {
      class: `pie-cafecito`
    }, s, _(e.noMostrarMas, () => l(`noMostrarMas`), {
      rol: `fantasma`,
      clase: `no-mostrar-cafecito`
    })));

  function l(e) {
    ie(e), r()
  }
  return {
    el: c,
    get abierta() {
      return t
    },
    contiene: e => e instanceof Node && c.contains(e),
    cerrar: r
  }
}

function mn(e, t) {
  return e === null ? `empate` : e === t ? `ganaste` : `perdiste`
}

var yn = window.PR_IDIOMA.dicc("networkMatch");

function bn(e) {
  let t = Math.max(0, Math.round(e));
  return `${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`
}

export {
  et as $, Kt as A, H as B, Yt as C, fe as Ct, zt as D, Ht as E, Wt as F, z as G, V as H, Ft as I, st as J, ct as K, Ct as L, Lt as M, Nt as N, Bt as O, Mt as P, Je as Q, W as R, xe as St, Gt as T, B as U, ht as V, pt as W, I as X, it as Y, tn as _, Se as _t, E as at, Qt as b, ve as bt, k as ct, Ae as dt, Ke as et, T as ft, $t as g, _e as gt, Y as h, he as ht, yn as i, qe as it, It as j, Pt as k, mn as l, Oe as lt, x as mt, L as nt, O as ot, we as pt, ot as q, bn as r, R as rt, je as st, Ge as tt, nn as v, me as vt, G as w, de as wt, Jt as x, C as xt, Zt as y, ye as yt, _t as z
};
