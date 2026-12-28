// Battle passives (pasivas.js): which one each Pokémon of the fight carries (actor.pasiva) and those
// that already have an effect (noted in habilidades.xlsx, column "In the game").
// - When creating the actor (megas.js → alCrear, for both sides): the one the team brings (yours,
//   or the one written in datos-entrenadores / datos-eventos / ultima-resistencia). If none, or it does not
//   exist, a random one of its species.
// - On mega evolving it switches to the mega's; on returning to the Poké Ball (or fainting) it recovers
//   the one it had. The same with a copied passive (Trace, Imposter).
// - Direct rival (Imposter and Trace): player N of one side copies player N of the other; if
//   the other side has only one, that one. If it has not entered yet, they wait for it to enter.
(function () {
  "use strict";

  var D = window.__PR_PASIVAS_DATOS || { pasivas: {}, especies: {}, megas: {} };
  var MISSINGNO = 1000;
  // Weather/terrain on entry. Misty Surge and Electric Surge set terrain
  // (Misty Terrain / Electric Terrain); the rest, weather.
  var CLIMA_AL_ENTRAR = {
    drizzle: "lluvia", drought: "sol", "snow-warning": "nieve",
    "misty-surge": "niebla", "electric-surge": "electrico"
  };
  // Trace does not copy these (as in the original games)
  var NO_CALCABLES = { trace: 1, imposter: 1, "power-of-alchemy": 1, "neutralizing-gas": 1, oblivious: 1 };
  // The last ones assigned (to inspect from the console)
  var ultimas = [];

  function deEspecie(dex) {
    if (dex === MISSINGNO) return ["error"];
    var l = D.especies[String(dex)];
    return l ? Object.keys(l).map(function (k) { return l[k]; }) : [];
  }
  // NETWORK BATTLE: both PCs must draw the same.
  //  - rndEstable(clave): for what is drawn when setting up the fight or from the HUD. It depends only on the
  //    room's seed (__PR_AZAR_RED) and on the key, not on the order in which it is requested.
  //  - rndSim(ctx): seeded stream (__PR_AZAR_SIM), only for the tick-by-tick simulation. The loading rehearsal
  //    (ctx.ensayo) uses Math.random: how much it rehearses depends on the cache, so it must not take draws from the stream.
  // Outside a network room, both are the usual Math.random().
  function rndSim(ctx) { var f = !(ctx && ctx.ensayo) && window.__PR_AZAR_SIM; return f ? f() : Math.random(); }
  function rndEstable(clave) {
    var s = window.__PR_AZAR_RED;
    if (!s) return Math.random();
    var h = (s ^ 2166136261) >>> 0, i;
    for (i = 0; i < clave.length; i++) { h ^= clave.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    h ^= h >>> 15; h = Math.imul(h, 2246822507) >>> 0; h ^= h >>> 13; h = Math.imul(h, 3266489909) >>> 0; h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }
  function azar(lista, clave) { return lista.length ? lista[(rndEstable(clave || "") * lista.length) | 0] : null; }
  function anotar(actor, origen) {
    ultimas.push({ key: actor.key, dex: actor.data && actor.data.dex, pasiva: actor.pasiva, origen: origen });
    if (ultimas.length > 40) ultimas.shift();
  }

  function asignar(actor, pedida) {
    if (!actor) return null;
    var dex = actor.data && actor.data.dex;
    var origen = "equipo";
    // MissingNo. always has Error, whatever the team or an old save says
    if (dex === MISSINGNO && D.pasivas.error) pedida = "error";
    var id = pedida && D.pasivas[pedida] ? pedida : null;
    if (!id) {
      id = azar(deEspecie(dex), "pasiva:" + actor.key + ":" + actor.nivel);
      origen = "azar";
    }
    actor.pasiva = id;
    anotar(actor, origen);
    return id;
  }

  function vivo(a) { return !!a && a.isAlive && !a.fainted; }

  // ---- The passive that counts now. Every effect reads it with pas(), never with actor.pasiva:
  // Neutralizing Gas on the field: none triggers (what was already activated, like a weather or a
  // transformed Ditto, continues). It turns on at entry, before the others of that moment.
  // Mold Breaker: pasContra returns nothing if the receiver's is in FRENAN (it stops the hit).
  // The rest of the rival (Justified, speed, its attacks) stays in pas().
  var META = { "neutralizing-gas": true, "mold-breaker": true };
  // Those that stop, absorb, lower or punish the hit that reaches them.
  var FRENAN = {
    levitate: 1, "water-absorb": 1, "volt-absorb": 1, "flash-fire": 1,
    "lightning-rod": 1, "motor-drive": 1, soundproof: 1, "dry-skin": 1,
    "thick-fat": 1, "fur-coat": 1, filter: 1, "solid-rock": 1, multiscale: 1, "marvel-scale": 1,
    static: 1, "flame-body": 1, "poison-point": 1, "effect-spore": 1,
    "cursed-body": 1, "cute-charm": 1, "tangling-hair": 1, aftermath: 1, "innards-out": 1,
    sturdy: 1, "battle-armor": 1, "shell-armor": 1,
    "clear-body": 1, "big-pecks": 1, "hyper-cutter": 1, "shield-dust": 1,
    limber: 1, immunity: 1, insomnia: 1, "vital-spirit": 1, "water-veil": 1, "own-tempo": 1,
    "leaf-guard": 1, "wonder-skin": 1, "magic-bounce": 1, damp: 1, "sticky-hold": 1, "inner-focus": 1
  };
  var supresion = { gas: false };
  var ultimoCtx = null;
  var campo = { indefenso: false };
  // Attacks that already hit more than once. Parental Bond does not add another. When adding
  // Pin Missile, Comet Punch or Spike Cannon, they must be put here and rolled with the
  // same table as Fury Attack, so that Skill Link takes them to the maximum.
  var VARIOS_GOLPES = {
    "fury-swipes": 1, "fury-attack": 1, "double-slap": 1,
    "double-kick": 1, "triple-kick": 1, outrage: 1,
    twineedle: 1, bonemerang: 1, "comet-punch": 1, "pin-missile": 1, "icicle-spear": 1,
    "scale-shot": 1,
    "spike-cannon": 1, "rock-blast": 1, barrage: 1, thrash: 1, "petal-dance": 1, "bone-rush": 1,
    "arm-thrust": 1, "bullet-seed": 1,
    // Fixed bursts of several impacts (they do not roll the count; Skill Link does not apply)
    "play-rough": 1, "close-combat": 1, "ice-shard": 1, "attack-order": 1
  };
  // Parental Bond. HIJO_DANO: how hard the repeated attack hits. SIN_HIJO: damaging attacks that are not repeated, as in
  // the originals: several hits, charge turns, delayed ones, instant kill and sacrifice; and the ones that withdraw the
  // user, since the child leaves with it. DE_AREA: not repeated with more than one rival on the field.
  var HIJO_DANO = 0.5;
  var SIN_HIJO = {
    "arm-thrust": 1, barrage: 1, "bone-rush": 1, bonemerang: 1, "bullet-seed": 1, "comet-punch": 1, "double-kick": 1,
    "double-slap": 1, "fury-attack": 1, "fury-swipes": 1, "icicle-spear": 1, "pin-missile": 1, "rock-blast": 1,
    "scale-shot": 1, "spike-cannon": 1, "triple-dive": 1, "triple-kick": 1, twineedle: 1,
    bounce: 1, dig: 1, dive: 1, fly: 1, "phantom-force": 1, "shadow-force": 1, "sky-attack": 1, "sky-drop": 1, "solar-beam": 1,
    "doom-desire": 1, "future-sight": 1, fissure: 1, guillotine: 1, "horn-drill": 1, "sheer-cold": 1,
    explosion: 1, "self-destruct": 1, "misty-explosion": 1, "final-gambit": 1, rollout: 1,
    "u-turn": 1, "flip-turn": 1, "volt-switch": 1
  };
  var DE_AREA = {
    acid: 1, "air-cutter": 1, blizzard: 1, boomburst: 1, "brutal-swing": 1, bubble: 1, bulldoze: 1, "dazzling-gleam": 1,
    "disarming-voice": 1, discharge: 1, earthquake: 1, electroweb: 1, eruption: 1, "heat-wave": 1, "hyper-voice": 1,
    "icy-wind": 1, incinerate: 1, "muddy-water": 1, "powder-snow": 1, "razor-leaf": 1, "rock-slide": 1,
    "struggle-bug": 1, surf: 1, swift: 1, "terrain-pulse": 1, twister: 1, "water-spout": 1
  };
  // Quick Draw: how much faster the windup clock runs (2 = twice as fast)
  var QUICK_DRAW_FACTOR = 2;
  var CARGA_LENTA = {
    earthquake: 1, "ice-beam": 1, psychic: 1, superpower: 1, "power-whip": 1, blizzard: 1,
    "earth-power": 1, slam: 1, extrasensory: 1, "dynamic-punch": 1, "cross-chop": 1,
    "hydro-pump": 1, aeroblast: 1, "zap-cannon": 1, "solar-beam": 1, thunder: 1,
    "hyper-beam": 1, thunderbolt: 1, "pika-papow": 1,
    "seismic-toss": 1, "focus-punch": 1, "mega-punch": 1, "dizzy-punch": 1, "super-fang": 1,
    "sky-attack": 1, kinesis: 1, "mega-kick": 1,
    // Moves that share a slow windup with Hyper Beam / Earthquake
    "hydro-cannon": 1, "frenzy-plant": 1, "blast-burn": 1, "rock-wrecker": 1, "roar-of-time": 1,
    eruption: 1, "seed-flare": 1,
    // Future Sight: its warning and the circle closing both run faster
    "future-sight": 1,
    // Moves with a long windup (0.45 s or more), like the rest of this list
    overheat: 1, "luster-purge": 1, "psycho-boost": 1, "wood-hammer": 1, judgment: 1,
    "water-spout": 1, "dark-void": 1,
    // Leaf Storm and Draco Meteor: a charge of 0.45 s or more
    "leaf-storm": 1, "draco-meteor": 1, "steel-beam": 1, guillotine: 1,
    // Fulminating and sacrifice moves: a windup of 0.45 s or more (Horn Drill is not here: its charge is 0.15 s)
    fissure: 1, "sheer-cold": 1, memento: 1, "healing-wish": 1, "final-gambit": 1
  };
  function pas(a) {
    if (!a) return null;
    var id = a.pasiva !== undefined ? a.pasiva : asignar(a, null);
    if (supresion.gas && id !== "neutralizing-gas") return null;
    return id || null;
  }
  // Mold Breaker ignores the abilities that stop the hit. Mycelium Might does the same, only with status moves:
  // those are the ones where no damaging hit has landed on the target in this frame (Miracle Skin tells them apart the same way),
  // or the ones it is landing right now (__statusFrom), even if somebody else's hit lands in the same frame
  function rompe(atacante, defensor) {
    var p = atacante && pas(atacante);
    if (p === "mold-breaker") return !!META["mold-breaker"];
    return p === "mycelium-might" && !!defensor && (!defensor.__golpeado || defensor.__statusFrom === atacante);
  }
  function pasContra(defensor, atacante) {
    var id = pas(defensor);
    if (id && FRENAN[id] && rompe(atacante, defensor)) return null;
    return id;
  }
  // The receiver's passive, looking at whoever hit in this hit (if any).
  function pasDelGolpe(actor) {
    return actor && actor.__golpeador ? pasContra(actor, actor.__golpeador) : pas(actor);
  }
  // The passive was about to apply and Mold Breaker cancelled it. One notice per hit, not on every attack.
  function efecto(ctx, defensor, atacante, id) {
    if (!defensor || pas(defensor) !== id) return false;
    if (pasContra(defensor, atacante) === id) return true;
    var t = (ctx && ctx.reloj && ctx.reloj()) || performance.now() / 1000;
    if (!(defensor.__rompioCuando && t - defensor.__rompioCuando < 0.4)) {
      defensor.__rompioCuando = t;
      if (pas(atacante) === "mycelium-might") cartel(ctx || ultimoCtx, atacante || defensor, "pasiva", [{ pasiva: "mycelium-might" }], COLOR_ANULA);
      else cartel(ctx || ultimoCtx, atacante || defensor, "pasiva", [{ pasiva: "mold-breaker" }], COLOR_ANULA);
    }
    return false;
  }
  function avisoDespiste(ctx, sobre, despistado) {
    if (!despistado) return;
    var marca = sobre || despistado;
    var t = performance.now() / 1000;
    if (marca.__despisteCuando && t - marca.__despisteCuando < 0.4) return;
    marca.__despisteCuando = t;
    cartel(ctx || ultimoCtx, marca, "despistado", [{ poke: despistado }], GRIS);
  }
  function esDespiste(actor, avisar) {
    if (pas(actor) !== "oblivious") return false;
    if (avisar) avisoDespiste(ultimoCtx, actor, actor);
    return true;
  }

  // sim: the fight's simulation (ensayo.js): players (def.ladoId, def.actores),
  // ladoDeActor and arena (those on the field). null = wait for it to enter.
  function rivalDirecto(sim, actor) {
    if (!sim || !sim.arena) return null;
    var lado = sim.ladoDeActor ? sim.ladoDeActor.get(actor) : undefined;
    var js = sim.jugadores || [];
    var enCampo = function (j) {
      for (var i = 0; i < sim.arena.length; i++) {
        var a = sim.arena[i];
        if (a !== actor && vivo(a) && j.def.actores.indexOf(a) !== -1) return a;
      }
      return null;
    };
    var mio = js.filter(function (j) { return j.def && j.def.actores && j.def.actores.indexOf(actor) !== -1; })[0];
    if (lado === undefined || !mio) {
      for (var k = 0; k < sim.arena.length; k++) {
        var b = sim.arena[k];
        if (b !== actor && vivo(b) && sim.ladoDeActor && sim.ladoDeActor.get(b) !== lado) return b;
      }
      return null;
    }
    var mios = js.filter(function (j) { return j.def.ladoId === lado; });
    var ellos = js.filter(function (j) { return j.def.ladoId !== lado; });
    if (!ellos.length) return null;
    var directo = ellos[Math.max(0, mios.indexOf(mio))] || ellos[0];
    var r = enCampo(directo);
    if (r) return r;
    // The direct one has no Pokémon left: whoever is on the other side's field
    if (directo.def.actores.some(vivo)) return null;
    for (var n = 0; n < ellos.length; n++) {
      r = enCampo(ellos[n]);
      if (r) return r;
    }
    return null;
  }

  // Names by key from the language files: the form on the field (mega, Gigamax) or the species
  function nombreDe(actor) {
    var d = actor.data || {};
    return window.PR_IDIOMA.nombre(d.clave || actor.key || "");
  }
  // A banner is a key of src/languages, section "banners", with its values. A value is a text or number,
  // or a thing named in the player's language: { pasiva: id }, { poke: actor }, { objeto: cosa },
  // { mov: m }, { tipos: [...] }, { hueco: "baya" } (banners.huecos) or { nombre: key } (a Pokémon or attack by key).
  function nombrarValor(v) {
    if (v === null || typeof v !== "object") return v;
    if ("pasiva" in v) return nombrePasiva(v.pasiva);
    if ("poke" in v) return v.poke ? nombreDe(v.poke) : "";
    if ("objeto" in v) return nombreCosa(v.objeto);
    if ("mov" in v) return nombreMov(v.mov);
    if ("tipos" in v) return nombreTipos(v.tipos);
    if ("hueco" in v) return window.PR_IDIOMA.t("banners.huecos." + v.hueco) || "";
    if ("nombre" in v) return window.PR_IDIOMA.nombre(v.nombre || "");
    return "";
  }
  function textoCartel(clave, valores) {
    return window.PR_IDIOMA.armar("banners." + clave, (valores || []).map(nombrarValor)) || "";
  }
  function cartel(ctx, actor, clave, valores, color) {
    if (window.__PR_CLIMA && window.__PR_CLIMA.cartel) window.__PR_CLIMA.cartel(ctx, actor, textoCartel(clave, valores), color);
    // Combat log (combat-log.js): it keeps the key and the values, the text is built when it is shown
    if (window.__PR_REGISTRO && window.__PR_REGISTRO.cartel) window.__PR_REGISTRO.cartel(ctx, actor, clave, valores);
  }
  // Name of the passive, the boost sound and the gray little box. Drawn by ensayo.js.
  var GRIS = 11184810;
  // Colors of the banners, one per effect class. GRAY: information or "nothing happened".
  // CARTEL_STAT (gold, further below): a stat goes up or down.
  var COLOR_COPIA = 13016319;   // copy or transform (lavender)
  var COLOR_DEVUELVE = 16742938; // gives something back to the rival: damage or status (reddish orange)
  var COLOR_ANULA = 10053375;   // cancels passives (violet)
  var COLOR_CURA = 8908799;     // heals (light blue)
  var COLOR_AMOR = 16738740;    // infatuation (pink)
  var COLOR_NEUTRO = 16775880;  // the rest (cream)
  function avisoPasiva(ctx, actor, clave, valores) {
    if (!ctx || !actor) return;
    try {
      if (ctx.eventos && ctx.eventos.emitir) ctx.eventos.emitir({ tipo: "pasiva", a: actor, texto: textoCartel(clave, valores), c: clave, v: valores, color: GRIS });
      else cartel(ctx, actor, clave, valores, GRIS);
    } catch (err) {}
  }

  // What transformarEn (index.js) needs to return to its own form (like megas.js).
  // The moves are cloned: otherwise, on restoring, already mutated objects would be reused
  // (Sheer Force / Serene Grace) or shared with the rival.
  function forma(actor) {
    // Base types (without the 2nd one invented by the Orb): Transform/Imposter copy the mon's own.
    // Reflect Type (clonarTipos) also stays out: the form to return to has its own types.
    var propios = actor.__tiposAntesDeClon;
    var tiposBase = propios ? propios.tipos.slice() : (actor.__tiposAntesOrbe || actor.tipos);
    var data = actor.data;
    if (data && (propios || actor.__tiposAntesOrbe)) {
      data = Object.assign({}, data, { tipos: tiposBase.slice() });
    }
    return {
      data: data, sheets: actor.sheets, names: actor.names, idleName: actor.idleName,
      sizeFactor: actor.sizeFactor, alcanceFactor: actor.alcanceFactor, radioDeGolpe: actor.radioDeGolpe,
      moves: clonarMovimientos(actor.moves), stats: actor.stats, tipos: tiposBase,
    };
  }

  // ---- Those that read the weather. Each one's weather comes from clima.js (dePasiva): the set one or,
  // if there is none, the arena's (water = rain, grass = sun, ground = sand, ice = snow).
  // With Cloud Nine on the field, none.
  var VEL_CLIMA = { chlorophyll: "sol", "swift-swim": "lluvia", "sand-rush": "arena", "slush-rush": "nieve" };
  var ESQUIVA_CLIMA = { "sand-veil": "arena", "snow-cloak": "nieve" };
  // Leaf Guard: statuses, not confusion
  var ESTADOS_HOJA = { quemadura: 1, congelado: 1, veneno: 1, paralisis: 1, sueno: 1 };
  // Speed from Chlorophyll, Swift Swim, Sand Rush, Slush Rush, Surge Surfer and Unburden: ×2 on the Speed stat
  // (official value; it was 1.5 while it multiplied the final movement)
  var VEL_FACTOR = 2;
  var HIDRATACION = 3;
  // Protosynthesis (with sun) and Quark Drive (with electric terrain): the highest stat of the Pokémon
  // (Attack, Defense, Sp. Atk, Sp. Def or Speed, in that order on a tie) goes up 30% (50% if it is Speed).
  // Only the sun / terrain that was set (a move, a passive): the arena's own weather does not count.
  // As in the originals, the stat is chosen ONCE, when it turns on: it counts stages but not items or other
  // modifiers (Showdown getBestStat(false, true)). It is chosen again only after the weather / terrain went away.
  var IMPULSO = 1.3;
  var IMPULSO_CLIMA = { protosynthesis: "sol", "quark-drive": "electrico" };

  // Electric Terrain / Electric Surge (terrain; Cloud Nine turns it off) or an electric arena ("terrenoElectrico" in its
  // fight data: Eléctrica and Torre)
  function terrenoElectrico(actor) {
    var C = window.__PR_CLIMA;
    if (C && C.hay && C.hay("electrico")) return true;
    var d = C && C.mapaDe && window.__PR_ARENAS && window.__PR_ARENAS.mapa(C.mapaDe(null, actor));
    return !!(d && d.terrenoElectrico === true);
  }
  // The stat that Protosynthesis / Quark Drive raises right now, or null (another passive, or its weather is not on)
  function statImpulsado(ctx, actor) {
    var id = actor && pas(actor);
    var clima = id && IMPULSO_CLIMA[id];
    var C = window.__PR_CLIMA;
    if (!clima || !actor.stats || !(C && C.hay && C.hay(clima, ctx))) {
      if (actor) delete actor.__impulso;
      return null;
    }
    if (actor.__impulso) return actor.__impulso;
    var S = window.__PR_STATS;
    var mejor = null, v = -1;
    ["ataque", "defensa", "ataqueEspecial", "defensaEspecial", "velocidad"].forEach(function (k) {
      var x = S ? S.stat(actor, k, { sinModificadores: true }) : actor.stats[k];
      if (x > v) { v = x; mejor = k; }
    });
    actor.__impulso = mejor;
    return mejor;
  }

  function climaDe(ctx, actor) {
    var C = window.__PR_CLIMA;
    return C && C.dePasiva ? C.dePasiva(ctx, actor) : null;
  }
  function enCampo(a) { return vivo(a) && !a.isRetired && a.hp > 0; }

  // Drip (damage or heal over time): the same as the sandstorm's, in clima.js
  function goteo(a) {
    var C = window.__PR_CLIMA;
    return C && C.goteo ? C.goteo(a.maxHp) : 1;
  }
  function goteoCada() {
    var C = window.__PR_CLIMA;
    return C && C.goteoCada ? C.goteoCada() : 2;
  }

  // anunciar: the "+N" over the Pokémon (drip is not announced, like the storm)
  function cura(ctx, a, n, anunciar) {
    var hecho = a.heal ? a.heal(n) : 0;
    if (hecho > 0 && anunciar) {
      try { ctx.fx.floatingText(a.bodyScreenPoint, "+" + hecho, 7864183, a.depthScale || 1); } catch (e) {}
    }
    return hecho;
  }
  function pierde(a, n) {
    // "No damage" training: nobody loses HP, not even from per-tick drips. Nor once the fight is over
    if (window.__PR_SIN_DANO || a.peleaTerminada) return;
    a.hp = Math.max(0, a.hp - n);
    if (a.drawBars) a.drawBars();
    if (a.hp <= 0 && a.faint) a.faint();
  }
  function estadosDe(a) {
    var l = [];
    if (a.isBurned) l.push("quemadura");
    if (a.isPoisoned) l.push("veneno");
    if (a.isParalyzed) l.push("paralisis");
    if (a.isAsleep) l.push("sueno");
    if (a.isFrozen) l.push("congelado");
    if (a.isConfused) l.push("confusion");
    return l;
  }

  // ---- Negative statuses (PRbloq / PRtras / duration in curvas.js)
  // Limber, Immunity, Insomnia, Vital Spirit, Water Veil, Own Tempo
  var INMUNE = {
    limber: { paralisis: 1 }, immunity: { veneno: 1 }, insomnia: { sueno: 1 },
    "vital-spirit": { sueno: 1 }, "water-veil": { quemadura: 1 }, "own-tempo": { confusion: 1 },
  };
  // Synchronize and Magic Bounce return these to the direct rival
  var DEVUELVE = { quemadura: 1, paralisis: 1, veneno: 1, "veneno-grave": 1 };
  // Magic Bounce sends back every negative status
  var REBOTA = { quemadura: 1, paralisis: 1, veneno: 1, "veneno-grave": 1, sueno: 1, confusion: 1, congelado: 1 };
  var MUDAR_CADA = 3;
  var MUDAR_CHANCE = 0.3;
  var ALMA_CURA_CHANCE = 0.5;
  var PIEL_MILAGRO_CHANCE = 0.5;
  // Contact: the chance that was already decided. If it feels too high or low, it is changed later.
  var CONTACTO_CHANCE = 0.3;
  // Disable of an attack: 12 s. Sleep: 2.5 s. Paralysis and taunt: 5 s. Burn: 6 s.
  // Infatuation blocks all attacks, so it lasts less than Disable (10 s).
  var ENAMORADO = 4; // Cute Charm: 6 → 4 s

  function nombrePasiva(id) { return window.__PR_PASIVAS ? window.__PR_PASIVAS.nombre(id) : id; }
  function avisoGas(ctx, actor, clave, valores) {
    cartel(ctx, actor, clave, valores, COLOR_ANULA);
  }
  function avisarVuelta(ctx, lista) {
    (lista || []).forEach(function (a) {
      if (!enCampo(a)) return;
      var id = a.pasiva;
      if (!id || id === "neutralizing-gas") return;
      avisoGas(ctx, a, "vuelveEfecto", [{ pasiva: id }]);
    });
  }
  // Those on the same side that are on the field (ctx.__sim leaves it in alEntrar)
  function aliados(ctx, actor) {
    var sim = (ctx && ctx.__sim) || (ultimoCtx && ultimoCtx.__sim);
    if (!sim || !sim.arena || !sim.ladoDeActor) return [];
    var lado = sim.ladoDeActor.get(actor);
    return sim.arena.filter(function (a) { return a !== actor && vivo(a) && sim.ladoDeActor.get(a) === lado; });
  }
  function conPasivaCerca(ctx, actor, id) {
    return pas(actor) === id || aliados(ctx, actor).some(function (a) { return pas(a) === id; });
  }
  function curarTodos(a) {
    estadosDe(a).forEach(function (e) { a.curarEstado(e); });
  }

  // ---- Absorb by type (absorbe, in Ti of curvas.js): the hit does not land
  // tipo: the one that does nothing to it; cura: fraction of HP; sube: stat +1 (Ji)
  var ABSORBE = {
    levitate: { tipo: "ground" },
    "water-absorb": { tipo: "water", cura: 1 / 4 },
    "volt-absorb": { tipo: "electric", cura: 1 / 4 },
    "flash-fire": { tipo: "fire" },
    "lightning-rod": { tipo: "electric", sube: "ataqueEspecial" },
    "motor-drive": { tipo: "electric", sube: "velocidad" },
  };
  // Absorbs Fire: after absorbing, its Fire attacks ×1.5 for this many seconds
  var ABSORBE_FUEGO_SEG = 10;
  // Soundproof: sound attacks. Those that do not hit (Supersonic, Growl…) do not go through
  // Ti: the status or drop that lands on it without a hit, up to SONIDO_SEG after a rival
  // cast one, is taken as coming from that attack.
  var SONIDO = { supersonic: 1, growl: 1, roar: 1, screech: 1, "hyper-voice": 1, "bug-buzz": 1, "sonic-boom": 1, sing: 1, "perish-song": 1, "disarming-voice": 1, "alluring-voice": 1, boomburst: 1 };
  var SONIDO_SEG = 2;

  // Misty Terrain active (terrain). Cloud Nine turns it off, like the other terrains.
  function nieblaActiva(ctx) {
    var c = window.__PR_CLIMA;
    var c2 = ctx || ultimoCtx;
    if (!c || !c2) return false;
    if (c.hay) return !!c.hay("niebla", c2);
    return (c.actualTerreno ? c.actualTerreno(c2) : null) === "niebla";
  }
  // Like every terrain, the mist only protects who touches the floor (clima.js pisa)
  function nieblaProtege(ctx, actor) {
    if (!actor || !nieblaActiva(ctx)) return false;
    var C = window.__PR_CLIMA;
    return !(C && C.pisa) || C.pisa(actor);
  }
  function ahora(ctx) {
    return ctx && typeof ctx.reloj === "function" ? ctx.reloj() : performance.now() / 1000;
  }
  function sonidoRival(ctx, actor) {
    var s = ctx && ctx.__sonido;
    return !!s && s.quien !== actor && ahora(ctx) <= s.hasta;
  }
  function insonoro(ctx, actor) {
    var s = ctx && ctx.__sonido;
    if (!s || !s.quien || !actor || actor.__golpeado || !sonidoRival(ctx, actor)) return false;
    return efecto(ctx, actor, s.quien, "soundproof");
  }

  // ---- Damage multipliers (factorDano)
  // Blaze, Torrent, Overgrow, Swarm: ×1.5 to their type at a third of HP or less
  var POCA_VIDA = { blaze: "fire", torrent: "water", overgrow: "grass", swarm: "bug" };
  var POCA_VIDA_UMBRAL = 1 / 3;
  // Reckless: those that also hurt the user (recoil or crashes if it misses)
  var CON_RETROCESO = {
    "double-edge": 1, "brave-bird": 1, "flare-blitz": 1, "wild-charge": 1, "take-down": 1,
    "high-jump-kick": 1, "supercell-slam": 1, "volt-tackle": 1, "jump-kick": 1, "wood-hammer": 1,
    "wave-crash": 1,
  };

  // Iron Fist ×1.2, Mega Launcher ×1.5, Sharpness ×1.5 (the ones in the game)
  var PUNOS = { "bullet-punch": 1, "dynamic-punch": 1, "fire-punch": 1, "ice-punch": 1, "mach-punch": 1, "thunder-punch": 1, "mega-punch": 1, "dizzy-punch": 1, "comet-punch": 1, "focus-punch": 1, "meteor-mash": 1, "sky-uppercut": 1, "shadow-punch": 1 };
  var PULSOS = { "aura-sphere": 1, "dark-pulse": 1, "dragon-pulse": 1, "terrain-pulse": 1, "water-pulse": 1 };
  var CORTES = {
    "aerial-ace": 1, "air-slash": 1, "cross-poison": 1, "fury-cutter": 1, "razor-leaf": 1,
    slash: 1, "x-scissor": 1, cut: 1, "leaf-blade": 1, "night-slash": 1, "air-cutter": 1, "psycho-cut": 1,
  };
  // Aerilate, Pixilate, Galvanize: Normal attacks become this type and hit ×1.2
  var PIEL = { aerilate: "flying", pixilate: "fairy", galvanize: "electric" };
  // Attacks with a rule of their own for their type (js/effects/move-types.js). Of these, PIEL only changes Tera Blast
  // (typeByAbility). Raging Bull is not here: with a form that keeps it Normal it is one more Normal attack
  var OWN_TYPE = { "hidden-power": 1, "weather-ball": 1, "terrain-pulse": 1, "tera-blast": 1, "natural-gift": 1 };
  // Sheer Force: an attack's extra effects (rules of regiones.js, copied into each
  // of the actor's attacks). "prob" is the chance of lowering a stat of the rival.
  // "alzarProb": the chance of throwing it through the air (Hyper Fang, Rolling Kick)
  var EXTRAS = ["quemar", "paralizar", "envenenar", "congelar", "confundir", "amedrentar", "prob", "subirPropio", "alzarProb", "confundirSiBoost"];
  var matrizIntrepido = new WeakMap();
  var matrizGravedad = new WeakMap();

  // bajar / subirPropio usually come shared from regiones.js. Before mutating
  // or wrapping them, each of the actor's moves keeps its own copy.
  function asegurarExtrasPropios(m) {
    if (!m || m.__extrasPropios) return;
    if (m.bajar && typeof m.bajar === "object") {
      var bSrc = m.bajar, bPlain = {};
      Object.keys(bSrc).forEach(function (k) {
        var desc = Object.getOwnPropertyDescriptor(bSrc, k);
        if (desc && typeof desc.get === "function") {
          if (k === "prob" && m.__dichaBase && m.__dichaBase.bajarProb != null) bPlain.prob = m.__dichaBase.bajarProb;
          return;
        }
        bPlain[k] = bSrc[k];
      });
      if (bPlain.prob == null && typeof bSrc.prob === "number") bPlain.prob = bSrc.prob;
      m.bajar = bPlain;
    }
    if (m.subirPropio && typeof m.subirPropio === "object") {
      var sSrc = m.subirPropio, sPlain = {};
      Object.keys(sSrc).forEach(function (k) {
        var desc = Object.getOwnPropertyDescriptor(sSrc, k);
        if (desc && typeof desc.get === "function") {
          if (k === "prob" && m.__dichaBase && m.__dichaBase.subirPropioProb != null) sPlain.prob = m.__dichaBase.subirPropioProb;
          return;
        }
        sPlain[k] = sSrc[k];
      });
      if (sPlain.prob == null && typeof sSrc.prob === "number") sPlain.prob = sSrc.prob;
      m.subirPropio = sPlain;
    }
    m.__extrasPropios = true;
  }

  // On entering with Sheer Force: attacks with an extra effect lose it (they keep it to
  // give it back on leaving) and are noted for the ×1.3
  function quitarExtras(actor) {
    if (!actor || pas(actor) !== "sheer-force" || actor.__potenciaBruta) return;
    actor.__potenciaBruta = {};
    (actor.moves || []).forEach(function (m) {
      asegurarExtrasPropios(m);
      var guardados = {}, hay = false;
      EXTRAS.forEach(function (k) {
        if (k === "subirPropio") {
          // Object { prob, stat, etapas }: it only cancels the chance, it does not delete the structure
          if (m.subirPropio && typeof m.subirPropio.prob === "number" && m.subirPropio.prob > 0) {
            guardados.subirPropioProb = m.subirPropio.prob;
            m.subirPropio.prob = 0;
            hay = true;
          }
          return;
        }
        if (m[k]) { guardados[k] = m[k]; m[k] = 0; hay = true; }
      });
      // Nested drops (Energy Ball, Play Rough…): the engine reads bajar.prob
      if (m.bajar && typeof m.bajar.prob === "number" && m.bajar.prob > 0) {
        guardados.bajarProb = m.bajar.prob;
        m.bajar.prob = 0;
        hay = true;
      }
      if ((m.id === "leech-life" || m.id === "dream-eater") && m.drenar) {
        guardados.drenar = m.drenar;
        m.drenar = 0;
        hay = true;
      }
      if (hay) {
        m.__extrasGuardados = guardados;
        actor.__potenciaBruta[m.id] = 1;
      }
    });
  }
  function devolverExtras(actor) {
    if (!actor || !actor.__potenciaBruta) return;
    (actor.moves || []).forEach(function (m) {
      if (!m.__extrasGuardados) return;
      var g = m.__extrasGuardados;
      Object.keys(g).forEach(function (k) {
        if (k === "bajarProb") {
          if (m.bajar) m.bajar.prob = g.bajarProb;
          return;
        }
        if (k === "subirPropioProb") {
          if (m.subirPropio) m.subirPropio.prob = g.subirPropioProb;
          return;
        }
        m[k] = g[k];
      });
      delete m.__extrasGuardados;
    });
    delete actor.__potenciaBruta;
  }
  // Neutralizing Gas: with the passive off the extras are restored; on coming back, they are removed again.
  function sincronizarPotenciaBruta(actores) {
    (actores || []).forEach(function (a) {
      if (!a || a.pasiva !== "sheer-force") return;
      if (supresion.gas || !enCampo(a)) {
        if (a.__potenciaBruta) devolverExtras(a);
        return;
      }
      quitarExtras(a);
    });
  }
  function conPotenciaBruta(actor, golpe) {
    return !!(actor && pas(actor) === "sheer-force" && actor.__potenciaBruta && golpe && actor.__potenciaBruta[golpe.moveId]);
  }

  function conEstado(a) {
    return !!(a.isBurned || a.isPoisoned || a.isParalyzed || a.isAsleep || a.isFrozen);
  }

  // Raise or lower a stat with its banner (Ji, in curvas.js). Without the bridge, the change
  // still applies, but without the banner.
  var CARTEL_STAT = 16766720;
  // seg: seconds of the change. Use dur("alta" | "media" | "baja"), the standard durations of regions.js
  // (stage rebalance), instead of a loose number.
  // own: its own ability raises its own stat, so its Max Guard does not stop it (Ji).
  function etapa(ctx, actor, stat, delta, seg, own) {
    if (!actor) return 0;
    if (window.__PR_ETAPA) return window.__PR_ETAPA(ctx, actor, stat, delta, seg, undefined, own) || 0;
    return actor.changeStat ? actor.changeStat(stat, delta, seg) : 0;
  }
  // Standard stage duration published by regions.js (window.__PR_DURACIONES). No local fallback number:
  // undefined lets changeStat use its own standard default.
  function dur(nivel) {
    var d = window.__PR_DURACIONES;
    return d ? d[nivel] : undefined;
  }
  function esRival(sim, a, b) {
    if (!sim || !sim.ladoDeActor) return a !== b;
    var la = sim.ladoDeActor.get(a), lb = sim.ladoDeActor.get(b);
    if (la === undefined || lb === undefined) return a !== b;
    return la !== lb;
  }
  function tipoDe(m) {
    if (m && m.tipo) return m.tipo;
    var f = window.__PR_FICHAS && m && m.id && window.__PR_FICHAS[m.id];
    return (f && f.tipo) || "";
  }
  // The type PIEL gives to an attack in battle, or null if it leaves it as it is. type: the one it has without the ability.
  // Tera Blast changes while it is not crystallized
  function typeByAbility(actor, id, type) {
    // (before the ability is given out, reading it would draw one)
    if (!actor || actor.pasiva === undefined) return null;
    var changes = id === "tera-blast" ? !tipoTera(actor) : type === "normal" && !OWN_TYPE[id];
    return changes && PIEL[pas(actor)] || null;
  }
  // The type a copy of an attack has in actor's hands: the attack's own, without its owner's ability. Hidden Power's (and
  // Tera Blast's and Natural Gift's) is the one of whoever uses it
  function typeToCopy(m, actor) {
    if (m.id === "natural-gift") return naturalGift(actor).type;
    if (m.id === "tera-blast" && tipoTera(actor)) return tipoTera(actor);
    return (m.id === "hidden-power" || m.id === "tera-blast") && actor && actor.__hiddenPowerType || m.ownType || tipoDe(m);
  }
  function poderDe(m) {
    if (!m) return 0;
    if (m.poder > 0) return m.poder;
    var f = window.__PR_FICHAS && m.id && window.__PR_FICHAS[m.id];
    return (f && f.poder) || 0;
  }
  // These have a power on their card, but their damage is fixed: nothing raises it (curves.js)
  var FIXED_DAMAGE = { "dragon-rage": 1, "night-shade": 1, "sonic-boom": 1 };
  // Whether a gem can raise this attack's damage
  function canBeRaised(m) { return poderDe(m) > 0 && !FIXED_DAMAGE[m.id]; }
  function mejorPorPoder(lista) {
    var best = lista[0];
    for (var i = 1; i < lista.length; i++) if (poderDe(lista[i]) > poderDe(best)) best = lista[i];
    return best;
  }
  var AUTODESTRUYE = { explosion: 1, "self-destruct": 1, "misty-explosion": 1 };
  // Forewarn: the strongest one. Anticipation: the most powerful super effective one; if there is none, Explosion
  // or Self-Destruct. A free slot, only during this entry.
  function nombreMov(m) {
    return window.PR_IDIOMA.nombre((m && m.id) || "");
  }
  function soltarCopia(actor) {
    if (!actor || !actor.__movesAntesDeCopia) return;
    actor.currentMoves = actor.__movesAntesDeCopia;
    if (actor.selected >= actor.currentMoves.length) actor.selected = 0;
    delete actor.__movesAntesDeCopia;
    delete actor.__copiaPendiente;
  }
  function clonarMov(m) {
    if (!m) return m;
    var copia = {};
    Object.keys(m).forEach(function (k) {
      if (k === "__medidaBase" || k === "__dicha" || k === "__dichaBase" || k === "bajar" ||
          k === "subirPropio" || k === "__extrasPropios" || k === "__extrasGuardados") return;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || typeof desc.get === "function") return;
      copia[k] = m[k];
    });
    // A live type (js/effects/move-types.js) is copied as it is now
    if (m.tipo) copia.tipo = m.ownType || tipoDe(m);
    if (m.__medidaBase) {
      Object.keys(m.__medidaBase).forEach(function (k) { copia[k] = m.__medidaBase[k]; });
    } else {
      ["alcance", "radio"].forEach(function (k) { if (typeof m[k] === "number") copia[k] = m[k]; });
    }
    var db = m.__dichaBase || {};
    ["quemar", "paralizar", "envenenar", "congelar", "confundir", "alzarProb"].forEach(function (k) {
      if (db[k] != null) copia[k] = db[k];
      else if (copia[k] == null && typeof m[k] === "number") copia[k] = m[k];
    });
    if (m.bajar) {
      copia.bajar = {};
      Object.keys(m.bajar).forEach(function (k) {
        if (k === "prob") return;
        var desc = Object.getOwnPropertyDescriptor(m.bajar, k);
        if (!desc || typeof desc.get === "function") return;
        copia.bajar[k] = m.bajar[k];
      });
      copia.bajar.prob = db.bajarProb != null ? db.bajarProb : m.bajar.prob;
    }
    if (m.subirPropio) {
      copia.subirPropio = {};
      Object.keys(m.subirPropio).forEach(function (k) {
        if (k === "prob") return;
        var desc = Object.getOwnPropertyDescriptor(m.subirPropio, k);
        if (!desc || typeof desc.get === "function") return;
        copia.subirPropio[k] = m.subirPropio[k];
      });
      copia.subirPropio.prob = db.subirPropioProb != null ? db.subirPropioProb : m.subirPropio.prob;
    }
    if (db.amedrentar != null) copia.amedrentar = db.amedrentar;
    else if (typeof m.amedrentar === "number") copia.amedrentar = m.amedrentar;
    // Sheer Force leaves the source with extras at 0: recover what was stored for the copy
    if (m.__extrasGuardados) {
      var g = m.__extrasGuardados;
      Object.keys(g).forEach(function (k) {
        if (k === "bajarProb") {
          if (!copia.bajar) copia.bajar = {};
          copia.bajar.prob = g.bajarProb;
          return;
        }
        if (k === "subirPropioProb") {
          if (!copia.subirPropio) copia.subirPropio = {};
          copia.subirPropio.prob = g.subirPropioProb;
          return;
        }
        copia[k] = g[k];
      });
    }
    var ficha = window.__PR_FICHAS && window.__PR_FICHAS[copia.id];
    if (ficha) {
      if (!(copia.poder > 0) && ficha.poder) copia.poder = ficha.poder;
      if (!copia.tipo && ficha.tipo) copia.tipo = ficha.tipo;
      if (!copia.clase && ficha.clase) copia.clase = ficha.clase;
    }
    return copia;
  }
  function clonarMovimientos(lista) {
    return (lista || []).map(clonarMov);
  }
  function copiarAtaque(actor, ctx, sim) {
    if (!actor || !actor.moves || actor.moves.length >= 4 || actor.__movesAntesDeCopia) return;
    var cual = pas(actor);
    if (cual !== "forewarn" && cual !== "anticipation") return;
    var rivales = rivalesDe(sim, actor);
    if (!rivales.length) { actor.__copiaPendiente = true; return; }
    actor.__copiaPendiente = false;
    var propios = {};
    actor.moves.forEach(function (m) { if (m && m.id) propios[m.id] = 1; });
    var ajenos = [];
    rivales.forEach(function (r) {
      (r.moves || []).forEach(function (m) {
        if (m && m.id && !propios[m.id]) ajenos.push({ m: m, dueno: r });
      });
    });
    if (!ajenos.length) return;
    var elegido = null;
    if (cual === "forewarn") elegido = mejorPorPoder(ajenos.map(function (e) { return e.m; }));
    else {
      // With the type the copy will have (clonarMov)
      var sup = ajenos.filter(function (e) {
        var tipo = typeToCopy(e.m, actor);
        return poderDe(e.m) > 0 && tipo && efectividad(ctx, tipo, e.dueno) > 1;
      });
      elegido = sup.length ? mejorPorPoder(sup.map(function (e) { return e.m; })) : null;
      if (!elegido) {
        var auto = ajenos.filter(function (e) { return AUTODESTRUYE[e.m.id]; });
        if (auto.length) elegido = mejorPorPoder(auto.map(function (e) { return e.m; }));
      }
    }
    if (!elegido) return;
    var dueno = null;
    ajenos.forEach(function (e) { if (e.m === elegido) dueno = e.dueno; });
    if (pas(dueno) === "oblivious") {
      avisoDespiste(ctx, actor, dueno);
      return;
    }
    var antes = actor.moves.slice();
    var copia = clonarMov(elegido);
    actor.__movesAntesDeCopia = antes;
    // A copied Weather Ball or Terrain Pulse follows the field too (js/effects/move-types.js)
    actor.currentMoves = window.__PR_MOVE_TYPES.bind(actor, antes.concat([copia]));
    if (actor.selected >= actor.currentMoves.length) actor.selected = 0;
    var rec = actor.recursos;
    if (rec) {
      if (rec.pp) rec.pp.set(copia.id, copia.ppArena || 5);
      if (rec.cooldowns) rec.cooldowns.set(copia.id, 0);
      var max = Math.floor(copia.cargas || 1);
      if (max > 1 && copia.recargaS > 0 && rec.perfiles && rec.cargas) {
        max = Math.min(3, max);
        rec.perfiles.set(copia.id, { max: max, recargaS: copia.recargaS });
        rec.cargas.set(copia.id, max);
      }
    }
    envolverMedidas(actor);
    envolverDicha(actor);
    cartel(ctx, actor, "pasivaCopio", [{ pasiva: cual }, { mov: copia }], COLOR_COPIA);
  }
  function tieneGas(a) { return !!(a && a.pasiva === "neutralizing-gas"); }
  // The one already there and the one leaving at this very moment (the other side is still in a gap or withdrawing).
  function entrandoAhora(j) {
    if (!j || !j.cambio || j.cambio.a == null || !j.def) return null;
    var f = j.cambio.fase;
    if (f !== "retirada" && f !== "hueco" && f !== "salida") return null;
    return j.def.actores[j.cambio.a] || null;
  }
  function refrescarGas(sim, ctx) {
    if (!META["neutralizing-gas"]) { supresion.gas = false; return; }
    var hay = false;
    (sim && sim.arena || []).forEach(function (a) { if (enCampo(a) && tieneGas(a)) hay = true; });
    (sim && sim.jugadores || []).forEach(function (j) { if (tieneGas(entrandoAhora(j))) hay = true; });
    var antes = supresion.gas;
    supresion.gas = hay;
    if (antes !== hay) sincronizarPotenciaBruta(sim && sim.arena);
    if (antes && !hay) avisarVuelta(ctx, sim && sim.arena);
  }
  function esDelJugador(sim, actor) {
    if (!sim || !sim.actoresDe) return false;
    var lista = sim.actoresDe("local") || [];
    return lista.indexOf(actor) !== -1;
  }
  function rivalesDe(sim, actor) {
    if (!sim || !sim.arena) return [];
    return sim.arena.filter(function (a) { return enCampo(a) && esRival(sim, actor, a); });
  }
  // Download: once per entry, when there is already a rival on the field. Attack if its Defense is
  // the lowest; otherwise Sp. Atk.
  function intentarDescarga(ctx, sim, actor) {
    if (!actor || actor.__descarga || pas(actor) !== "download") return;
    var r = rivalDirecto(sim, actor);
    if (!r) return;
    actor.__descarga = true;
    // As in the originals: the rival's Defense and Sp. Def with stages, without other modifiers. A tie gives Sp. Atk.
    var S = window.__PR_STATS;
    var st = S ? { defensa: S.stat(r, "defensa", { sinModificadores: true }), defensaEspecial: S.stat(r, "defensaEspecial", { sinModificadores: true }) } : (r.combatStats || r.stats || {});
    var stat = (st.defensa || 0) < (st.defensaEspecial || 0) ? "ataque" : "ataqueEspecial";
    etapa(ctx, actor, stat, 1, dur("alta"), true);
    cartel(ctx, actor, "pasiva", [{ pasiva: "download" }], CARTEL_STAT);
  }

  // Physical moves that are not contact even if they land with "chopped" contact (Egg Bomb, Rock Throw, Barrage)
  var SIN_CONTACTO = { "egg-bomb": 1, "rock-blast": 1, barrage: 1, "seed-bomb": 1, "sacred-fire": 1 };
  function esContacto(golpe) {
    if (!golpe || golpe.clase !== "fisico" || SIN_CONTACTO[golpe.moveId]) return false;
    // Sky Uppercut keeps a "proyectil" hitbox so it can hit targets in the air.
    // The punch itself is contact.
    if (golpe.moveId === "sky-uppercut") return true;
    var c = golpe.contacto;
    return c === "melee" || c === "picado" || c === "emerger";
  }

  // Berries and items. The berry changes owner in the save immediately. The expensive item
  // only moves in the fight's memory: on reloading it stays with whoever had it.
  // Item names come from the catalog (src/languages, section "items")
  var UMBRAL_BAYA = { zidra: 0.5, lichi: 0.25, aranja: 0.5, gonlan: 0.25, aslac: 0.25 };
  var COSECHA_S = 4;
  // Glitch (MissingNo.): its one-use items (berry, gem, herb, seed, Z crystal, insurances, Focus Sash) are not used up: they
  // work again the next time it enters the field (alEntrar), and stay in the save. They can still be stolen
  function recargaError(objetos, campo) {
    if (!objetos) return;
    if (!objetos.__recargaError) objetos.__recargaError = {};
    objetos.__recargaError[campo] = true;
  }
  function recargarError(ctx, actor) {
    var o = actor && actor.objetos;
    if (!o || !o.__recargaError) return;
    // Two of the same kind (two berries): a single notice
    var avisados = {};
    Object.keys(o.__recargaError).forEach(function (campo) {
      delete o.__recargaError[campo];
      if (!o[campo]) return;
      o[campo] = false;
      var cosa = cosaDeMarca(o, campo);
      if (!cosa || avisados[tipoHueco(cosa)]) return;
      avisados[tipoHueco(cosa)] = true;
      avisoRecupera(ctx, actor, cosa);
    });
  }
  // The item each "used up" flag is about: some go by slot, the Focus Sash and the policies by what they are
  var EFECTO_DE_MARCA = { bandaGastada: "banda", seguroGastado: "seguro", seguroFalloGastado: "seguroFallo" };
  function cosaDeMarca(o, campo) {
    var k = EFECTO_DE_MARCA[campo];
    if (!k) return campo === "equipableGastado" ? o.equipable : o.baya;
    return [o.equipable, o.baya].filter(function (c) { return c && c.efecto && c.efecto.k === k; })[0];
  }
  // In the player's language
  function nombreCosa(cosa) {
    return (cosa && cosa.nombre) || "";
  }
  function esCristalZ(cosa) {
    return !!(cosa && (cosa.clase === "cristal" || (cosa.efecto && (cosa.efecto.k === "zTipo" || cosa.efecto.k === "zExclusivo"))));
  }
  // Kind of slot, a key of banners.huecos
  function tipoHueco(cosa) {
    var k = cosa && cosa.efecto && cosa.efecto.k;
    if (k === "seguro" || k === "seguroFallo") return "seguro";
    if (cosa && (cosa.clase === "cristal" || k === "zTipo" || k === "zExclusivo")) return "cristal";
    if (cosa && cosa.clase === "consumible") return "consumible";
    if (cosa && cosa.clase === "baya") return "baya";
    return "objeto";
  }
  function avisoRecupera(ctx, actor, cosa) {
    cartel(ctx, actor, "recupera", [{ hueco: tipoHueco(cosa) }], COLOR_CURA);
  }
  // The save follows what gets used up, a Z crystal or a policy that left or came into a slot; a held item only moves in
  // the fight. hueco: "baya" or "equipable". perdida: the item that left it (without it, the one used up there)
  function guardarHueco(actor, hueco, perdida) {
    if (!actor || actor.slotColeccion == null || !actor.bolsillo || !window.__PR_BAYA) return;
    var o = actor.objetos, cosa = o && o[hueco];
    // Z crystal: stays equipped after use (only exhausted for this fight). Real berries are erased.
    var id = cosa && (!o[MARCA_DE[hueco]] || esCristalZ(cosa)) ? cosa.id : null;
    perdida = perdida || cosa;
    window.__PR_BAYA(actor.bolsillo, actor.slotColeccion, id, hueco === "baya" ? "baya" : "objeto", perdida && perdida.id);
  }
  // Harvest: a while after eating a berry, 50% that it comes back (each slot counts its own)
  function cosechar(ctx, actor, dt) {
    var o = actor.objetos;
    Object.keys(o.__cosecha).forEach(function (h) {
      o.__cosecha[h] -= dt;
      if (o.__cosecha[h] > 0) return;
      delete o.__cosecha[h];
      if (!o[h] || !o[MARCA_DE[h]] || esCristalZ(o[h]) || pas(actor) !== "harvest" || rndSim(ctx) >= 0.5) return;
      o[MARCA_DE[h]] = false;
      guardarHueco(actor, h);
      avisoRecupera(ctx, actor, o[h]);
    });
  }
  // One of each per Pokémon: "cristal" (Z crystal) or "seguro" (policy); null for the rest. Both fit either slot
  function unicoDe(cosa) {
    var k = cosa && cosa.efecto && cosa.efecto.k;
    if (k === "seguro" || k === "seguroFallo") return "seguro";
    if (k === "zTipo" || k === "zExclusivo") return "cristal";
    return null;
  }
  // The slots, and the flag of what is used up in each one
  var MARCA_DE = { baya: "bayaGastada", equipable: "equipableGastado" };
  function otroHueco(hueco) { return hueco === "baya" ? "equipable" : "baya"; }
  function esTera(cosa) {
    var k = cosa && cosa.efecto && cosa.efecto.k;
    return k === "teraNatural" || k === "teraAstral";
  }
  // MissingNo. holds any item in either slot (also while it is transformed)
  function llevaTodo(actor) {
    var f = actor && (actor.__formaAntesDeTransformar || actor);
    return !!(f && f.data && f.data.dex === MISSINGNO);
  }
  // Truly used up and gone (berries, herbs, seeds, gems): Harvest and Unburden only count these. Crystals and
  // policies stay equipped
  function seVa(cosa) {
    return !!cosa && (cosa.clase === "baya" || cosa.clase === "consumible");
  }
  // Kept in the save when it changes hands or is lost: what gets used up, Z crystals and policies. Held items are not
  function seGuarda(cosa) { return seVa(cosa) || !!unicoDe(cosa); }
  // Something in this slot that gets used up and is not yet: a berry, herb, seed or gem, a Z crystal, a policy or a
  // Focus Sash (Incinerate burns them)
  function consumibleVivo(vo, campo) {
    var cosa = vo && vo[campo];
    if (!cosa) return false;
    var k = cosa.efecto && cosa.efecto.k;
    if (k === "seguro") return !vo.seguroGastado;
    if (k === "seguroFallo") return !vo.seguroFalloGastado;
    if (k === "banda") return !vo.bandaGastada;
    return seGuarda(cosa) && !vo[MARCA_DE[campo]];
  }
  function tieneCosa(obj, campo) {
    return !!(obj && obj[campo] && !obj[MARCA_DE[campo]]);
  }
  function cascaron(molde, campo, cosa) {
    var base = {
      equipable: null, baya: null, puedeEvolucionar: 0, bayaGastada: false, equipableGastado: false,
      bandaGastada: false, vidasferaCobrada: false, sinDano: 0, vidaVista: -1, restosAcumulado: 0
    };
    base[campo] = cosa;
    var proto = molde && Object.getPrototypeOf(molde);
    return proto && proto.bayaSinGastar ? Object.assign(Object.create(proto), base) : base;
  }
  function esBanda(cosa) {
    return !!(cosa && cosa.efecto && cosa.efecto.k === "banda");
  }
  // campo: what it takes, by what the item is and in whichever slot the victim holds it: "baya" (berries, herbs, seeds,
  // gems) or "equipable" (held items). If there is nothing of that it can take, a Z crystal or a policy, first the one in
  // the slot of that name. Covet / Pickup ("baya") also take a Focus Sash not used yet; the sash, like any held
  // item, is only for this fight (never saved: it stays with its owner).
  // It goes to the thief's slot for that kind of item, which must be empty (MissingNo.: or to its other slot). Never the
  // same item twice, nor two crystals, two policies or two Tera items.
  function robarCampo(ctx, ladron, victima, campo, marca, desdeAtaque) {
    var vo = victima && victima.objetos;
    if (!ladron || !vo || ladron === victima) return false;
    var lo = ladron.objetos;
    // Used up and gone leaves its slot free; an exhausted Z crystal does not (it stays equipped)
    var libre = function (c) {
      return !(lo && lo[c]) || (!tieneCosa(lo, c) && !unicoDe(lo[c]));
    };
    var choca = function (cosa, c) {
      var suya = lo && lo[otroHueco(c)], u = unicoDe(cosa);
      return !!suya && (suya.id === cosa.id || !!u && u === unicoDe(suya) || esTera(cosa) && esTera(suya));
    };
    var lugarPara = function (cosa, c) {
      if (libre(c) && !choca(cosa, c)) return c;
      var o = otroHueco(c);
      return llevaTodo(ladron) && libre(o) && !choca(cosa, o) ? o : null;
    };
    var otro = otroHueco(campo), origen = null, destino = null;
    var probar = function (c, sirve, a) {
      if (origen || !tieneCosa(vo, c) || !sirve(vo[c])) return;
      destino = lugarPara(vo[c], a);
      if (destino) origen = c;
    };
    var suyo = function (cosa) { return !unicoDe(cosa) && seVa(cosa) === (campo === "baya"); };
    var bandaViva = function (cosa) { return campo === "baya" && esBanda(cosa) && !vo.bandaGastada; };
    probar(campo, suyo, campo);
    probar(otro, suyo, campo);
    probar(campo, unicoDe, campo);
    probar("equipable", bandaViva, "equipable");
    probar("baya", bandaViva, "equipable");
    probar(otro, unicoDe, campo);
    if (!origen) return false;
    if (pas(victima) === "sticky-hold" && (!desdeAtaque || efecto(ctx, victima, ladron, "sticky-hold"))) {
      cartel(ctx, victima, "pasiva", [{ pasiva: "sticky-hold" }], GRIS);
      return false;
    }
    if (pas(victima) === "oblivious") {
      avisoDespiste(ctx, ladron, victima);
      return false;
    }
    var cosa = vo[origen];
    vo[origen] = null;
    if (window.__PR_ELECCION_PERDIDA) window.__PR_ELECCION_PERDIDA(victima, cosa);
    vo[MARCA_DE[origen]] = false;
    if (!ladron.objetos) ladron.objetos = cascaron(vo, destino, cosa);
    else {
      ladron.objetos[destino] = cosa;
      ladron.objetos[MARCA_DE[destino]] = false;
    }
    if (esBanda(cosa)) ladron.objetos.bandaGastada = false;
    if (vo.vacio || (!vo.equipable && !vo.baya)) victima.objetos = null;
    if (seGuarda(cosa)) {
      guardarHueco(victima, origen, cosa);
      guardarHueco(ladron, destino);
    }
    if (seVa(cosa) && pas(victima) === "unburden") victima.__liviano = true;
    // Tera Orb: the extra type goes with the item (victim loses it; thief gains it).
    if (esTera(cosa)) {
      aplicarTipoExtraOrbe(victima);
      aplicarTipoExtraOrbe(ladron);
      colaAvisoTera(ladron);
    }
    cartel(ctx, ladron, "robo", [{ poke: ladron }, { objeto: cosa }], COLOR_NEUTRO);
    if (marca && window.__PR_MARCA) window.__PR_MARCA(ctx, victima, marca);
    return true;
  }
  // Takes out of a slot what gets used up there (campo), which is lost: Incinerate, Pluck and Bug Bite. Gives the item, or null
  function takeConsumable(ctx, atacante, victima, campo) {
    var vo = victima && victima.objetos;
    if (!vo || !campo || atacante === victima) return null;
    if (pas(victima) === "sticky-hold" && efecto(ctx, victima, atacante, "sticky-hold")) {
      cartel(ctx, victima, "pasiva", [{ pasiva: "sticky-hold" }], GRIS);
      return null;
    }
    if (pas(victima) === "oblivious") {
      avisoDespiste(ctx, atacante, victima);
      return null;
    }
    var cosa = vo[campo];
    vo[campo] = null;
    vo[MARCA_DE[campo]] = false;
    if (seGuarda(cosa)) guardarHueco(victima, campo, cosa);
    if (seVa(cosa) && pas(victima) === "unburden") victima.__liviano = true;
    if (vo.vacio || (!vo.equipable && !vo.baya)) victima.objetos = null;
    return cosa;
  }
  // Pluck and Bug Bite: the rival's berry (in any slot) is eaten by the one attacking, who gets its effect at once, whatever its PS.
  // Herbs, seeds and gems are not berries
  function eatBerry(ctx, atacante, victima) {
    var vo = victima && victima.objetos;
    var campo = ["baya", "equipable"].filter(function (c) { return tieneCosa(vo, c) && vo[c].clase === "baya"; })[0];
    if (!atacante || !atacante.isAlive) return false;
    var cosa = takeConsumable(ctx, atacante, victima, campo);
    if (!cosa) return false;
    cartel(ctx, atacante, "comio", [{ poke: atacante }, { objeto: cosa }, { poke: victima }], COLOR_NEUTRO);
    if (window.__PR_BERRY_EFFECT) window.__PR_BERRY_EFFECT(ctx, atacante, cosa.efecto.k);
    return true;
  }
  // Incinerate: what gets used up is burned (a berry, herb, seed or gem in any slot; else a Z crystal, a policy or a Focus
  // Sash, berry slot first) and erased from the save, except the Focus Sash (only lost for this fight); it does not go
  // to the attacker (that is Covet, or Pluck / Bug Bite, which eat the berry).
  function destruirBaya(ctx, atacante, victima) {
    var vo = victima && victima.objetos;
    var vivos = ["baya", "equipable"].filter(function (c) { return consumibleVivo(vo, c); });
    var campo = vivos.filter(function (c) { return seVa(vo[c]); })[0] || vivos[0];
    var cosa = takeConsumable(ctx, atacante, victima, campo);
    if (!cosa) return false;
    cartel(ctx, victima, "quemo", [{ poke: victima }, { objeto: cosa }], COLOR_NEUTRO);
    return true;
  }
  // Slot of what Knock Off would throw away: what is in the item slot unless it is a berry, herb, seed or gem; else a held
  // item in the berry slot. null: nothing (its extra damage asks the same, hoenn-swipe.js)
  function huecoTirable(actor) {
    var vo = actor && actor.objetos;
    if (!vo) return null;
    if (vo.equipable && !seVa(vo.equipable)) return "equipable";
    return vo.baya && !seGuarda(vo.baya) ? "baya" : null;
  }
  // Knock Off: the hit throws away the held item (not the berry); Sticky Hold keeps it.
  // The item is lost for the rest of the fight; it does NOT go to the attacker (that is Thief).
  // Returns the item id, or undefined if nothing was lost.
  function quitarEquipable(ctx, atacante, victima) {
    var vo = victima && victima.objetos;
    var hueco = huecoTirable(victima);
    if (!hueco || atacante === victima) return undefined;
    if (pas(victima) === "sticky-hold" && efecto(ctx, victima, atacante, "sticky-hold")) {
      cartel(ctx, victima, "pasiva", [{ pasiva: "sticky-hold" }], GRIS);
      return undefined;
    }
    if (pas(victima) === "oblivious") {
      avisoDespiste(ctx, atacante, victima);
      return undefined;
    }
    var cosa = vo[hueco];
    vo[hueco] = null;
    vo[MARCA_DE[hueco]] = false;
    if (window.__PR_ELECCION_PERDIDA) window.__PR_ELECCION_PERDIDA(victima, cosa);
    if (vo.vacio || (!vo.equipable && !vo.baya)) victima.objetos = null;
    aplicarTipoExtraOrbe(victima);
    cartel(ctx, victima, "perdio", [{ poke: victima }, { objeto: cosa }], COLOR_NEUTRO);
    return cosa.id;
  }
  // Flies: Flying type, or Levitating (Levitate). Sand Tomb does not trap them (except under Gravity).
  function vuela(actor) {
    if (!actor) return false;
    if ((actor.tipos || []).indexOf("flying") !== -1) return true;
    return pas(actor) === "levitate";
  }
  // What does not let it return to the Poké Ball, or null: Bind's root, the trap of a move (Mean Look, Spider Web, Terror) or
  // a passive of the one in front. by: its name, as a path of the language files
  function trapOf(sim, actor) {
    if (sim && !sim.arena && sim.reglas && sim.reglas.arena) sim = sim.reglas;
    if (!sim || !actor || !actor.isAlive || actor.hp <= 0) return null;
    // Run Away: no trap keeps it from switching
    if (pas(actor) === "run-away") return null;
    if (actor.raizLeft > 0) return { cause: "bound" };
    if (actor.menores && actor.menores.trabado) return { cause: "held", by: actor.menores.trabaPor };
    var rivales = rivalesDe(sim, actor);
    var C = window.__PR_CLIMA;
    for (var i = 0; i < rivales.length; i++) {
      var p = pas(rivales[i]);
      // Gravity: Flying/Levitating count as grounded → Sand Tomb does trap them
      if (p === "shadow-tag" || p === "magnet-pull" && (actor.tipos || []).indexOf("steel") !== -1 ||
        p === "arena-trap" && (C && C.enSuelo ? C.enSuelo(actor) : !vuela(actor))) return { cause: "held", by: "passives." + p + ".nombre" };
    }
    return null;
  }
  function intentarRobo(ctx, sim, actor) {
    if (!actor || actor.__roboHecho) return;
    var p = pas(actor);
    if (p !== "pickup" && p !== "frisk") return;
    if (!rivalDirecto(sim, actor)) { actor.__roboPendiente = true; return; }
    actor.__roboHecho = true;
    actor.__roboPendiente = false;
    robarCampo(ctx, actor, rivalDirecto(sim, actor), p === "pickup" ? "baya" : "equipable");
  }
  function ponerEstado(ctx, quien, cual) {
    var E = window.__PR_ESTADO;
    if (!E || !quien) return false;
    if (cual === "quemadura") return !!E.quemar(ctx, quien);
    if (cual === "veneno") return !!E.envenenar(ctx, quien);
    if (cual === "paralisis") return !!E.paralizar(ctx, quien);
    if (cual === "sueno") return !!E.dormir(ctx, quien);
    return false;
  }

  function quitarSubidas(a) {
    if (!a || !a.stages) return false;
    var hubo = false;
    a.stages.forEach(function (v, k) {
      if (v && v.etapas > 0) { a.stages.delete(k); hubo = true; }
    });
    if (hubo && a.drawBars) a.drawBars();
    return hubo;
  }
  // Astral Tera Shard (tipos[0]) / Tera Orb (tipos[1]): boosted type.
  // Orb on a mono-type: invents a 2nd type (count of attack types; tie/empty → random)
  // and leaves it in actor.tipos until it loses the Orb. Magic Room: no boost (STAB ×2 /
  // mono-type defense / aura); the extra type remains.
  var TIPOS_TERA_LISTA = ["normal", "fire", "water", "electric", "grass", "ice", "fighting", "poison", "ground",
    "flying", "psychic", "bug", "rock", "ghost", "dragon", "dark", "steel", "fairy"];
  // Type names: src/languages, section "types"
  function nombreTipos(tipos) {
    var nombres = window.PR_IDIOMA.seccion("types") || {};
    return (tipos || []).map(function (t) { return nombres[t] || t; }).join("/");
  }
  // The effect of the Tera item it holds, in either slot (never two)
  function efectoTeraDe(actor) {
    var o = actor && actor.objetos;
    var cosa = o && (esTera(o.equipable) ? o.equipable : esTera(o.baya) ? o.baya : null);
    return cosa ? cosa.efecto : null;
  }
  function baseTiposOrbe(actor) {
    if (actor && actor.__tiposAntesOrbe) return actor.__tiposAntesOrbe.slice();
    return ((actor && actor.tipos) || []).slice();
  }
  function restaurarTiposBaseOrbe(actor) {
    if (!actor || !actor.__tiposAntesOrbe) return;
    var base = actor.__tiposAntesOrbe.slice();
    actor.tipos = base;
    if (actor.data) actor.data = Object.assign({}, actor.data, { tipos: base.slice() });
    delete actor.__tiposAntesOrbe;
    if (actor.drawBars) { actor.barsKey = ""; actor.drawBars(); }
  }
  // The types repeated the most that are not in "own" (several if they tie); with none, any of the others.
  // The Tera Orb's 2nd type and Hidden Power's
  function mostRepeatedTypes(types, own) {
    var counts = {}, best = 0;
    types.forEach(function (t) {
      if (TIPOS_TERA_LISTA.indexOf(t) === -1 || own.indexOf(t) !== -1) return;
      counts[t] = (counts[t] || 0) + 1;
      best = Math.max(best, counts[t]);
    });
    var out = Object.keys(counts).filter(function (t) { return counts[t] === best; });
    return out.length ? out : TIPOS_TERA_LISTA.filter(function (t) { return own.indexOf(t) === -1; });
  }
  // Chooses 2nd type: more attacks of that type (≠ primary); tie or none → random.
  function elegirTipoExtraOrbe(actor, primario) {
    var types = ((actor && actor.moves) || []).filter(function (m) { return m && countsForOrb(m.id); }).map(function (m) { return m.tipo; });
    return azar(mostRepeatedTypes(types, [primario]), "tera:" + (actor && actor.key) + ":" + (actor && actor.nivel));
  }
  // An attack with a rule of its own for its type does not count, except Hidden Power's (fixed for the whole battle)
  function countsForOrb(id) { return id === "hidden-power" || !OWN_TYPE[id]; }
  // The types Hidden Power can have (and Tera Blast's, without a Tera item): the Tera Orb's rule over the other attacks
  function hiddenPowerTypes(form, own, ids, cards) {
    return mostRepeatedTypes((ids || []).filter(function (id) { return id && !OWN_TYPE[id]; })
      .map(function (id) { return typeBeforeBattle(id, form, own, ids, cards); }), own || []);
  }
  // The type an attack will have in battle as far as it is known before it starts, without its ability; "random" if it is
  // drawn when the fight is set up. For the rule above and for the attacks and items the CPU gets (local-server.js), never
  // for the menus: they show the card's. form: the key, with MissingNo.'s form; own: the Pokémon's types
  function typeBeforeBattle(id, form, own, ids, cards) {
    var card = (cards || window.__PR_FICHAS || {})[id] || {};
    if (id === "raging-bull") return window.__PR_TIPOS_FURIA_TAURINA[form] || card.tipo;
    if (id !== "hidden-power" && id !== "tera-blast") return card.tipo;
    var options = hiddenPowerTypes(form, own, ids, cards);
    return options.length === 1 ? options[0] : "random";
  }
  // Drawn once, when the fighter is ready (js/effects/move-types.js reads it): the same on both PCs and in the replay. Every
  // fighter has its own, also without the attack: it can copy it
  function fixHiddenPower(actor) {
    var ids = (actor.moves || []).map(function (m) { return m && m.id; });
    actor.__hiddenPowerType = azar(hiddenPowerTypes(actor.__spriteMissing || actor.key, actor.tipos, ids),
      "hidden-power:" + actor.key + ":" + actor.nivel);
  }
  // Natural Gift takes its type and power from the berry it holds at that moment (in either slot), without spending it: 100
  // and the berry's type with those that protect from one; 80 and its own type (the crystallized one first) with the rest.
  // Without a berry, 60 and Normal
  function naturalGift(actor) {
    var o = actor && actor.objetos, C = window.__PR_CLIMA;
    var isBerry = function (slot) { return tieneCosa(o, slot) && o[slot].clase === "baya"; };
    var slot = C && C.ignoraObjetos && C.ignoraObjetos() ? null : isBerry("baya") ? "baya" : isBerry("equipable") ? "equipable" : null;
    if (!slot) return { type: "normal", power: 60 };
    var ef = o[slot].efecto || {};
    return ef.k === "resiste" ? { type: ef.tipo, power: 100 } : { type: tipoTera(actor) || (actor.tipos || [])[0] || "normal", power: 80 };
  }
  // Injects tipos[1] on a mono-type with an Orb. Reuses __teraExtra if already chosen in this battle.
  // Without an Orb: restores base types and clears the cache.
  function aplicarTipoExtraOrbe(actor) {
    if (!actor) return null;
    var ef = efectoTeraDe(actor);
    if (!ef || ef.k !== "teraAstral") {
      restaurarTiposBaseOrbe(actor);
      delete actor.__teraExtra;
      return null;
    }
    var base = baseTiposOrbe(actor);
    if (base.length >= 2) {
      restaurarTiposBaseOrbe(actor);
      delete actor.__teraExtra;
      return null;
    }
    if (!base.length) return null;
    if (!actor.__teraExtra) actor.__teraExtra = elegirTipoExtraOrbe(actor, base[0]);
    var extra = actor.__teraExtra;
    if (!extra) return null;
    if (!actor.__tiposAntesOrbe) actor.__tiposAntesOrbe = base.slice();
    var nuevos = [base[0], extra];
    actor.tipos = nuevos;
    if (actor.data) actor.data = Object.assign({}, actor.data, { tipos: nuevos.slice() });
    if (actor.drawBars) { actor.barsKey = ""; actor.drawBars(); }
    return extra;
  }
  function tipoTera(actor) {
    var C = window.__PR_CLIMA;
    if (C && C.ignoraObjetos && C.ignoraObjetos()) return null;
    var ef = efectoTeraDe(actor);
    if (!ef) return null;
    var tipos = actor.tipos || [];
    if (ef.k === "teraNatural") return tipos[0] || null;
    if (ef.k === "teraAstral") {
      if (tipos.length >= 2) return tipos[1];
      return actor.__teraExtra || null;
    }
    return null;
  }
  // Flash on entry (rings): fired on the tera-aura tick when the FX is ready.
  function colaAvisoTera(actor) {
    var t = tipoTera(actor);
    if (!t || !actor) return;
    actor.__teraUsada = true; // missions: one tera per battle (counted at the end)
    actor.__teraAviso = { tipo: t, c: "teraCristalizo", v: [{ poke: actor }, { tipos: [t] }] };
  }
  function tiposDefensa(actor) {
    var t = tipoTera(actor);
    return t ? [t] : ((actor && actor.tipos) || []);
  }
  // The same calculation as the formula (dr in regiones.js): ctx.matriz[type][defender's type]
  function efectividad(ctx, tipo, defensor) {
    var fila = ctx && ctx.matriz && ctx.matriz[tipo];
    if (!fila || !defensor) return 1;
    return tiposDefensa(defensor).reduce(function (e, t) { return e * (fila[t] == null ? 1 : fila[t]); }, 1);
  }
  // Same Pokémon: same species and form (sprite key), as Rivalry needs it
  // Sex (manifest "gender"): male, female, any (either) or none
  function sexo(a) {
    var g = a && a.data && a.data.gender;
    return g === "male" || g === "female" || g === "any" ? g : "none";
  }
  function sexoOpuesto(a, b) {
    var x = sexo(a), y = sexo(b);
    return (x === "male" && y === "female") || (x === "female" && y === "male");
  }
  // Cute Charm and G-Max Cuddle: chance to infatuate by the sex of the holder and the other one.
  // Opposite sex 100%; any on either side 50%; none on either side or the same sex 0%
  function chanceEnamorar(portador, otro) {
    var x = sexo(portador), y = sexo(otro);
    if (x === "none" || y === "none") return 0;
    if (x === "any" || y === "any") return 0.5;
    return x !== y ? 1 : 0;
  }
  // Weight in battle (kg): the official one; Light Metal halves it (Mold Breaker of `contra` ignores that);
  // Dynamax / Gigamax multiply it by their size (the Gigamax entry has the normal form's weight)
  function pesoKg(a, contra) {
    var p = (a && a.data && a.data.pesoKg) || 0;
    var liviano = contra ? efecto(ultimoCtx, a, contra, "light-metal") : pas(a) === "light-metal";
    if (liviano) p *= 0.5;
    var D = window.__PR_DINAMAX;
    if (D && D.activo(a)) p *= D.tam;
    return p;
  }
  // Height in battle (m): the official one; Dynamax multiplies it by its size, a Gigamax form already has its own
  function alturaM(a) {
    var h = (a && a.data && a.data.alturaM) || 0;
    var D = window.__PR_DINAMAX;
    if (D && D.activo(a) && !a.__antesDeGigamax) h *= D.tam;
    return h;
  }
  function mismoPokemon(a, b) {
    return !!(a && b && a.key && a.key === b.key);
  }
  function compartenTipo(a, b) {
    var tb = b.tipos || [];
    return (a.tipos || []).some(function (t) { return tb.indexOf(t) !== -1; });
  }

  // Reflect Type / Clonatipo: ONLY the types of the foe (no stats, moves, passive or form).
  // Same path as Transform's types (copiarDe) and the Astral Tera Shard: actor.tipos + actor.data.tipos,
  // the rival's base types (without a foreign Orb's extra), and the own Orb's extra recalculated after.
  // They last until it returns to the Poké Ball (alSalir → soltarClonTipos).
  function mismosTipos(a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (b.indexOf(a[i]) === -1) return false;
    return true;
  }
  function tiposBaseDe(actor) {
    return ((actor && (actor.__tiposAntesOrbe || actor.tipos)) || []).slice();
  }
  function soltarClonTipos(actor) {
    var c = actor && actor.__tiposAntesDeClon;
    if (!c) return;
    delete actor.__tiposAntesDeClon;
    delete actor.__tiposAntesOrbe;
    // HUD (arena.js prMT) only reads live tipos when this flag is set — clear it with the clone.
    delete actor.__tiposDePuesto;
    actor.tipos = c.tipos.slice();
    if (actor.data) actor.data = Object.assign({}, actor.data, { tipos: c.tipos.slice() });
    if (actor.drawBars) { actor.barsKey = ""; actor.drawBars(); }
  }
  function clonarTipos(actor, rival, ctx) {
    if (!actor || !rival || actor === rival) return false;
    var nuevos = tiposBaseDe(rival);
    if (!nuevos.length) return false;
    var yaIguales = mismosTipos(tiposBaseDe(actor), nuevos);
    // Always allow a re-cast (long room-like CD): if types already match, still succeed with FX/banner
    // so the move is not permanently locked after the first use against the same foe.
    if (!actor.__tiposAntesDeClon) actor.__tiposAntesDeClon = { tipos: baseTiposOrbe(actor) };
    if (actor.__teraExtra && actor.__teraExtraGuardado == null) actor.__teraExtraGuardado = actor.__teraExtra;
    delete actor.__teraExtra;
    delete actor.__tiposAntesOrbe;
    actor.tipos = nuevos;
    actor.data = Object.assign({}, actor.data, { tipos: nuevos.slice() });
    // So the battle HUD portrait shows the copied types (not the dex ones).
    actor.__tiposDePuesto = true;
    if (actor.drawBars) { actor.barsKey = ""; actor.drawBars(); }
    aplicarTipoExtraOrbe(actor);
    if (yaIguales) {
      cartel(ctx, actor, "sigueTipo", [{ poke: actor }, { tipos: nuevos }], COLOR_COPIA);
    } else {
      cartel(ctx, actor, "ahoraTipo", [{ poke: actor }, { tipos: nuevos }], COLOR_COPIA);
    }
    return true;
  }

  function copiar(actor, id, origen) {
    if (actor.__pasivaAntesDeCopia === undefined) actor.__pasivaAntesDeCopia = actor.pasiva;
    actor.pasiva = id;
    anotar(actor, origen);
  }
  // Receiver: the ally that remains takes the passive of the one that fainted.
  // The banner appears over the one that copied. It does not trigger the new passive's entry effect.
  function reaccionQuimica(ctx, caido) {
    if (!caido || !caido.pasiva || NO_CALCABLES[caido.pasiva]) return;
    var id = caido.pasiva;
    aliados(ctx, caido).forEach(function (a) {
      if (pas(a) !== "power-of-alchemy") return;
      copiar(a, id, "reaccion");
      envolverMedidas(a);
      envolverDicha(a);
      quitarExtras(a);
      cartel(ctx, a, "haCopiado", [{ poke: a }, { pasiva: id }], COLOR_COPIA);
    });
  }

  // Compound Eyes enlarges the radius. Keen Eye lengthens the reach. Hustle shrinks
  // both on physical moves. The number lives in the record each attack already reads (and the aim
  // circle): a getter, so Neutralizing Gas can turn it off without touching the attacks one by one.
  // What the attack already copied when cast continues, like the rest of what is already active.
  // fan: the melee fans (claws, kicks, tails...), whose size is in each attack's code and not in its card (fanScale
  // below): Compound Eyes and Keen Eye both enlarge them
  var MEDIDA = {
    "compound-eyes": { radio: 1.5, fan: 1.5 },
    "keen-eye": { alcance: 1.5, fan: 1.5 },
    hustle: { alcance: 0.5, radio: 0.5, fan: 0.5, soloFisico: 1 },
  };
  // Dynamax / Gigamax: how much the reach and the size of an attack grow while it lasts (the ×3 body made melee moves look tiny)
  var DYNAMAX_SIZE = 1.5;
  // A barrier on the floor (Reflect, Light Screen, the domes of Gigamax Lapras): its radius is the zone it protects
  function isBarrier(move) { return !!move && move.familia === "pantalla"; }
  function factorMedida(actor, move, campo) {
    var f = 1, m = MEDIDA[pas(actor)];
    if (m && m[campo] != null && !(m.soloFisico && (!move || move.clase !== "fisico"))) f = m[campo];
    // Wide Lens (item): +15% reach and radius
    if (actor && actor.objetos && actor.objetos.lleva && actor.objetos.lleva("lupa")) f *= 1.15;
    // A barrier grows as much as the Dynamax body, or the body would not fit inside
    if (actor && actor.__dinamax) f *= isBarrier(move) ? window.__PR_DINAMAX.tam : DYNAMAX_SIZE;
    // Type gem (unspent): its type's damaging moves reach further. Same value as gemaMedida in curves.js
    if (gemBoosts(actor, move)) f *= 1.5;
    return f;
  }
  // Whether its unspent type gem is for this attack: a damaging one of its type
  function gemBoosts(actor, move) {
    var obj = actor && actor.objetos;
    return !!(obj && obj.bayaSinGastar && canBeRaised(move) && obj.bayaSinGastar("gema", tipoDe(move)));
  }
  function envolverMedidas(actor) {
    if (!actor) return;
    (actor.moves || []).forEach(function (m) {
      if (!m || m.__medidaBase) return;
      var base = {};
      ["alcance", "radio"].forEach(function (campo) {
        if (typeof m[campo] !== "number") return;
        base[campo] = m[campo];
        Object.defineProperty(m, campo, {
          configurable: true,
          enumerable: true,
          get: function () { return base[campo] * factorMedida(actor, m, campo); },
          set: function (v) { base[campo] = v; },
        });
      });
      m.__medidaBase = base;
    });
  }

  var DICHAS = ["quemar", "paralizar", "envenenar", "congelar", "confundir", "alzarProb", "amedrentar"];
  function envolverDicha(actor) {
    if (!actor) return;
    (actor.moves || []).forEach(function (m) {
      if (!m || m.__dicha) return;
      asegurarExtrasPropios(m);
      DICHAS.forEach(function (k) {
        if (typeof m[k] !== "number" || !(m[k] > 0)) return;
        var base = m[k];
        try {
          Object.defineProperty(m, k, {
            configurable: true,
            enumerable: true,
            get: function () { return Math.min(1, base * (pas(actor) === "serene-grace" ? 3 : 1)); },
            set: function (v) { base = v; }
          });
          if (!m.__dichaBase) m.__dichaBase = {};
          m.__dichaBase[k] = base;
        } catch (e) {}
      });
      if (m.bajar && typeof m.bajar.prob === "number" && m.bajar.prob > 0) {
        var b = m.bajar, bp = b.prob;
        try {
          Object.defineProperty(b, "prob", {
            configurable: true,
            enumerable: true,
            get: function () { return Math.min(1, bp * (pas(actor) === "serene-grace" ? 3 : 1)); },
            set: function (v) { bp = v; }
          });
          if (!m.__dichaBase) m.__dichaBase = {};
          m.__dichaBase.bajarProb = bp;
        } catch (e) {}
      }
      // Silver Wind, Feather Dance…: subirPropio.prob
      if (m.subirPropio && typeof m.subirPropio.prob === "number" && m.subirPropio.prob > 0) {
        var sp = m.subirPropio, spp = sp.prob;
        try {
          Object.defineProperty(sp, "prob", {
            configurable: true,
            enumerable: true,
            get: function () { return Math.min(1, spp * (pas(actor) === "serene-grace" ? 3 : 1)); },
            set: function (v) { spp = v; }
          });
          if (!m.__dichaBase) m.__dichaBase = {};
          m.__dichaBase.subirPropioProb = spp;
        } catch (e) {}
      }
      m.__dicha = true;
    });
  }

  var api = {
    // Text of a banner kept as key + values (tera-aura.js shows the Terastal one)
    textoCartel: textoCartel,
    // A value named in the player's language (combat-log.js: passives, types and slots)
    nombrarValor: nombrarValor,
    alCrear: function (actor, def, esTuyo) {
      var pedida = def && def.pasiva;
      // A drawn rival with an instant kill that can miss and no Lock-On: if its species can have No Guard, it gets it
      if (!pedida && !esTuyo && def && def.movsSorteados && D.pasivas["no-guard"] && actor.moves &&
          actor.moves.some(function (m) { return m && (m.id === "fissure" || m.id === "guillotine" || m.id === "horn-drill"); }) &&
          !actor.moves.some(function (m) { return m && m.id === "lock-on"; }) &&
          deEspecie(actor.data && actor.data.dex).indexOf("no-guard") !== -1) pedida = "no-guard";
      var id = asignar(actor, pedida);
      // Forewarn and Anticipation need a free slot without breaking move pairs.
      // Only for CPU Pokémon whose attacks were drawn (def.movsSorteados): hand-written sets and people keep all 4.
      if (!esTuyo && def && def.movsSorteados && (id === "forewarn" || id === "anticipation")) {
        if (actor.moves && actor.moves.length >= 4) {
          var cuatro = actor.moves.slice(0, 4), dependencias = window.__PR_DEPENDENCIAS_MOVIMIENTOS;
          var quitar = 3, menosRotas = Infinity, masCompletas = -1;
          for (var i = 3; i >= 0; i--) {
            var resto = cuatro.filter(function (m, n) { return n !== i; });
            var rotas = 0, completas = 0;
            resto.forEach(function (m) {
              var deps = dependencias[m.id];
              if (!deps) return;
              if (resto.some(function (otro) { return deps.indexOf(otro.id) !== -1; })) completas++;
              else rotas++;
            });
            if (rotas < menosRotas || (rotas === menosRotas && completas > masCompletas)) {
              menosRotas = rotas; masCompletas = completas; quitar = i;
            }
          }
          var tres = cuatro.filter(function (m, n) { return n !== quitar; });
          if (actor.setMoves) actor.setMoves(tres);
          else actor.moves.splice(quitar, 1);
        }
      }
      fixHiddenPower(actor);
      envolverMedidas(actor);
      envolverDicha(actor);
      return id;
    },
    // The one it carries now (if the actor did not go through alCrear, it is rolled)
    de: function (actor) {
      if (!actor) return null;
      return actor.pasiva !== undefined ? actor.pasiva : asignar(actor, null);
    },
    rivalDirecto: rivalDirecto,
    // The one that counts now (Neutralizing Gas): used by clima.js
    efectiva: function (actor) { return pas(actor); },
    // Oblivious: does not forget attacks (disable, infatuation, taunt)
    despiste: function (actor) { return esDespiste(actor, true); },
    // G-Max Cuddle uses the same chance as Cute Charm
    chanceEnamorar: function (portador, otro) { return chanceEnamorar(portador, otro); },
    // Captivate: the same chance by sex as Cute Charm (opposite 100%, any 50%, none or same 0%).
    // null: Oblivious stopped it (it shows its own banner)
    bySex: function (ctx, atacante, victima) {
      if (esDespiste(victima, true)) return null;
      return rndSim(ctx) < chanceEnamorar(atacante, victima);
    },
    // null: it did not work by sex (the attack shows its «no effect»); false: something else stopped it (Oblivious)
    infatuateByMove: function (ctx, atacante, victima) {
      if (!victima || !victima.menores) return false;
      if (rndSim(ctx) >= chanceEnamorar(atacante, victima)) return null;
      if (!victima.menores.enamorarse(ENAMORADO)) return false;
      if (victima.drawBars) victima.drawBars();
      if (window.__PR_AMOR) window.__PR_AMOR(ctx, victima);
      cartel(ctx, victima, "enamoro", [{ poke: victima }], COLOR_AMOR);
      return true;
    },
    pesoKg: function (actor, contra) { return pesoKg(actor, contra); },
    alturaM: function (actor) { return alturaM(actor); },
    // The radius a move has now for this Pokémon (ability, item, Dynamax): for one cast without being among its moves,
    // which envolverMedidas does not reach (the domes of Gigamax Lapras, gigamax.js)
    radiusFor: function (actor, move) { return move.radio * factorMedida(actor, move, "radio"); },
    alMega: function (actor, dexMega) {
      if (!actor) return;
      var id = D.megas[String(dexMega)];
      if (!id) return;
      actor.__pasivaAntesDeMega = actor.pasiva;
      actor.pasiva = id;
      anotar(actor, "mega");
    },
    alSalirDeMega: function (actor) {
      if (!actor) return;
      if (actor.__pasivaAntesDeMega !== undefined) {
        actor.pasiva = actor.__pasivaAntesDeMega;
        delete actor.__pasivaAntesDeMega;
        anotar(actor, "vuelve");
      }
      // forma() stores flat clones: reapply the wraps of its own passive
      envolverMedidas(actor);
      envolverDicha(actor);
      quitarExtras(actor);
    },
    // After a form change that clones the moves (Gigamax): reach/radius and effect chances live again
    reenvolver: function (actor) {
      if (!actor) return;
      envolverMedidas(actor);
      envolverDicha(actor);
    },
    // On returning to the Poké Ball or fainting (megas.js → alSalir): releases what was copied
    alSalir: function (actor) {
      if (!actor) return;
      actor.__teraAviso = null;
      // Removes the invented 2nd type from the bench snapshot; keeps its own extra if the Orb remains.
      var tera = efectoTeraDe(actor), sigueOrbe = !!(tera && tera.k === "teraAstral");
      restaurarTiposBaseOrbe(actor);
      if (actor.__teraExtraGuardado != null) {
        actor.__teraExtra = actor.__teraExtraGuardado;
        delete actor.__teraExtraGuardado;
      }
      if (!sigueOrbe) {
        delete actor.__teraExtra;
        delete actor.__teraExtraGuardado;
      }
      // Reflect Type: its own types come back (a Transform/Imposter restore below overrides with its form's)
      soltarClonTipos(actor);
      soltarCopia(actor);
      actor.__calcoPendiente = false;
      delete actor.__descarga;
      delete actor.__intimidarPendiente;
      delete actor.__liviano;
      delete actor.__roboHecho;
      delete actor.__roboPendiente;
      delete actor.__calculoPendiente;
      delete actor.__calculoAhora;
      if (actor.objetos) delete actor.objetos.__cosecha;
      devolverExtras(actor);
      // Natural Cure: on returning to the Poké Ball the negative statuses go away
      if (pas(actor) === "natural-cure" && actor.curarEstado) curarTodos(actor);
      // Imposter or Transform: return its form, its attacks, its stats and its types
      var f = actor.__formaAntesDeTransformar;
      if (f) {
        delete actor.__formaAntesDeTransformar;
        delete actor.__transformado;
        actor.transformarEn(f);
        actor.data = f.data;
        actor.stats = f.stats;
        actor.tipos = f.tipos;
        // Its own EV and nature come back (stats rework)
        if (actor.__propioAntesDeImpostor) {
          actor.__ev = actor.__propioAntesDeImpostor.ev;
          actor.__naturaleza = actor.__propioAntesDeImpostor.naturaleza;
        }
        delete actor.__nivelStats;
        delete actor.__propioAntesDeImpostor;
        delete actor.__tiposAntesOrbe;
      }
      var p = actor.__propioAntesDeImpostor;
      if (p) {
        delete actor.__nivelStats;
        actor.stats = p.stats;
        actor.tipos = p.tipos;
        actor.data = Object.assign({}, actor.data, { stats: p.dataStats, tipos: p.dataTipos });
        delete actor.__propioAntesDeImpostor;
        delete actor.__tiposAntesOrbe;
      }
      if (actor.__pasivaAntesDeCopia === undefined) {
        if (f) {
          envolverMedidas(actor);
          envolverDicha(actor);
          quitarExtras(actor);
        }
        return;
      }
      actor.pasiva = actor.__pasivaAntesDeCopia;
      delete actor.__pasivaAntesDeCopia;
      // Flat clones on restoring: reapply measures, Serene Grace and Sheer Force
      envolverMedidas(actor);
      envolverDicha(actor);
      quitarExtras(actor);
      anotar(actor, "vuelve");
    },
    // What a passive does on entry (also the one Trace just copied)
    efectoAlEntrar: function (actor, ctx) {
      var C = window.__PR_CLIMA;
      if (pas(actor) === "cloud-nine" && C && (C.actual(ctx) || C.actualTerreno && C.actualTerreno(ctx))) {
        cartel(ctx, actor, "sinCampos", [], GRIS);
      }
      var cual = CLIMA_AL_ENTRAR[pas(actor)];
      if (cual && window.__PR_CLIMA && window.__PR_CLIMA.porPasiva(ctx, actor, cual)) anotar(actor, "clima:" + cual);
    },
    // What the entering one's passive does to the field. Also the one Trace or Imposter just
    // copied (only once: it does not call efectosDeLosDemas again).
    efectosPropios: function (actor, ctx, sim) {
      var p = pas(actor);
      if (p === "intimidate") {
        var fs = rivalesDe(sim, actor);
        // If it enters before the rival, the drop waits for the rival to leave. Afterwards, not.
        if (fs.length) {
          delete actor.__intimidarPendiente;
          fs.forEach(function (f) { etapa(ctx, f, "ataque", -1, dur("alta")); });
          cartel(ctx, actor, "pasiva", [{ pasiva: "intimidate" }], CARTEL_STAT);
        } else actor.__intimidarPendiente = true;
      }
      if (p === "download") intentarDescarga(ctx, sim, actor);
      if (p === "curious-medicine" && sim && sim.arena) {
        sim.arena.forEach(function (a) { if (enCampo(a)) quitarSubidas(a); });
        cartel(ctx, actor, "pasiva", [{ pasiva: "curious-medicine" }], CARTEL_STAT);
      }
      if (p === "screen-cleaner") {
        if (window.__PR_QUITAR_PANTALLAS) window.__PR_QUITAR_PANTALLAS();
        cartel(ctx, actor, "pasiva", [{ pasiva: "screen-cleaner" }], COLOR_NEUTRO);
      }
      intentarRobo(ctx, sim, actor);
      if (p === "pressure") {
        cartel(ctx, actor, "presion", [{ poke: actor }], GRIS);
      }
      // Illuminate: the prize doubles on closing. No banner. Player's side only, once.
      if (p === "illuminate" && esDelJugador(sim, actor)) {
        if (sim) sim.__iluminacion = true;
        window.__PR_ILUMINACION = true;
      }
      if (p === "forewarn" || p === "anticipation") copiarAtaque(actor, ctx, sim);
    },
    // Intimidate that entered without a rival: hits the first one that comes out in front. A Download that
    // was waiting for a rival is resolved. It does not repeat the entering one's (that one already ran in efectosPropios).
    efectosDeLosDemas: function (actor, ctx, sim) {
      if (!sim || !sim.arena) return;
      sim.arena.forEach(function (a) {
        if (a === actor || !enCampo(a)) return;
        if (a.__intimidarPendiente && pas(a) === "intimidate" && esRival(sim, a, actor)) {
          a.__intimidarPendiente = false;
          etapa(ctx, actor, "ataque", -1, dur("alta"));
          cartel(ctx, a, "pasiva", [{ pasiva: "intimidate" }], CARTEL_STAT);
        }
        if (pas(a) === "download") intentarDescarga(ctx, sim, a);
        if (a.__roboPendiente) intentarRobo(ctx, sim, a);
        if (a.__copiaPendiente && (pas(a) === "forewarn" || pas(a) === "anticipation") && esRival(sim, a, actor)) {
          copiarAtaque(a, ctx, sim);
        }
      });
    },
    // Trace: copies the direct rival's passive and does its entry effect
    calcar: function (actor, rival, ctx) {
      actor.__calcoPendiente = false;
      if (pas(rival) === "oblivious") {
        avisoDespiste(ctx, actor, rival);
        anotar(actor, "calco:no");
        return;
      }
      var id = this.de(rival);
      if (!id || NO_CALCABLES[id]) {
        anotar(actor, "calco:no");
        return;
      }
      copiar(actor, id, "calco");
      envolverMedidas(actor);
      envolverDicha(actor);
      quitarExtras(actor);
      cartel(ctx, actor, "rastreo", [{ poke: actor }, { pasiva: id }], COLOR_COPIA);
      this.efectoAlEntrar(actor, ctx);
    },
    // Every time it enters the field (copiarForma in ensayo.js, after the mega). ctx is the
    // battle's (the same one the attacks receive); sim, the simulation.
    alEntrar: function (actor, ctx, sim) {
      var self = this;
      // Transform (js/attacks/transform.js) looks for the direct rival from the attack's ctx
      if (ctx && sim) ctx.__sim = sim;
      // Neutralizing Gas has priority: if it enters together with another, the other does not trigger its entry.
      refrescarGas(sim, ctx);
      // Sheer Force only removes extras if the passive is still active (without Gas).
      quitarExtras(actor);
      // Orb on a mono-type: sets/reapplies the 2nd type; then rings if there is a boosted type.
      // Before the Gas/Trace returns so the notice comes out anyway.
      aplicarTipoExtraOrbe(actor);
      colaAvisoTera(actor);
      if (supresion.gas && pas(actor) !== "neutralizing-gas") {
        var apagada = actor && actor.pasiva;
        if (apagada && apagada !== "neutralizing-gas") {
          avisoGas(ctx, actor, "gasDeshabilito", [{ pasiva: apagada }]);
        }
        return;
      }
      // Glitch: the items it used come back when it enters
      if (pas(actor) === "error") recargarError(ctx, actor);
      // A Trace that was waiting for its direct rival copies it when it enters
      if (sim && sim.arena) {
        sim.arena.forEach(function (c) {
          if (c !== actor && c.__calcoPendiente && vivo(c) && rivalDirecto(sim, c) === actor) {
            self.calcar(c, actor, ctx);
            if (pas(c) !== "trace") self.efectosPropios(c, ctx, sim);
          }
        });
      }
      if (pas(actor) === "trace") {
        var r = rivalDirecto(sim, actor);
        if (r) this.calcar(actor, r, ctx);
        else actor.__calcoPendiente = true;
        // What was copied (Intimidate, Download…) fires now. Those already there, too.
        this.efectosPropios(actor, ctx, sim);
        this.efectosDeLosDemas(actor, ctx, sim);
        return;
      }
      this.efectoAlEntrar(actor, ctx);
      this.efectosPropios(actor, ctx, sim);
      this.efectosDeLosDemas(actor, ctx, sim);
    },
    // Imposter: on entering it transforms into the direct rival (copiarForma asks)
    transforma: function (actor) {
      var si = pas(actor) === "imposter";
      if (si) anotar(actor, "impostor");
      return si;
    },
    transformado: function (actor) { return !!(actor && actor.__formaAntesDeTransformar); },
    // Reflect Type (attacks/reflect-type.js): copies only the aimed foe's types
    clonarTipos: clonarTipos,
    tiposBase: tiposBaseDe,
    mismosTipos: mismosTipos,
    // Imposter on entry and the Transform attack (a MissingNo. is copied with its form). The HUD portrait (arena.js) becomes
    // the rival's (its mega, if mega); the name stays its own.
    transformar: function (actor, rival, ctx) {
      if (!actor || !rival || !actor.transformarEn) return false;
      if (!actor.__formaAntesDeTransformar) actor.__formaAntesDeTransformar = forma(actor);
      actor.__transformado = rival.__transformado || (rival.data && rival.data.dex >= 9000 && rival.__gmax ? rival.__gmax.key : rival.__mega && rival.data && rival.data.dex >= 7000 ? rival.__mega.key : rival.__spriteMissing || rival.key);
      actor.transformarEn(rival);
      this.brilloPropio(actor, rival);
      // Dynamax only inflates the rival's sizeFactor: the base form is copied, not the giant.
      // (HP ×2 and ×0.25 speed live in the rival's __dinamax; they are not transferred.)
      if (rival.__dinamax && rival.__dinamax.sizeAntes != null) {
        actor.sizeFactor = rival.__dinamax.sizeAntes;
      }
      // In case transformarEn still does slice(): moves must not share objects
      // with the rival (Sheer Force / Serene Grace / Gas mutate bajar and extras).
      if (actor.setMoves) actor.setMoves(clonarMovimientos(actor.moves));
      this.copiarDe(actor, rival, ctx);
      return true;
    },
    // The copied form keeps the copier's shine (a shiny Ditto becomes a shiny copy, and the other way round):
    // if the rival's shine is not the same, that form's sheets are loaded with its own and swapped in when ready
    brilloPropio: function (actor, rival) {
      var clave = actor.__transformado;
      if (!clave || !!actor.__shiny === !!rival.__shiny) return;
      var p = this.formaConBrillo(actor, clave);
      if (!p) return;
      p.then(function (f) {
        if (!f || actor.__transformado !== clave) return;
        actor.sheets = f.sheets;
        actor.names = f.names;
        actor.idleName = f.idleName;
        if (actor.recortes) actor.recortes.clear();
        if (actor.refreshTexture) actor.refreshTexture();
      }).catch(function (e) { window.PR_CONSOLA.warn("impostorBrillo", null, e); });
    },
    // The form "clave" with the actor's own shine, loaded once per battle (promise)
    formaConBrillo: function (actor, clave) {
      var R = actor.__roster;
      if (!R || !R.crearActor) return null;
      actor.__formasBrillo = actor.__formasBrillo || {};
      return actor.__formasBrillo[clave] || (actor.__formasBrillo[clave] = R.crearActor(clave, [], actor.nivel, !!actor.__shiny).then(function (f) {
        return R.pedirHojas(f, Object.keys((f.data && f.data.animaciones) || {})).then(function () {
          if (f.guardarEnBanco) f.guardarEnBanco();
          if (f.container) f.container.visible = false;
          return f;
        });
      }));
    },
    // Battle setup: whoever can transform (Imposter or the Transform move) gets every other Pokémon's forms
    // (base, mega, Gigamax) with its own shine ready beforehand, when that shine differs
    precargarCopias: function (actores) {
      var self = this, cargas = [];
      (actores || []).forEach(function (a) {
        if (!a || !a.__roster) return;
        var copia = pas(a) === "imposter" || (a.moves || []).some(function (m) { return m && m.id === "transform"; });
        if (!copia) return;
        actores.forEach(function (b) {
          if (!b || b === a || !!a.__shiny === !!b.__shiny) return;
          [b.key, b.__mega && b.__mega.key, b.__gmax && b.__gmax.key].forEach(function (k) {
            var p = k && self.formaConBrillo(a, k);
            if (p) cargas.push(p.catch(function () { return null; }));
          });
        });
      });
      return Promise.all(cargas);
    },
    // Already-transformed Imposter (transformarEn copies form and attacks): as in the games, also
    // the stats except HP, the types and the passive, which does its entry effect
    copiarDe: function (actor, rival, ctx) {
      if (!actor || !rival) return;
      if (!actor.__propioAntesDeImpostor) {
        var propiosClon = actor.__tiposAntesDeClon; // Reflect Type before the copy: return to the real ones
        actor.__propioAntesDeImpostor = {
          ev: actor.__ev, naturaleza: actor.__naturaleza,
          stats: actor.stats, tipos: propiosClon ? propiosClon.tipos.slice() : actor.tipos,
          dataStats: actor.data && actor.data.stats,
          dataTipos: propiosClon ? propiosClon.tipos.slice() : (actor.data && actor.data.tipos),
        };
      }
      var st = Object.assign({}, rival.stats || {});
      if (actor.stats && actor.stats.ps !== undefined) st.ps = actor.stats.ps;
      // The rival's base types (without the foreign Orb's extra); its own Orb will reapply afterwards.
      var tipos = (rival.__tiposAntesOrbe || rival.tipos || []).slice();
      if (actor.__teraExtra && actor.__teraExtraGuardado == null) {
        actor.__teraExtraGuardado = actor.__teraExtra;
      }
      delete actor.__teraExtra;
      delete actor.__tiposAntesOrbe;
      actor.stats = st;
      actor.tipos = tipos;
      actor.data = Object.assign({}, actor.data, { stats: st, tipos: tipos });
      // Official Transform: the rival's stats except HP as they are, so also its EV, its nature and
      // its level for those stats (stats-calc.js reads __nivelStats; Ditto's own level still counts in the damage
      // formula and HP), plus the stages of its five stats, each with the time it has left
      actor.__nivelStats = rival.__nivelStats > 0 ? rival.__nivelStats : rival.nivel;
      actor.__ev = rival.__ev ? Object.assign({}, rival.__ev) : undefined;
      actor.__naturaleza = rival.__naturaleza ? Object.assign({}, rival.__naturaleza) : undefined;
      if (actor.stages && rival.stages) {
        ["ataque", "defensa", "ataqueEspecial", "defensaEspecial", "velocidad"].forEach(function (k) {
          var e = rival.stages.get(k);
          if (e && e.etapas) actor.stages.set(k, { etapas: e.etapas, left: e.left });
          else actor.stages.delete(k);
        });
      }
      if (actor.drawBars) { actor.barsKey = ""; actor.drawBars(); }
      aplicarTipoExtraOrbe(actor);
      colaAvisoTera(actor);
      cartel(ctx, actor, "transformado", [{ poke: actor }], COLOR_COPIA);
      var id = this.de(rival);
      if (id) {
        copiar(actor, id, "impostor:copia");
        envolverMedidas(actor);
        envolverDicha(actor);
        quitarExtras(actor);
        this.efectoAlEntrar(actor, ctx);
        this.efectosPropios(actor, ctx, ctx && ctx.__sim);
      } else {
        envolverMedidas(actor);
        envolverDicha(actor);
      }
    },
    clonarMovimientos: clonarMovimientos,
    typeBeforeBattle: typeBeforeBattle,
    // Movement layer (getter speed in curvas.js): only the Dynamax / Gigantamax slow-down, which is the game's own
    // (the Pokémon is huge). Speed abilities change the stat: multStat, read by server/logic/stats-calc.js.
    factorVelocidad: function (actor) {
      var D = window.__PR_DINAMAX;
      return D && D.factorVelocidad ? D.factorVelocidad(actor) : 1;
    },
    // Ability modifiers of a STAT (server/logic/stats-calc.js), as in the originals
    multStat: function (actor, stat) {
      if (!actor) return 1;
      var id = pas(actor), f = 1;
      // Protosynthesis / Quark Drive: the chosen stat ×1.3, Speed ×1.5
      if (IMPULSO_CLIMA[id] && statImpulsado(null, actor) === stat) f *= stat === "velocidad" ? 1.5 : IMPULSO;
      if (stat === "velocidad") {
        // Unburden: already activated (the berry was used up or taken). Neutralizing Gas suspends it (pas is null
        // under the gas) and it comes back when the gas leaves, as in the originals.
        if (actor.__liviano && id === "unburden") f *= VEL_FACTOR;
        else if (id && VEL_CLIMA[id]) f *= climaDe(null, actor) === VEL_CLIMA[id] ? VEL_FACTOR : 1;
        else if (id === "surge-surfer") f *= terrenoElectrico(actor) ? VEL_FACTOR : 1;
        // Quick Feet: with a negative status ×1.5; it also cancels the paralysis drop (anulaParalisis)
        else if (id === "quick-feet" && conEstado(actor)) f *= 1.5;
      } else if (stat === "ataque") {
        if (id === "huge-power") f *= 2;
        // Hustle: Attack ×1.5. Reach and radius, at half, go in the record.
        if (id === "hustle") f *= 1.5;
        // Guts: with a negative status Attack ×1.5, and the burn does not halve the damage (anulaQuemadura)
        if (id === "guts" && conEstado(actor)) f *= 1.5;
      } else if (stat === "ataqueEspecial") {
        if (id === "solar-power" && climaDe(null, actor) === "sol") f *= 1.5;
      }
      return f;
    },
    // Quick Feet: paralysis does not halve the Speed
    anulaParalisis: function (actor) { return pas(actor) === "quick-feet" && conEstado(actor); },
    // Stat modifiers that depend on the hit (Di in curvas.js): a multiplies the attacker's Attack / Sp. Atk for this
    // hit, d the defender's Defense / Sp. Def. As in the originals they change the stat, not the final damage.
    multStatGolpe: function (ctx, golpe, atacante, defensor) {
      var r = { a: 1, d: 1 };
      if (!golpe) return r;
      var a = pas(atacante), tipo = golpe.tipo, fisico = golpe.clase === "fisico";
      if (atacante) {
        // Blaze / Torrent / Overgrow / Swarm: with a third of the HP or less, the moves of its type
        if (POCA_VIDA[a] === tipo && atacante.hp <= atacante.maxHp * POCA_VIDA_UMBRAL) r.a *= 1.5;
        if (a === "flash-fire" && tipo === "fire" && atacante.__absorbeFuego > 0) r.a *= 1.5;
      }
      if (defensor) {
        // Thick Fat: the attacker's stat is halved for Fire and Ice moves
        if ((tipo === "fire" || tipo === "ice") && efecto(ctx, defensor, atacante, "thick-fat")) r.a *= 0.5;
        if (fisico && efecto(ctx, defensor, atacante, "fur-coat")) r.d *= 2;
        if (fisico && conEstado(defensor) && efecto(ctx, defensor, atacante, "marvel-scale")) r.d *= 1.5;
      }
      return r;
    },
    // Unaware: the other's stages do not count (its other modifiers do)
    ignoraEtapas: function (mon, otro) { return pas(otro) === "unaware"; },
    // Damage (Di in curvas.js): hit, attacker, defender and whether the hit is contact.
    // Multiplies the formula's factor (pr in regiones.js, which already applies the ×1.5 for same
    // type and the ×0.5 of the burn to physical moves).
    factorDano: function (ctx, golpe, atacante, defensor, contacto) {
      if (!golpe) return 1;
      var f = 1, a = pas(atacante), tipo = golpe.tipo;
      var fisico = golpe.clase === "fisico";
      // Areas that land on a point (Sludge Bomb…) also carry "melee" contact: for
      // passives, contact is only that of a physical hit
      // esContacto, not the hitbox category: Sky Uppercut stays "proyectil" and is still contact
      contacto = esContacto(golpe);
      // Solar Power, Protosynthesis / Quark Drive, Huge Power, Hustle, Guts, Blaze family, Flash Fire, Thick Fat,
      // Fur Coat and Marvel Scale change the stat in the originals: multStat / multStatGolpe.
      if (a === "sand-force" && (tipo === "rock" || tipo === "ground" || tipo === "steel") && climaDe(ctx, atacante) === "arena") f *= 1.3;
      if (tipo === "fire" && climaDe(ctx, defensor) === "sol" && efecto(ctx, defensor, atacante, "dry-skin")) f *= 1.25;
      if (atacante) {
        if (a === "adaptability" && (atacante.tipos || []).indexOf(tipo) !== -1) f *= 2 / 1.5;
        // Tera Orb: STAB of the boosted type ×2 (×1.5 → ×2). With Adaptability it already ended at ×2.
        var tera = tipoTera(atacante);
        if (tera && tipo === tera && (atacante.tipos || []).indexOf(tipo) !== -1 && a !== "adaptability") f *= 2 / 1.5;
        if (a === "technician" && golpe.poder > 0 && golpe.poder <= 60) f *= 1.5;
        if (a === "tough-claws" && contacto) f *= 1.3;
        if (a === "reckless" && CON_RETROCESO[golpe.moveId]) f *= 1.2;
        // Analytic: the attack that follows a received hit hits 30% harder
        if (atacante.__calculoAhora) f *= 1.3;
        if (a === "tinted-lens" && efectividad(ctx, tipo, defensor) < 1) f *= 2;
        // Rivalry: a different Pokémon that shares a type (a male Nidoran vs another male Nidoran gets nothing), or
        // one of the opposite sex. Types come from actor.tipos, so the Astral Tera Orb's extra type counts too.
        if (a === "rivalry" && defensor && ((compartenTipo(atacante, defensor) && !mismoPokemon(atacante, defensor)) || sexoOpuesto(atacante, defensor))) f *= 1.25;
        if (a === "iron-fist" && PUNOS[golpe.moveId]) f *= 1.2;
        if (a === "mega-launcher" && PULSOS[golpe.moveId]) f *= 1.5;
        if (a === "sharpness" && CORTES[golpe.moveId]) f *= 1.5;
        if (golpe.__piel) f *= 1.2;
        if (conPotenciaBruta(atacante, golpe)) f *= 1.3;
        // Steely Spirit: the Steel moves of the one that has it, and its ally's
        if (tipo === "steel" && (a === "steely-spirit" || aliados(ctx, atacante).some(function (x) { return pas(x) === "steely-spirit"; }))) f *= 1.5;
      }
      if (defensor) {
        if (efectividad(ctx, tipo, defensor) > 1 && (efecto(ctx, defensor, atacante, "filter") || efecto(ctx, defensor, atacante, "solid-rock"))) f *= 0.75;
        if (defensor.hp >= defensor.maxHp && efecto(ctx, defensor, atacante, "multiscale")) f *= 0.5;
        // Friend Guard: the ally of the one that has it takes a bit less. Once, does not stack.
        if (aliados(ctx, defensor).some(function (x) { return pas(x) === "friend-guard"; })) f *= 0.75;
      }
      return f;
    },
    // Tera Orb: mono-type defense of the boosted type (Di in curvas.js)
    tiposDefensa: tiposDefensa,
    tipoTera: tipoTera,
    typeByAbility: typeByAbility,
    // Type of the hit (at the start of Ti in curvas.js): Aerilate / Pixilate / Galvanize. The attack already comes with it
    // (js/effects/move-types.js); here the hit gets the bonus. A cast keeps the type it started with
    tipoDelGolpe: function (atacante, golpe) {
      if (!atacante || !golpe) return golpe;
      var own = (atacante.moves || []).filter(function (m) { return m && m.id === golpe.moveId; })[0];
      var nuevo = typeByAbility(atacante, golpe.moveId, own && own.ownType || golpe.tipo);
      if (!nuevo || golpe.tipo !== nuevo && golpe.tipo !== "normal") return golpe;
      return Object.assign({}, golpe, { tipo: nuevo, __piel: true });
    },
    // Scrappy: Normal/Fighting hit Ghost. Gravity: Ground hits Flying (×1).
    matrizPara: function (ctx, atacante, golpe) {
      if (!golpe || !ctx || !ctx.matriz) return null;
      var out = null;
      var base = ctx.matriz;
      if (atacante && pas(atacante) === "scrappy" && (golpe.tipo === "normal" || golpe.tipo === "fighting")) {
        var alt = matrizIntrepido.get(base);
        if (!alt) {
          alt = Object.assign({}, base);
          ["normal", "fighting"].forEach(function (t) {
            alt[t] = Object.assign({}, base[t]);
            if (alt[t].ghost === 0) alt[t].ghost = 1;
          });
          matrizIntrepido.set(base, alt);
        }
        out = alt;
      }
      var C = window.__PR_CLIMA;
      if (golpe.tipo === "ground" && C && C.hay && C.hay("gravedad", ctx)) {
        var src = out || base;
        var grav = matrizGravedad.get(src);
        if (!grav) {
          grav = Object.assign({}, src);
          grav.ground = Object.assign({}, src.ground || {});
          if (grav.ground.flying === 0) grav.ground.flying = 1;
          matrizGravedad.set(src, grav);
        }
        out = grav;
      }
      return out;
    },
    // Sheer Force: the hit does not freeze (the freeze chance comes from its id in clima.js)
    sinEfectoExtra: function (atacante, golpe, defensor) {
      return conPotenciaBruta(atacante, golpe) || !!(defensor && defensor.__polvoEscudo);
    },
    // Attacks that do not hit (Ti in curvas.js). Dry Skin: Water heals a quarter
    // Returns false (hits), true or { stat, etapas } for Ti to raise it
    absorbe: function (ctx, defensor, golpe, atacante) {
      if (!defensor || !golpe) return false;
      if (SONIDO[golpe.moveId] && efecto(ctx, defensor, atacante, "soundproof")) return true;
      if (golpe.tipo === "water" && efecto(ctx, defensor, atacante, "dry-skin")) {
        cura(ctx, defensor, Math.max(1, Math.round((defensor.maxHp || 1) / 4)), true);
        return true;
      }
      var id = pas(defensor);
      var ab = ABSORBE[id];
      if (!ab || ab.tipo !== golpe.tipo || !efecto(ctx, defensor, atacante, id)) return false;
      // Gravity: Levitate does not swallow Ground (they stay grounded; they take the hit)
      if (id === "levitate" && golpe.tipo === "ground") {
        var Cg = window.__PR_CLIMA;
        if (Cg && Cg.hay && Cg.hay("gravedad", ctx)) return false;
      }
      if (ab.cura) cura(ctx, defensor, Math.max(1, Math.round((defensor.maxHp || 1) * ab.cura)), true);
      if (id === "flash-fire") defensor.__absorbeFuego = ABSORBE_FUEGO_SEG;
      // Lightning Rod / Motor Drive: standard low duration
      return ab.sube ? { stat: ab.sube, etapas: 1, segundos: dur("baja") } : true;
    },
    // Damp: with one on the field (on any side), nobody explodes (js/effects/burst.js).
    // Returns the one that has it, for the banner.
    humedadEnCampo: function (ctx, caster) {
      var sim = ctx && ctx.__sim;
      if (!sim || !sim.arena) return null;
      for (var i = 0; i < sim.arena.length; i++) {
        var a = sim.arena[i];
        if (enCampo(a) && efecto(ctx, a, caster, "damp")) return a;
      }
      return null;
    },
    // On casting an attack (ensayo.js): Soundproof records the sound ones
    alLanzar: function (ctx, caster, move) {
      // In case the attacks arrived after creating the actor (Ditto copies the rival's)
      envolverMedidas(caster);
      envolverDicha(caster);
      // Analytic: this attack takes the bonus and the next one no longer does
      if (caster) {
        var tenia = !!caster.__calculoPendiente;
        caster.__calculoAhora = !!caster.__calculoPendiente;
        caster.__calculoPendiente = false;
        if (tenia && caster.drawBars) caster.drawBars();
      }
      if (ctx && move && SONIDO[move.id]) ctx.__sonido = { quien: caster, hasta: ahora(ctx) + SONIDO_SEG };
    },
    // Statuses that do not land on it (PRbloq in curvas.js)
    // Rest: with Insomnia or Vital Spirit it cannot fall asleep on its own and fails entirely
    // Pay Day: each time one of the player's uses it, 1 more gold to the reward
    diaDePago: function (ctx, actor) {
      var sim = (ctx && ctx.__sim) || (ultimoCtx && ultimoCtx.__sim);
      if (sim && esDelJugador(sim, actor)) window.__PR_DIA_DE_PAGO = (window.__PR_DIA_DE_PAGO || 0) + 1;
    },
    // Perish Song: those on the field, Soundproof and fainting
    campoDe: function (ctx) {
      var sim = (ctx && ctx.__sim) || (ultimoCtx && ultimoCtx.__sim);
      return sim && sim.arena ? sim.arena.filter(enCampo) : [];
    },
    esInsonoro: function (actor) { return pas(actor) === "soundproof"; },
    debilitar: function (ctx, a) {
      if (a.peleaTerminada) return;
      a.hp = 0;
      if (a.drawBars) a.drawBars();
      if (a.faint) a.faint();
    },
    noDuermeSolo: function (actor) {
      var r = pas(actor);
      return !!(INMUNE[r] && INMUNE[r].sueno);
    },
    // Misty Terrain (mist attack / Misty Surge): grounded Pokémon receive no negative statuses (stat changes do land)
    nieblaActiva: function (ctx) { return nieblaActiva(ctx); },
    nieblaProtege: function (ctx, actor) { return nieblaProtege(ctx, actor); },
    bloqueaCambioStat: function () {
      return false;
    },
    // Blindness: slowed by fog, Illuminate and those that block drops (Clear Body, Miracle Skin…)
    bloqueaCeguera: function (ctx, actor) {
      if (!actor) return false;
      if (pas(actor) === "illuminate") {
        if (pasDelGolpe(actor) === "illuminate") return cartel(ctx, actor, "sinEfecto", [], GRIS), true;
        efecto(ctx, actor, actor.__golpeador, "illuminate");
        return false;
      }
      return this.bloqueaBajada(ctx, actor, "precision");
    },
    // Hustle: 1 fixed blindness on its physical attacks
    cegueraPropia: function (actor, golpe) {
      return pas(actor) === "hustle" && golpe && golpe.clase === "fisico" ? 1 : 0;
    },
    bloqueaEstado: function (ctx, actor, cual) {
      if (!actor) return false;
      if (nieblaProtege(ctx, actor)) return true;
      var real = pas(actor), p = pasDelGolpe(actor), c = cual === "veneno-grave" ? "veneno" : cual;
      if (INMUNE[real] && INMUNE[real][c]) {
        if (p === real) return true;
        efecto(ctx, actor, actor.__golpeador, real);
        return false;
      }
      // Pastel Veil: neither it nor its ally gets poisoned
      if (c === "veneno" && conPasivaCerca(ctx, actor, "pastel-veil")) return true;
      // Shield Dust: this frame's hit leaves it no statuses
      if (actor.__polvoEscudo && cual !== "mofa") return true;
      // Soundproof: Supersonic and company
      if (insonoro(ctx, actor)) return true;
      // Miracle Skin: no hit in this frame, the status comes from an attack that only applies statuses
      if (real === "wonder-skin" && !actor.__golpeado && rndSim(ctx) < PIEL_MILAGRO_CHANCE) {
        if (p === real) return true;
        efecto(ctx, actor, actor.__golpeador, real);
        return false;
      }
      if (real === "leaf-guard" && !!ESTADOS_HOJA[cual] && climaDe(ctx, actor) === "sol") {
        if (p === real) return true;
        efecto(ctx, actor, actor.__golpeador, real);
        return false;
      }
      return false;
    },
    // Early Bird: sleep lasts half as long (Xi in curvas.js)
    duracionEstado: function (ctx, actor, cual, duracion) {
      return actor && pas(actor) === "early-bird" && cual === "sueno" ? duracion / 2 : duracion;
    },
    // The status already landed. Healer (it or its ally): 50% chance to remove it. Synchronize:
    // returns the direct rival so PRtras gives it the same (null: nothing). Magic Bounce: the same, and it is
    // cured on the spot, unless a status move of someone that ignores it brought it (Mold Breaker, Mycelium Might).
    // __statusFrom: who launched the status move that is landing (Toxic, Thunder Wave, the powders…).
    trasEstado: function (ctx, actor, cual, devolviendo) {
      if (!actor || !vivo(actor)) return null;
      if (conPasivaCerca(ctx, actor, "healer") && rndSim(ctx) < ALMA_CURA_CHANCE) {
        actor.curarEstado(cual === "veneno-grave" ? "veneno" : cual);
        cartel(ctx, actor, "curo", [{ pasiva: "healer" }, { poke: actor }], COLOR_CURA);
        return null;
      }
      var p = pas(actor);
      if (devolviendo || !(p === "synchronize" ? DEVUELVE : p === "magic-bounce" ? REBOTA : {})[cual]) return null;
      var r = rivalDirecto(ctx && ctx.__sim, actor);
      if (!r || !enCampo(r)) return null;
      if (p === "magic-bounce" && !efecto(ctx, actor, actor.__statusFrom, p)) return null;
      cartel(ctx, actor, "pasiva", [{ pasiva: p }], COLOR_DEVUELVE);
      if (p === "magic-bounce") actor.curarEstado(cual === "veneno-grave" ? "veneno" : cual);
      return r;
    },
    // Received a damaging hit (Ti in curvas.js): marks that last until the next frame
    // (cleared by tick). Shield Dust: that hit's extras do not land on it.
    alRecibirGolpe: function (ctx, atacante, defensor, golpe) {
      if (!defensor) return;
      // Gigamax: the G-Max effect of the one hitting (gigamax.js)
      if (window.__PR_GIGAMAX) window.__PR_GIGAMAX.alGolpear(ctx, atacante, defensor, golpe);
      defensor.__golpeado = true;
      // The one hitting: its own drops (Close Combat…) are not from a rival attack
      if (atacante) atacante.__golpeo = true;
      if (efecto(ctx, defensor, atacante, "shield-dust")) defensor.__polvoEscudo = true;
      // Analytic: the next attack hits 30% harder
      if (pas(defensor) === "analytic" && !defensor.__calculoPendiente && !defensor.__calculoAhora) {
        defensor.__calculoPendiente = true;
        avisoPasiva(ctx, defensor, "pasiva", [{ pasiva: "analytic" }]);
        if (defensor.drawBars) defensor.drawBars();
      }
      if (golpe && atacante && atacante !== defensor) {
        if (golpe.moveId === "thief") robarCampo(ctx, atacante, defensor, "equipable", "bolsa", true);
        else if (golpe.moveId === "covet") robarCampo(ctx, atacante, defensor, "baya", "corazon", true);
        else if (golpe.moveId === "incinerate") destruirBaya(ctx, atacante, defensor);
        else if (golpe.moveId === "pluck" || golpe.moveId === "bug-bite") eatBerry(ctx, atacante, defensor);
      }
      var p = pas(defensor), tipo = golpe && golpe.tipo;
      // Weak Armor: a physical hit raises its Speed and lowers its Defense
      if (p === "weak-armor" && golpe && golpe.clase === "fisico") {
        // +2 Speed (official since gen 7) and −1 Defense
        etapa(ctx, defensor, "velocidad", 2, dur("baja"));
        etapa(ctx, defensor, "defensa", -1, dur("baja"));
        cartel(ctx, defensor, "pasiva", [{ pasiva: p }], CARTEL_STAT);
      }
      // Justified: a Dark hit raises its Attack
      if (p === "justified" && tipo === "dark") {
        etapa(ctx, defensor, "ataque", 1, dur("baja"));
        cartel(ctx, defensor, "pasiva", [{ pasiva: p }], CARTEL_STAT);
      }
      // Rattled: Dark, Ghost or Bug raise its Speed
      if (p === "rattled" && (tipo === "dark" || tipo === "ghost" || tipo === "bug")) {
        etapa(ctx, defensor, "velocidad", 1, dur("baja"));
        cartel(ctx, defensor, "pasiva", [{ pasiva: p }], CARTEL_STAT);
      }
      if (!esContacto(golpe) || !atacante || atacante === defensor) return;
      var apas = pas(atacante);
      // Poison Touch: the one that hits poisons
      if (apas === "poison-touch" && rndSim(ctx) < CONTACTO_CHANCE) ponerEstado(ctx, defensor, "veneno");
      var real = pas(defensor);
      if (real !== "tangling-hair" && real !== "static" && real !== "flame-body" && real !== "poison-point" && real !== "effect-spore" && real !== "cursed-body" && real !== "cute-charm") return;
      if (!efecto(ctx, defensor, atacante, real)) return;
      if (real === "tangling-hair") { etapa(ctx, atacante, "velocidad", -1, dur("baja")); return; }
      if (rndSim(ctx) >= (real === "cute-charm" ? chanceEnamorar(defensor, atacante) : CONTACTO_CHANCE)) return;
      if (real === "static") ponerEstado(ctx, atacante, "paralisis");
      else if (real === "flame-body") ponerEstado(ctx, atacante, "quemadura");
      else if (real === "poison-point") ponerEstado(ctx, atacante, "veneno");
      else if (real === "effect-spore") ponerEstado(ctx, atacante, ["veneno", "paralisis", "sueno"][(rndSim(ctx) * 3) | 0]);
      else if (real === "cursed-body" && atacante.menores && atacante.menores.anular && atacante.menores.anular()) {
        cartel(ctx, atacante, "anulado", [], 11186364);
      } else if (real === "cute-charm" && atacante.menores && atacante.menores.enamorarse && atacante.menores.enamorarse(ENAMORADO)) {
        if (atacante.drawBars) atacante.drawBars();
        if (window.__PR_AMOR) window.__PR_AMOR(ctx, atacante);
        cartel(ctx, atacante, "enamoro", [{ poke: atacante }], COLOR_AMOR);
      }
    },
    // When trying to attack while infatuated: the same notice, without spamming
    avisoEnamorado: function (ctx, actor) {
      var ahora = (ctx && ctx.reloj && ctx.reloj()) || performance.now() / 1000;
      if (actor.__amorAviso && ahora - actor.__amorAviso < 0.8) return;
      actor.__amorAviso = ahora;
      cartel(ctx, actor, "enamorado", [], COLOR_AMOR);
    },
    // Stat drops (Ji in curvas.js): Clear Body, Big Pecks and Hyper Cutter always
    // negate them. Shield Dust, and Miracle Skin if there was no hit, silently.
    bloqueaBajada: function (ctx, actor, stat) {
      if (!actor) return false;
      var real = pas(actor), p = pasDelGolpe(actor);
      var frena = real === "clear-body" || (real === "big-pecks" && stat === "defensa") || (real === "hyper-cutter" && stat === "ataque");
      if (frena) {
        if (p === real) {
          cartel(ctx, actor, "sinEfecto", [], GRIS);
          return true;
        }
        efecto(ctx, actor, actor.__golpeador, real);
        return false;
      }
      if (actor.__polvoEscudo || insonoro(ctx, actor)) return true;
      if (real === "wonder-skin" && !actor.__golpeado && !actor.__golpeo && rndSim(ctx) < PIEL_MILAGRO_CHANCE) {
        if (p === real) return true;
        efecto(ctx, actor, actor.__golpeador, real);
      }
      return false;
    },
    // Defiant and Competitive: the drop was in fact applied (Ji, in curvas.js)
    alBajarStat: function (ctx, actor) {
      var p = pas(actor);
      if (p === "defiant") {
        etapa(ctx, actor, "ataque", 2, dur("baja"));
        cartel(ctx, actor, "pasiva", [{ pasiva: p }], CARTEL_STAT);
      } else if (p === "competitive") {
        etapa(ctx, actor, "ataqueEspecial", 2, dur("baja"));
        cartel(ctx, actor, "pasiva", [{ pasiva: p }], CARTEL_STAT);
      }
    },
    // Battle Armor and Shell Armor (Oi, in curvas.js)
    sinCritico: function (defensor, atacante) {
      var id = pas(defensor);
      if (id !== "battle-armor" && id !== "shell-armor") return false;
      if (atacante && pas(atacante) === "mold-breaker") {
        efecto(ultimoCtx, defensor, atacante, id);
        return false;
      }
      return true;
    },
    // Sniper: its damaging hits roll a crit
    chanceCritico: function (atacante) { return pas(atacante) === "sniper"; },
    // Anger Point: +6 Atk (needs ceiling 6). After-change hooks herbs / Mirror Herb.
    alCritico: function (ctx, atacante, defensor) {
      void atacante;
      if (pas(defensor) !== "anger-point" || !defensor.changeStat) return;
      // Anger Point: standard low duration (it was 10 s)
      var seg = dur("baja");
      var d = defensor.changeStat("ataque", 6, seg, 6);
      if (!d) return;
      if (window.__PR_TRAS_ETAPA) window.__PR_TRAS_ETAPA(ctx, defensor, "ataque", d, seg);
      else if (window.__PR_AVISO_ETAPA) window.__PR_AVISO_ETAPA(ctx, defensor, "ataque", d);
    },
    // Berserk: on crossing half HP, +1 Sp. Atk. ctx null = status damage.
    alDano: function (ctx, actor, hpAntes) {
      if (actor) actor.__hpAntesGolpe = hpAntes;
      if (!actor || pas(actor) !== "berserk" || !(actor.hp > 0)) return;
      if (!(hpAntes > actor.maxHp / 2) || !(actor.hp <= actor.maxHp / 2)) return;
      var c = ctx || ultimoCtx;
      if (c) {
        etapa(c, actor, "ataqueEspecial", 1, dur("media"), true);
        cartel(c, actor, "pasiva", [{ pasiva: "berserk" }], CARTEL_STAT);
      } else if (actor.changeStat) {
        actor.changeStat("ataqueEspecial", 1, dur("media"));
        actor.__colera = true;
      }
    },
    // Moxie: fainting a rival raises its Attack
    alDebilitar: function (ctx, atacante, defensor, golpe) {
      if (defensor && defensor.__madre) return;
      if (pas(atacante) === "moxie") {
        etapa(ctx, atacante, "ataque", 1, dur("media"), true);
        cartel(ctx, atacante, "pasiva", [{ pasiva: "moxie" }], CARTEL_STAT);
      }
      // Aftermath: if it faints from contact, the one that hits loses a quarter of its HP
      if (esContacto(golpe) && atacante && atacante.isAlive && atacante.takeStatusDamage && efecto(ctx, defensor, atacante, "aftermath")) {
        var n = Math.max(1, Math.round((atacante.maxHp || 0) / 4));
        atacante.takeStatusDamage(n);
        if (window.__PR_ESTALLIDO) window.__PR_ESTALLIDO(ctx, defensor, 115);
        cartel(ctx, atacante, "pasiva", [{ pasiva: "aftermath" }], COLOR_DEVUELVE);
      }
      // Innards Out: the attacker takes damage = the HP it had left before the hit
      if (atacante && atacante.isAlive && atacante.takeStatusDamage && efecto(ctx, defensor, atacante, "innards-out")) {
        var rev = Math.max(1, Math.round(defensor.__hpAntesGolpe || 0));
        atacante.takeStatusDamage(rev);
        if (window.__PR_ESTALLIDO) window.__PR_ESTALLIDO(ctx, defensor, 115);
        cartel(ctx, atacante, "pasiva", [{ pasiva: "innards-out" }], COLOR_DEVUELVE);
      }
    },
    // Power of Alchemy: any faint of an ally (called from faint() in curvas.js)
    alCaer: function (caido) { reaccionQuimica(ultimoCtx, caido); },
    // Rock Head: the attack's own recoil does not take its HP
    sinRetroceso: function (actor) { return pas(actor) === "rock-head"; },
    // Guts already cancels the burn halving (factorDano): Facade does not cancel it again
    anulaQuemadura: function (actor) { return pas(actor) === "guts"; },
    // Liquid Ooze: whoever was draining life loses that amount
    lodo: function (ctx, ladron, victima, cuanto) {
      if (pas(victima) !== "liquid-ooze" || !ladron || !ladron.takeStatusDamage) return false;
      var n = Math.max(1, Math.round(cuanto || 0));
      ladron.takeStatusDamage(n);
      cartel(ctx, ladron, "pasiva", [{ pasiva: "liquid-ooze" }], COLOR_DEVUELVE);
      return true;
    },
    // Unaware: the other's stats, without their boosts or drops
    statsDe: function (mon, otro) {
      if (!mon) return null;
      return pas(otro) === "unaware" ? mon.stats : mon.combatStats;
    },
    // Infiltrator: Reflect and Light Screen do not reduce its damage
    sinPantalla: function (atacante) { return pas(atacante) === "infiltrator"; },
    // Endure (endure.js): a mark of a few seconds that resist respects
    aguantar: function (actor, segundos) { if (actor) actor.__aguante = segundos; },
    // Sturdy: instant-kill attacks (Fissure, Guillotine, Horn Drill, Sheer Cold) can never faint it. Mold Breaker ignores it.
    esRobusto: function (mon) {
      if (!mon || pas(mon) !== "sturdy") return false;
      return !(mon.__golpeador && pas(mon.__golpeador) === "mold-breaker");
    },
    // Does its team still have another Pokémon that can fight? (Memento, Healing Wish and Final Gambit: the AI only
    // sacrifices itself if it does)
    quedanSuplentes: function (ctx, actor) {
      var sim = ctx && ctx.__sim;
      var j = sim && sim.jugadores && sim.jugadores.filter(function (x) { return x.def && x.def.actores && x.def.actores.indexOf(actor) !== -1; })[0];
      return !!j && j.def.actores.some(function (a) { return a !== actor && !a.fainted && a.hp > 0; });
    },
    // No Guard on the field (either side): instant-kill attacks cannot miss
    indefensoEnCampo: function () { return campo.indefenso; },
    // Mold Breaker: Levitate does not keep the target off the ground (Fissure, Horn Drill: effects/instant-kill.js)
    ignoraLevitar: function (atacante, defensor) {
      return !!atacante && pas(atacante) === "mold-breaker" && pas(defensor) === "levitate" && (defensor.tipos || []).indexOf("flying") === -1;
    },
    // Sturdy: like Focus Sash. The first hit that would faint it leaves it at 1,
    // whatever its HP is. Once per battle. The banner is set by tick.
    resiste: function (mon, dano) {
      // Endure (endure.js): while it lasts, no hit faints it
      if (mon && mon.__aguante > 0 && dano >= mon.hp && mon.hp >= 1) { mon.__aguanteCartel = true; return true; }
      if (!mon || pas(mon) !== "sturdy" || mon.__robustezUsada || !(dano >= mon.hp) || mon.hp <= 1) return false;
      if (mon.__golpeador && pas(mon.__golpeador) === "mold-breaker") {
        efecto(ultimoCtx, mon, mon.__golpeador, "sturdy");
        return false;
      }
      mon.__robustezUsada = true;
      mon.__robustez = true;
      return true;
    },
    // Overcoat and Magic Guard: the arena's damage does not take its HP (curvas.js): lava, the electric fence and
    // the timed hits (geysers of Geiseres, falling rocks of Cascada Meteoro: pasoDeHorario)
    // By cause (second argument, curvas.js): "lava" (Fuego, Guarida del dragón), "geiser" (Geiseres),
    // "cerco" (electric fence, Electrica), "rayo" (electric plates of Torre), "volcan" (Guarida del dragón), "roca"
    // (falling rocks of Cascada Meteoro: hit everyone).
    // Types: Fire and who flies/levitates do not take the lava (grounded = like Sand Tomb: with Gravity they do).
    // Heavy-Duty Boots ignore the lava and the electric plates the same way. Water does not take the geysers, Electric does not take the fence
    // nor the electric plates (who does not touch the floor does not take the plates either, like the lava).
    sinDanoDelPiso: function (actor, causa) {
      var id = actor && pas(actor);
      if (id === "overcoat" || id === "magic-guard") return true;
      var tipos = (actor && actor.tipos) || [];
      if (causa === "lava") {
        if (tipos.indexOf("fire") !== -1) return true;
        if (actor.objetos && actor.objetos.lleva && actor.objetos.lleva("botas")) return true;
        var C = window.__PR_CLIMA;
        return C && C.pisa ? !C.pisa(actor) : vuela(actor);
      }
      if (causa === "geiser") return tipos.indexOf("water") !== -1;
      if (causa === "cerco") return tipos.indexOf("electric") !== -1;
      // Electric plates (Torre) and the volcano (Guarida del dragón) are on the floor: who does not touch it (flies,
      // levitates) does not take them either; Electric does not take the plates, Fire does not take the volcano. The
      // Boots cover the plates, which are the floor itself, not the volcano
      if (causa === "rayo" || causa === "volcan") {
        if (tipos.indexOf(causa === "rayo" ? "electric" : "fire") !== -1) return true;
        if (causa === "rayo" && actor.objetos && actor.objetos.lleva && actor.objetos.lleva("botas")) return true;
        var CR = window.__PR_CLIMA;
        return CR && CR.pisa ? !CR.pisa(actor) : vuela(actor);
      }
      return false;
    },
    // On switching, before the game stores how it comes back (ensayo.js): Natural Cure
    antesDelBanco: function (actor) {
      if (!actor) return;
      // Dynamax: revert HP/size before the bench snapshot (entrarDesdeBanco uses that HP)
      if (window.__PR_DINAMAX && window.__PR_DINAMAX.alSalir) window.__PR_DINAMAX.alSalir(actor);
      soltarCopia(actor);
      // Natural Cure: on returning to the Poké Ball the status goes away (the bench snapshot comes after)
      if (pas(actor) === "natural-cure" && actor.curarEstado) curarTodos(actor);
      // Regenerator: the same, but a third of HP. Once per battle.
      if (pas(actor) === "regenerator" && !actor.__regeneracionUsada && actor.hp > 0 && actor.hp < actor.maxHp) {
        actor.__regeneracionUsada = true;
        var n = Math.max(1, Math.round(actor.maxHp / 3));
        if (actor.heal) actor.heal(n); else actor.hp = Math.min(actor.maxHp, actor.hp + n);
        if (actor.drawBars) actor.drawBars();
      }
    },
    // Everything that holds a Pokémon. The switch asks about it before starting (battle-scene.js whyNoSwitch)
    trapOf: function (sim, actor) { return trapOf(sim, actor); },
    naturalGift: naturalGift,
    bloqueaCambio: function (sim, actor) { return !!trapOf(sim, actor); },
    avisoTrampa: function (ctx, actor) {
      var ahora = (ctx && ctx.reloj && ctx.reloj()) || 0;
      if (actor.__trampaAviso && ahora - actor.__trampaAviso < 1) return;
      actor.__trampaAviso = ahora;
      cartel(ctx, actor, "noEscapa", [], GRIS);
    },
    // Run Away: can switch even while attacking
    puedeCambiarAtacando: function (actor) { return pas(actor) === "run-away"; },
    // Run Away: while the switch glow lasts it has no hitbox
    alEmpezarCambio: function (actor, segundos) {
      if (pas(actor) !== "run-away") return;
      if (actor.pedirSalida) actor.pedirSalida();
      if (actor.setInvulnerable) actor.setInvulnerable(segundos > 0 ? segundos : 0.4);
    },
    // Magic Guard: only loses HP from hits (takeStatusDamage in curvas.js: poison,
    // burn, recoil, Leech Seed, Stealth Rock, Rocky Helmet, Life Orb, lava, fence)
    sinDanoIndirecto: function (actor) { return !!actor && pas(actor) === "magic-guard"; },
    // Overcoat: poison puddles do not poison it
    sinGas: function (actor) { return !!actor && pas(actor) === "overcoat"; },
    // Every frame of the battle (tick of clima.js), dt in seconds
    // Gluttony: Liechi, Ganlon and Salac are eaten at half, not at a quarter
    umbralBaya: function (actor, k, base) {
      return pas(actor) === "gluttony" && (k === "lichi" || k === "gonlan" || k === "aslac") ? 0.5 : base;
    },
    // Attack bar and touch buttons (arena.js prMovs): a gem or a Z crystal it still has makes this attack stronger
    boostedByItem: function (ctx, actor, move) {
      return gemBoosts(actor, move) && !this.bloqueaBaya(ctx, actor) || !!(window.__PR_Z && window.__PR_Z.improves(actor, move));
    },
    // Attack bar (arena.js prMovs): the special move this one goes out as. Only one, the first that applies: the Z one until
    // its crystal is spent, the Gigamax's own one, the Max one of its type
    specialName: function (actor, move) {
      return window.__PR_Z.nameFor(actor, move) || window.__PR_GIGAMAX.nameFor(actor, move) || window.__PR_DINAMAX.nameFor(actor, move);
    },
    // Unnerve: the rival eats no berry while this one is on the field
    bloqueaBaya: function (ctx, actor) {
      var sim = ctx && ctx.__sim;
      if (!sim || !sim.arena || !actor) return false;
      return sim.arena.some(function (b) {
        return enCampo(b) && pas(b) === "unnerve" && esRival(sim, actor, b);
      });
    },
    // Cud Chew: the first meal does not use it up. It is not eaten again until the condition goes away.
    // marca: the flag of the slot it was in
    alGastarBaya: function (ctx, actor, objetos, marca) {
      if (!actor || !objetos || pas(actor) !== "cud-chew" || objetos.__rumia) return false;
      objetos.__rumia = true;
      var cosa = objetos[objetos.__rumiaHueco = marca === MARCA_DE.equipable ? "equipable" : "baya"];
      var k = cosa && cosa.efecto && cosa.efecto.k;
      objetos.__rumiaEspera = k === "ziuela" ? "estado" : "hp";
      return true;
    },
    // Cud Chew outside the berry path: a Z crystal in the item slot, a policy or a Focus Sash works the first time
    // without being used up (campo: its flag). One free use per flag.
    rumiaSalva: function (ctx, actor, campo) {
      var o = actor && actor.objetos;
      if (!o || pas(actor) !== "cud-chew") return false;
      if (!o.__rumiaCampos) o.__rumiaCampos = {};
      if (o.__rumiaCampos[campo]) return false;
      o.__rumiaCampos[campo] = true;
      return true;
    },
    rumiaEspera: function (actor, objetos) {
      if (!actor || !objetos || !objetos.__rumiaEspera) return false;
      if (objetos.__rumiaEspera === "estado") {
        var mal = actor.isBurned || actor.isPoisoned || actor.isParalyzed || actor.isAsleep || actor.isFrozen || actor.isConfused;
        if (!mal) objetos.__rumiaEspera = false;
        return !!objetos.__rumiaEspera;
      }
      var cosa = objetos[objetos.__rumiaHueco], k = cosa && cosa.efecto && cosa.efecto.k;
      var umbral = UMBRAL_BAYA[k] || 0.5;
      if (pas(actor) === "gluttony" && umbral === 0.25) umbral = 0.5;
      if (actor.hp / actor.maxHp >= umbral) objetos.__rumiaEspera = false;
      return !!objetos.__rumiaEspera;
    },
    // Berry truly used up → erased from the save. Z crystal only exhausts for the fight (stays equipped).
    // marca: the flag of its slot (the berry slot's by default)
    trasGastarBaya: function (ctx, actor, objetos, marca) {
      var hueco = marca === MARCA_DE.equipable ? "equipable" : "baya";
      if (pas(actor) === "error") return void recargaError(objetos, MARCA_DE[hueco]);
      guardarHueco(actor, hueco);
      if (!actor) return;
      if (esCristalZ(objetos && objetos[hueco])) return;
      if (pas(actor) === "unburden") actor.__liviano = true;
      if (pas(actor) === "harvest" && objetos) (objetos.__cosecha = objetos.__cosecha || {})[hueco] = COSECHA_S;
    },
    // Weakness Policy, Blunder Policy or Focus Sash just used (curves.js): campo is its flag
    trasGastarObjeto: function (ctx, actor, campo) {
      if (pas(actor) === "error") recargaError(actor.objetos, campo);
    },
    // Gigamax Replenish (gigamax.js): the berry it already ate comes back equipped. Not for Z crystals (one per fight).
    devolverBaya: function (ctx, actor) {
      var o = actor && actor.objetos;
      var hueco = o && ["baya", "equipable"].filter(function (h) { return seVa(o[h]) && o[MARCA_DE[h]]; })[0];
      if (!hueco) return false;
      o[MARCA_DE[hueco]] = false;
      // With Glitch the save never lost it: it is not something won
      if (o.__recargaError && o.__recargaError[MARCA_DE[hueco]]) delete o.__recargaError[MARCA_DE[hueco]];
      else guardarHueco(actor, hueco);
      avisoRecupera(ctx, actor, o[hueco]);
      return true;
    },
    tick: function (ctx, actores, dt) {
      ultimoCtx = ctx || ultimoCtx;
      if (window.__PR_MEGA_COMBATE && window.__PR_MEGA_COMBATE.tick) window.__PR_MEGA_COMBATE.tick(ctx, actores);
      if (window.__PR_DINAMAX && window.__PR_DINAMAX.tick) window.__PR_DINAMAX.tick(ctx, actores, dt);
      // Tera Shard / Tera Orb aura (boosted type's color)
      if (window.__PR_TERA_AURA && window.__PR_TERA_AURA.tick) {
        window.__PR_TERA_AURA.tick(ctx, actores, dt);
      } else if (!window.__PR_TERA_AURA_LOAD) {
        window.__PR_TERA_AURA_LOAD = true;
        import("/js/game/tera-aura.js").then(function (m) {
          window.__PR_TERA_AURA = m;
        }).catch(function (e) { window.PR_CONSOLA.warn("teraAura", null, e); });
      }
      var habiaGas = supresion.gas;
      supresion.gas = !!META["neutralizing-gas"] && (actores || []).some(function (a) { return enCampo(a) && a.pasiva === "neutralizing-gas"; });
      if (habiaGas !== supresion.gas) sincronizarPotenciaBruta(actores);
      if (habiaGas && !supresion.gas) avisarVuelta(ctx, actores);
      // No Guard: with one on the field, nobody dodges or jumps
      campo.indefenso = (actores || []).some(function (a) { return enCampo(a) && pas(a) === "no-guard"; });
      (actores || []).forEach(function (a) {
        if (a) a.__polvoEscudo = a.__golpeado = a.__golpeo = false;
        if (a && a.objetos && a.objetos.__cosecha && enCampo(a)) cosechar(ctx, a, dt);
        if (a && a.__absorbeFuego > 0) a.__absorbeFuego = Math.max(0, a.__absorbeFuego - dt);
        // Sturdy and Berserk by status damage: the banner, one frame after the hit
        if (a && a.__aguante > 0) a.__aguante = Math.max(0, a.__aguante - dt);
        if (a && a.__aguanteCartel) {
          a.__aguanteCartel = false;
          if (enCampo(a)) cartel(ctx, a, "aguante", [], CARTEL_STAT);
        }
        if (a && a.__robustez) {
          a.__robustez = false;
          if (enCampo(a)) cartel(ctx, a, "pasiva", [{ pasiva: "sturdy" }], CARTEL_STAT);
        }
        if (a && a.__colera) {
          a.__colera = false;
          if (enCampo(a)) cartel(ctx, a, "pasiva", [{ pasiva: "berserk" }], CARTEL_STAT);
        }
        if (!enCampo(a) || !pas(a)) return;
        var id = pas(a), c = climaDe(ctx, a);
        // Shed Skin: every 3 s, 30% chance to remove negative statuses
        if (id === "shed-skin") {
          var malos = estadosDe(a).length;
          a.__mudar = malos ? (a.__mudar || 0) + dt : 0;
          if (a.__mudar >= MUDAR_CADA) {
            a.__mudar -= MUDAR_CADA;
            if (rndSim(ctx) < MUDAR_CHANCE) {
              curarTodos(a);
              cartel(ctx, a, "curo", [{ pasiva: "shed-skin" }, { poke: a }], COLOR_CURA);
            }
          }
        }
        // Sand Veil / Snow Cloak: the dodge recharges twice as fast
        if (ESQUIVA_CLIMA[id] === c && a.dashCooldownLeft > 0) a.dashCooldownLeft = Math.max(0, a.dashCooldownLeft - dt);
        // Hydration: in rain, after 3 s its statuses go away
        if (id === "hydration") {
          var est = c === "lluvia" ? estadosDe(a) : [];
          a.__hidratacion = est.length ? (a.__hidratacion || 0) + dt : 0;
          if (a.__hidratacion >= HIDRATACION) {
            a.__hidratacion = 0;
            est.forEach(function (e) { a.curarEstado(e); });
            cartel(ctx, a, "curo", [{ pasiva: "hydration" }, { poke: a }], COLOR_CURA);
          }
        }
        // Rain Dish, Ice Body, Dry Skin, Solar Power: the drip
        var signo = 0;
        if ((id === "rain-dish" || id === "dry-skin") && c === "lluvia") signo = 1;
        else if (id === "ice-body" && c === "nieve") signo = 1;
        else if ((id === "solar-power" || id === "dry-skin") && c === "sol") signo = -1;
        if (!signo) { a.__climaCada = 0; return; }
        a.__climaCada = (a.__climaCada || 0) + dt;
        var cada = goteoCada();
        if (a.__climaCada < cada) return;
        a.__climaCada -= cada;
        if (signo > 0) { if (a.hp < a.maxHp) cura(ctx, a, goteo(a)); }
        else pierde(a, goteo(a));
      });
    },
    // Thief keeps the item; Covet, the berry; Incinerate burns it; Pluck and Bug Bite eat it.
    // Only for a hit that dealt no damage: a damaging hit already went through alRecibirGolpe
    // (running it twice showed the Sticky Hold / Oblivious banner twice).
    robarPorAtaque: function (ctx, atacante, defensor, moveId) {
      if (defensor && defensor.__golpeado) return;
      if (moveId === "thief") robarCampo(ctx, atacante, defensor, "equipable", "bolsa", true);
      else if (moveId === "covet") robarCampo(ctx, atacante, defensor, "baya", "corazon", true);
      else if (moveId === "incinerate") destruirBaya(ctx, atacante, defensor);
      else if (moveId === "pluck" || moveId === "bug-bite") eatBerry(ctx, atacante, defensor);
    },
    quitarEquipable: function (ctx, atacante, defensor) {
      return quitarEquipable(ctx, atacante, defensor);
    },
    huecoTirable: huecoTirable,
    // No Guard: the Shift dodge and the jump, for both. canDash and canJump check it.
    // Light Metal always can (it is not blocked by No Guard).
    bloqueaEsquiva: function (actor) {
      if (actor && pas(actor) === "light-metal") return false;
      return campo.indefenso;
    },
    // No Guard: if the player tries to dodge or jump, a banner tells them why they cannot
    avisoIndefenso: function (ctx, actor) {
      if (!campo.indefenso || !actor || pas(actor) === "light-metal") return;
      var ahora = performance.now();
      if (ahora - (actor.__avisoIndefenso || 0) < 1500) return;
      actor.__avisoIndefenso = ahora;
      cartel(ctx, actor, "pasiva", [{ pasiva: "no-guard" }], GRIS);
    },
    // Inner Focus, or Psychic Terrain if it is on the ground: the hit does not interrupt the attack.
    // Mold Breaker ignores the passive, not the terrain.
    sinInterrumpir: function (actor) {
      if (!actor || !actor.isLocked) return false;
      var mold = actor.__golpeador && pas(actor.__golpeador) === "mold-breaker";
      if (pas(actor) === "inner-focus") {
        if (mold) efecto(ultimoCtx, actor, actor.__golpeador, "inner-focus");
        else return true;
      }
      var C = window.__PR_CLIMA;
      if (C && C.hay && C.hay("psiquico", ultimoCtx)) {
        if (C.pisa) return !!C.pisa(actor);
        if (vuela(actor)) return false;
        if (actor.estado === "aire" || actor.estado === "subsuelo") return false;
        return true;
      }
      return false;
    },
    // Steadfast: if its attack was interrupted, Speed rises
    alEmpujeOCorte: function (actor) {
      if (!actor || pas(actor) !== "steadfast") return;
      etapa(ultimoCtx, actor, "velocidad", 1, dur("baja"));
      cartel(ultimoCtx, actor, "pasiva", [{ pasiva: "steadfast" }], CARTEL_STAT);
    },
    // Quick Draw: these attacks charge twice as fast (the clock advances ×2)
    // Power Herb: long wind-ups finish almost instantly once, then the herb is spent (bayas tick)
    // Hyper Cutter, unannounced: Cut reaches twice as far and twice as wide (in Gen 3 it cut more grass outside battle)
    cutScale: function (actor, moveId) { return moveId === "cut" && actor && pas(actor) === "hyper-cutter" ? 2 : 1; },
    // Melee fans (claws, kicks, tails...): how much their length grows; the angle does not change. The attack reads it when
    // it is cast (effects/range.js fanScale). The child of Mega Kangaskhan uses its mother's
    fanScale: function (actor, move) { return actor ? factorMedida(actor.__madre || actor, move, "fan") : 1; },
    // The hit zones with a fixed size in their attack's code (charges, Body Slam, Shadow Ball...): only Dynamax makes them grow
    zoneScale: function (actor) { return actor && (actor.__madre || actor).__dinamax ? DYNAMAX_SIZE : 1; },
    factorCarga: function (actor, moveId) {
      var qd = actor && CARGA_LENTA[moveId] && pas(actor) === "quick-draw" ? QUICK_DRAW_FACTOR : 1;
      if (actor && CARGA_LENTA[moveId] && actor.objetos && actor.objetos.bayaSinGastar && actor.objetos.bayaSinGastar("hierbaPoder")) {
        actor.objetos.__poderPendiente = true;
        return Math.max(qd, 40);
      }
      return qd;
    },
    // Light Metal: the dodge goes 100% farther. Read by Ti in ensayo.js.
    factorEsquiva: function (actor) {
      return actor && pas(actor) === "light-metal" ? 2 : 1;
    },
    // Light Metal: in the nest (map with a chasm) it does not fall. It is not immune to Ground.
    noCae: function (actor) {
      return !!(actor && pas(actor) === "light-metal" && actor.mapa && actor.mapa.abismo === true);
    },
    // Tangled Feet: on becoming confused, the dodge is ready again
    alConfundir: function (actor) {
      if (pas(actor) === "tangled-feet" && actor && actor.fijarCooldownDeEsquiva) actor.fijarCooldownDeEsquiva(0);
    },
    // Pressure: while it is on the field, the rival's recharge advances at 2/3 (takes 50% longer)
    factorRecarga: function (actor) {
      var sim = ultimoCtx && ultimoCtx.__sim;
      if (!actor || !sim || !sim.arena) return 1;
      for (var i = 0; i < sim.arena.length; i++) {
        var a = sim.arena[i];
        if (enCampo(a) && pas(a) === "pressure" && esRival(sim, a, actor)) return 2 / 3;
      }
      return 1;
    },
    factorEmpuje: function (actor) {
      return actor && pas(actor) === "stench" ? 2 : 1;
    },
    // Skill Link: if the attack rolls how many times it hits, the maximum of that table comes out
    alMaximo: function (actor, maximo, sorteado) {
      return actor && pas(actor) === "skill-link" && maximo > sorteado ? maximo : sorteado;
    },
    HIJO_DANO: HIJO_DANO,
    // Parental Bond with the child on the field (js/game/parental-child.js): whether it repeats this attack
    hijoRepite: function (madre, mov, rivales) {
      return !!mov && (mov.clase === "fisico" || mov.clase === "especial") && (mov.poder > 0 || mov.danoFijo > 0) &&
        pas(madre) === "parental-bond" && !SIN_HIJO[mov.id] && !(rivales > 1 && DE_AREA[mov.id]);
    },
    // Parental Bond copied by one without a child: a single-hit move hits again, at half power.
    // Excludes multi-hit lists and any fractional impact (factor < 1:
    // bursts, streams, clouds), so as not to schedule an extra one for every tick.
    segundoGolpe: function (atacante, golpe) {
      if (!atacante || !golpe || golpe.__filial || !(golpe.poder > 0)) return false;
      if (pas(atacante) !== "parental-bond" || (atacante.data && atacante.data.hijoActor)) return false;
      if (VARIOS_GOLPES[golpe.moveId] || SIN_HIJO[golpe.moveId]) return false;
      if (golpe.factor != null && golpe.factor < 1 - 1e-9) return false;
      return true;
    },
    ultimas: function () { return ultimas.slice(); },
  };
  window.__PR_PASIVAS_COMBATE = api;
})();
