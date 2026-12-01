// Local profiles menu of the login screen.
// The game's login screen (assets/index-*.js) calls window.__PR_MENU_INGRESO
// instead of building the Google/Discord buttons, and passes it its own pieces:
//   error:  the screen's error banner
//   boton:  the game's button builder (same styles and shapes)
//   formar: the one that applies the shapes (data-forma) after the content changes
// The profiles are handled by servidor-local.js (window.__PR_PERFILES).
// Styles: menu-perfiles.css
(function () {
  "use strict";

  var TEXTOS = {
    es: {
      entrar: "ENTRAR", nuevo: "NUEVO", volver: "VOLVER", nombre: "NOMBRE",
      si: "SÍ, BORRAR", no: "NO", seguro: "¿Estás seguro?",
      sinNombre: "Escribe un nombre.", yaExiste: "Ese perfil ya existe.",
      lleno: function (n) { return "Máximo " + n + " perfiles."; },
      borrar: function (n) { return "BORRAR " + n.toUpperCase(); },
      hardcore: "MODO HARDCORE",
      hardcoreTip: "Si un Pokémon se debilita en combate real, se pierde para siempre (equipo y colección). El objeto y la baya vuelven al inventario. No aplica en Entrenamiento. No se puede desactivar después.",
      hardcoreMarca: "hardcore"
    },
    en: {
      entrar: "SIGN IN", nuevo: "NEW", volver: "BACK", nombre: "NAME",
      si: "YES, DELETE", no: "NO", seguro: "Are you sure?",
      sinNombre: "Type a name.", yaExiste: "That profile already exists.",
      lleno: function (n) { return "Up to " + n + " profiles."; },
      borrar: function (n) { return "DELETE " + n.toUpperCase(); },
      hardcore: "HARDCORE MODE",
      hardcoreTip: "If a Pokémon faints in a real battle, it's gone forever (party and collection). Held item and berry return to the bag. Training is exempt. Can't be turned off later.",
      hardcoreMarca: "hardcore"
    },
  };
  function textos() { return document.documentElement.lang === "en" ? TEXTOS.en : TEXTOS.es; }

  // Menu state: survives the game repainting the screen (language change)
  var estado = { elegido: null, creando: false, borrando: null, hardcore: false };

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

  function etiquetaPerfil(nombre, t) {
    if (window.__PR_PERFILES && window.__PR_PERFILES.hardcore && window.__PR_PERFILES.hardcore(nombre)) {
      return nombre + " (" + t.hardcoreMarca + ")";
    }
    return nombre;
  }

  function filaHardcore(m, t) {
    // Same classes as the game (con-ayuda / signo-ayuda / globo-ayuda from resumenDeFin.css)
    var wrap = document.createElement("div");
    wrap.className = "fila-hardcore";
    var lab = document.createElement("label");
    lab.className = "texto-hardcore";
    var check = document.createElement("input");
    check.type = "checkbox";
    check.checked = !!estado.hardcore;
    check.addEventListener("change", function () { estado.hardcore = !!check.checked; });
    var txt = document.createElement("span");
    txt.textContent = t.hardcore;
    lab.appendChild(check);
    lab.appendChild(txt);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "signo-ayuda";
    btn.textContent = "?";
    btn.setAttribute("aria-label", t.hardcore);
    var globo = document.createElement("span");
    globo.className = "globo-ayuda arriba centro";
    globo.setAttribute("role", "tooltip");
    globo.textContent = t.hardcoreTip;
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
    wrap.appendChild(lab);
    wrap.appendChild(ayuda);
    return wrap;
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

    var volver = function () { estado.creando = false; estado.hardcore = false; m.decir(""); m.pintar(); };
    var crear = function () {
      var nombre = m.perfiles.normalizar(entrada.value);
      if (!nombre) { m.decir(t.sinNombre); entrada.focus(); return; }
      if (lista.indexOf(nombre) !== -1) { m.decir(t.yaExiste); entrada.focus(); return; }
      if (!m.perfiles.entrar(nombre, { hardcore: !!estado.hardcore })) m.decir(t.lleno(m.perfiles.max));
    };
    entrada.addEventListener("input", function () { m.decir(""); });
    entrada.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); crear(); }
      if (e.key === "Escape" && lista.length) { e.preventDefault(); e.stopPropagation(); volver(); }
    });

    var bVolver = conFoco(m.boton(t.volver, volver, { rol: "primario", clase: "secundario-perfiles" }), "volver-perfiles");
    bVolver.disabled = lista.length === 0;
    conFoco(entrada, "nombre-perfil");
    m.foco = entrada;
    return [campo, filaHardcore(m, t), fila("acciones-perfiles", conFoco(m.boton(t.entrar, crear, { rol: "primario" }), "primario"), bVolver)];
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
      var etiqueta = etiquetaPerfil(nombre, t);
      var b = m.boton(etiqueta, function () {
        if (estado.elegido === nombre) return m.perfiles.entrar(nombre);
        estado.elegido = nombre;
        m.pintar();
      }, { chico: true, clase: "perfil" + (elegido ? " elegida" : "") });
      b.setAttribute("role", "option");
      b.setAttribute("aria-selected", String(elegido));
      if (elegido && !m.foco) m.foco = b;
      var x = m.boton("✕", function () { estado.borrando = nombre; m.pintar(); }, { rol: "peligro", chico: true });
      x.setAttribute("aria-label", t.borrar(nombre));
      listado.appendChild(fila("fila-perfil", conFoco(b, "perfil:" + nombre), conFoco(x, "borrar:" + nombre)));
    });

    var bNuevo = m.boton(t.nuevo, function () { estado.creando = true; estado.borrando = null; estado.hardcore = false; m.decir(""); m.pintar(); }, { rol: "primario", clase: "secundario-perfiles" });
    if (lista.length >= m.perfiles.max) { bNuevo.disabled = true; bNuevo.title = t.lleno(m.perfiles.max); }
    var bEntrar = m.boton(t.entrar, function () { m.perfiles.entrar(estado.elegido); }, { rol: "primario" });
    return [listado, fila("acciones-perfiles", conFoco(bEntrar, "primario"), conFoco(bNuevo, "nuevo-perfil"))];
  }

  window.__PR_MENU_INGRESO = function (piezas) {
    var perfiles = window.__PR_PERFILES;
    var raiz = document.createElement("div");
    raiz.className = "menu-perfiles";
    if (!perfiles) return raiz;

    var m = {
      perfiles: perfiles,
      boton: piezas.boton,
      foco: null,
      decir: function (txt) { if (piezas.error) piezas.error.textContent = txt; },
      pintar: function () {
        var t = textos();
        var lista = perfiles.lista();
        m.foco = null;
        var hijos = estado.creando || lista.length === 0 ? vistaNuevo(m, t, lista) : vistaLista(m, t, lista);
        raiz.replaceChildren.apply(raiz, hijos);
        // Already mounted: the game does not shape again, the whole box is shaped (its height changes)
        var caja = raiz.closest(".caja-ingreso");
        if (caja && piezas.formar) piezas.formar(caja);
        var foco = m.foco;
        if (foco) setTimeout(function () { if (foco.isConnected) foco.focus({ preventScroll: true }); }, 0);
      },
    };
    m.pintar();
    return raiz;
  };
})();
