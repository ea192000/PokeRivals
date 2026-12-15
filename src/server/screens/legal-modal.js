// Legal notice and privacy inside the game, in the same modal that SETTINGS uses.
// The "Legal notice" link in the footer (js/game/index.js, BC) calls
//   window.__PR_LEGAL(modal, contenedor, cual)
//   modal:      the game's modal function (title, class, body -> {el, cerrar})
//   contenedor: where the modal is mounted (the current screen)
//   cual:       "aviso" or "privacidad"
// The content comes from the HTML pages in static/ (one per language), so they can be
// edited like normal documents. Styles: modal-legal.css
(function () {
  "use strict";

  // Each language's pages are in src/languages/languages.json ("paginas")
  function paginas(codigo) {
    var d = window.PR_IDIOMA.datos(codigo);
    return (d && d.paginas) || {};
  }
  // Links between pages (href="/static/privacy-es.html"...) -> which document they open
  var POR_ENLACE = {};
  window.PR_IDIOMA.lista().forEach(function (codigo) {
    var p = paginas(codigo);
    Object.keys(p).forEach(function (cual) { POR_ENLACE["/" + p[cual]] = cual; });
  });

  var cargadas = {};

  function cargar(archivo) {
    if (!cargadas[archivo]) {
      cargadas[archivo] = fetch("/" + archivo)
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.text();
        })
        .then(function (html) {
          var main = new DOMParser().parseFromString(html, "text/html").querySelector("main");
          if (!main) throw new Error(window.PR_CONSOLA.texto("sinMain"));
          return main;
        });
      cargadas[archivo].catch(function () { delete cargadas[archivo]; });
    }
    return cargadas[archivo];
  }

  // Title (the h1 without "PokeRivals: ") and body ready for the modal
  function preparar(main, abrirOtro) {
    var h1 = main.querySelector("h1");
    var titulo = h1 ? h1.textContent.replace(/^PokeRivals:\s*/i, "") : "";
    var texto = document.createElement("div");
    texto.className = "texto-legal";
    Array.prototype.forEach.call(main.children, function (nodo) {
      if (nodo !== h1) texto.appendChild(document.importNode(nodo, true));
    });
    Array.prototype.forEach.call(texto.querySelectorAll("a[href]"), function (a) {
      var href = a.getAttribute("href");
      var otro = POR_ENLACE[href];
      if (otro) {
        a.addEventListener("click", function (e) { e.preventDefault(); abrirOtro(otro); });
      } else if (/^https?:/i.test(href)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
    });
    return { titulo: titulo.toUpperCase(), texto: texto };
  }

  window.__PR_LEGAL = function (modal, contenedor, cual) {
    var abierto = null;
    function abrir(doc) {
      // A language without its own page (the test one) opens the notice empty
      var archivo = paginas(window.PR_IDIOMA.codigo())[doc];
      (archivo ? cargar(archivo) : Promise.resolve(document.createElement("main"))).then(function (main) {
        var p = preparar(main, function (otro) {
          if (abierto) abierto.cerrar();
          abrir(otro);
        });
        abierto = modal(contenedor, { titulo: p.titulo, clase: "cuadro-legal", cuerpo: [p.texto] });
      }).catch(function (err) {
        window.PR_CONSOLA.error("noAbrir", [archivo], err);
      });
    }
    // Spanish lists the documents there are (like the language files)
    abrir(paginas("es")[cual] ? cual : "aviso");
  };
})();
