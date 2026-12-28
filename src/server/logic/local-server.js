// PokeRivals local server: emulates the official server without a network.
// Each profile has its progress (starters, badges, collection, teams,
// resources) stored in this browser's localStorage. Nothing leaves the computer.
//
// How it works: the game asks for a "session" (token) and a websocket "client".
// This piece makes a local token per profile (window.__PR_TOKEN) and a fake
// client (window.__PR_NUEVO, used by the patch in js/game/index.js) that
// answers the game's messages (historiaEstado, historiaEmpezar,
// historiaPelear, safari, market, misiones...) with the profile's state,
// just as the official server would.
(function () {
  "use strict";

  var CLAVE_ACTUAL = "pokerivals.cuentaLocal";
  // The laboratory's marks ("HUEVO LISTO"): section "laboratory"
  var TEXTOS_LAB = window.PR_IDIOMA.dicc("laboratory");
  // Names given to new teams (the first one, the training rival's), set once in the language of that moment
  var TEXTOS_EQUIPO = window.PR_IDIOMA.dicc("teams");
  var CLAVE_SERVIDOR = "pr.servidor";
  var PREFIJO = "pr-local:";
  // NEW GAME +: the old profile while the new one loads. Another prefix, so the profile list does not show it
  var PREFIJO_RESPALDO_NG = "pr-ngbackup:";
  var real = window.localStorage;

  // ---------- Per-profile storage layer ----------

  var g0 = Storage.prototype.getItem;
  var s0 = Storage.prototype.setItem;
  var r0 = Storage.prototype.removeItem;
  var k0 = Storage.prototype.key;
  var c0 = Storage.prototype.clear;
  var l0 = Object.getOwnPropertyDescriptor(Storage.prototype, "length").get;

  function activo() {
    try { return g0.call(real, CLAVE_ACTUAL) || null; } catch (e) { return null; }
  }
  function prefijo() {
    var u = activo();
    return u ? PREFIJO + u + ":" : "";
  }

  // Keys shared by all profiles and the login screen: sound (volumes and
  // mutes), so the login does not play at a different volume
  var GLOBALES = { "poketournament.sonido": true };
  var CLAVE_SONIDO_GLOBAL = "pr.sonidoGlobal";
  function claveReal(clave) {
    return GLOBALES[clave] ? clave : prefijo() + clave;
  }

  // The first time, the global sound starts with that of the profile that was open
  (function () {
    var u = activo();
    try {
      if (!u || g0.call(real, CLAVE_SONIDO_GLOBAL)) return;
      var viejo = g0.call(real, PREFIJO + u + ":poketournament.sonido");
      if (viejo !== null) s0.call(real, "poketournament.sonido", viejo);
      s0.call(real, CLAVE_SONIDO_GLOBAL, "1");
    } catch (e) { /* no storage */ }
  })();

  Storage.prototype.getItem = function (clave) {
    return g0.call(this, this === real ? claveReal(clave) : clave);
  };
  Storage.prototype.setItem = function (clave, valor) {
    s0.call(this, this === real ? claveReal(clave) : clave, valor);
  };
  Storage.prototype.removeItem = function (clave) {
    r0.call(this, this === real ? claveReal(clave) : clave);
  };
  Storage.prototype.key = function (n) {
    if (this !== real) return k0.call(this, n);
    var p = prefijo();
    var vistos = 0;
    for (var i = 0; i < l0.call(real); i++) {
      var clave = k0.call(real, i);
      if (p ? clave.indexOf(p) !== 0 : clave.indexOf(PREFIJO) === 0) continue;
      if (vistos++ === n) return p ? clave.slice(p.length) : clave;
    }
    return null;
  };
  Storage.prototype.clear = function () {
    if (this !== real) return c0.call(this);
    var p = prefijo();
    var borrar = [];
    for (var i = 0; i < l0.call(real); i++) {
      var clave = k0.call(real, i);
      if (p ? clave.indexOf(p) === 0 : clave.indexOf(PREFIJO) !== 0) borrar.push(clave);
    }
    for (var j = 0; j < borrar.length; j++) r0.call(real, borrar[j]);
  };
  Object.defineProperty(Storage.prototype, "length", {
    configurable: true,
    get: function () {
      if (this !== real) return l0.call(this);
      var p = prefijo();
      var n = 0;
      for (var i = 0; i < l0.call(real); i++) {
        var clave = k0.call(real, i);
        if (p ? clave.indexOf(p) === 0 : clave.indexOf(PREFIJO) !== 0) n++;
      }
      return n;
    },
  });

  // ---------- A profile copied from another device (profile-transfer.js) ----------
  // What stays with each device and is not copied: controls, screen, local multiplayer, open chat windows, this device's
  // id and notices
  var SOLO_DEL_DISPOSITIVO = {
    "poketournament.teclado": 1, "poketournament.mando": 1, "pr.uiKeys": 1, "pr.mouseApuntar": 1, "pr.invertirEleccion": 1,
    "pr.mostrarTeclas": 1, "pr.marcaMouse": 1, "pr.multi.activo": 1, "pr.multi.controlesP2": 1, "pr.multi.bandoP2": 1,
    "poketournament.pixelExacto": 1, "pokerivals.sinAceleracion": 1, "pr.pausaFueraFoco": 1, "pr.dispositivo.v1": 1,
    "pr.cameraDistance": 1, "pr.cameraHeight": 1, "pr.touchLayout": 1,
    "pr.escritorio.versionRevisada": 1, "pr.selectorArchivosFalla": 1, "pokerivals.giftPickerFails": 1,
    "arena.recargaPorVersion": 1, "arena.ultimoError": 1, "poketournament.telemetria": 1,
    "pr.amigos.chats.v1": 1, "pr.amigos.chats.cerradosMin.v1": 1,
  };
  // The copy waits outside the profile until the next start (nothing of the game is running yet, so nothing writes the
  // old state over it); while it is written, the old profile is kept apart and comes back if something fails
  var PREFIJO_PENDIENTE = "pr-syncpending:";
  var PREFIJO_RESPALDO_SYNC = "pr-syncbackup:";
  var CLAVE_FALLO_SYNC = "pr-syncfailed";

  function clavesDe(u) {
    var p = PREFIJO + u + ":";
    var r = [];
    for (var i = 0; i < l0.call(real); i++) {
      var clave = k0.call(real, i);
      if (clave.indexOf(p) === 0) r.push(clave.slice(p.length));
    }
    return r;
  }
  // The profile u as { key: value }, without what belongs to this device
  function datosDePerfil(u) {
    var d = {};
    clavesDe(u).forEach(function (k) { if (!SOLO_DEL_DISPOSITIVO[k]) d[k] = g0.call(real, PREFIJO + u + ":" + k); });
    return d;
  }
  function escribirPerfil(u, datos) {
    clavesDe(u).forEach(function (k) { if (!SOLO_DEL_DISPOSITIVO[k]) r0.call(real, PREFIJO + u + ":" + k); });
    Object.keys(datos).forEach(function (k) { if (!SOLO_DEL_DISPOSITIVO[k]) s0.call(real, PREFIJO + u + ":" + k, String(datos[k])); });
  }
  (function aplicarCopias() {
    var claves = [];
    try { for (var i = 0; i < l0.call(real); i++) claves.push(k0.call(real, i)); } catch (e) { return; }
    // A copy that was cut halfway (the game closed while writing): the old profile comes back
    claves.forEach(function (c) {
      if (c.indexOf(PREFIJO_RESPALDO_SYNC) !== 0) return;
      var u = c.slice(PREFIJO_RESPALDO_SYNC.length);
      try { escribirPerfil(u, JSON.parse(g0.call(real, c))); r0.call(real, c); s0.call(real, CLAVE_FALLO_SYNC, u); } catch (e) { /* stays for the next start */ }
    });
    claves.forEach(function (c) {
      if (c.indexOf(PREFIJO_PENDIENTE) !== 0) return;
      var u = c.slice(PREFIJO_PENDIENTE.length);
      var datos;
      try { datos = JSON.parse(g0.call(real, c)); } catch (e) { r0.call(real, c); return; }
      r0.call(real, c);
      var antes = datosDePerfil(u);
      try {
        s0.call(real, PREFIJO_RESPALDO_SYNC + u, JSON.stringify(antes));
        escribirPerfil(u, datos);
        r0.call(real, PREFIJO_RESPALDO_SYNC + u);
      } catch (e) {
        try { escribirPerfil(u, antes); r0.call(real, PREFIJO_RESPALDO_SYNC + u); } catch (e2) { /* next start */ }
        s0.call(real, CLAVE_FALLO_SYNC, u);
      }
    });
  })();

  // Telemetry opt-out through the game's own mechanism
  try {
    if (g0.call(real, "poketournament.telemetria") === null) {
      s0.call(real, "poketournament.telemetria", "0");
    }
  } catch (e) { /* no storage */ }

  // No outbound WebSocket in local mode (online stays disabled)
  var WS0 = window.WebSocket;
  // NETWORK BATTLE (red-cliente.js) uses the real WebSocket; the rest of the game, the blocked one
  window.__PR_WS_REAL = WS0;
  window.WebSocket = function (url, protocolos) {
    var u = String(url || "");
    if (u.indexOf("127.0.0.1") !== -1 || u.indexOf("localhost") !== -1) {
      return protocolos ? new WS0(u, protocolos) : new WS0(u);
    }
    var falso = {
      readyState: 3, bufferedAmount: 0, extensions: "", protocol: "",
      url: u, binaryType: "blob",
      onopen: null, onmessage: null, onerror: null, onclose: null,
      send: function () {}, close: function () {},
      addEventListener: function (t, f) { this["on" + t] = f; },
      removeEventListener: function () {},
      dispatchEvent: function () { return false; },
    };
    setTimeout(function () {
      if (falso.onerror) falso.onerror(new Event("error"));
      if (falso.onclose) falso.onclose({ code: 1006, reason: "modo local", wasClean: false });
    }, 50);
    return falso;
  };
  window.WebSocket.prototype = WS0.prototype;
  window.WebSocket.CONNECTING = WS0.CONNECTING;
  window.WebSocket.OPEN = WS0.OPEN;
  window.WebSocket.CLOSING = WS0.CLOSING;
  window.WebSocket.CLOSED = WS0.CLOSED;

  // ---------- Static game data (extracted from the bundle) ----------

  var ENTRENADORES = window.__PR_ENTRENADORES || {};
  var MOV_ID = window.__PR_MOVIMIENTOS || {};
  var EVOLUCIONA = window.__PR_EVOLUCIONA || {};
  var NIVELMIN = window.__PR_NIVELMIN || {};
  var ID_MOV = {};
  for (var mn in MOV_ID) ID_MOV[MOV_ID[mn]] = mn;

  var ORDEN_KANTO = ["camper","hiker","brock","swimmer","picnicker","misty","sailor","rocker","ltsurge","beauty","lass","erika","juggler","tamer","koga","psychic","channeler","sabrina","supernerd","burglar","blaine","rocketgrunt","teamrocket","giovanni","lorelei","bruno","agatha","lance","azul"];
  var POR_ETAPA = {};
  ORDEN_KANTO.forEach(function (id) {
    var e = ENTRENADORES[id];
    if (!e) return;
    (POR_ETAPA[e.etapa] = POR_ETAPA[e.etapa] || []).push(id);
  });
  var INDICE_ENTRENADOR = {};
  ORDEN_KANTO.forEach(function (id, i) { INDICE_ENTRENADOR[id] = i; });

  // The run is saved as stage + step within the stage (as the game reads it): past the
  // last one of a stage it continues at the first of the next
  // Tournaments (Champion Challenges): 9 doubles, 10 single. They are built on entry with the teams
  // of Last Stand: 10 battles, rivals, order and arena random, all at your level, with AI 6
  // and with item and berry. They always pay. run.torneo stores the 10 steps and run.paso the next one.
  var TORNEO = {
    dobles: 9,
    individual: 10,
    combates: 8,
    premio: 1000,
    habilidad: 6,
    // Tournament and defense: chance that a rival without a mega carries a Band/Tera if the player does
    chanceDinamaxTera: 0.5,
    // Chance that a rival comes out in a regional form (if it has one)
    regional: 0.35,
    lideres: ["brock", "misty", "ltsurge", "erika", "koga", "sabrina", "blaine", "giovanni", "lorelei", "bruno", "agatha", "lance"],
    // Before rolling, the game needs 8 steps with different trainers
    provisorio: ["brock", "misty", "ltsurge", "erika", "koga", "sabrina", "blaine", "giovanni"],
    // Final forms that do not come out of Last Stand (2v2): they enter via reemplazoDe
    // Pidgeot, Pinsir, Omastar, Snorlax, Articuno, Perrserker, Galarian Articuno
    extras: [18, 127, 139, 143, 144, 863, 2144],
    // Tournaments only: they do not go to Last Stand or the gym. Jessie/James (2v2) and
    // the karate master (1v1) bring the event's team; teamrocket (together) is left out.
    excluirCompaneros: ["teamrocket"],
    invitados: {
      jessie: { etapa: 2, personalidad: "agresivo", mapa: "estadio", mision: "ladrones-jessie", rol: "compa" },
      james: { etapa: 2, personalidad: "balanceado", mapa: "estadio", mision: "ladrones-james", rol: "compa" },
      karateka: { etapa: 6, personalidad: "agresivo", mapa: "dojo", mision: "entrenamiento-dojo", rol: "lider1v1" },
      oak: { etapa: 6, personalidad: "balanceado", mapa: "bosque", rol: "lider1v1", equipo: ["pichu", "eevee", "ponyta", "porygon", "tauros", "oddish"] }
    }
  };
  function esTorneo(modo) { return modo === TORNEO.dobles || modo === TORNEO.individual; }
  function barajar(lista) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = (Math.random() * (i + 1)) | 0;
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function indicesDe(lista) { return lista.map(function (_, i) { return i; }); }
  // Last Stand teams per trainer (new copies on every call)
  function equiposDeUltima() {
    var U = window.__PR_ULTIMA;
    if (!U) return null;
    var lideres = {}, entrenadores = {};
    U.pasos().forEach(function (p) {
      var r = U.rival({ etapa: p.etapa, paso: p.paso });
      [{ entrenador: r.entrenador, equipo: r.equipo }].concat(r.extra || []).forEach(function (l) {
        if (l.entrenador === "azul" || TORNEO.lideres.indexOf(l.entrenador) !== -1) lideres[l.entrenador] = l.equipo;
        else entrenadores[l.entrenador] = l.equipo;
      });
    });
    return { lideres: lideres, entrenadores: entrenadores };
  }
  // Meta of a tournament rival: gym/LS or guest (event), without touching ENTRENADORES
  function metaTorneo(id) {
    return ENTRENADORES[id] || (TORNEO.invitados && TORNEO.invitados[id]) || {};
  }
  function esRivalTorneo(id) {
    return !!(ENTRENADORES[id] || (TORNEO.invitados && TORNEO.invitados[id]));
  }
  // Team of an event mission in the tournament's format ({ key, nivel, movimientos, pasiva? })
  function equipoDeMisionTorneo(idMision) {
    var bm = buscarMision(idMision);
    var lista = bm && bm.mision && bm.mision.rival && bm.mision.rival.equipo;
    if (!lista) return null;
    return lista.map(function (p) {
      var m = { key: p[0], nivel: p[1], movimientos: Array.isArray(p[2]) ? p[2].slice() : [] };
      if (typeof p[3] === "string") m.pasiva = p[3];
      return m;
    });
  }
  // Like equiposDeUltima, but for tournaments only: removes Team Rocket (Jessie and James together)
  // and adds Jessie, James (2v2) and the karate master (1v1) with their event teams.
  // If a 1v1 leader comes with fewer than 6 (the dojo has 5), it is filled up here for tournaments only.
  function equiposDeTorneo() {
    var U = equiposDeUltima();
    if (!U) return null;
    var excluir = TORNEO.excluirCompaneros || [];
    var lideres = {}, entrenadores = {}, id;
    for (id in U.lideres) if (Object.prototype.hasOwnProperty.call(U.lideres, id)) lideres[id] = U.lideres[id];
    for (id in U.entrenadores) {
      if (!Object.prototype.hasOwnProperty.call(U.entrenadores, id)) continue;
      if (excluir.indexOf(id) !== -1) continue;
      entrenadores[id] = U.entrenadores[id];
    }
    var invitados = TORNEO.invitados || {};
    Object.keys(invitados).forEach(function (tid) {
      var inv = invitados[tid];
      var eq = inv.equipo ? inv.equipo.map(function (key) {
        return { key: key, nivel: 100, movimientos: [] };
      }) : equipoDeMisionTorneo(inv.mision);
      if (!eq) return;
      if (inv.rol === "compa") entrenadores[tid] = eq;
      else if (inv.rol === "lider1v1") {
        // Fill up to 6 by cloning a team template; combateDeTorneo varies the species
        var completo = eq.slice();
        while (completo.length < 6 && eq.length) {
          var base = eq[(Math.random() * eq.length) | 0];
          completo.push({
            key: base.key,
            nivel: base.nivel,
            movimientos: Array.isArray(base.movimientos) ? base.movimientos.slice() : [],
            pasiva: base.pasiva
          });
        }
        lideres[tid] = completo;
      }
    });
    return { lideres: lideres, entrenadores: entrenadores };
  }
  function sortearTorneo(modo) {
    var U = equiposDeTorneo();
    if (!U) return null;
    var mapas = mapasDeArena();
    var mapa = function () { return mapas[(Math.random() * mapas.length) | 0]; };
    var lideres = TORNEO.lideres.filter(function (id) { return U.lideres[id] && ENTRENADORES[id]; });
    var pasos;
    if (modo === TORNEO.dobles) {
      var companeros = barajar(Object.keys(U.entrenadores).filter(esRivalTorneo));
      pasos = barajar(lideres).slice(0, TORNEO.combates).map(function (id, i) {
        return { lider: id, etapa: metaTorneo(id).etapa || 1, compa: companeros[i % companeros.length],
          elegidos: barajar(indicesDe(U.lideres[id])).slice(0, 3), mapa: mapa() };
      });
    } else {
      if (U.lideres.azul && ENTRENADORES.azul) lideres = lideres.concat(["azul"]);
      // Karate master: 1v1 only, with their event team
      if (U.lideres.karateka && TORNEO.invitados && TORNEO.invitados.karateka) lideres = lideres.concat(["karateka"]);
      if (U.lideres.oak && TORNEO.invitados && TORNEO.invitados.oak) lideres = lideres.concat(["oak"]);
      pasos = barajar(lideres).slice(0, TORNEO.combates).map(function (id) {
        return { lider: id, etapa: metaTorneo(id).etapa || 1, mapa: mapa() };
      });
    }
    var torneo = { pasos: pasos };
    if (modo === TORNEO.dobles && U.lideres.azul) torneo.blue = barajar(indicesDe(U.lideres.azul)).slice(0, 3);
    return torneo;
  }
  // The roll is done as soon as the game asks for the steps (before entering) and the first battle uses
  // that same one: otherwise the game recorded a provisional rival and the defeat screen named it
  var torneoPendiente = {};
  function torneoPara(modo) {
    if (!torneoPendiente[modo]) torneoPendiente[modo] = sortearTorneo(modo);
    return torneoPendiente[modo];
  }
  function acomodarRun(run) {
    if (esTorneo(run.modo)) return;
    // Last Stand (mode 8) has its own ladder: pair + leader, not the usual 3
    var tabla = run.modo === 8 && window.__PR_ULTIMA ? window.__PR_ULTIMA.porEtapa : POR_ETAPA;
    while (tabla[run.etapa] && run.paso >= tabla[run.etapa].length && tabla[run.etapa + 1]) {
      run.paso -= tabla[run.etapa].length;
      run.etapa++;
    }
  }

  var POOL_STARTERS = ["bulbasaur","charmander","squirtle","pikachu","pidgey","nidoran-f","machop","abra","geodude","gastly","sandshrew","eevee"];
  var TOPES = [14,21,26,31,37,42,47,50,54,56,58,60,63];
  var NIVELES_HUECO = [1,1,10,16];
  // Cap of Pokémon in the team: 2 at the start and one more every 2 badges (2nd, 4th, 6th, 8th). The start mode chosen
  // when creating the profile changes it (topeEquipo)
  var EQUIPO = { inicial: 2, medallasPorLugar: 2, maximo: 6 };
  // Route battles that pay gold per day (client: combatesQuePaganPorDia in resumenDeFin.js)
  var PAGOS_POR_DIA = 100;
  var POOLS_SAFARI = [[16,19,21,10,13,29,32,25,56,39,23,27],[41,74,46,35,138,140],[1,4,43,69,63,48,52,132],[7,50,96,54,60,118,129,98],[58,37,66,92,104,133,81,100],[111,102,84,79,147,72,116,88,109,115,123,127,128,113,83,95,108,114,143],[86,90,120,131,106,107,122,124,137],[77,125,126,142]];
  // Ditto appears from 2 badges (before, with 7): it is needed for the daycare
  // pesoFaltante: those you do not have come out a bit more (x1.5), to recover the ones you traded away
  var SAFARI = { costoPorTirada: 1, tasaIntermedia: 0.1, medallasParaIntermedias: 2, oroPorRepetido: 20, nivelMinimo: 5, pesoFaltante: 1 };
  // pesoFaltante 1: every species of the pool has the same chance; it was 1.5 for the ones you
  // do not have, and now the Repel is what steers the pull (see repelenteSirve).
  function sacarDelSafari(fuente, tenidos) {
    var pesos = fuente.map(function (d) { return tenidos[d] ? 1 : SAFARI.pesoFaltante; });
    var r = Math.random() * pesos.reduce(function (s, x) { return s + x; }, 0);
    for (var i = 0; i < fuente.length - 1 && r >= pesos[i]; i++) r -= pesos[i];
    return fuente[i];
  }
  var ULTIMO_DE_KANTO = 151;
  // Convergent Pokémon (national numbers): they are not forms of a Kanto species but they are got and used like regional
  // ones. The Kanto species that gives each one in the wonder trade and the convergent (Diglett 50 ↔ Wiglett 960),
  // both ways: filled from the manifest (convergeDe) when it loads
  var CONVERGENTE_DE = {}, KANTO_DE_CONVERGENTE = {};
  // With all 151 of Kanto in the Pokédex, the Safari adds the legendaries and MissingNo. (#1000, shown as #000 and
  // counted by the game as Kanto: js/rules/regions.js), after Ditto
  var SAFARI_COMPLETO = [144, 145, 146, 150, 151, 1000];
  // Training: the rival can be any Kanto species except the legendaries
  // (MissingNo. neither: it is #1000)
  var NO_ENTRENAN = { 144: true, 145: true, 146: true, 150: true, 151: true };
  // Route battles: types of each trainer class (legendaries do not come out either)
  var TIPOS_DE_RUTA = {
    camper: ["bug", "ground"],
    hiker: ["rock", "ground", "fighting"],
    swimmer: ["water", "fighting", "ice"],
    picnicker: ["water", "flying"],
    sailor: ["water", "electric"],
    rocker: ["electric", "dragon", "steel"],
    beauty: ["grass", "normal"],
    lass: ["grass", "fairy"],
    juggler: ["psychic", "poison"],
    tamer: ["poison", "fighting", "bug"],
    psychic: ["ghost", "psychic", "dark"],
    channeler: ["ghost", "psychic", "fairy"],
    supernerd: ["fire", "electric", "water"],
    burglar: ["fire", "ghost", "normal"],
    rocketgrunt: ["poison", "flying"],
    teamrocket: ["poison", "normal"],
  };
  // Route trainers added later, one per badge (stage). They are NOT gym trainers: they are not in ENTRENADORES nor in
  // ORDEN_KANTO, so no gym, tournament, event or Last Stand uses them. They only come out in route battles (once their
  // stage is open, and they stay) and as title-defense challengers. tipos: null = Pokémon of any type.
  var RUTA_NUEVOS = {
    bugcatcher: { etapa: 1, tipos: ["bug"], habilidad: 1, personalidad: "balanceado" },
    fisherman: { etapa: 2, tipos: ["water"], habilidad: 1.5, personalidad: "balanceado" },
    engineer: { etapa: 3, tipos: ["electric"], habilidad: 2, personalidad: "balanceado" },
    birdkeeper: { etapa: 4, tipos: ["flying"], habilidad: 3, personalidad: "balanceado" },
    scientist: { etapa: 5, tipos: ["poison"], habilidad: 3.5, personalidad: "balanceado" },
    gentleman: { etapa: 6, tipos: ["psychic", "ghost"], habilidad: 3.833, personalidad: "balanceado" },
    pokemaniac: { etapa: 7, tipos: ["fire"], habilidad: 4.25, personalidad: "balanceado" },
    biker: { etapa: 8, tipos: ["rock", "ground"], habilidad: 4.75, personalidad: "balanceado" },
    youngster: { etapa: 9, tipos: null, habilidad: 5, personalidad: "balanceado" }
  };
  // AI skill and personality of a route or defense trainer (the gym ones or the added ones)
  function metaRuta(id) { return ENTRENADORES[id] || RUTA_NUEVOS[id] || {}; }
  // Weight of each evolutionary stage [base, 2nd, 3rd or no evolution] according to badges: with 0 a
  // stage does not come out; pre-evolutions keep coming out, but less and less
  var PESOS_DE_RUTA = [
    { desde: 0, pesos: [1, 0, 0] },
    { desde: 3, pesos: [1, 2, 0] },
    { desde: 6, pesos: [1, 2, 3] },
    { desde: 8, pesos: [1, 3, 5] },
  ];
  // Chance that each route Pokémon carries an item and, separately, a berry; each NEW GAME + round adds porVuelta
  var OBJETOS_DE_RUTA = { chance: 0.15, porVuelta: 0.15 };
  // Leaving a battle within these ms of its start-up (loading included) does not count as abandoning it
  var GRACIA_ABANDONO_MS = 15000;
  // Route battle against two trainers. Only once the team reaches 4 (4th badge).
  // 5% with 4, 10% with 5, 15% with 6, and 20% if champion. Title defense does not enter here.
  var DOBLE_RUTA = { desde: 4, con4: 0.05, con5: 0.10, con6: 0.15, campeon: 0.20 };
  // The other trainer of the same stretch. Camper with Hiker, Swimmer with Picnicker, and so on.
  var COMPANERO_DE_RUTA = {
    camper: "hiker", hiker: "camper",
    swimmer: "picnicker", picnicker: "swimmer",
    sailor: "rocker", rocker: "sailor",
    beauty: "lass", lass: "beauty",
    juggler: "tamer", tamer: "juggler",
    psychic: "channeler", channeler: "psychic",
    supernerd: "burglar", burglar: "supernerd",
    rocketgrunt: "teamrocket", teamrocket: "rocketgrunt",
  };
  function chanceDobleRuta(progreso) {
    if (campeonVigente(progreso)) return DOBLE_RUTA.campeon;
    var n = topeEquipo(progreso);
    if (n >= 6) return DOBLE_RUTA.con6;
    if (n === 5) return DOBLE_RUTA.con5;
    if (n === 4) return DOBLE_RUTA.con4;
    return 0;
  }
  var RIVAL_POR_DEFECTO = [25, 143, 94];
  var IAS_ENTRENAMIENTO = ["ninguna", "moverse", "atacar"];
  var OPONENTES_ENTRENAMIENTO = ["individual", "doble"];
  // Every arena goes in the training selector, in the random rolls (champion route, tournament, title defense,
  // "azar") and in the network room selector (front-end).
  // The arenas in game order (js/arenas/index.js). It is a module and loads after this script: read when used.
  function mapasDeArena() {
    return ((window.__PR_ARENAS && window.__PR_ARENAS.ids) || []).slice();
  }
  // Training and network rooms: the arenas this profile unlocked, in game order, and "azar" (random) at the end
  function mapasDeEntrenamiento(e) {
    var u = unlockedOf(e).arenas;
    return mapasDeArena().filter(function (id) { return u.indexOf(id) !== -1; }).concat(["azar"]);
  }
  // UNLOCKS (estado.unlocked): the trainers and the arena of every fight played to the end, won or lost (not a
  // disconnection, an abandoned fight, a replay, a spectator or WATCH BATTLE). Everyone starts with Red, Blue and the
  // stadium; Oak comes with the tutorial fight played to the end (mark "tutorialPlayed"). The trainer and arena
  // selectors and the RANDOM rolls of this PC (training, network rooms) only use these.
  var UNLOCKED_BASE = { trainers: ["rojo", "azul"], arenas: ["estadio"] };
  function unlockedOf(e) {
    var u = (e && e.unlocked) || {};
    var trainers = UNLOCKED_BASE.trainers.slice();
    if (e && Array.isArray(e.marcas) && e.marcas.indexOf("tutorialPlayed") !== -1) trainers.push("oak");
    var arenas = UNLOCKED_BASE.arenas.slice();
    (Array.isArray(u.trainers) ? u.trainers : []).forEach(function (id) { if (trainers.indexOf(id) === -1) trainers.push(id); });
    (Array.isArray(u.arenas) ? u.arenas : []).forEach(function (id) { if (arenas.indexOf(id) === -1) arenas.push(id); });
    return { trainers: trainers, arenas: arenas };
  }
  // TRAINING: who each seat is until another one is chosen (estado.entrenamiento.trainers)
  var TRAINING_TRAINERS = { player: "rojo", ally: "misty", rival: "azul", rivalAlly: "brock" };
  // The unlocked ones that can be chosen: Jessie and James apart, never together in one drawing. Older profiles also have
  // the legendary Pokémon they fought noted as trainers
  function trainersToChoose(e) {
    return unlockedOf(e).trainers.filter(function (id) { return id !== "teamrocket" && !LEGENDARIOS[id]; });
  }
  // The trainers a seat can have: those and its usual one
  function trainersFor(e, seat) {
    var usual = TRAINING_TRAINERS[seat], ids = trainersToChoose(e);
    return ids.indexOf(usual) === -1 ? ids.concat(usual) : ids;
  }
  // What a fight unlocks: its arena and every trainer in it (rivals, allies and the network sides)
  function unlocksOfFight(rival, aliados, mapa, red) {
    var trainers = [];
    var add = function (id) {
      if (typeof id !== "string" || !id) return;
      if (trainers.indexOf(id) === -1) trainers.push(id);
    };
    if (rival && !rival.sinEntrenador && !LEGENDARIOS[rival.entrenador]) add(rival.entrenador);
    (rival && Array.isArray(rival.extra) ? rival.extra : []).forEach(function (x) { add(x && x.entrenador); });
    (aliados || []).forEach(function (x) { add(x && x.entrenador); });
    if (red) { add(red.skinLocal); add(red.skinBot); }
    return { trainers: trainers, arenas: typeof mapa === "string" && mapa ? [mapa] : [] };
  }
  // Adds the new ones to the profile; true if something changed
  function unlockInto(e, nuevos) {
    if (!e || !nuevos) return false;
    var u = e.unlocked && typeof e.unlocked === "object" ? e.unlocked : (e.unlocked = {});
    if (!Array.isArray(u.trainers)) u.trainers = [];
    if (!Array.isArray(u.arenas)) u.arenas = [];
    var antes = unlockedOf(e), cambio = false;
    nuevos.trainers.forEach(function (id) { if (antes.trainers.indexOf(id) === -1) { u.trainers.push(id); cambio = true; } });
    nuevos.arenas.forEach(function (id) { if (antes.arenas.indexOf(id) === -1) { u.arenas.push(id); cambio = true; } });
    return cambio;
  }
  var RECOMPENSA = {
    oro: { perdido: 5, ganado: 45, factorLider: 2 },
    boletos: { primeraVictoria: 1, lider: 2, elite: 3, campeon: 5, llegarAlLider: 3 },
    caramelosPorMedalla: 5,
    ruta: { oroGanado: 25, oroPerdido: 10, boletosGanado: 2, boletosPerdido: 1 },
  };
  // Defend your title: after beating Blue (stage 13), FIGHT becomes defending the title
  // against a random challenger (common trainers) with any Pokémon, legendaries
  // included, with more weight on the final evolution. Losing the defense leaves the title vacant
  // until beating Blue again.
  var DEFENSA = {
    retadores: ["camper", "hiker", "swimmer", "picnicker", "sailor", "rocker", "beauty", "lass", "juggler",
      "tamer", "psychic", "channeler", "supernerd", "burglar", "rocketgrunt", "jessie", "james",
      "bugcatcher", "fisherman", "engineer", "birdkeeper", "scientist", "gentleman", "pokemaniac", "biker", "youngster"],
    pesos: [1, 3, 6],
    chanceMega: 0.5,
    chanceObjeto: 0.5,
    factorOro: 2,
    habilidad: 6,
    bitCampeon: 1 << 12,
  };
  function campeonVigente(progreso) {
    return !!progreso && !!(progreso.medallas & DEFENSA.bitCampeon) && !progreso.tituloPerdido;
  }
  // Story events (datos-eventos.js): the one for your badges locks the next gym
  // until all its missions are won. A won mission can be replayed without a prize.
  var EVENTOS = (window.__PR_EVENTOS_DATOS && window.__PR_EVENTOS_DATOS.eventos) || [];
  var BOLETOS_EVENTO = (window.__PR_EVENTOS_DATOS && window.__PR_EVENTOS_DATOS.boletos) || 5;
  function misionesHechas(estado) {
    if (!estado.eventos) estado.eventos = { hechas: [] };
    return estado.eventos.hechas;
  }
  function eventoPendiente(estado) {
    if (!estado || !estado.progreso || estado.run) return null;
    var m = medallasDe(estado.progreso), hechas = misionesHechas(estado);
    for (var i = 0; i < EVENTOS.length; i++) {
      var ev = EVENTOS[i];
      if (ev.medallas !== m) continue;
      if (ev.misiones.some(function (mi) { return hechas.indexOf(mi.id) === -1; })) return ev;
    }
    return null;
  }
  function buscarMision(id) {
    for (var i = 0; i < EVENTOS.length; i++) {
      for (var j = 0; j < EVENTOS[i].misiones.length; j++) {
        if (EVENTOS[i].misiones[j].id === id) return { evento: EVENTOS[i], mision: EVENTOS[i].misiones[j] };
      }
    }
    return null;
  }
  var LEGENDARIOS = {
    articuno: { dex: 144, nombre: "Articuno", mapa: "hielo", nivel: 50, movimientos: ["ice-beam", "hurricane", "roost", "blizzard"], pasiva: "pressure", baya: 174 },
    zapdos: { dex: 145, nombre: "Zapdos", mapa: "electrica", nivel: 50, movimientos: ["thunderbolt", "drill-peck", "thunder-wave", "roost"], pasiva: "pressure", baya: 172 },
    moltres: { dex: 146, nombre: "Moltres", mapa: "fuego", nivel: 50, movimientos: ["fire-blast", "sky-attack", "will-o-wisp", "roost"], pasiva: "pressure", baya: 170 },
    mewtwo: { dex: 150, nombre: "Mewtwo", mapa: "psiquica", nivel: 50, movimientos: ["psystrike", "psycho-cut", "shadow-ball", "recover"], pasiva: "pressure", baya: 179 },
    mew: { dex: 151, nombre: "Mew", mapa: "movedizas", nivel: 50, movimientos: ["psychic", "teleport", "soft-boiled", "charge-beam"], pasiva: "synchronize", baya: 158 },
    // Paradox Pokémon: the challenge is in MISSIONS. They are not among the 5 legendaries (count and achievement).
    // You fight with the 3 of their line (`familia`: baby, middle, final) and, on winning, you lose them and get the paradox.
    // Every legendary and paradox carries a move that heals it.
    // Scream Tail: low SpA/Atk (65) — Boomburst 140; Dazzling Gleam and Play Rough for Fairy STAB; Wish to heal.
    // Sandy Shocks: SpA 121 + Quark Drive — Electro Ball high ceiling at Spe 101; Ground (Earth Power + Scorching Sands burn); Rest is its only heal.
    "scream-tail": { dex: 985, nombre: "Colagrito", mapa: "copas", nivel: 50, movimientos: ["boomburst", "dazzling-gleam", "play-rough", "wish"], pasiva: "protosynthesis", paradoja: true, familia: [174, 39, 40], baya: 169 },
    "sandy-shocks": { dex: 989, nombre: "Pelarena", mapa: "meteoro", nivel: 50, movimientos: ["electro-ball", "earth-power", "scorching-sands", "rest"], pasiva: "quark-drive", paradoja: true, familia: [81, 82, 462], baya: 172 },
  };
  // The Pokédex (GROUP in OTHER DATA) reads which species are legendary
  window.__PR_LEGENDARIOS = LEGENDARIOS;
  // Missions and achievements: datos-misiones.js (a single list, claimed once, gold + tickets)
  var MISIONES = {};
  var ORDEN_MISIONES = [];
  ((window.__PR_MISIONES && window.__PR_MISIONES.lista) || []).forEach(function (d) {
    MISIONES[d.id] = d;
    ORDEN_MISIONES.push(d.id);
  });
  // Market catalog (same as js/game/catalog.js): id -> class, base price, badges required
  var OBJETOS = {};
  var MEGAPIEDRA_DE = {};
  (function () {
    function agregar(desde, hasta, clase, precio, medallas) {
      for (var id = desde; id <= hasta; id++) OBJETOS[id] = { clase: clase, precio: precio, desde: medallas };
    }
    // Price review: non-type berries 75, type-resist berries (and Chilan) 50
    agregar(1, 2, "baya", 75, 0);
    agregar(3, 3, "baya", 75, 0);
    agregar(4, 20, "baya", 50, 0);
    agregar(21, 21, "baya", 75, 0);
    agregar(22, 22, "baya", 75, 0);
    agregar(23, 23, "baya", 75, 0);
    agregar(24, 24, "baya", 50, 0);
    agregar(25, 26, "baya", 75, 0);
    // Berries: cap 99 (the rest of the items stay at MAX_POR_OBJETO = 20, exclusives/megas at 1)
    Object.keys(OBJETOS).forEach(function (id) {
      if (OBJETOS[id].clase === "baya") OBJETOS[id].max = 99;
    });
    agregar(40, 40, "equipable", 300, 1); // Eviolite 200 → 300
    agregar(41, 42, "equipable", 250, 2);
    agregar(43, 43, "equipable", 300, 2);
    agregar(44, 44, "equipable", 300, 3);
    agregar(45, 45, "equipable", 350, 5);
    agregar(46, 46, "equipable", 300, 6); // Expert Belt 350 → 300
    agregar(47, 47, "equipable", 450, 7);
    agregar(50, 66, "equipable", 250, 4);
    agregar(67, 67, "equipable", 250, 4);
    // King's Rock (equippable; the evolution one is 89), Scope Lens, Wide Lens, Shell Bell,
    // Heavy-Duty Boots and the three "Choice" items. Boots are 200 from the Soul Badge.
    agregar(48, 49, "equipable", 300, 3);
    agregar(69, 69, "equipable", 300, 3);
    agregar(68, 68, "equipable", 350, 5);
    agregar(70, 70, "equipable", 200, 5);
    agregar(71, 73, "equipable", 450, 7);
    // Species exclusives (Bone / Ball / Leek / Lucky Punch / Ditto powders): stock 1, fixed price
    agregar(118, 123, "equipable", 500, 4);
    for (var ex = 118; ex <= 123; ex++) {
      OBJETOS[ex].exclusivo = true;
      OBJETOS[ex].max = 1;
    }
    agregar(80, 83, "evolucion", 400, 4);
    agregar(84, 84, "evolucion", 400, 2);
    agregar(85, 85, "evolucion", 400, 4);
    agregar(86, 98, "evolucion", 400, 4);
    // Potions: +25 each and the next one's healing; the Max Potion (102) is gone
    agregar(99, 99, "pocion", 50, 0);
    agregar(100, 100, "pocion", 75, 0);
    agregar(101, 101, "pocion", 100, 0);
    // Mega stones: stock 1, fixed price 1000, after winning the League (megas.js)
    agregar(103, 117, "equipable", 1000, 13);
    agregar(126, 133, "equipable", 1000, 13);
    for (var mp = 103; mp <= 117; mp++) { OBJETOS[mp].mega = true; OBJETOS[mp].max = 1; }
    for (var mp2 = 126; mp2 <= 133; mp2++) { OBJETOS[mp2].mega = true; OBJETOS[mp2].max = 1; }
    // Dynamax Band (134) + Astral Tera Shard (135) + Tera Orb (136): stock 1, fixed price
    agregar(134, 136, "equipable", 2000, 13);
    OBJETOS[134].exclusivo = true; OBJETOS[134].max = 1;
    OBJETOS[135].exclusivo = true; OBJETOS[135].max = 1;
    OBJETOS[136].exclusivo = true; OBJETOS[136].max = 1;
    // Z crystals 137–160: type 200 / exclusive 250 (they can be stolen), after League, stock 1
    // (exhaust in battle, return after)
    agregar(137, 154, "cristal", 200, 13);
    agregar(155, 160, "cristal", 250, 13);
    for (var zc = 137; zc <= 160; zc++) {
      OBJETOS[zc].max = 1;
      OBJETOS[zc].exclusivo = true;
    }
    // Policies 187–188: ÚNICOS tab and consumable slot, price 250, cap 20,
    // equipable price curve. Soul Badge (desde 5), same as Heavy-Duty Boots.
    agregar(187, 188, "cristal", 250, 5);
    OBJETOS[187].precioComo = "equipable";
    OBJETOS[188].precioComo = "equipable";
    // Z crystals and policies fit both slots (berry and item), one of each kind per Pokémon
    for (var un = 137; un <= 160; un++) OBJETOS[un].unico = "cristal";
    OBJETOS[187].unico = "seguro";
    OBJETOS[188].unico = "seguro";
    // Neither the two Tera items together, not even on two Pokémon of a team (clashInTeam). They still fit only their slot,
    // except on MissingNo.
    OBJETOS[135].unico = "tera";
    OBJETOS[136].unico = "tera";
    // Consumibles 161–186: herbs 50 from badge 2, seeds 50 from badge 4, gems 75 from badge 6.
    // Herbs and seeds are cultivable.
    agregar(161, 164, "consumible", 50, 2);
    agregar(165, 168, "consumible", 50, 4);
    agregar(169, 186, "consumible", 75, 6);
    for (var ci = 161; ci <= 186; ci++) OBJETOS[ci].max = 99;
    for (var cu = 161; cu <= 168; cu++) OBJETOS[cu].cultivable = true;
    // Mega stone -> species (118-120 are exclusives; the new ones go in 126-133)
    MEGAPIEDRA_DE = {
      103: 3, 104: 6, 105: 6, 106: 9, 107: 15, 108: 18, 109: 65, 110: 80, 111: 94, 112: 115,
      113: 127, 114: 130, 115: 142, 116: 150, 117: 150,
      126: 208, 127: 212, 128: 26, 129: 26, 130: 36, 131: 71, 132: 121, 133: 149
    };
  })();
  // Fixed ids of Dynamax / Tera (catalog)
  var ID_BANDA_DINAMAX = 134;
  var ID_TERALITO = 135; // first type (teraNatural)
  var ID_ORBE_TERA = 136; // second type (teraAstral)
  // Mega stones of a species (only the Kanto one: regional forms do not mega evolve)
  function piedrasDeMega(dex) {
    return Object.keys(MEGAPIEDRA_DE).filter(function (id) { return MEGAPIEDRA_DE[id] === dex; });
  }
  function esMegapiedra(id) {
    return !!(id && OBJETOS[id] && OBJETOS[id].mega);
  }
  // Kanto species with a Gigamax form (megas.js, GIGAMAX): with the Dynamax Band they take it
  var GIGAMAX_DE = { 3: 1, 6: 1, 9: 1, 12: 1, 25: 1, 52: 1, 68: 1, 94: 1, 99: 1, 131: 1, 133: 1, 143: 1 };
  function tieneBandaDinamax(lista) {
    return (lista || []).some(function (m) { return m && m.equipable === ID_BANDA_DINAMAX; });
  }
  // Berries, consumables and crystals no longer rise with each purchase (they are used up and bought
  // over and over). Equipables, policies (precioComo equipable) and evolution items still rise. Client copy: pS in index.js.
  var PASO_PRECIO = { baya: { paso: 0, tope: 1 }, consumible: { paso: 0, tope: 1 }, cristal: { paso: 0, tope: 1 }, equipable: { paso: 0.25, tope: 2 }, evolucion: { paso: 0.25, tope: 2 }, pocion: { paso: 0, tope: 1 } };
  // Potions: the HP (in %) they leave a Pokémon with, between gym battles; no use to one that already has that much
  var CURA_POCION = { 99: 50, 100: 75, 101: 100 };
  var MAX_POR_OBJETO = 20;
  var MAX_POR_BAYA = 99;
  function topeInventario(id) {
    var o = OBJETOS[id];
    if (o && o.max != null) return o.max;
    return o && (o.clase === "baya" || o.clase === "consumible") ? MAX_POR_BAYA : MAX_POR_OBJETO;
  }
  function esSlotBaya(clase) {
    return clase === "baya" || clase === "consumible" || clase === "cristal";
  }
  // Whether an item fits a member's slot: campo "baya" (berries, consumables, crystals, policies) or "objeto"
  // (held items, crystals, policies). dex: MissingNo. (1000) holds any of them in either slot
  function cabeEnCampo(id, campo, dex) {
    var o = OBJETOS[id];
    if (!o) return false;
    var enBaya = esSlotBaya(o.clase), enObjeto = o.clase === "equipable" || o.clase === "cristal";
    return dex === 1000 ? enBaya || enObjeto : campo === "baya" ? enBaya : enObjeto;
  }
  function otroCampo(campo) { return campo === "baya" ? "objeto" : "baya"; }
  // Fits next to what the other slot holds: never the same item twice, two Z crystals, two policies or two Tera items
  function cabeJuntoA(id, otroId) {
    var a = OBJETOS[id], b = OBJETOS[otroId];
    return !a || !b || (a !== b && !(a.unico && a.unico === b.unico));
  }
  // The two Tera items count as one for the whole team: whether these two cannot be in the same one. The same id twice is not
  // a clash (there is only one of each; the training rival has more)
  function clashInTeam(id, otherId) {
    var a = OBJETOS[id], b = OBJETOS[otherId];
    return !!a && !!b && a !== b && a.unico === "tera" && b.unico === "tera";
  }
  // Leaves one kind of Tera item in a team: the first of the list that holds one keeps it, the others lose theirs.
  // list: objects with the two slots (fields: how they are called there), a fight's members or a team's sets
  function dropTeamClashes(list, fields) {
    var kept = null;
    (list || []).forEach(function (x) {
      if (x) fields.forEach(function (f) {
        if (!OBJETOS[x[f]] || OBJETOS[x[f]].unico !== "tera") return;
        if (kept === null) kept = x[f];
        else if (clashInTeam(x[f], kept)) x[f] = null;
      });
    });
  }
  // The slots of a member where this item can be, its usual one first (a crystal or a policy fits both; MissingNo.
  // holds anything in either)
  function camposDe(id) {
    var o = OBJETOS[id];
    if (!o) return [];
    return esSlotBaya(o.clase) ? ["baya", "objeto"] : o.clase === "equipable" ? ["objeto", "baya"] : [];
  }
  function esCristalZ(id) {
    var o = OBJETOS[id];
    return !!(o && o.clase === "cristal");
  }
  function seCultiva(id) {
    var o = OBJETOS[id];
    return !!(o && (o.clase === "baya" || o.cultivable));
  }
  var PRECIO_SHINY = 1000;
  // Ticket 150 → 100 and Repel 250 → 150. The ticket price is also in end-summary.js
  // (boletoEnMarket, used by the client for the «next price» line).
  var PRECIO_BOLETO = 100;
  // Repel: fixed price, no badge, no cap. It is spent on its own in the Safari, one per pull while
  // there are any (a 10-pull uses up to 10), and each one makes that pull a species that is useful to you.
  var PRECIO_REPELENTE = 150;
  var PRECIO_SUPERREPELENTE = 250;
  // Most rare candies, tickets or repels one purchase can take (the shop's amount field has 5 digits)
  var CANTIDAD_MAX = 99999;
  var PIEDRA_DE = { 80: "fuego", 81: "agua", 82: "trueno", 83: "hoja", 84: "luna", 86: "sol", 87: "alba", 88: "hielo", 89: "rey", 90: "metal", 91: "escama", 92: "mejora", 93: "cascabel", 94: "protector", 95: "electrizador", 96: "magmatizador", 97: "disco", 98: "negro" };
  var ID_CABLE = 85;
  function precioObjeto(id, compras) {
    var o = OBJETOS[id];
    // Stock 1 (species exclusives + Tera…): fixed price, it does not rise with purchases
    if (o.max === 1) return o.precio;
    var p = PASO_PRECIO[o.precioComo || o.clase];
    return Math.round(o.precio * Math.min(p.tope, 1 + p.paso * Math.max(0, compras)) / 5) * 5;
  }

  // Game clock: the day starts at 9 UTC (resets the paid route battles of the day)
  var BASE_RELOJ = Date.UTC(2026, 0, 1, 9);

  function diaActual() { return Math.max(0, Math.floor((Date.now() - BASE_RELOJ) / 864e5)); }
  // Ditto only learns Transform and Tackle (the Pokédex shows 4, index fO). Those from
  // older profiles had Charm, Sweet Kiss and Substitute: they are changed on load.
  function movsDitto() {
    return ["transform", "tackle"].filter(function (m) { return MOV_ID[m]; });
  }
  // Natures, EV and friendship (nature-data.js): every Pokémon of a collection has a nature (rolled once and saved, so
  // it does not change on reloading), its EV (0 until it earns them) and its friendship (it starts at 1). Invalid data
  // is repaired the same way. Returns whether something changed. New Pokémon (Safari, eggs, legendaries...) get theirs
  // on the next save.
  function completarEvNat(coleccion) {
    var N = window.__PR_NATURALEZAS;
    if (!N || !Array.isArray(coleccion)) return false;
    var cambio = false;
    coleccion.forEach(function (m) {
      if (!m || typeof m !== "object") return;
      if (!N.valida(m.naturaleza)) { m.naturaleza = N.azar(); cambio = true; }
      if (!N.evValido(m.ev)) { m.ev = N.vacio(); cambio = true; }
      if (!N.validFriendship(m.friendship)) { m.friendship = 1; cambio = true; }
    });
    return cambio;
  }

  function arreglarDittos(coleccion) {
    var ids = movsDitto().map(function (m) { return MOV_ID[m]; });
    var cambio = false;
    (coleccion || []).forEach(function (m) {
      if (!m || m.dex !== 132 || !Array.isArray(m.movimientos)) return;
      if (m.movimientos.length && m.movimientos.every(function (id) { return ids.indexOf(id) !== -1; })) return;
      m.movimientos = ids.slice();
      cambio = true;
    });
    return cambio;
  }

  function huecosAbiertos(nivel) {
    var n = 0;
    for (var i = 0; i < NIVELES_HUECO.length; i++) if (NIVELES_HUECO[i] <= nivel) n++;
    return Math.min(4, n);
  }
  // What opens with a badge (shop items, lab, training) is open from the start in NEW GAME +
  function abiertoPorMedalla(progreso, medalla) {
    return !!progreso && (progreso.newGamePlus > 0 || !!(progreso.medallas & (1 << (medalla - 1))));
  }
  function medallasDe(progreso) {
    var n = 0, m = progreso ? progreso.medallas : 0;
    while (n < 13 && (m & (1 << n))) n++;
    return n;
  }
  // Evolutionary stage: 1 base, 2 second, 3 third. Species with no evolution (Snorlax, Lapras,
  // Ditto...) count as 3 because of their power level. Kanto only: Johto pre-evolutions
  // (Pichu, Elekid...) do not count
  var DE_QUIEN_EVOLUCIONA = {};
  var EVOLUCIONAN = {};
  for (var de in EVOLUCIONA) {
    if (Number(de) > ULTIMO_DE_KANTO) continue;
    EVOLUCIONA[de].forEach(function (ev) {
      if (ev.a > ULTIMO_DE_KANTO) return;
      DE_QUIEN_EVOLUCIONA[ev.a] = Number(de);
      EVOLUCIONAN[de] = true;
    });
  }
  // Evolutions from other regions of Kanto Pokémon (Steelix, Magnezone, Sylveon...): they enter
  // route and defense rivals. Their stage comes from the pre-evolution, so the weight of
  // the Kanto ones does not change (Onix still counts as 3). Babies only come from the daycare
  var EVOLUCIONES_EXTRA = ((window.__PR_MISIONES && window.__PR_MISIONES.especies.evolucionesNuevas) || []).slice();
  var PREVIA_EXTRA = {};
  for (var dd in EVOLUCIONA) EVOLUCIONA[dd].forEach(function (ev) {
    if (EVOLUCIONES_EXTRA.indexOf(ev.a) !== -1) PREVIA_EXTRA[ev.a] = Number(dd);
  });
  function especiesDeRival() {
    var lista = [];
    for (var d = 1; d <= ULTIMO_DE_KANTO; d++) lista.push(d);
    return lista.concat(EVOLUCIONES_EXTRA);
  }
  // Minimum level at which a rival can have that species: its evolution's (Magneton 30) or,
  // if it evolves by stone or trade, 10 more than the previous stage with a floor of 20 (Raichu 20,
  // Gengar 35, Magnezone 40). This way a level-7 Magneton does not appear. Applies to regional forms.
  // Babies (Pichu, Elekid…) do not count as a previous stage: Pikachu and Electabuzz are base in Kanto
  var BEBES_RIVAL = (window.__PR_MISIONES && window.__PR_MISIONES.especies.bebes) || [];
  var PREVIA_DE = {};
  for (var pd in EVOLUCIONA) EVOLUCIONA[pd].forEach(function (ev) {
    if (BEBES_RIVAL.indexOf(Number(pd)) !== -1) return;
    if (PREVIA_DE[ev.a] === undefined) PREVIA_DE[ev.a] = { de: Number(pd), nivel: ev.nivel };
  });
  var NIVEL_MIN_ESPECIE = {};
  function nivelMinimoDeEspecie(dex, profundidad) {
    if (NIVEL_MIN_ESPECIE[dex] !== undefined) return NIVEL_MIN_ESPECIE[dex];
    var p = PREVIA_DE[dex];
    var n = 1;
    if (p && (profundidad || 0) < 4) {
      var antes = nivelMinimoDeEspecie(p.de, (profundidad || 0) + 1);
      n = p.nivel ? Math.max(p.nivel, antes) : Math.max(antes + 10, 20);
    } else if (!p && dex > 1000 && dex < 7000) {
      // Regional form without its own rule (Galarian Weezing): its Kanto species'
      n = nivelMinimoDeEspecie(dex % 1000, (profundidad || 0) + 1);
    }
    return (NIVEL_MIN_ESPECIE[dex] = n);
  }
  function etapaEvolutiva(dex) {
    // Regional forms (1xxx-6xxx): the stage of their Kanto species (Alolan Raichu = 2)
    if (dex > 1000 && dex < 7000) return etapaEvolutiva(dex % 1000);
    if (KANTO_DE_CONVERGENTE[dex]) return etapaEvolutiva(KANTO_DE_CONVERGENTE[dex]);
    if (dex > ULTIMO_DE_KANTO) {
      var previa = PREVIA_EXTRA[dex];
      if (!previa || (previa > ULTIMO_DE_KANTO && !PREVIA_EXTRA[previa])) return 3;
      return Math.min(3, etapaEvolutiva(previa) + 1);
    }
    if (!DE_QUIEN_EVOLUCIONA[dex] && !EVOLUCIONAN[dex]) return 3;
    var n = 1;
    while (DE_QUIEN_EVOLUCIONA[dex]) { dex = DE_QUIEN_EVOLUCIONA[dex]; n++; }
    return Math.min(3, n);
  }
  // Item or berry that suits the Pokémon (more or less): resist berries only for types that
  // hit it super effectively, type items only for the types of its attacks, Band or Specs depending on
  // whether it hits physical or special, Mineral if it still evolves, Choice only with a single attack.
  // General ones always come out, with less weight. medallas: only the already unlocked ones (null, all).
  var TIPOS_ORDEN = ["normal", "fire", "water", "electric", "grass", "ice", "fighting", "poison", "ground",
    "flying", "psychic", "bug", "rock", "ghost", "dragon", "dark", "steel", "fairy"];
  var DE_CRITICO = { slash: 1, "night-slash": 1, "stone-edge": 1, "cross-chop": 1, crabhammer: 1, "karate-chop": 1,
    "razor-leaf": 1, "leaf-blade": 1, "air-cutter": 1, "psycho-cut": 1, "shadow-claw": 1, "cross-poison": 1,
    "drill-run": 1, "aeroblast": 1, "sky-attack": 1, "poison-tail": 1, "blaze-kick": 1, "spacial-rend": 1 };
  // Same slow wind-ups as Quick Draw / Power Herb (battle-passives CARGA_LENTA)
  var CARGA_LENTA_IA = {
    earthquake: 1, "ice-beam": 1, psychic: 1, superpower: 1, "power-whip": 1, blizzard: 1,
    "earth-power": 1, slam: 1, extrasensory: 1, "dynamic-punch": 1, "cross-chop": 1,
    "hydro-pump": 1, aeroblast: 1, "zap-cannon": 1, "solar-beam": 1, thunder: 1,
    "hyper-beam": 1, thunderbolt: 1, "pika-papow": 1, "seismic-toss": 1, "focus-punch": 1, "mega-punch": 1,
    "dizzy-punch": 1, "super-fang": 1, "sky-attack": 1, kinesis: 1, "mega-kick": 1,
    "hydro-cannon": 1, "frenzy-plant": 1, "blast-burn": 1, "rock-wrecker": 1, "roar-of-time": 1,
    eruption: 1, "seed-flare": 1, "future-sight": 1, overheat: 1, "luster-purge": 1,
    "psycho-boost": 1, "wood-hammer": 1, judgment: 1, "water-spout": 1, "dark-void": 1,
    "leaf-storm": 1, "draco-meteor": 1, "steel-beam": 1, guillotine: 1, fissure: 1,
    "sheer-cold": 1, memento: 1, "healing-wish": 1, "final-gambit": 1
  };
  var MOV_DE_SEMILLA = { 165: "electric-terrain", 166: "grassy-terrain", 167: "mist", 168: "psychic-terrain" };
  // Surge abilities that plant the field on entry (grassy / psychic have no surge in this roster)
  var HABILIDAD_DE_SEMILLA = { 165: "electric-surge", 167: "misty-surge" };
  // Berry-slot weights. Berries sit around 1–2 (a 4× resist berry is 8). Herbs stay under that.
  // A seed, when the Pokémon can set that field, weighs like a normal berry. Gems and Z crystals
  // only enter in title defense and tournaments, one each, in the same range — not a separate roll.
  var PESO_HIERBA = 0.35;
  var PESO_HIERBA_PODER = 0.6;
  var PESO_SEMILLA = 1.4;
  var PESO_GEMA = 0.45;
  var PESO_GEMA_STAB = 0.8;
  var PESO_CRISTAL = 0.7;
  var PESO_CRISTAL_EX = 1.1;
  // Boots and both policies: always in the draw, lighter than a herb. They rarely pay off.
  var PESO_RARO = 0.15;
  // Z crystals (tournament / title defense only), in the same draw as the berry slot
  var CRISTAL_Z_TIPO = {
    normal: 137, fire: 138, water: 139, grass: 140, electric: 141, ice: 142, fighting: 143, poison: 144,
    ground: 145, flying: 146, psychic: 147, bug: 148, rock: 149, ghost: 150, dragon: 151, dark: 152,
    steel: 153, fairy: 154
  };
  var CRISTAL_Z_EX = [
    { id: 155, key: "pikachu", move: "volt-tackle" },
    { id: 156, key: "pikachu", move: "thunderbolt" },
    { id: 157, key: "raichu-alola", move: "thunderbolt" },
    { id: 158, key: "mew", move: "psychic" },
    { id: 159, key: "eevee", move: "last-resort" },
    { id: 160, key: "snorlax", move: "giga-impact" }
  ];
  function objetoAcorde(manifest, clase, dex, key, movimientos, medallas, opts) {
    var p = key && manifest && manifest.pokemon[key];
    var fichas = (manifest && manifest.movimientos) || {};
    var ef = (manifest && manifest.efectividad) || {};
    var tipos = (p && p.tipos) || [];
    // Each one with the type it will have in battle (Raging Bull, Hidden Power)
    var movs = (movimientos || []).map(function (m) {
      return Object.assign({}, fichas[m], { tipo: window.__PR_PASIVAS_COMBATE.typeBeforeBattle(m, key, tipos, movimientos, fichas) });
    });
    // Natural Gift needs a real berry in the berry slot: no herb, seed, gem nor crystal
    var onlyBerry = clase === "baya" && (movimientos || []).indexOf("natural-gift") !== -1;
    var danos = movs.filter(function (f) { return f.clase !== "estado" && f.poder > 0; });
    var fis = danos.filter(function (f) { return f.clase === "fisico"; }).length;
    var esp = danos.length - fis;
    var pesos = {};
    function sumar(id, peso) {
      var o = OBJETOS[id];
      if (!o || o.mega || o.exclusivo || !(peso > 0)) return;
      // Berry slot: berries + herbs + seeds. Gems only when opts.gemas (same sumar, they are not exclusivos).
      if (clase === "baya") {
        if (o.clase !== "baya" && (onlyBerry || o.clase !== "consumible")) return;
      } else if (o.clase !== clase) return;
      if (medallas != null && (o.desde || 0) > medallas) return;
      pesos[id] = (pesos[id] || 0) + peso;
    }
    function sumarCristal(id, peso) {
      var o = OBJETOS[id];
      if (!o || o.clase !== "cristal" || !(peso > 0) || onlyBerry) return;
      if (medallas != null && (o.desde || 0) > medallas) return;
      pesos[id] = (pesos[id] || 0) + peso;
    }
    function puedePlantar(sid) {
      var mov = MOV_DE_SEMILLA[sid];
      if (mov && (movimientos || []).indexOf(mov) !== -1) return true;
      var hab = HABILIDAD_DE_SEMILLA[sid];
      if (!hab) return false;
      var puesta = opts && opts.pasiva;
      if (puesta) return puesta === hab;
      var P = window.__PR_PASIVAS;
      var lista = P && P.deEspecie ? P.deEspecie(dex) : [];
      return lista.indexOf(hab) !== -1;
    }
    function contra(t) {
      var x = 1;
      tipos.forEach(function (d) { x *= ((ef[t] || {})[d] != null ? ef[t][d] : 1); });
      return x;
    }
    if (clase === "baya") {
      for (var i = 1; i < TIPOS_ORDEN.length; i++) {
        var x = contra(TIPOS_ORDEN[i]);
        if (x > 1) sumar(3 + i, x >= 4 ? 8 : 4);
      }
      if (contra("normal") > 0) sumar(24, 0.6);
      sumar(1, 2); sumar(21, 1); sumar(2, 1.5);
      sumar(3, danos.length >= 2 ? 1.5 : 0.5);
      sumar(22, 1); sumar(23, danos.length >= 2 ? 1 : 0.5);
      sumar(25, 1); sumar(26, 1);
      // Herbs: random, lighter than any berry. Power Herb only if a long wind-up can use it.
      sumar(161, PESO_HIERBA);
      sumar(162, PESO_HIERBA);
      sumar(164, PESO_HIERBA);
      if ((movimientos || []).some(function (m) { return !!CARGA_LENTA_IA[m]; })) sumar(163, PESO_HIERBA_PODER);
      [165, 166, 167, 168].forEach(function (sid) {
        if (puedePlantar(sid)) sumar(sid, PESO_SEMILLA);
      });
      if (opts && opts.gemas) {
        var mejorGema = null, pesoGema = 0;
        danos.forEach(function (f) {
          if (!f.tipo) return;
          var ti = TIPOS_ORDEN.indexOf(f.tipo);
          if (ti < 0) return;
          var p = tipos.indexOf(f.tipo) !== -1 ? PESO_GEMA_STAB : PESO_GEMA;
          if (p > pesoGema) { pesoGema = p; mejorGema = 169 + ti; }
        });
        if (mejorGema) sumar(mejorGema, pesoGema);
      }
      // Policies sit in the berry slot but their class is cristal, so sumar() skips them.
      sumarCristal(187, PESO_RARO);
      sumarCristal(188, PESO_RARO);
      if (opts && opts.cristales) {
        var exZ = null;
        CRISTAL_Z_EX.forEach(function (ex) {
          if (key === ex.key && (movimientos || []).indexOf(ex.move) !== -1) exZ = ex.id;
        });
        if (exZ) sumarCristal(exZ, PESO_CRISTAL_EX);
        else {
          var cuentaT = {}, mejorT = null, nT = 0;
          movs.forEach(function (f, i) {
            var tipo = window.__PR_Z.crystalType(movimientos[i], f.tipo);
            if (!tipo || !CRISTAL_Z_TIPO[tipo]) return;
            cuentaT[tipo] = (cuentaT[tipo] || 0) + 1;
            if (cuentaT[tipo] > nT) { nT = cuentaT[tipo]; mejorT = tipo; }
          });
          if (mejorT) sumarCristal(CRISTAL_Z_TIPO[mejorT], PESO_CRISTAL);
        }
      }
    } else {
      danos.forEach(function (f) {
        var t = TIPOS_ORDEN.indexOf(f.tipo);
        if (t >= 0) sumar(50 + t, tipos.indexOf(f.tipo) !== -1 ? 3 : 1.5);
      });
      if (fis >= 2 && fis >= esp) sumar(41, 3);
      if (esp >= 2 && esp >= fis) sumar(42, 3);
      if (danos.length >= 2) { sumar(46, 1.5); sumar(47, 2); }
      if ((EVOLUCIONA[dex] || []).length) sumar(40, 5);
      if ((movimientos || []).some(function (m) { return DE_CRITICO[m]; })) sumar(49, 2);
      if (fis >= 1) sumar(68, 1.5);
      if ((movimientos || []).length === 1) {
        sumar(71, 2);
        if (fis) sumar(72, 3);
        if (esp) sumar(73, 3);
      }
      sumar(43, 2); sumar(45, 1.5); sumar(44, 1.5); sumar(48, 1); sumar(69, 1); sumar(70, PESO_RARO);
    }
    var ids = Object.keys(pesos);
    if (!ids.length) return null;
    var total = ids.reduce(function (s, id) { return s + pesos[id]; }, 0);
    var r = Math.random() * total;
    for (var k = 0; k < ids.length; k++) {
      r -= pesos[ids[k]];
      if (r <= 0) return Number(ids[k]);
    }
    return Number(ids[ids.length - 1]);
  }
  // Species-exclusive item (Light Ball, Thick Club, Leek): like the mega stone,
  // half of the time it carries it instead of the one it got. medallas: null in the defense
  var EXCLUSIVO_DE = { 25: 119, 104: 118, 105: 118, 1105: 118, 83: 120, 2083: 120, 865: 120, 113: 121, 132: [122, 123] };
  function conExclusivo(m, dex, medallas) {
    var id = EXCLUSIVO_DE[dex];
    if (Array.isArray(id)) id = id[(Math.random() * id.length) | 0];
    var o = id && OBJETOS[id];
    if (!o || (medallas != null && (o.desde || 0) > medallas)) return;
    if (Math.random() < DEFENSA.chanceMega) m.equipable = id;
  }
  // A seed that depends on a surge ability only works if that ability is the one they bring.
  // Terrain moves already plant the field, so those do not overwrite a written passive.
  function fijarCampoDeSemilla(m, dex) {
    if (!m || !m.baya) return;
    var hab = HABILIDAD_DE_SEMILLA[m.baya];
    if (!hab) return;
    var mov = MOV_DE_SEMILLA[m.baya];
    if (mov && (m.movimientos || []).indexOf(mov) !== -1) return;
    if (m.pasiva && m.pasiva !== hab) return;
    var P = window.__PR_PASIVAS;
    var lista = P && P.deEspecie ? P.deEspecie(dex) : [];
    if (lista.indexOf(hab) === -1) return;
    m.pasiva = hab;
  }
  function azarDeClase(clase) {
    var ids = Object.keys(OBJETOS).filter(function (id) { return OBJETOS[id].clase === clase && !OBJETOS[id].mega && !OBJETOS[id].exclusivo; });
    return ids.length ? Number(ids[(Math.random() * ids.length) | 0]) : null;
  }
  // Floor / stands of the background of the screens that follow the battle (arena-background.js)
  // publico: how full the stands are, 0..1 (false = empty)
  function fondoDePantalla(como, valor, publico) {
    if (!window.__PR_FONDO) return;
    if (publico !== undefined) window.__PR_FONDO.publico(publico);
    window.__PR_FONDO[como](valor, publico);
  }
  // How full the stands are (0..1) in each kind of battle; stadium-art.js seats that many people. Training,
  // legendaries, paradoxes and events against a lone Pokémon: empty (the hero is alone)
  var PUBLICO = {
    ruta: 0.10,
    evento: 0.05,
    gimnasioPrimero: 0.20,
    gimnasioUltimo: 0.60,
    liga: [0.80, 0.90],
    lider: 0.20,
    torneo: [0.60, 1],
    defensa: [0.80, 1],
    red: [0.50, 0.80],
  };
  function publicoEntre(rango) { return rango[0] + Math.random() * (rango[1] - rango[0]); }
  // Gyms grow with the stage (1 to 8) and their leader always has more people; the Elite Four (9 to 12) is a range,
  // the champion (13, the final) is full
  function publicoDeEtapa(etapa, id) {
    if (etapa >= 13) return 1;
    if (etapa >= 9) return publicoEntre(PUBLICO.liga);
    var base = PUBLICO.gimnasioPrimero + (Math.max(1, etapa) - 1) * (PUBLICO.gimnasioUltimo - PUBLICO.gimnasioPrimero) / 7;
    return Math.min(1, base + (esLider(id) ? PUBLICO.lider : 0));
  }
  // The leader is the last trainer of its stage
  function esLider(id) {
    var t = ENTRENADORES[id], etapa = t ? POR_ETAPA[t.etapa] || [] : [];
    return !!t && etapa[etapa.length - 1] === id;
  }
  // What the stadium's big screen says after the logo (stadiumScreen in the language files); none in events and
  // legendaries
  function cartelDeEtapa(id) {
    var t = ENTRENADORES[id];
    if (!t) return undefined;
    return t.etapa >= 13 ? "final" : t.etapa >= 9 ? "altoMando" : esLider(id) ? "medalla" : "gimnasio";
  }
  // The other screens: as full as the profile's progress (medals), the champion's full
  function publicoDelPerfil(progreso) {
    var m = medallasDe(progreso);
    if (m >= 13) return 1;
    if (m >= 8) return PUBLICO.liga[0] + (m - 8) * (PUBLICO.liga[1] - PUBLICO.liga[0]) / 4;
    return PUBLICO.ruta + m * (PUBLICO.gimnasioUltimo - PUBLICO.ruta) / 8;
  }
  function topeActual(progreso) { return TOPES[medallasDe(progreso)] || 100; }
  // Start modes, by how many starters you pick: 1 (CLASSIC), 2 (QUICK: one slot ahead) or 3 (DIRECT: every slot from the
  // start). A profile from before they existed is CLASSIC
  function startersOf(x) {
    var n = x ? Number(x.starters) : 0;
    return n === 2 || n === 3 ? n : 1;
  }
  function topeEquipo(progreso) {
    var n = startersOf(progreso);
    if (n === 3) return EQUIPO.maximo;
    return Math.min(EQUIPO.maximo, EQUIPO.inicial + n - 1 + Math.floor(medallasDe(progreso) / EQUIPO.medallasPorLugar));
  }
  // How many a trainer brings out. The roster in datos is not touched: only those that come out are trimmed
  // (the first N). Leaders (last of their stage): your cap, +1 on even stages (Misty, Erika,
  // Sabrina, Giovanni) and 6 from the league on. Gym trainers: never more than your cap (they have
  // 3 on purpose for post-league modes; without badges they cannot get a numerical advantage on you).
  function cuantosSaca(id, progreso) {
    var t = ENTRENADORES[id];
    if (!t) return 0;
    var etapa = POR_ETAPA[t.etapa] || [];
    var total = t.equipo.length;
    var tope = topeEquipo(progreso);
    if (etapa[etapa.length - 1] !== id) return Math.min(total, tope);
    if (t.etapa > 8) return Math.min(total, EQUIPO.maximo);
    return Math.min(total, tope + (t.etapa % 2 === 0 ? 1 : 0));
  }
  function azarId(largo) {
    var abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    var bytes = new Uint8Array(largo);
    crypto.getRandomValues(bytes);
    var s = "";
    for (var i = 0; i < largo; i++) s += abc[bytes[i] % 64];
    return s;
  }
  function tokenDe(nombre) {
    var payload = btoa(JSON.stringify({ sub: nombre })).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return "e30." + payload + ".local";
  }

  // ---------- Profile state (the "server") ----------

  var CLAVE_HARDCORE = "pr.hardcore";
  // Start mode (startersOf), saved on creation like the hardcore flag
  var STARTERS_KEY = "pr.starters";
  function savedStarters(nombre) {
    try { return startersOf({ starters: g0.call(real, PREFIJO + nombre + ":" + STARTERS_KEY) }); } catch (err) { return 1; }
  }

  function estadoInicial(apodo, hardcore, starters) {
    return {
      v: 1,
      apodo: apodo,
      hardcore: !!hardcore,
      starters: startersOf({ starters: starters }),
      marcas: [],
      progreso: null,
      coleccion: [],
      equipos: null,
      misEquipos: null,
      inventario: [],
      combates: 0,
      evoluciones: 0,
      legendarios: {},
      market: { boleto: 0, caramelo: 0, objetos: {}, seguroMovido: true },
      dia: diaActual(),
      reclamadas: [],
      // Accumulated mission counters (datos-misiones.js)
      stats: { victorias: 0, eficaces: 0, liderSinEvolucionar: 0, tiradas: 0, intercambios: 0, crianzas: 0, levelUps: 0 },
      // ACCOUNT SUMMARY: when it was created and the time played (ms)
      creado: Date.now(),
      tiempoJugado: 0,
    };
  }

  // Time played: counted in memory once a minute while the game is visible (a longer gap is a sleeping computer and
  // does not count) and added to the profile on each save, so it adds no writes; hiding the game saves it
  var jugado = { pendiente: 0, ultimo: Date.now(), servidor: null };
  function contarJugado() {
    var ahora = Date.now();
    var d = ahora - jugado.ultimo;
    jugado.ultimo = ahora;
    if (document.visibilityState === "visible" && d > 0 && d < 5 * 60000) jugado.pendiente += d;
  }
  setInterval(contarJugado, 60000);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") { jugado.ultimo = Date.now(); return; }
    contarJugado();
    if (jugado.servidor && jugado.pendiente) jugado.servidor.guardar();
  });
  window.addEventListener("pagehide", function () {
    contarJugado();
    if (jugado.servidor && jugado.pendiente) jugado.servidor.guardar();
  });
  function sumarJugado(e) {
    contarJugado();
    if (!jugado.pendiente || !e) return;
    e.tiempoJugado = (e.tiempoJugado || 0) + jugado.pendiente;
    jugado.pendiente = 0;
  }

  function ServidorLocal(nombre) {
    this.nombre = nombre;
    this.clave = PREFIJO + nombre + ":" + CLAVE_SERVIDOR;
    this.estado = this.cargar();
    var servidor = this;
    // The time counted so far was another profile's (or before logging in): it starts again here
    contarJugado();
    jugado.pendiente = 0;
    jugado.servidor = this;
    // Older profiles: their creation date is the first time they open in this version
    if (this.estado.progreso && !this.estado.creado) { this.estado.creado = Date.now(); this.guardar(); }
    window.__PR_RESUMEN_SERVIDOR = function () { return servidor.resumenCuenta(); };
    window.__PR_SALON_SERVIDOR = function () { return servidor.salonDeLaFama(); };
    window.__PR_SALON_BORRAR = function (fecha) { return servidor.borrarDelSalon(fecha); };
    window.__PR_PUBLICO_PERFIL = function () { return publicoDelPerfil(servidor.estado && servidor.estado.progreso); };
    // Each team gets its own set (attacks + items) for each Pokémon: a copy of the one it has now
    // Passives (pasivas.js): Pokémon from older profiles get a random one
    if (window.__PR_PASIVAS && window.__PR_PASIVAS.completarTodos(this.estado.coleccion)) this.guardar();
    // (after the passives, so the sets also copy them) and the active team's set is loaded
    // (saved always: it may have created sets that must not change on the next load)
    if (this.estado.progreso) { activarEquipo(this.estado); this.guardar(); }
    var rivalEntreno = this.estado.entrenamiento && this.estado.entrenamiento.rival;
    if (arreglarDittos(this.estado.coleccion) | arreglarDittos(rivalEntreno && rivalEntreno.coleccion)) this.guardar();
    if (completarEvNat(this.estado.coleccion) | completarEvNat(rivalEntreno && rivalEntreno.coleccion)) this.guardar();
    this.arranques = {};
    this.manifest = null;
    this.cargandoManifest = null;
  }

  ServidorLocal.prototype.cargar = function () {
    // NEW GAME +: the profile before it, kept aside until the new one loads (nuevaPartidaPlus)
    var claveRespaldo = PREFIJO_RESPALDO_NG + this.nombre;
    try {
      var crudo = g0.call(real, this.clave);
      var e = null;
      try { e = crudo ? this.leer(crudo) : null; } catch (err) { e = null; }
      var respaldo = null;
      try { respaldo = g0.call(real, claveRespaldo); } catch (err) { respaldo = null; }
      if (respaldo !== null) {
        // The new one did not load: the old profile comes back as it was
        if (!e) { crudo = respaldo; e = this.leer(crudo); if (e) s0.call(real, this.clave, crudo); }
        r0.call(real, claveRespaldo);
      }
      if (e) {
        // The encounter in progress (gym or League) is kept when closing the game: it is only cut on
        // losing or abandoning a battle (cerrarPelea / historiaAbandono)
        this.crudo = crudo;
        // Hardcore: immutable flag (separate key on creation + copy in the save)
        if (!e.hardcore) {
          try {
            if (g0.call(real, PREFIJO + this.nombre + ":" + CLAVE_HARDCORE) === "1") e.hardcore = true;
          } catch (err) { /* no storage */ }
        }
        if (!e.starters) e.starters = savedStarters(this.nombre);
        return e;
      }
    } catch (e) { /* corrupt: it is recreated */ }
    var hc = false;
    try { hc = g0.call(real, PREFIJO + this.nombre + ":" + CLAVE_HARDCORE) === "1"; } catch (err) { /* no storage */ }
    // The name shown starts as the one typed when the profile was created (entrar), not its key
    var apodo = null;
    try { apodo = g0.call(real, PREFIJO + this.nombre + ":poketournament.apodo"); } catch (err) { /* no storage */ }
    return estadoInicial(apodo || this.nombre, hc, savedStarters(this.nombre));
  };

  // NEW GAME + (gold button in the top bar, index.js PRngPlus), as champion and outside a gym or challenge: the profile
  // starts again as a new one that skips the tutorial and the starter. It keeps only the first Pokémon of the active team
  // as it is (items, attacks, passives, nature, EV, shiny) but back at level 5, plus what is the account's: Pokédex,
  // claimed missions and achievements (the unclaimed ones and their counters start again), unlocked trainers and
  // arenas, marks, hardcore and the start mode (its slots; it still begins with one Pokémon). Everything else (badges, gold, items, the rest of the collection, events, legendaries,
  // lab...) is lost. progreso.newGamePlus counts the rounds: +1 CPU skill each (game-rules.js), and the lab, training
  // and shop items open from the start. The other keys of the profile (network rooms, blocked players, settings) stay.
  ServidorLocal.prototype.puedeNuevaPartidaPlus = function () {
    var e = this.real || this.estado;
    return !!(e && e.progreso && !e.run && medallasDe(e.progreso) >= 13);
  };
  ServidorLocal.prototype.inicialNuevaPartidaPlus = function () {
    var e = this.real || this.estado;
    var eq = equipoActivoDe(e);
    var slot = eq && (eq.lugares || [])[0];
    return slot === undefined ? null : miembroPorSlot(e, slot);
  };
  ServidorLocal.prototype.nuevaPartidaPlus = function () {
    if (this.real) this.editarRival(false);
    var e = this.estado;
    if (!this.puedeNuevaPartidaPlus()) return false;
    var m = this.inicialNuevaPartidaPlus();
    if (!m) return false;
    var nuevo = estadoInicial(e.apodo, e.hardcore, e.starters);
    sumarJugado(e);
    ["marcas", "pokedex", "megas", "megasShiny", "shinyOculto", "reclamadas", "unlocked", "dia", "creado", "tiempoJugado", "equiposCampeones"].forEach(function (k) {
      if (e[k] !== undefined) nuevo[k] = JSON.parse(JSON.stringify(e[k]));
    });
    var inicial = JSON.parse(JSON.stringify(m));
    inicial.slot = 0;
    inicial.nivel = 5;
    nuevo.progreso = { medallas: 0, caramelos: 0, oro: 0, boletos: 0, rutas: 0, caramelosComprados: 0, pagadosHoy: 0, primerasVictorias: 0,
      newGamePlus: ((e.progreso && e.progreso.newGamePlus) || 0) + 1, starters: startersOf(e) };
    nuevo.coleccion = [inicial];
    nuevo.equipos = { equipos: [{ nombre: TEXTOS_EQUIPO().primero, lugares: [0], sets: { 0: fotoDeSet(inicial) } }], activo: 0, favoritos: [] };
    nuevo.eventos = { hechas: [] };
    try {
      s0.call(real, PREFIJO_RESPALDO_NG + this.nombre, this.crudo || JSON.stringify(e));
      s0.call(real, this.clave, JSON.stringify(nuevo));
    } catch (err) {
      try { r0.call(real, PREFIJO_RESPALDO_NG + this.nombre); } catch (err2) { /* no storage */ }
      return false;
    }
    // The page reloads now: the time played must not save the old profile over the new one (pagehide)
    jugado.servidor = null;
    return true;
  };

  ServidorLocal.prototype.leer = function (crudo) {
    var e = JSON.parse(crudo);
    if (!e || e.v !== 1) return null;
    if (!e.market) e.market = { boleto: 0, caramelo: 0 };
    if (!e.market.objetos) e.market.objetos = {};
    if (!Array.isArray(e.inventario)) e.inventario = [];
    // The Max Potion (102) no longer exists: the ones you had become Hyper Potions (101), which now
    // heal the same
    var maximas = 0;
    e.inventario.forEach(function (it) { if (it && it.objeto === 102) { maximas += it.cantidad || 0; it.cantidad = 0; } });
    if (maximas > 0) {
      e.inventario = e.inventario.filter(function (it) { return it && it.cantidad > 0; });
      var hiper = e.inventario.filter(function (x) { return x && x.objeto === 101; })[0];
      if (hiper) hiper.cantidad += maximas;
      else e.inventario.push({ objeto: 101, cantidad: maximas });
    }
    // Id 70 used to be Weakness Policy (held). It is Heavy-Duty Boots now.
    // The policy moves to 187, in the consumable slot. Once per save.
    if (!e.market.seguroMovido) {
      var sumar187 = function (n) {
        if (!(n > 0)) return;
        var it = e.inventario.filter(function (x) { return x && x.objeto === 187; })[0];
        if (it) it.cantidad += n;
        else e.inventario.push({ objeto: 187, cantidad: n });
      };
      var cant70 = 0;
      (e.inventario || []).forEach(function (it) {
        if (it && it.objeto === 70) { cant70 += it.cantidad || 0; it.cantidad = 0; }
      });
      e.inventario = (e.inventario || []).filter(function (it) { return it && it.cantidad > 0; });
      sumar187(cant70);
      (e.coleccion || []).forEach(function (m) {
        if (!m || m.equipable !== 70) return;
        delete m.equipable;
        if (!m.baya) m.baya = 187;
        else sumar187(1);
      });
      ((e.equipos && e.equipos.equipos) || []).forEach(function (eq) {
        var sets = eq && eq.sets;
        if (!sets) return;
        Object.keys(sets).forEach(function (k) {
          var set = sets[k];
          if (!set || set.objeto !== 70) return;
          delete set.objeto;
          if (!set.baya) set.baya = 187;
        });
      });
      if (e.market.objetos[70]) {
        e.market.objetos[187] = (e.market.objetos[187] || 0) + e.market.objetos[70];
        delete e.market.objetos[70];
      }
      e.inventario.sort(function (a, b) { return a.objeto - b.objeto; });
      e.market.seguroMovido = true;
    }
    // Old daily/weekly missions (the online's): no longer exist
    ["combatesHoy", "hoy", "semana", "semanales", "reclamadasDiarias", "reclamadasSemanales"].forEach(function (k) { delete e[k]; });
    // Mission counters (older profiles did not have them)
    if (!e.stats) e.stats = {};
    ["victorias", "eficaces", "liderSinEvolucionar", "tiradas", "intercambios", "crianzas", "pociones", "evolucionesForma",
      "cosechas", "ganarForma", "ganarConvergente", "ganarBebe", "rutasVs2", "torneosIndividual", "torneosDobles",
      "combatesMulti", "victoriasMulti", "combatesRed", "victoriasRed",
      "repeticiones", "dinamaxUsos", "teraUsos", "zUsos", "mentas", "vitaminas", "regalos", "combatesRedAmigo", "fotos"].forEach(function (k) {
      if (typeof e.stats[k] !== "number") e.stats[k] = 0;
    });
    // The League with the title lost: without ligaPaso it starts from Lorelei. A League encounter
    // saved beyond Lorelei (run.etapa 10 to 13) is released and becomes ligaPaso
    if (e.progreso && e.progreso.tituloPerdido && typeof e.progreso.ligaPaso !== "number") e.progreso.ligaPaso = 0;
    if (e.run && e.run.modo) acomodarRun(e.run);
    if (e.run && !e.run.modo && e.run.etapa >= 10 && e.run.etapa <= 13) {
      if (e.progreso) e.progreso.ligaPaso = e.run.etapa - 9;
      e.run = null;
    }
    // Pokédex: list of species that were ever in your collection (noted on saving and
    // never erased). Older games did not have it: it is built once from what could be
    // deduced (the collection, the earlier stages of those that evolved, without babies, and the
    // Kanto species of each regional form, which came from handing it over in the trade)
    if (!Array.isArray(e.pokedex)) {
      var dex = {};
      var bebesL = (window.__PR_MISIONES && window.__PR_MISIONES.especies.bebes) || [];
      var esF = function (x) { return x > 1000 && x < 7000; };
      (e.coleccion || []).forEach(function (m) {
        dex[m.dex] = true;
        if (m.evoluciono) {
          for (var p = PREVIA_DE[m.dex], i = 0; p && i < 4; p = PREVIA_DE[p.de], i++) dex[p.de] = true;
        }
        // Regional form: the Kanto species that was handed over (the first form of its line)
        var d = m.dex;
        for (var j = 0; j < 4 && PREVIA_DE[d] && esF(PREVIA_DE[d].de); j++) d = PREVIA_DE[d].de;
        if (esF(d) && !PREVIA_DE[d]) dex[d % 1000] = true;
      });
      // What the previous version recorded (without babies if you never bred)
      (e.registrados || []).forEach(function (d) {
        if (e.stats.crianzas || bebesL.indexOf(d) === -1) dex[d] = true;
      });
      e.pokedex = Object.keys(dex).map(Number).sort(function (a, b) { return a - b; });
      delete e.registrados;
    }
    if (!Array.isArray(e.reclamadas)) e.reclamadas = [];
    // Previous versions taught moves on their own when leveling up, going past the
    // open slots: the game rejects those lists and did not save any change. They are trimmed
    // to the slots (in the order they are seen) and without duplicates.
    (e.coleccion || []).forEach(function (m) {
      // MissingNo. was #999 before moving to #1000 (shown as #000)
      if (m.dex === 999) m.dex = 1000;
      if (!Array.isArray(m.movimientos)) return;
      var unicos = m.movimientos.filter(function (id, i) { return m.movimientos.indexOf(id) === i; });
      m.movimientos = unicos.slice(0, Math.max(1, huecosAbiertos(m.nivel)));
    });
    // Saves where the Safari reused a slot (it used the count of the collection): the first one keeps it
    // (teams and day care point to it) and the repeated ones get a new slot
    (function () {
      var col = e.coleccion || [], vistos = {}, tope = col.reduce(function (mx, m) { return Math.max(mx, m.slot | 0); }, -1);
      col.forEach(function (m) {
        if (vistos[m.slot]) m.slot = ++tope;
        vistos[m.slot] = true;
      });
    })();
    return e;
  };

  // If the saved profile changed outside this instance (another tab or window of the
  // game), what was saved is adopted before touching anything: otherwise guardar() would overwrite those
  // changes with the old in-memory copy. The battle in progress in this tab is kept.
  ServidorLocal.prototype.refrescar = function () {
    // When editing the training rival's team the active state is the virtual one: it is not reloaded
    if (this.real) return false;
    try {
      var crudo = g0.call(real, this.clave);
      if (!crudo || crudo === this.crudo) return false;
      var e = this.leer(crudo);
      if (!e) return false;
      e.run = this.estado.run || null;
      this.estado = e;
      this.crudo = crudo;
      return true;
    } catch (err) { return false; }
  };

  ServidorLocal.prototype.guardar = function () {
    try {
      // When editing the training rival, what is saved is the real profile with the rival inside
      var base = this.real || this.estado;
      if (this.real) base.entrenamiento.rival = this.estado;
      if (jugado.servidor === this) sumarJugado(base);
      anotarPokedex(base);
      // Passives: new ones come with a random one; if it evolved, they carry over by slot
      if (window.__PR_PASIVAS) window.__PR_PASIVAS.completarTodos(base.coleccion);
      completarEvNat(base.coleccion);
      if (base.entrenamiento && base.entrenamiento.rival) completarEvNat(base.entrenamiento.rival.coleccion);
      var crudo = JSON.stringify(base);
      s0.call(real, this.clave, crudo);
      this.crudo = crudo;
    } catch (e) { /* no space */ }
  };

  ServidorLocal.prototype.conManifest = function () {
    if (this.manifest) return Promise.resolve(this.manifest);
    if (!this.cargandoManifest) {
      this.cargandoManifest = fetch("/sprites/manifest.json").then(function (r) { return r.json(); });
    }
    var self = this;
    return this.cargandoManifest.then(function (m) {
      self.manifest = m;
      self.dexAKey = {};
      for (var k in m.pokemon) {
        var p = m.pokemon[k];
        self.dexAKey[p.dex] = k;
        if (p.convergeDe) { KANTO_DE_CONVERGENTE[p.dex] = p.convergeDe; CONVERGENTE_DE[p.convergeDe] = p.dex; }
      }
      // The starters screen shows these same moves (index KS)
      window.__PR_MOVS_INICIALES = function (dex, key, nivel) { return self.movimientosAlNivel(dex, key, nivel); };
      return m;
    });
  };

  ServidorLocal.prototype.keyDe = function (dex) { return this.dexAKey[dex] || null; };
  ServidorLocal.prototype.dexDe = function (key) {
    var p = this.manifest.pokemon[key];
    return p ? p.dex : 0;
  };

  // Moves a new Pokémon arrives with (starters, Safari, legendaries).
  // Route rivals and the title defense use movimientosDeRuta. Only those it
  // learns by level up to its level, first the ones that hit and among equals the most recent,
  // as many as it has open slots (huecosAbiertos). If it does not reach 2 (or one that hits),
  // it is completed with those it learns soonest after its level, never with high-level
  // attacks (Abra lv 5: Teleport + Confusion from 10, not Shadow Ball). On leveling up they are not
  // learned on their own: the game shows "NEW ATTACKS" and the player decides.
  // Attacks that need a high friendship. Frustration needs the opposite (js/effects/move-types.js)
  var FRIENDLY = { "return": 1, "pika-papow": 1, "veevee-volley": 1 };
  ServidorLocal.prototype.movimientosAlNivel = function (dex, key, nivel) {
    if (dex === LAB.ditto) return movsDitto();
    var tabla = NIVELMIN[String(dex)] || {};
    var fichas = (this.manifest && this.manifest.movimientos) || {};
    // A Pokémon that has just arrived has no friendship: those do not count as attacks
    var pega = function (mov) { return !!(fichas[mov] && fichas[mov].poder > 0) && !FRIENDLY[mov]; };
    var poder = function (mov) { return fichas[mov] ? fichas[mov].poder : 0; };
    var huecos = Math.max(1, huecosAbiertos(nivel));
    // Without a level table (MissingNo., which has all of Kanto's attacks): the strongest from
    // its arena list, one per type and first those of its own type
    var p = key && this.manifest && this.manifest.pokemon[key];
    if (!Object.keys(tabla).length && p && (p.movimientosArena || []).length) {
      var propios = p.tipos || [];
      var porFuerza = p.movimientosArena.filter(function (mov) { return MOV_ID[mov] && pega(mov); }).sort(function (a, b) {
        return ((propios.indexOf(fichas[b].tipo) !== -1) - (propios.indexOf(fichas[a].tipo) !== -1)) || (poder(b) - poder(a));
      });
      var vistos = {};
      var elegidos = porFuerza.filter(function (mov) {
        if (vistos[fichas[mov].tipo]) return false;
        vistos[fichas[mov].tipo] = true;
        return true;
      }).slice(0, huecos);
      if (elegidos.length) return elegidos;
    }
    var aprendidos = Object.keys(tabla).filter(function (mov) { return MOV_ID[mov] && tabla[mov] <= nivel; });
    var lista = aprendidos.sort(function (a, b) {
      return (pega(b) - pega(a)) || (tabla[b] - tabla[a]) || (poder(b) - poder(a));
    }).slice(0, huecos);
    var proximos = Object.keys(tabla)
      .filter(function (mov) { return MOV_ID[mov] && tabla[mov] > nivel; })
      .sort(function (a, b) { return (tabla[a] - tabla[b]) || (poder(b) - poder(a)); });
    if (!lista.some(pega)) {
      var golpe = proximos.filter(pega)[0];
      if (golpe) {
        if (lista.length >= huecos) lista.pop();
        lista.push(golpe);
        proximos.splice(proximos.indexOf(golpe), 1);
      }
    }
    var minimo = Math.min(2, huecos);
    while (lista.length < minimo && proximos.length) lista.push(proximos.shift());
    // In the order they are learned (as the game shows them): defines keys 1, 2, 3, 4
    lista.sort(function (a, b) { return tabla[a] - tabla[b]; });
    return lista.length ? lista : (MOV_ID.tackle ? ["tackle"] : []);
  };

  // The same in ids, as they are stored in the collection
  ServidorLocal.prototype.movimientosNuevos = function (dex, nivel) {
    return this.movimientosAlNivel(dex, this.keyDe(dex), nivel).map(function (mov) { return MOV_ID[mov]; }).filter(Boolean);
  };

  // How many species learn each attack. An attack of few species is the personality
  // of that Pokémon; Hyper Beam and company, which half the game learns, weigh little.
  var CUENTA_MOV = null;
  function cuentasDeMovimiento() {
    if (CUENTA_MOV) return CUENTA_MOV;
    CUENTA_MOV = {};
    for (var d in NIVELMIN) {
      var tabla = NIVELMIN[d];
      for (var m in tabla) CUENTA_MOV[m] = (CUENTA_MOV[m] || 0) + 1;
    }
    return CUENTA_MOV;
  }
  // Statuses that say nothing about the Pokémon: only used if there is nothing else.
  var RELLENO_ESTADO = {
    growl: 1, leer: 1, "tail-whip": 1, "sand-attack": 1, "defense-curl": 1,
    harden: 1, withdraw: 1, "string-shot": 1, "focus-energy": 1, supersonic: 1, flash: 1
  };
  // They do not enter as an attack of its type nor as coverage. If the Pokémon learns them,
  // they sneak into the status roll so that they come out now and then.
  var EXCEPCION_RUTA = { "extreme-speed": 1, "rapid-spin": 1, moonlight: 1, "mean-look": 1 };
  // Recoil or crashes if it misses: they weigh much less (×0.05) in the rivals' roll.
  // With ×0.2 High Jump Kick was still ~27% on Hitmonlee; this way it stays at ~8% and does not dominate the set.
  var RIESGO_RUTA = {
    "double-edge": 1, "brave-bird": 1, "flare-blitz": 1, "wild-charge": 1, "take-down": 1,
    "high-jump-kick": 1, "supercell-slam": 1, "volt-tackle": 1, "jump-kick": 1, "wave-crash": 1,
    "wood-hammer": 1,
    // Last Resort only fires when every other move is on CD: rare draw so the AI is not stuck with a dead slot
    "last-resort": 1,
    // Instant kills and the ones that faint the user: the AI uses them very little
    fissure: 1, guillotine: 1, "horn-drill": 1, "sheer-cold": 1, "destiny-bond": 1, memento: 1, "healing-wish": 1, "final-gambit": 1,
  };
  // Weather / terrain / room: useful, but they must not crush the rest of the support slot
  // (pesoFirma by level/rarity left them at ~100 %: Squirtle→Rain, Pikachu→Electric Terrain).
  var CAMPO_ESTADO = {
    "sunny-day": 1, "rain-dance": 1, sandstorm: 1, snowscape: 1,
    "electric-terrain": 1, "grassy-terrain": 1, "psychic-terrain": 1,
    mist: 1,
    "trick-room": 1, "wonder-room": 1, "magic-room": 1, gravity: 1
  };
  // Shared with the passives' slot reservation when creating the actor.
  var DEPENDE_DE = window.__PR_DEPENDENCIAS_MOVIMIENTOS;
  // Attacks that go better with another one, on drawn rivals only (hand-written sets are not touched). Not a requirement like
  // DEPENDE_DE: without a complement the attack is drawn all the same. The instant kills that can miss go with Lock-On
  // (the passive No Guard is set in battle-passives.js, alCrear); Sheer Cold with a move that puts the rival to sleep.
  var COMPLEMENTO_RUTA = {
    fissure: ["lock-on"], guillotine: ["lock-on"], "horn-drill": ["lock-on"],
    "sheer-cold": (DEPENDE_DE && DEPENDE_DE["dream-eater"]) || []
  };
  // Moves that are only worth it under a condition, on drawn rivals: whoever does not meet it gets another one (replaceUseless).
  // Weather Ball and Terrain Pulse: someone on its side sets a weather / a field, with a move or with its ability. Tera Blast: it
  // holds the Tera Shard or the Tera Orb. (Natural Gift, with the berry it holds: movimientosDeRuta. The CPU's friendship
  // moves always hit the hardest.)
  var SETTERS = {
    "weather-ball": { moves: ["sunny-day", "rain-dance", "sandstorm", "snowscape"], abilities: ["drought", "drizzle", "snow-warning"] },
    "terrain-pulse": { moves: ["electric-terrain", "grassy-terrain", "psychic-terrain", "mist"], abilities: ["electric-surge", "misty-surge"] }
  };
  function meetsCondition(server, move, m, side) {
    if (move === "tera-blast") return m.equipable === ID_TERALITO || m.equipable === ID_ORBE_TERA;
    var need = SETTERS[move];
    if (!need) return true;
    if (side.some(function (x) {
      return need.abilities.indexOf(x.pasiva) !== -1 || x.movimientos.some(function (y) { return need.moves.indexOf(y) !== -1; });
    })) return true;
    // The battle rolls the ability of the ones that have none written: a species that can have one of those brings it
    var P = window.__PR_PASIVAS;
    return side.some(function (x) {
      if (x.pasiva || !P || !P.deEspecie) return false;
      var ability = P.deEspecie(server.dexDe(x.key)).filter(function (a) { return need.abilities.indexOf(a) !== -1; })[0];
      if (ability) x.pasiva = ability;
      return !!ability;
    });
  }
  // side: every drawn Pokémon that fights on the same side, with its items already given
  ServidorLocal.prototype.replaceUseless = function (side) {
    var self = this;
    var fichas = (this.manifest && this.manifest.movimientos) || {};
    side.forEach(function (m) {
      if (!m.movsSorteados) return;
      m.movimientos.slice().forEach(function (move) {
        if (meetsCondition(self, move, m, side)) return;
        var others = [];
        for (var n = 0; n < 12 && !others.length; n++) {
          others = self.movimientosDeRuta(self.dexDe(m.key), m.key, m.nivel).filter(function (x) {
            return fichas[x] && fichas[x].poder > 0 && m.movimientos.indexOf(x) === -1 && !SETTERS[x] && x !== "tera-blast" && !DEPENDE_DE[x];
          });
        }
        var at = m.movimientos.indexOf(move);
        if (others.length) m.movimientos[at] = others[(Math.random() * others.length) | 0];
        else if (m.movimientos.length > 1) m.movimientos.splice(at, 1);
      });
    });
  };

  // Attacks of a route rival. With 4 slots: two of its type (one of each if it has
  // two), a status or defensive move, and another of a type that covers what its types do not hit.
  // A dependent pair may take two slots. With fewer slots, coverage drops first and
  // then the second of its type. It does not touch what a player's Pokémon learns.
  // withBerry: it will hold a berry, so Natural Gift can come out (without one it is a weak hit).
  ServidorLocal.prototype.movimientosDeRuta = function (dex, key, nivel, withBerry) {
    if (dex === LAB.ditto) return movsDitto();
    var tabla = NIVELMIN[String(dex)] || {};
    // Never Explosion / Self-Destruct on a drawn rival: the AI throws them and loses a Pokémon.
    tabla = Object.assign({}, tabla);
    delete tabla.explosion;
    delete tabla["self-destruct"];
    delete tabla["misty-explosion"];
    if (!withBerry) delete tabla["natural-gift"];
    // Splash does nothing: only for Magikarp, which learns very few moves
    if (dex !== 129) delete tabla.splash;
    if (!Object.keys(tabla).length) return this.movimientosAlNivel(dex, key, nivel);
    var fichas = (this.manifest && this.manifest.movimientos) || {};
    var ef = (this.manifest && this.manifest.efectividad) || {};
    var p = key && this.manifest && this.manifest.pokemon[key];
    var tipos = (p && p.tipos) || [];
    var huecos = Math.max(1, huecosAbiertos(nivel));
    var cuentas = cuentasDeMovimiento();
    function ficha(m) { return fichas[m] || {}; }
    function tipoMovimiento(m) {
      return window.__PR_PASIVAS_COMBATE.typeBeforeBattle(m, key, tipos, [], fichas);
    }
    function pega(m) { return ficha(m).poder > 0; }
    function apoyo(m) { var f = ficha(m); return f.clase === "estado" || !(f.poder > 0); }
    function factorCategoria(m) {
      var stats = (p && p.stats) || {};
      var fisico = stats.ataque, especial = stats.ataqueEspecial;
      var clase = ficha(m).clase;
      if (!(fisico > 0 && especial > 0) || (clase !== "fisico" && clase !== "especial")) return 1;
      var proporcion = clase === "fisico" ? fisico / especial : especial / fisico;
      return Math.max(0.7, Math.min(1.4, Math.sqrt(proporcion)));
    }
    function factorVariedad(m) {
      var f = ficha(m);
      return elegidos.some(function (otro) {
        return pega(otro) && tipoMovimiento(otro) === tipoMovimiento(m) && ficha(otro).clase === f.clase;
      }) ? 0.7 : 1;
    }
    function dependenciaCumplida(m) {
      var deps = DEPENDE_DE[m];
      return !deps || deps.some(function (d) { return elegidos.indexOf(d) !== -1; });
    }
    function puedeElegir(m, antesDeApoyo) {
      var deps = DEPENDE_DE[m];
      if (!deps || dependenciaCumplida(m)) return true;
      return antesDeApoyo && elegidos.length + 1 < huecos && estados.some(function (d) {
        return deps.indexOf(d) !== -1;
      });
    }
    function factorDependencia(m) {
      return dependenciaCumplida(m) ? 1 : 0.3;
    }
    function pesoFirma(m) {
      var w = 1 / Math.pow(cuentas[m] || 1, 0.3);
      if (RIESGO_RUTA[m]) w *= 0.05;
      w *= factorCategoria(m) * factorVariedad(m) * factorDependencia(m);
      return w;
    }
    function azarPeso(lista, peso) {
      peso = peso || pesoFirma;
      var total = 0, i, r;
      for (i = 0; i < lista.length; i++) total += peso(lista[i]);
      if (!(total > 0)) return lista[(Math.random() * lista.length) | 0];
      r = Math.random() * total;
      for (i = 0; i < lista.length; i++) {
        r -= peso(lista[i]);
        if (r <= 0) return lista[i];
      }
      return lista[lista.length - 1];
    }
    function cubre(tipoMov) {
      var defs = Object.keys(ef), i, t, mejor, of;
      for (i = 0; i < defs.length; i++) {
        mejor = 0;
        for (t = 0; t < tipos.length; t++) {
          var x = (ef[tipos[t]] || {})[defs[i]];
          if (x == null) x = 1;
          if (x > mejor) mejor = x;
        }
        if (mejor >= 1) continue;
        of = (ef[tipoMov] || {})[defs[i]];
        if ((of == null ? 1 : of) > 1) return true;
      }
      return false;
    }
    var aprendidos = Object.keys(tabla).filter(function (m) { return MOV_ID[m] && tabla[m] <= nivel && fichas[m]; });
    var danio = aprendidos.filter(pega);
    var estados = aprendidos.filter(apoyo);
    var elegidos = [];
    if (!danio.some(function (m) { return tipos.indexOf(tipoMovimiento(m)) !== -1 && puedeElegir(m, true); })) {
      var futuro = Object.keys(tabla).filter(function (m) {
        return MOV_ID[m] && tabla[m] > nivel && fichas[m] && pega(m) &&
          tipos.indexOf(tipoMovimiento(m)) !== -1 && puedeElegir(m, true);
      }).sort(function (a, b) { return tabla[a] - tabla[b]; })[0];
      if (futuro) danio.push(futuro);
    }
    function tomar(m) {
      if (!m || elegidos.indexOf(m) !== -1) return false;
      elegidos.push(m);
      var i = danio.indexOf(m); if (i !== -1) danio.splice(i, 1);
      i = estados.indexOf(m); if (i !== -1) estados.splice(i, 1);
      return true;
    }
    var stab = huecos >= 3 ? 2 : 1;
    if (tipos.length >= 2 && stab >= 2) {
      tipos.slice(0, 2).forEach(function (t) {
        var pool = danio.filter(function (m) { return tipoMovimiento(m) === t && puedeElegir(m, true); });
        if (pool.length) tomar(azarPeso(pool));
      });
      while (elegidos.length < stab) {
        var rest = danio.filter(function (m) { return tipos.indexOf(tipoMovimiento(m)) !== -1 && puedeElegir(m, true); });
        if (!rest.length) break;
        tomar(azarPeso(rest));
      }
    } else {
      while (elegidos.length < stab) {
        var propios = danio.filter(function (m) { return tipos.indexOf(tipoMovimiento(m)) !== -1 && puedeElegir(m, true); });
        if (!propios.length) break;
        tomar(azarPeso(propios));
      }
    }
    var excepciones = aprendidos.filter(function (m) { return EXCEPCION_RUTA[m] && elegidos.indexOf(m) === -1; });
    if (elegidos.length < huecos && (estados.length || excepciones.length)) {
      var pendientes = elegidos.filter(function (m) { return !dependenciaCumplida(m); });
      var necesarios = estados.filter(function (m) {
        return pendientes.some(function (dependiente) { return DEPENDE_DE[dependiente].indexOf(m) !== -1; });
      });
      var buenos = estados.filter(function (m) { return !RELLENO_ESTADO[m] && puedeElegir(m, true); });
      // Semi-random among useful support moves: it does not lock itself to its own type if there are other good ones.
      // If there is only one viable option (e.g. a single non-filler), the roll is still that one.
      var disponibles = estados.filter(function (m) { return puedeElegir(m, true); });
      var poolE = necesarios.length ? necesarios : (buenos.length ? buenos : disponibles);
      var colados = excepciones.filter(function (m) { return poolE.indexOf(m) === -1; });
      if (necesarios.length) colados = [];
      // The exception group takes one in five. The rest is still the Pokémon's status.
      function pesoEstado(m) {
        var w, suma, i, mismoTipo;
        if (poolE.indexOf(m) === -1) {
          suma = 0;
          for (i = 0; i < poolE.length; i++) suma += pesoEstado(poolE[i]);
          return colados.length ? (suma * 0.25) / colados.length : 1;
        }
        // Support is also weighted by level and rarity without the latest one dominating.
        w = Math.pow(tabla[m] || 1, 0.85) / Math.sqrt(cuentas[m] || 1);
        if (RIESGO_RUTA[m]) w *= 0.05;
        mismoTipo = tipos.indexOf(tipoMovimiento(m)) !== -1;
        if (mismoTipo) w *= 2.2;
        // Weather/terrain/room: preferable if of its type, but they do not dominate the slot.
        if (CAMPO_ESTADO[m]) w *= mismoTipo ? 0.45 : 0.3;
        w *= factorDependencia(m);
        return w;
      }
      tomar(azarPeso(poolE.concat(colados), pesoEstado));
      var faltaDormir = elegidos.filter(function (m) { return !dependenciaCumplida(m); });
      if (faltaDormir.length && elegidos.length < huecos) {
        var dormir = estados.filter(function (m) {
          return faltaDormir.some(function (dependiente) { return DEPENDE_DE[dependiente].indexOf(m) !== -1; });
        });
        if (dormir.length) tomar(azarPeso(dormir, pesoEstado));
      }
      // An attack that goes better with another (COMPLEMENTO_RUTA): if it learns one, a slot goes to it
      var sinComplemento = elegidos.filter(function (m) {
        return COMPLEMENTO_RUTA[m] && !COMPLEMENTO_RUTA[m].some(function (c) { return elegidos.indexOf(c) !== -1; });
      });
      if (sinComplemento.length && elegidos.length < huecos) {
        var complementos = estados.filter(function (m) {
          return sinComplemento.some(function (a) { return COMPLEMENTO_RUTA[a].indexOf(m) !== -1; }) && puedeElegir(m, false);
        });
        if (complementos.length) tomar(azarPeso(complementos, pesoEstado));
      }
    }
    if (elegidos.length < huecos) {
      var fuera = danio.filter(function (m) { return tipos.indexOf(tipoMovimiento(m)) === -1 && puedeElegir(m, false); });
      var queCubren = fuera.filter(function (m) { return cubre(tipoMovimiento(m)); });
      var base = queCubren.length ? queCubren : fuera;
      if (base.length) tomar(azarPeso(base));
    }
    while (elegidos.length < huecos) {
      var mas = danio.filter(function (m) { return tipos.indexOf(tipoMovimiento(m)) !== -1 && puedeElegir(m, false); });
      if (!mas.length) mas = danio.filter(function (m) { return puedeElegir(m, false); });
      if (mas.length) { tomar(azarPeso(mas)); continue; }
      var estado = estados.filter(function (m) { return puedeElegir(m, false); })[0];
      if (estado && tomar(estado)) continue;
      break;
    }
    // Complete with the species' moves, bringing forward the closest-level ones first.
    while (elegidos.length < huecos) {
      var restantes = Object.keys(tabla).filter(function (m) {
        return MOV_ID[m] && fichas[m] && elegidos.indexOf(m) === -1;
      });
      if (!restantes.length) break;
      var viables = restantes.filter(function (m) { return puedeElegir(m, false); });
      var candidatos = viables.length ? viables : restantes;
      var nivelProximo = Math.min.apply(null, candidatos.map(function (m) { return tabla[m]; }));
      var proximos = candidatos.filter(function (m) { return tabla[m] === nivelProximo; });
      tomar(azarPeso(proximos, function (m) { return RIESGO_RUTA[m] ? 0.05 : 1; }));
    }
    if (!elegidos.length) return this.movimientosAlNivel(dex, key, nivel);
    elegidos.sort(function (a, b) { return (tabla[a] || 0) - (tabla[b] || 0); });
    return elegidos;
  };

  // Pokédex = everything that was ever in your collection (estado.pokedex, noted on saving)
  // plus what is there now. What you have today comes from the collection (especiesEnColeccion)
  function anotarPokedex(estado) {
    if (!estado || !Array.isArray(estado.coleccion)) return;
    if (!Array.isArray(estado.pokedex)) estado.pokedex = [];
    estado.coleccion.forEach(function (m) { if (estado.pokedex.indexOf(m.dex) === -1) estado.pokedex.push(m.dex); });
  }
  ServidorLocal.prototype.tenidos = function (estado) {
    var e = estado || this.estado;
    var set = {};
    (e.pokedex || []).forEach(function (d) { set[d] = true; });
    (e.coleccion || []).forEach(function (m) { set[m.dex] = true; });
    return set;
  };
  // Captured: beaten in its encounter, or the species was ever in the collection (e.g. from the Safari).
  // In NEW GAME + the kept Pokédex does not count: only this round's encounter or having it now (the kept
  // Pokémon, e.g. Mew, is not given again).
  ServidorLocal.prototype.legendarioCapturado = function (id) {
    var leg = LEGENDARIOS[id], e = this.estado;
    if (!leg) return false;
    if (e.legendarios[id] === "vencido") return true;
    if (e.progreso && e.progreso.newGamePlus > 0) return (e.coleccion || []).some(function (m) { return m.dex === leg.dex; });
    return !!this.tenidos()[leg.dex];
  };

  // What counts for the Pokédex and the achievements: what you had, without MissingNo. nor species that are
  // no longer in the game (the Johto ones removed on Nov 20 may remain in old saves)
  ServidorLocal.prototype.especiesEnPokedex = function () {
    var self = this;
    return Object.keys(this.tenidos()).map(Number).filter(function (d) { return d !== 1000 && !!self.keyDe(d); });
  };

  ServidorLocal.prototype.tieneKantoCompleto = function () {
    var tenidos = this.tenidos();
    for (var d = 1; d <= ULTIMO_DE_KANTO; d++) if (!tenidos[d]) return false;
    return true;
  };

  // ----- protocol responses -----

  ServidorLocal.prototype.mensajeHistoria = function (n, rechazo) {
    var e = this.estado;
    var msg = {
      t: "historia",
      progreso: e.progreso,
      coleccion: e.coleccion,
      run: e.run || null,
      equipos: equiposParaCliente(e.equipos),
      inventario: e.inventario,
      rival: null,
      shinyOculto: e.shinyOculto || [],
      megasShiny: e.megasShiny || [],
      // The start screen's first steps: story battles played (won or lost), Safari pulls and level ups with ▲.
      // levelUps is null in saves from before it was counted
      combates: e.combates || 0,
      tiradas: (e.stats && e.stats.tiradas) || 0,
      levelUps: e.stats && e.stats.levelUps !== undefined ? e.stats.levelUps : null,
    };
    if (n !== undefined) msg.n = n;
    if (rechazo) msg.rechazo = rechazo;
    return msg;
  };

  // Regional forms: 1000 x region + Kanto number (megas go from 7000 on)
  function esForma(dex) { return dex > 1000 && dex < 7000; }

  // Current value of each datos-misiones.js counter ("cuenta" field)
  ServidorLocal.prototype.progresoMision = function (cuenta) {
    var e = this.estado;
    var p = e.progreso || {};
    var s = e.stats || {};
    var bits = function (n) { var c = 0; while (n) { c += n & 1; n >>>= 1; } return c; };
    switch (cuenta) {
      case "victorias": case "eficaces": case "liderSinEvolucionar": case "tiradas":
      case "intercambios": case "crianzas": case "pociones": case "evolucionesForma":
      case "combatesMulti": case "victoriasMulti": case "combatesRed": case "victoriasRed":
      case "repeticiones": case "dinamaxUsos": case "teraUsos": case "zUsos": case "mentas": case "vitaminas":
      case "cosechas": case "ganarForma": case "ganarConvergente": case "ganarBebe": case "rutasVs2":
      case "torneosIndividual": case "torneosDobles": case "regalos": case "combatesRedAmigo": case "fotos":
        return s[cuenta] || 0;
      // Friends in the list now (friends-net.js; each profile has its own)
      case "amigos":
        return window.__PR_AMIGOS && window.__PR_AMIGOS.friends ? window.__PR_AMIGOS.friends().length : 0;
      case "torneos":
        return (s.torneosIndividual || 0) + (s.torneosDobles || 0);
      // The two finals (datos-misiones.js): how many missions / achievements you already claimed. ALL ACHIEVEMENTS
      // counts ALL MISSIONS but not itself.
      case "misionesCobradas": case "logrosCobrados":
        var claseFinal = cuenta === "misionesCobradas" ? "mision" : "logro";
        return (e.reclamadas || []).filter(function (id) {
          var d = MISIONES[id];
          return !!d && d.clase === claseFinal && id !== "todosLogros";
        }).length;
      // The same as the Pokédex shows: species owned that are still in the game plus
      // mega evolutions seen. MissingNo. (1000) is not in the Pokédex
      case "pokedex": case "pokedexTotal": return this.especiesEnPokedex().length + (e.megas || []).length;
      case "evoluciones": return e.evoluciones || 0;
      case "combates": return e.combates || 0;
      case "rutas": return p.rutas || 0;
      case "caramelos": return (e.market && e.market.caramelo) || 0;
      case "objetos":
        var o = (e.market && e.market.objetos) || {};
        return Object.keys(o).reduce(function (t, k) { return t + (o[k] || 0); }, 0);
      case "medallas": return bits((p.medallas || 0) & 0xff);
      case "campeon": return (p.medallas || 0) & DEFENSA.bitCampeon ? 1 : 0;
      case "defensas": return p.defensasTotal || 0;
      case "defensasSeguidas": return p.defensasMax || 0;
      case "paradojas":
        return Object.keys(LEGENDARIOS).filter(function (id) { return LEGENDARIOS[id].paradoja && this.legendarioCapturado(id); }, this).length;
      case "legendarios":
        return Object.keys(LEGENDARIOS).filter(function (id) { return !LEGENDARIOS[id].paradoja && this.legendarioCapturado(id); }, this).length;
      case "pokedexKanto":
        return this.especiesEnPokedex().filter(function (d) { return d <= ULTIMO_DE_KANTO; }).length;
      case "nivelMaximo": return e.coleccion.reduce(function (t, m) { return Math.max(t, m.nivel || 0); }, 0);
      case "nivel100": return e.coleccion.filter(function (m) { return m.nivel >= 100; }).length;
      case "shinies": return e.coleccion.filter(function (m) { return m.shiny; }).length;
      // Effort (nature-data.js), on the current collection: one stat at 63 / the whole 127
      case "esfuerzoStat": case "esfuerzoTotal":
        var NE = window.__PR_NATURALEZAS;
        if (!NE) return 0;
        return e.coleccion.filter(function (m) {
          if (!m.ev) return false;
          return cuenta === "esfuerzoTotal" ? NE.total(m.ev) >= NE.TOPE_TOTAL
            : NE.STATS.some(function (s) { return (m.ev[s] | 0) >= NE.TOPE_STAT; });
        }).length;
      // Laboratory collection and new evolutions (datos-misiones.js: especies): everything you
      // had, even if it has already evolved (a bred Pichu that is now Pikachu still counts)
      case "bebes": case "evolucionesNuevas":
        var lista = window.__PR_MISIONES.especies[cuenta];
        var tuviste = this.tenidos();
        return lista.filter(function (dx) { return !!tuviste[dx]; }).length;
      case "megas":
        // Gigamax (9xxx) share the list of seen forms for the Pokédex but are not Mega Evolutions
        return (e.megas || []).filter(function (d) { return d < 9000; }).length;
      case "gigamax":
        return (e.megas || []).filter(function (d) { return d >= 9000; }).length;
      case "formas":
        return this.especiesEnPokedex().filter(esForma).length;
      case "convergentes":
        var lista4 = (window.__PR_MISIONES && window.__PR_MISIONES.especies.convergentes) || [];
        var tuvo4 = this.tenidos();
        return lista4.filter(function (dx) { return !!tuvo4[dx]; }).length;
      case "equipoMasGrande":
        return ((e.equipos && e.equipos.equipos) || []).reduce(function (t, q) { return Math.max(t, (q.lugares || []).length); }, 0);
      default:
        // "tipo:fire": battles with a starter of that type
        if (cuenta.indexOf("tipo:") === 0) return (s.tipos && s.tipos[cuenta.slice(5)]) || 0;
        return 0;
    }
  };

  // Champion teams (beating Blue in any offline mode, or a single tournament won), all of them in order (the last one
  // is the last of the list): a copy of each member as it fought (the whole team of the run, else the ones that
  // fought), with the date and the mode. Kept for later use.
  ServidorLocal.prototype.anotarEquipoCampeon = function (pedido, modo) {
    var e = this.estado;
    var slots = e.run && Array.isArray(e.run.roster) ? e.run.roster.map(function (r) { return r.slot; }) : (pedido.titulares || []);
    var miembros = slots.map(function (slot) { return this.buscarSlot(slot); }, this).filter(Boolean).map(function (m) {
      var copia = JSON.parse(JSON.stringify(m));
      delete copia.slot;
      return copia;
    });
    if (!miembros.length) return;
    if (!Array.isArray(e.equiposCampeones)) e.equiposCampeones = [];
    // The same team as the last one, won in the same mode: the last photo stays as it is. Same team: the same Pokémon,
    // shiny, item and berry, in any order (what the HALL OF FAME photo shows)
    var huella = function (lista) {
      return lista.map(function (m) { return [m.dex, !!m.shiny, m.objeto || 0, m.baya || 0].join(":"); }).sort().join("|");
    };
    var ultimo = e.equiposCampeones[e.equiposCampeones.length - 1];
    if (ultimo && (ultimo.modo || 0) === (modo || 0) && huella(ultimo.miembros || []) === huella(miembros)) return;
    // The arena of the battle just won (its photo in the HALL OF FAME)
    var mapa = window.__PR_FONDO && window.__PR_FONDO.mapa ? window.__PR_FONDO.mapa() : null;
    e.equiposCampeones.push({ fecha: Date.now(), modo: modo || 0, mapa: mapa || null, miembros: miembros });
  };

  // HALL OF FAME (account-summary.js): every champion team, the newest first. One saved before its arena was kept: Blue's
  // field when it was won against him, the usual one in a tournament
  ServidorLocal.prototype.salonDeLaFama = function () {
    var e = this.real || this.estado;
    var fondo = window.__PR_FONDO;
    return (e.equiposCampeones || []).map(function (c) {
      var mapa = c.mapa !== undefined ? c.mapa : (c.modo === TORNEO.individual || !fondo || !fondo.deEtapa ? null : fondo.deEtapa(13));
      return {
        fecha: c.fecha || 0,
        modo: c.modo || 0,
        mapa: mapa || null,
        equipo: (c.miembros || []).map(function (m) { return { dex: m.dex, shiny: !!m.shiny, baya: m.baya, objeto: m.objeto }; }),
      };
    }).reverse();
  };

  // HALL OF FAME: DELETE takes a photo out (the champion team won at that moment)
  ServidorLocal.prototype.borrarDelSalon = function (fecha) {
    var e = this.real || this.estado;
    var lista = e.equiposCampeones || [];
    var i = lista.findIndex(function (c) { return (c.fecha || 0) === fecha; });
    if (i < 0) return false;
    lista.splice(i, 1);
    this.guardar();
    return true;
  };

  // ACCOUNT SUMMARY (account-summary.js): what this profile shows of itself, also to a friend (VIEW PROFILE)
  ServidorLocal.prototype.resumenCuenta = function () {
    var e = this.real || this.estado;
    var p = e.progreso || {};
    var s = e.stats || {};
    contarJugado();
    return {
      apodo: String(e.apodo || ""),
      hardcore: !!e.hardcore,
      newGamePlus: p.newGamePlus || 0,
      creado: e.creado || 0,
      tiempoJugado: (e.tiempoJugado || 0) + (jugado.servidor === this ? jugado.pendiente : 0),
      shiny: (e.coleccion || []).filter(function (m) { return m.shiny; }).length,
      combates: e.combates || 0,
      victorias: s.victorias || 0,
      combatesRed: s.combatesRed || 0,
      victoriasRed: s.victoriasRed || 0,
      torneosIndividual: s.torneosIndividual || 0,
      torneosDobles: s.torneosDobles || 0,
      equipo: this.equipoDestacado(e),
    };
  };

  // FEATURED TEAM of the summary: the last champion team, or else the active one; for each, what its picture needs
  ServidorLocal.prototype.equipoDestacado = function (e) {
    var campeones = e.equiposCampeones || [];
    var miembros = campeones.length ? campeones[campeones.length - 1].miembros : null;
    if (!miembros) {
      var eq = equipoActivoDe(e);
      miembros = ((eq && eq.lugares) || []).map(function (slot) { return this.buscarSlot(slot); }, this).filter(Boolean);
    }
    return miembros.slice(0, 6).map(function (m) {
      return { key: this.keyDe(m.dex), shiny: !!m.shiny, baya: m.baya, objeto: m.objeto };
    }, this).filter(function (m) { return !!m.key; });
  };

  ServidorLocal.prototype.estadoMisiones = function (n) {
    var e = this.estado;
    var self = this;
    // First those that can be claimed, then those still missing and finally those already claimed
    var lista = function (clase) {
      var filas = ORDEN_MISIONES.filter(function (id) { return MISIONES[id].clase === clase; })
        .map(function (id, i) {
          var def = MISIONES[id];
          var progreso = Math.min(1e6, self.progresoMision(def.cuenta));
          var reclamada = e.reclamadas.indexOf(id) !== -1;
          var orden = reclamada ? 2 : progreso >= def.meta ? 0 : 1;
          return { fila: { id: id, progreso: progreso, meta: def.meta, boletos: def.boletos, oro: def.oro, reclamada: reclamada }, orden: orden, i: i };
        });
      return filas.sort(function (a, b) { return a.orden - b.orden || a.i - b.i; }).map(function (x) { return x.fila; });
    };
    var legendarios = Object.keys(LEGENDARIOS).map(function (id) {
      var estado = this.legendarioCapturado(id) ? "vencido" : (this.legendarioAbierto(id) ? "disponible" : "bloqueado");
      var fila = { id: id, estado: estado, nivel: LEGENDARIOS[id].nivel };
      if (LEGENDARIOS[id].paradoja) {
        fila.paradoja = true;
        if (estado === "disponible") fila.titulares = this.equipoDeParadoja(id);
        else if (estado === "bloqueado" && this.paradojaDesbloqueada()) fila.faltaEquipo = true;
      }
      return fila;
    }, this);
    var msg = {
      t: "estadoMisiones",
      misiones: lista("mision"),
      logros: lista("logro"),
      legendarios: legendarios,
    };
    if (n !== undefined) msg.n = n;
    return msg;
  };

  function listaDeReclamadas(e) {
    return e.reclamadas;
  }

  // On the day change: the paid route battles of the day start over
  ServidorLocal.prototype.ponerAlDia = function () {
    var e = this.estado;
    var dia = diaActual();
    if (e.dia !== dia) {
      e.dia = dia;
      if (e.progreso) e.progreso.pagadosHoy = 0;
    }
  };

  // Two-player battles (MULTIPLAYER BATTLE and NETWORK BATTLE). They do not touch gold, tickets or the counters
  // of gym/route (so combates100, rutas500, etc. do not change).
  //  - Network: counts as played always; as a win only if I won and the rival did not leave (motivo
  //    "abandono" = disconnected or was kicked). Spectators do not count.
  //  - Local multiplayer: what player 1 (side 0) wins counts as a win.
  ServidorLocal.prototype.contarVsParaMisiones = function (pedido, ganador, motivo) {
    var s = this.estado.stats;
    if (pedido.ver) return; // WATCH BATTLE: watches an automatic fight, it is not played
    if (pedido.red) {
      if (pedido.red.espectador === true) return;
      s.combatesRed = (s.combatesRed || 0) + 1;
      // Against someone in the friends list (online-screen.js lanzar)
      if (pedido.red.amigo === true) s.combatesRedAmigo = (s.combatesRedAmigo || 0) + 1;
      if (ganador === 0 && motivo !== "abandono") s.victoriasRed = (s.victoriasRed || 0) + 1;
    } else if (pedido.multi) {
      s.combatesMulti = (s.combatesMulti || 0) + 1;
      if (ganador === 0) s.victoriasMulti = (s.victoriasMulti || 0) + 1;
    } else {
      return;
    }
    this.guardar();
  };

  // Dynamax and Tera (missions): arena.js sends in `usos` how many of your Pokémon dynamaxed or
  // terastallized in the battle. WATCH BATTLE, spectators and single-player TRAINING do not count
  // (two-player battles do, which are VS).
  ServidorLocal.prototype.contarUsosParaMisiones = function (pedido, usos) {
    if (!usos || pedido.ver || (pedido.red && pedido.red.espectador === true)) return;
    if (pedido.entrenamiento && !pedido.multi && !pedido.red) return;
    var d = Math.min(Math.max(0, usos.dinamax | 0), 6), t = Math.min(Math.max(0, usos.tera | 0), 6);
    var z = Math.min(Math.max(0, usos.z | 0), 6);
    if (!d && !t && !z) return;
    var s = this.estado.stats;
    s.dinamaxUsos = (s.dinamaxUsos || 0) + d;
    s.teraUsos = (s.teraUsos || 0) + t;
    s.zUsos = (s.zUsos || 0) + z;
    this.guardar();
  };

  // Missions that advance with a finished battle (gym, route or legendary)
  ServidorLocal.prototype.contarParaMisiones = function (pedido, gane, lider, eficaces) {
    var e = this.estado;
    var self = this;
    var titulares = (pedido.titulares || []).map(function (slot) { return self.buscarSlot(slot); }).filter(Boolean);
    if (gane) e.stats.victorias++;
    if (gane && titulares.some(function (m) { return esForma(m.dex); })) e.stats.ganarForma++;
    var convergentes = (window.__PR_MISIONES && window.__PR_MISIONES.especies.convergentes) || [];
    if (gane && titulares.some(function (m) { return convergentes.indexOf(m.dex) !== -1; })) e.stats.ganarConvergente++;
    var bebes = (window.__PR_MISIONES && window.__PR_MISIONES.especies.bebes) || [];
    if (gane && titulares.some(function (m) { return bebes.indexOf(m.dex) !== -1; })) e.stats.ganarBebe++;
    e.stats.eficaces += Math.max(0, Math.min(999, eficaces | 0));
    // Missions by type: a battle counts for each type among the starters
    if (!e.stats.tipos) e.stats.tipos = {};
    var tiposJugados = {};
    titulares.forEach(function (m) {
      var p = self.manifest && self.manifest.pokemon[self.keyDe(m.dex)];
      (p && p.tipos || []).forEach(function (tp) { tiposJugados[tp] = true; });
    });
    Object.keys(tiposJugados).forEach(function (tp) { e.stats.tipos[tp] = (e.stats.tipos[tp] || 0) + 1; });
    // "A leader without evolving": beat a leader, Elite or Blue only with starters in their base form
    if (gane && lider && titulares.length) {
      var evolucionados = {};
      for (var d in EVOLUCIONA) EVOLUCIONA[d].forEach(function (ev) { evolucionados[ev.a] = true; });
      if (titulares.every(function (m) { return !evolucionados[m.dex]; })) {
        e.stats.liderSinEvolucionar++;
      }
    }
  };

  // Slots of the active team if it is made of exactly the 3 of the paradox's line (one of each species, nothing else), or null
  ServidorLocal.prototype.equipoDeParadoja = function (id) {
    var leg = LEGENDARIOS[id];
    var eq = equipoActivoDe(this.estado);
    if (!leg || !leg.familia || !eq) return null;
    var self = this;
    var slots = (eq.lugares || []).filter(function (s) { return !!self.buscarSlot(s); });
    if (slots.length !== leg.familia.length) return null;
    var dexs = slots.map(function (s) { return self.buscarSlot(s).dex; }).sort(function (a, b) { return a - b; });
    var familia = leg.familia.slice().sort(function (a, b) { return a - b; });
    for (var i = 0; i < familia.length; i++) if (dexs[i] !== familia[i]) return null;
    return slots;
  };
  // The part of the paradox's requirements that does not depend on the team: Blue beaten and the Kanto Pokédex complete
  ServidorLocal.prototype.paradojaDesbloqueada = function () {
    var m = this.estado.progreso ? this.estado.progreso.medallas : 0;
    return !!(m & (1 << 12)) && this.tieneKantoCompleto();
  };

  ServidorLocal.prototype.legendarioAbierto = function (id) {
    var m = this.estado.progreso ? this.estado.progreso.medallas : 0;
    // Paradox Pokémon: the League finished (Blue beaten), the Kanto Pokédex complete and the active team made of exactly the 3 of their line
    if (LEGENDARIOS[id] && LEGENDARIOS[id].paradoja) {
      return this.paradojaDesbloqueada() && !!this.equipoDeParadoja(id);
    }
    switch (id) {
      case "articuno": return !!(m & (1 << 6));
      case "zapdos": return !!(m & (1 << 5));
      case "moltres": return !!(m & (1 << 7));
      case "mewtwo": return !!(m & (1 << 12));
      case "mew":
        var tenidos = this.tenidos();
        for (var d = 1; d <= 150; d++) if (!tenidos[d]) return false;
        return true;
    }
    return false;
  };

  ServidorLocal.prototype.estadoSafari = function (n, tirada) {
    var e = this.estado;
    var medallas = medallasDe(e.progreso);
    var basicos = [];
    for (var i = 0; i <= medallas && i < POOLS_SAFARI.length; i++) basicos = basicos.concat(POOLS_SAFARI[i]);
    // Legendaries and MissingNo.: champion (Blue beaten) and the Kanto Pokédex complete. The Pokédex alone is not
    // enough: NEW GAME + keeps it, and they would come out from the first badge
    if ((((e.progreso && e.progreso.medallas) || 0) & (1 << 12)) && this.tieneKantoCompleto()) basicos = basicos.concat(SAFARI_COMPLETO);
    var intermedias = [];
    if (medallas >= SAFARI.medallasParaIntermedias) {
      // Only Kanto intermediates (Ivysaur, Charmeleon...): the data also brings Johto
      // chains (Bayleef, Pupitar...) that story mode does not use
      var alReves = {};
      for (var d in EVOLUCIONA) EVOLUCIONA[d].forEach(function (ev) { alReves[ev.a] = Number(d); });
      for (var dex in alReves) {
        var deKanto = Number(dex) <= ULTIMO_DE_KANTO && alReves[dex] <= ULTIMO_DE_KANTO;
        var sigue = (EVOLUCIONA[dex] || []).some(function (ev) { return ev.a <= ULTIMO_DE_KANTO; });
        if (deKanto && sigue) intermedias.push(Number(dex));
      }
    }
    var msg = {
      t: "estadoSafari",
      pool: { basicos: basicos, intermedias: intermedias },
      // Midpoint of the level cap (resumenDeFin.js: divisorDelTope 2, nivelMinimo 5). Each pull still
      // floors at nivelMinimoDeEspecie so mid-stages never come out under their evolution level.
      nivel: Math.max(SAFARI.nivelMinimo, Math.floor(topeActual(e.progreso) / 2)),
      tasaIntermedia: SAFARI.tasaIntermedia * 100,
      costo: SAFARI.costoPorTirada,
      canje: { oroPorRepetido: SAFARI.oroPorRepetido },
    };
    if (tirada) msg.tirada = tirada;
    if (n !== undefined) msg.n = n;
    return msg;
  };

  ServidorLocal.prototype.estadoMarket = function (n) {
    var e = this.estado;
    var precioBoleto = PRECIO_BOLETO;
    var objetos = Object.keys(OBJETOS).map(function (id) {
      id = Number(id);
      return { objeto: id, precio: precioObjeto(id, e.market.objetos[id] || 0), desde: OBJETOS[id].desde };
    });
    var msg = {
      t: "marketCatalogo",
      objetos: objetos,
      boleto: { precio: precioBoleto, compras: e.market.boleto },
      repelente: { precio: PRECIO_REPELENTE },
      superrepelente: { precio: PRECIO_SUPERREPELENTE },
      caramelo: { precio: 10, compras: e.market.caramelo },
      shiny: { precio: PRECIO_SHINY },
    };
    if (n !== undefined) msg.n = n;
    return msg;
  };

  ServidorLocal.prototype.cantidadEnInventario = function (id) {
    var inv = this.estado.inventario;
    for (var i = 0; i < inv.length; i++) if (inv[i].objeto === id) return inv[i].cantidad;
    return 0;
  };

  // Shop only: units owned = inventory + the ones equipped (item / berry) on any Pokémon
  ServidorLocal.prototype.cantidadTotal = function (id) {
    var total = this.cantidadEnInventario(id);
    var campos = camposDe(id);
    var col = this.estado.coleccion;
    for (var i = 0; i < col.length; i++) {
      for (var c = 0; c < campos.length; c++) if (col[i][campos[c]] === id) total++;
    }
    return total;
  };

  // Shop only: units that can be SOLD. The ones in the inventory, minus the ones any team still needs.
  // Teams are used one at a time, so what a team needs is counted per team and the largest one is kept
  // (not the sum). Without this, the amount you could sell changed with the team that happened to be active:
  // a berry equipped in team A came back to the inventory when team B was loaded, and selling it left A short.
  ServidorLocal.prototype.cantidadVendible = function (id) {
    var e = this.estado;
    var campos = camposDe(id);
    var enInv = this.cantidadEnInventario(id);
    if (!campos.length) return enInv;
    var activo = equipoActivoDe(e);
    var necesarias = 0;
    ((e.equipos && e.equipos.equipos) || []).forEach(function (eq) {
      var n = 0;
      (eq.lugares || []).forEach(function (s) {
        var m = miembroPorSlot(e, s);
        if (!m) return;
        var set = eq.sets && eq.sets[s];
        campos.forEach(function (campo) {
          var quiere = set && set[campo] !== undefined ? set[campo] : (eq === activo ? m[campo] : null);
          if (quiere === id) n++;
        });
      });
      if (n > necesarias) necesarias = n;
    });
    return Math.max(0, Math.min(enInv, this.cantidadTotal(id) - necesarias));
  };

  ServidorLocal.prototype.sumarAlInventario = function (id, delta) {
    var e = this.estado;
    var cantidad = this.cantidadEnInventario(id) + delta;
    e.inventario = e.inventario.filter(function (x) { return x.objeto !== id; });
    if (cantidad > 0) e.inventario.push({ objeto: id, cantidad: cantidad });
    e.inventario.sort(function (a, b) { return a.objeto - b.objeto; });
  };

  // ----- Sets per team: attacks + item + berry of each Pokémon IN that team -----
  // eq.sets[slot] = { movimientos: [id], objeto: id|null, baya: id|null }.
  // The collection keeps the "global" set exactly as before (m.movimientos / m.objeto / m.baya): it
  // is the one LOADED for the active team (activarEquipo) and it is what everything else in the game
  // reads (battles, shop, missions). Editing a Pokémon in a team writes the global one as always and
  // ALSO that team's set (espejarSet). A set is created the first time the team sees the Pokémon, as
  // a copy of the global one at that moment (sembrarSets): from then on, editing it in another team
  // does not move it. Items are real units: loading a team takes them from the inventory, or from
  // a Pokémon that is outside the team (its other team's set remembers it and takes it back when loaded).
  function invCant(e, id) {
    var inv = e.inventario || [];
    for (var i = 0; i < inv.length; i++) if (inv[i].objeto === id) return inv[i].cantidad;
    return 0;
  }
  function invSumar(e, id, delta) {
    var cantidad = invCant(e, id) + delta;
    e.inventario = (e.inventario || []).filter(function (x) { return x.objeto !== id; });
    if (cantidad > 0) e.inventario.push({ objeto: id, cantidad: cantidad });
    e.inventario.sort(function (a, b) { return a.objeto - b.objeto; });
  }
  function miembroPorSlot(e, slot) {
    var col = e.coleccion || [];
    for (var i = 0; i < col.length; i++) if (col[i].slot === slot) return col[i];
    return null;
  }
  function equipoActivoDe(e) {
    var lista = e && e.equipos && e.equipos.equipos;
    if (!Array.isArray(lista) || !lista.length) return null;
    var i = Math.min(Math.max(0, e.equipos.activo | 0), lista.length - 1);
    return lista[i] || null;
  }
  function fotoDeSet(m) {
    var f = { movimientos: (m.movimientos || []).slice(), objeto: m.objeto || null, baya: m.baya || null };
    if (m.pasiva) f.pasiva = m.pasiva;
    return f;
  }
  // The passive is also per team. A team's passive is only valid if the Pokémon has it unlocked
  // (the training rival has all of its species')
  function pasivaValida(m, id, todas) {
    if (!id) return false;
    if ((m.pasivas || []).indexOf(id) !== -1) return true;
    var P = window.__PR_PASIVAS;
    return !!(todas && P && P.deEspecie && P.deEspecie(m.dex).indexOf(id) !== -1);
  }
  // Another Pokémon (trade / form change): its old sets in every team no longer apply
  function olvidarSets(e, slot) {
    ((e && e.equipos && e.equipos.equipos) || []).forEach(function (eq) { if (eq.sets) delete eq.sets[slot]; });
  }
  // Every team gets its own set for each Pokémon it has (copy of the global one if it had none)
  function sembrarSets(e) {
    if (!e || !e.progreso || !e.equipos || !Array.isArray(e.equipos.equipos)) return;
    var porSlot = {}, active = equipoActivoDe(e);
    // MissingNo. no longer wears an Unown: older saves lose it
    (e.coleccion || []).forEach(function (m) { porSlot[m.slot] = m; delete m.unown; });
    e.equipos.equipos.forEach(function (eq) {
      if (!eq.sets || typeof eq.sets !== "object") eq.sets = {};
      (eq.lugares || []).forEach(function (s) {
        if (!eq.sets[s] && porSlot[s]) eq.sets[s] = fotoDeSet(porSlot[s]);
        // Sets made before passives were per team: they take the global one at that moment
        else if (eq.sets[s] && !eq.sets[s].pasiva && porSlot[s] && porSlot[s].pasiva) eq.sets[s].pasiva = porSlot[s].pasiva;
        if (eq.sets[s]) delete eq.sets[s].unown;
        // An older set without one of the slots: the active team takes the global one, like activarEquipo
        if (eq === active && eq.sets[s] && porSlot[s]) ["objeto", "baya"].forEach(function (c) {
          if (eq.sets[s][c] === undefined) eq.sets[s][c] = porSlot[s][c] || null;
        });
      });
      Object.keys(eq.sets).forEach(function (k) { if (!porSlot[k]) delete eq.sets[k]; });
      // The two Tera items count as one for a team: who was already in it keeps its own before a newcomer (eq.before, from
      // traspasarSets), then by the team's order. activarEquipo gives the other one back to the inventory
      var before = eq.before || [];
      delete eq.before;
      dropTeamClashes((eq.lugares || []).slice().sort(function (a, b) {
        return (before.indexOf(b) !== -1) - (before.indexOf(a) !== -1);
      }).map(function (s) { return eq.sets[s]; }), ["objeto", "baya"]);
    });
  }
  // The set of the active team follows what the global Pokémon now has (after editing it)
  function espejarSet(e, slot) {
    var eq = equipoActivoDe(e);
    var m = miembroPorSlot(e, slot);
    if (!eq || !m || (eq.lugares || []).indexOf(slot) === -1) return;
    if (!eq.sets || typeof eq.sets !== "object") eq.sets = {};
    eq.sets[slot] = fotoDeSet(m);
  }
  // Loads the active team's sets into the global ones: attacks and the items of each Pokémon in the team.
  // Returns true if anything changed. It can be called any number of times (it does nothing if all is loaded).
  function activarEquipo(e, todasLasPasivas) {
    var eq = equipoActivoDe(e);
    if (!eq || !e.progreso) return false;
    sembrarSets(e);
    var cambio = false;
    var lugares = (eq.lugares || []).filter(function (s) { return !!miembroPorSlot(e, s) && !!(eq.sets && eq.sets[s]); });
    var enEquipo = {};
    lugares.forEach(function (s) { enEquipo[s] = true; });
    lugares.forEach(function (s) {
      var m = miembroPorSlot(e, s), set = eq.sets[s];
      var ids = (set.movimientos || []).filter(function (id, i, a) { return ID_MOV[id] && a.indexOf(id) === i; })
        .slice(0, Math.max(1, huecosAbiertos(m.nivel)));
      if (ids.length) {
        var igual = ids.length === (m.movimientos || []).length && ids.every(function (id, i) { return m.movimientos[i] === id; });
        if (!igual) { m.movimientos = ids; cambio = true; }
      }
      // The team's passive; if it no longer applies (it evolved, or it is not unlocked) the set takes the global one
      if (set.pasiva && set.pasiva !== m.pasiva) {
        if (pasivaValida(m, set.pasiva, todasLasPasivas)) { m.pasiva = set.pasiva; cambio = true; }
        else if (m.pasiva) set.pasiva = m.pasiva;
      }
    });
    var campos = ["objeto", "baya"];
    var quiere = function (s, campo) {
      var set = eq.sets[s], m = miembroPorSlot(e, s);
      return set[campo] === undefined ? (m[campo] || null) : set[campo];
    };
    // 1) in both slots, what does not match goes back to the inventory (so swaps inside the team, or between the two
    // slots of a Pokémon, work)
    campos.forEach(function (campo) {
      lugares.forEach(function (s) {
        var m = miembroPorSlot(e, s);
        if (!m[campo] || m[campo] === quiere(s, campo)) return;
        invSumar(e, m[campo], 1); delete m[campo]; cambio = true;
      });
    });
    // 2) what it wants comes from the inventory or from a Pokémon outside the team
    campos.forEach(function (campo) {
      lugares.forEach(function (s) {
        var m = miembroPorSlot(e, s), id = quiere(s, campo);
        if (!id || m[campo] === id || !OBJETOS[id]) return;
        if (!cabeEnCampo(id, campo, m.dex)) return;
        if (invCant(e, id) > 0) { invSumar(e, id, -1); m[campo] = id; cambio = true; return; }
        // From a Pokémon outside the team, in any slot it can be in
        // (stop at the first one: the Pokémon and its slot are kept together)
        var donde = null, otro = null;
        (e.coleccion || []).some(function (x) {
          if (enEquipo[x.slot]) return false;
          var c = camposDe(id).filter(function (c) { return x[c] === id; })[0];
          if (!c) return false;
          otro = x;
          donde = c;
          return true;
        });
        if (otro) { delete otro[donde]; m[campo] = id; cambio = true; }
      });
    });
    return cambio;
  }
  // The new team list keeps the sets of the team it comes from (by name; if it was renamed, by position)
  function traspasarSets(viejos, nuevos) {
    var usado = {};
    var nombresNuevos = {};
    nuevos.forEach(function (eq) { nombresNuevos[eq.nombre] = true; });
    var origen = nuevos.map(function (eq) {
      for (var i = 0; i < viejos.length; i++) if (!usado[i] && viejos[i].nombre === eq.nombre) { usado[i] = true; return viejos[i]; }
      return null;
    });
    nuevos.forEach(function (eq, i) {
      if (origen[i]) return;
      var v = viejos[i];
      if (v && !usado[i] && !nombresNuevos[v.nombre]) { usado[i] = true; origen[i] = v; }
    });
    nuevos.forEach(function (eq, i) {
      if (!origen[i]) return;
      if (origen[i].sets) eq.sets = JSON.parse(JSON.stringify(origen[i].sets));
      // Who was already in the team: sembrarSets reads it and deletes it
      eq.before = (origen[i].lugares || []).slice();
    });
  }
  // The client sees the global sets (collection) and, per team, only what the strip needs to show the attacks, item,
  // and berry of a team BEFORE the server answers a team change (arrows): the team strip paints at once
  // with these instead of waiting for the answer. Passives and the rest of the set stay on the server.
  function equiposParaCliente(eqs) {
    if (!eqs || !Array.isArray(eqs.equipos)) return eqs;
    return Object.assign({}, eqs, {
      equipos: eqs.equipos.map(function (eq) {
        var o = { nombre: eq.nombre, lugares: eq.lugares };
        if (eq.sets && typeof eq.sets === "object") {
          o.sets = {};
          Object.keys(eq.sets).forEach(function (k) {
            var s = eq.sets[k];
            o.sets[k] = { movimientos: (s.movimientos || []).slice(), objeto: s.objeto, baya: s.baya };
          });
        }
        return o;
      }),
    });
  }

  // equip / berry: the item it had returns to the inventory and the new one comes from there.
  // If none is left, it is taken from a Pokémon that is outside the active team (it belongs to its other team).
  ServidorLocal.prototype.ponerObjeto = function (n, slot, campo, clase, id) {
    var e = this.estado;
    var m = this.buscarSlot(slot);
    if (!m || !e.progreso) return this.mensajeHistoria(n, "slot");
    sembrarSets(e);
    var prestado = null;
    var prestadoDe = null;
    if (id !== undefined) {
      if (!cabeEnCampo(id, campo, m.dex)) return this.mensajeHistoria(n, "objeto");
      // One Z crystal, one policy and one Tera item per Pokémon, and never the same item twice, counting the other slot
      if (!cabeJuntoA(id, m[otroCampo(campo)])) return this.mensajeHistoria(n, "objeto");
      if (this.cantidadEnInventario(id) <= 0) {
        var eq = equipoActivoDe(e);
        if (eq && (eq.lugares || []).indexOf(slot) !== -1) {
          // The first one outside the team that holds it, and in which slot (stop there: both are kept together)
          (e.coleccion || []).some(function (x) {
            if (x.slot === slot || (eq.lugares || []).indexOf(x.slot) !== -1) return false;
            var c = camposDe(id).filter(function (c) { return x[c] === id; })[0];
            if (!c) return false;
            prestado = x;
            prestadoDe = c;
            return true;
          });
        }
        if (!prestado) return this.mensajeHistoria(n, "objeto");
      }
    }
    if (m[campo] === id) return this.mensajeHistoria(n, "nada");
    // The two Tera items count as one for the team: a teammate with the other one gives it back to the inventory
    var team = equipoActivoDe(e);
    if (id !== undefined && team && (team.lugares || []).indexOf(slot) !== -1) {
      team.lugares.forEach(function (s) {
        var mate = s === slot ? null : miembroPorSlot(e, s), set = team.sets && team.sets[s];
        if (mate) ["objeto", "baya"].forEach(function (c) {
          // Also the one its set remembers without holding it: it would come back to it on the next fight
          if (set && clashInTeam(id, set[c])) set[c] = null;
          if (!clashInTeam(id, mate[c])) return;
          invSumar(e, mate[c], 1);
          delete mate[c];
          espejarSet(e, s);
        });
      });
    }
    if (m[campo] !== undefined) this.sumarAlInventario(m[campo], 1);
    if (id === undefined) delete m[campo];
    else {
      if (prestado) delete prestado[prestadoDe]; else this.sumarAlInventario(id, -1);
      m[campo] = id;
    }
    espejarSet(e, slot);
    this.guardar();
    return this.mensajeHistoria(n);
  };

  // ----- battles -----

  ServidorLocal.prototype.miembroParaPelea = function (slot) {
    // The active team's attacks and items are what goes into the fight
    if (!this.real && activarEquipo(this.estado)) this.guardar();
    var m = null;
    for (var i = 0; i < this.estado.coleccion.length; i++) {
      if (this.estado.coleccion[i].slot === slot) { m = this.estado.coleccion[i]; break; }
    }
    var out = m ? this.miembroDe(m) : null;
    if (out && out.shiny && this.shinyOculto(m.dex)) delete out.shiny;
    return out;
  };

  // The shiny obtained is stored in the Pokémon. shinyOculto is the list of species
  // whose shine the player turned off in the Pokédex. It can be turned back on.
  ServidorLocal.prototype.shinyOculto = function (dex) {
    var lista = this.estado.shinyOculto;
    return Array.isArray(lista) && lista.indexOf(dex) !== -1;
  };
  ServidorLocal.prototype.alternarShinyVisto = function (dex) {
    var e = this.estado;
    var enColeccion = e.coleccion.some(function (m) { return m.dex === dex && m.shiny; });
    var mega = Array.isArray(e.megasShiny) && e.megasShiny.indexOf(dex) !== -1;
    if (!enColeccion && !mega) return null;
    if (!Array.isArray(e.shinyOculto)) e.shinyOculto = [];
    var i = e.shinyOculto.indexOf(dex);
    if (i === -1) e.shinyOculto.push(dex);
    else e.shinyOculto.splice(i, 1);
    this.guardar();
    if (this.emitir) this.emitir(this.mensajeHistoria());
    window.__PR_SHINY_OCULTO = new Set(e.shinyOculto);
    return e.shinyOculto.indexOf(dex) !== -1;
  };

  // A Pokémon from a collection, as the fight receives it (key, level, attacks and items)
  ServidorLocal.prototype.miembroDe = function (m) {
    var key = this.keyDe(m.dex);
    if (!key) return null;
    var out = {
      key: key,
      nivel: m.nivel,
      movimientos: m.movimientos.map(function (id) { return ID_MOV[id]; }).filter(Boolean),
    };
    if (m.shiny) out.shiny = true;
    if (m.objeto) out.equipable = m.objeto;
    if (m.baya) out.baya = m.baya;
    if (m.pasiva) out.pasiva = m.pasiva;
    if (m.slot != null) out.slot = m.slot;
    // Its EV, nature and friendship (a Pokémon added since the last save gets them here; saved on the next save)
    completarEvNat([m]);
    out.ev = window.__PR_NATURALEZAS.copiaEv(m.ev);
    out.naturaleza = m.naturaleza;
    out.friendship = m.friendship;
    return out;
  };

  // Rival of an event mission: fixed team from datos-eventos.js. If the Pokémon brings
  // written attacks, those are used. If not (Ditto), they are built by level.
  // Lone Pokémon fight without a trainer; the ambush brings a second trainer (extra).
  // nivelEquipo: if the mission was already won, all (the extra too) come out at that level.
  ServidorLocal.prototype.equipoDeEvento = function (mision, nivelEquipo) {
    var self = this, rv = mision.rival;
    var nivelDe = function (escrito) { return nivelEquipo > 0 ? nivelEquipo : escrito; };
    // clave: where its fixed EV and nature are (fixed-ev-data.js)
    var armar = function (lista, clave) {
      return lista.map(function (p, i) {
        var key = p[0], pk = self.manifest && self.manifest.pokemon[key];
        var dex = pk ? pk.dex : 0;
        var nivel = nivelDe(p[1]);
        var escritos = Array.isArray(p[2]) ? p[2].filter(function (id) { return MOV_ID[id]; }) : [];
        var ev = { key: key, nivel: nivel, movimientos: escritos.length ? escritos : self.movimientosAlNivel(dex, key, nivel) };
        // Hand-written passive (4th field); if there is none, the battle sets a random one
        if (typeof p[3] === "string") ev.pasiva = p[3];
        // Item and berry (5th and 6th fields, catalog ids)
        if (p[4]) ev.equipable = p[4];
        if (p[5]) ev.baya = p[5];
        var f = window.__PR_NATURALEZAS.fijo(clave, i, key);
        if (f) { ev.ev = f.ev; ev.naturaleza = f.naturaleza; }
        return ev;
      });
    };
    var r = {
      entrenador: rv.pokemon ? "evento" : rv.entrenador,
      nombre: textosMision(buscarMision(mision.id).evento, mision).rival,
      equipo: armar(rv.equipo, "evento:" + mision.id),
      ia: { habilidad: rv.habilidad, personalidad: rv.personalidad },
    };
    if (rv.pokemon) r.sinEntrenador = true;
    if (rv.extra) r.extra = rv.extra.map(function (x, k) {
      return { entrenador: x.entrenador, equipo: armar(x.equipo, "evento:" + mision.id + ":extra" + k), ia: { habilidad: x.habilidad, personalidad: x.personalidad } };
    });
    return r;
  };

  ServidorLocal.prototype.equipoRival = function (entrenadorId) {
    var t = ENTRENADORES[entrenadorId];
    if (!t) return null;
    var lista = t.equipo.slice(0, cuantosSaca(entrenadorId, this.estado.progreso));
    return {
      entrenador: entrenadorId,
      nombre: entrenadorId,
      equipo: lista.map(function (p, i) {
        var m = { key: p.especie, nivel: p.nivel, movimientos: p.movimientos.slice() };
        // Fixed EV and nature (fixed-ev-data.js)
        var f = window.__PR_NATURALEZAS.fijo("entrenador:" + entrenadorId, i, p.especie);
        if (f) { m.ev = f.ev; m.naturaleza = f.naturaleza; }
        // Leaders' item and berry (datos-entrenadores.js)
        if (p.equipable) m.equipable = p.equipable;
        if (p.baya) m.baya = p.baya;
        // Hand-written passive; if there is none, the battle sets a random one
        if (p.pasiva) m.pasiva = p.pasiva;
        return m;
      }),
      ia: { habilidad: t.habilidad, personalidad: t.personalidad || "balanceado" },
    };
  };

  function nivelRivalPonderado(niveles) {
    if (!niveles.length) return 5;
    var promedio = niveles.reduce(function (suma, nivel) { return suma + nivel; }, 0) / niveles.length;
    var maximo = Math.max.apply(null, niveles);
    return Math.round(maximo * 0.75 + promedio * 0.25);
  }

  function nivelesDeRuta(nivel, cantidad) {
    var ajustes = [[], [0], [-2, 2], [-3, 0, 3], [-4, -1, 1, 4], [-4, -2, 0, 2, 4], [-5, -3, -1, 1, 3, 5]];
    return ajustes[cantidad].map(function (ajuste) { return Math.max(5, Math.min(100, nivel + ajuste)); });
  }

  function familiaRival(dex) {
    var vistos = {};
    while (!vistos[dex]) {
      vistos[dex] = true;
      if (PREVIA_DE[dex]) dex = PREVIA_DE[dex].de;
      else if (dex > 1000 && dex < 7000) dex %= 1000;
      else break;
    }
    return dex;
  }

  function sortearShinyRival(mon) {
    if (Math.random() < 1 / 255) mon.shiny = true;
  }

  // Route battle: "a random rival" to gather gold and tickets, not the gym ladder.
  // Common trainer (not leader, elite or champion) of the already open stages. Their Pokémon come out
  // at random from the types of their class (TIPOS_DE_RUTA), without repeating species, at a weighted level of
  // your starters. Evolutions open with badges and weigh more the further you advance
  // (PESOS_DE_RUTA); pre-evolutions never come out of the group. From the 4th badge, sometimes
  // that team is split with their route partner (DOBLE_RUTA).
  ServidorLocal.prototype.equipoDeRuta = function (titulares) {
    var e = this.estado;
    var self = this;
    var medallas = medallasDe(e.progreso);

    var comunes = [];
    for (var etapa = 1; etapa <= Math.min(medallas + 1, 8); etapa++) {
      var lista = POR_ETAPA[etapa] || [];
      comunes = comunes.concat(lista.slice(0, -1));
    }
    // The added trainer of each stage joins the route pool when that stage opens (the youngster: with the league)
    Object.keys(RUTA_NUEVOS).forEach(function (nid) {
      if (RUTA_NUEVOS[nid].etapa <= medallas + 1) comunes.push(nid);
    });
    if (comunes.length === 0) comunes = ["camper"];
    var id = comunes[(Math.random() * comunes.length) | 0];
    var t = metaRuta(id);

    var niveles = (titulares || []).map(function (slot) { var m = self.buscarSlot(slot); return m ? m.nivel : 5; });
    var nivel = nivelRivalPonderado(niveles);
    nivel = Math.max(5, Math.min(100, nivel));
    var equipo = [];
    // The first route battle is against a single one (you start with a single starter)
    var cuantos = e.progreso && e.progreso.rutas > 0 ? topeEquipo(e.progreso) : 1;
    var nivelesRivales = nivelesDeRuta(nivel, cuantos);
    var pool = this.poolDeRuta(id, medallas, nivelesRivales[nivelesRivales.length - 1]);
    var lugares = topeEquipo(e.progreso);
    var otro = null;
    if (lugares >= DOBLE_RUTA.desde && cuantos > 1 && pool.length > 1 && Math.random() < chanceDobleRuta(e.progreso)) {
      otro = COMPANERO_DE_RUTA[id];
      if (comunes.indexOf(otro) === -1) {
        var otros = comunes.filter(function (x) { return x !== id; });
        otro = otros.length ? otros[(Math.random() * otros.length) | 0] : null;
      }
      if (otro === id) otro = null;
    }
    var familias = {};
    while (equipo.length < cuantos && pool.length) {
      var nivelIndividual = nivelesRivales[equipo.length];
      var elegibles = pool.filter(function (x) { return nivelMinimoDeEspecie(x.dex) <= nivelIndividual; });
      if (!elegibles.length) {
        nivelIndividual = Math.max(nivelIndividual, Math.min.apply(null, pool.map(function (x) { return nivelMinimoDeEspecie(x.dex); })));
        elegibles = pool.filter(function (x) { return nivelMinimoDeEspecie(x.dex) <= nivelIndividual; });
      }
      var disponibles = otro ? elegibles.filter(function (x) { return !familias[familiaRival(x.dex)]; }) : elegibles;
      if (!disponibles.length) disponibles = elegibles;
      var total = disponibles.reduce(function (s, x) { return s + x.peso; }, 0);
      var r = Math.random() * total;
      var i = 0;
      while (i < disponibles.length - 1 && r >= disponibles[i].peso) { r -= disponibles[i].peso; i++; }
      var elegido = disponibles[i];
      var dex = elegido.dex;
      pool.splice(pool.indexOf(elegido), 1);
      if (otro) pool = pool.filter(function (x) { return x.dex !== dex; });
      var key = this.keyDe(dex);
      if (!key) continue;
      var chanceObjeto = OBJETOS_DE_RUTA.chance + OBJETOS_DE_RUTA.porVuelta * ((e.progreso && e.progreso.newGamePlus) || 0);
      var withBerry = Math.random() < chanceObjeto;
      var m = { key: key, nivel: nivelIndividual, movimientos: this.movimientosDeRuta(dex, key, nivelIndividual, withBerry), movsSorteados: true };
      // Route: a random amount of EV (0–127) spread at random, and a random nature
      m.ev = window.__PR_NATURALEZAS.evAzar();
      m.naturaleza = window.__PR_NATURALEZAS.azar();
      if (otro) familias[familiaRival(dex)] = true;
      sortearShinyRival(m);
      var objeto = Math.random() < chanceObjeto ? objetoAcorde(this.manifest, "equipable", dex, key, m.movimientos, medallas) : null;
      var baya = withBerry ? objetoAcorde(this.manifest, "baya", dex, key, m.movimientos, medallas, { pasiva: m.pasiva }) : null;
      if (objeto) m.equipable = objeto;
      if (baya) m.baya = baya;
      fijarCampoDeSemilla(m, dex);
      conExclusivo(m, dex, medallas);
      equipo.push(m);
    }
    if (equipo.length === 0) return this.equipoRival(id) || this.equipoRival("camper");
    this.replaceUseless(equipo);
    equipo = barajar(equipo);

    var salida = {
      entrenador: id,
      nombre: id,
      equipo: equipo,
      ia: { habilidad: t.habilidad, personalidad: t.personalidad || "balanceado" },
    };
    // Sometimes the team is split with the route partner. Same Pokémon list:
    // the first half (if there are 5, 3) stays with this one and the rest enters with the other.
    if (otro && equipo.length > 1) {
      var corte = Math.ceil(equipo.length / 2);
      var t2 = metaRuta(otro);
      salida.equipo = equipo.slice(0, corte);
      salida.extra = [{
        entrenador: otro,
        equipo: equipo.slice(corte),
        ia: { habilidad: t2.habilidad, personalidad: t2.personalidad || "balanceado" },
      }];
    }
    return salida;
  };

  // Kanto species (without legendaries) of the trainer's types, with their weight according to
  // evolutionary stage and badges
  ServidorLocal.prototype.poolDeRuta = function (id, medallas, nivel) {
    var nuevo = RUTA_NUEVOS[id];
    var cualquierTipo = !!nuevo && !nuevo.tipos;
    var tipos = TIPOS_DE_RUTA[id] || (nuevo && nuevo.tipos) || ["normal"];
    var pesos = PESOS_DE_RUTA.filter(function (p) { return medallas >= p.desde; }).pop().pesos;
    var pool = [];
    var especies = especiesDeRival();
    for (var k = 0; k < especies.length; k++) {
      var dex = especies[k];
      if (NO_ENTRENAN[dex]) continue;
      if (nivel !== undefined && nivelMinimoDeEspecie(dex) > nivel) continue;
      var key = this.keyDe(dex);
      var p = key && this.manifest && this.manifest.pokemon[key];
      if (!p || (!cualquierTipo && !p.tipos.some(function (tp) { return tipos.indexOf(tp) !== -1; }))) continue;
      var peso = pesos[etapaEvolutiva(dex) - 1];
      if (peso > 0) pool.push({ dex: dex, peso: peso });
    }
    return pool;
  };

  // Route arena: common trainers fight in the normal arena (stadium, without a gym
  // theme). Gyms always use their own: ENTRENADORES[id].mapa.
  // As champion, each route battle rolls a real arena, stadium included.
  ServidorLocal.prototype.arenaDeRuta = function () {
    return "estadio";
  };
  ServidorLocal.prototype.arenaDeRutaCampeon = function (progreso) {
    if (!campeonVigente(progreso)) return this.arenaDeRuta();
    var arenas = mapasDeArena();
    return arenas[(Math.random() * arenas.length) | 0];
  };

  // ----- defend your title -----

  // The challenger is chosen in advance (the start screen shows it) and changes after each defense
  ServidorLocal.prototype.retador = function () {
    var p = (this.real || this.estado).progreso;
    if (!p) return null;
    if (DEFENSA.retadores.indexOf(p.retador) === -1) {
      // Random, but none repeats until all of them have come out (progreso.challengersSeen): then a new round
      // starts, never with the one that closed the last round
      var vistos = Array.isArray(p.challengersSeen) ? p.challengersSeen : [];
      var quedan = DEFENSA.retadores.filter(function (id) { return vistos.indexOf(id) === -1; });
      if (!quedan.length) {
        var ultimo = vistos[vistos.length - 1];
        vistos = [];
        quedan = DEFENSA.retadores.filter(function (id) { return id !== ultimo; });
      }
      p.retador = quedan[(Math.random() * quedan.length) | 0];
      vistos.push(p.retador);
      p.challengersSeen = vistos;
      this.guardar();
    }
    return p.retador;
  };

  // As many as your allowed starters, at the level of your highest Pokémon. Only the final
  // evolution (Snorlax and the legendaries enter: they do not evolve further). More weight on the
  // third stage, half with item and berry.
  ServidorLocal.prototype.equipoDeDefensa = function (titulares) {
    var e = this.estado;
    var self = this;
    var id = this.retador();
    var t = metaRuta(id);
    var niveles = (titulares || []).map(function (slot) { var m = self.buscarSlot(slot); return m ? m.nivel : 5; });
    var nivel = Math.max(5, Math.min(100, Math.max.apply(null, [5].concat(niveles))));
    var pool = [];
    // Kanto, new evolutions and regional forms (not the megas): same weight per stage
    var formas = Object.keys(this.dexAKey).map(Number).filter(function (d) { return (d > 1000 && d < 7000) || KANTO_DE_CONVERGENTE[d]; });
    especiesDeRival().concat(formas).forEach(function (dex) {
      if (!self.keyDe(dex) || nivelMinimoDeEspecie(dex) > nivel) return;
      // Metapod, Onix, Rhydon: they still evolve. Butterfree, Steelix, Snorlax: they do not.
      if ((EVOLUCIONA[dex] || []).length) return;
      pool.push({ dex: dex, peso: DEFENSA.pesos[etapaEvolutiva(dex) - 1] });
    });
    var equipo = [];
    while (equipo.length < topeEquipo(e.progreso) && pool.length) {
      var total = pool.reduce(function (s, x) { return s + x.peso; }, 0);
      var r = Math.random() * total;
      var i = 0;
      while (i < pool.length - 1 && r >= pool[i].peso) { r -= pool[i].peso; i++; }
      var dx = pool.splice(i, 1)[0].dex;
      var key = this.keyDe(dx);
      var withBerry = Math.random() < DEFENSA.chanceObjeto;
      var m = { key: key, nivel: nivel, movimientos: this.movimientosDeRuta(dx, key, nivel, withBerry), movsSorteados: true };
      // Title defense: always 127 EV maximizing its highest stats, and a random nature
      m.ev = window.__PR_NATURALEZAS.evMaximo(self.manifest && self.manifest.pokemon[key] && self.manifest.pokemon[key].stats);
      m.naturaleza = window.__PR_NATURALEZAS.azar();
      sortearShinyRival(m);
      if (Math.random() < DEFENSA.chanceObjeto) m.equipable = objetoAcorde(self.manifest, "equipable", dx, key, m.movimientos, null);
      if (withBerry) m.baya = objetoAcorde(self.manifest, "baya", dx, key, m.movimientos, null, { gemas: true, cristales: true, pasiva: m.pasiva });
      fijarCampoDeSemilla(m, dx);
      if (!m.equipable) delete m.equipable;
      if (!m.baya) delete m.baya;
      // If it can mega evolve, half of the time it carries its mega stone (Charizard and
      // Mewtwo: X or Y at random)
      var piedras = piedrasDeMega(dx);
      if (piedras.length && Math.random() < DEFENSA.chanceMega) m.equipable = Number(piedras[(Math.random() * piedras.length) | 0]);
      conExclusivo(m, dx, null);
      equipo.push(m);
    }
    // Dynamax/Tera mirror as in the tournament (does not override megas; LS does not enter here)
    this.aplicarEspecialesDinamaxTera(
      [equipo],
      this.especialesDinamaxTeraDelJugador(titulares)
    );
    this.replaceUseless(equipo);
    return {
      entrenador: id,
      nombre: id,
      equipo: equipo,
      ia: { habilidad: DEFENSA.habilidad, personalidad: t.personalidad || "balanceado" },
    };
  };

  // ----- training -----
  // Config in estado.entrenamiento: { mapa, dano, ia, oponentes, trainers, rival }. The rival is a virtual
  // collection (all species that can be trained) with its own team and inventory,
  // edited with the game's same team editor (editarRival).

  ServidorLocal.prototype.configEntrenamiento = function () {
    var base = this.real || this.estado;
    var c = base.entrenamiento;
    if (!c || typeof c !== "object") c = base.entrenamiento = {};
    if (window.__PR_ARENAS && mapasDeEntrenamiento(base).indexOf(c.mapa) === -1) c.mapa = "azar";
    if (typeof c.dano !== "boolean") c.dano = false;
    if (IAS_ENTRENAMIENTO.indexOf(c.ia) === -1) c.ia = "ninguna";
    if (OPONENTES_ENTRENAMIENTO.indexOf(c.oponentes) === -1) c.oponentes = "individual";
    if (OPONENTES_ENTRENAMIENTO.indexOf(c.equipo) === -1) c.equipo = "individual";
    var T = c.trainers && typeof c.trainers === "object" ? c.trainers : (c.trainers = {});
    Object.keys(TRAINING_TRAINERS).forEach(function (seat) {
      if (T[seat] !== window.__PR_TRAINER_PICK.RANDOM && trainersFor(base, seat).indexOf(T[seat]) === -1) T[seat] = TRAINING_TRAINERS[seat];
    });
    return c;
  };

  // With level, all end up at that level (that of your highest-level Pokémon) and the
  // attacks they do not yet learn are removed
  ServidorLocal.prototype.rivalEntrenamiento = function (nivel) {
    var c = this.configEntrenamiento();
    var real = this.real || this.estado;
    var self = this;
    var r = c.rival;
    if (!r || !Array.isArray(r.coleccion) || !r.equipos) {
      r = estadoInicial(real.apodo);
      r.coleccion = [];
      for (var d = 1; d <= ULTIMO_DE_KANTO; d++) {
        if (NO_ENTRENAN[d] || !this.keyDe(d)) continue;
        r.coleccion.push({ slot: r.coleccion.length, dex: d, nivel: 0, movimientos: [] });
      }
      var lugares = RIVAL_POR_DEFECTO.map(function (dex) {
        var m = r.coleccion.filter(function (x) { return x.dex === dex; })[0];
        return m ? m.slot : 0;
      });
      r.equipos = { equipos: [{ nombre: TEXTOS_EQUIPO().rival, lugares: lugares }], activo: 0, favoritos: [] };
      r.inventario = [];
      c.rival = r;
    }
    if (!Array.isArray(r.inventario)) r.inventario = [];
    // Only the species you had (those in your Pokédex): new ones are added and the
    // others removed, without touching those already there (they keep their place, attacks and items)
    var vistos = this.tenidos(real);
    if (!Object.keys(vistos).length) RIVAL_POR_DEFECTO.forEach(function (dx) { vistos[dx] = true; });
    var porDex = {};
    var ultimo = -1;
    r.coleccion.forEach(function (m) { porDex[m.dex] = m; ultimo = Math.max(ultimo, m.slot); });
    var coleccion = [];
    // Everyone you had, also legendaries and MissingNo. (dex 1000)
    Object.keys(vistos).map(Number).sort(function (a, b) { return a - b; }).forEach(function (dv) {
      if (!this.keyDe(dv)) return;
      coleccion.push(porDex[dv] || { slot: ++ultimo, dex: dv, nivel: 0, movimientos: [] });
    }, this);
    r.coleccion = coleccion;
    // Same shine as yours: a species is shiny if you have a shiny one and did not hide it in the Pokédex
    var brillan = {};
    (real.coleccion || []).forEach(function (m) { if (m.shiny) brillan[m.dex] = true; });
    var ocultos = real.shinyOculto || [];
    coleccion.forEach(function (m) {
      if (brillan[m.dex] && ocultos.indexOf(m.dex) === -1) m.shiny = true;
      else delete m.shiny;
    });
    // Training simulates a fight between your own Pokémon: the rival has the EV, the nature and the friendship of yours
    // of the same species. A species you no longer have keeps the last ones it copied.
    var tuyos = {};
    (real.coleccion || []).forEach(function (m) { if (!tuyos[m.dex]) tuyos[m.dex] = m; });
    completarEvNat(real.coleccion);
    coleccion.forEach(function (m) {
      var t = tuyos[m.dex];
      if (!t) return;
      m.ev = window.__PR_NATURALEZAS.copiaEv(t.ev);
      m.naturaleza = t.naturaleza;
      m.friendship = t.friendship;
    });
    completarEvNat(coleccion);
    // AI inventory: 1 of each item × available Pokémon (to equip everyone when testing)
    var nMons = Math.max(1, coleccion.length);
    var tiene = {};
    r.inventario.forEach(function (it) {
      tiene[it.objeto] = true;
      if (OBJETOS[it.objeto] && OBJETOS[it.objeto].clase !== "pocion") it.cantidad = nMons;
    });
    Object.keys(OBJETOS).forEach(function (id) {
      if (OBJETOS[id].clase === "pocion" || tiene[Number(id)]) return;
      r.inventario.push({ objeto: Number(id), cantidad: nMons });
    });
    var slots = {};
    coleccion.forEach(function (m) { slots[m.slot] = true; });
    r.equipos.equipos.forEach(function (eq) {
      eq.lugares = eq.lugares.filter(function (s) { return slots[s]; });
      if (eq.lugares.length) return;
      var preferidos = coleccion.filter(function (m) { return RIVAL_POR_DEFECTO.indexOf(m.dex) !== -1; });
      eq.lugares = preferidos.concat(coleccion.filter(function (m) { return preferidos.indexOf(m) === -1; }))
        .slice(0, 3).map(function (m) { return m.slot; });
    });
    r.progreso = Object.assign({}, real.progreso || {}, { caramelos: 0 });
    r.run = null;
    if (nivel) {
      nivel = Math.max(1, Math.min(100, nivel | 0));
      r.coleccion.forEach(function (m) {
        if (m.nivel === nivel && m.movimientos.length) return;
        m.nivel = nivel;
        var tabla = NIVELMIN[String(m.dex)] || {};
        var filtrar = function (lista) {
          return (lista || []).filter(function (id) {
            var mov = ID_MOV[id];
            return mov && (tabla[mov] === undefined || tabla[mov] <= nivel);
          }).slice(0, Math.max(1, huecosAbiertos(nivel)));
        };
        var validos = filtrar(m.movimientos);
        m.movimientos = validos.length ? validos : self.movimientosNuevos(m.dex, nivel);
        // The attacks each rival team has for it (its sets) are cut to the same level
        r.equipos.equipos.forEach(function (eq) {
          var set = eq.sets && eq.sets[m.slot];
          if (!set) return;
          var propios = filtrar(set.movimientos);
          set.movimientos = propios.length ? propios : m.movimientos.slice();
        });
      });
    }
    return r;
  };

  ServidorLocal.prototype.titularesDelRival = function (r) {
    // Same as yours: the rival team's own attacks and items (its sets) are loaded
    activarEquipo(r, true);
    var eq = r.equipos.equipos[r.equipos.activo || 0] || r.equipos.equipos[0];
    var self = this;
    return (eq ? eq.lugares : []).map(function (slot) {
      var m = r.coleccion.filter(function (x) { return x.slot === slot; })[0];
      return m ? self.miembroDe(m) : null;
    }).filter(Boolean);
  };

  // Training level: that of your highest-level starter
  ServidorLocal.prototype.nivelDeEntrenamiento = function (titulares) {
    var self = this;
    var niveles = (titulares || []).map(function (slot) { var m = self.buscarSlot(slot); return m ? m.nivel : 0; });
    return Math.max.apply(null, [5].concat(niveles));
  };

  // Who comes out in each seat of this training, the RANDOM ones already drawn: { player, ally?, rival, rivalAlly? }
  ServidorLocal.prototype.trainersOfTraining = function (titulares) {
    var c = this.configEntrenamiento(), pool = trainersToChoose(this.real || this.estado);
    var seats = [{ id: "player", side: 0 }, { id: "rival", side: 1 }];
    if (c.equipo === "doble" && titulares.length > 1) seats.push({ id: "ally", side: 0 });
    if (c.oponentes === "doble") seats.push({ id: "rivalAlly", side: 1 });
    var out = {};
    window.__PR_TRAINER_PICK.draw(seats.map(function (s) {
      return { side: s.side, choice: c.trainers[s.id], pool: pool };
    })).forEach(function (id, i) { out[seats[i].id] = id; });
    return out;
  };

  ServidorLocal.prototype.equipoDeEntrenamiento = function (nivel, trainers) {
    var c = this.configEntrenamiento();
    var equipo = this.titularesDelRival(this.rivalEntrenamiento(nivel));
    // No damage: nobody loses HP (window.__PR_SIN_DANO, set in abrirPelea); the hits still show their damage
    // No pocket: in training stolen or eaten berries are not stored (no prizes)
    // In doubles, the first half stays with the first rival and the rest enters with the second one
    // (same side). With a single Pokémon there is nobody to split: it is still one rival.
    var ia = { habilidad: 5, personalidad: "balanceado" };
    var salida = {
      entrenador: trainers.rival,
      nombre: window.PR_IDIOMA.t("trainers." + trainers.rival),
      equipo: equipo,
      ia: ia,
    };
    if (c.oponentes === "doble" && equipo.length > 1) {
      var corte = Math.ceil(equipo.length / 2);
      salida.equipo = equipo.slice(0, corte);
      salida.extra = [{ entrenador: trainers.rivalAlly, equipo: equipo.slice(corte), ia: ia }];
    }
    return salida;
  };

  // Switches the active state to the rival's (to edit it with the game's editor) or returns it
  ServidorLocal.prototype.editarRival = function (activo, nivel) {
    if (activo && !this.real) {
      var r = this.rivalEntrenamiento(nivel);
      activarEquipo(r, true);
      this.real = this.estado;
      this.estado = r;
    } else if (!activo && this.real) {
      this.estado = this.real;
      this.real = null;
      this.copiaRival = null;
    } else {
      return;
    }
    this.guardar();
    if (this.emitir) this.emitir(this.mensajeHistoria());
  };

  // Final evolutions of a species (all branches: Eevee, Poliwhirl, Slowpoke…)
  function finalesDe(dex, prof) {
    var ev = EVOLUCIONA[dex] || [];
    if (!ev.length || (prof || 0) > 6) return [dex];
    var out = [];
    ev.forEach(function (x) { out = out.concat(finalesDe(x.a, (prof || 0) + 1)); });
    return out.length ? out : [dex];
  }
  // Tournaments: their final evolution, Kanto or from a regional form (forms share the
  // last 3 digits: 110 Weezing, 2110 Galarian; megas, from 7000, do not). If the form
  // evolves differently (Galarian Farfetch'd → Sirfetch'd), it is followed to the end.
  ServidorLocal.prototype.variarEspecie = function (dex) {
    var self = this;
    var unoDe = function (l) { return l[(Math.random() * l.length) | 0]; };
    var fin = unoDe(finalesDe(dex));
    var base = fin % 1000;
    var variantes = Object.keys(this.dexAKey).map(Number).filter(function (d) {
      return (d < 7000 && d % 1000 === base && self.keyDe(d)) || (CONVERGENTE_DE[base] === d && self.keyDe(d));
    });
    // The Kanto one most of the time; a regional one (or the convergent), with TORNEO.regional (all together)
    var deKanto = variantes.filter(function (d) { return d < 1000 && !KANTO_DE_CONVERGENTE[d]; });
    var regionales = variantes.filter(function (d) { return d >= 1000 || KANTO_DE_CONVERGENTE[d]; });
    var elegido = !variantes.length ? fin
      : !regionales.length ? unoDe(deKanto)
      : !deKanto.length || Math.random() < TORNEO.regional ? unoDe(regionales)
      : unoDe(deKanto);
    var ultimo = unoDe(finalesDe(elegido));
    return self.keyDe(ultimo) ? ultimo : fin;
  };
  // The same Pokémon whatever its form: regional forms, megas and Gigamax share the last 3 digits of the number. New
  // evolutions and convergent species have a number of their own: they are other Pokémon
  function speciesOf(dex) { return dex % 1000; }
  // If its final evolution is already taken (Lance: Dragonair → Dragonite, and there is one already; or the other rival
  // of a doubles battle has it), another final species that shares a type with the original and is not taken, or one
  // from TORNEO.extras (the finals that do not come out of Last Stand). No legendaries except
  // the extras; only Kanto, new evolutions and regional forms. usados: the species taken, by speciesOf
  ServidorLocal.prototype.reemplazoDe = function (dex, usados) {
    var self = this;
    var p = this.manifest && this.manifest.pokemon[this.keyDe(dex)];
    var tipos = (p && p.tipos) || [];
    var extras = TORNEO.extras || [];
    var formas = Object.keys(this.dexAKey).map(Number).filter(function (d) { return (d > 1000 && d < 7000) || KANTO_DE_CONVERGENTE[d]; });
    var lista = especiesDeRival().concat(formas).filter(function (d) {
      if (!self.keyDe(d) || usados[speciesOf(d)] || d === 132 || (EVOLUCIONA[d] || []).length) return false;
      var esExtra = extras.indexOf(d) !== -1;
      if (NO_ENTRENAN[d % 1000] && !esExtra) return false;
      if (esExtra) return true;
      var q = self.manifest.pokemon[self.keyDe(d)];
      return q && q.tipos.some(function (t) { return tipos.indexOf(t) !== -1; });
    });
    return lista.length ? lista[(Math.random() * lista.length) | 0] : 0;
  };

  // What the player carries in the fighting team (tournament/defense): Band / Tera Shard / Orb.
  // `equipo` = roster `[{slot}]` or list of slots (defense starters).
  ServidorLocal.prototype.especialesDinamaxTeraDelJugador = function (equipo) {
    var out = { dinamax: false, teraNatural: false, teraAstral: false };
    var slots = {};
    (equipo || []).forEach(function (r) {
      var s = r && typeof r === "object" ? r.slot : r;
      if (s != null) slots[s] = true;
    });
    (this.estado.coleccion || []).forEach(function (m) {
      if (!slots[m.slot]) return;
      [m.objeto, m.baya].forEach(function (id) {
        if (id === ID_BANDA_DINAMAX) out.dinamax = true;
        else if (id === ID_TERALITO) out.teraNatural = true;
        else if (id === ID_ORBE_TERA) out.teraAstral = true;
      });
    });
    return out;
  };
  // Alias in case an old call remained
  ServidorLocal.prototype.especialesTorneoDelJugador = function (roster) {
    return this.especialesDinamaxTeraDelJugador(roster);
  };

  // Tournament and title defense: if the player carries Dynamax/Tera, a rival without a mega stone
  // may carry the same. Tera: Tera Shard and/or Orb (the Orb already works on mono-types).
  // Last Stand does not use this (items by hand).
  // The Band holder is any Pokémon, but one with a Gigamax form is GIGAMAX_PESO times more likely.
  var GIGAMAX_PESO = 3;
  ServidorLocal.prototype.aplicarEspecialesDinamaxTera = function (equipos, especiales) {
    if (!especiales || (!especiales.dinamax && !especiales.teraNatural && !especiales.teraAstral)) return;
    var self = this;
    var pool = [];
    var hayBanda = false;
    (equipos || []).forEach(function (lista) {
      if (tieneBandaDinamax(lista)) hayBanda = true;
      (lista || []).forEach(function (m) {
        if (!m || esMegapiedra(m.equipable) || m.equipable === ID_BANDA_DINAMAX) return;
        pool.push(m);
      });
    });
    if (!pool.length) return;
    var chance = TORNEO.chanceDinamaxTera;
    var sacar = function (lista) {
      if (!lista.length) return null;
      var i = (Math.random() * lista.length) | 0;
      return lista.splice(i, 1)[0];
    };
    var sacarConPeso = function (lista) {
      var pesos = lista.map(function (m) {
        var p = self.manifest && self.manifest.pokemon[m.key];
        return p && GIGAMAX_DE[p.dex] ? GIGAMAX_PESO : 1;
      });
      var r = Math.random() * pesos.reduce(function (a, b) { return a + b; }, 0);
      for (var i = 0; i < lista.length; i++) {
        r -= pesos[i];
        if (r < 0) return lista[i];
      }
      return lista[lista.length - 1];
    };
    if (especiales.dinamax && !hayBanda && Math.random() < chance) {
      var conBanda = sacarConPeso(pool);
      conBanda.equipable = ID_BANDA_DINAMAX;
      pool.splice(pool.indexOf(conBanda), 1);
    }
    if ((especiales.teraNatural || especiales.teraAstral) && Math.random() < chance && pool.length) {
      var conTera = sacar(pool);
      if (conTera) {
        var opts = [];
        if (especiales.teraNatural) opts.push(ID_TERALITO);
        if (especiales.teraAstral) opts.push(ID_ORBE_TERA);
        conTera.equipable = opts[(Math.random() * opts.length) | 0];
      }
    }
  };
  ServidorLocal.prototype.aplicarEspecialesTorneo = function (equipos, especiales) {
    return this.aplicarEspecialesDinamaxTera(equipos, especiales);
  };

  // Rival (and Blue, in doubles) of the next tournament battle, at your level, with item and berry
  ServidorLocal.prototype.combateDeTorneo = function (run, nivel) {
    var U = equiposDeTorneo();
    var paso = run.torneo && run.torneo.pasos[run.paso];
    if (!U || !paso || !U.lideres[paso.lider]) return null;
    var manifest = this.manifest;
    var self = this;
    // Rivals (random): the same Pokémon, but new attacks, passive, item and berry in every battle,
    // and the mega stone or exclusive as in the title defense. Blue (partner) does not: his
    // team stays fixed so it can be learned; only what is missing is filled in.
    // One list of species for the two rivals of a doubles battle: the leader's team is made first and the other gives way
    var usados = {};
    var preparar = function (lista, azar) {
      return lista.filter(Boolean).map(function (m) {
        m.nivel = nivel;
        var p = manifest && manifest.pokemon[m.key];
        var dex = p ? p.dex : 0;
        // Tournaments: their final evolution, Kanto or regional, without repeating species in the team nor between rivals
        if (azar && dex && m.key !== "ditto") {
          var nuevo = 0;
          for (var intento = 0; intento < 6 && !nuevo; intento++) {
            var d = self.variarEspecie(dex);
            if (!usados[speciesOf(d)]) nuevo = d;
          }
          if (!nuevo) nuevo = self.reemplazoDe(dex, usados);
          if (nuevo && self.keyDe(nuevo)) {
            m.key = self.keyDe(nuevo);
            dex = nuevo;
          }
          usados[speciesOf(dex)] = true;
        }
        if (azar) {
          // Their berry slot is always filled
          var movs = self.movimientosDeRuta(dex, m.key, nivel, true);
          if (movs && movs.length) { m.movimientos = movs; m.movsSorteados = true; }
          delete m.equipable;
          delete m.baya;
          // Without a written passive, the battle rolls one of its species' (Ditto keeps Imposter)
          if (m.key !== "ditto") delete m.pasiva;
        }
        if (!m.equipable) m.equipable = objetoAcorde(manifest, "equipable", dex, m.key, m.movimientos, null) || undefined;
        if (!m.baya) m.baya = objetoAcorde(manifest, "baya", dex, m.key, m.movimientos, null, azar ? { gemas: true, cristales: true, pasiva: m.pasiva } : { pasiva: m.pasiva }) || undefined;
        fijarCampoDeSemilla(m, dex);
        if (azar) {
          var piedras = piedrasDeMega(dex);
          if (piedras.length && Math.random() < DEFENSA.chanceMega) m.equipable = Number(piedras[(Math.random() * piedras.length) | 0]);
          conExclusivo(m, dex, null);
        }
        if (!m.equipable) delete m.equipable;
        if (!m.baya) delete m.baya;
        // Tournaments: always 127 EV maximizing its highest stats, and a random nature
        m.ev = window.__PR_NATURALEZAS.evMaximo(manifest && manifest.pokemon[m.key] && manifest.pokemon[m.key].stats);
        m.naturaleza = window.__PR_NATURALEZAS.azar();
        return m;
      });
    };
    var ia = function (id) { return { habilidad: TORNEO.habilidad, personalidad: metaTorneo(id).personalidad || "balanceado" }; };
    var equipo = U.lideres[paso.lider];
    if (paso.elegidos) equipo = paso.elegidos.map(function (i) { return equipo[i]; });
    var rival = { entrenador: paso.lider, nombre: paso.lider, equipo: preparar(equipo, true), ia: ia(paso.lider) };
    var opciones = null;
    if (run.modo === TORNEO.dobles) {
      if (paso.compa && U.entrenadores[paso.compa]) rival.extra = [{ entrenador: paso.compa, equipo: preparar(U.entrenadores[paso.compa], true), ia: ia(paso.compa) }];
      // Blue handles your starters from the 4th on (like your ally in training). If you have 3
      // or fewer, he enters with 3 from his Last Stand team
      var blue = (run.torneo.blue || []).map(function (i) { return (U.lideres.azul || [])[i]; });
      opciones = {
        soloPrimeros: 3,
        aliadoPropio: { entrenador: "azul", ia: { habilidad: TORNEO.habilidad, personalidad: "balanceado" } },
        aliados: [{ entrenador: "azul", equipo: preparar(blue, false), ia: { habilidad: TORNEO.habilidad, personalidad: "balanceado" } }]
      };
      // Local multiplayer: only if SETTINGS › MULTIPLAYER is on and P2's side
      // is ALLY. If it is off or the side is RIVAL, Blue is still a CPU.
      var M = window.__PR_MULTIJUGADOR;
      if (M && M.activo() && M.bandoP2() === "aliado") {
        var ctrl = M.controlesDePartida({ tieneAliado: true, forzarBando: "aliado" });
        if (ctrl) opciones.controles = ctrl;
      }
    }
    // Dynamax/Tera mirror: rivals only (not Blue). It does not override mega stones.
    var especiales = this.especialesDinamaxTeraDelJugador(run.roster);
    var equiposRival = [rival.equipo];
    if (rival.extra) rival.extra.forEach(function (x) { equiposRival.push(x.equipo); });
    this.aplicarEspecialesDinamaxTera(equiposRival, especiales);
    this.replaceUseless([].concat.apply([], equiposRival));
    paso.nivel = nivel;
    // What was really faced, to show it on the ladder after winning
    paso.vistos = rival.equipo.concat(rival.extra ? rival.extra[0].equipo : []).map(function (m) { return m.key; });
    return { rival: rival, mapa: paso.mapa, opciones: opciones };
  };

  // musica: the one requested by the battle (musica.js); without it, the trainer's or the arena's
  // opciones (tournaments): soloPrimeros (how many of your starters fight), CPU allies on your side
  // REPLAY: sends again the start of a recorded fight (window.__PR_REPRO.arranque, left by replay-files.js).
  // It is marked as training (the game does not keep it as a fight in progress) and repeticion (cerrarPelea and
  // historiaAbandono touch nothing of the profile).
  function horaDelDia() {
    var d = new Date();
    return d.getHours() + d.getMinutes() / 60;
  }

  ServidorLocal.prototype.abrirRepeticion = function (n, pedido) {
    var rep = window.__PR_REPRO;
    var a = rep && rep.arranque ? JSON.parse(JSON.stringify(rep.arranque)) : null;
    if (!a || !a.propio || !a.rival || !a.mapa) { this.cola.push(this.mensajeHistoria(n, "noEncontrado")); return; }
    delete a.apodoLocal;
    // Without a pocket, a berry eaten or stolen in the replay does not touch the one the Pokémon holds now
    [a.propio].concat((a.aliados || []).map(function (x) { return x && x.equipo; })).forEach(function (equipo) {
      (equipo || []).forEach(function (m) { if (m) delete m.bolsillo; });
    });
    vaciarBayasGanadas();
    window.__PR_ARMADO_PELEA.empezarPelea(!!(a.entrenamiento && a.entrenamiento.sinDano));
    var pelea = azarId(22);
    a.pelea = pelea;
    a.entrenamiento = a.entrenamiento || {};
    this.arranques[pelea] = { pedido: pedido, rival: a.rival, repeticion: true };
    fondoDePantalla("poner", a.mapa, typeof a.publico === "number" ? a.publico : a.publico !== false ? 1 : 0);
    // The music the fight played; a replay saved before it was kept: the same rule as the fight (training: the arena's)
    var entreno = !!(rep.arranque && rep.arranque.entrenamiento);
    if (window.__PR_MUSICA) window.__PR_MUSICA.paraPelea(a.musicaPelea || { entrenador: a.red || entreno ? null : a.rival.entrenador, sinEntrenador: !entreno && !!a.rival.sinEntrenador, mapa: a.mapa });
    this.cola.push(this.mensajeHistoria(n));
    this.cola.push(a);
  };

  ServidorLocal.prototype.abrirPelea = function (n, pedido, rival, mapa, entrenamiento, musica, opciones) {
    vaciarBayasGanadas();
    window.__PR_ARMADO_PELEA.empezarPelea(!!(entrenamiento && entrenamiento.sinDano));
    var e = this.estado;
    var propio = [];
    var tope = topeEquipo(e.progreso);
    if (pedido.titulares.length > tope) pedido.titulares = pedido.titulares.slice(0, tope);
    // NETWORK BATTLE: both teams are built by the host (red.local = theirs, red.bot = the one who
    // joins) and are the same on both PCs. Here 'propio' is always the host's side.
    var red = pedido.red || null;
    if (red) propio = (red.local || []).map(function (m) { return JSON.parse(JSON.stringify(m)); });
    for (var i = 0; !red && i < pedido.titulares.length; i++) {
      var m = this.miembroParaPelea(pedido.titulares[i]);
      if (!m) { this.cola.push(this.mensajeHistoria(n, "equipoInvalido")); return; }
      // On the gym ladder each one starts with the HP they had left (run.roster)
      if (pedido.t === "historiaPelear" && e.run) {
        var r = e.run.roster.filter(function (x) { return x.slot === pedido.titulares[i]; })[0];
        if (r && r.ps < 100) m.hp = Math.max(0.01, r.ps / 100);
      }
      if (!entrenamiento) m.bolsillo = "propio";
      propio.push(m);
    }
    // The two Tera items count as one for each trainer's team, also for one written by hand. Not in a network battle: the
    // room already checked both teams, and its replays play as they were recorded. Nor for an event's Pokémon without a
    // trainer: they are nobody's team, each one keeps the item written for it
    if (!red) [{ equipo: propio }, rival].concat(rival.extra || [], (opciones && opciones.aliados) || []).forEach(function (x) {
      if (!x.sinEntrenador) dropTeamClashes(x.equipo, ["equipable", "baya"]);
    });
    // Everything that changes the Pokémon that enter (slots, CPU ally, challenge rules, EV/nature): battle-setup.js
    var armado = window.__PR_ARMADO_PELEA.prepararEquipos({
      propio: propio,
      rival: rival,
      mapa: mapa,
      red: red,
      entrenamiento: entrenamiento,
      opciones: opciones,
      desafio: pedido.t === "historiaPelear" && e.run ? { modo: e.run.modo, torneo: esTorneo(e.run.modo) } : null,
      manifest: this.manifest,
      movId: MOV_ID,
    });
    propio = armado.propio;
    var aliados = armado.aliados;
    var pelea = azarId(22);
    // Network spectators and WATCH BATTLE do not play: they unlock nothing
    var desbloquea = (red && red.espectador === true) || pedido.ver ? null : unlocksOfFight(rival, aliados, mapa, red);
    this.arranques[pelea] = { pedido: pedido, rival: rival, desbloquea: desbloquea, desde: Date.now() };
    // Training: the chosen arena's, not the rival's (Blue, for one, has the league final's)
    // NETWORK BATTLE, same on BOTH sides: each one hears the music of the trainer it is facing (the main one of the
    // opposing team) if that trainer has its own (leaders, Elite Four, Blue, Team Rocket...); if not, the arena's.
    // Each PC decides from its own side (red.yo), so there is no roll and no sync needed.
    // Kept in the start (musicaPelea): its replay plays the same music
    var skinRivalRed = red ? ((red.yo === "bot" || red.yo === "bot2") ? red.skinLocal : red.skinBot) : null;
    var entrenadorRed = red ? skinRivalRed : (entrenamiento ? null : rival.entrenador);
    var musicaPelea = { musica: musica || null, entrenador: entrenadorRed || null, sinEntrenador: !entrenamiento && !!rival.sinEntrenador, mapa: mapa };
    if (window.__PR_MUSICA) window.__PR_MUSICA.paraPelea(musicaPelea);
    // First the state (resolves the request), then the fight's start
    this.cola.push(this.mensajeHistoria(n));
    // Local controls per player (keyboard/gamepad). Can be sent by opciones.controles
    // (tournament) or built from MULTIPLAYER if the request asks for multi.
    var controles = opciones && opciones.controles || null;
    if (!controles && pedido && pedido.multi && window.__PR_MULTIJUGADOR) {
      controles = window.__PR_MULTIJUGADOR.controlesDePartida({
        tieneAliado: aliados.length > 0,
      }) || null;
    }
    // The CPU's Pokémon have no friendship: their attacks that depend on it always hit the hardest (nature-data.js). In
    // training the rival's come with the one copied from yours, kept only if a second player handles them
    if (!red) [controles && controles.bot ? null : rival].concat(rival.extra || []).forEach(function (x) {
      if (x) (x.equipo || []).forEach(function (m) { delete m.friendship; });
    });
    this.cola.push({
      t: "historiaArranque",
      pelea: pelea,
      propio: propio,
      rival: rival,
      aliados: aliados.length ? aliados : undefined,
      mapa: mapa,
      // How full the stands are, 0..1 (PUBLICO); full when not said, false = empty
      publico: opciones && typeof opciones.publico === "number" ? opciones.publico : (opciones && opciones.publico === false ? 0 : 1),
      // What the big screen says (stadiumScreen.*): the kind of battle
      cartel: opciones && opciones.cartel || undefined,
      // Hour of the day of the fight (sky and lamps; kept in its replay): in a network battle the host's
      hora: red && typeof red.hora === "number" ? red.hora : horaDelDia(),
      // Training rules applied by the client (rival AI)
      entrenamiento: entrenamiento || undefined,
      // The music this fight played (its replay plays the same)
      musicaPelea: musicaPelea,
      // Who controls each side with which device (null = everything as usual)
      controles: controles || undefined,
      // TRAINING: your trainer, the one chosen
      skinLocal: opciones && opciones.skinLocal || undefined,
      // NETWORK BATTLE: which side I am on (local = host, bot = the one who joins) and how they look
      red: red ? { yo: red.yo || "local", yo2: red.yo2 || null, humanos: red.humanos, disp: red.disp, skinLocal: red.skinLocal, reglas: red.reglas, quien: red.quien, espectador: red.espectador === true, espectadores: red.espectadores, rivalId: red.rivalId, nombresLados: red.nombresLados, nombres: red.espectador === true ? red.nombres : undefined, asientos: red.espectador === true ? red.asientos : undefined } : undefined,
      semilla: red && red.semilla ? red.semilla : ((Math.random() * 0x7ffffffe) | 0) + 1,
      // Tick cap of the fight (60/s). With 0 the simulation never advances;
      // 36000 is the protocol maximum (10 minutes).
      ticks: 36000,
      plazoS: 900,
    });
    // SAVE REPLAY (replay-files.js): an untouched copy of this start (the game adds things to its own during the fight)
    try { window.__PR_ULTIMO_ARRANQUE = JSON.parse(JSON.stringify(this.cola[this.cola.length - 1])); } catch (err) { window.__PR_ULTIMO_ARRANQUE = null; }
    // The replay keeps who played it, for its final banner (local-fight.js mostrarFinal); never sent to the game
    if (window.__PR_ULTIMO_ARRANQUE) window.__PR_ULTIMO_ARRANQUE.apodoLocal = (this.estado && this.estado.apodo) || null;
  };

  // Losing one of the story's League battles, or leaving it, goes back to Lorelei: the League is walked again in order
  // (progreso.ligaPaso, removed on beating Blue). Challenges and tournaments just end, as always (e.run still uncut here)
  function backToLorelei(e, pedido) {
    var rival = pedido.t === "historiaPelear" && !(e.run && e.run.modo) && ENTRENADORES[pedido.entrenador];
    if (rival && rival.etapa >= 9 && e.progreso) e.progreso.ligaPaso = 0;
  }

  // Friendship of yours after a finished battle against the CPU: up for those that fought, down for those of the team
  // that did nothing and for those that fainted (nextFriendship, nature-data.js). The ones Blue plays in the doubles
  // tournament are not in the list: they stay as they were
  ServidorLocal.prototype.updateFriendship = function (pedido, esfuerzo) {
    var N = window.__PR_NATURALEZAS, self = this, titulares = pedido.titulares || [], vistos = {};
    if (!N || !Array.isArray(esfuerzo)) return;
    esfuerzo.slice(0, 6).forEach(function (c) {
      if (!c || typeof c !== "object" || titulares.indexOf(c.slot) === -1 || vistos[c.slot]) return;
      vistos[c.slot] = true;
      var m = self.buscarSlot(c.slot);
      if (m) m.friendship = N.nextFriendship(m.friendship, c);
    });
  };
  // EV of a route battle (nature-data.js): each of your starters that fought gets 1 point in the stat it trained the
  // most (if its 127 are not full). esfuerzo comes from the fight (arena.js), one entry per Pokémon by collection
  // slot; only slots of this fight's starters count. Returns [{ slot, stat }] of what was given.
  ServidorLocal.prototype.ganarEsfuerzo = function (pedido, esfuerzo) {
    var N = window.__PR_NATURALEZAS, self = this, dados = [], vistos = {};
    if (!N || !Array.isArray(esfuerzo)) return dados;
    var titulares = pedido.titulares || [];
    esfuerzo.slice(0, 6).forEach(function (c) {
      if (!c || typeof c !== "object" || titulares.indexOf(c.slot) === -1 || vistos[c.slot]) return;
      vistos[c.slot] = true;
      var m = self.buscarSlot(c.slot);
      if (!m || !N.participo(c)) return;
      completarEvNat([m]);
      var stat = N.statGanada(m.ev, N.puntaje(c));
      if (!stat) return;
      m.ev[stat]++;
      dados.push({ slot: c.slot, stat: stat });
    });
    return dados;
  };

  ServidorLocal.prototype.cerrarPelea = function (msg) {
    var e = this.estado;
    var arranque = this.arranques[msg.pelea];
    delete this.arranques[msg.pelea];
    var ganador = msg.dice && typeof msg.dice.ganador === "number" ? msg.dice.ganador : null;
    var motivo = msg.dice && msg.dice.motivo || "ko";
    if (!arranque) {
      // Unknown fight (page reloaded halfway): discarded without verifying
      this.cola.push({ t: "historiaVerificada", pelea: msg.pelea, fin: { ganador: ganador, motivo: motivo, noVerificada: true } });
      return;
    }
    var pedido = arranque.pedido;
    // Replay: nothing of the profile changes (berries, missions, prizes, hardcore)
    if (arranque.repeticion) {
      vaciarBayasGanadas();
      window.__PR_ILUMINACION = false;
      window.__PR_SIN_DANO = false;
      window.__PR_DIA_DE_PAGO = 0;
      // Watched to the end (leaving halfway goes through historiaAbandono): it counts for the replay mission and
      // achievements, like the network ones (online-screen.js → __PR_MISIONES_SRV.repeticionVista)
      if (this.estado && this.estado.stats) {
        this.estado.stats.repeticiones = (this.estado.stats.repeticiones || 0) + 1;
        this.guardar();
      }
      this.cola.push({
        t: "historiaVerificada", pelea: msg.pelea, fin: { ganador: ganador, motivo: motivo },
        historia: { caramelos: 0, oro: 0, boletos: 0, medalla: false, primeraVictoria: false, llegoAlLider: false, sinPago: null },
      });
      this.cola.push(this.mensajeHistoria());
      return;
    }
    guardarBayasGanadas();
    // Played to the end, won or lost: its trainers and arena are unlocked (a disconnection does not count)
    if (arranque.desbloquea && motivo !== "abandono" && unlockInto(this.real || this.estado, arranque.desbloquea)) this.guardar();
    var gane = ganador === 0;
    var premio = null;
    var premioEv = null;
    if (!pedido.entrenamiento && (msg.iluminacion || window.__PR_ILUMINACION)) msg.iluminacion = true;
    window.__PR_ILUMINACION = false;
    window.__PR_SIN_DANO = false;
    // Pay Day: the coins are added before doubling, so Illuminate also doubles them
    var monedas = window.__PR_DIA_DE_PAGO || 0;
    window.__PR_DIA_DE_PAGO = 0;
    this.contarUsosParaMisiones(pedido, msg.usos);
    // Training: it does not pay, does not count for missions or achievements (nor hardcore). The exception is
    // two-player battles (multiplayer and network): they only add their own missions and achievements.
    if (pedido.entrenamiento) {
      this.contarVsParaMisiones(pedido, ganador, motivo);
      this.cola.push({
        t: "historiaVerificada", pelea: msg.pelea, fin: { ganador: ganador, motivo: motivo },
        historia: { caramelos: 0, oro: 0, boletos: 0, medalla: false, primeraVictoria: false, llegoAlLider: false, sinPago: null },
      });
      this.cola.push(this.mensajeHistoria());
      return;
    }
    // Hardcore: KOs are lost (item/berry already return in soltarMiembro)
    this.hardcoreBorrarKOs(pedido, msg.vida);
    e.combates++;
    if (e.crianza && e.crianza.combates < LAB.combatesHuevo) e.crianza.combates++;
    if (e.huerto && e.huerto.cultivando && e.huerto.combates < LAB.combatesBaya) e.huerto.combates++;
    // EV: every finished battle against the CPU, won or lost: route, title defense, gyms,
    // challenges, tournaments, events and legendaries. Not training nor network (they returned above);
    // abandoning never gets here (historiaAbandono). Before the branches: a paradox releases the team below.
    premioEv = this.ganarEsfuerzo(pedido, msg.esfuerzo);
    this.updateFriendship(pedido, msg.esfuerzo);

    if (pedido.evento) {
      var hechasEv = misionesHechas(e);
      var primeraEv = gane && hechasEv.indexOf(pedido.evento) === -1;
      if (primeraEv) hechasEv.push(pedido.evento);
      var bolEv = primeraEv ? BOLETOS_EVENTO : 0;
      if (msg.iluminacion) bolEv *= 2;
      e.progreso.boletos += bolEv;
      this.ultimaDefensa = null;
      premio = { caramelos: 0, oro: 0, boletos: bolEv, medalla: false, primeraVictoria: primeraEv, llegoAlLider: false, sinPago: null };
    } else if (pedido.t === "historiaRuta") {
      var pagaRuta = e.progreso.pagadosHoy < PAGOS_POR_DIA;
      var oroR = pagaRuta ? (gane ? RECOMPENSA.ruta.oroGanado : RECOMPENSA.ruta.oroPerdido) : 0;
      if (pedido.defensa) oroR *= DEFENSA.factorOro;
      var bolR = gane ? RECOMPENSA.ruta.boletosGanado : RECOMPENSA.ruta.boletosPerdido;
      oroR += monedas;
      if (msg.iluminacion) { oroR *= 2; bolR *= 2; }
      e.progreso.oro += oroR;
      e.progreso.boletos += bolR;
      if (pagaRuta) e.progreso.pagadosHoy++;
      if (gane) e.progreso.rutas = (e.progreso.rutas || 0) + 1;
      // Route 1 vs 2 trainers (not title defense): rutasVs2 missions
      if (gane && !pedido.defensa && arranque.rival && arranque.rival.extra && arranque.rival.extra.length) {
        if (!e.stats) e.stats = {};
        e.stats.rutasVs2 = (e.stats.rutasVs2 || 0) + 1;
      }
      if (pedido.defensa) {
        var pr = e.progreso;
        if (gane) {
          pr.defensas = (pr.defensas || 0) + 1;
          pr.defensasMax = Math.max(pr.defensasMax || 0, pr.defensas);
          pr.defensasTotal = (pr.defensasTotal || 0) + 1;
        } else {
          pr.tituloPerdido = true;
          pr.ligaPaso = 0;
          pr.defensas = 0;
        }
        delete pr.retador;
        this.ultimaDefensa = { gane: gane, racha: pr.defensas };
      } else {
        this.ultimaDefensa = null;
      }
      premio = { caramelos: 0, oro: oroR, boletos: bolR, medalla: false, primeraVictoria: false, llegoAlLider: false, sinPago: pagaRuta ? null : "tope" };
    } else if (pedido.t === "historiaLegendario") {
      if (gane) {
        var leg = LEGENDARIOS[pedido.legendario];
        if (leg && !this.legendarioCapturado(pedido.legendario)) {
          e.legendarios[pedido.legendario] = "vencido";
          // Paradox: the 3 of their line are lost for good (their item and berry go back to the bag)
          if (leg.paradoja) {
            // The team that fought keeps its place: the paradox takes the spot of the 3 that leave
            var equipoPar = equipoActivoDe(e);
            var perdidos = (pedido.titulares || []).slice();
            var familiaDex = {};
            perdidos.forEach(function (slotP) {
              var mp = this.buscarSlot(slotP);
              if (!mp) return;
              familiaDex[mp.dex] = true;
              this.soltarMiembro(mp);
            }, this);
            e.coleccion = e.coleccion.filter(function (x) { return perdidos.indexOf(x.slot) === -1; });
            if (e.misEquipos && Array.isArray(e.misEquipos.equipos)) {
              e.misEquipos.equipos.forEach(function (eq) {
                if (Array.isArray(eq.miembros)) eq.miembros = eq.miembros.filter(function (x) { return !familiaDex[x.dex]; });
              });
            }
          }
          var slot = e.coleccion.reduce(function (mx, x) { return Math.max(mx, x.slot); }, -1) + 1;
          e.coleccion.push({
            slot: slot, dex: leg.dex, nivel: leg.nivel,
            movimientos: (leg.movimientos || []).map(function (id) { return MOV_ID[id]; }).filter(Boolean),
          });
          if (leg.paradoja && equipoPar) equipoPar.lugares = (equipoPar.lugares || []).concat([slot]);
        }
      }
      premio = { caramelos: 0, oro: 0, boletos: 0, medalla: false, primeraVictoria: false, llegoAlLider: false, sinPago: null };
    } else {
      // historiaPelear: gym battle
      var entrenador = ENTRENADORES[pedido.entrenador];
      var etapa = entrenador ? entrenador.etapa : 1;
      var listaEtapa = POR_ETAPA[etapa] || [];
      var lider = listaEtapa[listaEtapa.length - 1] === pedido.entrenador;
      var idx = INDICE_ENTRENADOR[pedido.entrenador] || 0;
      var yaLeGano = !!(e.progreso.primerasVictorias & (1 << idx));
      var yaTeniaMedalla = !!(e.progreso.medallas & (1 << (etapa - 1)));
      // A tournament is not a gym: its fights pay nothing by themselves (only the final prize, below)
      var enTorneo = !!(e.run && esTorneo(e.run.modo) && e.run.torneo);
      var pagaHoy = !enTorneo && e.progreso.pagadosHoy < PAGOS_POR_DIA;

      var caramelos = 0, boletos = 0, medalla = false, primeraVictoria = false, llegoAlLider = false;
      if (gane && !enTorneo) {
        if (!yaLeGano) {
          primeraVictoria = true;
          e.progreso.primerasVictorias |= (1 << idx);
          boletos += lider ? (etapa >= 13 ? RECOMPENSA.boletos.campeon : etapa >= 9 ? RECOMPENSA.boletos.elite : RECOMPENSA.boletos.lider) : RECOMPENSA.boletos.primeraVictoria;
        }
        if (lider && !yaTeniaMedalla) {
          medalla = true;
          caramelos += RECOMPENSA.caramelosPorMedalla;
          e.progreso.medallas |= (1 << (etapa - 1));
        }
        if (lider && !yaTeniaMedalla && etapa <= 8) {
          llegoAlLider = true;
          boletos += RECOMPENSA.boletos.llegarAlLider;
        }
        // Beating Blue (again) recovers the title
        if (lider && etapa === 13 && !enTorneo) { e.progreso.tituloPerdido = false; delete e.progreso.ligaPaso; }
        // Beating Blue in any mode (League, challenges, Last Stand): the last champion team
        if (lider && etapa === 13) this.anotarEquipoCampeon(pedido, e.run ? e.run.modo : 0);
        // With the title lost, the League is walked again in order (progreso.ligaPaso)
        if (lider && etapa >= 9 && etapa <= 12 && !enTorneo && e.progreso.ligaPaso === etapa - 9) e.progreso.ligaPaso++;
      }
      if (!gane) backToLorelei(e, pedido);
      var oro = pagaHoy ? (gane ? RECOMPENSA.oro.ganado : RECOMPENSA.oro.perdido) * (lider ? RECOMPENSA.oro.factorLider : 1) : 0;
      oro += monedas;
      if (enTorneo) oro = 0;
      if (msg.iluminacion) { oro *= 2; boletos *= 2; }
      // First time a challenge is won (on beating Blue): the ribbon is marked and what the
      // row says is paid. Full lap 100 tickets, the others 50, Last Stand 5000 gold.
      if (gane && e.run && e.run.modo > 0 && lider && etapa === 13 && !enTorneo) {
        var bitDesafio = 1 << (e.run.modo - 1);
        if (!(e.progreso.desafios & bitDesafio)) {
          e.progreso.desafios = (e.progreso.desafios || 0) | bitDesafio;
          if (e.run.modo === 8) oro += (window.__PR_ULTIMA && window.__PR_ULTIMA.premio) || 5000;
          else boletos += e.run.modo === 1 ? 100 : 50;
        }
      }
      // Tournament: continues with the next (full heal) or, with all 10 won, pays and ends. It always pays.
      if (enTorneo) {
        if (gane) {
          e.run.paso++;
          if (e.run.paso >= e.run.torneo.pasos.length) {
            oro += TORNEO.premio;
            e.progreso.desafios = (e.progreso.desafios || 0) | (1 << (e.run.modo - 1));
            // Tournament achievements (single / doubles / total)
            if (!e.stats) e.stats = {};
            if (e.run.modo === TORNEO.dobles) e.stats.torneosDobles = (e.stats.torneosDobles || 0) + 1;
            else if (e.run.modo === TORNEO.individual) e.stats.torneosIndividual = (e.stats.torneosIndividual || 0) + 1;
            // A single tournament won: also the last champion team
            if (e.run.modo === TORNEO.individual) this.anotarEquipoCampeon(pedido, e.run.modo);
            e.run = null;
          } else {
            e.run.etapa = e.run.torneo.pasos[e.run.paso].etapa;
            e.run.roster.forEach(function (r) { r.ps = 100; });
          }
        } else {
          e.run = null;
        }
      }
      e.progreso.oro += oro;
      e.progreso.caramelos += caramelos;
      e.progreso.boletos += boletos;
      if (pagaHoy) e.progreso.pagadosHoy++;

      // Challenges (mode > 0: the Lap from Brock, the others from the Elite Four) continue
      // after each leader until Blue (stage 13); the story ends at the leader
      if (enTorneo) {
        // already resolved above
      } else if (gane && e.run && (!lider || (e.run.modo > 0 && etapa < 13))) {
        var etapaAnterior = e.run.etapa;
        e.run.paso++;
        acomodarRun(e.run);
        var curaTotal = e.run.modo === 8 && e.run.etapa !== etapaAnterior;
        if (curaTotal) e.run.roster.forEach(function (r) { r.ps = 100; });
        // HP between battles (what the gym says): each one recovers half of what they
        // lost and the fainted come back with a quarter. In the "No recovery" challenge
        // (mode 7) they stay as they ended. vida arrives in the order of pedido.titulares.
        if (Array.isArray(msg.vida)) {
          var sinRecuperar = e.run.modo === 7;
          pedido.titulares.forEach(function (slot, i) {
            var v = Number(msg.vida[i]);
            if (!(v >= 0 && v <= 1)) return;
            var r = e.run.roster.filter(function (x) { return x.slot === slot; })[0];
            if (!r) return;
            var ps = curaTotal ? 1 : sinRecuperar ? v : v === 0 ? 1 / 4 : v + (1 - v) / 2;
            r.ps = Math.round(ps * 100);
          });
        }
      } else {
        e.run = null;
      }
      premio = { caramelos: caramelos, oro: oro, boletos: boletos, medalla: medalla, primeraVictoria: primeraVictoria, llegoAlLider: llegoAlLider, sinPago: (pagaHoy || enTorneo) ? null : "tope" };
    }

    if (premio && premioEv && premioEv.length) premio.ev = premioEv;
    this.contarParaMisiones(pedido, gane, pedido.t === "historiaPelear" && !!lider && !enTorneo, msg.eficaces);
    this.guardar();
    this.cola.push({ t: "historiaVerificada", pelea: msg.pelea, fin: { ganador: ganador, motivo: motivo }, historia: premio });
    this.cola.push(this.mensajeHistoria());
  };

  // ----- message input -----

  ServidorLocal.prototype.procesar = function (msg) {
    this.refrescar();
    var e = this.estado;
    var n = msg.n;
    var self = this;

    // Day or week change: missions and counters are renewed
    this.ponerAlDia();

    switch (msg.t) {
      case "historiaEstado":
        this.cola.push(this.mensajeHistoria(n));
        return true;

      // LEAVE CHALLENGE: requested by the same client that paints the gym. The story (mode 0) is not released.
      case "historiaSalir":
        if (e.run && e.run.modo) e.run = null;
        this.guardar();
        this.cola.push(this.mensajeHistoria(n));
        return true;

      case "historiaEmpezar": {
        if (e.progreso) { this.cola.push(this.mensajeHistoria(n, "yaEmpezo")); return true; }
        // As many as the start mode says, all different; the rest come from the Safari
        var dexes = msg.starters;
        if (!Array.isArray(dexes) || dexes.length !== startersOf(e) || dexes.some(function (d, i) { return dexes.indexOf(d) !== i; })) { this.cola.push(this.mensajeHistoria(n, "starters")); return true; }
        var keys = dexes.map(function (d) { return self.keyDe(d); });
        var valido = keys.every(function (k) { return k && POOL_STARTERS.indexOf(k) !== -1; });
        if (!valido) { this.cola.push(this.mensajeHistoria(n, "starters")); return true; }
        e.progreso = { medallas: 0, caramelos: 0, oro: 0, boletos: 0, rutas: 0, caramelosComprados: 0, pagadosHoy: 0, primerasVictorias: 0, starters: startersOf(e) };
        e.coleccion = dexes.map(function (d, i) {
          return { slot: i, dex: d, nivel: 5, movimientos: self.movimientosNuevos(d, 5) };
        });
        e.equipos = { equipos: [{ nombre: TEXTOS_EQUIPO().primero, lugares: dexes.map(function (d, i) { return i; }) }], activo: 0, favoritos: [] };
        this.guardar();
        this.cola.push(this.mensajeHistoria(n));
        return true;
      }

      case "historiaEquipos":
        if (e.progreso && msg.guardados) {
          var self2 = this;
          // Those in the daycare cannot go in any team
          // Each team keeps its sets (attacks + items per Pokémon): the client only sends names and places
          sembrarSets(e);
          var equiposViejos = (e.equipos && e.equipos.equipos) || [];
          var equiposNuevos = (msg.guardados.equipos || []).map(function (eq) {
            return { nombre: eq.nombre, lugares: eq.lugares.filter(function (s) { return !self2.enCrianza(s); }) };
          });
          traspasarSets(equiposViejos, equiposNuevos);
          // Training rival: the team just copied from one of yours gets that team's sets
          var copia = this.real && this.copiaRival;
          if (copia) equiposNuevos.forEach(function (eq) {
            if (!copia || eq.sets || eq.nombre !== copia.nombre) return;
            eq.sets = copia.sets;
            copia = null;
            self2.copiaRival = null;
          });
          e.equipos = {
            equipos: equiposNuevos,
            activo: msg.guardados.activo,
            favoritos: (msg.guardados.favoritos || []).slice(),
          };
          // The team now active loads its attacks and items (the new ones are copies of the global ones)
          activarEquipo(e, !!this.real);
          this.guardar();
        }
        this.cola.push(this.mensajeHistoria(n));
        return true;

      case "historiaMovimientos": {
        var mm = this.buscarSlot(msg.slot);
        if (!mm || !Array.isArray(msg.movimientos)) { this.cola.push(this.mensajeHistoria(n, "slot")); return true; }
        var ids = msg.movimientos.map(function (m) { return typeof m === "number" ? m : MOV_ID[m]; }).filter(function (id) { return ID_MOV[id]; });
        var unicos = ids.filter(function (id, i) { return ids.indexOf(id) === i; });
        if (ids.length < 1 || ids.length > huecosAbiertos(mm.nivel) || unicos.length !== ids.length) {
          this.cola.push(this.mensajeHistoria(n, "movimientos"));
          return true;
        }
        // The other teams that have it keep their own set (they are created before changing the global one)
        sembrarSets(e);
        mm.movimientos = ids;
        espejarSet(e, mm.slot);
        this.guardar();
        this.cola.push(this.mensajeHistoria(n));
        return true;
      }

      case "historiaSubir": {
        // During an encounter the team is fixed: no leveling up or evolving.
        if (e.run) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        var sub = this.buscarSlot(msg.slot);
        if (!sub || !e.progreso) { this.cola.push(this.mensajeHistoria(n, "slot")); return true; }
        if (msg.evolucionar) {
          var yaTiene = this.especiesEnColeccion(sub);
          var evs = (EVOLUCIONA[String(sub.dex)] || []).filter(function (ev) { return ev.nivel !== undefined && ev.nivel <= sub.nivel; });
          if (evs.length === 0) { this.cola.push(this.mensajeHistoria(n, "especie")); return true; }
          evs = evs.filter(function (ev) { return !yaTiene[ev.a]; });
          if (evs.length === 0) { this.cola.push(this.mensajeHistoria(n, "nada")); return true; }
          // Tyrogue has three at the same level: the one you chose is used. With no destination, a random one.
          var elegido = evs.filter(function (ev) { return ev.a === (msg.destino | 0); })[0];
          sub.dex = (elegido || evs[(Math.random() * evs.length) | 0]).a;
          sub.evoluciono = true;
          e.evoluciones++;
          if (esForma(sub.dex)) e.stats.evolucionesForma++;
        } else {
          var tope = topeActual(e.progreso);
          var puede = Math.max(0, Math.min(msg.niveles | 0, tope - sub.nivel, e.progreso.caramelos));
          if (puede <= 0) { this.cola.push(this.mensajeHistoria(n, "nada")); return true; }
          sub.nivel += puede;
          e.progreso.caramelos -= puede;
          sub.friendship = window.__PR_NATURALEZAS.changeFriendship(sub.friendship, puede);
          // Level ups with ▲ (the start screen's first steps)
          e.stats.levelUps = (e.stats.levelUps || 0) + 1;
        }
        this.guardar();
        this.cola.push(this.mensajeHistoria(n));
        return true;
      }

      case "equipar":
        this.cola.push(this.ponerObjeto(n, msg.slot, "objeto", "equipable", msg.objeto));
        return true;

      case "baya": {
        var bayaId = msg.baya;
        var bayaClase = bayaId != null && OBJETOS[bayaId] ? OBJETOS[bayaId].clase : "baya";
        if (!esSlotBaya(bayaClase)) bayaClase = "baya";
        this.cola.push(this.ponerObjeto(n, msg.slot, "baya", bayaClase, msg.baya));
        return true;
      }

      case "usarPiedra": {
        if (e.run) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        var ev = this.buscarSlot(msg.slot);
        var obj = OBJETOS[msg.objeto];
        if (!ev || !e.progreso) { this.cola.push(this.mensajeHistoria(n, "slot")); return true; }
        if (!obj || obj.clase !== "evolucion" || this.cantidadEnInventario(msg.objeto) <= 0) {
          this.cola.push(this.mensajeHistoria(n, "objeto"));
          return true;
        }
        var destino = (EVOLUCIONA[String(ev.dex)] || []).filter(function (x) {
          return msg.objeto === ID_CABLE ? x.intercambio === true : x.piedra !== undefined && x.piedra === PIEDRA_DE[msg.objeto];
        })[0];
        if (!destino) { this.cola.push(this.mensajeHistoria(n, "especie")); return true; }
        // You cannot evolve into a species you already have (it would be a duplicate)
        if (this.especiesEnColeccion(ev)[destino.a]) { this.cola.push(this.mensajeHistoria(n, "nada")); return true; }
        this.sumarAlInventario(msg.objeto, -1);
        ev.dex = destino.a;
        ev.evoluciono = true;
        e.evoluciones++;
        if (esForma(ev.dex)) e.stats.evolucionesForma++;
        this.guardar();
        this.cola.push(this.mensajeHistoria(n));
        return true;
      }

      case "historiaPelear": {
        if (!e.progreso) { this.cola.push(this.mensajeHistoria(n, "sinEmpezar")); return true; }
        // Tournaments: rolled on entry; afterwards each battle comes from run.torneo
        if (esTorneo(msg.modo) || (e.run && esTorneo(e.run.modo))) {
          if (msg.roster && !e.run) {
            var torneoNuevo = torneoPara(msg.modo);
            delete torneoPendiente[msg.modo];
            if (torneoNuevo && torneoNuevo.pasos.length) {
              e.run = {
                modo: msg.modo,
                etapa: torneoNuevo.pasos[0].etapa,
                paso: 0,
                roster: msg.roster.map(function (slot) { return { slot: slot, ps: 100 }; }),
                torneo: torneoNuevo,
              };
              this.guardar();
            }
          }
          var armado = e.run && esTorneo(e.run.modo) ? this.combateDeTorneo(e.run, this.nivelDeEntrenamiento(msg.titulares)) : null;
          if (!armado) { this.cola.push(this.mensajeHistoria(n, "noEncontrado")); return true; }
          var publicoT = publicoEntre(PUBLICO.torneo);
          fondoDePantalla("poner", armado.mapa, publicoT);
          this.abrirPelea(n, msg, armado.rival, armado.mapa, undefined, undefined, Object.assign({}, armado.opciones, { publico: publicoT, cartel: e.run.modo === TORNEO.dobles ? "torneoDobles" : "torneoIndividual" }));
          return true;
        }
        // Last Stand: own teams (ultima-resistencia.js), 1 vs 2 in the pairs
        if ((msg.modo === 8 || (e.run && e.run.modo === 8)) && window.__PR_ULTIMA) {
          if (msg.roster && !e.run) {
            e.run = {
              modo: 8,
              etapa: 1,
              paso: 0,
              roster: msg.roster.map(function (slot) { return { slot: slot, ps: 100 }; }),
            };
            this.guardar();
          }
          if (!e.run || e.run.modo !== 8) { this.cola.push(this.mensajeHistoria(n, "noEncontrado")); return true; }
          var rivalU = window.__PR_ULTIMA.rival(e.run);
          var entU = ENTRENADORES[rivalU.entrenador];
          var publicoU = publicoDeEtapa(entU ? entU.etapa : e.run.etapa, rivalU.entrenador);
          fondoDePantalla("gimnasio", entU ? entU.etapa : e.run.etapa, publicoU);
          this.abrirPelea(n, msg, rivalU, entU ? entU.mapa : "estadio", undefined, undefined, { publico: publicoU, cartel: "ultima" });
          return true;
        }
        var entrenador = ENTRENADORES[msg.entrenador];
        if (!entrenador) { this.cola.push(this.mensajeHistoria(n, "noEncontrado")); return true; }
        if (!msg.modo && !e.run && eventoPendiente(e)) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        if (msg.roster && !e.run) {
          e.run = {
            modo: msg.modo || 0,
            etapa: entrenador.etapa,
            paso: (POR_ETAPA[entrenador.etapa] || []).indexOf(msg.entrenador),
            roster: msg.roster.map(function (slot) { return { slot: slot, ps: 100 }; }),
          };
          this.guardar();
        }
        var rival = this.equipoRival(msg.entrenador);
        var publicoG = publicoDeEtapa(entrenador.etapa, msg.entrenador);
        fondoDePantalla("gimnasio", entrenador.etapa, publicoG);
        this.abrirPelea(n, msg, rival, entrenador.mapa, undefined, undefined, { publico: publicoG, cartel: cartelDeEtapa(msg.entrenador) });
        return true;
      }

      case "historiaRuta": {
        if (!e.progreso) { this.cola.push(this.mensajeHistoria(n, "sinEmpezar")); return true; }
        // REPLAY from a file (replay-files.js): the recorded start of that fight; no prizes, hardcore or run
        if (msg.red && msg.red.repeticion) { this.abrirRepeticion(n, msg); return true; }
        // NETWORK BATTLE (pantalla-online.js): battle between two players, no prizes or hardcore
        // (it is a training). The two teams, the arena and the seed come in msg.red.
        if (msg.red && msg.entrenamiento) {
          var rd = msg.red;
          var iaRed = { habilidad: 5, personalidad: "balanceado" };
          var copiaRed = function (lista) { return (lista || []).map(function (m) { return JSON.parse(JSON.stringify(m)); }); };
          // Sides: local (host) + aliado2 against bot + bot2. Those who are not human are played by the CPU.
          var rivalRed = {
            entrenador: rd.skinBot || "azul",
            // Each PC sees the other as the rival: the name is sent by the room according to the point of view
            nombre: rd.nombreRival || (rd.yo === "bot" ? rd.nombreLocal : rd.nombreBot) || (rd.yo === "bot" ? rd.skinLocal : rd.skinBot) || TEXTOS_EQUIPO().rival,
            equipo: copiaRed(rd.bot),
            ia: iaRed,
          };
          if (rd.bot2 && rd.bot2.equipo && rd.bot2.equipo.length) rivalRed.extra = [{ entrenador: rd.bot2.entrenador || "azul", equipo: copiaRed(rd.bot2.equipo), ia: iaRed }];
          // The crowd: the host's draw (the same on every PC); a host without it, this PC's own
          var tiradaRed = typeof rd.publico === "number" && rd.publico >= 0 && rd.publico <= 1 ? rd.publico : Math.random();
          var opcionesRed = { publico: PUBLICO.red[0] + tiradaRed * (PUBLICO.red[1] - PUBLICO.red[0]), cartel: "red" };
          if (rd.aliado2 && rd.aliado2.equipo && rd.aliado2.equipo.length) opcionesRed.aliados = [{ entrenador: rd.aliado2.entrenador || "misty", equipo: copiaRed(rd.aliado2.equipo), ia: iaRed }];
          fondoDePantalla("poner", rd.mapa, opcionesRed.publico);
          this.abrirPelea(n, msg, rivalRed, rd.mapa, undefined, undefined, opcionesRed);
          return true;
        }
        if (msg.entrenamiento) {
          // With a gym/challenge in progress you cannot train (the roster should not change context).
          if (e.run) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
          var conf = this.configEntrenamiento();
          var mapasE = mapasDeEntrenamiento(this.real || this.estado);
          var mapaE = conf.mapa === "azar"
            ? mapasE[(Math.random() * (mapasE.length - 1)) | 0]
            : conf.mapa;
          fondoDePantalla("poner", mapaE, false);
          var quienes = this.trainersOfTraining(msg.titulares);
          this.abrirPelea(n, msg, this.equipoDeEntrenamiento(this.nivelDeEntrenamiento(msg.titulares), quienes), mapaE, msg.ver ? { ia: "atacar", ver: true, equipo: conf.equipo } : { ia: conf.ia, sinDano: !conf.dano, equipo: conf.equipo }, undefined, { publico: false, cartel: "entrenamiento", skinLocal: quienes.player, allyTrainer: quienes.ally });
          return true;
        }
        // Mission of an event: its fixed rival. The pending event's is played, one already won or, as
        // champion, any (CHAMPION CHALLENGES)
        if (msg.evento) {
          var bm = buscarMision(msg.evento), pend = eventoPendiente(e);
          var puede = bm && (pend === bm.evento || misionesHechas(e).indexOf(bm.mision.id) !== -1 || !!(e.progreso.medallas & DEFENSA.bitCampeon));
          if (!puede) { this.cola.push(this.mensajeHistoria(n, bm ? "bloqueado" : "noEncontrado")); return true; }
          // The loading screen shows the arena of the event (its own or the usual one)
          var mapaEv = bm.mision.rival.mapa || this.arenaDeRuta();
          // A lone Pokémon: empty stands, like the legendaries; a trainer: a few people
          var publicoEv = bm.mision.rival && bm.mision.rival.pokemon ? 0 : PUBLICO.evento;
          fondoDePantalla("poner", mapaEv, publicoEv);
          // The first time the level stays written. Once won, it follows the team's weighted level.
          var nivelEv = 0;
          if (misionesHechas(e).indexOf(bm.mision.id) !== -1) {
            var nvs = (msg.titulares || []).map(function (slot) {
              var tm = this.buscarSlot(slot);
              return tm ? tm.nivel : 0;
            }, this).filter(function (n) { return n > 0; });
            if (nvs.length) {
              nivelEv = Math.max(1, Math.min(100, nivelRivalPonderado(nvs)));
            }
          }
          this.abrirPelea(n, msg, this.equipoDeEvento(bm.mision, nivelEv), mapaEv, undefined, bm.mision.rival.musica, { publico: publicoEv });
          return true;
        }
        // Title defense: requested by the DEFEND YOUR TITLE button (window.__PR_TITULO.pedir)
        var pidioDefensa = this.defensaPedida && Date.now() - this.defensaPedida < 15000;
        this.defensaPedida = 0;
        if (pidioDefensa && campeonVigente(e.progreso)) {
          msg.defensa = true;
          // Title defense: always in ESTADIO ("futbol"), not in the default arena ("estadio")
          var mapaD = "futbol";
          // Title defense: a big audience (it is an "official" battle)
          var publicoD = publicoEntre(PUBLICO.defensa);
          fondoDePantalla("poner", mapaD, publicoD);
          this.abrirPelea(n, msg, this.equipoDeDefensa(msg.titulares), mapaD, undefined, "defense", { publico: publicoD, cartel: "defensa" });
          return true;
        }
        // Route: the loading screen shows the arena that was rolled (as champion it is a random one)
        var mapaRuta = this.arenaDeRutaCampeon(e.progreso);
        fondoDePantalla("poner", mapaRuta, PUBLICO.ruta);
        this.abrirPelea(n, msg, this.equipoDeRuta(msg.titulares), mapaRuta, undefined, undefined, { publico: PUBLICO.ruta, cartel: "ruta" });
        return true;
      }

      case "historiaLegendario": {
        var leg = LEGENDARIOS[msg.legendario];
        if (!leg || !e.progreso) { this.cola.push(this.mensajeHistoria(n, "noEncontrado")); return true; }
        // Already captured: rematch for fun with the active team, no reward (cerrarPelea checks it again)
        var revancha = this.legendarioCapturado(msg.legendario);
        if (!revancha && !this.legendarioAbierto(msg.legendario)) {
          this.cola.push(this.mensajeHistoria(n, "bloqueado"));
          return true;
        }
        // Paradox: only with the active team made of exactly the 3 of their line (legendarioAbierto checks it); those are the ones that fight
        if (leg.paradoja && !revancha) msg.titulares = this.equipoDeParadoja(msg.legendario);
        var keyLeg = this.keyDe(leg.dex);
        var rivalLeg = {
          entrenador: msg.legendario,
          nombre: leg.nombre || msg.legendario,
          equipo: [Object.assign({ key: keyLeg, nivel: leg.nivel, movimientos: (leg.movimientos || []).slice() }, leg.pasiva ? { pasiva: leg.pasiva } : {}, leg.baya ? { baya: leg.baya } : {},
            window.__PR_NATURALEZAS.fijo("legendario:" + msg.legendario, 0, keyLeg) || {})],
          ia: { habilidad: 5, personalidad: "balanceado" },
        };
        fondoDePantalla("poner", leg.mapa, false);
        this.abrirPelea(n, msg, rivalLeg, leg.mapa, undefined, "legendary", { publico: false });
        return true;
      }

      case "historiaTramo": case "historiaRetomar":
        return true;

      case "historiaEntrega":
        this.cerrarPelea(msg);
        return true;

      case "historiaAbandono": {
        vaciarBayasGanadas();
        var arranque = this.arranques[msg.pelea];
        delete this.arranques[msg.pelea];
        // Leaving a replay: nothing of the profile changes
        if (arranque && arranque.repeticion) {
          window.__PR_SIN_DANO = false;
          this.cola.push({ t: "historiaVerificada", pelea: msg.pelea, fin: { ganador: null, motivo: "abandono", anulada: true } });
          this.cola.push(this.mensajeHistoria());
          return true;
        }
        // Leaving (reloading, closing) in the first GRACIA_ABANDONO_MS since the start-up does not count: nothing of
        // the profile changes, as with sinCortarRun. Later it counts as abandoning (lost).
        // Without its start-up (the page was reloaded: the game asks again about the cut battle) it counted only if
        // it is the one saved as counted (countedAbandon)
        var anulada = !arranque ? e.countedAbandon !== msg.pelea
          : !!msg.sinCortarRun || Date.now() - (arranque.desde || 0) < GRACIA_ABANDONO_MS;
        if (anulada) {
          this.cola.push({ t: "historiaVerificada", pelea: msg.pelea, fin: { ganador: null, motivo: "abandono", anulada: true } });
          this.cola.push(this.mensajeHistoria());
          return true;
        }
        if (!arranque) {
          this.cola.push({ t: "historiaVerificada", pelea: msg.pelea, fin: { ganador: null, motivo: "abandono", anulada: false } });
          this.cola.push(this.mensajeHistoria());
          return true;
        }
        e.countedAbandon = msg.pelea;
        backToLorelei(e, arranque.pedido);
        this.guardar();
        // Hardcore: only those that had already fallen are lost (msg.vida); abandoning does not kill the rest
        if (arranque && arranque.pedido && !msg.sinCortarRun) {
          this.hardcoreBorrarKOs(arranque.pedido, msg.vida);
        }
        // If the abandoned fight was a gym one and a run was left hanging, it is cut.
        // sinCortarRun: loading failed before playing; the start-up is cleaned and the run goes on
        // (tournament/gym are not lost because of an arena loading error).
        if (arranque && e.run && !msg.sinCortarRun) {
          e.run = null;
          this.guardar();
        } else if (arranque && e.hardcore && !msg.sinCortarRun) {
          this.guardar();
        }
        // Abandoning a title defense counts as losing it
        this.ultimaDefensa = null;
        if (arranque && arranque.pedido.defensa && e.progreso) {
          e.progreso.tituloPerdido = true;
          e.progreso.ligaPaso = 0;
          e.progreso.defensas = 0;
          delete e.progreso.retador;
          this.ultimaDefensa = { gane: false, racha: 0 };
          this.guardar();
        }
        // The game waits for a response to unlock the fight's flow
        this.cola.push({ t: "historiaVerificada", pelea: msg.pelea, fin: { ganador: null, motivo: "abandono", anulada: false } });
        this.cola.push(this.mensajeHistoria());
        return true;
      }

      case "misiones":
        this.cola.push(this.estadoMisiones(n));
        return true;

      case "reclamar": {
        var def = MISIONES[msg.id];
        var lista = this.estadoMisiones().misiones.concat(this.estadoMisiones().logros);
        var m = null;
        for (var i = 0; i < lista.length; i++) if (lista[i].id === msg.id) m = lista[i];
        if (!def || !m || m.reclamada || m.progreso < m.meta) {
          var rechazoMision = this.estadoMisiones(n);
          rechazoMision.rechazo = m && m.reclamada ? "nada" : "incompleta";
          this.cola.push(rechazoMision);
          return true;
        }
        listaDeReclamadas(e).push(msg.id);
        if (e.progreso) {
          e.progreso.boletos += def.boletos;
          e.progreso.oro += def.oro || 0;
        }
        this.guardar();
        this.cola.push(this.estadoMisiones(n));
        this.cola.push(this.mensajeHistoria());
        return true;
      }

      case "verSafari":
        this.cola.push(this.estadoSafari(n));
        return true;

      case "safari": {
        // During an encounter the team is fixed: the safari levels Pokémon up, so it is closed (like the shop)
        if (!e.progreso || e.run) { this.cola.push(this.estadoSafari(n)); return true; }
        // 1 to 10 a request: longer throws come as rounds of 10 (the safari screen)
        var tiradas = Math.max(1, Math.min(10, msg.tiradas | 0));
        var costo = tiradas * SAFARI.costoPorTirada;
        if (e.progreso.boletos < costo) { this.cola.push(this.estadoSafari(n)); return true; }
        e.progreso.boletos -= costo;
        e.stats.tiradas += tiradas;
        var estadoS = this.estadoSafari();
        var pool = estadoS.pool.basicos.slice();
        var conInter = estadoS.pool.intermedias.length > 0;
        // Duplicate = you already have that same species. Having its evolution does not count: this way an Eevee
        // comes out even if you have a Vaporeon and you can evolve it into the other forms
        var tenidos = this.especiesEnColeccion();
        // Repel: species ever had (Pokédex) and the highest level of each one in the collection now
        var tuviste = this.tenidos();
        var nivelTengo = {};
        e.coleccion.forEach(function (x) { nivelTengo[x.dex] = Math.max(nivelTengo[x.dex] || 0, x.nivel || 0); });
        var todoElPool = conInter ? pool.concat(estadoS.pool.intermedias) : pool;
        // A species is useful if it meets any of the 3 rules (TODO): 1) you had it and no longer have it,
        // 2) you have it below this pull's level (the duplicate raises it), 3) it never came out (not in the Pokédex)
        var repelenteSirve = function (d) {
          var nivelD = Math.max(estadoS.nivel, nivelMinimoDeEspecie(d));
          return (tuviste[d] && !tenidos[d]) || (tenidos[d] && nivelTengo[d] < nivelD) || !tuviste[d];
        };
        var sacados = [];
        for (var t2 = 0; t2 < tiradas; t2++) {
          var dex = null, conRepelente = false, conSuper = false, esInter;
          // Super Repel first, always: a species you do not have now (never caught, or gone from the
          // collection). Spent even if none is missing (then the pull is a normal one), like the Repel
          if ((e.progreso.superrepelentes | 0) > 0) {
            var faltan = todoElPool.filter(function (d) { return !tenidos[d]; });
            e.progreso.superrepelentes -= 1;
            conSuper = true;
            if (faltan.length) dex = faltan[Math.floor(Math.random() * faltan.length)];
          } else if ((e.progreso.repelentes | 0) > 0) {
            conRepelente = true;
            // Spent even if no species is useful any more (then the pull is a normal one)
            e.progreso.repelentes -= 1;
            var sirven = todoElPool.filter(repelenteSirve);
            if (sirven.length) dex = sirven[Math.floor(Math.random() * sirven.length)];
          }
          if (dex === null) {
            esInter = conInter && Math.random() < SAFARI.tasaIntermedia;
            dex = sacarDelSafari(esInter ? estadoS.pool.intermedias : pool, tenidos);
          } else {
            esInter = pool.indexOf(dex) === -1;
          }
          // Evolved forms never come out below the level they evolve at (Ivysaur ≥ 16 even if the
          // Safari midpoint is 13), so their learnset matches a legal evolution.
          var nivelS = Math.max(estadoS.nivel, nivelMinimoDeEspecie(dex));
          var shiny = Math.random() < 1 / 100;
          var repetido = !!tenidos[dex];
          var sacado = { dex: dex, nivel: nivelS, shiny: shiny, repetido: repetido, intermedia: esInter };
          if (conRepelente) sacado.repelente = true;
          if (conSuper) sacado.superrepelente = true;
          tuviste[dex] = true;
          nivelTengo[dex] = Math.max(nivelTengo[dex] || 0, nivelS);
          if (repetido) {
            sacado.oro = SAFARI.oroPorRepetido;
            e.progreso.oro += SAFARI.oroPorRepetido;
            // Catching it early used to leave that species at its old level: a later
            // duplicate only paid gold. If this pull is higher, the one you have
            // rises to it. The moveset stays, same as a candy; new slots open on their own.
            // A shiny duplicate turns the one you already have shiny (the card says so).
            for (var si = 0; si < e.coleccion.length; si++) {
              var tengo = e.coleccion[si];
              if (tengo.dex !== dex) continue;
              if (shiny) {
                tengo.shiny = true;
                if (sacado.slot === undefined) sacado.slot = tengo.slot;
              }
              if (!(tengo.nivel < nivelS)) continue;
              if (sacado.desde === undefined || tengo.nivel < sacado.desde) sacado.desde = tengo.nivel;
              tengo.nivel = nivelS;
            }
          } else {
            // Highest slot + 1, not the count: after losing Pokémon (paradox, hardcore) the count repeats a used slot
            var slotN = e.coleccion.reduce(function (mx, x) { return Math.max(mx, x.slot); }, -1) + 1;
            e.coleccion.push({
              slot: slotN, dex: dex, nivel: nivelS,
              movimientos: this.movimientosNuevos(dex, nivelS),
              shiny: shiny || undefined,
            });
            sacado.slot = slotN;
            tenidos[dex] = true;
          }
          sacados.push(sacado);
        }
        this.guardar();
        this.cola.push(this.estadoSafari(n, { id: msg.id, sacados: sacados }));
        this.cola.push(this.mensajeHistoria());
        return true;
      }

      case "market":
        // With a gym/challenge in progress the shop is not used (the hub leaves it locked).
        if (e.run) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        // The client only considers the request answered with a "historia" of the same n
        this.cola.push(this.estadoMarket());
        this.cola.push(this.mensajeHistoria(n));
        return true;

      case "comprarRepelente": {
        if (e.run) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        if (!e.progreso) { this.cola.push(this.mensajeHistoria(n, "nada")); return true; }
        // Any amount, like rare candies (CANTIDAD_MAX). tipo "super": the Super Repel
        var cantR = Math.max(1, Math.min(CANTIDAD_MAX, msg.cantidad | 0));
        var esSuperR = msg.tipo === "super";
        var precioR = esSuperR ? PRECIO_SUPERREPELENTE : PRECIO_REPELENTE;
        if (e.progreso.oro < precioR * cantR) { this.cola.push(this.mensajeHistoria(n, "oro")); return true; }
        e.progreso.oro -= precioR * cantR;
        if (esSuperR) e.progreso.superrepelentes = (e.progreso.superrepelentes | 0) + cantR;
        else e.progreso.repelentes = (e.progreso.repelentes | 0) + cantR;
        this.guardar();
        this.cola.push(this.mensajeHistoria(n));
        this.cola.push(this.estadoMarket());
        return true;
      }

      case "comprarBoleto": {
        if (e.run) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        if (!e.progreso) { this.cola.push(this.mensajeHistoria(n, "nada")); return true; }
        if ((msg.compras | 0) !== e.market.boleto) { this.cola.push(this.mensajeHistoria(n, "nada")); return true; }
        // Any amount, like rare candies
        var cantB = Math.max(1, Math.min(CANTIDAD_MAX, msg.cantidad | 0));
        var precioB = PRECIO_BOLETO * cantB;
        if (e.progreso.oro < precioB) { this.cola.push(this.mensajeHistoria(n, "oro")); return true; }
        e.progreso.oro -= precioB;
        e.progreso.boletos += cantB;
        e.market.boleto += cantB;
        this.guardar();
        this.cola.push(this.mensajeHistoria(n));
        this.cola.push(this.estadoMarket());
        return true;
      }

      case "comprarCaramelo": {
        if (e.run) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        if (!e.progreso) { this.cola.push(this.mensajeHistoria(n, "nada")); return true; }
        if ((msg.compras | 0) !== e.market.caramelo) { this.cola.push(this.mensajeHistoria(n, "nada")); return true; }
        var cant = Math.max(1, Math.min(CANTIDAD_MAX, msg.cantidad | 0));
        var precioC = 10 * cant;
        if (e.progreso.oro < precioC) { this.cola.push(this.mensajeHistoria(n, "oro")); return true; }
        e.progreso.oro -= precioC;
        e.progreso.caramelos += cant;
        e.progreso.caramelosComprados = (e.progreso.caramelosComprados || 0) + cant;
        e.market.caramelo += cant;
        this.guardar();
        this.cola.push(this.mensajeHistoria(n));
        this.cola.push(this.estadoMarket());
        return true;
      }

      case "comprar": {
        if (e.run) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        var item = OBJETOS[msg.objeto];
        if (!e.progreso || !item) { this.cola.push(this.mensajeHistoria(n, "objeto")); return true; }
        if (item.desde > 0 && !abiertoPorMedalla(e.progreso, item.desde)) {
          this.cola.push(this.mensajeHistoria(n, "bloqueado"));
          return true;
        }
        // Several at once (potions): all of them fit in the bag and the gold pays for all, or none is bought
        var cantO = Math.max(1, Math.min(CANTIDAD_MAX, msg.cantidad | 0));
        var maxO = topeInventario(msg.objeto);
        if (this.cantidadTotal(msg.objeto) + cantO > maxO) { this.cola.push(this.mensajeHistoria(n, "objeto")); return true; }
        var compradas = e.market.objetos[msg.objeto] || 0;
        var precioO = 0;
        for (var q = 0; q < cantO; q++) precioO += precioObjeto(msg.objeto, compradas + q);
        if (e.progreso.oro < precioO) { this.cola.push(this.mensajeHistoria(n, "oro")); return true; }
        e.progreso.oro -= precioO;
        e.market.objetos[msg.objeto] = compradas + cantO;
        this.sumarAlInventario(msg.objeto, cantO);
        this.guardar();
        this.cola.push(this.estadoMarket());
        this.cola.push(this.mensajeHistoria(n));
        return true;
      }

      case "vender": {
        if (e.run) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        var ventaItem = OBJETOS[msg.objeto];
        if (!e.progreso || !ventaItem) { this.cola.push(this.mensajeHistoria(n, "objeto")); return true; }
        if (this.cantidadVendible(msg.objeto) <= 0) { this.cola.push(this.mensajeHistoria(n, "objeto")); return true; }
        var precioV = Math.max(5, Math.round(precioObjeto(msg.objeto, e.market.objetos[msg.objeto] || 0) / 2 / 5) * 5);
        this.sumarAlInventario(msg.objeto, -1);
        e.progreso.oro += precioV;
        this.guardar();
        this.cola.push(this.estadoMarket());
        this.cola.push(this.mensajeHistoria(n));
        return true;
      }

      case "volverShiny": {
        if (e.run) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        var brillo = this.buscarSlot(msg.slot);
        if (!e.progreso || !brillo) { this.cola.push(this.mensajeHistoria(n, "slot")); return true; }
        if (brillo.shiny) { this.cola.push(this.mensajeHistoria(n, "nada")); return true; }
        if (e.progreso.oro < PRECIO_SHINY) { this.cola.push(this.mensajeHistoria(n, "oro")); return true; }
        e.progreso.oro -= PRECIO_SHINY;
        brillo.shiny = true;
        this.guardar();
        this.cola.push(this.mensajeHistoria(n));
        return true;
      }

      case "usarParche": {
        // Ability Patch (pasivas.js): bought and used on the spot; unlocks another passive at random
        var PP = window.__PR_PASIVAS;
        if (e.run) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        var parchado = this.buscarSlot(msg.slot);
        if (!PP || !e.progreso || !parchado) { this.cola.push(this.mensajeHistoria(n, "slot")); return true; }
        if (!abiertoPorMedalla(e.progreso, PP.DESDE_PARCHE)) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        PP.completar(parchado);
        if (!PP.bloqueadas(parchado).length) { this.cola.push(this.mensajeHistoria(n, "nada")); return true; }
        if (e.progreso.oro < PP.PRECIO_PARCHE) { this.cola.push(this.mensajeHistoria(n, "oro")); return true; }
        e.progreso.oro -= PP.PRECIO_PARCHE;
        this.ultimoParche = { slot: parchado.slot, pasiva: PP.desbloquear(parchado) };
        this.guardar();
        this.cola.push(this.mensajeHistoria(n));
        return true;
      }

      case "usarEntrenamiento": {
        // Shop «Training» tab (nature-data.js): mint, vitamin or Fresh-Start Mochi, bought and used on the spot
        var NT = window.__PR_NATURALEZAS, itT = NT && NT.itemTienda(msg.objeto);
        if (e.run) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        var entrenado = this.buscarSlot(msg.slot);
        if (!itT || !e.progreso || !entrenado) { this.cola.push(this.mensajeHistoria(n, "slot")); return true; }
        if (!abiertoPorMedalla(e.progreso, itT.desde)) { this.cola.push(this.mensajeHistoria(n, "bloqueado")); return true; }
        completarEvNat([entrenado]);
        if (!NT.sirveEn(itT, entrenado)) { this.cola.push(this.mensajeHistoria(n, "nada")); return true; }
        // Several vitamins at once: only the ones that still add EV are bought and charged
        var veces = itT.k === "vitamina" ? NT.vitaminasUtiles(entrenado.ev, itT.stat, msg.cantidad || 1).usadas : 1;
        var costoT = itT.precio * veces;
        if (e.progreso.oro < costoT) { this.cola.push(this.mensajeHistoria(n, "oro")); return true; }
        e.progreso.oro -= costoT;
        var cambioT = null, sumaT = 0;
        for (var vz = 0; vz < veces; vz++) {
          cambioT = NT.aplicarTienda(itT, entrenado);
          if (cambioT && cambioT.suma) sumaT += cambioT.suma;
        }
        if (itT.k === "vitamina") cambioT = { suma: sumaT, veces: veces };
        this.ultimoEntrenamiento = { slot: entrenado.slot, objeto: itT.id, cambio: cambioT };
        if (itT.k === "menta") e.stats.mentas = (e.stats.mentas || 0) + 1;
        if (itT.k === "vitamina") e.stats.vitaminas = (e.stats.vitaminas || 0) + veces;
        this.guardar();
        this.cola.push(this.mensajeHistoria(n));
        return true;
      }

      case "ping":
        // Connection probe of the deliveries: the server answers pong
        this.cola.push({ t: "pong", n: n || 0, tick: 0 });
        return true;

      case "hola": case "renovar":
        // Greeting and token renewal of the real socket: not needed locally
        return true;

      default:
        noImplementado("mensaje '" + msg.t + "'", msg);
        return true;
    }
  };

  // Notice in the browser console when the game uses something the local mode does not have
  function noImplementado(que, detalle) {
    try {
      window.PR_CONSOLA.warn("noImplementado", [que], detalle === undefined ? "" : detalle);
    } catch (e) { /* no console */ }
  }

  ServidorLocal.prototype.buscarSlot = function (slot) {
    for (var i = 0; i < this.estado.coleccion.length; i++) {
      if (this.estado.coleccion[i].slot === slot) return this.estado.coleccion[i];
    }
    return null;
  };

  // Species that are in the collection today (dex -> true), not counting the "excepto" member
  ServidorLocal.prototype.especiesEnColeccion = function (excepto) {
    var set = {};
    this.estado.coleccion.forEach(function (m) { if (m !== excepto) set[m.dex] = true; });
    return set;
  };

  // ----- laboratory: wonder trade and daycare (laboratorio.js) -----
  // Regional forms: 1000 × region + Kanto number (Alola 1xxx, Galar 2xxx, Hisui 3xxx,
  // Paldea 4xxx–6xxx). The Kanto form is sent and a form you do not have comes back, with the
  // same level. Breeding leaves a Pokémon of a line with a baby
  // and a Ditto; after LAB.combatesHuevo battles (not training) the egg hatches.
  // The egg and the berry are also ready LAB.msListo after leaving them (field "desde").
  var LAB = { combatesHuevo: 10, nivelBebe: 5, ditto: 132, regiones: 6, combatesBaya: 5, msListo: 24 * 60 * 60 * 1000 };
  var BEBE_DE = (function () {
    var out = {};
    var bebes = (window.__PR_MISIONES && window.__PR_MISIONES.especies.bebes) || [];
    bebes.forEach(function (b) {
      var pila = [b];
      while (pila.length) {
        // The line also follows its regional forms' own evolutions (Galarian Mr. Mime → Mr. Rime)
        var d = pila.pop(), desde = [d];
        for (var r = 1; r <= LAB.regiones; r++) desde.push(r * 1000 + d);
        desde.forEach(function (x) {
          (EVOLUCIONA[x] || []).forEach(function (ev) {
            if (out[ev.a] === undefined) { out[ev.a] = b; pila.push(ev.a); }
          });
        });
      }
    });
    // Tyrogue: also Hitmonlee and Hitmonchan (in the data it only evolves into Hitmontop)
    out[106] = out[107] = 236;
    return out;
  })();
  function bebeDe(dex) {
    return BEBE_DE[dex] || (dex > 1000 ? BEBE_DE[dex % 1000] : undefined);
  }

  ServidorLocal.prototype.formasDe = function (base) {
    var out = [];
    for (var r = 1; r <= LAB.regiones; r++) if (this.keyDe(r * 1000 + base)) out.push(r * 1000 + base);
    if (CONVERGENTE_DE[base] && this.keyDe(CONVERGENTE_DE[base])) out.push(CONVERGENTE_DE[base]);
    return out;
  };
  ServidorLocal.prototype.enCrianza = function (slot) {
    var c = this.estado.crianza;
    return !!c && c.padres.indexOf(slot) !== -1;
  };
  ServidorLocal.prototype.sacarDeEquipos = function (slot) {
    var limpia = function (eqs) {
      if (!eqs || !eqs.equipos) return;
      eqs.equipos.forEach(function (eq) {
        eq.lugares = (eq.lugares || []).filter(function (s) { return s !== slot; });
      });
    };
    limpia(this.estado.equipos);
    limpia(this.estado.misEquipos);
    // Its sets in the teams go away too
    if (this.estado.equipos && Array.isArray(this.estado.equipos.equipos)) {
      this.estado.equipos.equipos.forEach(function (eq) { if (eq.sets) delete eq.sets[slot]; });
    }
  };

  // Hardcore: deletes from the collection (and teams/run) the starters with 0 HP.
  // `vida` arrives in the order of pedido.titulares (local + own ally in 2v2).
  ServidorLocal.prototype.hardcoreBorrarKOs = function (pedido, vida) {
    var e = this.estado;
    if (!e || !e.hardcore || !pedido || pedido.entrenamiento) return;
    if (!Array.isArray(vida) || !Array.isArray(pedido.titulares)) return;
    var self = this;
    var muertos = [];
    var dexMuertos = {};
    pedido.titulares.forEach(function (slot, i) {
      if (Number(vida[i]) !== 0) return;
      var m = self.buscarSlot(slot);
      if (!m) return;
      dexMuertos[m.dex] = true;
      self.soltarMiembro(m);
      muertos.push(slot);
    });
    if (!muertos.length) return;
    var esMuerto = function (slot) { return muertos.indexOf(slot) !== -1; };
    e.coleccion = (e.coleccion || []).filter(function (m) { return !esMuerto(m.slot); });
    if (e.run && Array.isArray(e.run.roster)) {
      e.run.roster = e.run.roster.filter(function (r) { return !esMuerto(r.slot); });
    }
    // Free teams (misEquipos) store members by dex/key, not by slot
    if (e.misEquipos && Array.isArray(e.misEquipos.equipos)) {
      e.misEquipos.equipos.forEach(function (eq) {
        if (!Array.isArray(eq.miembros)) return;
        eq.miembros = eq.miembros.filter(function (m) { return !dexMuertos[m.dex]; });
      });
    }
  };
  // Egg and berry by time: once LAB.msListo has passed since they were left, the battle counter is
  // completed. Those left before "desde" existed count from the first time they are looked at.
  ServidorLocal.prototype.madurarPorTiempo = function () {
    var e = this.real || this.estado;
    var ahora = Date.now();
    var cambio = false;
    var madurar = function (x, necesarios) {
      if (typeof x.desde !== "number") { x.desde = ahora; cambio = true; return; }
      if (x.combates < necesarios && ahora - x.desde >= LAB.msListo) { x.combates = necesarios; cambio = true; }
    };
    if (e.crianza) madurar(e.crianza, LAB.combatesHuevo);
    if (e.huerto && e.huerto.cultivando) madurar(e.huerto, LAB.combatesBaya);
    if (cambio) this.guardar();
  };
  ServidorLocal.prototype.estadoLab = function () {
    this.madurarPorTiempo();
    var e = this.estado;
    var self = this;
    var tenidas = this.especiesEnColeccion();
    var libre = function (m) { return !self.enCrianza(m.slot); };
    var faltan = function (dex) { return self.formasDe(dex).filter(function (f) { return !tenidas[f]; }); };
    var c = e.crianza || null;
    return {
      enGimnasio: !!e.run,
      combatesHuevo: LAB.combatesHuevo,
      combatesBaya: LAB.combatesBaya,
      intercambio: e.coleccion.filter(function (m) {
        return libre(m) && m.dex <= ULTIMO_DE_KANTO && faltan(m.dex).length > 0;
      }).map(function (m) { return { slot: m.slot, dex: m.dex, nivel: m.nivel, faltan: faltan(m.dex).length }; }),
      padres: e.coleccion.filter(function (m) {
        var b = bebeDe(m.dex);
        return libre(m) && b && !tenidas[b];
      }).map(function (m) { return { slot: m.slot, dex: m.dex, nivel: m.nivel, bebe: bebeDe(m.dex) }; }),
      dittos: e.coleccion.filter(function (m) { return libre(m) && m.dex === LAB.ditto; })
        .map(function (m) { return { slot: m.slot, dex: m.dex, nivel: m.nivel }; }),
      crianza: c && { padres: c.padres.slice(), huevo: c.huevo, combates: c.combates, necesarios: LAB.combatesHuevo },
      huerto: e.huerto ? { baya: e.huerto.baya, combates: e.huerto.combates, necesarios: LAB.combatesBaya, cultivando: !!e.huerto.cultivando } : null,
      // Unequipped plantables: berries + cultivable consumables (herbs/seeds)
      bayas: e.inventario.filter(function (x) { return OBJETOS[x.objeto] && seCultiva(x.objeto) && x.cantidad > 0; })
        .map(function (x) { return { id: x.objeto, cantidad: x.cantidad }; }),
      maxObjeto: MAX_POR_OBJETO,
      maxBaya: MAX_POR_BAYA,
    };
  };
  // Berry garden: the planted berry leaves the inventory and is not used up; every LAB.combatesBaya
  // battles (the same battles that count for the egg, different threshold) it gives an equal one.
  // After harvesting you have to grow again. On harvesting, taking it out or on growing
  // again, the berry cap is checked
  ServidorLocal.prototype.cultivar = function (id) {
    var e = this.estado;
    if (!e.progreso || e.run) return { error: "gimnasio" };
    var h = e.huerto;
    if (h) {
      if (h.cultivando) return { error: "nada" };
      if (this.cantidadEnInventario(h.baya) >= topeInventario(h.baya)) return { error: "lleno", baya: h.baya };
      h.cultivando = true;
      h.combates = 0;
      h.desde = Date.now();
    } else {
      if (!seCultiva(id) || this.cantidadEnInventario(id) <= 0) return { error: "objeto" };
      this.sumarAlInventario(id, -1);
      e.huerto = { baya: id, combates: 0, cultivando: true, desde: Date.now() };
    }
    this.guardar();
    return { baya: e.huerto.baya };
  };
  ServidorLocal.prototype.cosechar = function () {
    var e = this.estado;
    var h = e.huerto;
    if (!h || !h.cultivando || h.combates < LAB.combatesBaya) return { error: "nada" };
    if (this.cantidadEnInventario(h.baya) >= topeInventario(h.baya)) return { error: "lleno", baya: h.baya };
    this.sumarAlInventario(h.baya, 1);
    h.cultivando = false;
    h.combates = 0;
    e.stats.cosechas = (e.stats.cosechas || 0) + 1;
    this.guardar();
    return { baya: h.baya };
  };
  ServidorLocal.prototype.retirarBaya = function () {
    var e = this.estado;
    var h = e.huerto;
    if (!h || e.run) return { error: "nada" };
    if (this.cantidadEnInventario(h.baya) >= topeInventario(h.baya)) return { error: "lleno", baya: h.baya };
    this.sumarAlInventario(h.baya, 1);
    e.huerto = null;
    this.guardar();
    return { baya: h.baya };
  };
  // Takes what is equipped back to the inventory and the Pokémon out of all teams
  ServidorLocal.prototype.soltarMiembro = function (m) {
    if (m.objeto) { this.sumarAlInventario(m.objeto, 1); delete m.objeto; }
    if (m.baya) { this.sumarAlInventario(m.baya, 1); delete m.baya; }
    this.sacarDeEquipos(m.slot);
  };
  // ----- GIFTS (gift-files.js, gifts.js): a Pokémon or items go to a file and leave the profile; receiving the file
  // adds them. A Pokémon goes alone (its item and berry stay), with its level, attacks, EVs, nature and ability.
  // Only Pokémon in none of your teams nor in the daycare, and only items no team needs (like selling).
  var FORMATO_REGALO = "pokerivals-gift";
  // The member fields a gifted Pokémon keeps (not its friendship: with its new trainer it starts again)
  var CAMPOS_REGALO = ["dex", "nivel", "movimientos", "shiny", "ev", "naturaleza", "pasiva", "pasivas", "pasivaDex"];
  // Signature of a gift: a hash of its content (keys in order) with a key of the game, so editing the file (another
  // Pokémon, level, amount) makes it "damaged". Not unbreakable: the key is in the code. v 2 = signed
  var CLAVE_REGALO = "pkr-regalo-7f3c91e2-a6d4";
  function ordenado(x) {
    if (Array.isArray(x)) return x.map(ordenado);
    if (x && typeof x === "object") {
      var o = {};
      Object.keys(x).sort().forEach(function (k) { o[k] = ordenado(x[k]); });
      return o;
    }
    return x;
  }
  function hash53(s, semilla) {
    var h1 = 0xdeadbeef ^ semilla, h2 = 0x41c6ce57 ^ semilla;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }
  function firmaRegalo(d) {
    var copia = {};
    Object.keys(d).forEach(function (k) { if (k !== "firma") copia[k] = d[k]; });
    var s = CLAVE_REGALO + JSON.stringify(ordenado(copia));
    return hash53(s, 1) + hash53(s, 7);
  }
  function regaloValido(d) {
    return !!d && d.formato === FORMATO_REGALO && typeof d.id === "string" && !!d.id && typeof d.firma === "string" && d.firma === firmaRegalo(d);
  }
  ServidorLocal.prototype.enAlgunEquipo = function (slot) {
    return ((this.estado.equipos && this.estado.equipos.equipos) || []).some(function (eq) { return (eq.lugares || []).indexOf(slot) !== -1; });
  };
  ServidorLocal.prototype.pokemonRegalables = function () {
    var self = this;
    return this.estado.coleccion.filter(function (m) {
      return !self.enAlgunEquipo(m.slot) && !self.enCrianza(m.slot) && !!self.keyDe(m.dex);
    }).map(function (m) { return { slot: m.slot, dex: m.dex, key: self.keyDe(m.dex), nivel: m.nivel, shiny: !!m.shiny }; })
      .sort(function (a, b) { return a.dex - b.dex; });
  };
  ServidorLocal.prototype.objetosRegalables = function () {
    var self = this;
    return (this.estado.inventario || []).filter(function (it) { return OBJETOS[it.objeto]; })
      .map(function (it) { return { objeto: it.objeto, cantidad: self.cantidadVendible(it.objeto) }; })
      .filter(function (x) { return x.cantidad > 0; });
  };
  // What goes in the file. pedido: { slot } (a Pokémon) or { objeto, cantidad }. Nothing leaves the profile yet:
  // that is quitarRegalo, once the file was saved
  ServidorLocal.prototype.armarRegalo = function (pedido) {
    var e = this.estado;
    if (!e.progreso || this.real) return { error: "nada" };
    if (e.run) return { error: "gimnasio" };
    var base = { formato: FORMATO_REGALO, v: 2, id: azarId(16), fecha: Date.now() };
    if (pedido.slot !== undefined) {
      var m = this.buscarSlot(pedido.slot);
      if (!m || this.enAlgunEquipo(m.slot) || this.enCrianza(m.slot)) return { error: "slot" };
      var p = {};
      CAMPOS_REGALO.forEach(function (k) { if (m[k] !== undefined) p[k] = JSON.parse(JSON.stringify(m[k])); });
      base.tipo = "pokemon";
      base.pokemon = p;
      base.firma = firmaRegalo(base);
      return base;
    }
    var cant = pedido.cantidad | 0;
    if (!OBJETOS[pedido.objeto] || cant < 1 || cant > this.cantidadVendible(pedido.objeto)) return { error: "objeto" };
    base.tipo = "objeto";
    base.objeto = { id: pedido.objeto, cantidad: cant };
    base.firma = firmaRegalo(base);
    return base;
  };
  // The gift was saved in its file: it leaves the profile
  ServidorLocal.prototype.quitarRegalo = function (d) {
    var e = this.estado;
    if (e.run || this.real) return { error: "gimnasio" };
    if (d.tipo === "pokemon") {
      var m = null;
      for (var i = 0; i < e.coleccion.length; i++) if (e.coleccion[i].dex === d.pokemon.dex) m = e.coleccion[i];
      if (!m || this.enAlgunEquipo(m.slot) || this.enCrianza(m.slot)) return { error: "slot" };
      this.soltarMiembro(m);
      e.coleccion = e.coleccion.filter(function (x) { return x !== m; });
      if (e.misEquipos && Array.isArray(e.misEquipos.equipos)) {
        e.misEquipos.equipos.forEach(function (eq) {
          if (Array.isArray(eq.miembros)) eq.miembros = eq.miembros.filter(function (x) { return x.dex !== m.dex; });
        });
      }
    } else {
      if (d.objeto.cantidad > this.cantidadVendible(d.objeto.id)) return { error: "objeto" };
      this.sumarAlInventario(d.objeto.id, -d.objeto.cantidad);
    }
    // Sent (by any of the three ways): the ENVÍA UN REGALO mission, whether it is received or not
    e.stats.regalos = (e.stats.regalos || 0) + 1;
    this.guardar();
    return { ok: true };
  };
  // A gift file's content (already parsed). { tipo, dex | objeto, cantidad } or { error }: formato (not a gift or
  // broken), usado (this profile already received it), tengo (you already have that Pokémon), lleno (the items do
  // not fit: their limit), gimnasio (a gym in progress)
  ServidorLocal.prototype.recibirRegalo = function (d) {
    var e = this.estado;
    if (!regaloValido(d)) return { error: "formato" };
    if (!e.progreso || this.real) return { error: "nada" };
    if (e.run) return { error: "gimnasio" };
    if (!Array.isArray(e.receivedGifts)) e.receivedGifts = [];
    if (e.receivedGifts.indexOf(d.id) !== -1) return { error: "usado" };
    var r;
    if (d.tipo === "pokemon" && d.pokemon && typeof d.pokemon === "object") {
      var p = d.pokemon;
      var dex = Number(p.dex);
      if (!this.keyDe(dex)) return { error: "formato" };
      if (this.especiesEnColeccion()[dex]) return { error: "tengo", dex: dex, key: this.keyDe(dex) };
      var nivel = Math.max(1, Math.min(100, Number(p.nivel) | 0));
      var nuevo = { slot: e.coleccion.reduce(function (mx, x) { return Math.max(mx, x.slot); }, -1) + 1, dex: dex, nivel: nivel };
      CAMPOS_REGALO.forEach(function (k) { if (k !== "dex" && k !== "nivel" && p[k] !== undefined) nuevo[k] = p[k]; });
      // Attacks this version does not know are left out; with none left, the ones of its level
      nuevo.movimientos = (Array.isArray(p.movimientos) ? p.movimientos : []).filter(function (id) { return !!ID_MOV[id]; }).slice(0, 4);
      if (!nuevo.movimientos.length) nuevo.movimientos = this.movimientosNuevos(dex, nivel);
      if (nuevo.shiny !== true) delete nuevo.shiny;
      // Ability, EVs and nature checked like any Pokémon of an older profile
      if (window.__PR_PASIVAS) window.__PR_PASIVAS.completarTodos([nuevo]);
      completarEvNat([nuevo]);
      e.coleccion.push(nuevo);
      r = { tipo: "pokemon", dex: dex, key: this.keyDe(dex), nivel: nivel, shiny: !!nuevo.shiny };
    } else if (d.tipo === "objeto" && d.objeto && OBJETOS[d.objeto.id]) {
      var id = d.objeto.id;
      var cant = Math.max(1, d.objeto.cantidad | 0);
      if (this.cantidadTotal(id) + cant > topeInventario(id)) return { error: "lleno", objeto: id, cabe: Math.max(0, topeInventario(id) - this.cantidadTotal(id)) };
      this.sumarAlInventario(id, cant);
      r = { tipo: "objeto", objeto: id, cantidad: cant };
    } else {
      return { error: "formato" };
    }
    e.receivedGifts.push(d.id);
    this.guardar();
    return r;
  };

  // What a gift holds, to show it before receiving it (NETWORK BATTLE's chat): { tipo, key, dex, nivel, shiny }
  // or { tipo, objeto, cantidad }; null if it is not a gift
  ServidorLocal.prototype.resumenRegalo = function (d) {
    if (!regaloValido(d)) return null;
    if (d.tipo === "pokemon" && d.pokemon && this.keyDe(Number(d.pokemon.dex))) {
      var p = d.pokemon;
      return { tipo: "pokemon", key: this.keyDe(Number(p.dex)), dex: Number(p.dex), nivel: Math.max(1, Math.min(100, Number(p.nivel) | 0)), shiny: p.shiny === true };
    }
    if (d.tipo === "objeto" && d.objeto && OBJETOS[d.objeto.id]) return { tipo: "objeto", objeto: d.objeto.id, cantidad: Math.max(1, d.objeto.cantidad | 0) };
    return null;
  };
  // A gift offered in the network: does the profile still have it, free to give? (it leaves only once received)
  ServidorLocal.prototype.sigueRegalo = function (d) {
    var e = this.estado;
    if (e.run || this.real || !d) return false;
    if (d.tipo === "pokemon") {
      var self = this;
      return e.coleccion.some(function (m) { return m.dex === d.pokemon.dex && !self.enAlgunEquipo(m.slot) && !self.enCrianza(m.slot); });
    }
    return !!d.objeto && d.objeto.cantidad <= this.cantidadVendible(d.objeto.id);
  };

  // Returns { antes, dex, slot, nivel } or { error }
  ServidorLocal.prototype.intercambiar = function (slot) {
    var e = this.estado;
    if (!e.progreso || e.run) return { error: "gimnasio" };
    var m = this.buscarSlot(slot);
    if (!m || this.enCrianza(slot) || m.dex > ULTIMO_DE_KANTO) return { error: "slot" };
    var tenidas = this.especiesEnColeccion();
    var opciones = this.formasDe(m.dex).filter(function (f) { return !tenidas[f]; });
    if (!opciones.length) return { error: "nada" };
    var nuevo = opciones[(Math.random() * opciones.length) | 0];
    var antes = m.dex;
    var nivel = m.nivel;
    this.soltarMiembro(m);
    // It is another Pokémon: its passives are rolled again on saving, and its friendship starts again
    delete m.pasiva; delete m.pasivas; delete m.pasivaDex; delete m.friendship;
    m.dex = nuevo;
    m.nivel = nivel;
    m.movimientos = this.movimientosNuevos(nuevo, nivel);
    // It is another Pokémon: the sets that the teams had for this slot no longer apply
    olvidarSets(e, slot);
    // If you send a shiny, a shiny comes back
    delete m.evoluciono;
    e.stats.intercambios = (e.stats.intercambios || 0) + 1;
    this.guardar();
    return { antes: antes, dex: nuevo, slot: slot, nivel: m.nivel, shiny: !!m.shiny };
  };
  ServidorLocal.prototype.dejarEnCrianza = function (slotPadre, slotDitto) {
    var e = this.estado;
    if (!e.progreso || e.run) return { error: "gimnasio" };
    if (e.crianza) return { error: "ocupado" };
    var p = this.buscarSlot(slotPadre);
    var d = this.buscarSlot(slotDitto);
    var b = p && bebeDe(p.dex);
    // The partner: a Ditto or another Pokémon of the same line (Pikachu with Raichu)
    var pareja = d && d !== p && (d.dex === LAB.ditto || bebeDe(d.dex) === b);
    if (!p || !pareja || !b || this.enCrianza(d.slot) || this.especiesEnColeccion()[b]) return { error: "slot" };
    // Someone must remain to fight: the egg hatches after 10 battles
    if (!e.coleccion.some(function (m) { return m.slot !== p.slot && m.slot !== d.slot; })) return { error: "ultimos" };
    this.sacarDeEquipos(p.slot);
    this.sacarDeEquipos(d.slot);
    e.crianza = { padres: [p.slot, d.slot], huevo: b, combates: 0, desde: Date.now() };
    this.guardar();
    return { huevo: b };
  };
  ServidorLocal.prototype.eclosionar = function () {
    var e = this.estado;
    var c = e.crianza;
    if (!c || c.combates < LAB.combatesHuevo) return { error: "nada" };
    var slot = e.coleccion.reduce(function (mx, m) { return Math.max(mx, m.slot); }, -1) + 1;
    var nivel = Math.min(LAB.nivelBebe, topeActual(e.progreso));
    // Shiny according to parents: none 0 %, one 50 %, both 100 %
    var self = this;
    var brillan = c.padres.filter(function (s) { var p = self.buscarSlot(s); return p && p.shiny; }).length;
    var shiny = Math.random() < brillan / 2;
    e.coleccion.push({ slot: slot, dex: c.huevo, nivel: nivel, movimientos: this.movimientosNuevos(c.huevo, nivel), shiny: shiny || undefined });
    e.crianza = null;
    e.stats.crianzas = (e.stats.crianzas || 0) + 1;
    this.guardar();
    return { dex: c.huevo, slot: slot, nivel: nivel, shiny: shiny };
  };

  // ---------- Fake client (the game's connection to the local server) ----------

  function ClienteLocal(url, tokenFn) {
    this.oyentesCambio = new Set();
    this.oyentesMensaje = new Set();
    this.oyentesCanal = new Set();
    this.actual = { fase: "desconectado", jugadorId: null, social: null, sala: null };
    this.abierto = false;
    this.conexion = 0;
    this.saludando = false;
    this.servidor = new ServidorLocal(activo() || "invitado");
    servidorActivo = this.servidor;
    this.servidor.cola = [];
    this.servidor.emitir = this.emitir.bind(this);
    var self = this;
    // Another tab saved this profile: the new data is taken and this one is repainted
    window.addEventListener("storage", function (ev) {
      if (!self.abierto || ev.key !== self.servidor.clave) return;
      if (self.servidor.refrescar()) self.emitir(self.servidor.mensajeHistoria());
    });
  }

  ClienteLocal.prototype.alCambiar = function (cb) {
    var s = this.oyentesCambio;
    s.add(cb);
    return function () { s.delete(cb); };
  };
  ClienteLocal.prototype.alMensaje = function (cb) {
    var s = this.oyentesMensaje;
    s.add(cb);
    return function () { s.delete(cb); };
  };
  // Full copy: the client cannot keep objects from the server's state, because the
  // server changes them in place and the client's prediction would be added twice (+1 → +2)
  function copiaDeMensaje(msg) {
    try { return structuredClone(msg); } catch (e) { return Object.assign({}, msg); }
  }
  ClienteLocal.prototype.emitir = function (msg) {
    var nm = copiaDeMensaje(msg);
    this.oyentesMensaje.forEach(function (cb) { cb(nm); });
    this.oyentesCanal.forEach(function (cb) { cb(nm); });
  };
  ClienteLocal.prototype.emitirCambio = function () {
    var actual = this.actual;
    this.oyentesCambio.forEach(function (cb) { cb(actual); });
  };
  ClienteLocal.prototype.conectar = function () {
    if (this.abierto) return;
    this.abierto = true;
    this.conexion++;
    var self = this;
    var e = this.servidor.estado;
    this.actual = { fase: "conectando", jugadorId: null, social: null, sala: null };
    this.emitirCambio();
    this.servidor.conManifest().then(function () {
      if (!self.abierto) return;
      self.actual = {
        fase: "lista",
        jugadorId: 1,
        social: {
          cuenta: { codigo: window.__PR_AMIGOS.identity().code, apodo: e.apodo, marcas: e.marcas.slice() },
          amigos: [], entrantes: [], salientes: [], bloqueados: [],
          listas: true, invitaciones: [], aviso: null, borrada: null,
        },
        sala: null,
      };
      self.emitirCambio();
      self.emitir({ t: "bienvenida" });
      // FRIENDS network (friends-net.js): from now on, on any screen; "combate" while the battle (#arena) is on screen
      var servidor = self.servidor;
      window.__PR_AMIGOS.start({
        apodo: function () { return servidor.estado.apodo || ""; },
        estado: function () {
          var arena = document.getElementById("arena");
          if (arena && !arena.hidden) return "combate";
          return window.__PR_RED && window.__PR_RED.alojandoAmigos() ? "sala" : "libre";
        },
      });
    }).catch(function () {
      self.actual = { fase: "desconectado", jugadorId: null, social: null, sala: null };
      self.emitirCambio();
    });
  };
  var TIPOS_EQUIPOS = ["listarEquipos", "guardarEquipo", "borrarEquipo", "activarEquipo", "importarEquipos", "favoritosEquipos"];

  // Single entry point for the game's messages (same as the real client's mandar())
  ClienteLocal.prototype.mandar = function (msg) {
    var self = this;
    var t = msg && msg.t;
    if (TIPOS_EQUIPOS.indexOf(t) !== -1) return this.mandarEquipos(msg);
    if (t === "marcar") return this.marcar(msg.marca);
    if (t === "elegirApodo") return this.elegirApodo(msg.apodo);
    var servidor = this.servidor;
    servidor.cola = [];
    try {
      servidor.procesar(msg);
    } catch (err) {
      window.PR_CONSOLA.error("errorProcesando", [t], msg, err);
      servidor.cola = [];
      return true;
    }
    // The snapshot of this request's state: the next one may change it before it is delivered
    var cola = servidor.cola.map(copiaDeMensaje);
    servidor.cola = [];
    if (cola.length) {
      setTimeout(function () { cola.forEach(function (m) { self.emitir(m); }); }, 0);
    }
    return true;
  };
  ClienteLocal.prototype.accion = function (msg) { return this.mandar(msg); };
  ClienteLocal.prototype.canalDeHistoria = function () {
    var self = this;
    return {
      mandar: function (msg) { return self.mandar(msg); },
      alMensaje: function (cb) {
        var s = self.oyentesCanal;
        s.add(cb);
        return function () { s.delete(cb); };
      },
    };
  };
  ClienteLocal.prototype.canalDePartida = function () {
    return { mandar: function (msg) { noImplementado("online (partida) '" + (msg && msg.t) + "'", msg); return false; } };
  };
  ClienteLocal.prototype.poner = function (estado) {
    this.actual = estado;
    this.emitirCambio();
  };
  // The local connection never drops nor resumes
  ClienteLocal.prototype.sostener = function () { return function () {}; };
  ClienteLocal.prototype.reanudar = function () { return false; };
  ClienteLocal.prototype.darPorCaida = function () {};
  ClienteLocal.prototype.soltarSocket = function () {};
  // Online rooms: they do not exist locally
  [
    ["crearSala", "crearSala"], ["listarSalas", "listarSalas"], ["ponerVisibilidad", "visibilidad"], ["verSala", "verSala"],
    ["entrarSala", "entrarSala"], ["mandarEquipo", "equipo"], ["listo", "listo"], ["empezar", "empezar"], ["echar", "echar"],
    ["elegirArena", "arena"], ["pasarseDeLado", "asiento"], ["pasarAEspera", "esperar"], ["salirDeLaSala", "salir"],
  ].forEach(function (par) {
    ClienteLocal.prototype[par[0]] = function () { noImplementado("online '" + par[1] + "'", [].slice.call(arguments)); return false; };
  });
  ClienteLocal.prototype.marcar = function (marca) {
    this.servidor.refrescar();
    var e = this.servidor.estado;
    if (e.marcas.indexOf(marca) === -1) {
      e.marcas.push(marca);
      this.servidor.guardar();
      if (this.actual.social && this.actual.social.cuenta) {
        this.actual.social.cuenta.marcas = e.marcas.slice();
      }
      this.emitirCambio();
    }
    return true;
  };
  ClienteLocal.prototype.elegirApodo = function (apodo) {
    apodo = window.__PR_PERFILES.nombreVisible(apodo);
    if (!apodo) return false;
    this.servidor.refrescar();
    this.servidor.estado.apodo = apodo;
    this.servidor.guardar();
    if (this.actual.social && this.actual.social.cuenta) {
      this.actual.social.cuenta.apodo = apodo;
    }
    this.emitirCambio();
    return true;
  };
  ClienteLocal.prototype.mandarEquipos = function (msg) {
    var self = this;
    setTimeout(function () {
      self.servidor.refrescar();
      var e = self.servidor.estado;
      if (!e.misEquipos) e.misEquipos = { equipos: [], activo: null, favoritos: [] };
      if (msg.t === "guardarEquipo" && Number.isInteger(msg.slot) && msg.equipo) {
        e.misEquipos.equipos[msg.slot] = msg.equipo;
        if (e.misEquipos.activo === null) e.misEquipos.activo = 0;
      } else if (msg.t === "borrarEquipo" && Number.isInteger(msg.slot)) {
        e.misEquipos.equipos.splice(msg.slot, 1);
        if (e.misEquipos.activo !== null && e.misEquipos.activo >= e.misEquipos.equipos.length) {
          e.misEquipos.activo = Math.max(0, e.misEquipos.equipos.length - 1);
        }
      } else if (msg.t === "favoritosEquipos" && Array.isArray(msg.favoritos)) {
        e.misEquipos.favoritos = msg.favoritos.slice();
      } else if (msg.t === "activarEquipo") {
        if (Number.isInteger(msg.slot) && msg.slot < e.misEquipos.equipos.length) e.misEquipos.activo = msg.slot;
      } else if (msg.t === "importarEquipos") {
        if (Array.isArray(msg.equipos)) {
          e.misEquipos = {
            equipos: msg.equipos.slice(),
            activo: Number.isInteger(msg.activo) ? msg.activo : 0,
            favoritos: Array.isArray(msg.favoritos) ? msg.favoritos.slice() : [],
          };
        }
      } else if (TIPOS_EQUIPOS.indexOf(msg.t) === -1) {
        noImplementado("equipos '" + msg.t + "'", msg);
      }
      self.servidor.guardar();
      self.emitir({
        t: "equipos",
        n: msg.n,
        equipos: e.misEquipos.equipos,
        activo: e.misEquipos.activo,
        favoritos: e.misEquipos.favoritos,
      });
    }, 0);
    return true;
  };
  ClienteLocal.prototype.renovar = function () {};
  ClienteLocal.prototype.cerrar = function () { this.abierto = false; };
  ClienteLocal.prototype.desconectar = function () { this.abierto = false; };

  // ---------- Activation ----------

  var perfilActivo = activo();
  if (perfilActivo) {
    window.__PR_TOKEN = tokenDe(perfilActivo);
    window.__PR_NUEVO = function (url, tokenFn) { return vigilado(new ClienteLocal(url, tokenFn)); };
  }

  // If the game asks the client for something that does not exist in ClienteLocal, it is reported (once per name)
  function vigilado(cliente) {
    if (typeof Proxy !== "function") return cliente;
    var avisados = {};
    var ignorar = { then: 1, toJSON: 1, constructor: 1, valueOf: 1, toString: 1 };
    return new Proxy(cliente, {
      get: function (obj, prop, receptor) {
        if (typeof prop === "string" && !(prop in obj) && !ignorar[prop] && !avisados[prop]) {
          avisados[prop] = true;
          noImplementado("cliente." + prop);
        }
        return Reflect.get(obj, prop, receptor);
      },
    });
  }
  // The LOG OUT button of the game's account panel closes the local session
  window.__PR_SALIR = function () {
    try { r0.call(real, CLAVE_ACTUAL); } catch (e) { /* no storage */ }
    // While reloading, the game disconnects and the ACCOUNT box is redrawn halfway
    // ("CONNECTING…"): the class hides it (menu-perfiles.css)
    document.documentElement.classList.add("pr-saliendo");
    location.reload();
  };


  // ---------- Training (API for pantalla-entrenamiento.js) ----------

  var servidorActivo = null;

  // NETWORK BATTLE (pantalla-online.js): your team as a fight receives it (key, level, attacks,
  // items, passive), to send it to the other player. The forced level and banned items
  // are applied by the host when building the room.
  window.__PR_RED_SERVIDOR = {
    miembros: function (slots) {
      var s = servidorActivo;
      if (!s) return [];
      return (slots || []).map(function (slot) { return s.miembroParaPelea(slot); }).filter(Boolean);
    },
  };

  // Tests / tools: the same function the route rivals are built with.
  window.__PR_MOVS_RUTA = function (dex, key, nivel, withBerry) {
    if (!servidorActivo || typeof servidorActivo.movimientosDeRuta !== "function") return null;
    var p = servidorActivo.manifest && servidorActivo.manifest.pokemon;
    var k = key;
    if (!k && p) {
      for (var id in p) if (p[id] && p[id].dex === dex) { k = id; break; }
    }
    return servidorActivo.movimientosDeRuta(dex, k, nivel, withBerry);
  };

  // Team size for the client (editor, strips and rivals' cards)
  // extraTutorial: +1 only during the tutorial fight (the story's cap stays at 2).
  var extraTutorial = 0;
  window.__PR_EQUIPO = {
    // While the training rival is being edited, full teams can be built
    tope: function () {
      var n = !servidorActivo ? topeEquipo(null) : (servidorActivo.real ? EQUIPO.maximo : topeEquipo(servidorActivo.estado.progreso));
      return Math.min(EQUIPO.maximo, n + extraTutorial);
    },
    maximo: EQUIPO.maximo,
    // How many starters this profile picks (its start mode)
    starters: function () { return startersOf(servidorActivo && servidorActivo.estado); },
    paraTutorial: function (on) {
      extraTutorial = on ? 1 : 0;
    },
    saca: function (id) {
      return cuantosSaca(id, servidorActivo ? (servidorActivo.real || servidorActivo.estado).progreso : null);
    },
    // Whether an item fits a slot of that species, by the game's own table: "equipable" (held item) or "baya" (berries,
    // crystals and consumables, esSlotBaya). The network host checks the guest's team with it (online-screen.js)
    objetoValido: function (hueco, id, dex) {
      return cabeEnCampo(id, hueco === "baya" ? "baya" : "objeto", dex);
    },
    // Both slots together (cabeJuntoA)
    objetosJuntos: function (equipable, baya) {
      return equipable == null || baya == null || cabeJuntoA(equipable, baya);
    },
    // Whether two items cannot be in the same team, one on each Pokémon: the network check, the team editor's item list and
    // its suggestions
    clashInTeam: clashInTeam,
  };

  // Next League rival (0 Lorelei … 4 Blue) when there is no encounter in progress: with
  // the title lost, progreso.ligaPaso; otherwise, the Elite Four members who already gave a badge
  window.__PR_LIGA = {
    paso: function () {
      var p = servidorActivo && (servidorActivo.real || servidorActivo.estado).progreso;
      if (!p) return 0;
      if (typeof p.ligaPaso === "number") return p.ligaPaso;
      var n = 0;
      for (var b = 8; b <= 11; b++) if (p.medallas & (1 << b)) n++;
      return n;
    },
  };

  // Leaving a challenge in progress (LEAVE CHALLENGE button of the gym): the run is released without
  // touching what was collected; the story (mode 0) cannot be released this way
  window.__PR_DESAFIO = {
    salir: function () {
      var s = servidorActivo;
      if (!s || s.real) return false;
      // The story (mode 0) is not released. If the challenge is no longer in memory, the screen is still
      // notified: otherwise the button confirms and the encounter stays drawn.
      if (s.estado.run && !s.estado.run.modo) return false;
      s.estado.run = null;
      s.guardar();
      if (s.emitir) s.emitir(s.mensajeHistoria());
      return true;
    },
  };

  // Defend your title (defensa-titulo.js uses it for the start and the end of the battle)
  window.__PR_TITULO = {
    vigente: function () {
      return !!servidorActivo && campeonVigente((servidorActivo.real || servidorActivo.estado).progreso);
    },
    retador: function () { return servidorActivo ? servidorActivo.retador() : null; },
    racha: function () {
      var p = servidorActivo && (servidorActivo.real || servidorActivo.estado).progreso;
      return { actual: (p && p.defensas) || 0, mejor: (p && p.defensasMax) || 0, total: (p && p.defensasTotal) || 0 };
    },
    // The next route battle (historiaRuta) is the defense
    pedir: function () { if (servidorActivo) servidorActivo.defensaPedida = Date.now(); },
    // { gane, racha } of the last route battle if it was a defense; null if not
    ultima: function () { return servidorActivo ? servidorActivo.ultimaDefensa || null : null; },
  };

  // Whether leaving that fight counted as a loss: not in its first seconds (GRACIA_ABANDONO_MS)
  window.__PR_LEAVE = {
    counted: function (pelea) { return !servidorActivo || servidorActivo.estado.countedAbandon === pelea; },
  };

  // Shop: how many of an item can be sold (see cantidadVendible); null if there is no local server
  window.__PR_VENTA = {
    vendibles: function (id) { return servidorActivo ? servidorActivo.cantidadVendible(id) : null; },
  };

  // Potions between gym battles (pociones.js offers them in the send-out order). In the
  // "No recovery" challenge (mode 7) they are not used
  window.__PR_POCIONES = {
    puedeCurar: function () {
      var e = servidorActivo && servidorActivo.estado;
      return !!(e && e.run && e.run.modo !== 7);
    },
    // [{ id, cura, cantidad }] of the ones you have
    tengo: function () {
      if (!servidorActivo) return [];
      return Object.keys(CURA_POCION).map(Number).map(function (id) {
        return { id: id, cura: CURA_POCION[id], cantidad: servidorActivo.cantidadEnInventario(id) };
      }).filter(function (x) { return x.cantidad > 0; });
    },
    // Heals the one in the slot with that potion: returns the new HP (in %) or null if it could not be done
    usar: function (slot, id) {
      var s = servidorActivo;
      if (!s || !window.__PR_POCIONES.puedeCurar() || !CURA_POCION[id] || s.cantidadEnInventario(id) <= 0) return null;
      var r = s.estado.run.roster.filter(function (x) { return x.slot === slot; })[0];
      if (!r || r.ps >= CURA_POCION[id]) return null;
      r.ps = CURA_POCION[id];
      s.sumarAlInventario(id, -1);
      s.estado.stats.pociones = (s.estado.stats.pociones || 0) + 1;
      s.guardar();
      s.emitir(s.mensajeHistoria());
      return r.ps;
    },
  };

  // Mega evolutions seen (estado.megas: numbers 7xxx/8xxx). They are not collection Pokémon:
  // the Pokédex shows them when a Pokémon mega evolves for the first time in battle.
  // If that entry was shiny, it stays in estado.megasShiny. The Pokédex switch
  // (shinyOculto) turns off the drawing, it does not delete the record.
  window.__PR_MEGAS = {
    vistas: function () {
      var e = servidorActivo && servidorActivo.estado;
      return (e && e.megas) || [];
    },
    shiny: function () {
      var e = servidorActivo && servidorActivo.estado;
      return (e && e.megasShiny) || [];
    },
    registrar: function (dex, shiny) {
      var s = servidorActivo;
      if (!s || !(dex >= 7000) || !s.keyDe(dex)) return;
      var e = s.estado, cambio = false;
      e.megas = e.megas || [];
      if (e.megas.indexOf(dex) === -1) { e.megas.push(dex); cambio = true; }
      if (shiny) {
        e.megasShiny = e.megasShiny || [];
        if (e.megasShiny.indexOf(dex) === -1) { e.megasShiny.push(dex); cambio = true; }
      }
      if (cambio) s.guardar();
    },
  };

  // Network replays (NETWORK › REPLAYS): online-screen.js reports when one reaches the end (file replays: cerrarPelea).
  // Those closed halfway do not arrive here.
  window.__PR_MISIONES_SRV = {
    repeticionVista: function () {
      var s = servidorActivo;
      if (!s || !s.estado) return;
      s.estado.stats.repeticiones = (s.estado.stats.repeticiones || 0) + 1;
      s.guardar();
    },
    // A HALL OF FAME photo saved (account-summary.js): RECUERDO INOLVIDABLE
    fotoGuardada: function () {
      var s = servidorActivo;
      if (!s || !s.estado) return;
      s.estado.stats.fotos = (s.estado.stats.fotos || 0) + 1;
      s.guardar();
    },
  };

  // Events (index: gold button on the start screen, missions box, closed gym)
  // Texts of an event and of its missions: src/languages, section "events"
  function textosEvento(ev) {
    var t = (window.PR_IDIOMA.seccion("events") || {})[ev.id] || {};
    return { titulo: t.titulo || "", descripcion: t.descripcion || "", misiones: t.misiones || {} };
  }
  function textosMision(ev, mi) {
    var t = textosEvento(ev).misiones[mi.id] || {};
    return { titulo: t.titulo || "", descripcion: t.descripcion || "", rival: t.rival || "" };
  }
  function vistaMision(ev, mi, hechas) {
    var rv = mi.rival, tm = textosMision(ev, mi);
    return {
      id: mi.id, titulo: tm.titulo, descripcion: tm.descripcion, evento: textosEvento(ev).titulo,
      completada: hechas.indexOf(mi.id) !== -1, boletos: BOLETOS_EVENTO,
      rival: tm.rival, figura: rv.pokemon ? null : rv.entrenador,
      pokemon: rv.pokemon ? rv.equipo[0][0] : null,
      figuraExtra: (rv.extra || []).map(function (x) { return x.entrenador; }),
    };
  }
  function vistaEvento(ev, estado) {
    var hechas = misionesHechas(estado);
    return {
      id: ev.id, titulo: textosEvento(ev).titulo, descripcion: textosEvento(ev).descripcion,
      misiones: ev.misiones.map(function (mi) { return vistaMision(ev, mi, hechas); }),
    };
  }
  window.__PR_EVENTOS = {
    // The event for your badges with unwon missions (or null)
    pendiente: function () {
      var s = servidorActivo, ev = s && eventoPendiente(s.estado);
      return ev ? vistaEvento(ev, s.estado) : null;
    },
    // All the events, for CHAMPION CHALLENGES
    todos: function () {
      var s = servidorActivo;
      return s && s.estado.progreso ? EVENTOS.map(function (ev) { return vistaEvento(ev, s.estado); }) : [];
    },
    mision: function (id) {
      var s = servidorActivo, bm = buscarMision(id);
      if (!s || !bm) return null;
      return vistaMision(bm.evento, bm.mision, misionesHechas(s.estado));
    },
  };

  // Laboratory (laboratorio.js): state and actions; each action saves and notifies the game
  window.__PR_LAB = {
    estado: function () { return servidorActivo ? servidorActivo.estadoLab() : null; },
    enCrianza: function (slot) { return !!servidorActivo && servidorActivo.enCrianza(slot); },
    // Pokédex: the species can be left in the daycare (a line with a baby, or Ditto as the partner)
    criable: function (dex) { return dex === LAB.ditto || bebeDe(dex) !== undefined; },
    // Pokédex (server: estado.pokedex + the collection): used by the game (Cu in index.js)
    pokedex: function () { return servidorActivo ? Object.keys(servidorActivo.tenidos()).map(Number) : []; },
    // The start screen shows EGG READY in LABORATORY when it can already hatch
    huevoListo: function () {
      if (servidorActivo) servidorActivo.madurarPorTiempo();
      var c = servidorActivo && servidorActivo.estado.crianza;
      return !!c && c.combates >= LAB.combatesHuevo;
    },
    bayaLista: function () {
      if (servidorActivo) servidorActivo.madurarPorTiempo();
      var h = servidorActivo && servidorActivo.estado.huerto;
      return !!h && h.cultivando && h.combates >= LAB.combatesBaya;
    },
    // LABORATORY banner on the start screen: the egg first, then the berry
    marca: function () {
      if (this.huevoListo()) return TEXTOS_LAB().huevoListoMarca;
      if (this.bayaLista()) return TEXTOS_LAB().bayaListaMarca;
      return null;
    },
    // Pokédex numbers of those in the daycare (the editor does not offer them)
    dexEnCrianza: function () {
      var s = servidorActivo;
      var c = s && s.estado.crianza;
      return c ? c.padres.map(function (slot) { var m = s.buscarSlot(slot); return m ? m.dex : 0; }) : [];
    },
    intercambiar: function (slot) { return accionLab(function (s) { return s.intercambiar(slot); }); },
    dejar: function (padre, ditto) { return accionLab(function (s) { return s.dejarEnCrianza(padre, ditto); }); },
    eclosionar: function () { return accionLab(function (s) { return s.eclosionar(); }); },
    cultivar: function (id) { return accionLab(function (s) { return s.cultivar(id); }); },
    cosechar: function () { return accionLab(function (s) { return s.cosechar(); }); },
    retirarBaya: function () { return accionLab(function (s) { return s.retirarBaya(); }); },
  };
  // GIFTS (gifts.js / gift-files.js): what can be given, preparing one, taking it out once saved and receiving one
  window.__PR_REGALOS = {
    pokemon: function () { return servidorActivo ? servidorActivo.pokemonRegalables() : []; },
    objetos: function () { return servidorActivo ? servidorActivo.objetosRegalables() : []; },
    enGimnasio: function () { return !!(servidorActivo && servidorActivo.estado.run); },
    armar: function (pedido) { return accionLab(function (s) { return s.armarRegalo(pedido || {}); }); },
    quitar: function (d) { return accionLab(function (s) { return s.quitarRegalo(d); }); },
    recibir: function (d) { return accionLab(function (s) { return s.recibirRegalo(d); }); },
    resumen: function (d) { return servidorActivo ? servidorActivo.resumenRegalo(d) : null; },
    sigue: function (d) { return !!(servidorActivo && servidorActivo.sigueRegalo(d)); },
  };
  // Passives (pasivas.js) for the editor and the market: what each Pokémon has and changing the set one
  window.__PR_PASIVAS_SRV = {
    de: function (slot) {
      var s = servidorActivo, P = window.__PR_PASIVAS, m = s && s.buscarSlot(slot);
      if (!m || !P) return null;
      // Editing the training rival (s.real): it has all of its species'
      if (s.real) P.abrirTodas(m); else P.completar(m);
      return { slot: m.slot, dex: m.dex, pasiva: m.pasiva, pasivas: m.pasivas.slice(), bloqueadas: P.bloqueadas(m) };
    },
    equipar: function (slot, id) {
      var s = servidorActivo, P = window.__PR_PASIVAS;
      if (!s || !P) return false;
      s.refrescar();
      var m = s.buscarSlot(slot);
      if (m && s.real) P.abrirTodas(m);
      // The passive is per team: the other teams that have it keep theirs (their sets are created first)
      if (m) sembrarSets(s.estado);
      if (!m || !P.equipar(m, id)) return false;
      espejarSet(s.estado, slot);
      s.guardar();
      s.emitir(s.mensajeHistoria());
      return true;
    },
    ultimoParche: function () { return servidorActivo ? servidorActivo.ultimoParche || null : null; },
  };
  function accionLab(f) {
    var s = servidorActivo;
    if (!s) return { error: "nada" };
    s.refrescar();
    var r = f(s);
    if (!r.error) s.emitir(s.mensajeHistoria());
    return r;
  }

  // The berry that is lost (eaten or stolen) is erased on the spot, so that reloading does not
  // bring it back. The one that is won (stolen from the rival) waits until the end of the fight: if abandoned, it does not
  // stay (otherwise, stealing and leaving gave infinite berries). The expensive item does not go through here.
  // campo: "baya" (default) or "objeto" (a Z crystal or a policy in the item slot, or MissingNo.'s berry).
  // perdida: the id that was lost; if the save has something else in that slot, it stays
  var bayasGanadas = {};
  function vaciarBayasGanadas() { bayasGanadas = {}; }
  function guardarBayasGanadas() {
    var hay = false;
    for (var k in bayasGanadas) {
      var g = bayasGanadas[k];
      escribirBaya("propio", g.slot, g.id, true, g.campo);
      hay = true;
    }
    bayasGanadas = {};
    if (hay && servidorActivo) servidorActivo.guardar();
  }
  window.__PR_BAYA = function (bolsillo, slot, id, campo, perdida) {
    if (slot == null) return;
    campo = campo === "objeto" ? "objeto" : "baya";
    if (bolsillo === "propio") {
      var k = slot + ":" + campo;
      if (id) { bayasGanadas[k] = { slot: slot, id: id, campo: campo }; return; }
      // It loses what it won in this fight: the save never had it
      if (bayasGanadas[k]) { delete bayasGanadas[k]; return; }
    }
    escribirBaya(bolsillo, slot, id, false, campo, perdida);
  };
  function escribirBaya(bolsillo, slot, id, sinGuardar, campo, perdida) {
    campo = campo || "baya";
    if (!servidorActivo || slot == null) return;
    var jugador = servidorActivo.real || servidorActivo.estado;
    var col = bolsillo === "rival"
      ? jugador.entrenamiento && jugador.entrenamiento.rival && jugador.entrenamiento.rival.coleccion
      : jugador.coleccion;
    if (!col) return;
    var m = null;
    for (var i = 0; i < col.length; i++) if (col[i].slot === slot) { m = col[i]; break; }
    if (!m) return;
    if (!id) {
      if (perdida != null && m[campo] !== perdida) return;
      delete m[campo];
    } else if (m[campo] !== undefined && m[campo] !== id || !cabeJuntoA(id, m[otroCampo(campo)])) {
      // Its own item is still there (thrown away only for the fight, or left at home), or it cannot go next to the
      // other slot's: what it won goes to the inventory
      if (bolsillo !== "rival" && invCant(jugador, id) < topeInventario(id)) invSumar(jugador, id, 1);
    } else m[campo] = id;
    // The rival team's or your team's set follows the berry (or reloading the team would bring it back)
    var dueno = bolsillo === "rival" ? jugador.entrenamiento && jugador.entrenamiento.rival : jugador;
    if (dueno) espejarSet(dueno, slot);
    if (!sinGuardar) servidorActivo.guardar();
  }

  // Tournaments for the ladder (resumenDeFin.js and index.js): the 8 steps and what is seen of
  // each rival. Those you have not beaten yet come out with "?" and without a trainer.
  function runDeTorneo(modo) {
    var e = servidorActivo && (servidorActivo.real || servidorActivo.estado);
    var run = e && e.run;
    return run && run.modo === modo && run.torneo ? run : null;
  }
  window.__PR_TORNEO = {
    es: esTorneo,
    pasos: function (modo) {
      var run = runDeTorneo(modo);
      if (run) return run.torneo.pasos.map(function (p, i) { return { entrenador: p.lider, etapa: p.etapa, paso: i }; });
      var e = servidorActivo && (servidorActivo.real || servidorActivo.estado);
      var proximo = !(e && e.run) ? torneoPara(modo) : null;
      if (proximo && proximo.pasos.length) return proximo.pasos.map(function (p, i) { return { entrenador: p.lider, etapa: p.etapa, paso: i }; });
      return TORNEO.provisorio.map(function (id, i) { return { entrenador: id, etapa: (ENTRENADORES[id] || {}).etapa || 1, paso: i }; });
    },
    oculto: function (modo, i) {
      var run = runDeTorneo(modo);
      return !run || i >= run.paso;
    },
    carta: function (modo, i) {
      var vacio = [null, null, null, null, null, null];
      var run = runDeTorneo(modo);
      if (!run || i >= run.paso) return vacio;
      var U = equiposDeTorneo();
      var p = run.torneo.pasos[i];
      if (p && p.vistos && p.vistos.length) return p.vistos.map(function (k) { return { especie: k, nivel: p.nivel || 100 }; });
      if (!U || !p || !U.lideres[p.lider]) return vacio;
      var lista = U.lideres[p.lider];
      if (p.elegidos) lista = p.elegidos.map(function (k) { return lista[k]; });
      if (p.compa && U.entrenadores[p.compa]) lista = lista.concat(U.entrenadores[p.compa]);
      return lista.filter(Boolean).map(function (m) { return { especie: m.key, nivel: p.nivel || m.nivel }; });
    },
    premio: TORNEO.premio,
  };

  // Pokédex: with Mew captured (beaten or ever owned) it shows in silhouette all the game's species, not just Kanto
  window.__PR_POKEDEX = {
    completa: function () {
      var e = servidorActivo && (servidorActivo.real || servidorActivo.estado);
      return !!(e && ((e.legendarios && e.legendarios.mew === "vencido") || servidorActivo.tenidos(e)[151]));
    },
  };

  window.__PR_SHINY = {
    alternar: function (dex) {
      if (!servidorActivo) return null;
      return servidorActivo.alternarShinyVisto(dex);
    },
  };
  // NEW GAME + (profile-menu.js): whether it can start, the Pokémon that stays, how many rounds and start it.
  // On starting, the session closes and the login screen shows the profile again (with its mark).
  window.__PR_NG_PLUS = {
    disponible: function () { return !!servidorActivo && servidorActivo.puedeNuevaPartidaPlus(); },
    inicial: function () { return servidorActivo ? servidorActivo.inicialNuevaPartidaPlus() : null; },
    rondas: function () {
      var e = servidorActivo && (servidorActivo.real || servidorActivo.estado);
      return (e && e.progreso && e.progreso.newGamePlus) || 0;
    },
    comenzar: function () {
      if (!servidorActivo || !servidorActivo.nuevaPartidaPlus()) return false;
      document.documentElement.classList.add("pr-saliendo");
      try { r0.call(real, CLAVE_ACTUAL); } catch (e) { /* no storage */ }
      location.reload();
      return true;
    },
  };
  // What this profile unlocked (selectors and RANDOM rolls of the network rooms)
  window.__PR_UNLOCKS = {
    trainers: function () { return unlockedOf(servidorActivo && (servidorActivo.real || servidorActivo.estado)).trainers; },
  };
  window.__PR_ENTRENO = {
    // Every arena in game order and "azar" (random) at the end
    get mapas() { return mapasDeEntrenamiento(servidorActivo && (servidorActivo.real || servidorActivo.estado)); },
    ias: IAS_ENTRENAMIENTO.slice(),
    oponentes: OPONENTES_ENTRENAMIENTO.slice(),
    equipos: OPONENTES_ENTRENAMIENTO.slice(),
    config: function () {
      if (!servidorActivo) return null;
      var c = servidorActivo.configEntrenamiento();
      return { mapa: c.mapa, dano: c.dano, ia: c.ia, oponentes: c.oponentes, equipo: c.equipo, trainers: Object.assign({}, c.trainers) };
    },
    // The trainers a seat (player, ally, rival, rivalAlly) can have, besides RANDOM
    trainers: function (seat) {
      return servidorActivo ? trainersFor(servidorActivo.real || servidorActivo.estado, seat) : [];
    },
    guardarConfig: function (cambios) {
      if (!servidorActivo) return;
      var c = servidorActivo.configEntrenamiento();
      if (cambios && mapasDeEntrenamiento(servidorActivo.real || servidorActivo.estado).indexOf(cambios.mapa) !== -1) c.mapa = cambios.mapa;
      if (cambios && typeof cambios.dano === "boolean") c.dano = cambios.dano;
      if (cambios && IAS_ENTRENAMIENTO.indexOf(cambios.ia) !== -1) c.ia = cambios.ia;
      if (cambios && OPONENTES_ENTRENAMIENTO.indexOf(cambios.oponentes) !== -1) c.oponentes = cambios.oponentes;
      if (cambios && OPONENTES_ENTRENAMIENTO.indexOf(cambios.equipo) !== -1) c.equipo = cambios.equipo;
      if (cambios && cambios.trainers) Object.assign(c.trainers, cambios.trainers);
      servidorActivo.guardar();
    },
    // Rival team at the given level: [{ key, nivel, movimientos, equipable?, baya? }]
    rival: function (nivel) {
      if (!servidorActivo) return [];
      var s = servidorActivo;
      var lista = s.titularesDelRival(s.rivalEntrenamiento(nivel));
      s.guardar();
      return lista;
    },
    editarRival: function (activo, nivel) {
      if (servidorActivo) servidorActivo.editarRival(!!activo, nivel);
    },
    // Reorders the rival team (drag on the strip)
    ordenarRival: function (de, a) {
      if (!servidorActivo) return;
      var r = servidorActivo.rivalEntrenamiento();
      var eq = r.equipos.equipos[r.equipos.activo || 0];
      if (!eq || !(de >= 0 && de < eq.lugares.length) || !(a >= 0 && a < eq.lugares.length)) return;
      var x = eq.lugares.splice(de, 1)[0];
      eq.lugares.splice(a, 0, x);
      servidorActivo.guardar();
    },
    cuantosRivales: function () {
      if (!servidorActivo) return 1;
      var r = servidorActivo.rivalEntrenamiento();
      return (r.equipos.equipos || []).length || 1;
    },
    rivalActivo: function () {
      if (!servidorActivo) return 0;
      return servidorActivo.rivalEntrenamiento().equipos.activo || 0;
    },
    rivalFavorito: function () {
      if (!servidorActivo) return false;
      var eqs = servidorActivo.rivalEntrenamiento().equipos;
      return (eqs.favoritos || []).slice(0, 2).indexOf(eqs.activo || 0) !== -1;
    },
    // While editing the rival: your real teams (name + species), to copy one
    editandoRival: function () {
      return !!(servidorActivo && servidorActivo.real);
    },
    equiposReales: function () {
      var s = servidorActivo;
      if (!s || !s.real) return [];
      var real = s.real;
      return ((real.equipos && real.equipos.equipos) || []).map(function (eq) {
        return {
          nombre: eq.nombre || "",
          keys: (eq.lugares || []).map(function (slot) {
            var m = miembroPorSlot(real, slot);
            return m ? s.keyDe(m.dex) : null;
          }).filter(Boolean),
        };
      });
    },
    // Prepares the copy of real team i: the rival Pokémon of the same species with that team's
    // moves (cut to the rival's level), items, berry and passive. The client creates the team
    // (historiaEquipos) and the server gives it these sets when it arrives.
    copiarAlRival: function (i) {
      var s = servidorActivo;
      if (!s || !s.real) return null;
      var real = s.real, r = s.estado;
      var eq = ((real.equipos && real.equipos.equipos) || [])[i];
      var rivales = (r.equipos && r.equipos.equipos) || [];
      if (!eq || rivales.length >= EQUIPO.maximo) return null;
      var activo = equipoActivoDe(real);
      var sets = {}, lugares = [], keys = [], movs = [];
      (eq.lugares || []).forEach(function (slot) {
        var m = miembroPorSlot(real, slot);
        var rm = m && (r.coleccion || []).filter(function (x) { return x.dex === m.dex; })[0];
        if (!rm || lugares.indexOf(rm.slot) !== -1) return;
        var origen = eq === activo || !(eq.sets && eq.sets[slot]) ? fotoDeSet(m) : eq.sets[slot];
        var tabla = NIVELMIN[String(rm.dex)] || {};
        var ids = (origen.movimientos || []).filter(function (id) {
          var mov = ID_MOV[id];
          return mov && (tabla[mov] === undefined || tabla[mov] <= rm.nivel);
        }).slice(0, Math.max(1, huecosAbiertos(rm.nivel)));
        var set = { movimientos: ids.length ? ids : (rm.movimientos || []).slice(), objeto: origen.objeto || null, baya: origen.baya || null };
        if (origen.pasiva) set.pasiva = origen.pasiva;
        sets[rm.slot] = set;
        lugares.push(rm.slot);
        keys.push(s.keyDe(rm.dex));
        movs.push(set.movimientos.map(function (id) { return ID_MOV[id]; }));
      });
      if (!lugares.length) return null;
      // Unique name among the rival's teams (sets travel by name)
      var usados = {};
      rivales.forEach(function (x) { usados[String(x.nombre || "").toLowerCase()] = true; });
      var base = String(eq.nombre || TEXTOS_EQUIPO().rival).slice(0, 24), nombre = base;
      for (var n = 2; usados[nombre.toLowerCase()]; n++) nombre = base.slice(0, 24 - String(n).length - 1).trim() + " " + n;
      s.copiaRival = { nombre: nombre, sets: sets };
      return { nombre: nombre, lugares: lugares, keys: keys, movimientos: movs };
    },
    nombreRival: function () {
      if (!servidorActivo) return TEXTOS_EQUIPO().rival;
      var r = servidorActivo.rivalEntrenamiento();
      var eq = r.equipos.equipos[r.equipos.activo || 0];
      return eq && eq.nombre ? eq.nombre : TEXTOS_EQUIPO().rival;
    },
    pasarRival: function (paso) {
      if (!servidorActivo) return;
      var r = servidorActivo.rivalEntrenamiento();
      var lista = r.equipos.equipos || [];
      if (lista.length < 2) return;
      var i = r.equipos.activo || 0;
      r.equipos.activo = (i + paso + lista.length) % lista.length;
      activarEquipo(r, true);
      servidorActivo.guardar();
    },
  };

  // ---------- Profiles (API for menu-perfiles.js) ----------

  var CLAVE_ULTIMO = "pokerivals.cuentaLocal.ultimo";
  var MAX_PERFILES = 5;

  function perfiles() {
    var nombres = {};
    for (var i = 0; i < l0.call(real); i++) {
      var clave = k0.call(real, i);
      if (clave.indexOf(PREFIJO) === 0) {
        var resto = clave.slice(PREFIJO.length);
        var corte = resto.indexOf(":");
        if (corte > 0) nombres[resto.slice(0, corte)] = true;
      }
    }
    return Object.keys(nombres).sort();
  }

  function normalizar(nombre) {
    return String(nombre || "").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 24);
  }

  // Name shown to others (username): keeps capitals, accents and single spaces between words; any other
  // character goes, without warning. Up to 16 characters, never with spaces at the ends.
  function nombreVisible(nombre) {
    return String(nombre || "").normalize("NFC").replace(/[^A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ_\s-]/g, "")
      .replace(/\s+/g, " ").trim().slice(0, 16).trim();
  }

  // Name a profile shows (login): its username, not its key; the key if it has none yet
  function nombreDePerfil(nombre) {
    var u = normalizar(nombre);
    if (!u) return "";
    try {
      var crudo = g0.call(real, PREFIJO + u + ":" + CLAVE_SERVIDOR);
      var e = crudo ? JSON.parse(crudo) : null;
      if (e && e.apodo) return e.apodo;
      return g0.call(real, PREFIJO + u + ":poketournament.apodo") || u;
    } catch (err) { return u; }
  }

  function ultimo() {
    try { return g0.call(real, CLAVE_ULTIMO); } catch (e) { return null; }
  }

  // Language of the login screen (without a profile prefix). If there is none, the DOM's.
  function idiomaDeIngreso() {
    try {
      var v = g0.call(real, "poketournament.idioma");
      if (v) return v;
    } catch (e) { /* no storage */ }
    return window.PR_IDIOMA.codigo();
  }

  // LOGIN: the last champion team of a profile (equiposCampeones), for its picture next to the trainer
  function ultimoEquipoCampeon(nombre) {
    var u = normalizar(nombre);
    if (!u) return [];
    try {
      var crudo = g0.call(real, PREFIJO + u + ":" + CLAVE_SERVIDOR);
      var e = crudo ? JSON.parse(crudo) : null;
      var lista = (e && e.equiposCampeones) || [];
      var ultimo = lista[lista.length - 1];
      return ultimo ? ultimo.miembros.map(function (m) { return { dex: m.dex, shiny: !!m.shiny, baya: m.baya, objeto: m.objeto }; }) : [];
    } catch (err) {
      return [];
    }
  }
  function esHardcore(nombre) {
    var u = normalizar(nombre);
    if (!u) return false;
    try {
      if (g0.call(real, PREFIJO + u + ":" + CLAVE_HARDCORE) === "1") return true;
      var crudo = g0.call(real, PREFIJO + u + ":" + CLAVE_SERVIDOR);
      if (!crudo) return false;
      var e = JSON.parse(crudo);
      return !!(e && e.hardcore);
    } catch (err) { return false; }
  }

  // Enters with a profile (creates it if it does not exist) and reloads. false if it could not.
  // opts.hardcore and opts.starters (start mode: 1, 2 or 3) only apply on creation (immutable afterwards).
  function entrar(nombre, opts) {
    var u = normalizar(nombre);
    if (!u) return false;
    // No limit here: MAX_PERFILES only keeps the login screen's list from overflowing (profile-menu.js)
    var nuevo = perfiles().indexOf(u) === -1;
    if (nuevo) {
      // The profile's key is u; the name shown is what was typed, cleaned (u if nothing is left)
      s0.call(real, PREFIJO + u + ":poketournament.apodo", nombreVisible(nombre) || u);
      if (opts && opts.hardcore) s0.call(real, PREFIJO + u + ":" + CLAVE_HARDCORE, "1");
      if (opts && startersOf(opts) > 1) s0.call(real, PREFIJO + u + ":" + STARTERS_KEY, String(startersOf(opts)));
    }
    // New profile (or old without a language): inherits the login screen's, not the browser's.
    var claveIdioma = PREFIJO + u + ":poketournament.idioma";
    try {
      if (g0.call(real, claveIdioma) === null) s0.call(real, claveIdioma, idiomaDeIngreso());
    } catch (e) { /* no storage */ }
    s0.call(real, CLAVE_ULTIMO, u);
    s0.call(real, CLAVE_ACTUAL, u);
    location.reload();
    return true;
  }

  function salir() {
    document.documentElement.classList.add("pr-saliendo");
    r0.call(real, CLAVE_ACTUAL);
    location.reload();
  }

  // Deletes everything stored for a profile; if it was the active one, closes the session
  function borrar(nombre) {
    var p = PREFIJO + nombre + ":";
    var borrarEstas = [];
    for (var i = 0; i < l0.call(real); i++) {
      var clave = k0.call(real, i);
      if (clave.indexOf(p) === 0) borrarEstas.push(clave);
    }
    for (var j = 0; j < borrarEstas.length; j++) r0.call(real, borrarEstas[j]);
    if (ultimo() === nombre) r0.call(real, CLAVE_ULTIMO);
    if (activo() === nombre) salir();
  }

  // NEW GAME + rounds of a profile (login mark), 0 if it never started one
  function rondasNuevaPartidaPlus(nombre) {
    var u = normalizar(nombre);
    if (!u) return 0;
    try {
      var crudo = g0.call(real, PREFIJO + u + ":" + CLAVE_SERVIDOR);
      var e = crudo ? JSON.parse(crudo) : null;
      return (e && e.progreso && e.progreso.newGamePlus) || 0;
    } catch (err) { return 0; }
  }

  // PROFILE TRANSFER (profile-transfer.js). Where a profile from another device goes: a new one with its name (another
  // one if it is taken). Not if it is already here (the same key pair, the same friends identity): that is SYNC
  var CLAVE_IDENTIDAD = "pr.amigos.clave.v1";
  function destinoDeCopia(datos, nombre) {
    // A copy without data (no profile open on the other side) is not a profile
    if (!datos || !Object.keys(datos).length) return { error: "error" };
    var id = datos[CLAVE_IDENTIDAD];
    var lista = perfiles();
    var mismo = id ? lista.filter(function (u) { return g0.call(real, PREFIJO + u + ":" + CLAVE_IDENTIDAD) === id; })[0] : null;
    if (mismo) return { error: "yaEsta" };
    if (lista.length >= MAX_PERFILES) return { error: "lleno" };
    var base = normalizar(nombre) || "perfil";
    var u = base;
    for (var n = 2; lista.indexOf(u) !== -1; n++) u = base.slice(0, 22) + n;
    return { u: u, nuevo: true };
  }
  // Leaves the copy for the next start and opens that profile. false if there is no room to keep it
  function recibirCopia(u, datos) {
    // An imported profile (new here) takes the login screen's language, like a profile created here
    if (perfiles().indexOf(u) === -1) {
      datos = Object.assign({}, datos);
      datos["poketournament.idioma"] = idiomaDeIngreso();
    }
    try { s0.call(real, PREFIJO_PENDIENTE + u, JSON.stringify(datos)); } catch (e) { return false; }
    s0.call(real, CLAVE_ULTIMO, u);
    s0.call(real, CLAVE_ACTUAL, u);
    location.reload();
    return true;
  }
  // The profile whose copy failed at the last start (once), or null
  function falloDeCopia() {
    var u = null;
    try { u = g0.call(real, CLAVE_FALLO_SYNC); if (u) r0.call(real, CLAVE_FALLO_SYNC); } catch (e) { u = null; }
    return u;
  }

  window.__PR_PERFILES = {
    max: MAX_PERFILES,
    datos: function (u) { return datosDePerfil(u || activo()); },
    destinoDeCopia: destinoDeCopia,
    recibirCopia: recibirCopia,
    falloDeCopia: falloDeCopia,
    lista: perfiles,
    ultimo: ultimo,
    normalizar: normalizar,
    nombreVisible: nombreVisible,
    nombre: nombreDePerfil,
    activo: activo,
    entrar: entrar,
    borrar: borrar,
    hardcore: esHardcore,
    newGamePlus: rondasNuevaPartidaPlus,
    campeones: ultimoEquipoCampeon,
  };
})();