import estadioArena from "/js/arenas/default.js";
// Standard stage-change durations (stage rebalance). Every stat raise or drop should take one of
// these (alta / media / baja) instead of a loose number; any number can still be passed where truly needed.
// Declared first because the move rules below already read it while the module loads.
var DURACION_ETAPA = {
  alta: 10,
  media: 8,
  baja: 4
};
var e = {
    id: `shadow-ball`,
    rules: {
      familia: `proyectil`,
      aviso: `corto`,
      cooldown: 2.5,
      ppArena: 10,
      velocidad: 760,
      giro: 0,
      alcance: 300,
      // Official secondary effect (added in the stats rework)
      bajar: {
        stat: `defensaEspecial`,
        etapas: -1,
        prob: .2,
        // Chance drops of 20% or less last «media» (they were 4 s)
        segundos: DURACION_ETAPA.media
      }
    },
    roles: [`proyectil`]
  },
  t = {
    id: `outrage`,
    rules: {
      familia: `embestida`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 4,
      ppArena: 6,
      velocidad: 600,
      alcance: 180
    },
    roles: [`contacto`, `carga`]
  },
  n = {
    id: `fly`,
    rules: {
      familia: `vuelo`,
      aviso: `corto`,
      cooldown: 5,
      ppArena: 6,
      radio: 42
    },
    roles: [`contacto`, `carga`, `escape`]
  },
  r = {
    id: `dig`,
    rules: {
      familia: `excavar`,
      aviso: `corto`,
      cooldown: 5,
      ppArena: 6,
      radio: 34
    },
    roles: [`contacto`, `carga`, `escape`]
  },
  i = {
    id: `earthquake`,
    rules: {
      familia: `terremoto`,
      aviso: `largo`,
      cooldown: 6,
      ppArena: 5,
      radio: 110
    },
    roles: [`area`, `zona`]
  },
  a = {
    id: `iron-tail`,
    rules: {
      familia: `cola`,
      aviso: `corto`,
      cooldown: 2.5,
      ppArena: 8,
      // Official secondary effect (added in the stats rework)
      bajar: {
        stat: `defensa`,
        etapas: -1,
        prob: .3
      }
    },
    roles: [`contacto`, `peel`]
  },
  o = {
    id: `waterfall`,
    rules: {
      familia: `cascada`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 6,
      radio: 31,
      alcance: 240
    },
    roles: [`area`, `zona`]
  },
  s = {
    id: `flamethrower`,
    rules: {
      familia: `chorro`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 8,
      velocidad: 820,
      alcance: 190,
      radio: 24,
      duracion: .75,
      quemar: .1,
      apuntaEnVivo: !0
    },
    roles: [`rayo`]
  },
  c = {
    id: `flare-blitz`,
    rules: {
      familia: `carga`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 4,
      ppArena: 6,
      velocidad: 640,
      alcance: 170,
      quemar: .1,
      retroceso: 1 / 3
    },
    roles: [`contacto`, `carga`]
  },
  l = {
    id: `ice-beam`,
    rules: {
      familia: `rayo`,
      aviso: `largo`,
      cooldown: 4,
      ppArena: 6,
      velocidad: 2400,
      alcance: 250,
      radio: 8,
      congelar: .1
    },
    roles: [`rayo`]
  },
  u = {
    id: `ice-punch`,
    rules: {
      familia: `puño`,
      aviso: `corto`,
      cooldown: 2,
      ppArena: 10,
      alcance: 58,
      radio: 16,
      congelar: .1
    },
    roles: [`contacto`]
  },
  d = {
    id: `fire-punch`,
    rules: {
      familia: `puño`,
      aviso: `corto`,
      cooldown: 2,
      ppArena: 10,
      alcance: 58,
      radio: 16,
      quemar: .1
    },
    roles: [`contacto`]
  },
  f = {
    id: `thunder-punch`,
    rules: {
      familia: `puño`,
      aviso: `corto`,
      cooldown: 2,
      ppArena: 10,
      alcance: 58,
      radio: 16,
      paralizar: .1
    },
    roles: [`contacto`]
  },
  p = {
    id: `fire-blast`,
    rules: {
      familia: `llamarada`,
      aviso: `corto`,
      cooldown: 4.5,
      ppArena: 5,
      velocidad: 560,
      alcance: 240,
      radio: 12,
      quemar: .1
    },
    roles: [`proyectil`, `zona`]
  },
  m = {
    id: `thunderbolt`,
    rules: {
      familia: `relampago`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 8,
      alcance: 230,
      radio: 37,
      paralizar: .1
    },
    roles: [`area`]
  },
  ee = {
    id: `thunder`,
    rules: {
      familia: `trueno`,
      avisoSegundos: .86,
      cooldown: 4.5,
      ppArena: 5,
      alcance: 240,
      radio: 85,
      paralizar: .3
    },
    roles: [`area`, `control`]
  },
  te = {
    id: `flash-cannon`,
    rules: {
      familia: `haz`,
      aviso: `corto`,
      // Cooldown back to 3.5: the 3.08 cut only served the 4 s drop, now 8 s
      cooldown: 3.5,
      ppArena: 6,
      velocidad: 2800,
      alcance: 260,
      radio: 10,
      bajar: {
        stat: `defensaEspecial`,
        etapas: -1,
        prob: .1,
        // Chance drops of 20% or less last «media» (they were 4 s)
        segundos: DURACION_ETAPA.media
      }
    },
    roles: [`rayo`]
  },
  ne = {
    id: `scald`,
    rules: {
      familia: `vapor`,
      aviso: `corto`,
      cooldown: 3.5,
      ppArena: 6,
      velocidad: 1900,
      alcance: 230,
      radio: 9,
      quemar: .3
    },
    roles: [`rayo`]
  },
  re = {
    id: `rock-slide`,
    rules: {
      familia: `avalancha`,
      aviso: `instantaneo`,
      cooldown: 3.5,
      ppArena: 8,
      alcance: 210,
      radio: 60,
      amedrentar: .3
    },
    roles: [`area`, `control`]
  },
  ie = {
    id: `drill-peck`,
    rules: {
      familia: `taladro`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 2.2,
      ppArena: 10,
      velocidad: 560,
      alcance: 120,
      radio: 14
    },
    roles: [`contacto`, `carga`]
  },
  ae = {
    id: `surf`,
    rules: {
      familia: `ola`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 6,
      velocidad: 280,
      alcance: 190,
      radio: 32
    },
    roles: [`area`, `carga`]
  },
  oe = {
    id: `psychic`,
    rules: {
      familia: `telequinesis`,
      aviso: `largo`,
      cooldown: 4,
      ppArena: 6,
      alcance: 220,
      radio: 30,
      bajar: {
        stat: `defensaEspecial`,
        etapas: -1,
        prob: .1
      }
    },
    roles: [`area`, `control`, `agarre`]
  },
  se = {
    id: `mega-drain`,
    rules: {
      familia: `drenaje`,
      avisoSegundos: .3,
      cooldown: 2.5,
      ppArena: 10,
      alcance: 180,
      radio: 22,
      drenar: .5
    },
    roles: [`proyectil`, `sosten`]
  },
  ce = {
    id: `sludge-bomb`,
    rules: {
      familia: `bomba`,
      aviso: `corto`,
      cooldown: 3.5,
      ppArena: 6,
      alcance: 220,
      radio: 44,
      envenenar: .3
    },
    roles: [`proyectil`, `zona`]
  },
  le = {
    id: `poison-jab`,
    rules: {
      familia: `puya`,
      aviso: `corto`,
      cooldown: 2.8,
      ppArena: 8,
      alcance: 58,
      radio: 16,
      envenenar: .3
    },
    roles: [`contacto`]
  },
  ue = {
    id: `sucker-punch`,
    rules: {
      familia: `golpe-bajo`,
      avisoSegundos: .07,
      familiaCd: `puño`,
      cooldown: 2.5,
      ppArena: 8,
      alcance: 28,
      radio: 18
    },
    roles: [`contacto`]
  },
  de = {
    id: `dragon-tail`,
    rules: {
      familia: `barrido`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 6,
      alcance: 62
    },
    roles: [`area`, `control`, `peel`, `agarre`]
  },
  fe = {
    id: `crunch`,
    rules: {
      familia: `mordida`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 8,
      alcance: 28,
      radio: 24,
      bajar: {
        stat: `defensa`,
        etapas: -1,
        prob: .2,
        // Chance drops of 20% or less last «media» (they were 4 s)
        segundos: DURACION_ETAPA.media
      }
    },
    roles: [`contacto`]
  },
  pe = {
    id: `u-turn`,
    rules: {
      familia: `ida-vuelta`,
      aviso: `instantaneo`,
      cooldown: 3.2,
      ppArena: 8,
      velocidad: 620,
      alcance: 110,
      radio: 16
    },
    roles: [`contacto`, `carga`, `escape`]
  },
  me = {
    id: `dazzling-gleam`,
    rules: {
      familia: `brillo`,
      aviso: `corto`,
      cooldown: 3.5,
      ppArena: 8,
      radio: 170
    },
    roles: [`area`]
  },
  he = {
    id: `x-scissor`,
    rules: {
      familia: `tijera`,
      aviso: `corto`,
      cooldown: 2.4,
      ppArena: 10,
      alcance: 44,
      radio: 26
    },
    roles: [`contacto`]
  },
  ge = {
    id: `air-slash`,
    rules: {
      familia: `tajo`,
      aviso: `corto`,
      cooldown: 2.8,
      ppArena: 8,
      velocidad: 600,
      alcance: 220,
      radio: 16,
      amedrentar: .3
    },
    roles: [`proyectil`, `control`]
  },
  _e = {
    id: `teleport`,
    rules: {
      familia: `teletransporte`,
      aviso: `corto`,
      cooldown: 10,
      ppArena: 4,
      alcance: 320,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`escape`]
  },
  ve = {
    id: `brick-break`,
    rules: {
      familia: `karate`,
      aviso: `corto`,
      cooldown: 2.4,
      ppArena: 10,
      alcance: 42,
      radio: 25
    },
    roles: [`contacto`]
  },
  ye = {
    id: `hyper-beam`,
    rules: {
      familia: `hiperrayo`,
      avisoSegundos: .87,
      cooldown: 7,
      ppArena: 4,
      velocidad: 2600,
      alcance: 280,
      radio: 16
    },
    roles: [`rayo`, `control`]
  },
  be = {
    id: `superpower`,
    rules: {
      familia: `fuerza-bruta`,
      aviso: `largo`,
      cooldown: 5,
      ppArena: 5,
      alcance: 34,
      radio: 24
    },
    roles: [`contacto`, `control`, `peel`, `agarre`]
  },
  h = {
    width: 960,
    height: 540,
    pixel: 2,
    horizonY: 184,
    floorBottomY: 516
  },
  g = {
    halfWidth: 380,
    depth: 480
  },
  _ = {
    nearScale: 2,
    farScale: 1
  },
  xe = {
    cameraLerp: .08
  },
  Se = {
    modo: `propio`,
    margenPropio: 120
  },
  v = {
    energyRegen: .4,
    dash: {
      duration: .15,
      distance: 60,
      cooldown: 10,
      invulnerable: .12
    },
    hielo: {
      aceleracion: 380,
      frenado: 300,
      esquiva: 1.25
    },
    lava: {
      fraccionPorSegundo: 1 / 24,
      tic: .25,
      minimo: 2
    },
    charco: {
      factor: .6
    },
    agua: {
      velocidad: 1,
      nadador: 1.1,
      esquiva: .7
    },
    cerco: {
      fraccion: 1 / 20,
      gracia: .5,
      empuje: 40,
      contacto: 2
    },
    baldosa: {
      aviso: .25,
      gracia: 1
    },
    cinta: {
      velocidad: 220
    },
    viento: {
      velocidad: 60,
      rafaga: 2,
      rampa: .2,
      aviso: 1,
      ventana: 10,
      desfaseMin: 1,
      desfaseMax: 3
    },
    niebla: {
      nitido: 200,
      silueta: 280,
      revela: 1
    },
    knockback: 40,
    hitStun: .22,
    respawnDelay: 2.5,
    restPpEvery: 1.2,
    aimAssistRadius: 0,
    bodyRadius: 14,
    apuntaDuranteCarga: !0,
    auraDeCarga: !0,
    limitesDeUso: !0,
    // PP: always off (moves never run out and the "no PP" notice never shows). The code to use them is still there
    // and could be turned on here if ever needed; it is off because nobody knows yet how fights would go with them
    // (e.g. both sides out of PP and unable to hit).
    pp: !1
  },
  Ce = {
    up: [`KeyW`, `ArrowUp`],
    down: [`KeyS`, `ArrowDown`],
    left: [`KeyA`, `ArrowLeft`],
    right: [`KeyD`, `ArrowRight`],
    switchPokemon: `Tab`,
    dash: [`ShiftLeft`, `ShiftRight`],
    jump: `Space`,
    slots: [`Digit1`, `Digit2`, `Digit3`, `Digit4`],
    // Tab + these: throw out the 5th / 6th team member (Tab + 1-4 uses the move keys)
    throwSlots: [`Digit5`, `Digit6`],
    equipoAnterior: `KeyQ`,
    equipoSiguiente: `KeyE`,
    sleep: `KeyZ`,
    bot: `KeyB`,
    zoomIn: [`Period`, `NumpadAdd`],
    zoomOut: [`Comma`, `NumpadSubtract`]
  },
  Te = [`dragonite`, `mewtwo`, `charizard`, `blastoise`, `venusaur`, `gengar`],
  Ee = [`dragonite`, `mewtwo`],
  De = {
    dragonite: `Special0`,
    moltres: `Hover`,
    pikachu: `Hop`
  },
  Oe = [{
    x: -110,
    z: 120,
    direction: 2
  }, {
    x: 110,
    z: 120,
    direction: 6
  }],
  ke = `/sprites/`,
  Ae = new Set(`charizard.butterfree.abra.pidgeot-mega.fearow.zubat.aerodactyl.articuno.zapdos.moltres.articuno-galar.moltres-galar.raichu-alola.dragonite.dragonair.seadra.kingdra.horsea.gyarados.beedrill.venomoth.gastly.haunter.gengar-mega.gengar-gmax.alakazam-mega.clefable-mega.pinsir-mega.koffing.weezing.weezing-galar.magnemite.magneton.magnezone.geodude.geodude-alola.porygon.porygon2.porygon-z.mew.mewtwo.hoothoot.noctowl.ledyba.ledian.crobat.togetic.xatu.hoppip.skiploom.jumpluff.yanma.murkrow.gligar.skarmory.lugia.ho-oh.misdreavus.unown.celebi.missingno-ghost.missingno-flying`.split(`.`)),
  je = {
    fearow: `Hover`,
    dragonite: `Special0`,
    pidgey: `Shoot`,
    pidgeotto: `Shoot`,
    pidgeot: `Shoot`,
    mewtwo: `Charge`
  };

function Me(e) {
  return Ae.has(e)
}
// Dynamax step trembling (src/server/logic/dynamax.js) skips the same floaters/flyers
globalThis.__PR_NO_PISA = Me;
// The default arena (ESTADIO): its fight data live in its file, like every arena's
var Ne = estadioArena.mapa,
  Pe = 6,
  Fe = .01,
  Ie = .5;

function Le(e) {
  return e.mapa ?? Ne
}

function y(e, t) {
  return {
    x: Math.min(e.halfWidth, Math.max(-e.halfWidth, t.x)),
    z: Math.min(e.depth, Math.max(0, t.z))
  }
}

function Re(e, t) {
  if (e.forma === `afuera`) {
    let n = Ve(e, t);
    return n ? {
      x: 2 * t.x - n.x,
      z: 2 * t.z - n.z
    } : t
  }
  return e.forma === `rect` ? {
    x: Math.min(e.xMax, Math.max(e.xMin, t.x)),
    z: Math.min(e.zMax, Math.max(e.zMin, t.z))
  } : e.forma === `circulo` ? {
    x: e.x,
    z: e.z
  } : {
    x: e.x1 + (e.x2 - e.x1) * ze(e, t),
    z: e.z1 + (e.z2 - e.z1) * ze(e, t)
  }
}

function ze(e, t) {
  let n = e.x2 - e.x1,
    r = e.z2 - e.z1,
    i = n * n + r * r;
  return i === 0 ? 0 : Math.min(1, Math.max(0, ((t.x - e.x1) * n + (t.z - e.z1) * r) / i))
}

function Be(e) {
  return e.forma === `rect` || e.forma === `afuera` ? 0 : e.radio
}

function Ve(e, t) {
  let n = null,
    r = -1 / 0;
  for (let i of e.circulos) {
    let e = t.x - i.x,
      a = t.z - i.z,
      o = i.radio - Math.sqrt(e * e + a * a);
    o > r && (r = o, n = i)
  }
  return n
}

function He(e, t) {
  let n = t.x - e.x,
    r = t.z - e.z,
    i = n * n + r * r,
    a = Math.sqrt(i);
  if (!(a > Math.abs(e.radio - t.radio)) || !(a < e.radio + t.radio)) return [];
  let o = (e.radio * e.radio - t.radio * t.radio + i) / (2 * a),
    s = Math.sqrt(Math.max(0, e.radio * e.radio - o * o)),
    c = n / a,
    l = r / a,
    u = e.x + c * o,
    d = e.z + l * o;
  return [{
    x: u - l * s,
    z: d + c * s
  }, {
    x: u + l * s,
    z: d - c * s
  }]
}

function Ue(e, t) {
  let n = t.x - e.x,
    r = t.z - e.z;
  return n * n + r * r < e.radio * e.radio
}

function We(e, t, n) {
  let r = {
      x: t.x,
      z: t.z,
      radio: n
    },
    i = !1;
  for (let t of e.circulos)
    for (let n of He(r, t))
      if (i = !0, !e.circulos.some(e => e !== t && Ue(e, n))) return !1;
  return i ? e.circulos.every((t, n) => e.circulos.every((i, a) => a <= n || He(t, i).every(n => !Ue(r, n) || e.circulos.some(e => e !== t && e !== i && Ue(e, n))))) : !1
}

function b(e, t, n) {
  if (e.forma === `afuera`) {
    for (let r of e.circulos) {
      let e = t.x - r.x,
        i = t.z - r.z,
        a = r.radio - n;
      if (a > 0 && e * e + i * i <= a * a) return !1
    }
    return !We(e, t, n)
  }
  let r = Re(e, t),
    i = t.x - r.x,
    a = t.z - r.z,
    o = i * i + a * a,
    s = Be(e) + n;
  return o === 0 || o < s * s
}

function x(e, t) {
  return e.tipo === `muro` || e.tipo === `cerco` || e.tipo === `cantero` || e.tipo === `hoyo` && !t
}

function Ge(e, t, n) {
  for (let r of e)
    if (b(r.forma, t, n)) return r;
  return null
}

function Ke(e, t, n) {
  if (e.forma === `afuera`) {
    let r = Ve(e, t);
    if (!r) return t;
    let i = t.x - r.x,
      a = t.z - r.z,
      o = Math.sqrt(i * i + a * a),
      s = Math.max(0, r.radio - n - Fe);
    return o > s && o > 0 ? {
      x: r.x + i / o * s,
      z: r.z + a / o * s
    } : t
  }
  let r = Be(e) + n + Fe,
    i = Re(e, t),
    a = t.x - i.x,
    o = t.z - i.z,
    s = Math.sqrt(a * a + o * o);
  if (s > 0) return {
    x: i.x + a / s * r,
    z: i.z + o / s * r
  };
  if (e.forma === `rect`) {
    let n = [t.x - e.xMin, e.xMax - t.x, t.z - e.zMin, e.zMax - t.z],
      i = n.indexOf(Math.min(...n));
    return i === 0 ? {
      x: e.xMin - r,
      z: t.z
    } : i === 1 ? {
      x: e.xMax + r,
      z: t.z
    } : i === 2 ? {
      x: t.x,
      z: e.zMin - r
    } : {
      x: t.x,
      z: e.zMax + r
    }
  }
  if (e.forma === `capsula`) {
    let n = e.x2 - e.x1,
      i = e.z2 - e.z1,
      a = Math.sqrt(n * n + i * i);
    if (a > 0) return {
      x: t.x - i / a * r,
      z: t.z + n / a * r
    }
  }
  return {
    x: i.x + r,
    z: i.z
  }
}

function qe(e, t, n, r) {
  return e.forma === `afuera` ? Ye(e, t, n, r) : e.forma === `rect` ? Xe(e.xMin - r, e.xMax + r, e.zMin - r, e.zMax + r, t, n.x - t.x, n.z - t.z) : e.forma === `circulo` ? S(e.x, e.z, e.radio + r, t, n) : Ze(e, t, n, e.radio + r)
}
var Je = .5;

function Ye(e, t, n, r) {
  let i = e => ({
    x: t.x + (n.x - t.x) * e,
    z: t.z + (n.z - t.z) * e
  });
  if (b(e, t, r)) return 0;
  let a = Math.max(1, Math.ceil(Math.sqrt((n.x - t.x) ** 2 + (n.z - t.z) ** 2) * Je));
  for (let t = 1; t <= a; t++) {
    if (!b(e, i(t / a), r)) continue;
    let n = (t - 1) / a,
      o = t / a;
    for (let t = 0; t < 8; t++) {
      let t = (n + o) / 2;
      b(e, i(t), r) ? o = t : n = t
    }
    return o
  }
  return null
}

function S(e, t, n, r, i) {
  let a = i.x - r.x,
    o = i.z - r.z,
    s = r.x - e,
    c = r.z - t,
    l = s * s + c * c - n * n;
  if (l <= 0) return 0;
  let u = a * a + o * o;
  if (u === 0) return null;
  let d = 2 * (s * a + c * o),
    f = d * d - 4 * u * l;
  if (f < 0) return null;
  let p = (-d - Math.sqrt(f)) / (2 * u);
  return p >= 0 && p <= 1 ? p : null
}

function Xe(e, t, n, r, i, a, o) {
  let s = 0,
    c = 1;
  for (let [l, u, d, f] of [
      [i.x, a, e, t],
      [i.z, o, n, r]
    ]) {
    if (u === 0) {
      if (l < d || l > f) return null;
      continue
    }
    let e = (d - l) / u,
      t = (f - l) / u;
    if (s = Math.max(s, Math.min(e, t)), c = Math.min(c, Math.max(e, t)), s > c) return null
  }
  return s
}

function Ze(e, t, n, r) {
  let i = e.x2 - e.x1,
    a = e.z2 - e.z1,
    o = Math.sqrt(i * i + a * a),
    s = [S(e.x1, e.z1, r, t, n), S(e.x2, e.z2, r, t, n)],
    c = null;
  if (o > 0) {
    let s = i / o,
      l = a / o,
      u = t => ({
        x: (t.x - e.x1) * s + (t.z - e.z1) * l,
        z: (t.z - e.z1) * s - (t.x - e.x1) * l
      }),
      d = u(t),
      f = u(n);
    c = Xe(0, o, -r, r, d, f.x - d.x, f.z - d.z)
  }
  let l = null;
  for (let e of [c, ...s]) e !== null && (l === null || e < l) && (l = e);
  return l
}

function Qe(e, t, n, r) {
  return e.obstaculos.filter(e => x(e, r) && !b(e.forma, t, n))
}

