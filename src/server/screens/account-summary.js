// ACCOUNT SUMMARY: ACCOUNT box row (under ACCOUNT EXPORT) with VIEW SUMMARY and HALL OF FAME, and the box with the
// profile's numbers. The same box shows a friend's profile (VIEW PROFILE in the chat, friends-screen.js): datos() is what
// is sent to them. HALL OF FAME: a box with a photo of each champion team (index.js PRfotoCampeones), newest first.

(function () {
  "use strict";

  var tx = window.PR_IDIOMA.dicc("accountSummary");
  var txPerfil = window.PR_IDIOMA.dicc("profileMenu");
  var txGym = window.PR_IDIOMA.dicc("gym");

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
  function n(x) {
    x = Number(x);
    return isFinite(x) && x > 0 ? Math.floor(x) : 0;
  }

  // This profile's numbers: the local server's counters and the home screen's (Pokédex, badges, achievements, the
  // same ones it shows)
  function datos() {
    var s = window.__PR_RESUMEN_SERVIDOR ? window.__PR_RESUMEN_SERVIDOR() : null;
    if (!s) return null;
    var h = window.__PR_HUB_RESUMEN ? window.__PR_HUB_RESUMEN() : null;
    var hub = h && h.hub && h.hub.tipo === "lista" ? h.hub : null;
    var mis = h && h.misiones;
    var hecha = function (m) { return m.progreso >= m.meta; };
    var d = Object.assign({}, s);
    if (hub) {
      d.pokedex = hub.tenidas;
      d.pokedexTotal = hub.totalDex;
      d.medallas = hub.medallas ? hub.medallas.kanto : 0;
      if (hub.misiones) { d.logros = hub.misiones.logros; d.logrosTotal = hub.misiones.deLogros; }
    }
    if (mis && Array.isArray(mis.misiones)) {
      d.misiones = mis.misiones.filter(hecha).length;
      d.misionesTotal = mis.misiones.length;
    }
    return d;
  }

  // What comes from a friend is checked: only numbers and a short name
  function limpiar(d) {
    if (!d || typeof d !== "object") return null;
    var r = { apodo: String(d.apodo || "").slice(0, 24), hardcore: d.hardcore === true };
    ["newGamePlus", "creado", "tiempoJugado", "shiny", "combates", "victorias", "combatesRed", "victoriasRed",
      "torneosIndividual", "torneosDobles", "pokedex", "pokedexTotal", "medallas", "logros", "logrosTotal", "misiones",
      "misionesTotal"].forEach(function (k) { r[k] = n(d[k]); });
    r.equipo = (Array.isArray(d.equipo) ? d.equipo : []).slice(0, 6).filter(function (m) {
      return m && typeof m.key === "string" && /^[a-z0-9-]{1,40}$/.test(m.key);
    }).map(function (m) {
      return { key: m.key, shiny: m.shiny === true, baya: n(m.baya) || undefined, objeto: n(m.objeto) || undefined };
    });
    return r;
  }

  // The rows: title and below the value, as in the ACCOUNT box
  function filas(d) {
    var t = tx();
    var tp = txPerfil();
    var de = function (a, b) { return b ? t.deN(a, b) : "—"; };
    var min = Math.floor(n(d.tiempoJugado) / 60000);
    var nombre = d.apodo + (d.hardcore ? " " + tp.marcaHardcore : "") + (d.newGamePlus ? " " + tp.marcaNuevaPartidaPlus : "");
    var lista = [
      [t.usuario, nombre],
      [t.creado, d.creado ? window.PR_IDIOMA.fecha(d.creado, "dia") : "—"],
      [t.tiempo, t.horas(Math.floor(min / 60), min % 60)],
      [t.medallas, de(d.medallas, 8)],
      [t.pokedex, d.pokedexTotal ? t.shiny(d.pokedex, d.pokedexTotal, d.shiny) : "—"],
      [t.torneos, t.torneosDatos(d.torneosIndividual, d.torneosDobles)],
      [t.combates, t.combatesDatos(d.combates, d.victorias, Math.max(0, d.combates - d.victorias))],
      [t.enLinea, t.enLineaDatos(d.combatesRed, d.victoriasRed)],
      // Achievements and missions go together, in one row
      [t.logros, de(d.logros, d.logrosTotal)],
      [t.misiones, de(d.misiones, d.misionesTotal)],
    ];
    var celdas = lista.map(function (f) {
      return el("div", "dato-resumen", null, el("span", "etiqueta", null, f[0]), el("span", "nota-cuenta", null, String(f[1])));
    });
    // FEATURED TEAM: first, one row across both columns, the shop's cards without the level, centered
    var ui = window.__PR_UI;
    if (ui && d.equipo.length) {
      var cartas = d.equipo.map(function (m, puesto) {
        var foto = null;
        try { foto = ui.sprite(window.__PR_SPRITE_KEY ? window.__PR_SPRITE_KEY(Object.assign({ puesto: puesto }, m)) : m.key, "frente", ui.tamCarta(), m.shiny); } catch (err) { foto = null; }
        return el("span", "cand-brillo", null, foto);
      });
      celdas.unshift(el("div", "dato-resumen equipo-resumen", null, el("span", "etiqueta", null, t.equipo), el.apply(null, ["div", "cartas-resumen", null].concat(cartas))));
    }
    return celdas;
  }

  // The box. d: the numbers (null: they are coming, a friend's); poner(d) fills it, error(texto) says what failed
  function mostrar(d, titulo, contenedor) {
    var ui = window.__PR_UI;
    if (!ui) return null;
    var cuerpo = el("div", "contenido-resumen");
    var estado = el("p", "estado-traspaso");
    var cuadro = ui.modal(lugar(contenedor), {
      titulo: titulo || tx().etiqueta,
      clase: "cuadro-repeticion cuadro-traspaso cuadro-resumen",
      cuerpo: [cuerpo, estado],
      acciones: [],
    });
    var formar = function () { if (ui.formar) ui.formar(cuadro.el); };
    var api = {
      el: cuadro.el,
      poner: function (x) {
        x = limpiar(x);
        if (!x) return;
        estado.hidden = true;
        cuerpo.replaceChildren.apply(cuerpo, filas(x));
        formar();
      },
      error: function (texto) {
        estado.hidden = false;
        estado.textContent = texto;
        estado.classList.add("error");
        formar();
      },
    };
    if (d) api.poner(d);
    else { estado.textContent = tx().pidiendo; formar(); }
    return api;
  }

  // SAVE of the HALL OF FAME: the photo as it is seen (frame, sepia, everything) to a PNG, ESCALA times its size. A copy
  // of it with every style written on each piece, the canvas as images and the pictures as data, drawn through an SVG
  var ESCALA_FOTO = 3;
  function comoDato(url) {
    if (!url || /^data:/.test(url)) return Promise.resolve(url);
    return fetch(url).then(function (r) { return r.blob(); }).then(function (b) {
      return new Promise(function (ok, mal) {
        var lector = new FileReader();
        lector.onload = function () { ok(lector.result); };
        lector.onerror = mal;
        lector.readAsDataURL(b);
      });
    });
  }
  // Only the frame of a sprite sheet that is seen, at its own size: WebKit (Linux) decodes big pictures apart and draws
  // the SVG without them
  function visibleFrame(url, cs) {
    return new Promise(function (ok, mal) {
      var img = new Image();
      img.onload = function () {
        var size = cs.size.split(" ").map(parseFloat), pos = cs.pos.split(" ").map(parseFloat);
        var fx = img.naturalWidth / size[0], fy = img.naturalHeight / size[1];
        var c = document.createElement("canvas");
        c.width = Math.round(cs.w * fx);
        c.height = Math.round(cs.h * fy);
        c.getContext("2d").drawImage(img, Math.round(pos[0] * fx), Math.round(pos[1] * fy));
        ok(c.toDataURL("image/png"));
      };
      img.onerror = mal;
      img.src = url;
    });
  }
  function imagenDeFoto(marco) {
    var esperas = [];
    var copiar = function (orig) {
      if (orig.nodeType !== 1) return orig.cloneNode(false);
      if (orig.classList.contains("flash-salon")) return null;
      var cs = getComputedStyle(orig);
      var copia;
      if (orig instanceof HTMLCanvasElement) {
        copia = document.createElement("img");
        copia.src = orig.toDataURL("image/png");
      } else copia = orig.cloneNode(false);
      for (var i = 0; i < cs.length; i++) {
        var k = cs[i];
        if (/^(animation|transition)/.test(k)) continue;
        copia.style.setProperty(k, cs.getPropertyValue(k));
      }
      var fondo = cs.backgroundImage;
      var url = /url\("([^"]+)"\)/.exec(fondo);
      if (url && orig.classList.contains("sprite")) {
        var seen = { size: cs.backgroundSize, pos: cs.backgroundPosition, w: parseFloat(cs.width), h: parseFloat(cs.height) };
        esperas.push(visibleFrame(url[1], seen).then(function (d) {
          copia.style.backgroundImage = 'url("' + d + '")';
          copia.style.backgroundSize = "100% 100%";
          copia.style.backgroundPosition = "0 0";
        }));
      } else if (url && !/^data:/.test(url[1])) esperas.push(comoDato(url[1]).then(function (d) { copia.style.backgroundImage = fondo.replace(url[0], 'url("' + d + '")'); }));
      if (copia instanceof HTMLImageElement && !/^data:/.test(copia.src)) esperas.push(comoDato(copia.src).then(function (d) { copia.src = d; }));
      orig.childNodes.forEach(function (h) { var c = copiar(h); if (c) copia.append(c); });
      return copia;
    };
    var raiz = copiar(marco);
    var w = marco.offsetWidth, h = marco.offsetHeight;
    raiz.style.margin = "0";
    raiz.style.boxShadow = "none";
    raiz.style.position = "relative";
    raiz.style.left = raiz.style.top = "0";
    return Promise.all(esperas).then(function () {
      var envoltura = document.createElement("div");
      envoltura.setAttribute("style", "width:" + w + "px;height:" + h + "px;transform:scale(" + ESCALA_FOTO + ");transform-origin:0 0");
      envoltura.append(raiz);
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w * ESCALA_FOTO + '" height="' + h * ESCALA_FOTO + '">' +
        '<foreignObject width="100%" height="100%">' + new XMLSerializer().serializeToString(envoltura) + "</foreignObject></svg>";
      return new Promise(function (ok, mal) {
        var img = new Image();
        // WebKit (Linux) says the SVG is loaded before the images inside it are: drawn at once, some sprites are
        // missing. It is drawn once to make it paint them, and copied a moment later
        img.onload = function () {
          var previa = document.createElement("canvas");
          previa.width = previa.height = 1;
          previa.getContext("2d").drawImage(img, 0, 0);
          setTimeout(function () { copiarFoto(img); }, 300);
        };
        var copiarFoto = function (img) {
          var lienzo = document.createElement("canvas");
          lienzo.width = w * ESCALA_FOTO;
          lienzo.height = h * ESCALA_FOTO;
          var ctx = lienzo.getContext("2d");
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(img, 0, 0);
          lienzo.toBlob(function (b) { b ? ok(b) : mal(new Error("toBlob")); }, "image/png");
        };
        img.onerror = mal;
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      });
    });
  }
  function dosCifras(x) { return ("0" + x).slice(-2); }
  // Resolves true when saved, false when cancelled. Exe: "Save as" starting in save/photos; browser: a download
  function guardarFoto(marco, fecha) {
    var f = new Date(fecha || Date.now());
    var nombre = "pokerivals-" + f.getFullYear() + "-" + dosCifras(f.getMonth() + 1) + "-" + dosCifras(f.getDate()) + "-" +
      dosCifras(f.getHours()) + dosCifras(f.getMinutes()) + ".png";
    return imagenDeFoto(marco).then(function (blob) {
      var tauri = window.__TAURI_INTERNALS__;
      if (tauri) {
        var t = tx();
        return blob.arrayBuffer().then(function (buf) {
          return tauri.invoke("save_image", { name: nombre, content: Array.from(new Uint8Array(buf)), title: t.dondeGuardar, kind: t.tipoArchivo }).then(function (ok) {
            if (ok) contarFoto();
            return ok;
          });
        });
      }
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = nombre;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
      contarFoto();
      return true;
    });
  }
  // RECUERDO INOLVIDABLE (missions): a photo saved (in the exe, not if the save window was cancelled)
  function contarFoto() {
    if (window.__PR_MISIONES_SRV && window.__PR_MISIONES_SRV.fotoGuardada) window.__PR_MISIONES_SRV.fotoGuardada();
  }

  // HALL OF FAME: the title won (the League's or the singles tournament's); below, the photo between two arrows like the
  // training's arena selector (they go round; hidden with a single photo) and, in cyan, the challenge and when. SAVE
  // (Enter) makes it a PNG; DELETE (Delete) takes it out of the profile. alCambiar: after a delete, with what is left
  function salon(lista, contenedor, alCambiar) {
    var ui = window.__PR_UI;
    if (!ui || !lista.length) return;
    var t = tx();
    var i = 0;
    var titulo = el("span", "etiqueta titulo-salon");
    var fecha = el("span", "fecha-salon");
    var marco = el("div", "marco-salon");
    var flecha = function (lado, paso, etiqueta) {
      var b = ui.boton(el("span", "punta-flecha", { "aria-hidden": "true" }), function () {
        i = (i + paso + lista.length) % lista.length;
        pintar(true);
      }, { rol: "secundario", clase: "flecha-eq flecha-salon " + lado + (lista.length < 2 ? " vacia" : ""), etiqueta: etiqueta });
      b.dataset.forma = "/8 /8";
      b.dataset.foco = "salon-" + lado;
      return b;
    };
    // The League is also won in every challenge: its name goes with the date
    var claveDe = function (c) { return ui.claveModo ? ui.claveModo(c.modo) : null; };
    var desafio = function (c) {
      var clave = claveDe(c), m = clave && clave !== "historia" && clave !== "torneoIndividual" ? (txGym().modos || {})[clave] : null;
      return m && m.nombre ? String(m.nombre).toUpperCase() : null;
    };
    // flash: opening and changing photos, the photo starts white and clears, like a camera's flash (with its shutter
    // sound); meanwhile the pictures load
    var pintar = function (flash) {
      if (armado) desarmar();
      var c = lista[i];
      titulo.textContent = claveDe(c) === "torneoIndividual" ? t.campeonTorneo : t.campeonLiga;
      fecha.textContent = [desafio(c), c.fecha ? window.PR_IDIOMA.fecha(c.fecha, "completa") : "—"].filter(Boolean).join(" · ");
      var foto = ui.fotoCampeones(c.equipo, c.mapa, c.fecha);
      marco.replaceChildren(foto);
      if (flash) {
        // White until the photo is ready (its sprites loaded and placed), then it clears
        var luz = el("span", "flash-salon" + (foto.dataset.lista ? "" : " esperando"), { "aria-hidden": "true" });
        var soltar = function () { luz.classList.remove("esperando"); };
        if (!foto.dataset.lista) { foto.addEventListener("lista", soltar, { once: true }); setTimeout(soltar, 5000); }
        marco.append(luz);
        if (window.__PR_OBTURADOR) window.__PR_OBTURADOR();
      }
    };
    var izq = flecha("izq", -1, t.fotoAnterior), der = flecha("der", 1, t.fotoSiguiente);
    // Same cut corners as the training's arena selector
    var fondo = el("span", "fondo-salon", { "aria-hidden": "true", "data-forma": "/16 /16" });
    var cuerpo = el("div", "contenido-salon", null, el("div", "recuadro-salon", null, fondo, titulo, izq, marco, der, fecha));
    // Gamepad L / R send the previous / next tab keys here too (index.js prHombros): they change the photo
    cuerpo.dataset.hombros = "1";
    pintar(true);
    var guardar = ui.boton(t.guardar, function () {
      guardar.disabled = true;
      guardarFoto(marco, lista[i].fecha).catch(function (e) {
        window.PR_CONSOLA.warn("fotoNoGuardo", null, e);
      }).then(function () { guardar.disabled = false; guardar.focus({ preventScroll: true }); });
    }, { rol: "primario", tecla: "principal" });
    // DELETE asks first, like deleting a team: the first press turns it into "DELETE? YES" for 3 s, the second deletes
    var armado = null;
    var desarmar = function () {
      clearTimeout(armado);
      armado = null;
      eliminar.classList.remove("armado");
      (eliminar.querySelector(".texto-btn") || eliminar).textContent = t.eliminar;
    };
    var eliminar = ui.boton(t.eliminar, function () {
      if (!armado) {
        armado = setTimeout(desarmar, 3000);
        eliminar.classList.add("armado");
        (eliminar.querySelector(".texto-btn") || eliminar).textContent = t.eliminarSeguro;
        return;
      }
      desarmar();
      var c = lista[i];
      if (!c || !window.__PR_SALON_BORRAR || !window.__PR_SALON_BORRAR(c.fecha)) return;
      lista.splice(i, 1);
      if (alCambiar) alCambiar(lista);
      if (!lista.length) { cuadro.cerrar(); return; }
      i = Math.min(i, lista.length - 1);
      [izq, der].forEach(function (b) { b.classList.toggle("vacia", lista.length < 2); });
      pintar(true);
    }, { tecla: "borrar", clase: "peligro" });
    var cuadro = ui.modal(lugar(contenedor), {
      titulo: t.salon,
      clase: "cuadro-repeticion cuadro-traspaso cuadro-salon",
      cuerpo: [cuerpo],
      acciones: [guardar, eliminar],
      alCerrar: function () { document.removeEventListener("keydown", suprimir, true); },
    });
    // DELETE's key and the previous / next tab keys wherever the focus is (also with none), while this box is the top one
    function suprimir(e) {
      if (!cuadro.el.isConnected) { document.removeEventListener("keydown", suprimir, true); return; }
      var velos = document.querySelectorAll(".velo-cuadro");
      if (velos[velos.length - 1] !== cuadro.el) return;
      if (window.__PR_KEYS && window.__PR_KEYS.es(e, "borrar") && !window.__PR_KEYS.escribiendo(e)) {
        e.preventDefault();
        e.stopPropagation();
        eliminar.click();
      }
      // Previous / next tab keys (gamepad L / R): the photo, like its arrows (no key shown on them)
      else if (window.__PR_KEYS && lista.length > 1 && !window.__PR_KEYS.escribiendo(e) && (window.__PR_KEYS.es(e, "pestanaAnterior") || window.__PR_KEYS.es(e, "pestanaSiguiente"))) {
        e.preventDefault();
        e.stopPropagation();
        (window.__PR_KEYS.es(e, "pestanaAnterior") ? izq : der).click();
      }
    }
    document.addEventListener("keydown", suprimir, true);
    if (ui.formar) ui.formar(cuadro.el);
  }

  // ACCOUNT box: ACCOUNT SUMMARY row, below ACCOUNT EXPORT, with HALL OF FAME and VIEW SUMMARY (off with no champion
  // team yet)
  function filaCuenta(contenedor) {
    var ui = window.__PR_UI;
    if (!ui || !window.__PR_RESUMEN_SERVIDOR) return [];
    var t = tx();
    var ver = ui.boton(t.ver, function () { mostrar(datos(), t.etiqueta, contenedor); }, { clase: "chico" });
    var campeones = window.__PR_SALON_SERVIDOR ? window.__PR_SALON_SERVIDOR() : [];
    var fama = ui.boton(t.salon, function () {
      salon(window.__PR_SALON_SERVIDOR ? window.__PR_SALON_SERVIDOR() : [], contenedor, function (quedan) { fama.disabled = !quedan.length; });
    }, { clase: "chico" });
    fama.disabled = !campeones.length || !ui.fotoCampeones;
    return [el("div", "fila-usuario fila-resumen", null, el("span", "etiqueta", null, t.etiqueta), el("span", "nota-cuenta", null, t.nota),
      el("span", "botones-resumen", null, fama, ver))];
  }

  window.__PR_RESUMEN_UI = {
    filaCuenta: filaCuenta,
    datos: datos,
    mostrar: mostrar,
    tituloDe: function (apodo) { return tx().tituloDe(String(apodo || "").toUpperCase()); },
    noResponde: function (apodo) { return tx().noResponde(apodo); },
  };
})();
