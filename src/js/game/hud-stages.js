import {
  G as e,
  J as t,
  K as n,
  N as r,
  P as i,
  U as a,
  X as o,
  Y as s,
  Z as c,
  _ as l,
  d as u,
  p as ee
} from "/js/game/trainers.js";
import {
  a as d,
  i as te,
  n as ne
} from "/js/game/language.js";
import {
  Pa as re,
  _o as f,
  bo as p
} from "/js/rules/regions.js";
import {
  i as ie
} from "/js/game/names.js";
import {
  _ as ae
} from "/js/game/team.js";
import {
  a as oe,
  c as se,
  i as ce,
  l as le,
  n as ue,
  r as de
} from "/js/game/life.js";
var fe = {
    id: `agua`,
    halfWidth: p.halfWidth,
    depth: p.depth,
    superficie: `agua`,
    etapa: 2,
    obstaculos: [{
      tipo: `muro`,
      forma: {
        forma: `circulo`,
        x: -150,
        z: 345,
        radio: 16
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `circulo`,
        x: 150,
        z: 135,
        radio: 16
      }
    }]
  },
  pe = {
    id: `cementerio`,
    halfWidth: p.halfWidth,
    depth: p.depth,
    superficie: `normal`,
    etapa: 11,
    niebla: !0,
    obstaculos: [{
      tipo: `muro`,
      forma: {
        forma: `capsula`,
        x1: -182,
        z1: 388,
        x2: -164,
        z2: 388,
        radio: 10
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `capsula`,
        x1: -62,
        z1: 356,
        x2: -48,
        z2: 352,
        radio: 9
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `capsula`,
        x1: 128,
        z1: 372,
        x2: 150,
        z2: 376,
        radio: 12
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `capsula`,
        x1: -222,
        z1: 112,
        x2: -206,
        z2: 116,
        radio: 10
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `capsula`,
        x1: 74,
        z1: 104,
        x2: 96,
        z2: 100,
        radio: 11
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `capsula`,
        x1: 22,
        z1: 262,
        x2: 34,
        z2: 262,
        radio: 8
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `rect`,
        xMin: 196,
        xMax: 300,
        zMin: 446,
        zMax: 480
      }
    }]
  },
  m = p.depth / 2,
  h = p.depth,
  g = 14,
  me = {
    id: `dojo`,
    halfWidth: m,
    depth: h,
    superficie: `normal`,
    etapa: 10,
    obstaculos: [{
      tipo: `cerco`,
      dana: !1,
      empuje: 70,
      forma: {
        forma: `rect`,
        xMin: -m,
        xMax: m,
        zMin: 0,
        zMax: g
      }
    }, {
      tipo: `cerco`,
      dana: !1,
      empuje: 70,
      forma: {
        forma: `rect`,
        xMin: -m,
        xMax: m,
        zMin: h - g,
        zMax: h
      }
    }, {
      tipo: `cerco`,
      dana: !1,
      empuje: 70,
      forma: {
        forma: `rect`,
        xMin: -m,
        xMax: -m + g,
        zMin: 0,
        zMax: h
      }
    }, {
      tipo: `cerco`,
      dana: !1,
      empuje: 70,
      forma: {
        forma: `rect`,
        xMin: m - g,
        xMax: m,
        zMin: 0,
        zMax: h
      }
    }]
  },
  _ = 18,
  v = p.halfWidth,
  y = p.depth,
  he = {
    id: `electrica`,
    halfWidth: v,
    depth: y,
    superficie: `normal`,
    etapa: 3,
    obstaculos: [{
      tipo: `cerco`,
      forma: {
        forma: `rect`,
        xMin: -v,
        xMax: v,
        zMin: 0,
        zMax: _
      }
    }, {
      tipo: `cerco`,
      forma: {
        forma: `rect`,
        xMin: -v,
        xMax: v,
        zMin: y - _,
        zMax: y
      }
    }, {
      tipo: `cerco`,
      forma: {
        forma: `rect`,
        xMin: -v,
        xMax: -v + _,
        zMin: 0,
        zMax: y
      }
    }, {
      tipo: `cerco`,
      forma: {
        forma: `rect`,
        xMin: v - _,
        xMax: v,
        zMin: 0,
        zMax: y
      }
    }, {
      tipo: `cerco`,
      forma: {
        forma: `circulo`,
        x: -120,
        z: 360,
        radio: 18
      }
    }, {
      tipo: `cerco`,
      forma: {
        forma: `circulo`,
        x: 120,
        z: 120,
        radio: 18
      }
    }]
  },
  b = 12,
  x = p.halfWidth,
  S = p.depth,
  ge = {
    id: `fuego`,
    halfWidth: x,
    depth: S,
    superficie: `normal`,
    etapa: 7,
    obstaculos: [{
      tipo: `lava`,
      forma: {
        forma: `rect`,
        xMin: -x,
        xMax: x,
        zMin: 0,
        zMax: b
      }
    }, {
      tipo: `lava`,
      forma: {
        forma: `rect`,
        xMin: -x,
        xMax: x,
        zMin: S - b,
        zMax: S
      }
    }, {
      tipo: `lava`,
      forma: {
        forma: `rect`,
        xMin: -x,
        xMax: -x + b,
        zMin: 0,
        zMax: S
      }
    }, {
      tipo: `lava`,
      forma: {
        forma: `rect`,
        xMin: x - b,
        xMax: x,
        zMin: 0,
        zMax: S
      }
    }, ...ae.map(([e, t, n]) => ({
      tipo: `lava`,
      forma: {
        forma: `circulo`,
        x: e,
        z: t,
        radio: n
      }
    })), {
      tipo: `suelo`,
      forma: {
        forma: `rect`,
        xMin: 72,
        xMax: 170,
        zMin: 54,
        zMax: 86
      }
    }, {
      tipo: `suelo`,
      forma: {
        forma: `rect`,
        xMin: -170,
        xMax: -72,
        zMin: 394,
        zMax: 426
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `circulo`,
        x: -20,
        z: 380,
        radio: 22
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `circulo`,
        x: 20,
        z: 100,
        radio: 22
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `capsula`,
        x1: -22.3,
        z1: 455,
        x2: 22.3,
        z2: 455,
        radio: 20.2
      }
    }]
  },
  _e = {
    id: `hielo`,
    halfWidth: p.halfWidth,
    depth: p.depth,
    superficie: `hielo`,
    etapa: 9,
    volantesSobreHoyos: !0,
    obstaculos: [{
      tipo: `hoyo`,
      forma: {
        forma: `capsula`,
        x1: -160.59,
        z1: 397.93,
        x2: -115.41,
        z2: 397.93,
        radio: 15.91
      }
    }, {
      tipo: `hoyo`,
      forma: {
        forma: `capsula`,
        x1: 82.13,
        z1: 345.68,
        x2: 107.87,
        z2: 345.68,
        radio: 23.63
      }
    }, {
      tipo: `hoyo`,
      forma: {
        forma: `capsula`,
        x1: 149.41,
        z1: 122.01,
        x2: 204.59,
        z2: 122.01,
        radio: 10.91
      }
    }, {
      tipo: `hoyo`,
      forma: {
        forma: `capsula`,
        x1: -130.03,
        z1: 95.47,
        x2: -89.97,
        z2: 95.47,
        radio: 16.47
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `capsula`,
        x1: -55,
        z1: 435,
        x2: -25,
        z2: 435,
        radio: 21
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `circulo`,
        x: 300,
        z: 160,
        radio: 20
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `circulo`,
        x: -315,
        z: 330,
        radio: 20
      }
    }]
  },
  ve = {
    id: `nido`,
    halfWidth: p.halfWidth,
    depth: p.depth,
    superficie: `normal`,
    etapa: 12,
    viento: !0,
    abismo: !0,
    obstaculos: [{
      tipo: `hoyo`,
      forma: {
        forma: `afuera`,
        circulos: [{
          x: -258,
          z: 240,
          radio: 116
        }, {
          x: 258,
          z: 238,
          radio: 117
        }, {
          x: 6,
          z: 241,
          radio: 60
        }, {
          x: -91,
          z: 346,
          radio: 57
        }, {
          x: -91,
          z: 138,
          radio: 52
        }, {
          x: 97,
          z: 336,
          radio: 44
        }, {
          x: 95,
          z: 143,
          radio: 48
        }, {
          x: 16,
          z: 402,
          radio: 37
        }, {
          x: 5,
          z: 80,
          radio: 34
        }]
      }
    }]
  },
  ye = .7,
  be = {
    id: `planta`,
    halfWidth: p.halfWidth,
    depth: p.depth,
    superficie: `normal`,
    etapa: 4,
    obstaculos: [{
      tipo: `charco`,
      factor: ye,
      forma: {
        forma: `capsula`,
        x1: -95,
        z1: 395,
        x2: 45,
        z2: 375,
        radio: 44
      }
    }, {
      tipo: `charco`,
      factor: ye,
      forma: {
        forma: `circulo`,
        x: -175,
        z: 100,
        radio: 54
      }
    }, {
      tipo: `charco`,
      factor: ye,
      forma: {
        forma: `capsula`,
        x1: 115,
        z1: 140,
        x2: 205,
        z2: 95,
        radio: 40
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `circulo`,
        x: -215,
        z: 380,
        radio: 20
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `circulo`,
        x: 40,
        z: 90,
        radio: 20
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `circulo`,
        x: 250,
        z: 405,
        radio: 15
      }
    }]
  },
  xe = {
    id: `psiquica`,
    halfWidth: p.halfWidth,
    depth: p.depth,
    superficie: `normal`,
    etapa: 6,
    obstaculos: [{
      tipo: `baldosa`,
      par: 0,
      forma: {
        forma: `circulo`,
        x: -125,
        z: 420,
        radio: 22
      }
    }, {
      tipo: `baldosa`,
      par: 0,
      forma: {
        forma: `circulo`,
        x: 125,
        z: 60,
        radio: 22
      }
    }, {
      tipo: `baldosa`,
      par: 1,
      forma: {
        forma: `circulo`,
        x: -240,
        z: 80,
        radio: 22
      }
    }, {
      tipo: `baldosa`,
      par: 1,
      forma: {
        forma: `circulo`,
        x: 240,
        z: 400,
        radio: 22
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `capsula`,
        x1: -18,
        z1: 150,
        x2: 18,
        z2: 140,
        radio: 22
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `capsula`,
        x1: -18,
        z1: 330,
        x2: 18,
        z2: 340,
        radio: 22
      }
    }]
  },
  Se = {
    id: `roca`,
    halfWidth: p.halfWidth,
    depth: p.depth,
    superficie: `normal`,
    etapa: 1,
    obstaculos: [{
      tipo: `muro`,
      forma: {
        forma: `capsula`,
        x1: -180.5,
        z1: 372,
        x2: -159.5,
        z2: 372,
        radio: 23.5
      }
    }, {
      tipo: `muro`,
      forma: {
        forma: `capsula`,
        x1: 166.2,
        z1: 108,
        x2: 173.8,
        z2: 108,
        radio: 25.2
      }
    }]
  };

function C(e, t, n, r, i, a) {
  return {
    tipo: `cinta`,
    direccion: {
      x: i,
      z: a
    },
    forma: {
      forma: `rect`,
      xMin: e,
      xMax: t,
      zMin: n,
      zMax: r
    }
  }
}
var Ce = {
    id: `tierra`,
    halfWidth: p.halfWidth,
    depth: p.depth,
    superficie: `normal`,
    etapa: 8,
    obstaculos: [C(124, 156, 250, 440, 0, 1), C(-205, -15, 364, 396, -1, 0), C(-156, -124, 40, 230, 0, -1), C(15, 205, 84, 116, 1, 0)]
  },
  we = {
    periodo: 30,
    respiro: 10
  },
  Te = {
    x: 0,
    z: p.depth / 2
  };

function Ee(e, t, n) {
  return {
    tipo: `lava`,
    efecto: `veneno`,
    forma: {
      forma: `circulo`,
      x: e,
      z: t,
      radio: n
    },
    deriva: {
      centro: Te,
      ...we
    }
  }
}
var De = {
    id: `veneno`,
    halfWidth: p.halfWidth,
    depth: p.depth,
    superficie: `normal`,
    etapa: 5,
    obstaculos: [Ee(-105, 335, 72), Ee(105, 145, 72)]
  },
  Oe = [`estadio`, `roca`, `agua`, `electrica`, `planta`, `veneno`, `psiquica`, `fuego`, `tierra`, `hielo`, `dojo`, `cementerio`, `nido`, ...(window.__PR_ARENAS_NUEVAS?.ids ?? [])],
  ke = {
    estadio: re,
    roca: Se,
    agua: fe,
    electrica: he,
    planta: be,
    veneno: De,
    psiquica: xe,
    fuego: ge,
    tierra: Ce,
    hielo: _e,
    dojo: me,
    cementerio: pe,
    nido: ve
  },
  Ae = {
    estadio: `ESTÁNDAR`,
    roca: `ROCA`,
    agua: `AGUA`,
    electrica: `ELÉCTRICA`,
    planta: `PLANTA`,
    veneno: `VENENO`,
    psiquica: `PSÍQUICA`,
    fuego: `FUEGO`,
    tierra: `TIERRA`,
    hielo: `HIELO`,
    dojo: `DOJO`,
    cementerio: `CEMENTERIO`,
    nido: `NIDO`
  };

// ARENAS NUEVAS (las 12 del online que se conservaron): sus datos viven en server/data/new-arenas.js
// (window.__PR_ARENAS_NUEVAS). Sus ids estan en `Oe` (lista normal: selector del online y azar), pero el mapa
// se busca con `arenaNueva` y no en `ke`.
var arenaNueva = e => typeof e == `string` && window.__PR_ARENAS_NUEVAS && Object.hasOwn(window.__PR_ARENAS_NUEVAS.mapas, e) ? window.__PR_ARENAS_NUEVAS.mapas[e] : null;

function w(e) {
  return typeof e == `string` && (Object.hasOwn(ke, e) || arenaNueva(e) !== null)
}

function je(e) {
  return typeof e == `string` && Object.hasOwn(ke, e) ? ke[e] : arenaNueva(e) ?? re
}

function Me(e) {
  return w(e.id) ? e.id : `estadio`
}