function $e(e, t, n, r, i = {}) {
  let a = y(e, n),
    o = e.obstaculos.length === 0 ? [] : Qe(e, t, r, i.sobreHoyos ?? !1);
  // Ghosts (weather.js atraviesaMuros): only the holes stop them
  i.atraviesa && (o = o.filter(e => e.tipo === `hoyo`));
  // Who does not touch the floor (flies, levitates) passes over the flower beds
  i.vuela && (o = o.filter(e => e.tipo !== `cantero`));
  if (o.length === 0) return a;
  let s = a.x - t.x,
    c = a.z - t.z,
    l = Math.max(1, Math.ceil(Math.sqrt(s * s + c * c) / Pe)),
    u = s / l,
    d = c / l,
    f = y(e, t),
    p = !0;
  for (let t = 0; t < l; t++) {
    let n = p && t === l - 1 ? a : y(e, {
        x: f.x + u,
        z: f.z + d
      }),
      i = Ge(o, n, r);
    if (!i) {
      f = n;
      continue
    }
    let s = et(e, o, f, u, d, r);
    f = y(e, {
      x: f.x + u * s,
      z: f.z + d * s
    });
    let c = tt(e, i, f, u * (1 - s), d * (1 - s));
    if (!c || Ge(o, c, r)) break;
    f = c, p = !1
  }
  return f
}

function et(e, t, n, r, i, a) {
  let o = 0,
    s = 1;
  for (let c = 0; c < 5; c++) {
    let c = (o + s) / 2;
    Ge(t, y(e, {
      x: n.x + r * c,
      z: n.z + i * c
    }), a) ? s = c : o = c
  }
  return o
}

function tt(e, t, n, r, i) {
  let a = Re(t.forma, n),
    o = n.x - a.x,
    s = n.z - a.z,
    c = Math.sqrt(o * o + s * s);
  if (!(c > 0)) return null;
  let l = o / c,
    u = s / c,
    d = r * l + i * u;
  if (d >= 0) return null;
  let f = r - d * l,
    p = i - d * u;
  return f * f + p * p < 1e-12 ? null : y(e, {
    x: n.x + f,
    z: n.z + p
  })
}

function nt(e, t, n, r = 0) {
  return it(e, t, n, r)?.o ?? null
}

function rt(e, t, n) {
  let r = (e.obstaculos?.length ?? 0) === 0 ? null : it(e, t, n, 0);
  return r ? {
    pos: {
      x: t.x + (n.x - t.x) * r.t,
      z: t.z + (n.z - t.z) * r.t
    },
    choco: !0
  } : {
    pos: n,
    choco: !1
  }
}

function it(e, t, n, r) {
  let i = null;
  for (let a of e.obstaculos ?? []) {
    if (a.tipo !== `muro`) continue;
    let e = qe(a.forma, t, n, r);
    e !== null && (i === null || e < i.t) && (i = {
      o: a,
      t: e
    })
  }
  return i
}

function at(e, t, n, r, i) {
  let a = e.obstaculos ?? [];
  if (a.length === 0 || !(r > 0)) return r;
  let o = {
      x: t.x + n.x * r,
      z: t.z + n.z * r
    },
    s = 1;
  for (let e of a) {
    if (!x(e, !1) || b(e.forma, t, i)) continue;
    let n = qe(e.forma, t, o, i);
    n !== null && n < s && (s = n)
  }
  return s < 1 ? Math.max(0, r * s - Ie) : r
}

function ot(e, t, n) {
  // A "suelo" over the lava puts out the lava under it, unless that lava says encima (the volcano's vent on an island)
  return e.obstaculos.some(r => r.tipo === `lava` && (r.efecto ?? `lava`) === n && b(r.forma, t, 0) && (r.encima === !0 || !e.obstaculos.some(e => e.tipo === `suelo` && b(e.forma, t, 0))))
}

function st(e, t) {
  return ot(e, t, `lava`)
}

function ct(e, t) {
  return ot(e, t, `veneno`)
}

function lt(e, t) {
  let n = 1;
  for (let r of e.obstaculos) r.tipo === `charco` && b(r.forma, t, 0) && (n = Math.min(n, r.factor ?? v.charco.factor));
  return n
}

function ut(e, t) {
  return e.superficie === `agua` ? t.tipos.includes(`water`) ? `nadador` : (globalThis.__PR_CLIMA?.flota ? globalThis.__PR_CLIMA.flota(t) : Me(t.key)) ? `vuela` : `flotador` : `tierra`
}

function dt(e, t) {
  return ut(e, t) === `flotador`
}

function ft(e, t) {
  let n = ut(e, t);
  return n === `flotador` ? v.agua.velocidad : n === `nadador` ? v.agua.nadador : 1
}

function pt(e, t, n) {
  for (let r of e.obstaculos)
    if (r.tipo === `cerco` && b(r.forma, t, n + v.cerco.contacto)) return r;
  return null
}

function mt(e, t, n) {
  return pt(e, t, n) !== null
}

function ht(e, t) {
  for (let n of e.obstaculos)
    if (n.tipo === `baldosa` && b(n.forma, t, 0)) return n;
  return null
}

function gt(e, t, n = 0) {
  for (let r of e.obstaculos)
    if (r.tipo === `cinta` && b(r.forma, t, n)) return r;
  return null
}

function _t(e, t) {
  return e.obstaculos.some(e => e.tipo === `sombra` && b(e.forma, t, 0))
}

function vt(e, t) {
  return e.obstaculos.find(e => e !== t && e.tipo === `baldosa` && e.par === t.par) ?? null
}

function yt(e) {
  return e.forma === `afuera` ? {
    x: 0,
    z: 0
  } : e.forma === `rect` ? {
    x: (e.xMin + e.xMax) / 2,
    z: (e.zMin + e.zMax) / 2
  } : e.forma === `circulo` ? {
    x: e.x,
    z: e.z
  } : {
    x: (e.x1 + e.x2) / 2,
    z: (e.z1 + e.z2) / 2
  }
}

function bt(e, t, n) {
  if (!(t.x >= -e.halfWidth && t.x <= e.halfWidth && t.z >= 0 && t.z <= e.depth)) return !1;
  for (let r of e.obstaculos)
    if (x(r, !1) && b(r.forma, t, n)) return !1;
  return !0
}

function xt(e, t) {
  // Ice arena: its holes (cracks) do not stop fliers and levitators; the pits of the void arenas also let them hover
  return (e.abismo === !0 || e.volantesSobreHoyos === !0) && Me(t)
}

function St(e, t) {
  return e.abismo === !0 && e.obstaculos.some(e => e.tipo === `hoyo` && b(e.forma, t, 0))
}

function Ct(e, t, n, r) {
  return e.obstaculos.some(e => e.tipo === `hoyo` && qe(e.forma, t, n, r) !== null)
}

function wt(e, t, n) {
  for (let r of e.obstaculos)
    if (x(r, !1) && b(r.forma, t, n)) return r;
  return null
}
var Tt = [{
    x: 1,
    z: 0
  }, {
    x: 0,
    z: 1
  }, {
    x: -1,
    z: 0
  }, {
    x: 0,
    z: -1
  }, {
    x: Math.SQRT1_2,
    z: Math.SQRT1_2
  }, {
    x: -Math.SQRT1_2,
    z: Math.SQRT1_2
  }, {
    x: -Math.SQRT1_2,
    z: -Math.SQRT1_2
  }, {
    x: Math.SQRT1_2,
    z: -Math.SQRT1_2
  }],
  Et = 8,
  Dt = 60;

function Ot(e, t, n) {
  let r = y(e, t);
  for (let t = 0; t < 6; t++) {
    let t = e.obstaculos.find(e => x(e, !1) && b(e.forma, r, n));
    if (!t) return r;
    r = y(e, Ke(t.forma, r, n))
  }
  if (bt(e, r, n)) return r;
  let i = y(e, t);
  for (let t = 1; t <= Dt; t++)
    for (let r of Tt) {
      let a = y(e, {
        x: i.x + r.x * t * Et,
        z: i.z + r.z * t * Et
      });
      if (bt(e, a, n)) return a
    }
  return r
}
var kt = {
  cuerpo: {
    x: 30,
    z: 20
  },
  tramo: {
    x: 20,
    z: 10
  }
};

function At(e, t, n) {
  return Math.abs(t.x) > e.halfWidth + n.x || t.z < -n.z || t.z > e.depth + n.z
}
var C = _.farScale * g.depth / (_.nearScale - _.farScale);

function jt(e) {
  return Math.min(1, Math.max(0, e / g.depth))
}

function w(e) {
  let t = jt(e) * g.depth;
  return _.nearScale * C / (C + t)
}

function Mt(e) {
  let t = (w(e) - _.farScale) / (_.nearScale - _.farScale);
  return h.horizonY + (h.floorBottomY - h.horizonY) * t
}

function Nt(e, t, n) {
  let r = w(t);
  return {
    sx: h.width / 2 + (e - n) * r,
    sy: Mt(t),
    scale: r
  }
}

function Pt(e) {
  let t = Math.min(1, Math.max(0, (e - h.horizonY) / (h.floorBottomY - h.horizonY)));
  return _.farScale + (_.nearScale - _.farScale) * t
}

function Ft(e, t, n) {
  let r = Pt(t),
    i = Math.min(g.depth, Math.max(0, _.nearScale * C / r - C));
  return {
    x: n + (e - h.width / 2) / r,
    z: i
  }
}
var T = new DataView(new ArrayBuffer(8));

function E(e) {
  return T.setFloat64(0, e), T.getInt32(0)
}

function It(e) {
  return T.setFloat64(0, e), T.setInt32(4, 0), T.getFloat64(0)
}

function D(e) {
  return T.setInt32(0, e + 1023 << 20), T.setInt32(4, 0), T.getFloat64(0)
}
var Lt = -.16666666666666632,
  Rt = .00833333333332249,
  zt = -.0001984126982985795,
  Bt = 27557313707070068e-22,
  Vt = -2.5050760253406863e-8,
  Ht = 158969099521155e-24;

function O(e, t) {
  let n = e * e,
    r = n * n,
    i = Rt + n * (zt + n * Bt) + n * r * (Vt + n * Ht),
    a = n * e;
  return t === 0 ? e + a * (Lt + n * i) : e - (n * (.5 * t - a * i) - t - a * Lt)
}
var Ut = .0416666666666666,
  Wt = -.001388888888887411,
  Gt = 2480158728947673e-20,
  Kt = -2.7557314351390663e-7,
  qt = 2.087572321298175e-9,
  Jt = -11359647557788195e-27;

function k(e, t) {
  let n = e * e,
    r = n * n,
    i = n * (Ut + n * (Wt + n * Gt)) + r * r * (Kt + n * (qt + n * Jt)),
    a = .5 * n;
  return r = 1 - a, r + (1 - r - a + (n * i - e * t))
}
var Yt = .6366197723675814,
  Xt = 1.5707963267341256,
  Zt = 6077100506506192e-26,
  Qt = 6077100506303966e-26,
  $t = 20222662487959506e-37,
  en = 20222662487111665e-37,
  tn = 84784276603689e-45;

function nn(e) {
  let t = Math.round(e * Yt),
    n = e - t * Xt,
    r = t * Zt,
    i = n - r,
    a = E(e) >> 20 & 2047;
  if (a - (E(i) >> 20 & 2047) > 16) {
    let e = n;
    r = t * Qt, n = e - r, r = t * $t - (e - n - r), i = n - r, a - (E(i) >> 20 & 2047) > 49 && (e = n, r = t * en, n = e - r, r = t * tn - (e - n - r), i = n - r)
  }
  return [t, i, n - i - r]
}
var rn = .7853981633974483;

function an(e) {
  if (!Number.isFinite(e)) return NaN;
  if (Math.abs(e) <= rn) return Math.abs(e) < 7.450580596923828e-9 ? e : O(e, 0);
  let [t, n, r] = nn(e);
  switch ((t % 4 + 4) % 4) {
    case 0:
      return O(n, r);
    case 1:
      return k(n, r);
    case 2:
      return -O(n, r);
    default:
      return -k(n, r)
  }
}

function on(e) {
  if (!Number.isFinite(e)) return NaN;
  if (Math.abs(e) <= rn) return Math.abs(e) < 7.450580596923828e-9 ? 1 : k(e, 0);
  let [t, n, r] = nn(e);
  switch ((t % 4 + 4) % 4) {
    case 0:
      return k(n, r);
    case 1:
      return -O(n, r);
    case 2:
      return -k(n, r);
    default:
      return O(n, r)
  }
}
var A = [.4636476090008061, .7853981633974483, .982793723247329, 1.5707963267948966],
  sn = [22698777452961687e-33, 3061616997868383e-32, 13903311031230998e-33, 6123233995736766e-32],
  j = [.3333333333333293, -.19999999999876483, .14285714272503466, -.11111110405462356, .09090887133436507, -.0769187620504483, .06661073137387531, -.058335701337905735, .049768779946159324, -.036531572744216916, .016285820115365782];

function cn(e) {
  if (Number.isNaN(e)) return NaN;
  let t = Math.abs(e);
  if (t >= 0x40000000000000000) return e > 0 ? A[3] + sn[3] : -A[3] - sn[3];
  let n, r;
  if (t < .4375) {
    if (t < 7.450580596923828e-9) return e;
    n = -1, r = e
  } else t < 1.1875 ? t < .6875 ? (n = 0, r = (2 * t - 1) / (2 + t)) : (n = 1, r = (t - 1) / (t + 1)) : t < 2.4375 ? (n = 2, r = (t - 1.5) / (1 + 1.5 * t)) : (n = 3, r = -1 / t);
  let i = r * r,
    a = i * i,
    o = i * (j[0] + a * (j[2] + a * (j[4] + a * (j[6] + a * (j[8] + a * j[10]))))),
    s = a * (j[1] + a * (j[3] + a * (j[5] + a * (j[7] + a * j[9]))));
  if (n < 0) return r - r * (o + s);
  let c = (A[n] ?? 0) - (r * (o + s) - (sn[n] ?? 0) - r);
  return e < 0 ? -c : c
}
var M = 3.141592653589793,
  ln = 12246467991473532e-32,
  un = 1.5707963267948966;

function dn(e, t) {
  if (Number.isNaN(t) || Number.isNaN(e)) return NaN;
  if (t === 1) return cn(e);
  let n = e < 0 || Object.is(e, -0),
    r = t < 0 || Object.is(t, -0);
  if (e === 0) return r ? n ? -3.141592653589793 : M : e;
  if (t === 0) return n ? -1.5707963267948966 : un;
  if (!Number.isFinite(t)) {
    if (!Number.isFinite(e)) {
      let e = r ? 3 * M / 4 : M / 4;
      return n ? -e : e
    }
    return r ? n ? -3.141592653589793 : M : n ? -0 : 0
  }
  if (!Number.isFinite(e)) return n ? -1.5707963267948966 : un;
  let i = (E(e) >> 20 & 2047) - (E(t) >> 20 & 2047),
    a;
  return a = i > 60 ? 1.5707963267948966 : r && i < -60 ? 0 : cn(Math.abs(e / t)), r ? n ? a - ln - M : M - (a - ln) : n ? -a : a
}
var fn = 1.5707963267948966,
  pn = 6123233995736766e-32,
  mn = .16666666666666666,
  hn = -.3255658186224009,
  gn = .20121253213486293,
  _n = -.04005553450067941,
  vn = .0007915349942898145,
  yn = 3479331075960212e-20,
  bn = -2.403394911734414,
  xn = 2.0209457602335057,
  Sn = -.6882839716054533,
  Cn = .07703815055590194,
  wn = e => e * (mn + e * (hn + e * (gn + e * (_n + e * (vn + e * yn))))) / (1 + e * (bn + e * (xn + e * (Sn + e * Cn))));

function Tn(e) {
  if (Number.isNaN(e)) return NaN;
  let t = Math.abs(e);
  if (t >= 1) return e === 1 ? 0 : e === -1 ? 3.141592653589793 : NaN;
  if (t < .5) return t <= 6938893903907228e-33 ? 1.5707963267948966 : fn - (e - (pn - e * wn(e * e)));
  if (e < 0) {
    let t = (1 + e) * .5,
      n = Math.sqrt(t);
    return M - 2 * (n + (wn(t) * n - pn))
  }
  let n = (1 - e) * .5,
    r = Math.sqrt(n),
    i = It(r),
    a = (n - i * i) / (r + i);
  return 2 * (i + (wn(n) * r + a))
}
var En = .6931471803691238,
  Dn = 19082149292705877e-26,
  On = 1.4426950408889634,
  kn = .16666666666666602,
  An = -.0027777777777015593,
  jn = 6613756321437934e-20,
  Mn = -16533902205465252e-22,
  Nn = 4.1381367970572385e-8;

function Pn(e) {
  if (Number.isNaN(e)) return NaN;
  if (e > 709.782712893384) return 1 / 0;
  if (e < -745.1332191019411) return 0;
  let t = Math.abs(e),
    n = 0,
    r = 0,
    i = 0,
    a = e;
  if (t > .34657359027997264) t < 1.0397207708399179 ? (n = e > 0 ? e - En : e + En, r = e > 0 ? Dn : -19082149292705877e-26, i = e > 0 ? 1 : -1) : (i = Math.trunc(On * e + (e > 0 ? .5 : -.5)), n = e - i * En, r = i * Dn), a = n - r;
  else if (t < 3.725290298461914e-9) return 1 + e;
  let o = a * a,
    s = a - o * (kn + o * (An + o * (jn + o * (Mn + o * Nn))));
  if (i === 0) return 1 - (a * s / (s - 2) - a);
  let c = 1 - (r - a * s / (2 - s) - n);
  return i === 1024 ? c * 2 * D(1023) : i >= -1021 ? c * D(i) : c * D(i + 1e3) * D(-1e3)
}
var N = {
    sin: an,
    cos: on,
    atan: cn,
    atan2: dn,
    acos: Tn,
    exp: Pn,
    log: Math.log,
    hypot: (e, t) => Math.sqrt(e * e + t * t),
    pow: Math.pow
  },
  P = {
    duracion: 6,
    cada: 1.5,
    // 5% of max HP (it was 1/16). The G-Max marks use this table too.
    fraccionPs: .05,
    factorFisico: .5
  };

function Fn(e) {
  return !e.includes(`fire`)
}

function In(e) {
  return Math.max(1, Math.floor(e * P.fraccionPs))
}

function Ln(e, t) {
  return F(e, t, P.cada, P.duracion)
}

function F(e, t, n, r) {
  let i = Math.min(t, r);
  return !(n > 0) || i <= e ? 0 : Math.floor(i / n + 1e-9) - Math.floor(e / n + 1e-9)
}

function Rn(e, t) {
  return e > 0 && t() < e
}
var zn = {
  duracion: 1.8,
  grietaPorGolpe: .6
};

function Bn(e) {
  return !e.includes(`ice`)
}
var Vn = {
  duracion: 5,
  factorVelocidad: .5,
  cada: 1,
  probTrabado: .25,
  trabado: .5
};

function Hn(e) {
  return !e.includes(`electric`)
}

function Un(e, t) {
  return F(e, t, Vn.cada, Vn.duracion)
}
var I = {
  duracion: 4,
  cada: 1,
  fraccionPs: 1 / 12
};

function Wn(e) {
  return !e.includes(`poison`) && !e.includes(`steel`)
}

function Gn(e) {
  return Math.max(1, Math.floor(e * I.fraccionPs))
}

function Kn(e, t) {
  return F(e, t, I.cada, I.duracion)
}
var L = {
  duracion: 6,
  cada: 1,
  fraccionBase: 1 / 48
};

function qn(e, t) {
  let n = Math.max(1, Math.floor(Number.isFinite(t) ? t : 1));
  return Math.max(1, Math.floor(e * L.fraccionBase * n))
}

function Jn(e, t) {
  return F(e, t, L.cada, L.duracion)
}
var R = {
  duracion: 3,
  desvio: .85,
  periodo: 1.3,
  desvio2: .35,
  periodo2: .47,
  cada: 1,
  probTropiezo: .3,
  tropiezo: .35
};

function Yn(e, t) {
  if (!Number.isFinite(e) || !Number.isFinite(t)) return 0;
  let n = R,
    r = Math.PI * 2;
  return n.desvio * N.sin(r * e / n.periodo + r * t) + n.desvio2 * N.sin(r * e / n.periodo2 + r * t * 3.7)
}

function Xn(e, t, n) {
  let r = N.cos(n),
    i = N.sin(n);
  return {
    x: e * r - t * i,
    z: e * i + t * r
  }
}

function Zn(e, t, n = R.duracion) {
  return F(e, t, R.cada, n)
}

function Qn(e, t = R.duracion) {
  let n = Number.isFinite(t) && t > 0 ? t : R.duracion;
  return Number.isFinite(e) && e > n ? e : n
}
// Same standard durations as DURACION_ETAPA (declared at the top of the file), exported as ea.alta / ea.media / ea.baja
var z = {
  ...DURACION_ETAPA,
  // Defaults when a move gives no duration: raises last «alta», drops «media» (same values as before)
  duracion: DURACION_ETAPA.media,
  subida: DURACION_ETAPA.alta,
  max: 6,
  // Raises up to +6 as in the originals (it was +4, only Anger Point and Rage reached +6)
  techo: 6,
  // Official stage table on the stat (+1 ×1.5 … +6 ×4; −1 ×2/3 … −6 ×1/4). It was ^0.5 until the stats rework.
  movimiento: 1,
  combate: 1
};
// The scripts in src/server (abilities, Dynamax, G-Max, Z-Moves) cannot import this module: they read the same
// standard durations from here at the moment they apply a stage change.
typeof window < `u` && (window.__PR_DURACIONES = DURACION_ETAPA);

function $n(e) {
  if (!Number.isFinite(e)) return 1;
  let t = Math.max(-z.max, Math.min(z.max, Math.trunc(e)));
  return t >= 0 ? (2 + t) / 2 : 2 / (2 - t)
}

function er(e) {
  return $n(e) ** +z.movimiento
}

function tr(e) {
  return $n(e) ** +z.combate
}

function nr(e, t) {
  let n = {
    ...e
  };
  for (let [r, i] of Object.entries(t)) n[r] = e[r] * tr(i);
  return n
}
var rr = {
  duracion: 2.5
};

function ir(e, t) {
  return e > 0 ? t > 0 ? 0 : e : 0
}
var B = {
  ventana: 4,
  factores: [1, .6, .3],
  piso: .3,
  serie: 1
};

function ar(e, t) {
  if (!(e > 0)) return 0;
  if (t <= 0) return e;
  let n = B.factores[Math.min(t, B.factores.length - 1)] ?? 1;
  return Math.min(e, Math.max(B.piso, e * n))
}
var or = class {
  aplicaciones = [];
  calcular(e, t, n, r, i) {
    let a = this.deLaSerie(e, n, r, i);
    if (a) {
      let e = Math.min(t, a.duracion);
      return {
        duracion: e,
        reducido: e < t - 1e-6
      }
    }
    let o = this.aplicaciones.filter(t => t.familia === e && sr(t.fuente, r) && t.fin > n - B.ventana).length,
      s = ar(t, o);
    return {
      duracion: s,
      reducido: s < t - 1e-6
    }
  }
  registrar(e, t, n, r, i) {
    this.deLaSerie(e, n, r, i) || (this.aplicaciones = this.aplicaciones.filter(e => e.fin > n - B.ventana), this.aplicaciones.push({
      familia: e,
      fuente: r,
      serie: i,
      t: n,
      fin: n + Math.max(0, t),
      duracion: t
    }))
  }
  terminar(e, t) {
    this.aplicaciones = this.aplicaciones.map(n => n.familia === e && n.fin > t ? {
      ...n,
      fin: Math.max(n.t, t)
    } : n)
  }
  limpiar() {
    this.aplicaciones = []
  }
  deLaSerie(e, t, n, r) {
    if (r !== void 0 && n !== void 0)
      for (let i = this.aplicaciones.length - 1; i >= 0; i--) {
        let a = this.aplicaciones[i];
        if (a && a.familia === e && a.fuente === n && a.serie === r && t - a.t < B.serie) return a
      }
  }
};

