// FRIENDS screens. ACCOUNT box: the USER CODE row (under the username) with COPY, to give the code to a friend.
// CHAT windows: docked at the bottom from the left, side by side, over any screen but battles (hidden while a
// battle is on screen). Each one: clicking its title bar minimizes it (only the bar stays, with the unread count) or
// opens it again, its ACTIONS list (HOST GAME or JOIN GAME, ADD TO FRIENDS, BLOCK; the dropdown of the gym's HEAL) and close. Opening a chat does not open it for the other; to them it opens when a message arrives.
// The network is friends-net.js (window.__PR_AMIGOS).
(function () {
  "use strict";

  var tx = window.PR_IDIOMA.dicc("account");
  var txChat = window.PR_IDIOMA.dicc("friends");
  // Page load, in seconds (Nostr time)
  var DESDE = Math.floor(Date.now() / 1000);

  var CHAT_MAX = 140;
  var CHAT_HISTORIA = 100;
  var COMPROBANDO_MS = 6000;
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
    var vuelta = null;
    // COPIED! only changes the label: the button keeps its parts and its width
    var poner = function (texto) {
      var etq = boton.querySelector(".texto-btn") || boton;
      etq.textContent = texto;
    };
    var boton = ui.boton(t.copiar, function () {
      copiarTexto(valor);
      if (!vuelta) boton.style.width = boton.offsetWidth + "px";
      poner(t.copiado);
      clearTimeout(vuelta);
      vuelta = setTimeout(function () { vuelta = null; poner(t.copiar); boton.style.width = ""; }, 1000);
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
  var ventanas = []; // { pub, el, msgs, input, ... } in opening order (the first at the right)
  var historias = {}; // pub -> [{ yo, texto, at }]

  // The open windows and whether minimized are saved in the profile, so they come back as they were (other screen,
  // after a battle, the game opened again); the lines too (the last CHAT_HISTORIA of each friend)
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
    try { localStorage.setItem(claveHistorias(), JSON.stringify(historias)); } catch (e) { /* unsaved */ }
  }
  function restaurar() {
    try {
      // Before, only while the game was open (sessionStorage): what is there now is kept
      var h = JSON.parse(localStorage.getItem(claveHistorias()) || sessionStorage.getItem(claveHistorias()) || "{}");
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
      // The screen's visual margin too (hud-stages.js Nn): the windows sit on the real bottom
      ["--visual-margin", "--visual-margin-x", "--visual-margin-y"].forEach(function (k) {
        var v = esc ? esc.style.getPropertyValue(k) : "";
        if (capa.style.getPropertyValue(k) !== v) capa.style.setProperty(k, v);
      });
      // Hidden in battles and on loading screens
      // NETWORK GAME off: no chats either
      var oculta = !window.__PR_AMIGOS.started() || enCombate() || !esc || esc.classList.contains("carga") || !!document.querySelector("#app .escenario.carga") || document.getElementById("app").hidden;
      if (capa.hidden !== oculta) capa.hidden = oculta;
      minimizarSinFoco();
    };
    seguir();
    setInterval(seguir, 250);
    // A loading screen (also the one on top of HOME while signing in or out) hides the chats at once
    new MutationObserver(seguir).observe(document.getElementById("app"), { childList: true, subtree: true });
    window.addEventListener("resize", function () { requestAnimationFrame(seguir); });
    // With the gamepad a window without the focus is minimized (really: it stays so with the mouse too), on the
    // gamepad mode coming and on the focus leaving it
    var mirar = function () { requestAnimationFrame(minimizarSinFoco); };
    new MutationObserver(mirar).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    capa.addEventListener("focusout", mirar);
    return capa;
  }

  function minimizarSinFoco() {
    if (!document.documentElement.classList.contains("modo-mando")) return;
    ventanas.forEach(function (v) { if (!v.minimizada && !v.el.contains(document.activeElement)) minimizar(v, true); });
  }

  function ventanaDe(pub) {
    return ventanas.filter(function (v) { return v.pub === pub; })[0] || null;
  }

  // ---------- GIFTS (ACTIONS > SEND GIFT): the room's way (online-screen.js), over the friends network ----------
  // Nothing leaves the profile until the other one says it was received; both connected. The line stays in the
  // conversation with how it ended; one still waiting when the game closes is cancelled (it stays with the giver)
  var REGALO_ESPERA = 8000;
  var regalos = {}; // id -> { pub, d, r, yo, estado, espera }
  var txRegalo = window.PR_IDIOMA.dicc("gifts");
  function lugarRegalo() { return document.querySelector("#app > .escenario") || document.body; }
  function avisoRegalo(texto) {
    var AR = window.__PR_REGALO_ARCHIVO;
    if (AR) AR.aviso(lugarRegalo(), texto, txRegalo().enviarObsequio);
  }
  function mandar(pub, data) {
    return window.__PR_AMIGOS.send(pub, data).then(function () { return true; }, function () { return false; });
  }

  // VIEW PROFILE: the box opens at once and fills when their summary comes (perfil); no answer, it says so
  var PERFIL_ESPERA = 8000;
  var perfiles = {};
  function pedirPerfil(pub) {
    var R = window.__PR_RESUMEN_UI;
    var A = window.__PR_AMIGOS;
    if (!R) return;
    var id = Math.random().toString(36).slice(2, 10);
    var caja = R.mostrar(null, R.tituloDe(A.nameOf(pub)), lugarRegalo());
    if (!caja) return;
    var p = perfiles[id] = { pub: pub, caja: caja };
    var fallo = function () {
      if (perfiles[id] !== p) return;
      delete perfiles[id];
      if (caja.el.isConnected) caja.error(R.noResponde(A.nameOf(pub)));
    };
    p.espera = setTimeout(fallo, PERFIL_ESPERA);
    mandar(pub, { t: "perfilPedir", id: id }).then(function (ok) { if (!ok) { clearTimeout(p.espera); fallo(); } });
  }
  function mensajePerfil(pub, m) {
    var R = window.__PR_RESUMEN_UI;
    var A = window.__PR_AMIGOS;
    var id = String(m.id || "").slice(0, 16);
    if (m.t === "perfilPedir") {
      if (R && !A.isBlocked(pub)) mandar(pub, { t: "perfil", id: id, datos: R.datos() });
      return;
    }
    var p = perfiles[id];
    if (!p || p.pub !== pub) return;
    clearTimeout(p.espera);
    delete perfiles[id];
    if (p.caja.el.isConnected) p.caja.poner(m.datos);
  }
  function regaloMio(pub) {
    for (var id in regalos) {
      var x = regalos[id];
      if (x.yo && x.pub === pub && (x.estado === "ofrecido" || x.estado === "entregando")) return x;
    }
    return null;
  }
  function entradaRegalo(pub, id) {
    return (historias[pub] || []).filter(function (m) { return m.regalo === id; })[0] || null;
  }
  // The end of a gift: saved in its line
  function terminarRegalo(x, estado, texto) {
    clearTimeout(x.espera);
    x.estado = estado;
    var m = entradaRegalo(x.pub, x.d.id);
    if (m) { m.fin = texto; guardarHistorias(); }
    repintarRegalo(x);
  }
  function repintarRegalo(x) {
    var v = ventanaDe(x.pub);
    var m = entradaRegalo(x.pub, x.d.id);
    var cola = v && v.msgs.querySelector('[data-regalo="' + x.d.id + '"] .cola-regalo');
    if (cola && m) pintarCola(cola, m);
    if (v) pintarEstado(v);
  }
  function lineaRegalo(m, nombre) {
    var tg = txRegalo();
    var cola = el("span", "cola-regalo");
    var icono = window.__PR_REGALOS_UI && m.r ? window.__PR_REGALOS_UI.icono(m.r) : null;
    var n = el("div", "msg-chat regalo-chat", { "data-regalo": m.regalo }, icono, " " + (m.yo ? tg.chatEnviaste(nombre) : tg.chatTeEnvia(nombre)) + " ", cola);
    pintarCola(cola, m);
    return n;
  }
  // At the end: links (OPEN, CANCEL), OPENING… or how it ended
  function pintarCola(cola, m) {
    var tg = txRegalo();
    var x = regalos[m.regalo];
    var enlaces = null, texto = m.fin || tg.estadoCancelado;
    if (!m.fin && x) {
      if (x.yo && x.estado === "ofrecido") enlaces = [[tg.cancelar, function () { cancelarRegalo(x); }]];
      else if (!x.yo && x.estado === "nuevo") enlaces = [[tg.abrir, function () { pedirRegalo(x); }]];
      else if (x.estado === "pidiendo" || x.estado === "entregando") texto = tg.estadoAbriendo;
    }
    if (!enlaces) { cola.replaceChildren(el("b", "estado-regalo", null, texto)); return; }
    cola.replaceChildren.apply(cola, enlaces.map(function (par) {
      var a = el("span", "enlace-regalo", { role: "button", tabindex: "0" }, par[0]);
      a.addEventListener("click", par[1]);
      a.addEventListener("keydown", function (e) { window.__PR_KEYS.principal(e, function () { e.stopPropagation(); par[1](); }); });
      return a;
    }));
  }

  // Giver: the room's gift box, then the offer
  function elegirRegalo(pub) {
    var tg = txRegalo();
    if (!window.__PR_REGALOS_UI || regaloMio(pub)) return;
    window.__PR_REGALOS_UI.preparar(lugarRegalo(), { titulo: tg.enviarObsequio, boton: tg.enviar, enviar: function (pedido, r) {
      var R = window.__PR_REGALOS;
      if (regaloMio(pub)) return;
      var d = R.armar(pedido);
      if (!d || d.error) { avisoRegalo(d && d.error === "gimnasio" ? tg.gimnasio : tg.noGuardo); return; }
      var x = { pub: pub, d: d, r: r, yo: true, estado: "ofrecido" };
      regalos[d.id] = x;
      abrir(pub, false);
      agregarLinea(pub, { yo: true, regalo: d.id, r: r });
      repintarRegalo(x);
      mandar(pub, { t: "obsequio", regalo: d }).then(function (ok) { if (!ok && x.estado === "ofrecido") terminarRegalo(x, "cancelado", tg.estadoCancelado); });
    } });
  }
  function cancelarRegalo(x) {
    if (x.estado !== "ofrecido") return;
    mandar(x.pub, { t: "obsequioCancelar", id: x.d.id });
    terminarRegalo(x, "cancelado", txRegalo().estadoCancelado);
  }
  // Receiver: it arrived. false: not shown (invalid, or already heard: the relays send the last seconds again)
  function regaloLlego(pub, m) {
    var R = window.__PR_REGALOS;
    var d = m.regalo;
    if (!d || !d.id || regalos[d.id] || entradaRegalo(pub, d.id)) return false;
    var r = R && window.__PR_REGALOS_UI ? R.resumen(d) : null;
    if (!r) { mandar(pub, { t: "obsequioFallo", id: d.id }); return false; }
    regalos[d.id] = { pub: pub, d: d, r: r, yo: false, estado: "nuevo" };
    return true;
  }
  // Receiver: OPEN. The giver must answer before it is added
  function pedirRegalo(x) {
    var tg = txRegalo();
    if (x.estado !== "nuevo") return;
    x.estado = "pidiendo";
    repintarRegalo(x);
    mandar(x.pub, { t: "obsequioPedir", id: x.d.id }).then(function (ok) {
      if (!ok && x.estado === "pidiendo") terminarRegalo(x, "cancelado", tg.estadoCancelado);
    });
    x.espera = setTimeout(function () {
      if (x.estado !== "pidiendo") return;
      terminarRegalo(x, "cancelado", tg.estadoCancelado);
      avisoRegalo(tg.noResponde(window.__PR_AMIGOS.nameOf(x.pub)));
    }, REGALO_ESPERA);
  }
  function mensajeRegalo(pub, m) {
    var tg = txRegalo();
    var R = window.__PR_REGALOS;
    var id = String(m.id || "");
    var x = regalos[id];
    if (x && x.pub !== pub) return;
    var mio = x && x.yo ? x : null, suyo = x && !x.yo ? x : null;
    var nombre = window.__PR_AMIGOS.nameOf(pub);
    if (m.t === "obsequioPedir") {
      // Giver: still free in the profile? Then the OK, and wait for the receiver
      if (!mio || mio.estado !== "ofrecido") { mandar(pub, { t: "obsequioNo", id: id }); return; }
      if (!R || !R.sigue(mio.d)) {
        mandar(pub, { t: "obsequioNo", id: id });
        terminarRegalo(mio, "cancelado", tg.estadoCancelado);
        avisoRegalo(tg.yaNoTienes);
        return;
      }
      mio.estado = "entregando";
      repintarRegalo(mio);
      mandar(pub, { t: "obsequioDar", id: id });
      // No answer: given up for lost, but a late OK still takes it out (obsequioListo)
      mio.espera = setTimeout(function () {
        if (mio.estado !== "entregando") return;
        terminarRegalo(mio, "cerrado", tg.estadoCancelado);
        avisoRegalo(tg.noResponde(nombre));
      }, REGALO_ESPERA * 2);
    } else if (m.t === "obsequioDar") {
      // Receiver: too late (cancelled here) tells the giver, who keeps it
      if (!suyo || suyo.estado !== "pidiendo") { mandar(pub, { t: "obsequioFallo", id: id }); return; }
      clearTimeout(suyo.espera);
      var yaEnDex = window.__PR_LAB ? window.__PR_LAB.pokedex() : [];
      var res = R.recibir(suyo.d);
      if (res.error) {
        terminarRegalo(suyo, "fallo", tg.estadoFallo);
        mandar(pub, { t: "obsequioFallo", id: id });
        var AR = window.__PR_REGALO_ARCHIVO;
        avisoRegalo(AR ? AR.textoError(res) : tg.formato);
        return;
      }
      terminarRegalo(suyo, "hecho", tg.estadoRecibido);
      mandar(pub, { t: "obsequioListo", id: id });
      if (res.tipo === "pokemon") res.nuevo = yaEnDex.indexOf(res.dex) === -1;
      window.__PR_REGALOS_UI.animar(res, true);
    } else if (m.t === "obsequioListo") {
      // Giver: received. Now it leaves the profile (also if it had been given up for lost: it is theirs now)
      if (!mio || (mio.estado !== "entregando" && mio.estado !== "cerrado")) return;
      var q = R.quitar(mio.d);
      if (q && q.error) window.PR_CONSOLA.warn("regaloNoQuitar", null, q.error);
      terminarRegalo(mio, "hecho", tg.estadoRecibido);
      window.__PR_REGALOS_UI.animar(mio.r, false);
    } else if (m.t === "obsequioFallo") {
      // Giver: the other one could not receive it: it stays here
      if (!mio || (mio.estado !== "ofrecido" && mio.estado !== "entregando")) return;
      terminarRegalo(mio, "fallo", tg.estadoFallo);
      avisoRegalo(tg.noPudoRecibir(nombre));
    } else if (m.t === "obsequioNo") {
      // Receiver: the giver no longer has it
      if (!suyo || suyo.estado !== "pidiendo") return;
      terminarRegalo(suyo, "cancelado", tg.estadoCancelado);
      avisoRegalo(tg.yaNoEsta);
    } else if (m.t === "obsequioCancelar") {
      if (!suyo || suyo.estado !== "nuevo") return;
      terminarRegalo(suyo, "cancelado", tg.estadoCancelado);
    }
  }

  // Time mark above a message: the first one with a time, or after an hour without messages
  var HORA_MS = 3600000;
  function marcaHora(m, antes) {
    if (!m.at || antes && antes.at && m.at - antes.at < HORA_MS) return null;
    var t = txChat().chat;
    var idioma = window.PR_IDIOMA.codigo();
    var d = new Date(m.at);
    var hora = d.toLocaleTimeString(idioma, { hour: "2-digit", minute: "2-digit" });
    var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    var dia = new Date(d); dia.setHours(0, 0, 0, 0);
    var dias = Math.round((hoy - dia) / 86400000);
    var texto = dias === 0 ? t.hoy(hora) : dias === 1 ? t.ayer(hora) : window.PR_IDIOMA.fecha(m.at, "diaMes") + " " + hora;
    return el("div", "msg-hora", null, texto);
  }
  function lineas(v, m, antes) {
    var marca = marcaHora(m, antes);
    return marca ? [marca, linea(v, m)] : [linea(v, m)];
  }

  function linea(v, m) {
    var t = txChat().chat;
    var A = window.__PR_AMIGOS;
    // The name heard with the message (the presence may not have arrived yet)
    var nombre = m.nombre || A.nameOf(v.pub);
    if (m.regalo) return lineaRegalo(m, nombre);
    // BLOCK / UNBLOCK: a line of the game (grey)
    if (m.bloqueo) return el("div", "msg-chat msg-sistema", null, m.bloqueo === "si" ? t.bloqueaste(nombre) : t.desbloqueaste(nombre));
    // Invitations: a line of the game (grey), the received one with JOIN
    if (m.invitacion === "enviada") return el("div", "msg-chat msg-sistema", null, t.invitaste(nombre));
    if (m.invitacion === "recibida") {
      // Hosting or joining from the chat minimizes it: the room's screen is left in sight
      var unirse = window.__PR_UI.boton(t.unirse, function () {
        minimizar(v, true);
        if (window.__PR_ONLINE) window.__PR_ONLINE.conAmigo("unirse", v.pub);
      }, { clase: "chico" });
      return el("div", "msg-chat msg-sistema", null, el("span", null, null, t.teInvita(nombre)), unirse);
    }
    var quien = m.yo ? t.yo : nombre;
    return el("div", "msg-chat", null, el("b", "nick-chat" + (m.yo ? "" : " rol-guest"), null, t.rotulo(quien)), " " + m.texto);
  }

  // The dot (grey checking, green available, yellow in a room or a battle, red not connected), the notice under the
  // lines, ADD TO FRIENDS and the field, as they are now
  function pintarEstado(v) {
    var A = window.__PR_AMIGOS;
    var t = txChat().chat;
    var st = A.status(v.pub);
    var nombre = String(st.apodo || A.codeOf(v.pub));
    v.titulo.textContent = v.noLeidos ? t.conNoLeidos(nombre, v.noLeidos) : nombre;
    // CHECKING until their presence arrives or COMPROBANDO_MS pass
    var comprobando = !st.online && Date.now() - v.desde < COMPROBANDO_MS;
    var ocupado = st.online && (st.estado === "sala" || st.estado === "combate");
    var punto = st.online ? (st.estado === "combate" ? t.enCombate : st.estado === "sala" ? t.enSala : t.disponible) : comprobando ? t.comprobando : t.desconectado;
    v.punto.classList.toggle("conectado", st.online && !ocupado);
    v.punto.classList.toggle("ocupado", ocupado);
    v.punto.classList.toggle("comprobando", comprobando);
    v.punto.setAttribute("aria-label", punto);
    var amigo = A.isFriend(v.pub);
    // CHATS off (SETTINGS > MULTIPLAYER): nothing can be sent
    // Blocked: nothing goes or comes, only UNBLOCK
    var bloqueado = A.isBlocked(v.pub);
    var habla = st.online && A.chats() && !bloqueado;
    v.agregar.hidden = amigo || bloqueado;
    v.quitar.hidden = !amigo;
    v.input.disabled = !habla;
    v.enviar.disabled = !habla;
    v.alojar.disabled = !st.online || bloqueado;
    // Their room is open: HOST GAME is JOIN GAME, into theirs (its width may change with the list open: shapes again)
    v.joins = st.estado === "sala";
    var jugar = v.alojar.querySelector(".texto-btn"), queJugar = v.joins ? t.unirseAccion : t.alojar;
    if (jugar.textContent !== queJugar) { jugar.textContent = queJugar; window.__PR_UI.formar(v.alojar.parentNode); }
    v.perfil.disabled = !st.online || bloqueado || !window.__PR_RESUMEN_UI;
    v.regalo.disabled = !st.online || bloqueado || !!regaloMio(v.pub) || !window.__PR_REGALOS_UI;
    v.bloquear.querySelector(".texto-btn").textContent = bloqueado ? t.desbloquear : t.bloquear;
    if (window.__PR_ICONO && v.bloquear.dataset.icono !== String(bloqueado)) {
      v.bloquear.dataset.icono = String(bloqueado);
      v.bloquear.querySelector(".ico-opcion").replaceChildren(window.__PR_ICONO(bloqueado ? "candadoAbierto" : "prohibido", 1));
    }
    // Under the lines: blocked, not connected, chats off, or where they are (a room or a battle)
    var aviso = bloqueado ? t.avisoBloqueado(nombre) : comprobando ? "" : !st.online ? t.avisoDesconectado(nombre) : !A.chats() ? t.avisoSinChat
      : st.estado === "sala" ? t.avisoSala(nombre) : st.estado === "combate" ? t.avisoCombate(nombre) : "";
    v.aviso.hidden = !aviso;
    v.aviso.textContent = aviso;
  }

  function crear(pub) {
    var ui = window.__PR_UI;
    var A = window.__PR_AMIGOS;
    var t = txChat().chat;
    var v = { pub: pub, minimizada: false, noLeidos: 0, desde: Date.now() };
    // The title is a button for the gamepad (data-foco): pressing it minimizes, like clicking the bar
    v.titulo = el("span", "titulo-bloque dato10", { role: "button", tabindex: "0", "data-foco": "chat-titulo" });
    v.punto = el("span", "punto-chat", { role: "img" });
    var boton = function (texto, aria, fn) {
      var b = ui.boton(texto, fn, { clase: "chico" });
      b.setAttribute("aria-label", aria);
      return b;
    };
    var bCerrar = boton("X", t.cerrar, function () { cerrar(v); });
    bCerrar.dataset.foco = "chat-cerrar";

    // ACTIONS: the gym's HEAL dropdown (potions.js), with HOST GAME and BLOCK
    var abrir = el("button", "btn opciones-chat", { type: "button", "data-forma": "/ /", "aria-haspopup": "listbox", "aria-expanded": "false" },
      el("span", "texto-btn", null, t.menu), el("i", "pr-flecha", { "aria-hidden": "true" }, "\u25be"));
    abrir.dataset.foco = "chat-acciones";
    var lista = el("div", "lista-opciones-chat", { role: "listbox", hidden: "" });
    var caja = el("span", "caja-opciones-chat", null, abrir, lista);
    var cerrarLista = function () { lista.hidden = true; abrir.setAttribute("aria-expanded", "false"); caja.classList.remove("abierta"); };
    // Each action with its icon (hud-stages.js), in the .ico-opcion span so BLOCK / UNBLOCK can change it
    var iconoDe = function (nombre) { return window.__PR_ICONO ? window.__PR_ICONO(nombre, 1) : null; };
    var opcion = function (texto, fn, icono) {
      var b = el("button", "btn", { type: "button", role: "option", "data-forma": "/ /" }, el("span", "ico-opcion", null, iconoDe(icono)), el("span", "texto-btn", null, texto));
      b.addEventListener("click", function (e) { e.stopPropagation(); if (b.disabled) return; cerrarLista(); fn(); });
      lista.append(b);
      return b;
    };
    // VIEW PROFILE: their ACCOUNT SUMMARY (account-summary.js), asked to them (only connected)
    v.perfil = opcion(t.verPerfil, function () { pedirPerfil(pub); }, "persona");
    // HOST GAME: NETWORK BATTLE with the room open, and the invitation in their chat (JOIN GAME: see pintarEstado)
    v.alojar = opcion(t.alojar, function () { minimizar(v, true); if (window.__PR_ONLINE) window.__PR_ONLINE.conAmigo(v.joins ? "unirse" : "alojar", pub); }, "monitor");
    // SEND GIFT: as in the room (only connected, one at a time)
    v.regalo = opcion(t.regalo, function () { elegirRegalo(pub); }, "regalo");
    // ADD TO FRIENDS: only while they are not one
    v.agregar = opcion(t.agregar, function () { A.addPub(pub); pintarEstado(v); }, "manos");
    // REMOVE FRIEND: only while they are one (like ELIMINATE in FRIENDS: the conversation goes too)
    v.quitar = opcion(t.quitarAmigo, function () { A.remove(pub); }, "basura");
    // BLOCK / UNBLOCK: the window stays, to undo it from here
    v.bloquear = opcion(t.bloquear, function () {
      var antes = A.isBlocked(pub);
      if (antes) A.unblock(pub); else A.block(pub);
      agregarLinea(pub, { yo: true, bloqueo: antes ? "no" : "si" });
      pintarEstado(v);
    }, "prohibido");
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
    v.input = el("input", null, { "data-foco": "chat-campo", type: "text", maxlength: String(CHAT_MAX), spellcheck: "false", autocomplete: "off", placeholder: t.pista, "aria-label": t.titulo });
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
    v.enviar.dataset.foco = "chat-enviar";

    var cuerpo = el("div", "cuerpo-bloque", null, v.msgs, v.aviso, el("div", "chat-fila", null, campo, v.enviar));
    v.cuerpo = cuerpo;
    v.el = el("div", "bloque cuadro ventana-chat", { role: "region", "aria-label": t.titulo, "data-acento": "propio" },
      el("div", "marco-bloque", { "data-forma": "/12 /12" }, cabeza, cuerpo));
    v.el.addEventListener("pointerdown", function () { v.el.classList.remove("sin-ver"); });
    // Reaching it with the gamepad also counts as seeing it
    v.el.addEventListener("focusin", function () { v.el.classList.remove("sin-ver"); });
    (historias[pub] || []).forEach(function (m, i, h) { lineas(v, m, h[i - 1]).forEach(function (n) { v.msgs.appendChild(n); }); });
    return v;
  }

  function ordenar() {
    var c = laCapa();
    // At most VENTANAS_MAX on screen, the oldest ones; the next one shows when one is closed
    // Putting them again takes the focus away: it goes back where it was (a window that stays on screen)
    var foco = document.activeElement;
    c.replaceChildren.apply(c, ventanas.slice(0, VENTANAS_MAX).map(function (v) { return v.el; }));
    window.__PR_UI.formar(c);
    if (foco && foco !== document.activeElement && c.contains(foco)) foco.focus({ preventScroll: true });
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
    var nueva = !v;
    if (!v) {
      v = crear(pub);
      // Shown once everything is in place (state, lines, shapes), never half built
      v.el.classList.add("cargando");
      ventanas.push(v);
      ordenar();
      guardarVentanas();
      setTimeout(function () { if (ventanaDe(pub) === v) pintarEstado(v); }, COMPROBANDO_MS + 100);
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
    if (nueva) requestAnimationFrame(function () { requestAnimationFrame(function () {
      window.__PR_UI.formar(v.el);
      v.msgs.scrollTop = v.msgs.scrollHeight;
      v.el.classList.remove("cargando");
    }); });
    if (foco !== false && !v.input.disabled) v.input.focus({ preventScroll: true });
    return v;
  }

  // A message for a window waiting off screen (VENTANAS_MAX already shown): it comes in, and the one leaving the
  // screen (it waits, not closed) is the oldest minimized one, or else the oldest (by its last message), never the
  // focused one
  function alFrente(v) {
    var i = ventanas.indexOf(v);
    if (i < VENTANAS_MAX) return;
    var ultimo = function (x) {
      var h = historias[x.pub] || [];
      return h.length && h[h.length - 1].at || x.desde;
    };
    // The one with the focus never leaves (a key meant for it would go elsewhere)
    var vistas = ventanas.slice(0, VENTANAS_MAX).filter(function (x) { return !x.el.contains(document.activeElement); });
    var min = vistas.filter(function (x) { return x.minimizada; });
    var sale = (min.length ? min : vistas).reduce(function (a, b) { return ultimo(b) < ultimo(a) ? b : a; });
    var j = ventanas.indexOf(sale);
    ventanas[j] = v;
    ventanas[i] = sale;
    ordenar();
    guardarVentanas();
  }

  function agregarLinea(pub, m) {
    var h = historias[pub] = historias[pub] || [];
    var antes = h[h.length - 1];
    if (!m.at) m.at = Date.now();
    h.push(m);
    if (h.length > CHAT_HISTORIA) h.shift();
    guardarHistorias();
    var v = ventanaDe(pub);
    if (!v) return;
    var abajo = v.msgs.scrollHeight - v.msgs.scrollTop - v.msgs.clientHeight < 28;
    lineas(v, m, antes).forEach(function (n) { v.msgs.appendChild(n); });
    if (m.invitacion) window.__PR_UI.formar(v.msgs);
    while (v.msgs.querySelectorAll(".msg-chat").length > CHAT_HISTORIA) v.msgs.removeChild(v.msgs.firstChild);
    if (abajo || m.yo) v.msgs.scrollTop = v.msgs.scrollHeight;
    if (v.minimizada && !m.yo) { v.noLeidos++; pintarEstado(v); }
    // Their message: the name breathes (white / black) until the chat is clicked
    if (!m.yo) v.el.classList.add("sin-ver");
  }

  // Messages and presence from friends-net.js
  function escuchar() {
    var A = window.__PR_AMIGOS;
    A.on(function (e) {
      if (e.t === "message" && /^obsequio./.test(e.data.t)) { mensajeRegalo(e.from, e.data); return; }
      if (e.t === "message" && (e.data.t === "perfilPedir" || e.data.t === "perfil")) { mensajePerfil(e.from, e.data); return; }
      if (e.t === "message" && (e.data.t === "chat" || e.data.t === "invitacion" || e.data.t === "obsequio")) {
        if (e.data.t === "obsequio" && !regaloLlego(e.from, e.data)) return;
        var texto = e.data.t === "chat" ? limpiarTexto(e.data.texto) : "";
        if (!texto && e.data.t === "chat") return;
        // CHATS off (SETTINGS > MULTIPLAYER): their messages are not received (invitations are)
        if (e.data.t === "chat" && !A.chats()) return;
        var v = ventanaDe(e.from);
        // Closed: it opens by itself; minimized in a battle (the layer shows it when the battle ends) or if it was
        // closed minimized
        if (!v) {
          var estabaMin = cerradosMin().indexOf(e.from) >= 0;
          v = abrir(e.from, false);
          if (v) marcarCerradoMin(e.from, false);
          if (v && (enCombate() || estabaMin)) minimizar(v, true);
        }
        if (v) alFrente(v);
        var nombre = String(e.apodo || "").slice(0, 24);
        // Only what arrives now: the relays send again the last seconds' messages on loading the page
        if (window.__PR_DING && e.at >= DESDE) window.__PR_DING();
        // When it was sent (the relays may bring it some seconds later)
        var at = e.at ? Math.min(Date.now(), e.at * 1000) : Date.now();
        agregarLinea(e.from, e.data.t === "obsequio" ? { yo: false, regalo: e.data.regalo.id, r: regalos[e.data.regalo.id].r, nombre: nombre, at: at }
          : e.data.t === "invitacion" ? { yo: false, invitacion: "recibida", nombre: nombre, at: at } : { yo: false, texto: texto, nombre: nombre, at: at });
        return;
      }
      // A friend removed (or blocked): their whole conversation goes, window included
      if (e.t === "friends" && e.removed) {
        delete historias[e.removed];
        guardarHistorias();
        var quitada = ventanaDe(e.removed);
        if (quitada) cerrar(quitada);
      }
      if (e.t === "presence" || e.t === "friends" || e.t === "ajustes") {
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
    // The room asked the friend in (online-screen.js): the line in their chat. An open chat stays as it is (hosting
    // from the chat minimized it: opening it again would cover the room)
    invitacionEnviada: function (pub) { if (!ventanaDe(pub)) abrir(pub, false); agregarLinea(pub, { yo: true, invitacion: "enviada" }); },
    // Unblocked from the FRIENDS tab (online-screen.js): the line, if there is a conversation
    lineaBloqueo: function (pub, si) { if (historias[pub] || ventanaDe(pub)) agregarLinea(pub, { yo: true, bloqueo: si ? "si" : "no" }); },
  };
})();
