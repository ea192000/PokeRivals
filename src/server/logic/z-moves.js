// Z crystals (items 137–160). Same attack; on a matching cast: glow + banner, damage × (Z power /
// base) or status bonus, then the crystal exhausts for the rest of the fight (berry slot).
(function () {
  "use strict";

  var TIPOS_TXT = {
    normal: ["Normal", "Normal"], fire: ["Fuego", "Fire"], water: ["Agua", "Water"], grass: ["Planta", "Grass"],
    electric: ["Eléctrico", "Electric"], ice: ["Hielo", "Ice"], fighting: ["Lucha", "Fighting"],
    poison: ["Veneno", "Poison"], ground: ["Tierra", "Ground"], flying: ["Volador", "Flying"],
    psychic: ["Psíquico", "Psychic"], bug: ["Bicho", "Bug"], rock: ["Roca", "Rock"], ghost: ["Fantasma", "Ghost"],
    dragon: ["Dragón", "Dragon"], dark: ["Siniestro", "Dark"], steel: ["Acero", "Steel"], fairy: ["Hada", "Fairy"]
  };

  // Official Z-power table (wiki). Exceptions that exist on the roster.
  var EXCEPCION_POTENCIA = {
    hex: 160,
    "mega-drain": 120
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

  function enIngles() {
    return document.documentElement.lang === "en";
  }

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

  function cristalDe(actor) {
    var obj = actor && actor.objetos;
    if (!obj || obj.bayaGastada) return null;
    if (window.__PR_CLIMA && window.__PR_CLIMA.ignoraObjetos && window.__PR_CLIMA.ignoraObjetos()) return null;
    if (window.__PR_PASIVAS_COMBATE && window.__PR_PASIVAS_COMBATE.bloqueaBaya && window.__PR_PASIVAS_COMBATE.bloqueaBaya(actor.__zCast && actor.__zCast.ctx, actor)) return null;
    var b = obj.baya;
    if (!b || !b.efecto) return null;
    var k = b.efecto.k;
    if (k !== "zTipo" && k !== "zExclusivo") return null;
    return b;
  }

  function efectoCoincide(actor, move, ef) {
    if (!ef || !move) return false;
    if (ef.k === "zExclusivo") {
      return move.id === ef.move && especieCanon(keyBase(actor)) === ef.especie;
    }
    return ef.k === "zTipo" && move.tipo === ef.tipo;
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
    if (!obj || obj.bayaGastada || !obj.baya) return false;
    var b = obj.baya;
    if (b !== z.cristal && b.id !== z.cristal.id) return false;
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

  function nombreZ(cristal, en) {
    var ef = cristal && cristal.efecto;
    if (!ef) return en ? "Z-Move" : "Movimiento Z";
    return en ? (ef.zEn || ef.zEs || "Z-Move") : (ef.zEs || ef.zEn || "Movimiento Z");
  }

  function factorDe(move, cristal) {
    if (!cristal || !move) return 1;
    var ef = cristal.efecto;
    // Eeveestal: normal damage + stage boosts
    if (ef && ef.k === "zExclusivo" && ef.boost) return 1;
    if (!esDano(move) || !(move.poder > 0)) return 1;
    return potenciaZ(move, cristal) / Math.max(1, move.poder | 0);
  }

  // Z stage bonuses last the standard high duration of regions.js (stage rebalance 12/12/2026; same 10 s as before)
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

  function gastar(ctx, actor) {
    var obj = actor && actor.objetos;
    if (!obj || obj.bayaGastada) return;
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
      // Also mark the ally on the field (Destiny Bond already marked the user in cast)
      aliadosEnCampo(ctx, actor).forEach(function (a) {
        a.destinoLeft = Math.max(a.destinoLeft || 0, 10);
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
    var en = enIngles();
    var nom = nombreZ(cristal, en);
    var texto = en ? ("Z-Move: " + nom) : ("Movimiento Z: " + nom);
    var tipo = (cristal.efecto && cristal.efecto.tipo) || "normal";
    if (cristal.efecto && cristal.efecto.k === "zExclusivo") {
      if (cristal.efecto.move === "psychic") tipo = "psychic";
      else if (cristal.efecto.move === "last-resort" || cristal.efecto.move === "giga-impact") tipo = "normal";
      else tipo = "electric";
    }
    if (!ctx.eventos) return;
    ctx.eventos.emitir({ tipo: "z-move", a: actor, texto: texto, tipoAura: tipo });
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
    gastar(mundo, actor);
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

  // Atlas cards (index.js). Type crystals: informative, no learners. Exclusives: list the species.
  function fichas() {
    var i = enIngles() ? 1 : 0;
    var out = [];
    // Pull crystal definitions from the item catalog if present
    var items = (window.__PR_OBJETOS || window.__PR_ITEMS || null);
    var lista = [];
    if (!items && typeof document !== "undefined") {
      // catalog is a module; battle already loaded objeto data onto actors. Build from known ids.
      lista = null;
    }
    // Hardcoded parallel to catalog.js 137–160 (names + effect text)
    var TIPO = [
      [137, "Normastal Z", "Normalium Z", "normal", "Carrera arrolladora", "Breakneck Blitz"],
      [138, "Pirostal Z", "Firium Z", "fire", "Hecatombe pírica", "Inferno Overdrive"],
      [139, "Hidrostal Z", "Waterium Z", "water", "Hidrovórtice abisal", "Hydro Vortex"],
      [140, "Fitostal Z", "Grassium Z", "grass", "Megatón floral", "Bloom Doom"],
      [141, "Electrostal Z", "Electrium Z", "electric", "Gigavoltio destructor", "Gigavolt Havoc"],
      [142, "Criostal Z", "Icium Z", "ice", "Crioaliento despiadado", "Subzero Slammer"],
      [143, "Lizastal Z", "Fightinium Z", "fighting", "Ráfaga demoledora", "All-Out Pummeling"],
      [144, "Toxistal Z", "Poisonium Z", "poison", "Diluvio corrosivo", "Acid Downpour"],
      [145, "Geostal Z", "Groundium Z", "ground", "Barrena telúrica", "Tectonic Rage"],
      [146, "Aerostal Z", "Flyinium Z", "flying", "Picado supersónico", "Supersonic Skystrike"],
      [147, "Psicostal Z", "Psychium Z", "psychic", "Disruptor psíquico", "Shattered Psyche"],
      [148, "Insectostal Z", "Buginium Z", "bug", "Guadaña sedosa", "Savage Spin-Out"],
      [149, "Litostal Z", "Rockium Z", "rock", "Aplastamiento gigalítico", "Continental Crush"],
      [150, "Espectrostal Z", "Ghostium Z", "ghost", "Presa espectral", "Never-Ending Nightmare"],
      [151, "Dracostal Z", "Dragonium Z", "dragon", "Dracoaliento devastador", "Devastating Drake"],
      [152, "Nictostal Z", "Darkinium Z", "dark", "Agujero negro aniquilador", "Black Hole Eclipse"],
      [153, "Metalostal Z", "Steelium Z", "steel", "Hélice trepanadora", "Corkscrew Crash"],
      [154, "Feeristal Z", "Fairium Z", "fairy", "Arrumaco sideral", "Twinkle Tackle"]
    ];
    // Status table rows: [ataqueEs, ataqueEn, efectoEs, efectoEn]. One move per row for the Atlas table.
    var F = window.__PR_FICHAS || {};
    var reservado = {};
    Object.keys(F).forEach(function (id) { if (F[id] && F[id].sinAprendiz) reservado[F[id].nombreEs] = true; });
    function filasEstado(rows) {
      return (rows || []).filter(function (r) { return !reservado[r[0]]; }).map(function (r) {
        return { ataque: i ? r[1] : r[0], efecto: i ? r[3] : r[2] };
      });
    }
    var ESTADO_TIPO = {
      normal: [
        ["Afilar", "Sharpen", "+1 nivel (+50%) al Ataque durante 10 s", "+1 stage (+50%) to Attack for 10 s"],
        ["Avivar", "Work Up", "+1 nivel (+50%) al Ataque durante 10 s", "+1 stage (+50%) to Attack for 10 s"],
        ["Chirrido", "Screech", "+1 nivel (+50%) al Ataque durante 10 s", "+1 stage (+50%) to Attack for 10 s"],
        ["Látigo", "Tail Whip", "+1 nivel (+50%) al Ataque durante 10 s", "+1 stage (+50%) to Attack for 10 s"],
        ["Malicioso", "Leer", "+1 nivel (+50%) al Ataque durante 10 s", "+1 stage (+50%) to Attack for 10 s"],
        ["Salpicadura", "Splash", "+3 niveles (+150%) al Ataque durante 10 s", "+3 stages (+150%) to Attack for 10 s"],
        ["Divide Dolor", "Pain Split", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Fortaleza", "Harden", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Gruñido", "Growl", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Rugido", "Roar", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Desarrollo", "Growth", "+1 nivel (+50%) al Ataque Especial durante 10 s", "+1 stage (+50%) to Sp. Atk for 10 s"],
        ["Clonatipo", "Reflect Type", "+1 nivel (+50%) al Ataque Especial durante 10 s", "+1 stage (+50%) to Sp. Atk for 10 s"],
        ["Telépata", "Mind Reader", "+1 nivel (+50%) al Ataque Especial durante 10 s", "+1 stage (+50%) to Sp. Atk for 10 s"],
        ["Deseo", "Wish", "+1 nivel (+50%) a la Defensa Especial durante 10 s", "+1 stage (+50%) to Sp. Def for 10 s"],
        ["Deslumbrar", "Glare", "+1 nivel (+50%) a la Defensa Especial durante 10 s", "+1 stage (+50%) to Sp. Def for 10 s"],
        ["Mal de Ojo", "Mean Look", "+1 nivel (+50%) a la Defensa Especial durante 10 s", "+1 stage (+50%) to Sp. Def for 10 s"],
        ["Remolino", "Whirlwind", "+1 nivel (+50%) a la Defensa Especial durante 10 s", "+1 stage (+50%) to Sp. Def for 10 s"],
        ["Beso Amoroso", "Lovely Kiss", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Bostezo", "Yawn", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Canto", "Sing", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Cara Susto", "Scary Face", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Fijar Blanco", "Lock-On", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Supersónico", "Supersonic", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Destello", "Flash", "Recarga la esquiva", "Reset dodge"],
        ["Pantalla de Humo", "Smokescreen", "Recarga la esquiva", "Reset dodge"],
        ["Foco Energía", "Focus Energy", "Elimina la ceguera", "Removes blindness"],
        ["Rizo Defensa", "Defense Curl", "Elimina la ceguera", "Removes blindness"],
        ["Aguante", "Endure", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Amortiguador", "Soft-Boiled", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Anulación", "Disable", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Batido", "Milk Drink", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Canto Mortal", "Perish Song", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Danza Espada", "Swords Dance", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Doble Equipo", "Double Team", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Protección", "Protect", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Recuperación", "Recover", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Relajo", "Slack Off", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Rompecoraza", "Shell Smash", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Sol Matinal", "Morning Sun", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Sustituto", "Substitute", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Tambor", "Belly Drum", "Cura toda la vida", "Heal to full HP"],
        ["Transformación", "Transform", "Cura toda la vida", "Heal to full HP"],
        ["Autodestrucción", "Self-Destruct", "No te debilita", "You don't faint"],
        ["Explosión", "Explosion", "No te debilita", "You don't faint"]
      ],
      fire: [
        ["Día Soleado", "Sunny Day", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Fuego Fatuo", "Will-O-Wisp", "+1 nivel (+50%) al Ataque durante 10 s", "+1 stage (+50%) to Attack for 10 s"]
      ],
      water: [
        ["Danza Lluvia", "Rain Dance", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Refugio", "Withdraw", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"]
      ],
      grass: [
        ["Campo de Hierba", "Grassy Terrain", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Paralizador", "Stun Spore", "+1 nivel (+50%) a la Defensa Especial durante 10 s", "+1 stage (+50%) to Sp. Def for 10 s"],
        ["Somnífero", "Sleep Powder", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Drenadoras", "Leech Seed", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Esporagodón", "Cotton Spore", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Fotosíntesis", "Synthesis", "Restablece las estadísticas reducidas", "Resets lowered stats"]
      ],
      electric: [
        ["Campo Eléctrico", "Electric Terrain", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Carga", "Charge", "+1 nivel (+50%) a la Defensa Especial durante 10 s", "+1 stage (+50%) to Sp. Def for 10 s"],
        ["Onda Trueno", "Thunder Wave", "+1 nivel (+50%) a la Defensa Especial durante 10 s", "+1 stage (+50%) to Sp. Def for 10 s"]
      ],
      ice: [
        ["Paisaje Nevado", "Snowscape", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Niebla", "Haze", "Cura toda la vida", "Heal to full HP"]
      ],
      fighting: [
        ["Corpulencia", "Bulk Up", "+1 nivel (+50%) al Ataque durante 10 s", "+1 stage (+50%) to Attack for 10 s"],
        ["Sacrificio", "Final Gambit", "Poder 180 | No te debilita", "Power 180 | You don't faint"]
      ],
      poison: [
        ["Gas Venenoso", "Poison Gas", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Polvo Veneno", "Poison Powder", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Tóxico", "Toxic", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Púas Tóxicas", "Toxic Spikes", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Armadura Ácida", "Acid Armor", "Restablece las estadísticas reducidas", "Resets lowered stats"]
      ],
      ground: [
        ["Púas", "Spikes", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Ataque Arena", "Sand Attack", "Recarga la esquiva", "Reset dodge"]
      ],
      flying: [
        ["Despejar", "Defog", "Elimina la ceguera", "Removes blindness"],
        ["Respiro", "Roost", "Restablece las estadísticas reducidas", "Resets lowered stats"]
      ],
      psychic: [
        ["Meditación", "Meditate", "+1 nivel (+50%) al Ataque durante 10 s", "+1 stage (+50%) to Attack for 10 s"],
        ["Reflejo", "Reflect", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Campo Psíquico", "Psychic Terrain", "+1 nivel (+50%) al Ataque Especial durante 10 s", "+1 stage (+50%) to Sp. Atk for 10 s"],
        ["Gravedad", "Gravity", "+1 nivel (+50%) al Ataque Especial durante 10 s", "+1 stage (+50%) to Sp. Atk for 10 s"],
        ["Pantalla de Luz", "Light Screen", "+1 nivel (+50%) a la Defensa Especial durante 10 s", "+1 stage (+50%) to Sp. Def for 10 s"],
        ["Zona Extraña", "Wonder Room", "+1 nivel (+50%) a la Defensa Especial durante 10 s", "+1 stage (+50%) to Sp. Def for 10 s"],
        ["Zona Mágica", "Magic Room", "+1 nivel (+50%) a la Defensa Especial durante 10 s", "+1 stage (+50%) to Sp. Def for 10 s"],
        ["Hipnosis", "Hypnosis", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Kinético", "Kinesis", "Recarga la esquiva", "Reset dodge"],
        ["Espacio Raro", "Trick Room", "Elimina la ceguera", "Removes blindness"],
        ["Agilidad", "Agility", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Amnesia", "Amnesia", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Barrera", "Barrier", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Descanso", "Rest", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Paz Mental", "Calm Mind", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Teletransporte", "Teleport", "Cura toda la vida", "Heal to full HP"]
      ],
      bug: [
        ["Disparo Demora", "String Shot", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Telaraña", "Spider Web", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Danza Aleteo", "Quiver Dance", "Restablece las estadísticas reducidas", "Resets lowered stats"]
      ],
      rock: [
        ["Tormenta de Arena", "Sandstorm", "+1 nivel (+50%) a la Velocidad durante 10 s", "+1 stage (+50%) to Speed for 10 s"],
        ["Trampa Rocas", "Stealth Rock", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Pulimento", "Rock Polish", "Restablece las estadísticas reducidas", "Resets lowered stats"]
      ],
      ghost: [
        ["Rayo Confuso", "Confuse Ray", "+1 nivel (+50%) al Ataque Especial durante 10 s", "+1 stage (+50%) to Sp. Atk for 10 s"],
        ["Mismo Destino", "Destiny Bond", "Afecta al aliado", "Affects the ally"]
      ],
      dragon: [
        ["Danza Dragón", "Dragon Dance", "Restablece las estadísticas reducidas", "Resets lowered stats"]
      ],
      dark: [
        ["Mofa", "Taunt", "+1 nivel (+50%) al Ataque durante 10 s", "+1 stage (+50%) to Attack for 10 s"],
        ["Brecha Negra", "Dark Void", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Maquinación", "Nasty Plot", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Legado", "Memento", "Deja una zona de curación", "Leaves a healing zone"]
      ],
      steel: [
        ["Defensa Férrea", "Iron Defense", "Restablece las estadísticas reducidas", "Resets lowered stats"]
      ],
      fairy: [
        ["Beso Dulce", "Sweet Kiss", "+1 nivel (+50%) al Ataque Especial durante 10 s", "+1 stage (+50%) to Sp. Atk for 10 s"],
        ["Campo de Niebla", "Mist", "+1 nivel (+50%) a la Defensa Especial durante 10 s", "+1 stage (+50%) to Sp. Def for 10 s"],
        ["Encanto", "Charm", "+1 nivel (+50%) a la Defensa durante 10 s", "+1 stage (+50%) to Defense for 10 s"],
        ["Luz Lunar", "Moonlight", "Restablece las estadísticas reducidas", "Resets lowered stats"],
        ["Bruma Explosiva", "Misty Explosion", "No te debilita", "You don't faint"]
      ]
    };
    // Atlas POWER table: base power of the damaging move → its Z power (same as potenciaTabla)
    var TABLA_Z = [
      ["Hasta 55", "Up to 55", "100"], ["60–65", "60–65", "120"], ["70–75", "70–75", "140"],
      ["80–85", "80–85", "160"], ["90–95", "90–95", "175"], ["100", "100", "180"],
      ["105–110", "105–110", "185"], ["115–125", "115–125", "190"], ["130", "130", "195"],
      ["135 o más", "135 or more", "200"]
    ];
    TIPO.forEach(function (row) {
      var tipo = row[3];
      var t = TIPOS_TXT[tipo][i];
      var cristal = i ? row[2] : row[1];
      var zNom = i ? row[5] : row[4];
      var que = i
        ? ("Powers up a physical or special " + t + "-type move once per battle. The move stays the same, but its power changes according to the POWER table.")
        : ("Potencia un movimiento físico o especial de tipo " + t + " una vez por combate. El movimiento sigue siendo el mismo, pero su poder cambia según la tabla de PODER.");
      var efectos = filasEstado(ESTADO_TIPO[tipo]);
      if (efectos.length) que += i
        ? " Some moves also gain extra effects, described in the EFFECTS table."
        : " Algunos movimientos ganan efectos adicionales, que se describen en la tabla de EFECTOS.";
      var cuando = i
        ? ("Use it with the " + t + "-type Z-Crystal equipped, once per battle.")
        : ("Utilízalo con el cristal Z de tipo " + t + " equipado, una vez por combate.");
      out.push({
        id: "z-" + tipo,
        tipo: tipo,
        nombre: zNom,
        que: que,
        cuando: cuando,
        estado: efectos,
        tablaZ: TABLA_Z.map(function (f) { return { ataque: f[i], efecto: f[2] }; }),
        aprenden: [],
        cristal: cristal
      });
    });
    // Exclusives: title = Z-Move name; status table = the required move → effect
    var EX = [
      [155, "Pikavoltio letal", "Catastropika", "electric", "pikachu", 25, "Pikastal Z", "Pikanium Z",
        ["Placaje Eléctrico", "Volt Tackle", "Poder 210", "Power 210"]],
      [156, "Gigarrayo fulminante", "10,000,000 Volt Thunderbolt", "electric", "pikachu", 25, "Ash-Pikastal Z", "Pikashunium Z",
        ["Rayo", "Thunderbolt", "Poder 195", "Power 195"]],
      [157, "Surfeo galvánico", "Stoked Sparksurfer", "electric", "raichu-alola", 1026, "Alo-Raistal Z", "Aloraichium Z",
        ["Rayo", "Thunderbolt", "Poder 175", "Power 175"]],
      [158, "Supernova original", "Genesis Supernova", "psychic", "mew", 151, "Mewstal Z", "Mewnium Z",
        ["Psíquico", "Psychic", "Poder 185", "Power 185"]],
      [159, "Novena potencia", "Extreme Evoboost", "normal", "eevee", 133, "Eeveestal Z", "Eevium Z",
        ["Último Recurso", "Last Resort", "+2 niveles (+100%) a las 5 estadísticas durante 10 s", "+2 stages (+100%) to all 5 stats for 10 s"]],
      [160, "Arrojo intempestivo", "Pulverizing Pancake", "normal", "snorlax", 143, "Snorlastal Z", "Snorlium Z",
        ["Gigaimpacto", "Giga Impact", "Poder 210", "Power 210"]]
    ];
    EX.forEach(function (row) {
      var aprenden = [{ key: row[4], dex: row[5], nivel: null }];
      var MC = window.__PR_MEGA_COMBATE;
      if (MC && MC.formasParaAtlas) {
        MC.formasParaAtlas(row[5]).forEach(function (f) {
          if (aprenden.some(function (a) { return a.key === f.key; })) return;
          aprenden.push({ key: f.key, dex: f.dex, nivel: null });
        });
      }
      var cristal = i ? row[7] : row[6];
      out.push({
        id: "z-ex-" + row[0],
        tipo: row[3],
        nombre: i ? row[2] : row[1],
        que: i
          ? "Exclusive Z-Move. Once per battle."
          : "Movimiento Z exclusivo. Una vez por combate.",
        cuando: i
          ? "Use it with its exclusive Z-Crystal equipped. Only that species and move, once per battle."
          : "Utilízalo con su cristal Z exclusivo equipado. Solo esa especie y ese movimiento, una vez por combate.",
        estado: filasEstado([row[8]]),
        aprenden: aprenden,
        cristal: cristal
      });
    });
    return out;
  }

  window.__PR_Z = {
    match: match,
    preparar: preparar,
    cancelar: cancelar,
    alLanzar: alLanzar,
    factorDano: factorDano,
    potenciaZ: potenciaZ,
    fichas: fichas,
    nombreZ: nombreZ
  };
})();