function sr(e, t) {
  return e === void 0 || t === void 0 || e === t
}
var cr = 1.5;

function ur(e) {
  if (!Number.isInteger(e) || e < 1 || e > 100) throw Error(window.PR_CONSOLA.texto(`nivelInvalido`, [e]));
  return e
}

function V(e, t, n = !1) {
  let r = Math.floor((2 * e + 31) * t / 100);
  return n ? r + t + 10 : r + 5
}

function dr(e, t, n) {
  let r = e[t];
  return r ? n.reduce((e, t) => e * (r[t] ?? 1), 1) : 1
}

function fr(e) {
  return e >= 4 ? 2 : e > 1 ? cr : e > 0 && e <= .25 ? .25 : e > 0 && e < 1 ? .5 : e
}

function pr(e) {
  let t = e.clase === `fisico`,
    n = e.atacante.nivel ?? 50,
    // calc: stats already computed with level, stages and modifiers (server/logic/stats-calc.js)
    r = e.calc ? Math.max(1, t ? e.atacante.stats.ataque : e.atacante.stats.ataqueEspecial) : V(t ? e.atacante.stats.ataque : e.atacante.stats.ataqueEspecial, n),
    i = e.calc ? Math.max(1, (e.defensaContra ?? (t ? `fisica` : `especial`)) === `fisica` ? e.defensor.stats.defensa : e.defensor.stats.defensaEspecial) : V((e.defensaContra ?? (t ? `fisica` : `especial`)) === `fisica` ? e.defensor.stats.defensa : e.defensor.stats.defensaEspecial, e.defensor.nivel ?? 50),
    a = e.atacante.tipos.includes(e.tipoAtaque),
    o = dr(e.matriz, e.tipoAtaque, e.defensor.tipos);
  if (o === 0 || e.poder <= 0) return {
    dano: 0,
    efectividad: o,
    stab: a
  };
  let s = Math.floor(Math.floor((2 * n / 5 + 2) * e.poder * r / i) / 50) + 2,
    c = t && e.atacante.quemado ? P.factorFisico : 1,
    l = s * (a ? 1.5 : 1) * fr(o) * (e.factor ?? 1) * c;
  return {
    dano: Math.max(1, Math.round(l)),
    efectividad: o,
    stab: a
  }
}
var mr = {
  base: 150,
  factor: e => .7 + .6 * e / 130
};

function hr(e) {
  return mr.base * mr.factor(e)
}

function gr(e, t, n, r) {
  let i = t.x - e.x,
    a = t.z - e.z,
    o = n.x * n.x + n.z * n.z - r * r,
    s = 2 * (i * n.x + a * n.z),
    c = i * i + a * a,
    l = 0;
  if (Math.abs(o) < 1e-6) l = s === 0 ? 0 : -c / s;
  else {
    let e = s * s - 4 * o * c;
    if (e >= 0) {
      let t = Math.sqrt(e),
        n = (-s - t) / (2 * o),
        r = (-s + t) / (2 * o);
      l = Math.min(...[n, r].filter(e => e > 0)), Number.isFinite(l) || (l = 0)
    }
  }
  return l = Math.max(0, Math.min(l, 1.5)), {
    x: t.x + n.x * l,
    z: t.z + n.z * l
  }
}

function _r(e, t) {
  // Gravity: in the air (Fly/Bounce…) they take damage as on the ground; those attacks are not cancelled
  if (t === `aire` && typeof window < `u` && window.__PR_CLIMA?.hay?.(`gravedad`)) t = `suelo`;
  switch (e) {
    case `proyectil`:
      return t === `subsuelo` ? 0 : 1;
    case `melee`:
    case `emerger`:
    case `chorro`:
    case `haz`:
      return +(t === `suelo`);
    case `picado`:
      return +(t === `suelo`);
    case `terremoto`:
      return t === `aire` ? 0 : t === `subsuelo` ? 2 : 1
  }
}

function vr(e) {
  let t = Math.PI / 2 - Math.PI / 4 * e;
  return {
    x: N.cos(t),
    z: -N.sin(t)
  }
}

function H(e, t) {
  return Math.hypot(e.x - t.x, e.z - t.z)
}

function yr(e, t) {
  let n = H(e, t);
  return n === 0 ? {
    x: 1,
    z: 0
  } : {
    x: (t.x - e.x) / n,
    z: (t.z - e.z) / n
  }
}
var br = 1.75;

function xr(e, t) {
  if (!e || !t || e <= 0 || t <= 0) return 1;
  let n = e * 14 / t;
  return n <= 1 ? 1 : Math.min(br, Math.sqrt(n))
}

function Sr(e, t) {
  return !e || e <= 0 ? 1 : Math.min(2, Math.max(1, e * t / 25))
}
var Cr = 2 * v.bodyRadius;

function wr(e, t) {
  if (!e || e <= 0) return v.bodyRadius;
  let n = w(g.depth / 2),
    r = e * Math.max(1, Math.round(n * t)) / n;
  return Math.min(Cr, Math.max(v.bodyRadius, r / 2 + 3))
}

function U(e) {
  return e.radioDeGolpe === void 0 ? 0 : e.radioDeGolpe - v.bodyRadius
}
var W = {
    instantaneo: .08,
    corto: .2,
    largo: .45
  },
  Tr = .24;

function Er(e) {
  return e?.avisoSegundos === void 0 ? e?.aviso ? W[e.aviso] : Tr : e.avisoSegundos
}

function Dr(e, t) {
  return t && e?.sinAura !== !0
}
var Or = {
    carga: W.largo,
    giroMax: 3,
    sostiene: .3,
    empuje: 18
  },
  kr = {
    carga: W.corto,
    giroMax: 3.2,
    sostiene: .4,
    empuje: 20
  },
  Ar = {
    carga: W.corto,
    giroMax: 3,
    sostiene: .32,
    empuje: 16
  };

function jr(e, t, n, r = 1 / 0) {
  return !(e > 0) || !(t > 0) || !(n > 0) ? 0 : Math.min(n, Number.isNaN(r) ? n : Math.max(0, r), e * t)
}

function Mr(e, t, n, r, i, a) {
  let o = Math.hypot(t.x, t.z);
  if (!(o > 0) || !(n > 0)) return null;
  let s = t.x / o,
    c = t.z / o,
    l = i + a;
  if (!Number.isFinite(l) || l < 0) return null;
  let u = null;
  for (let t of r) {
    let r = l + U(t),
      i = t.pos.x - e.x,
      a = t.pos.z - e.z,
      o = i * s + a * c,
      d = Math.abs(i * c - a * s);
    if (!Number.isFinite(o) || !Number.isFinite(d) || d > r) continue;
    let f = Math.max(0, o - Math.sqrt(r * r - d * d));
    o < 0 && o * o + d * d > r * r || f > n || (!u || f < u.d) && (u = {
      id: t.id,
      d: f,
      at: {
        x: e.x + s * f,
        z: e.z + c * f
      }
    })
  }
  return u
}

function Nr(e, t, n, r) {
  let i = Math.hypot(t.x, t.z);
  if (!(n > 0) || !(i > 0) || (t = {
      x: t.x / i,
      z: t.z / i
    }, !(Math.abs(e.x) <= r.halfWidth + 1e-9 && e.z >= -1e-9 && e.z <= r.depth + 1e-9))) return 0;
  let a = n;
  if (t.x > 1e-9 && (a = Math.min(a, (r.halfWidth - e.x) / t.x)), t.x < -1e-9 && (a = Math.min(a, (-r.halfWidth - e.x) / t.x)), t.z > 1e-9 && (a = Math.min(a, (r.depth - e.z) / t.z)), t.z < -1e-9 && (a = Math.min(a, -e.z / t.z)), a = Math.max(0, a), (r.obstaculos?.length ?? 0) === 0 || !(a > 0)) return a;
  let o = rt(r, e, {
    x: e.x + t.x * a,
    z: e.z + t.z * a
  });
  if (!o.choco) return a;
  let s = o.pos.x - e.x,
    c = o.pos.z - e.z;
  return Math.sqrt(s * s + c * c)
}
var G = {
  carga: W.corto,
  giro: .3,
  golpeEn: .5,
  recupera: .3,
  alcance: 50,
  alcanceExtra: 12,
  arco: Math.PI * .8,
  quemarropa: 14,
  lanzamiento: 180,
  vuelo: .46,
  vueloMin: .35,
  fueraDeJuego: .8,
  alturaVuelo: 36,
  choqueMin: 24
};

function Pr(e) {
  return e.alcance + e.alcanceExtra
}

function Fr(e, t, n, r) {
  let i = n.x - e.x,
    a = n.z - e.z,
    o = Math.hypot(i, a);
  if (o > Pr(r)) return !1;
  if (o <= r.quemarropa) return !0;
  let s = Math.hypot(t.x, t.z) || 1;
  return (i * t.x + a * t.z) / (o * s) >= N.cos(r.arco / 2)
}

function Ir(e, t, n, r, i = G.lanzamiento) {
  let a = t.x - e.x,
    o = t.z - e.z,
    s = Math.hypot(a, o),
    c = Math.hypot(n.x, n.z) || 1,
    l = s > 1e-6 ? {
      x: a / s,
      z: o / s
    } : {
      x: n.x / c,
      z: n.z / c
    },
    u = Vr(t, r),
    d = at(r, u, l, Nr(u, l, i, r), v.bodyRadius),
    f = Lr(d, i);
  return {
    desde: u,
    dir: l,
    largo: d,
    destino: {
      x: u.x + l.x * d,
      z: u.z + l.z * d
    },
    contraPared: i - d > G.choqueMin,
    vuelo: f,
    tumbado: G.fueraDeJuego - f
  }
}

function Lr(e, t = G.lanzamiento) {
  let n = t > 0 ? Math.sqrt(Math.max(0, Math.min(1, e / t))) : 0;
  return G.vuelo * Math.max(G.vueloMin, n)
}

function Rr(e, t) {
  if (!(t > 0)) return 1;
  let n = Math.max(0, Math.min(1, e / t));
  return 1 - (1 - n) * (1 - n)
}

function zr(e, t) {
  if (!(t > 0)) return 0;
  let n = Math.max(0, Math.min(1, e / t));
  return 4 * n * (1 - n)
}

function Br(e, t) {
  let n = Rr(t, e.vuelo) * e.largo;
  return {
    x: e.desde.x + e.dir.x * n,
    z: e.desde.z + e.dir.z * n
  }
}

function Vr(e, t) {
  return {
    x: Math.min(t.halfWidth, Math.max(-t.halfWidth, e.x)),
    z: Math.min(t.depth, Math.max(0, e.z))
  }
}
var K = {
  aviso: W.corto,
  agarre: .12,
  paso: 30,
  alcance: 46,
  radio: 14,
  giro: .34,
  orbita: 2 * v.bodyRadius + 6,
  acomoda: .25,
  alturaGiro: 22,
  despedida: 180,
  parada: .08,
  recuperaGolpe: .3,
  recuperaFallo: .6
};

function Hr(e, t, n, r = K.alcance) {
  let i = Math.min(1, Math.max(0, Number.isFinite(n) ? n : 0)),
    a = (1 - (1 - i) * (1 - i)) * r;
  return {
    x: e.x + t.x * a,
    z: e.z + t.z * a
  }
}

function Ur(e, t, n, r = 1, i = K.alcance, a = K.radio) {
  let o = Math.hypot(t.x, t.z) || 1,
    s = t.x / o,
    c = t.z / o,
    l = n.x - e.x,
    u = n.z - e.z,
    d = Hr(e, {
      x: s,
      z: c
    }, r, i),
    f = Math.hypot(d.x - e.x, d.z - e.z),
    p = l * s + u * c;
  if (p < 0) return !1;
  let m = Math.min(p, f),
    ee = l - s * m,
    te = u - c * m;
  return Math.hypot(ee, te) <= a + v.bodyRadius
}

function Wr(e, t, n, r, reach = K.alcance, radius = K.radio) {
  let i, a = 1 / 0;
  for (let o of r) {
    if (!Ur(e, t, o.pos, n, reach, radius + U(o))) continue;
    let r = (o.pos.x - e.x) * t.x + (o.pos.z - e.z) * t.z;
    r < a && (a = r, i = o)
  }
  return i
}

function Gr(e, t, n, r, i) {
  let a = Math.min(1, Math.max(0, Number.isFinite(r) ? r : 0)),
    o = a * a * (3 - 2 * a),
    s = t + i * Math.PI * 2 * o,
    c = Math.min(1, a / K.acomoda),
    l = n + (K.orbita - n) * (1 - (1 - c) * (1 - c));
  return {
    pos: {
      x: e.x + N.cos(s) * l,
      z: e.z + N.sin(s) * l
    },
    altura: K.alturaGiro * N.sin(Math.PI * a)
  }
}

function Kr(e, t, n, r) {
  return Ir(e, t, n, r, K.despedida)
}
var qr = {
    id: `circle-throw`,
    rules: {
      familia: `llave-giro`,
      aviso: `corto`,
      cooldown: 4.5,
      ppArena: 6,
      alcance: K.alcance,
      radio: K.radio
    },
    roles: [`contacto`, `control`, `peel`, `agarre`]
  },
  Jr = {
    id: `lick`,
    rules: {
      familia: `lengua`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 10,
      alcance: 58,
      radio: 16,
      paralizar: .3
    },
    roles: [`contacto`, `control`]
  },
  Yr = {
    id: `psybeam`,
    rules: {
      familia: `psicorrayo`,
      aviso: `corto`,
      cooldown: 2.6,
      ppArena: 10,
      velocidad: 2200,
      alcance: 240,
      radio: 9,
      confundir: .1
    },
    roles: [`rayo`]
  },
  Xr = {
    id: `poison-sting`,
    rules: {
      familia: `aguijon`,
      aviso: `instantaneo`,
      cooldown: 1.4,
      ppArena: 14,
      velocidad: 760,
      alcance: 200,
      radio: 7,
      envenenar: .3
    },
    roles: [`proyectil`]
  },
  Zr = {
    id: `acid`,
    rules: {
      familia: `acido`,
      aviso: `corto`,
      cooldown: 2.4,
      ppArena: 10,
      alcance: 120,
      bajar: {
        stat: `defensaEspecial`,
        etapas: -1,
        prob: .1,
        // Chance drops of 20% or less last «media» (they were 4 s)
        segundos: DURACION_ETAPA.media
      }
    },
    roles: [`area`]
  },
  Qr = {
    id: `razor-leaf`,
    rules: {
      familia: `hoja`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 10,
      velocidad: 620,
      alcance: 210,
      radio: 14
    },
    roles: [`proyectil`]
  },
  $r = {
    id: `power-whip`,
    rules: {
      familia: `latigo`,
      aviso: `largo`,
      cooldown: 4.5,
      ppArena: 5,
      alcance: 98
    },
    roles: [`area`, `control`]
  },
  ei = {
    id: `solar-beam`,
    rules: {
      familia: `solar`,
      avisoSegundos: 1,
      cooldown: 6,
      ppArena: 4,
      velocidad: 2400,
      alcance: 280,
      radio: 15
    },
    roles: [`rayo`, `control`]
  },
  ti = {
    id: `double-edge`,
    rules: {
      familia: `doble-filo`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 4.5,
      ppArena: 6,
      velocidad: 720,
      alcance: 210,
      retroceso: 1 / 3
    },
    roles: [`contacto`, `carga`]
  },
  ni = {
    id: `headbutt`,
    rules: {
      familia: `cabezazo`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 10,
      alcance: 20,
      radio: 16,
      amedrentar: .3
    },
    roles: [`contacto`, `control`]
  },
  q = {
    aviso: W.instantaneo,
    salto: .3,
    cima: .45,
    altura: 46,
    distanciaMinima: 20,
    radio: 2 * v.bodyRadius + 11,
    parada: .07,
    empuje: 34,
    recuperaGolpe: .18,
    recuperaFallo: .42
  };

function ri(e, t, n, r) {
  let i = t.x - e.x,
    a = t.z - e.z,
    o = Math.hypot(i, a),
    s = o > 1e-6 ? i / o : r.x,
    c = o > 1e-6 ? a / o : r.z,
    l = Math.min(Math.max(n, q.distanciaMinima), Math.max(q.distanciaMinima, o));
  return {
    x: e.x + s * l,
    z: e.z + c * l
  }
}

function ii(e, t, n) {
  let r = Math.min(1, Math.max(0, Number.isFinite(n) ? n : 0)),
    i = 1 - (1 - r) * (1 - r),
    a = {
      x: e.x + (t.x - e.x) * i,
      z: e.z + (t.z - e.z) * i
    },
    o = q.cima,
    s = r <= o ? q.altura * N.sin(r / o * (Math.PI / 2)) : q.altura * (1 - ((r - o) / (1 - o)) ** 2);
  return {
    pos: a,
    altura: Math.max(0, s)
  }
}

function ai(e, t, n, r = 0, zone = 1) {
  return n === `suelo` && H(e, t) <= q.radio * zone + r
}
var oi = {
    id: `body-slam`,
    rules: {
      familia: `golpe-cuerpo`,
      aviso: `instantaneo`,
      familiaCd: `carga`,
      cooldown: 2.5,
      ppArena: 10,
      alcance: 80,
      radio: q.radio,
      paralizar: .3
    },
    roles: [`contacto`, `carga`, `control`]
  },
  si = {
    giroMax: 3.2,
    choque: 2,
    empuje: 70,
    rebote: 18
  };

function ci(e, t, n, r) {
  let i = t.x - e.x,
    a = t.z - e.z,
    o = i * i + a * a,
    s = null;
  for (let t of n) {
    let n = e.x - t.pos.x,
      c = e.z - t.pos.z,
      l = r + U(t),
      u = n * n + c * c - l * l,
      d = null;
    if (u <= 0) d = 0;
    else if (o > 0) {
      let e = 2 * (n * i + c * a),
        t = e * e - 4 * o * u;
      if (t >= 0) {
        let n = (-e - Math.sqrt(t)) / (2 * o);
        n >= 0 && n <= 1 && (d = n)
      }
    }
    d !== null && (!s || d < s.k) && (s = {
      id: t.id,
      at: {
        x: e.x + i * d,
        z: e.z + a * d
      },
      k: d
    })
  }
  return s ? {
    id: s.id,
    at: s.at
  } : null
}

function li(e, t) {
  return e <= 0 || t <= 0 ? 0 : Math.max(1, Math.floor(e * t))
}

function ui(e, t) {
  return H(e, t)
}
var J = {
    aviso: W.instantaneo,
    velocidad: 1500,
    alcance: 120,
    choque: si.choque,
    parada: .05,
    empuje: 36,
    rebote: 12,
    recuperaGolpe: .1,
    recuperaFallo: .2
  },
  Y = {
    aviso: W.instantaneo,
    velocidad: 2e3,
    alcance: 200,
    choque: si.choque,
    parada: .1,
    empuje: 70,
    rebote: 20,
    recuperaGolpe: .18,
    recuperaFallo: .45
  };