function Ne(e) {
  return e.elegir(Oe) ?? `estadio`
}
var T = d({
    resultado: {
      ganaste: `¡GANASTE!`,
      perdiste: `PERDISTE`,
      empate: `EMPATE`
    },
    hud: {
      nivel: `NV`,
      sinCambios: `SIN CAMBIOS`,
      cambiando: `CAMBIANDO`,
      enCombate: `EN COMBATE · `,
      cambioEn: `CAMBIO EN `,
      listo: `LISTO`,
      cambioA: `CAMBIO A`,
      cambio: `CAMBIO`,
      objetoActivado: e => `¡${e}!`,
      arena: e => `ARENA · ${e}`,
      clima: e => `CLIMA · ${{sol:`SOL`,lluvia:`LLUVIA`,arena:`TORMENTA DE ARENA`,nieve:`NIEVE`}[e] ?? e}`,
      terreno: e => `TERRENO · ${{electrico:`CAMPO ELÉCTRICO`,templado:`CAMPO DE HIERBA`,psiquico:`CAMPO PSÍQUICO`,niebla:`CAMPO DE NIEBLA`}[e] ?? e}`,
      sala: e => `SALA · ${{raro:`ESPACIO RARO`,extrana:`ZONA EXTRAÑA`,magica:`ZONA MÁGICA`,gravedad:`GRAVEDAD`}[e] ?? e}`,
      concentracionRota: `¡Concentración rota!`,
      sinVer: `sin ver`
    },
    pokebola: {
      activo: `en la arena`,
      banco: `en el banco`
    },
    esquiva: {
      nombre: `ESQUIVA`,
      lista: `LISTA`
    },
    tactil: {
      salto: `SALTO`,
      cancelar: `SUELTA AQUÍ PARA CANCELAR`,
      girar: `GIRA EL TELÉFONO`,
      horizontal: `Se juega en horizontal. La partida está en pausa.`,
      horizontalEnRed: `Se juega en horizontal. La partida sigue: tu Pokémon queda quieto hasta que lo gires.`,
      eligeOtro: `ELIGE OTRO: TOCA SU RETRATO`
    },
    decimal: `,`,
    estados: {
      quemadura: `QUE`,
      gmax: `MAX`,
      veneno: `ENV`,
      venenoGrave: `TOX`,
      paralisis: `PAR`,
      sueno: `DOR`,
      congelado: `HEL`,
      confusion: `CNF`,
      // Other timed effects (effect-icons.js, user decision 13/12/2026)
      atadura: `ATA`,
      aturdido: `ATD`,
      ceguera: `CEG`,
      bloqueo: `MOF`,
      enamorado: `ENM`,
      lento: `LEN`,
      furia: `ENF`,
      foco: `FOC`,
      revelado: `REV`,
      invisible: `INV`
    },
    etapas: {
      ataque: `ATQ`,
      defensa: `DEF`,
      ataqueEspecial: `ATQ.E`,
      defensaEspecial: `DEF.E`,
      velocidad: `VEL`
    },
    pantalla: {
      entrar: `PANTALLA COMPLETA`,
      salir: `MODO VENTANA`,
      arenaEntrar: `PANTALLA COMPLETA`,
      arenaSalir: `VENTANA`
    },
    nivelDeBot: {
      nombres: {
        facil: `FÁCIL`,
        normal: `NORMAL`,
        dificil: `DIFÍCIL`
      },
      frases: {
        facil: `Ataca poco y recibe más daño: para aprender los controles.`,
        normal: `Apunta, esquiva a veces y cambia de Pokémon cuando le conviene.`,
        dificil: `Apunta bien, esquiva lo que ve venir y castiga si te quedas quieto.`
      }
    },
    otras: {
      titulo: `Otras`,
      frase: `Habilidades que la guía todavía no categoriza.`
    },
    mapas: {
      ...Ae,
      ...window.__PR_ARENAS_NUEVAS?.nombres
    },
    selectorDeArena: {
      alAzar: `AL AZAR`,
      titulo: `ARENA`,
      laEligeElDueno: `LA ELIGE EL DUEÑO`
    },
    selectorDeCombate: {
      titulo: `MODO`,
      competitivo: `COMPETITIVO`,
      libre: `LIBRE`,
      lineaCompetitivo: `Tus Pokémon, a su nivel y con sus movimientos.`,
      lineaLibre: `Los 150 a nivel 50, con equipos libres.`,
      salaCompetitiva: `SALA COMPETITIVA`,
      salaLibre: `SALA LIBRE`,
      unoContraUno: `1 VS 1`,
      dosContraDos: `2 VS 2`,
      necesitasCuenta: `Necesitas cuenta para jugar con tu colección.`,
      conCuenta: `CON CUENTA`,
      conQuePokemon: `con qué Pokémon se juega`
    },
    contraLaCpu: {
      cuenta: e => `SIGUE SOLO EN ${e} S`,
      saltarPrueba: `SALTAR PRUEBA`,
      saltarPruebaTitulo: `Saltar la prueba y elegir tus iniciales`,
      volverAlHub: `Volver al hub`,
      preparandoLaArena: `Preparando la arena`,
      preparandoLosEfectos: e => `Preparando los efectos · ${e}%`,
      arena: e => `ARENA · ${e}`,
      errorDeCarga: `No se pudo cargar la arena. Revisa tu conexión e inténtalo de nuevo.`,
      finDePrueba: `Ganes o pierdas, ahora eliges tus tres primeros Pokémon.`,
      elegirStarters: `ELEGIR MI INICIAL`,
      finDeMedicion: `La medición terminó.`,
      otraIgual: `OTRA IGUAL`
    }
  }, {
    resultado: {
      ganaste: `YOU WIN!`,
      perdiste: `YOU LOSE`,
      empate: `DRAW`
    },
    hud: {
      nivel: `LV`,
      sinCambios: `NO SWITCHES`,
      cambiando: `SWITCHING`,
      enCombate: `IN COMBAT · `,
      cambioEn: `SWITCH IN `,
      listo: `READY`,
      cambioA: `SWITCH TO`,
      cambio: `SWITCH`,
      objetoActivado: e => `${e}!`,
      arena: e => `ARENA · ${e}`,
      clima: e => `WEATHER · ${{sol:`SUN`,lluvia:`RAIN`,arena:`SANDSTORM`,nieve:`SNOW`}[e] ?? e}`,
      terreno: e => `TERRAIN · ${{electrico:`ELECTRIC TERRAIN`,templado:`GRASSY TERRAIN`,psiquico:`PSYCHIC TERRAIN`,niebla:`MISTY TERRAIN`}[e] ?? e}`,
      sala: e => `ROOM · ${{raro:`TRICK ROOM`,extrana:`WONDER ROOM`,magica:`MAGIC ROOM`,gravedad:`GRAVITY`}[e] ?? e}`,
      concentracionRota: `Focus broken!`,
      sinVer: `unseen`
    },
    pokebola: {
      activo: `in the arena`,
      banco: `on the bench`
    },
    esquiva: {
      nombre: `DODGE`,
      lista: `READY`
    },
    tactil: {
      salto: `JUMP`,
      cancelar: `RELEASE HERE TO CANCEL`,
      girar: `ROTATE YOUR PHONE`,
      horizontal: `Play in landscape. The match is paused.`,
      horizontalEnRed: `Play in landscape. The match keeps going: your Pokémon stands still until you rotate.`,
      eligeOtro: `PICK ANOTHER: TAP ITS PORTRAIT`
    },
    decimal: `.`,
    estados: {
      quemadura: `BRN`,
      gmax: `MAX`,
      veneno: `PSN`,
      venenoGrave: `TOX`,
      paralisis: `PAR`,
      sueno: `SLP`,
      congelado: `FRZ`,
      confusion: `CNF`,
      // Other timed effects (effect-icons.js, user decision 13/12/2026)
      atadura: `ROT`,
      aturdido: `STN`,
      ceguera: `BLN`,
      bloqueo: `TNT`,
      enamorado: `ILV`,
      lento: `SLW`,
      furia: `RAG`,
      foco: `FOC`,
      revelado: `REV`,
      invisible: `INV`
    },
    etapas: {
      ataque: `ATK`,
      defensa: `DEF`,
      ataqueEspecial: `SPA`,
      defensaEspecial: `SPD`,
      velocidad: `SPE`
    },
    pantalla: {
      entrar: `FULLSCREEN`,
      salir: `WINDOW MODE`,
      arenaEntrar: `FULLSCREEN`,
      arenaSalir: `WINDOW`
    },
    nivelDeBot: {
      nombres: {
        facil: `EASY`,
        normal: `NORMAL`,
        dificil: `HARD`
      },
      frases: {
        facil: `Uses few moves and takes hits: to learn the controls.`,
        normal: `Aims, dodges sometimes and switches Pokémon when it suits it.`,
        dificil: `Aims well, dodges what it sees coming and punishes you if you stand still.`
      }
    },
    otras: {
      titulo: `Other`,
      frase: `Abilities the guide doesn't categorize yet.`
    },
    mapas: {
      estadio: `DEFAULT`,
      roca: `ROCK`,
      agua: `WATER`,
      electrica: `ELECTRIC`,
      planta: `GRASS`,
      veneno: `POISON`,
      psiquica: `PSYCHIC`,
      fuego: `FIRE`,
      tierra: `GROUND`,
      hielo: `ICE`,
      dojo: `DOJO`,
      cementerio: `GRAVEYARD`,
      nido: `NEST`,
      ...window.__PR_ARENAS_NUEVAS?.nombresEn
    },
    selectorDeArena: {
      alAzar: `RANDOM`,
      titulo: `ARENA`,
      laEligeElDueno: `HOST PICKS`
    },
    selectorDeCombate: {
      titulo: `MODE`,
      competitivo: `COMPETITIVE`,
      libre: `FREE`,
      lineaCompetitivo: `Your Pokémon, at their level and with their moves.`,
      lineaLibre: `All 150 at level 50, with free teams.`,
      salaCompetitiva: `COMPETITIVE ROOM`,
      salaLibre: `FREE ROOM`,
      unoContraUno: `1 VS 1`,
      dosContraDos: `2 VS 2`,
      necesitasCuenta: `You need an account to play with your collection.`,
      conCuenta: `WITH ACCOUNT`,
      conQuePokemon: `which Pokémon you play with`
    },
    contraLaCpu: {
      cuenta: e => `CONTINUES IN ${e} S`,
      saltarPrueba: `SKIP PRACTICE`,
      saltarPruebaTitulo: `Skip the practice match and choose your starters`,
      volverAlHub: `Back to the hub`,
      preparandoLaArena: `Preparing the arena`,
      preparandoLosEfectos: e => `Preparing effects · ${e}%`,
      arena: e => `ARENA · ${e}`,
      errorDeCarga: `Couldn't load the arena. Check your connection and try again.`,
      finDePrueba: `Win or lose, now you choose your first three Pokémon.`,
      elegirStarters: `CHOOSE MY STARTER`,
      finDeMedicion: `The benchmark finished.`,
      otraIgual: `AGAIN`
    }
  }),
  Pe = e => T().mapas[e],
  Fe = e => T().nivelDeBot.nombres[e],
  Ie = d({
    conectado: `Mando conectado`,
    desconectado: `Mando desconectado`,
    eje: `EJE`,
    fila: `MANDO`,
    filaQue: `Qué botón hace cada cosa, la zona muerta de los sticks, invertir el apuntado y la vibración.`,
    configurar: `CONFIGURAR`,
    titulo: `CONTROLES DEL MANDO`,
    sinMando: `Conecta un mando y pulsa cualquier botón para verlo aquí.`,
    conMando: e => `Mando: ${e}`,
    combate: `EN COMBATE`,
    menus: `EN LOS MENÚS`,
    opciones: `OPCIONES`,
    acciones: {
      mover: `Mover`,
      apuntar: `Apuntar`,
      mov1: `Movimiento 1`,
      mov2: `Movimiento 2`,
      mov3: `Movimiento 3`,
      mov4: `Movimiento 4`,
      esquivar: `Esquivar`,
      saltar: `Saltar`,
      cancelar: `Cancelar el tiro`,
      bancoIzq: `Banco: anterior`,
      bancoDer: `Banco: siguiente`,
      sacar: `Sacar al elegido`,
      pausa: `Pausa / salir`,
      confirmar: `Confirmar`,
      volver: `Volver`
    },
    cambiarAccion: (e, t) => `${e}: ${t}. Cambiar`,
    apreta: `PULSA UN BOTÓN…`,
    apretaQue: e => `Pulsa el botón para ${e.toLowerCase()} (ESC o 5 s sin tocar nada: se deja como estaba).`,
    intercambio: (e, t) => `${e} pasó a ${t}.`,
    asignado: (e, t) => `${e}: ${t}.`,
    rechazo: {
      reservado: `Ese botón no se puede usar.`,
      cruzEnMenu: `La cruz navega los menús: elige otro botón.`
    },
    zona: `ZONA MUERTA`,
    zonaQue: `Cuánto hay que inclinar los sticks antes de que cuenten.`,
    zonas: {
      baja: `BAJA`,
      media: `MEDIA`,
      alta: `ALTA`
    },
    invertirY: `INVERTIR EL APUNTADO`,
    invertirYQue: `Arriba en el stick apunta hacia abajo.`,
    vibracion: `VIBRACIÓN`,
    vibracionQue: `Al recibir un golpe fuerte y al caer, si el mando y el navegador la tienen.`,
    zurdo: `INTERCAMBIAR STICKS`,
    zurdoQue: `Para zurdos: el derecho camina y el izquierdo apunta.`,
    restablecer: `RESTABLECER`,
    restablecido: `Todo volvió a los valores por defecto.`,
    guia: {
      moverse: (e, t, n, r) => `Camina con ${e}. ${t} salta y ${n} esquiva: una esquiva cada ${r} s, guárdala para cuando más la necesites.`,
      atacar: e => `Mantén el botón de un movimiento, apunta con ${e} y suéltalo para lanzar. Sin apuntar, sale hacia donde miras.`,
      cambiar: (e, t, n) => `${e} y ${t} eligen quién entra; al pulsar ${n} lo saca.`
    }
  }, {
    conectado: `Controller connected`,
    desconectado: `Controller disconnected`,
    eje: `AXIS`,
    fila: `CONTROLLER`,
    filaQue: `Which button does what, stick dead zone, inverted aim and rumble.`,
    configurar: `SET UP`,
    titulo: `CONTROLLER SETTINGS`,
    sinMando: `Connect a controller and press any button to see it here.`,
    conMando: e => `Controller: ${e}`,
    combate: `IN BATTLE`,
    menus: `IN MENUS`,
    opciones: `OPTIONS`,
    acciones: {
      mover: `Move`,
      apuntar: `Aim`,
      mov1: `Move 1`,
      mov2: `Move 2`,
      mov3: `Move 3`,
      mov4: `Move 4`,
      esquivar: `Dodge`,
      saltar: `Jump`,
      cancelar: `Cancel the shot`,
      bancoIzq: `Bench: previous`,
      bancoDer: `Bench: next`,
      sacar: `Send out the pick`,
      pausa: `Pause / leave`,
      confirmar: `Confirm`,
      volver: `Back`
    },
    cambiarAccion: (e, t) => `${e}: ${t}. Change`,
    apreta: `PRESS A BUTTON…`,
    apretaQue: e => `Press the button to ${e.toLowerCase()} (ESC or 5 s idle: it stays as it was).`,
    intercambio: (e, t) => `${e} moved to ${t}.`,
    asignado: (e, t) => `${e}: ${t}.`,
    rechazo: {
      reservado: `That button can't be used.`,
      cruzEnMenu: `The d-pad moves through menus: pick another button.`
    },
    zona: `DEAD ZONE`,
    zonaQue: `How far the sticks must tilt before they count.`,
    zonas: {
      baja: `LOW`,
      media: `MEDIUM`,
      alta: `HIGH`
    },
    invertirY: `INVERT AIM`,
    invertirYQue: `Up on the stick aims down.`,
    vibracion: `RUMBLE`,
    vibracionQue: `On a heavy hit and when you faint, if the controller and browser support it.`,
    zurdo: `SWAP STICKS`,
    zurdoQue: `Left-handed: the right stick walks and the left one aims.`,
    restablecer: `RESET`,
    restablecido: `Everything is back to the defaults.`,
    guia: {
      moverse: (e, t, n, r) => `Walk with ${e}. ${t} jumps and ${n} dodges: one dodge every ${r} s, save it for what hurts.`,
      atacar: e => `Hold a move's button, aim with ${e} and let go to throw. Without aiming, it goes where you're facing.`,
      cambiar: (e, t, n) => `${e} and ${t} pick who goes out; a tap of ${n} sends it out.`
    }
  }),
  E = {
    A: 0,
    B: 1,
    X: 2,
    Y: 3,
    LB: 4,
    RB: 5,
    LT: 6,
    RT: 7,
    BACK: 8,
    START: 9,
    L3: 10,
    R3: 11,
    ARRIBA: 12,
    ABAJO: 13,
    IZQUIERDA: 14,
    DERECHA: 15,
    GUIA: 16
  },
  Le = [E.ARRIBA, E.ABAJO, E.IZQUIERDA, E.DERECHA],
  Re = 16,
  D = [`mov1`, `mov2`, `mov3`, `mov4`, `esquivar`, `saltar`, `cancelar`, `bancoIzq`, `bancoDer`, `sacar`, `pausa`],
  O = [`confirmar`, `volver`],
  ze = [...D, ...O],
  Be = [`mov1`, `mov2`, `mov3`, `mov4`],
  Ve = {
    baja: .1,
    media: .18,
    alta: .28
  },
  He = [`baja`, `media`, `alta`],
  k = e => ({
    t: `b`,
    i: e
  }),
  Ue = {
    mov1: [k(E.LB)],
    mov2: [k(E.RB)],
    mov3: [k(E.LT)],
    mov4: [k(E.RT)],
    esquivar: [k(E.A)],
    saltar: [k(E.ARRIBA)],
    cancelar: [k(E.B)],
    bancoIzq: [k(E.X), k(E.IZQUIERDA)],
    bancoDer: [k(E.Y), k(E.DERECHA)],
    sacar: [k(E.BACK)],
    pausa: [k(E.START)],
    confirmar: [k(E.A)],
    volver: [k(E.B)]
  },
  A = {
    mapeo: Ue,
    zona: `media`,
    invertirY: !1,
    vibracion: !0,
    sticksCruzados: !1
  };

