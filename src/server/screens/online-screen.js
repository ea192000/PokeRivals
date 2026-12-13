// NETWORK BATTLE screen (#en-red): the network battle lobby. Entered from the NETWORK
// BATTLE button on the main screen (top, next to the badges). Same shape as TRAINING: 960x540 canvas,
// band, the game's buttons and modals, with the pieces that js/game/index.js (PRe) passes in.
//
// Choose HOST or JOIN, port / IP + port, optional key, your trainer, the arena and, as
// host, Pokémon banlist, banned mechanics and room rules (mode, speed, reduce
// damage, level). With the room open the host can kick whoever joined. Everything is saved on
// this machine (the key too, unencrypted: it is meant for your local network).
// Styles: pantalla-online.css
(function () {
  "use strict";

  var CLAVE = "pr.online.cfg.v1";
  var PUERTO_BASE = 47800;
  var CLAVE_MAX = 20;
  // Forced level for all Pokémon, only during the network battle (does not touch the profile)
  // "estandar" = each with the level they have; 50 and 100 force it for everyone
  var NIVELES = ["estandar", 50, 100];
  // How many Pokémon each PC fights with: "equipo" = as many as the one with the fewest has; 3 or 6 require them
  // (in 2 vs 2, 3 means 3 per player = 6 per PC). Default 6, so the fight is even.
  var CANTIDADES = ["equipo", 3, 6];
  // How many the room requires from each PC (0 = the smaller of the two teams, no minimum of its own)
  // Repainting a row of buttons takes away the focus: these keep it in the same place (gamepad)
  function posFoco(caja) {
    return caja.contains(document.activeElement) ? Array.prototype.indexOf.call(caja.children, document.activeElement) : -1;
  }
  function volverFoco(caja, i) {
    if (i < 0) return;
    var b = caja.children[Math.min(i, caja.children.length - 1)];
    if (b && b.focus) b.focus({ preventScroll: true });
  }

  var MODOS_PESTANA = ["hostear", "unirse", "espectar", "repeticiones"];

  // Tab-switch hint: Q / E with the keyboard, L / R with the gamepad
  function pistaHombro(b, tecla) {
    var kb = b.querySelector(".kbd");
    if (!kb) return;
    kb.dataset.accionMando = "hombro";
    var tx = el("span", "rotulo-tecla", tecla);
    var pad = el("span", "rotulo-mando");
    pad.setAttribute("aria-hidden", "true");
    pad.setAttribute("data-mando", tecla === "Q" ? "L" : "R");
    kb.replaceChildren(tx, pad);
  }

  function cantidadFija(reglas) {
    var c = reglas && reglas.cantidad;
    var modo = (reglas && reglas.modo) || "1v1";
    if (c === 3) return modo === "1v1" ? 3 : 6;
    if (c === 6) return 6;
    return 0;
  }
  // Room modes: 1v1, 2v2 with the guest as ally or as rival
  var MODOS = ["1v1", "aliado", "rival"];
  // Sides of the fight handled by each PC (the first is its P1, the second its P2 or the CPU)
  function asientos(modo) {
    if (modo === "aliado") return { host: ["local", "bot"], guest: ["aliado2", "bot2"] };
    if (modo === "rival") return { host: ["local", "aliado2"], guest: ["bot", "bot2"] };
    return { host: ["local"], guest: ["bot"] };
  }

  var TEXTOS = {
    es: {
      inicio: "INICIO",
      titulo: "COMBATE EN RED",
      subtitulo: "SIN PREMIOS · RED LOCAL O MISMA PC",
      entrenador: "TU ENTRENADOR",
      entrenadorAnterior: "Entrenador anterior",
      entrenadorSiguiente: "Entrenador siguiente",
      arena: "ARENA",
      arenaAnterior: "Arena anterior",
      arenaSiguiente: "Arena siguiente",
      hostear: "ALOJAR",
      unirse: "UNIRSE",
      hostearAccion: "ALOJAR PARTIDA",
      unirseAccion: "UNIRSE A PARTIDA",
      hostearQue: "Tu equipo abre la sala y espera a que alguien se una. Tú pones las reglas.",
      unirseQue: "Escribe la IP de quien aloja la partida y su puerto. Las reglas las pone él: las verás al conectar.",
      puerto: "PUERTO",
      ip: "IP DEL ANFITRIÓN",
      ipPista: "192.168.0.15",
      ipNota: "Al abrir la sala, el anfitrión ve su IP en pantalla: pídesela. Si juegas en esta misma PC, escribe 127.0.0.1.",
      puertoNotaInv: "El mismo que puso el anfitrión. Si no lo cambió, es 47800.",
      reglas: "REGLAS",
      mecanicas: "MECÁNICAS",
      banlist: "VETADOS",
      resumen: "RESUMEN DE LA SALA",
      velocidad: "VELOCIDAD",
      reducir: "REDUCIR DAÑO",
      nivel: "NIVEL",
      nivelQue: "Nivel forzado de todos los Pokémon, solo en este combate. ESTÁNDAR respeta el nivel de cada uno.",
      estandar: "ESTÁNDAR",
      cantidad: "POKÉMON",
      cantidadQue: "Cuántos Pokémon pelea cada uno. EQUIPO: tantos como tenga el que lleve menos. 3: tres por jugador (en 2 contra 2, 6 por PC). 6: seis obligatorios; a quien le falten no puede estar LISTO.",
      cantEquipo: "EQUIPO",
      equipoBtn: "EDITAR",
      equipoNoAbre: "No se pudo abrir el editor de equipo ahora.",
      equipoTitulo: "TU EQUIPO",
      equipoAnterior: "Equipo anterior",
      equipoSiguiente: "Equipo siguiente",
      equipoFijo: "Tu equipo está fijo hasta terminar el encuentro (gimnasio o evento en curso): no se puede editar ahora.",
      equipoEnSala: "En la sala el equipo queda fijo: sal de la sala para editarlo.",
      chat: "CHAT",
      chatPista: "Escribe un mensaje…",
      chatEnviar: "ENVIAR",
      pocosN: function (n) { return "NECESITA " + n + " POKÉMON"; },
      modo: "MODO",
      modoQue: "1 contra 1, o 2 contra 2: el invitado es tu aliado (los dos contra el P2 de cada PC) o tu rival (cada P1 con el P2 de su PC). Si un P2 no está activado en esa PC, lo juega la CPU.",
      modos: { "1v1": "1 VS 1", aliado: "2 VS 2 · ALIADOS", rival: "2 VS 2 · RIVALES" },
      entrenador2: "ENTRENADOR 2 · P2 / CPU",
      pocos: "NECESITA 2 POKÉMON O MÁS",
      baneados: function (n) { return n + (n === 1 ? " POKÉMON" : " POKÉMON"); },
      ninguno: "NINGUNO",
      si: "SÍ",
      no: "NO",
      sinMega: "SIN MEGA",
      sinDinamax: "SIN DINAMAX",
      sinTera: "SIN TERA",
      sinZ: "SIN CRISTALES Z",
      sinObjetos: "SIN OBJETOS",
      sinEv: "SIN PUNTOS DE ESFUERZO",
      todoPermitido: "TODAS LAS MECÁNICAS",
      velocidades: { rapida: "RÁPIDA", normal: "NORMAL", lenta: "LENTA" },
      velocidadQue: "Qué tan rápido corre el combate. Cambia todo por igual, también las esperas y el clima.",
      niveles: { deshabilitado: "DESHABILITADO", normal: "NORMAL", alta: "ALTA" },
      reducirQue: "Reduce el daño de cada golpe, de los dos jugadores. Los movimientos de daño fijo no se ven afectados.",
      tituloReglas: "REGLAS DE LA SALA",
      tituloMecanicas: "MECÁNICAS PERMITIDAS",
      permitida: "PERMITIDA",
      prohibida: "PROHIBIDA",
      mega: "MEGAEVOLUCIÓN",
      megaQue: "Prohíbe las megaevoluciones en esta sala.",
      dinamax: "DINAMAX",
      dinamaxQue: "Prohíbe la Banda Dinamax en esta sala.",
      tera: "TERACRISTALIZACIÓN",
      teraQue: "Prohíbe el Teralito Astral y el Orbe Terastal en esta sala.",
      z: "CRISTALES Z",
      zQue: "Prohíbe los cristales Z en esta sala.",
      objetos: "OBJETOS",
      objetosQue: "Prohíbe todos los objetos del juego en esta sala.",
      ev: "PUNTOS DE ESFUERZO",
      evQue: "Prohíbe los Puntos de Esfuerzo en esta sala.",
      tituloBanlist: "POKÉMON VETADOS",
      buscar: "BUSCAR POR NOMBRE O NÚMERO",
      baneadosTitulo: "VETADOS",
      resultados: "RESULTADOS · TOCA PARA VETAR / PERMITIR",
      sinBaneados: "Ninguno. Busca un Pokémon y tócalo para vetarlo.",
      masResultados: "Hay más: escribe para filtrar.",
      sinResultados: "Ninguno con ese nombre o número.",
      restablecer: "RESTABLECER",
      soloHost: "Solo el anfitrión elige esto.",
      errorPuerto: "El puerto va de 1024 a 65535.",
      errorIp: "Escribe una IP válida (por ejemplo 192.168.0.15) o 127.0.0.1.",
      pendiente: "La conexión todavía no está lista en esta versión. Tu configuración quedó guardada.",
      firewall: "Por este número se conectan los demás. Si no sabes cuál usar, deja 47800. La primera vez, si Windows pregunta, permite el acceso en redes privadas.",
      arenaHost: "LA ARENA LA ELIGE EL ANFITRIÓN",
      conectando: "Conectando…",
      sala: "SALA",
      tu: "TÚ",
      rival: "RIVAL",
      anfitrion: "ANFITRIÓN",
      esperandoRival: "ESPERANDO…",
      esperandoReglas: "ESPERANDO LAS REGLAS DEL ANFITRIÓN…",
      listoTxt: "LISTO",
      noListoTxt: "NO LISTO",
      salir: "SALIR",
      empezar: "EMPEZAR",
      marcarListo: "LISTO",
      quitarListo: "NO ESTOY LISTO",
      pasaleIp: "Pásale esto al otro jugador (clic para copiar): ",
      copiado: "¡COPIADO!",
      conectadoA: "Conectado a ",
      errorSinRele: "No se pudo abrir la sala. (En el navegador hace falta abrir el juego con serve.bat y que no use --no-network; en el juego de escritorio no.)",
      errorSinAnfitrion: "No se pudo conectar. Revisa la IP y el puerto, y que el anfitrión ya haya abierto la sala.",
      seCorto: "Se cortó la conexión.",
      releOcupado: "Ya hay una sala abierta en ese puerto.",
      puertoOcupado: "Ese puerto ya lo usa otro programa (¿otra sala abierta?). Prueba con otro puerto.",
      releSinAnfitrion: "Nadie tiene una sala abierta en esa IP y puerto.",
      releLlena: "La sala está llena.",
      hostCayo: "El anfitrión cerró la sala.",
      versionDistinta: function (v, yo) { return "Versiones distintas: el anfitrión tiene " + v + (yo ? " y tú " + yo : "") + ". Los dos tienen que tener exactamente el mismo juego."; },
      equipoSinNada: "No tienes un equipo para combatir.",
      prohibidoTuyo: function (l) { return "Tu equipo no cumple la sala: " + l; },
      prohibidoRival: function (l) { return "El equipo del rival no cumple la sala: " + l; },
      faltaListo: "Falta que el rival esté listo.",
      combateProximo: "Empezando el combate…",
      clave: "CLAVE",
      clavePista: "OPCIONAL",
      claveNota: "Opcional. Si pones una, solo entra quien la escriba. Vacía, entra cualquiera de tu red.",
      claveNotaInv: "Solo si el anfitrión puso una: pídesela. Si no, déjala vacía.",
      claveIncorrecta: "La clave no es correcta.",
      expulsar: "EXPULSAR",
      expulsado: "El anfitrión te expulsó de la sala.",
      expulsaste: "Expulsaste al rival de la sala.",
      espectar: "ESPECTAR",
      espectarAccion: "ESPECTAR PARTIDA",
      espectarQue: "Escribe la IP de quien aloja la partida y su puerto. Entras solo a mirar el combate, sin controlar nada, antes de que empiece.",
      espectadorTitulo: "ESPECTADOR",
      espectadorNota: "Solo miras: no ves los movimientos ni los Pokémon de reserva.",
      espectadores: "ESPECTADORES",
      expulsarEsp: "EXPULSAR",
      esperandoInicio: "Esperando a que el anfitrión empiece el combate…",
      enCurso: "El combate ya empezó: no se puede entrar.",
      salaLlenaEsp: "Ya hay demasiados espectadores.",
      ladoAliados: "RIVALES",
      repeticiones: "REPETICIONES",
      tituloRep: function (n, max) { return "REPETICIONES (" + n + "/" + max + ")"; },
      guardarRep: "GUARDAR REPETICIONES",
      repQue: "Cada combate que termina se guarda solo, juegues o mires. Guarda hasta 20: al llenarse se borra la más vieja. Se ven como espectador: solo puedes salir.",
      repOtraCorta: "OTRA VERSIÓN",
      repSi: "SÍ",
      repNo: "NO",
      reproducir: "REPRODUCIR",
      eliminar: "ELIMINAR",
      exportar: "EXPORTAR",
      sinRepeticiones: "Todavía no hay repeticiones guardadas.",
      repOtraVersion: "Es de otra versión del juego: puede fallar. Toca REPRODUCIR otra vez para verla.",
      repError: "No se pudo cargar la repetición.",
      repSinAlmacen: "Este equipo no deja guardar repeticiones.",
      repGana: function (n) { return "GANA " + n; },
      repEmpate: "EMPATE",
      sinReglas: "Sin reglas",
      objetoEn: function (n) { return "objeto en " + n; },
      equipoInvalido: function (n) { return n + " (no válido)"; },
      equipoRechazado: "El anfitrión rechazó tu equipo: tiene algo que el juego no permite.",
      partidaInvalida: "La partida que envió el anfitrión no respeta las reglas de la sala.",
    },
    en: {
      inicio: "HOME",
      titulo: "NETWORK BATTLE",
      subtitulo: "NO REWARDS · LOCAL NETWORK OR SAME PC",
      entrenador: "YOUR TRAINER",
      entrenadorAnterior: "Previous trainer",
      entrenadorSiguiente: "Next trainer",
      arena: "ARENA",
      arenaAnterior: "Previous arena",
      arenaSiguiente: "Next arena",
      hostear: "HOST",
      unirse: "JOIN",
      hostearAccion: "HOST MATCH",
      unirseAccion: "JOIN MATCH",
      hostearQue: "Your machine opens the room and waits for someone to join. You set the rules.",
      unirseQue: "Type the host's IP and port. The host sets the rules: you will see them on connecting.",
      puerto: "PORT",
      ip: "HOST IP",
      ipPista: "192.168.0.15",
      ipNota: "When hosting, the host sees their IP on screen: ask them for it. If you play on this same PC, type 127.0.0.1.",
      puertoNotaInv: "The same one the host set. If they did not change it, it is 47800.",
      reglas: "RULES",
      mecanicas: "MECHANICS",
      banlist: "BANLIST",
      resumen: "ROOM SUMMARY",
      velocidad: "SPEED",
      reducir: "REDUCE DAMAGE",
      nivel: "LEVEL",
      nivelQue: "Level every Pokémon is forced to, this battle only. STANDARD keeps each one's own level.",
      estandar: "STANDARD",
      cantidad: "POKÉMON",
      cantidadQue: "How many Pokémon each player fights with. TEAM: as many as the player with the smaller team has. 3: three per player (in 2 vs 2, 6 per PC). 6: six required; whoever is short can't be READY.",
      cantEquipo: "TEAM",
      equipoBtn: "EDIT",
      equipoNoAbre: "The team editor can't be opened right now.",
      equipoTitulo: "YOUR TEAM",
      equipoAnterior: "Previous team",
      equipoSiguiente: "Next team",
      equipoFijo: "Your team is locked until the encounter ends (gym or event in progress): it can't be edited now.",
      equipoEnSala: "The team is locked in the room: leave the room to edit it.",
      chat: "CHAT",
      chatPista: "Type a message…",
      chatEnviar: "SEND",
      pocosN: function (n) { return "NEEDS " + n + " POKÉMON"; },
      modo: "MODE",
      modoQue: "1 vs 1, or 2 vs 2: the guest is your ally (both of you against each PC's P2) or your rival (each P1 with their own PC's P2). If a P2 is not enabled on that PC, the CPU plays it.",
      modos: { "1v1": "1 VS 1", aliado: "2 VS 2 · ALLIES", rival: "2 VS 2 · RIVALS" },
      entrenador2: "TRAINER 2 · P2 / CPU",
      pocos: "NEEDS 2 POKÉMON OR MORE",
      baneados: function (n) { return n + " POKÉMON"; },
      ninguno: "NONE",
      si: "YES",
      no: "NO",
      sinMega: "NO MEGA",
      sinDinamax: "NO DYNAMAX",
      sinTera: "NO TERA",
      sinZ: "NO Z-CRYSTALS",
      sinObjetos: "NO ITEMS",
      sinEv: "NO EFFORT POINTS",
      todoPermitido: "ALL MECHANICS",
      velocidades: { rapida: "FAST", normal: "NORMAL", lenta: "SLOW" },
      velocidadQue: "How fast battles run. Everything changes evenly, including cooldowns and weather.",
      niveles: { deshabilitado: "DISABLED", normal: "NORMAL", alta: "HIGH" },
      reducirQue: "Reduces the damage of every hit, for both players. Fixed-damage moves are not affected.",
      tituloReglas: "ROOM RULES",
      tituloMecanicas: "ALLOWED MECHANICS",
      permitida: "ALLOWED",
      prohibida: "BANNED",
      mega: "MEGA EVOLUTION",
      megaQue: "Bans Mega Evolution in this room.",
      dinamax: "DYNAMAX",
      dinamaxQue: "Bans the Dynamax Band in this room.",
      tera: "TERASTALLIZING",
      teraQue: "Bans the Astral Tera Shard and the Tera Orb in this room.",
      z: "Z-CRYSTALS",
      zQue: "Bans Z-Crystals in this room.",
      objetos: "ITEMS",
      objetosQue: "Bans all items in this room.",
      ev: "EFFORT POINTS",
      evQue: "Bans Effort Points in this room.",
      tituloBanlist: "POKÉMON BANLIST",
      buscar: "SEARCH BY NAME OR NUMBER",
      baneadosTitulo: "BANNED",
      resultados: "RESULTS · TAP TO BAN / ALLOW",
      sinBaneados: "None. Tap a Pokémon in the list to ban it.",
      masResultados: "There are more: type to filter.",
      sinResultados: "None with that name or number.",
      restablecer: "RESET",
      soloHost: "Only the host chooses this.",
      errorPuerto: "The port goes from 1024 to 65535.",
      errorIp: "Type a valid IP (for example 192.168.0.15) or 127.0.0.1.",
      pendiente: "Connecting is not ready in this version yet. Your setup was saved.",
      firewall: "Others connect through this number. If unsure, leave 47800. The first time, if Windows asks, allow access on private networks.",
      arenaHost: "THE HOST CHOOSES THE ARENA",
      conectando: "Connecting…",
      sala: "ROOM",
      tu: "YOU",
      rival: "RIVAL",
      anfitrion: "HOST",
      esperandoRival: "WAITING…",
      esperandoReglas: "WAITING FOR THE HOST'S RULES…",
      listoTxt: "READY",
      noListoTxt: "NOT READY",
      salir: "LEAVE",
      empezar: "START",
      marcarListo: "READY",
      quitarListo: "NOT READY",
      pasaleIp: "Give this to the other player (click to copy): ",
      copiado: "COPIED!",
      conectadoA: "Connected to ",
      errorSinRele: "Could not open the room. (In the browser, open the game with serve.bat without --no-network; the desktop game doesn't need it.)",
      errorSinAnfitrion: "Could not connect. Check the IP and port, and that the host has already hosted.",
      seCorto: "The connection was lost.",
      releOcupado: "A room is already open on that port.",
      puertoOcupado: "That port is already used by another program (another room open?). Try a different port.",
      releSinAnfitrion: "Nobody is hosting at that IP and port.",
      releLlena: "The room is full.",
      hostCayo: "The host closed the room.",
      versionDistinta: function (v, yo) { return "Different versions: the host has " + v + (yo ? " and you have " + yo : "") + ". Both must have exactly the same game."; },
      equipoSinNada: "You have no team to fight with.",
      prohibidoTuyo: function (l) { return "Your team breaks the room rules: " + l; },
      prohibidoRival: function (l) { return "The rival's team breaks the room rules: " + l; },
      faltaListo: "The rival is not ready yet.",
      combateProximo: "Starting the battle…",
      clave: "PASSWORD",
      clavePista: "OPTIONAL",
      claveNota: "Optional. If you set one, only those who type it can join. Empty, anyone on your network can.",
      claveNotaInv: "Only if the host set one: ask them for it. If not, leave it empty.",
      claveIncorrecta: "The password is not correct.",
      expulsar: "KICK",
      expulsado: "The host kicked you out of the room.",
      expulsaste: "You kicked the rival out of the room.",
      espectar: "SPECTATE",
      espectarAccion: "SPECTATE MATCH",
      espectarQue: "Type the host's IP and port. You only watch the battle, controlling nothing, before it starts.",
      espectadorTitulo: "SPECTATOR",
      espectadorNota: "You only watch: moves and reserve Pokémon are not shown.",
      espectadores: "SPECTATORS",
      expulsarEsp: "KICK",
      esperandoInicio: "Waiting for the host to start the battle…",
      enCurso: "The battle has already started: you can't join.",
      salaLlenaEsp: "There are too many spectators already.",
      ladoAliados: "RIVALS",
      repeticiones: "REPLAYS",
      tituloRep: function (n, max) { return "REPLAYS (" + n + "/" + max + ")"; },
      guardarRep: "SAVE REPLAYS",
      repQue: "Every battle that ends is saved by itself, whether you play or watch. Keeps up to 20: when full, the oldest is deleted. They play as a spectator: all you can do is leave.",
      repOtraCorta: "OTHER VERSION",
      repSi: "YES",
      repNo: "NO",
      reproducir: "PLAY",
      eliminar: "DELETE",
      exportar: "EXPORT",
      sinRepeticiones: "No replays saved yet.",
      repOtraVersion: "From another version of the game: it may fail. Press PLAY again to watch it.",
      repError: "The replay could not be loaded.",
      repSinAlmacen: "This device can't save replays.",
      repGana: function (n) { return n + " WINS"; },
      repEmpate: "DRAW",
      sinReglas: "No rules",
      objetoEn: function (n) { return "item on " + n; },
      equipoInvalido: function (n) { return n + " (invalid)"; },
      equipoRechazado: "The host rejected your team: it has something the game does not allow.",
      partidaInvalida: "The battle the host sent does not follow the room rules.",
    },
  };

  // Trainer names by language (same ones the rest of the game uses). Anything missing falls back to the id.
  var NOMBRES_ENTRENADOR = {
    es: {
      azar: "AL AZAR",
      rojo: "ROJO", azul: "AZUL", oak: "PROF. OAK",
      camper: "CAMPISTA", hiker: "MONTAÑERO", swimmer: "NADADOR", picnicker: "DOMINGUERA", sailor: "MARINERO",
      rocker: "ROCKER", ltsurge: "TTE. SURGE", beauty: "MODELO", lass: "CHICA", juggler: "MALABARISTA",
      tamer: "DOMADOR", psychic: "MÉDIUM PSÍQUICO", channeler: "MÉDIUM", supernerd: "SUPERNERD",
      burglar: "LADRÓN", rocketgrunt: "RECLUTA ROCKET", karateka: "MAESTRO KARATE",
      bugcatcher: "CAZABICHOS", fisherman: "PESCADOR", engineer: "INGENIERO", birdkeeper: "PAJARERO",
      scientist: "CIENTÍFICO", gentleman: "CABALLERO", pokemaniac: "POKÉMANÍACO", biker: "MOTERO", youngster: "JOVEN",
    },
    en: {
      azar: "RANDOM",
      rojo: "RED", azul: "BLUE", oak: "PROF. OAK",
      camper: "CAMPER", hiker: "HIKER", swimmer: "SWIMMER", picnicker: "PICNICKER", sailor: "SAILOR",
      rocker: "ROCKER", ltsurge: "LT. SURGE", beauty: "BEAUTY", lass: "LASS", juggler: "JUGGLER",
      tamer: "TAMER", psychic: "PSYCHIC", channeler: "CHANNELER", supernerd: "SUPER NERD",
      burglar: "BURGLAR", rocketgrunt: "ROCKET GRUNT", karateka: "KARATE MASTER",
      bugcatcher: "BUG CATCHER", fisherman: "FISHERMAN", engineer: "ENGINEER", birdkeeper: "BIRD KEEPER",
      scientist: "SCIENTIST", gentleman: "GENTLEMAN", pokemaniac: "POKÉ MANIAC", biker: "BIKER", youngster: "YOUNGSTER",
    },
  };
  function nombreEntrenador(id) {
    var tabla = NOMBRES_ENTRENADOR[document.documentElement.lang === "en" ? "en" : "es"];
    return tabla[id] || String(id || "").toUpperCase();
  }
  // "azar" is a choice in the trainer selectors: it is shown with Red's picture and the real trainer is drawn
  // by the host when the battle is built (armarPartida), so both PCs see the same one.
  var AZAR = "azar";
  function figuraDe(id) { return id === AZAR ? "rojo" : id; }

  function textos() { return document.documentElement.lang === "en" ? TEXTOS.en : TEXTOS.es; }

  // GAME FINGERPRINT: the version label (V1.1.0) is changed by hand, so two different
  // copies may say the same. So that the battle does not desync, each PC computes a fingerprint
  // of the code that simulates the fight, and the host rejects whoever does not match. The \r are ignored
  // so it does not matter whether the file ended up with CRLF or LF. This screen (pantalla-online.js) is NOT
  // included: it is interface only, and if it were, any design tweak would invalidate the replays.
  var ARCHIVOS_HUELLA = [
    "server/logic/local-server.js",
    "js/game/arena.js", "js/game/local-fight.js", "js/game/tracking.js",
    "js/game/catalog.js", "js/rules/rules.js",
    // The rest of the engine and the data that decide how a fight turns out
    "js/game/battle-scene.js", "js/game/curves.js", "js/rules/regions.js",
    "js/game/ai-profile.js", "js/effects/weather.js", "js/game/new-arenas-recipes.js",
    "server/logic/battle-passives.js", "server/logic/stats-calc.js", "server/data/nature-data.js", "server/data/passive-data.js", "server/data/move-data.js",
    "server/logic/megas.js", "server/logic/dynamax.js", "server/logic/z-moves.js", "server/logic/gigamax.js", "server/data/new-arenas.js",
    "js/effects/shot-burst.js", "js/effects/spin-in-place.js",
  ];
  var huellaPromesa = null;
  function huellaJuego() {
    if (huellaPromesa) return huellaPromesa;
    huellaPromesa = Promise.all(ARCHIVOS_HUELLA.map(function (a) {
      return fetch(new URL(a, document.baseURI).href).then(function (r) { return r.ok ? r.arrayBuffer() : null; }).catch(function () { return null; });
    })).then(function (bufs) {
      var h = 2166136261;
      bufs.forEach(function (b) {
        if (!b) { h = Math.imul(h ^ 255, 16777619) >>> 0; return; }
        var u = new Uint8Array(b);
        for (var i = 0; i < u.length; i++) { if (u[i] !== 13) h = Math.imul(h ^ u[i], 16777619) >>> 0; }
        h = Math.imul(h ^ 10, 16777619) >>> 0; // separates one file from the next
      });
      return ("00000000" + h.toString(16)).slice(-8);
    });
    return huellaPromesa;
  }

  // ---- Replays --------------------------------------------------------------------------
  // A replay is what is needed to run the same fight again: the room's configuration
  // (teams, seed, rules) and what each human did on each tick (only the changes are
  // stored). It goes in IndexedDB (not in the profile): "meta" holds the list's data and "datos" the heavy part.
  // It only plays back with the same game (the fingerprint must match): otherwise the fight would not
  // turn out the same.
  var REP_MAX = 20;
  var repBase = null;
  function repAbrir() {
    if (repBase) return repBase;
    repBase = new Promise(function (ok, mal) {
      if (!window.indexedDB) { mal(new Error("sin indexedDB")); return; }
      var q = indexedDB.open("pr-repeticiones", 1);
      q.onupgradeneeded = function () {
        q.result.createObjectStore("meta", { keyPath: "id" });
        q.result.createObjectStore("datos", { keyPath: "id" });
      };
      q.onsuccess = function () { ok(q.result); };
      q.onerror = function () { mal(q.error); };
    });
    repBase.catch(function () { repBase = null; });
    return repBase;
  }
  // trabajo(meta, datos) runs inside the transaction and returns an object that is handed over when done
  function repHacer(modo, trabajo) {
    return repAbrir().then(function (db) {
      return new Promise(function (ok, mal) {
        var tx = db.transaction(["meta", "datos"], modo);
        var res = null;
        tx.oncomplete = function () { ok(res); };
        tx.onerror = tx.onabort = function () { mal(tx.error); };
        res = trabajo(tx.objectStore("meta"), tx.objectStore("datos"));
      });
    });
  }
  function repListar() {
    return repHacer("readonly", function (m) {
      var r = { v: [] };
      var q = m.getAll();
      q.onsuccess = function () { r.v = q.result; };
      return r;
    }).then(function (r) { return r.v.sort(function (a, b) { return b.fecha - a.fecha; }); });
  }
  function repGuardar(meta, datos) {
    return repHacer("readwrite", function (m, d) {
      m.put(meta);
      // archivo: the same replay as a .pkr file (replay-files.js), for EXPORT; older ones do not have it
      d.put({ id: meta.id, cfg: datos.cfg, ints: datos.ints, archivo: datos.archivo || null });
      // Past the cap, the oldest ones are deleted
      var q = m.getAll();
      q.onsuccess = function () {
        var todas = q.result.sort(function (a, b) { return a.fecha - b.fecha; });
        while (todas.length > REP_MAX) { var v = todas.shift(); m.delete(v.id); d.delete(v.id); }
      };
      return null;
    });
  }
  function repLeer(id) {
    return repHacer("readonly", function (m, d) {
      var r = { v: null };
      var q = d.get(id);
      q.onsuccess = function () { r.v = q.result || null; };
      return r;
    }).then(function (r) { return r.v; });
  }
  function repBorrar(id) {
    return repHacer("readwrite", function (m, d) { m.delete(id); d.delete(id); return null; });
  }
  // The stored intentions (only the changes) again as the network sends them: "ints" messages
  // with a span of ticks for each human
  function mensajesRepeticion(ints, ticks) {
    var PASO = 240;
    var ids = Object.keys(ints);
    var pos = {};
    var actual = {};
    ids.forEach(function (id) { pos[id] = 0; actual[id] = ints[id][0][1]; });
    var msgs = [];
    for (var d = 0; d < ticks; d += PASO) {
      var s = {};
      ids.forEach(function (id) {
        var lista = ints[id];
        var tramo = [];
        for (var k = d; k < Math.min(d + PASO, ticks); k++) {
          while (pos[id] + 1 < lista.length && lista[pos[id] + 1][0] <= k) { pos[id]++; actual[id] = lista[pos[id]][1]; }
          tramo.push(JSON.parse(JSON.stringify(actual[id]))); // one copy per tick: the simulation may modify it
        }
        s[id] = tramo;
      });
      msgs.push({ t: "ints", d: d, s: s });
    }
    return msgs;
  }

  function el(tag, clase) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    for (var i = 2; i < arguments.length; i++) {
      var h = arguments[i];
      if (h === null || h === undefined) continue;
      n.appendChild(typeof h === "string" ? document.createTextNode(h) : h);
    }
    return n;
  }

  // Copy to the clipboard (with a plan B for when the browser does not allow it)
  function copiarTexto(texto) {
    var viejo = function () {
      var a = document.createElement("textarea");
      a.value = texto;
      a.style.cssText = "position:fixed;opacity:0;pointer-events:none";
      document.body.appendChild(a);
      a.select();
      try { document.execCommand("copy"); } catch (e) { /* no clipboard */ }
      a.remove();
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(texto).catch(viejo); return; }
    } catch (e) { /* plan B */ }
    viejo();
  }

  // ---- Configuration saved on this machine -----------------------------------------------

  function porDefecto() {
    return {
      modo: "hostear",
      puerto: PUERTO_BASE,
      ip: "",
      clave: "", // the one my room asks for (host)
      claveInv: "", // the one I type to enter someone else's room (join)
      guardarRep: true, // save the replay of each battle (played or watched)
      entrenador: "rojo",
      entrenador2: "azul",
      arena: "azar",
      reglas: { velocidad: "normal", reducir: "normal", nivel: 50, cantidad: 6, modo: "1v1" },
      mecanicas: { mega: false, dinamax: false, tera: false, z: false, objetos: false, ev: false },
      baneados: [], // default banlist: empty (nobody banned)
    };
  }

  function leer() {
    var c = porDefecto();
    try {
      var g = JSON.parse(localStorage.getItem(CLAVE) || "null");
      if (g && typeof g === "object") {
        if (g.modo === "hostear" || g.modo === "unirse" || g.modo === "espectar" || g.modo === "repeticiones") c.modo = g.modo;
        if (typeof g.puerto === "number") c.puerto = g.puerto;
        if (typeof g.ip === "string") c.ip = g.ip;
        if (typeof g.clave === "string") c.clave = g.clave.slice(0, CLAVE_MAX);
        if (typeof g.claveInv === "string") c.claveInv = g.claveInv.slice(0, CLAVE_MAX);
        if (typeof g.guardarRep === "boolean") c.guardarRep = g.guardarRep;
        if (typeof g.entrenador === "string") c.entrenador = g.entrenador;
        if (typeof g.entrenador2 === "string") c.entrenador2 = g.entrenador2;
        if (typeof g.arena === "string") c.arena = g.arena;
        if (g.reglas) {
          ["velocidad", "reducir"].forEach(function (k) { if (typeof g.reglas[k] === "string") c.reglas[k] = g.reglas[k]; });
          if (NIVELES.indexOf(g.reglas.nivel) >= 0) c.reglas.nivel = g.reglas.nivel;
          if (CANTIDADES.indexOf(g.reglas.cantidad) >= 0) c.reglas.cantidad = g.reglas.cantidad;
          if (MODOS.indexOf(g.reglas.modo) >= 0) c.reglas.modo = g.reglas.modo;
        }
        if (g.mecanicas) Object.keys(c.mecanicas).forEach(function (k) { c.mecanicas[k] = g.mecanicas[k] === true; });
        if (Array.isArray(g.baneados)) c.baneados = g.baneados.filter(function (k) { return typeof k === "string"; });
      }
    } catch (e) { /* no valid saved data: default values */ }
    return c;
  }

  function guardar(c) {
    try { localStorage.setItem(CLAVE, JSON.stringify(c)); } catch (e) { /* unsaved */ }
  }

  // ---- Screen ----------------------------------------------------------------------------

  function Pantalla(api) {
    this.api = api;
    this.c = leer();
    this.raiz = null;
  }

  Pantalla.prototype.baneados = function () {
    if (!this.c.baneados) this.c.baneados = [];
    return this.c.baneados;
  };

  Pantalla.prototype.entrenadores = function () {
    // Team Rocket is Jessie and James together in a single sprite: in network play they are chosen separately
    var lista = (this.api.entrenadores ? this.api.entrenadores() : []).filter(function (id) { return id !== "teamrocket"; });
    return lista.length ? lista : ["rojo"];
  };

  // What the selectors cycle through: RANDOM first, then every trainer
  Pantalla.prototype.opcionesEntrenador = function () {
    return [AZAR].concat(this.entrenadores());
  };

  Pantalla.prototype.mapas = function () {
    var s = window.__PR_ENTRENO;
    return (s && s.mapas && s.mapas.length) ? s.mapas : ["azar"];
  };

  Pantalla.prototype.mostrar = function () {
    var self = this;
    var api = this.api;
    var t = textos();

    if (this.opcionesEntrenador().indexOf(this.c.entrenador) < 0) this.c.entrenador = this.entrenadores()[0];
    if (this.mapas().indexOf(this.c.arena) < 0) this.c.arena = this.mapas()[0];
    this.baneados();

    var cab = api.cabecera({ miga: [t.inicio, t.titulo], derecha: [api.volver(function () { api.alHub(); })] });
    var banda = el("div", "banda-online",
      el("h2", "px24 txt-duro", t.titulo),
      el("p", "sub-online", t.subtitulo));

    this.panelEntrenador = el("div", "bloque-online bloque-entrenador");
    this.panelModo = el("div", "bloque-online bloque-modo");
    this.panelModo.setAttribute("data-forma", "/24 /24");
    this.panelEntrenador.setAttribute("data-forma", "/24 /24");

    this.raiz = el("div", "escenario historia-c online-pantalla",
      api.fondo(),
      el("div", "banda-ctx", null),
      cab,
      banda,
      this.panelEntrenador,
      this.panelModo);
    this.raiz.querySelector(".banda-ctx").setAttribute("data-forma", "| /");

    api.montar(this.raiz);
    this.pintarEntrenador();
    this.pintarModo();
    this.pintarFondo();
    api.ponerPantalla({
      teclado: function (e) { self.teclado(e); },
      // On leaving the screen the connection is closed (the next one restores the background)
      soltar: function () { self.cerrarRed(); self.sala = null; },
    });
    api.formar(this.raiz);
    // Gamepad: the main button or, in tabs without one (JOIN, REPLAYS), the active tab
    var primario = this.raiz.querySelector('[data-foco="primario"]') || this.raiz.querySelector('[data-foco="modo-' + this.c.modo + '"]');
    if (primario) primario.focus({ preventScroll: true });
  };

  // arena: the host's room one (if not passed, the one I chose)
  Pantalla.prototype.pintarFondo = function (arena) {
    if (!window.__PR_FONDO) return;
    // In network play the stands have an audience (unlike TRAINING)
    window.__PR_FONDO.publico(true);
    var a = arena || (this.sala && !this.sala.host && this.sala.reglas ? this.sala.reglas.arena : this.c.arena);
    window.__PR_FONDO.poner(a);
    if (this.notaArena) this.notaArena.textContent = this.nombreArenaInvitado();
  };

  // For the one who joins: the arena is the host's (known on connecting)
  Pantalla.prototype.nombreArenaInvitado = function () {
    var t = textos();
    var s = this.sala;
    if (s && s.reglas && s.reglas.arena) return this.api.mapa(s.reglas.arena);
    return t.arenaHost;
  };

  // The trainer card's frame (cyan line and cut corners) for the dark panels: summary, chat, replays
  function marco(n) {
    n.setAttribute("data-forma", "/12 /12");
    n.classList.add("marco-online");
    return n;
  }

  // A selector with arrows: ‹ name ›
  Pantalla.prototype.selector = function (cfg) {
    var self = this;
    var api = this.api;
    var caja = el("div", "selector-online " + cfg.clase);
    var nombre = el("span", "nombre-selector-online", cfg.nombre());
    var flecha = function (texto, paso, foco, etiqueta) {
      var b = api.boton(texto, function () {
        cfg.mover(paso);
        nombre.textContent = cfg.nombre();
        // Changing the picture or the name repaints only part of the screen: with a non-whole scale (exe in
        // fullscreen) that leaves 1px semi-transparent lines, so the whole background is repainted (fondo-arena.js)
        if (window.__PR_FONDO && window.__PR_FONDO.repintar) window.__PR_FONDO.repintar();
        var nueva = caja.querySelector('[data-foco="' + foco + '"]');
        if (nueva && document.activeElement === document.body) nueva.focus({ focusVisible: true });
      }, { chico: true, clase: "flecha-online", etiqueta: etiqueta });
      b.dataset.foco = foco;
      return b;
    };
    caja.append(
      flecha("‹", -1, cfg.foco + "-antes", cfg.etiquetaAntes),
      nombre,
      flecha("›", 1, cfg.foco + "-despues", cfg.etiquetaDespues));
    return caja;
  };

  // The active team's name (the selector under the trainer); it is repainted after the editor and the room
  Pantalla.prototype.nombreEquipo = function () {
    var n = this.api.equipoActivo ? this.api.equipoActivo() : "";
    return String(n || textos().equipoTitulo).toUpperCase();
  };
  Pantalla.prototype.pintarEquipoMini = function () {
    if (!this.filaEquipo) return;
    this.miniEnSala = !!this.sala;
    var nombre = this.filaEquipo.querySelector(".nombre-selector-online");
    if (nombre) nombre.textContent = this.nombreEquipo();
    if (this.pintarFigura) this.pintarFigura(); // the card shows the team
  };

  // Left: your trainer (with arrows) and the arena
  Pantalla.prototype.pintarEntrenador = function () {
    var self = this;
    var api = this.api;
    var t = textos();
    var lista = this.opcionesEntrenador();
    var mapas = this.mapas();

    // Your card in the gym rivals' style: your trainer and your team (the loose figure if it cannot be made)
    var vitrina = el("div", "vitrina-online");
    var pintarFigura = function () {
      var ui = window.__PR_UI;
      if (ui && ui.fichaPropia && api.tipos && api.nombre) {
        var miembros = self.miMiembros().map(function (m) { return { especie: m.key, nivel: m.nivel }; });
        var nombre = (api.apodo && api.apodo()) || nombreEntrenador(self.c.entrenador);
        vitrina.classList.add("con-ficha");
        var ficha = ui.fichaPropia(figuraDe(self.c.entrenador), nombre, miembros, { tipos: api.tipos, nombre: api.nombre });
        // EDIT, on the right of the name (like the hub's team strip): opens the team editor
        var cab = ficha.querySelector(".cab-rival");
        if (cab) cab.appendChild(self.botonEquipo());
        vitrina.replaceChildren(ficha);
        return;
      }
      vitrina.replaceChildren(api.entrenador ? api.entrenador(figuraDe(self.c.entrenador), 2, false) : el("span"));
    };
    this.pintarFigura = pintarFigura;
    pintarFigura();
    var nombreDe = nombreEntrenador;

    var selEntrenador = this.selector({
      clase: "selector-entrenador",
      foco: "entrenador",
      etiquetaAntes: t.entrenadorAnterior,
      etiquetaDespues: t.entrenadorSiguiente,
      nombre: function () { return nombreDe(self.c.entrenador); },
      mover: function (paso) {
        var i = lista.indexOf(self.c.entrenador);
        self.c.entrenador = lista[(i + paso + lista.length) % lista.length];
        guardar(self.c);
        pintarFigura();
        self.enviarPerfil();
        if (self.sala && self.sala.conectado) self.pintarSala(); // the room's thumbnail follows the one I choose now
      },
    });
    var selArena = this.selector({
      clase: "selector-arena",
      foco: "arena",
      etiquetaAntes: t.arenaAnterior,
      etiquetaDespues: t.arenaSiguiente,
      nombre: function () { return api.mapa(self.c.arena); },
      mover: function (paso) {
        var i = mapas.indexOf(self.c.arena);
        self.c.arena = mapas[(i + paso + mapas.length) % mapas.length];
        guardar(self.c);
        self.pintarFondo();
        // With the room open, the one who joins sees the new arena
        if (self.sala && self.sala.host) self.enviarSala();
      },
    });

    // Trainer 2: whoever controls this PC's P2 (or the CPU in their place) in 2 vs 2 rooms
    if (lista.indexOf(this.c.entrenador2) < 0) this.c.entrenador2 = lista[2] || lista[1];
    var selEntrenador2 = this.selector({
      clase: "selector-entrenador selector-entrenador2",
      foco: "entrenador2",
      etiquetaAntes: t.entrenadorAnterior,
      etiquetaDespues: t.entrenadorSiguiente,
      nombre: function () { return nombreDe(self.c.entrenador2); },
      mover: function (paso) {
        var i = lista.indexOf(self.c.entrenador2);
        self.c.entrenador2 = lista[(i + paso + lista.length) % lista.length];
        guardar(self.c);
        self.enviarPerfil();
        if (self.sala && self.sala.conectado) self.pintarSala();
      },
    });

    // The one who joins does not choose an arena: the host sets it
    var invitado = this.c.modo !== "hostear";
    // When spectating and in REPLAYS an arena is not chosen either: the spectator help goes in its place
    var mirando = this.c.modo === "espectar" || this.c.modo === "repeticiones";
    this.notaArena = invitado && !mirando ? el("span", "nota-online nota-arena-host", this.nombreArenaInvitado()) : null;
    // The four tabs carry the same thing (your trainer and the ally); the last one, stuck to the bottom, changes
    var pie = mirando
      ? el("div", "grupo-arena", el("span", "ti ti-arena", t.espectadorTitulo), el("p", "nota-online nota-espectador", t.espectadorNota))
      : el("div", "grupo-arena", el("span", "ti ti-arena", t.arena), invitado ? this.notaArena : selArena);
    // Your team: its name with arrows, like the trainer (EDIT, on the card, edits it)
    this.filaEquipo = this.selector({
      clase: "selector-equipo",
      foco: "equipo-sel",
      etiquetaAntes: t.equipoAnterior,
      etiquetaDespues: t.equipoSiguiente,
      nombre: function () { return self.nombreEquipo(); },
      mover: function (paso) {
        var motivo = self.equipoBloqueo();
        if (motivo) { self.avisar(motivo, true); return; }
        if (api.pasarEquipo) api.pasarEquipo(paso);
        self.pintarEquipoMini();
      },
    });
    // The card on top (it takes what is left); below, each selector with its title, evenly spaced down to the arena
    var grupo = function (titulo, control) { return el("div", "grupo-sel", el("span", "ti ti-arena", titulo), control); };
    this.panelEntrenador.replaceChildren(
      vitrina,
      grupo(t.equipoTitulo, this.filaEquipo), // the team first: it matters most
      grupo(t.entrenador, selEntrenador),
      grupo(t.entrenador2, selEntrenador2),
      pie);
  };

  // Right: HOST / JOIN and what corresponds to each
  Pantalla.prototype.pintarModo = function () {
    var self = this;
    var api = this.api;
    var t = textos();

    var pestana = function (modo, texto, foco, tecla) {
      var b = api.boton(texto, function () {
        if (self.c.modo === modo) return;
        self.c.modo = modo;
        guardar(self.c);
        self.pintarModo();
        self.pintarEntrenador();
        var nueva = self.panelModo.querySelector('[data-foco="' + foco + '"]');
        if (nueva) nueva.focus({ focusVisible: true });
      }, tecla ? { chico: true, clase: "modo-online" + (self.c.modo === modo ? " activo" : ""), tecla: tecla }
        : { chico: true, clase: "modo-online" + (self.c.modo === modo ? " activo" : "") });
      b.dataset.foco = foco;
      if (tecla) pistaHombro(b, tecla);
      b.setAttribute("aria-pressed", String(self.c.modo === modo));
      return b;
    };
    var pestanas = el("div", "pestanas-online", pestana("hostear", t.hostear, "modo-hostear", "Q"), pestana("unirse", t.unirse, "modo-unirse"), pestana("espectar", t.espectar, "modo-espectar"), pestana("repeticiones", t.repeticiones, "modo-repeticiones", "E"));
    // The gamepad's L / R send Q / E here (index.js, [data-hombros])
    pestanas.setAttribute("data-hombros", "1");
    // Gamepad / arrows: down from a tab goes to the first "?" and up from there comes back to the active tab
    // (the tabs and the "?" are in different columns, so the nearest-in-line search skipped them)
    pestanas.addEventListener("keydown", function (e) {
      // Left / right: the tab beside it (they overlap a few pixels because of their slant, and the nearest-element
      // search skipped the next one); at either end focus stays
      if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && !self.sala) {
        e.preventDefault();
        var lista = [].slice.call(pestanas.querySelectorAll("[data-foco^='modo-']"));
        var junto = lista[lista.indexOf(document.activeElement) + (e.key === "ArrowRight" ? 1 : -1)];
        if (junto) junto.focus({ focusVisible: true });
        return;
      }
      if (e.key !== "ArrowDown" || self.sala) return;
      var signo = self.raiz && self.raiz.querySelector(".fila-online .signo-ayuda");
      if (signo) { e.preventDefault(); signo.focus(); }
    });

    var cuerpo = this.c.modo === "hostear" ? this.cuerpoHostear()
      : this.c.modo === "repeticiones" ? this.cuerpoRepeticiones()
      : this.cuerpoUnirse(this.c.modo === "espectar");
    this.aviso = el("p", "aviso-online", "");
    this.aviso.setAttribute("aria-live", "polite");
    this.panelModo.replaceChildren(pestanas, cuerpo, this.aviso);
    if (this.raiz && this.raiz.isConnected) api.formar(this.panelModo);
  };

  Pantalla.prototype.campo = function (valor, opciones) {
    var input = el("input");
    input.type = "text";
    input.value = valor;
    input.autocomplete = "off";
    input.spellcheck = false;
    if (opciones.maxlength) input.maxLength = opciones.maxlength;
    if (opciones.inputmode) input.setAttribute("inputmode", opciones.inputmode);
    if (opciones.placeholder) input.placeholder = opciones.placeholder;
    if (opciones.aria) input.setAttribute("aria-label", opciones.aria);
    var label = el("label", "campo campo-online " + (opciones.clase || ""), input);
    label.setAttribute("data-forma", "/ /");
    return { label: label, input: input };
  };

  Pantalla.prototype.campoPuerto = function () {
    var self = this;
    var t = textos();
    var f = this.campo(String(this.c.puerto), { maxlength: 5, inputmode: "numeric", clase: "campo-puerto", aria: t.puerto });
    f.input.addEventListener("input", function () {
      var limpio = f.input.value.replace(/\D/g, "").slice(0, 5);
      if (limpio !== f.input.value) f.input.value = limpio;
    });
    f.input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); self.confirmar(); } });
    this.inputPuerto = f.input;
    return f.label;
  };

  // Room key (c[cual]: "clave" = mine when hosting, "claveInv" = the one I type to enter).
  // It is saved as you type: the open room reads it on the spot (it applies to those who enter from then on).
  Pantalla.prototype.campoClave = function (cual, alCambiar) {
    var self = this;
    var t = textos();
    var f = this.campo(this.c[cual] || "", { maxlength: CLAVE_MAX, placeholder: t.clavePista, clase: "campo-clave", aria: t.clave });
    f.input.addEventListener("input", function () {
      var limpio = f.input.value.replace(/\s/g, "");
      if (limpio !== f.input.value) f.input.value = limpio;
      self.c[cual] = limpio;
      guardar(self.c);
      if (alCambiar) alCambiar(limpio);
    });
    f.input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !self.sala) { e.preventDefault(); self.confirmar(); } });
    return f.label;
  };

  // The explanation goes in a "?" beside the title, next to the control (it used to be a line below, which took room)
  // Beside the title and not after the control, so the gamepad reaches it going down from the tabs
  Pantalla.prototype.fila = function (titulo, control, nota) {
    var ayuda = nota && window.__PR_UI && window.__PR_UI.ayuda ? window.__PR_UI.ayuda(nota, { lado: "abajo", alinear: "izq" }) : null;
    var self = this;
    var signo = ayuda && ayuda.querySelector(".signo-ayuda");
    if (signo) signo.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowUp" || !self.raiz || self.raiz.querySelector(".fila-online .signo-ayuda") !== signo) return;
      var tab = self.raiz.querySelector('[data-foco="modo-' + self.c.modo + '"]');
      if (tab) { e.preventDefault(); tab.focus(); }
    });
    return el("div", "fila-online", el("span", "ti" + (ayuda ? " ti-ayuda" : ""), titulo, ayuda), control, !ayuda && nota ? el("span", "nota-online", nota) : null);
  };

  Pantalla.prototype.cuerpoHostear = function () {
    var self = this;
    var api = this.api;
    var t = textos();

    var botones = el("div", "botones-config-online");
    var boton = function (texto, foco, alTocar) {
      var b = api.boton(texto, alTocar, { clase: "config-online" });
      b.dataset.foco = foco;
      return b;
    };
    botones.append(
      boton(t.reglas, "reglas", function () { self.modalReglas(); }),
      boton(t.mecanicas, "mecanicas", function () { self.modalMecanicas(); }),
      boton(t.banlist, "banlist", function () { self.modalBanlist(); }));

    var accion = api.boton(t.hostearAccion, function () { self.confirmar(); }, { rol: "primario", tecla: "ENTER" });
    accion.dataset.foco = "primario";

    this.resumen = marco(el("div", "resumen-online"));
    this.pintarResumen();

    return el("div", "cuerpo-modo-online",
      el("p", "que-online", t.hostearQue),
      this.fila(t.puerto, this.campoPuerto(), t.firewall),
      this.fila(t.clave, this.campoClave("clave"), t.claveNota),
      el("span", "ti", t.resumen),
      this.resumen,
      el("div", "acciones-online", accion, botones));
  };

  // TEAM: opens the game's team editor and returns here (the screen stays as it was)
  Pantalla.prototype.botonEquipo = function () {
    var self = this;
    var b = this.api.boton(textos().equipoBtn, function () { self.editarEquipo(); }, { chico: true, clase: "editar-ficha" });
    b.dataset.foco = "equipo";
    var motivo = this.equipoBloqueo();
    if (motivo) b.setAttribute("aria-disabled", "true");
    return b;
  };

  // Text explaining why the team cannot be edited now (empty = it can). Same rules as the rest of the
  // game: in the middle of a gym or an event the team is fixed; in the room too (you already gave READY).
  Pantalla.prototype.equipoBloqueo = function () {
    var t = textos();
    if (this.sala) return t.equipoEnSala;
    if (this.api.equipoFijo && this.api.equipoFijo()) return t.equipoFijo;
    return "";
  };

  Pantalla.prototype.editarEquipo = function (marca) {
    var self = this;
    var api = this.api;
    if (!api.abrirEquipo) return;
    var motivo = this.equipoBloqueo();
    if (motivo) { this.avisar(motivo, true); return; }
    this.editando = true;
    var abrio = api.abrirEquipo({
      origen: "enRed",
      marca: marca || undefined,
      alVolver: function () {
        self.editando = false;
        self.pintarEquipoMini(); // the team may have changed in the editor
        if (self.raiz && self.raiz.isConnected) {
          api.formar(self.raiz);
          var b = (marca && self.raiz.querySelector('[data-foco="mini' + marca.hueco + '"]')) || self.raiz.querySelector('[data-foco="equipo"]');
          if (b) b.focus({ focusVisible: true });
        }
      },
    });
    if (!abrio) {
      this.editando = false;
      this.avisar(textos().equipoNoAbre, true);
    }
  };

  Pantalla.prototype.cuerpoUnirse = function (espectar) {
    var self = this;
    var api = this.api;
    var t = textos();

    var ip = this.campo(this.c.ip, { maxlength: 45, placeholder: t.ipPista, clase: "campo-ip", aria: t.ip });
    ip.input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); self.confirmar(); } });
    this.inputIp = ip.input;

    var accion = api.boton(espectar ? t.espectarAccion : t.unirseAccion, function () { self.confirmar(); }, { rol: "primario", tecla: "ENTER" });
    accion.dataset.foco = "primario";

    return el("div", "cuerpo-modo-online",
      el("p", "que-online", espectar ? t.espectarQue : t.unirseQue),
      this.fila(t.ip, ip.label, t.ipNota),
      this.fila(t.puerto, this.campoPuerto(), t.puertoNotaInv),
      this.fila(t.clave, this.campoClave("claveInv"), t.claveNotaInv),
      el("div", "acciones-online", accion));
  };

  // datos: the room's (the host's). Without data, what I have configured myself.
  Pantalla.prototype.pintarResumen = function (datos) {
    var t = textos();
    var d = datos || { reglas: this.c.reglas, mecanicas: this.c.mecanicas, baneados: this.baneados().length };
    var r = d.reglas;
    var m = d.mecanicas;
    var prohibidas = [];
    if (m.mega) prohibidas.push(t.sinMega);
    if (m.dinamax) prohibidas.push(t.sinDinamax);
    if (m.tera) prohibidas.push(t.sinTera);
    if (m.z) prohibidas.push(t.sinZ);
    if (m.objetos) prohibidas.push(t.sinObjetos);
    if (m.ev) prohibidas.push(t.sinEv);
    var par = function (a, b) {
      return el("div", "dato-resumen", el("span", "etq", a), el("b", null, b));
    };
    var n = d.baneados;
    var celdas = [
      par(t.modo, t.modos[r.modo || "1v1"] || r.modo),
      par(t.velocidad, t.velocidades[r.velocidad] || r.velocidad),
      par(t.reducir, t.niveles[r.reducir] || r.reducir),
      par(t.nivel, r.nivel === "estandar" ? t.estandar : "NV " + r.nivel),
      par(t.cantidad, cantidadFija(r) ? String(cantidadFija(r)) : t.cantEquipo),
      par(t.mecanicas, prohibidas.length ? prohibidas.join(" · ") : t.todoPermitido),
      par(t.banlist, n ? t.baneados(n) : t.ninguno)];
    // In the room (with the chat beside it) the summary is narrower: 3 columns, BANNED above MECHANICS
    if (this.resumen.classList.contains("compacto")) celdas.splice(5, 2, celdas[6], celdas[5]);
    this.resumen.replaceChildren.apply(this.resumen, celdas);
  };

  // ---- Room chat (host, guest and spectators) -----------------------------------
  // Messages: guest/spectator -> host {t:"chat", texto}; the host distributes it to everyone as
  // {t:"chat", rol, quien, texto} (rol: host / guest / esp). The box lives in the room: it is repainted without losing what was typed.
  var CHAT_MAX = 140;
  var CHAT_HISTORIA = 80;

  function limpiarTexto(x) {
    return String(x === undefined || x === null ? "" : x).replace(/\s+/g, " ").trim().slice(0, CHAT_MAX);
  }

  Pantalla.prototype.cajaChat = function () {
    var self = this;
    var s = this.sala;
    var t = textos();
    if (s.cajaChat) return s.cajaChat;
    var msgs = el("div", "chat-msgs");
    msgs.setAttribute("aria-live", "polite");
    msgs.setAttribute("role", "log");
    var campo = this.campo("", { maxlength: CHAT_MAX, placeholder: t.chatPista, aria: t.chat, clase: "campo-chat" });
    var enviar = function () {
      var texto = limpiarTexto(campo.input.value);
      if (!texto || !self.red || self.sala !== s) return;
      campo.input.value = "";
      if (s.host) self.chatDifundir("host", self.api.apodo(), texto);
      else self.red.enviar({ t: "chat", texto: texto });
      campo.input.focus({ preventScroll: true });
    };
    campo.input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); enviar(); }
    });
    var boton = this.api.boton(t.chatEnviar, enviar, { chico: true, clase: "chat-enviar" });
    boton.dataset.foco = "chat-enviar";
    var caja = marco(el("div", "chat-online", msgs, el("div", "chat-fila", campo.label, boton)));
    caja.setAttribute("role", "group");
    caja.setAttribute("aria-label", t.chat);
    s.cajaChat = { el: caja, msgs: msgs, input: campo.input };
    return s.cajaChat;
  };

  // A new line in the box (on screen only: the history is lost on leaving the room)
  Pantalla.prototype.chatAgregar = function (rol, quien, texto) {
    if (!this.sala) return;
    var c = this.cajaChat();
    var abajo = c.msgs.scrollHeight - c.msgs.scrollTop - c.msgs.clientHeight < 28;
    c.msgs.appendChild(el("div", "msg-chat", el("b", "nick-chat rol-" + rol, quien + ":"), " " + texto));
    while (c.msgs.childNodes.length > CHAT_HISTORIA) c.msgs.removeChild(c.msgs.firstChild);
    if (abajo || rol === "host") c.msgs.scrollTop = c.msgs.scrollHeight;
  };

  // Host: shows it and sends it to all the others
  Pantalla.prototype.chatDifundir = function (rol, quien, texto) {
    var s = this.sala;
    if (!s || !s.host || !this.red) return;
    this.chatAgregar(rol, quien, texto);
    this.red.enviar({ t: "chat", rol: rol, quien: quien, texto: texto });
  };

  // Host: a message arrived from a guest or a spectator
  Pantalla.prototype.chatDeOtro = function (m) {
    var s = this.sala;
    var texto = limpiarTexto(m.texto);
    if (!texto) return;
    var rol, quien;
    if (s.otro && s.otro.id === m.de) { rol = "guest"; quien = s.otro.apodo || "?"; }
    else {
      var e = s.espectadores.filter(function (x) { return x.id === m.de; })[0];
      if (!e) return;
      rol = "esp"; quien = e.apodo || "?";
    }
    this.chatDifundir(rol, quien, texto);
  };

  // Guest / spectator: what the host distributed arrived
  Pantalla.prototype.chatRecibido = function (m) {
    var texto = limpiarTexto(m.texto);
    if (!texto) return;
    var rol = m.rol === "guest" || m.rol === "esp" ? m.rol : "host";
    this.chatAgregar(rol, String(m.quien || "?").slice(0, 24), texto);
  };

  // The bottom area of the room: narrow summary + chat. When the room is repainted the chat's focus is kept.
  Pantalla.prototype.zonaSala = function () {
    this.resumen.classList.add("compacto");
    return el("div", "zona-sala", this.resumen, this.cajaChat().el);
  };

  Pantalla.prototype.enfocadoEnChat = function () {
    var c = this.sala && this.sala.cajaChat;
    return !!(c && document.activeElement === c.input);
  };

  Pantalla.prototype.devolverFocoAlChat = function () {
    var c = this.sala && this.sala.cajaChat;
    if (c && c.el.isConnected) c.input.focus({ preventScroll: true });
  };

  Pantalla.prototype.avisar = function (texto, error) {
    if (!this.aviso) return;
    this.aviso.textContent = texto || "";
    this.aviso.classList.toggle("error", !!error);
  };

  // HOST / JOIN: validates what was typed and saves it. The real connection arrives in stage 2.
  Pantalla.prototype.confirmar = function () {
    var t = textos();
    var puerto = parseInt(this.inputPuerto ? this.inputPuerto.value : "", 10);
    if (!(puerto >= 1024 && puerto <= 65535)) {
      this.avisar(t.errorPuerto, true);
      if (this.inputPuerto) this.inputPuerto.focus();
      return;
    }
    this.c.puerto = puerto;
    if (this.c.modo !== "hostear") {
      var ip = (this.inputIp ? this.inputIp.value : "").trim();
      var v4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip);
      var valida = (v4 && v4.slice(1).every(function (x) { return +x <= 255; })) || ip === "localhost";
      if (!valida) {
        this.avisar(t.errorIp, true);
        if (this.inputIp) this.inputIp.focus();
        return;
      }
      this.c.ip = ip;
    }
    guardar(this.c);
    this.conectar();
  };

  // ---- Modals (same rows as SETTINGS) --------------------------------------------------

  Pantalla.prototype.filaAjuste = function (nombre, que, control) {
    return el("div", "fila-ajuste", el("div", "texto-ajuste", el("b", null, nombre), el("span", null, que)), control);
  };

  // Several options and only one chosen
  Pantalla.prototype.opciones = function (ids, nombres, actual, elegir) {
    var api = this.api;
    var caja = el("div", "opciones-ia");
    var pintar = function () {
      var antes = posFoco(caja);
      caja.replaceChildren.apply(caja, ids.map(function (id) {
        var esta = actual() === id;
        var b = api.boton(nombres[id], function () { elegir(id); pintar(); }, { chico: true, clase: "interruptor" + (esta ? " prendido" : "") });
        b.setAttribute("aria-pressed", String(esta));
        return b;
      }));
      if (caja.isConnected) api.formar(caja);
      volverFoco(caja, antes);
    };
    pintar();
    return caja;
  };

  Pantalla.prototype.interruptor = function (actual, elegir, si, no) {
    var api = this.api;
    var b = api.boton(actual() ? si : no, function () {
      var nuevo = !actual();
      elegir(nuevo);
      b.textContent = nuevo ? si : no;
      b.classList.toggle("prendido", nuevo);
      b.setAttribute("aria-pressed", String(nuevo));
      if (b.parentElement) api.formar(b.parentElement);
    }, { chico: true, clase: "interruptor" + (actual() ? " prendido" : "") });
    b.setAttribute("aria-pressed", String(actual()));
    return b;
  };

  Pantalla.prototype.cambio = function () {
    guardar(this.c);
    if (this.resumen && this.resumen.isConnected) this.pintarResumen();
    // With the room open, the one who joins receives the new rules
    if (this.sala && this.sala.host) this.enviarSala();
  };

  Pantalla.prototype.modalReglas = function () {
    var self = this;
    var t = textos();
    var r = this.c.reglas;
    var R = window.__PR_REGLAS_JUEGO || {};
    var velocidades = R.velocidades || ["rapida", "normal", "lenta"];
    var niveles = R.niveles || ["deshabilitado", "normal", "alta"];
    this.api.modal(this.raiz, {
      titulo: t.tituloReglas,
      clase: "cuadro-ajustes cuadro-online",
      cuerpo: [
        this.filaAjuste(t.modo, t.modoQue, this.opciones(MODOS, t.modos,
          function () { return r.modo; }, function (id) { r.modo = id; self.cambio(); })),
        this.filaAjuste(t.velocidad, t.velocidadQue, this.opciones(velocidades, t.velocidades,
          function () { return r.velocidad; }, function (id) { r.velocidad = id; self.cambio(); })),
        this.filaAjuste(t.reducir, t.reducirQue, this.opciones(niveles, t.niveles,
          function () { return r.reducir; }, function (id) { r.reducir = id; self.cambio(); })),
        this.filaAjuste(t.nivel, t.nivelQue, this.opciones(NIVELES, { estandar: t.estandar, 50: "50", 100: "100" },
          function () { return r.nivel; }, function (id) { r.nivel = id; self.cambio(); })),
        this.filaAjuste(t.cantidad, t.cantidadQue, this.opciones(CANTIDADES, { equipo: t.cantEquipo, 3: "3", 6: "6" },
          function () { return r.cantidad; }, function (id) { r.cantidad = id; self.cambio(); })),
      ],
    });
  };

  Pantalla.prototype.modalMecanicas = function () {
    var self = this;
    var t = textos();
    var m = this.c.mecanicas;
    // true = banned: the switch says BANNED / ALLOWED
    var fila = function (clave, nombre, que) {
      return self.filaAjuste(nombre, que, self.interruptor(
        function () { return m[clave]; }, function (v) { m[clave] = v; self.cambio(); }, t.prohibida, t.permitida));
    };
    this.api.modal(this.raiz, {
      titulo: t.tituloMecanicas,
      clase: "cuadro-ajustes cuadro-online",
      cuerpo: [
        fila("mega", t.mega, t.megaQue),
        fila("dinamax", t.dinamax, t.dinamaxQue),
        fila("tera", t.tera, t.teraQue),
        fila("z", t.z, t.zQue),
        fila("objetos", t.objetos, t.objetosQue),
        fila("ev", t.ev, t.evQue),
      ],
    });
  };

  Pantalla.prototype.modalBanlist = function () {
    var self = this;
    var api = this.api;
    var t = textos();
    var manifest = (api.manifest && api.manifest.pokemon) || {};
    var todas = Object.keys(manifest).sort(function (a, b) {
      return (manifest[a].dex || 9999) - (manifest[b].dex || 9999);
    });
    var baneados = this.baneados();
    var MAX = 36;

    var buscador = this.campo("", { maxlength: 20, placeholder: t.buscar, clase: "campo-busqueda", aria: t.buscar });
    var lista = el("div", "lista-banlist");
    var nota = el("p", "nota-online");
    var titulo = el("span", "ti", t.baneadosTitulo);

    var etiqueta = function (k) {
      var dex = manifest[k] && manifest[k].dex;
      return (dex && dex < 1100 ? "#" + String(dex).padStart(3, "0") + " " : "") + String(api.nombre(k)).toUpperCase();
    };
    var pintar = function () {
      var q = buscador.input.value.trim().toLowerCase().replace(/^#/, "");
      var visibles = todas.filter(function (k) {
        if (!q) return baneados.indexOf(k) >= 0;
        var dex = manifest[k] && manifest[k].dex;
        return String(api.nombre(k)).toLowerCase().indexOf(q) >= 0 || (dex && String(dex).indexOf(q) === 0);
      });
      // The cap is only for search results: without a search all the banned ones are shown (it used to hide those past 36)
      var cortado = !!q && visibles.length > MAX;
      if (q) visibles = visibles.slice(0, MAX);
      titulo.textContent = q ? t.resultados : t.baneadosTitulo + (baneados.length ? " (" + baneados.length + ")" : "");
      nota.textContent = !q ? (baneados.length ? "" : t.sinBaneados) : (visibles.length ? (cortado ? t.masResultados : "") : t.sinResultados);
      var antes = posFoco(lista);
      lista.replaceChildren.apply(lista, visibles.map(function (k) {
        var on = baneados.indexOf(k) >= 0;
        var b = api.boton(etiqueta(k), function () {
          var i = baneados.indexOf(k);
          if (i >= 0) baneados.splice(i, 1); else baneados.push(k);
          self.cambio();
          pintar();
        }, { chico: true, clase: "interruptor ficha-ban" + (on ? " prendido" : "") });
        b.setAttribute("aria-pressed", String(on));
        return b;
      }));
      if (lista.isConnected) api.formar(lista);
      volverFoco(lista, antes);
    };
    buscador.input.addEventListener("input", pintar);
    pintar();

    var restablecer = api.boton(t.restablecer, function () {
      self.c.baneados = null;
      baneados = self.baneados();
      self.cambio();
      pintar();
    }, { chico: true, clase: "restablecer-online" });

    api.modal(this.raiz, {
      titulo: t.tituloBanlist,
      clase: "cuadro-ajustes cuadro-online cuadro-banlist",
      cuerpo: [
        el("div", "barra-banlist", buscador.label, restablecer),
        titulo,
        lista,
        nota,
      ],
    });
  };

  // ---- Room: the connection with the other player ----------------------------------------------
  // Messages (JSON, the relay passes them along as they are):
  //   guest -> host: hola {version, apodo, entrenador, equipo}, listo {si}, perfil {...}
  //   host -> guest: sala {perfil, reglas, mecanicas, baneados, arena}, empezar, rechazo
  //   the relay announces: rele {rol, id, ips}, entro / salio {id}, hostCayo

  // My full team exactly as the fight receives it (attacks, items, shine...). It is what travels:
  // the host builds both teams and both clients simulate the same thing.
  Pantalla.prototype.miMiembros = function () {
    try {
      var srv = window.__PR_RED_SERVIDOR;
      var slots = (this.api.titulares() || []).filter(function (x) { return x != null; });
      return srv ? srv.miembros(slots) : [];
    } catch (e) { return []; }
  };

  Pantalla.prototype.miEquipo = function () {
    return this.miMiembros().map(function (m) {
      return { key: m.key, nivel: m.nivel, objeto: !!(m.equipable || m.baya) };
    });
  };

  Pantalla.prototype.perfil = function () {
    return { apodo: this.api.apodo(), entrenador: this.c.entrenador, entrenador2: this.c.entrenador2, p2: this.p2Local() };
  };

  // Do I have local P2 enabled on this PC? (local VS setting). If not, P2 is played by the CPU.
  Pantalla.prototype.p2Local = function () {
    var m = window.__PR_MULTIJUGADOR;
    return !!(m && m.activo && m.activo());
  };

  Pantalla.prototype.reglasSala = function () {
    return { reglas: this.c.reglas, mecanicas: this.c.mecanicas, baneados: this.baneados().slice(), arena: this.c.arena };
  };

  // My own team against the room rules and against what the game allows (the other PC checks it too)
  Pantalla.prototype.misProblemas = function (sala) {
    return this.sobrantes(this.miEquipo(), sala).concat(this.invalidos(this.miMiembros()));
  };

  // What a team has in excess according to the room rules
  Pantalla.prototype.sobrantes = function (equipo, sala) {
    var t = textos();
    var api = this.api;
    var malos = [];
    var ban = (sala && sala.baneados) || [];
    // 2 vs 2: each PC splits its team between its P1 and its P2 (or the CPU)
    var fija = cantidadFija(sala && sala.reglas);
    if (fija) { if ((equipo || []).length < fija) malos.push(t.pocosN(fija)); }
    else if (sala && sala.reglas && sala.reglas.modo && sala.reglas.modo !== "1v1" && (equipo || []).length < 2) malos.push(t.pocos);
    (equipo || []).forEach(function (m) {
      var nombre = String(api.nombre(m.key)).toUpperCase();
      if (ban.indexOf(m.key) >= 0) malos.push(nombre);
      else if (sala && sala.mecanicas && sala.mecanicas.objetos && (m.objeto || m.equipable || m.baya)) malos.push(t.objetoEn(nombre));
    });
    return malos;
  };

  // Fields a team member may carry over the network (anything else is dropped: it could be an edited copy of the game)
  var CAMPOS_MIEMBRO = ["key", "nivel", "movimientos", "shiny", "equipable", "baya", "pasiva", "unown", "slot", "ev", "naturaleza"];
  function soloCamposValidos(m) {
    var out = {};
    if (!m || typeof m !== "object") return out;
    CAMPOS_MIEMBRO.forEach(function (k) { if (m[k] !== undefined) out[k] = m[k]; });
    return out;
  }

  // What is wrong with each Pokémon of a team that comes from the other PC: species, level, attacks (it must
  // be able to learn them; the ones nobody learns are out), passive and items. Returns the names of the bad ones.
  Pantalla.prototype.invalidos = function (equipo) {
    var t = textos();
    var api = this.api;
    var man = (api.manifest && api.manifest.pokemon) || {};
    var movs = window.__PR_MOVIMIENTOS || {};
    var nivelmin = window.__PR_NIVELMIN || {};
    var pas = window.__PR_PASIVAS_DATOS || {};
    var malos = [];
    (equipo || []).forEach(function (m) {
      var p = m && typeof m.key === "string" ? man[m.key] : null;
      var mal = false;
      if (!p) mal = true;
      else if (!(Number.isInteger(m.nivel) && m.nivel >= 1 && m.nivel <= 100)) mal = true;
      else if (!Array.isArray(m.movimientos) || m.movimientos.length > 4 || new Set(m.movimientos).size !== m.movimientos.length) mal = true;
      // EV (0–63 per stat, 127 in total) and nature: every Pokémon must bring both (nature-data.js)
      else if (!window.__PR_NATURALEZAS || !window.__PR_NATURALEZAS.evValido(m.ev) || !window.__PR_NATURALEZAS.valida(m.naturaleza)) mal = true;
      else {
        var aprende = {};
        Object.keys(nivelmin[String(p.dex)] || {}).forEach(function (k) { aprende[k] = 1; });
        (p.movimientosArena || []).forEach(function (k) { aprende[k] = 1; });
        (p.movimientosBasicos || []).forEach(function (k) { aprende[k] = 1; });
        var hayLista = Object.keys(aprende).length > 0;
        m.movimientos.forEach(function (id) {
          if (typeof id !== "string" || !(id in movs) || (hayLista && !aprende[id])) mal = true;
        });
        if (m.pasiva != null) {
          var permitidas = pas.especies && pas.especies[String(p.dex)];
          if (typeof m.pasiva !== "string" || !pas.pasivas || !(m.pasiva in pas.pasivas)) mal = true;
          else if (permitidas && p.dex !== 1000 && Object.keys(permitidas).every(function (s) { return permitidas[s] !== m.pasiva; })) mal = true;
        }
        if (m.equipable != null && !(Number.isInteger(m.equipable) && m.equipable >= 1 && m.equipable <= 200)) mal = true;
        if (m.baya != null && !(Number.isInteger(m.baya) && m.baya >= 1 && m.baya <= 30)) mal = true;
      }
      if (mal) malos.push(t.equipoInvalido(p ? String(api.nombre(m.key)).toUpperCase() : "?"));
    });
    return malos;
  };

  // Guest: before playing, checks that the battle the host built follows the room's rules (the ones the host
  // announced), that the host's team is legal, and that my own team is the one I sent. Returns the reason or null.
  Pantalla.prototype.problemasDePartida = function (cfg) {
    var t = textos();
    var s = this.sala;
    try {
      var sala = s && s.reglas;
      if (!sala || !sala.reglas || !cfg) return null;
      var modo = cfg.modo || "1v1";
      var as = asientos(modo);
      var lista = function (id) { var x = cfg[id]; return Array.isArray(x) ? x : (x && x.equipo) || []; };
      var host = [], guest = [];
      as.host.forEach(function (id) { host = host.concat(lista(id)); });
      as.guest.forEach(function (id) { guest = guest.concat(lista(id)); });
      if ((sala.reglas.modo || "1v1") !== modo) return t.partidaInvalida;
      if (JSON.stringify(cfg.mecanicas || {}) !== JSON.stringify(sala.mecanicas || {})) return t.partidaInvalida;
      if (cfg.reglas && (cfg.reglas.velocidad !== sala.reglas.velocidad || cfg.reglas.reducir !== sala.reglas.reducir)) return t.partidaInvalida;
      if (sala.arena && sala.arena !== "azar" && cfg.mapa !== sala.arena) return t.partidaInvalida;
      if (this.invalidos(host).length || this.sobrantes(host, sala).length) return t.partidaInvalida;
      var nivel = Number(sala.reglas.nivel);
      if (nivel > 0 && host.concat(guest).some(function (m) { return m.nivel !== nivel; })) return t.partidaInvalida;
      var mios = this.miMiembros();
      if (guest.length > mios.length) return t.partidaInvalida;
      // EV and nature: mine as I sent them (0 EV if the room bans them), and nobody with EV in a room without them
      var N = window.__PR_NATURALEZAS;
      var sinEv = !!(sala.mecanicas && sala.mecanicas.ev);
      if (sinEv && host.concat(guest).some(function (m) { return N.total(m.ev) > 0; })) return t.partidaInvalida;
      for (var i = 0; i < guest.length; i++) {
        if (guest[i].key !== mios[i].key || JSON.stringify(guest[i].movimientos) !== JSON.stringify(mios[i].movimientos)) return t.partidaInvalida;
        if (guest[i].naturaleza !== mios[i].naturaleza || JSON.stringify(N.copiaEv(guest[i].ev)) !== JSON.stringify(sinEv ? N.vacio() : N.copiaEv(mios[i].ev))) return t.partidaInvalida;
      }
    } catch (e) { console.warn("[EN RED] no se pudo comprobar la partida", e); }
    return null;
  };

  Pantalla.prototype.cerrarRed = function () {
    var r = this.red;
    this.red = null;
    if (r) r.cerrar();
  };

  Pantalla.prototype.conectar = function () {
    var self = this;
    var t = textos();
    var host = this.c.modo === "hostear";
    if (!window.__PR_RED) { this.avisar(t.errorSinRele, true); return; }
    this.cerrarRed();
    var sala = { host: host, espectador: this.c.modo === "espectar", espectadores: [], ips: [], otro: null, yoListo: false, reglas: null, conectado: false,
      ip: host ? "127.0.0.1" : this.c.ip, puerto: this.c.puerto, empezando: false };
    this.sala = sala;
    this.avisar(t.conectando, false);
    this.red = window.__PR_RED.conectar({
      rol: host ? "host" : "guest",
      ip: sala.ip,
      puerto: sala.puerto,
      alMensaje: function (m) { if (self.sala === sala) self.alMensaje(m); },
      alCerrar: function (motivo) { if (self.sala === sala) self.alCortar(motivo); },
    });
  };

  Pantalla.prototype.alCortar = function (motivo) {
    var t = textos();
    var s = this.sala;
    var texto = !s.conectado ? (s.host ? (motivo === "puertoOcupado" ? t.puertoOcupado : t.errorSinRele) : t.errorSinAnfitrion) : t.seCorto;
    this.red = null;
    this.salirDeSala(texto, true);
  };

  // Back to the HOST / JOIN form (with a notice, if any)
  Pantalla.prototype.salirDeSala = function (texto, error) {
    this.cerrarRed();
    this.sala = null;
    this.pintarModo();
    this.pintarEntrenador();
    this.pintarFondo();
    if (texto) this.avisar(texto, error);
    // The repaint takes away the focused button: the main one gets it (gamepad)
    var foco = this.raiz.querySelector('[data-foco="primario"]:not(:disabled)') || this.raiz.querySelector('[data-foco="modo-' + this.c.modo + '"]');
    if (foco && (document.activeElement === document.body || !document.activeElement.isConnected)) foco.focus({ preventScroll: true });
  };

  Pantalla.prototype.alMensaje = function (m) {
    var t = textos();
    var api = this.api;
    var s = this.sala;
    if (m.t === "rele") {
      if (m.error) {
        this.salirDeSala(m.error === "ocupado" ? t.releOcupado : m.error === "llena" ? t.releLlena : t.releSinAnfitrion, true);
        return;
      }
      s.conectado = true;
      var self = this;
      if (s.host) s.ips = m.ips || [];
      else huellaJuego().then(function (h) {
        if (self.sala !== s || !self.red) return;
        s.huella = h;
        if (s.espectador) self.red.enviar({ t: "hola", rol: "espectador", version: api.version, huella: h, apodo: api.apodo(), clave: self.c.claveInv || "" });
        else self.red.enviar({ t: "hola", version: api.version, huella: h, apodo: api.apodo(), entrenador: self.c.entrenador, entrenador2: self.c.entrenador2, p2: self.p2Local(), clave: self.c.claveInv || "", equipo: self.miMiembros() });
      });
      this.pintarSala();
      return;
    }
    if (s.host) this.mensajeAnfitrion(m); else this.mensajeInvitado(m);
  };

  Pantalla.prototype.mensajeAnfitrion = function (m) {
    var api = this.api;
    var s = this.sala;
    if (m.t === "salio") {
      var estabaEsp = s.espectadores.some(function (x) { return x.id === m.id; });
      if (estabaEsp) s.espectadores = s.espectadores.filter(function (x) { return x.id !== m.id; });
      if (estabaEsp || (s.otro && s.otro.id === m.id)) { if (!estabaEsp) s.otro = null; this.pintarSala(); }
    } else if (m.t === "hola") {
      // The game's fingerprint must match (computed once; afterwards it keeps the same logic)
      if (!m.huellaVista) {
        var yo = this;
        huellaJuego().then(function (h) {
          if (yo.sala !== s || !yo.red) return;
          s.huella = h;
          m.huellaVista = true;
          if (m.version !== api.version || String(m.huella || "") !== h) { yo.red.enviar({ t: "rechazo", motivo: "version", version: api.version + " (" + h + ")", para: m.de }); yo.red.enviar({ t: "echar", id: m.de }); return; }
          yo.mensajeAnfitrion(m);
        });
        return;
      }
      // Room key (if I set one): the one sent by whoever enters must match
      if ((this.c.clave || "") && String(m.clave || "") !== this.c.clave) { this.red.enviar({ t: "rechazo", motivo: "clave", para: m.de }); this.red.enviar({ t: "echar", id: m.de }); return; }
      // Whoever joins to watch: does not take the rival's place (up to 2 spectators, and only before starting)
      if (m.rol === "espectador") {
        if (s.empezando) { this.red.enviar({ t: "rechazo", motivo: "enCurso", para: m.de }); this.red.enviar({ t: "echar", id: m.de }); return; }
        if (s.espectadores.length >= 2) { this.red.enviar({ t: "rechazo", motivo: "llenaEsp", para: m.de }); this.red.enviar({ t: "echar", id: m.de }); return; }
        s.espectadores.push({ id: m.de, apodo: String(m.apodo || "").slice(0, 24) });
        this.pintarSala();
        return;
      }
      if (s.empezando) { this.red.enviar({ t: "rechazo", motivo: "enCurso", para: m.de }); return; }
      if (s.otro) { this.red.enviar({ t: "rechazo", motivo: "llena", para: m.de }); return; }
      var equipoRecibido = Array.isArray(m.equipo) ? m.equipo.slice(0, 6).map(soloCamposValidos) : [];
      // The host checks what the guest sends (species, level, attacks, passive, items) before letting them in
      if (this.invalidos(equipoRecibido).length) { this.red.enviar({ t: "rechazo", motivo: "equipo", para: m.de }); this.red.enviar({ t: "echar", id: m.de }); return; }
      s.otro = { id: m.de, apodo: String(m.apodo || "").slice(0, 24), entrenador: String(m.entrenador || ""), entrenador2: String(m.entrenador2 || m.entrenador || ""), p2: m.p2 === true, equipo: equipoRecibido, listo: false };
      this.enviarSala();
    } else if (m.t === "listo") {
      if (!s.otro || s.otro.id !== m.de) return;
      s.otro.listo = m.si === true && this.sobrantes(s.otro.equipo, this.reglasSala()).length === 0 && s.otro.equipo.length > 0;
      this.pintarSala();
    } else if (m.t === "chat") {
      this.chatDeOtro(m);
    } else if (m.t === "perfil") {
      if (!s.otro || s.otro.id !== m.de) return;
      s.otro.apodo = String(m.apodo || s.otro.apodo).slice(0, 24);
      s.otro.entrenador = String(m.entrenador || s.otro.entrenador);
      s.otro.entrenador2 = String(m.entrenador2 || s.otro.entrenador2 || s.otro.entrenador);
      s.otro.p2 = m.p2 === true;
      this.pintarSala();
    }
  };

  Pantalla.prototype.mensajeInvitado = function (m) {
    var t = textos();
    var s = this.sala;
    if (s.espectador) { this.mensajeEspectador(m); return; }
    if (m.t === "sala") {
      s.reglas = { reglas: m.reglas, mecanicas: m.mecanicas, baneados: m.baneados || [], arena: m.arena };
      s.otro = { apodo: (m.perfil && m.perfil.apodo) || "", entrenador: (m.perfil && m.perfil.entrenador) || "", entrenador2: (m.perfil && m.perfil.entrenador2) || "", p2: !!(m.perfil && m.perfil.p2), listo: true };
      if (this.misProblemas(s.reglas).length) s.yoListo = false;
      this.pintarFondo(m.arena);
      this.pintarSala();
    } else if (m.t === "perfil") {
      if (!s.otro) return;
      s.otro.apodo = String(m.apodo || s.otro.apodo);
      s.otro.entrenador = String(m.entrenador || s.otro.entrenador);
      s.otro.entrenador2 = String(m.entrenador2 || s.otro.entrenador2 || s.otro.entrenador);
      s.otro.p2 = m.p2 === true;
      this.pintarSala();
    } else if (m.t === "chat") {
      this.chatRecibido(m);
    } else if (m.t === "rechazo") {
      this.salirDeSala(m.motivo === "version" ? t.versionDistinta(m.version, this.api.version + " (" + (s.huella || "?") + ")") : m.motivo === "clave" ? t.claveIncorrecta : m.motivo === "enCurso" ? t.enCurso : m.motivo === "equipo" ? t.equipoRechazado : m.motivo === "llenaEsp" ? t.salaLlenaEsp : t.releLlena, true);
    } else if (m.t === "patear") {
      this.salirDeSala(t.expulsado, true);
    } else if (m.t === "hostCayo") {
      this.salirDeSala(t.hostCayo, true);
    } else if (m.t === "empezar") {
      // Second check, on the guest's side: the battle must follow the rules the host announced
      var problema = this.problemasDePartida(m.cfg);
      if (problema) { this.salirDeSala(problema, true); return; }
      s.empezando = true;
      this.pintarSala();
      if (m.cfg) this.lanzar(m.cfg, "guest");
    }
  };

  // Host: sends the rules (and checks the other's team again)
  Pantalla.prototype.enviarSala = function () {
    var s = this.sala;
    if (!s || !s.host || !this.red) return;
    if (s.otro) {
      if (this.sobrantes(s.otro.equipo, this.reglasSala()).length) s.otro.listo = false;
      var r = this.reglasSala();
      this.red.enviar({ t: "sala", para: s.otro.id, perfil: this.perfil(), reglas: r.reglas, mecanicas: r.mecanicas, baneados: r.baneados, arena: r.arena });
    }
    this.pintarSala();
  };

  Pantalla.prototype.enviarPerfil = function () {
    var s = this.sala;
    if (!s || !this.red) return;
    var p = this.perfil();
    this.red.enviar({ t: "perfil", apodo: p.apodo, entrenador: p.entrenador, entrenador2: p.entrenador2, p2: p.p2 });
  };

  Pantalla.prototype.alternarListo = function () {
    var s = this.sala;
    if (!s || s.host || !s.reglas) return;
    var ok = this.miEquipo().length > 0 && this.misProblemas(s.reglas).length === 0;
    s.yoListo = ok ? !s.yoListo : false;
    this.red.enviar({ t: "listo", si: s.yoListo });
    this.pintarSala();
  };

  Pantalla.prototype.empezarPartida = function () {
    var s = this.sala;
    if (!s || !s.host || !s.otro || !s.otro.listo || !this.red) return;
    var mio = this.miEquipo();
    if (!mio.length || this.misProblemas(this.reglasSala()).length) return;
    // Second check, right before starting: the guest's team against the room rules as they are now
    if (this.invalidos(s.otro.equipo).length || this.sobrantes(s.otro.equipo, this.reglasSala()).length) { s.otro.listo = false; this.pintarSala(); return; }
    var cfg = this.armarPartida();
    if (!cfg) return;
    this.red.enviar({ t: "empezar", para: s.otro.id, cfg: cfg });
    // Those watching receive the same (without counting for anything: they only simulate what the host passes them)
    var red = this.red;
    (s.espectadores || []).forEach(function (x) { red.enviar({ t: "empezar", para: x.id, cfg: cfg }); });
    s.empezando = true;
    this.pintarSala();
    this.lanzar(cfg, "host");
  };

  // Team as it fights: the room's forced level and without the items of the banned mechanics
  // cuantos: cap of Pokémon that fight (the first ones of the team)
  Pantalla.prototype.limpiarEquipo = function (miembros, sala, cuantos) {
    var M = sala.mecanicas || {};
    var nivel = Number(sala.reglas && sala.reglas.nivel);
    var mega = window.__PR_MEGA_COMBATE;
    return (miembros || []).slice(0, Math.min(6, cuantos > 0 ? cuantos : 6)).map(function (m) {
      var c = JSON.parse(JSON.stringify(m));
      var id = c.equipable;
      if (id != null && ((M.mega && mega && mega.piedra(id)) || (M.dinamax && id === 134) || (M.tera && (id === 135 || id === 136)))) delete c.equipable;
      // Z-Crystals (items 137–160, z-moves.js) go in the berry slot
      if (M.z && c.baya >= 137 && c.baya <= 160) delete c.baya;
      if (nivel > 0) c.nivel = nivel;
      // EV banned in the room: everyone fights with 0 (saved EV are not touched; the nature still counts)
      if (M.ev && window.__PR_NATURALEZAS) c.ev = window.__PR_NATURALEZAS.vacio();
      return c;
    });
  };

  // Host: everything the two PCs need to build the same fight.
  // Sides: local (host's P1) and aliado2 against bot and bot2. Depending on the mode:
  //   1v1:    host = local, guest = bot
  //   aliado: host = local + bot (their P2), guest = aliado2 + bot2 (their P2)
  //   rival:  host = local + aliado2 (their P2), guest = bot + bot2 (their P2)
  // Each PC's P2 is played by a person if they have it enabled; otherwise by the CPU.
  Pantalla.prototype.armarPartida = function () {
    var s = this.sala;
    var sala = this.reglasSala();
    var modo = sala.reglas.modo || "1v1";
    var as = asientos(modo);
    var mapa = sala.arena;
    if (mapa === "azar") {
      var otros = this.mapas().filter(function (x) { return x !== "azar"; });
      if (otros.length) mapa = otros[Math.floor(Math.random() * otros.length)];
    }
    // Number of Pokémon per PC: the one the room sets or, in TEAM, that of whoever has the fewest
    var misMiembros = this.miMiembros();
    var cuantos = cantidadFija(sala.reglas) || Math.min(misMiembros.length, (s.otro.equipo || []).length, 6);
    var mio = this.limpiarEquipo(misMiembros, sala, cuantos);
    var suyo = this.limpiarEquipo(s.otro.equipo, sala, cuantos);
    if (!mio.length || !suyo.length) return null;
    // 2 vs 2: the first half of the team is P1's and the rest P2's (or the CPU's)
    var partir = function (lista) {
      if (modo === "1v1") return [lista, []];
      var corte = Math.ceil(lista.length / 2);
      return [lista.slice(0, corte), lista.slice(corte)];
    };
    var h = partir(mio), g = partir(suyo);
    var equipos = {}, skins = {};
    // RANDOM trainers are drawn here, once, and travel inside the battle: both PCs get the same ones
    var reales = this.entrenadores();
    var sorteo = function (id) { return id === AZAR ? reales[Math.floor(Math.random() * reales.length)] : id; };
    equipos[as.host[0]] = h[0]; skins[as.host[0]] = sorteo(this.c.entrenador);
    equipos[as.guest[0]] = g[0]; skins[as.guest[0]] = sorteo(s.otro.entrenador);
    var p2 = { host: this.p2Local(), guest: !!s.otro.p2 };
    var humanos = [as.host[0], as.guest[0]];
    if (modo !== "1v1") {
      if (!h[1].length || !g[1].length) return null;
      equipos[as.host[1]] = h[1]; skins[as.host[1]] = sorteo(this.c.entrenador2);
      equipos[as.guest[1]] = g[1]; skins[as.guest[1]] = sorteo(s.otro.entrenador2 || s.otro.entrenador);
      if (p2.host) humanos.push(as.host[1]);
      if (p2.guest) humanos.push(as.guest[1]);
    }
    var lado = function (id) { return equipos[id] ? { entrenador: skins[id], equipo: equipos[id] } : null; };
    return {
      modo: modo,
      semilla: Math.floor(Math.random() * 2147483646) + 1,
      mapa: mapa,
      asientos: as,
      p2: p2,
      humanos: humanos,
      skinLocal: skins.local,
      skinBot: skins.bot,
      local: equipos.local,
      bot: equipos.bot,
      aliado2: lado("aliado2"),
      bot2: lado("bot2"),
      nombres: { host: this.api.apodo(), guest: s.otro.apodo },
      espectadores: (s.espectadores || []).map(function (x) { return x.id; }),
      reglas: { velocidad: sala.reglas.velocidad, reducir: sala.reglas.reducir },
      mecanicas: sala.mecanicas,
    };
  };

  // Passes the room's connection to the battle and starts it (quien: "host" or "guest")
  // repro (replay): { red: fake connection, ints, ticks }. There is no network: the battle reads what
  // was recorded as if the host were sending it, and it is seen as a spectator.
  Pantalla.prototype.lanzar = function (cfg, quien, repro) {
    var self = this;
    var api = this.api;
    var red = repro ? repro.red : this.red;
    if (!red || !api.entrenarRed) return;
    // repeticion: the combat log (combat-log.js) does not save a replay as the last battle
    var partida = { red: red, cola: [], repeticion: !!repro };
    window.__PR_RED_PARTIDA = partida;
    if (repro) {
      partida.cola = mensajesRepeticion(repro.ints, repro.ticks);
    } else {
      this.red = null; // from here on the connection belongs to the battle (soltar() no longer closes it)
      red.oyentes(
        function (m) { if (partida.cola) partida.cola.push(m); },
        function () { if (partida.cola) partida.cola.push({ t: "salio" }); });
    }
    // Replay of this battle (played or watched): the battle hands it over when it ends
    // Always recorded (SAVE REPLAY at the end, replay-files.js); the REPLAYS list only keeps it if that option is on
    window.__PR_RED_GRABAR = !repro ? {
      fin: function (d) { if (self.c.guardarRep !== false) self.guardarRepeticion(cfg, quien, d); },
    } : null;
    if (window.__PR_REGLAS_JUEGO && window.__PR_REGLAS_JUEGO.sobreescribir) window.__PR_REGLAS_JUEGO.sobreescribir(cfg.reglas);
    // Host: the relay id of the guest who plays (any other who enters or leaves does not cut the battle)
    var rivalId = (quien === "host" && this.sala && this.sala.otro) ? String(this.sala.otro.id || "") || null : null;
    this.sala = null;
    // My sides: P1 and, if there is 2 vs 2 and I have P2 enabled, P2 (with its device)
    // The spectator controls no side: sees the fight from the host's side
    var esp = quien === "espectador";
    var as = cfg.asientos[esp ? "host" : quien];
    var yo = esp ? "local" : as[0];
    var yo2 = (!esp && cfg.modo !== "1v1" && cfg.p2[quien] && as[1]) ? as[1] : null;
    var multi = window.__PR_MULTIJUGADOR;
    var disp = {};
    if (yo2 && multi) { disp[yo] = multi.controlesP1(); disp[yo2] = multi.controlesP2(); }
    // Whom each PC sees as the rival (the name appears on the final screen)
    var otro = quien === "host" ? cfg.nombres.guest : cfg.nombres.host;
    var nombreRival = cfg.modo === "aliado" ? cfg.nombres.host + " & " + cfg.nombres.guest : otro;
    // Name of each side (team 0 / team 1) for the spectator's final banner
    var nombresLados = cfg.modo === "aliado"
      ? [cfg.nombres.host + " & " + cfg.nombres.guest, textos().ladoAliados]
      : [cfg.nombres.host, cfg.nombres.guest];
    api.entrenarRed(api.titulares(), function () {
      // The battle ended without ever taking the connection (it did not start): close it, so the relay tells the
      // other PC and it does not stay «waiting for the opponent» forever
      if (!repro && partida.cola) {
        console.warn("[EN RED] el combate terminó sin arrancar: se cierra la conexión");
        partida.cola = null;
        try { red.cerrar(); } catch (e) { /* already closed */ }
      }
      // Replay watched to the end (if closed halfway, the battle does not call here)
      if (repro && window.__PR_MISIONES_SRV) window.__PR_MISIONES_SRV.repeticionVista();
      if (window.__PR_REGLAS_JUEGO && window.__PR_REGLAS_JUEGO.sobreescribir) window.__PR_REGLAS_JUEGO.sobreescribir(null);
      // When done, it returns to the NETWORK screen with everything as it was (to play again)
      if (api.alEnRed) api.alEnRed(); else api.alHub();
    }, Object.assign({}, cfg, { yo: yo, yo2: yo2, disp: disp, nombreRival: nombreRival, quien: quien, espectador: esp, nombresLados: nombresLados, rivalId: rivalId }));
  };

  // Name of each side (team 0 / team 1), for the list and the final banner
  function ladosDe(cfg) {
    var n = cfg.nombres || {};
    return cfg.modo === "aliado" ? [n.host + " & " + n.guest, textos().ladoAliados] : [n.host, n.guest];
  }

  // A battle ends with the save option on: it stays in the SPECTATE list
  Pantalla.prototype.guardarRepeticion = function (cfg, quien, d) {
    if (!d || !(d.ticks > 0) || d.motivo === "abandono" || !d.ints) return;
    var copia = JSON.parse(JSON.stringify(cfg));
    var version = this.api.version;
    // The arena reports the winner from the recording side's point of view (0 = me); the list uses host = 0.
    var ganador = d.ganador === 0 || d.ganador === 1 ? d.ganador : null;
    if (ganador !== null && quien === "guest" && cfg.modo !== "aliado") ganador = 1 - ganador;
    delete copia.espectadores;
    // The standard file (the fight's start + the recording), so it can be exported later like any other fight
    var R = window.__PR_REPETICION;
    var archivo = R && R.armar ? R.armar(window.__PR_ULTIMO_ARRANQUE) : null;
    huellaJuego().then(function (h) {
      if (archivo) archivo.huella = h;
      var meta = {
        id: Date.now() + "-" + Math.floor(Math.random() * 1e6),
        fecha: Date.now(),
        huella: h,
        version: version,
        modo: cfg.modo,
        mapa: cfg.mapa,
        lados: ladosDe(cfg),
        ticks: d.ticks,
        ganador: ganador,
        como: quien,
        exportable: !!archivo,
      };
      return repGuardar(meta, { cfg: copia, ints: d.ints, archivo: archivo });
    }).catch(function (e) { console.warn("[EN RED] no se pudo guardar la repetición", e); });
  };

  // Launches a saved replay (seen as a spectator; no network)
  Pantalla.prototype.lanzarRepeticion = function (meta, rec) {
    repVolverA = meta.id;
    var falso = { enviar: function () {}, cerrar: function () {}, abierto: function () { return true; }, oyentes: function () {} };
    this.lanzar(rec.cfg, "espectador", { red: falso, ints: rec.ints, ticks: meta.ticks });
  };

  // Replay that was playing: on coming back, its PLAY button gets the focus (gamepad)
  var repVolverA = null;

  function duracion(ticks) {
    var s = Math.round(ticks / 60);
    return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
  }

  // REPLAYS tab: the option to save them and the list (PLAY / DELETE per row)
  Pantalla.prototype.cuerpoRepeticiones = function () {
    var self = this;
    var api = this.api;
    var t = textos();
    var lista = el("div", "lista-rep");
    var titulo = el("span", "ti", t.tituloRep(0, REP_MAX));
    var huella = null;
    var datos = [];

    var pintar = function () {
      titulo.textContent = t.tituloRep(datos.length, REP_MAX);
      if (!datos.length) {
        lista.replaceChildren(el("p", "nota-online", t.sinRepeticiones));
        return;
      }
      lista.replaceChildren.apply(lista, datos.map(function (m) {
        var lados = m.lados || [];
        var otra = huella !== null && m.huella !== huella;
        var res = otra ? t.repOtraCorta
          : m.ganador === 0 || m.ganador === 1 ? t.repGana(String(lados[m.ganador] || "?").toUpperCase()) : t.repEmpate;
        var cuando = new Date(m.fecha).toLocaleString(document.documentElement.lang === "en" ? "en-GB" : "es-AR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
        var que = [cuando, t.modos[m.modo] || m.modo, api.mapa(m.mapa), duracion(m.ticks)].join(" · ");
        var jugar = api.boton(t.reproducir, function () { self.reproducir(m); }, { chico: true });
        // EXPORT: downloads it as a .pkr file (only those saved since it exists keep the file)
        var exportar = api.boton(t.exportar, function () {
          repLeer(m.id).then(function (rec) {
            if (!rec || !rec.archivo || !window.__PR_REPETICION) { self.avisar(t.repError, true); return; }
            return window.__PR_REPETICION.bajar(rec.archivo);
          }).catch(function () { self.avisar(t.repError, true); });
        }, { chico: true });
        if (!m.exportable) exportar.disabled = true;
        jugar.dataset.foco = "rep-jugar-" + m.id;
        exportar.dataset.foco = "rep-exportar-" + m.id;
        var borrar = api.boton(t.eliminar, function () {
          repBorrar(m.id).then(function () {
            var i = datos.indexOf(m);
            datos = datos.filter(function (x) { return x.id !== m.id; });
            pintar();
            // Keep the focus (gamepad): the next row's DELETE, the previous one's, or the toggle
            var sig = datos[i] || datos[i - 1];
            var foco = self.panelModo.querySelector('[data-foco="' + (sig ? "rep-borrar-" + sig.id : "guardar-rep") + '"]');
            if (foco) foco.focus({ focusVisible: true });
          }).catch(function () { self.avisar(t.repError, true); });
        }, { chico: true });
        borrar.dataset.foco = "rep-borrar-" + m.id;
        var fila = el("div", "fila-rep" + (otra ? " otra" : ""),
          el("div", "datos-rep",
            el("div", "cabeza-rep", el("b", "nombres-rep", String(lados[0]) + " VS " + String(lados[1])), el("span", "res-rep", res)),
            el("span", "info-rep", que)),
          el("div", "botones-rep", jugar, exportar, borrar));
        // The Atlas row shape: straight, with only a small cut (the old "/ /" slant cut into the text)
        fila.setAttribute("data-forma", "/16 /16");
        return fila;
      }));
      if (lista.isConnected) api.formar(lista);
      if (repVolverA !== null) {
        var vuelta = lista.querySelector('[data-foco="rep-jugar-' + repVolverA + '"]');
        repVolverA = null;
        if (vuelta) vuelta.focus({ focusVisible: true, preventScroll: true });
      }
    };

    Promise.all([huellaJuego(), repListar()]).then(function (r) {
      huella = r[0];
      datos = r[1];
      pintar();
    }).catch(function () {
      self.avisar(t.repSinAlmacen, true);
      pintar();
    });

    var guardarRep = this.interruptor(
      function () { return self.c.guardarRep !== false; },
      function (v) { self.c.guardarRep = v; guardar(self.c); }, t.repSi, t.repNo);
    guardarRep.dataset.foco = "guardar-rep";
    return el("div", "cuerpo-modo-online cuerpo-rep",
      el("p", "que-online", t.repQue),
      this.fila(t.guardarRep, guardarRep),
      titulo,
      // The frame goes on a box around the list: on the list itself it would scroll with the rows
      marco(el("div", "marco-rep", lista)));
  };

  // Opens a replay. From another version (different fingerprint): the first press warns that it may fail, the second one plays it
  Pantalla.prototype.reproducir = function (meta) {
    var self = this;
    var t = textos();
    var avisada = this.repAvisada === meta.id;
    this.repAvisada = null;
    this.avisar("", false);
    huellaJuego().then(function (h) {
      if (h !== meta.huella && !avisada) { self.repAvisada = meta.id; self.avisar(t.repOtraVersion, true); return null; }
      return repLeer(meta.id);
    }).then(function (rec) {
      if (rec === null) return;
      if (!rec || !rec.cfg || !rec.ints) { self.avisar(t.repError, true); return; }
      self.lanzarRepeticion(meta, rec);
    }).catch(function (e) { console.warn("[EN RED] repetición", e); self.avisar(t.repError, true); });
  };

  Pantalla.prototype.tarjetaSala = function (titulo, perfil, estado, espejo, accion) {
    var api = this.api;
    var t = textos();
    var fig = el("span", "fig-sala");
    if (perfil && api.entrenador) fig.appendChild(api.entrenador(figuraDe(perfil.entrenador), 1, espejo));
    var nombre = perfil ? nombreEntrenador(perfil.entrenador) : "";
    var chip = el("span", "estado-sala " + (estado.ok ? "ok" : (estado.mal ? "mal" : "")), estado.texto);
    var carta = el("div", "tarjeta-sala" + (perfil ? "" : " vacia"), fig,
      el("div", "datos-sala",
        el("span", "ti", titulo),
        el("b", "apodo-sala", perfil ? (perfil.apodo || "—") : t.esperandoRival),
        perfil ? el("span", "entr-sala", nombre) : null,
        chip),
      accion || null);
    carta.setAttribute("data-forma", "/ /");
    return carta;
  };

  // ---- Spectators: watch the room and the battle without controlling anything ----------------------------

  // Host: tells them how the room is (your profile, the rival's, rules and arena)
  Pantalla.prototype.enviarEspectadores = function () {
    var s = this.sala;
    var self = this;
    if (!s || !s.host || !this.red || !s.espectadores || !s.espectadores.length) return;
    var r = this.reglasSala();
    var rival = s.otro ? { apodo: s.otro.apodo, entrenador: s.otro.entrenador, entrenador2: s.otro.entrenador2, p2: s.otro.p2, listo: s.otro.listo } : null;
    s.espectadores.forEach(function (x) {
      self.red.enviar({ t: "salaEsp", para: x.id, perfil: self.perfil(), rival: rival, reglas: r.reglas, mecanicas: r.mecanicas, baneados: r.baneados, arena: r.arena });
    });
  };

  Pantalla.prototype.expulsarEspectador = function (id) {
    var s = this.sala;
    if (!s || !s.host || !this.red || s.empezando) return;
    this.red.enviar({ t: "patear", para: id });
    this.red.enviar({ t: "echar", id: id });
    s.espectadores = s.espectadores.filter(function (x) { return x.id !== id; });
    this.pintarSala();
    this.avisar(textos().expulsaste, false);
  };

  // The watcher: receives the host's room and, on starting, the battle
  Pantalla.prototype.mensajeEspectador = function (m) {
    var t = textos();
    var s = this.sala;
    if (m.t === "salaEsp") {
      s.reglas = { reglas: m.reglas, mecanicas: m.mecanicas, baneados: m.baneados || [], arena: m.arena };
      s.anfitrion = m.perfil || null;
      s.otro = m.rival || null;
      this.pintarFondo(m.arena);
      this.pintarSala();
    } else if (m.t === "chat") {
      this.chatRecibido(m);
    } else if (m.t === "rechazo") {
      this.salirDeSala(m.motivo === "version" ? t.versionDistinta(m.version, this.api.version + " (" + (s.huella || "?") + ")") : m.motivo === "clave" ? t.claveIncorrecta : m.motivo === "enCurso" ? t.enCurso : m.motivo === "llenaEsp" ? t.salaLlenaEsp : t.releLlena, true);
    } else if (m.t === "patear") {
      this.salirDeSala(t.expulsado, true);
    } else if (m.t === "hostCayo") {
      this.salirDeSala(t.hostCayo, true);
    } else if (m.t === "empezar") {
      s.empezando = true;
      this.pintarSala();
      if (m.cfg) this.lanzar(m.cfg, "espectador");
    }
  };

  Pantalla.prototype.pintarSalaEspectador = function () {
    var self = this;
    var api = this.api;
    var t = textos();
    var s = this.sala;
    if (!s) return;
    var estadoRival = !s.otro ? { texto: "…" } : (s.otro.listo ? { ok: true, texto: t.listoTxt } : { texto: t.noListoTxt });
    var cartas = el("div", "cartas-sala",
      this.tarjetaSala(t.anfitrion, s.anfitrion || null, { texto: "" }, false),
      this.tarjetaSala(t.rival, s.otro || null, estadoRival, true));
    var info = el("p", "info-sala", t.conectadoA + s.ip + ":" + s.puerto);
    this.resumen = marco(el("div", "resumen-online compacto"));
    if (s.reglas) this.pintarResumen({ reglas: s.reglas.reglas, mecanicas: s.reglas.mecanicas, baneados: (s.reglas.baneados || []).length });
    else this.resumen.appendChild(el("span", "nota-online", t.esperandoReglas));
    var salir = api.boton(t.salir, function () { self.salirDeSala(); }, { clase: "config-online", tecla: "ESC" });
    salir.dataset.foco = "primario";
    var acciones = el("div", "acciones-online acciones-sala", salir);
    this.aviso = el("p", "aviso-online", "");
    this.aviso.setAttribute("aria-live", "polite");
    var tecleando = this.enfocadoEnChat();
    if (this.miniEnSala !== true) this.pintarEquipoMini(); // in the room the team is fixed
    this.panelModo.replaceChildren(el("span", "ti", t.sala + " · " + t.espectar), cartas, info, this.zonaSala(), acciones, this.aviso);
    if (this.raiz && this.raiz.isConnected) api.formar(this.panelModo);
    if (tecleando) this.devolverFocoAlChat();
    this.avisar(s.empezando ? t.combateProximo : t.esperandoInicio, false);
    // Gamepad: the main button or, while it cannot be used (EMPEZAR waiting for the rival), LEAVE
    var foco = this.raiz.querySelector('[data-foco="primario"]:not(:disabled)') || this.raiz.querySelector('[data-foco="salir"]');
    if (foco && (document.activeElement === document.body || !document.activeElement.isConnected)) foco.focus({ preventScroll: true });
  };

  // "  ·  KEY: xxx" if my room has a key (empty if not)
  Pantalla.prototype.textoClave = function () {
    var c = this.c.clave || "";
    return c ? "  ·  " + textos().clave + ": " + c : "";
  };

  // Host: kicks whoever is in the room (notifies them and the relay cuts their connection)
  Pantalla.prototype.expulsar = function () {
    var s = this.sala;
    if (!s || !s.host || !s.otro || !this.red) return;
    var id = s.otro.id;
    this.red.enviar({ t: "patear", para: id });
    this.red.enviar({ t: "echar", id: id });
    s.otro = null;
    this.pintarSala();
    this.avisar(textos().expulsaste, false);
  };

  Pantalla.prototype.pintarSala = function () {
    var self = this;
    var api = this.api;
    var t = textos();
    var s = this.sala;
    if (!s) return;
    if (s.espectador) { this.pintarSalaEspectador(); return; }
    var reglas = s.host ? this.reglasSala() : s.reglas;
    var mio = this.miEquipo();
    var misSobran = reglas ? this.misProblemas(reglas) : [];
    var suyoSobran = (s.host && s.otro) ? this.sobrantes(s.otro.equipo, reglas) : [];
    var yo = this.perfil();

    var estadoYo = s.host
      ? (misSobran.length || !mio.length ? { mal: true, texto: t.noListoTxt } : { ok: true, texto: t.listoTxt })
      : (s.yoListo ? { ok: true, texto: t.listoTxt } : { texto: t.noListoTxt });
    var estadoOtro = !s.otro ? { texto: "…" }
      : s.host ? (suyoSobran.length ? { mal: true, texto: t.noListoTxt } : s.otro.listo ? { ok: true, texto: t.listoTxt } : { texto: t.noListoTxt })
      : { ok: true, texto: t.anfitrion };

    var botonExpulsar = null;
    if (s.host && s.otro && !s.empezando) {
      botonExpulsar = api.boton(t.expulsar, function () { self.expulsar(); }, { chico: true, clase: "expulsar-online" });
      botonExpulsar.dataset.foco = "expulsar";
    }
    var cartas = el("div", "cartas-sala",
      this.tarjetaSala(t.tu + (s.host ? " · " + t.anfitrion : ""), yo, estadoYo, false),
      this.tarjetaSala(s.host ? t.rival : t.anfitrion, s.otro, estadoOtro, true, botonExpulsar));

    var info = el("p", "info-sala");
    if (s.host) {
      var ips = (s.ips && s.ips.length ? s.ips : ["127.0.0.1"]).map(function (ip) { return ip + ":" + s.puerto; });
      info.appendChild(document.createTextNode(t.pasaleIp));
      ips.forEach(function (texto, i) {
        if (i) info.appendChild(document.createTextNode("  ·  "));
        var b = el("span", "ip-copiable", texto);
        b.setAttribute("role", "button");
        b.addEventListener("click", function () {
          copiarTexto(texto);
          b.textContent = t.copiado;
          setTimeout(function () { b.textContent = texto; }, 1000);
        });
        info.appendChild(b);
      });
      this.spanClave = el("span", "clave-sala", this.textoClave());
      info.appendChild(this.spanClave);
    } else {
      info.textContent = t.conectadoA + s.ip + ":" + s.puerto;
    }

    this.resumen = marco(el("div", "resumen-online compacto"));
    if (reglas) this.pintarResumen({ reglas: reglas.reglas, mecanicas: reglas.mecanicas, baneados: (reglas.baneados || []).length });
    else this.resumen.appendChild(el("span", "nota-online", t.esperandoReglas));

    var acciones = el("div", "acciones-online acciones-sala");
    var salir = api.boton(t.salir, function () { self.salirDeSala(); }, { clase: "config-online", tecla: "ESC" });
    salir.dataset.foco = "salir";
    if (s.host) {
      var puede = !!(s.otro && s.otro.listo && mio.length && !misSobran.length) && !s.empezando;
      var empezar = api.boton(t.empezar, function () { self.empezarPartida(); }, { rol: "primario", tecla: "ENTER" });
      empezar.dataset.foco = "primario";
      empezar.disabled = !puede;
      var botones = el("div", "botones-config-online");
      [["reglas", t.reglas, "modalReglas"], ["mecanicas", t.mecanicas, "modalMecanicas"], ["banlist", t.banlist, "modalBanlist"]].forEach(function (d) {
        var b = api.boton(d[1], function () { self[d[2]](); }, { clase: "config-online" });
        b.dataset.foco = d[0];
        botones.appendChild(b);
      });
      acciones.append(empezar, botones, salir);
    } else {
      var listo = api.boton(s.yoListo ? t.quitarListo : t.marcarListo, function () { self.alternarListo(); }, { rol: "primario", tecla: "ENTER" });
      listo.dataset.foco = "primario";
      listo.disabled = !reglas || !mio.length || misSobran.length > 0;
      acciones.append(listo, salir);
    }

    var aviso = el("p", "aviso-online", "");
    aviso.setAttribute("aria-live", "polite");
    this.aviso = aviso;
    // Host: those watching, with their button to kick them
    var filaEsp = null;
    if (s.host && s.espectadores.length) {
      filaEsp = el("div", "info-sala espectadores-sala", el("span", null, t.espectadores + ":"));
      s.espectadores.forEach(function (x) {
        filaEsp.appendChild(el("span", "nombre-espectador", x.apodo || "—"));
        if (s.empezando) return;
        var be = api.boton(t.expulsarEsp, function () { self.expulsarEspectador(x.id); }, { chico: true, clase: "expulsar-online" });
        be.dataset.foco = "expulsar-" + x.id;
        filaEsp.appendChild(be);
      });
    }
    var tecleando = this.enfocadoEnChat();
    if (this.miniEnSala !== true) this.pintarEquipoMini(); // in the room the team is fixed
    this.panelModo.replaceChildren.apply(this.panelModo, [el("span", "ti", t.sala + " · " + (s.host ? t.hostear : t.unirse)), cartas, info]
      .concat(filaEsp ? [filaEsp] : [], [this.zonaSala(), acciones, aviso]));
    if (this.raiz && this.raiz.isConnected) api.formar(this.panelModo);
    if (tecleando) this.devolverFocoAlChat();
    this.enviarEspectadores();

    if (!mio.length) this.avisar(t.equipoSinNada, true);
    else if (misSobran.length) this.avisar(t.prohibidoTuyo(misSobran.join(", ")), true);
    else if (suyoSobran.length) this.avisar(t.prohibidoRival(suyoSobran.join(", ")), true);
    else if (s.empezando) this.avisar(t.combateProximo, false);
    else if (s.host && s.otro && !s.otro.listo) this.avisar(t.faltaListo, false);
    // Gamepad: the main button or, while it cannot be used (EMPEZAR waiting for the rival), LEAVE
    var foco = this.raiz.querySelector('[data-foco="primario"]:not(:disabled)') || this.raiz.querySelector('[data-foco="salir"]');
    if (foco && (document.activeElement === document.body || !document.activeElement.isConnected)) foco.focus({ preventScroll: true });
  };

  Pantalla.prototype.teclado = function (e) {
    var raiz = this.raiz;
    if (!raiz || !raiz.isConnected) return;
    if (this.editando || raiz.querySelector(".velo-cuadro") || e.ctrlKey || e.altKey || e.metaKey) return;
    // Arrows move between the buttons like on the other screens (the gamepad already did, with its own search)
    if (window.__PR_UI && window.__PR_UI.flechas && window.__PR_UI.flechas(raiz, e)) return;
    if (e.key === "Escape") {
      if (e.target instanceof HTMLInputElement) { e.target.blur(); return; }
      e.preventDefault();
      if (this.sala) this.salirDeSala(); else this.api.alHub();
      return;
    }
    // Q / E (gamepad L / R): previous / next tab, only outside a room
    var k = e.key.toLowerCase();
    if ((k === "q" || k === "e") && !this.sala && !(e.target instanceof HTMLInputElement)) {
      var i = MODOS_PESTANA.indexOf(this.c.modo);
      var otro = MODOS_PESTANA[i + (k === "q" ? -1 : 1)];
      var b = otro && raiz.querySelector('[data-foco="modo-' + otro + '"]');
      if (b) { e.preventDefault(); b.click(); }
    }
  };

  window.__PR_ONLINE = {
    abrir: function (api) {
      // A replay chosen from a file (ACCOUNT › VIEW REPLAY, replay-files.js) opens through here: it needs this api
      if (window.__PR_REPETICION && window.__PR_REPETICION.lanzarPendiente && window.__PR_REPETICION.lanzarPendiente(api)) return;
      new Pantalla(api).mostrar();
    },
    // For replay-files.js: the game's fingerprint and the recorded intentions as the network's messages
    huella: function () { return huellaJuego(); },
    mensajesRepeticion: mensajesRepeticion,
    Pantalla: Pantalla, // for tests from the console
  };
})();