function di(e) {
  return e === `extreme-speed` ? Y : J
}
var fi = {
    id: `quick-attack`,
    rules: {
      familia: `embestida-veloz`,
      aviso: `instantaneo`,
      cooldown: .6,
      cargas: 2,
      recargaS: 2.5,
      ppArena: 14,
      velocidad: J.velocidad,
      alcance: J.alcance
    },
    roles: [`contacto`, `carga`, `escape`]
  },
  pi = {
    id: `extreme-speed`,
    rules: {
      familia: `embestida-veloz`,
      aviso: `instantaneo`,
      familiaCd: `carga`,
      cooldown: 5,
      ppArena: 5,
      velocidad: Y.velocidad,
      alcance: Y.alcance
    },
    roles: [`contacto`, `carga`]
  },
  mi = {
    id: `tri-attack`,
    rules: {
      familia: `triataque`,
      aviso: `corto`,
      cooldown: 3.2,
      ppArena: 8,
      velocidad: 760,
      alcance: 230,
      radio: 29
    },
    roles: [`proyectil`]
  },
  hi = {
    id: `gust`,
    rules: {
      familia: `tornado`,
      aviso: `corto`,
      cooldown: 1.5,
      ppArena: 12,
      velocidad: 480,
      alcance: 200,
      radio: 22
    },
    roles: [`proyectil`, `control`, `peel`]
  },
  gi = {
    id: `protect`,
    rules: {
      familia: `proteccion`,
      cooldown: 5,
      ppArena: 6,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  _i = {
    id: `substitute`,
    rules: {
      familia: `sustituto`,
      avisoSegundos: .35,
      sinAura: !0,
      cooldown: 10,
      ppArena: 4,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  X = {
    carga: W.corto,
    expansion: .16,
    recupera: .18,
    arco: Math.PI * .3,
    empuje: 20,
    aturdimiento: .32,
    contacto: `proyectil`
  },
  vi = X.carga + X.expansion + X.recupera;

function yi(e, t) {
  if (!(e > 0)) return 0;
  let n = Math.min(1, e / X.expansion);
  return t * (1 - (1 - n) * (1 - n))
}

function bi(e, t, n, r, i = X.arco) {
  let a = n.x - e.x,
    o = n.z - e.z,
    s = Math.hypot(a, o);
  if (s > r) return !1;
  if (s < 1e-6) return !0;
  let c = Math.hypot(t.x, t.z) || 1;
  return (a * t.x + o * t.z) / (s * c) >= N.cos(i / 2) - 1e-9
}

function xi(e, t, n, r, i, a = X.arco) {
  return _r(X.contacto, r) > 0 && bi(e, t, n, i, a)
}
var Z = {
    aviso: W.corto,
    inicio: 14,
    expansion: .2,
    recupera: .3,
    radio: 90,
    arco: Math.PI * .6,
    despedida: 160,
    empujeSinVuelo: 40,
    contacto: `melee`
  },
  Si = Z.aviso + Z.expansion + Z.recupera;

function Ci(e, t = Z.radio) {
  if (!(e > 0)) return 0;
  let n = Math.min(1, e / Z.expansion);
  return Z.inicio + (t - Z.inicio) * (1 - (1 - n) * (1 - n))
}

function wi(e, t, n, r = Z.radio) {
  return bi(e, t, n, r, Z.arco)
}

function Ti(e, t, n, r, i) {
  return _r(Z.contacto, r) > 0 && wi(e, t, n, i)
}

function Ei(e, t, n, r, i) {
  return Ir(e, t, n, r, i || Z.despedida)
}
var Di = {
    familia: `contraataque`,
    cooldown: 6,
    ppArena: 5,
    apoyo: !0,
    objetivo: `propio`
  },
  Oi = [`sosten`];

function ki(e) {
  return {
    id: e,
    rules: Di,
    roles: Oi
  }
}
var Ai = {
    familia: `rugido`,
    aviso: `corto`,
    cooldown: 6,
    ppArena: 6,
    alcance: Z.radio,
    radio: Z.radio,
    apoyo: !0,
    objetivo: `zona`
  },
  ji = 112,
  Mi = [`control`, `peel`];

function Ni(e) {
  return {
    id: e,
    rules: e === `roar` ? {
      ...Ai,
      alcance: ji,
      radio: ji
    } : Ai,
    roles: Mi
  }
}
var Pi = ki(`counter`),
  {
    rules: Fi,
    roles: Ii
  } = Pi,
  Q = ki(`mirror-coat`),
  {
    rules: Li,
    roles: Ri
  } = Q,
  zi = Ni(`roar`),
  {
    rules: Bi,
    roles: Vi
  } = zi,
  Hi = Ni(`whirlwind`),
  {
    rules: Ui,
    roles: Wi
  } = Hi,
  Gi = {
    id: `roost`,
    rules: {
      familia: `curacion`,
      cooldown: 30,
      ppArena: 4,
      curar: .5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  Ki = {
    id: `recover`,
    rules: {
      familia: `curacion`,
      cooldown: 30,
      ppArena: 4,
      curar: .5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  qi = {
    id: `swords-dance`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .62,
      // Stage rebalance: cooldown 6 → 6.92 so the stage change can stack
      cooldown: 6.92,
      ppArena: 3,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `ataque`,
        etapas: 2
      }]
    },
    roles: [`potenciador`]
  },
  Ji = {
    id: `bulk-up`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .5,
      // Stage rebalance: cooldown 6 → 7.08 so the stage change can stack
      cooldown: 7.08,
      ppArena: 4,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `ataque`,
        etapas: 1
      }, {
        stat: `defensa`,
        etapas: 1
      }]
    },
    roles: [`potenciador`]
  },
  Yi = {
    id: `calm-mind`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .64,
      // Stage rebalance: cooldown 6 → 6.92 so the stage change can stack
      cooldown: 6.92,
      ppArena: 4,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `ataqueEspecial`,
        etapas: 1
      }, {
        stat: `defensaEspecial`,
        etapas: 1
      }]
    },
    roles: [`potenciador`]
  },
  Xi = {
    id: `agility`,
    rules: {
      familia: `potenciar`,
      aviso: `corto`,
      // Stage rebalance: cooldown 6 → 7.33 so the stage change can stack
      cooldown: 7.33,
      ppArena: 3,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `velocidad`,
        etapas: 2
      }]
    },
    roles: [`potenciador`, `escape`]
  },
  Zi = {
    id: `crabhammer`,
    rules: {
      familia: `pinza`,
      aviso: `corto`,
      cooldown: 3.2,
      ppArena: 8,
      alcance: 44,
      radio: 26
    },
    roles: [`contacto`]
  },
  Qi = {
    id: `ice-shard`,
    rules: {
      familia: `esquirla`,
      aviso: `instantaneo`,
      cooldown: 1.2,
      ppArena: 14,
      velocidad: 900,
      alcance: 200,
      radio: 9
    },
    roles: [`proyectil`]
  },
  $i = {
    id: `blizzard`,
    rules: {
      familia: `ventisca`,
      aviso: `largo`,
      cooldown: 10,
      ppArena: 4,
      velocidad: 1300,
      radio: 48,
      congelar: .1
    },
    roles: [`area`, `zona`]
  },
  ea = {
    id: `rock-throw`,
    rules: {
      familia: `lanzarrocas`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 12,
      alcance: 190,
      radio: 24
    },
    roles: [`proyectil`]
  },
  ta = {
    id: `dark-pulse`,
    rules: {
      familia: `pulso`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 6,
      radio: 84,
      amedrentar: .2
    },
    roles: [`area`, `peel`]
  },
  na = {
    id: `dragon-pulse`,
    rules: {
      familia: `dragon-pulso`,
      aviso: `corto`,
      cooldown: 3.5,
      ppArena: 8,
      velocidad: 1300,
      alcance: 240,
      radio: 14
    },
    roles: [`rayo`]
  },
  ra = {
    id: `moonblast`,
    rules: {
      familia: `luna`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 6,
      velocidad: 640,
      alcance: 230,
      radio: 34,
      bajar: {
        stat: `ataqueEspecial`,
        etapas: -1,
        prob: .3
      }
    },
    roles: [`proyectil`]
  },
  ia = {
    id: `play-rough`,
    rules: {
      familia: `trifulca`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 3,
      ppArena: 8,
      radio: 8,
      bajar: {
        stat: `ataque`,
        etapas: -1,
        prob: .1
      }
    },
    roles: [`contacto`, `carga`, `control`]
  },
  aa = {
    id: `bug-buzz`,
    rules: {
      familia: `zumbido`,
      aviso: `corto`,
      cooldown: 3.5,
      ppArena: 8,
      radio: 118,
      bajar: {
        stat: `defensaEspecial`,
        etapas: -1,
        prob: .1
      }
    },
    roles: [`area`]
  },
  oa = {
    id: `stealth-rock`,
    rules: {
      familia: `trampa`,
      avisoSegundos: .22,
      cooldown: 16,
      ppArena: 3,
      alcance: 240,
      radio: 110,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`zona`]
  },
  sa = {
    id: `reflect`,
    rules: {
      familia: `pantalla`,
      cooldown: 14,
      ppArena: 3,
      radio: 52,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`zona`, `sosten`]
  },
  ca = {
    id: `light-screen`,
    rules: {
      familia: `pantalla`,
      cooldown: 14,
      ppArena: 3,
      radio: 52,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`zona`, `sosten`]
  },
  la = {
    id: `sleep-powder`,
    rules: {
      familia: `somnifero`,
      avisoSegundos: .3,
      cooldown: 9,
      ppArena: 4,
      alcance: 170,
      radio: 40,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`zona`, `control`]
  },
  ua = {
    id: `leech-seed`,
    rules: {
      familia: `drenadoras`,
      aviso: `corto`,
      cooldown: 8,
      ppArena: 4,
      velocidad: 600,
      alcance: 190,
      radio: 10,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`sosten`]
  },
  da = {
    id: `haze`,
    rules: {
      familia: `niebla`,
      avisoSegundos: .3,
      cooldown: 6,
      ppArena: 5,
      alcance: 150,
      radio: 64,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`zona`, `control`]
  },
  fa = {
    id: `thunder-wave`,
    rules: {
      familia: `estado`,
      aviso: `corto`,
      cooldown: 5,
      ppArena: 6,
      velocidad: 420,
      alcance: 220,
      radio: 18,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`, `peel`]
  },
  pa = {
    id: `will-o-wisp`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 5.5,
      ppArena: 5,
      velocidad: 210,
      alcance: 200,
      radio: 16,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`, `peel`]
  },
  ma = {
    id: `taunt`,
    rules: {
      familia: `estado`,
      avisoSegundos: .22,
      cooldown: 6,
      ppArena: 6,
      velocidad: 480,
      alcance: 200,
      radio: 16,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`]
  },
  ha = {
    id: `toxic`,
    rules: {
      familia: `estado`,
      avisoSegundos: .26,
      cooldown: 7,
      ppArena: 4,
      velocidad: 280,
      alcance: 200,
      radio: 18,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`]
  },
  ga = {
    id: `wild-charge`,
    rules: {
      familia: `voltio`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 3,
      ppArena: 8,
      velocidad: 660,
      alcance: 160,
      retroceso: 1 / 4
    },
    roles: [`contacto`, `carga`]
  },
  _a = {
    id: `supercell-slam`,
    rules: {
      familia: `plancha`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 4.5,
      ppArena: 6,
      alcance: 170,
      radio: 46
    },
    roles: [`area`, `carga`, `control`]
  },
  va = {
    id: `discharge`,
    rules: {
      familia: `chispazo`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 8,
      radio: 80,
      paralizar: .3
    },
    roles: [`area`, `control`, `peel`]
  },
  ya = {
    id: `aqua-jet`,
    rules: {
      familia: `carga`,
      aviso: `instantaneo`,
      familiaCd: `carga`,
      cooldown: .6,
      cargas: 2,
      recargaS: 2.5,
      ppArena: 12,
      velocidad: 1100,
      alcance: 140,
      radio: 16
    },
    roles: [`contacto`, `carga`]
  },
  ba = {
    id: `dive`,
    rules: {
      familia: `excavar`,
      aviso: `corto`,
      cooldown: 5,
      ppArena: 6,
      radio: 32
    },
    roles: [`contacto`, `carga`, `escape`]
  },
  xa = {
    id: `flip-turn`,
    rules: {
      familia: `ida-vuelta`,
      aviso: `instantaneo`,
      cooldown: 3,
      ppArena: 9,
      velocidad: 620,
      alcance: 110,
      radio: 16
    },
    roles: [`contacto`, `carga`, `escape`]
  },
  Sa = {
    id: `icy-wind`,
    rules: {
      familia: `viento-hielo`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 10,
      // Stage rebalance: 2 charges; each one comes back in recargaS
      cargas: 2,
      recargaS: 6.08,
      radio: 125
    },
    roles: [`area`, `control`, `peel`]
  },
  Ca = {
    id: `bulldoze`,
    rules: {
      familia: `terratemblor`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 10,
      // Stage rebalance: 2 charges; each one comes back in recargaS
      cargas: 2,
      recargaS: 6.08,
      radio: 70
    },
    roles: [`area`, `control`, `peel`]
  },
  wa = {
    id: `rock-tomb`,
    rules: {
      familia: `tumba-rocas`,
      aviso: `instantaneo`,
      cooldown: 4,
      ppArena: 10,
      // Stage rebalance: 2 charges; each one comes back in recargaS
      cargas: 2,
      recargaS: 6.17,
      alcance: 180,
      radio: 52
    },
    roles: [`area`, `control`, `peel`]
  },
  Ta = {
    id: `flame-charge`,
    rules: {
      familia: `carga`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: .8,
      cargas: 2,
      recargaS: 3.5,
      ppArena: 8,
      velocidad: 600,
      alcance: 130
    },
    roles: [`contacto`, `carga`, `potenciador`]
  },
  Ea = {
    id: `aerial-ace`,
    rules: {
      familia: `golpe-aereo`,
      aviso: `instantaneo`,
      familiaCd: `carga`,
      cooldown: 3,
      ppArena: 8,
      alcance: 110
    },
    roles: [`contacto`, `carga`]
  },
  Da = {
    id: `bounce`,
    rules: {
      familia: `plancha`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 4.5,
      ppArena: 6,
      alcance: 150,
      radio: 40,
      paralizar: .3
    },
    roles: [`area`, `carga`, `control`]
  },
  Oa = {
    id: `phantom-force`,
    rules: {
      familia: `golpe-fantasma`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 6,
      ppArena: 6,
      alcance: 200,
      radio: 40
    },
    roles: [`contacto`, `carga`, `agarre`]
  },
  ka = {
    id: `mach-punch`,
    rules: {
      familia: `puño`,
      aviso: `instantaneo`,
      familiaCd: `puño`,
      cooldown: 1.5,
      ppArena: 16,
      alcance: 58,
      radio: 16
    },
    roles: [`contacto`, `carga`]
  },
  Aa = {
    id: `high-jump-kick`,
    rules: {
      familia: `patada`,
      avisoSegundos: .39,
      familiaCd: [`carga`, `patada`],
      cooldown: 5,
      ppArena: 5,
      alcance: 190,
      radio: 34
    },
    roles: [`contacto`, `carga`]
  },
  ja = {
    id: `scary-face`,
    rules: {
      familia: `susto`,
      aviso: `corto`,
      // Stage rebalance: cooldown 6 → 7.33 so the stage change can stack
      cooldown: 7.33,
      ppArena: 6,
      radio: 90,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`control`, `peel`]
  },
  Ma = {
    id: `electroweb`,
    rules: {
      familia: `electrotela`,
      aviso: `corto`,
      cooldown: 4.5,
      ppArena: 8,
      // Stage rebalance: 2 charges; each one comes back in recargaS
      cargas: 2,
      recargaS: 6.08,
      alcance: 200,
      radio: 44
    },
    roles: [`area`, `control`, `peel`]
  },
  Na = {
    id: `string-shot`,
    rules: {
      familia: `seda`,
      avisoSegundos: .14,
      // Stage rebalance: cooldown 5 → 7.33 so the stage change can stack
      cooldown: 7.33,
      ppArena: 8,
      velocidad: 760,
      alcance: 130,
      radio: 14,
      duracion: .45,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`, `peel`]
  },
  Pa = {
    id: `stun-spore`,
    rules: {
      familia: `polvo`,
      avisoSegundos: .3,
      cooldown: 8,
      ppArena: 5,
      alcance: 170,
      radio: 40,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`zona`, `control`]
  },
  Fa = {
    id: `stone-edge`,
    rules: {
      familia: `roca-afilada`,
      aviso: `corto`,
      cooldown: 3.5,
      ppArena: 6,
      alcance: 150,
      radio: 13
    },
    roles: [`area`]
  },
  Ia = {
    id: `close-combat`,
    rules: {
      familia: `bocajarro`,
      aviso: `corto`,
      familiaCd: [`carga`, `puño`],
      cooldown: 4.5,
      ppArena: 5,
      alcance: 58,
      radio: 16
    },
    roles: [`contacto`]
  },
  La = {
    id: `megahorn`,
    rules: {
      familia: `megacuerno`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 3.8,
      ppArena: 6,
      velocidad: 620,
      alcance: 110,
      radio: 12
    },
    roles: [`contacto`, `carga`]
  },
  Ra = {
    id: `brave-bird`,
    rules: {
      familia: `pajaro-osado`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 4.5,
      ppArena: 6,
      velocidad: 700,
      alcance: 190,
      retroceso: 1 / 3
    },
    roles: [`contacto`, `carga`]
  },
  za = {
    id: `hurricane`,
    rules: {
      familia: `tornado`,
      aviso: `corto`,
      cooldown: 4.5,
      ppArena: 5,
      velocidad: 360,
      alcance: 200,
      radio: 34,
      confundir: .3
    },
    roles: [`proyectil`, `control`, `peel`]
  },
  Ba = {
    id: `heat-wave`,
    rules: {
      familia: `onda-ignea`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 6,
      radio: 130,
      quemar: .1
    },
    roles: [`area`]
  },
  Va = {
    id: `energy-ball`,
    rules: {
      familia: `proyectil`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 8,
      velocidad: 620,
      giro: 0,
      alcance: 260,
      bajar: {
        stat: `defensaEspecial`,
        etapas: -1,
        prob: .1
      }
    },
    roles: [`proyectil`]
  },
  Ha = {
    id: `psyshock`,
    rules: {
      familia: `proyectil`,
      aviso: `corto`,
      cooldown: 3.5,
      ppArena: 8,
      velocidad: 760,
      giro: 0,
      alcance: 220
    },
    roles: [`proyectil`]
  },
  Ua = {
    id: `focus-blast`,
    rules: {
      familia: `onda-certera`,
      aviso: `corto`,
      cooldown: 5,
      ppArena: 5,
      velocidad: 520,
      alcance: 240,
      radio: 55,
      // Official: 10% (it was 30% until the stats rework)
      bajar: {
        stat: `defensaEspecial`,
        etapas: -1,
        prob: .1
      }
    },
    roles: [`proyectil`]
  },
  Wa = {
    id: `earth-power`,
    rules: {
      familia: `tierra-viva`,
      aviso: `largo`,
      cooldown: 3.5,
      ppArena: 8,
      alcance: 180,
      radio: 45,
      bajar: {
        stat: `defensaEspecial`,
        etapas: -1,
        prob: .1
      }
    },
    roles: [`area`]
  },
  Ga = {
    id: `aura-sphere`,
    rules: {
      familia: `esfera-aural`,
      aviso: `corto`,
      cooldown: 2.4,
      ppArena: 8,
      velocidad: 600,
      alcance: 280
    },
    roles: [`proyectil`]
  },
  Ka = {
    id: `tackle`,
    rules: {
      familia: `placaje`,
      aviso: `corto`,
      cooldown: .7,
      ppArena: 24,
      cargas: 2,
      recargaS: 3.5,
      alcance: 18,
      radio: 15
    },
    roles: [`contacto`]
  },
  qa = {
    id: `scratch`,
    rules: {
      familia: `zarpazo`,
      aviso: `instantaneo`,
      cooldown: 1.4,
      ppArena: 24
    },
    roles: [`contacto`]
  },
  Ja = {
    id: `water-gun`,
    rules: {
      familia: `disparo`,
      aviso: `instantaneo`,
      cooldown: .45,
      ppArena: 25,
      cargas: 3,
      recargaS: 6,
      velocidad: 640,
      alcance: 210,
      radio: 8
    },
    roles: [`proyectil`]
  },
  Ya = {
    id: `ember`,
    rules: {
      familia: `disparo`,
      aviso: `instantaneo`,
      cooldown: .6,
      ppArena: 25,
      cargas: 2,
      recargaS: 4,
      velocidad: 560,
      alcance: 200,
      radio: 8,
      quemar: .1
    },
    roles: [`proyectil`]
  },
  Xa = {
    id: `thunder-shock`,
    rules: {
      familia: `disparo`,
      aviso: `instantaneo`,
      cooldown: .6,
      ppArena: 30,
      cargas: 2,
      recargaS: 4.5,
      velocidad: 1e3,
      alcance: 220,
      radio: 7,
      paralizar: .1
    },
    roles: [`proyectil`]
  },
  Za = {
    id: `vine-whip`,
    rules: {
      familia: `latigo-cepa`,
      aviso: `corto`,
      cooldown: 2.4,
      ppArena: 25,
      alcance: 120,
      radio: 9
    },
    roles: [`contacto`, `control`]
  },
  Qa = {
    id: `fury-swipes`,
    rules: {
      familia: `zarpazo`,
      aviso: `instantaneo`,
      cooldown: 2.6,
      ppArena: 15
    },
    roles: [`contacto`]
  },
  $a = {
    id: `peck`,
    rules: {
      familia: `picotazo`,
      aviso: `instantaneo`,
      cooldown: 1,
      ppArena: 35,
      cargas: 2,
      recargaS: 3,
      alcance: 22,
      radio: 10
    },
    roles: [`contacto`]
  },
  eo = {
    id: `bubble`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      // Stage rebalance: cooldown 1.2 → 3.08 so the stage change can stack
      cooldown: 3.08,
      ppArena: 30,
      // Stage rebalance: 1 charge (it had 2, recargaS 5)
      velocidad: 300,
      alcance: 200,
      radio: 12
    },
    roles: [`proyectil`, `control`]
  },
  to = {
    id: `growl`,
    rules: {
      familia: `cono-etapa`,
      aviso: `corto`,
      // Stage rebalance: cooldown 7 → 7.33 so the stage change can stack
      cooldown: 7.33,
      ppArena: 40,
      radio: 100,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`control`]
  },
  no = {
    id: `tail-whip`,
    rules: {
      familia: `cono-etapa`,
      aviso: `corto`,
      // Stage rebalance: cooldown 7 → 7.33 so the stage change can stack
      cooldown: 7.33,
      ppArena: 30,
      radio: 100,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`control`]
  },
  ro = {
    id: `bind`,
    rules: {
      familia: `atadura`,
      aviso: `corto`,
      cooldown: 7,
      ppArena: 20,
      // Reach +50%, the same as its table in index.js
      alcance: 33,
      radio: 14
    },
    roles: [`contacto`, `control`]
  },
  io = {
    id: `bite`,
    rules: {
      familia: `mordida`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 16,
      alcance: 24,
      radio: 18,
      amedrentar: .3
    },
    roles: [`contacto`]
  },
  ao = {
    id: `confusion`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 1.4,
      ppArena: 25,
      cargas: 2,
      recargaS: 4,
      velocidad: 700,
      alcance: 210,
      radio: 10,
      confundir: .1
    },
    roles: [`proyectil`]
  },
  oo = {
    id: `hypnosis`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 9,
      ppArena: 4,
      velocidad: 240,
      alcance: 200,
      radio: 18,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`]
  },
  so = {
    id: `leer`,
    rules: {
      familia: `cono-etapa`,
      aviso: `corto`,
      // Stage rebalance: cooldown 7 → 7.33 so the stage change can stack
      cooldown: 7.33,
      ppArena: 30,
      radio: 110,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`control`]
  },
  co = {
    id: `swift`,
    rules: {
      familia: `disparo`,
      aviso: `instantaneo`,
      cooldown: 1.2,
      ppArena: 20,
      cargas: 2,
      recargaS: 4,
      velocidad: 950,
      alcance: 220,
      radio: 16
    },
    roles: [`proyectil`]
  },
  lo = {
    id: `poison-powder`,
    rules: {
      familia: `polvo`,
      avisoSegundos: .3,
      cooldown: 7,
      ppArena: 8,
      alcance: 170,
      radio: 40,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`zona`]
  },
  uo = {
    id: `double-kick`,
    rules: {
      familia: `patada`,
      aviso: `instantaneo`,
      cooldown: 1.8,
      ppArena: 30
    },
    roles: [`contacto`]
  },
  fo = {
    id: `wing-attack`,
    rules: {
      familia: `picotazo`,
      aviso: `corto`,
      cooldown: 1.6,
      ppArena: 35,
      alcance: 26,
      radio: 18
    },
    roles: [`contacto`]
  },
  po = {
    id: `bubble-beam`,
    rules: {
      familia: `haz`,
      aviso: `corto`,
      cooldown: 2.8,
      ppArena: 20,
      velocidad: 1500,
      alcance: 220,
      radio: 11,
      bajar: {
        stat: `velocidad`,
        etapas: -1,
        prob: .1,
        // Chance drops of 20% or less last «media» (they were 4 s)
        segundos: DURACION_ETAPA.media
      }
    },
    roles: [`rayo`]
  },
  mo = {
    id: `aurora-beam`,
    rules: {
      familia: `haz`,
      aviso: `corto`,
      cooldown: 2.8,
      ppArena: 20,
      velocidad: 2200,
      alcance: 240,
      radio: 9,
      bajar: {
        stat: `ataque`,
        etapas: -1,
        prob: .1,
        // Chance drops of 20% or less last «media» (they were 4 s)
        segundos: DURACION_ETAPA.media
      }
    },
    roles: [`rayo`]
  },
  ho = {
    id: `karate-chop`,
    rules: {
      familia: `placaje`,
      aviso: `corto`,
      cooldown: 1.2,
      ppArena: 25,
      cargas: 2,
      recargaS: 4,
      alcance: 20,
      radio: 16
    },
    roles: [`contacto`]
  },
  go = {
    id: `low-kick`,
    rules: {
      familia: `patada`,
      aviso: `corto`,
      cooldown: 1.6,
      ppArena: 20,
      amedrentar: .3,
      // Power from the foe's weight (basics.js poderPorPeso)
      poderPorPeso: !0
    },
    roles: [`contacto`]
  },
  _o = {
    id: `astonish`,
    rules: {
      familia: `placaje`,
      aviso: `instantaneo`,
      cooldown: 1.1,
      ppArena: 25,
      cargas: 2,
      recargaS: 4,
      alcance: 22,
      radio: 18,
      amedrentar: .3
    },
    roles: [`contacto`]
  },
  vo = {
    id: `absorb`,
    rules: {
      familia: `drenaje`,
      avisoSegundos: .3,
      cooldown: 1.8,
      ppArena: 25,
      alcance: 150,
      radio: 18,
      drenar: .5
    },
    roles: [`proyectil`, `sosten`]
  },
  yo = {
    id: `mud-slap`,
    rules: {
      familia: `disparo`,
      aviso: `instantaneo`,
      cooldown: 1.4,
      ppArena: 20,
      cargas: 2,
      recargaS: 6,
      velocidad: 600,
      alcance: 180,
      radio: 10
    },
    roles: [`proyectil`]
  },
  bo = {
    id: `smog`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 1.6,
      ppArena: 20,
      velocidad: 340,
      alcance: 190,
      radio: 16,
      envenenar: .4
    },
    roles: [`proyectil`]
  },
  xo = {
    id: `twister`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 1.5,
      ppArena: 20,
      velocidad: 480,
      alcance: 200,
      radio: 14,
      amedrentar: .2
    },
    roles: [`proyectil`]
  },
  So = {
    id: `pursuit`,
    rules: {
      familia: `picotazo`,
      aviso: `corto`,
      cooldown: 1.6,
      ppArena: 20,
      alcance: 22,
      radio: 14
    },
    roles: [`contacto`]
  },
  Co = {
    id: `bug-bite`,
    rules: {
      familia: `mordida`,
      aviso: `corto`,
      cooldown: 2,
      ppArena: 20,
      alcance: 22,
      radio: 16,
      // Longer lunge than the other bites (30): it fell short like Tackle. Reaches 70, like Bullet Punch
      pasoMordida: 48
    },
    roles: [`contacto`]
  },
  wo = {
    id: `metal-claw`,
    rules: {
      familia: `zarpazo`,
      aviso: `instantaneo`,
      cooldown: 1.3,
      ppArena: 30,
      subirPropio: {
        stat: `ataque`,
        etapas: 1,
        prob: .1,
        // Standard stage duration
        segundos: DURACION_ETAPA.baja
      }
    },
    roles: [`contacto`]
  },
  To = {
    id: `screech`,
    rules: {
      familia: `cono-etapa`,
      aviso: `corto`,
      // Stage rebalance: cooldown 9 → 7.33 so the stage change can stack
      cooldown: 7.33,
      ppArena: 20,
      radio: 100,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`control`]
  },
  Eo = {
    id: `charm`,
    rules: {
      familia: `cono-etapa`,
      aviso: `corto`,
      // Stage rebalance: cooldown 9 → 7.33 so the stage change can stack
      cooldown: 7.33,
      ppArena: 15,
      radio: 100,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`control`]
  },
  Do = {
    id: `sand-attack`,
    rules: {
      familia: `cono-etapa`,
      aviso: `corto`,
      cooldown: 8,
      ppArena: 15,
      radio: 100,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`control`]
  },
  Oo = {
    id: `supersonic`,
    rules: {
      familia: `estado`,
      avisoSegundos: .2,
      cooldown: 7,
      ppArena: 12,
      velocidad: 520,
      alcance: 200,
      radio: 16,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`]
  },
  ko = {
    id: `confuse-ray`,
    rules: {
      familia: `estado`,
      avisoSegundos: .26,
      cooldown: 8,
      ppArena: 6,
      velocidad: 480,
      alcance: 200,
      radio: 16,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`]
  },
  Ao = {
    id: `disable`,
    rules: {
      familia: `estado`,
      avisoSegundos: .22,
      cooldown: 8,
      ppArena: 6,
      velocidad: 480,
      alcance: 200,
      radio: 14,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`]
  },
  jo = {
    id: `poison-gas`,
    rules: {
      familia: `estado`,
      avisoSegundos: .26,
      cooldown: 7,
      ppArena: 15,
      velocidad: 340,
      alcance: 180,
      radio: 22,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`]
  },
  Mo = {
    familia: `potenciar`,
    avisoSegundos: .34,
    // Stage rebalance: cooldown 5 → 7.17 so the stage change can stack
    cooldown: 7.17,
    ppArena: 20,
    apoyo: !0,
    objetivo: `propio`,
    subir: [{
      stat: `defensa`,
      etapas: 1
    }]
  },
  No = [`potenciador`],
  Po = {
    id: `harden`,
    rules: Mo,
    roles: No
  },
  Fo = {
    id: `withdraw`,
    rules: Mo,
    roles: No
  },
  Io = {
    id: `defense-curl`,
    // Defense Curl: +1 to the streak of the attacks that build up (setStreak, curves.js)
    rules: {
      ...Mo,
      streakUp: 1
    },
    roles: No
  },
  Lo = {
    id: `growth`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .5,
      // Stage rebalance: cooldown 7 → 7.08 so the stage change can stack
      cooldown: 7.08,
      ppArena: 8,
      apoyo: !0,
      objetivo: `propio`,
      dobleConSol: !0,
      subir: [{
        stat: `ataque`,
        etapas: 1
      }, {
        stat: `ataqueEspecial`,
        etapas: 1
      }]
    },
    roles: [`potenciador`]
  },
  Ro = {
    id: `focus-energy`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .6,
      cooldown: 8,
      ppArena: 8,
      apoyo: !0,
      objetivo: `propio`,
      subir: [],
      enfocar: !0
    },
    roles: [`potenciador`]
  },
  zo = {
    id: `take-down`,
    rules: {
      familia: `doble-filo`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 3.5,
      ppArena: 10,
      velocidad: 680,
      alcance: 180,
      retroceso: 1 / 4
    },
    roles: [`contacto`, `carga`]
  },
  Bo = {
    id: `rollout`,
    rules: {
      familia: `carga`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 1.4,
      ppArena: 20,
      velocidad: 560,
      alcance: 150,
      // It raises the shared streak (streakHit, curves.js)
      buildsUp: !0
    },
    roles: [`contacto`, `carga`]
  },
  Vo = {
    id: `pound`,
    rules: {
      familia: `placaje`,
      aviso: `instantaneo`,
      cooldown: 1.1,
      ppArena: 35,
      cargas: 2,
      recargaS: 3.5,
      alcance: 18,
      radio: 16
    },
    roles: [`contacto`]
  },
  Ho = {
    id: `stomp`,
    rules: {
      familia: `placaje`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 20,
      alcance: 20,
      radio: 20,
      amedrentar: .3
    },
    roles: [`contacto`]
  },
  Uo = {
    id: `slam`,
    rules: {
      familia: `placaje`,
      aviso: `largo`,
      cooldown: 3,
      ppArena: 20,
      alcance: 30,
      radio: 22
    },
    roles: [`contacto`]
  },
  Wo = {
    id: `horn-attack`,
    rules: {
      familia: `picotazo`,
      aviso: `corto`,
      cooldown: 1.8,
      ppArena: 25,
      alcance: 28,
      radio: 12
    },
    roles: [`contacto`]
  },
  Go = {
    id: `slash`,
    rules: {
      familia: `zarpazo`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 20
    },
    roles: [`contacto`]
  },
  Ko = {
    id: `fury-attack`,
    rules: {
      familia: `zarpazo`,
      aviso: `instantaneo`,
      cooldown: 1.1,
      ppArena: 20,
      cargas: 2,
      recargaS: 2.2
    },
    roles: [`contacto`]
  },
  qo = {
    id: `double-slap`,
    rules: {
      familia: `zarpazo`,
      aviso: `instantaneo`,
      cooldown: 2,
      ppArena: 10
    },
    roles: [`contacto`]
  },
  Jo = {
    id: `rage`,
    rules: {
      familia: `placaje`,
      aviso: `instantaneo`,
      cooldown: 1.4,
      ppArena: 20,
      alcance: 20,
      radio: 16
    },
    roles: [`contacto`]
  },
  Yo = {
    id: `water-pulse`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 1.8,
      ppArena: 20,
      velocidad: 620,
      alcance: 210,
      radio: 14,
      confundir: .2
    },
    roles: [`proyectil`]
  },
  Xo = {
    id: `flame-wheel`,
    rules: {
      familia: `carga`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 1.6,
      ppArena: 25,
      velocidad: 600,
      alcance: 140,
      quemar: .1
    },
    roles: [`contacto`, `carga`]
  },
  Zo = {
    id: `spark`,
    rules: {
      familia: `voltio`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 1.8,
      ppArena: 20,
      velocidad: 640,
      alcance: 140,
      paralizar: .3
    },
    roles: [`contacto`, `carga`]
  },
  Qo = {
    id: `fire-fang`,
    rules: {
      familia: `mordida`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 15,
      alcance: 24,
      radio: 18,
      amedrentar: .1,
      quemar: .1
    },
    roles: [`contacto`]
  },
  $o = {
    id: `ice-fang`,
    rules: {
      familia: `mordida`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 15,
      alcance: 24,
      radio: 18,
      amedrentar: .1,
      congelar: .1
    },
    roles: [`contacto`]
  },
  es = {
    id: `thunder-fang`,
    rules: {
      familia: `mordida`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 15,
      alcance: 24,
      radio: 18,
      amedrentar: .1,
      paralizar: .1
    },
    roles: [`contacto`]
  },
  ts = {
    id: `zen-headbutt`,
    rules: {
      familia: `cabezazo`,
      aviso: `corto`,
      cooldown: 2.6,
      ppArena: 15,
      alcance: 20,
      radio: 16,
      amedrentar: .2
    },
    roles: [`contacto`, `control`]
  },
  ns = {
    id: `assurance`,
    rules: {
      familia: `picotazo`,
      aviso: `corto`,
      cooldown: 1.8,
      ppArena: 10,
      alcance: 26,
      radio: 15
    },
    roles: [`contacto`]
  },
  rs = {
    id: `fire-spin`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 15,
      velocidad: 480,
      alcance: 190,
      radio: 16
    },
    roles: [`proyectil`, `control`]
  },
  is = {
    id: `night-shade`,
    rules: {
      familia: `cascada`,
      aviso: `corto`,
      cooldown: 2,
      ppArena: 15,
      radio: 31,
      alcance: 240
    },
    roles: [`area`]
  },
  as = {
    id: `sludge`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 20,
      velocidad: 520,
      alcance: 200,
      radio: 14,
      envenenar: .3
    },
    roles: [`proyectil`]
  },
  os = {
    id: `ancient-power`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 2.6,
      ppArena: 10,
      velocidad: 540,
      alcance: 200,
      radio: 14,
      subirPropio: {
        stat: `todas`,
        etapas: 1,
        prob: .1,
        // Standard stage duration
        segundos: DURACION_ETAPA.baja
      }
    },
    roles: [`proyectil`]
  },
  ss = {
    id: `power-gem`,
    rules: {
      familia: `haz`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 20,
      velocidad: 2300,
      alcance: 245,
      radio: 9
    },
    roles: [`rayo`]
  },
  cs = {
    id: `silver-wind`,
    rules: {
      familia: `haz`,
      aviso: `corto`,
      cooldown: 2.8,
      ppArena: 10,
      velocidad: 1600,
      alcance: 220,
      radio: 12,
      subirPropio: {
        stat: `todas`,
        etapas: 1,
        prob: .1,
        // Standard stage duration
        segundos: DURACION_ETAPA.baja
      }
    },
    roles: [`rayo`]
  },
  ls = {
    id: `disarming-voice`,
    rules: {
      familia: `zumbido`,
      aviso: `corto`,
      cooldown: 1.8,
      ppArena: 15,
      radio: 118
    },
    roles: [`area`]
  },
  us = {
    id: `dragon-rage`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 2.4,
      ppArena: 10,
      velocidad: 600,
      alcance: 210,
      radio: 13
    },
    roles: [`proyectil`]
  },
  ds = {
    id: `dragon-breath`,
    rules: {
      familia: `haz`,
      aviso: `corto`,
      cooldown: 2.6,
      ppArena: 20,
      velocidad: 1300,
      alcance: 150,
      radio: 15,
      paralizar: .3
    },
    roles: [`rayo`]
  },
  fs = {
    id: `vacuum-wave`,
    rules: {
      familia: `disparo`,
      aviso: `instantaneo`,
      cooldown: 1.6,
      ppArena: 20,
      velocidad: 900,
      alcance: 180,
      radio: 11
    },
    roles: [`proyectil`]
  },
  ps = {
    id: `hex`,
    rules: {
      familia: `ola`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 15,
      velocidad: 380,
      alcance: 200,
      radio: 28
    },
    roles: [`proyectil`]
  },
  ms = {
    id: `extrasensory`,
    rules: {
      familia: `telequinesis`,
      aviso: `largo`,
      cooldown: 3,
      ppArena: 20,
      alcance: 220,
      radio: 30,
      amedrentar: .1
    },
    roles: [`area`, `control`]
  },
  hs = {
    id: `giga-drain`,
    rules: {
      familia: `drenaje`,
      avisoSegundos: .3,
      cooldown: 3.5,
      ppArena: 10,
      alcance: 180,
      radio: 26,
      drenar: .5
    },
    roles: [`proyectil`, `sosten`]
  },
  gs = {
    id: `charge-beam`,
    rules: {
      familia: `haz`,
      aviso: `corto`,
      cooldown: 2.6,
      ppArena: 15,
      velocidad: 2600,
      alcance: 230,
      radio: 8,
      subirPropio: {
        stat: `ataqueEspecial`,
        etapas: 1,
        prob: .7,
        // Standard stage duration
        segundos: DURACION_ETAPA.baja
      }
    },
    roles: [`rayo`]
  },
  _s = {
    id: `mud-shot`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 15,
      // Stage rebalance: 2 charges; each one comes back in recargaS
      cargas: 2,
      recargaS: 6.08,
      velocidad: 560,
      alcance: 200,
      radio: 13
    },
    roles: [`proyectil`]
  },
  vs = {
    id: `incinerate`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 15,
      velocidad: 580,
      alcance: 190,
      radio: 20
    },
    roles: [`proyectil`]
  },
  ys = {
    id: `mystical-fire`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 2.6,
      ppArena: 10,
      velocidad: 600,
      alcance: 210,
      radio: 13,
      bajar: {
        stat: `ataqueEspecial`,
        etapas: -1,
        prob: 1,
        // Standard stage duration
        segundos: DURACION_ETAPA.baja
      }
    },
    roles: [`proyectil`]
  },
  bs = {
    id: `sweet-kiss`,
    rules: {
      familia: `estado`,
      avisoSegundos: .24,
      cooldown: 8,
      ppArena: 10,
      velocidad: 420,
      alcance: 200,
      radio: 16,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`]
  },
  xs = {
    id: `cotton-spore`,
    rules: {
      familia: `polvo`,
      avisoSegundos: .26,
      cooldown: 9,
      ppArena: 10,
      alcance: 170,
      radio: 52,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`zona`, `control`]
  },
  Ss = {
    id: `mean-look`,
    rules: {
      familia: `estado`,
      avisoSegundos: .2,
      cooldown: 10,
      ppArena: 5,
      velocidad: 900,
      alcance: 220,
      radio: 12,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`]
  },
  Cs = {
    id: `spider-web`,
    rules: {
      familia: `estado`,
      avisoSegundos: .22,
      cooldown: 10,
      ppArena: 10,
      velocidad: 600,
      alcance: 190,
      radio: 14,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`]
  },
  ws = {
    id: `spikes`,
    rules: {
      familia: `trampa`,
      avisoSegundos: .2,
      cooldown: 14,
      ppArena: 4,
      alcance: 200,
      radio: 80,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`zona`]
  },
  Ts = {
    id: `present`,
    rules: {
      familia: `disparo`,
      avisoSegundos: .2,
      cooldown: 5,
      ppArena: 15,
      velocidad: 430,
      alcance: 190,
      radio: 12
    },
    roles: [`proyectil`]
  },
  Es = {
    id: `steel-wing`,
    rules: {
      familia: `tijera`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 12,
      alcance: 40,
      radio: 25,
      subirPropio: {
        stat: `defensa`,
        etapas: 1,
        prob: .1,
        // Standard stage duration
        segundos: DURACION_ETAPA.baja
      }
    },
    roles: [`contacto`]
  },
  Ds = {
    id: `iron-head`,
    rules: {
      familia: `cabezazo`,
      aviso: `corto`,
      cooldown: 2.6,
      ppArena: 10,
      alcance: 22,
      radio: 19,
      amedrentar: .3
    },
    roles: [`contacto`, `control`]
  },
  Os = {
    id: `cross-poison`,
    rules: {
      familia: `tijera`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 12,
      alcance: 38,
      radio: 22,
      envenenar: .1
    },
    roles: [`contacto`]
  },
  ks = {
    id: `feint-attack`,
    rules: {
      familia: `golpe-aereo`,
      aviso: `instantaneo`,
      familiaCd: `carga`,
      cooldown: 3,
      ppArena: 10,
      alcance: 80
    },
    roles: [`contacto`, `carga`]
  },
  As = {
    id: `fury-cutter`,
    rules: {
      familia: `zarpazo`,
      aviso: `instantaneo`,
      cooldown: 1.1,
      ppArena: 20,
      // It raises the shared streak (streakHit, curves.js)
      buildsUp: !0
    },
    roles: [`contacto`]
  },
  js = {
    id: `lunge`,
    rules: {
      familia: `carga`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 3.2,
      ppArena: 10,
      velocidad: 620,
      alcance: 120,
      bajar: {
        stat: `ataque`,
        etapas: -1,
        prob: 1,
        // Standard stage duration
        segundos: DURACION_ETAPA.baja
      }
    },
    roles: [`contacto`, `carga`, `control`]
  },
  Ms = {
    id: `rapid-spin`,
    rules: {
      familia: `barrido`,
      aviso: `instantaneo`,
      cooldown: 2.4,
      ppArena: 20,
      radio: 46
    },
    roles: [`contacto`, `potenciador`]
  },
  Ns = {
    id: `triple-kick`,
    rules: {
      familia: `patada`,
      aviso: `corto`,
      cooldown: 1.8,
      ppArena: 10
    },
    roles: [`contacto`]
  },
  Ps = {
    id: `rock-smash`,
    rules: {
      familia: `placaje`,
      aviso: `corto`,
      // Stage rebalance: cooldown 1.2 → 3.83 so the stage change can stack
      cooldown: 3.83,
      ppArena: 25,
      // Stage rebalance: 1 charge (it had 2, recargaS 4)
      alcance: 20,
      radio: 14,
      bajar: {
        stat: `defensa`,
        etapas: -1,
        prob: .5,
        // Standard stage duration
        segundos: DURACION_ETAPA.baja
      }
    },
    roles: [`contacto`]
  },
  Fs = {
    id: `dynamic-punch`,
    rules: {
      familia: `puño`,
      aviso: `largo`,
      cooldown: 5,
      ppArena: 5,
      alcance: 58,
      radio: 18,
      confundir: 1
    },
    roles: [`contacto`, `control`]
  },
  Is = {
    id: `cross-chop`,
    rules: {
      familia: `karate`,
      aviso: `largo`,
      cooldown: 4,
      ppArena: 5,
      alcance: 30,
      radio: 22
    },
    roles: [`contacto`]
  },
  Ls = {
    id: `reversal`,
    rules: {
      familia: `placaje`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 15,
      alcance: 24,
      radio: 16
    },
    roles: [`contacto`]
  },
  Rs = {
    id: `bullet-punch`,
    rules: {
      familia: `puño`,
      aviso: `instantaneo`,
      familiaCd: `puño`,
      cooldown: 1.5,
      ppArena: 16,
      alcance: 20,
      radio: 15
    },
    roles: [`contacto`, `carga`]
  },
  zs = {
    id: `hydro-pump`,
    rules: {
      familia: `haz`,
      aviso: `largo`,
      cooldown: 5,
      ppArena: 5,
      velocidad: 1500,
      alcance: 270,
      radio: 13
    },
    roles: [`rayo`]
  },
  Bs = {
    id: `aeroblast`,
    rules: {
      familia: `haz`,
      aviso: `largo`,
      cooldown: 5,
      ppArena: 5,
      velocidad: 2400,
      alcance: 280,
      radio: 14
    },
    roles: [`rayo`]
  },
  Vs = {
    id: `octazooka`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 2.8,
      ppArena: 10,
      velocidad: 640,
      alcance: 210,
      radio: 13
    },
    roles: [`proyectil`, `control`]
  },
  Hs = {
    id: `whirlpool`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 15,
      velocidad: 480,
      alcance: 190,
      radio: 16
    },
    roles: [`proyectil`, `control`]
  },
  Us = {
    id: `sacred-fire`,
    rules: {
      familia: `cascada`,
      aviso: `corto`,
      cooldown: 5,
      ppArena: 5,
      alcance: 220,
      radio: 46,
      quemar: .5
    },
    roles: [`area`, `zona`]
  },
  Ws = {
    id: `icicle-crash`,
    rules: {
      familia: `avalancha`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 6,
      alcance: 220,
      radio: 45,
      amedrentar: .3
    },
    roles: [`area`, `control`]
  },
  Gs = {
    id: `smack-down`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 12,
      velocidad: 620,
      alcance: 210,
      radio: 11
    },
    roles: [`proyectil`, `control`]
  },
  Ks = {
    id: `powder-snow`,
    rules: {
      familia: `viento-hielo`,
      aviso: `instantaneo`,
      cooldown: 1.6,
      ppArena: 16,
      radio: 100,
      congelar: .1
    },
    roles: [`area`]
  },
  qs = {
    id: `seed-bomb`,
    rules: {
      familia: `bomba`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 8,
      alcance: 220,
      radio: 36
    },
    roles: [`proyectil`]
  },
  Js = {
    id: `zap-cannon`,
    rules: {
      familia: `proyectil`,
      aviso: `largo`,
      cooldown: 6,
      ppArena: 5,
      velocidad: 470,
      alcance: 250,
      radio: 14,
      paralizar: 1
    },
    roles: [`proyectil`, `control`]
  },
  Ys = {
    id: `volt-switch`,
    rules: {
      familia: `proyectil`,
      aviso: `instantaneo`,
      cooldown: 3.2,
      ppArena: 10,
      velocidad: 1100,
      alcance: 200,
      radio: 8
    },
    roles: [`proyectil`, `escape`]
  },
  Xs = {
    id: `hidden-power`,
    rules: {
      familia: `proyectil`,
      aviso: `corto`,
      cooldown: 2,
      ppArena: 15,
      velocidad: 720,
      alcance: 230,
      radio: 9
    },
    roles: [`proyectil`]
  },
  Zs = {
    id: `hyper-voice`,
    rules: {
      familia: `zumbido`,
      aviso: `corto`,
      cooldown: 3.5,
      ppArena: 8,
      radio: 110
    },
    roles: [`area`]
  },
  Qs = {
    id: `future-sight`,
    rules: {
      familia: `telequinesis`,
      aviso: `corto`,
      cooldown: 6,
      ppArena: 5,
      alcance: 230,
      radio: 46
    },
    roles: [`area`, `zona`]
  },
  sbo = {
    id: `soft-boiled`,
    rules: {
      familia: `curacion`,
      cooldown: 30,
      ppArena: 4,
      curar: .5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  sdy = {
    id: `sunny-day`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 60,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  rdn = {
    id: `rain-dance`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 60,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  sst = {
    id: `sandstorm`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 60,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  snw = {
    id: `snowscape`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 60,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  etr = {
    id: `electric-terrain`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 60,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  gtr = {
    id: `grassy-terrain`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 60,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  ptr = {
    id: `psychic-terrain`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 60,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  trk = {
    id: `trick-room`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 30,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  wdr = {
    id: `wonder-room`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 30,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  mgr = {
    id: `magic-room`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 30,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  grv = {
    id: `gravity`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 30,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  dfg = {
    id: `defog`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 30,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  sdt = {
    id: `self-destruct`,
    rules: {
      familia: `chispazo`,
      aviso: `corto`,
      cooldown: 10,
      ppArena: 1,
      radio: 115
    },
    roles: [`area`]
  },
  xpl = {
    id: `explosion`,
    rules: {
      familia: `chispazo`,
      aviso: `corto`,
      cooldown: 10,
      ppArena: 1,
      radio: 150
    },
    roles: [`area`]
  },
  ldn = {
    id: `thief`,
    rules: {
      familia: `zarpazo`,
      aviso: `instantaneo`,
      cooldown: 4.2,
      ppArena: 24
    },
    roles: [`contacto`]
  },
  ant = {
    id: `covet`,
    rules: {
      familia: `placaje`,
      aviso: `corto`,
      cooldown: 4.2,
      ppArena: 24,
      alcance: 18,
      radio: 15
    },
    roles: [`contacto`]
  },
  trf = {
    id: `transform`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 10,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  fla = {
    id: `flash`,
    rules: {
      familia: `destello`,
      avisoSegundos: .35,
      cooldown: 20 / 3,
      ppArena: 8,
      revela: 8,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  $s = {
    id: `milk-drink`,
    rules: {
      familia: `curacion`,
      cooldown: 30,
      ppArena: 4,
      curar: .5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  ec = {
    id: `synthesis`,
    rules: {
      familia: `curacion`,
      cooldown: 30,
      ppArena: 4,
      curar: .5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  tc = {
    id: `morning-sun`,
    rules: {
      familia: `curacion`,
      cooldown: 30,
      ppArena: 4,
      curar: .5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  nc = {
    id: `moonlight`,
    rules: {
      familia: `curacion`,
      cooldown: 30,
      ppArena: 4,
      curar: .5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  $ = {
    costo: .5,
    baile: {
      aviso: .8,
      total: 1.05
    },
    golpes: [.08, .3, .48, .62, .72]
  },
  rc = {
    stat: `ataque`,
    etapas: z.max * 2
  };

function ic(e) {
  return Math.max(1, Math.floor(Math.max(0, e) * $.costo))
}

function ac(e, t, n) {
  return e > ic(t) && n < z.max
}
var uc = {
  distanciaMinima: 110,
  vidaMinima: .75
};

function dc(e, t, n, r) {
  return e >= uc.distanciaMinima && t >= n * uc.vidaMinima && r <= 0 && ac(t, n, r)
}
var fc = {
    id: `belly-drum`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: $.baile.aviso,
      cooldown: 16,
      ppArena: 2,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `ataque`,
        etapas: 12
      }]
    },
    roles: [`potenciador`]
  },
  pc = {
    id: `pain-split`,
    rules: {
      familia: `estado`,
      avisoSegundos: .26,
      cooldown: 20,
      ppArena: 4,
      velocidad: 520,
      alcance: 200,
      radio: 16,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`sosten`]
  },
  e1_rock = {
    id: `rock-polish`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .43,
      // Stage rebalance: cooldown 6 → 7.08 so the stage change can stack
      cooldown: 7.08,
      ppArena: 3,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `velocidad`,
        etapas: 2
      }]
    },
    roles: [`potenciador`, `escape`]
  },
  e1_work = {
    id: `work-up`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .5,
      // Stage rebalance: cooldown 7 → 7.08 so the stage change can stack
      cooldown: 7.08,
      ppArena: 8,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `ataque`,
        etapas: 1
      }, {
        stat: `ataqueEspecial`,
        etapas: 1
      }]
    },
    roles: [`potenciador`]
  },
  e1_sharp = {
    id: `sharpen`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .53,
      // Stage rebalance: cooldown 5 → 7 so the stage change can stack
      cooldown: 7,
      ppArena: 20,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `ataque`,
        etapas: 1
      }]
    },
    roles: [`potenciador`]
  },
  e1_medi = {
    id: `meditate`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .64,
      // Stage rebalance: cooldown 5 → 6.92 so the stage change can stack
      cooldown: 6.92,
      ppArena: 20,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `ataque`,
        etapas: 1
      }]
    },
    roles: [`potenciador`]
  },
  e1_amne = {
    id: `amnesia`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .6,
      // Stage rebalance: cooldown 6 → 7 so the stage change can stack
      cooldown: 7,
      ppArena: 3,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `defensaEspecial`,
        etapas: 2
      }]
    },
    roles: [`potenciador`]
  },
  e1_acid = {
    id: `acid-armor`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .6,
      // Stage rebalance: cooldown 6 → 7 so the stage change can stack
      cooldown: 7,
      ppArena: 3,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `defensa`,
        etapas: 2
      }]
    },
    roles: [`potenciador`]
  },
  e1_barr = {
    id: `barrier`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .2,
      // Stage rebalance: cooldown 6 → 7.33 so the stage change can stack
      cooldown: 7.33,
      ppArena: 3,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `defensa`,
        etapas: 2
      }]
    },
    roles: [`potenciador`]
  },
  e1_drag = {
    id: `dragon-dance`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .53,
      // Stage rebalance: cooldown 6 → 7 so the stage change can stack
      cooldown: 7,
      ppArena: 3,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `ataque`,
        etapas: 1
      }, {
        stat: `velocidad`,
        etapas: 1
      }]
    },
    roles: [`potenciador`]
  },
  e1_plot = {
    id: `nasty-plot`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .5,
      // Stage rebalance: cooldown 6 → 7.08 so the stage change can stack
      cooldown: 7.08,
      ppArena: 3,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `ataqueEspecial`,
        etapas: 2
      }]
    },
    roles: [`potenciador`]
  },
  e1_quiv = {
    id: `quiver-dance`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .7,
      // Stage rebalance: cooldown 9 → 6.92 so the stage change can stack
      cooldown: 6.92,
      ppArena: 3,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `ataqueEspecial`,
        etapas: 1
      }, {
        stat: `defensaEspecial`,
        etapas: 1
      }, {
        stat: `velocidad`,
        etapas: 1
      }]
    },
    roles: [`potenciador`]
  },
  e1_shell = {
    id: `shell-smash`,
    rules: {
      familia: `potenciar`,
      avisoSegundos: .33,
      cooldown: 18,
      ppArena: 2,
      apoyo: !0,
      objetivo: `propio`,
      subir: [{
        stat: `ataque`,
        etapas: 2
      }, {
        stat: `ataqueEspecial`,
        etapas: 2
      }, {
        stat: `velocidad`,
        etapas: 2
      }, {
        stat: `defensa`,
        etapas: -1
      }, {
        stat: `defensaEspecial`,
        etapas: -1
      }]
    },
    roles: [`potenciador`]
  },
  e2_splash = {
    id: `splash`,
    rules: {
familia: `estado`,
      aviso: `corto`,
      apoyo: !0,
      objetivo: `propio`,
      cooldown: 1,
      ppArena: 30
    },
    roles: [`apoyo`]
  },
  e2_cut = {
    id: `cut`,
    rules: {
familia: `zarpazo`,
      aviso: `corto`,
      cooldown: 1.5,
      ppArena: 20
    },
    roles: [`contacto`]
  },
  e2_str = {
    id: `strength`,
    rules: {
familia: `placaje`,
      aviso: `corto`,
      alcance: 40,
      radio: 16,
      empuje: 110,
      cooldown: 2.5,
      ppArena: 10
    },
    roles: [`contacto`]
  },
  e2_punch = {
    id: `mega-punch`,
    rules: {
      familia: `puño`,
      aviso: `largo`,
      alcance: 70,
      radio: 16,
      cooldown: 2,
      ppArena: 10
    },
    roles: [`contacto`]
  },
  e2_leaf = {
    id: `leaf-blade`,
    rules: {
      familia: `tijera`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 8,
      alcance: 40,
      radio: 26
    },
    roles: [`contacto`]
  },
  e2_brutal = {
    id: `brutal-swing`,
    rules: {
familia: `tijera`,
      aviso: `corto`,
      radio: 50,
      cooldown: 4.5,
      ppArena: 8
    },
    roles: [`area`]
  },
  e2_egg = {
    id: `egg-bomb`,
    rules: {
      familia: `bomba`,
      aviso: `corto`,
      alcance: 220,
      radio: 28,
      cooldown: 4,
      ppArena: 6
    },
    roles: [`proyectil`, `zona`]
  },
  e2_mkick = {
    id: `mega-kick`,
    rules: {
familia: `patada`,
      aviso: `largo`,
      cooldown: 3,
      ppArena: 5
    },
    roles: [`contacto`]
  },
  e2_jump = {
    id: `jump-kick`,
    rules: {
      familia: `patada`,
      aviso: `corto`,
      familiaCd: [`carga`, `patada`],
      alcance: 130,
      radio: 28,
      cooldown: 4,
      ppArena: 5
    },
    roles: [`contacto`, `carga`]
  },
  e2_roll = {
    id: `rolling-kick`,
    rules: {
familia: `patada`,
      aviso: `corto`,
      radio: 50,
      alzarProb: .3,
      cooldown: 4,
      ppArena: 10
    },
    roles: [`area`]
  },
  e2_fang = {
    id: `hyper-fang`,
    rules: {
familia: `mordida`,
      aviso: `corto`,
      alcance: 18,
      radio: 16,
      alzarProb: .1,
      cooldown: 3,
      ppArena: 12
    },
    roles: [`contacto`]
  },
  e2_dizzy = {
    id: `dizzy-punch`,
    rules: {
      familia: `puño`,
      aviso: `largo`,
      alcance: 34,
      radio: 24,
      confundir: .2,
      cooldown: 3,
      ppArena: 8
    },
    roles: [`contacto`]
  },
  e2_leech = {
    id: `leech-life`,
    rules: {
      familia: `placaje`,
      aviso: `corto`,
      alcance: 40,
      radio: 16,
      drenar: .5,
      cooldown: 5,
      ppArena: 6
    },
    roles: [`contacto`]
  },
  e2_volt = {
    id: `volt-tackle`,
    rules: {
      familia: `voltio`,
      aviso: `corto`,
      familiaCd: `carga`,
      velocidad: 900,
      alcance: 116,
      retroceso: 1 / 3,
      paralizar: .1,
      cooldown: 4.5,
      ppArena: 6
    },
    roles: [`contacto`, `carga`]
  },
  e2_sonic = {
    id: `sonic-boom`,
    rules: {
familia: `zumbido`,
      aviso: `corto`,
      radio: 118,
      // every hit ends up at 40 % (catalog scale): 50 takes off 20 HP
      danoFijo: 50,
      cooldown: 2.5,
      ppArena: 12
    },
    roles: [`area`]
  },
  e3_bclub = {
    id: `bone-club`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      velocidad: 560,
      alcance: 220,
      radio: 14,
      alzarProb: .1,
      cooldown: 3.5,
      ppArena: 10
    },
    roles: [`proyectil`]
  },
  e3_twin = {
    id: `twineedle`,
    rules: {
      familia: `aguijon`,
      aviso: `instantaneo`,
      velocidad: 760,
      alcance: 160,
      radio: 7,
      envenenar: .2,
      cooldown: 4,
      ppArena: 14
    },
    roles: [`proyectil`]
  },
  e3_bmer = {
    id: `bonemerang`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      alcance: 160,
      radio: 16,
      cooldown: 6,
      ppArena: 8
    },
    roles: [`proyectil`]
  },
  e3_comet = {
    id: `comet-punch`,
    rules: {
      familia: `puño`,
      aviso: `instantaneo`,
      cooldown: 4.4,
      ppArena: 15
    },
    roles: [`contacto`]
  },
  e3_pin = {
    id: `pin-missile`,
    rules: {
      familia: `aguijon`,
      aviso: `instantaneo`,
      velocidad: 900,
      alcance: 175,
      radio: 5,
      cooldown: 4.8,
      ppArena: 14
    },
    roles: [`proyectil`]
  },
  e3_icicle = {
    id: `icicle-spear`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 4.8,
      ppArena: 15,
      velocidad: 660,
      alcance: 210,
      radio: 8
    },
    roles: [`proyectil`]
  },
  e3_spike = {
    id: `spike-cannon`,
    rules: {
      familia: `esquirla`,
      aviso: `instantaneo`,
      velocidad: 900,
      alcance: 200,
      radio: 9,
      origenAzar: 14,
      cooldown: 4.8,
      ppArena: 14
    },
    roles: [`proyectil`]
  },
  e3_rblast = {
    id: `rock-blast`,
    rules: {
      familia: `lanzarrocas`,
      aviso: `corto`,
      alcance: 190,
      radio: 24,
      cooldown: 20 / 3,
      ppArena: 10
    },
    roles: [`proyectil`, `zona`]
  },
  e3_barr = {
    id: `barrage`,
    rules: {
      familia: `bomba`,
      aviso: `corto`,
      alcance: 190,
      radio: 24,
      cooldown: 5.2,
      ppArena: 12
    },
    roles: [`proyectil`, `zona`]
  },
  e3_sbone = {
    id: `shadow-bone`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      velocidad: 560,
      alcance: 220,
      radio: 14,
      bajar: {
        stat: `defensa`,
        etapas: -1,
        prob: .2
      },
      cooldown: 3.5,
      ppArena: 8
    },
    roles: [`proyectil`]
  },
  e4_glare = {
    id: `glare`,
    rules: {
      familia: `susto`,
      aviso: `corto`,
      cooldown: 8,
      ppArena: 6,
      radio: 90,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`control`]
  },
  e4_sing = {
    id: `sing`,
    rules: {
      familia: `susto`,
      aviso: `corto`,
      cooldown: 9,
      ppArena: 4,
      radio: 80,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`control`]
  },
  e4_lkiss = {
    id: `lovely-kiss`,
    rules: {
      familia: `estado`,
      avisoSegundos: .26,
      cooldown: 9,
      ppArena: 4,
      velocidad: 280,
      alcance: 200,
      radio: 18,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`]
  },
  e4_slack = {
    id: `slack-off`,
    rules: {
      familia: `curacion`,
      cooldown: 30,
      ppArena: 4,
      curar: .5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  e4_smoke = {
    id: `smokescreen`,
    rules: {
      familia: `estado`,
      avisoSegundos: .26,
      cooldown: 8,
      ppArena: 15,
      velocidad: 280,
      alcance: 200,
      radio: 18,
      apoyo: !0,
      objetivo: `rival`
    },
    roles: [`control`]
  },
  e4_kin = {
    id: `kinesis`,
    rules: {
      familia: `estado`,
      aviso: `largo`,
      cooldown: 8,
      ppArena: 15,
      alcance: 160,
      radio: 36,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`control`]
  },
  e4_dteam = {
    id: `double-team`,
    rules: {
      familia: `potenciar`,
      aviso: `instantaneo`,
      cooldown: 25 / 3,
      ppArena: 10,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`movilidad`]
  },
  e4_rest = {
    id: `rest`,
    rules: {
      familia: `curacion`,
      cooldown: 60,
      ppArena: 2,
      curar: 1,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  e5_seismic = {
    id: `seismic-toss`,
    rules: {
      familia: `terremoto`,
      aviso: `largo`,
      cooldown: 5,
      ppArena: 10,
      radio: 80,
      danoFijo: `nivel`
    },
    roles: [`zona`]
  },
  e5_pwave = {
    id: `psywave`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 10,
      velocidad: 520,
      alcance: 160,
      radio: 16
    },
    roles: [`proyectil`]
  },
  e5_sfang = {
    id: `super-fang`,
    rules: {
      familia: `mordida`,
      aviso: `largo`,
      cooldown: 6,
      ppArena: 8,
      alcance: 14,
      radio: 16,
      cargaMordida: .75,
      danoFijo: `mitadVida`
    },
    roles: [`contacto`]
  },
  e5_flail = {
    id: `flail`,
    rules: {
      familia: `zarpazo`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 10
    },
    roles: [`contacto`]
  },
  e5_payday = {
    id: `pay-day`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 7.2,
      ppArena: 10,
      velocidad: 600,
      alcance: 210,
      radio: 13
    },
    roles: [`proyectil`]
  },
  e5_thrash = {
    id: `thrash`,
    rules: {
      familia: `embestida`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 4,
      ppArena: 6,
      velocidad: 600,
      alcance: 120
    },
    roles: [`contacto`, `carga`]
  },
  e5_petal = {
    id: `petal-dance`,
    rules: {
      familia: `susto`,
      aviso: `corto`,
      cooldown: 6,
      ppArena: 6,
      radio: 50
    },
    roles: [`zona`]
  },
  e5_dream = {
    id: `dream-eater`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 8,
      alcance: 200,
      radio: 16,
      drenar: .5
    },
    roles: [`proyectil`, `sosten`]
  },
  e5_sky = {
    id: `sky-attack`,
    rules: {
      familia: `pajaro-osado`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 6,
      ppArena: 5,
      velocidad: 850,
      alcance: 300,
      critico: .25,
      alzarProb: .3
    },
    roles: [`contacto`, `carga`]
  },
  e5_meteor = {
    id: `meteor-assault`,
    rules: {
      familia: `doble-filo`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 6,
      ppArena: 5,
      velocidad: 680,
      alcance: 220
    },
    roles: [`contacto`, `carga`]
  },
  e5_pstrike = {
    id: `psystrike`,
    rules: {
      familia: `onda-certera`,
      aviso: `corto`,
      cooldown: 3.5,
      ppArena: 8,
      velocidad: 200,
      alcance: 300,
      // blast radius on arrival or impact (like Aura Sphere, 55)
      radio: 50
    },
    roles: [`proyectil`]
  },
  e5_focus = {
    id: `focus-punch`,
    rules: {
      familia: `puño`,
      avisoSegundos: .9,
      cooldown: 7,
      ppArena: 5,
      alcance: 58,
      radio: 20
    },
    roles: [`contacto`]
  },
  e5_bide = {
    id: `bide`,
    rules: {
      familia: `proteccion`,
      aviso: `instantaneo`,
      cooldown: 8,
      ppArena: 5,
      alcance: 180
    },
    roles: [`contacto`]
  },
  e5_perish = {
    id: `perish-song`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 90,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`control`]
  },
  e5_mist = {
    id: `mist`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 60,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  e6_bonerush = {
    id: `bone-rush`,
    rules: {
      familia: `aguijon`,
      aviso: `corto`,
      velocidad: 560,
      alcance: 175,
      radio: 12,
      cooldown: 9.6,
      ppArena: 14
    },
    roles: [`proyectil`]
  },
  e6_endure = {
    id: `endure`,
    rules: {
      familia: `potenciar`,
      aviso: `instantaneo`,
      cooldown: 10,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`sosten`]
  },
  e6_nightmare = {
    id: `nightmare`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 6.5,
      ppArena: 8,
      alcance: 200,
      radio: 16
    },
    roles: [`proyectil`]
  },
  prRagingBull = {
    id: `raging-bull`,
    rules: {
      familia: `doble-filo`, aviso: `corto`, familiaCd: `carga`,
      cooldown: 4.5, ppArena: 6, velocidad: 720, alcance: 140
    },
    roles: [`contacto`, `carga`]
  },
  prLiquidation = {
    id: `liquidation`,
    rules: {
      familia: `carga`, aviso: `corto`, avisoSegundos: .4, familiaCd: `carga`,
      cooldown: 3, ppArena: 8, velocidad: 700, alcance: 140, radio: 16,
      bajar: { stat: `defensa`, etapas: -1, prob: .2 }
    },
    roles: [`contacto`, `carga`]
  },
  prWaveCrash = {
    id: `wave-crash`,
    rules: {
      familia: `carga`, aviso: `corto`, familiaCd: `carga`,
      cooldown: 4, ppArena: 6, velocidad: 640, alcance: 170, radio: 16,
      retroceso: 1 / 3
    },
    roles: [`contacto`, `carga`]
  },
  prAirCutter = {
    id: `air-cutter`,
    rules: {familia:`tajo`,aviso:`corto`,cooldown:2.4,ppArena:15,velocidad:700,alcance:200,radio:14},
    roles: [`proyectil`]
  },
  prArmThrust = {
    id: `arm-thrust`,
    rules: {familia: `puño`,aviso:`instantaneo`,cooldown:2.4,ppArena:10,alcance:40,radio:8},
    roles: [`contacto`]
  },
  prAttackOrder = {
    id: `attack-order`,
    rules: {familia:`enjambre`,aviso:`corto`,cooldown:3,ppArena:8,velocidad:560,alcance:200,radio:16},
    roles: [`proyectil`]
  },
  prBlastBurn = {
    id: `blast-burn`,
    rules: {familia:`hiperrayo`,avisoSegundos:.25,cooldown:7,ppArena:4,alcance:230,radio:58},
    roles: [`area`]
  },
  prBlazeKick = {
    id: `blaze-kick`,
    rules: {familia: `patada`,aviso:`corto`,cooldown:2.4,ppArena:10,quemar:.1},
    roles: [`contacto`]
  },
  prBulletSeed = {
    id: `bullet-seed`,
    rules: {familia:`disparo`,aviso:`corto`,cooldown:3.5,ppArena:15,velocidad:700,alcance:200,radio:7},
    roles: [`proyectil`]
  },
  prCharge = {
    id: `charge`,
    rules: {familia:`potenciar`,avisoSegundos:.5,cooldown:7.08/* was 8 */,ppArena:4,apoyo:!0,objetivo:`propio`,subir:[{stat:`defensaEspecial`,etapas:1}]},
    roles: [`potenciador`]
  },
  prCrushClaw = {
    id: `crush-claw`,
    rules: {familia:`zarpazo`,aviso:`corto`,cooldown:2.4,ppArena:10,bajar:{stat:`defensa`,etapas:-1,prob:.5,segundos:DURACION_ETAPA.baja}},
    roles: [`contacto`]
  },
  prDarkVoid = {
    id: `dark-void`,
    rules: {familia:`somnifero`,avisoSegundos:.6,cooldown:20,ppArena:3,alcance:200,radio:67,apoyo:!0,objetivo:`zona`},
    roles: [`zona`, `control`]
  },
  prDoomDesire = {
    id: `doom-desire`,
    rules: {familia:`telequinesis`,aviso:`corto`,cooldown:8,ppArena:4,alcance:230,radio:52},
    roles: [`area`, `zona`]
  },
  prDragonAscent = {
    id: `dragon-ascent`,
    rules: {familia:`vuelo`,aviso:`corto`,cooldown:7,ppArena:4,radio:48},
    roles: [`contacto`, `carga`, `escape`]
  },
  prDragonClaw = {
    id: `dragon-claw`,
    rules: {familia:`zarpazo`,aviso:`corto`,cooldown:2.2,ppArena:12},
    roles: [`contacto`]
  },
  prDrainingKiss = {
    id: `draining-kiss`,
    rules: {familia:`drenaje`,avisoSegundos:.3,cooldown:3,ppArena:10,alcance:170,radio:22,drenar:.75},
    roles: [`proyectil`, `sosten`]
  },
  prEruption = {
    id: `eruption`,
    rules: {familia:`terremoto`,avisoSegundos:.91,cooldown:9,ppArena:4,radio:64},
    roles: [`area`, `peel`]
  },
  prFacade = {
    id: `facade`,
    rules: {familia:`golpe-cuerpo`,aviso:`instantaneo`,familiaCd:`carga`,cooldown:3,ppArena:10,alcance:85,radio:40},
    roles: [`contacto`, `carga`]
  },
  prFlameBurst = {
    id: `flame-burst`,
    rules: {familia:`pirotecnia`,aviso:`corto`,cooldown:2.8,ppArena:10,velocidad:680,alcance:210,radio:35},
    roles: [`proyectil`]
  },
  prFrenzyPlant = {
    id: `frenzy-plant`,
    rules: {familia:`hiperrayo`,avisoSegundos:.82,cooldown:7,ppArena:4,velocidad:950,alcance:240,radio:14},
    roles: [`rayo`, `control`]
  },
  prHydroCannon = {
    id: `hydro-cannon`,
    rules: {familia:`hiperrayo`,avisoSegundos:.81,cooldown:7,ppArena:4,velocidad:950,alcance:250,radio:40},
    roles: [`proyectil`]
  },
  prIronDefense = {
    id: `iron-defense`,
    rules: {familia:`potenciar`,avisoSegundos:.5,cooldown:7.08/* was 6 */,ppArena:10,apoyo:!0,objetivo:`propio`,subir:[{stat:`defensa`,etapas:2}]},
    roles: [`potenciador`]
  },
  prJudgment = {
    id: `judgment`,
    rules: {familia:`avalancha`,aviso:`largo`,cooldown:6,ppArena:5,alcance:220,radio:80},
    roles: [`area`, `zona`]
  },
  prKnockOff = {
    id: `knock-off`,
    rules: {familia:`zarpazo`,aviso:`corto`,cooldown:3.6,ppArena:20},
    roles: [`contacto`]
  },
  prLusterPurge = {
    id: `luster-purge`,
    rules: {familia:`haz`,aviso:`largo`,cooldown:4.5,ppArena:6,velocidad:2600,alcance:260,radio:12,bajar:{stat:`defensaEspecial`,etapas:-1,prob:.5}},
    roles: [`rayo`]
  },
  prMagicalLeaf = {
    id: `magical-leaf`,
    rules: {familia:`hoja`,aviso:`corto`,cooldown:2.6,ppArena:10,alcance:150},
    roles: [`proyectil`]
  },
  prMagmaStorm = {
    id: `magma-storm`,
    rules: {familia:`tierra-viva`,avisoSegundos:.4,cooldown:8,ppArena:5,alcance:220,radio:36},
    roles: [`area`, `control`]
  },
  prMeteorMash = {
    id: `meteor-mash`,
    rules: {familia:`puño`,aviso:`corto`,cooldown:4,ppArena:8,alcance:58,radio:18,subirPropio:{stat:`ataque`,etapas:1,prob:.2,segundos:DURACION_ETAPA.media}},
    roles: [`contacto`]
  },
  prMistBall = {
    id: `mist-ball`,
    rules: {familia:`proyectil`,aviso:`corto`,cooldown:4.5,ppArena:6,velocidad:600,alcance:240,radio:12,bajar:{stat:`ataqueEspecial`,etapas:-1,prob:.5}},
    roles: [`proyectil`]
  },
  prNeedleArm = {
    id: `needle-arm`,
    rules: {familia:`zarpazo`,aviso:`corto`,cooldown:2.2,ppArena:12,alcance:46,radio:0,amedrentar:.3},
    roles: [`contacto`, `control`]
  },
  prOverheat = {
    id: `overheat`,
    rules: {familia:`haz`,avisoSegundos:.82,cooldown:6,ppArena:5,velocidad:950,alcance:210,radio:15},
    roles: [`rayo`]
  },
  prPayback = {
    id: `payback`,
    // revengeWindow: ×2 if it was hit less than these seconds ago (effects/hoenn-swipe.js; its chip: menores.fury)
    rules: {familia:`zarpazo`,aviso:`instantaneo`,cooldown:1.8,ppArena:20,revengeWindow:1.5},
    roles: [`contacto`]
  },
  prPoisonTail = {
    id: `poison-tail`,
    rules: {familia:`cola`,aviso:`instantaneo`,cooldown:1.6,ppArena:25,envenenar:.1},
    roles: [`contacto`]
  },
  prPounce = {
    id: `pounce`,
    rules: {familia:`plancha`,aviso:`corto`,familiaCd:`carga`,cooldown:3,ppArena:10,alcance:110,radio:28,bajar:{stat:`velocidad`,etapas:-1,prob:1,segundos:DURACION_ETAPA.baja}},
    roles: [`contacto`, `carga`, `control`]
  },
  prPsychoBoost = {
    id: `psycho-boost`,
    rules: {familia:`proyectil`,aviso:`largo`,cooldown:7,ppArena:4,velocidad:780,alcance:250,radio:13},
    roles: [`proyectil`]
  },
  prPsychoCut = {
    id: `psycho-cut`,
    rules: {familia:`proyectil`,aviso:`corto`,cooldown:2,ppArena:12,velocidad:700,alcance:300,radio:13},
    roles: [`proyectil`]
  },
  prRoarOfTime = {
    id: `roar-of-time`,
    rules: {familia:`hiperrayo`,avisoSegundos:.84,cooldown:7,ppArena:4,velocidad:1800,alcance:270,radio:15},
    roles: [`rayo`, `control`]
  },
  prRockWrecker = {
    id: `rock-wrecker`,
    rules: {familia:`hiperrayo`,avisoSegundos:.8,cooldown:7,ppArena:4,velocidad:900,alcance:240,radio:38},
    roles: [`proyectil`]
  },
  prSeedFlare = {
    id: `seed-flare`,
    rules: {familia:`terremoto`,avisoSegundos:.3,cooldown:4,ppArena:5,radio:45,bajar:{stat:`defensaEspecial`,etapas:-2,prob:.4}},
    roles: [`area`, `peel`]
  },
  prShadowForce = {
    id: `shadow-force`,
    rules: {familia:`golpe-fantasma`,aviso:`corto`,cooldown:10,ppArena:5,alcance:220,radio:44},
    roles: [`contacto`, `carga`, `escape`, `agarre`]
  },
  prShadowPunch = {
    id: `shadow-punch`,
    rules: {familia: `puño`,aviso:`corto`,cooldown:3,ppArena:10,alcance:104,radio:16},
    roles: [`contacto`]
  },
  prShockWave = {
    id: `shock-wave`,
    rules: {familia:`golpe-aereo`,aviso:`corto`,cooldown:2.4,ppArena:12,alcance:125},
    roles: [`proyectil`]
  },
  prSignalBeam = {
    id: `signal-beam`,
    rules: {familia:`haz`,aviso:`corto`,cooldown:2.9,ppArena:10,velocidad:2300,alcance:240,radio:10,confundir:.1},
    roles: [`rayo`]
  },
  prSkyUppercut = {
    id: `sky-uppercut`,
    rules: {familia:`puño`,aviso:`corto`,cooldown:3.5,ppArena:10,alcance:32,radio:18},
    roles: [`contacto`, `control`]
  },
  prSpacialRend = {
    id: `spacial-rend`,
    rules: {familia:`haz`,avisoSegundos:.32,cooldown:5,ppArena:5,velocidad:3e4,alcance:420,radio:7},
    roles: [`rayo`]
  },
  prStruggleBug = {
    id: `struggle-bug`,
    rules: {familia:`zumbido`,aviso:`corto`,cooldown:2.4,ppArena:12,radio:80,bajar:{stat:`ataqueEspecial`,etapas:-1,prob:1,segundos:DURACION_ETAPA.baja}},
    roles: [`area`, `control`]
  },
  prWaterSpout = {
    id: `water-spout`,
    rules: {familia:`tierra-viva`,avisoSegundos:.74,cooldown:9,ppArena:4,alcance:210,radio:66},
    roles: [`area`, `zona`]
  },
  prWoodHammer = {
    id: `wood-hammer`,
    rules: {familia:`golpe-cuerpo`,aviso:`largo`,familiaCd:`carga`,cooldown:4.5,ppArena:5,alcance:90,radio:42,retroceso:1/3},
    roles: [`contacto`, `carga`]
  },
  prYawn = {
    id: `yawn`,
    rules: {familia:`estado`,avisoSegundos:.3,cooldown:9,ppArena:8,velocidad:250,alcance:190,radio:22,apoyo:!0,objetivo:`rival`},
    roles: [`control`]
  },
  prWish = {
    id: `wish`,
    rules: {familia:`curacion`,avisoSegundos:.45,cooldown:30,ppArena:4,curar:.5,radio:30,apoyo:!0,objetivo:`zona`},
    roles: [`sosten`]
  },
  // Leaf Storm: a fan of leaves like Razor Leaf (attacks/razor-leaf.js, createLeafAttack), bigger, faster and with a long wind-up.
  // On hit it lowers your Special Attack by 2 stages (attacks/leaf-storm.js).
  prLeafStorm = {
    id: `leaf-storm`,
    rules: {familia:`hoja`,avisoSegundos:.62,cooldown:7,ppArena:5,velocidad:780,alcance:230,radio:20},
    roles: [`proyectil`]
  },
  // Draco Meteor: a circle on the floor (like Night Shade's area, attacks/draco-meteor.js) where a meteor falls and breaks.
  // On hit it lowers your Special Attack by 2 stages.
  prDracoMeteor = {
    id: `draco-meteor`,
    rules: {familia:`avalancha`,avisoSegundos:.45,cooldown:7,ppArena:5,alcance:230,radio:46},
    roles: [`area`]
  },
  // Aqua Tail: the swing of Iron Tail (attacks/iron-tail.js, createTailAttack) drawn as water.
  prAquaTail = {
    id: `aqua-tail`,
    rules: {familia:`cola`,aviso:`corto`,cooldown:2.4,ppArena:10},
    roles: [`contacto`, `peel`]
  },
  // Muddy Water: the wave of Surf (attacks/surf.js, createWaveAttack) with mud, 25% wider and 25% shorter; each hit has 30% chance of lowering the accuracy
  // (`bajar` with stat precision: attacks/muddy-water.js applies it as blindness, and passives treat it like any other drop).
  prMuddyWater = {
    id: `muddy-water`,
    rules: {familia:`ola`,aviso:`corto`,cooldown:5,ppArena:10,velocidad:280,alcance:143,radio:40,bajar:{stat:`precision`,etapas:-1,prob:.3}},
    roles: [`area`, `carga`]
  },
  // Steel Beam: the beam of Flash Cannon (attacks/flash-cannon.js, createFlashBeam) in steel, with a longer wind-up.
  // When released the user loses half of its max HP (attacks/steel-beam.js).
  prSteelBeam = {
    id: `steel-beam`,
    rules: {familia:`haz`,avisoSegundos:.55,cooldown:6,ppArena:5,velocidad:2600,alcance:260,radio:12},
    roles: [`rayo`]
  },

  // Alluring Voice / Canto Encantador: Fairy sound cone (like hyper-voice / disarming-voice). Confuses if the foe has a raised stat.
  prAlluringVoice = {
    id: `alluring-voice`,
    rules: {
      familia: `zumbido`,
      aviso: `corto`,
      cooldown: 2.8,
      ppArena: 10,
      radio: 118,
      confundirSiBoost: !0
    },
    roles: [`area`]
  },

  // Scale Shot / Ráfaga Escamas: 2–5 glass crystals (like Icicle Spear). +Spe / −Def after hits land.
  prScaleShot = {
    id: `scale-shot`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 4.8,
      ppArena: 15,
      // Stage rebalance: 2 charges; each one comes back in recargaS
      cargas: 2,
      recargaS: 6.08,
      velocidad: 680,
      alcance: 200,
      radio: 8
    },
    roles: [`proyectil`]
  },

  // Gyro Ball / Giro Bola: spin-in-place like Brutal Swing (Giro Vil), metallic wind; power scales with relative Speed.
  prGyroBall = {
    id: `gyro-ball`,
    rules: {
      familia: `tijera`,
      aviso: `corto`,
      radio: 50,
      cooldown: 4.5,
      ppArena: 5
    },
    roles: [`area`, `contacto`]
  },

  // Smart Strike / Cuerno Certero: horn thrust (Megahorn art, steel palette). Never misses (sinFallo).
  prSmartStrike = {
    id: `smart-strike`,
    rules: {
      familia: `megacuerno`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 3.2,
      ppArena: 8,
      velocidad: 620,
      alcance: 100,
      radio: 12,
      sinFallo: !0
    },
    roles: [`contacto`, `carga`]
  },

  // Shadow Claw / Garra Umbría: claw fan like Dragon Claw; high crit (25%).
  prShadowClaw = {
    id: `shadow-claw`,
    rules: {
      familia: `zarpazo`,
      aviso: `corto`,
      cooldown: 2.2,
      ppArena: 12,
      critico: .25
    },
    roles: [`contacto`]
  },
  prNightSlash = {
    ...prShadowClaw,
    id: `night-slash`
  },

  // Last Resort / Último Recurso: Normal charge (shorter than Double-Edge). Only if other moves are on CD.
  prLastResort = {
    id: `last-resort`,
    rules: {
      familia: `doble-filo`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 5,
      ppArena: 5,
      velocidad: 640,
      alcance: 130
    },
    roles: [`contacto`, `carga`]
  },

  // Giga Impact / Gigaimpacto: Normal charge (reach 150, no recoil) then Hyper Beam–length recharge.
  prGigaImpact = {
    id: `giga-impact`,
    rules: {
      familia: `doble-filo`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 5,
      ppArena: 5,
      velocidad: 700,
      alcance: 150
    },
    roles: [`contacto`, `carga`]
  },

  // Triple Dive / Triple Inmersión: 3 hops in place (attacks/triple-dive.js); each landing hits everyone within `radio` of the caster.
  prTripleDive = {
    id: `triple-dive`,
    rules: {
      familia: `chapuzon`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 8,
      radio: 56
    },
    roles: [`area`, `contacto`]
  },

  // Reflect Type / Clonatipo: instant status move, like Transform but it copies ONLY the direct foe's types
  // (attacks/reflect-type.js → __PR_PASIVAS_COMBATE.clonarTipos). No aiming: no `alcance` / `radio`.
  // Long recharge like Trick Room / Wonder Room (30 s): copying types is a big swing and must be reusable.
  prReflectType = {
    id: `reflect-type`,
    rules: {
      familia: `estado`,
      avisoSegundos: .3,
      cooldown: 30,
      ppArena: 5,
      apoyo: !0,
      objetivo: `propio`
    },
    roles: [`control`]
  },

  // Boomburst / Estruendo: Normal special sound, power 140, 360° around the caster (attacks/boomburst.js).
  // Hits rivals AND the ally (not the caster). Longer wind-up and recharge than Hyper Voice; a little less reach.
  prBoomburst = {
    id: `boomburst`,
    rules: {
      familia: `zumbido`,
      avisoSegundos: .32,
      cooldown: 7,
      ppArena: 5,
      radio: 110
    },
    roles: [`area`]
  },

  // Electro Ball / Bola Voltio: Electric special, more power the faster you are than the foe (attacks/electro-ball.js).
  // Power from relative Speed (faster user = more damage, 40..150). Look: the plasma ORB of Volt Switch (a ball, NOT a
  // beam), but with a short wind-up, no retreat jump, a slower ball, a shorter reach and a slower recharge, so it does
  // not replace Thunderbolt / Discharge.
  // Bigger / longer plasma ball than Volt Switch (alcance 200, radio 8): reach under Thunderbolt (230).
  prElectroBall = {
    id: `electro-ball`,
    rules: {
      familia: `proyectil`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 8,
      velocidad: 850,
      alcance: 220,
      radio: 18
    },
    roles: [`proyectil`]
  },

  // Scorching Sands / Arenas Ardientes: Ground special, power 70, 30% chance to burn (attacks/scorching-sands.js).
  // A cone of glowing sand that DAMAGES (cone family of Sand Attack, `cono-etapa`, same cast / indicator) and may burn;
  // so it is NOT Sand Attack (no damage, lowers accuracy, radio 100 / 8 s) nor Earth Power (an eruption on the aimed
  // spot, power 90, lowers Sp. Def). Wider (110) and much faster to recharge (3 s) than Sand Attack.
  prScorchingSands = {
    id: `scorching-sands`,
    rules: {
      familia: `cono-etapa`,
      aviso: `corto`,
      cooldown: 4,
      ppArena: 10,
      radio: 110,
      quemar: .3
    },
    roles: [`area`]
  },

  // High Horsepower / Fuerza Equina: Ground physical rush, power 95, no recoil (attacks/high-horsepower.js).
  // The same charge family as Raging Bull (140 reach) but with less reach (110) and a horseshoe stamped on the hit.
  prHighHorsepower = {
    id: `high-horsepower`,
    rules: {
      familia: `doble-filo`,
      aviso: `corto`,
      familiaCd: `carga`,
      cooldown: 4.5,
      ppArena: 6,
      velocidad: 680,
      alcance: 110
    },
    roles: [`contacto`, `carga`]
  },

  // Toxic Spikes / Púas Tóxicas: Poison status trap (attacks/toxic-spikes.js). Same family and placement as Stealth Rock
  // (zone at 240 reach), but the purple shards poison whoever walks on them: normal poison, and on the 3rd step badly poison.
  // Single layer only (the recharge almost never allows a second one).
  prToxicSpikes = {
    id: `toxic-spikes`,
    rules: {
      familia: `trampa`,
      avisoSegundos: .22,
      cooldown: 16,
      ppArena: 3,
      alcance: 240,
      radio: 100,
      apoyo: !0,
      objetivo: `zona`
    },
    roles: [`zona`]
  },

  // Venoshock / Carga Tóxica: Poison special, power 65, x2 if the foe is poisoned or badly poisoned (attacks/venoshock.js).
  // A straight shot of the basic shot family (Sludge / Scorching Sands) with a compact, fast cloud of Toxic: 440 speed
  // (Toxic travels at 280) and 180 reach (Toxic 200), so it never out-ranges the slow status cloud. No poison chance of its own.
  prVenoshock = {
    id: `venoshock`,
    rules: {
      familia: `disparo`,
      aviso: `corto`,
      cooldown: 3,
      ppArena: 10,
      velocidad: 440,
      alcance: 190,
      radio: 14
    },
    roles: [`proyectil`]
  },

  // The instant-kill attacks and their companions (effects/instant-kill.js, effects/aim-lock.js). Recharge of at least 30 s (cooldown ×1.2).
  // Fissure: a crack that travels slowly along the ground; Guillotine and Horn Drill reuse the rules of Crunch and Megahorn.
  prFissure = {
    id: `fissure`,
    rules: {familia:`terremoto`,avisoSegundos:.45,cooldown:30,ppArena:2,alcance:180,radio:14},
    roles: [`proyectil`]
  },
  prGuillotine = {
    id: `guillotine`,
    rules: {familia:`mordida`,aviso:`largo`,cooldown:30,ppArena:2,alcance:28,radio:24,cargaMordida:1,danoFijo:`fulminante`},
    roles: [`contacto`]
  },
  prHornDrill = {
    id: `horn-drill`,
    rules: {familia:`megacuerno`,aviso:`corto`,familiaCd:`carga`,cooldown:30,ppArena:2,velocidad:620,alcance:110,radio:12,danoFijo:`fulminante`},
    roles: [`contacto`, `carga`]
  },
  // Sheer Cold: a snowy circle that slows down and freezes (attacks/sheer-cold.js)
  prSheerCold = {
    id: `sheer-cold`,
    rules: {familia:`ventisca`,avisoSegundos:.5,cooldown:30,ppArena:2,alcance:220,radio:50},
    roles: [`area`, `zona`]
  },
  // Destiny Bond: a 10 s mark; whoever faints the user in that time faints too (attacks/destiny-bond.js)
  prDestinyBond = {
    id: `destiny-bond`,
    rules: {familia:`estado`,avisoSegundos:.3,cooldown:30,ppArena:3,apoyo:!0,objetivo:`propio`},
    roles: [`sosten`]
  },
  // Memento: the user faints and every rival on the field loses 2 stages of Attack and Special Attack (attacks/memento.js)
  prMemento = {
    id: `memento`,
    rules: {familia:`estado`,avisoSegundos:.5,cooldown:7.08/* was 10 */,ppArena:1,apoyo:!0,objetivo:`propio`},
    roles: [`control`]
  },
  // Healing Wish: the user faints and leaves a light that fully heals the first ally that steps in (attacks/healing-wish.js)
  prHealingWish = {
    id: `healing-wish`,
    rules: {familia:`estado`,avisoSegundos:.5,cooldown:60,ppArena:1,radio:36,apoyo:!0,objetivo:`propio`},
    roles: [`sosten`]
  },
  // Final Gambit: the explosion of Self-Destruct, with as much damage as the HP the user has left (effects/burst.js)
  prFinalGambit = {
    id: `final-gambit`,
    rules: {familia:`chispazo`,aviso:`corto`,cooldown:10,ppArena:1,radio:115},
    roles: [`area`]
  },
  // Misty Explosion: Self-Destruct's blast, Fairy special, x1.5 on Misty Terrain (attacks/misty-explosion.js)
  prMistyExplosion = {
    id: `misty-explosion`,
    rules: {familia:`chispazo`,aviso:`corto`,cooldown:10,ppArena:1,radio:115},
    roles: [`area`]
  },
  // Attract: Sweet Kiss's projectile, half its reach; infatuates by sex (rules.js, battle-passives.js)
  prAttract = {
    id: `attract`,
    rules: {familia:`estado`,avisoSegundos:.24,cooldown:8,ppArena:10,velocidad:420,alcance:100,radio:16,apoyo:!0,objetivo:`rival`},
    roles: [`control`]
  },
  // Captivate: Charm's cone, longer and narrower (`arco` in basics.js); -2 Sp. Atk by sex
  prCaptivate = {
    id: `captivate`,
    rules: {familia:`cono-etapa`,aviso:`corto`,cooldown:7.33,ppArena:15,radio:130,apoyo:!0,objetivo:`zona`},
    roles: [`control`]
  },
  // Grass Knot: grass grows in a circle; vines lift the foe and slam it; power from its weight (attacks/grass-knot.js)
  prGrassKnot = {
    id: `grass-knot`,
    rules: {familia:`hierba-lazo`,aviso:`corto`,cooldown:4,ppArena:8,alcance:150,radio:24},
    roles: [`area`, `control`]
  },
  // Heavy Slam and Heat Crash: Body Slam with more reach; power from how many times heavier the user is
  prHeavySlam = {
    id: `heavy-slam`,
    rules: {familia:`golpe-cuerpo`,aviso:`instantaneo`,familiaCd:`carga`,cooldown:4,ppArena:10,alcance:120,radio:q.radio},
    roles: [`contacto`, `carga`]
  },
  prHeatCrash = {
    id: `heat-crash`,
    rules: {familia:`golpe-cuerpo`,aviso:`instantaneo`,familiaCd:`carga`,cooldown:4,ppArena:10,alcance:120,radio:q.radio},
    roles: [`contacto`, `carga`]
  },
  // Sky Drop: small circle; the user rises over one of them and takes everyone inside up (attacks/sky-drop.js)
  prSkyDrop = {
    id: `sky-drop`,
    rules: {familia:`caida-libre`,aviso:`corto`,cooldown:10,ppArena:6,alcance:75,radio:30,penalizacion:.6},
    roles: [`contacto`, `control`]
  },
  // Minimize: the user shrinks to half for 8 s (curves.js prEncoger)
  prMinimize = {
    id: `minimize`,
    rules: {familia:`potenciar`,avisoSegundos:.3,cooldown:25,ppArena:10,apoyo:!0,objetivo:`propio`,encoge:{factor:.5,segundos:8}},
    roles: [`potenciador`]
  },
  // Pluck: Bug Bite's lunge and hit; both eat the rival's berry (battle-passives.js eatBerry)
  prPluck = {
    id: `pluck`,
    rules: {familia:`mordida`,aviso:`corto`,cooldown:2,ppArena:20,alcance:22,radio:16,pasoMordida:48},
    roles: [`contacto`]
  },
  // Their type and power follow the weather / the terrain (effects/field-moves.js). radioBola: what the ball touches on
  // its way; radio: its burst
  prWeatherBall = {
    id: `weather-ball`,
    rules: {familia:`onda-certera`,aviso:`corto`,cooldown:4.5,ppArena:6,velocidad:440,alcance:195,radio:65,radioBola:13},
    roles: [`proyectil`]
  },
  // What it does in each terrain: paralizar (Electric), confundir (Psychic), drenar (Grassy) and bajar (Misty)
  prTerrainPulse = {
    id: `terrain-pulse`,
    rules: {familia:`pulso`,avisoSegundos:.3,cooldown:4.5,ppArena:6,radio:95,paralizar:.3,confundir:.3,drenar:.5,bajar:{stat:`ataqueEspecial`,etapas:-1,prob:1,segundos:DURACION_ETAPA.baja}},
    roles: [`area`, `peel`]
  },
  // Crystallized it bursts at the aimed point (radio); if not, it flies straight as a ball of radioBola (attacks/tera-blast.js)
  prTeraBlast = {
    id: `tera-blast`,
    rules: {familia:`onda-certera`,aviso:`corto`,cooldown:3.5,ppArena:8,velocidad:660,alcance:275,radio:42,radioBola:18},
    roles: [`proyectil`]
  },
  // The four of friendship: their power is in effects/move-types.js. Three dashes without recoil, each with its own
  // drawing: Frustration the fastest and shortest, Veevee Volley the longest
  prReturn = {
    id: `return`,
    rules: {familia:`doble-filo`,aviso:`corto`,familiaCd:`carga`,cooldown:3.6,ppArena:10,velocidad:650,alcance:145},
    roles: [`contacto`, `carga`]
  },
  prFrustration = {
    id: `frustration`,
    rules: {familia:`doble-filo`,aviso:`corto`,familiaCd:`carga`,cooldown:3.8,ppArena:10,velocidad:710,alcance:125},
    roles: [`contacto`, `carga`]
  },
  prVeeveeVolley = {
    id: `veevee-volley`,
    rules: {familia:`doble-filo`,aviso:`corto`,familiaCd:`carga`,cooldown:4,ppArena:8,velocidad:690,alcance:175},
    roles: [`contacto`, `carga`]
  },
  // Spheres of light in a straight line; its type and power are the berry's it holds (attacks/natural-gift.js)
  prNaturalGift = {
    id: `natural-gift`,
    rules: {familia:`proyectil`,aviso:`corto`,cooldown:4,ppArena:8,velocidad:640,alcance:205,radio:10},
    roles: [`proyectil`]
  },
  // Between Thunderbolt and Thunder: its circle, its warning and its recharge (attacks/pika-papow.js)
  prPikaPapow = {
    id: `pika-papow`,
    rules: {familia:`relampago`,avisoSegundos:.6,cooldown:3.8,ppArena:6,alcance:235,radio:60},
    roles: [`area`]
  },
  // Mind Reader and Lock-On: 10 s in which its special / physical attacks do not miss because of blindness (effects/aim-lock.js)
  prMindReader = {
    id: `mind-reader`,
    rules: {familia:`potenciar`,avisoSegundos:.3,cooldown:12,ppArena:6,apoyo:!0,objetivo:`propio`},
    roles: [`potenciador`]
  },
  prLockOn = {
    id: `lock-on`,
    rules: {familia:`potenciar`,avisoSegundos:.3,cooldown:12,ppArena:6,apoyo:!0,objetivo:`propio`},
    roles: [`potenciador`]
  },
  mc = [prAirCutter, prArmThrust, prAttackOrder, prBlastBurn, prBlazeKick, prBulletSeed, prCharge, prCrushClaw, prDarkVoid, prDoomDesire, prDragonAscent,
    prDragonClaw, prDrainingKiss, prEruption, prFacade, prFlameBurst, prFrenzyPlant, prHydroCannon, prIronDefense, prJudgment, prKnockOff, prLusterPurge,
    prMagicalLeaf, prMagmaStorm, prMeteorMash, prMistBall, prNeedleArm, prOverheat, prPayback, prPoisonTail, prPounce, prPsychoBoost, prPsychoCut,
    prRoarOfTime, prRockWrecker, prSeedFlare, prShadowForce, prShadowPunch, prShockWave, prSignalBeam, prSkyUppercut, prSpacialRend, prStruggleBug,
    prWaterSpout, prWoodHammer, prYawn, prWish, prLeafStorm, prDracoMeteor, prAquaTail, prMuddyWater, prSteelBeam, prAlluringVoice, prScaleShot, prGyroBall, prSmartStrike, prShadowClaw, prNightSlash, prLastResort, prGigaImpact, prTripleDive, prReflectType, prBoomburst, prElectroBall, prScorchingSands, prHighHorsepower, prAttract, prCaptivate, prGrassKnot, prHeavySlam, prHeatCrash, prSkyDrop, prMinimize, prPluck, prWeatherBall, prTerrainPulse, prTeraBlast, prReturn, prFrustration, prPikaPapow, prVeeveeVolley, prNaturalGift, prToxicSpikes, prVenoshock, prFissure, prGuillotine, prHornDrill, prSheerCold, prDestinyBond, prMemento, prHealingWish, prFinalGambit, prMistyExplosion, prMindReader, prLockOn, prRagingBull, prLiquidation, prWaveCrash, e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, ee, te, ne,
    re, ie, ae, oe, se, ce, le, ue, de, fe, pe, me, he, ge, _e, ve, ye, be, qr, Jr, Yr, Xr, Zr, Qr, $r, ei, ti, oi, fi, pi, ni, mi, hi, gi, _i, Pi,
    Q, zi, Hi, Gi, Ki, qi, Ji, Yi, Xi, Zi, Qi, $i, ea, ta, na, ra, ia, aa, oa, sa, ca, la, ua, da, fa, pa, ma, ha, ga, _a, va, ya, ba, xa, Sa, Ca,
    wa, Ta, Ea, Da, Oa, ka, Aa, ja, Ma, Na, Pa, Fa, Ia, La, Ra, za, Ba, Va, Ha, Ua, Wa, Ga, Ka, qa, Ja, Ya, Xa, Za, Qa, $a, eo, to, no, ro, io, ao,
    oo, so, co, lo, uo, fo, po, mo, ho, go, _o, vo, yo, bo, xo, So, Co, wo, To, Eo, Do, Oo, ko, Ao, jo, Po, Fo, Io, Lo, Ro, zo, Bo, Vo, Ho, Uo, Wo,
    Go, Ko, qo, Jo, Yo, Xo, Zo, Qo, $o, es, ts, ns, rs, is, as, os, ss, cs, ls, us, ds, fs, ps, ms, hs, gs, _s, vs, ys, bs, xs, Ss, Cs, ws, Ts, Es,
    Ds, Os, ks, As, js, Ms, Ns, Ps, Fs, Is, Ls, Rs, zs, Bs, Vs, Hs, Us, Ws, Gs, Ks, qs, Js, Ys, Xs, Zs, Qs, $s, ec, tc, nc, fc, pc, sbo, fla, sdy,
    rdn, sst, snw, etr, gtr, ptr, trk, wdr, mgr, grv, dfg, trf, sdt, xpl, ldn, ant, e1_rock, e1_work, e1_sharp, e1_medi, e1_amne, e1_acid, e1_barr,
    e1_drag, e1_plot, e1_quiv, e1_shell, e2_splash, e2_cut, e2_str, e2_punch, e2_leaf, e2_brutal, e2_egg, e2_mkick, e2_jump, e2_roll, e2_fang, e2_dizzy,
    e2_leech, e2_volt, e2_sonic, e3_bclub, e3_twin, e3_bmer, e3_comet, e3_pin, e3_icicle, e3_spike, e3_rblast, e3_barr, e3_sbone, e4_glare, e4_sing,
    e4_lkiss, e4_slack, e4_smoke, e4_kin, e4_dteam, e4_rest, e5_seismic, e5_pwave, e5_sfang, e5_flail, e5_payday, e5_thrash, e5_petal, e5_dream,
    e5_sky, e5_meteor, e5_pstrike, e5_focus, e5_bide, e5_perish, e5_mist, e6_bonerush, e6_endure, e6_nightmare],
  hc = Object.fromEntries(mc.map(e => [e.id, e.roles]));

