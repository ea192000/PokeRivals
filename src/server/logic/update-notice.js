// NEW VERSION notice (exe only): when the main menu opens, once each time the program is opened, it asks GitHub
// for the repository's latest release. If its tag is a newer version than the game's, a window shows its release
// notes and offers to download it: the exe downloads its system's zip of the release and PokeRivals-Data.zip (the
// game) to the game folder (tauri/src/update.rs) and then asks whether to install it (the game closes and opens again
// with the new one; on Android, Android's installer opens with the new APK and the game closes).
// A release without the zip, or a download that fails, opens it in the browser. Without internet it says nothing.
// The hub calls window.__PR_AVISO_VERSION.revisar({ modal, boton, contenedor, version }) (index.js).
(function () {
  "use strict";

  // Where the releases are (change it for a fork) and the name of the zip each release carries
  var REPOSITORIO = "ea192000/PokeRivals";
  // One zip per system from 1.8.0 on (lib.rs says which one in __PR_SISTEMA)
  var ARCHIVO = { linux: "PokeRivals-Linux.zip", android: "PokeRivals-Android.zip" }[window.__PR_SISTEMA] || "PokeRivals-Windows.zip";

  var VISTO = "pr.escritorio.versionRevisada";

  // "v1.5.0" / "V1.5.0" / "1.5.0" -> [1, 5, 0]; null for anything else and for the old tags with a date
  // (v2026.12.14: four digits first), so they never count as newer
  function numeros(etiqueta) {
    var m = /^v?(\d{1,3})\.(\d+)\.(\d+)$/i.exec(String(etiqueta || "").trim());
    return m ? [+m[1], +m[2], +m[3]] : null;
  }
  function esMasNueva(a, b) {
    for (var i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
    return false;
  }

  // The release notes (Markdown) as plain paragraphs, titles and lists: never as HTML
  function notas(texto) {
    var caja = document.createElement("div");
    caja.className = "texto-legal";
    var lista = null;
    String(texto || "").split(/\r?\n/).forEach(function (linea) {
      var l = linea.trim();
      if (!l) { lista = null; return; }
      var limpio = function (s) { return s.replace(/\*\*|__|`/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1"); };
      var item = /^[-*+]\s+(.*)$/.exec(l);
      if (item) {
        if (!lista) { lista = document.createElement("ul"); caja.appendChild(lista); }
        var li = document.createElement("li");
        li.textContent = limpio(item[1]);
        lista.appendChild(li);
        return;
      }
      lista = null;
      var titulo = /^#{1,6}\s+(.*)$/.exec(l);
      var el = document.createElement(titulo ? "h2" : "p");
      el.textContent = limpio(titulo ? titulo[1] : l);
      caja.appendChild(el);
    });
    return caja;
  }

  function parrafo(texto) {
    var p = document.createElement("p");
    p.textContent = texto;
    return p;
  }
  // A window of the notice in the menu, if it is still there and nothing else is open
  function ventana(juego, opciones) {
    if (!juego.contenedor.isConnected || juego.contenedor.querySelector(".velo-cuadro")) return null;
    return juego.modal(juego.contenedor, Object.assign({ clase: "cuadro-legal" }, opciones));
  }

  // The zip is in the game folder: INSTALL closes the game, puts the new exe in place of this one and opens it
  function preguntarInstalar(juego, nombre, nueva, enlace) {
    var t = window.PR_IDIOMA.seccion("updateNotice");
    var abierto = null;
    var instalar = juego.boton(t.instalar, function () {
      window.__PR_ACTUALIZAR.instalar(nombre).catch(function (e) {
        window.PR_CONSOLA.warn("actualizarInstalar", null, e);
        if (abierto) abierto.cerrar();
        window.open(enlace, "_blank");
      });
    }, { rol: "primario", tecla: "principal" });
    abierto = ventana(juego, { titulo: t.titulo, cuerpo: [parrafo((window.__PR_SISTEMA === "android" ? t.listoAndroid : t.listo)(nueva))], acciones: [instalar] });
  }

  // Downloads the zip and then PokeRivals-Data.zip (the game) with a window that shows how far it is (closing it does not stop
  // it: at the end it asks to install if the menu is still there; the files stay in the folder anyway)
  function descargar(juego, files, nueva, enlace) {
    var t = window.PR_IDIOMA.seccion("updateNotice");
    var A = window.__PR_ACTUALIZAR;
    var linea = parrafo(t.bajando(nueva, 0));
    var abierto = ventana(juego, { titulo: t.titulo, cuerpo: [linea] });
    var fallo = function (e) {
      window.PR_CONSOLA.warn("actualizarBajar", null, e);
      if (abierto) abierto.cerrar();
      window.open(enlace, "_blank");
    };
    var sizeOf = function (a) { return a.size > 0 ? a.size : 0; };
    var total = files.reduce(function (s, a) { return s + sizeOf(a); }, 0);
    var done = 0;
    var next = function (i) {
      if (i >= files.length) {
        if (abierto) abierto.cerrar();
        return preguntarInstalar(juego, files[0].name, nueva, enlace);
      }
      var a = files[i];
      A.bajar(a.browser_download_url, a.name).then(function () {
        var mirar = function () {
          A.estado().then(function (d) {
            if (d.error) return fallo(d.error);
            if (d.listo) {
              done += sizeOf(a);
              return next(i + 1);
            }
            linea.textContent = t.bajando(nueva, total ? Math.min(99, Math.floor((done + d.bytes) * 100 / total)) : 0);
            setTimeout(mirar, 500);
          }).catch(fallo);
        };
        mirar();
      }).catch(fallo);
    };
    next(0);
  }

  // The window: the new version, the notes (if the release has any) and DOWNLOAD (in the exe, the release's zip to
  // the game folder; without the zip or outside the exe, the browser: the zip, or the releases page)
  function mostrar(juego, release, nueva, actual) {
    var t = window.PR_IDIOMA.seccion("updateNotice");
    var cuerpo = [parrafo(t.texto(nueva, actual))];
    if (String(release.body || "").trim()) cuerpo.push(notas(release.body));
    var asset = function (name) {
      return (release.assets || []).filter(function (a) { return a && a.name === name && a.browser_download_url; })[0];
    };
    var zip = asset(ARCHIVO);
    // The game itself (data.pkr) comes with the program; without it the new program downloads it when it opens
    var dataZip = asset("PokeRivals-Data.zip");
    var enlace = zip ? zip.browser_download_url : "https://github.com/" + REPOSITORIO + "/releases";
    var abierto = null;
    var bajar = juego.boton(t.descargar, function () {
      if (abierto) abierto.cerrar();
      if (zip && window.__PR_ACTUALIZAR) descargar(juego, dataZip ? [zip, dataZip] : [zip], nueva, enlace);
      else window.open(enlace, "_blank");
    }, { rol: "primario", tecla: "principal" });
    abierto = juego.modal(juego.contenedor, { titulo: t.titulo, clase: "cuadro-legal", cuerpo: cuerpo, acciones: [bajar] });
  }

  function revisar(juego) {
    if (!window.__PR_ESCRITORIO || !juego || !juego.contenedor) return;
    try { if (sessionStorage.getItem(VISTO)) return; } catch (err) { return; }
    var actual = numeros(juego.version);
    if (!actual) return;
    fetch("https://api.github.com/repos/" + REPOSITORIO + "/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (release) {
        try { sessionStorage.setItem(VISTO, "1"); } catch (err) { /* nothing to remember it in */ }
        var nueva = release && !release.draft && !release.prerelease ? numeros(release.tag_name) : null;
        // Another window open (or the menu already left): it waits for the next time the program opens
        if (!nueva || !esMasNueva(nueva, actual) || !juego.contenedor.isConnected || juego.contenedor.querySelector(".velo-cuadro")) return;
        mostrar(juego, release, nueva.join("."), actual.join("."));
      })
      .catch(function () { /* no internet: no notice */ });
  }

  window.__PR_AVISO_VERSION = { revisar: revisar, mostrar: mostrar, numeros: numeros };
})();
