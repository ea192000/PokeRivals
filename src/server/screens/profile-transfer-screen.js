// PROFILE TRANSFER screens (profile-transfer.js does the work). ACCOUNT box: ACCOUNT EXPORT row (under USER CODE) with EXPORT (a box
// with the one-time code and the state) and SYNC (this profile's other open devices; the one chosen replaces this
// one). The device that sends because another one asked for it shows its own box. IMPORT PROFILE is in the login
// screen (profile-menu.js).
(function () {
  "use strict";

  var tx = window.PR_IDIOMA.dicc("transfer");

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
  function lugar(contenedor) {
    return contenedor || document.querySelector("#app .escenario") || document.body;
  }
  function enCombate() {
    var a = document.getElementById("arena");
    return !!a && !a.hidden;
  }
  function nombreDispositivo(d, t) {
    var so = t.sistemas[d.so] || t.sistemas.otro;
    // The browser by its name; BROWSER only when it is not known
    return !d.navegador ? so : d.cual ? t.enNavegador(so, d.cual) : t.conNavegador(so);
  }

  // The state line of a box: the text of each step, red when it failed
  function linea() {
    var p = el("p", "estado-traspaso");
    return {
      el: p,
      poner: function (texto, error) { p.textContent = texto || ""; p.classList.toggle("error", !!error); },
    };
  }

  function exportar(contenedor) {
    var ui = window.__PR_UI, T = window.__PR_TRASPASO;
    if (!ui || !T) return;
    var t = tx();
    var codigo = T.codigoNuevo();
    var estado = linea();
    var envio = null;
    // COPY (main button, Enter): the code to the clipboard; COPIED! only changes the label (the button is as wide as
    // the longer of the two from the start, so nothing moves nor gets cut)
    var vuelta = null;
    var copiar = ui.boton(t.copiar, function () {
      if (window.__PR_AMIGOS_UI) window.__PR_AMIGOS_UI.copiar(codigo);
      var etq = copiar.querySelector(".texto-btn") || copiar;
      etq.textContent = t.copiado;
      clearTimeout(vuelta);
      vuelta = setTimeout(function () { vuelta = null; etq.textContent = t.copiar; }, 1000);
    }, { rol: "primario", tecla: "principal" });
    var cuadro = ui.modal(lugar(contenedor), {
      titulo: t.tituloExportar,
      clase: "cuadro-repeticion cuadro-traspaso",
      cuerpo: [el("p", "nota-repeticion", null, t.notaExportar), el("b", "codigo-traspaso", null, codigo), estado.el],
      acciones: [copiar],
      alCerrar: function () { if (envio) envio.cancelar(); },
    });
    envio = T.exportar(codigo, function (e) {
      estado.poner(t.estados[e] || "", e === "error" || e === "vencido" || e === "yaEsta");
    });
    var etq = copiar.querySelector(".texto-btn") || copiar;
    var ancho = copiar.offsetWidth;
    etq.textContent = t.copiado;
    ancho = Math.max(ancho, copiar.offsetWidth);
    etq.textContent = t.copiar;
    copiar.style.minWidth = ancho + "px";
    if (ui.formar) ui.formar(cuadro.el);
  }

  function sincronizar(contenedor) {
    var ui = window.__PR_UI, T = window.__PR_TRASPASO;
    if (!ui || !T) return;
    var t = tx();
    var estado = linea();
    var lista = el("div", "lista-traspaso");
    var quitar = null, vistos = [], trayendo = false;
    var elegido = null;
    // IMPORT (Enter) brings the profile from the device chosen in the list
    var importar = ui.boton(t.importarAccion, function () { if (elegido) preguntar(elegido); }, { rol: "primario", tecla: "principal" });
    importar.disabled = true;
    var cuadro = ui.modal(lugar(contenedor), {
      titulo: t.tituloSincronizar,
      clase: "cuadro-repeticion cuadro-traspaso",
      cuerpo: [el("p", "nota-repeticion", null, t.notaSincronizar), lista, estado.el],
      acciones: [importar],
      alCerrar: function () { if (quitar) quitar(); },
    });
    var formar = function () { if (ui.formar) ui.formar(cuadro.el); };
    var acciones = cuadro.el.querySelector(".acciones-cuadro");
    var cerrar = acciones.querySelector(".cerrar-cuadro");
    var pregunta = [];
    // The question's YES / NO take the place of IMPORT and CLOSE
    var sacarPregunta = function () {
      pregunta.forEach(function (x) { x.remove(); });
      pregunta = [];
      cerrar.hidden = false;
    };
    // Esc while asking is NO (back to the list), not closing the box
    cuadro.el.addEventListener("keydown", function (e) {
      if (!pregunta.length || !window.__PR_KEYS || !window.__PR_KEYS.es(e, "volver")) return;
      e.preventDefault();
      e.stopPropagation();
      pregunta[1].click();
    }, true);
    // The devices found, one per row like the login screen's profiles; the first one comes chosen
    var pintar = function () {
      sacarPregunta();
      if (!elegido && vistos.length) elegido = vistos[0];
      var foco = null;
      lista.replaceChildren.apply(lista, vistos.map(function (d) {
        var es = d === elegido;
        var b = ui.boton(nombreDispositivo(d, t), function () {
          if (elegido === d) return preguntar(d);
          elegido = d;
          pintar();
        }, { chico: true, clase: "dispositivo-traspaso" + (es ? " elegida" : "") });
        b.setAttribute("role", "option");
        b.setAttribute("aria-selected", String(es));
        if (es) foco = b;
        return b;
      }));
      lista.setAttribute("role", "listbox");
      importar.hidden = false;
      importar.disabled = !elegido;
      formar();
      // (the box itself focused: none of its controls is)
      var act = document.activeElement;
      if (foco && (!cuadro.el.contains(act) || act.classList.contains("cuadro") || lista.contains(act) || act === importar)) {
        (act === importar ? importar : foco).focus({ preventScroll: true });
      }
    };
    // Replacing this profile is asked once more
    var preguntar = function (d) {
      if (trayendo) return;
      importar.hidden = true;
      cerrar.hidden = true;
      var si = ui.boton(t.si, function () { traer(d); }, { rol: "primario", tecla: "principal" });
      var no = ui.boton(t.no, function () { estado.poner(""); pintar(); }, { tecla: "volver" });
      pregunta = [si, no];
      acciones.insertBefore(si, cerrar);
      acciones.insertBefore(no, cerrar);
      lista.removeAttribute("role");
      lista.replaceChildren(el("p", "nota-repeticion", null, t.seguro(nombreDispositivo(d, t))));
      formar();
      si.focus({ preventScroll: true });
    };
    var traer = function (d) {
      trayendo = true;
      sacarPregunta();
      importar.hidden = true;
      lista.replaceChildren();
      formar();
      T.traerDe(d.dev, function (e) { estado.poner(t.estados[e] || ""); }).catch(function (err) {
        trayendo = false;
        estado.poner(t.errores[err.message] || t.errores.error, true);
        pintar();
      });
    };
    estado.poner(t.estados.buscandoDispositivos);
    quitar = T.buscar(function (d) {
      vistos.push(d);
      if (!trayendo) { estado.poner(""); pintar(); }
    });
    setTimeout(function () { if (!vistos.length && !trayendo && cuadro.el.isConnected) estado.poner(t.sinDispositivos, true); }, 6000);
    formar();
  }

  // ACCOUNT box: ACCOUNT EXPORT row, below USER CODE
  function filaCuenta(contenedor) {
    var ui = window.__PR_UI;
    if (!ui || !window.__PR_TRASPASO || !window.__PR_AMIGOS) return [];
    var t = tx();
    var botones = el("div", "botones-traspaso", null,
      ui.boton(t.exportar, function () { exportar(contenedor); }, { clase: "chico" }),
      ui.boton(t.sincronizar, function () { sincronizar(contenedor); }, { clase: "chico" }));
    return [el("div", "fila-usuario fila-traspaso", null, el("span", "etiqueta", null, t.etiqueta), el("span", "nota-cuenta", null, t.nota), botones)];
  }

  // This device sends the profile because another one asked for it (SYNC there): a box with the state, outside battles
  // and loading screens (also the one of a battle about to start)
  function alEnviar() {
    var ui = window.__PR_UI;
    var t = tx();
    var app = document.getElementById("app");
    if (!ui || enCombate() || !app || app.hidden || app.querySelector(".escenario.carga")) return function () {};
    var estado = linea();
    var mirar = null;
    var cuadro = ui.modal(lugar(), { titulo: t.tituloSincronizar, clase: "cuadro-repeticion cuadro-traspaso", cuerpo: [estado.el], acciones: [],
      alCerrar: function () { clearInterval(mirar); } });
    if (ui.formar) ui.formar(cuadro.el);
    // A battle or a loading screen coming while it is open closes it (left behind, it would keep ESC from the battle)
    mirar = setInterval(function () {
      if (enCombate() || app.hidden || app.querySelector(".escenario.carga") || !cuadro.el.isConnected) { clearInterval(mirar); if (cuadro.el.isConnected) cuadro.cerrar(); }
    }, 250);
    return function (e) {
      if (e === "esperando") return;
      estado.poner(e === "listo" ? t.enviadoAOtro : t.estados[e] || "", e === "error" || e === "vencido");
    };
  }

  // A copy that could not be written at this start: the profile stayed as it was
  var esperar = setInterval(function () {
    var P = window.__PR_PERFILES, ui = window.__PR_UI;
    if (!P || !ui || !document.querySelector("#app .escenario")) return;
    clearInterval(esperar);
    if (window.__PR_TRASPASO) window.__PR_TRASPASO.alEnviar(alEnviar);
    if (!P.falloDeCopia()) return;
    var t = tx();
    var c = ui.modal(lugar(), { titulo: t.tituloSincronizar, clase: "cuadro-repeticion cuadro-traspaso", cuerpo: [el("p", "nota-repeticion", null, t.fallo)], acciones: [] });
    if (ui.formar) ui.formar(c.el);
  }, 500);

  window.__PR_TRASPASO_UI = { filaCuenta: filaCuenta };
})();