function gc(e) {
  return hc[e] ?? []
}

function _c(e, t) {
  return gc(e).includes(t)
}

function vc(e) {
  return _c(e, `contacto`) || _c(e, `carga`)
}
var yc = [`melee`, `rango`, `bruiser`, `controlador`, `tanque`, `speedster`];

function bc(e) {
  return typeof e == `string` && yc.includes(e)
}
var xc = {
    kanto: [1, 151],
    johto: [152, 251]
  },
  Sc = xc.johto[1],
  Cc = (e, t) => e >= xc[t][0] && e <= xc[t][1] || t === `kanto` && e === 1e3;


// Pieces of the 46 Hoenn/Sinnoh attacks (same values as the online server)
// Thrust (Needle Arm): body and tip of the lunge at progress i
function prEstocada(e, t, n, r, i) {
  let a = Math.min(1, Math.max(0, i)),
    o = 1 - (1 - a) * (1 - a),
    s = e.paso * o,
    c = r * (e.extensionInicial + (1 - e.extensionInicial) * o);
  return {
    cuerpo: {
      x: t.x + n.x * s,
      z: t.z + n.z * s
    },
    punta: {
      x: t.x + n.x * (s + c),
      z: t.z + n.z * (s + c)
    }
  }
}
// Fury Swipes table (2-5 hits); Arm Thrust draws its hits from it
var prFuria = {
  tabla: [{
    golpes: 2,
    prob: .35
  }, {
    golpes: 3,
    prob: .35
  }, {
    golpes: 4,
    prob: .15
  }, {
    golpes: 5,
    prob: .15
  }]
};

