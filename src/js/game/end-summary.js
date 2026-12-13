import {
  n as e
} from "/js/game/trainers.js";
import {
  a as t,
  i as n
} from "/js/game/language.js";
import {
  Bi as r,
  uo as i
} from "/js/rules/regions.js";
import {
  c as a,
  h as o,
  l as s,
  t as c,
  u as l,
  v as u
} from "/js/game/catalog.js";
import {
  n as d,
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
  _t as te,
  et as _,
  h as ne,
  it as re,
  ot as v,
  p as ie,
  t as ae,
  v as oe,
  y as se
} from "/js/game/hud-stages.js";
import {
  n as ce
} from "/js/game/team.js";
import {
  t as y
} from "/js/game/arena-route.js";
import {
  DEFAULT_FLOOR
} from "/js/game/arena-art.js";
var b = [
    [`lights`, `lights.png`, 828, 64],
    [`high-stands`, `high-stands.png`, 863, 52],
    [`low-stands`, `low-stands.png`, 861, 53],
    [`wall`, `wall.png`, 856, 14]
  ],
  // No audience (route / training / events / legendaries): same layers, empty stands
  gradasVacias = {
    "high-stands": `high-stands-empty.png`,
    "low-stands": `low-stands-empty.png`
  },
  le = b.reduce((e, [, , , t]) => e + t * 2, 0);

function ue(e) {
  return e === `lectura` ? [`tono`, `oscuro`, `rayas`] : e === `apagado` ? [`oscuro suave`] : []
}