function We(e) {
  return O.includes(e) ? O : D
}

function j(e, t) {
  return e.t === t.t && e.i === t.i && (e.t === `b` || t.t === `e` && e.s === t.s)
}

function Ge(e, t) {
  return t.t === `b` && (t.i < 0 || t.i >= 16) || t.t === `e` && (t.i < 4 || t.i >= Re) ? `reservado` : We(e) === O && t.t === `b` && Le.includes(t.i) ? `cruzEnMenu` : null
}

function Ke(e, t, n) {
  let r = Ge(t, n);
  if (r) return {
    ok: !1,
    motivo: r
  };
  let i = e.mapeo[t],
    a = i[0];
  if (a && j(a, n)) return {
    ok: !0,
    config: e,
    intercambio: null
  };
  let o = {
      ...e.mapeo
    },
    s = i.filter(e => !j(e, n));
  if (s.length !== i.length) return o[t] = [n, ...s], {
    ok: !0,
    config: {
      ...e,
      mapeo: o
    },
    intercambio: null
  };
  o[t] = [n, ...i.slice(1)];
  let c = We(t).find(r => r !== t && e.mapeo[r].some(e => j(e, n))) ?? null;
  return c && a && (o[c] = e.mapeo[c].map(e => j(e, n) ? a : e)), {
    ok: !0,
    config: {
      ...e,
      mapeo: o
    },
    intercambio: c
  }
}

function qe() {
  return A
}

function Je(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Number.isInteger(t.i) ? t.t === `b` || t.t === `e` && (t.s === 1 || t.s === -1) : !1
}

function Ye(e, t) {
  if (!Array.isArray(t)) return [];
  let n = [];
  for (let r of t) {
    if (!Je(r)) continue;
    let t = r.t === `b` ? {
      t: `b`,
      i: r.i
    } : {
      t: `e`,
      i: r.i,
      s: r.s
    };
    Ge(e, t) === null && !n.some(e => j(e, t)) && n.push(t)
  }
  return n.slice(0, 2)
}

function Xe(e, t) {
  let n = e.map(e => [e, Ye(e, t[e])]),
    r = n.flatMap(([, e]) => e),
    i = r.some((e, t) => r.findIndex(t => j(t, e)) !== t),
    a = n.some(([, e]) => e.length === 0),
    o = i || a ? e.map(e => [e, Ue[e]]) : n;
  return Object.fromEntries(o)
}

function Ze(e) {
  let t = typeof e == `object` && e ? e : {};
  return {
    ...Xe(D, t),
    ...Xe(O, t)
  }
}

function Qe(e) {
  if (typeof e != `object` || !e) return A;
  let t = e,
    n = He.find(e => e === t.zona) ?? A.zona,
    r = (e, t) => typeof e == `boolean` ? e : t;
  return {
    mapeo: Ze(t.mapeo),
    zona: n,
    invertirY: r(t.invertirY, A.invertirY),
    vibracion: r(t.vibracion, A.vibracion),
    sticksCruzados: r(t.sticksCruzados, A.sticksCruzados)
  }
}
var M = {
    apretar: .55,
    soltar: .35
  },
  $e = 1.5;

function et(e) {
  return {
    botones: Array.from(e.buttons, e => typeof e == `number` ? e : Math.max(e.value, +!!e.pressed)),
    ejes: Array.from(e.axes, e => Number.isFinite(e) ? e : 0)
  }
}

function N(e, t) {
  return t.t === `b` ? e.botones[t.i] ?? 0 : Math.max(0, (e.ejes[t.i] ?? 0) * t.s)
}

function tt(e, t) {
  return t ? e >= M.soltar : e >= M.apretar
}

function nt(e, t, n, r = $e) {
  let i = Math.hypot(e, t);
  if (i <= n || i === 0) return {
    x: 0,
    y: 0
  };
  let a = Math.min(1, (i - n) / (1 - n)) ** r / i;
  return {
    x: e * a,
    y: t * a
  }
}

function rt(e, t) {
  let n = Ve[t.zona],
    [r, i] = t.sticksCruzados ? [2, 0] : [0, 2],
    a = nt(e.ejes[r] ?? 0, e.ejes[r + 1] ?? 0, n),
    o = nt(e.ejes[i] ?? 0, e.ejes[i + 1] ?? 0, n, 1);
  return {
    mover: a,
    apuntar: t.invertirY ? {
      x: o.x,
      y: -o.y
    } : o
  }
}

function it(e) {
  return Math.hypot(e.x, e.y)
}

function at(e, t) {
  for (let n = 0; n < Math.min(16, t.botones.length); n++)
    if ((t.botones[n] ?? 0) >= M.apretar && (e?.botones[n] ?? 0) < M.apretar) return {
      t: `b`,
      i: n
    };
  for (let n = 4; n < t.ejes.length; n++)
    for (let r of [1, -1]) {
      let i = {
        t: `e`,
        i: n,
        s: r
      };
      if (N(t, i) >= M.apretar && (e ? N(e, i) : 0) < M.apretar) return i
    }
  return null
}

function ot(e, t) {
  if (t.botones.some((t, n) => n !== E.GUIA && t >= M.apretar && (e?.botones[n] ?? 0) < M.apretar)) return !0;
  let n = (e, t) => Math.hypot(e?.ejes[t] ?? 0, e?.ejes[t + 1] ?? 0) > .5;
  return [0, 2].some(r => n(t, r) && !n(e, r))
}

function st(e) {
  return !/xbox|xinput/i.test(e) && /054c|playstation|dualshock|dualsense|sony|wireless controller/i.test(e) ? `ps` : `xbox`
}
var ct = {
  xbox: [`A`, `B`, `X`, `Y`, `LB`, `RB`, `LT`, `RT`, `VIEW`, `MENU`, `LS`, `RS`, `↑`, `↓`, `←`, `→`],
  ps: [`✕`, `○`, `□`, `△`, `L1`, `R1`, `L2`, `R2`, `SHARE`, `OPTIONS`, `L3`, `R3`, `↑`, `↓`, `←`, `→`]
};

function lt(e, t, n = `EJE`) {
  return e.t === `e` ? `${n} ${e.i}${e.s>0?`+`:`−`}` : ct[t][e.i] ?? `B${e.i}`
}

function ut(e, t, n) {
  let r = e === `mover` !== n;
  return ct[t][r ? E.L3 : E.R3] ?? ``
}

function dt(e) {
  return e && e.t === `b` && e.i <= E.Y ? e.i : null
}
var ft = `poketournament.mando`;

function P() {
  try {
    return typeof window > `u` ? void 0 : window.localStorage
  } catch {
    return
  }
}

function pt(e = P()) {
  try {
    let t = e?.getItem(ft);
    return t ? Qe(JSON.parse(t)) : A
  } catch {
    return A
  }
}

function mt(e, t = P()) {
  try {
    t?.setItem(ft, JSON.stringify(e))
  } catch {}
}
var ht = 250,
  gt = class {
    entorno;
    cfg;
    activo = null;
    tipoActual = `xbox`;
    anteriores = new Map;
    corriendo = !1;
    ultimaDeCombate = -1 / 0;
    capturando = !1;
    oyentes = {
      actividad: new Set,
      conexion: new Set,
      cuadro: new Set,
      config: new Set
    };
    constructor(e, t = pt()) {
      this.entorno = e, this.cfg = t, e.escuchar(`gamepadconnected`, () => this.alConectar()), e.escuchar(`gamepaddisconnected`, () => this.alDesconectar()), this.conectados().length > 0 && this.arrancar()
    }
    config() {
      return this.cfg
    }
    get tipo() {
      return this.tipoActual
    }
    get hayMando() {
      return this.conectados().length > 0
    }
    ponerConfig(e) {
      this.cfg = e, mt(e);
      for (let e of [...this.oyentes.config]) e()
    }
    alActividad(e) {
      return this.escucha(this.oyentes.actividad, e)
    }
    alConexion(e) {
      return this.escucha(this.oyentes.conexion, e)
    }
    alCuadro(e) {
      return this.escucha(this.oyentes.cuadro, e)
    }
    alCambiarConfig(e) {
      return this.escucha(this.oyentes.config, e)
    }
    padActivo() {
      if (this.activo === null) return null;
      try {
        let e = this.entorno.getGamepads()[this.activo];
        return e?.connected ? e : null
      } catch {
        return null
      }
    }
    get nombre() {
      return this.padActivo()?.id ?? ``
    }
    leer() {
      let e = this.padActivo();
      return e ? et(e) : null
    }
    leerParaCombate() {
      return this.ultimaDeCombate = this.entorno.ahora(), this.capturando ? null : this.leer()
    }
    combateTieneElMando() {
      return this.entorno.ahora() - this.ultimaDeCombate < ht
    }
    sondear() {
      let e = this.conectados();
      for (let t of e) {
        let e = et(t);
        ot(this.anteriores.get(t.index) ?? null, e) && this.usar(t, !0)
      }
      this.activo === null && e[0] && this.usar(e[0], !1);
      let t = this.activo === null ? null : this.anteriores.get(this.activo) ?? null;
      this.anteriores = new Map(e.map(e => [e.index, et(e)]));
      let n = this.activo === null ? null : this.anteriores.get(this.activo) ?? null;
      for (let e of [...this.oyentes.cuadro]) try {
        e(n, t)
      } catch (e) {
        console.error(`Una pantalla falló al leer el mando`, e)
      }
    }
    usar(e, t) {
      let n = e.index !== this.activo;
      if (this.activo = e.index, this.tipoActual = st(e.id), n)
        for (let e of [...this.oyentes.config]) e();
      if (t)
        for (let e of [...this.oyentes.actividad]) e()
    }
    conectados() {
      try {
        return this.entorno.getGamepads().filter(e => e !== null && e.connected)
      } catch {
        return []
      }
    }
    arrancar() {
      if (this.corriendo) return;
      this.corriendo = !0;
      let e = () => {
        if (this.hayMando) try {
          this.sondear()
        } finally {
          this.entorno.pedirCuadro(e)
        } else {
          this.corriendo = !1, this.activo = null, this.anteriores = new Map;
          for (let e of [...this.oyentes.cuadro]) e(null, null)
        }
      };
      this.entorno.pedirCuadro(e)
    }
    alConectar() {
      this.arrancar();
      for (let e of [...this.oyentes.conexion]) e({
        tipo: `conectado`,
        cuantos: this.conectados().length
      })
    }
    alDesconectar() {
      let e = this.conectados();
      this.activo !== null && !e.some(e => e.index === this.activo) && (this.activo = e[0]?.index ?? null);
      for (let t of [...this.oyentes.conexion]) t({
        tipo: `desconectado`,
        cuantos: e.length
      })
    }
    escucha(e, t) {
      return e.add(t), () => e.delete(t)
    }
  },
  F = null;

function I() {
  return F || (typeof window > `u` || typeof navigator > `u` || typeof navigator.getGamepads != `function` ? null : (F = new gt({
    getGamepads: () => navigator.getGamepads(),
    ahora: () => performance.now(),
    pedirCuadro: e => void requestAnimationFrame(e),
    escuchar: (e, t) => window.addEventListener(e, t)
  }), F))
}
var _t = {
  ENTER: `confirmar`,
  ESC: `volver`,
  SHIFT: `esquivar`,
  TAB: `sacar`
};

function vt(e) {
  return _t[e.toUpperCase()] ?? null
}

function yt(e, t, n, r = `EJE`) {
  if (e === `mover` || e === `apuntar`) return ut(e, n, t.sticksCruzados);
  let i = t.mapeo[e][0];
  return i ? lt(i, n, r) : ``
}

function bt(e) {
  let t = I();
  return yt(e, t?.config() ?? A, t?.tipo ?? `xbox`, Ie().eje)
}

function xt(e) {
  return e === `mover` || e === `apuntar` || ze.includes(e ?? ``)
}

function St(e, t) {
  e.dataset.accionMando = t;
  let n = e.querySelector(`:scope > .rotulo-mando`);
  n || (n = document.createElement(`span`), n.className = `rotulo-mando`, n.setAttribute(`aria-hidden`, `true`), e.append(n)), n.dataset.mando = bt(t);
  let r = I(),
    i = t === `mover` || t === `apuntar` ? null : dt((r?.config() ?? A).mapeo[t][0]);
  i === null ? delete e.dataset.cara : e.dataset.cara = String(i)
}

function Ct(e = document) {
  for (let t of e.querySelectorAll(`[data-accion-mando]`)) {
    let e = t.dataset.accionMando;
    xt(e) && St(t, e)
  }
}
var wt = `.con-tecla[data-forma]`,
  L = [`1`, `2`];

function Tt(e) {
  if (!e(null)) return null;
  for (let t of L)
    if (!e(t)) return t;
  return L[L.length - 1] ?? null
}

function Et(e, t) {
  let n = t => {
    t ? e.dataset.encaje = t : delete e.dataset.encaje
  };
  n(Tt(e => (n(e), t.scrollWidth > t.clientWidth + .5)))
}

