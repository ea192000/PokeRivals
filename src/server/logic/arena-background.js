// Floor of the screens' background (the stadium behind): the usual one on regular screens,
// the gym's field in the gym (and in its battles, results and editor) and the chosen
// arena's in training (with "random", the usual one).
// Also the colour of the seats (the arena's) and how full the stands are (0..1): local-server.js decides it for each battle; the other screens show the
// profile's (more people as the medals come). end-summary.js reads porcentaje() when building the stadium, which
// stadium-art.js draws (window.__PR_ESTADIO).
// - The background is built by resumenDeFin.js (stadium), which asks piso() for the floor.
// - index.js exposes window.__PR_PISO(mapa) (the floor image of each arena, also the
//   ones the game draws in code), goes back to the usual one on the start screen and on other screens
//   and reports the gym stage when painting it.
// - servidor-local.js sets it when opening each battle; pantalla-entrenamiento.js when choosing the arena.
(function () {
  "use strict";

  var actual = null;
  var porcentaje = 1;

  // A gym's field is its leader's: the last trainer of the stage
  function mapaDeEtapa(etapa) {
    var datos = window.__PR_ENTRENADORES || {};
    var mapa = null;
    Object.keys(datos).forEach(function (id) {
      if (datos[id] && datos[id].etapa === etapa) mapa = datos[id].mapa || null;
    });
    return mapa;
  }

  function piso() {
    if (!actual || typeof window.__PR_PISO !== "function") return null;
    try { return window.__PR_PISO(actual); } catch (e) { return null; }
  }

  // Repaints the whole stadium. With a non-whole scale (e.g. 1366x768 fullscreen) the stadium's
  // strips end on half pixels: when only the floor or a stand is repainted, WebView2 (exe) leaves
  // a 1px semi-transparent line at those edges that crosses the panels on top. Repainting it all
  // (an invisible outline that changes) clears it.
  var turnoRepinte = 0;
  function repintar() {
    var turno = ++turnoRepinte;
    requestAnimationFrame(function () {
      if (turno !== turnoRepinte) return;
      document.querySelectorAll(".estadio").forEach(function (e) {
        e.style.outline = e.style.outline ? "" : "1px solid transparent";
      });
    });
  }

  // Floors are shown at twice their size, like the usual one (200x200 to 400x400); some are
  // not square (rock, 200x400), so they are measured before being placed
  var medidas = {};
  function tamano(el, url) {
    var aplicar = function (m) {
      if (el.dataset.prPiso !== url) return;
      el.style.backgroundSize = m.w * 2 + "px " + m.h * 2 + "px";
      repintar();
    };
    if (medidas[url]) return aplicar(medidas[url]);
    var img = new Image();
    img.onload = function () {
      medidas[url] = { w: img.naturalWidth, h: img.naturalHeight };
      aplicar(medidas[url]);
    };
    img.src = url;
  }

  // The floor of a background (the stadium's div.piso): the current arena's or the usual one
  function aplicar(el) {
    if (!el.dataset.prPisoBase) el.dataset.prPisoBase = el.style.backgroundImage;
    var url = piso();
    el.dataset.prPiso = url || "";
    if (url) {
      el.style.backgroundImage = 'url("' + url + '")';
      tamano(el, url);
    } else {
      el.style.backgroundImage = el.dataset.prPisoBase;
      el.style.backgroundSize = "";
    }
  }

  // The colour of the seats of the current arena (its decorado.butacas), or null: the stadium's blue
  function butacas() {
    var d = actual && window.__PR_ARENAS ? window.__PR_ARENAS.decorado(actual) : null;
    return d && d.butacas || null;
  }

  function aplicarGradas(estadio) {
    if (!window.__PR_ESTADIO) return;
    var a = estadio.querySelector('[data-capa="high-stands"]');
    var b = estadio.querySelector('[data-capa="low-stands"]');
    [[a, "gradasAltas"], [b, "gradasBajas"]].forEach(function (g) {
      var img = g[0], url = window.__PR_ESTADIO.urlCapa(g[1], porcentaje, 1, butacas());
      if (!img || img.getAttribute("src") === url) return;
      img.addEventListener("load", repintar, { once: true });
      img.src = url;
    });
  }

  function refrescar() {
    // A stadium with data-fijo keeps its own floor and seats (the HALL OF FAME's photos)
    var todos = function () {
      document.querySelectorAll(".estadio:not([data-fijo]) .piso").forEach(aplicar);
      document.querySelectorAll(".estadio:not([data-fijo])").forEach(aplicarGradas);
      repintar();
    };
    todos();
    // The screen that asks for it may still be mounting
    requestAnimationFrame(todos);
  }

  function poner(mapa) {
    mapa = mapa && mapa !== "azar" && mapa !== "estadio" ? mapa : null;
    actual = mapa;
    refrescar();
  }

  // cuanto: 0..1; false = empty; true or nothing = the profile's (local-server.js: __PR_PUBLICO_PERFIL)
  function publico(cuanto) {
    porcentaje = typeof cuanto === "number" ? Math.max(0, Math.min(1, cuanto))
      : cuanto === false ? 0
      : (window.__PR_PUBLICO_PERFIL ? window.__PR_PUBLICO_PERFIL() : 1);
    refrescar();
  }

  window.__PR_FONDO = {
    poner: poner,
    gimnasio: function (etapa, cuanto) { publico(cuanto); poner(mapaDeEtapa(etapa)); },
    aplicar: aplicar,
    repintar: repintar,
    publico: publico,
    porcentaje: function () { return porcentaje; },
    butacas: butacas,
    // The arena on screen now (null: the usual floor), and a stage's gym field (local-server.js: the champion teams)
    mapa: function () { return actual; },
    deEtapa: mapaDeEtapa,
  };
})();
