// Team preparation for a fight (ServidorLocal.abrirPelea in local-server.js): everything that changes the
// Pokémon that enter it, the same in every mode. Part of the game core: it counts for the network fingerprint.
(function () {
  "use strict";

  // The Unown a MissingNo. wears (cosmetic)
  var UNOWN = "abcdefghijklmnopqrstuvwxyz".split("").concat(["exclamacion", "pregunta"]);
  function azarUnown() { return UNOWN[(Math.random() * UNOWN.length) | 0]; }
  function conUnown(m) {
    if (m.key === "missingno" && UNOWN.indexOf(m.unown) === -1) m.unown = azarUnown();
  }

  // MissingNo. only (dex 1000): the slot in the original roster, before any doubles split, picks
  // Ghost / Flying / Rock. Other species ignore `puesto`.
  function marcarPuesto(lista) {
    (lista || []).forEach(function (m, i) {
      if (!m || typeof m !== "object") return;
      m.puesto = i;
      m.puestoFijo = true;
      // Decided here so both PCs of a network battle see the same one
      conUnown(m);
    });
  }
  function cerrarPuesto(lista) {
    (lista || []).forEach(function (m, i) {
      if (!m || typeof m !== "object") return;
      if (!m.puestoFijo) m.puesto = i;
      delete m.puestoFijo;
      conUnown(m);
    });
  }

  // The fight's own rules, cleared at the start of each one: training without damage (hits are seen and push, but
  // nobody loses HP, curves.js), Illuminate and Pay Day (battle-passives.js; the end of the fight reads them for the
  // rewards).
  function empezarPelea(sinDano) {
    window.__PR_ILUMINACION = false;
    window.__PR_SIN_DANO = !!sinDano;
    window.__PR_DIA_DE_PAGO = 0;
  }

  // o: { propio, rival, mapa, red, entrenamiento, opciones, desafio: { modo, torneo } | null, manifest, movId }
  // Returns { propio, aliados }; the rival's teams are changed in place.
  function prepararEquipos(o) {
    var propio = o.propio, rival = o.rival, red = o.red, opciones = o.opciones, desafio = o.desafio;
    marcarPuesto(propio);
    // Training with a double TEAM: you handle the first half and the rest enters with a
    // CPU ally (Misty) on your side. With a single Pokémon there is nobody to split.
    var aliados = [];
    if (o.entrenamiento && o.entrenamiento.equipo === "doble" && propio.length > 1) {
      var corteAliado = Math.ceil(propio.length / 2);
      aliados.push({ entrenador: "misty", equipo: propio.slice(corteAliado), ia: { habilidad: 5, personalidad: "balanceado" } });
      propio = propio.slice(0, corteAliado);
    }
    // Doubles tournament: your leftover starters go to the ally; if none are left, theirs
    var conLosTuyos = !!(opciones && opciones.aliadoPropio && opciones.soloPrimeros && propio.length > opciones.soloPrimeros);
    if (conLosTuyos) aliados.push({ entrenador: opciones.aliadoPropio.entrenador, equipo: propio.slice(opciones.soloPrimeros), ia: opciones.aliadoPropio.ia });
    if (opciones && opciones.soloPrimeros) propio = propio.slice(0, opciones.soloPrimeros);
    if (opciones && opciones.aliados && !conLosTuyos) aliados = aliados.concat(opciones.aliados);
    // Challenges (mode > 0, except Last Stand / mode 8): your Pokémon fight at the cap
    // of the rival (the highest of their team). Cap −5 (mode 2): 5 below. It is not saved:
    // the collection stays at its level. Last Stand uses each one's real level.
    if (desafio && desafio.modo > 0 && desafio.modo !== 8 && !desafio.torneo && rival && rival.equipo) {
      var topeRival = 0;
      rival.equipo.forEach(function (p) { if (p.nivel > topeRival) topeRival = p.nivel; });
      if (topeRival > 0) {
        var forzado = desafio.modo === 2 ? Math.max(1, topeRival - 5) : topeRival;
        propio.forEach(function (m) { m.nivel = forzado; });
      }
    }
    // No items (mode 3): held items, berries, consumables and Z crystals stay in the
    // collection but do not enter the fight — clean Pokémon only.
    if (desafio && desafio.modo === 3) {
      var sinObjetos = function (lista) {
        (lista || []).forEach(function (m) {
          if (!m) return;
          delete m.equipable;
          delete m.baya;
        });
      };
      sinObjetos(propio);
      aliados.forEach(function (x) { sinObjetos(x.equipo); });
    }
    // Gravity in the nest: the AI kills itself (Flying/Levitating fall into the void). We take it away
    // from rivals and CPU allies; the player can carry it if they want to test.
    // (in every arena with "abismo" in its fight data: void with holes, the nest and Derrumbe)
    // Not in a network battle: both sides are people and the room's rules are the same as offline.
    var mapa = o.mapa;
    var datosDelMapa = window.__PR_ARENAS && window.__PR_ARENAS.mapa(mapa);
    if (!red && datosDelMapa && datosDelMapa.abismo === true) {
      var idGravedad = o.movId && o.movId.gravity;
      // Only on drawn Pokémon (movsSorteados): sets written by hand and people's teams keep every attack
      var sinGravedad = function (lista) {
        (lista || []).forEach(function (m) {
          if (!m || !m.movsSorteados || !Array.isArray(m.movimientos)) return;
          m.movimientos = m.movimientos.filter(function (id) {
            return id !== "gravity" && id !== idGravedad;
          });
        });
      };
      sinGravedad(rival && rival.equipo);
      if (rival && rival.extra) rival.extra.forEach(function (x) { sinGravedad(x.equipo); });
      aliados.forEach(function (x) { sinGravedad(x.equipo); });
    }
    // EV and nature: every Pokémon of every side must bring them (yours from the collection, fixed rivals from
    // fixed-ev-data.js, route / defense / tournament ones rolled when their team is built, the other player's from
    // the room). One without them is a bug: it is logged. Offline it gets 127 maximizing EV and a random nature;
    // in a network battle 0 EV and a neutral nature, so both PCs build the same fight without rolling anything.
    var N = window.__PR_NATURALEZAS;
    var asegurarEvNat = function (lista, lado) {
      (lista || []).forEach(function (m) {
        if (!m || typeof m !== "object" || (N.evValido(m.ev) && N.valida(m.naturaleza))) return;
        window.PR_CONSOLA.error("llegoSinEsfuerzo", [lado, m.key], m.ev, m.naturaleza);
        var pk = o.manifest && o.manifest.pokemon[m.key];
        m.ev = red ? N.vacio() : N.evMaximo(pk && pk.stats);
        m.naturaleza = red ? "neutral" : N.azar();
      });
    };
    asegurarEvNat(propio, "propio");
    if (rival) {
      asegurarEvNat(rival.equipo, "rival");
      (rival.extra || []).forEach(function (x) { asegurarEvNat(x.equipo, "rival extra"); });
    }
    aliados.forEach(function (x) { asegurarEvNat(x.equipo, "aliado"); });
    cerrarPuesto(propio);
    if (rival) {
      cerrarPuesto(rival.equipo);
      if (rival.extra) rival.extra.forEach(function (x) { cerrarPuesto(x.equipo); });
    }
    aliados.forEach(function (x) { cerrarPuesto(x.equipo); });
    return { propio: propio, aliados: aliados };
  }

  window.__PR_ARMADO_PELEA = {
    UNOWN: UNOWN,
    azarUnown: azarUnown,
    empezarPelea: empezarPelea,
    prepararEquipos: prepararEquipos,
  };
})();