function Dt(e) {
  let t = e instanceof HTMLElement && e.matches(wt) ? [e] : [],
    n = document.documentElement.classList.contains(`modo-tactil`);
  for (let r of [...t, ...e.querySelectorAll(wt)]) {
    let e = r.querySelector(`:scope > .texto-btn`);
    if (!e) continue;
    let t = `${e.textContent}|${r.offsetWidth}|${n}|${document.fonts.status}`;
    r.dataset.encajeHecho !== t && (Et(r, e), r.dataset.encajeHecho = t)
  }
}

function Ot(e, t, n) {
  let r = e[0],
    i = e.length > 1 ? Math.min(n, Number(e.slice(1)) || n) : n;
  return r === `/` ? t < i ? Math.floor((i - 1 - t) / 2) : 0 : r === `\\` && t >= n - i ? Math.floor((t - (n - i)) / 2) : 0
}

function kt(e, t, n, r, i = 0) {
  let a = (r[0] === `/` ? `\\` : r[0] === `\\` ? `/` : `|`) + r.slice(1),
    o = [];
  for (let r = i; r < t - i; r++) o.push([r, i + Ot(n, r, t), e - i - Ot(a, r, t)]);
  let s = o.flatMap(([e, t]) => [
      [t, e],
      [t, e + 1]
    ]),
    c = [...o].reverse().flatMap(([e, , t]) => [
      [t, e + 1],
      [t, e]
    ]);
  return [...s, ...c]
}

function At(e) {
  return Math.floor((e - 1) / 2)
}
var jt = e => `polygon(${e.map(([e,t])=>`${e}px ${t}px`).join(`,`)})`,
  R = e => `M${e.map(([e,t])=>`${e} ${t}`).join(` L`)} Z`;

function Mt(e, t, n, r, i) {
  if (t <= 0 || n <= 0) return;
  let [a, o, s] = [0, 1, 2].map(e => kt(t, n, r, i, e));
  e.style.clipPath = jt(a), e.style.setProperty(`--anillo-ext`, `path(evenodd, "${R(a)} ${R(o)}")`), e.style.setProperty(`--anillo-int`, `path(evenodd, "${R(o)} ${R(s)}")`)
}

// Shapes already computed by size and form: many buttons share the same ones
var zFormas = new Map;

function z(e) {
  Dt(e);
  let t = e instanceof HTMLElement && e.dataset.forma !== void 0 ? [e] : [];
  // First all the sizes are read and then written: alternating reads and writes forces
  // the page to be recalculated once per element
  let L = [...t, ...e.querySelectorAll(`[data-forma]`)].map(n => [n, n.offsetWidth, n.offsetHeight]);
  for (let [n, e, t] of L) {
    let r = `${e}x${t}:${n.dataset.forma}`;
    if (n.dataset.formaHecha === r) continue;
    if (e > 0 && t > 0) {
      let c = zFormas.get(r);
      if (!c) {
        let [i = `|`, a = `|`] = (n.dataset.forma ?? ``).split(` `),
          [A, O, S] = [0, 1, 2].map(x => kt(e, t, i, a, x));
        c = {
          clip: jt(A),
          ext: `path(evenodd, "${R(A)} ${R(O)}")`,
          int: `path(evenodd, "${R(O)} ${R(S)}")`
        }, zFormas.size > 3e3 && zFormas.clear(), zFormas.set(r, c)
      }
      n.style.clipPath = c.clip, n.style.setProperty(`--anillo-ext`, c.ext), n.style.setProperty(`--anillo-int`, c.int)
    }
    n.dataset.formaHecha = r
  }
}

function B(e, t = {}, ...n) {
  let r = document.createElement(e);
  for (let [e, n] of Object.entries(t)) n !== void 0 && (e === `class` ? r.className = n : r.setAttribute(e, n));
  for (let e of n.flat()) e != null && e !== !1 && r.append(e);
  return r
}
var V = e => ie(e).toUpperCase();

function H(e, t = ``, n = vt(e)) {
  return n ? U(B(`span`, {
    class: `kbd ${t}`.trim(),
    "data-forma": `/8 /8`
  }), e, n) : B(`span`, {
    class: `kbd ${t}`.trim(),
    "data-forma": `/8 /8`
  }, e)
}

function U(e, t, n) {
  return n ? (e.append(B(`span`, {
    class: `rotulo-tecla`
  }, t)), St(e, n), e) : (e.append(t), e)
}

function Nt(e) {
  return B(`span`, {
    class: `chip-tipo`,
    "data-tipo": e,
    "data-forma": `/ /`
  }, V(e))
}
var Pt = {
    get quemadura() {
      return T().estados.quemadura
    },
    get gmax() {
      return T().estados.gmax
    },
    get veneno() {
      return T().estados.veneno
    },
    get venenoGrave() {
      return T().estados.venenoGrave
    },
    get paralisis() {
      return T().estados.paralisis
    },
    get sueno() {
      return T().estados.sueno
    },
    get congelado() {
      return T().estados.congelado
    },
    get confusion() {
      return T().estados.confusion
    },
    get atadura() {
      return T().estados.atadura
    },
    get aturdido() {
      return T().estados.aturdido
    },
    get ceguera() {
      return T().estados.ceguera
    },
    get bloqueo() {
      return T().estados.bloqueo
    },
    get enamorado() {
      return T().estados.enamorado
    },
    get lento() {
      return T().estados.lento
    },
    get furia() {
      return T().estados.furia
    },
    get foco() {
      return T().estados.foco
    },
    get revelado() {
      return T().estados.revelado
    },
    get invisible() {
      return T().estados.invisible
    }
  },
  Ft = [`...XXX...`, `..XXXXX..`, `.XXXXXXX.`, `.X..X..X.`, `.X..X..X.`, `.XXXXXXX.`, `..XXXXX..`, `..X.X.X..`, `.........`],
  It = {
    quemadura: [`....X....`, `...XX....`, `...XXX...`, `..XXXX.X.`, `.XXXXXXX.`, `.XXX.XXX.`, `XXX...XXX`, `XXX...XXX`, `.XXXXXXX.`],
    // G-Max: a star
    gmax: [`....X....`, `....X....`, `...XXX...`, `XXXXXXXXX`, `.XXXXXXX.`, `..XXXXX..`, `..XX.XX..`, `.XX...XX.`, `.X.....X.`],
    veneno: Ft,
    venenoGrave: Ft,
    paralisis: [`....XXX..`, `...XXX...`, `..XXX....`, `.XXXXXXX.`, `....XXX..`, `...XXX...`, `..XXX....`, `.XX......`, `X........`],
    sueno: [`XXXXX....`, `...X.....`, `..X......`, `.X.......`, `XXXXXXXX.`, `.....XXXX`, `......X..`, `.....X...`, `....XXXX.`],
    congelado: [`....X....`, `.X..X..X.`, `..X.X.X..`, `...XXX...`, `XXXXXXXXX`, `...XXX...`, `..X.X.X..`, `.X..X..X.`, `....X....`],
    confusion: [`..XXXXX..`, `.X.....X.`, `X..XXX..X`, `X.X...X.X`, `X.X.X.X.X`, `X.X..XX.X`, `X..X....X`, `.X..XXXX.`, `..X......`],
    atadura: [`X...X...X`, `.X..X..X.`, `..XXXXX..`, `.XX.X.XX.`, `XXXXXXXXX`, `.XX.X.XX.`, `..XXXXX..`, `.X..X..X.`, `X...X...X`],
    aturdido: [`....X....`, `.X..X..X.`, `..X...X..`, `.........`, `XX.....XX`, `.........`, `..X...X..`, `.X..X..X.`, `....X....`],
    ceguera: [`X........`, `.XXXXXX..`, `.XX....X.`, `X..XXX..X`, `X..XXX..X`, `.X....XX.`, `..XXXXXX.`, `........X`, `.........`],
    bloqueo: [`XXX......`, `X.X......`, `XXXXX....`, `..X.X....`, `..XXXXX..`, `....X.X..`, `....XXXXX`, `......X.X`, `......XXX`],
    enamorado: [`.........`, `.XX...XX.`, `XXXX.XXXX`, `XXXXXXXXX`, `XXXXXXXXX`, `.XXXXXXX.`, `..XXXXX..`, `...XXX...`, `....X....`],
    lento: [`.X.X.X...`, `.........`, `..XXXX...`, `.XXXXXX..`, `.XXXXXX..`, `..XXXXX..`, `...XXXX..`, `...XXX...`, `.........`],
    furia: [`.........`, `.XXXXXX..`, `XX.X.X.X.`, `XXXXXXXX.`, `XXXXXXXX.`, `X.XXXXXX.`, `.XXXXXX..`, `..XXXXX..`, `..XXXXX..`],
    foco: [`....X....`, `...XXX...`, `..XXXXX..`, `.XXXXXXX.`, `XXXXXXXXX`, `...XXX...`, `...XXX...`, `...XXX...`, `.........`],
    revelado: [`.........`, `..XXXXX..`, `.X.....X.`, `X..XXX..X`, `X..XXX..X`, `.X.....X.`, `..XXXXX..`, `.........`, `.........`],
    invisible: [`..XXXXX..`, `.XXXXXXX.`, `XX..X..XX`, `XX..X..XX`, `XXXXXXXXX`, `XXXXXXXXX`, `XXXXXXXXX`, `XX.XXX.XX`, `X...X...X`]
  };

function Lt(e) {
  return B(`span`, {
    class: `estado`,
    "data-estado": e,
    "data-forma": `/ /`
  }, W(It[e], {
    X: `currentColor`
  }, 1, `icono`), Pt[e])
}

function Rt(e) {
  return `${e.txt} ${e.n>0?`+`:`−`}${Math.abs(e.n)}`
}

function zt(e) {
  return e.filter(e => e.n !== 0).map(e => B(`span`, {
    class: `etapa ${e.n>0?`sube`:`baja`}`
  }, Rt(e)))
}
var Bt = `http://www.w3.org/2000/svg`;

function W(e, t, n = 1, r = ``) {
  let i = e.length,
    a = e[0]?.length ?? 0,
    o = document.createElementNS(Bt, `svg`);
  o.setAttribute(`width`, String(a * n)), o.setAttribute(`height`, String(i * n)), o.setAttribute(`viewBox`, `0 0 ${a} ${i}`), o.setAttribute(`shape-rendering`, `crispEdges`), e.forEach((e, n) => {
    [...e].forEach((e, r) => {
      let i = t[e];
      if (e === `.` || !i) return;
      let a = document.createElementNS(Bt, `rect`);
      a.setAttribute(`x`, String(r)), a.setAttribute(`y`, String(n)), a.setAttribute(`width`, `1`), a.setAttribute(`height`, `1`), a.setAttribute(`fill`, i), o.append(a)
    })
  });
  let s = B(`span`, {
    class: `px ${r}`.trim()
  });
  return s.append(o), s
}
var Vt = [`....XXXX....`, `..XXRRRRXX..`, `.XRRRRRRHRX.`, `.XRRRRRRRHX.`, `XRRRRXXRRRRX`, `XXXXXWWXXXXX`, `XXXXXWWXXXXX`, `XWWWWXXWWWWX`, `.XWWWWWWWWX.`, `.XWWWWWWWWX.`, `..XXWWWWXX..`, `....XXXX....`],
  Ht = [`..XXX..`, `.XRRHX.`, `XRRRRRX`, `XXXWXXX`, `XWWWWWX`, `.XWWWX.`, `..XXX..`],
  Ut = {
    X: `#0b0d12`,
    R: `#ff2d95`,
    H: `#ff9fcd`,
    W: `#f2f4f8`
  },
  Wt = {
    X: `#0b0d12`,
    R: `#3a3f4d`,
    H: `#4a5060`,
    W: `#5d6474`
  },
  Gt = {
    X: `#0b0d12`,
    R: `#e3350d`,
    H: `#ff8a6e`,
    W: `#f2f4f8`
  };

function Kt({
  ko: e = !1,
  activo: t = !1
} = {}, n = 1) {
  let r = B(`span`, {
    class: `bola${e?` ko`:``}${t?` activo`:``}`
  });
  return r.append(W(Vt, e ? Wt : Ut, n)), r
}
var qt = [`XXXXXXX`, `.XXXXX.`, `..XXX..`, `...X...`],
  Jt = (e, t, n = 1) => W(e, {
    X: t
  }, n, `flecha`);

function Yt(e, t, n, r, i, a) {
  let o = B(`i`, {
    class: e
  });
  return o.style.left = `${t}px`, o.style.width = `${n}px`, o.style.height = `${r}px`, o.style.clipPath = jt(kt(n, r, i, a)), o
}

function Xt(e, t, n = 2, r = 10) {
  return r * e + (r - 1) * n + At(t)
}

function Zt(e, t, n, segs = 10) {
  let r = At(n),
    i = Xt(t, n, 2, segs),
    a = e ? [`\\`, `\\`] : [`/`, `/`],
    o = B(`div`, {
      class: `vida ${e?`rival`:`propio`}`
    });
  o.style.width = `${i}px`, o.style.height = `${n}px`;
  let s = Array.from({
      length: segs
    }, (s, c) => {
      let l = e ? i - (c + 1) * t - c * 2 - r : c * (t + 2),
        u = B(`span`, {
          class: `tramo`
        });
      return u.style.left = `${l}px`, u.style.width = `${t+r}px`, u.style.height = `${n}px`, u.append(Yt(`hueco`, 0, t + r, n, ...a)), o.append(u), {
        t: u,
        lleno: null,
        tick: null,
        wLleno: -1,
        wTick: -1
      }
    }),
    c = {
      valor: -1,
      espera: 0
    },
    l = ``,
    u = (i, o, s) => {
      if ((o === `lleno` ? i.wLleno : i.wTick) === s) return;
      (o === `lleno` ? i.lleno : i.tick)?.remove();
      let c = s > 0 ? Yt(o, e ? t - s : 0, s + r, n, ...a) : null;
      c && (o === `tick` && i.lleno ? i.t.insertBefore(c, i.lleno) : i.t.append(c)), o === `lleno` ? (i.lleno = c, i.wLleno = s) : (i.tick = c, i.wTick = s)
    };
  return {
    el: o,
    pintar(n, r) {
      c = c.valor < 0 ? {
        valor: n,
        espera: ue.espera
      } : oe(c, n, r);
      let i = se(n, !e);
      i !== l && (o.classList.remove(`media`, `baja`), i !== `normal` && o.classList.add(i), l = i);
      let a = ce(n, segs),
        ee = ce(c.valor, segs);
      s.forEach((e, n) => {
        let r = Math.round((a[n] ?? 0) * t),
          i = Math.round((ee[n] ?? 0) * t);
        u(e, `tick`, i > r ? i : 0), u(e, `lleno`, r)
      })
    }
  }
}

function Qt(e, t) {
  let n = B(`span`, {
    class: `mini`
  }, B(`i`, {}));
  return $t(n, e, t), n
}

function $t(e, t, n) {
  let r = e.firstElementChild;
  if (!r) return;
  let i = de(t, n);
  r.className = `t-${le(i)}`, r.style.width = `${Math.round(i*100)}%`
}

function G(e) {
  return `${(Math.ceil(e*10)/10).toFixed(1).replace(`.`,T().decimal)} s`
}

