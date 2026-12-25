// Every keyboard key of the interface (menus, screens, boxes) and the global ones (pause, mute, fullscreen) goes
// through here: what each action is, its key (default or the player's, saved per profile) and its label. Screens ask
// is(e, "section.action") and buttons show label("section.action"), so a label always says the key that really works.
// Keys are KeyboardEvent.key values (letters in lower case): "/" and "?" are characters, not places on the keyboard.
// Fixed actions (arrows, Shift / Alt + arrows, the log keys, numbers) are listed here too but cannot be changed.
(function () {
  "use strict";

  var CLAVE = "pr.uiKeys";

  // usa: the general actions that also work on that screen (a key of the screen cannot take theirs); siempre: a
  // general action that works on every screen.
  // vista: actions shown at different moments of the same screen (only those of the same vista clash)
  // otros: a loose action of a very specific moment; it works like the others of its screen but is listed under
  // OTHER CONTROLS
  // conAyuda: a screen action that may share its key with HELP (general.ayuda), because its screen has no "?"
  // and HELP only takes the key where there is one
  var SECCIONES = [
    { id: "general", acciones: [
      { id: "principal", tecla: "Enter", siempre: true },
      { id: "volver", tecla: "Escape", siempre: true },
      { id: "pestanaAnterior", tecla: "q" },
      { id: "pestanaSiguiente", tecla: "e" },
      // EDIT of the YOUR TEAM strip (home screen, gym, end screens, training)
      { id: "editarEquipo", tecla: "t" },
      { id: "borrar", tecla: "Delete" },
      { id: "buscar", tecla: "/" },
      // Jumps to the next "?" of the screen or box and opens it
      { id: "ayuda", tecla: "h", siempre: true },
    ] },
    { id: "fijas", acciones: [
      { id: "arriba", teclas: ["ArrowUp"] },
      { id: "abajo", teclas: ["ArrowDown"] },
      { id: "izquierda", teclas: ["ArrowLeft"] },
      { id: "derecha", teclas: ["ArrowRight"] },
      { id: "equipoAnterior", teclas: ["ArrowLeft"], mod: "shift" },
      { id: "equipoSiguiente", teclas: ["ArrowRight"], mod: "shift" },
      { id: "ordenAntes", teclas: ["ArrowLeft"], mod: "alt" },
      { id: "ordenDespues", teclas: ["ArrowRight"], mod: "alt" },
      { id: "registroArriba", teclas: ["ArrowUp", "PageUp"] },
      { id: "registroAbajo", teclas: ["ArrowDown", "PageDown"] },
      { id: "siguienteCampo", teclas: ["Tab"], conShift: true },
      { id: "espacio", teclas: [" "] },
    ] },
    { id: "global", acciones: [
      { id: "pausa", tecla: "Escape" },
      { id: "silenciar", tecla: "m" },
      { id: "pantallaCompleta", tecla: "F11" },
    ] },
    { id: "tienda", usa: ["principal", "volver", "pestanaAnterior", "pestanaSiguiente", "buscar"], acciones: [
      { id: "comprar", tecla: "b" },
      { id: "vender", tecla: "l" },
    ] },
    { id: "laboratorio", usa: ["principal", "volver"], acciones: [
      { id: "intercambio", tecla: "x" },
      // LEAVE IN DAYCARE and HATCH are the same button (one or the other is shown)
      { id: "crianza", tecla: "c" },
      { id: "cosechar", tecla: "g" },
    ] },
    { id: "entrenamiento", usa: ["principal", "volver", "editarEquipo", "pestanaAnterior", "pestanaSiguiente"], acciones: [
      { id: "ver", tecla: "v" },
      // VIEW REPLAY: also PLAY in the replays tab of network battle
      { id: "repeticion", tecla: "r", tambien: ["red:repeticiones"] },
      { id: "editarRival", tecla: "f" },
    ] },
    { id: "hub", usa: ["principal", "volver", "editarEquipo", "cantidades"], acciones: [
      { id: "gimnasio", tecla: "g" },
      // SEND-OUT ORDER: only in the middle of an encounter
      { id: "orden", tecla: "l" },
      // ROUTE BATTLE: also in the gym, the welcome box and the end screens (lost gym fight, ANOTHER ROUTE)
      { id: "ruta", tecla: "r", tambien: ["gimnasio", "bienvenida", "finCombate:derrota", "finCombate:ruta"] },
      { id: "desafios", tecla: "c" },
      // HOW TO PLAY shares its key with HELP (conAyuda): the home screen has no "?", so HELP lets the key through
      { id: "comoSeJuega", tecla: "h", conAyuda: true },
      // SETTINGS here and in How to play; SET UP in training and network battle
      { id: "configurar", tecla: "o", tambien: ["entrenamiento", "red"] },
    ] },
    // Screens with tabs and no keys of their own (Pokédex / Atlas, missions / achievements, settings): not shown
    { id: "pestanas", usa: ["pestanaAnterior", "pestanaSiguiente", "buscar"], acciones: [] },
    // The gym's keys are general ones and ROUTE BATTLE (home screen's): not shown
    { id: "gimnasio", usa: ["principal", "volver", "editarEquipo"], acciones: [] },
    { id: "editor", usa: ["principal", "volver", "buscar", "borrar"], acciones: [
      { id: "deshacer", tecla: "z" },
      { id: "pendiente", tecla: "p" },
      { id: "equipos", tecla: "l" },
      { id: "objeto", tecla: "i" },
      { id: "baya", tecla: "b" },
      // LEVEL UP: also on the medal screen
      { id: "subir", tecla: "u", tambien: ["finCombate:medalla"] },
      { id: "evolucionar", tecla: "v" },
      { id: "reintentar", tecla: "r" },
      { id: "movimientosNuevos", tecla: "n" },
    ] },
    { id: "equipos", usa: ["principal", "volver", "borrar"], acciones: [
      { id: "nuevo", tecla: "n" },
      { id: "copiar", tecla: "c" },
      { id: "favorito", tecla: "f" },
      { id: "renombrar", tecla: "r" },
    ] },
    { id: "safari", usa: ["principal", "volver"], acciones: [
      // MAX of the safari (the id stays from THROW 10, saved keys use it)
      { id: "tirar10", tecla: "x", otros: true },
    ] },
    { id: "red", usa: ["principal", "volver", "pestanaAnterior", "pestanaSiguiente", "borrar", "editarEquipo"], acciones: [
      { id: "comprobar", tecla: "c", vista: "salas" },
      { id: "conversacion", tecla: "c", vista: "amigos" },
      { id: "exportar", tecla: "x", vista: "repeticiones" },
    ] },
    { id: "bienvenida", usa: ["principal", "volver"], acciones: [] },
    { id: "pausa", usa: ["volver"], acciones: [
      { id: "salir", tecla: "x", otros: true },
    ] },
    { id: "finCombate", usa: ["principal", "volver", "editarEquipo"], acciones: [
      { id: "guardar", tecla: "r", vista: "combate" },
      { id: "verRegistro", tecla: "l", vista: "combate" },
      // ACHIEVEMENTS: end of a legendary encounter (lost; won, it is the main action)
      { id: "logros", tecla: "c", vista: "legendario", otros: true },
    ] },
  ];

  // Shown in the INTERFACE box but not changeable: name text key and the keys (as rotuloTecla writes them)
  var INFORMATIVAS = [
    { id: "mover", teclas: ["↑", "↓", "←", "→"] },
    { id: "equipo", teclas: ["SHIFT + ← →"] },
    { id: "orden", teclas: ["ALT + ← →"] },
    { id: "registro", teclas: ["↑", "↓", "PageUp", "PageDown"] },
    { id: "cantidades", teclas: ["0 – 9"] },
    { id: "movimiento", teclas: ["SHIFT + 1 – 4"] },
  ];
  var CANTIDADES = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

  var porId = {}, porSeccion = {};
  SECCIONES.forEach(function (s) {
    porSeccion[s.id] = s;
    s.acciones.forEach(function (a) {
      a.seccion = s;
      a.clave = s.id + "." + a.id;
      porId[a.clave] = a;
      // General and fixed actions are also asked for by their bare name
      if (s.id === "general" || s.id === "fijas") porId[a.id] = a;
    });
  });

  function normal(k) {
    return typeof k === "string" && k.length === 1 ? k.toLowerCase() : k;
  }

  var cache = { crudo: undefined, mapa: {} };
  function guardadas() {
    var crudo = null;
    try { crudo = localStorage.getItem(CLAVE); } catch (e) { /* no storage */ }
    if (crudo !== cache.crudo) {
      var m = {};
      try { m = crudo ? JSON.parse(crudo) : {}; } catch (e) { m = {}; }
      cache = { crudo: crudo, mapa: m && typeof m === "object" ? m : {} };
    }
    return cache.mapa;
  }

  function accion(id) {
    var a = porId[id];
    if (!a) throw new Error("ui-keys: unknown action " + id);
    return a;
  }

  // The keys of an action: the saved one, or its default
  function teclasDe(id) {
    var a = accion(id);
    if (a.teclas) return a.teclas;
    var g = guardadas()[a.clave];
    return [typeof g === "string" && g ? g : a.tecla];
  }
  function tecla(id) { return teclasDe(id)[0]; }

  // True if the key event is that action. Ctrl / Meta never; Alt and Shift only where the action asks for them
  // (letters and characters ignore Shift: "?" needs it on most keyboards)
  function es(e, id) {
    if (!e || typeof e.key !== "string" || e.ctrlKey || e.metaKey) return false;
    var a = accion(id);
    if (a.mod === "alt" ? !e.altKey : e.altKey) return false;
    var k = normal(e.key);
    if (k.length > 1 && !a.conShift && (a.mod === "shift") !== !!e.shiftKey) return false;
    return teclasDe(id).some(function (t) { return normal(t) === k; });
  }

  // The main key: on a focused button it presses that button, elsewhere it runs fn. True if it did something here;
  // false too for Enter / Space on a button, which the browser presses by itself (the event must go on untouched)
  function principal(e, fn) {
    if (!es(e, "principal")) return false;
    var t = e.target;
    if (t instanceof HTMLElement && (t instanceof HTMLButtonElement || t.getAttribute("role") === "button")) {
      if (e.key === "Enter" || e.key === " ") return false;
      e.preventDefault();
      t.click();
      return true;
    }
    e.preventDefault();
    if (fn) fn(e);
    return true;
  }

  // Typing in a field: the screen's letter keys stay out
  function escribiendo(e) {
    var t = e && e.target;
    return t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement ||
      (t instanceof HTMLInputElement && !/^(checkbox|radio|button|range)$/.test(t.type));
  }

  // 0-9 typed (a quantity, a place in the team), or null
  function numero(e) {
    if (!e || e.ctrlKey || e.metaKey || e.altKey || CANTIDADES.indexOf(e.key) < 0) return null;
    return Number(e.key);
  }

  // Shift + 1-9 by the key's place (the character changes with the keyboard: "!", "\""...): its number, or null
  function numeroConShift(e) {
    var m = e && e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey && /^Digit([0-9])$/.exec(e.code || "");
    return m ? Number(m[1]) : null;
  }

  // The direction of a plain arrow (arriba / abajo / izquierda / derecha), or null
  function flecha(e) {
    var d = ["arriba", "abajo", "izquierda", "derecha"];
    for (var i = 0; i < d.length; i++) if (es(e, d[i])) return d[i];
    return null;
  }

  function textos() { return window.PR_IDIOMA.dicc("uiKeys")(); }
  function nombres() { return window.PR_IDIOMA.dicc("controls")().nombres || {}; }

  // How a key is written on labels and in the settings
  function rotuloTecla(k) {
    var n = nombres();
    var fijos = { Enter: "ENTER", Escape: "ESC", " ": n.Space, ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→" };
    var r = fijos[k] || n[k] || k;
    return String(r).toUpperCase();
  }
  function rotulo(id) { return rotuloTecla(tecla(id)); }
  // For texts: in touch mode the back key is the device's back button
  function rotuloTexto(id) {
    return id === "volver" && document.documentElement.classList.contains("modo-tactil") ? textos().atras : rotulo(id);
  }
  function tactil() { return document.documentElement.classList.contains("modo-tactil"); }

  // Gamepad button shown next to the label, for the actions the gamepad also has in menus
  function mando(id) {
    var a = porId[id];
    if (!a) return null;
    return a.clave === "general.principal" ? "confirmar" : a.clave === "general.volver" ? "volver" : a.clave === "global.pausa" ? "pausa" : null;
  }

  // Keys nobody can take: the ones the browser or the system keeps, and the fixed ones (arrows, Tab, Space)
  var RESERVADAS = /^(Shift|Control|Alt|AltGraph|Meta|OS|CapsLock|NumLock|ScrollLock|Tab|Arrow\w+|PageUp|PageDown|ContextMenu|Dead|Unidentified|Process|F5|F12| )$/;
  function valida(k) {
    return typeof k === "string" && k !== "" && !RESERVADAS.test(k);
  }

  // Combat keys are KeyboardEvent.code: the character they give, to compare with the global ones
  function deCodigo(c) {
    var m = /^Key([A-Z])$/.exec(c) || /^(?:Digit|Numpad)([0-9])$/.exec(c);
    if (m) return m[1].toLowerCase();
    return { Space: " ", NumpadAdd: "+", NumpadSubtract: "-" }[c] || c;
  }

  // Sections whose keys work at the same time as a key of section s (vista v)
  function choques(a) {
    var s = a.seccion, lista = [];
    var todas = function (sec, filtro) {
      sec.acciones.forEach(function (b) { if (b !== a && (!filtro || filtro(b))) lista.push(b); });
    };
    var general = SECCIONES[0], global = SECCIONES[2];
    if (s.id === "global") {
      // Pause only works in battle: it may share the key with BACK. Mute and fullscreen work everywhere
      if (a.id === "pausa") todas(global);
      else SECCIONES.forEach(function (sec) { if (sec.id !== "fijas") todas(sec); });
      return lista;
    }
    todas(global, function (b) { return b.id !== "pausa"; });
    // General keys never share a key with each other nor with any screen key, wherever they work (HELP may with
    // the conAyuda ones)
    if (s.id === "general") {
      SECCIONES.forEach(function (sec) { if (sec.id !== "fijas" && sec !== global) todas(sec, function (b) { return !(a.id === "ayuda" && b.conAyuda); }); });
      return lista;
    }
    // Screen keys: every key of its own section, those of other sections that share a screen (and a vista) with it,
    // and every general key
    todas(s);
    SECCIONES.forEach(function (sec) {
      if (sec !== s && sec !== general && sec !== global && sec.id !== "fijas") todas(sec, function (b) { return juntos(a, b); });
    });
    todas(general, function (b) { return !(a.conAyuda && b.id === "ayuda"); });
    return lista;
  }

  // Where a screen key works: its section (and vista) and the other screens it is also on (tambien: "seccion" or
  // "seccion:vista"), so the same action is not repeated
  function lugares(a) {
    return [{ s: a.seccion.id, v: a.vista }].concat((a.tambien || []).map(function (t) {
      var p = t.split(":");
      return { s: p[0], v: p[1] };
    }));
  }
  function juntos(a, b) {
    return lugares(a).some(function (x) {
      return lugares(b).some(function (y) { return x.s === y.s && (!x.v || !y.v || x.v === y.v); });
    });
  }

  function guardar(m) {
    try { localStorage.setItem(CLAVE, JSON.stringify(m)); } catch (e) { /* no storage */ }
    refrescar();
  }

  // Gives the action that key. Same screen: the other action takes the old key (swap). Taken by a general or global
  // one, or by a combat key (mute / fullscreen): refused, with who has it
  function poner(id, k) {
    var a = accion(id);
    k = normal(k);
    if (a.teclas) return { ok: false, motivo: "fija" };
    if (!valida(k)) return { ok: false, motivo: "reservada" };
    if (a.seccion.usa && a.seccion.usa.indexOf("cantidades") >= 0 && CANTIDADES.indexOf(k) >= 0) return { ok: false, motivo: "ocupada", de: "cantidades" };
    var viejo = tecla(a.clave);
    if (normal(viejo) === k) return { ok: true, intercambio: null };
    var otro = choques(a).filter(function (b) { return teclasDe(b.clave).some(function (t) { return normal(t) === k; }); })[0];
    if (a.seccion.id === "global" && window.__PR_TECLA_DE_COMBATE && window.__PR_TECLA_DE_COMBATE(function (c) { return deCodigo(c) === k; }))
      return { ok: false, motivo: "combate" };
    var m = Object.assign({}, guardadas());
    if (otro && otro.seccion !== a.seccion) return { ok: false, motivo: "ocupada", de: otro.clave };
    m[a.clave] = k;
    if (otro) m[otro.clave] = viejo;
    guardar(m);
    return { ok: true, intercambio: otro ? otro.clave : null };
  }

  // A combat key (KeyboardEvent.code) that would clash with pause / mute / fullscreen: their action, or null
  function globalDeCodigo(c) {
    var k = deCodigo(c);
    var a = ["global.pausa", "global.silenciar", "global.pantallaCompleta"].filter(function (id) { return normal(tecla(id)) === k; })[0];
    return a || null;
  }

  // Back to the default keys: those actions (the KEYBOARD box: pause), or all but pause (the INTERFACE box)
  function restablecer(claves) {
    var m = Object.assign({}, guardadas());
    Object.keys(m).forEach(function (c) {
      if (claves ? claves.indexOf(c) >= 0 : c !== "global.pausa") delete m[c];
    });
    guardar(m);
  }

  // Labels already on screen follow a change (the box opens on top of the screen)
  function refrescar() {
    var t = document.querySelectorAll("[data-tecla]");
    for (var i = 0; i < t.length; i++) {
      var r = t[i].querySelector(".rotulo-tecla") || t[i];
      if (porId[t[i].dataset.tecla]) r.textContent = rotulo(t[i].dataset.tecla);
    }
  }

  window.__PR_KEYS = {
    es: es,
    principal: principal,
    escribiendo: escribiendo,
    numero: numero,
    numeroConShift: numeroConShift,
    flecha: flecha,
    tecla: tecla,
    rotulo: rotulo,
    rotuloTexto: rotuloTexto,
    tactil: tactil,
    rotuloTecla: rotuloTecla,
    mando: mando,
    existe: function (id) { return !!porId[id]; },
    poner: poner,
    restablecer: restablecer,
    globalDeCodigo: globalDeCodigo,
    normal: normal,
    secciones: SECCIONES,
    informativas: INFORMATIVAS,
    textos: textos,
  };
})();
