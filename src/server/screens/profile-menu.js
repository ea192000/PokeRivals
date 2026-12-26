// Local profiles menu of the login screen.
// The game's login screen (js/game/index.js) calls window.__PR_MENU_INGRESO
// instead of building the Google/Discord buttons, and passes it its own pieces:
//   error:  the screen's error banner
//   boton:  the game's button builder (same styles and shapes)
//   formar: the one that applies the shapes (data-forma) after the content changes
// The profiles are handled by servidor-local.js (window.__PR_PERFILES).
// Styles: menu-perfiles.css
(function () {
  "use strict";

  var textos = window.PR_IDIOMA.dicc("profileMenu");
  var textosTraspaso = window.PR_IDIOMA.dicc("transfer");

  // Menu state: survives the game repainting the screen (language change)
  var estado = { elegido: null, creando: false, borrando: null, hardcore: false, starters: 1, importando: false };

  function elegidoPorDefecto(perfiles, lista) {
    if (estado.elegido && lista.indexOf(estado.elegido) !== -1) return estado.elegido;
    var ultimo = perfiles.ultimo();
    return ultimo && lista.indexOf(ultimo) !== -1 ? ultimo : lista[0];
  }

  function fila(clase) {
    var div = document.createElement("div");
    div.className = clase;
    for (var i = 1; i < arguments.length; i++) div.appendChild(arguments[i]);
    return div;
  }

  // Hardcore (red skull) and NEW GAME + (gold plus, local-server.js nuevaPartidaPlus) next to the name: icons, with
  // their text for screen readers. [[icon, class, text]]
  var MAX_PLUS = 5;
  function marcasPerfil(nombre, t) {
    var P = window.__PR_PERFILES, r = [];
    if (P && P.hardcore && P.hardcore(nombre)) r.push(["calavera", "hardcore", t.marcaHardcore]);
    // One gold plus per NEW GAME + round (at most MAX_PLUS, so a long name still fits)
    var rondas = P && P.newGamePlus ? Math.min(P.newGamePlus(nombre) || 0, MAX_PLUS) : 0;
    for (var i = 0; i < rondas; i++) r.push(["mas", "nueva-partida-plus", t.marcaNuevaPartidaPlus]);
    return r;
  }
  function ponerMarcas(b, nombre, visible, t, icono) {
    var marcas = marcasPerfil(nombre, t);
    if (!marcas.length || !icono) return;
    b.setAttribute("aria-label", [visible].concat(marcas.map(function (x) { return x[2]; }).filter(function (x, i, a) { return a.indexOf(x) === i; })).join(" "));
    // The name stays centered: the icons hang from its right side (the button is a grid)
    var nom = document.createElement("span");
    nom.className = "nombre-con-marcas";
    while (b.firstChild) nom.appendChild(b.firstChild);
    b.appendChild(nom);
    var donde = document.createElement("span");
    donde.className = "marcas-perfil";
    nom.appendChild(donde);
    marcas.forEach(function (x) {
      var s = document.createElement("span");
      s.className = "marca-perfil " + x[1];
      s.setAttribute("role", "img");
      s.setAttribute("aria-label", x[2]);
      s.appendChild(icono(x[0], 1));
      donde.appendChild(s);
    });
  }

  // START MODE: how many starters the profile picks, 1 / 2 / 3 (local-server.js startersOf). The game's option switch, as
  // wide as the name field
  function startModeRow(m, t) {
    var row = fila("start-mode-row");
    var paint = function (focus) {
      var control = window.__PR_OPCIONES(t.modosInicio.map(function (x, i) { return { valor: i + 1, texto: x.nombre }; }), estado.starters, function (n) {
        estado.starters = n;
        paint(true);
      }, { nombre: t.modoInicio });
      Array.prototype.forEach.call(control.children, function (b, i) { conFoco(b, "modo-inicio:" + (i + 1)); });
      row.replaceChildren(control);
      if (row.isConnected && m.formar) m.formar(row);
      if (focus) control.children[estado.starters - 1].focus({ preventScroll: true });
    };
    paint(false);
    return row;
  }

  // The "?" with its box, same classes as the game (con-ayuda / signo-ayuda / globo-ayuda, end-summary.css). lines:
  // [{ nombre (optional), que, clase (optional, of the name) }], one under the other
  function helpBox(label, lines) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "signo-ayuda";
    btn.textContent = "?";
    btn.setAttribute("aria-label", label);
    var globo = document.createElement("span");
    globo.className = "globo-ayuda arriba centro";
    globo.setAttribute("role", "tooltip");
    lines.forEach(function (x) {
      var line = document.createElement("span");
      line.className = "help-line";
      if (x.nombre) {
        var name = document.createElement("b");
        name.textContent = x.nombre;
        if (x.clase) name.className = x.clase;
        line.append(name, " ");
      }
      line.append(x.que);
      globo.appendChild(line);
    });
    var ayuda = document.createElement("span");
    ayuda.className = "con-ayuda";
    ayuda.appendChild(btn);
    ayuda.appendChild(globo);
    // Open/close like in the game (hover + click/focus)
    var abrir = function () { ayuda.classList.add("abierta"); };
    var cerrar = function () { ayuda.classList.remove("abierta"); };
    btn.addEventListener("mouseenter", function () { ayuda.classList.remove("cerrada"); });
    btn.addEventListener("focus", abrir);
    btn.addEventListener("blur", cerrar);
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (ayuda.classList.contains("abierta")) cerrar();
      else abrir();
    });
    return ayuda;
  }

  // HARDCORE MODE: the game's YES / NO switch, and the "?" that explains the start modes and hardcore, one line each
  function filaHardcore(m, t) {
    var txt = document.createElement("span");
    txt.textContent = t.hardcore;
    var control = window.__PR_SI_NO(!!estado.hardcore, function (on) { estado.hardcore = !!on; }, { nombre: t.hardcore });
    Array.prototype.forEach.call(control.children, function (b, i) { conFoco(b, "modo-extremo:" + i); });
    return fila("fila-hardcore", helpBox(t.modoInicio, t.modosInicio.concat([{ nombre: t.hardcore, que: t.hardcoreTip, clase: "hardcore" }]).map(function (x) {
      return { nombre: t.modoNombre(x.nombre), que: x.que, clase: x.clase };
    })), txt, control);
  }

  function vistaNuevo(m, t, lista) {
    var entrada = document.createElement("input");
    entrada.type = "text";
    entrada.maxLength = 24;
    entrada.spellcheck = false;
    entrada.autocomplete = "off";
    entrada.placeholder = t.nombre;
    entrada.setAttribute("aria-label", t.nombre);
    var campo = document.createElement("label");
    campo.className = "campo campo-ingreso";
    campo.setAttribute("data-forma", "/ /");
    campo.appendChild(entrada);

    var volver = function () { estado.creando = false; estado.hardcore = false; estado.starters = 1; m.decir(""); m.pintar(); };
    var crear = function () {
      var nombre = m.perfiles.normalizar(entrada.value);
      if (!nombre) { m.decir(t.sinNombre); entrada.focus(); return; }
      // The name is also the username: at least 3 characters, like changing it later
      if (m.perfiles.nombreVisible(entrada.value).length < 3) { m.decir(t.corto); entrada.focus(); return; }
      if (lista.indexOf(nombre) !== -1) { m.decir(t.yaExiste); entrada.focus(); return; }
      if (lista.length >= m.perfiles.max) { m.decir(t.lleno(m.perfiles.max)); return; }
      // The typed text (not the key) goes along: the name shown keeps its capitals and spaces
      m.perfiles.entrar(entrada.value, { hardcore: !!estado.hardcore, starters: estado.starters });
    };
    entrada.addEventListener("input", function () { m.decir(""); });
    entrada.addEventListener("keydown", function (e) {
      var K = window.__PR_KEYS;
      if (K.es(e, "principal")) { e.preventDefault(); e.stopPropagation(); crear(); }
      if (K.es(e, "volver")) { e.preventDefault(); e.stopPropagation(); volver(); }
    });

    var bVolver = conFoco(m.boton(t.volver, volver, { rol: "primario", clase: "secundario-perfiles" }), "volver-perfiles");
    conFoco(entrada, "nombre-perfil");
    m.foco = entrada;
    return [campo, startModeRow(m, t), filaHardcore(m, t), fila("acciones-perfiles", conFoco(m.boton(t.entrar, crear, { rol: "primario" }), "primario"), bVolver)];
  }

  // IMPORT PROFILE: the code that EXPORT shows on the other device (profile-transfer.js); the profile comes and opens
  function vistaImportar(m, t, lista) {
    var tt = textosTraspaso();
    var T = window.__PR_TRASPASO;
    var entrada = document.createElement("input");
    entrada.type = "text";
    entrada.maxLength = 11;
    entrada.spellcheck = false;
    entrada.autocomplete = "off";
    entrada.placeholder = tt.codigoPista;
    entrada.setAttribute("aria-label", tt.codigo);
    var campo = document.createElement("label");
    campo.className = "campo campo-ingreso";
    campo.setAttribute("data-forma", "/ /");
    campo.appendChild(entrada);
    var trayendo = false;
    var volver = function () { if (trayendo) return; estado.importando = false; m.decir(""); m.pintar(); };
    var bImportar = null;
    var importar = function () {
      if (trayendo) return;
      var codigo = T && T.normalizar(entrada.value);
      if (!codigo) { m.decir(tt.errores.codigo); entrada.focus(); return; }
      // While it looks for the other device nothing can be changed: the code, IMPORT nor BACK
      trayendo = true;
      bImportar.disabled = true;
      bVolver.disabled = true;
      entrada.disabled = true;
      T.importarPerfil(codigo, function (e) { m.decir(tt.estados[e] || "", e === "error" || e === "vencido" || e === "yaEsta" ? "error" : "info"); }).catch(function (err) {
        trayendo = false;
        bImportar.disabled = false;
        bVolver.disabled = false;
        entrada.disabled = false;
        entrada.focus();
        m.decir(err.message === "lleno" ? t.lleno(m.perfiles.max) : tt.errores[err.message] || tt.errores.error);
      });
    };
    entrada.addEventListener("input", function () { m.decir(""); });
    entrada.addEventListener("keydown", function (e) {
      var K = window.__PR_KEYS;
      if (K.es(e, "principal")) { e.preventDefault(); e.stopPropagation(); importar(); }
      if (K.es(e, "volver")) { e.preventDefault(); e.stopPropagation(); volver(); }
    });
    bImportar = conFoco(m.boton(tt.importarAccion, importar, { rol: "primario" }), "primario");
    var bVolver = conFoco(m.boton(t.volver, volver, { rol: "primario", clase: "secundario-perfiles" }), "volver-perfiles");
    conFoco(entrada, "codigo-importar");
    m.foco = entrada;
    return [el("p", "nota-importar", tt.notaImportar), campo, fila("acciones-perfiles", bImportar, bVolver)];
  }
  function el(tag, clase, texto) {
    var e = document.createElement(tag);
    e.className = clase;
    e.textContent = texto;
    return e;
  }
  // IMPORT PROFILE under the profiles list, as wide as their names: a hidden ✕ keeps the delete column and its "?" goes
  // there (only when there is room for one more profile)
  function filaImportar(m, lista) {
    var tt = textosTraspaso();
    var b = m.boton(tt.importar, function () { estado.importando = true; estado.creando = false; estado.borrando = null; m.decir(""); m.pintar(); }, { chico: true, clase: "perfil importar-perfil" });
    if (lista.length >= m.perfiles.max || !window.__PR_TRASPASO) b.disabled = true;
    var hueco = m.boton("✕", function () {}, { chico: true, clase: "hueco-borrar" });
    hueco.tabIndex = -1;
    hueco.setAttribute("aria-hidden", "true");
    return fila("fila-perfil fila-importar", conFoco(b, "importar-perfil"), fila("import-help", hueco, helpBox(tt.importar, [{ que: tt.importarQue }])));
  }

  // data-foco: the game's gamepad navigation (d-pad) only goes through those elements
  function conFoco(el, nombre) {
    el.dataset.foco = nombre;
    return el;
  }

  function vistaLista(m, t, lista) {
    estado.elegido = elegidoPorDefecto(m.perfiles, lista);
    var listado = fila("lista-perfiles");
    listado.setAttribute("role", "listbox");
    var importar = filaImportar(m, lista);
    lista.forEach(function (nombre) {
      if (estado.borrando === nombre) {
        var pregunta = document.createElement("span");
        pregunta.className = "pregunta-perfil";
        pregunta.textContent = t.seguro;
        var no = m.boton(t.no, function () { estado.borrando = null; m.pintar(); }, { chico: true });
        var si = m.boton(t.si, function () {
          estado.borrando = null;
          if (estado.elegido === nombre) estado.elegido = null;
          m.perfiles.borrar(nombre);
          m.pintar();
        }, { rol: "peligro", chico: true });
        listado.appendChild(fila("fila-perfil", pregunta, conFoco(si, "borrar-si"), conFoco(no, "borrar-no")));
        m.foco = no;
        return;
      }
      var elegido = nombre === estado.elegido;
      // The username is shown; the key (nombre) only identifies the profile
      var visible = m.perfiles.nombre ? m.perfiles.nombre(nombre) : nombre;
      var b = m.boton(visible, function () {
        if (estado.elegido === nombre) return m.perfiles.entrar(nombre);
        estado.elegido = nombre;
        m.pintar();
      }, { chico: true, clase: "perfil" + (elegido ? " elegida" : "") });
      ponerMarcas(b, nombre, visible, t, m.icono);
      b.setAttribute("role", "option");
      b.setAttribute("aria-selected", String(elegido));
      if (elegido && !m.foco) m.foco = b;
      var x = m.boton("✕", function () { estado.borrando = nombre; m.pintar(); }, { rol: "peligro", chico: true });
      x.setAttribute("aria-label", t.borrar(visible));
      listado.appendChild(fila("fila-perfil", conFoco(b, "perfil:" + nombre), conFoco(x, "borrar:" + nombre)));
    });

    var bNuevo = m.boton(t.nuevo, function () { estado.creando = true; estado.borrando = null; estado.hardcore = false; estado.starters = 1; m.decir(""); m.pintar(); }, { rol: "primario", clase: "secundario-perfiles" });
    if (lista.length >= m.perfiles.max) bNuevo.disabled = true;
    var bEntrar = m.boton(t.entrar, function () { m.perfiles.entrar(estado.elegido); }, { rol: "primario" });
    // No profiles yet (a new device): only IMPORT PROFILE and NEW PROFILE
    bEntrar.disabled = !lista.length;
    if (!lista.length) m.foco = bNuevo;
    return [listado, importar, fila("acciones-perfiles", conFoco(bEntrar, "primario"), conFoco(bNuevo, "nuevo-perfil"))];
  }

  window.__PR_MENU_INGRESO = function (piezas) {
    var perfiles = window.__PR_PERFILES;
    var raiz = document.createElement("div");
    raiz.className = "menu-perfiles";
    if (!perfiles) return raiz;

    var m = {
      perfiles: perfiles,
      boton: piezas.boton,
      icono: piezas.icono,
      formar: piezas.formar,
      foco: null,
      // tipo: error (default) or info (a step of the import); the game shows it as a floating notice
      decir: function (txt, tipo) { if (piezas.decir) piezas.decir(txt, tipo); else if (piezas.error) piezas.error.textContent = txt; },
      pintar: function () {
        var t = textos();
        var lista = perfiles.lista();
        m.foco = null;
        var hijos = estado.importando ? vistaImportar(m, t, lista) : estado.creando ? vistaNuevo(m, t, lista) : vistaLista(m, t, lista);
        raiz.replaceChildren.apply(raiz, hijos);
        // Already mounted: the game does not shape again, the whole box is shaped (its height changes)
        var caja = raiz.closest(".caja-ingreso");
        if (caja && piezas.formar) piezas.formar(caja);
        var foco = m.foco;
        if (foco) setTimeout(function () { if (foco.isConnected) foco.focus({ preventScroll: true }); }, 0);
        // The chosen profile (none while creating or importing): the game pictures its champion team
        if (piezas.alElegir) piezas.alElegir(estado.importando || estado.creando ? null : estado.elegido);
      },
    };
    m.pintar();
    return raiz;
  };
})();