function de(e = {}) {
  let t = 0,
    // The loading background / screens follows __PR_FONDO (publico)
    conPublico = window.__PR_FONDO?.conPublico?.() !== !1,
    n = b.map(([capa, archivo, ancho, alto]) => {
      let archivoFinal = conPublico ? archivo : gradasVacias[capa] || archivo,
        i = v(`img`, {
        class: `capa`,
        src: m(y + archivoFinal),
        alt: ``,
        draggable: `false`,
        "data-capa": capa
      });
      return i.style.top = `${t}px`, i.style.width = `${ancho*2}px`, i.style.height = `${alto*2}px`, i.style.marginLeft = `${-ancho}px`, t += alto * 2, i
    }),
    r = v(`div`, {
      class: `piso`
    });
  r.style.top = `${le}px`, r.style.backgroundImage = `url("${DEFAULT_FLOOR}")`, window.__PR_FONDO?.aplicar(r);
  let i = v(`div`, {
    class: `primer-plano`
  });
  i.style.backgroundImage = `url("${m(`${y}foreground.png`)}")`;
  let a = v(`div`, {
    class: `velo-gradas`
  });
  a.style.height = `${le}px`;
  let o = e.modo ?? `natural`;
  return v(`div`, {
    class: `estadio`,
    "data-modo": o
  }, ...n, a, r, i, ...ue(o).map(e => v(`div`, {
    class: `encima-estadio ${e}`,
    "aria-hidden": `true`
  })))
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
  w = [{
    especie: `pidgeot`,
    nivel: 63,
    movimientos: [`fly`, `air-slash`, `hyper-beam`, `u-turn`]
  }, {
    especie: `alakazam`,
    nivel: 63,
    movimientos: [`psychic`, `shadow-ball`, `focus-blast`, `energy-ball`]
  }, {
    especie: `rhydon`,
    nivel: 63,
    movimientos: [`earthquake`, `rock-slide`, `supercell-slam`, `flamethrower`]
  }],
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
      nombre: `Historia`,
      regla: ``,
      boletos: 0
    },
    vuelta: {
      nombre: `Vuelta completa`,
      regla: `Los 29 combates seguidos, de Brock a Blue. Perder vuelve a Brock.`,
      boletos: D.boletosVuelta
    },
    tope5: {
      nombre: `Tope −5`,
      regla: `Tus Pokémon combaten ${D.topeMenos} niveles debajo del tope de cada rival.`,
      boletos: D.boletosDesafio
    },
    sinObjetos: {
      nombre: `Sin objetos`,
      regla: `Ni equipables ni bayas ni consumibles entran al combate.`,
      boletos: D.boletosDesafio
    },
    sinEvolucionar: {
      nombre: `Sin evolucionar`,
      regla: `Solo Pokémon que todavía pueden evolucionar.`,
      boletos: D.boletosDesafio
    },
    monotipo: {
      nombre: `Mono-tipo`,
      regla: `Todo el roster comparte un tipo.`,
      boletos: D.boletosDesafio
    },
    rosterDe3: {
      nombre: `Roster de 3`,
      regla: ``,
      boletos: D.boletosDesafio
    },
    sinRecuperacion: {
      nombre: `Sin recuperación`,
      regla: `Entre combate y combate no se recupera nada.`,
      boletos: D.boletosDesafio
    },
    ultima: {
      nombre: `Última resistencia`,
      regla: `21 combates a nivel 100. Las parejas salen juntas. Recuperación normal dentro del gimnasio y cura total al superarlo.`,
      boletos: 0
    },
    torneoDobles: {
      nombre: `Torneo dobles`,
      regla: `8 combates 2 contra 2 con Blue a tu lado, contra un líder y un entrenador al azar. Tus 3 primeros los manejas tú y el resto, Blue. Te curas al 100% entre combates.`,
      boletos: 0
    },
    torneoIndividual: {
      nombre: `Torneo individual`,
      regla: `8 combates contra líderes, el Alto Mando y Blue, al azar. Te curas al 100% entre combates.`,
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

function je(e, t) {
  let n = k(e);
  return n === `sinObjetos` && t.some(e => e.conObjeto) ? `sinObjetos` : n === `sinEvolucionar` && !t.every(e => e.evoluciona) ? `sinEvolucionar` : n === `monotipo` && !(t[0]?.tipos ?? []).some(e => t.every(t => t.tipos.includes(e))) ? `monotipo` : null
}
var Me = {
    sinObjetos: `Para este desafío ningún Pokémon de tu roster puede llevar objetos.`,
    sinEvolucionar: `Para este desafío todo tu roster tiene que poder evolucionar todavía.`,
    monotipo: `Para este desafío todo tu roster tiene que compartir un tipo.`
  },
  Ne = `rod.abe.falkner.bugcatcher.twins.bugsy.carrie.victoria.whitney.sage.medium.morty.yoshi.lao.chuck.huey.gentleman.jasmine.skier.boarder.pryce.acetrainer.acetrainerf.clair.will.koga2.bruno2.karen.lance2`.split(`.`),
  Pe = `rojo`,
  Fe = [...Te, 66],
  Ie = [
    [`rod`, `abe`, `falkner`],
    [`bugcatcher`, `twins`, `bugsy`],
    [`carrie`, `victoria`, `whitney`],
    [`sage`, `medium`, `morty`],
    [`yoshi`, `lao`, `chuck`],
    [`huey`, `gentleman`, `jasmine`],
    [`skier`, `boarder`, `pryce`],
    [`acetrainer`, `acetrainerf`, `clair`],
    [`will`],
    [`koga2`],
    [`bruno2`],
    [`karen`],
    [`lance2`],
    [Pe]
  ],
  Le = {
    rod: `Ornitólogo Rod`,
    abe: `Ornitólogo Abe`,
    falkner: `Pegaso`,
    bugcatcher: `Cazabichos`,
    twins: `Gemelas`,
    bugsy: `Antón`,
    carrie: `Chica Carrie`,
    victoria: `Modelo Victoria`,
    whitney: `Blanca`,
    sage: `Sabio`,
    medium: `Médium`,
    morty: `Morti`,
    yoshi: `Karateka Yoshi`,
    lao: `Karateka Lao`,
    chuck: `Aníbal`,
    huey: `Marinero Huey`,
    gentleman: `Aristócrata`,
    jasmine: `Yasmina`,
    skier: `Esquiadora`,
    boarder: `Snowboarder`,
    pryce: `Fredo`,
    acetrainer: `Entrenador Guay`,
    acetrainerf: `Entrenadora Guay`,
    clair: `Débora`,
    will: `Mento`,
    koga2: `Koga`,
    bruno2: `Bruno`,
    karen: `Karen`,
    lance2: `Lance`,
    rojo: `Red`
  },
  Re = {
    rod: {
      mapa: `nido-suave`,
      etapa: 1,
      habilidad: 1.1,
      personalidad: `balanceado`,
      equipo: [{
        especie: `pidgey`,
        nivel: 9,
        movimientos: [`swift`, `wing-attack`]
      }, {
        especie: `hoothoot`,
        nivel: 10,
        movimientos: [`swift`, `wing-attack`, `growl`]
      }, {
        especie: `spearow`,
        nivel: 11,
        movimientos: [`swift`, `wing-attack`, `growl`]
      }]
    },
    abe: {
      mapa: `nido-suave`,
      etapa: 1,
      habilidad: 1.2,
      personalidad: `balanceado`,
      equipo: [{
        especie: `spearow`,
        nivel: 10,
        movimientos: [`swift`, `wing-attack`, `growl`]
      }, {
        especie: `pidgey`,
        nivel: 11,
        movimientos: [`swift`, `wing-attack`, `sand-attack`]
      }, {
        especie: `hoothoot`,
        nivel: 12,
        movimientos: [`swift`, `wing-attack`, `growl`]
      }]
    },
    falkner: {
      mapa: `nido-suave`,
      etapa: 1,
      habilidad: 1.3,
      personalidad: `agresivo`,
      equipo: [{
        especie: `pidgey`,
        nivel: 12,
        movimientos: [`swift`, `wing-attack`, `sand-attack`]
      }, {
        especie: `hoothoot`,
        nivel: 13,
        movimientos: [`swift`, `wing-attack`, `growl`]
      }, {
        especie: `pidgeotto`,
        nivel: 14,
        movimientos: [`swift`, `wing-attack`, `sand-attack`]
      }]
    },
    bugcatcher: {
      mapa: `bosque`,
      etapa: 2,
      habilidad: 1.45,
      personalidad: `balanceado`,
      equipo: [{
        especie: `caterpie`,
        nivel: 16,
        movimientos: [`bug-bite`, `electroweb`, `tackle`, `string-shot`]
      }, {
        especie: `weedle`,
        nivel: 17,
        movimientos: [`bug-bite`, `electroweb`, `poison-sting`, `string-shot`]
      }, {
        especie: `ledyba`,
        nivel: 18,
        movimientos: [`aerial-ace`, `hidden-power`, `bug-bite`, `protect`]
      }]
    },
    twins: {
      mapa: `bosque`,
      etapa: 2,
      habilidad: 1.6,
      personalidad: `balanceado`,
      equipo: [{
        especie: `spinarak`,
        nivel: 17,
        movimientos: [`bug-bite`, `hidden-power`, `night-shade`, `protect`]
      }, {
        especie: `ledyba`,
        nivel: 18,
        movimientos: [`aerial-ace`, `hidden-power`, `bug-bite`, `protect`]
      }, {
        especie: `paras`,
        nivel: 19,
        movimientos: [`bug-bite`, `aerial-ace`, `metal-claw`, `protect`]
      }]
    },
    bugsy: {
      mapa: `bosque`,
      etapa: 2,
      habilidad: 1.75,
      personalidad: `agresivo`,
      equipo: [{
        especie: `metapod`,
        nivel: 19,
        movimientos: [`bug-bite`, `electroweb`, `tackle`, `string-shot`]
      }, {
        especie: `kakuna`,
        nivel: 20,
        movimientos: [`bug-bite`, `electroweb`, `poison-sting`, `string-shot`]
      }, {
        especie: `scyther`,
        nivel: 21,
        movimientos: [`x-scissor`, `air-slash`, `brick-break`, `protect`]
      }]
    },
    carrie: {
      mapa: `jardin`,
      etapa: 3,
      habilidad: 1.9,
      personalidad: `balanceado`,
      equipo: [{
        especie: `snubbull`,
        nivel: 21,
        movimientos: [`dazzling-gleam`, `shadow-ball`, `dig`, `protect`]
      }, {
        especie: `sentret`,
        nivel: 22,
        movimientos: [`slam`, `shadow-ball`, `dig`, `protect`]
      }, {
        especie: `jigglypuff`,
        nivel: 23,
        movimientos: [`dazzling-gleam`, `shadow-ball`, `dig`, `teleport`]
      }]
    },
    victoria: {
      mapa: `jardin`,
      etapa: 3,
      habilidad: 2.1,
      personalidad: `balanceado`,
      equipo: [{
        especie: `sentret`,
        nivel: 22,
        movimientos: [`slam`, `shadow-ball`, `dig`, `protect`]
      }, {
        especie: `clefairy`,
        nivel: 23,
        movimientos: [`dazzling-gleam`, `shadow-ball`, `dig`, `teleport`]
      }, {
        especie: `teddiursa`,
        nivel: 24,
        movimientos: [`headbutt`, `dig`, `crunch`, `protect`]
      }]
    },
    whitney: {
      mapa: `jardin`,
      etapa: 3,
      habilidad: 2.3,
      personalidad: `agresivo`,
      equipo: [{
        especie: `clefairy`,
        nivel: 24,
        movimientos: [`dazzling-gleam`, `shadow-ball`, `dig`, `teleport`]
      }, {
        especie: `furret`,
        nivel: 25,
        movimientos: [`slam`, `shadow-ball`, `dig`, `protect`]
      }, {
        especie: `miltank`,
        nivel: 26,
        movimientos: [`present`, `shadow-ball`, `reversal`, `protect`]
      }]
    },
    sage: {
      mapa: `cementerio-lejos`,
      etapa: 4,
      habilidad: 2.5,
      personalidad: `defensivo`,
      equipo: [{
        especie: `gastly`,
        nivel: 26,
        movimientos: [`shadow-ball`, `poison-jab`, `dazzling-gleam`, `protect`]
      }, {
        especie: `natu`,
        nivel: 27,
        movimientos: [`drill-peck`, `shadow-ball`, `dazzling-gleam`, `teleport`]
      }, {
        especie: `haunter`,
        nivel: 28,
        movimientos: [`shadow-ball`, `poison-jab`, `dazzling-gleam`, `protect`]
      }]
    },
    medium: {
      mapa: `cementerio-lejos`,
      etapa: 4,
      habilidad: 2.7,
      personalidad: `defensivo`,
      equipo: [{
        especie: `gastly`,
        nivel: 27,
        movimientos: [`shadow-ball`, `poison-jab`, `dazzling-gleam`, `protect`]
      }, {
        especie: `misdreavus`,
        nivel: 28,
        movimientos: [`shadow-ball`, `dazzling-gleam`, `dark-pulse`, `protect`]
      }, {
        especie: `haunter`,
        nivel: 29,
        movimientos: [`shadow-ball`, `poison-jab`, `dazzling-gleam`, `protect`]
      }]
    },
    morty: {
      mapa: `cementerio-lejos`,
      etapa: 4,
      habilidad: 2.9,
      personalidad: `defensivo`,
      equipo: [{
        especie: `haunter`,
        nivel: 29,
        movimientos: [`shadow-ball`, `poison-jab`, `dazzling-gleam`, `protect`]
      }, {
        especie: `misdreavus`,
        nivel: 30,
        movimientos: [`shadow-ball`, `dazzling-gleam`, `dark-pulse`, `protect`]
      }, {
        especie: `gengar`,
        nivel: 31,
        movimientos: [`shadow-ball`, `poison-jab`, `dazzling-gleam`, `protect`]
      }]
    },
    yoshi: {
      mapa: `dojo`,
      etapa: 5,
      habilidad: 4.1,
      personalidad: `agresivo`,
      equipo: [{
        especie: `machop`,
        nivel: 32,
        movimientos: [`brick-break`, `dig`, `poison-jab`, `protect`]
      }, {
        especie: `mankey`,
        nivel: 33,
        movimientos: [`brick-break`, `dig`, `poison-jab`, `protect`]
      }, {
        especie: `hitmontop`,
        nivel: 34,
        movimientos: [`reversal`, `dig`, `rock-slide`, `protect`]
      }]
    },
    lao: {
      mapa: `dojo`,
      etapa: 5,
      habilidad: 4.15,
      personalidad: `agresivo`,
      equipo: [{
        especie: `primeape`,
        nivel: 33,
        movimientos: [`brick-break`, `dig`, `poison-jab`, `protect`]
      }, {
        especie: `machoke`,
        nivel: 34,
        movimientos: [`brick-break`, `dig`, `poison-jab`, `protect`]
      }, {
        especie: `hitmonlee`,
        nivel: 35,
        movimientos: [`aura-sphere`, `take-down`, `bounce`, `protect`]
      }]
    },
    chuck: {
      mapa: `dojo`,
      etapa: 5,
      habilidad: 4.2,
      personalidad: `agresivo`,
      equipo: [{
        especie: `primeape`,
        nivel: 35,
        movimientos: [`brick-break`, `thunderbolt`, `take-down`, `protect`]
      }, {
        especie: `machoke`,
        nivel: 36,
        movimientos: [`brick-break`, `flamethrower`, `take-down`, `protect`]
      }, {
        especie: `poliwrath`,
        nivel: 37,
        movimientos: [`surf`, `ice-beam`, `psychic`, `protect`]
      }]
    },
    huey: {
      mapa: `faro`,
      etapa: 6,
      habilidad: 4.25,
      personalidad: `balanceado`,
      equipo: [{
        especie: `tentacruel`,
        nivel: 37,
        movimientos: [`surf`, `ice-beam`, `sludge-bomb`, `protect`]
      }, {
        especie: `magnemite`,
        nivel: 38,
        movimientos: [`thunderbolt`, `take-down`, `flash-cannon`, `teleport`]
      }, {
        especie: `kingler`,
        nivel: 39,
        movimientos: [`surf`, `ice-beam`, `take-down`, `protect`]
      }]
    },
    gentleman: {
      mapa: `faro`,
      etapa: 6,
      habilidad: 4.4,
      personalidad: `balanceado`,
      equipo: [{
        especie: `growlithe`,
        nivel: 38,
        movimientos: [`heat-wave`, `play-rough`, `wild-charge`, `protect`]
      }, {
        especie: `skarmory`,
        nivel: 39,
        movimientos: [`fly`, `take-down`, `flash-cannon`, `protect`]
      }, {
        especie: `magneton`,
        nivel: 40,
        movimientos: [`thunderbolt`, `take-down`, `flash-cannon`, `teleport`]
      }]
    },
    jasmine: {
      mapa: `faro`,
      etapa: 6,
      habilidad: 4.55,
      personalidad: `defensivo`,
      equipo: [{
        especie: `magneton`,
        nivel: 40,
        movimientos: [`thunderbolt`, `take-down`, `flash-cannon`, `teleport`]
      }, {
        especie: `skarmory`,
        nivel: 41,
        movimientos: [`fly`, `take-down`, `flash-cannon`, `protect`]
      }, {
        especie: `steelix`,
        nivel: 42,
        movimientos: [`earth-power`, `take-down`, `dragon-pulse`, `protect`]
      }]
    },
    skier: {
      mapa: `hielo`,
      etapa: 7,
      habilidad: 4.7,
      personalidad: `balanceado`,
      equipo: [{
        especie: `swinub`,
        nivel: 42,
        movimientos: [`ice-beam`, `earth-power`, `take-down`, `protect`]
      }, {
        especie: `jynx`,
        nivel: 43,
        movimientos: [`ice-beam`, `psychic`, `energy-ball`, `teleport`]
      }, {
        especie: `dewgong`,
        nivel: 44,
        movimientos: [`ice-beam`, `surf`, `play-rough`, `protect`]
      }]
    },
    boarder: {
      mapa: `hielo`,
      etapa: 7,
      habilidad: 4.9,
      personalidad: `agresivo`,
      equipo: [{
        especie: `seel`,
        nivel: 43,
        movimientos: [`surf`, `ice-beam`, `take-down`, `protect`]
      }, {
        especie: `sneasel`,
        nivel: 44,
        movimientos: [`ice-beam`, `surf`, `take-down`, `protect`]
      }, {
        especie: `piloswine`,
        nivel: 45,
        movimientos: [`ice-beam`, `earth-power`, `take-down`, `protect`]
      }]
    },
    pryce: {
      mapa: `hielo`,
      etapa: 7,
      habilidad: 5.1,
      personalidad: `defensivo`,
      equipo: [{
        especie: `dewgong`,
        nivel: 45,
        movimientos: [`ice-beam`, `surf`, `play-rough`, `protect`]
      }, {
        especie: `delibird`,
        nivel: 46,
        movimientos: [`fly`, `ice-beam`, `take-down`, `protect`]
      }, {
        especie: `piloswine`,
        nivel: 47,
        movimientos: [`ice-beam`, `earth-power`, `take-down`, `protect`]
      }]
    },
    acetrainer: {
      mapa: `guarida`,
      etapa: 8,
      habilidad: 5.2,
      personalidad: `balanceado`,
      equipo: [{
        especie: `dratini`,
        nivel: 46,
        movimientos: [`dragon-pulse`, `flamethrower`, `ice-beam`, `protect`]
      }, {
        especie: `seadra`,
        nivel: 47,
        movimientos: [`surf`, `ice-beam`, `take-down`, `protect`]
      }, {
        especie: `dragonair`,
        nivel: 48,
        movimientos: [`dragon-pulse`, `flamethrower`, `ice-beam`, `protect`]
      }]
    },
    acetrainerf: {
      mapa: `guarida`,
      etapa: 8,
      habilidad: 5.3,
      personalidad: `balanceado`,
      equipo: [{
        especie: `seadra`,
        nivel: 47,
        movimientos: [`surf`, `ice-beam`, `take-down`, `protect`]
      }, {
        especie: `gyarados`,
        nivel: 48,
        movimientos: [`surf`, `flamethrower`, `ice-beam`, `protect`]
      }, {
        especie: `dragonair`,
        nivel: 49,
        movimientos: [`dragon-pulse`, `flamethrower`, `ice-beam`, `protect`]
      }]
    },
    clair: {
      mapa: `guarida`,
      etapa: 8,
      habilidad: 5.4,
      personalidad: `agresivo`,
      equipo: [{
        especie: `dragonair`,
        nivel: 48,
        movimientos: [`dragon-pulse`, `flamethrower`, `ice-beam`, `protect`]
      }, {
        especie: `gyarados`,
        nivel: 49,
        movimientos: [`surf`, `flamethrower`, `ice-beam`, `protect`]
      }, {
        especie: `kingdra`,
        nivel: 50,
        movimientos: [`outrage`, `double-edge`, `blizzard`, `protect`]
      }]
    },
    will: {
      mapa: `psiquica-dura`,
      etapa: 9,
      habilidad: 5.55,
      personalidad: `defensivo`,
      equipo: [{
        especie: `jynx`,
        nivel: 52,
        movimientos: [`blizzard`, `double-edge`, `focus-blast`, `teleport`]
      }, {
        especie: `exeggutor`,
        nivel: 53,
        movimientos: [`power-whip`, `double-edge`, `earthquake`, `teleport`]
      }, {
        especie: `xatu`,
        nivel: 54,
        movimientos: [`future-sight`, `double-edge`, `solar-beam`, `teleport`]
      }]
    },
    koga2: {
      mapa: `veneno-dura`,
      etapa: 10,
      habilidad: 5.7,
      personalidad: `defensivo`,
      equipo: [{
        especie: `ariados`,
        nivel: 54,
        movimientos: [`megahorn`, `double-edge`, `solar-beam`, `protect`]
      }, {
        especie: `venomoth`,
        nivel: 55,
        movimientos: [`sludge-bomb`, `double-edge`, `solar-beam`, `teleport`]
      }, {
        especie: `crobat`,
        nivel: 56,
        movimientos: [`brave-bird`, `double-edge`, `heat-wave`, `protect`]
      }]
    },
    bruno2: {
      mapa: `dojo-duro`,
      etapa: 11,
      habilidad: 5.85,
      personalidad: `agresivo`,
      equipo: [{
        especie: `hitmontop`,
        nivel: 56,
        movimientos: [`high-jump-kick`, `double-edge`, `earthquake`, `protect`]
      }, {
        especie: `hitmonlee`,
        nivel: 57,
        movimientos: [`high-jump-kick`, `double-edge`, `earthquake`, `protect`]
      }, {
        especie: `machamp`,
        nivel: 58,
        movimientos: [`superpower`, `double-edge`, `fire-blast`, `protect`]
      }]
    },
    karen: {
      mapa: `emboscada`,
      etapa: 12,
      habilidad: 5.95,
      personalidad: `agresivo`,
      equipo: [{
        especie: `umbreon`,
        nivel: 58,
        movimientos: [`crunch`, `double-edge`, `zap-cannon`, `protect`]
      }, {
        especie: `gengar`,
        nivel: 59,
        movimientos: [`sludge-bomb`, `double-edge`, `focus-blast`, `protect`]
      }, {
        especie: `houndoom`,
        nivel: 60,
        movimientos: [`flare-blitz`, `double-edge`, `solar-beam`, `protect`]
      }]
    },
    lance2: {
      mapa: `guarida-dura`,
      etapa: 13,
      habilidad: 6,
      personalidad: `agresivo`,
      equipo: [{
        especie: `gyarados`,
        nivel: 61,
        movimientos: [`hurricane`, `outrage`, `double-edge`, `protect`]
      }, {
        especie: `aerodactyl`,
        nivel: 62,
        movimientos: [`hurricane`, `double-edge`, `fire-blast`, `protect`]
      }, {
        especie: `dragonite`,
        nivel: 63,
        movimientos: [`outrage`, `superpower`, `double-edge`, `protect`]
      }]
    },
    rojo: {
      mapa: `estadio`,
      etapa: 14,
      habilidad: 6,
      personalidad: `balanceado`,
      equipo: [{
        especie: `espeon`,
        nivel: 64,
        movimientos: [`future-sight`, `double-edge`, `zap-cannon`, `protect`]
      }, {
        especie: `snorlax`,
        nivel: 65,
        movimientos: [`double-edge`, `outrage`, `superpower`, `protect`]
      }, {
        especie: `pikachu`,
        nivel: 66,
        movimientos: [`thunder`, `double-edge`, `iron-tail`, `protect`]
      }]
    }
  },
  M = 13,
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
      if (!r) throw Error(`Etapa sin entrenadores: ${n+1}`);
      return e[r]
    }),
    topeDeEtapa: Te,
    nombres: {
      camper: `Campista`,
      hiker: `Montañero`,
      brock: `Brock`,
      swimmer: `Nadador`,
      picnicker: `Dominguera`,
      misty: `Misty`,
      sailor: `Marinero`,
      rocker: `Rocker`,
      ltsurge: `Teniente Surge`,
      jessie: `Jessie`,
      james: `James`,
      karateka: `Maestro Karate`,
      bugcatcher: `Cazabichos`,
      fisherman: `Pescador`,
      engineer: `Ingeniero`,
      birdkeeper: `Pajarero`,
      scientist: `Científico`,
      gentleman: `Caballero`,
      pokemaniac: `Pokémaníaco`,
      biker: `Motero`,
      youngster: `Joven`,
      oak: `Profesor Oak`,
      beauty: `Modelo`,
      lass: `Chica`,
      erika: `Erika`,
      juggler: `Malabarista`,
      tamer: `Domador`,
      koga: `Koga`,
      psychic: `Médium Psíquico`,
      channeler: `Médium`,
      sabrina: `Sabrina`,
      supernerd: `Supernerd`,
      burglar: `Ladrón`,
      blaine: `Blaine`,
      rocketgrunt: `Recluta Rocket`,
      teamrocket: `Equipo Rocket`,
      giovanni: `Giovanni`,
      lorelei: `Lorelei`,
      bruno: `Bruno`,
      agatha: `Agatha`,
      lance: `Lance`,
      azul: `Blue`
    }
  },
  ze = {
    region: `johto`,
    etapas: M,
    etapaFinal: 14,
    primeraEtapaDeLaElite: N,
    ids: Ne,
    entrenadores: Re,
    entrenadoresDeEtapa: Ie,
    topeDeEtapa: Fe,
    nombres: Le
  };