function prSortearGolpes(e) {
  let t = 0;
  for (let n of prFuria.tabla)
    if (t += n.prob, e < t) return n.golpes;
  return prFuria.tabla[prFuria.tabla.length - 1]?.golpes ?? 2
}
var prMeteoro = {
    carga: W.corto,
    zancada: .14,
    paso: 56,
    empuje: 42,
    recuperaGolpe: .2,
    recuperaFallo: .38
  },
  prGancho = {
    carga: W.corto,
    giroMax: 6,
    zancada: .12,
    paso: 28,
    sube: .16,
    empuje: 12,
    aturdimiento: .28,
    levante: .5,
    alturaLevante: 64,
    recuperaGolpe: .16,
    recuperaFallo: .34
  },
  prGanchoGolpe = {
    alcance: 32,
    radio: 18
  };

function prGanchoAltura(e) {
  let t = prGancho.levante;
  if (!(e > 0) || e >= t) return 0;
  let n = e / t,
    r = .42,
    i = n <= r ? N.sin(n / r * (Math.PI / 2)) : 1 - N.pow((n - r) / .5800000000000001, 2);
  return prGancho.alturaLevante * Math.max(0, i)
}
var prEmpujon = {
    carga: W.instantaneo,
    giroMax: 6,
    intervalo: .15,
    alcance: 40,
    medioAncho: 8,
    paso: 9,
    empuje: 12,
    aturdimiento: .2,
    recupera: .16
  },
  prPunoSombra = {
    carga: W.corto,
    alcance: 104,
    velocidad: 760,
    viajeMinimo: .06,
    sinBlanco: .8,
    sale: .08,
    empuje: 20,
    aturdimiento: .24,
    radio: 16,
    recuperaGolpe: .14,
    recuperaFallo: .3
  };

