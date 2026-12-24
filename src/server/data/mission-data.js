// Missions and achievements (a single list of each, no daily or weekly ones): used by the server
// (servidor-local.js: progress, claiming) and by the missions screen (index.js: texts, ribbon and
// prize). Each is claimed only once and pays gold OR tickets, more the harder it is, but
// without breaking the economy (an evolution item costs 400 gold).
// "cuenta" says which server counter measures the progress (see progresoMision).
(function () {
  "use strict";

  // Title and text of each one: src/languages, section "missions" (by id; the type ones share "porTipo")
  function m(id, clase, cuenta, meta, oro, boletos, cinta) {
    return { id: id, clase: clase, cuenta: cuenta, meta: meta, oro: oro, boletos: boletos, cinta: cinta || null };
  }

  // Species added by the laboratory and the new evolutions (collection achievements)
  var BEBES = [172, 173, 174, 236, 238, 239, 240, 439, 440, 446];
  var EVOLUCIONES_NUEVAS = [169, 182, 186, 196, 197, 199, 208, 212, 230, 233, 237, 242,
    462, 463, 464, 465, 466, 467, 470, 471, 474, 700, 863, 865, 866, 900, 979];
  var FORMAS_REGIONALES = 37;
  // Wiglett, Wugtrio, Toedscool and Toedscruel: species of their own (national numbers), obtained like regional forms
  // (wonder trade of Diglett, Dugtrio, Tentacool and Tentacruel) but with their own achievement and mission.
  var CONVERGENTES = [948, 949, 960, 961];
  // Colagrito and Pelarena (paradox Pokémon): milestones with their own challenge in MISSIONS. They count for the Pokédex only.
  var PARADOJA = [985, 989];
  var MEGAS = 23;
  // The 12 Gigamax forms (9003, 9006... = 9000 + Kanto number) also count in the Pokédex.
  var GIGAMAX = 12;
  // What the Pokédex counts: Kanto + new evolutions + babies + forms + convergent + paradox + megas + Gigamax (266).
  // MissingNo. is not in the Pokédex (Nov 20).
  var POKEDEX_COMPLETA = 151 + EVOLUCIONES_NUEVAS.length + BEBES.length + FORMAS_REGIONALES + CONVERGENTES.length + PARADOJA.length + MEGAS + GIGAMAX;

  var TIPOS = ["normal", "fire", "water", "electric", "grass", "ice", "fighting", "poison", "ground", "flying", "psychic",
    "bug", "rock", "ghost", "dragon", "dark", "steel", "fairy"];

  var LISTA = [
    // ---- Missions ----
    m("ganar", "mision", "victorias", 1, 50, 0),
    m("evolucion1", "mision", "evoluciones", 1, 0, 1),
    m("caramelos10", "mision", "caramelos", 10, 0, 1),
    m("objeto1", "mision", "objetos", 1, 50, 0),
    m("safari10", "mision", "tiradas", 10, 100, 0),
    m("medalla1", "mision", "medallas", 1, 0, 5),
    m("rutas10", "mision", "rutas", 10, 150, 0),
    m("superEficaces", "mision", "eficaces", 25, 0, 5),
    m("equipo6", "mision", "equipoMasGrande", 6, 100, 0),
    m("nivel50", "mision", "nivelMaximo", 50, 0, 5),
    m("combates50", "mision", "combates", 50, 200, 0),
    m("lider", "mision", "liderSinEvolucionar", 1, 0, 5),
    m("medallas4", "mision", "medallas", 4, 250, 0),
    m("legendario1", "mision", "legendarios", 1, 0, 5),
    m("rutas50", "mision", "rutas", 50, 300, 0),
    m("rutaVs2", "mision", "rutasVs2", 1, 0, 5),
    m("rutaVs210", "mision", "rutasVs2", 10, 0, 10),
    m("rutaVs225", "mision", "rutasVs2", 25, 0, 15),
    m("eficaces200", "mision", "eficaces", 200, 0, 10),
    m("intercambio1", "mision", "intercambios", 1, 150, 0),
    m("mega1", "mision", "megas", 1, 500, 0),
    m("giga1", "mision", "gigamax", 1, 500, 0),
    m("crianza1", "mision", "crianzas", 1, 0, 5),
    m("defender1", "mision", "defensas", 1, 400, 0),
    m("pocion1", "mision", "pociones", 1, 50, 0),
    m("formaEvolucion1", "mision", "evolucionesForma", 1, 0, 5),
    m("crianzas3", "mision", "crianzas", 3, 300, 0),
    m("intercambios5", "mision", "intercambios", 5, 0, 5),
    m("ganar25", "mision", "victorias", 25, 150, 0),
    m("safari50", "mision", "tiradas", 50, 300, 0),
    m("unoNivel100", "mision", "nivelMaximo", 100, 0, 10),
    m("defender5", "mision", "defensas", 5, 0, 5),
    m("cosecha1", "mision", "cosechas", 1, 0, 1),
    m("pociones10", "mision", "pociones", 10, 200, 0),
    m("ganarForma", "mision", "ganarForma", 1, 0, 5),
    m("ganarConvergente", "mision", "ganarConvergente", 1, 0, 5),
    m("ganarBebe", "mision", "ganarBebe", 1, 0, 10),
    // Two-player battles (MULTIPLAYER BATTLE and NETWORK BATTLE). Playing gives tickets; winning gives gold.
    m("jugarMultijugador", "mision", "combatesMulti", 1, 0, 1),
    m("ganarMultijugador", "mision", "victoriasMulti", 1, 50, 0),
    m("jugarRed", "mision", "combatesRed", 1, 0, 5),
    m("ganarRed", "mision", "victoriasRed", 1, 100, 0),
    // Friends (NETWORK): having one in the list, sending a gift (a file, to a friend or in a network battle; it counts
    // when sent) and a network battle against one
    m("amigo1", "mision", "amigos", 1, 50, 0),
    m("regalo1", "mision", "regalos", 1, 50, 0),
    m("redAmigo", "mision", "combatesRedAmigo", 1, 0, 5),
    m("verRepeticion", "mision", "repeticiones", 1, 0, 1),
    m("usarDinamax", "mision", "dinamaxUsos", 1, 0, 1),
    m("usarTera", "mision", "teraUsos", 1, 0, 1),
    m("usarZ", "mision", "zUsos", 1, 0, 1),
    // Natures and effort (nature-data.js). The vitamin and nature ones count vitamins / mints used; the effort ones look at the current
    // collection (resetting the effort or releasing the Pokémon lowers the progress).
    m("vitamina1", "mision", "vitaminas", 1, 50, 0),
    m("naturaleza1", "mision", "mentas", 1, 0, 5),
    m("esfuerzoStat", "mision", "esfuerzoStat", 1, 0, 5),
    m("esfuerzoTotal", "mision", "esfuerzoTotal", 1, 0, 5),
  ].concat(TIPOS.map(function (t) {
    // One per type: a battle with a starter of that type (1 ticket)
    var id = "tipo" + t.charAt(0).toUpperCase() + t.slice(1);
    return m(id, "mision", "tipo:" + t, 1, 0, 1);
  })).concat([
    // ---- Achievements ----
    m("pokedex25", "logro", "pokedex", 25, 0, 5, "bronce"),
    m("pokedex50", "logro", "pokedex", 50, 400, 0, "plata"),
    m("pokedex100", "logro", "pokedex", 100, 0, 10, "oro"),
    m("pokedex151", "logro", "pokedexKanto", 151, 2500, 0, "oro"),
    m("bebes", "logro", "bebes", BEBES.length, 0, 10, "oro"),
    m("formas", "logro", "formas", FORMAS_REGIONALES, 2000, 0, "oro"),
    m("convergentes", "logro", "convergentes", CONVERGENTES.length, 200, 0, "oro"),
    m("megas", "logro", "megas", MEGAS, 5000, 0, "oro"),
    m("gigamax", "logro", "gigamax", GIGAMAX, 2500, 0, "oro"),
    m("evolucionesNuevas", "logro", "evolucionesNuevas", EVOLUCIONES_NUEVAS.length, 0, 10, "oro"),
    m("medallas8", "logro", "medallas", 8, 0, 20, "plata"),
    m("campeon", "logro", "campeon", 1, 1500, 0, "oro"),
    m("torneo1", "logro", "torneosIndividual", 1, 0, 10, "bronce"),
    m("torneoDobles1", "logro", "torneosDobles", 1, 0, 10, "bronce"),
    m("torneo5", "logro", "torneosIndividual", 5, 0, 15, "plata"),
    m("torneoDobles5", "logro", "torneosDobles", 5, 0, 15, "plata"),
    m("torneos10", "logro", "torneos", 10, 0, 20, "oro"),
    m("defensas10", "logro", "defensasSeguidas", 10, 0, 15, "oro"),
    m("legendarios5", "logro", "legendarios", 5, 1500, 0, "oro"),
    m("paradojas2", "logro", "paradojas", PARADOJA.length, 500, 0, "oro"),
    m("combates100", "logro", "combates", 100, 0, 15, "plata"),
    m("combates1000", "logro", "combates", 1000, 1500, 0, "oro"),
    m("rutas500", "logro", "rutas", 500, 0, 10, "oro"),
    m("cosechas25", "logro", "cosechas", 25, 500, 0, "plata"),
    m("evoluciones50", "logro", "evoluciones", 50, 0, 10, "oro"),
    m("eficaces1000", "logro", "eficaces", 1000, 1000, 0, "oro"),
    m("nivel100", "logro", "nivel100", 6, 0, 10, "oro"),
    m("esfuerzo6", "logro", "esfuerzoTotal", 6, 0, 10, "oro"),
    m("shiny", "logro", "shinies", 1, 500, 0, "plata"),
    m("pokedex200", "logro", "pokedexTotal", 200, 0, 20, "oro"),
    m("pokedexCompleta", "logro", "pokedexTotal", POKEDEX_COMPLETA, 10000, 0, "oro"),
    m("shinies10", "logro", "shinies", 10, 0, 10, "oro"),
    m("defensas25", "logro", "defensasSeguidas", 25, 3000, 0, "oro"),
    m("defensas100", "logro", "defensas", 100, 0, 15, "oro"),
    m("redCombates10", "logro", "combatesRed", 10, 0, 5, "bronce"),
    m("redCombates50", "logro", "combatesRed", 50, 0, 10, "plata"),
    m("redCombates100", "logro", "combatesRed", 100, 0, 15, "oro"),
    m("redVictorias5", "logro", "victoriasRed", 5, 200, 0, "bronce"),
    m("redVictorias25", "logro", "victoriasRed", 25, 500, 0, "plata"),
    m("redVictorias50", "logro", "victoriasRed", 50, 1000, 0, "oro"),
    m("repeticiones5", "logro", "repeticiones", 5, 50, 0, "bronce"),
    m("repeticiones25", "logro", "repeticiones", 25, 250, 0, "plata"),
    // A HALL OF FAME photo saved (account-summary.js)
    m("recuerdoInolvidable", "logro", "fotos", 1, 0, 5, "bronce"),
  ]);

  // The two finals (1000 gold each): claim all the missions and all the achievements. The goal is the
  // list's total, so it adjusts itself if more are added. ALL ACHIEVEMENTS counts ALL
  // MISSIONS and leaves out only itself.
  var TOTAL_MISIONES = LISTA.filter(function (x) { return x.clase === "mision"; }).length;
  LISTA.push(m("todasMisiones", "logro", "misionesCobradas", TOTAL_MISIONES, 1000, 0, "oro"));
  var TOTAL_LOGROS = LISTA.filter(function (x) { return x.clase === "logro"; }).length;
  LISTA.push(m("todosLogros", "logro", "logrosCobrados", TOTAL_LOGROS, 1000, 0, "oro"));
  var POR_ID = {};
  LISTA.forEach(function (x) { POR_ID[x.id] = x; });

  // Side panel and the claim notice: src/languages, section "missionsSide"
  var lado = window.PR_IDIOMA.dicc("missionsSide");

  window.__PR_MISIONES = {
    lista: LISTA,
    especies: { bebes: BEBES, evolucionesNuevas: EVOLUCIONES_NUEVAS, formasRegionales: FORMAS_REGIONALES, convergentes: CONVERGENTES, paradoja: PARADOJA },
    def: function (id) { return POR_ID[id] || null; },
    textos: function (id) {
      var d = POR_ID[id];
      if (!d) return null;
      var I = window.PR_IDIOMA, tipo = /^tipo:/.test(d.cuenta) ? d.cuenta.slice(5) : null;
      if (tipo) {
        var nombre = (I.seccion("types") || {})[tipo] || tipo;
        return { titulo: I.armar("missions.porTipo.titulo", [nombre]) || "", texto: I.armar("missions.porTipo.texto", [nombre]) || "" };
      }
      // The two finals: the goal is the list's total
      var v = [d.meta];
      return { titulo: I.armar("missions." + id + ".titulo", v) || "", texto: I.armar("missions." + id + ".texto", v) || "" };
    },
    cinta: function (id) { return POR_ID[id] ? POR_ID[id].cinta || "plata" : null; },
    oro: function (id) { return POR_ID[id] ? POR_ID[id].oro : 0; },
    ladoTitulo: function () { return lado().titulo; },
    ladoNotas: function () { return lado().notas; },
    cobraste: function (id) {
      var d = POR_ID[id];
      return d ? (d.oro ? lado().cobrasteOro(d.oro) : lado().cobrasteBoletos(d.boletos)) : null;
    },
  };
})();
