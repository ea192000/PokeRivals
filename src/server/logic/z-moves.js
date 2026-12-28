// Z crystals (items 137–160). Same attack; on a matching cast: glow + banner, damage × (Z power /
// base) or status bonus, then the crystal exhausts for the rest of the fight (berry slot).
(function () {
  "use strict";

  // Official Z-power table (wiki). Exceptions that exist on the roster.
  var EXCEPCION_POTENCIA = {
    hex: 160,
    "mega-drain": 120,
    "grass-knot": 160,
    "heavy-slam": 160,
    "heat-crash": 160,
    "weather-ball": 160,
    flail: 160,
    reversal: 160,
    "return": 160,
    frustration: 160,
    "pika-papow": 160,
    "veevee-volley": 160,
    "natural-gift": 160
  };

  // Attacks with fixed damage: with their crystal they hit with this power, like any other attack, as in the originals.
  // 100 for those that take a fixed amount or give back what they received, 180 for those that faint in one hit
  var FIXED_POWER = {
    "dragon-rage": 100,
    "night-shade": 100,
    "sonic-boom": 100,
    "seismic-toss": 100,
    "super-fang": 100,
    psywave: 100,
    counter: 100,
    "mirror-coat": 100,
    bide: 100,
    fissure: 180,
    "sheer-cold": 180,
    guillotine: 180,
    "horn-drill": 180
  };

  var STATS5 = ["ataque", "defensa", "ataqueEspecial", "defensaEspecial", "velocidad"];

  // Status Z bonuses (IDEA-MOVIMIENTOS-Z-ESTADO-04-12.md). Keys = move ids.
  var BONUS_ESTADO = {
    // Attack +1
    sharpen: { k: "stat", stat: "ataque", n: 1 },
    "work-up": { k: "stat", stat: "ataque", n: 1 },
    screech: { k: "stat", stat: "ataque", n: 1 },
    "bulk-up": { k: "stat", stat: "ataque", n: 1 },
    "will-o-wisp": { k: "stat", stat: "ataque", n: 1 },
    "tail-whip": { k: "stat", stat: "ataque", n: 1 },
    leer: { k: "stat", stat: "ataque", n: 1 },
    meditate: { k: "stat", stat: "ataque", n: 1 },
    taunt: { k: "stat", stat: "ataque", n: 1 },
    // Attack +3
    splash: { k: "stat", stat: "ataque", n: 3 },
    // Defense +1
    "grassy-terrain": { k: "stat", stat: "defensa", n: 1 },
    "pain-split": { k: "stat", stat: "defensa", n: 1 },
    charm: { k: "stat", stat: "defensa", n: 1 },
    harden: { k: "stat", stat: "defensa", n: 1 },
    "poison-gas": { k: "stat", stat: "defensa", n: 1 },
    growl: { k: "stat", stat: "defensa", n: 1 },
    "poison-powder": { k: "stat", stat: "defensa", n: 1 },
    spikes: { k: "stat", stat: "defensa", n: 1 },
    reflect: { k: "stat", stat: "defensa", n: 1 },
    withdraw: { k: "stat", stat: "defensa", n: 1 },
    roar: { k: "stat", stat: "defensa", n: 1 },
    "spider-web": { k: "stat", stat: "defensa", n: 1 },
    "stealth-rock": { k: "stat", stat: "defensa", n: 1 },
    toxic: { k: "stat", stat: "defensa", n: 1 },
    "toxic-spikes": { k: "stat", stat: "defensa", n: 1 },
    // Sp. Atk +1
    "sweet-kiss": { k: "stat", stat: "ataqueEspecial", n: 1 },
    "psychic-terrain": { k: "stat", stat: "ataqueEspecial", n: 1 },
    growth: { k: "stat", stat: "ataqueEspecial", n: 1 },
    gravity: { k: "stat", stat: "ataqueEspecial", n: 1 },
    "confuse-ray": { k: "stat", stat: "ataqueEspecial", n: 1 },
    "mind-reader": { k: "stat", stat: "ataqueEspecial", n: 1 },
    "reflect-type": { k: "stat", stat: "ataqueEspecial", n: 1 },
    nightmare: { k: "stat", stat: "ataqueEspecial", n: 1 },
    // Sp. Def +1
    mist: { k: "stat", stat: "defensaEspecial", n: 1 },
    charge: { k: "stat", stat: "defensaEspecial", n: 1 },
    wish: { k: "stat", stat: "defensaEspecial", n: 1 },
    glare: { k: "stat", stat: "defensaEspecial", n: 1 },
    "mean-look": { k: "stat", stat: "defensaEspecial", n: 1 },
    "thunder-wave": { k: "stat", stat: "defensaEspecial", n: 1 },
    "light-screen": { k: "stat", stat: "defensaEspecial", n: 1 },
    "stun-spore": { k: "stat", stat: "defensaEspecial", n: 1 },
    whirlwind: { k: "stat", stat: "defensaEspecial", n: 1 },
    "wonder-room": { k: "stat", stat: "defensaEspecial", n: 1 },
    "magic-room": { k: "stat", stat: "defensaEspecial", n: 1 },
    // Sp. Def +2
    captivate: { k: "stat", stat: "defensaEspecial", n: 2 },
    // Speed +1
    "lovely-kiss": { k: "stat", stat: "velocidad", n: 1 },
    yawn: { k: "stat", stat: "velocidad", n: 1 },
    "electric-terrain": { k: "stat", stat: "velocidad", n: 1 },
    sing: { k: "stat", stat: "velocidad", n: 1 },
    "scary-face": { k: "stat", stat: "velocidad", n: 1 },
    "rain-dance": { k: "stat", stat: "velocidad", n: 1 },
    "string-shot": { k: "stat", stat: "velocidad", n: 1 },
    "sunny-day": { k: "stat", stat: "velocidad", n: 1 },
    "lock-on": { k: "stat", stat: "velocidad", n: 1 },
    hypnosis: { k: "stat", stat: "velocidad", n: 1 },
    snowscape: { k: "stat", stat: "velocidad", n: 1 },
    "sleep-powder": { k: "stat", stat: "velocidad", n: 1 },
    supersonic: { k: "stat", stat: "velocidad", n: 1 },
    sandstorm: { k: "stat", stat: "velocidad", n: 1 },
    // Evasion → reset dodge CD
    "sand-attack": { k: "esquiva" },
    flash: { k: "esquiva" },
    kinesis: { k: "esquiva" },
    smokescreen: { k: "esquiva" },
    // Accuracy → clear blindness
    defog: { k: "precision" },
    "trick-room": { k: "precision" },
    "focus-energy": { k: "precision" },
    "defense-curl": { k: "precision" },
    // Clear negative stages
    agility: { k: "borra" },
    endure: { k: "borra" },
    amnesia: { k: "borra" },
    attract: { k: "borra" },
    minimize: { k: "borra" },
    "soft-boiled": { k: "borra" },
    disable: { k: "borra" },
    "acid-armor": { k: "borra" },
    barrier: { k: "borra" },
    "milk-drink": { k: "borra" },
    "dark-void": { k: "borra" },
    "perish-song": { k: "borra" },
    "quiver-dance": { k: "borra" },
    "dragon-dance": { k: "borra" },
    "swords-dance": { k: "borra" },
    "iron-defense": { k: "borra" },
    rest: { k: "borra" },
    "double-team": { k: "borra" },
    "leech-seed": { k: "borra" },
    "cotton-spore": { k: "borra" },
    synthesis: { k: "borra" },
    moonlight: { k: "borra" },
    "nasty-plot": { k: "borra" },
    "calm-mind": { k: "borra" },
    protect: { k: "borra" },
    "rock-polish": { k: "borra" },
    recover: { k: "borra" },
    "slack-off": { k: "borra" },
    roost: { k: "borra" },
    "shell-smash": { k: "borra" },
    "morning-sun": { k: "borra" },
    substitute: { k: "borra" },
    // Heal 100%
    teleport: { k: "cura" },
    haze: { k: "cura" },
    "belly-drum": { k: "cura" },
    transform: { k: "cura" },
    // Specials
    "destiny-bond": { k: "destino" },
    memento: { k: "legado" },
    "healing-wish": { k: "noop" }
  };

  // Texts: src/languages, section "zMoves"; attack and Pokémon names by key (PR_IDIOMA.nombre)
  function tz() { return window.PR_IDIOMA.seccion("zMoves"); }

  function keyBase(actor) {
    var k = (actor && actor.key) || "";
    var i = k.indexOf("#");
    return i < 0 ? k : k.slice(0, i);
  }

  // Mega / Gigantamax keep working with exclusive Z (key may be *-mega / *-gmax).
  function especieCanon(k) {
    if (!k) return "";
    return String(k).replace(/-gmax$/, "").replace(/-mega(-[xy])?$/, "");
  }

  function esZ(cosa) {
    var k = cosa && cosa.efecto && cosa.efecto.k;
    return k === "zTipo" || k === "zExclusivo";
  }
  // The crystal fits both slots: the berry one (bayaGastada) or the item one (equipableGastado)
  function huecoDelCristal(obj, cosa) {
    if (!obj || !cosa) return null;
    if (obj.baya === cosa) return "bayaGastada";
    if (obj.equipable === cosa) return "equipableGastado";
    return null;
  }
  function cristalDe(actor) {
    var obj = actor && actor.objetos;
    if (!obj) return null;
    if (window.__PR_CLIMA && window.__PR_CLIMA.ignoraObjetos && window.__PR_CLIMA.ignoraObjetos()) return null;
    if (window.__PR_PASIVAS_COMBATE && window.__PR_PASIVAS_COMBATE.bloqueaBaya && window.__PR_PASIVAS_COMBATE.bloqueaBaya(actor.__zCast && actor.__zCast.ctx, actor)) return null;
    if (!obj.bayaGastada && esZ(obj.baya)) return obj.baya;
    if (!obj.equipableGastado && esZ(obj.equipable)) return obj.equipable;
    return null;
  }

  // The type of the crystal an attack takes: its own one. These change type when they are used, but the crystal is still the
  // one of their card, as in the originals
  var CARD_CRYSTAL = { "hidden-power": "normal", "weather-ball": "normal", "terrain-pulse": "normal", "natural-gift": "normal" };
  function crystalType(id, type) { return CARD_CRYSTAL[id] || type; }

  function efectoCoincide(actor, move, ef) {
    if (!ef || !move) return false;
    if (ef.k === "zExclusivo") {
      return move.id === ef.move && especieCanon(keyBase(actor)) === ef.especie;
    }
    // An ability that changes the attack's type does not change its crystal
    return ef.k === "zTipo" && crystalType(move.id, move.ownType || move.tipo) === ef.tipo;
  }

  function match(actor, move) {
    if (!actor || !move) return null;
    var c = cristalDe(actor);
    if (!c || !efectoCoincide(actor, move, c.efecto)) return null;
    return c;
  }

  // Crystal already reserved in preparar, before this cast's own effect.
  // Magic Room turns items off during the cast; that must not cancel the Z that created it.
  function reservaVigente(actor, move, z) {
    if (!actor || !move || !z || !z.cristal || z.moveId !== move.id) return false;
    var obj = actor.objetos;
    var hueco = huecoDelCristal(obj, z.cristal);
    if (!hueco || obj[hueco]) return false;
    return efectoCoincide(actor, move, z.cristal.efecto);
  }

  function potenciaTabla(poder) {
    var p = Math.max(0, poder | 0);
    if (p <= 55) return 100;
    if (p <= 65) return 120;
    if (p <= 75) return 140;
    if (p <= 85) return 160;
    if (p <= 95) return 175;
    if (p <= 100) return 180;
    if (p <= 110) return 185;
    if (p <= 125) return 190;
    if (p <= 130) return 195;
    return 200;
  }

  function potenciaZ(move, cristal) {
    var ef = cristal && cristal.efecto;
    if (ef && ef.k === "zExclusivo" && ef.potencia) return ef.potencia | 0;
    if (!move) return 100;
    if (EXCEPCION_POTENCIA[move.id] != null) return EXCEPCION_POTENCIA[move.id];
    return potenciaTabla(move.poder | 0);
  }

  function esDano(move) {
    if (!move || move.clase === "estado") return false;
    return (move.poder | 0) > 0 || (move.danoFijo != null && move.danoFijo !== 0);
  }

  // Key of the Z move's name in zMoves.nombres ("tipos.fire", "exclusivos.155"), or null
  function claveZ(cristal) {
    var ef = (cristal && cristal.efecto) || {};
    return ef.k === "zExclusivo" ? "exclusivos." + cristal.id : ef.k === "zTipo" ? "tipos." + ef.tipo : null;
  }
  function nombreZ(cristal) {
    var k = claveZ(cristal);
    return (k && window.PR_IDIOMA.t("zMoves.nombres." + k)) || tz().generico;
  }

  function factorDe(move, cristal) {
    if (!cristal || !move || FIXED_POWER[move.id]) return 1;
    var ef = cristal.efecto;
    // Eeveestal: normal damage + stage boosts
    if (ef && ef.k === "zExclusivo" && ef.boost) return 1;
    if (!esDano(move) || !(move.poder > 0)) return 1;
    return potenciaZ(move, cristal) / Math.max(1, move.poder | 0);
  }

  // Z stage bonuses last the standard high duration of regions.js (same 10 s as before)
  function etapa(ctx, actor, stat, n) {
    var seg = window.__PR_DURACIONES ? window.__PR_DURACIONES.alta : undefined;
    if (window.__PR_ETAPA) return window.__PR_ETAPA(ctx, actor, stat, n, seg) || 0;
    return actor && actor.changeStat ? actor.changeStat(stat, n, seg) : 0;
  }

  function borraBajadas(actor) {
    if (!actor || !actor.stages) return false;
    var hubo = false;
    for (var ent of [...actor.stages]) {
      if (ent[1] && ent[1].etapas < 0) {
        actor.stages.delete(ent[0]);
        hubo = true;
      }
    }
    if (hubo && actor.drawBars) actor.drawBars();
    return hubo;
  }

  function aliadosEnCampo(ctx, actor) {
    var P = window.__PR_PASIVAS_COMBATE;
    var lista = P && P.campoDe ? (P.campoDe(ctx) || []) : (ctx && ctx.actors) || [];
    var sim = ctx && ctx.__sim;
    var lado = ctx && ctx.ladoDe ? ctx.ladoDe(actor) : (sim && sim.ladoDeActor && sim.ladoDeActor.get(actor));
    return lista.filter(function (a) {
      if (!a || a === actor || !a.isAlive || a.fainted || a.isRetired) return false;
      if (lado === undefined) return false;
      var ladoA = ctx.ladoDe ? ctx.ladoDe(a) : (sim && sim.ladoDeActor && sim.ladoDeActor.get(a));
      return ladoA === lado;
    });
  }

  function gastar(ctx, actor, cristal) {
    var obj = actor && actor.objetos;
    if (!obj) return;
    // In the item slot: exhausted for the fight, never erased (Glitch brings it back)
    if (huecoDelCristal(obj, cristal) === "equipableGastado") {
      if (obj.equipableGastado) return;
      var PC = window.__PR_PASIVAS_COMBATE;
      // Cud Chew: the first time it is not used up
      if (!(PC && PC.rumiaSalva && PC.rumiaSalva(ctx, actor, "equipableGastado"))) {
        obj.equipableGastado = true;
        if (PC && PC.trasGastarObjeto) PC.trasGastarObjeto(ctx, actor, "equipableGastado");
      }
      if (ctx && ctx.eventos && ctx.eventos.emitir) ctx.eventos.emitir({ tipo: "objeto", a: actor, objeto: cristal.id });
      return;
    }
    if (obj.bayaGastada) return;
    // Same path as berries / gems (cartel + bayaGastada)
    if (typeof window.__PR_GASTAR_BAYA === "function") {
      window.__PR_GASTAR_BAYA(ctx, actor, obj);
      return;
    }
    obj.bayaGastada = true;
    if (window.__PR_PASIVAS_COMBATE && window.__PR_PASIVAS_COMBATE.trasGastarBaya) {
      window.__PR_PASIVAS_COMBATE.trasGastarBaya(ctx, actor, obj);
    }
    if (ctx) {
      if (!ctx.eventos) ctx.eventos = { oyentes: [], emitir: function (ev) { (this.oyentes || []).forEach(function (fn) { try { fn(ev); } catch (e) {} }); } };
      if (ctx.eventos.emitir) ctx.eventos.emitir({ tipo: "objeto", a: actor, objeto: (obj.baya && obj.baya.id) || 0 });
    }
  }

  function aplicarBonusEstado(ctx, actor, move) {
    var b = BONUS_ESTADO[move && move.id];
    if (!b || b.k === "noop") return;
    if (b.k === "stat") {
      var zc = actor && actor.__zCast;
      if (move.id === "mist" && zc && zc.nieblaYa === false && actor.changeStat) {
        actor.changeStat(b.stat, b.n, window.__PR_DURACIONES ? window.__PR_DURACIONES.alta : undefined);
        return;
      }
      etapa(ctx, actor, b.stat, b.n);
      return;
    }
    if (b.k === "esquiva") {
      if (actor.fijarCooldownDeEsquiva) actor.fijarCooldownDeEsquiva(0);
      return;
    }
    if (b.k === "precision") {
      if (actor.menores) {
        actor.menores.cegueraLeft = 0;
        actor.menores.cegueraN = 0;
      }
      return;
    }
    if (b.k === "borra") {
      borraBajadas(actor);
      return;
    }
    if (b.k === "cura") {
      if (actor.isAlive && actor.heal && actor.maxHp) {
        var cuanto = actor.heal(actor.maxHp - actor.hp);
        if (cuanto > 0 && ctx && ctx.eventos && ctx.eventos.emitir) {
          ctx.eventos.emitir({ tipo: "cura", a: actor, cuanto: cuanto });
        }
      }
      return;
    }
    if (b.k === "destino") {
      // Also mark the ally on the field, with its own skull and 10 s countdown (attacks/destiny-bond.js; the user
      // is marked by the move's cast)
      var D = window.__PR_MISMO_DESTINO;
      aliadosEnCampo(ctx, actor).forEach(function (a) {
        if (D && D.marcar) D.marcar(ctx, a);
        else a.destinoLeft = Math.max(a.destinoLeft || 0, 10);
      });
      return;
    }
    if (b.k === "legado") {
      actor.__zLegado = true;
    }
  }

  function aplicarExclusivoExtra(ctx, actor, cristal) {
    var ef = cristal && cristal.efecto;
    if (!ef || ef.k !== "zExclusivo" || !ef.boost) return;
    var n = ef.boost | 0;
    if (n <= 0) return;
    STATS5.forEach(function (s) { etapa(ctx, actor, s, n); });
  }

  function fxZ(ctx, actor, cristal) {
    if (!ctx || !actor) return;
    var rotulo = tz().rotulo(nombreZ(cristal));
    var tipo = (cristal.efecto && cristal.efecto.tipo) || "normal";
    if (cristal.efecto && cristal.efecto.k === "zExclusivo") {
      if (cristal.efecto.move === "psychic") tipo = "psychic";
      else if (cristal.efecto.move === "last-resort" || cristal.efecto.move === "giga-impact") tipo = "normal";
      else tipo = "electric";
    }
    if (!ctx.eventos) return;
    ctx.eventos.emitir({ tipo: "z-move", a: actor, texto: rotulo, z: claveZ(cristal), tipoAura: tipo });
  }

  // Before cast (battle-scene): reserve the Z for this cast so damage factor is ready if the hit is instant.
  function preparar(ctx, actor, move) {
    cancelar(actor);
    var c = match(actor, move);
    if (!c) return false;
    var nieblaYa = false;
    var P = window.__PR_PASIVAS_COMBATE;
    if (P && P.nieblaActiva) nieblaYa = !!P.nieblaActiva(ctx);
    actor.__zCast = {
      moveId: move.id,
      factor: factorDe(move, c),
      cristal: c,
      ctx: ctx || null,
      listo: false,
      nieblaYa: nieblaYa
    };
    return true;
  }

  function cancelar(actor) {
    if (actor) actor.__zCast = null;
  }

  // On spend (curves) or after a successful cast: exhaust crystal, FX, status / exclusive bonuses.
  function alLanzar(actor, move, ctx) {
    var z = actor && actor.__zCast;
    if (!z || !move || z.moveId !== move.id || z.listo) {
      // spend may run without preparar (safety): try match now
      if (!z && actor && move) {
        if (!preparar(ctx, actor, move)) return;
        z = actor.__zCast;
      } else if (!z || z.listo) return;
    }
    var c = z.cristal;
    if (!reservaVigente(actor, move, z)) {
      // Crystal already gone / no longer matches
      cancelar(actor);
      return;
    }
    z.listo = true;
    actor.__zUsada = true;
    var mundo = ctx || z.ctx;
    gastar(mundo, actor, c);
    fxZ(mundo, actor, c);
    if (c.efecto && c.efecto.k === "zExclusivo" && c.efecto.boost) {
      aplicarExclusivoExtra(mundo, actor, c);
    } else if (move.clase === "estado") {
      aplicarBonusEstado(mundo, actor, move);
    }
  }

  function factorDano(actor, move) {
    var z = actor && actor.__zCast;
    if (!z || !move) return 1;
    var mid = move.id || move.moveId;
    if (!mid || z.moveId !== mid) return 1;
    return z.factor || 1;
  }

  // The power a fixed-damage attack has in the cast that uses its crystal (FIXED_POWER); 0 if it is its usual cast
  function fixedPower(actor, id) {
    var z = actor && actor.__zCast;
    return z && z.moveId === id && FIXED_POWER[id] || 0;
  }

  // Atlas cards (index.js). Type crystals: informative, no learners. Exclusives: list the species.
  function fichas() {
    var out = [];
    // Pull crystal definitions from the item catalog if present
    var items = (window.__PR_OBJETOS || window.__PR_ITEMS || null);
    var lista = [];
    if (!items && typeof document !== "undefined") {
      // catalog is a module; battle already loaded objeto data onto actors. Build from known ids.
      lista = null;
    }
    // Type crystals (catalog.js 137–154): [item id, type]. Names: items and zMoves.nombres.tipos
    var TIPO = [
      [137, "normal"],
      [138, "fire"],
      [139, "water"],
      [140, "grass"],
      [141, "electric"],
      [142, "ice"],
      [143, "fighting"],
      [144, "poison"],
      [145, "ground"],
      [146, "flying"],
      [147, "psychic"],
      [148, "bug"],
      [149, "rock"],
      [150, "ghost"],
      [151, "dragon"],
      [152, "dark"],
      [153, "steel"],
      [154, "fairy"]
    ];
    // Status table of each type: the moves, one per row; the effect is the one BONUS_ESTADO gives (EXTRA: moves
    // without a stat bonus; FIXED_POWER: the power of those with fixed damage). A move nobody learns yet (sinAprendiz)
    // stays out.
    var F = window.__PR_FICHAS || {};
    var ESTADO_TIPO = {
      normal: ["sharpen", "work-up", "screech", "tail-whip", "leer", "splash", "pain-split", "harden", "growl", "roar", "growth", "reflect-type", "mind-reader", "wish", "glare", "mean-look", "whirlwind", "lovely-kiss", "yawn", "sing", "scary-face", "lock-on", "supersonic", "flash", "smokescreen", "focus-energy", "defense-curl", "endure", "soft-boiled", "disable", "milk-drink", "perish-song", "swords-dance", "double-team", "protect", "recover", "slack-off", "shell-smash", "morning-sun", "substitute", "belly-drum", "transform", "self-destruct", "explosion", "attract", "captivate", "minimize", "sonic-boom", "super-fang", "bide", "guillotine", "horn-drill"],
      fire: ["sunny-day", "will-o-wisp"],
      water: ["rain-dance", "withdraw"],
      grass: ["grassy-terrain", "stun-spore", "sleep-powder", "leech-seed", "cotton-spore", "synthesis"],
      electric: ["electric-terrain", "charge", "thunder-wave"],
      ice: ["snowscape", "haze", "sheer-cold"],
      fighting: ["bulk-up", "final-gambit", "counter", "seismic-toss"],
      poison: ["poison-gas", "poison-powder", "toxic", "toxic-spikes", "acid-armor"],
      ground: ["spikes", "sand-attack", "fissure"],
      flying: ["defog", "roost"],
      psychic: ["meditate", "reflect", "psychic-terrain", "gravity", "light-screen", "wonder-room", "magic-room", "hypnosis", "kinesis", "trick-room", "agility", "amnesia", "barrier", "rest", "calm-mind", "teleport", "mirror-coat", "psywave"],
      bug: ["string-shot", "spider-web", "quiver-dance"],
      rock: ["sandstorm", "stealth-rock", "rock-polish"],
      ghost: ["confuse-ray", "destiny-bond", "night-shade", "nightmare"],
      dragon: ["dragon-dance", "dragon-rage"],
      dark: ["taunt", "dark-void", "nasty-plot", "memento"],
      steel: ["iron-defense"],
      fairy: ["sweet-kiss", "mist", "charm", "moonlight", "misty-explosion"]
    };
    var EXTRA = {
      "self-destruct": ["noDebilita"],
      explosion: ["noDebilita"],
      "misty-explosion": ["noDebilita"],
      "final-gambit": ["poder", 180, "noDebilita"]
    };
    var t = tz(), stats = window.PR_IDIOMA.seccion("stats"), tipos = window.PR_IDIOMA.seccion("types");
    function efectoDe(id) {
      if (FIXED_POWER[id]) return t.efectos.poder(FIXED_POWER[id]);
      var ex = EXTRA[id];
      if (ex) return ex[0] === "poder" ? t.efectos.y(t.efectos.poder(ex[1]), t.efectos[ex[2]]) : t.efectos[ex[0]];
      var b = BONUS_ESTADO[id] || {};
      if (b.k === "stat") return t.efectos.stat(b.n, stats[b.stat]);
      return t.efectos[{ esquiva: "esquiva", precision: "ceguera", borra: "bajadas", cura: "cura", destino: "aliado", legado: "legado" }[b.k]] || "";
    }
    function filasEstado(ids) {
      return (ids || []).filter(function (id) { return !(F[id] && F[id].sinAprendiz); }).map(function (id) {
        return { id: id, ataque: window.PR_IDIOMA.nombre(id), efecto: efectoDe(id) };
      }).sort(function (a, b) { return a.ataque.localeCompare(b.ataque); });
    }
    // Atlas POWER table: base power of the damaging move → its Z power (same as potenciaTabla)
    var TABLA_Z = [
      [t.tabla.hasta(55), "100"], ["60–65", "120"], ["70–75", "140"], ["80–85", "160"], ["90–95", "175"],
      ["100", "180"], ["105–110", "185"], ["115–125", "190"], ["130", "195"], [t.tabla.oMas(135), "200"]
    ];
    TIPO.forEach(function (row) {
      var tipo = row[1];
      var efectos = filasEstado(ESTADO_TIPO[tipo]);
      out.push({
        id: "z-" + tipo,
        tipo: tipo,
        nombre: t.nombres.tipos[tipo],
        que: t.que(tipos[tipo]) + (efectos.length ? " " + t.extra : ""),
        cuando: t.cuando(tipos[tipo]),
        estado: efectos,
        tablaZ: TABLA_Z.map(function (f) { return { ataque: f[0], efecto: f[1] }; }),
        aprenden: [],
        cristal: window.PR_IDIOMA.seccion("items")[row[0]]
      });
    });
    // Exclusives (catalog.js 155–160): [item id, type, species, dex, move, Z power or null, stat boost or null].
    // Title = Z-Move name; status table = the required move → effect
    var EX = [
      [155, "electric", "pikachu", 25, "volt-tackle", 210, null],
      [156, "electric", "pikachu", 25, "thunderbolt", 195, null],
      [157, "electric", "raichu-alola", 1026, "thunderbolt", 175, null],
      [158, "psychic", "mew", 151, "psychic", 185, null],
      [159, "normal", "eevee", 133, "last-resort", null, 2],
      [160, "normal", "snorlax", 143, "giga-impact", 210, null]
    ];
    EX.forEach(function (row) {
      var aprenden = [{ key: row[2], dex: row[3], nivel: null }];
      var MC = window.__PR_MEGA_COMBATE;
      if (MC && MC.formasParaAtlas) {
        MC.formasParaAtlas(row[3]).forEach(function (f) {
          if (aprenden.some(function (a) { return a.key === f.key; })) return;
          aprenden.push({ key: f.key, dex: f.dex, nivel: null });
        });
      }
      out.push({
        id: "z-ex-" + row[0],
        tipo: row[1],
        nombre: t.nombres.exclusivos[row[0]],
        que: t.exclusivo.que,
        cuando: t.exclusivo.cuando,
        estado: F[row[4]] && F[row[4]].sinAprendiz ? [] : [{
          id: row[4],
          ataque: window.PR_IDIOMA.nombre(row[4]),
          efecto: row[5] ? t.efectos.poder(row[5]) : t.efectos.todas(row[6])
        }],
        aprenden: aprenden,
        cristal: window.PR_IDIOMA.seccion("items")[row[0]]
      });
    });
    return out;
  }

  window.__PR_Z = {
    match: match,
    crystalType: crystalType,
    // Whether the crystal it still has makes this attack stronger (Explosion has less power with it)
    improves: function (actor, move) {
      var c = match(actor, move);
      return !!c && factorDe(move, c) >= 1;
    },
    preparar: preparar,
    cancelar: cancelar,
    alLanzar: alLanzar,
    factorDano: factorDano,
    fixedPower: fixedPower,
    // The Z move this one goes out as while it has its crystal (attack bar); "" if none
    nameFor: function (actor, move) { var c = match(actor, move); return c ? nombreZ(c) : ""; },
    // Whether the crystal it still has turns this attack into a direct hit: then the CPU does not use Bide to protect itself
    strikes: function (actor, move) { return !!FIXED_POWER[move.id] && !!match(actor, move); },
    potenciaZ: potenciaZ,
    fichas: fichas,
    nombreZ: nombreZ
  };
})();
