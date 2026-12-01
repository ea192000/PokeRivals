// Floor of the screens' background (the stadium behind): the usual one on regular screens,
// the gym's field in the gym (and in its battles, results and editor) and the chosen
// arena's in training (with "random", the usual one).
// Also the stands: with an audience (gym / tournament / league) or empty (route / training /
// events / legendaries). resumenDeFin-*.js reads conPublico() when building the stadium.
// - The background is built by resumenDeFin-*.js (stadium), which asks piso() for the floor.
// - index-*.js exposes window.__PR_PISO(mapa) (the floor image of each arena, also the
//   ones the game draws in code), goes back to the usual one on the start screen and on other screens
//   and reports the gym stage when painting it.
// - servidor-local.js sets it when opening each battle; pantalla-entrenamiento.js when choosing the arena.
(function () {
  "use strict";

  var actual = null;
  var conPublico = true;

  // Same marks as versionPublica-*.js (to refresh stands without Vite's helper)
  var VERSION = {
    "gradas-altas.png": "facc527f",
    "gradas-altas-vacias.png": "5eb39d5e",
    "gradas-bajas.png": "b93b148f",
    "gradas-bajas-vacias.png": "d6b19dd4",
  };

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

  function urlGrada(archivo) {
    var v = VERSION[archivo];
    return "/arena/" + archivo + (v ? "?v=" + v : "");
  }

  function aplicarGradas(estadio) {
    var altas = conPublico ? "gradas-altas.png" : "gradas-altas-vacias.png";
    var bajas = conPublico ? "gradas-bajas.png" : "gradas-bajas-vacias.png";
    var a = estadio.querySelector('[data-capa="gradas-altas"]');
    var b = estadio.querySelector('[data-capa="gradas-bajas"]');
    [[a, altas], [b, bajas]].forEach(function (g) {
      var img = g[0], url = urlGrada(g[1]);
      if (!img || img.getAttribute("src") === url) return;
      img.addEventListener("load", repintar, { once: true });
      img.src = url;
    });
  }

  function refrescar() {
    var todos = function () {
      document.querySelectorAll(".estadio .piso").forEach(aplicar);
      document.querySelectorAll(".estadio").forEach(aplicarGradas);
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

  function publico(si) {
    conPublico = si !== false;
    refrescar();
  }

  window.__PR_FONDO = {
    poner: poner,
    gimnasio: function (etapa) { publico(true); poner(mapaDeEtapa(etapa)); },
    aplicar: aplicar,
    repintar: repintar,
    publico: publico,
    conPublico: function () { return conPublico; },
  };
})();