function en(e, t) {
  let n = B(`span`, {
    class: `velo`
  });
  n.style.height = `0%`;
  let r = B(`span`, {
      class: `cd-seg`,
      "data-forma": `/ /`
    }, ``),
    i = Array.from({
      length: (e.cargas ?? 1) > 1 ? e.cargas ?? 1 : 0
    }, () => B(`i`, {
      class: `punto lleno`
    })),
    a = B(`div`, {
      class: `hueco-mov${t?` sel`:``}`,
      "data-tipo": e.tipo
    }, t ? U(B(`span`, {
      class: `pestana`,
      "data-forma": `/ /`
    }), e.tecla, e.accion) : null, B(`div`, {
      class: `mov`,
      "data-forma": `/ /`
    }, B(`div`, {
      class: `mov-in`
    }, t ? null : U(B(`span`, {
      class: `tecla-mov`
    }), e.tecla, e.accion), B(`span`, {
      class: `mov-txt`
    }, B(`b`, {}, e.nombre), B(`small`, {}, V(e.tipo))), i.length > 0 ? B(`span`, {
      class: `cargas`
    }, ...i) : null, n)), r);
  return {
    el: a,
    enfriar: nn(a, n, r),
    cargar: tn(i)
  }
}

function tn(e) {
  let t = e.length * 10;
  return n => {
    let r = Math.max(0, Math.min(e.length * 10, Math.floor(n * 10)));
    if (r === t) return !1;
    t = r;
    let i = Math.floor(r / 10);
    return e.forEach((e, t) => {
      e.classList.toggle(`lleno`, t < i);
      let n = t === i && r % 10 > 0;
      e.classList.toggle(`recarga`, n), n && e.style.setProperty(`--carga`, `${r%10*10}%`)
    }), !0
  }
}

function nn(e, t, n, r) {
  let i = ``,
    a = null;
  return (o, s) => {
    let c = o > 0 ? Math.min(1, o) : 0,
      l = c > 0 ? `${Math.round(c*100)}|${G(s)}` : `0`;
    return l !== i && (a !== c > 0 && (a = c > 0, r?.(a)), i = l, e.classList.toggle(`cd`, c > 0), t.style.height = `${Math.round(c*100)}%`, n.textContent = c > 0 ? G(s) : ``, !0)
  }
}

function rn(e, k = 1) {
  let t = B(`span`, {
    class: `velo`
  });
  let pc = Array.from({
    length: k > 1 ? k : 0
  }, () => B(`i`, {
    class: `punto lleno`
  }));
  t.style.height = `0%`;
  let n = B(`span`, {
      class: `cd-seg`,
      "data-forma": `/ /`
    }, ``),
    r = B(`small`, {}, T().esquiva.lista),
    i = B(`div`, {
      class: `hueco-mov esquiva`
    }, B(`div`, {
      class: `mov`,
      "data-forma": `/ /`
    }, B(`div`, {
      class: `mov-in`
    }, H(e, `cian`, `esquivar`), B(`span`, {
      class: `mov-txt`
    }, B(`b`, {}, T().esquiva.nombre), r), pc.length > 0 ? B(`span`, {
      class: `cargas`
    }, ...pc) : null, t)), n);
  return {
    el: i,
    enfriar: nn(i, t, n, e => {
      r.textContent = e ? `` : T().esquiva.lista
    }),
    cargar: pc.length > 0 ? tn(pc) : () => !1
  }
}
var an = {
  primario: `btn-principal`,
  secundario: `btn`,
  peligro: `btn peligro`,
  fantasma: `btn fantasma`
};

function on(e = {}) {
  return [an[e.rol ?? `secundario`], e.chico ? `chico` : ``, e.grande && !e.chico ? `grande` : ``, e.tecla ? `con-tecla` : ``, e.clase ?? ``].filter(Boolean).join(` `)
}

function K(e, t, n = {}) {
  let r = n.rol === `fantasma` ? void 0 : `/ /`,
    i = n.tecla ? [B(`span`, {
      class: `texto-btn`
    }, e), H(n.tecla)] : [e],
    a = B(`button`, {
      class: on(n),
      type: `button`,
      "data-forma": r,
      "aria-label": n.etiqueta
    }, ...i);
  return a.addEventListener(`click`, t), a
}

function sn(e, t, n = ``) {
  return K(e, t, {
    rol: `primario`,
    clase: n
  })
}

function cn(e, t, n = ``) {
  return K(e, t, {
    rol: `secundario`,
    clase: n
  })
}
var ln = 0;

function un(e, t = null, n = !1) {
  let r = `motivo-${++ln}`,
    i = B(`span`, {
      class: `motivo`,
      id: r
    }),
    a = B(`span`, {
      class: `con-motivo${n?` abajo`:``}`
    }, e, i);
  e.addEventListener(`click`, t => {
    e.getAttribute(`aria-disabled`) === `true` && (t.stopImmediatePropagation(), t.preventDefault())
  }, {
    capture: !0
  });
  let o = t => {
    i.textContent = t ?? ``, t === null ? (e.removeAttribute(`aria-disabled`), e.removeAttribute(`aria-describedby`)) : (e.setAttribute(`aria-disabled`, `true`), e.setAttribute(`aria-describedby`, r))
  };
  return o(t), {
    el: a,
    boton: e,
    motivo: o
  }
}

function dn(e, t, n, r = !1) {
  let i = B(`span`, {
      class: `segmentos`,
      role: `radiogroup`
    }),
    a = t => {
      i.replaceChildren(...e.map((e, k) => {
        let o = B(`button`, {
          class: `seg${e.valor===t?` sel`:``}${r?` rival`:``}`,
          type: `button`,
          role: `radio`,
          "aria-checked": String(e.valor === t),
          "data-forma": `/ /`
        }, e.texto);
        return o.addEventListener(`click`, () => {
          // The repaint takes away the focus: back to the chosen button (gamepad)
          let f = document.activeElement === o;
          n(e.valor), a(e.valor), z(i), f && i.children[k]?.focus({
            preventScroll: !0
          })
        }), o
      }))
    };
  return a(t), i
}
var fn = d({
    dondeEstas: `Dónde estás`,
    irAlHome: `Ir al home`,
    volver: `VOLVER`,
    cerrar: `CERRAR`,
    si: `SÍ`,
    no: `NO`,
    siAccion: e => `SÍ, ${e}`,
    ayuda: `ayuda`,
    jugador: `Jugador`,
    nv: `NV`,
    nivelPalabra: `NIVEL`,
    habilidad: `HABILIDAD`,
    naturaleza: `NATURALEZA`,
    esfuerzo: `ESFUERZO`,
    esfuerzoMax: `MAX`,
    nivelDe: (e, t) => `${e}, nivel ${t}`,
    aviso: {
      cerrar: `cerrar aviso`
    },
    guardado: {
      nada: ``,
      guardando: `GUARDANDO…`,
      guardado: `GUARDADO`,
      error: `NO SE GUARDÓ`,
      reintentar: `REINTENTAR`
    },
    carga: {
      servidorDormido: `El servidor se está levantando: falta poco.`,
      reintentar: `REINTENTAR`,
      volver: `VOLVER`,
      cargandoElJuego: `Cargando el juego`,
      noSePudo: `No se pudo cargar el juego. Revisa tu conexión y prueba de nuevo.`,
      versionNueva: `Hay una versión nueva del juego: recarga la página (F5).`
    },
    celular: {
      horizontal: `PokeRivals se juega con el teléfono acostado.`,
      agrandar: `Agranda la ventana: el juego tiene una resolución de 960×540.`
    },
    legal: {
      proyecto: `Proyecto de fans sin fines de lucro · Sprites: SpriteCollab (CC BY-NC 4.0) · Pokémon © Nintendo / Creatures / GAME FREAK · `,
      aviso: `Aviso legal`,
      tecladoYMouse: `TECLADO Y RATÓN`,
      paginaAviso: `static/legal-notice-es.html`,
      paginaPrivacidad: `static/privacy-es.html`
    },
    recursos: {
      nombre: {
        caramelos: [`caramelo`, `caramelos`],
        oro: [`de oro`, `de oro`],
        boletos: [`boleto`, `boletos`],
        medallas: [`medalla`, `medallas`]
      },
      visible: {
        caramelos: [`CARAMELO`, `CARAMELOS`],
        oro: [`ORO`, `ORO`],
        boletos: [`BOLETO`, `BOLETOS`],
        medallas: [`MEDALLA`, `MEDALLAS`]
      },
      progreso: (e, t, n) => `${e} de ${t} ${n}`
    },
    tira: {
      tuEquipo: `Tu equipo`,
      huecoLibre: (e, t) => `Hueco ${e} libre${t?`: elegir un Pokémon`:``}`,
      elegir: `+ ELEGIR`,
      libre: `LIBRE`,
      abrirEnEquipo: `. Abrir en EQUIPO`,
      sinObjeto: `Sin objeto`,
      sinBaya: `Sin consumible`,
      cambiar: `: cambiar`,
      equipar: `: equipar`,
      objeto: `OBJETO`,
      baya: `BAYA`,
      huecoLibreMarca: `HUECO LIBRE`,
      puedeSubir: (e, t) => `${e} puede subir al nivel ${t}`,
      seguro: e => `¿NV ${e}? SÍ`,
      subir: (e, t, n) => `Subir a ${e} al nivel ${t} por ${n} caramelo${n===1?``:`s`}`
    },
    sonido: {
      silenciar: `Silenciar todo (M)`,
      activar: `Activar el sonido (M)`,
      silenciarEfectos: `Silenciar los efectos`,
      activarEfectos: `Activar los efectos`,
      volumen: `Volumen de los efectos`,
      musica: `Volumen de la música`,
      callarMusica: `Silenciar la música`,
      activarMusica: `Activar la música`
    },
    ajustes: {
      titulo: `AJUSTES`,
      camaraLenta: `CÁMARA LENTA`,
      camaraLentaQue: `Al apuntar un movimiento listo o al elegir el cambio, la batalla se ralentiza y vuelve poco a poco a la normalidad.`,
      sonido: `SONIDO`,
      sonidoQue: `Todo el sonido del juego. La tecla M lo activa o lo silencia.`,
      efectos: `EFECTOS`,
      efectosQue: `Golpes, voces y menús. El icono del altavoz los silencia.`,
      musica: `MÚSICA`,
      musicaQue: `La música de los menús y los combates. El icono de la nota la silencia.`,
      idioma: `IDIOMA`,
      idiomaQue: `El idioma de todo el juego.`,
      pixelExacto: `PÍXEL EXACTO`,
      pixelExactoQue: `Solo escalas enteras: el pixel art sin suavizado, aunque el juego se verá más pequeño. Si tu ordenador va lento, también ayuda.`,
      pantalla: `PANTALLA`,
      pantallaQue: `El juego tiene una resolución de 960×540 y escala en enteros; F11 también sirve.`,
      datos: `DATOS DE RENDIMIENTO`,
      datosBloqueado: `Tu navegador pide no rastrear: no se envía nada.`,
      datosQue: `Tiempos de cuadro, ping y cómo terminó cada partida, sin nombre, sin IP y sin sala: para que el juego vaya más fluido.`
    }
  }, {
    dondeEstas: `Where you are`,
    irAlHome: `Go to home`,
    volver: `BACK`,
    cerrar: `CLOSE`,
    si: `YES`,
    no: `NO`,
    siAccion: e => `YES, ${e}`,
    ayuda: `help`,
    jugador: `Player`,
    nv: `LV`,
    nivelPalabra: `LEVEL`,
    habilidad: `ABILITY`,
    naturaleza: `NATURE`,
    esfuerzo: `EFFORT`,
    esfuerzoMax: `MAX`,
    nivelDe: (e, t) => `${e}, level ${t}`,
    aviso: {
      cerrar: `close notice`
    },
    guardado: {
      nada: ``,
      guardando: `SAVING…`,
      guardado: `SAVED`,
      error: `NOT SAVED`,
      reintentar: `RETRY`
    },
    carga: {
      servidorDormido: `The server is starting up: almost ready.`,
      reintentar: `RETRY`,
      volver: `BACK`,
      cargandoElJuego: `Loading the game`,
      noSePudo: `Couldn't load the game. Check your connection and try again.`,
      versionNueva: `There's a new version of the game: reload the page (F5).`
    },
    celular: {
      horizontal: `PokeRivals is played with the phone sideways.`,
      agrandar: `Make the window bigger: the game's resolution is 960×540.`
    },
    legal: {
      proyecto: `Non-profit fan project · Sprites: SpriteCollab (CC BY-NC 4.0) · Pokémon © Nintendo / Creatures / GAME FREAK · `,
      aviso: `Legal notice`,
      tecladoYMouse: `KEYBOARD & MOUSE`,
      paginaAviso: `static/legal-notice-en.html`,
      paginaPrivacidad: `static/privacy-en.html`
    },
    recursos: {
      nombre: {
        caramelos: [`candy`, `candies`],
        oro: [`gold`, `gold`],
        boletos: [`ticket`, `tickets`],
        medallas: [`badge`, `badges`]
      },
      visible: {
        caramelos: [`CANDY`, `CANDIES`],
        oro: [`GOLD`, `GOLD`],
        boletos: [`TICKET`, `TICKETS`],
        medallas: [`BADGE`, `BADGES`]
      },
      progreso: (e, t, n) => `${e} of ${t} ${n}`
    },
    tira: {
      tuEquipo: `Your team`,
      huecoLibre: (e, t) => `Slot ${e} empty${t?`: choose a Pokémon`:``}`,
      elegir: `+ PICK`,
      libre: `EMPTY`,
      abrirEnEquipo: `. Open in TEAM`,
      sinObjeto: `No item`,
      sinBaya: `No consumable`,
      cambiar: `: change`,
      equipar: `: equip`,
      objeto: `ITEM`,
      baya: `BERRY`,
      huecoLibreMarca: `EMPTY SLOT`,
      puedeSubir: (e, t) => `${e} can level up to ${t}`,
      seguro: e => `LV ${e}? YES`,
      subir: (e, t, n) => `Raise ${e} to level ${t} for ${n} ${n===1?`candy`:`candies`}`
    },
    sonido: {
      silenciar: `Mute all sound (M)`,
      activar: `Unmute sound (M)`,
      silenciarEfectos: `Mute sound effects`,
      activarEfectos: `Unmute sound effects`,
      volumen: `Sound effects volume`,
      musica: `Music volume`,
      callarMusica: `Mute music`,
      activarMusica: `Unmute music`
    },
    ajustes: {
      titulo: `SETTINGS`,
      camaraLenta: `SLOW MOTION`,
      camaraLentaQue: `While aiming a ready move or choosing a switch, the battle slows down and gradually returns to normal.`,
      sonido: `SOUND`,
      sonidoQue: `All game audio. Press M to mute or unmute.`,
      efectos: `EFFECTS`,
      efectosQue: `Hits, cries and menus. The speaker icon mutes them.`,
      musica: `MUSIC`,
      musicaQue: `Menu and battle music. The note icon mutes it.`,
      idioma: `LANGUAGE`,
      idiomaQue: `The language of the whole game.`,
      pixelExacto: `EXACT PIXEL`,
      pixelExactoQue: `Whole-number scales only: crisp pixel art, even if the game looks smaller. It also helps if your computer is slow.`,
      pantalla: `SCREEN`,
      pantallaQue: `The game's resolution is 960×540 and it scales in whole steps; F11 works too.`,
      datos: `PERFORMANCE DATA`,
      datosBloqueado: `Your browser asks not to be tracked: nothing is sent.`,
      datosQue: `Frame times, ping and how each match ended, with no name, no IP and no room: to keep the game running smoothly.`
    }
  }),
  q = {
    toleranciaAbajo: .04,
    toleranciaArriba: .02,
    topeFisico: 4
  };