function Be(e) {
  return e === `johto` ? ze : F
}
var Ve = e => e.etapaFinal ?? e.etapas;

function He(e, t) {
  return Object.hasOwn(e.entrenadores, t) ? e.entrenadores[t] : void 0
}
var I = F.etapas;
F.ids;
var Ue = F.entrenadoresDeEtapa,
  We = F.nombres;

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
    medallaPorEtapa: [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
    medallaPorEtapaJohto: [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]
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
    // 150 → 100 (user, 13/12/2026); same value as PRECIO_BOLETO in local-server.js
    precio: 100,
    paso: 0,
    tope: 1
  },
  carameloEnMarket: {
    precio: 10,
    paso: 0,
    tope: 1,
    porPedido: 10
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

function tt(e, t = `kanto`) {
  let {
    medallaPorEtapa: n,
    medallaPorEtapaJohto: r
  } = z.caramelos;
  return (t === `johto` ? r : n)[e - 1] ?? 0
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
    caramelos: r ? tt(e.etapa, e.region) : 0,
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
      hito: `blaine`,
      comoSeAbre: `Vence a Blaine`
    },
    zapdos: {
      dex: 145,
      nombre: `Zapdos`,
      mapa: `electrica`,
      hito: `sabrina`,
      comoSeAbre: `Vence a Sabrina`
    },
    moltres: {
      dex: 146,
      nombre: `Moltres`,
      mapa: `fuego`,
      hito: `giovanni`,
      comoSeAbre: `Vence a Giovanni`
    },
    mewtwo: {
      dex: 150,
      nombre: `Mewtwo`,
      mapa: `psiquica`,
      hito: `azul`,
      comoSeAbre: `Vence a Blue`
    },
    mew: {
      dex: 151,
      nombre: `Mew`,
      mapa: `psiquica`,
      hito: `azul`,
      comoSeAbre: `Completa la Pokédex de Kanto`
    },
    // Paradox Pokémon (04/12): milestones too, but they are not among the 5 legendaries (`lt`): their challenge is in MISSIONS
    "scream-tail": {
      dex: 985,
      nombre: `Colagrito`,
      mapa: `copas`,
      hito: `azul`,
      comoSeAbre: `Vence a Blue y completa la Pokédex de Kanto`,
      paradoja: !0
    },
    "sandy-shocks": {
      dex: 989,
      nombre: `Pelarena`,
      mapa: `meteoro`,
      hito: `azul`,
      comoSeAbre: `Vence a Blue y completa la Pokédex de Kanto`,
      paradoja: !0
    }
  },
  ut = 6,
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
var mt = {
    entrenadores: We,
    modos: O,
    faltas: Me,
    comoSeAbre: {
      articuno: B.articuno.comoSeAbre,
      zapdos: B.zapdos.comoSeAbre,
      moltres: B.moltres.comoSeAbre,
      mewtwo: B.mewtwo.comoSeAbre,
      mew: B.mew.comoSeAbre,
      "scream-tail": B["scream-tail"].comoSeAbre,
      "sandy-shocks": B["sandy-shocks"].comoSeAbre,
      "scream-tail:equipo": `Arma tu equipo solo con Igglybuff, Jigglypuff y Wigglytuff`,
      "sandy-shocks:equipo": `Arma tu equipo solo con Magnemite, Magneton y Magnezone`,
      "scream-tail:linea": `Igglybuff, Jigglypuff y Wigglytuff`,
      "sandy-shocks:linea": `Magnemite, Magneton y Magnezone`
    },
    medallas: [`ROCA`, `CASCADA`, `TRUENO`, `ARCOÍRIS`, `ALMA`, `PANTANO`, `VOLCÁN`, `TIERRA`],
    deLaLiga: [`LORELEI`, `BRUNO`, `AGATHA`, `LANCE`, `BLUE`],
    medalla: e => `MEDALLA ${e}`,
    medallaPorDefecto: `MEDALLA`,
    liga: e => `LIGA: ${e}`,
    gimnasioDe: e => `GIMNASIO DE ${e}`,
    altoMando: e => `ALTO MANDO · ${e}`,
    campeon: e => `CAMPEÓN · ${e}`,
    lecturas: {
      piedra: `Piedra`,
      piedras: {
        fuego: `Piedra Fuego`,
        agua: `Piedra Agua`,
        trueno: `Piedra Trueno`,
        hoja: `Piedra Hoja`,
        luna: `Piedra Lunar`,
        sol: `Piedra Solar`,
        alba: `Piedra Alba`,
        hielo: `Piedra Hielo`,
        rey: `Roca del Rey`,
        metal: `Revestimiento Metálico`,
        escama: `Escama Dragón`,
        mejora: `Mejora`,
        cascabel: `Cascabel Alivio`,
        protector: `Protector`,
        electrizador: `Electrizador`,
        magmatizador: `Magmatizador`,
        disco: `Disco Extraño`,
        negro: `Mineral Negro`
      },
      nv: e => `NV ${e}`,
      intercambio: `INTERCAMBIO`,
      cableLink: `CABLE LINK`,
      origenLegendario: e => `Legendario (un hito): ${e.charAt(0).toLowerCase()}${e.slice(1)} y gánale en su encuentro especial.`,
      origenParadoja: (e, l) => `Paradoja (un hito): ${e.charAt(0).toLowerCase()}${e.slice(1)}. Gánale en su encuentro especial con un equipo de solo ${l}: los perderás.`,
      evolucionaPorNivel: (e, t) => `Evoluciona de ${e} al nivel ${t}.`,
      // "el" for masculine items (Metal Coat, Protector…), "la" for the rest
      evolucionaConPiedra: (e, t) => `Evoluciona de ${e} con ${/^(Revestimiento|Cascabel|Protector|Electrizador|Magmatizador|Disco|Mineral)/.test(t)?`el`:`la`} ${t}.`,
      evolucionaPorCambio: e => `Evoluciona de ${e} por intercambio (Cable Link).`,
      safariNada: `Se consigue en el Safari.`,
      safariCompleto: `Se consigue en el Safari cuando tienes los 151 de Kanto.`,
      safariDesdeElPrincipio: `Se consigue en el Safari desde el principio.`,
      safariConMedallas: e => `Se consigue en el Safari con ${e} ${e===1?`medalla`:`medallas`}.`,
      vueltaYDesafios: `LA VUELTA COMPLETA Y LOS 6 DESAFÍOS`,
      tope: e => `TOPE NV ${e}`,
      hueco: e => `${e}.º MOVIMIENTO`,
      lugarEquipo: e => `${e}.º POKÉMON EN EL EQUIPO`,
      abreMenu: e => e === `laboratorio` ? `LABORATORIO` : `ENTRENAMIENTO`,
      arena: e => `ARENA ${e}`,
      market: e => `TIENDA: ${e}`,
      objetosDeTipo: e => `${e} objetos de tipo`,
      grupos: {
        bayas: e => `${e} bayas`,
        equipables: e => `${e} equipables`,
        tipo: e => `${e} objetos de tipo`,
        exclusivos: e => `${e} objetos exclusivos`,
        hierbas: e => `${e} hierbas`,
        semillas: e => `${e} semillas`,
        gemas: e => `${e} gemas`,
        consumibles: e => `${e} consumibles`,
        seguros: e => `${e} seguros`,
        evolutivos: e => `${e} objetos evolutivos`,
        megas: e => `${e} megapiedras`,
        cristalesZ: e => `${e} cristales Z`,
        especiales: e => `Dinamax y Teracristalización`
      },
      safari: e => `SAFARI: ${e}`,
      especiesNuevas: e => `${e} ESPECIES NUEVAS`,
      intermedias: `EVOLUCIONES INTERMEDIAS`,
      y: ` Y `,
      legendario: e => `LEGENDARIO: ${e}`,
      sinPago: {
        abandono: `Dejaste el combate: no paga.`,
        tope: `Llegaste al tope de combates que pagan hoy.`,
        base: `La cuenta no contestó a tiempo: lo cobrado llega en un rato.`
      },
      caramelos: e => `+${e} CARAMELO${e===1?``:`S`}`,
      oro: e => `+${e} DE ORO`,
      boletos: e => `+${e} BOLETO${e===1?``:`S`}`,
      medallaGanada: `¡MEDALLA!`,
      primeraVictoria: `PRIMERA VICTORIA`,
      cinta: e => `¡CINTA ${e}!`,
      sinRecuperacion: `Entre combates no hay recuperación: cada Pokémon sigue con la vida que le quedó.`,
      conRecuperacion: `Entre combates, cada Pokémon recupera la mitad de la vida que perdió y los debilitados vuelven con un tercio.`
    },
    estado: {
      sinCuenta: `Tu cuenta no contesta: reintentando…`,
      motivos: {
        sinEmpezar: `Todavía no elegiste tus iniciales.`,
        yaEmpezo: `Esta cuenta ya eligió sus iniciales.`,
        starters: `Ese inicial no vale: tiene que ser uno de la lista.`,
        bloqueado: `Ese gimnasio todavía está cerrado: gana las medallas anteriores.`,
        fueraDeOrden: `Ese entrenador no es el que sigue: la escalera va en orden.`,
        titulares: `Esos titulares no están en el roster de la run.`,
        ocupado: `Ya hay un combate en curso (¿otra pestaña?). Inténtalo en unos segundos.`,
        sala: `El servidor está lleno: inténtalo en un rato.`,
        slot: `Ese Pokémon no está en tu colección.`,
        nada: `No cambió nada.`,
        movimientos: `Alguno de esos movimientos todavía no lo puede llevar.`,
        equipos: `No se pudo guardar el equipo: algún Pokémon ya no está en tu colección o el nombre no vale.`,
        oro: `No te alcanza el oro.`,
        objeto: `No tienes ese objeto, no va en ese hueco o ya tienes el máximo.`,
        especie: `Ese objeto no lo hace evolucionar.`,
        flood: `Demasiados pedidos seguidos: espera un segundo.`,
        cuentasNoDisponibles: `La cuenta no responde: inténtalo en un rato.`,
        sinCuenta: `Hace falta una cuenta para el GIMNASIO.`,
        sesionVencida: `Tu sesión venció: vuelve a entrar.`,
        sinConexion: `Sin conexión con el servidor.`,
        sinRespuesta: `El servidor no contestó.`,
        boletos: `No te alcanzan los boletos.`,
        coleccion: `Tu colección está llena: no hay sitio para el premio del Safari.`,
        incompleta: `Todavía no la cumpliste.`,
        generico: `No se pudo.`
      }
    },
    eleccion: {
      yaElegiste: `Ya elegiste 3: saca uno para cambiarlo.`,
      yaTenes: e => `Ya tienes uno de ese tipo: ${e}.`
    },
    subida: {
      sinCaramelos: `SIN CARAMELOS`,
      todosAlTope: e => `TODOS AL TOPE NV ${e}`
    },
    delHub: {
      encuentroEnCurso: (e, t) => `ENCUENTRO EN CURSO · ${e} DE ${t}`,
      gimnasio: (e, t) => `GIMNASIO ${e} DE ${t}`,
      altoMandoYCampeon: `ALTO MANDO Y CAMPEÓN`
    }
  },
  V = t(mt, {
    entrenadores: {
      camper: `Camper`,
      hiker: `Hiker`,
      brock: `Brock`,
      swimmer: `Swimmer`,
      picnicker: `Picnicker`,
      misty: `Misty`,
      sailor: `Sailor`,
      rocker: `Rocker`,
      ltsurge: `Lt. Surge`,
      jessie: `Jessie`,
      james: `James`,
      karateka: `Karate Master`,
      bugcatcher: `Bug Catcher`,
      fisherman: `Fisherman`,
      engineer: `Engineer`,
      birdkeeper: `Bird Keeper`,
      scientist: `Scientist`,
      gentleman: `Gentleman`,
      pokemaniac: `Poké Maniac`,
      biker: `Biker`,
      youngster: `Youngster`,
      oak: `Professor Oak`,
      beauty: `Beauty`,
      lass: `Lass`,
      erika: `Erika`,
      juggler: `Juggler`,
      tamer: `Tamer`,
      koga: `Koga`,
      psychic: `Psychic`,
      channeler: `Channeler`,
      sabrina: `Sabrina`,
      supernerd: `Super Nerd`,
      burglar: `Burglar`,
      blaine: `Blaine`,
      rocketgrunt: `Rocket Grunt`,
      teamrocket: `Team Rocket`,
      giovanni: `Giovanni`,
      lorelei: `Lorelei`,
      bruno: `Bruno`,
      agatha: `Agatha`,
      lance: `Lance`,
      azul: `Blue`
    },
    modos: {
      historia: {
        nombre: `Story`,
        regla: ``
      },
      vuelta: {
        nombre: `Full run`,
        regla: `All 29 fights in a row, Brock to Blue. Losing sends you back to Brock.`
      },
      tope5: {
        nombre: `Cap −5`,
        regla: `Your Pokémon fight ${D.topeMenos} levels below each rival's cap.`
      },
      sinObjetos: {
        nombre: `No items`,
        regla: `Neither held items nor berries nor consumables enter battle.`
      },
      sinEvolucionar: {
        nombre: `Unevolved`,
        regla: `Only Pokémon that can still evolve.`
      },
      monotipo: {
        nombre: `Mono-type`,
        regla: `The whole roster shares a type.`
      },
      rosterDe3: {
        nombre: `Roster of 3`,
        regla: ``
      },
      sinRecuperacion: {
        nombre: `No recovery`,
        regla: `Nothing recovers between fights.`
      },
      ultima: {
        nombre: `Last Stand`,
        regla: `21 fights at level 100. Pairs come out together. Normal recovery within each Gym and full healing after beating it.`
      },
      torneoDobles: {
        nombre: `Doubles tournament`,
        regla: `8 fights 2 vs 2 with Blue at your side, against a random leader and trainer. You control your first 3 and Blue the rest. You heal to full between fights.`
      },
      torneoIndividual: {
        nombre: `Singles tournament`,
        regla: `8 fights against random leaders, the Elite Four and Blue. You heal to full between fights.`
      }
    },
    faltas: {
      sinObjetos: `For this challenge no Pokémon on your roster can hold items.`,
      sinEvolucionar: `For this challenge your whole roster must still be able to evolve.`,
      monotipo: `For this challenge your whole roster must share a type.`
    },
    comoSeAbre: {
      articuno: `Beat Blaine`,
      zapdos: `Beat Sabrina`,
      moltres: `Beat Giovanni`,
      mewtwo: `Beat Blue`,
      mew: `Complete the Kanto Pokédex`,
      "scream-tail": `Beat Blue and complete the Kanto Pokédex`,
      "sandy-shocks": `Beat Blue and complete the Kanto Pokédex`,
      "scream-tail:equipo": `Build a team of only Igglybuff, Jigglypuff and Wigglytuff`,
      "sandy-shocks:equipo": `Build a team of only Magnemite, Magneton and Magnezone`,
      "scream-tail:linea": `Igglybuff, Jigglypuff and Wigglytuff`,
      "sandy-shocks:linea": `Magnemite, Magneton and Magnezone`
    },
    medallas: [`BOULDER`, `CASCADE`, `THUNDER`, `RAINBOW`, `SOUL`, `MARSH`, `VOLCANO`, `EARTH`],
    deLaLiga: [`LORELEI`, `BRUNO`, `AGATHA`, `LANCE`, `BLUE`],
    medalla: e => `${e} BADGE`,
    medallaPorDefecto: `BADGE`,
    liga: e => `LEAGUE: ${e}`,
    gimnasioDe: e => `${e}'S GYM`,
    altoMando: e => `ELITE FOUR · ${e}`,
    campeon: e => `CHAMPION · ${e}`,
    lecturas: {
      piedra: `Stone`,
      piedras: {
        fuego: `Fire Stone`,
        agua: `Water Stone`,
        trueno: `Thunder Stone`,
        hoja: `Leaf Stone`,
        luna: `Moon Stone`,
        sol: `Sun Stone`,
        alba: `Dawn Stone`,
        hielo: `Ice Stone`,
        rey: `King's Rock`,
        metal: `Metal Coat`,
        escama: `Dragon Scale`,
        mejora: `Upgrade`,
        cascabel: `Soothe Bell`,
        protector: `Protector`,
        electrizador: `Electirizer`,
        magmatizador: `Magmarizer`,
        disco: `Dubious Disc`,
        negro: `Black Augurite`
      },
      nv: e => `LV ${e}`,
      intercambio: `TRADE`,
      cableLink: `LINK CABLE`,
      origenLegendario: e => `Legendary (a milestone): ${e.charAt(0).toLowerCase()}${e.slice(1)}, then beat it in its special encounter.`,
      origenParadoja: (e, l) => `Paradox (a milestone): ${e.charAt(0).toLowerCase()}${e.slice(1)}. Beat it in its special encounter with a team of only ${l}: you will lose them.`,
      evolucionaPorNivel: (e, t) => `Evolves from ${e} at level ${t}.`,
      evolucionaConPiedra: (e, t) => `Evolves from ${e} with the ${t}.`,
      evolucionaPorCambio: e => `Evolves from ${e} by trade (Link Cable).`,
      safariNada: `Found in the Safari.`,
      safariCompleto: `Found in the Safari once you have all 151 from Kanto.`,
      safariDesdeElPrincipio: `Found in the Safari from the start.`,
      safariConMedallas: e => `Found in the Safari with ${e} ${e===1?`badge`:`badges`}.`,
      vueltaYDesafios: `THE FULL RUN AND THE 6 CHALLENGES`,
      tope: e => `LV CAP ${e}`,
      hueco: e => `${e===3?`3RD`:`${e}TH`} MOVE`,
      lugarEquipo: e => `${e===3?`3RD`:`${e}TH`} POKÉMON ON THE TEAM`,
      abreMenu: e => e === `laboratorio` ? `LABORATORY` : `TRAINING`,
      arena: e => `${e} ARENA`,
      market: e => `SHOP: ${e}`,
      objetosDeTipo: e => `${e} type items`,
      grupos: {
        bayas: e => `${e} berries`,
        equipables: e => `${e} held items`,
        tipo: e => `${e} type items`,
        exclusivos: e => `${e} exclusive items`,
        hierbas: e => `${e} herbs`,
        semillas: e => `${e} seeds`,
        gemas: e => `${e} gems`,
        consumibles: e => `${e} consumables`,
        seguros: e => `${e} policies`,
        evolutivos: e => `${e} evolution items`,
        megas: e => `${e} Mega Stones`,
        cristalesZ: e => `${e} Z-Crystals`,
        especiales: e => `Dynamax and Terastal`
      },
      safari: e => `SAFARI: ${e}`,
      especiesNuevas: e => `${e} NEW SPECIES`,
      intermedias: `MIDDLE EVOLUTIONS`,
      y: ` AND `,
      legendario: e => `LEGENDARY: ${e}`,
      sinPago: {
        abandono: `You left the battle: no reward.`,
        tope: `You hit today's cap of paying battles.`,
        base: `Your account didn't answer in time: your rewards will arrive shortly.`
      },
      caramelos: e => `+${e} ${e===1?`CANDY`:`CANDIES`}`,
      oro: e => `+${e} GOLD`,
      boletos: e => `+${e} TICKET${e===1?``:`S`}`,
      medallaGanada: `BADGE!`,
      primeraVictoria: `FIRST WIN`,
      cinta: e => `${e} RIBBON!`,
      sinRecuperacion: `There is no recovery between battles: each Pokémon keeps the HP it had left.`,
      conRecuperacion: `Between battles, each Pokémon recovers half of the HP it lost, and fainted ones come back with a third.`
    },
    estado: {
      sinCuenta: `Your account isn't answering: retrying…`,
      motivos: {
        sinEmpezar: `You haven't picked your starters yet.`,
        yaEmpezo: `This account has already picked its starters.`,
        starters: `That starter isn't valid: it must be one from the list.`,
        bloqueado: `That gym is still locked: win the previous badges first.`,
        fueraDeOrden: `That isn't the next trainer: the ladder goes in order.`,
        titulares: `Those lineup Pokémon aren't in the run's roster.`,
        ocupado: `A battle is already in progress (another tab?). Try again in a few seconds.`,
        sala: `The server is full: try again later.`,
        slot: `That Pokémon isn't in your collection.`,
        nada: `Nothing changed.`,
        movimientos: `One of those moves can't be carried yet.`,
        equipos: `Couldn't save the team: a Pokémon is no longer in your collection or the name isn't valid.`,
        oro: `Not enough gold.`,
        objeto: `You don't have that item, it doesn't fit that slot or you already have the max.`,
        especie: `That item doesn't make it evolve.`,
        flood: `Too many requests in a row: wait a second.`,
        cuentasNoDisponibles: `Your account isn't answering: try again later.`,
        sinCuenta: `You need an account for the GYM.`,
        sesionVencida: `Your session expired: sign in again.`,
        sinConexion: `No connection to the server.`,
        sinRespuesta: `The server didn't answer.`,
        boletos: `Not enough tickets.`,
        coleccion: `Your collection is full: there's no room for the Safari prize.`,
        incompleta: `You haven't completed it yet.`,
        generico: `That didn't work.`
      }
    },
    eleccion: {
      yaElegiste: `You already picked 3: remove one to swap it.`,
      yaTenes: e => `You already have one of that type: ${e}.`
    },
    subida: {
      sinCaramelos: `NO CANDIES`,
      todosAlTope: e => `ALL AT CAP LV ${e}`
    },
    delHub: {
      encuentroEnCurso: (e, t) => `ENCOUNTER IN PROGRESS · ${e} OF ${t}`,
      gimnasio: (e, t) => `GYM ${e} OF ${t}`,
      altoMandoYCampeon: `ELITE FOUR AND CHAMPION`
    }
  }),
  H = e => V().entrenadores[e],
  ht = e => V().modos[k(e)],
  gt = [
    [161, 163, 165, 167, 179, 187, 191, 194],
    [152, 155, 158, 170, 172, 173, 174, 175, 177, 190, 193, 198, 200, 203, 204, 206, 207, 209, 211, 213, 214, 215, 216, 218, 220, 222, 223, 225, 227, 228, 231, 234, 236, 238, 239, 240, 241, 246]
  ],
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
  yt = e => e === `johto` ? gt : vt,
  bt = {
    caramelos: `caramelo`,
    oro: `moneda`,
    boletos: `boleto`,
    medallas: `medalla`
  },
  xt = {
    caramelos: `caramelo`,
    oro: `oro`,
    boletos: `boleto`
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
  let t = String(Math.trunc(Math.abs(e))).replace(/\B(?=(\d{3})+(?!\d))/g, `.`);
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
var Et = {
    deLoPerdido: .5,
    debilitado: 33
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
    safari: yt(t)[e]?.length ?? 0,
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
  return e.nivel === void 0 ? e.piedra ? t.piedras[e.piedra].toUpperCase() : t.intercambio : t.nv(e.nivel)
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
  return o.nivel === void 0 ? o.piedra ? n.evolucionaConPiedra(t(i.de), n.piedras[o.piedra]) : n.evolucionaPorCambio(t(i.de)) : n.evolucionaPorNivel(t(i.de), o.nivel)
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
    return t.length === 1 ? f(t[0]) : n[e](t.length)
  }).concat(window.__PR_TIENDA_ENT?.gimnasio(e) ?? [])
}