function prPunoSombraViaje(e) {
  return Math.max(prPunoSombra.viajeMinimo, Math.max(0, e) / prPunoSombra.velocidad)
}
// Facade: doubles its power with burn, poison or paralysis; with burn it also cancels
// the burn halving, unless a passive already cancels it (Guts)
function prFachadaActiva(e) {
  return e.isBurned || e.isPoisoned || e.isParalyzed
}

function prFachadaPoder(e, t) {
  return prFachadaActiva(t) ? t.isBurned && !window.__PR_PASIVAS_COMBATE?.anulaQuemadura?.(t) ? e * 2 / P.factorFisico : e * 2 : e
}
export {
  prEstocada, prSortearGolpes, prMeteoro, prGancho, prGanchoGolpe, prGanchoAltura, prEmpujon, prPunoSombra, prPunoSombraViaje, prFachadaActiva, prFachadaPoder,
  xs as $, Le as $a, zn as $i, va as $n, i as $o, ci as $r, yo as $t, Ws as A, Mt as Aa, kr as Ai, Va as An, fe as Ao, Pi as Ar, Wo as At, Ps as B,
    gt as Ba, dr as Bi, ja as Bn, ne as Bo, bi as Br, Po as Bt, Zs as C, Fn as Ca, zr as Ci, Ja as Cn, ye as Co, Ji as Cr, Zo as Ct, qs as D, Un as Da,
    Pr as Di, Wa as Dn, he as Do, Hi as Dr, qo as Dt, Js as E, Zn as Ea, Br as Ei, Ga as En, ge as Eo, Gi as Er, Jo as Et, zs as F, kt as Fa, Er as Fi,
    Ia as Fn, se as Fo, wi as Fr, zo as Ft, ks as G, ct as Ga, fr as Gi, Ea as Gn, f as Go, mi as Gr, Do as Gt, Ms as H, Ct as Ha, Sr as Hi, ka as Hn,
    ee as Ho, _i as Hr, Ao as Ht, Rs as I, At as Ia, Dr as Ii, Fa as In, oe as Io, Ci as Ir, Ro as It, Es as J, lt as Ja, wr as Ji, Ca as Jn, l as Jo,
    J as Jr, wo as Jt, Os as K, st as Ka, ur as Ki, Ta as Kn, d as Ko, pi as Kr, Eo as Kt, Ls as L, ht as La, pr as Li, Pa as Ln, ae as Lo, X as Lr,
    Lo as Lt, Hs as M, Pt as Ma, Nr as Mi, za as Mn, ue as Mo, Si as Mr, Ho as Mt, Vs as N, Ft as Na, Mr as Ni, Ra as Nn, le as No, Ti as Nr, Vo as Nt,
    Ks as O, N as Oa, Or as Oi, Ua as On, me as Oo, zi as Or, Ko as Ot, Bs as P, Ne as Pa, W as Pi, La as Pn, ce as Po, Ei as Pr, Bo as Pt, Ss as Q,
    dt as Qa, R as Qi, ya as Qn, a as Qo, li as Qr, bo as Qt, Is as R, yt as Ra, yr as Ri, Na as Rn, ie as Ro, vi as Rr, Io as Rt, Qs as S, Hn as Sa,
    G as Si, Ya as Sn, be as So, Yi as Sr, Qo as St, Ys as T, Rn as Ta, Ir as Ti, Ka as Tn, _e as To, Ki as Tr, Yo as Tt, js as U, y as Ua, _r as Ui,
    Oa as Un, m as Uo, gi as Ur, ko as Ut, Ns as V, nt as Va, U as Vi, Aa as Vn, te as Vo, yi as Vr, jo as Vt, As as W, St as Wa, xr as Wi, Da as Wn,
    p as Wo, hi as Wr, Oo as Wt, ws as X, at as Xa, vr as Xi, xa as Xn, s as Xo, di as Xr, So as Xt, Ts as Y, rt as Ya, V as Yi, Sa as Yn, c as Yo,
    Y as Yr, Co as Yt, Cs as Z, bt as Za, hr as Zi, ba as Zn, o as Zo, si as Zr, xo as Zt, ac as _, Ln as _a, Kr as _i, eo as _n, h as _o, ea as _r,
    rs as _t, vc as a, rr as aa, ii as ai, po as an, mt as ao, fa as ar, hs as at, ec as b, Bn as ba, Gr as bi, Za as bn, g as bo, Zi as br, es as bt,
    mc as c, nr as ca, ei as ci, lo as cn, je as co, la as cr, fs as ct, rc as d, qn as da, Zr as di, oo as dn, Te as do,
  oa as dr, ls as dt, z as ea, ui as ei, vo as en, Ot as eo, _a as er, r as es, bs as et, $ as f, Yn as fa, Xr as fi, ao as fn, Ce as fo, aa as fr,
    cs as ft, F as ga, K as gi, to as gn, Ee as go, ta as gr, is as gt, Xn as ha, qr as hi, no as hn, _ as ho, na as hr, as as ht,
    bc as i, or as ia, ri as ii, mo as in, vt as io, pa as ir, gs as it, Us as j, Nt as ja, jr as ji, Ba as jn, de as jo, Z as jr, Uo as jt, Gs as k,
    w as ka, Ar as ki, Ha as kn, pe as ko, Q as kr, Go as kt, pc as l, In as la, $r as li, co as ln, Se as lo, ca as lr, ds as lt, ic as m, er as ma,
    Jr as mi, ro as mn, De as mo, ra as mr, os as mt, Cc as n, P as na, q as ni, go as nn, $e as no, ha as nr, t as ns, vs as nt, gc as o, I as oa,
    ni as oi, fo as on, ft as oo, da as or, ms as ot, dc as p, Qn as pa, Yr as pi, io as pn, xe as po, ia as pr, ss as pt, Ds as q, _t as qa, gr as qi,
    wa as qn, u as qo, fi as qr, To as qt, B as ra, ai as ri, ho as rn, wt as ro, ma as rr, e as rs, _s as rt, _c as s, L as sa, ti as si,
    uo as sn, xt as so, ua as sr, ps as st, Vn as ta, oi as ti, _o as tn, ut as to, ga as tr, n as ts, ys as tt, fc as u, Gn as ua, Qr as ui,
    so as un, v as uo, sa as ur, us as ut, nc as v, Kn as va, Ur as vi, $a as vn, Oe as vo, $i as vr, ns as vt, Xs as w, ir as wa, Fr as wi, qa as wn,
    ve as wo, qi as wr, Xo as wt, $s as x, Wn as xa, Wr as xi, Xa as xn, Xi as xr, $o as xt, tc as y, Jn as ya, Hr as yi, Qa as yn, ke as yo,
    Qi as yr, ts as yt, Fs as z, pt as za, H as zi, Ma as zn, re as zo, xi as zr, Fo as zt, ldn as ldn, ant as ant, e1_rock as e1_rock, e1_work as e1_work,
    e1_sharp as e1_sharp, e1_medi as e1_medi, e1_amne as e1_amne, e1_acid as e1_acid, e1_barr as e1_barr, e1_drag as e1_drag, e1_plot as e1_plot,
    e1_quiv as e1_quiv, e1_shell as e1_shell, e2_splash as e2_splash, e2_cut as e2_cut, e2_str as e2_str, e2_punch as e2_punch, e2_leaf as e2_leaf,
    e2_brutal as e2_brutal, e2_egg as e2_egg, e2_mkick as e2_mkick, e2_jump as e2_jump, e2_roll as e2_roll, e2_fang as e2_fang, e2_dizzy as e2_dizzy,
    e2_leech as e2_leech, e2_volt as e2_volt, e2_sonic as e2_sonic, e3_bclub as e3_bclub, e3_twin as e3_twin, e3_bmer as e3_bmer, e3_comet as e3_comet,
    e3_pin as e3_pin, e3_icicle as e3_icicle, e3_spike as e3_spike, e3_rblast as e3_rblast, e3_barr as e3_barr, e3_sbone as e3_sbone, e4_glare as e4_glare,
    e4_sing as e4_sing, e4_lkiss as e4_lkiss, e4_slack as e4_slack, e4_smoke as e4_smoke, e4_kin as e4_kin, e4_dteam as e4_dteam, e4_rest as e4_rest,
    e5_seismic as e5_seismic, e5_pwave as e5_pwave, e5_sfang as e5_sfang, e5_flail as e5_flail, e5_payday as e5_payday, e5_thrash as e5_thrash, e5_petal as e5_petal,
    e5_dream as e5_dream, e5_sky as e5_sky, e5_meteor as e5_meteor, e5_pstrike as e5_pstrike, e5_focus as e5_focus, e5_bide as e5_bide, e5_perish as e5_perish,
    e6_bonerush as e6_bonerush, e6_endure as e6_endure, e6_nightmare as e6_nightmare, prAirCutter as prAirCutter, prArmThrust as prArmThrust,
    prAttackOrder as prAttackOrder, prBlastBurn as prBlastBurn, prBlazeKick as prBlazeKick, prBulletSeed as prBulletSeed, prCharge as prCharge, prCrushClaw as prCrushClaw,
    prDarkVoid as prDarkVoid, prDoomDesire as prDoomDesire, prDragonAscent as prDragonAscent, prDragonClaw as prDragonClaw, prDrainingKiss as prDrainingKiss,
    prEruption as prEruption, prFacade as prFacade, prFlameBurst as prFlameBurst, prFrenzyPlant as prFrenzyPlant, prHydroCannon as prHydroCannon,
    prIronDefense as prIronDefense, prJudgment as prJudgment, prKnockOff as prKnockOff, prLusterPurge as prLusterPurge, prMagicalLeaf as prMagicalLeaf,
    prMagmaStorm as prMagmaStorm, prMeteorMash as prMeteorMash, prMistBall as prMistBall, prNeedleArm as prNeedleArm, prOverheat as prOverheat, prPayback as prPayback,
    prPoisonTail as prPoisonTail, prPounce as prPounce, prPsychoBoost as prPsychoBoost, prPsychoCut as prPsychoCut, prRoarOfTime as prRoarOfTime,
    prRockWrecker as prRockWrecker, prSeedFlare as prSeedFlare, prShadowForce as prShadowForce, prShadowPunch as prShadowPunch, prShockWave as prShockWave,
    prSignalBeam as prSignalBeam, prSkyUppercut as prSkyUppercut, prSpacialRend as prSpacialRend, prStruggleBug as prStruggleBug, prWaterSpout as prWaterSpout,
    prWoodHammer as prWoodHammer, prYawn as prYawn, prWish as prWish, prLeafStorm as prLeafStorm, prDracoMeteor as prDracoMeteor, prAquaTail as prAquaTail, prMuddyWater as prMuddyWater, prSteelBeam as prSteelBeam, prAlluringVoice as prAlluringVoice, prScaleShot as prScaleShot, prGyroBall as prGyroBall, prSmartStrike as prSmartStrike, prShadowClaw as prShadowClaw, prNightSlash as prNightSlash, prLastResort as prLastResort, prGigaImpact as prGigaImpact, prTripleDive as prTripleDive, prReflectType as prReflectType, prBoomburst as prBoomburst, prElectroBall as prElectroBall, prScorchingSands as prScorchingSands, prHighHorsepower as prHighHorsepower, prAttract as prAttract, prCaptivate as prCaptivate, prGrassKnot as prGrassKnot, prHeavySlam as prHeavySlam, prHeatCrash as prHeatCrash, prSkyDrop as prSkyDrop, prMinimize as prMinimize, prPluck as prPluck, prWeatherBall as prWeatherBall, prTerrainPulse as prTerrainPulse, prTeraBlast as prTeraBlast, prReturn as prReturn, prFrustration as prFrustration, prPikaPapow as prPikaPapow, prVeeveeVolley as prVeeveeVolley, prNaturalGift as prNaturalGift, prToxicSpikes as prToxicSpikes, prVenoshock as prVenoshock, prFissure as prFissure, prGuillotine as prGuillotine, prHornDrill as prHornDrill, prSheerCold as prSheerCold, prDestinyBond as prDestinyBond, prMemento as prMemento, prHealingWish as prHealingWish, prMindReader as prMindReader, prLockOn as prLockOn, b as prPuntoEnForma
};
