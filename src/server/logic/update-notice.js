// NEW VERSION notice (exe only): when the main menu opens, once each time the program is opened, it asks GitHub
// for the repository's latest release. If its tag is a newer version than the game's, a window shows its release
// notes and offers to download it: the exe downloads its system's zip of the release and PokeRivals-Data.zip (the
// game) to the game folder (tauri/src/update.rs) and then asks whether to install it (the game closes and opens again
// with the new one; on Android, Android's installer opens with the new APK and the game closes).
// A version that is already in the folder (downloaded and not installed) is offered without downloading it again, also
// without internet. A release without the zip, or a download that fails, opens it in the browser.
// The hub calls window.__PR_AVISO_VERSION.revisar({ modal, boton, contenedor, version }) (index.js).
(function () {
  "use strict";

  // Where the releases are (change it for a fork) and the name of the zip each release carries
  var REPOSITORIO = "ea192000/PokeRivals";
  // One zip per system from 1.8.0 on (lib.rs says which one in __PR_SISTEMA)
  var ARCHIVO = { linux: "PokeRivals-Linux.zip", android: "PokeRivals-Android.zip" }[window.__PR_SISTEMA] || "PokeRivals-Windows.zip";
  // The game itself (data.pkr) comes with the program; without it the new program downloads it when it opens
  var DATOS = "PokeRivals-Data.zip";
  var PAGINA = "https://github.com/" + REPOSITORIO + "/releases";

  var VISTO = "pr.escritorio.versionRevisada";
  // The download on its way, or finished and not asked yet: { version, name, link, total }
  var BAJANDO = "pr.escritorio.versionBajando";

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
  // The last main menu that opened (the player may leave it and come back while something is downloaded), and whether
  // it is in front with no window over it
  var menu = null;
  function libre() {
    return !!menu && menu.contenedor.isConnected && !menu.contenedor.querySelector(".velo-cuadro");
  }
  // A window of the notice in the menu. locked: a click outside does not close it, only its buttons
  function ventana(opciones) {
    return menu.modal(menu.contenedor, Object.assign({ clase: "cuadro-legal", locked: true }, opciones));
  }

  // Kept for the session: a page that loads again goes on with it (the program downloads on its own)
  function recordar(d) {
    try {
      if (d) sessionStorage.setItem(BAJANDO, JSON.stringify(d));
      else sessionStorage.removeItem(BAJANDO);
    } catch (err) { /* nothing to remember it in */ }
  }
  function recordada() {
    try { return JSON.parse(sessionStorage.getItem(BAJANDO)); } catch (err) { return null; }
  }

  // The version in the browser, when the program cannot get it: like the windows, with the menu in front (it would cover
  // a fight)
  function abrirEnNavegador(link) {
    if (!libre()) return void setTimeout(function () { abrirEnNavegador(link); }, 1000);
    window.open(link, "_blank");
  }

  // The zips are in the game folder: INSTALL closes the game, puts the new exe in place of this one and opens it. With
  // the player elsewhere or another window open, it waits for the menu
  function preguntarInstalar(d) {
    if (!libre()) return void setTimeout(function () { preguntarInstalar(d); }, 1000);
    recordar(null);
    siguiendo = false;
    var t = window.PR_IDIOMA.seccion("updateNotice");
    var abierto = null;
    var instalar = menu.boton(t.instalar, function () {
      instalar.disabled = true;
      window.__PR_ACTUALIZAR.instalar(d.name).catch(function (e) {
        window.PR_CONSOLA.warn("actualizarInstalar", null, e);
        abierto.cerrar();
        window.open(d.link, "_blank");
      });
    }, { rol: "primario", tecla: "principal" });
    abierto = ventana({ titulo: t.titulo, cuerpo: [parrafo((window.__PR_SISTEMA === "android" ? t.listoAndroid : t.listo)(d.version))], acciones: [instalar] });
  }

  // Follows the download on its way until it ends and then asks to install, with a window that shows how far it is
  // (closing it does not stop it). quiet: without the window
  var siguiendo = false;
  function seguir(d, quiet) {
    siguiendo = true;
    var t = window.PR_IDIOMA.seccion("updateNotice");
    var linea = parrafo(t.bajando(d.version, 0));
    var abierto = quiet || !libre() ? null : ventana({ titulo: t.titulo, cuerpo: [linea] });
    var encendida = function (on) { if (window.__PR_KEEP_AWAKE) window.__PR_KEEP_AWAKE("download", on); };
    var fallo = function (e) {
      window.PR_CONSOLA.warn("actualizarBajar", null, e);
      encendida(false);
      recordar(null);
      siguiendo = false;
      if (abierto) abierto.cerrar();
      abrirEnNavegador(d.link);
    };
    var mirar = function () {
      window.__PR_ACTUALIZAR.estado().then(function (s) {
        if (s.error) return fallo(s.error);
        if (s.listo) {
          encendida(false);
          if (abierto) abierto.cerrar();
          return preguntarInstalar(d);
        }
        linea.textContent = t.bajando(d.version, d.total ? Math.min(99, Math.floor(s.bytes * 100 / d.total)) : 0);
        setTimeout(mirar, 500);
      }).catch(fallo);
    };
    encendida(true);
    mirar();
  }

  // Downloads the zip and PokeRivals-Data.zip (the game)
  function descargar(files, nueva, enlace) {
    var d = { version: nueva, name: files[0].name, link: enlace, total: files.reduce(function (s, a) { return s + (a.size > 0 ? a.size : 0); }, 0) };
    window.__PR_ACTUALIZAR.bajar(nueva, files.map(function (a) { return { url: a.browser_download_url, name: a.name }; })).then(function () {
      recordar(d);
      seguir(d);
    }).catch(function (e) {
      window.PR_CONSOLA.warn("actualizarBajar", null, e);
      window.open(enlace, "_blank");
    });
  }

  // A file of a release by its name
  function archivo(release, name) {
    return (release.assets || []).filter(function (a) { return a && a.name === name && a.browser_download_url; })[0];
  }

  // The window: the new version, the notes (if the release has any) and DOWNLOAD (in the exe, the release's zip to
  // the game folder; without the zip or outside the exe, the browser: the zip, or the releases page)
  function mostrar(juego, release, nueva, actual) {
    var t = window.PR_IDIOMA.seccion("updateNotice");
    var cuerpo = [parrafo(t.texto(nueva, actual))];
    if (String(release.body || "").trim()) cuerpo.push(notas(release.body));
    var zip = archivo(release, ARCHIVO);
    var dataZip = archivo(release, DATOS);
    var enlace = zip ? zip.browser_download_url : PAGINA;
    var abierto = null;
    var bajar = juego.boton(t.descargar, function () {
      if (abierto) abierto.cerrar();
      if (zip && window.__PR_ACTUALIZAR) descargar(dataZip ? [zip, dataZip] : [zip], nueva, enlace);
      else window.open(enlace, "_blank");
    }, { rol: "primario", tecla: "principal" });
    abierto = ventana({ titulo: t.titulo, cuerpo: cuerpo, acciones: [bajar] });
  }

  // GitHub has been asked and has not answered yet (the menu may open again meanwhile)
  var preguntando = false;
  function revisar(juego) {
    if (!window.__PR_ESCRITORIO || !juego || !juego.contenedor) return;
    menu = juego;
    if (siguiendo || preguntando) return;
    var A = window.__PR_ACTUALIZAR;
    var d = A && recordada();
    if (d) return seguir(d, true);
    try { if (sessionStorage.getItem(VISTO)) return; } catch (err) { return; }
    var actual = numeros(juego.version);
    if (!actual) return;
    preguntando = true;
    // undefined: no internet; null: GitHub answers, but not with a release (too many requests from this address...)
    var ultima = fetch("https://api.github.com/repos/" + REPOSITORIO + "/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return undefined; });
    // What is downloaded and not installed: { version, files }
    var bajada = A && A.waiting ? A.waiting().catch(function () { return null; }) : null;
    Promise.all([ultima, bajada]).then(function (r) {
      preguntando = false;
      var release = r[0], w = r[1] || { version: "", files: [] };
      var tiene = function (name) { return w.files.indexOf(name) >= 0; };
      // Without the release, the version in the folder: it is offered if it is whole
      var nueva = !release ? numeros(w.version) : !release.draft && !release.prerelease ? numeros(release.tag_name) : null;
      // No internet: only that one (its next time in the menu asks GitHub again)
      if (release === undefined && !(nueva && tiene(ARCHIVO) && tiene(DATOS))) return;
      try { sessionStorage.setItem(VISTO, "1"); } catch (err) { /* nothing to remember it in */ }
      if (!nueva || !esMasNueva(nueva, actual)) return;
      var zip = release && archivo(release, ARCHIVO);
      if (w.version === nueva.join(".") && tiene(ARCHIVO) && (tiene(DATOS) || release && !archivo(release, DATOS))) {
        return preguntarInstalar({ version: w.version, name: ARCHIVO, link: zip ? zip.browser_download_url : PAGINA });
      }
      // Another window open (or the menu already left): it waits for the next time the program opens
      if (release && libre()) mostrar(menu, release, nueva.join("."), actual.join("."));
    });
  }

  window.__PR_AVISO_VERSION = { revisar: revisar, mostrar: mostrar, numeros: numeros };
})();
