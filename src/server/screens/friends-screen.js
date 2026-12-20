// FRIENDS screens. ACCOUNT box: the USER CODE row (under the username) with COPY, to give the code to a friend.
// CHAT windows: docked at the bottom from the left, side by side, over any screen but battles (hidden while a
// battle is on screen). Each one: clicking its title bar minimizes it (only the bar stays, with the unread count) or
// opens it again, its ACTIONS list (HOST GAME, ADD TO FRIENDS, BLOCK; the dropdown of the gym's HEAL) and close. Opening a chat does not open it for the other; to them it opens when a message arrives.
// The network is friends-net.js (window.__PR_AMIGOS).
(function () {
  "use strict";

  var tx = window.PR_IDIOMA.dicc("account");
  var txChat = window.PR_IDIOMA.dicc("friends");

  var CHAT_MAX = 140;
  var CHAT_HISTORIA = 80;
  var VENTANAS_MAX = 4; // on screen; the rest wait and come in as these close

  function el(tag, clase, attrs) {
    var e = document.createElement(tag);
    if (clase) e.className = clase;
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    for (var i = 3; i < arguments.length; i++) {
      var h = arguments[i];
      if (h === null || h === undefined || h === false) continue;
      e.append(h);
    }
    return e;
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

  function filaCuenta() {
    var ui = window.__PR_UI;
    if (!ui) return [];
    var t = tx();
    var valor = window.__PR_AMIGOS.identity().code;
    var boton = ui.boton(t.copiar, function () {
      copiarTexto(valor);
      boton.textContent = t.copiado;
      setTimeout(function () { boton.textContent = t.copiar; }, 1000);
    }, { clase: "chico" });
    return [el("div", "fila-usuario fila-codigo-usuario", null, el("span", "etiqueta", null, t.codigoUsuario), el("span", "apodo-cuenta", null, valor), boton)];
  }

  // ---- Chat windows -------------------------------------------------------------------------------------

  function limpiarTexto(x) {
    return String(x === undefined || x === null ? "" : x).replace(/\s+/g, " ").trim().slice(0, CHAT_MAX);
  }
  // The battle's section (#arena) is on screen in every battle, and hidden outside them
  function enCombate() { var a = document.getElementById("arena"); return !!a && !a.hidden; }

  var capa = null;
  var ventanas = []; // { pub, el, msgs, input, ... } in opening order (the newest at the right)
  var historias = {}; // pub -> [{ yo, texto }] while the game is open

  // The open windows and whether minimized are saved in the profile, so they come back as they were (other screen,
  // after a battle, the game opened again); the lines, only while the game is open (sessionStorage)
  var VENTANAS_KEY = "pr.amigos.chats.v1";
  // Chats closed while minimized: when they write again, the chat opens minimized
  var CERRADOS_MIN_KEY = "pr.amigos.chats.cerradosMin.v1";
  function cerradosMin() {
    try { var l = JSON.parse(localStorage.getItem(CERRADOS_MIN_KEY) || "[]"); return Array.isArray(l) ? l : []; } catch (e) { return []; }
  }
  function marcarCerradoMin(pub, si) {
    var l = cerradosMin().filter(function (x) { return x !== pub; });
    if (si) l.push(pub);
    try { localStorage.setItem(CERRADOS_MIN_KEY, JSON.stringify(l.slice(-200))); } catch (e) { /* unsaved */ }
  }
  function claveHistorias() { return "pr.amigos.historias." + window.__PR_AMIGOS.identity().pub.slice(0, 16); }
  function guardarVentanas() {
    try { localStorage.setItem(VENTANAS_KEY, JSON.stringify(ventanas.map(function (v) { return { pub: v.pub, min: v.minimizada }; }))); } catch (e) { /* unsaved */ }
  }
  function guardarHistorias() {
    try { sessionStorage.setItem(claveHistorias(), JSON.stringify(historias)); } catch (e) { /* unsaved */ }
  }
  function restaurar() {
    try {
      var h = JSON.parse(sessionStorage.getItem(claveHistorias()) || "{}");
      if (h && typeof h === "object") historias = h;
    } catch (e) { /* none */ }
    var lista = [];
    try { lista = JSON.parse(localStorage.getItem(VENTANAS_KEY) || "[]"); } catch (e) { /* none */ }
    (Array.isArray(lista) ? lista : []).forEach(function (x) {
      if (!x || !/^[0-9a-f]{64}$/.test(String(x.pub))) return;
      var v = abrir(x.pub, false);
      if (v && x.min) minimizar(v, true);
    });
  }

  // The layer: a stage of its own (same scale as the screen's), outside #app so changing screen keeps the windows
  function laCapa() {
    if (capa) return capa;
    capa = el("div", "escenario capa-chats", { "aria-live": "polite" });
    document.body.appendChild(capa);
    var seguir = function () {
      var esc = document.querySelector("#app > .escenario");
      var tr = esc ? esc.style.transform : "";
      if (capa.style.transform !== tr) capa.style.transform = tr;
      // Hidden in battles and on loading screens
      var oculta = enCombate() || !esc || esc.classList.contains("carga") || document.getElementById("app").hidden;
      if (capa.hidden !== oculta) capa.hidden = oculta;
    };
    seguir();
    setInterval(seguir, 250);
    window.addEventListener("resize", function () { requestAnimationFrame(seguir); });
    return capa;
  }

  function ventanaDe(pub) {
    return ventanas.filter(function (v) { return v.pub === pub; })[0] || null;
  }

  function linea(v, m) {
    var t = txChat().chat;
    var A = window.__PR_AMIGOS;
    // The name heard with the message (the presence may not have arrived yet)
    var nombre = m.nombre || A.nameOf(v.pub);
    // Invitations: a line of the game (grey), the received one with JOIN
    if (m.invitacion === "enviada") return el("div", "msg-chat msg-sistema", null, t.invitaste(nombre));
    if (m.invitacion === "recibida") {
      var unirse = window.__PR_UI.boton(t.unirse, function () {
        if (window.__PR_ONLINE) window.__PR_ONLINE.conAmigo("unirse", v.pub);
      }, { clase: "chico" });
      return el("div", "msg-chat msg-sistema", null, el("span", null, null, t.teInvita(nombre)), unirse);
    }
    var quien = m.yo ? t.yo : nombre;
    return el("div", "msg-chat", null, el("b", "nick-chat" + (m.yo ? "" : " rol-guest"), null, t.rotulo(quien)), " " + m.texto);
  }

  // Header (the dot: green connected, red not), where they are (AVAILABLE, IN A ROOM, IN BATTLE), ADD TO FRIENDS and the field, as they are now
  function pintarEstado(v) {
    var A = window.__PR_AMIGOS;
    var t = txChat().chat;
    var st = A.status(v.pub);
    var nombre = String(st.apodo || A.codeOf(v.pub));
    v.titulo.textContent = v.noLeidos ? t.conNoLeidos(nombre, v.noLeidos) : nombre;
    var online = st.online ? t.conectado : t.desconectado;
    v.punto.classList.toggle("conectado", st.online);
    v.punto.title = online;
    v.punto.setAttribute("aria-label", online);
    // Where they are, to know if they can play (only while connected)
    v.estado.textContent = st.online ? (st.estado === "combate" ? t.enCombate : st.estado === "sala" ? t.enSala : t.disponible) : "";
    v.estado.hidden = !st.online;
    v.estado.classList.toggle("libre", st.online && st.estado !== "combate" && st.estado !== "sala");
    var amigo = A.isFriend(v.pub);
    v.agregar.hidden = amigo;
    v.input.disabled = !st.online;
    v.enviar.disabled = !st.online;
    v.alojar.disabled = !st.online;
    v.aviso.hidden = st.online;
    v.aviso.textContent = st.online ? "" : t.avisoDesconectado(nombre);
  }

  function crear(pub) {
    var ui = window.__PR_UI;
    var A = window.__PR_AMIGOS;
    var t = txChat().chat;
    var v = { pub: pub, minimizada: false, noLeidos: 0 };
    v.titulo = el("span", "titulo-bloque dato10");
    v.punto = el("span", "punto-chat", { role: "img" });
    v.estado = el("span", "estado-chat");
    var boton = function (texto, aria, fn) {
      var b = ui.boton(texto, fn, { clase: "chico" });
      b.setAttribute("aria-label", aria);
      b.title = aria;
      return b;
    };
    var bCerrar = boton("X", t.cerrar, function () { cerrar(v); });

    // ACTIONS: the gym's HEAL dropdown (potions.js), with HOST GAME and BLOCK
    var abrir = el("button", "btn opciones-chat", { type: "button", "data-forma": "/ /", "aria-haspopup": "listbox", "aria-expanded": "false" },
      el("span", "texto-btn", null, t.menu), el("i", "pr-flecha", { "aria-hidden": "true" }, "\u25be"));
    var lista = el("div", "lista-opciones-chat", { role: "listbox", hidden: "" });
    var caja = el("span", "caja-opciones-chat", null, abrir, lista);
    var cerrarLista = function () { lista.hidden = true; abrir.setAttribute("aria-expanded", "false"); caja.classList.remove("abierta"); };
    var opcion = function (texto, fn) {
      var b = el("button", "btn", { type: "button", role: "option", "data-forma": "/ /" }, el("span", "texto-btn", null, texto));
      b.addEventListener("click", function (e) { e.stopPropagation(); if (b.disabled) return; cerrarLista(); fn(); });
      lista.append(b);
      return b;
    };
    // HOST GAME: NETWORK BATTLE with the room open, and the invitation in their chat
    v.alojar = opcion(t.alojar, function () { if (window.__PR_ONLINE) window.__PR_ONLINE.conAmigo("alojar", pub); });
    // ADD TO FRIENDS: only while they are not one
    v.agregar = opcion(t.agregar, function () { A.addPub(pub); pintarEstado(v); });
    opcion(t.bloquear, function () { A.block(pub); cerrar(v); });
    abrir.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!lista.hidden) return cerrarLista();
      lista.hidden = false;
      abrir.setAttribute("aria-expanded", "true");
      caja.classList.add("abierta");
      ui.formar(lista);
      var primera = lista.querySelector("button:not(:disabled):not([hidden])");
      if (primera) primera.focus({ preventScroll: true });
    });
    caja.addEventListener("focusout", function (e) {
      if (!caja.contains(e.relatedTarget)) setTimeout(function () { if (!caja.contains(document.activeElement)) cerrarLista(); }, 0);
    });
    caja.addEventListener("keydown", function (e) {
      var K = window.__PR_KEYS;
      if (lista.hidden) return;
      if (K.es(e, "volver")) { e.preventDefault(); e.stopPropagation(); cerrarLista(); abrir.focus({ preventScroll: true }); return; }
      if (K.es(e, "abajo") || K.es(e, "arriba")) {
        var ops = [].slice.call(lista.querySelectorAll("button:not(:disabled):not([hidden])"));
        var i = ops.indexOf(document.activeElement);
        var j = Math.max(0, Math.min(ops.length - 1, i + (K.es(e, "abajo") ? 1 : -1)));
        e.preventDefault();
        e.stopPropagation();
        if (ops[j]) ops[j].focus({ preventScroll: true });
      }
    });
    v.cerrarLista = cerrarLista;

    var cabeza = el("div", "cabeza-bloque", null, v.punto, v.titulo, el("span", "botones-chat", null, caja, bCerrar));
    // Clicking the title bar minimizes the window or opens it again
    cabeza.addEventListener("click", function (e) { if (!e.target.closest("button, .caja-opciones-chat")) minimizar(v, !v.minimizada); });

    v.msgs = el("div", "chat-msgs", { role: "log", "aria-live": "polite" });
    v.aviso = el("p", "aviso-chat");
    v.input = el("input", null, { type: "text", maxlength: String(CHAT_MAX), spellcheck: "false", autocomplete: "off", placeholder: t.pista, "aria-label": t.titulo });
    var campo = el("label", "campo campo-chat", { "data-forma": "/ /" }, v.input);
    var enviar = function () {
      var texto = limpiarTexto(v.input.value);
      if (!texto || v.input.disabled) return;
      v.input.value = "";
      agregarLinea(pub, { yo: true, texto: texto });
      A.send(pub, { t: "chat", texto: texto }).catch(function () { /* the line stays; the state shows why */ });
    };
    v.input.addEventListener("keydown", function (e) {
      var K = window.__PR_KEYS;
      // The game's keys do not run while typing here; ESC only leaves the field
      e.stopPropagation();
      if (K.principal(e, enviar)) return;
      if (K.es(e, "volver")) { e.preventDefault(); v.input.blur(); }
    });
    v.enviar = ui.boton(t.enviar, enviar, { clase: "chico" });

    var cuerpo = el("div", "cuerpo-bloque", null, v.estado, v.msgs, v.aviso, el("div", "chat-fila", null, campo, v.enviar));
    v.cuerpo = cuerpo;
    v.el = el("div", "bloque cuadro ventana-chat", { role: "dialog", "aria-label": t.titulo, "data-acento": "propio" },
      el("div", "marco-bloque", { "data-forma": "/12 /12" }, cabeza, cuerpo));
    v.el.addEventListener("pointerdown", function () { v.el.classList.remove("sin-ver"); });
    (historias[pub] || []).forEach(function (m) { v.msgs.appendChild(linea(v, m)); });
    return v;
  }

  function ordenar() {
    var c = laCapa();
    // At most VENTANAS_MAX on screen, the oldest ones; the next one shows when one is closed
    c.replaceChildren.apply(c, ventanas.slice(0, VENTANAS_MAX).map(function (v) { return v.el; }));
    window.__PR_UI.formar(c);
  }

  function minimizar(v, si) {
    v.minimizada = si;
    v.cerrarLista();
    guardarVentanas();
    v.el.classList.toggle("minimizada", si);
    if (!si) {
      v.noLeidos = 0;
      v.msgs.scrollTop = v.msgs.scrollHeight;
    }
    pintarEstado(v);
    window.__PR_UI.formar(v.el);
  }

  function cerrar(v) {
    ventanas = ventanas.filter(function (x) { return x !== v; });
    marcarCerradoMin(v.pub, v.minimizada);
    v.el.remove();
    guardarVentanas();
    ordenar();
  }

  // Opens (or brings back) the chat with pub. foco: the field gets the focus
  function abrir(pub, foco) {
    var A = window.__PR_AMIGOS;
    if (!A || !A.started() || A.isBlocked(pub)) return null;
    A.watch(pub);
    A.ping(pub);
    var v = ventanaDe(pub);
    if (!v) {
      v = crear(pub);
      ventanas.push(v);
      ordenar();
      guardarVentanas();
    }
    // Opened by hand while waiting off screen: it takes the last place on screen (that one waits first in line)
    var i = ventanas.indexOf(v);
    if (foco !== false && i >= VENTANAS_MAX) {
      ventanas.splice(i, 1);
      ventanas.splice(VENTANAS_MAX - 1, 0, v);
      ordenar();
      guardarVentanas();
    }
    if (v.minimizada) minimizar(v, false);
    pintarEstado(v);
    v.msgs.scrollTop = v.msgs.scrollHeight;
    if (foco !== false && !v.input.disabled) v.input.focus({ preventScroll: true });
    return v;
  }

  function agregarLinea(pub, m) {
    var h = historias[pub] = historias[pub] || [];
    h.push(m);
    if (h.length > CHAT_HISTORIA) h.shift();
    guardarHistorias();
    var v = ventanaDe(pub);
    if (!v) return;
    var abajo = v.msgs.scrollHeight - v.msgs.scrollTop - v.msgs.clientHeight < 28;
    v.msgs.appendChild(linea(v, m));
    if (m.invitacion) window.__PR_UI.formar(v.msgs);
    while (v.msgs.childNodes.length > CHAT_HISTORIA) v.msgs.removeChild(v.msgs.firstChild);
    if (abajo || m.yo) v.msgs.scrollTop = v.msgs.scrollHeight;
    if (v.minimizada && !m.yo) { v.noLeidos++; pintarEstado(v); }
    // Their message: the name breathes (white / black) until the chat is clicked
    if (!m.yo) v.el.classList.add("sin-ver");
  }

  // Messages and presence from friends-net.js
  function escuchar() {
    var A = window.__PR_AMIGOS;
    A.on(function (e) {
      if (e.t === "message" && (e.data.t === "chat" || e.data.t === "invitacion")) {
        var texto = e.data.t === "chat" ? limpiarTexto(e.data.texto) : "";
        if (!texto && e.data.t === "chat") return;
        var v = ventanaDe(e.from);
        // Closed: it opens by itself; minimized in a battle (the layer shows it when the battle ends) or if it was
        // closed minimized
        if (!v) {
          var estabaMin = cerradosMin().indexOf(e.from) >= 0;
          v = abrir(e.from, false);
          if (v) marcarCerradoMin(e.from, false);
          if (v && (enCombate() || estabaMin)) minimizar(v, true);
        }
        var nombre = String(e.apodo || "").slice(0, 24);
        agregarLinea(e.from, e.data.t === "invitacion" ? { yo: false, invitacion: "recibida", nombre: nombre } : { yo: false, texto: texto, nombre: nombre });
        return;
      }
      if (e.t === "presence" || e.t === "friends") {
        var w = e.pub ? ventanaDe(e.pub) : null;
        (w ? [w] : ventanas).forEach(pintarEstado);
      }
    });
    // The 90 s without news that make someone disconnected are not an event: checked every few seconds
    setInterval(function () { ventanas.forEach(pintarEstado); }, 5000);
  }
  // Once the profile is open (friends-net.js started): listen and bring back the windows
  var esperar = setInterval(function () {
    if (!window.__PR_AMIGOS || !window.__PR_UI || !window.__PR_KEYS || !window.__PR_AMIGOS.started()) return;
    clearInterval(esperar);
    escuchar();
    restaurar();
  }, 200);

  window.__PR_AMIGOS_UI = { filaCuenta: filaCuenta, copiar: copiarTexto };
  window.__PR_CHAT = {
    abrir: abrir,
    cerrarTodas: function () { ventanas.slice().forEach(cerrar); },
    // The room asked the friend in (online-screen.js): the line in their chat
    invitacionEnviada: function (pub) { abrir(pub, false); agregarLinea(pub, { yo: true, invitacion: "enviada" }); },
  };
})();