function pn(e, t, n) {
  return Math.min(e * n / f.width, t * n / f.height)
}

function mn(e, t, n, r) {
  let i = n > 0 && Number.isFinite(n) ? n : 1,
    a = pn(e, t, i),
    o = e => ({
      fisica: e,
      css: e / i,
      entera: !0
    });
  if (!(a > 1)) return o(1);
  if (r === `exacto`) return o(Math.floor(a));
  let s = Math.floor(a);
  if (a - s <= s * q.toleranciaAbajo) return o(s);
  let c = s + 1;
  return c - a <= c * q.toleranciaArriba ? o(c) : s >= q.topeFisico ? {
    fisica: s,
    css: a / i,
    entera: !1
  } : {
    fisica: c,
    css: a / i,
    entera: !1
  }
}
var hn = null;

function gn(e, t) {
  hn = {
    modo: e,
    escala: t
  }
}

function _n() {
  return hn
}
var vn = `poketournament.pixelExacto`;

function yn() {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function bn() {
  try {
    return yn()?.getItem(`poketournament.pixelExacto`) === `1` ? `exacto` : `maximo`
  } catch {
    return `maximo`
  }
}

function xn(e) {
  try {
    yn()?.setItem(vn, e ? `1` : `0`)
  } catch {}
  Sn = e ? `exacto` : `maximo`, wn()
}
var Sn = null;

function Cn() {
  return Sn ?? bn()
}

function wn() {
  window.dispatchEvent(new Event(`resize`))
}

function Tn() {
  return document.fullscreenEnabled === !0 && typeof document.documentElement.requestFullscreen == `function`
}

function J() {
  return document.fullscreenElement !== null && document.fullscreenElement !== void 0
}

function En() {
  if (Tn()) {
    if (J()) return void document.exitFullscreen().catch(() => void 0);
    document.documentElement.requestFullscreen({
      navigationUI: `hide`
    }).then(Dn).catch(() => void 0)
  }
}

function Dn() {
  if (!window.matchMedia(`(pointer: coarse)`).matches) return;
  let e = screen.orientation;
  typeof e?.lock == `function` && e.lock(`landscape`).catch(() => void 0)
}
var On = {
    get entrar() {
      return T().pantalla.arenaEntrar
    },
    get salir() {
      return T().pantalla.arenaSalir
    }
  },
  kn = {
    get entrar() {
      return T().pantalla.entrar
    },
    get salir() {
      return T().pantalla.salir
    }
  };

function An(e, t = kn) {
  let n = () => J() ? t.salir : t.entrar,
    r = e(n(), () => {
      En(), r.blur()
    });
  Tn() || (r.style.display = `none`);
  let i = () => {
    r.isConnected ? (r.textContent = n(), r.dataset.forma && r.parentElement && z(r.parentElement)) : (document.removeEventListener(`fullscreenchange`, i), a())
  };
  document.addEventListener(`fullscreenchange`, i);
  let a = ne(i);
  return r
}
typeof document < `u` && document.addEventListener(`fullscreenchange`, wn);

function jn() {
  return mn(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1, Cn())
}

function Mn(e, t) {
  return t > e * (1 + q.toleranciaArriba) + .5 ? 0 : Math.round((e - t) / 2)
}

function Nn(e) {
  let t = jn().css,
    n = Mn(window.innerWidth, f.width * t),
    r = Mn(window.innerHeight, f.height * t);
  return e.style.transform = `translate(${n}px, ${r}px) scale(${t})`, t
}

function Pn(e, t) {
  let n = t.getBoundingClientRect(),
    r = e.offsetParent?.getBoundingClientRect() ?? {
      left: 0,
      top: 0
    },
    i = n.width / f.width;
  e.style.transform = `translate(${Math.round(n.left-r.left)}px, ${Math.round(n.top-r.top)}px) scale(${i})`
}
var Y = d({
    errores: {
      sinCuenta: `Entra con tu cuenta para usar amigos.`,
      sesionVencida: `Tu sesión venció: se está renovando, prueba de nuevo.`,
      cuentasNoDisponibles: `Las cuentas no están disponibles ahora. El juego sigue igual.`,
      sinApodo: `Primero ingresa tu nombre de usuario.`,
      apodoTomado: `Ese nombre de usuario ya lo tiene otra persona.`,
      apodoInvalido: `Ese nombre de usuario no se puede usar.`,
      cambioDeApodo: e => `Ya cambiaste el nombre de usuario hoy: vas a poder de nuevo en ${e}.`,
      noEncontrado: `No encontramos a nadie con ese código o nombre de usuario.`,
      maximoBloqueados: `Llegaste al máximo de bloqueados.`,
      maximoAmigos: `Llegaron al máximo de 100 amigos.`,
      bandejaLlena: `Esa persona tiene demasiadas solicitudes pendientes.`,
      sinResponder: `Tienes 20 solicitudes sin responder: espera o cancela alguna.`,
      demasiadasSolicitudes: `Demasiadas solicitudes seguidas: prueba en un rato.`,
      loBloqueaste: `Lo bloqueaste: desbloquéalo primero.`,
      amigoNoDisponible: `Ese amigo no está conectado o está en combate.`,
      limiteInvitaciones: `Demasiadas invitaciones seguidas: espera un minuto.`,
      ordenConDetalle: e => `No se puede: ${e}.`,
      orden: `Eso no se puede hacer ahora.`,
      flood: `Demasiadas acciones seguidas: espera un momento.`,
      otro: `No se pudo hacer.`
    },
    invitacionEnviada: e => `Invitación enviada a ${e}.`,
    tuAmigo: `tu amigo`,
    estado: {
      desconectado: `DESCONECTADO`,
      conectado: `CONECTADO`,
      enSala: `EN UNA SALA`,
      enCombate: `EN COMBATE`
    },
    apodo: {
      corto: `El nombre de usuario necesita 3 letras como mínimo.`,
      largo: `El nombre de usuario puede tener 16 letras como máximo.`,
      caracteres: `Solo letras, números, guion y guion bajo (sin espacios).`
    },
    codigo: {
      largo: `El código de amigo tiene 8 caracteres.`,
      inexistente: `Ese código no existe: no usa I, L, O, 0 ni 1.`
    }
  }, {
    errores: {
      sinCuenta: `Sign in with your account to use friends.`,
      sesionVencida: `Your session expired: it's being renewed, try again.`,
      cuentasNoDisponibles: `Accounts aren't available right now. The game keeps working.`,
      sinApodo: `Choose your username first.`,
      apodoTomado: `Someone else already has that username.`,
      apodoInvalido: `That username can't be used.`,
      cambioDeApodo: e => `You already changed your username today: you'll be able to again in ${e}.`,
      noEncontrado: `We couldn't find anyone with that code or username.`,
      maximoBloqueados: `You've reached the maximum of blocked users.`,
      maximoAmigos: `The limit of 100 friends was reached.`,
      bandejaLlena: `That person has too many pending requests.`,
      sinResponder: `You have 20 unanswered requests: wait or cancel some.`,
      demasiadasSolicitudes: `Too many requests in a row: try again in a while.`,
      loBloqueaste: `You blocked them: unblock them first.`,
      amigoNoDisponible: `That friend isn't online or is in a battle.`,
      limiteInvitaciones: `Too many invitations in a row: wait a minute.`,
      ordenConDetalle: e => `Can't do that: ${e}.`,
      orden: `That can't be done right now.`,
      flood: `Too many actions in a row: wait a moment.`,
      otro: `Couldn't do that.`
    },
    invitacionEnviada: e => `Invitation sent to ${e}.`,
    tuAmigo: `your friend`,
    estado: {
      desconectado: `OFFLINE`,
      conectado: `ONLINE`,
      enSala: `IN A ROOM`,
      enCombate: `IN BATTLE`
    },
    apodo: {
      corto: `The username needs at least 3 letters.`,
      largo: `The username can have at most 16 letters.`,
      caracteres: `Only letters, numbers, hyphen and underscore (no spaces).`
    },
    codigo: {
      largo: `The friend code has 8 characters.`,
      inexistente: `That code doesn't exist: it doesn't use I, L, O, 0 or 1.`
    }
  }),
  X = d({
    version: `Hay una versión nueva del juego: recarga la página.`,
    malformado: `El servidor no entendió un mensaje y cortó la conexión.`,
    flood: `Demasiados mensajes seguidos: el servidor cortó la conexión.`,
    orden: `Esa acción no se puede hacer ahora.`,
    salaInexistente: `No hay ninguna sala con ese código.`,
    salaLlena: `La sala está llena.`,
    esperaLlena: `La espera de la sala está llena.`,
    asientoOcupado: `Ese lugar ya está ocupado.`,
    equipoInvalido: `El servidor rechazó el equipo.`,
    equipoInvalidoPor: e => `El servidor rechazó el equipo: ${e}.`,
    noAnfitrion: `Solo el dueño de la sala puede hacer eso.`,
    echado: `El dueño de la sala te sacó. No puedes volver a entrar a esa sala.`,
    faltanListos: `Todavía hay jugadores que no están listos.`,
    asientosVacios: `Faltan jugadores: hay lugares vacíos y la sala no usa bots.`,
    nadieSentado: `No hay nadie sentado: toma un lugar para comenzar.`,
    limiteSalas: `Ya abriste demasiadas salas: cierra alguna antes de crear otra.`,
    limiteConexiones: `Demasiadas conexiones desde tu red.`,
    inactivo: `La sala estuvo demasiado tiempo sin actividad y se cerró.`,
    servidorLleno: `El servidor está lleno. Prueba en un rato.`,
    reanudacion: `No se pudo volver a la partida: ya terminó o pasó el tiempo para volver.`,
    reemplazado: `La partida siguió en otra pestaña o dispositivo.`,
    token: `Tu sesión no es válida: vuelve a entrar con tu cuenta.`,
    apodoCorto: `El nombre de usuario necesita 2 letras como mínimo.`,
    apodoLargo: `El nombre de usuario puede tener 16 letras como máximo.`,
    apodoLetras: `Solo letras, números, espacios, guion y guion bajo.`,
    codigoLargo: `El código tiene 6 letras.`,
    codigoNoExiste: `Ese código no existe: no usa I ni O.`,
    juegaContra: (e, t) => `Esta sala juega ${e} contra ${e}: tu equipo tiene ${t}.`,
    equipoNoSeManda: `Tu equipo no se puede mandar (revísalo en el armador).`,
    elegiDeTuColeccion: e => `Esta sala juega ${e} contra ${e}: elige ${e} Pokémon de tu colección.`,
    coleccionNoSeManda: `Tu equipo de la colección no se puede mandar.`,
    asientoLibreConBot: e => `libre · bot ${e} si nadie entra`,
    esperandoJugador: `esperando jugador`,
    sinConexion: `No se pudo conectar con el servidor.`,
    conexionCortada: `Se cortó la conexión con el servidor.`,
    bot: e => `bot (${e})`
  }, {
    version: `There's a new version of the game: reload the page.`,
    malformado: `The server didn't understand a message and closed the connection.`,
    flood: `Too many messages in a row: the server closed the connection.`,
    orden: `That can't be done right now.`,
    salaInexistente: `There's no room with that code.`,
    salaLlena: `The room is full.`,
    esperaLlena: `The room's waiting list is full.`,
    asientoOcupado: `That spot is already taken.`,
    equipoInvalido: `The server rejected the team.`,
    equipoInvalidoPor: e => `The server rejected the team: ${e}.`,
    noAnfitrion: `Only the room's owner can do that.`,
    echado: `The room's owner removed you. You can't rejoin that room.`,
    faltanListos: `Some players aren't ready yet.`,
    asientosVacios: `Players missing: there are empty spots and the room doesn't use bots.`,
    nadieSentado: `Nobody is seated: take a spot to start.`,
    limiteSalas: `You've opened too many rooms: close one before creating another.`,
    limiteConexiones: `Too many connections from your network.`,
    inactivo: `The room was idle for too long and closed.`,
    servidorLleno: `The server is full. Try again in a while.`,
    reanudacion: `Couldn't return to the match: it already ended or the time to return ran out.`,
    reemplazado: `The match continued in another tab or device.`,
    token: `Your session isn't valid: sign in to your account again.`,
    apodoCorto: `Your username needs at least 2 letters.`,
    apodoLargo: `Your username can have at most 16 letters.`,
    apodoLetras: `Only letters, numbers, spaces, hyphens and underscores.`,
    codigoLargo: `The code has 6 letters.`,
    codigoNoExiste: `That code doesn't exist: it never uses I or O.`,
    juegaContra: (e, t) => `This room plays ${e} vs ${e}: your team has ${t}.`,
    equipoNoSeManda: `Your team can't be sent (check it in the team builder).`,
    elegiDeTuColeccion: e => `This room plays ${e} vs ${e}: pick ${e} Pokémon from your collection.`,
    coleccionNoSeManda: `Your collection team can't be sent.`,
    asientoLibreConBot: e => `open · ${e} bot if nobody joins`,
    esperandoJugador: `waiting for a player`,
    sinConexion: `Couldn't connect to the server.`,
    conexionCortada: `The connection to the server was lost.`,
    bot: e => `bot (${e})`
  }),
  Fn = {
    "sal de la sala para cambiar el apodo": `leave the room to change your username`,
    "ese código es el tuyo": `that code is yours`,
    "sin sala": `you're not in a room`,
    "ya está en tu sala": `they're already in your room`,
    "ya lo invitaste": `you already invited them`,
    "no se pudo empezar": `the match couldn't start`,
    "la sala falló": `the room failed`,
    "ya estás en una sala": `you're already in a room`,
    "sala libre: envía el equipo entero": `free room: send your whole team`,
    "sala competitiva: envía tus lugares": `competitive room: send your collection spots`,
    "competitivo: juega 3 contra 3": `competitive: it's 3 vs 3`
  };

function normalizarDetalleSala(e) {
  return String(e)
    .replaceAll(`sala libre: mandá el equipo entero`, `sala libre: envía el equipo entero`)
    .replaceAll(`sala competitiva: mandá tus lugares`, `sala competitiva: envía tus lugares`);
}

function In(e) {
  return e ? te() === `es` ? normalizarDetalleSala(e).replace(/apodo/g, `nombre de usuario`) : Fn[normalizarDetalleSala(e)] ?? null : null
}
var Ln = (e, t) => ({
    get texto() {
      return e()
    },
    error: t
  }),
  Rn = {
    cuenta: null,
    amigos: [],
    entrantes: [],
    salientes: [],
    bloqueados: [],
    listas: !1,
    invitaciones: [],
    aviso: null,
    borrada: null
  },
  zn = 3,
  Bn = new Set([`sinCuenta`, `sesionVencida`, `cuentasNoDisponibles`, `sinApodo`, `apodoTomado`, `apodoInvalido`, `cambioDeApodo`, `noEncontrado`, `limiteAmigos`, `limiteSolicitudes`, `demasiadasSolicitudes`, `loBloqueaste`, `amigoNoDisponible`, `limiteInvitaciones`]);

function Vn(e) {
  return e >= 3600 ? `${Math.ceil(e/3600)} h` : e >= 60 ? `${Math.ceil(e/60)} min` : `${Math.max(1,Math.ceil(e))} s`
}

function Hn(e, t) {
  let n = Y().errores;
  switch (e) {
    case `sinCuenta`:
      return n.sinCuenta;
    case `sesionVencida`:
      return n.sesionVencida;
    case `cuentasNoDisponibles`:
      return n.cuentasNoDisponibles;
    case `sinApodo`:
      return n.sinApodo;
    case `apodoTomado`:
      return n.apodoTomado;
    case `apodoInvalido`:
      return n.apodoInvalido;
    case `cambioDeApodo`:
      return n.cambioDeApodo(Vn(Number(t) || 86400));
    case `noEncontrado`:
      return n.noEncontrado;
    case `limiteAmigos`:
      return t === `bloqueados` ? n.maximoBloqueados : n.maximoAmigos;
    case `limiteSolicitudes`:
      return t === `bandeja llena` ? n.bandejaLlena : n.sinResponder;
    case `demasiadasSolicitudes`:
      return n.demasiadasSolicitudes;
    case `loBloqueaste`:
      return n.loBloqueaste;
    case `amigoNoDisponible`:
      return n.amigoNoDisponible;
    case `limiteInvitaciones`:
      return n.limiteInvitaciones;
    case `orden`: {
      let e = In(t);
      return e ? n.ordenConDetalle(e) : n.orden
    }
    case `flood`:
      return n.flood;
    default:
      return n.otro
  }
}
var Un = e => t => t.de.codigo !== e;

function Wn(e, t, n) {
  switch (t.t) {
    case `cuenta`:
      return {
        ...e, cuenta: t
      };
    case `amigos`:
      return {
        ...e, amigos: t.amigos, entrantes: t.entrantes, salientes: t.salientes, bloqueados: t.bloqueados, listas: !0
      };
    case `presencia`:
      return {
        ...e, amigos: e.amigos.map(e => e.codigo === t.codigo ? {
          ...e,
          estado: t.estado
        } : e)
      };
    case `invitacion`: {
      let r = {
        de: t.de,
        sala: t.sala,
        modo: t.modo,
        vence: n + t.segundos * 1e3
      };
      return {
        ...e,
        invitaciones: [r, ...e.invitaciones.filter(Un(t.de.codigo))].slice(0, zn)
      }
    }
    case `hecho`: {
      let n = e.amigos.find(e => e.codigo === t.codigo)?.apodo ?? Y().tuAmigo;
      return {
        ...e,
        aviso: Ln(() => Y().invitacionEnviada(n), !1)
      }
    }
    case `cuentaBorrada`:
      return {
        ...e, borrada: {
          completa: t.completa
        }
      };
    case `error`:
      return {
        ...e, aviso: Ln(() => Hn(t.codigo, t.detalle), !0)
      };
    default:
      return e
  }
}

function Gn(e, t) {
  return e.invitaciones.filter(e => e.vence > t)
}

function Kn(e, t) {
  return {
    ...e,
    invitaciones: e.invitaciones.filter(e => e.sala !== t)
  }
}
var qn = {
  enSala: 0,
  conectado: 1,
  enCombate: 2,
  desconectado: 3
};

function Jn(e) {
  return [...e].sort((e, t) => qn[e.estado] - qn[t.estado] || e.apodo.localeCompare(t.apodo, `es`))
}
var Yn = {
    get desconectado() {
      return Y().estado.desconectado
    },
    get conectado() {
      return Y().estado.conectado
    },
    get enSala() {
      return Y().estado.enSala
    },
    get enCombate() {
      return Y().estado.enCombate
    }
  },
  Xn = e => e.estado === `conectado` || e.estado === `enSala`;

function Zn(t) {
  let n = t.trim().normalize(`NFC`);
  return n.length < 3 ? {
    ok: !1,
    error: Y().apodo.corto
  } : n.length > 16 ? {
    ok: !1,
    error: Y().apodo.largo
  } : e.safeParse(n).success ? {
    ok: !0,
    apodo: n
  } : {
    ok: !1,
    error: Y().apodo.caracteres
  }
}

function Qn(e) {
  let t = e.toUpperCase().replace(/[\s-]/g, ``);
  return t.length === 8 ? n.safeParse(t).success ? {
    ok: !0,
    codigo: t
  } : {
    ok: !1,
    error: Y().codigo.inexistente
  } : {
    ok: !1,
    error: Y().codigo.largo
  }
}
var $n = e => `${e.slice(0,4)}-${e.slice(4)}`,
  er = `https://pokemon-arena-servidor.fly.dev`;

function tr(e) {
  let t = e => {
    try {
      let t = new URL(e);
      return t.protocol === `https:` ? t.protocol = `wss:` : t.protocol === `http:` && (t.protocol = `ws:`), t.protocol !== `ws:` && t.protocol !== `wss:` ? null : t.toString().replace(/\/$/, ``)
    } catch {
      return null
    }
  };
  return t(e.VITE_SERVIDOR_URL?.trim() || e.defecto) ?? t(e.defecto) ?? e.defecto
}

function nr(e, t) {
  let n = X();
  switch (e) {
    case `version`:
      return n.version;
    case `malformado`:
      return n.malformado;
    case `flood`:
      return n.flood;
    case `orden`:
      return n.orden;
    case `salaInexistente`:
      return n.salaInexistente;
    case `salaLlena`:
      return t === `espera llena` ? n.esperaLlena : n.salaLlena;
    case `asientoOcupado`:
      return n.asientoOcupado;
    case `equipoInvalido`:
      return rr(t);
    case `noAnfitrion`:
      return n.noAnfitrion;
    case `echado`:
      return n.echado;
    case `faltanListos`:
      return t === `asientos vacíos` ? n.asientosVacios : t === `nadie sentado` ? n.nadieSentado : n.faltanListos;
    case `limiteSalas`:
      return n.limiteSalas;
    case `limiteConexiones`:
      return n.limiteConexiones;
    case `inactivo`:
      return n.inactivo;
    case `servidorLleno`:
      return n.servidorLleno;
    case `reanudacion`:
      return n.reanudacion;
    case `reemplazado`:
      return n.reemplazado;
    case `token`:
      return n.token;
    default:
      return Hn(e, t)
  }
}

function rr(e) {
  let t = e === void 0 ? null : te() === `es` ? normalizarDetalleSala(e) : In(e);
  return t ? X().equipoInvalidoPor(t) : X().equipoInvalido
}
var ir = new Set([`version`, `malformado`, `flood`, `echado`, `inactivo`, `limiteConexiones`, `reanudacion`, `reemplazado`, `token`]);

function ar(e) {
  let t = e.trim().replace(/\s+/g, ` `);
  return t.length < 2 ? {
    ok: !1,
    error: X().apodoCorto
  } : t.length > 16 ? {
    ok: !1,
    error: X().apodoLargo
  } : s.safeParse(t).success ? {
    ok: !0,
    apodo: t
  } : {
    ok: !1,
    error: X().apodoLetras
  }
}

function or(e) {
  let t = e.toUpperCase().replace(/[^A-Z]/g, ``);
  return t.length === 6 ? o.safeParse(t).success ? {
    ok: !0,
    codigo: t
  } : {
    ok: !1,
    error: X().codigoNoExiste
  } : {
    ok: !1,
    error: X().codigoLargo
  }
}

function sr(e, t) {
  if (e.length < t) return {
    ok: !1,
    error: X().juegaContra(t, e.length)
  };
  let n = a.safeParse({
    t: `equipo`,
    miembros: e.slice(0, 6).map(e => ({
      key: e.key,
      movimientos: [...e.movimientos]
    })),
    titulares: Array.from({
      length: t
    }, (e, t) => t)
  });
  return n.success ? {
    ok: !0,
    msg: n.data
  } : {
    ok: !1,
    error: X().equipoNoSeManda
  }
}

function cr(e) {
  let t = c.lugaresDeCompetitivo;
  if (e === null || e.length !== t) return {
    ok: !1,
    error: X().elegiDeTuColeccion(t)
  };
  let n = a.safeParse({
    t: `equipo`,
    lugares: [...e]
  });
  return n.success ? {
    ok: !0,
    msg: n.data
  } : {
    ok: !1,
    error: X().coleccionNoSeManda
  }
}
var Z = {
    fase: `desconectado`,
    jugadorId: null,
    sala: null,
    inicio: null,
    error: null,
    fatal: !1,
    reanudando: !1,
    social: null,
    previa: null,
    salasPublicas: null
  },
  lr = new Set([`cuenta`, `amigos`, `presencia`, `invitacion`, `hecho`, `cuentaBorrada`]),
  ur = new Set([`social`, `ya lo invitaste`, `sin sala`, `ya está en tu sala`, `ese código es el tuyo`, `sal de la sala para cambiar el apodo`]),
  dr = e => e.t === `error` && (Bn.has(e.codigo) || (e.codigo === `orden` || e.codigo === `flood`) && ur.has(e.detalle ?? ``));

function fr(e, t, n = Date.now()) {
  if (lr.has(t.t) || dr(t)) return {
    ...e,
    social: Wn(e.social ?? Rn, t, n)
  };
  switch (t.t) {
    case `bienvenida`:
      return {
        ...e, fase: e.reanudando ? `conectando` : `sinSala`, jugadorId: t.jugadorId, error: null, fatal: !1
      };
    case `estadoSala`:
      return pr(e, t);
    case `infoSala`:
      return {
        ...e, previa: t, error: null
      };
    case `salasPublicas`:
      return {
        ...e, salasPublicas: t.salas
      };
    case `inicio`:
      return {
        ...e, fase: `jugando`, inicio: t, error: null, reanudando: !1
      };
    case `error`: {
      let n = ir.has(t.codigo);
      return {
        ...e,
        error: nr(t.codigo, t.detalle),
        fatal: e.fatal || n,
        ...t.codigo === `echado` ? {
          sala: null
        } : {},
        ...t.codigo === `reanudacion` ? {
          reanudando: !1
        } : {}
      }
    }
    default:
      return e
  }
}

function pr(e, t) {
  return e.fase === `sinSala` && e.sala === null && t.fase !== `esperando` ? e : t.asientos.some(t => t.ocupante?.tipo === `humano` && t.ocupante.jugadorId === e.jugadorId) || t.espera.some(t => t.jugadorId === e.jugadorId) ? t.fase === `esperando` ? {
    ...e,
    fase: `enSala`,
    sala: t,
    inicio: null
  } : {
    ...e,
    fase: e.inicio ? `jugando` : `enSala`,
    sala: t
  } : {
    ...e,
    fase: `sinSala`,
    sala: null
  }
}

function Q(e, t) {
  let n = e.error ?? (t ? X().sinConexion : X().conexionCortada);
  return {
    ...e,
    fase: `cerrado`,
    error: n,
    fatal: !0,
    sala: e.fatal ? null : e.sala
  }
}
var mr = e => Fe(e).toLowerCase();

function hr(e, t) {
  let n = t !== null && e.anfitrion === t;
  return [...e.asientos].sort((e, t) => e.lado - t.lado || e.indice - t.indice).map(r => {
    let i = r.ocupante;
    if (!i) return {
      lado: r.lado,
      indice: r.indice,
      tipo: `vacio`,
      jugadorId: null,
      esYo: !1,
      esDueno: !1,
      listo: !1,
      equipoListo: !1,
      puedoEchar: !1,
      deCuenta: !1,
      texto: e.nivelBot ? X().asientoLibreConBot(mr(e.nivelBot)) : X().esperandoJugador
    };
    if (i.tipo === `bot`) return {
      lado: r.lado,
      indice: r.indice,
      tipo: `bot`,
      jugadorId: null,
      esYo: !1,
      esDueno: !1,
      listo: !0,
      equipoListo: !0,
      puedoEchar: !1,
      deCuenta: !1,
      texto: X().bot(mr(i.nivel))
    };
    let a = i.jugadorId === t;
    return {
      lado: r.lado,
      indice: r.indice,
      tipo: `humano`,
      jugadorId: i.jugadorId,
      esYo: a,
      esDueno: i.jugadorId === e.anfitrion,
      listo: i.listo,
      equipoListo: i.equipoListo,
      puedoEchar: n && !a && e.fase === `esperando`,
      texto: i.apodo,
      deCuenta: i.cuenta === !0
    }
  })
}

function gr(e, t) {
  let n = t !== null && e.anfitrion === t;
  return e.espera.map(r => ({
    jugadorId: r.jugadorId,
    texto: r.apodo,
    esYo: r.jugadorId === t,
    esDueno: r.jugadorId === e.anfitrion,
    equipoListo: r.equipoListo,
    puedoEchar: n && r.jugadorId !== t && e.fase === `esperando`,
    deCuenta: r.cuenta === !0
  }))
}
var _r = (e, t) => t !== null && e.espera.some(e => e.jugadorId === t),
  vr = 1,
  yr = class {
    socket = null;
    estado = Z;
    abrio = !1;
    apodo = null;
    llave = null;
    holaSinRespuesta = !1;
    conexiones = 0;
    sostenida = 0;
    oyentes = new Set;
    oyentesDeMensajes = new Set;
    url;
    crearSocket;
    token;
    constructor(e, t = e => new WebSocket(e), n = {}) {
      this.url = e, this.crearSocket = t, this.token = n.token ?? (() => null)
    }
    get actual() {
      return this.estado
    }
    alCambiar(e) {
      return this.oyentes.add(e), () => this.oyentes.delete(e)
    }
    alMensaje(e) {
      return this.oyentesDeMensajes.add(e), () => this.oyentesDeMensajes.delete(e)
    }
    canalDeHistoria() {
      return {
        mandar: e => this.mandar(e),
        alMensaje: e => this.alMensaje(e)
      }
    }
    canalDePartida() {
      return {
        mandar: e => this.mandar(e)
      }
    }
    get saludando() {
      return this.holaSinRespuesta
    }
    get abierto() {
      return this.socket?.readyState === vr
    }
    get conexion() {
      return this.conexiones
    }
    poner(e) {
      this.estado = e;
      for (let t of this.oyentes) t(e)
    }
    conectar(e) {
      this.sostenida > 0 || (this.cerrar(), this.apodo = e, this.abrir(e, null))
    }
    reanudar() {
      let {
        apodo: e,
        llave: t
      } = this;
      return !e || !t ? !1 : (this.soltarSocket(), this.abrir(e, t), !0)
    }
    sostener() {
      this.sostenida++;
      let e = !1;
      return () => {
        e || (e = !0, this.sostenida--)
      }
    }
    darPorCaida() {
      this.socket && (this.soltarSocket(), this.poner(Q(this.estado, !1)))
    }
    abrir(e, n) {
      this.abrio = !1, this.conexiones++, this.poner({
        ...Z,
        fase: `conectando`,
        reanudando: n !== null
      });
      let r;
      try {
        r = this.crearSocket(this.url)
      } catch {
        this.poner(Q(this.estado, !0));
        return
      }
      this.socket = r, r.onopen = () => {
        this.abrio = !0, this.holaSinRespuesta = !0;
        let r = t.safeParse(this.token()).data;
        this.mandar({
          t: `hola`,
          version: 36,
          apodo: e,
          ...n ? {
            reanudar: n
          } : {},
          ...r ? {
            token: r
          } : {}
        })
      }, r.onmessage = e => {
        if (this.socket !== r || typeof e.data != `string`) return;
        let t = i(e.data);
        if (!t) console.warn(`mensaje del servidor que no respeta el protocolo: se ignora`);
        else {
          this.holaSinRespuesta = !1, t.t === `bienvenida` && (this.llave = t.reanudacion ?? null), this.poner(fr(this.estado, t));
          for (let e of this.oyentesDeMensajes) e(t)
        }
      }, r.onclose = () => {
        this.socket === r && (this.socket = null, this.holaSinRespuesta = !1, this.poner(Q(this.estado, !this.abrio)))
      }, r.onerror = () => void 0
    }
    mandar(e) {
      let t = this.socket;
      if (!t || t.readyState !== vr) return !1;
      let n = r.safeParse(e);
      return n.success ? (t.send(JSON.stringify(n.data)), !0) : (console.error(`mensaje propio fuera del protocolo: no se manda`, n.error.issues), !1)
    }
    accion(e) {
      return this.estado.error && !this.estado.fatal && this.poner({
        ...this.estado,
        error: null
      }), this.mandar(e)
    }
    crearSala(e, t, n, r = `competitivo`, i = !1) {
      return this.accion({
        t: `crearSala`,
        modo: e,
        titulares: t,
        nivelBot: n,
        combate: r,
        ...i ? {
          publica: i
        } : {}
      })
    }
    listarSalas() {
      return this.mandar({
        t: `listarSalas`
      })
    }
    ponerVisibilidad(e) {
      return this.accion({
        t: `visibilidad`,
        publica: e
      })
    }
    verSala(e) {
      return this.accion({
        t: `verSala`,
        codigo: e
      })
    }
    entrarSala(e) {
      return this.accion({
        t: `entrarSala`,
        codigo: e
      })
    }
    mandarEquipo(e) {
      return this.accion(e)
    }
    listo(e) {
      return this.accion({
        t: `listo`,
        listo: e
      })
    }
    empezar() {
      return this.accion({
        t: `empezar`
      })
    }
    echar(e) {
      return this.accion({
        t: `echar`,
        jugadorId: e
      })
    }
    elegirArena(e) {
      return this.accion({
        t: `arena`,
        arena: e
      })
    }
    pasarseDeLado(e) {
      return this.accion({
        t: `asiento`,
        lado: e
      })
    }
    pasarAEspera() {
      return this.accion({
        t: `esperar`
      })
    }
    salirDeLaSala() {
      this.mandar({
        t: `salir`
      }) && this.poner({
        ...this.estado,
        fase: `sinSala`,
        sala: null,
        inicio: null,
        error: null
      })
    }
    accionSocial(e) {
      let t = this.estado.social;
      return t?.aviso && this.poner({
        ...this.estado,
        social: {
          ...t,
          aviso: null
        }
      }), this.mandar(e)
    }
    mandarEquipos(e) {
      return this.mandar(e)
    }
    renovar(e) {
      return this.mandar({
        t: `renovar`,
        token: e
      })
    }
    elegirApodo(e) {
      return this.accionSocial({
        t: `elegirApodo`,
        apodo: e
      })
    }
    marcar(e) {
      return this.mandar({
        t: `marcar`,
        marca: e
      })
    }
    agregarAmigo(e) {
      return this.accionSocial({
        t: `agregarAmigo`,
        ...e
      })
    }
    responderAmistad(e, t) {
      return this.accionSocial({
        t: `responderAmistad`,
        codigo: e,
        aceptar: t
      })
    }
    quitarAmigo(e) {
      return this.accionSocial({
        t: `quitarAmigo`,
        codigo: e
      })
    }
    bloquear(e) {
      return this.accionSocial({
        t: `bloquear`,
        codigo: e
      })
    }
    desbloquear(e) {
      return this.accionSocial({
        t: `desbloquear`,
        codigo: e
      })
    }
    invitar(e) {
      return this.accionSocial({
        t: `invitar`,
        codigo: e
      })
    }
    borrarCuenta() {
      return this.accionSocial({
        t: `borrarCuenta`,
        confirmar: `BORRAR`
      })
    }
    descartarInvitacion(e) {
      let t = this.estado.social;
      t && this.poner({
        ...this.estado,
        social: Kn(t, e)
      })
    }
    cerrar() {
      this.soltarSocket(), this.llave = null, this.poner({
        ...Z
      })
    }
    soltarSocket() {
      let e = this.socket;
      if (this.socket = null, this.holaSinRespuesta = !1, e) {
        e.onopen = e.onmessage = e.onclose = e.onerror = null;
        try {
          e.close(1e3)
        } catch {}
      }
    }
  },
  br = {
    rombo: [`....X....`, `...XXX...`, `..XXXXX..`, `.XXXXXXX.`, `XXXXXXXXX`, `.XXXXXXX.`, `..XXXXX..`, `...XXX...`, `....X....`],
    destello: [`....X....`, `....X....`, `...XXX...`, `..XXXXX..`, `XXXXXXXXX`, `..XXXXX..`, `...XXX...`, `....X....`, `....X....`],
    moneda: [`..XXXXX..`, `.XX...XX.`, `XX..X..XX`, `X..XXX..X`, `X..XX...X`, `X...XX..X`, `XX.XXX.XX`, `.XX.X.XX.`, `..XXXXX..`],
    mision: [`XXXXXXXXX`, `X.......X`, `X...X...X`, `X..XXX..X`, `X...X...X`, `X...X...X`, `X.......X`, `X...X...X`, `XXXXXXXXX`],
    estrella: [`....X....`, `...XXX...`, `...XXX...`, `XXXXXXXXX`, `.XXXXXXX.`, `..XXXXX..`, `..XXXXX..`, `.XX...XX.`, `.X.....X.`],
    persona: [`...XXX...`, `..XXXXX..`, `..XXXXX..`, `...XXX...`, `.........`, `.XXXXXXX.`, `XXXXXXXXX`, `XXXXXXXXX`, `XXXXXXXXX`],
    red: [`XX.....XX`, `.XX...XX.`, `..XX.XX..`, `...XXX...`, `....X....`, `.........`, `....X....`, `...XXX...`, `....X....`],
    engranaje: [`.....XX.....`, `.XX..XX..XX.`, `.XXXXXXXXXX.`, `..XXXXXXXX..`, `..XXX..XXX..`, `XXXX....XXXX`, `XXXX....XXXX`, `..XXX..XXX..`, `..XXXXXXXX..`, `.XXXXXXXXXX.`, `.XX..XX..XX.`, `.....XX.....`],
    muneco: [`...XXX...`, `..XXXXX..`, `...XXX...`, `XXXXXXXXX`, `X..XXX..X`, `...XXX...`, `....X....`, `....X....`, `..XXXXX..`],
    matraz: [`..XXXXX..`, `...XXX...`, `...XXX...`, `...XXX...`, `..XXXXX..`, `.XXXXXXX.`, `XXXXXXXXX`, `XXXXXXXXX`, `.XXXXXXX.`],
    caramelo: [`.........`, `w.......w`, `ww.ddd.ww`, `wwdlbbdww`, `.wdlbbdw.`, `.wdbbbdw.`, `wwdbbbdww`, `ww.ddd.ww`, `w.......w`],
    medalla: [`XX.....XX`, `.XX...XX.`, `..XX.XX..`, `...XXX...`, `..XXXXX..`, `.XXX.XXX.`, `.XX...XX.`, `.XXX.XXX.`, `..XXXXX..`],
    boleto: [`.........`, `XXXXXXXXX`, `XX.XXXXXX`, `.XXXXXXX.`, `.X.XXXXX.`, `XXXXXXXXX`, `XX.XXXXXX`, `XXXXXXXXX`, `.........`],
    candado: [`..XXXXX..`, `.XX...XX.`, `.X.....X.`, `.X.....X.`, `XXXXXXXXX`, `XXXX.XXXX`, `XXX...XXX`, `XXXX.XXXX`, `XXXXXXXXX`],
    flecha: [`..X......`, `..XX.....`, `..XXX....`, `..XXXX...`, `..XXXXX..`, `..XXXX...`, `..XXX....`, `..XX.....`, `..X......`],
    tilde: [`.........`, `........X`, `.......XX`, `......XX.`, `X....XX..`, `XX..XX...`, `.XXXX....`, `..XX.....`, `.........`],
    shiny: [`....l....`, `...lbb...`, `...bbd...`, `llbbbbbdd`, `.bbbbbbd.`, `..bbbbd..`, `..bbbdd..`, `.bd...dd.`, `.d.....d.`]
  },
  xr = {
    caramelo: {
      w: `#d8e8ff`,
      d: `#2c4f9e`,
      b: `#6f9cf0`,
      l: `#ffffff`
    },
    shiny: {
      l: `#d6ecff`,
      b: `#3f8cff`,
      d: `#1c49b8`
    }
  };

function Sr(e, t = 3) {
  return W(br[e], xr[e] ?? {
    X: `currentColor`
  }, t, `icono`)
}
var Cr = `https://cafecito.app/ea192000`,
  wr = `https://ko-fi.com/ea192000`,
  Tr = e => e === `es` ? Cr : wr,
  Er = 864e5,
  $ = {
    victoriasMinimas: 3,
    diasEntreTarjetas: 2,
    primeraMedalla: 1,
    topeDeVictorias: 1e6
  },
  Dr = {
    victorias: 0,
    ultimaTarjeta: null,
    noMostrarMas: !1,
    invito: !1,
    campeonVisto: !1
  };

function Or(e) {
  let t = e.etapa ?? 0;
  return e.historia && e.campeon ? {
    tipo: `campeon`
  } : e.historia && e.nueva && t > $.primeraMedalla ? {
    tipo: `medalla`,
    etapa: t
  } : {
    tipo: `victoria`
  }
}

function kr() {
  return !1
}
var Ar = e => ({
    ...e,
    victorias: Math.min(e.victorias + 1, $.topeDeVictorias)
  }),
  jr = (e, t, n) => ({
    ...e,
    ultimaTarjeta: n,
    campeonVisto: e.campeonVisto || t.tipo === `campeon`
  }),
  Mr = (e, t) => ({
    ...e,
    [t]: !0
  }),
  Nr = e => e === `sinConexion` || e === `sinRespuesta` || e === `cuentasNoDisponibles`,
  Pr = e => typeof e == `number` && Number.isFinite(e) && e >= 0 ? e : null;

function Fr(e) {
  if (!e) return Dr;
  let t;
  try {
    t = JSON.parse(e)
  } catch {
    return Dr
  }
  if (!t || typeof t != `object`) return Dr;
  let n = t,
    r = Pr(n.victorias);
  return {
    victorias: r === null ? 0 : Math.min(Math.floor(r), $.topeDeVictorias),
    ultimaTarjeta: Pr(n.ultimaTarjeta),
    noMostrarMas: n.noMostrarMas === !0,
    invito: n.invito === !0,
    campeonVisto: n.campeonVisto === !0
  }
}
var Ir = e => JSON.stringify(e),
  Lr = () => Fr(l(u.cafecito)),
  Rr = e => ee(u.cafecito, Ir(e(Lr()))),
  zr = () => Rr(Ar);

function Br(e) {
  let t = Lr(),
    n = Date.now();
  return kr(t, e, n) ? (ee(u.cafecito, Ir(jr(t, e, n))), !0) : !1
}
var Vr = e => Rr(t => Mr(t, e)),
  Hr = [16.7, 20, 33.4, 50],
  Ur = [1, 5, 10, 20],
  Wr = 1e3,
  Gr = [`tarea`, `hoja`, `codigo`, `oculta`, `pausa`],
  Kr = 1e3,
  qr = `poketournament.telemetria`;

function Jr(e, t) {
  return e.globalPrivacyControl === !0 || e.doNotTrack === `1` || e.doNotTrack === `yes` || t?.doNotTrack === `1`
}

function Yr() {
  try {
    return window.localStorage
  } catch {
    return
  }
}

function Xr() {
  try {
    return Yr()?.getItem(qr) !== `0`
  } catch {
    return !0
  }
}

function Zr(e) {
  try {
    Yr()?.setItem(qr, e ? `1` : `0`)
  } catch {}
}

function Qr() {
  return Jr(navigator, window)
}

function $r() {
  return !1
}

function ei(e) {
  try {
    let t = new URL(e);
    return t.protocol === `wss:` ? t.protocol = `https:` : t.protocol === `ws:` && (t.protocol = `http:`), t.protocol !== `https:` && t.protocol !== `http:` ? null : (t.pathname = `/telemetria`, t.search = ``, t.hash = ``, t.toString())
  } catch {
    return null
  }
}
var ti = null,
  ni = (() => {
    let e = new Uint8Array(8);
    return crypto.getRandomValues(e), Array.from(e, e => e.toString(16).padStart(2, `0`)).join(``)
  })(),
  ri = 0;

function ii() {
  return ni
}

function ai() {
  return ri = Math.min(1e4, ri + 1), {
    sesion: ni,
    n: ri
  }
}

function oi(e, t = ti) {
  try {
    let n = JSON.stringify(e);
    if (!t || !$r()) return !1;
    let r = new Blob([n], {
      type: `text/plain;charset=UTF-8`
    });
    return r.size > 8192 ? !1 : (typeof navigator.sendBeacon == `function` && navigator.sendBeacon(t, r) || fetch(t, {
      method: `POST`,
      body: n,
      keepalive: !0,
      mode: `no-cors`,
      credentials: `omit`,
      headers: {
        "content-type": `text/plain;charset=UTF-8`
      }
    }).catch(() => void 0), !0)
  } catch {
    return !1
  }
}
var si = [`ataque`, `defensa`, `ataqueEspecial`, `defensaEspecial`, `velocidad`];

function ci(e) {
  return si.map(t => ({
    txt: T().etapas[t],
    n: e.stageOf(t)
  })).filter(e => e.n !== 0)
}
export {
  Zt as $, Yn as A, rt as At, jn as B, Pe as Bt, gr as C, yt as Ct, tr as D, at as Dt, cr as E, tt as Et, Vn as F, E as Ft, J as G, Me as Gt, On as H, T as Ht, Zn as I, He as It, gn as J, Cn as K, je as Kt, Qn as L, Ke as Lt, $n as M, D as Mt, Xn as N, O as Nt, ar as O, dt as Ot, Gn as P, Be as Pt, Ht as Q, X as R, qe as Rt, hr as S, bt as St, sr as T, P as Tt, An as U, Oe as Ut, Pn as V, Fe as Vt, xn as W, w as Wt, qt as X, fn as Y, Gt as Z, Or as _, H as _t, ai as a, un as at, yr as b, z as bt, Hr as c, Jt as ct, Wr as d, $t as dt, K as et, Kr as f, W as ft, Nr as g, en as gt, Br as h, rn as ht, oi as i, on as it, Jn as j, N as jt, or as k, it as kt, Ur as l, Lt as lt, zr as m, dn as mt, Qr as n, cn as nt, ii as o, B as ot, Vr as p, Kt as pt, _n as q, Ne as qt, Zr as r, Nt as rt, Xr as s, zt as st, ci as t, sn as tt, Gr as u, V as ut, Tr as v, G as vt, _r as w, I as wt, er as x, Ct as xt, Sr as y, Qt as yt, Nn as z, Ie as zt
};
