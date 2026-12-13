// Dynamax Band (item 134). On entering with it: ×3 size (animated growth) and HP ×2,
// ×0.25 movement, no dodge/jump/switch, 45 s, once per battle (like the mega).
// Damage attacks → the type's Max effect; status attacks → their effect + Protect-like
// barrier while casting. Counter over the HP (Perish Song style).
// At the end: glow + animated shrink back to normal size.
(function () {
  "use strict";

  var ID = 134;
  var DURA = 45;
  var TAM = 3;
  var VEL = 0.25;
  var PS = 2;
  var CRECE_S = 0.55;
  // Trembling when walking (only if it touches the ground: not Flying / Levitating / in the air).
  var PASO_SHAKE = 5.5;
  var PASO_SHAKE_S = 0.1;

  // Max effect by attack type (stages +1/−1 or weather 60 s)
  var MAX_EFECTO = {
    normal: { rival: "velocidad", delta: -1 },
    fighting: { propio: "ataque", delta: 1 },
    flying: { propio: "velocidad", delta: 1 },
    poison: { propio: "ataqueEspecial", delta: 1 },
    ground: { propio: "defensaEspecial", delta: 1 },
    rock: { clima: "arena" },
    bug: { rival: "ataqueEspecial", delta: -1 },
    ghost: { rival: "defensa", delta: -1 },
    steel: { propio: "defensa", delta: 1 },
    fire: { clima: "sol" },
    water: { clima: "lluvia" },
    grass: { clima: "templado" },
    electric: { clima: "electrico" },
    psychic: { clima: "psiquico" },
    ice: { clima: "nieve" },
    dragon: { rival: "ataque", delta: -1 },
    dark: { rival: "defensaEspecial", delta: -1 },
    fairy: { clima: "niebla" }
  };

  // Atlas cards (index.js, prAtlasItems): the official name of each Max move (es / en) and what it does here.
  // Keep it in step with MAX_EFECTO above. Each card is [name, effect, when]; the line "applies when you cast…" is added by fichas().
  var TIPOS_TXT = {
    normal: ["Normal", "Normal"], fire: ["Fuego", "Fire"], water: ["Agua", "Water"], grass: ["Planta", "Grass"],
    electric: ["Eléctrico", "Electric"], ice: ["Hielo", "Ice"], fighting: ["Lucha", "Fighting"],
    poison: ["Veneno", "Poison"], ground: ["Tierra", "Ground"], flying: ["Volador", "Flying"],
    psychic: ["Psíquico", "Psychic"], bug: ["Bicho", "Bug"], rock: ["Roca", "Rock"], ghost: ["Fantasma", "Ghost"],
    dragon: ["Dragón", "Dragon"], dark: ["Siniestro", "Dark"], steel: ["Acero", "Steel"], fairy: ["Hada", "Fairy"]
  };
  var FICHAS = {
    normal: [["Maxiataque", "Max Strike"],
      ["Disminuyes 1 nivel (-33%) la Velocidad de todos los rivales durante 4 s.", "Lowers the Speed of all the foes by 1 stage (-33%) for 4 s."],
      ["Utilízalo para frenar a los rivales rápidos.", "Use it to slow down fast foes."]],
    fire: [["Maxignición", "Max Flare"],
      ["Sol durante 60 s.", "Harsh sunlight for 60 s."],
      ["Utilízalo si tu equipo usa movimientos de Fuego.", "Use it if your team uses Fire moves."]],
    water: [["Maxichorro", "Max Geyser"],
      ["Lluvia durante 60 s.", "Rain for 60 s."],
      ["Utilízalo si tu equipo usa movimientos de Agua.", "Use it if your team uses Water moves."]],
    grass: [["Maxiflora", "Max Overgrowth"],
      ["Hierba durante 60 s.", "Grass for 60 s."],
      ["Utilízalo si tu equipo usa movimientos de Planta.", "Use it if your team uses Grass moves."]],
    electric: [["Maxitormenta", "Max Lightning"],
      ["Electricidad durante 60 s.", "Electricity for 60 s."],
      ["Utilízalo si tu equipo usa movimientos Eléctricos.", "Use it if your team uses Electric moves."]],
    ice: [["Maxihelada", "Max Hailstorm"],
      ["Nieve durante 60 s.", "Snow for 60 s."],
      ["Utilízalo si tu equipo es de tipo Hielo.", "Use it if your team is Ice."]],
    fighting: [["Maxipuño", "Max Knuckle"],
      ["Aumenta tu Ataque y el de tu aliado en 1 nivel (+50%) durante 4 s.", "Raises your Attack and your ally's by 1 stage (+50%) for 4 s."],
      ["Utilízalo para que tus golpes y los de tu aliado hagan más daño.", "Use it so your hits and your ally's deal more damage."]],
    poison: [["Maxiácido", "Max Ooze"],
      ["Aumenta tu Ataque Especial y el de tu aliado en 1 nivel (+50%) durante 4 s.", "Raises your Special Attack and your ally's by 1 stage (+50%) for 4 s."],
      ["Utilízalo si tus movimientos son especiales.", "Use it if your moves are special."]],
    ground: [["Maxitemblor", "Max Quake"],
      ["Aumenta tu Defensa Especial y la de tu aliado en 1 nivel (+50%) durante 4 s.", "Raises your Special Defense and your ally's by 1 stage (+50%) for 4 s."],
      ["Utilízalo para aguantar mejor los movimientos especiales.", "Use it to withstand special moves better."]],
    flying: [["Maxiciclón", "Max Airstream"],
      ["Aumenta tu Velocidad y la de tu aliado en 1 nivel (+50%) durante 4 s.", "Raises your Speed and your ally's by 1 stage (+50%) for 4 s."],
      ["Utilízalo para perseguir o huir.", "Use it to chase or flee."]],
    psychic: [["Maxionda", "Max Mindstorm"],
      ["Campo psíquico durante 60 s.", "Psychic field for 60 s."],
      ["Utilízalo si tu equipo usa movimientos Psíquicos.", "Use it if your team uses Psychic moves."]],
    bug: [["Maxinsecto", "Max Flutterby"],
      ["Disminuyes 1 nivel (-33%) el Ataque Especial de todos los rivales durante 4 s.", "Lowers the Special Attack of all the foes by 1 stage (-33%) for 4 s."],
      ["Utilízalo contra rivales que atacan con movimientos especiales.", "Use it against foes that attack with special moves."]],
    rock: [["Maxilito", "Max Rockfall"],
      ["Tormenta de arena durante 60 s.", "Sandstorm for 60 s."],
      ["Utilízalo si tu equipo es Roca, Tierra o Acero y el rival no.", "Use it if your team is Rock, Ground or Steel and the foe is not."]],
    ghost: [["Maxiespectro", "Max Phantasm"],
      ["Disminuyes 1 nivel (-33%) la Defensa de todos los rivales durante 4 s.", "Lowers the Defense of all the foes by 1 stage (-33%) for 4 s."],
      ["Utilízalo para que tus movimientos físicos hagan más daño.", "Use it so your physical moves deal more damage."]],
    dragon: [["Maxidraco", "Max Wyrmwind"],
      ["Disminuyes 1 nivel (-33%) el Ataque de todos los rivales durante 4 s.", "Lowers the Attack of all the foes by 1 stage (-33%) for 4 s."],
      ["Utilízalo contra rivales que atacan con movimientos físicos.", "Use it against foes that attack with physical moves."]],
    dark: [["Maxisombra", "Max Darkness"],
      ["Disminuyes 1 nivel (-33%) la Defensa Especial de todos los rivales durante 4 s.", "Lowers the Special Defense of all the foes by 1 stage (-33%) for 4 s."],
      ["Utilízalo para que tus movimientos especiales hagan más daño.", "Use it so your special moves deal more damage."]],
    steel: [["Maximetal", "Max Steelspike"],
      ["Aumenta tu Defensa y la de tu aliado en 1 nivel (+50%) durante 4 s.", "Raises your Defense and your ally's by 1 stage (+50%) for 4 s."],
      ["Utilízalo para aguantar mejor los movimientos físicos.", "Use it to withstand physical moves better."]],
    fairy: [["Maxiestela", "Max Starfall"],
      ["Niebla durante 60 s.", "Mist for 60 s."],
      ["Utilízalo para impedir los estados negativos y los cambios de estadísticas.", "Use it to stop negative statuses and stat changes."]]
  };
  var FICHA_BARRERA = [["Maxibarrera", "Max Guard"],
    ["Una barrera te protege de los golpes mientras lanzas el movimiento. Se aplica al lanzar un movimiento de estado durante el Dinamax.",
      "A barrier protects you from hits while you cast the move. It applies when you cast a status move while Dynamaxed."],
    ["Utilízalo para lanzar movimientos de estado sin recibir daño.", "Use it to cast status moves without taking damage."]];

  function enIngles() { return document.documentElement.lang === "en"; }

  function llevaBanda(actor) {
    var eq = actor && actor.objetos && actor.objetos.equipable;
    if (!eq) return false;
    if (eq.id === ID) return true;
    return !!(eq.efecto && eq.efecto.k === "dinamax");
  }

  function activo(actor) {
    return !!(actor && actor.__dinamax);
  }

  // Gigamax forms that slide or float over the ground (Gengar, Lapras, Snorlax): no trembling when they walk
  var SIN_TEMBLOR = { 9094: 1, 9131: 1, 9143: 1 };
  // They move underground
  var BAJO_TIERRA = { diglett: 1, dugtrio: 1, "diglett-alola": 1, "dugtrio-alola": 1, wiglett: 1, wugtrio: 1 };
  // They crawl (no legs): no trembling either. Untransformed Ditto too
  var RASTRERO = {
    grimer: 1, muk: 1, "grimer-alola": 1, "muk-alola": 1,
    electrode: 1, "electrode-hisui": 1, ditto: 1
  };

  // Does not tremble if it flies, floats or is in the air / underground
  function pisaSuelo(actor) {
    if (!actor) return false;
    if (actor.data && SIN_TEMBLOR[actor.data.dex]) return false;
    var especie = String(actor.__transformado || actor.key || "").replace(/-(gmax|mega(-[xy])?)$/, "");
    if (BAJO_TIERRA[especie] || RASTRERO[especie]) return false;
    if (window.__PR_CLIMA && window.__PR_CLIMA.pisa) return window.__PR_CLIMA.pisa(actor);
    if (window.__PR_NO_PISA && window.__PR_NO_PISA(especie)) return false;
    if (actor.estado === "aire" || actor.estado === "subsuelo") return false;
    if ((actor.tipos || []).indexOf("flying") >= 0) return false;
    if (actor.pasiva === "levitate") return false;
    return true;
  }

  function temblorAlAndar(ctx, actor, d) {
    if (!ctx || !ctx.fx || !d || d.achicando) return;
    if (!(d.crece >= d.creceFor)) return;
    if (!pisaSuelo(actor)) {
      d.pasoAnim = null;
      d.pasoTiempo = null;
      return;
    }
    var anim = actor.anim;
    if (!actor.isWalking) {
      if (d.pasoAnim && anim && anim.nombre === actor.idleName) {
        ctx.fx.shake(PASO_SHAKE, PASO_SHAKE_S);
      }
      d.pasoAnim = null;
      d.pasoTiempo = null;
      return;
    }
    var datos = anim && actor.data && actor.data.animaciones && actor.data.animaciones[anim.nombre];
    if (!datos || !datos.duraciones || datos.frames < 2 ||
        !Number.isInteger(anim.frame) || anim.frame < 0 || anim.frame >= datos.frames ||
        !Number.isFinite(anim.tick)) {
      d.pasoAnim = null;
      d.pasoTiempo = null;
      return;
    }
    var total = 0, actual = anim.tick;
    for (var i = 0; i < datos.frames; i++) {
      var duracion = datos.duraciones[i] > 0 ? datos.duraciones[i] : 1;
      if (i < anim.frame) actual += duracion;
      total += duracion;
    }
    if (d.pasoAnim === anim.nombre && d.pasoTiempo != null) {
      if (actual < d.pasoTiempo || (d.pasoTiempo < total / 2 && actual >= total / 2)) {
        ctx.fx.shake(PASO_SHAKE, PASO_SHAKE_S);
      }
    }
    d.pasoAnim = anim.nombre;
    d.pasoTiempo = actual;
  }

  function esDano(move) {
    if (!move) return false;
    if (move.poder > 0 || (move.danoFijo != null && move.danoFijo !== 0)) return true;
    var f = window.__PR_FICHAS && move.id && window.__PR_FICHAS[move.id];
    return !!(f && (f.poder > 0 || f.danoFijo));
  }

  function tipoDe(move) {
    if (move && move.tipo) return move.tipo;
    var f = window.__PR_FICHAS && move && move.id && window.__PR_FICHAS[move.id];
    return (f && f.tipo) || "";
  }

  // seg: standard stage duration from regions.js (window.__PR_DURACIONES), stage rebalance 12/12/2026
  function etapa(ctx, actor, stat, delta, seg) {
    if (window.__PR_ETAPA) return window.__PR_ETAPA(ctx, actor, stat, delta, seg) || 0;
    return actor && actor.changeStat ? actor.changeStat(stat, delta, seg) : 0;
  }

  function vivo(a) {
    return !!(a && a.isAlive && !a.fainted && !a.isRetired);
  }

  function enCampo(ctx) {
    var P = window.__PR_PASIVAS_COMBATE;
    if (P && P.campoDe) return (P.campoDe(ctx) || []).filter(vivo);
    var sim = ctx && ctx.__sim;
    return sim && sim.arena ? sim.arena.filter(vivo) : [];
  }

  function mismoLado(sim, a, b) {
    if (!sim || !sim.ladoDeActor) return false;
    return sim.ladoDeActor.get(a) === sim.ladoDeActor.get(b);
  }

  // Living ally(ies) on the field (doubles: the partner)
  function aliadosEnCampo(ctx, actor) {
    var sim = ctx && ctx.__sim;
    return enCampo(ctx).filter(function (a) {
      return a !== actor && (!sim || !sim.ladoDeActor || mismoLado(sim, actor, a));
    });
  }

  // All living rivals on the field (1 or 2), not just the one in the lane
  function rivalesEnCampo(ctx, actor) {
    var sim = ctx && ctx.__sim;
    return enCampo(ctx).filter(function (a) {
      if (a === actor) return false;
      if (sim && sim.ladoDeActor) return !mismoLado(sim, actor, a);
      return true;
    });
  }

  function aplicarMax(ctx, actor, move) {
    if (!activo(actor) || !esDano(move)) return;
    var tipo = tipoDe(move);
    var ef = MAX_EFECTO[tipo];
    if (!ef) return;
    // Only once per cast
    if (actor.__dinamaxMaxId === move.id && actor.__dinamaxMaxT === actor.clock) return;
    actor.__dinamaxMaxId = move.id;
    actor.__dinamaxMaxT = actor.clock;
    if (ef.clima && window.__PR_CLIMA && window.__PR_CLIMA.poner) {
      window.__PR_CLIMA.poner(ctx, ef.clima, actor);
      // Same banner as the weather attack (sun, grass, psychic, etc.)
      if (window.__PR_CLIMA.avisarClima) window.__PR_CLIMA.avisarClima(ctx, actor, ef.clima);
      return;
    }
    // Buff: the Dynamax + ally on the field. Debuff: all rivals on the field.
    // Every Max stage change lasts the standard low duration (stage rebalance 12/12/2026; they were 10 s / 8 s)
    var seg = window.__PR_DURACIONES ? window.__PR_DURACIONES.baja : undefined;
    if (ef.propio) {
      etapa(ctx, actor, ef.propio, ef.delta, seg);
      aliadosEnCampo(ctx, actor).forEach(function (a) {
        etapa(ctx, a, ef.propio, ef.delta, seg);
      });
    }
    if (ef.rival) {
      rivalesEnCampo(ctx, actor).forEach(function (r) {
        etapa(ctx, r, ef.rival, ef.delta, seg);
      });
    }
  }

  function easeInOut(k) {
    return k * k * (3 - 2 * k);
  }

  function entrar(actor, ctx) {
    var C;
    if (!actor || !llevaBanda(actor) || actor.__dinamaxUsada || actor.__dinamax) return false;
    // Magic Room: no dynamax on entry; do not mark as used (it can on a later entry).
    C = window.__PR_CLIMA;
    if (C && C.ignoraObjetos && C.ignoraObjetos()) return false;
    actor.__dinamaxUsada = true;
    // Gigamax (megas.js): if it has its form prepared it changes into it before the size is recorded
    var MG = window.__PR_MEGA_COMBATE;
    var formaBase = actor.__gmax && MG && MG.gigamaxEntrar ? MG.gigamaxEntrar(actor) : null;
    var ratio = actor.maxHp > 0 ? actor.hp / actor.maxHp : 1;
    var sizeAntes = actor.sizeFactor || 1;
    var maxHpAntes = actor.maxHp;
    var maxHpDina = Math.max(1, Math.round(maxHpAntes * PS));
    actor.__dinamax = {
      sizeAntes: sizeAntes,
      // Size of the normal form (the one it goes back to); it differs from sizeAntes with a Gigamax form
      sizeBase: formaBase ? formaBase.sizeFactor : sizeAntes,
      sizeMeta: sizeAntes * TAM,
      maxHpAntes: maxHpAntes,
      maxHpDina: maxHpDina,
      queda: DURA,
      crece: 0,
      creceFor: CRECE_S,
      achicando: false,
      achica: 0,
      achicaFor: CRECE_S,
      ctx: ctx || null
    };
    // Starts at normal size; the tick takes it to ×3
    actor.sizeFactor = sizeAntes;
    actor.maxHp = maxHpDina;
    actor.hp = Math.max(1, Math.min(actor.maxHp, Math.ceil(ratio * actor.maxHp)));
    if (actor.drawBars) { actor.barsKey = ""; actor.drawBars(); }
    // The notice uses the normal form's name (with the Gigamax the actor's name is already the form's)
    var datosAviso = formaBase && formaBase.data ? formaBase.data : actor.data;
    actor.__dinamaxAviso = formaBase ? {
      es: "¡" + ((datosAviso && (datosAviso.nombreEs || datosAviso.nombre)) || "Pokémon") + " gigamaxizó!",
      en: ((datosAviso && (datosAviso.nombre || datosAviso.nombreEs)) || "Pokémon") + " Gigantamaxed!"
    } : {
      es: "¡" + ((actor.data && (actor.data.nombreEs || actor.data.nombre)) || "Pokémon") + " dinamaxizó!",
      en: ((actor.data && (actor.data.nombre || actor.data.nombreEs)) || "Pokémon") + " Dynamaxed!"
    };
    return true;
  }

  // Closes stats/HP instantly (on leaving the field or when the shrink animation ends)
  function finalizar(actor) {
    if (!actor || !actor.__dinamax) return;
    var d = actor.__dinamax;
    actor.__dinamax = null;
    actor.__dinamaxAviso = null;
    actor.__dinamaxSalida = null;
    if (actor.__dinamaxBarrera) {
      try {
        import("/js/game/dynamax-barrier.js").then(function (m) { m.quitar && m.quitar(actor); })
          .catch(function () { actor.__dinamaxBarrera = null; });
      } catch (e) { actor.__dinamaxBarrera = null; }
    }
    // Always relative to the stored Dynamax ceiling (not the live maxHp, in case something overwrote it)
    var techo = d.maxHpDina > 0 ? d.maxHpDina : (actor.maxHp > 0 ? actor.maxHp : 1);
    var ratio = Math.max(0, Math.min(1, actor.hp / techo));
    // Gigamax: back to the normal form first, then to its size
    if (actor.__antesDeGigamax && window.__PR_MEGA_COMBATE && window.__PR_MEGA_COMBATE.gigamaxSalir) window.__PR_MEGA_COMBATE.gigamaxSalir(actor);
    if (d.sizeAntes != null) actor.sizeFactor = d.sizeBase != null ? d.sizeBase : d.sizeAntes;
    actor.maxHp = d.maxHpAntes;
    actor.hp = Math.max(0, Math.min(actor.maxHp, Math.ceil(ratio * actor.maxHp)));
    if (actor.hp <= 0 && actor.faint) actor.faint();
    else if (actor.drawBars) { actor.barsKey = ""; actor.drawBars(); }
  }

  // When time runs out: glow + shrink. If it is no longer on the field → direct close.
  function empezarSalida(actor, ctx) {
    if (!actor || !actor.__dinamax || actor.__dinamax.achicando) return;
    var d = actor.__dinamax;
    d.queda = 0;
    d.achicando = true;
    d.achica = 0;
    // Make sure we start from Max size
    actor.sizeFactor = d.sizeMeta;
    actor.__dinamaxSalida = {
      es: "¡" + ((actor.data && (actor.data.nombreEs || actor.data.nombre)) || "Pokémon") + " volvió a la normalidad!",
      en: ((actor.data && (actor.data.nombre || actor.data.nombreEs)) || "Pokémon") + " returned to normal!"
    };
    if (ctx) d.ctx = ctx;
  }

  function avisoFx(ctx, actor, texto, salida) {
    import("/js/game/dynamax-fx.js").then(function (m) {
      if (salida) {
        if (m.avisarSalida) m.avisarSalida(ctx, actor, texto);
        else if (m.avisar) m.avisar(ctx, actor, texto);
      } else {
        if (m.avisar) m.avisar(ctx, actor, texto);
        if (m.empezarCuenta) m.empezarCuenta(ctx, actor);
      }
    }).catch(function (e) { console.warn("[dinamax] fx", e); });
  }

  window.__PR_DINAMAX = {
    id: ID,
    lleva: llevaBanda,
    activo: activo,
    // For the Gigamax effects (gigamax.js): the rivals and the ally on the field
    rivales: rivalesEnCampo,
    aliados: aliadosEnCampo,

    // For the Atlas: one card per Max move (the 18 damage types + the barrier of the status moves), in the language of the page
    fichas: function () {
      var i = enIngles() ? 1 : 0;
      var lista = Object.keys(FICHAS).map(function (tipo) {
        var f = FICHAS[tipo];
        var t = TIPOS_TXT[tipo][i];
        var aplica = i
          ? " It applies when you cast " + (/^[AEIOU]/.test(t) ? "an " : "a ") + t + "-type move while Dynamaxed."
          : " Se aplica al lanzar un movimiento de tipo " + t + " durante el Dinamax.";
        return { id: "max-" + tipo, tipo: tipo, nombre: f[0][i], que: f[1][i] + aplica, cuando: f[2][i] };
      });
      lista.push({ id: "max-guard", tipo: "normal", nombre: FICHA_BARRERA[0][i], que: FICHA_BARRERA[1][i], cuando: FICHA_BARRERA[2][i] });
      return lista;
    },

    alEntrar: function (actor, ctx) {
      entrar(actor, ctx);
    },

    alSalir: function (actor) {
      // On returning to the ball or fainting: it is cut off right away (no shrink animation)
      finalizar(actor);
    },

    // KO while Dynamaxed: the body shrinks with the same animation as when the time runs out
    // (no message) while the faint animation plays; stats go back to normal when it ends.
    alDebilitarse: function (actor) {
      var d = actor && actor.__dinamax;
      if (!d) return;
      // No tick running on it yet (it never had a ctx) or it already left: direct close
      if (!d.ctx || actor.retired || actor.isRetired) { finalizar(actor); return; }
      if (!d.achicando) {
        d.queda = 0;
        d.achicando = true;
        d.achica = 0;
        d.porKO = true;
        actor.sizeFactor = d.sizeMeta;
      }
    },

    tick: function (ctx, actores, dt) {
      (actores || []).forEach(function (a) {
        if (!a || !a.isAlive || a.isRetired) return;
        if (a.__dinamaxAviso) {
          var aviso = a.__dinamaxAviso;
          a.__dinamaxAviso = null;
          var texto = document.documentElement.lang === "en" ? aviso.en : aviso.es;
          if (ctx && ctx.fx) avisoFx(ctx, a, texto, false);
        }
        if (a.__dinamaxSalida) {
          var sal = a.__dinamaxSalida;
          a.__dinamaxSalida = null;
          var textoS = document.documentElement.lang === "en" ? sal.en : sal.es;
          if (ctx && ctx.fx) avisoFx(ctx, a, textoS, true);
        }
      });
      (actores || []).forEach(function (a) {
        if (!a || !a.__dinamax) return;
        // KO / out: cut right away (clock + size), no shrink animation
        if (!a.isAlive || a.fainted || a.isRetired) {
          // KO: finish the shrink that alDebilitarse started (if it was cut by anything else, direct close)
          if (!(a.__dinamax.porKO && a.__dinamax.achicando) || a.retired || a.isRetired) { finalizar(a); return; }
        }
        if (!(dt > 0)) return;
        if (ctx) a.__dinamax.ctx = ctx;
        var d = a.__dinamax;
        // Shrink at the end
        if (d.achicando) {
          d.achica += dt;
          var ka = Math.min(1, d.achica / d.achicaFor);
          a.sizeFactor = d.sizeMeta + (d.sizeAntes - d.sizeMeta) * easeInOut(ka);
          if (ka >= 1) finalizar(a);
          return;
        }
        // Fast growth up to ×3
        if (d.crece < d.creceFor) {
          d.crece += dt;
          var k = Math.min(1, d.crece / d.creceFor);
          a.sizeFactor = d.sizeAntes + (d.sizeMeta - d.sizeAntes) * easeInOut(k);
        } else if (a.sizeFactor !== d.sizeMeta) {
          a.sizeFactor = d.sizeMeta;
        }
        // Protect-like barrier (shell + real block) while you cast a status move
        if (a.isLocked && a.lockIsAttack && a.__dinamaxMove && !esDano(a.__dinamaxMove)) {
          if (!a.__dinamaxBarrera && !a.__dinamaxBarreraPendiente) {
            a.__dinamaxBarreraPendiente = true;
            import("/js/game/dynamax-barrier.js").then(function (m) {
              a.__dinamaxBarreraPendiente = false;
              if (m.poner && a.isLocked && a.__dinamaxMove && !esDano(a.__dinamaxMove)) m.poner(ctx, a);
            }).catch(function (e) {
              a.__dinamaxBarreraPendiente = false;
              console.warn("[dinamax] barrera", e);
            });
          }
        } else if (a.__dinamaxBarrera && (!a.isLocked || !a.__dinamaxMove || esDano(a.__dinamaxMove))) {
          import("/js/game/dynamax-barrier.js").then(function (m) { m.quitar && m.quitar(a); })
            .catch(function () {});
        }
        if (!a.isLocked) a.__dinamaxMove = null;
        temblorAlAndar(ctx, a, d);
        a.__dinamax.queda -= dt;
        if (a.__dinamax.queda <= 0) empezarSalida(a, ctx);
      });
    },

    // On spending a move (spend in curvas): records the move and fires Max if it is damage
    alLanzar: function (actor, move, ctx) {
      if (!activo(actor) || !move) return;
      if (actor.__dinamax && actor.__dinamax.achicando) return;
      actor.__dinamaxMove = move;
      if (esDano(move)) aplicarMax(ctx || (actor.__dinamax && actor.__dinamax.ctx), actor, move);
    },

    factorVelocidad: function (actor) {
      return activo(actor) ? VEL : 1;
    },

    bloqueaEsquiva: function (actor) {
      return activo(actor);
    },

    bloqueaCambio: function (actor) {
      return activo(actor);
    }
  };
})();