function Ht(e, t = Bt, n = !0) {
  let r = At(e),
    i = V().lecturas,
    a = Vt(e);
  return [r.despuesDeBlue ? i.vueltaYDesafios : n ? i.tope(r.tope) : null, r.hueco ? i.hueco(r.hueco) : null, e <= 8 && e % 2 === 0 ? i.lugarEquipo(2 + e / 2) : null, r.arena ? i.arena(t(r.arena).toUpperCase()) : null, a.length > 0 ? i.market(a.join(`, `).toUpperCase()) : null, r.safari > 0 || r.intermedias ? i.safari([r.safari > 0 ? i.especiesNuevas(r.safari) : null, r.intermedias ? i.intermedias : null].filter(Boolean).join(i.y)) : null, ...r.legendarios.map(e => i.legendario(p(e, B[e].nombre).toUpperCase())), e === 1 ? i.abreMenu(`laboratorio`) : e === 2 ? i.abreMenu(`entrenamiento`) : null].filter(e => e !== null).join(` · `)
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

function Kt(e = 0) {
  let t = V().lecturas;
  return j(e) ? t.sinRecuperacion : t.conRecuperacion
}
var G = t({
  carga: {
    titulo: `PREPARANDO EL COMBATE`,
    pidiendo: `Pidiendo el combate…`,
    cargandoArena: `Cargando la arena…`,
    noAbrio: `El servidor no abrió el combate: inténtalo de nuevo.`,
    noArena: `No se pudo cargar la arena del combate.`,
    guardando: `GUARDANDO…`,
    noSeGuardo: `El servidor no tomó este combate: no cuenta.`,
    sinConexion: `Sin conexión: el combate se guarda apenas vuelva.`,
    noVerificada: `No pudimos verificar el combate y se anuló: vuelve a jugarlo. No perdiste nada.`
  },
  entrega: {
    seGuarda: `El combate terminó. Se guarda apenas vuelva la conexión.`,
    teEspera: `Puedes volver al menú: el resultado te espera ahí.`,
    volverAlMenu: `VOLVER AL MENÚ`,
    guardado: `COMBATE GUARDADO`,
    seGuardo: `Se guardó cuando volvió la conexión.`,
    sinGuardar: `COMBATE SIN GUARDAR`,
    vencida: e => `La conexión no volvió a tiempo: el combate contra ${e} cuenta como abandono.`,
    rechazada: e => `El servidor no tomó el combate contra ${e}: no cuenta.`,
    cortado: `COMBATE CORTADO`,
    anulada: e => `Recargaste la página en pleno combate contra ${e}. Fue en los primeros segundos: no cuenta.`,
    abandono: e => `Recargaste la página en pleno combate contra ${e}: cuenta como abandono (derrota).`,
    sinDato: e => `Recargaste la página en pleno combate contra ${e}: un combate no se retoma a la mitad.`,
    anulado: `COMBATE ANULADO`,
    noVerificada: e => `No pudimos verificar el combate contra ${e}, se anuló: vuelve a jugarlo. No perdiste nada.`
  },
  premio: {
    sinPago: `Sin pago registrado todavía.`,
    primeraVictoria: `★ PRIMERA VICTORIA`,
    llegasteAlLider: `LLEGASTE AL LÍDER`,
    cinta: e => `★ CINTA ${e}`,
    noPago: `Este combate no pagó.`
  },
  transicion: {
    ganado: (e, t) => `COMBATE ${e} DE ${t} · GANADO`,
    leGanaste: e => `¡LE GANASTE A ${e}!`,
    sigue: (e, t) => `SIGUE · COMBATE ${e} DE ${t}`,
    ordenDeSalida: `ORDEN DE SALIDA`,
    tocaDos: ` Toca dos Pokémon para intercambiar su orden de salida.`,
    tocaConQuien: e => `${e}: TOCA CON QUIÉN CAMBIA`,
    saleN: e => `SALE ${e}.º`,
    saleNDicho: (e, t) => `${e} SALE ${t}.º`,
    pelearContra: e => `COMBATIR CONTRA ${e}`,
    alGimnasio: `AL GIMNASIO`,
    seDebilito: `SE DEBILITÓ`,
    seDebilitoVuelve: `SE DEBILITÓ · VUELVE CON 1/3`,
    banco: `BANCO`,
    deVida: e => `${e}% de vida`
  },
  final: {
    combateDe: (e, t) => `COMBATE ${e} DE ${t}`,
    perdisteContra: e => `PERDISTE CONTRA ${e}`,
    notaDerrota: `El encuentro vuelve a empezar desde el primero.`,
    yaEnTuCuenta: ` Lo cobrado ya está en tu cuenta.`,
    reintentar: `REINTENTAR`,
    gimnasio: `GIMNASIO`,
    combateDeRuta: `COMBATE DE RUTA`,
    leGanasteA: e => `¡LE GANASTE A ${e}!`,
    ganaste: `¡GANASTE!`,
    perdiste: `PERDISTE`,
    empate: `EMPATE`,
    noSeAbrio: `NO SE ABRIÓ EL COMBATE`,
    cortado: `COMBATE CORTADO`,
    terminado: `COMBATE TERMINADO`,
    notaRuta: `Ganes o pierdas, la ruta paga: el oro compra caramelos en la TIENDA y los boletos se usan en el SAFARI.`,
    pelear: e => `COMBATIR · ${e}`,
    otraRuta: `OTRA RUTA`,
    listoPara: e => `¡LISTO PARA ${e}!`,
    home: `INICIO`,
    esTuyo: e => `¡${e} ES TUYO!`,
    gano: e => `${e} GANÓ ESTA VEZ`,
    notaTuyo: `Entró a tu colección para siempre.`,
    ganasteA: e => `¡VENCISTE A ${e}!`,
    notaRevancha: `Ya lo habías capturado: la revancha no da recompensa.`,
    notaReintentar: `Reinténtalo con los mismos titulares o súbelos de nivel antes.`,
    logros: `LOGROS`,
    encuentroEspecial: `ENCUENTRO ESPECIAL`,
    vueltaCompleta: `¡VUELTA COMPLETA!`,
    desafioSuperado: e => `¡DESAFÍO ${e} SUPERADO!`,
    campeon: `¡CAMPEÓN DE LA LIGA!`,
    ganasteLa: e => `¡GANASTE LA ${e}!`,
    gimnasioOtraVez: `¡GIMNASIO GANADO OTRA VEZ!`,
    siguiente: e => `SIGUIENTE · ${e}`,
    continuar: `CONTINUAR`,
    subirDeNivel: `SUBIR DE NIVEL`,
    seAbrio: `SE ABRIÓ: `,
    topeDeNivel: `TOPE DE NIVEL`
  }
}, {
  carga: {
    titulo: `PREPARING THE BATTLE`,
    pidiendo: `Requesting the battle…`,
    cargandoArena: `Loading the arena…`,
    noAbrio: `The server didn't open the battle: try again.`,
    noArena: `Couldn't load the battle arena.`,
    guardando: `SAVING…`,
    noSeGuardo: `The server didn't take this battle: it doesn't count.`,
    sinConexion: `Offline: the battle is saved as soon as the connection is back.`,
    noVerificada: `We couldn't verify the battle, so it was voided: play it again. You didn't lose anything.`
  },
  entrega: {
    seGuarda: `The battle is over. It's saved as soon as the connection is back.`,
    teEspera: `You can go back to the menu: the result will wait for you there.`,
    volverAlMenu: `BACK TO MENU`,
    guardado: `BATTLE SAVED`,
    seGuardo: `Saved once the connection was back.`,
    sinGuardar: `BATTLE NOT SAVED`,
    vencida: e => `The connection didn't come back in time: the battle against ${e} counts as a forfeit.`,
    rechazada: e => `The server didn't take the battle against ${e}: it doesn't count.`,
    cortado: `BATTLE CUT SHORT`,
    anulada: e => `You reloaded the page mid-battle against ${e}. It was in the first seconds: it doesn't count.`,
    abandono: e => `You reloaded the page mid-battle against ${e}: it counts as a forfeit (a loss).`,
    sinDato: e => `You reloaded the page mid-battle against ${e}: a battle can't be resumed halfway.`,
    anulado: `BATTLE VOIDED`,
    noVerificada: e => `We couldn't verify the battle against ${e}, so it was voided: play it again. You didn't lose anything.`
  },
  premio: {
    sinPago: `No reward recorded yet.`,
    primeraVictoria: `★ FIRST WIN`,
    llegasteAlLider: `REACHED THE LEADER`,
    cinta: e => `★ ${e} RIBBON`,
    noPago: `This battle paid nothing.`
  },
  transicion: {
    ganado: (e, t) => `BATTLE ${e} OF ${t} · WON`,
    leGanaste: e => `YOU BEAT ${e}!`,
    sigue: (e, t) => `NEXT · BATTLE ${e} OF ${t}`,
    ordenDeSalida: `SENDING ORDER`,
    tocaDos: ` Tap two Pokémon to swap their order.`,
    tocaConQuien: e => `${e}: TAP WHO TO SWAP WITH`,
    saleN: e => `GOES ${qt(e)}`,
    saleNDicho: (e, t) => `${e} GOES ${qt(t)}`,
    pelearContra: e => `FIGHT ${e}`,
    alGimnasio: `TO THE GYM`,
    seDebilito: `FAINTED`,
    seDebilitoVuelve: `FAINTED · RETURNS WITH 1/3`,
    banco: `BENCH`,
    deVida: e => `${e}% HP`
  },
  final: {
    combateDe: (e, t) => `BATTLE ${e} OF ${t}`,
    perdisteContra: e => `YOU LOST TO ${e}`,
    notaDerrota: `The encounter starts over from the first battle.`,
    yaEnTuCuenta: ` What you earned is already in your account.`,
    reintentar: `RETRY`,
    gimnasio: `GYM`,
    combateDeRuta: `ROUTE BATTLE`,
    leGanasteA: e => `YOU BEAT ${e}!`,
    ganaste: `YOU WON!`,
    perdiste: `YOU LOST`,
    empate: `DRAW`,
    noSeAbrio: `THE BATTLE DIDN'T OPEN`,
    cortado: `BATTLE CUT SHORT`,
    terminado: `BATTLE OVER`,
    notaRuta: `Win or lose, routes pay: gold buys candies at the SHOP and tickets pull at the SAFARI.`,
    pelear: e => `FIGHT · ${e}`,
    otraRuta: `ANOTHER ROUTE`,
    listoPara: e => `READY FOR ${e}!`,
    home: `HOME`,
    esTuyo: e => `${e} IS YOURS!`,
    gano: e => `${e} WON THIS TIME`,
    notaTuyo: `It joined your collection for good.`,
    ganasteA: e => `YOU BEAT ${e}!`,
    notaRevancha: `You had already caught it: the rematch gives no reward.`,
    notaReintentar: `Retry with the same lineup or level them up first.`,
    logros: `ACHIEVEMENTS`,
    encuentroEspecial: `SPECIAL ENCOUNTER`,
    vueltaCompleta: `FULL RUN COMPLETE!`,
    desafioSuperado: e => `${e} CHALLENGE CLEARED!`,
    campeon: `LEAGUE CHAMPION!`,
    ganasteLa: e => `YOU WON THE ${e}!`,
    gimnasioOtraVez: `GYM WON AGAIN!`,
    siguiente: e => `NEXT · ${e}`,
    continuar: `CONTINUE`,
    subirDeNivel: `LEVEL UP`,
    seAbrio: `OPENED: `,
    topeDeNivel: `LEVEL CAP`
  }
});

function qt(e) {
  return e === 1 ? `1ST` : e === 2 ? `2ND` : e === 3 ? `3RD` : `${e}TH`
}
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

function Xt(e, t, n) {
  let r = n.ventana ?? 3e3,
    i = n.ahora ?? (() => performance.now()),
    a = Yt(r),
    o, s = v(`span`, {
      class: `pregunta-confirmar`,
      role: `status`
    }),
    c = v(`span`, {
      class: `original`
    }, e, n.tecla ? te(n.tecla) : null),
    l = _([c, v(`span`, {
      class: `si`,
      "aria-hidden": `true`
    }, g().si)], () => p(), {
      rol: `peligro`,
      ...n,
      tecla: void 0
    }),
    u = _(g().no, () => f(), {
      rol: `fantasma`,
      chico: !0,
      clase: `no-confirmar`
    }),
    d = v(`span`, {
      class: `confirmar ${n.lado??`arriba`}`
    }, l, s, u),
    f = () => {
      let t = d.contains(document.activeElement);
      clearTimeout(o), a.desarmar(), d.classList.remove(`armado`), l.classList.remove(`armado`), l.setAttribute(`aria-label`, e), s.textContent = ``, u.hidden = !0, t && l.focus({
        preventScroll: !0
      })
    },
    p = () => {
      a.tocar(i()) === `confirmado` ? (f(), t()) : (d.classList.add(`armado`), l.classList.add(`armado`), l.setAttribute(`aria-label`, g().siAccion(e.toLowerCase())), s.textContent = [n.pregunta, n.consecuencia].filter(Boolean).join(` `), u.hidden = !1, clearTimeout(o), o = setTimeout(f, r))
    };
  return d.addEventListener(`keydown`, e => {
    e.key === `Escape` && a.armado(i()) && (e.stopPropagation(), e.preventDefault(), f())
  }), l.setAttribute(`aria-label`, e), u.hidden = !0, {
    el: d,
    boton: l,
    desarmar: f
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
  q = t({
    enlace: `☕ INVÍTAME UN CAFECITO`,
    honesto: `Gratis y sin anuncios: los cafecitos ayudan a mantener el servidor.`,
    gratis: `PokeRivals es gratis y sin anuncios; los cafecitos ayudan a mantener el servidor.`,
    servidor: `Mantener el servidor cuesta; si quieres ayudar:`,
    victoria: `☕ ¿Te gusta PokeRivals?`,
    victoriaEnlace: `Invítame un cafecito`,
    tarjeta: {
      titulo: `¿UN CAFECITO?`,
      aria: `Invítame un cafecito`,
      texto: `PokeRivals es gratis y sin anuncios. Si te está gustando, un cafecito ayuda a mantener el servidor.`,
      invitar: `☕ INVITAR`,
      ahoraNo: `AHORA NO`,
      yaInvite: `ya invité`,
      noMostrarMas: `no mostrar más`,
      gracias: `¡Gracias!`
    }
  }, {
    enlace: `☕ BUY ME A COFFEE`,
    honesto: `Free, no ads: Ko-fi helps keep the server running.`,
    gratis: `PokeRivals is free and has no ads; Ko-fi helps keep the server running.`,
    servidor: `Running the server costs money; if you'd like to help:`,
    victoria: `☕ Enjoying PokeRivals?`,
    victoriaEnlace: `Support PokeRivals on Ko-fi`,
    tarjeta: {
      titulo: `A COFFEE?`,
      aria: `Buy me a coffee`,
      texto: `PokeRivals is free and has no ads. If you're enjoying it, Ko-fi helps keep the server running.`,
      invitar: `☕ BUY ONE`,
      ahoraNo: `NOT NOW`,
      yaInvite: `already did`,
      noMostrarMas: `don't show again`,
      gracias: `Thanks!`
    }
  }),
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

function en() {
  return v(`a`, {
    ...J(`chip-cab cafecito`),
    "data-forma": `/ /`
  }, q().enlace)
}

function tn(e) {
  return ne(e) ? an() : null
}

function nn(e, t) {
  return e ? e.abierta && t.key === `Escape` ? (e.cerrar(), !0) : e.contiene(t.target) : !1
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

function X(e, t) {
  return e !== void 0 && t !== void 0 && t >= 0 && (e >> t & 1) == 1
}
var Z = e => Object.keys(e.pp);

function on(e, t, n, r) {
  if (!n || n.key !== e) return null;
  let i = r.movimientos(Z(n));
  return i.length === t.length && i.every((e, n) => e.id === t[n]?.id) ? null : i
}

function sn(e, t) {
  let n = e.equipo.map(e => ({
    key: e.key,
    nivel: e.nivel ?? 50,
    movimientos: Z(e),
    hp: e.hp,
    maxHp: e.maxHp,
    pp: e.pp,
    ppMax: e.pp,
    cooldowns: e.cooldowns,
    estados: ce,
    ko: e.ko,
    visto: !0,
    bancoT: 0
  }));
  return {
    id: e.jugadorId,
    ladoId: e.ladoId,
    equipo: n,
    activo: e.activo,
    cooldownCambio: 0,
    anterior: t
  }
}

function cn(e) {
  let {
    snap: t,
    datos: n
  } = e, r = t.propio, a = (r.activo === null ? void 0 : r.equipo[r.activo]) ?? r.equipo.find(e => !e.ko) ?? r.equipo[0];
  if (!a) return null;
  let s = r.actor,
    c = (t, n) => Q(e.jugadores, t, n),
    l = r.equipo.map((t, i) => ({
      key: t.key,
      nombre: n.nombre(t.key),
      hp: i === r.activo && s ? s.hp : t.hp,
      maxHp: t.maxHp,
      ko: t.ko,
      activo: i === r.activo,
      elegido: i === e.elegido,
      ...c(r.jugadorId, i)
    })),
    f = e.jugadores !== void 0 && $(e.jugadores),
    p = un(f ? hn(t, e.jugadores ?? []).slice(0, 1) : t.rivales, n, e.jugadores),
    m = f ? [] : t.rivales.flatMap(e => e.slots).map(e => e.visto ? {
      ko: e.estado === `ko`,
      activo: e.activo
    } : {
      ko: !1,
      activo: !1
    }),
    h = n.movimientos(Z(a)).map(e => ({
      id: e.id,
      nombre: d(e.id, e.nombreEs),
      tipo: e.tipo,
      ...o(e, a.cooldowns[e.id] ?? 0, u() ? 1 : a.pp[e.id] ?? 1)
    }));
  return {
    propio: {
      key: a.key,
      nombre: n.nombre(a.key),
      nivel: a.nivel ?? 50,
      tipos: n.tipos(a.key),
      estados: s?.estados ?? [],
      ...c(r.jugadorId, r.equipo.indexOf(a)),
      hp: s ? s.hp : a.hp,
      maxHp: a.maxHp,
      etapas: ae({
        stageOf: e => s?.etapas?.[e] ?? 0
      })
    },
    equipo: l,
    rival: p,
    bancoRival: m,
    movimientos: h,
    seleccionado: Math.min(e.seleccionado, Math.max(0, h.length - 1)),
    cambio: {
      espera: r.esperaCambio,
      enCombate: r.enCombate ?? !1,
      cambiando: r.cambiando ?? !1
    },
    esquiva: {
      cooldown: Math.max(0, e.esquiva ?? (s?.esquiva ?? 0) / 10),
      cooldownTotal: i.dash.cooldown
    }
  }
}

function ln(e, t) {
  return {
    key: e.key,
    nombre: t.nombre(e.key),
    nivel: e.nivel ?? 50,
    tipos: t.tipos(e.key),
    estados: e.estados,
    vida: e.vida
  }
}

function Q(e, t, n) {
  return X(e?.find(e => e.jugadorId === t)?.shiny, n) ? {
    shiny: !0
  } : {}
}

function un(e, t, n) {
  let r = e.find(e => (e.actor ?? e.doble ?? null) !== null),
    i = r ? r.actor ?? r.doble ?? null : null;
  return r && i ? {
    ...ln(i, t),
    ...Q(n, r.jugadorId, i.slot)
  } : null
}

function dn(e, t) {
  let n = e.map(e => e.actor ?? e.doble ?? null).find(e => e !== null) ?? null;
  return n ? ln(n, t) : null
}

function fn(e) {
  return e.flatMap(e => e.slots).map(e => e.visto ? {
    ko: e.estado === `ko`,
    activo: e.activo
  } : {
    ko: !1,
    activo: !1
  })
}

function pn(e, t) {
  let n = t => e.jugadores.filter(e => e.ladoId === t);
  return {
    izquierda: dn(n(0), t),
    bancoIzquierda: fn(n(0)),
    derecha: dn(n(1), t),
    bancoDerecha: fn(n(1))
  }
}

function mn(e, t) {
  return e === null ? `empate` : e === t ? `ganaste` : `perdiste`
}

function $(e) {
  let t = new Map;
  for (let n of e) t.set(n.ladoId, (t.get(n.ladoId) ?? 0) + 1);
  return [...t.values()].some(e => e > 1)
}

function hn(e, t) {
  let n = e => {
    let n = t.findIndex(t => t.jugadorId === e);
    return n < 0 ? t.length : n
  };
  return [...e.rivales].sort((e, t) => n(e.jugadorId) - n(t.jugadorId))
}

function gn(e, t, n) {
  let r = e.activo === null ? void 0 : e.equipo[e.activo],
    i = e.actor ? e.actor.hp : r?.hp ?? 0,
    a = e.actor ? e.actor.maxHp : r?.maxHp ?? 1,
    o = e.actor?.key ?? r?.key;
  return {
    jugadorId: e.jugadorId,
    apodo: t?.apodo ?? ``,
    bot: t?.bot === !0,
    skin: t?.skin,
    lado: `propio`,
    activo: o && r && !r.ko ? {
      key: o,
      nombre: n.nombre(o),
      vida: a > 0 ? Math.min(1, Math.max(0, i / a)) : 0,
      ps: {
        hp: i,
        maxHp: a
      }
    } : null,
    huecos: e.equipo.map((r, i) => ({
      key: r.key,
      nombre: n.nombre(r.key),
      ko: r.ko,
      activo: i === e.activo && !r.ko,
      ...X(t?.shiny, i) ? {
        shiny: !0
      } : {}
    }))
  }
}

function _n(e, t, n) {
  let r = e.actor ?? e.doble ?? null;
  return {
    jugadorId: e.jugadorId,
    apodo: t?.apodo ?? ``,
    bot: t?.bot === !0,
    skin: t?.skin,
    lado: `rival`,
    activo: r ? {
      key: r.key,
      nombre: n.nombre(r.key),
      vida: r.vida
    } : null,
    huecos: e.slots.map((e, r) => e.visto ? {
      key: e.key,
      nombre: n.nombre(e.key),
      ko: e.estado === `ko`,
      activo: e.activo && e.estado !== `ko`,
      ...X(t?.shiny, r) ? {
        shiny: !0
      } : {}
    } : {
      key: null,
      nombre: null,
      ko: !1,
      activo: !1
    })
  }
}

function vn(e, t, n) {
  if (!$(t)) return null;
  let r = e => t.find(t => t.jugadorId === e),
    i = e.aliados[0];
  return {
    companero: i ? gn(i, r(i.jugadorId), n) : null,
    rivales: hn(e, t).map(e => _n(e, r(e.jugadorId), n))
  }
}
var yn = t({
  y: `y`,
  yMayus: `Y`,
  barra: {
    dejarDeMirar: `DEJAR DE MIRAR`,
    salir: `SALIR`,
    pregunta: `¿DEJAR?`,
    consecuencia: `CUENTA COMO DERROTA`,
    espectador: `ESPECTADOR`
  },
  carga: {
    arena: `Cargando la arena…`,
    efectos: `Preparando los efectos…`,
    equipo: `Preparando tu equipo…`,
    calentar: `Preparando los efectos…`,
    esperando: ``,
    esperandoA: e => `Esperando a ${e}…`,
    yaCasi: `Ya casi…`,
    titulo: `PREPARANDO LA ARENA`,
    tituloAria: e => `Preparando la arena: ${e}`,
    barraAria: `carga de la arena`,
    nombreDeArena: e => `ARENA · ${e}`
  },
  fin: {
    abandonoPropio: `Dejaste la partida: cuenta como derrota.`,
    tuLado: `Tu lado`,
    elRival: `El rival`,
    enPie: (e, t) => `${e} de ${t} en pie`,
    seTermino: `Se terminó el tiempo.`,
    rivalDejo: `El rival dejó la partida.`,
    dejaste: `Dejaste la partida.`,
    continuar: `CONTINUAR`,
    alaSala: `A LA SALA`,
    revancha: `REVANCHA`,
    salir: `SALIR`,
    empate: `EMPATE`,
    gano: e => `GANÓ ${e}`,
    ganoElLado: e => `GANÓ EL LADO ${e}`,
    otroLadoDejo: `El otro lado dejó la partida.`
  },
  reconexion: {
    titulo: `RECONECTANDO`,
    quedan: e => `Quedan ${e}`
  },
  vigia: {
    cartel: e => `RECONECTANDO · ${e} s`,
    lado: e => `LADO ${e}`,
    aliado: `ALIADO`,
    rival: `RIVAL`,
    volvio: e => `${e} VOLVIÓ`,
    juegaUnBot: e => `${e} NO VOLVIÓ · JUEGA UN BOT`,
    seDesconectoEspera: (e, t) => `${e} SE DESCONECTÓ · ${t} s PARA VOLVER`,
    seDesconecto: e => `${e} SE DESCONECTÓ`,
    perdida: {
      mirando: `Se cortó la conexión mientras mirabas la partida. Entra de nuevo con el código de la sala.`,
      tiempo: `Se cortó la conexión y no volvió a tiempo: la partida se perdió por abandono.`,
      rechazo: `Se cortó la conexión y no se pudo volver a la partida.`,
      reemplazado: `La partida siguió en otra pestaña o dispositivo.`
    }
  }
}, {
  y: `and`,
  yMayus: `AND`,
  barra: {
    dejarDeMirar: `STOP WATCHING`,
    salir: `EXIT`,
    pregunta: `QUIT?`,
    consecuencia: `COUNTS AS A LOSS`,
    espectador: `SPECTATOR`
  },
  carga: {
    arena: `Loading the arena…`,
    efectos: `Preparing effects…`,
    equipo: `Preparing your team…`,
    calentar: `Preparing effects…`,
    esperando: ``,
    esperandoA: e => `Waiting for ${e}…`,
    yaCasi: `Almost there…`,
    titulo: `PREPARING THE ARENA`,
    tituloAria: e => `Preparing the arena: ${e}`,
    barraAria: `arena loading`,
    nombreDeArena: e => `ARENA · ${e}`
  },
  fin: {
    abandonoPropio: `You left the match: it counts as a loss.`,
    tuLado: `Your side`,
    elRival: `The rival`,
    enPie: (e, t) => `${e} of ${t} standing`,
    seTermino: `Time's up.`,
    rivalDejo: `The rival left the match.`,
    dejaste: `You left the match.`,
    continuar: `CONTINUE`,
    alaSala: `TO THE ROOM`,
    revancha: `REMATCH`,
    salir: `EXIT`,
    empate: `DRAW`,
    gano: e => `${e} WINS`,
    ganoElLado: e => `SIDE ${e} WINS`,
    otroLadoDejo: `The other side left the match.`
  },
  reconexion: {
    titulo: `RECONNECTING`,
    quedan: e => `${e} left`
  },
  vigia: {
    cartel: e => `RECONNECTING · ${e} s`,
    lado: e => `SIDE ${e}`,
    aliado: `ALLY`,
    rival: `RIVAL`,
    volvio: e => `${e} IS BACK`,
    juegaUnBot: e => `${e} DIDN'T RETURN · A BOT PLAYS`,
    seDesconectoEspera: (e, t) => `${e} DISCONNECTED · ${t} s TO RETURN`,
    seDesconecto: e => `${e} DISCONNECTED`,
    perdida: {
      mirando: `The connection dropped while you were watching. Join again with the room code.`,
      tiempo: `The connection dropped and didn't come back in time: the match was lost by forfeit.`,
      rechazo: `The connection dropped and you couldn't rejoin the match.`,
      reemplazado: `The match continued in another tab or device.`
    }
  }
});

function bn(e) {
  let t = Math.max(0, Math.round(e));
  return `${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`
}

function xn(e) {
  return e.jugadores.filter(t => t.ladoId !== e.ladoId).map(e => e.apodo).join(` ${yn().y} `)
}

function Sn(e, t) {
  let n = t ? [t.propio, ...t.aliados].flatMap(e => e.equipo.map(e => e.ko)) : [],
    r = t ? t.rivales.flatMap(e => e.slots.map(e => e.visto && e.estado === `ko`)) : [],
    i = t ? (t.tick - e.tick) / (e.tickHz ?? 60) : 0,
    a = xn(e);
  return {
    propios: n,
    rivales: r,
    linea: [a ? `vs ${a}` : null, t ? bn(i) : null].filter(Boolean).join(` · `)
  }
}
export {
  et as $, Kt as A, H as B, Yt as C, fe as Ct, zt as D, Ht as E, Wt as F, z as G, V as H, Ft as I, st as J, ct as K, Ct as L, Lt as M, Nt as N, Bt as O, Mt as P, Je as Q, W as R, Xt as S, xe as St, Gt as T, B as U, ht as V, pt as W, I as X, it as Y, We as Z, tn as _, Se as _t, vn as a, E as at, Qt as b, ve as bt, sn as c, k as ct, pn as d, Ae as dt, Ke as et, cn as f, T as ft, $t as g, _e as gt, Y as h, he as ht, yn as i, qe as it, It as j, Pt as k, mn as l, Oe as lt, en as m, x as mt, xn as n, L as nt, $ as o, O as ot, X as p, we as pt, ot as q, bn as r, R as rt, Z as s, je as st, Sn as t, Ge as tt, on as u, j as ut, nn as v, me as vt, G as w, de as wt, Jt as x, C as xt, Zt as y, ye as yt, _t as z
};
