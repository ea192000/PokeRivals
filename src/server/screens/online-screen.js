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

  var MODOS_PESTANA = ["amigos", "hostear", "unirse", "espectar", "repeticiones"];

  function cantidadFija(reglas) {
    var c = reglas && reglas.cantidad;
    var modo = (reglas && reglas.modo) || "1v1";
    if (c === 3) return modo === "1v1" ? 3 : 6;
    if (c === 6) return 6;
    return 0;
  }
  // How many boxes of the card the rules want filled: the fixed number or, in TEAM, one (2 vs 2: an even number,
  // because the team is split between two)
  function boxesNeeded(reglas, tiene) {
    if (!reglas) return 0;
    return cantidadFija(reglas) || ((reglas.modo || "1v1") === "1v1" ? 1 : Math.max(2, tiene + tiene % 2));
  }
  // Room modes: 1v1, 2v2 with the guest as ally or as rival
  var MODOS = ["1v1", "aliado", "rival"];
  // Sides of the fight handled by each PC (the first is its P1, the second its P2 or the CPU)
  function asientos(modo) {
    if (modo === "aliado") return { host: ["local", "bot"], guest: ["aliado2", "bot2"] };
    if (modo === "rival") return { host: ["local", "aliado2"], guest: ["bot", "bot2"] };
    return { host: ["local"], guest: ["bot"] };
  }


  // Trainer name in capitals: section "trainers"; the selector's short forms ("PROF. OAK") are in
  // onlineScreen.entrenadorCorto. Anything missing falls back to the id.
  function nombreEntrenador(id) {
    var corto = window.PR_IDIOMA.t("onlineScreen.entrenadorCorto." + id);
    if (corto) return corto;
    return String(window.PR_IDIOMA.t("trainers." + id) || id || "").toUpperCase();
  }
  // "azar" is a choice in the trainer selectors: it is shown as an unknown trainer (a silhouette) and the real
  // trainer is drawn by the host when the battle is built (armarPartida), so both PCs see the same one.
  var AZAR = "azar";
  function figuraDe(id) { return id === AZAR ? "unknown" : id; }

  var textos = window.PR_IDIOMA.dicc("onlineScreen");
  var textosRegalo = window.PR_IDIOMA.dicc("gifts");
  // Label of a rule value; a value with no label (unknown to this version) is shown as it is
  function etiqueta(tabla, k) { var v = tabla[k]; return v === undefined ? k : v; }

  // GAME FINGERPRINT: the version label (V1.1.0) is changed by hand, so two different copies may say the same. So
  // that the battle does not desync, each PC has a fingerprint of the code that decides how a fight turns out, and
  // the host rejects whoever does not match. Only the game core counts (server/data/fingerprint-files.json), never a
  // screen, so a design tweak does not make it another version nor invalidate the replays. It is computed over src,
  // before minifying (tauri/fingerprint.py): serve.py serves it at fingerprint.txt and the exe carries it as that file,
  // so the browser and the exe give the same one.
  // Without fingerprint.txt (another web server) it is computed here over the listed files as they are served: it only
  // matches another copy served the same way.
  var huellaPromesa = null;
  function huellaJuego() {
    if (huellaPromesa) return huellaPromesa;
    var url = function (a) { return new URL(a, document.baseURI).href; };
    huellaPromesa = fetch(url("fingerprint.txt"), { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; }).catch(function () { return ""; }).then(function (t) {
      t = String(t || "").trim();
      if (/^[0-9a-f]{8}$/.test(t)) return t;
      return fetch(url("server/data/fingerprint-files.json")).then(function (r) { return r.json(); }).then(function (lista) {
        return Promise.all(lista.archivos.map(function (a) {
          return fetch(url(a)).then(function (r) { return r.ok ? r.arrayBuffer() : null; }).catch(function () { return null; });
        }));
      }).then(function (bufs) {
        var h = 2166136261;
        bufs.forEach(function (b) {
          if (!b) { h = Math.imul(h ^ 255, 16777619) >>> 0; return; }
          var u = new Uint8Array(b);
          for (var i = 0; i < u.length; i++) { if (u[i] !== 13) h = Math.imul(h ^ u[i], 16777619) >>> 0; }
          h = Math.imul(h ^ 10, 16777619) >>> 0; // separates one file from the next
        });
        return "w" + ("0000000" + h.toString(16)).slice(-7);
      });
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
      if (!window.indexedDB) { mal(new Error(window.PR_CONSOLA.texto("sinIndexedDB"))); return; }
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
      // archivo: the same replay as a .prr file (replay-files.js), for EXPORT; older ones do not have it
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
  // DELETE that asks first, like deleting a team: the first press turns it into "DELETE? YES" for 3 s, the second
  // deletes (only if the same one is still chosen; another one asks again). cual: the chosen one's key (null: none);
  // borrar(key) deletes it. Gives the click handler; boton() the button, once made
  function borrarConfirmado(boton, cual, borrar) {
    var armado = null, para = null;
    var texto = function (s) { var b = boton(); (b.querySelector(".texto-btn") || b).textContent = s; };
    var desarmar = function () {
      clearTimeout(armado);
      armado = null;
      para = null;
      boton().classList.remove("armado");
      texto(textos().eliminar);
    };
    return function () {
      var x = cual();
      if (x === null || x === undefined) return;
      if (!armado || para !== x) {
        if (armado) desarmar();
        para = x;
        armado = setTimeout(desarmar, 3000);
        boton().classList.add("armado");
        texto(textos().eliminarSeguro);
        return;
      }
      desarmar();
      borrar(x);
    };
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
  // What kind of address an IP is, to name it on screen instead of showing it (someone may be recording)
  function tipoIp(ip) {
    var t = textos();
    var n = String(ip).split(".").map(Number);
    if (n[0] === 10 || n[0] === 127 || (n[0] === 172 && n[1] >= 16 && n[1] <= 31) || (n[0] === 192 && n[1] === 168)) return t.ipLocal;
    if (n[0] === 100 && n[1] >= 64 && n[1] <= 127) return t.ipVpn;
    return t.ipPublica;
  }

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
      modo: "amigos",
      puerto: PUERTO_BASE,
      ip: "",
      clave: "", // the one my room asks for (host)
      claveInv: "", // the one I type to enter someone else's room (join)
      guardarRep: true, // save the replay of each battle (played or watched)
      entrenador: AZAR, // never entered: RANDOM
      entrenador2: "azul",
      arena: "azar",
      reglas: { velocidad: "normal", reducir: "normal", nivel: 50, cantidad: 6, modo: "1v1" },
      mecanicas: { mega: false, dinamax: false, tera: false, z: false, objetos: false, ev: false },
      baneados: [], // default banlist: empty (nobody banned)
      bloqueados: [], // accounts blocked by the host: { cuenta, apodo, fecha }
    };
  }

  function leer() {
    var c = porDefecto();
    try {
      var g = JSON.parse(localStorage.getItem(CLAVE) || "null");
      if (g && typeof g === "object") {
        if (MODOS_PESTANA.indexOf(g.modo) >= 0) c.modo = g.modo;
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
        if (Array.isArray(g.bloqueados)) c.bloqueados = g.bloqueados.filter(function (b) { return b && typeof b.cuenta === "string" && b.cuenta; });
      }
    } catch (e) { /* no valid saved data: default values */ }
    return c;
  }

  function guardar(c) {
    try { localStorage.setItem(CLAVE, JSON.stringify(c)); } catch (e) { /* unsaved */ }
  }

  // Rooms joined (JOIN and SPECTATE share them): ip, port and key, newest first
  var ROOMS_KEY = "pr.online.rooms.v1";
  function readRooms() {
    try {
      var g = JSON.parse(localStorage.getItem(ROOMS_KEY) || "[]");
      return Array.isArray(g) ? g.filter(function (r) { return r && typeof r.ip === "string" && typeof r.port === "number"; }) : [];
    } catch (e) { return []; }
  }
  function writeRooms(list) {
    try { localStorage.setItem(ROOMS_KEY, JSON.stringify(list)); } catch (e) { /* unsaved */ }
  }
  function sameRoom(r, ip, port) { return !!r.ip && r.ip === ip && r.port === port; }
  function esPub(p) { return /^[0-9a-f]{64}$/.test(String(p || "")); }
  // One entry per host: the local network (ip and port), the friend (amigo: their public key, whose code is the
  // account's code, friends-net.js) or both. d: what was just learned { ip, port, key, host, amigo }.
  // The same friend: that entry is updated. Another friend: a new entry (the other one stays as it was). An entry
  // without a friend at the same address is the same room, now known: it is completed
  function remember(d) {
    var list = readRooms();
    var amigo = esPub(d.amigo) ? d.amigo : null;
    var junta = { ip: "", port: 0, key: "", host: "", date: Date.now() };
    var resto = [];
    list.forEach(function (r) {
      var mismaDir = !!d.ip && !r.amigo && sameRoom(r, d.ip, d.port);
      var es = amigo ? r.amigo === amigo || mismaDir : mismaDir;
      if (!es) { resto.push(r); return; }
      if (!junta.ip && r.ip) { junta.ip = r.ip; junta.port = r.port; junta.key = r.key || ""; }
      if (!junta.host && r.host) junta.host = r.host;
    });
    if (d.ip) { junta.ip = d.ip; junta.port = d.port; if (d.key !== undefined) junta.key = d.key || ""; }
    if (d.host) junta.host = String(d.host).slice(0, 24);
    if (amigo) junta.amigo = amigo;
    if (!junta.ip && !junta.amigo) return;
    writeRooms([junta].concat(resto));
  }
  function roomKey(r) { return r.amigo ? "amigo:" + r.amigo : r.ip + ":" + r.port; }
  // The friend of an account code (the room's "cuenta"), already known or asked on the relays
  function amigoDeCuenta(cuenta) {
    var A = window.__PR_AMIGOS;
    if (!A || !A.normalizeCode(cuenta)) return Promise.resolve(null);
    return A.findCode(cuenta).then(function (r) { return r ? r.pub : null; }, function () { return null; });
  }
  // Is someone hosting there? The relay answers a plain GET (relay.rs / serve.py, /ping) without joining the room,
  // so the host sees nothing. No answer in 5 s (closed, another program, an old version): false. Not less: the first
  // connection to a name like "localhost" may try IPv6 first and take a couple of seconds
  var PING_EVERY = 60000;
  function pingRoom(ip, port) {
    var ctl = new AbortController();
    var timer = setTimeout(function () { ctl.abort(); }, 5000);
    return fetch("http://" + ip + ":" + port + "/ping", { cache: "no-store", signal: ctl.signal })
      .then(function (r) { return r.json(); })
      .then(function (j) { return !!(j && j.host === true); })
      .catch(function () { return false; })
      .then(function (v) { clearTimeout(timer); return v; });
  }
  // Joining again with another key (or another host name) updates it
  function rememberRoom(ip, port, key, host) {
    remember({ ip: ip, port: port, key: key || "", host: host || "" });
  }

  // ---- Screen ----------------------------------------------------------------------------

  function Pantalla(api) {
    var self = this;
    this.api = api;
    this.c = leer();
    this.raiz = null;
    // SAVED ROOMS status ("ip:port" -> true / false): checked once on entering NETWORK BATTLE, then every minute
    // and with CHECK; switching tabs reuses it. Stops when the screen is left
    this.online = {};
    this.alComprobar = null;
    var pinger = setInterval(function () {
      if (self.raiz && !self.raiz.isConnected) { clearInterval(pinger); return; }
      self.comprobarSalas();
    }, PING_EVERY);
  }

  // While it checks, a note at the bottom (JOIN / SPECTATE, outside a room; it does not cover an error); when done,
  // "checked" for a moment
  Pantalla.prototype.comprobarSalas = function () {
    var self = this;
    var t = textos();
    var rooms = readRooms();
    if (!rooms.length) return;
    var aqui = function () { return !self.sala && (self.c.modo === "unirse" || self.c.modo === "espectar") && self.aviso && self.aviso.isConnected; };
    var libre = function () { return !self.aviso.classList.contains("error") || !self.aviso.textContent; };
    if (aqui() && libre()) self.avisar(t.comprobandoSalas, false);
    var faltan = rooms.length;
    rooms.forEach(function (r) {
      var k = roomKey(r);
      // Hosting if the local network answers or if the friend's presence says so
      var amigoAloja = !!r.amigo && !!window.__PR_AMIGOS && window.__PR_AMIGOS.status(r.amigo).estado === "sala";
      var ping = amigoAloja ? Promise.resolve(true) : r.ip ? pingRoom(r.ip, r.port) : Promise.resolve(false);
      ping.then(function (v) {
        self.online[k] = v;
        if (self.alComprobar) self.alComprobar();
        if (--faltan || !aqui() || self.aviso.textContent !== t.comprobandoSalas) return;
        self.avisar(t.salasComprobadas, false);
        setTimeout(function () { if (self.aviso.textContent === t.salasComprobadas) self.avisar("", false); }, 3000);
      });
    });
  };

  Pantalla.prototype.baneados = function () {
    if (!this.c.baneados) this.c.baneados = [];
    return this.c.baneados;
  };

  Pantalla.prototype.entrenadores = function () {
    // Team Rocket is Jessie and James together in a single sprite: in network play they are chosen separately
    // Only the ones this profile unlocked (local-server.js __PR_UNLOCKS), in the game's order
    var u = window.__PR_UNLOCKS ? window.__PR_UNLOCKS.trainers() : null;
    var lista = this.todosLosEntrenadores().filter(function (id) { return !u || u.indexOf(id) !== -1; });
    return lista.length ? lista : ["rojo"];
  };

  // Every trainer that exists (to accept the other player's)
  Pantalla.prototype.todosLosEntrenadores = function () {
    return (this.api.entrenadores ? this.api.entrenadores() : []).filter(function (id) { return id !== "teamrocket"; });
  };

  // RANDOM is rolled on each PC from its own unlocked trainers: the guest sends its two rolls to the host,
  // which uses them when the battle starts (armarPartida)
  Pantalla.prototype.sorteados = function () {
    var reales = this.entrenadores();
    var uno = function () { return reales[Math.floor(Math.random() * reales.length)]; };
    return [uno(), uno()];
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

    if (this.opcionesEntrenador().indexOf(this.c.entrenador) < 0) this.c.entrenador = AZAR;
    if (this.mapas().indexOf(this.c.arena) < 0) this.c.arena = "azar";
    this.baneados();

    // BACK (ESC): in a room it leaves the room (the room has no LEAVE button of its own)
    var cab = api.cabecera({ miga: ["HOME", t.titulo], derecha: [api.volver(function () {
      if (self.sala) self.salirDeSala(); else api.alHub();
    })] });
    var banda = el("div", "banda-online",
      el("h2", "px24 txt-duro", t.titulo),
      el("p", "sub-online", t.subtitulo));
    this.subtitulo = banda.lastChild;

    this.panelEntrenador = el("div", "bloque-online bloque-entrenador");
    this.panelModo = el("div", "bloque-online bloque-modo");
    this.panelModo.setAttribute("data-forma", "/24 /24");
    this.panelEntrenador.setAttribute("data-forma", "/24 /24");
    // Action row: outside the blocks, under the right one (like TRAINING's), filled by each tab and by the room
    this.acciones = el("div", "acciones-online");
    // Notices (errors, waiting...): one line at the bottom left of the screen, like the game's other messages
    this.aviso = el("p", "aviso-online", "");
    this.aviso.setAttribute("aria-live", "polite");

    this.raiz = el("div", "escenario historia-c online-pantalla",
      api.fondo(),
      el("div", "banda-ctx", null),
      cab,
      banda,
      this.panelEntrenador,
      this.panelModo,
      this.acciones,
      this.aviso);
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
    // The saved rooms' first check (then every minute: see Pantalla)
    this.comprobarSalas();
    // A friend's chat asked to host with them or to join their room (__PR_ONLINE.conAmigo)
    window.__PR_ONLINE.actual = this;
    var pendiente = window.__PR_ONLINE.pendiente;
    window.__PR_ONLINE.pendiente = null;
    var back = roomToReturn;
    roomToReturn = null;
    if (pendiente) this.conAmigo(pendiente.accion, pendiente.pub);
    else if (back && Date.now() - back.at < BACK_FRESH_MS) this.returnToRoom(back);
  };

  // arena: the host's room one (if not passed, the one I chose)
  Pantalla.prototype.pintarFondo = function (arena) {
    if (!window.__PR_FONDO) return;
    // In network play the stands have an audience (unlike TRAINING)
    window.__PR_FONDO.publico(true);
    var a = arena || (this.sala && !this.sala.host && this.sala.reglas ? this.sala.reglas.arena : this.c.arena);
    window.__PR_FONDO.poner(a);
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

  // The rules that count for your team now: the room's, or yours while you set up the one you will host
  Pantalla.prototype.rulesInForce = function () {
    var s = this.sala;
    if (s ? s.espectador : this.c.modo !== "hostear") return null;
    return !s || s.host ? this.reglasSala() : s.reglas;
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
        // With the level of the rules, and what they ban crossed out
        var r = self.rulesInForce(), nivel = Number(r && r.reglas.nivel), ban = (r && r.baneados) || [];
        var miembros = self.miMiembros().map(function (m) {
          return { especie: m.key, nivel: nivel > 0 ? nivel : m.nivel, shiny: m.shiny, baya: m.baya, equipable: m.equipable, prohibido: ban.indexOf(m.key) >= 0 };
        });
        // Always six boxes: the empty ones the rules want filled are crossed out too
        for (var i = miembros.length, faltan = boxesNeeded(r && r.reglas, i); i < 6; i++) miembros.push({ prohibido: i < faltan });
        var nombre = (api.apodo && api.apodo()) || nombreEntrenador(self.c.entrenador);
        vitrina.classList.add("con-ficha");
        var ficha = ui.fichaPropia(figuraDe(self.c.entrenador), nombre, miembros, { tipos: api.tipos, nombre: api.nombre });
        // EDIT, on the right of the name (like the hub's team strip): opens the team editor
        var cab = ficha.querySelector(".cab-rival");
        if (cab) cab.appendChild(self.botonEquipo());
        var enEditar = vitrina.contains(document.activeElement);
        vitrina.replaceChildren(ficha);
        if (enEditar) ficha.querySelector('[data-foco="equipo"]').focus({ preventScroll: true });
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

    // Every tab carries the same four (trainer, ally, team, arena); the arena only counts when hosting
    var pie = el("div", "grupo-arena", el("span", "ti ti-arena", t.arena), selArena);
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
        self.equipoCambiado();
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

    // The game's tab bar (index.js, __PR_PESTANAS); data-foco stays modo-<tab> (the keys and the focus look for it)
    var tabs = window.__PR_PESTANAS(MODOS_PESTANA.map(function (modo) {
      return { id: modo, texto: { amigos: t.amigos, hostear: t.hostear, unirse: t.unirse, espectar: t.espectar, repeticiones: t.repeticiones }[modo],
        ayuda: { amigos: t.amigosQue, hostear: t.hostearQue, unirse: t.unirseQue, espectar: t.espectarQue, repeticiones: t.repQue }[modo] };
    }), this.c.modo, function (modo) {
      if (self.c.modo === modo) return;
      self.c.modo = modo;
      guardar(self.c);
      self.pintarModo();
      self.pintarEntrenador();
      var nueva = self.panelModo.querySelector('[data-foco="modo-' + modo + '"]');
      if (nueva) nueva.focus({ focusVisible: true });
    }, { clase: "pestanas-online" });
    tabs.botones.forEach(function (b, i) { b.dataset.foco = "modo-" + MODOS_PESTANA[i]; });
    var pestanas = tabs.el;
    // Gamepad / arrows: down from a tab goes to the first "?" and up from there comes back to the active tab
    // (the tabs and the "?" are in different columns, so the nearest-in-line search skipped them)
    pestanas.addEventListener("keydown", function (e) {
      // Left / right: the tab beside it (they overlap a few pixels because of their slant, and the nearest-element
      // search skipped the next one), and after the last one the tab's "?"; at either end focus stays
      // (not with the gamepad: it does not stop on the tabs, it moves like on any screen)
      if (document.documentElement.classList.contains("modo-mando")) return;
      var flecha = window.__PR_KEYS.flecha(e);
      if ((flecha === "izquierda" || flecha === "derecha") && !self.sala) {
        e.preventDefault();
        var lista = [].slice.call(pestanas.querySelectorAll("[data-foco^='modo-'], [data-foco='ayuda-seccion']"));
        var junto = lista[lista.indexOf(document.activeElement) + (flecha === "derecha" ? 1 : -1)];
        if (junto) junto.focus({ focusVisible: true });
        return;
      }
      if (flecha !== "abajo" || self.sala) return;
      var signo = self.raiz && self.raiz.querySelector(".fila-online .signo-ayuda");
      if (signo) { e.preventDefault(); signo.focus(); }
    });

    this.botonesFila = [];
    // Each tab's help is the "?" at the end of the tab bar, like the SHOP's
    this.subtitulo.textContent = t.subtitulo;
    var cuerpo = this.c.modo === "amigos" ? this.cuerpoAmigos()
      : this.c.modo === "hostear" ? this.cuerpoHostear()
      : this.c.modo === "repeticiones" ? this.cuerpoRepeticiones()
      : this.cuerpoUnirse(this.c.modo === "espectar");
    this.avisar("");
    this.panelModo.replaceChildren(pestanas, cuerpo);
    this.ponerAcciones(this.botonesFila);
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
    f.input.addEventListener("keydown", function (e) { window.__PR_KEYS.principal(e, function () { self.confirmar(); }); });
    this.inputPuerto = f.input;
    return f.label;
  };

  // Room key (c[cual]: "clave" = mine when hosting, "claveInv" = the one I type to enter).
  // It is saved as you type: the open room reads it on the spot (it applies to those who enter from then on).
  // Hidden as dots (someone may be streaming) until SHOW; the choice lasts while the screen is open
  Pantalla.prototype.campoClave = function (cual, alCambiar) {
    var self = this;
    var api = this.api;
    var t = textos();
    var f = this.campo(this.c[cual] || "", { maxlength: CLAVE_MAX, placeholder: t.clavePista, clase: "campo-clave", aria: t.clave });
    // SHOW / HIDE: the game's switch (index.js, __PR_OPCIONES)
    var ver = window.__PR_OPCIONES([{ valor: true, texto: t.mostrarClave }, { valor: false, texto: t.ocultarClave }],
      !!this.verClaves, function (si) {
        self.verClaves = si;
        self.mostrarClaves();
      }, { nombre: t.clave });
    ver.classList.add("ver-clave");
    focoEnOpciones(ver, "ver-clave-" + cual);
    this.mostrarClaves(f.label);
    f.input.addEventListener("input", function () {
      var limpio = f.input.value.replace(/\s/g, "");
      if (limpio !== f.input.value) f.input.value = limpio;
      self.c[cual] = limpio;
      guardar(self.c);
      if (alCambiar) alCambiar(limpio);
    });
    f.input.addEventListener("keydown", function (e) { if (!self.sala) window.__PR_KEYS.principal(e, function () { self.confirmar(); }); });
    return el("span", "clave-con-ver", f.label, ver);
  };

  // IP, ports and friend codes: the key's SHOW / HIDE switch, but shown until HIDE (all of them change together; the
  // choice lasts while the screen is open)
  Pantalla.prototype.conVer = function (label, nombre) {
    var self = this;
    var t = textos();
    label.classList.add("campo-dato");
    var ver = window.__PR_OPCIONES([{ valor: true, texto: t.mostrarClave }, { valor: false, texto: t.ocultarClave }],
      !this.ocultarDatos, function (si) {
        self.ocultarDatos = !si;
        self.mostrarDatos();
      }, { nombre: nombre });
    ver.classList.add("ver-dato");
    focoEnOpciones(ver, "ver-dato-" + nombre);
    label.classList.toggle("clave-oculta", !!this.ocultarDatos);
    return el("span", "clave-con-ver", label, ver);
  };

  // SHOW / HIDE with the gamepad: each half of the switch gets a data-foco (the screen's arrows only go through those)
  function focoEnOpciones(ver, nombre) {
    [].slice.call(ver.children).forEach(function (b, i) { b.dataset.foco = nombre + ":" + i; });
  }

  // A friend's code in a list: as dots while hidden
  Pantalla.prototype.codigoVisible = function (code) {
    return this.ocultarDatos ? String(code).replace(/[^-]/g, "\u2022") : code;
  };

  Pantalla.prototype.mostrarDatos = function () {
    var si = !this.ocultarDatos;
    var self = this;
    if (!this.raiz) return;
    [].slice.call(this.raiz.querySelectorAll(".campo-dato")).forEach(function (c) { c.classList.toggle("clave-oculta", !si); });
    [].slice.call(this.raiz.querySelectorAll("[data-codigo]")).forEach(function (c) { c.textContent = self.codigoVisible(c.dataset.codigo); });
    [].slice.call(this.raiz.querySelectorAll(".ver-dato")).forEach(function (v) {
      [].slice.call(v.children).forEach(function (b, i) {
        var esta = (i === 0) === si;
        b.classList.toggle("sel", esta);
        b.setAttribute("aria-checked", String(esta));
      });
    });
  };

  // Shows or hides every key on screen (fields, their switches, the room's header); with a field, only that one
  Pantalla.prototype.mostrarClaves = function (campo) {
    var si = !!this.verClaves;
    var campos = campo ? [campo] : this.raiz ? [].slice.call(this.raiz.querySelectorAll(".campo-clave")) : [];
    campos.forEach(function (c) { c.classList.toggle("clave-oculta", !si); });
    if (campo) return;
    // The other switches on screen show the same (first SHOW, then HIDE)
    if (this.raiz) [].slice.call(this.raiz.querySelectorAll(".ver-clave")).forEach(function (v) {
      [].slice.call(v.children).forEach(function (b, i) {
        var esta = (i === 0) === si;
        b.classList.toggle("sel", esta);
        b.setAttribute("aria-checked", String(esta));
      });
    });
    if (this.spanClave) this.spanClave.textContent = this.textoClave();
  };

  // The explanation goes in a "?" beside the title, next to the control (it used to be a line below, which took room)
  // Beside the title and not after the control, so the gamepad reaches it going down from the tabs
  Pantalla.prototype.fila = function (titulo, control, nota) {
    var ayuda = nota != null && window.__PR_UI && window.__PR_UI.ayuda ? window.__PR_UI.ayuda(nota, { lado: "abajo", alinear: "izq" }) : null;
    var self = this;
    var signo = ayuda && ayuda.querySelector(".signo-ayuda");
    if (signo) signo.addEventListener("keydown", function (e) {
      if (!window.__PR_KEYS.es(e, "arriba") || document.documentElement.classList.contains("modo-mando") || !self.raiz || self.raiz.querySelector(".fila-online .signo-ayuda") !== signo) return;
      var tab = self.raiz.querySelector('[data-foco="modo-' + self.c.modo + '"]');
      if (tab) { e.preventDefault(); tab.focus(); }
    });
    return el("div", "fila-online", el("span", "ti" + (ayuda ? " ti-ayuda" : ""), titulo, ayuda), control, !ayuda && nota ? el("span", "nota-online", nota) : null);
  };

  // FRIENDS (friends-net.js): the code field to add one (only to MY list) and the list with connected / not; the
  // blocked ones at the end. Choosing a row twice (double click, Enter or A again) opens its chat
  Pantalla.prototype.cuerpoAmigos = function () {
    var self = this;
    var api = this.api;
    var t = textos();
    var A = window.__PR_AMIGOS;

    var codigo = this.campo("", { maxlength: 14, placeholder: t.codigoAmigoPista, clase: "campo-ip", aria: t.codigoAmigo });
    codigo.input.addEventListener("keydown", function (e) { window.__PR_KEYS.principal(e, function () { self.confirmar(); }); });
    this.inputCodigo = codigo.input;

    // ADD only with something that reads as a code (12 letters and numbers, with or without dashes)
    var agregar = api.boton(t.agregar, function () { self.confirmar(); }, { rol: "primario", tecla: "principal" });
    agregar.dataset.foco = "primario";
    var validar = function () { agregar.disabled = !A.normalizeCode(codigo.input.value); };
    codigo.input.addEventListener("input", validar);
    this.validarCodigo = validar;
    validar();

    var lista = el("div", "lista-rep");
    var titulo = el("span", "ti");
    var elegido = null;
    var filas = function () {
      // A blocked friend shows once, as blocked
      var amigos = A.friends().filter(function (f) { return !A.isBlocked(f.pub); }).map(function (f) { return { pub: f.pub, apodo: f.apodo, code: f.code, online: f.online, estado: f.estado, visto: f.visto, bloqueado: false }; });
      var bloq = A.blocked().filter(function (b) { return b.pub && !b.oculto; }).map(function (b) { return { pub: b.pub, apodo: b.apodo, code: b.code, online: false, estado: "off", visto: A.status(b.pub).visto, bloqueado: true }; });
      // Connected first, then by name
      amigos.sort(function (a, b) { return (b.online - a.online) || String(a.apodo).localeCompare(String(b.apodo)); });
      return amigos.concat(bloq);
    };
    var sel = function () { return filas().filter(function (f) { return f.pub === elegido; })[0] || null; };
    // OPEN CHAT; on a blocked one it is UNBLOCK
    var abrirChat = function (f) {
      if (!f) return;
      if (f.bloqueado) {
        A.unblock(f.pub);
        if (window.__PR_CHAT) window.__PR_CHAT.lineaBloqueo(f.pub, false);
        elegido = null;
        pintar();
        return;
      }
      if (window.__PR_CHAT) window.__PR_CHAT.abrir(f.pub);
    };
    var chat = api.boton(t.abrirConversacion, function () { abrirChat(sel()); }, { tecla: "red.conversacion", clase: "config-online" });
    chat.dataset.foco = "amigo-chat";
    var borrar = api.boton(t.eliminar, borrarConfirmado(function () { return borrar; }, function () { var f = sel(); return f ? f.pub : null; }, function () {
      var f = sel();
      if (!f) return;
      // A blocked one stays blocked (SETUP › BLOCKED USERS undoes it)
      A.remove(f.pub);
      if (f.bloqueado) A.hide(f.pub);
      elegido = null;
      pintar();
      self.inputCodigo.focus();
    }), { tecla: "borrar", clase: "config-online" });
    borrar.dataset.foco = "amigo-borrar";
    // BLOCK is in the chat's menu; a blocked one is unblocked here with OPEN CHAT (UNBLOCK)
    this.botonesFila = [agregar, chat, borrar];

    var estadoTexto = function (f) {
      if (f.bloqueado) return t.amigoBloqueado;
      if (!f.online) return t.amigoDesconectado;
      return f.estado === "combate" ? t.amigoEnCombate : f.estado === "sala" ? t.amigoEnSala : t.amigoConectado;
    };
    var ponerBotones = function () {
      var f = sel();
      chat.disabled = !f;
      borrar.disabled = !f;
      var etq = chat.querySelector(".texto-btn");
      var nuevo = f && f.bloqueado ? t.desbloquear : t.abrirConversacion;
      if (etq && etq.textContent !== nuevo) { etq.textContent = nuevo; delete chat.dataset.encajeHecho; api.formar(chat); }
      lista.querySelectorAll(".fila-rep").forEach(function (b) {
        var si = b.dataset.amigo === elegido;
        b.classList.toggle("elegida", si);
        b.setAttribute("aria-pressed", String(si));
      });
    };
    var pintar = function () {
      var todas = filas();
      titulo.textContent = t.tituloAmigos(todas.filter(function (f) { return !f.bloqueado; }).length);
      if (!sel()) elegido = null;
      if (!todas.length) {
        lista.replaceChildren(el("p", "nota-online", t.sinAmigos));
        ponerBotones();
        return;
      }
      var foco = document.activeElement && lista.contains(document.activeElement) ? document.activeElement.dataset.amigo : null;
      lista.replaceChildren.apply(lista, todas.map(function (f) {
        // Below the name, like a saved room: the date (here, last seen connected), or a note if never seen
        var code = el("small", "info-rep", f.visto ? window.PR_IDIOMA.fecha(f.visto, "diaHora") : t.nuncaVisto);
        var fila = el("button", "fila-rep",
          el("span", "cabeza-rep", el("b", "nombres-rep", String(f.apodo || self.codigoVisible(f.code)))), code);
        fila.type = "button";
        fila.dataset.foco = "amigo-" + f.code;
        fila.dataset.amigo = f.pub;
        fila.setAttribute("data-forma", "/16 /16");
        fila.addEventListener("click", function () {
          if (elegido === f.pub) { abrirChat(f); return; }
          elegido = f.pub;
          ponerBotones();
        });
        fila.addEventListener("dblclick", function () { abrirChat(f); });
        var marca = el("span", "marca " + (f.online ? "sala-online" : "sala-offline"), estadoTexto(f));
        marca.dataset.forma = "/ /";
        marca.addEventListener("click", function () { fila.click(); });
        return el("div", "caja", fila, marca);
      }));
      ponerBotones();
      if (lista.isConnected) api.formar(lista);
      if (foco) {
        var vuelta = lista.querySelector('[data-amigo="' + foco + '"]');
        if (vuelta) vuelta.focus({ preventScroll: true });
      }
    };
    this.pintarAmigos = pintar;
    // Live: presence and list changes repaint while the tab is on screen
    if (this.quitarAmigos) this.quitarAmigos();
    var quitar = A.on(function (e) {
      if (!lista.isConnected) { quitar(); return; }
      if (e.t === "presence" || e.t === "friends") pintar();
    });
    this.quitarAmigos = quitar;
    pintar();

    return el("div", "cuerpo-modo-online",
      this.fila(t.codigoAmigo, this.conVer(codigo.label, t.codigoAmigo), t.codigoAmigoNota),
      titulo,
      marco(el("div", "marco-rep", lista)));
  };

  // ADD: looks the code up on the relays (a few seconds) and adds it to MY friends
  Pantalla.prototype.agregarAmigo = function () {
    var self = this;
    var t = textos();
    var A = window.__PR_AMIGOS;
    var texto = this.inputCodigo ? this.inputCodigo.value : "";
    if (!A.normalizeCode(texto)) { this.avisar(t.codigoInvalido, true); if (this.inputCodigo) this.inputCodigo.focus(); return; }
    if (this.buscandoAmigo) return;
    this.buscandoAmigo = true;
    this.avisar(t.buscandoAmigo);
    A.add(texto).then(function (r) {
      self.buscandoAmigo = false;
      if (r.ok) {
        if (self.inputCodigo) { self.inputCodigo.value = ""; if (self.validarCodigo) self.validarCodigo(); }
        self.avisar(t.amigoAgregado(String(r.friend.apodo || A.codeOf(r.friend.pub))));
      } else {
        self.avisar(r.error === "propio" ? t.codigoPropio
          : r.error === "yaEsta" ? t.codigoYaEsta(String(r.friend.apodo || A.codeOf(r.friend.pub)))
          : r.error === "noEncontrado" ? t.codigoNoEncontrado : t.codigoInvalido, true);
      }
      if (self.pintarAmigos) self.pintarAmigos();
    });
  };

  Pantalla.prototype.cuerpoHostear = function () {
    var self = this;
    var api = this.api;
    var t = textos();

    var accion = api.boton(t.hostearAccion, function () { self.confirmar(); }, { rol: "primario", tecla: "principal" });
    accion.dataset.foco = "primario";
    this.botonesFila = [accion, this.botonConfigurar()];

    this.resumen = el("div", "resumen-online");
    this.pintarResumen();

    return el("div", "cuerpo-modo-online",
      this.fila(t.puerto, this.conVer(this.campoPuerto(), t.puerto), t.firewall),
      this.fila(t.clave, this.campoClave("clave"), t.claveNota),
      el("span", "ti", t.resumen),
      this.resumen);
  };

  // SETUP (C): one box with the room's three tabs (RULES, MECHANICS, BANNED)
  Pantalla.prototype.botonConfigurar = function () {
    var self = this;
    var b = this.api.boton(textos().configurar, function () { self.modalConfigurar(); }, { tecla: "hub.configurar", clase: "config-online" });
    b.dataset.foco = "configurar";
    return b;
  };

  // The action row's buttons (empty: no row)
  Pantalla.prototype.ponerAcciones = function (botones) {
    if (!this.acciones) return;
    this.acciones.replaceChildren.apply(this.acciones, botones.filter(Boolean));
    this.acciones.hidden = !this.acciones.children.length;
    if (this.raiz && this.raiz.isConnected) this.api.formar(this.acciones);
  };

  // TEAM: opens the game's team editor and returns here (the screen stays as it was)
  Pantalla.prototype.botonEquipo = function () {
    var self = this;
    var b = this.api.boton(textos().equipoBtn, function () { self.editarEquipo(); }, { chico: true, clase: "editar-ficha", tecla: "editarEquipo" });
    b.dataset.foco = "equipo";
    var motivo = this.equipoBloqueo();
    if (motivo) b.setAttribute("aria-disabled", "true");
    return b;
  };

  // Text explaining why the team cannot be edited now (empty = it can). Same rules as the rest of the
  // game: in the middle of a gym or an event the team is fixed. In the room it can change until the battle
  // starts; the guest, only while not READY (the host checked the team when they gave it).
  Pantalla.prototype.equipoBloqueo = function () {
    var t = textos();
    var s = this.sala;
    if (s && s.empezando) return t.combateProximo;
    if (s && !s.host && !s.espectador && s.yoListo) return t.equipoEnSala;
    if (this.api.equipoFijo && this.api.equipoFijo()) return t.equipoFijo;
    return "";
  };

  // In the room: the host repaints (its team is checked again and the others see its pokéballs); the guest
  // sends the new team to the host, who checks it like on entering
  Pantalla.prototype.equipoCambiado = function () {
    var s = this.sala;
    if (!s || s.espectador || !this.red) return;
    if (s.host) { this.enviarSala(); return; } // its repaint also tells the spectators
    this.red.enviar({ t: "equipo", equipo: this.miMiembros() });
    this.pintarSala();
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
        self.equipoCambiado();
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
    ip.input.addEventListener("keydown", function (e) { window.__PR_KEYS.principal(e, function () { self.confirmar(); }); });
    this.inputIp = ip.input;

    var accion = api.boton(espectar ? t.espectarAccion : t.unirseAccion, function () { self.confirmar(); }, { rol: "primario", tecla: "principal" });
    accion.dataset.foco = "primario";

    var puerto = this.campoPuerto();
    var clave = this.campoClave("claveInv");
    var claveInput = clave.querySelector("input");

    // Saved rooms: choosing one fills the three fields; typing an ip and port that match one chooses it
    var rooms = readRooms();
    var lista = el("div", "lista-rep");
    var titulo = el("span", "ti", t.tituloSalas(rooms.length));
    var chosen = null;
    var keyOf = roomKey;
    // ONLINE / OFFLINE per room (the replays' tag), from comprobarSalas
    var online = this.online;
    var showStatus = function () {
      lista.querySelectorAll(".marca[data-sala]").forEach(function (m) {
        var v = online[m.dataset.sala];
        m.classList.toggle("sin-dato", v === undefined);
        m.textContent = v ? t.salaOnline : t.salaOffline;
        m.classList.toggle("sala-online", v === true);
        m.classList.toggle("sala-offline", v === false);
        // ONLINE and OFFLINE differ in width: the cut corners are drawn again for the new size
        api.formar(m);
      });
    };
    this.alComprobar = function () { if (lista.isConnected) showStatus(); };
    var borrar = api.boton(t.eliminar, borrarConfirmado(function () { return borrar; }, function () { return chosen || null; }, function () {
      if (!chosen) return;
      var k = chosen;
      rooms = rooms.filter(function (r) { return keyOf(r) !== k; });
      writeRooms(rooms);
      chosen = null;
      self.amigoElegido = null;
      paint();
      self.inputIp.focus();
    }), { tecla: "borrar", clase: "config-online" });
    borrar.dataset.foco = "sala-borrar";
    var comprobar = api.boton(t.comprobar, function () { self.comprobarSalas(); }, { tecla: "red.comprobar", clase: "config-online" });
    comprobar.dataset.foco = "salas-comprobar";
    this.botonesFila = [accion, borrar, comprobar];
    var mark = function () {
      borrar.disabled = !chosen;
      comprobar.disabled = !rooms.length;
      lista.querySelectorAll(".fila-rep").forEach(function (f) {
        var si = f.dataset.sala === chosen;
        f.classList.toggle("elegida", si);
        f.setAttribute("aria-pressed", String(si));
      });
    };
    var matchFields = function () {
      var ipv = self.inputIp.value.trim();
      var portv = parseInt(self.inputPuerto.value, 10);
      var hit = rooms.filter(function (r) { return sameRoom(r, ipv, portv); })[0];
      // A chosen friend without an address stays chosen while the fields are empty
      if (!hit && !ipv && self.amigoElegido && chosen === "amigo:" + self.amigoElegido) { mark(); return; }
      chosen = hit ? keyOf(hit) : null;
      self.amigoElegido = hit && hit.amigo || null;
      mark();
    };
    var paint = function () {
      titulo.textContent = t.tituloSalas(rooms.length);
      if (!rooms.length) {
        lista.replaceChildren(el("p", "nota-online", t.sinSalas));
        mark();
        return;
      }
      lista.replaceChildren.apply(lista, rooms.map(function (r, i) {
        var cuando = window.PR_IDIOMA.fecha(r.date, "diaHora");
        // A lock after the address if the room had a key
        var candado = r.key && api.icono ? el("span", "candado-sala", api.icono("candado", 1)) : null;
        if (candado) { candado.setAttribute("role", "img"); candado.setAttribute("aria-label", t.clave); }
        // Only the name (a friend's, the one heard now; until their presence arrives, the one saved) and the date:
        // no address or code on screen (recordings)
        var A = window.__PR_AMIGOS;
        var oido = r.amigo && A ? A.nameOf(r.amigo) : "";
        var titulo = String((r.amigo && oido && oido !== A.codeOf(r.amigo) ? oido : r.host) || "?");
        var fila = el("button", "fila-rep",
          el("span", "cabeza-rep", el("b", "nombres-rep", titulo), candado),
          el("small", "info-rep", cuando));
        var marca = el("span", "marca sin-dato", t.salaOffline);
        marca.dataset.forma = "/ /";
        marca.dataset.sala = keyOf(r);
        marca.addEventListener("click", function () { fila.click(); });
        fila.type = "button";
        fila.dataset.foco = "sala-" + i;
        fila.dataset.sala = keyOf(r);
        fila.setAttribute("data-forma", "/16 /16");
        fila.addEventListener("click", function () {
          chosen = keyOf(r);
          self.amigoElegido = r.amigo || null;
          // Only a friend (never on the local network): the fields stay empty
          if (!r.ip) { self.inputIp.value = ""; claveInput.value = ""; mark(); return; }
          self.inputIp.value = r.ip;
          self.inputPuerto.value = String(r.port);
          claveInput.value = r.key || "";
          self.c.ip = r.ip;
          self.c.puerto = r.port;
          self.c.claveInv = r.key || "";
          guardar(self.c);
          mark();
        });
        return el("div", "caja", fila, marca);
      }));
      mark();
      showStatus();
      if (lista.isConnected) api.formar(lista);
    };
    ip.input.addEventListener("input", matchFields);
    this.inputPuerto.addEventListener("input", matchFields);
    paint();
    matchFields();

    return el("div", "cuerpo-modo-online",
      this.fila(t.ip, this.conVer(ip.label, t.ip), t.ipNota),
      this.fila(t.puerto, this.conVer(puerto, t.puerto), t.puertoNotaInv),
      this.fila(t.clave, clave, t.claveNotaInv),
      titulo,
      marco(el("div", "marco-rep", lista)));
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
      par(t.modo, etiqueta(t.modos, r.modo || "1v1")),
      par(t.velocidad, etiqueta(t.velocidades, r.velocidad)),
      par(t.reducir, etiqueta(t.niveles, r.reducir)),
      par(t.nivel, r.nivel === "estandar" ? t.estandar : t.nivelN(r.nivel)),
      par(t.cantidad, cantidadFija(r) ? String(cantidadFija(r)) : t.cantEquipo),
      par(t.mecanicas, prohibidas.length ? prohibidas.join(" · ") : t.todoPermitido),
      par(t.banlist, n ? t.baneados(n) : t.ninguno)];
    // In the room (with the chat beside it) the summary is narrower: 3 columns, BANNED above MECHANICS
    if (this.resumen.classList.contains("compacto")) {
      celdas.splice(5, 2, celdas[6], celdas[5]);
      this.resumen.replaceChildren.apply(this.resumen, celdas);
      return;
    }
    // HOST tab: two boxes, the five settings in equal columns and, apart, MECHANICS and BANNED. There is room:
    // BANNED shows the names (Pokédex order) and, if they do not fit, "AND N MORE"
    var extra = marco(el("div", "resumen-extra", celdas[5], celdas[6]));
    this.resumen.replaceChildren(
      marco(el("div", "resumen-tabla", celdas[0], celdas[1], celdas[2], celdas[3], celdas[4])), extra);
    var self = this;
    var nombres = this.ordenDex(this.baneados().slice()).map(function (k) { return self.nombreBan(k); });
    if (!nombres.length) return;
    var valor = celdas[6].querySelector("b");
    var poner = function (cuantos) {
      valor.textContent = nombres.slice(0, cuantos).join(" · ") + (cuantos < nombres.length ? " · " + t.yMas(nombres.length - cuantos) : "");
    };
    poner(nombres.length);
    // Measured once on screen: one name less each time until it fits in the box
    requestAnimationFrame(function () {
      if (!extra.isConnected) return;
      var tope = extra.getBoundingClientRect().bottom - 10;
      for (var n = nombres.length; n > 0 && valor.getBoundingClientRect().bottom > tope; n--) poner(n - 1);
    });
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
    // CHATS off (SETTINGS > MULTIPLAYER): the box shows the room's lines but nothing can be sent
    var habla = !window.__PR_AMIGOS || window.__PR_AMIGOS.chats();
    var enviar = function () {
      var texto = limpiarTexto(campo.input.value);
      if (!habla || !texto || !self.red || self.sala !== s) return;
      campo.input.value = "";
      if (s.host) self.chatDifundir("host", self.api.apodo(), texto);
      else self.red.enviar({ t: "chat", texto: texto });
      campo.input.focus({ preventScroll: true });
    };
    campo.input.addEventListener("keydown", function (e) {
      if (window.__PR_KEYS.principal(e, enviar)) e.stopPropagation();
    });
    var boton = this.api.boton(t.chatEnviar, enviar, { chico: true, clase: "chat-enviar" });
    boton.dataset.foco = "chat-enviar";
    if (!habla) { campo.input.disabled = true; boton.disabled = true; campo.input.placeholder = textos().chatApagado; }
    var caja = marco(el("div", "chat-online", msgs, el("div", "chat-fila", campo.label, boton)));
    caja.setAttribute("role", "group");
    caja.setAttribute("aria-label", t.chat);
    s.cajaChat = { el: caja, msgs: msgs, input: campo.input };
    return s.cajaChat;
  };

  // A new line in the box (on screen only: the history is lost on leaving the room)
  Pantalla.prototype.chatAgregar = function (rol, quien, texto, cuenta) {
    // CHATS off (SETTINGS > MULTIPLAYER): nothing is received either (a host still passes them on to the others)
    if (!this.sala || window.__PR_AMIGOS && !window.__PR_AMIGOS.chats()) return;
    var c = this.cajaChat();
    var abajo = c.msgs.scrollHeight - c.msgs.scrollTop - c.msgs.clientHeight < 28;
    var linea = el("div", "msg-chat", el("b", "nick-chat rol-" + rol, textos().rotulo(quien)), " " + texto);
    if (cuenta) linea.dataset.cuenta = cuenta;
    c.msgs.appendChild(linea);
    while (c.msgs.childNodes.length > CHAT_HISTORIA) c.msgs.removeChild(c.msgs.firstChild);
    if (abajo || rol === "host") c.msgs.scrollTop = c.msgs.scrollHeight;
  };

  // Host: shows it and sends it to all the others
  Pantalla.prototype.chatDifundir = function (rol, quien, texto, cuenta) {
    var s = this.sala;
    if (!s || !s.host || !this.red) return;
    this.chatAgregar(rol, quien, texto);
    this.red.enviar({ t: "chat", rol: rol, quien: quien, texto: texto, cuenta: cuenta || "" });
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
    this.chatDifundir(rol, quien, texto, rol === "esp" ? e.cuenta : "");
  };

  // Guest / spectator: what the host distributed arrived
  Pantalla.prototype.chatRecibido = function (m) {
    var texto = limpiarTexto(m.texto);
    if (!texto) return;
    var rol = m.rol === "guest" || m.rol === "esp" ? m.rol : "host";
    var cuenta = rol === "esp" ? String(m.cuenta || "").slice(0, 32) : "";
    // A spectator I blocked: their lines do not show
    if (cuenta && this.bloqueado(cuenta)) return;
    this.chatAgregar(rol, String(m.quien || "?").slice(0, 24), texto, cuenta);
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
    if (this.c.modo === "amigos") { this.agregarAmigo(); return; }
    // JOIN / SPECTATE a friend without an address: only through the friend
    if (this.c.modo !== "hostear" && this.amigoElegido && !(this.inputIp && this.inputIp.value.trim())) { this.conectar({ amigo: this.amigoElegido }); return; }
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
    // With the chosen friend too: the local network first, then the friend
    this.conectar(this.c.modo !== "hostear" && this.amigoElegido ? { amigo: this.amigoElegido, conIp: true } : null);
  };

  // ---- Modals (same rows as SETTINGS) --------------------------------------------------

  Pantalla.prototype.filaAjuste = function (nombre, que, control) {
    return el("div", "fila-ajuste", el("div", "texto-ajuste", el("b", null, nombre), el("span", null, que)), control);
  };

  // Several options and only one chosen: the game's option switch (index.js, __PR_OPCIONES)
  Pantalla.prototype.opciones = function (ids, nombres, actual, elegir) {
    return window.__PR_OPCIONES(ids.map(function (id) { return { valor: id, texto: nombres[id] }; }), actual(), elegir);
  };

  // Two options (true / false) with their own texts: the same switch
  Pantalla.prototype.interruptor = function (actual, elegir, si, no) {
    return window.__PR_OPCIONES([{ valor: true, texto: si }, { valor: false, texto: no }], !!actual(), elegir);
  };

  Pantalla.prototype.cambio = function () {
    // With SETUP open the changes wait for ACCEPT (modalConfigurar)
    if (this.borrador) return;
    guardar(this.c);
    if (this.resumen && this.resumen.isConnected) this.pintarResumen();
    if (this.pintarFigura) this.pintarFigura(); // the card follows the rules
    // With the room open, the one who joins receives the new rules
    if (this.sala && this.sala.host) this.enviarSala();
  };

  // SETUP: RULES, MECHANICS, BANNED POKÉMON and BLOCKED USERS as tabs of one box (Q / E), with the same tab bar
  // as SETTINGS (settings-tabs.js). Without it, all in a row
  // What is touched in the box is only applied with ACCEPT; CLOSE (ESC, or a click outside) puts back what there was
  Pantalla.prototype.modalConfigurar = function () {
    var self = this;
    var t = textos();
    var copia = function (x) { return JSON.parse(JSON.stringify(x)); };
    var antes = { reglas: copia(this.c.reglas), mecanicas: copia(this.c.mecanicas), baneados: copia(this.baneados()), bloqueados: copia(this.c.bloqueados || []) };
    this.borrador = true;
    var grupos = [this.filasReglas(), this.filasMecanicas(), this.filasBanlist(), this.filasBloqueados()];
    var cuadro = null;
    var aceptar = this.api.boton(t.aceptar, function () {
      self.borrador = false;
      if (self.alAceptarBloqueos) self.alAceptarBloqueos();
      self.cambio();
      if (cuadro) cuadro.cerrar();
    }, { rol: "primario", tecla: "principal" });
    cuadro = this.api.modal(this.raiz, {
      titulo: t.titulo,
      clase: "cuadro-ajustes cuadro-online",
      cuerpo: [].concat.apply([], grupos),
      acciones: [aceptar],
      alCerrar: function () {
        if (!self.borrador) return;
        self.borrador = false;
        self.c.reglas = antes.reglas;
        self.c.mecanicas = antes.mecanicas;
        self.c.baneados = antes.baneados;
        self.c.bloqueados = antes.bloqueados;
      },
    });
    var P = window.__PR_AJUSTES_PESTANAS;
    if (P && cuadro && cuadro.el) {
      this.memoriaPestanas = this.memoriaPestanas || { i: 0 };
      P.pestanas(cuadro.el, cuadro.el.querySelector(".cuerpo-cuadro"), [t.reglas, t.mecanicas, t.banlistTab, t.bloqueadosTab], grupos, this.memoriaPestanas);
    }
  };

  Pantalla.prototype.filasReglas = function () {
    var self = this;
    var t = textos();
    var r = this.c.reglas;
    var R = window.__PR_REGLAS_JUEGO || {};
    var velocidades = R.velocidades || ["rapida", "normal", "lenta"];
    var niveles = R.niveles || ["deshabilitado", "normal", "alta"];
    return [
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
    ];
  };

  // BLOCKED USERS: like BANNED POKÉMON beside it (search, RESET, chips). Every blocked user is a chip with their
  // username, in white; tapping one marks it in red, and ACCEPT takes the red ones out of the list (unblocks them)
  Pantalla.prototype.filasBloqueados = function () {
    var self = this;
    var api = this.api;
    var t = textos();
    // All the blocked ones, however they were blocked (friends-net.js); the marked ones are unblocked on ACCEPT
    var A = this.bloqueos();
    var todos = (A ? A.blocked() : []).map(function (b) { return { cuenta: b.code, apodo: b.apodo || b.code, pub: b.pub }; });
    var marcados = {};
    this.alAceptarBloqueos = function () {
      todos.forEach(function (x) {
        if (!marcados[x.cuenta]) return;
        A.unblock(x.cuenta);
        if (x.pub && window.__PR_CHAT) window.__PR_CHAT.lineaBloqueo(x.pub, false);
      });
    };

    var buscador = this.campo("", { maxlength: 24, placeholder: t.buscarUsuario, clase: "campo-busqueda", aria: t.buscarUsuario });
    var lista = el("div", "lista-banlist");
    var nota = el("p", "nota-online");
    var titulo = el("span", "ti", t.bloqueadosTitulo);

    var pintar = function () {
      var q = buscador.input.value.trim().toLowerCase();
      var visibles = todos.filter(function (b) { return !q || String(b.apodo || "").toLowerCase().indexOf(q) >= 0; });
      titulo.textContent = (q ? t.resultados : t.bloqueadosTitulo) + " (" + visibles.length + ")";
      nota.textContent = !todos.length ? t.sinBloqueados : visibles.length ? t.tocaDesbloquear : t.sinUsuarios;
      var antes = posFoco(lista);
      lista.replaceChildren.apply(lista, visibles.map(function (b) {
        var on = !!marcados[b.cuenta];
        var ficha = api.boton(String(b.apodo || "—").toUpperCase(), function () {
          if (marcados[b.cuenta]) delete marcados[b.cuenta]; else marcados[b.cuenta] = true;
          // What ACCEPT will keep: the ones not marked
          self.cambio();
          pintar();
        }, { chico: true, clase: "interruptor ficha-ban" + (on ? " prendido" : "") });
        ficha.setAttribute("aria-pressed", String(on));
        return ficha;
      }));
      if (lista.isConnected) api.formar(lista);
      volverFoco(lista, antes);
    };
    buscador.input.addEventListener("input", pintar);
    pintar();

    // RESET: empties the search (the whole list again)
    var restablecer = api.boton(t.restablecer, function () {
      buscador.input.value = "";
      pintar();
      buscador.input.focus();
    }, { chico: true, clase: "restablecer-online" });

    return [
        el("div", "barra-banlist", buscador.label, restablecer),
        el("div", "cab-banlist", titulo, nota),
        lista,
    ];
  };

  Pantalla.prototype.filasMecanicas = function () {
    var self = this;
    var t = textos();
    var m = this.c.mecanicas;
    // true = banned: the switch says BANNED / ALLOWED
    var fila = function (clave, nombre, que) {
      return self.filaAjuste(nombre, que, self.interruptor(
        function () { return m[clave]; }, function (v) { m[clave] = v; self.cambio(); }, t.prohibida, t.permitida));
    };
    return [
        fila("mega", t.mega, t.megaQue),
        fila("dinamax", t.dinamax, t.dinamaxQue),
        fila("tera", t.tera, t.teraQue),
        fila("z", t.z, t.zQue),
        fila("objetos", t.objetos, t.objetosQue),
        fila("ev", t.ev, t.evQue),
    ];
  };

  // Pokédex order for the banned list: forms keep the number in the last 3 digits (2145 = Galarian Zapdos), so
  // base number first and then the form, each form next to its species
  Pantalla.prototype.ordenDex = function (keys) {
    var manifest = (this.api.manifest && this.api.manifest.pokemon) || {};
    var dex = function (k) { var d = manifest[k] && manifest[k].dex; return typeof d === "number" ? d : 9999; };
    return keys.sort(function (a, b) { return (dex(a) % 1000) - (dex(b) % 1000) || dex(a) - dex(b); });
  };
  // Name with the region of a regional form, like the Atlas: "ZAPDOS (GALAR)"
  Pantalla.prototype.nombreBan = function (k) {
    return String(this.api.nombreRegional(k)).toUpperCase();
  };

  Pantalla.prototype.filasBanlist = function () {
    var self = this;
    var api = this.api;
    var t = textos();
    var manifest = (api.manifest && api.manifest.pokemon) || {};
    var todas = this.ordenDex(Object.keys(manifest));
    var baneados = this.baneados();

    var buscador = this.campo("", { maxlength: 20, placeholder: t.buscar, clase: "campo-busqueda", aria: t.buscar });
    var lista = el("div", "lista-banlist");
    var nota = el("p", "nota-online");
    var titulo = el("span", "ti", t.baneadosTitulo);

    var etiqueta = function (k) {
      var dex = manifest[k] && manifest[k].dex;
      // Forms, Megas and Gigantamax keep the Pokédex number in the last 3 digits (2078 = Galarian Rapidash)
      return (typeof dex === "number" ? "#" + String(dex % 1000).padStart(3, "0") + " " : "") + self.nombreBan(k);
    };
    var pintar = function () {
      var q = buscador.input.value.trim().toLowerCase().replace(/^#/, "");
      // The search is a filter: empty, every Pokémon (the banned ones in red)
      var visibles = todas.filter(function (k) {
        if (!q) return true;
        var dex = manifest[k] && manifest[k].dex;
        return self.nombreBan(k).toLowerCase().indexOf(q) >= 0 || (dex && String(dex % 1000).indexOf(q) === 0);
      });
      titulo.textContent = q ? t.resultados + " (" + visibles.length + ")" : t.baneadosTitulo + " (" + baneados.length + ")";
      nota.textContent = visibles.length ? t.tocaVetar : t.sinResultados;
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

    // RESET: empties the search (the whole list again)
    var restablecer = api.boton(t.restablecer, function () {
      buscador.input.value = "";
      pintar();
      buscador.input.focus();
    }, { chico: true, clase: "restablecer-online" });
    // DOWN from RESET: to the closest chip of the list's first row, even if none is right under it (with a single
    // result on the left the spatial navigation skipped the list and went to CLOSE)
    restablecer.addEventListener("keydown", function (e) {
      if (!window.__PR_KEYS.es(e, "abajo")) return;
      var fichas = Array.prototype.slice.call(lista.querySelectorAll("button"));
      if (!fichas.length) return;
      var arriba = fichas[0].getBoundingClientRect().top;
      var r = restablecer.getBoundingClientRect(), medio = r.left + r.width / 2;
      var mejor = null, dist = Infinity;
      fichas.forEach(function (f) {
        var b = f.getBoundingClientRect();
        if (Math.abs(b.top - arriba) > 2) return;
        var d = Math.abs(b.left + b.width / 2 - medio);
        if (d < dist) { dist = d; mejor = f; }
      });
      e.preventDefault();
      e.stopPropagation();
      mejor.focus();
    });

    return [
        el("div", "barra-banlist", buscador.label, restablecer),
        el("div", "cab-banlist", titulo, nota),
        lista,
    ];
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
      return { key: m.key, nivel: m.nivel };
    });
  };

  // The guest's two rolls, only if they are trainers that exist
  Pantalla.prototype.sorteadosValidos = function (lista) {
    var todos = this.todosLosEntrenadores();
    if (!Array.isArray(lista)) return null;
    var ok = lista.slice(0, 2).filter(function (id) { return typeof id === "string" && todos.indexOf(id) !== -1; });
    return ok.length === 2 ? ok : null;
  };

  Pantalla.prototype.perfil = function () {
    var p = { apodo: this.api.apodo(), entrenador: this.c.entrenador, entrenador2: this.c.entrenador2, p2: this.p2Local(), pokemon: this.miEquipo().length };
    // The host does not press READY: its card says READY when its team meets the room's rules (same as on its screen)
    if (this.sala && this.sala.host) {
      p.listo = this.miEquipo().length > 0 && !this.misProblemas(this.reglasSala()).length;
      p.cuenta = this.api.codigo ? this.api.codigo() : "";
    }
    return p;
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

  // What stops a team according to the room rules: too few Pokémon or a banned one. Banned items do not: they stay
  // out of the fight (limpiarEquipo)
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
      if (ban.indexOf(m.key) >= 0) malos.push(String(api.nombre(m.key)).toUpperCase());
    });
    return malos;
  };

  // Fields a team member may carry over the network (anything else is dropped: it could be an edited copy of the game)
  var CAMPOS_MIEMBRO = ["key", "nivel", "movimientos", "shiny", "equipable", "baya", "pasiva", "slot", "ev", "naturaleza"];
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
        // The game's own rule too (MissingNo. learns what any other Pokémon learns: its manifest list falls behind)
        var reglas = window.__PR_REGLAS;
        if (reglas && reglas.legalesDe) reglas.legalesDe(m.key).concat(reglas.basicosDe ? reglas.basicosDe(m.key) : []).forEach(function (k) { aprende[k] = 1; });
        var hayLista = Object.keys(aprende).length > 0;
        m.movimientos.forEach(function (id) {
          if (typeof id !== "string" || !(id in movs) || (hayLista && !aprende[id])) mal = true;
        });
        if (m.pasiva != null) {
          var permitidas = pas.especies && pas.especies[String(p.dex)];
          if (typeof m.pasiva !== "string" || !pas.pasivas || !(m.pasiva in pas.pasivas)) mal = true;
          else if (permitidas && p.dex !== 1000 && Object.keys(permitidas).every(function (s) { return permitidas[s] !== m.pasiva; })) mal = true;
        }
        // Items: each one must exist and fit its slot, by the game's own table (local-server.js); the berry slot
        // also takes crystals and consumables, and MissingNo. any item in both
        var cabe = window.__PR_EQUIPO && window.__PR_EQUIPO.objetoValido;
        if (m.equipable != null && !(Number.isInteger(m.equipable) && (!cabe || cabe("equipable", m.equipable, p.dex)))) mal = true;
        if (m.baya != null && !(Number.isInteger(m.baya) && (!cabe || cabe("baya", m.baya, p.dex)))) mal = true;
        var juntos = window.__PR_EQUIPO && window.__PR_EQUIPO.objetosJuntos;
        if (juntos && !juntos(m.equipable, m.baya)) mal = true;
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
      // Nobody with an item the room bans
      if (host.concat(guest).some(function (m) { return bannedItem(m.equipable, sala.mecanicas) || bannedItem(m.baya, sala.mecanicas); })) return t.partidaInvalida;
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
    } catch (e) { window.PR_CONSOLA.warn("redNoComprobar", null, e); }
    return null;
  };

  Pantalla.prototype.cerrarRed = function () {
    var r = this.red;
    this.red = null;
    if (r) r.cerrar();
  };

  // ---- Back to the same room after a battle ------------------------------------------------------------
  // Each PC gets here when it closes its own result: the host opens the room again, and the rival and the spectators
  // keep calling until it is open (the host may still be in the battle). LEAVE stops it.
  var roomToReturn = null; // set when a battle ends (lanzar), used by the next NETWORK BATTLE screen (mostrar)
  var BACK_FRESH_MS = 15000;
  var BACK_LIMIT_MS = 90000; // without finding the host at all
  var BACK_HOST_MS = 10000; // the port of the battle's own room may take a moment to be free
  var BACK_EVERY_MS = 1500;
  var BACK_FRIEND_MS = 5000; // a call to a friend costs more

  Pantalla.prototype.returnToRoom = function (back) {
    this.c.modo = back.modo;
    this.pintarModo();
    this.pintarEntrenador();
    back.until = Date.now() + (back.host ? BACK_HOST_MS : BACK_LIMIT_MS);
    this.conectar(back.host ? { back: back } : { back: back, amigo: back.amigo, conIp: back.conIp, watchIfFull: back.watchIfFull });
  };

  // The room is not open yet: try again in a moment. false: not on the way back, or too long without the host
  Pantalla.prototype.retryReturn = function () {
    var self = this;
    var s = this.sala;
    var back = s && s.back;
    if (!back || Date.now() > back.until) return false;
    this.cerrarRed();
    s.conectado = false;
    clearTimeout(s.retry);
    s.retry = setTimeout(function () {
      if (self.sala !== s || !self.raiz || !self.raiz.isConnected) return;
      self.conectar({ back: back, amigo: back.amigo, conIp: back.conIp, watchIfFull: back.watchIfFull });
    }, back.amigo && !back.conIp ? BACK_FRIEND_MS : back.host ? 500 : BACK_EVERY_MS);
    return true;
  };

  // Hosting always takes the local network and friends (__PR_RED.alojar). amigos (optional): { invitar: pub } invites
  // them once the room is open; { amigo: pub } joins theirs through the friend, { amigo, conIp } the local network first;
  // watchIfFull: with the rival's place taken it goes in as a spectator
  Pantalla.prototype.conectar = function (amigos) {
    var self = this;
    var t = textos();
    var host = this.c.modo === "hostear";
    if (!window.__PR_RED) { this.avisar(t.errorSinRele, true); return; }
    this.cerrarRed();
    var amigo = amigos && amigos.amigo || null;
    var back = amigos && amigos.back || null;
    var sala = { host: host, back: back, espectador: this.c.modo === "espectar" || !!(back && back.espectador), espectadores: [], ips: [], otro: null, yoListo: false, reglas: null, conectado: false,
      ip: host ? "127.0.0.1" : amigo && !amigos.conIp ? "" : this.c.ip, puerto: amigo && !amigos.conIp ? 0 : this.c.puerto, empezando: false,
      amigo: amigo, invitar: amigos && amigos.invitar || null, watchIfFull: !!(amigos && amigos.watchIfFull) };
    this.sala = sala;
    if (back && !host) this.pintarSala(); // the room itself, waiting, with its LEAVE
    else this.avisar(t.conectando, false);
    var op = {
      rol: host ? "host" : "guest",
      ip: sala.ip,
      puerto: sala.puerto,
      amigo: sala.amigo,
      alMensaje: function (m) { if (self.sala === sala) self.alMensaje(m); },
      alCerrar: function (motivo) { if (self.sala === sala) self.alCortar(motivo); },
    };
    this.red = host ? window.__PR_RED.alojar(op) : window.__PR_RED.unirse(op);
  };

  // From a friend's chat (friends-screen.js): HOST GAME opens a friends room and invites them; JOIN enters theirs, as
  // the rival or, with that place taken, to watch
  Pantalla.prototype.conAmigo = function (accion, pub) {
    if (this.sala) {
      // Already hosting: only the invitation
      if (accion === "alojar" && this.sala.host) { invitar(pub); return; }
      // Already in their room (a spectator goes on if the rival's place is free now)
      if (accion !== "alojar" && this.sala.amigo === pub && this.sala.otro) return;
      this.salirDeSala();
    }
    this.c.modo = accion === "alojar" ? "hostear" : "unirse";
    // Joining: with their saved address, the local network first
    var guardada = readRooms().filter(function (r) { return r.amigo === pub && r.ip; })[0];
    if (accion !== "alojar" && guardada) { this.c.ip = guardada.ip; this.c.puerto = guardada.port; this.c.claveInv = guardada.key || ""; }
    guardar(this.c);
    this.pintarModo();
    this.pintarEntrenador();
    this.conectar(accion === "alojar" ? { invitar: pub } : { amigo: pub, conIp: !!guardada, watchIfFull: true });
  };

  // Guest / spectator in a room: saved in JOIN with what is known of the host, the address and the friend (the friend
  // from the room's account code when it came in through the local network)
  Pantalla.prototype.recordarSala = function (m) {
    var s = this.sala;
    var apodo = m.perfil && m.perfil.apodo;
    var porAmigo = s.amigo && this.red && this.red.via ? this.red.via() === "amigo" : !s.ip;
    var dir = porAmigo ? s.lanHost || null : { ip: s.ip, port: s.puerto };
    var base = { host: apodo };
    if (dir && dir.ip) { base.ip = dir.ip; base.port = dir.port; if (!porAmigo) base.key = this.c.claveInv; }
    if (s.amigo) { base.amigo = s.amigo; remember(base); return; }
    remember(base);
    amigoDeCuenta(m.perfil && m.perfil.cuenta).then(function (p) { if (p) remember({ ip: base.ip, port: base.port, amigo: p, host: apodo }); });
  };

  function invitar(pub) {
    if (window.__PR_AMIGOS) window.__PR_AMIGOS.send(pub, { t: "invitacion" }).catch(function () { /* the chat shows the state */ });
    if (window.__PR_CHAT) window.__PR_CHAT.invitacionEnviada(pub);
  }

  Pantalla.prototype.alCortar = function (motivo) {
    var t = textos();
    var s = this.sala;
    if (this.retryReturn()) return;
    var texto = !s.conectado ? (s.host ? (motivo === "puertoOcupado" ? t.puertoOcupado : t.errorSinRele) : s.amigo ? t.amigoSinSala : t.errorSinAnfitrion) : t.seCorto;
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
        if (this.retryReturn()) return;
        this.salirDeSala(m.error === "ocupado" ? t.releOcupado : m.error === "llena" ? t.releLlena : t.releSinAnfitrion, true);
        return;
      }
      s.conectado = true;
      if (s.back) { if (s.host) s.back = null; else s.back.until = Date.now() + BACK_LIMIT_MS; }
      var self = this;
      if (s.host) s.ips = m.ips || [];
      if (s.host && s.invitar) { invitar(s.invitar); s.invitar = null; }
      // In through the friend: the host's local network address, to try it first next time
      if (!s.host && m.lan && Array.isArray(m.lan.ips) && m.lan.ips.length) s.lanHost = { ip: String(m.lan.ips[0]), port: Number(m.lan.puerto) || 0 };
      huellaJuego().then(function (h) {
        if (self.sala !== s || !self.red) return;
        s.huella = h;
        self.sendHello();
      });
      this.pintarSala();
      return;
    }
    if (s.host) this.mensajeAnfitrion(m); else this.mensajeInvitado(m);
  };

  // Asks the host to let me in, as the rival or to watch
  Pantalla.prototype.sendHello = function () {
    var api = this.api;
    var s = this.sala;
    var m = { t: "hola", version: api.version, huella: s.huella, apodo: api.apodo(), cuenta: api.codigo ? api.codigo() : "", clave: this.c.claveInv || "" };
    if (s.espectador) m.rol = "espectador";
    else Object.assign(m, { entrenador: this.c.entrenador, entrenador2: this.c.entrenador2, sorteados: this.sorteados(), p2: this.p2Local(), equipo: this.miMiembros() });
    this.red.enviar(m);
  };

  Pantalla.prototype.mensajeAnfitrion = function (m) {
    var api = this.api;
    var s = this.sala;
    if (m.t === "salio") {
      var estabaEsp = s.espectadores.some(function (x) { return x.id === m.id; });
      if (estabaEsp) { s.espectadores = s.espectadores.filter(function (x) { return x.id !== m.id; }); this.enviarSala(); }
      else if (s.otro && s.otro.id === m.id) { s.otro = null; this.cancelarObsequios(); this.pintarSala(); }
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
      // Room key: the one sent by whoever enters must match exactly (none, if the room has none)
      // Friends (WebRTC ids a1..a3) do not need the key: they come in by their own key pair
      if (!/^a\d/.test(String(m.de)) && String(m.clave || "") !== (this.c.clave || "")) { this.red.enviar({ t: "rechazo", motivo: "clave", para: m.de }); this.red.enviar({ t: "echar", id: m.de }); return; }
      // Blocked account (BLOCK): it does not get in, as player or spectator
      var cuenta = String(m.cuenta || "").slice(0, 32);
      if (cuenta && this.bloqueado(cuenta)) { this.red.enviar({ t: "rechazo", motivo: "bloqueado", para: m.de }); this.red.enviar({ t: "echar", id: m.de }); return; }
      // Whoever joins to watch: does not take the rival's place (up to 2 spectators, and only before starting)
      if (m.rol === "espectador") {
        if (s.empezando) { this.red.enviar({ t: "rechazo", motivo: "enCurso", para: m.de }); this.red.enviar({ t: "echar", id: m.de }); return; }
        if (s.espectadores.length >= 2) { this.red.enviar({ t: "rechazo", motivo: "llenaEsp", para: m.de }); this.red.enviar({ t: "echar", id: m.de }); return; }
        s.espectadores.push({ id: m.de, apodo: String(m.apodo || "").slice(0, 24), cuenta: cuenta });
        this.enviarSala();
        return;
      }
      if (s.empezando) { this.red.enviar({ t: "rechazo", motivo: "enCurso", para: m.de }); return; }
      if (s.otro) { this.red.enviar({ t: "rechazo", motivo: "llena", para: m.de }); return; }
      var equipoRecibido = Array.isArray(m.equipo) ? m.equipo.slice(0, 6).map(soloCamposValidos) : [];
      // The host checks what the guest sends (species, level, attacks, passive, items) before letting them in
      if (this.invalidos(equipoRecibido).length) { this.red.enviar({ t: "rechazo", motivo: "equipo", para: m.de }); this.red.enviar({ t: "echar", id: m.de }); return; }
      // Whoever came in stays in JOIN as a friend if their key is known (their presence says when they host)
      var pubOtro = this.red.pubDe ? this.red.pubDe(m.de) : null;
      if (pubOtro) remember({ amigo: pubOtro, host: m.apodo });
      else amigoDeCuenta(cuenta).then(function (p) { if (p) remember({ amigo: p, host: m.apodo }); });
      s.otro = { id: m.de, apodo: String(m.apodo || "").slice(0, 24), cuenta: cuenta, entrenador: String(m.entrenador || ""), entrenador2: String(m.entrenador2 || m.entrenador || ""), sorteados: this.sorteadosValidos(m.sorteados), p2: m.p2 === true, equipo: equipoRecibido, pokemon: equipoRecibido.length, listo: false };
      this.enviarSala();
    } else if (m.t === "equipo") {
      if (!s.otro || s.otro.id !== m.de || s.empezando) return;
      var nuevo = Array.isArray(m.equipo) ? m.equipo.slice(0, 6).map(soloCamposValidos) : [];
      if (this.invalidos(nuevo).length) { this.red.enviar({ t: "rechazo", motivo: "equipo", para: m.de }); this.red.enviar({ t: "echar", id: m.de }); s.otro = null; this.pintarSala(); return; }
      s.otro.equipo = nuevo;
      s.otro.pokemon = nuevo.length;
      s.otro.listo = false;
      this.enviarSala();
    } else if (m.t === "listo") {
      if (!s.otro || s.otro.id !== m.de) return;
      s.otro.listo = m.si === true && this.sobrantes(s.otro.equipo, this.reglasSala()).length === 0 && s.otro.equipo.length > 0;
      this.pintarSala();
    } else if (m.t === "chat") {
      this.chatDeOtro(m);
    } else if (/^obsequio/.test(m.t)) {
      if (s.otro && s.otro.id === m.de) this.mensajeObsequio(m);
    } else if (m.t === "perfil") {
      if (!s.otro || s.otro.id !== m.de) return;
      s.otro.apodo = String(m.apodo || s.otro.apodo).slice(0, 24);
      s.otro.entrenador = String(m.entrenador || s.otro.entrenador);
      s.otro.entrenador2 = String(m.entrenador2 || s.otro.entrenador2 || s.otro.entrenador);
      s.otro.sorteados = this.sorteadosValidos(m.sorteados);
      s.otro.p2 = m.p2 === true;
      this.pintarSala();
    }
  };

  Pantalla.prototype.mensajeInvitado = function (m) {
    var t = textos();
    var s = this.sala;
    // On the way back and the battle's old room is still there: it is not the new one yet
    if (s.back && (m.t === "hostCayo" || (m.t === "rechazo" && m.motivo === "enCurso"))) {
      s.back.until = Date.now() + BACK_LIMIT_MS;
      this.retryReturn();
      return;
    }
    if (s.espectador) { this.mensajeEspectador(m); return; }
    if (m.t === "sala") {
      var isBack = !!s.back;
      s.back = null;
      if (!s.conocida) { s.conocida = true; this.recordarSala(m); }
      var antes = JSON.stringify(s.reglas);
      s.reglas = { reglas: m.reglas, mecanicas: m.mecanicas, baneados: m.baneados || [], arena: m.arena };
      if (this.pintarFigura && JSON.stringify(s.reglas) !== antes) this.pintarFigura(); // the card follows the rules
      s.otro = { apodo: (m.perfil && m.perfil.apodo) || "", cuenta: String((m.perfil && m.perfil.cuenta) || "").slice(0, 32), entrenador: (m.perfil && m.perfil.entrenador) || "", entrenador2: (m.perfil && m.perfil.entrenador2) || "", p2: !!(m.perfil && m.perfil.p2), pokemon: m.perfil && m.perfil.pokemon, listo: !(m.perfil && m.perfil.listo === false) };
      // A host I blocked: out of the room
      if (s.otro.cuenta && this.bloqueado(s.otro.cuenta)) { this.salirDeSala(t.anfitrionBloqueado, true); return; }
      // Who is watching (BLOCK them: their chat is hidden here)
      s.espectadores = (Array.isArray(m.espectadores) ? m.espectadores : []).slice(0, 2).map(function (x) {
        return { apodo: String((x && x.apodo) || "").slice(0, 24), cuenta: String((x && x.cuenta) || "").slice(0, 32) };
      });
      if (this.misProblemas(s.reglas).length) s.yoListo = false;
      // Back from a battle: READY again, as before it
      else if (isBack && this.miEquipo().length) { s.yoListo = true; this.red.enviar({ t: "listo", si: true }); }
      this.pintarFondo(m.arena);
      this.pintarSala();
    } else if (m.t === "perfil") {
      if (!s.otro) return;
      s.otro.apodo = String(m.apodo || s.otro.apodo);
      s.otro.entrenador = String(m.entrenador || s.otro.entrenador);
      s.otro.entrenador2 = String(m.entrenador2 || s.otro.entrenador2 || s.otro.entrenador);
      s.otro.p2 = m.p2 === true;
      if (m.pokemon !== undefined) s.otro.pokemon = m.pokemon;
      if (typeof m.listo === "boolean") s.otro.listo = m.listo;
      this.pintarSala();
    } else if (m.t === "chat") {
      this.chatRecibido(m);
    } else if (/^obsequio/.test(m.t)) {
      this.mensajeObsequio(m);
    } else if (m.t === "rechazo" && m.motivo === "llena" && s.watchIfFull) {
      // The rival's place is taken: the same connection asks again, to watch
      s.espectador = true;
      this.sendHello();
      this.pintarSala();
    } else if (m.t === "rechazo") {
      this.salirDeSala(m.motivo === "version" ? t.versionDistinta(m.version, this.api.version + " (" + (s.huella || "?") + ")") : m.motivo === "clave" ? t.claveIncorrecta : m.motivo === "bloqueado" ? t.teBloquearon : m.motivo === "enCurso" ? t.enCurso : m.motivo === "equipo" ? t.equipoRechazado : m.motivo === "llenaEsp" ? t.salaLlenaEsp : t.releLlena, true);
    } else if (m.t === "patear") {
      this.salirDeSala(t.expulsado, true);
    } else if (m.t === "hostCayo") {
      this.salirDeSala(t.hostCayo, true);
    } else if (m.t === "empezar") {
      // Second check, on the guest's side: the battle must follow the rules the host announced
      var problema = this.problemasDePartida(m.cfg);
      if (problema) { this.salirDeSala(problema, true); return; }
      s.empezando = true;
      this.cancelarObsequios();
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
      var esp = s.espectadores.map(function (x) { return { apodo: x.apodo, cuenta: x.cuenta }; });
      this.red.enviar({ t: "sala", para: s.otro.id, perfil: this.perfil(), reglas: r.reglas, mecanicas: r.mecanicas, baneados: r.baneados, arena: r.arena, espectadores: esp });
    }
    this.pintarSala();
  };

  Pantalla.prototype.enviarPerfil = function () {
    var s = this.sala;
    if (!s || !this.red) return;
    var p = this.perfil();
    this.red.enviar({ t: "perfil", apodo: p.apodo, entrenador: p.entrenador, entrenador2: p.entrenador2, sorteados: this.sorteados(), p2: p.p2, pokemon: p.pokemon, listo: p.listo });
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
    this.cancelarObsequios();
    this.pintarSala();
    this.lanzar(cfg, "host");
  };

  // Whether the room bans an item. Each one answers to a single rule: the mega stones, the Dynamax, Terastallization and
  // Z items to their own mechanic, and ITEMS bans all the others
  function bannedItem(id, mechanics) {
    if (id == null || !mechanics) return false;
    var mega = window.__PR_MEGA_COMBATE;
    var rule = mega && mega.piedra(id) ? "mega" : id === 134 ? "dinamax" : id === 135 || id === 136 ? "tera" : id >= 137 && id <= 160 ? "z" : "objetos";
    return !!mechanics[rule];
  }

  // Team as it fights: the room's forced level and without the items the room bans (the player's team keeps them)
  // cuantos: cap of Pokémon that fight (the first ones of the team)
  Pantalla.prototype.limpiarEquipo = function (miembros, sala, cuantos) {
    var M = sala.mecanicas || {};
    var nivel = Number(sala.reglas && sala.reglas.nivel);
    return (miembros || []).slice(0, Math.min(6, cuantos > 0 ? cuantos : 6)).map(function (m) {
      var c = JSON.parse(JSON.stringify(m));
      // In both slots: a Z crystal (items 137–160, z-moves.js) fits either, and MissingNo. holds any item in both
      ["equipable", "baya"].forEach(function (hueco) {
        if (bannedItem(c[hueco], M)) delete c[hueco];
      });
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
    // (the host's from its own unlocked ones; the guest's are the ones it rolled on its PC)
    var reales = this.entrenadores();
    var suyos = s.otro.sorteados || [];
    var sorteo = function (id, deInvitado) {
      if (id !== AZAR) return id;
      return deInvitado && suyos[deInvitado - 1] ? suyos[deInvitado - 1] : reales[Math.floor(Math.random() * reales.length)];
    };
    equipos[as.host[0]] = h[0]; skins[as.host[0]] = sorteo(this.c.entrenador);
    equipos[as.guest[0]] = g[0]; skins[as.guest[0]] = sorteo(s.otro.entrenador, 1);
    var p2 = { host: this.p2Local(), guest: !!s.otro.p2 };
    var humanos = [as.host[0], as.guest[0]];
    if (modo !== "1v1") {
      if (!h[1].length || !g[1].length) return null;
      equipos[as.host[1]] = h[1]; skins[as.host[1]] = sorteo(this.c.entrenador2);
      equipos[as.guest[1]] = g[1]; skins[as.guest[1]] = sorteo(s.otro.entrenador2 || s.otro.entrenador, 2);
      if (p2.host) humanos.push(as.host[1]);
      if (p2.guest) humanos.push(as.guest[1]);
    }
    var lado = function (id) { return equipos[id] ? { entrenador: skins[id], equipo: equipos[id] } : null; };
    return {
      modo: modo,
      semilla: Math.floor(Math.random() * 2147483646) + 1,
      // The host's hour of the day: both PCs see the same sky
      hora: new Date().getHours() + new Date().getMinutes() / 60,
      // The host's draw for how full the stands are (0..1 within the network range, local-server.js): everyone sees
      // the same crowd, and so does the replay
      publico: Math.random(),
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
  // repro (replay): { red: fake connection, ints, ticks }. There is no network: the battle plays what was recorded
  // like any other replay (arena.js, battle-loop.js), seen as a spectator.
  Pantalla.prototype.lanzar = function (cfg, quien, repro) {
    var self = this;
    var api = this.api;
    var red = repro ? repro.red : this.red;
    if (!red || !api.entrenarRed) return;
    // repeticion: the combat log (combat-log.js) does not save a replay as the last battle
    var partida = { red: red, cola: [], repeticion: !!repro };
    window.__PR_RED_PARTIDA = partida;
    if (repro) {
      window.__PR_REPRO = { tipo: "red", semilla: cfg.semilla, ints: repro.ints };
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
    // Against someone in the friends list (the JUEGA CONTRA UN AMIGO mission; not as allies against the CPU)
    var A = window.__PR_AMIGOS;
    var cuentaRival = !repro && this.sala && this.sala.otro ? this.sala.otro.cuenta : "";
    var amigo = !!(A && cuentaRival && cfg.modo !== "aliado" && A.isFriend(A.pubForCode(cuentaRival)));
    var was = this.sala;
    var back = repro || !was ? null : { host: was.host, modo: this.c.modo, amigo: was.amigo, conIp: !!(was.amigo && was.ip),
      espectador: was.espectador, watchIfFull: was.watchIfFull };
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
        window.PR_CONSOLA.warn("redSinArrancar", null);
        partida.cola = null;
        try { red.cerrar(); } catch (e) { /* already closed */ }
      }
      // Replay watched to the end (if closed halfway, the battle does not call here)
      if (repro && window.__PR_MISIONES_SRV) window.__PR_MISIONES_SRV.repeticionVista();
      if (repro) window.__PR_REPRO = null;
      if (window.__PR_REGLAS_JUEGO && window.__PR_REGLAS_JUEGO.sobreescribir) window.__PR_REGLAS_JUEGO.sobreescribir(null);
      // When done, it returns to the NETWORK screen and to the same room (to play again)
      if (back) { back.at = Date.now(); roomToReturn = back; }
      if (api.alEnRed) api.alEnRed(); else api.alHub();
    }, Object.assign({}, cfg, { yo: yo, yo2: yo2, disp: disp, nombreRival: nombreRival, quien: quien, espectador: esp, nombresLados: nombresLados, rivalId: rivalId, amigo: amigo }));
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
    }).catch(function (e) { window.PR_CONSOLA.warn("redNoGuardarRepeticion", null, e); });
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

    // The rows are chosen like the editor's moves; the actions go in the row below, like the other tabs
    var elegida = null;
    var sel = function () { return datos.filter(function (x) { return x.id === elegida; })[0] || null; };
    var jugar = api.boton(t.reproducir, function () { var m = sel(); if (m) self.reproducir(m); }, { rol: "primario", tecla: "entrenamiento.repeticion" });
    jugar.dataset.foco = "primario";
    // EXPORT: downloads it as a .prr file (only those saved since it exists keep the file)
    var exportar = api.boton(t.exportar, function () {
      var m = sel();
      if (!m) return;
      repLeer(m.id).then(function (rec) {
        if (!rec || !rec.archivo || !window.__PR_REPETICION) { self.avisar(t.repError, true); return; }
        return window.__PR_REPETICION.bajar(rec.archivo);
      }).catch(function () { self.avisar(t.repError, true); });
    }, { tecla: "red.exportar", clase: "config-online" });
    exportar.dataset.foco = "rep-exportar";
    var borrar = api.boton(t.eliminar, borrarConfirmado(function () { return borrar; }, function () { var m = sel(); return m ? m.id : null; }, function () {
      var m = sel();
      if (!m) return;
      repBorrar(m.id).then(function () {
        var i = datos.indexOf(m);
        datos = datos.filter(function (x) { return x.id !== m.id; });
        // The next one (or the previous one) stays chosen and with the focus (gamepad)
        var sig = datos[i] || datos[i - 1];
        elegida = sig ? sig.id : null;
        pintar();
        var foco = self.panelModo.querySelector('[data-foco="' + (sig ? "rep-" + sig.id : "guardar-rep") + '"]');
        if (foco) foco.focus({ focusVisible: true });
      }).catch(function () { self.avisar(t.repError, true); });
    }), { tecla: "borrar", clase: "config-online" });
    borrar.dataset.foco = "rep-borrar";
    this.botonesFila = [jugar, exportar, borrar];
    var ponerBotones = function () {
      var m = sel();
      jugar.disabled = !m;
      exportar.disabled = !m || !m.exportable;
      borrar.disabled = !m;
      lista.querySelectorAll(".fila-rep").forEach(function (f) {
        var si = f.dataset.foco === "rep-" + elegida;
        f.classList.toggle("elegida", si);
        f.setAttribute("aria-pressed", String(si));
      });
    };

    var pintar = function () {
      titulo.textContent = t.tituloRep(datos.length, REP_MAX);
      if (!sel()) elegida = null;
      if (!datos.length) {
        lista.replaceChildren(el("p", "nota-online", t.sinRepeticiones));
        ponerBotones();
        return;
      }
      lista.replaceChildren.apply(lista, datos.map(function (m) {
        var lados = m.lados || [];
        var otra = huella !== null && m.huella !== huella;
        // Who won, like a move's class; from another version, the team editor's tag (in red) on the top right corner
        var res = otra ? null : el("span", "res-rep", m.ganador === 0 || m.ganador === 1 ? t.repGana(String(lados[m.ganador] || "?").toUpperCase()) : t.repEmpate);
        var marca = null;
        if (otra) { marca = el("span", "marca otra-version", t.repOtraCorta); marca.dataset.forma = "/ /"; }
        var cuando = window.PR_IDIOMA.fecha(m.fecha, "diaHora");
        var que = [cuando, etiqueta(t.modos, m.modo), api.mapa(m.mapa), duracion(m.ticks)].join(" · ");
        var fila = el("button", "fila-rep" + (otra ? " otra" : ""),
          el("span", "cabeza-rep", el("b", "nombres-rep", t.repContra(String(lados[0]), String(lados[1]))), res),
          el("small", "info-rep", que));
        fila.type = "button";
        fila.dataset.foco = "rep-" + m.id;
        fila.addEventListener("click", function () { elegida = m.id; ponerBotones(); });
        // The Atlas row shape: straight, with only a small cut
        fila.setAttribute("data-forma", "/16 /16");
        if (!marca) return fila;
        marca.addEventListener("click", function () { fila.click(); });
        return el("div", "caja", fila, marca);
      }));
      ponerBotones();
      if (lista.isConnected) api.formar(lista);
      if (repVolverA !== null) {
        elegida = repVolverA;
        ponerBotones();
        var vuelta = lista.querySelector('[data-foco="rep-' + repVolverA + '"]');
        repVolverA = null;
        if (vuelta) vuelta.focus({ focusVisible: true, preventScroll: true });
      }
    };
    ponerBotones();

    Promise.all([huellaJuego(), repListar()]).then(function (r) {
      huella = r[0];
      datos = r[1];
      pintar();
    }).catch(function () {
      self.avisar(t.repSinAlmacen, true);
      pintar();
    });

    // The game's YES / NO switch (index.js, __PR_SI_NO)
    var guardarRep = window.__PR_SI_NO(self.c.guardarRep !== false, function (v) { self.c.guardarRep = v; guardar(self.c); }, { nombre: t.guardarRep });
    guardarRep.dataset.foco = "guardar-rep";
    return el("div", "cuerpo-modo-online cuerpo-rep",
      // The list's title on the left and SAVE REPLAYS on the right, on the same row
      el("div", "cab-rep", titulo, this.fila(t.guardarRep, guardarRep)),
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
    }).catch(function (e) { window.PR_CONSOLA.warn("redRepeticion", null, e); self.avisar(t.repError, true); });
  };

  // The two cards' button rows measure the same: the narrower one (SEND GIFT, or KICK + BLOCK) widens its buttons
  // evenly up to the widest. Measured unscaled, before the buttons get their shape
  function igualarAcciones(cartas) {
    var filas = Array.prototype.slice.call(cartas.querySelectorAll(".lado-sala > .acciones-carta"));
    var ancho = function (f) { var b = f.children; return b.length ? b[b.length - 1].offsetLeft + b[b.length - 1].offsetWidth - b[0].offsetLeft : 0; };
    var max = Math.max.apply(null, filas.map(ancho).concat(0));
    filas.forEach(function (f) {
      var falta = (max - ancho(f)) / (f.children.length || 1);
      if (falta > 0) Array.prototype.forEach.call(f.children, function (b) { b.style.minWidth = (b.offsetWidth + falta) + "px"; });
    });
  }

  Pantalla.prototype.tarjetaSala = function (titulo, perfil, estado, espejo, accion) {
    var api = this.api;
    var t = textos();
    var fig = el("span", "fig-sala");
    if (perfil && api.entrenador) fig.appendChild(api.entrenador(figuraDe(perfil.entrenador), 1, espejo));
    var nombre = perfil ? nombreEntrenador(perfil.entrenador) : "";
    var chip = el("span", "estado-sala " + (estado.ok ? "ok" : (estado.mal ? "mal" : "")), estado.texto);
    // One pokéball per Pokémon of their team (2 rows of 3), the rest empty, like the battle's; at 3/4 size, so a
    // long name has room
    var cuantos = perfil ? Math.max(0, Math.min(6, Number(perfil.pokemon) || 0)) : 0;
    var bolas = perfil && perfil.pokemon !== undefined && api.pokebola ? el("span", "bolas-sala") : null;
    if (bolas) {
      bolas.setAttribute("aria-hidden", "true");
      for (var i = 0; i < 6; i++) bolas.appendChild(api.pokebola(i >= cuantos, 1.5));
    }
    var carta = el("div", "tarjeta-sala" + (perfil ? "" : " vacia"), fig,
      el("div", "datos-sala",
        el("span", "ti", titulo),
        el("b", "apodo-sala", perfil ? (perfil.apodo || "—") : t.esperandoRival),
        perfil ? el("span", "entr-sala", nombre) : null,
        chip),
      bolas || accion ? el("div", "lado-sala", bolas, accion || null) : null);
    return marco(carta);
  };

  // ---- GIFTS between the two players (the box of gifts.js; local-server.js keeps the profile) ----------------
  // The giver offers it (obsequio: the whole gift) and keeps it. Only the other player sees it, in their own chat,
  // with OPEN (what it is shows only on opening). Opening asks the giver (obsequioPedir), who checks it is still free in their profile and answers
  // (obsequioDar); the receiver adds it and says so (obsequioListo), and only then it leaves the giver's profile. No
  // answer in time, either one leaving or the battle starting: cancelled, and it stays with the giver.
  var REGALO_ESPERA = 8000;

  // A message to the other player (the host names them; a guest's go to the host)
  Pantalla.prototype.alOtro = function (m) {
    var s = this.sala;
    if (!s || !this.red || !s.otro) return false;
    if (s.host) m.para = s.otro.id;
    this.red.enviar(m);
    return true;
  };

  // SEND GIFT under your own card (while one is waiting, disabled)
  Pantalla.prototype.botonObsequio = function () {
    var self = this;
    var s = this.sala;
    if (!s || s.espectador || !s.otro || s.empezando || !window.__PR_REGALOS_UI || !window.__PR_REGALOS) return null;
    var b = this.api.boton(textosRegalo().enviarObsequio, function () { self.abrirObsequio(); }, { chico: true, clase: "expulsar-online" });
    b.dataset.foco = "obsequio";
    b.disabled = !!s.regaloMio;
    return b;
  };
  Pantalla.prototype.abrirObsequio = function () {
    var self = this;
    var s = this.sala;
    var tg = textosRegalo();
    if (!s || !s.otro || s.empezando || s.regaloMio) return;
    window.__PR_REGALOS_UI.preparar(this.raiz, { titulo: tg.enviarObsequio, boton: tg.enviar, enviar: function (pedido, r) { self.ofrecerObsequio(pedido, r); } });
  };

  // A gift's line in the chat: its ball or box, the text and, at the end, links (OPEN, CANCEL) or how it ended
  Pantalla.prototype.lineaObsequio = function (r, texto) {
    var c = this.cajaChat();
    var cola = el("span", "cola-regalo");
    var linea = el("div", "msg-chat regalo-chat", window.__PR_REGALOS_UI.icono(r), " " + texto + " ", cola);
    var abajo = c.msgs.scrollHeight - c.msgs.scrollTop - c.msgs.clientHeight < 28;
    c.msgs.appendChild(linea);
    while (c.msgs.childNodes.length > CHAT_HISTORIA) c.msgs.removeChild(c.msgs.firstChild);
    if (abajo) c.msgs.scrollTop = c.msgs.scrollHeight;
    return {
      // [[text, action], ...] or the final state's text
      poner: function (x) {
        if (typeof x === "string") { cola.replaceChildren(el("b", "estado-regalo", x)); return; }
        cola.replaceChildren.apply(cola, x.map(function (par) {
          var a = el("span", "enlace-regalo", par[0]);
          a.setAttribute("role", "button");
          a.tabIndex = 0;
          a.addEventListener("click", par[1]);
          a.addEventListener("keydown", function (e) { window.__PR_KEYS.principal(e, function () { e.stopPropagation(); par[1](); }); });
          return a;
        }));
      },
    };
  };

  // Giver: SEND in the box
  Pantalla.prototype.ofrecerObsequio = function (pedido, r) {
    var self = this;
    var s = this.sala;
    var tg = textosRegalo();
    if (!s || !s.otro || s.empezando || s.regaloMio) return;
    var d = window.__PR_REGALOS.armar(pedido);
    if (!d || d.error) { this.avisar(d && d.error === "gimnasio" ? tg.gimnasio : tg.noGuardo, true); return; }
    if (!this.alOtro({ t: "obsequio", regalo: d })) return;
    var mio = { d: d, r: r, estado: "ofrecido" };
    mio.linea = this.lineaObsequio(r, tg.chatEnviaste(s.otro.apodo || "—"));
    mio.linea.poner([[tg.cancelar, function () { self.cancelarMiObsequio(); }]]);
    s.regaloMio = mio;
    this.pintarSala();
  };
  Pantalla.prototype.cancelarMiObsequio = function () {
    var s = this.sala;
    var mio = s && s.regaloMio;
    if (!mio || mio.estado !== "ofrecido") return;
    this.alOtro({ t: "obsequioCancelar", id: mio.d.id });
    mio.linea.poner(textosRegalo().estadoCancelado);
    s.regaloMio = null;
    this.pintarSala();
  };
  // Giver: it was not given (it stays in the profile). A late OK still takes it out (obsequioListo): see cerrados
  Pantalla.prototype.cerrarMiObsequio = function (estado) {
    var s = this.sala;
    var mio = s && s.regaloMio;
    if (!mio) return;
    clearTimeout(mio.espera);
    mio.linea.poner(estado);
    if (mio.estado === "entregando") { if (!s.regalosCerrados) s.regalosCerrados = {}; s.regalosCerrados[mio.d.id] = mio; }
    s.regaloMio = null;
  };

  // Receiver: the gift arrived (only to them)
  Pantalla.prototype.obsequioLlego = function (m) {
    var self = this;
    var s = this.sala;
    var tg = textosRegalo();
    var d = m.regalo;
    var r = window.__PR_REGALOS && window.__PR_REGALOS_UI ? window.__PR_REGALOS.resumen(d) : null;
    if (!r || s.empezando) { this.alOtro({ t: "obsequioFallo", id: d && d.id }); return; }
    if (!s.regalosOtro) s.regalosOtro = {};
    if (s.regalosOtro[d.id]) return;
    var x = { d: d, r: r, estado: "nuevo" };
    s.regalosOtro[d.id] = x;
    x.linea = this.lineaObsequio(r, tg.chatTeEnvia((s.otro && s.otro.apodo) || "—"));
    x.linea.poner([[tg.abrir, function () { self.pedirObsequio(d.id); }]]);
  };
  // Receiver: OPEN. The giver must answer (both connected) before it is added
  Pantalla.prototype.pedirObsequio = function (id) {
    var self = this;
    var s = this.sala;
    var tg = textosRegalo();
    var x = s && s.regalosOtro && s.regalosOtro[id];
    if (!x || x.estado !== "nuevo") return;
    if (s.empezando || !this.alOtro({ t: "obsequioPedir", id: id })) { x.estado = "cancelado"; x.linea.poner(tg.estadoCancelado); return; }
    x.estado = "pidiendo";
    x.linea.poner(tg.estadoAbriendo);
    var apodo = (s.otro && s.otro.apodo) || "—";
    x.espera = setTimeout(function () {
      if (x.estado !== "pidiendo") return;
      x.estado = "cancelado";
      x.linea.poner(tg.estadoCancelado);
      if (self.sala === s) self.avisar(tg.noResponde(apodo), true);
    }, REGALO_ESPERA);
  };
  // Receiver: the giver gave the OK. Added here, then the giver takes it out
  Pantalla.prototype.recibirObsequio = function (x) {
    var tg = textosRegalo();
    clearTimeout(x.espera);
    var yaEnDex = window.__PR_LAB ? window.__PR_LAB.pokedex() : [];
    var res = window.__PR_REGALOS.recibir(x.d);
    if (res.error) {
      x.estado = "fallo";
      x.linea.poner(tg.estadoFallo);
      this.alOtro({ t: "obsequioFallo", id: x.d.id });
      var A = window.__PR_REGALO_ARCHIVO;
      this.avisar(A ? A.textoError(res) : tg.formato, true);
      return;
    }
    x.estado = "hecho";
    x.linea.poner(tg.estadoRecibido);
    this.alOtro({ t: "obsequioListo", id: x.d.id });
    if (res.tipo === "pokemon") res.nuevo = yaEnDex.indexOf(res.dex) === -1;
    window.__PR_REGALOS_UI.animar(res, true);
  };

  Pantalla.prototype.mensajeObsequio = function (m) {
    var self = this;
    var s = this.sala;
    var tg = textosRegalo();
    var R = window.__PR_REGALOS;
    var id = String(m.id || "");
    var mio = s.regaloMio && s.regaloMio.d.id === id ? s.regaloMio : null;
    var suyo = s.regalosOtro && s.regalosOtro[id];
    if (m.t === "obsequio") {
      this.obsequioLlego(m);
    } else if (m.t === "obsequioPedir") {
      // Giver: still free in the profile? Then the OK, and wait for the receiver
      if (!mio || mio.estado !== "ofrecido" || s.empezando) { this.alOtro({ t: "obsequioNo", id: id }); return; }
      if (!R || !R.sigue(mio.d)) {
        this.alOtro({ t: "obsequioNo", id: id });
        this.cerrarMiObsequio(tg.estadoCancelado);
        this.pintarSala();
        this.avisar(tg.yaNoTienes, true);
        return;
      }
      mio.estado = "entregando";
      mio.linea.poner(tg.estadoAbriendo);
      this.alOtro({ t: "obsequioDar", id: id });
      mio.espera = setTimeout(function () {
        if (s.regaloMio !== mio) return;
        self.cerrarMiObsequio(tg.estadoCancelado);
        if (self.sala === s) { self.pintarSala(); self.avisar(tg.noResponde((s.otro && s.otro.apodo) || "—"), true); }
      }, REGALO_ESPERA * 2);
    } else if (m.t === "obsequioDar") {
      // Receiver: too late (it was cancelled here) tells the giver, who keeps it
      if (!suyo || suyo.estado !== "pidiendo") { this.alOtro({ t: "obsequioFallo", id: id }); return; }
      this.recibirObsequio(suyo);
    } else if (m.t === "obsequioListo") {
      // Giver: received. Now it leaves the profile (also if it had been given up for lost: it is theirs now)
      var hecho = mio && mio.estado === "entregando" ? mio : (s.regalosCerrados && s.regalosCerrados[id]);
      if (!hecho) return;
      if (s.regalosCerrados) delete s.regalosCerrados[id];
      clearTimeout(hecho.espera);
      var q = R.quitar(hecho.d);
      if (q && q.error) window.PR_CONSOLA.warn("regaloNoQuitar", null, q.error);
      hecho.linea.poner(tg.estadoRecibido);
      if (s.regaloMio === hecho) s.regaloMio = null;
      this.pintarSala();
      window.__PR_REGALOS_UI.animar(hecho.r, false);
    } else if (m.t === "obsequioFallo") {
      // Giver: the other one could not receive it (or too late): it stays here
      if (!mio) return;
      this.cerrarMiObsequio(tg.estadoFallo);
      this.pintarSala();
      this.avisar(tg.noPudoRecibir((s.otro && s.otro.apodo) || "—"), true);
    } else if (m.t === "obsequioNo") {
      // Receiver: the giver no longer has it
      if (!suyo || suyo.estado !== "pidiendo") return;
      clearTimeout(suyo.espera);
      suyo.estado = "cancelado";
      suyo.linea.poner(tg.estadoCancelado);
      this.avisar(tg.yaNoEsta, true);
    } else if (m.t === "obsequioCancelar") {
      if (!suyo || suyo.estado !== "nuevo") return;
      suyo.estado = "cancelado";
      suyo.linea.poner(tg.estadoCancelado);
    }
  };
  // The other player left or the battle starts: what is still waiting, cancelled (it stays with the giver)
  Pantalla.prototype.cancelarObsequios = function () {
    var s = this.sala;
    if (!s) return;
    var tg = textosRegalo();
    if (s.regaloMio) this.cerrarMiObsequio(tg.estadoCancelado);
    Object.keys(s.regalosOtro || {}).forEach(function (id) {
      var x = s.regalosOtro[id];
      if (x.estado !== "nuevo" && x.estado !== "pidiendo") return;
      clearTimeout(x.espera);
      x.estado = "cancelado";
      x.linea.poner(tg.estadoCancelado);
    });
  };

  // ---- Spectators: watch the room and the battle without controlling anything ----------------------------

  // Host: tells them how the room is (your profile, the rival's, rules and arena)
  Pantalla.prototype.enviarEspectadores = function () {
    var s = this.sala;
    var self = this;
    if (!s || !s.host || !this.red || !s.espectadores || !s.espectadores.length) return;
    var r = this.reglasSala();
    var rival = s.otro ? { apodo: s.otro.apodo, entrenador: s.otro.entrenador, entrenador2: s.otro.entrenador2, p2: s.otro.p2, pokemon: s.otro.pokemon, listo: s.otro.listo } : null;
    s.espectadores.forEach(function (x) {
      self.red.enviar({ t: "salaEsp", para: x.id, perfil: self.perfil(), rival: rival, reglas: r.reglas, mecanicas: r.mecanicas, baneados: r.baneados, arena: r.arena });
    });
  };

  // BLOCK (host): kicks them and adds their account to the blocked list (SETUP › BLOCKED USERS). Without an
  // account code (it cannot happen with this version) it only kicks
  // The only blocked list is friends-net.js's (by account code): blocking in a room, a chat or FRIENDS is the same.
  // The room's old list (saved here before) goes into it once
  Pantalla.prototype.bloqueos = function () {
    var A = window.__PR_AMIGOS;
    if (!A || !A.blockCode) return null;
    if (this.c.bloqueados && this.c.bloqueados.length) {
      this.c.bloqueados.forEach(function (b) { A.blockCode(b.cuenta, b.apodo); });
      this.c.bloqueados = [];
      guardar(this.c);
    }
    return A;
  };
  Pantalla.prototype.bloqueado = function (cuenta) {
    var A = this.bloqueos();
    return !!A && A.isCodeBlocked(cuenta);
  };
  Pantalla.prototype.anotarBloqueo = function (quien) {
    var A = this.bloqueos();
    if (!quien.cuenta || !A || A.isCodeBlocked(quien.cuenta)) return;
    A.blockCode(quien.cuenta, quien.apodo || "");
  };
  Pantalla.prototype.bloquear = function (quien) {
    if (!quien) return;
    var esp = this.sala && this.sala.espectadores.some(function (x) { return x.id === quien.id; });
    this.anotarBloqueo(quien);
    if (esp) this.expulsarEspectador(quien.id); else this.expulsar();
    this.avisar(textos().bloqueaste(quien.apodo || "—"), false);
  };
  // Guest: BLOCK under the host's card takes you out of the room (and their rooms stay closed to you)
  Pantalla.prototype.bloquearAnfitrion = function () {
    var s = this.sala;
    if (!s || s.host || s.espectador || !s.otro) return;
    var quien = { cuenta: s.otro.cuenta, apodo: s.otro.apodo };
    this.anotarBloqueo(quien);
    this.salirDeSala(textos().bloqueaste(quien.apodo || "—"), false);
  };
  // Guest: BLOCK on a spectator hides their chat here (only the host can kick them)
  Pantalla.prototype.bloquearEspectador = function (x) {
    var s = this.sala;
    if (!s || s.host || !x || !x.cuenta) return;
    this.anotarBloqueo(x);
    var c = s.cajaChat;
    if (c) c.msgs.querySelectorAll(".msg-chat[data-cuenta]").forEach(function (l) { if (l.dataset.cuenta === x.cuenta) l.remove(); });
    this.pintarSala();
    this.avisar(textos().bloqueaste(x.apodo || "—"), false);
  };

  Pantalla.prototype.expulsarEspectador = function (id) {
    var s = this.sala;
    if (!s || !s.host || !this.red || s.empezando) return;
    this.red.enviar({ t: "patear", para: id });
    this.red.enviar({ t: "echar", id: id });
    s.espectadores = s.espectadores.filter(function (x) { return x.id !== id; });
    this.enviarSala();
    this.avisar(textos().expulsaste, false);
  };

  // The watcher: receives the host's room and, on starting, the battle
  Pantalla.prototype.mensajeEspectador = function (m) {
    var t = textos();
    var s = this.sala;
    if (m.t === "salaEsp") {
      s.back = null;
      if (!s.conocida) { s.conocida = true; this.recordarSala(m); }
      s.reglas = { reglas: m.reglas, mecanicas: m.mecanicas, baneados: m.baneados || [], arena: m.arena };
      s.anfitrion = m.perfil || null;
      s.otro = m.rival || null;
      this.pintarFondo(m.arena);
      this.pintarSala();
    } else if (m.t === "chat") {
      this.chatRecibido(m);
    } else if (m.t === "rechazo") {
      this.salirDeSala(m.motivo === "version" ? t.versionDistinta(m.version, this.api.version + " (" + (s.huella || "?") + ")") : m.motivo === "clave" ? t.claveIncorrecta : m.motivo === "bloqueado" ? t.teBloquearon : m.motivo === "enCurso" ? t.enCurso : m.motivo === "llenaEsp" ? t.salaLlenaEsp : t.releLlena, true);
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
    var estadoRival = !s.otro ? { texto: t.hueco } : (s.otro.listo ? { ok: true, texto: t.listoTxt } : { texto: t.noListoTxt });
    var cartas = el("div", "cartas-sala",
      this.tarjetaSala(t.anfitrion, s.anfitrion || null, !s.anfitrion ? { texto: "" } : s.anfitrion.listo === false ? { texto: t.noListoTxt } : { ok: true, texto: t.listoTxt }, false),
      this.tarjetaSala(s.reglas && s.reglas.reglas && s.reglas.reglas.modo === "aliado" ? t.aliadoSala : t.rival, s.otro || null, estadoRival, true));
    this.resumen = marco(el("div", "resumen-online compacto"));
    if (s.reglas) this.pintarResumen({ reglas: s.reglas.reglas, mecanicas: s.reglas.mecanicas, baneados: (s.reglas.baneados || []).length });
    else this.resumen.appendChild(el("span", "nota-online", t.esperandoReglas));
    var salir = api.boton(t.salir, function () { self.salirDeSala(); }, { clase: "config-online", tecla: "volver" });
    salir.dataset.foco = "salir";
    this.ponerAcciones([salir]);
    this.avisar("");
    var tecleando = this.enfocadoEnChat();
    if (this.miniEnSala !== true) this.pintarEquipoMini(); // in the room it is repainted only when the team changes
    // Where you are connected goes in the header's subtitle, with the room
    this.subtitulo.textContent = t.salaEspectar + " · " + t.conectadoA.toUpperCase() + String((s.anfitrion && s.anfitrion.apodo) || tipoIp(s.ip)).toUpperCase();
    this.panelModo.replaceChildren(cartas, this.zonaSala());
    if (this.raiz && this.raiz.isConnected) api.formar(this.panelModo);
    if (tecleando) this.devolverFocoAlChat();
    this.avisar(s.empezando ? t.combateProximo : s.back ? t.volviendoSala : t.esperandoInicio, false);
    // Gamepad: LEAVE (the only button)
    var foco = this.raiz.querySelector('[data-foco="salir"]');
    if (foco && (document.activeElement === document.body || !document.activeElement.isConnected)) foco.focus({ preventScroll: true });
  };

  // "  ·  KEY: xxx" if my room has a key (empty if not); "••••" while the keys are hidden
  Pantalla.prototype.textoClave = function () {
    var c = this.c.clave || "";
    return c ? textos().conClave(this.verClaves ? c : "••••") : "";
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
    var estadoOtro = !s.otro ? { texto: t.hueco }
      : s.host ? (suyoSobran.length ? { mal: true, texto: t.noListoTxt } : s.otro.listo ? { ok: true, texto: t.listoTxt } : { texto: t.noListoTxt })
      : (s.otro.listo ? { ok: true, texto: t.listoTxt } : { texto: t.noListoTxt });

    var botonExpulsar = null;
    if (s.host && s.otro && !s.empezando) {
      var otro = s.otro;
      var kick = api.boton(t.expulsar, function () { self.expulsar(); }, { chico: true, clase: "expulsar-online" });
      kick.dataset.foco = "expulsar";
      var block = api.boton(t.bloquear, function () { self.bloquear(otro); }, { chico: true, clase: "expulsar-online" });
      block.dataset.foco = "bloquear";
      botonExpulsar = el("div", "acciones-carta", kick, block);
    } else if (!s.host && s.otro && !s.empezando) {
      // The guest: BLOCK (not KICK) under the host's card
      var blockHost = api.boton(t.bloquear, function () { self.bloquearAnfitrion(); }, { chico: true, clase: "expulsar-online" });
      blockHost.dataset.foco = "bloquear";
      botonExpulsar = el("div", "acciones-carta", blockHost);
    }
    // The host always on the left (side 1) and the guest on the right, on both screens: the guest sees themselves on the right
    var obsequio = this.botonObsequio();
    var cartaYo = this.tarjetaSala(t.tu + (s.host ? " · " + t.anfitrion : ""), yo, estadoYo, !s.host, obsequio ? el("div", "acciones-carta", obsequio) : null);
    // 2 vs 2 allies: the guest is not your rival
    var cartaOtro = this.tarjetaSala(s.host ? (reglas && reglas.reglas && reglas.reglas.modo === "aliado" ? t.aliadoSala : t.rival) : t.anfitrion, s.otro, estadoOtro, s.host, botonExpulsar);
    var cartas = s.host ? el("div", "cartas-sala", cartaYo, cartaOtro) : el("div", "cartas-sala", cartaOtro, cartaYo);

    // In the header's subtitle, after the room: the IPs to give (click copies) or where you are connected
    var info = el("span", "info-sala");
    var porAmigo = !s.host && s.amigo && (!this.red || !this.red.via || this.red.via() === "amigo");
    if (s.host && !(s.ips && s.ips.length)) {
      info.textContent = t.salaAmigos.toUpperCase();
    } else if (porAmigo) {
      info.textContent = t.conectadoA.toUpperCase() + String(window.__PR_AMIGOS ? window.__PR_AMIGOS.nameOf(s.amigo) : "").toUpperCase();
    } else if (s.host) {
      // Each address by its kind (LOCAL IP, VPN IP...; numbered if there are several of one), the click copies it (without the port)
      var ips = s.ips && s.ips.length ? s.ips : ["127.0.0.1"];
      var tipos = ips.map(tipoIp);
      info.appendChild(document.createTextNode(t.pasaleIp.toUpperCase()));
      ips.forEach(function (ip, i) {
        if (i) info.appendChild(document.createTextNode("  ·  "));
        var iguales = tipos.filter(function (x) { return x === tipos[i]; }).length;
        var nombre = (tipos[i] + (iguales > 1 ? " " + (tipos.slice(0, i).filter(function (x) { return x === tipos[i]; }).length + 1) : "")).toUpperCase();
        var texto = ip;
        var b = el("span", "ip-copiable", nombre);
        b.setAttribute("role", "button");
        b.addEventListener("click", function () {
          copiarTexto(texto);
          b.textContent = t.copiado;
          setTimeout(function () { b.textContent = nombre; }, 1000);
        });
        info.appendChild(b);
      });
      this.spanClave = el("span", "clave-sala", this.textoClave());
      info.appendChild(this.spanClave);
    } else {
      info.textContent = t.conectadoA.toUpperCase() + String((s.otro && s.otro.apodo) || tipoIp(s.ip)).toUpperCase();
    }

    this.resumen = marco(el("div", "resumen-online compacto"));
    if (reglas) this.pintarResumen({ reglas: reglas.reglas, mecanicas: reglas.mecanicas, baneados: (reglas.baneados || []).length });
    else this.resumen.appendChild(el("span", "nota-online", t.esperandoReglas));

    var salir = api.boton(t.salir, function () { self.salirDeSala(); }, { clase: "config-online", tecla: "volver" });
    salir.dataset.foco = "salir";
    if (s.host) {
      var puede = !!(s.otro && s.otro.listo && mio.length && !misSobran.length) && !s.empezando;
      var empezar = api.boton(t.empezar, function () { self.empezarPartida(); }, { rol: "primario", tecla: "principal" });
      empezar.dataset.foco = "primario";
      empezar.disabled = !puede;
      this.ponerAcciones([empezar, this.botonConfigurar(), salir]);
    } else {
      var listo = api.boton(s.yoListo ? t.quitarListo : t.marcarListo, function () { self.alternarListo(); }, { rol: "primario", tecla: "principal" });
      listo.dataset.foco = "primario";
      listo.disabled = !reglas || !mio.length || misSobran.length > 0;
      this.ponerAcciones([listo, salir]);
    }

    this.avisar("");
    // Host: those watching, with their button to kick them, in the summary under MECHANICS (saves a row)
    if (s.host && s.espectadores.length) {
      var listaEsp = el("div", "lista-esp");
      s.espectadores.forEach(function (x) {
        var uno = el("span", "uno-esp", el("b", "nombre-espectador", x.apodo || "—"));
        listaEsp.appendChild(uno);
        if (s.empezando) return;
        var be = api.boton(t.expulsarEsp, function () { self.expulsarEspectador(x.id); }, { chico: true, clase: "expulsar-online" });
        be.dataset.foco = "expulsar-" + x.id;
        var bb = api.boton(t.bloquear, function () { self.bloquear(x); }, { chico: true, clase: "expulsar-online" });
        bb.dataset.foco = "bloquear-" + x.id;
        uno.appendChild(el("span", "acciones-carta", be, bb));
      });
      this.resumen.appendChild(el("div", "dato-resumen esp-resumen", el("span", "etq", t.espectadores), listaEsp));
    }
    // Guest: the same list, with BLOCK only (hides their chat); the ones already blocked without it
    if (!s.host && s.espectadores.length) {
      var listaInv = el("div", "lista-esp");
      s.espectadores.forEach(function (x, i) {
        var uno = el("span", "uno-esp", el("b", "nombre-espectador", x.apodo || "—"));
        listaInv.appendChild(uno);
        if (s.empezando || !x.cuenta || self.bloqueado(x.cuenta)) return;
        var bb = api.boton(t.bloquear, function () { self.bloquearEspectador(x); }, { chico: true, clase: "expulsar-online" });
        bb.dataset.foco = "bloquear-esp-" + i;
        uno.appendChild(el("span", "acciones-carta", bb));
      });
      this.resumen.appendChild(el("div", "dato-resumen esp-resumen", el("span", "etq", t.espectadores), listaInv));
    }
    var tecleando = this.enfocadoEnChat();
    if (this.miniEnSala !== true) this.pintarEquipoMini(); // in the room it is repainted only when the team changes
    // EDIT follows the lock (READY on / off)
    var editar = this.raiz.querySelector('[data-foco="equipo"]');
    if (editar) { if (this.equipoBloqueo()) editar.setAttribute("aria-disabled", "true"); else editar.removeAttribute("aria-disabled"); }
    this.subtitulo.replaceChildren(document.createTextNode((s.host ? t.salaAlojar : t.salaUnirse) + " · "), info);
    this.panelModo.replaceChildren.apply(this.panelModo, [cartas]
      .concat([this.zonaSala()]));
    igualarAcciones(cartas);
    if (this.raiz && this.raiz.isConnected) api.formar(this.panelModo);
    if (tecleando) this.devolverFocoAlChat();
    this.enviarEspectadores();

    if (!mio.length) this.avisar(t.equipoSinNada, true);
    else if (misSobran.length) this.avisar(t.prohibidoTuyo(misSobran.join(", ")), true);
    else if (suyoSobran.length) this.avisar(t.prohibidoRival(suyoSobran.join(", ")), true);
    else if (s.empezando) this.avisar(t.combateProximo, false);
    else if (s.back && !s.host) this.avisar(t.volviendoSala, false);
    else if (s.host && s.otro && !s.otro.listo) this.avisar(t.faltaListo, false);
    // Gamepad: the main button or, while it cannot be used (EMPEZAR waiting for the rival), SETUP or LEAVE
    var foco = this.raiz.querySelector('[data-foco="primario"]:not(:disabled)') || this.raiz.querySelector('[data-foco="configurar"]') ||
      this.raiz.querySelector('[data-foco="salir"]');
    if (foco && (document.activeElement === document.body || !document.activeElement.isConnected)) foco.focus({ preventScroll: true });
  };

  Pantalla.prototype.teclado = function (e) {
    var raiz = this.raiz;
    if (!raiz || !raiz.isConnected) return;
    if (this.editando || raiz.querySelector(".velo-cuadro") || e.ctrlKey || e.altKey || e.metaKey) return;
    // Arrows move between the buttons like on the other screens (the gamepad already did, with its own search)
    if (window.__PR_UI && window.__PR_UI.flechas && window.__PR_UI.flechas(raiz, e)) return;
    var K = window.__PR_KEYS;
    if (K.es(e, "volver")) {
      if (K.escribiendo(e)) { e.target.blur(); return; }
      e.preventDefault();
      if (this.sala) this.salirDeSala(); else this.api.alHub();
      return;
    }
    var escribe = K.escribiendo(e);
    // SETUP (hosting, or in the room as host)
    if (K.es(e, "hub.configurar") && !escribe) {
      var conf = raiz.querySelector('[data-foco="configurar"]:not(:disabled)');
      if (conf) { e.preventDefault(); conf.click(); }
      return;
    }
    // EDIT the chosen team
    if (K.es(e, "editarEquipo") && !escribe) {
      var eq = raiz.querySelector('[data-foco="equipo"]:not(:disabled)');
      if (eq) { e.preventDefault(); eq.click(); }
      return;
    }
    // REPLAYS: play, export and erase the chosen one
    if (this.c.modo === "repeticiones" && !this.sala && !escribe) {
      var accion = K.es(e, "entrenamiento.repeticion") ? "primario" : K.es(e, "red.exportar") ? "rep-exportar" : K.es(e, "borrar") ? "rep-borrar" : null;
      if (accion) {
        e.preventDefault();
        var ba = raiz.querySelector('[data-foco="' + accion + '"]:not(:disabled)');
        if (ba) ba.click();
        return;
      }
    }
    // FRIENDS: erase / chat with the chosen one (not while typing in a field)
    if (this.c.modo === "amigos" && !this.sala && !escribe) {
      var am = K.es(e, "borrar") ? "amigo-borrar" : K.es(e, "red.conversacion") ? "amigo-chat" : null;
      if (am) {
        e.preventDefault();
        var bam = raiz.querySelector('[data-foco="' + am + '"]:not(:disabled)');
        if (bam) bam.click();
        return;
      }
    }
    // JOIN / SPECTATE: check the saved rooms, erase the chosen one (not while typing in a field)
    if ((this.c.modo === "unirse" || this.c.modo === "espectar") && !this.sala && !escribe) {
      var salas = K.es(e, "red.comprobar") ? "salas-comprobar" : K.es(e, "borrar") ? "sala-borrar" : null;
      if (salas) {
        e.preventDefault();
        var bs = raiz.querySelector('[data-foco="' + salas + '"]:not(:disabled)');
        if (bs) bs.click();
        return;
      }
    }
    // Previous / next tab (gamepad L / R), only outside a room
    var paso = K.es(e, "pestanaAnterior") ? -1 : K.es(e, "pestanaSiguiente") ? 1 : 0;
    if (paso && !this.sala && !escribe) {
      var i = MODOS_PESTANA.indexOf(this.c.modo);
      var otro = MODOS_PESTANA[(i + paso + MODOS_PESTANA.length) % MODOS_PESTANA.length];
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
    Pantalla: Pantalla, // for tests from the console
    // From a friend's chat: host with them or join their room (opens NETWORK BATTLE if it is not on screen)
    conAmigo: function (accion, pub) {
      var p = window.__PR_ONLINE.actual;
      if (p && p.raiz && p.raiz.isConnected) { p.conAmigo(accion, pub); return; }
      window.__PR_ONLINE.pendiente = { accion: accion, pub: pub };
      if (window.__PR_IR) window.__PR_IR("enRed");
    },
  };
})();
