// GIFTS as files: .prp (a Pokémon) and .pro (items), JSON inside (local-server.js armarRegalo). Saving one takes it
// out of the profile only once the file was written; receiving one adds it (window.__PR_REGALOS) and, in the exe,
// deletes the file (main.rs delete_gift). The profile notes each gift it received, so the same file is not taken
// twice (in the browser the file cannot be deleted).
// Also files dropped on the window, out of a fight: a gift is received, a replay (.pkr) is played.
(function () {
  "use strict";

  var tx = window.PR_IDIOMA.dicc("gifts");
  var EXT = { pokemon: "prp", objeto: "pro" };

  function dosCifras(n) { return ("0" + n).slice(-2); }
  function nombreArchivo(d, key) {
    var f = new Date(d.fecha);
    var que = d.tipo === "pokemon" ? key || String(d.pokemon.dex) : "item-" + d.objeto.id;
    return "pokerivals-gift-" + que + "-" + f.getFullYear() + "-" + dosCifras(f.getMonth() + 1) + "-" + dosCifras(f.getDate()) + "-" +
      dosCifras(f.getHours()) + dosCifras(f.getMinutes()) + "." + EXT[d.tipo];
  }

  // Where the notices go: inside the screen's stage (outside it the box loses the scale and the fonts)
  function lugar(contenedor) {
    return contenedor || document.querySelector("#app .escenario") || document.body;
  }
  function aviso(contenedor, texto, titulo) {
    var ui = window.__PR_UI;
    var p = document.createElement("p");
    p.className = "nota-repeticion";
    p.textContent = texto;
    var c = ui.modal(lugar(contenedor), { titulo: titulo || tx().tituloRecibir, clase: "cuadro-repeticion", cuerpo: [p], acciones: [] });
    if (ui.formar) ui.formar(c.el);
    return c;
  }

  // ---- Saving ----
  // Resolves true when saved and false when cancelled. Exe: "Save as" starting in save/gifts; browser: a download
  function bajar(d, key) {
    var nombre = nombreArchivo(d, key);
    var tauri = window.__TAURI_INTERNALS__;
    if (tauri) {
      var t = tx();
      return tauri.invoke("save_file", { name: nombre, content: JSON.stringify(d), title: t.dondeGuardar, kind: t.tipoArchivo, folder: "gifts", ext: EXT[d.tipo] });
    }
    // Chrome / Edge: their own "Save as" window, which tells when it was cancelled (then nothing leaves the profile).
    // Without it, a normal download (it cannot tell)
    var SIN_VENTANA = "pokerivals.giftPickerFails";
    var sinVentana = false;
    try { sinVentana = localStorage.getItem(SIN_VENTANA) === "1"; } catch (e) { sinVentana = false; }
    if (window.showSaveFilePicker && !sinVentana) {
      var tipo = {};
      tipo["application/x-pokerivals-gift"] = ["." + EXT[d.tipo]];
      return window.showSaveFilePicker({ suggestedName: nombre, types: [{ description: tx().tipoArchivo, accept: tipo }] }).then(function (manija) {
        // Some browsers show the window but refuse to write: then the normal download (the save was already
        // accepted), and from then on only the download, so the browser does not ask twice
        return manija.createWritable().then(function (w) {
          return w.write(JSON.stringify(d)).then(function () { return w.close(); });
        }).then(function () { return true; }, function () {
          try { localStorage.setItem(SIN_VENTANA, "1"); } catch (e) { /* private mode: it asks again next time */ }
          // The window already made the file, empty: out, so it is not taken for the gift
          if (manija.remove) manija.remove().catch(function () { /* not allowed either: it stays, empty */ });
          return descargar(d, nombre);
        });
      }, function (e) {
        if (e && e.name === "AbortError") return false;
        return descargar(d, nombre);
      });
    }
    return descargar(d, nombre);
  }
  function descargar(d, nombre) {
    var url = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: "application/json" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = nombre;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
    return Promise.resolve(true);
  }
  // pedido: { slot } or { objeto, cantidad }; key: the Pokémon's (for the file name). Resolves what was sent (for the
  // animation, gifts.js), or null if cancelled
  function preparar(pedido, key) {
    var R = window.__PR_REGALOS;
    var t = tx();
    var d = R.armar(pedido);
    if (d.error) return Promise.reject(new Error(d.error === "gimnasio" ? t.gimnasio : t.noGuardo));
    return bajar(d, key).then(function (ok) {
      if (ok === false) return null;
      var q = R.quitar(d);
      if (q.error) throw new Error(t.noGuardo);
      return d.tipo === "pokemon"
        ? { tipo: "pokemon", key: key, dex: d.pokemon.dex, nivel: d.pokemon.nivel, shiny: !!d.pokemon.shiny, unown: d.pokemon.unown }
        : { tipo: "objeto", objeto: d.objeto.id, cantidad: d.objeto.cantidad };
    });
  }

  // ---- Receiving ----
  function textoError(r) {
    var t = tx(), I = window.PR_IDIOMA;
    if (r.error === "tengo") return I.armar("gifts.tengo", [I.t("pokemon." + r.key) || String(r.dex)]);
    if (r.error === "lleno") return I.armar("gifts.lleno", [I.t("items." + r.objeto) || ""]);
    if (r.error === "usado") return t.usado;
    if (r.error === "gimnasio") return t.gimnasio;
    return t.formato;
  }
  // The file's text (and its path, in the exe: deleted once received)
  function recibirTexto(texto, ruta, contenedor) {
    var d = null;
    try { d = JSON.parse(texto); } catch (e) { d = null; }
    var yaEnDex = window.__PR_LAB ? window.__PR_LAB.pokedex() : [];
    var r = d ? window.__PR_REGALOS.recibir(d) : { error: "formato" };
    if (r.error) return aviso(contenedor, textoError(r));
    if (r.tipo === "pokemon") r.nuevo = yaEnDex.indexOf(r.dex) === -1;
    var tauri = window.__TAURI_INTERNALS__;
    if (tauri && ruta) tauri.invoke("delete_gift", { path: ruta }).catch(function (e) { window.PR_CONSOLA.warn("regaloNoBorrar", null, e); });
    // The ball (or the box) opens, like the LABORATORY's wonder trade
    if (window.__PR_REGALOS_UI) return window.__PR_REGALOS_UI.animar(r, true);
  }
  var abierto = false;
  function elegir(contenedor) {
    if (abierto) return;
    var t = tx();
    // Browsers only open a file window after a click or a key press: the gamepad's buttons do not count
    if (navigator.userActivation && !navigator.userActivation.isActive) return aviso(contenedor, t.conMando);
    var tauri = window.__TAURI_INTERNALS__;
    if (tauri) {
      abierto = true;
      tauri.invoke("open_file", { title: t.tituloRecibir, kind: t.tipoArchivo, folder: "gifts", exts: ["prp", "pro"] }).then(function (r) {
        abierto = false;
        if (r) recibirTexto(r[0], r[1], contenedor);
      }).catch(function (e) {
        abierto = false;
        window.PR_CONSOLA.warn("regaloSelector", null, e);
        aviso(contenedor, t.formato);
      });
      return;
    }
    var input = document.createElement("input");
    input.type = "file";
    input.accept = ".prp,.pro";
    input.addEventListener("change", function () {
      var f = input.files && input.files[0];
      if (f) f.text().then(function (texto) { recibirTexto(texto, null, contenedor); }).catch(function () { aviso(contenedor, t.formato); });
    });
    input.click();
  }

  // ---- Dropped files ----
  // Out of a fight and with a profile open (the start screen, the shop...): the fight's arena (#arena-pantalla) is not
  // being shown
  function sePuedeSoltar() {
    var arena = document.getElementById("arena-pantalla");
    return !!window.__PR_TOKEN && !(arena && arena.getClientRects().length);
  }
  function soltado(texto, ruta, ext) {
    if (!sePuedeSoltar()) return;
    ext = String(ext || "").toLowerCase();
    if (ext === "pkr") {
      if (window.__PR_REPETICION) window.__PR_REPETICION.leerTexto(texto, lugar());
    } else if (ext === "prp" || ext === "pro") {
      recibirTexto(texto, ruta, null);
    }
  }
  // Exe: main.rs reads the dropped file and calls this (the window takes the drop before the page)
  window.__PR_SOLTAR = soltado;
  // Browser: the page's own drop (it cannot delete the file)
  document.addEventListener("dragover", function (e) {
    if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], "Files") !== -1) e.preventDefault();
  });
  document.addEventListener("drop", function (e) {
    var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (!f) return;
    e.preventDefault();
    var ext = (f.name.split(".").pop() || "").toLowerCase();
    if (["pkr", "prp", "pro"].indexOf(ext) === -1) return;
    f.text().then(function (texto) { soltado(texto, null, ext); });
  });

  window.__PR_REGALO_ARCHIVO = {
    preparar: preparar,
    elegir: elegir,
    aviso: aviso,
    recibirTexto: recibirTexto, // for tests: what RECEIVE does with the chosen file
    textos: tx,
    textoError: textoError, // why a gift could not be received (NETWORK BATTLE too)
  };
})();
