// LABORATORY (below MARKET on the start screen): WONDER TRADE, DAYCARE and,
// at the bottom across the full width, BERRY GARDEN.
// Uses the game's pieces that js/game/index.js (PRe) passes in when opening it: header, buttons,
// Pokémon cards (cromo), sprites and the modal. The logic and the data are on the server
// (servidor-local.js: window.__PR_LAB). The animations reuse those of the safari ball
// (.bola-safari, .safari-ball, .rayos-safari, .destello-safari) with a Poké Ball or an egg.
// Styles: laboratorio.css
(function () {
  "use strict";

  var TEXTOS = {
    es: {
      inicio: "INICIO",
      titulo: "LABORATORIO",
      intercambio: "INTERCAMBIO PRODIGIOSO",
      intercambioNota: "Envía un Pokémon que tenga forma regional y recibe una forma que todavía no tienes. El que envías sale de tu colección y de tus equipos; lo que tenía equipado vuelve al inventario.",
      crianza: "CENTRO DE CRIANZA",
      crianzaNota: function (n) { return "Deja un Pokémon de una línea con bebé y su pareja (un Ditto u otro de la misma línea): después de " + n + " combates o de 24 horas eclosiona el huevo. Mientras tanto ninguno de los dos puede combatir."; },
      elegi: "ELIGE UN POKÉMON",
      elegiDitto: "ELIGE UNA PAREJA",
      tuPokemon: "TU POKÉMON",
      ditto: "PAREJA",
      primeroElPadre: "PRIMERO ELIGE TU POKÉMON",
      huevo: "HUEVO",
      huevoDe: function (n) { return "HUEVO DE " + n; },
      sinHuevo: "Elige los dos para dejar el huevo.",
      combates: function (a, b) { return a + "/" + b + " COMBATES"; },
      listo: "¡LISTO PARA ECLOSIONAR!",
      faltan: function (n) { return n === 1 ? "Te falta 1 forma de esta especie." : "Te faltan " + n + " formas de esta especie: vuelve una al azar."; },
      mandar: "REALIZAR INTERCAMBIO",
      quitar: "QUITAR",
      dejar: "DEJAR EN LA GUARDERÍA",
      eclosionar: "ECLOSIONAR",
      enGimnasio: "Te encuentras en medio de un gimnasio: termínalo para usar el laboratorio.",
      nadieIntercambio: "Ningún Pokémon tuyo tiene una forma regional que te falte.",
      nadiePadre: "Ningún Pokémon tuyo puede criar un bebé que te falte.",
      nadieDitto: "No tienes un Ditto ni otro Pokémon de esta línea libre. Ditto sale en el SAFARI.",
      elegirTitulo: "ELIGE A QUIÉN",
      bebe: function (n) { return "BEBÉ: " + n; },
      formas: function (n) { return n === 1 ? "1 FORMA" : n + " FORMAS"; },
      confirmarMandar: function (n) { return "¿Intercambias a " + n + "?"; },
      confirmarMandarNota: "Sale de tu colección y de tus equipos. No se deshace.",
      confirmarDejar: function (a, b) { return "¿Dejas a " + a + " y a " + b + " en la guardería?"; },
      confirmarDejarNota: "No se pueden sacar hasta que eclosione el huevo.",
      cancelar: "CANCELAR",
      regiones: { 1: "Alola", 2: "Galar", 3: "Hisui", 4: "Paldea", 5: "Paldea", 6: "Paldea" },
      llego: function (n, region) { return "¡LLEGÓ " + n.toUpperCase() + (region ? " DESDE " + region.toUpperCase() : "") + "!"; },
      nacio: function (n) { return "¡NACIÓ " + n.toUpperCase() + "!"; },
      nuevoDex: "NUEVO EN LA POKÉDEX",
      nivel: function (n) { return "NV " + n; },
      seguir: "CONTINUAR",
      error: "No se pudo: inténtalo de nuevo.",
      ultimos: "Son tus únicos Pokémon: consigue otro para combatir mientras esperas el huevo.",
      huerto: "HUERTO",
      baya: "PLANTA",
      huertoNota: function (n) { return "Planta una baya, hierba o semilla que tengas sin equipar: cada " + n + " combates o 24 horas da otra igual, gratis. Después de cosechar, toca CULTIVAR otra vez. No se gasta: tócala para sacarla."; },
      elegiBaya: "ELIGE QUÉ PLANTAR",
      cultivar: "CULTIVAR",
      cosechar: "COSECHAR",
      sinBaya: "Toca CULTIVAR para plantarla.",
      plantada: "Toca CULTIVAR para comenzar otra cosecha.",
      bayaLista: "¡LISTA PARA COSECHAR!",
      nadieBaya: "No tienes bayas, hierbas ni semillas sin equipar. Se compran en la TIENDA.",
      elegirBaya: "ELIGE QUÉ PLANTAR",
      cosechaste: function (n) { return "Cosechaste una " + n + "."; },
      sacaste: function (n) { return "La " + n + " volvió al inventario."; },
      lleno: function (n) { return "Ya tienes el máximo de " + n + ": usa o equipa alguna primero."; },
      confirmarSacar: function (n) { return "¿Sacas la " + n + " del huerto?"; },
      confirmarSacarNota: "Vuelve al inventario y se pierde lo que lleva cultivado.",
      sacar: "SACAR",
    },
    en: {
      inicio: "HOME",
      titulo: "LABORATORY",
      intercambio: "WONDER TRADE",
      intercambioNota: "Send a Pokémon that has a regional form and you get back a form you don't have yet. The one you send leaves your collection and your teams; its held items go back to your bag.",
      crianza: "DAY CARE",
      crianzaNota: function (n) { return "Leave a Pokémon from a line with a baby and its partner (a Ditto or another one from the same line): after " + n + " battles or 24 hours the egg hatches. Until then neither of them can battle."; },
      elegi: "CHOOSE A POKÉMON",
      elegiDitto: "CHOOSE A PARTNER",
      tuPokemon: "YOUR POKÉMON",
      ditto: "PARTNER",
      primeroElPadre: "CHOOSE YOUR POKÉMON FIRST",
      huevo: "EGG",
      huevoDe: function (n) { return n + " EGG"; },
      sinHuevo: "Choose both to leave the egg.",
      combates: function (a, b) { return a + "/" + b + " BATTLES"; },
      listo: "READY TO HATCH!",
      faltan: function (n) { return n === 1 ? "You're missing 1 form of this species." : "You're missing " + n + " forms of this species: you get one at random."; },
      mandar: "DO THE TRADE",
      quitar: "REMOVE",
      dejar: "LEAVE AT DAY CARE",
      eclosionar: "HATCH",
      enGimnasio: "You're in the middle of a gym: finish it to use the laboratory.",
      nadieIntercambio: "None of your Pokémon has a regional form you're missing.",
      nadiePadre: "None of your Pokémon can breed a baby you're missing.",
      nadieDitto: "You don't have a free Ditto or another Pokémon from this line. Ditto shows up at the SAFARI.",
      elegirTitulo: "CHOOSE WHO",
      bebe: function (n) { return "BABY: " + n; },
      formas: function (n) { return n === 1 ? "1 FORM" : n + " FORMS"; },
      confirmarMandar: function (n) { return "Trade " + n + "?"; },
      confirmarMandarNota: "It leaves your collection and your teams. This can't be undone.",
      confirmarDejar: function (a, b) { return "Leave " + a + " and " + b + " at the day care?"; },
      confirmarDejarNota: "They can't be taken out until the egg hatches.",
      cancelar: "CANCEL",
      regiones: { 1: "Alola", 2: "Galar", 3: "Hisui", 4: "Paldea", 5: "Paldea", 6: "Paldea" },
      llego: function (n, region) { return n.toUpperCase() + " ARRIVED" + (region ? " FROM " + region.toUpperCase() : "") + "!"; },
      nacio: function (n) { return n.toUpperCase() + " HATCHED!"; },
      nuevoDex: "NEW IN THE POKÉDEX",
      nivel: function (n) { return "LV " + n; },
      seguir: "CONTINUE",
      error: "It didn't work: try again.",
      ultimos: "They're your only Pokémon: get another one to battle while you wait for the egg.",
      huerto: "GARDEN",
      baya: "PLANT",
      huertoNota: function (n) { return "Plant an unequipped berry, herb or seed: every " + n + " battles or 24 hours it gives you another one, for free. After harvesting, tap GROW again. It isn't used up: tap it to take it out."; },
      elegiBaya: "CHOOSE WHAT TO PLANT",
      cultivar: "GROW",
      cosechar: "HARVEST",
      sinBaya: "Tap GROW to plant it.",
      plantada: "Tap GROW to start another harvest.",
      bayaLista: "READY TO HARVEST!",
      nadieBaya: "You have no unequipped berries, herbs or seeds. Buy them at the SHOP.",
      elegirBaya: "CHOOSE WHAT TO PLANT",
      cosechaste: function (n) { return "You harvested a " + n + "."; },
      sacaste: function (n) { return "The " + n + " went back to your items."; },
      lleno: function (n) { return "You already have the max of " + n + ": use or equip one first."; },
      confirmarSacar: function (n) { return "Take the " + n + " out of the garden?"; },
      confirmarSacarNota: "It goes back to your items and the growth so far is lost.",
      sacar: "TAKE OUT",
    },
  };
  function t() { return document.documentElement.lang === "en" ? TEXTOS.en : TEXTOS.es; }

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
  var espera = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var SPRITE_CENTRO = { w: 240, h: 180, piso: 6, escala: 4, centrar: true };

  function Lab(api) {
    this.api = api;
    this.lab = window.__PR_LAB;
    this.mandar = null;   // slot chosen for the trade
    this.padre = null;    // slot chosen for breeding
    this.ditto = null;
    this.bayaElegida = null; // berry chosen for the garden, before growing
    this.animando = false;
    this.cuadro = null;
  }

  Lab.prototype.key = function (dex) { return this.api.keyDe(dex); };
  Lab.prototype.nombre = function (dex) { var k = this.key(dex); return k ? this.api.nombre(k) : "#" + dex; };
  // The banner says the Kanto name and the region separately: "RAICHU ARRIVED FROM ALOLA!"
  Lab.prototype.nombreDeLlegada = function (dex) {
    var base = dex > 1000 && dex < 7000 ? dex % 1000 : dex;
    return this.nombre(base);
  };
  Lab.prototype.regionDe = function (dex) {
    // The convergent Pokémon come from Paldea
    var propios = (window.__PR_MISIONES && window.__PR_MISIONES.especies.convergentes) || [];
    if (propios.indexOf(dex) !== -1) return t().regiones[4];
    return t().regiones[(dex / 1000) | 0] || "";
  };
  Lab.prototype.cromo = function (m) {
    var k = this.key(m.dex);
    return k ? this.api.cromo({ key: k, nombre: this.api.nombre(k), nivel: m.nivel }, { tam: "fila" }) : null;
  };

  Lab.prototype.mostrar = function () {
    var self = this;
    var api = this.api;
    var x = t();
    this.cuerpo = el("div", "cuerpo-lab");
    this.linea = el("p", "linea-lab", { "aria-live": "polite" });
    this.el = el("div", "escenario historia-c historia-lab", null,
      fondoLab(),
      api.cabecera({ miga: [x.inicio, x.titulo], derecha: [api.volver(function () { api.alHub(); })] }),
      this.cuerpo, this.linea);
    api.montar(this.el);
    var soltar = api.historia.alCambiar(function () { if (!self.animando) self.pintar(); });
    api.ponerPantalla({
      teclado: function (e) { self.teclado(e); },
      soltar: function () { soltar(); },
    });
    this.pintar();
    var primero = this.el.querySelector(".cuerpo-lab [data-foco]:not(.signo-ayuda)");
    if (primero) primero.focus({ preventScroll: true });
  };

  Lab.prototype.pintar = function () {
    var est = this.lab.estado();
    if (!est) return;
    var foco = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.foco : null;
    // A choice that is no longer available is released
    var hay = function (lista, slot) { return lista.some(function (m) { return m.slot === slot; }); };
    if (this.mandar !== null && !hay(est.intercambio, this.mandar)) this.mandar = null;
    if (this.padre !== null && !hay(est.padres, this.padre)) this.padre = null;
    if (this.ditto !== null && !hay(this.parejas(est), this.ditto)) this.ditto = null;
    if (this.bayaElegida !== null && (est.huerto || !est.bayas.some(function (b) { return b.id === this.bayaElegida; }, this))) this.bayaElegida = null;
    this.cuerpo.replaceChildren(this.panelIntercambio(est), this.panelCrianza(est), this.panelHuerto(est));
    this.cuerpo.classList.toggle("bloqueado", est.enGimnasio);
    var textoLinea = est.enGimnasio ? t().enGimnasio : (this.aviso || "");
    this.linea.textContent = textoLinea;
    this.linea.classList.toggle("falta", est.enGimnasio);
    if (textoLinea !== this.lineaVista) {
      this.lineaVista = textoLinea;
      if (window.__PR_MENSAJE) window.__PR_MENSAJE.mostrar(this.linea);
    }
    this.api.formar(this.el);
    if (foco) {
      var de = this.el.querySelector('[data-foco="' + foco + '"]');
      // If it ended up disabled (GROW after growing), the first enabled one in its panel:
      // with the gamepad it cannot be left without focus
      if (de && de.disabled) {
        var panel = de.closest(".panel-lab");
        de = panel ? [].slice.call(panel.querySelectorAll("[data-foco]:not(.signo-ayuda)")).filter(function (b) { return !b.disabled; })[0] : null;
      }
      if (de) de.focus({ preventScroll: true, focusVisible: document.documentElement.classList.contains("modo-mando") });
    }
  };

  // Slot: the label and REMOVE on top (if someone is chosen); the choose button below, with the
  // Pokémon's card centered or the empty text. alQuitar null: cannot be removed
  Lab.prototype.slot = function (foco, etiqueta, m, vacio, alTocar, alQuitar, fijo) {
    var elegir = el("button", "elegir-slot", { type: "button", "data-foco": foco },
      m ? this.cromo(m) : el("span", "vacio-slot", null, el("b", null, null, "+"), vacio));
    if (fijo) elegir.disabled = true;
    else elegir.addEventListener("click", alTocar);
    var quitar = null;
    if (m && alQuitar && !fijo) {
      quitar = el("button", "quitar-slot", { type: "button", "data-foco": foco + ":quitar", "aria-label": t().quitar + " " + this.nombre(m.dex) },
        t().quitar, el("i", null, { "aria-hidden": "true" }, "✕"));
      quitar.addEventListener("click", alQuitar);
    }
    return el("div", "slot-lab" + (m ? " lleno" : "") + (fijo ? " fijo" : ""), { "data-forma": "/8 /8" },
      el("div", "cab-slot", null, el("span", "ti-slot", null, etiqueta), quitar), elegir);
  };

  Lab.prototype.panelIntercambio = function (est) {
    var self = this;
    var x = t();
    var m = est.intercambio.filter(function (y) { return y.slot === self.mandar; })[0] || null;
    var boton = this.api.boton(x.mandar, function () { self.confirmarMandar(m); }, { rol: "primario", tecla: "M" });
    boton.dataset.foco = "lab:mandar";
    boton.disabled = !m || est.enGimnasio;
    return el("section", "panel-lab", { "data-forma": "/24 /24" },
      el("span", "marca-ctx", { "data-forma": "/ /" }, x.intercambio),
      el("span", "ayuda-recuadro", null, this.api.ayuda(x.intercambioNota, { lado: "abajo", alinear: "der" })),
      el("div", "fila-slots", null,
        this.slot("lab:elegir-mandar", x.tuPokemon, m, x.elegi, function () {
          self.elegir(est.intercambio, x.nadieIntercambio, function (y) { return x.formas(y.faltan); }, function (slot) { self.mandar = slot; self.pintar(); });
        }, function () { self.mandar = null; self.pintar(); self.enfocar("lab:elegir-mandar"); }, est.enGimnasio),
        el("div", "bola-lab", { "aria-hidden": "true" }, bola("/items/poke-ball.png"))),
      el("p", "info-lab", null, m ? x.faltan(m.faltan) : ""),
      el("div", "acciones-lab", null, boton));
  };

  Lab.prototype.panelCrianza = function (est) {
    var self = this;
    var x = t();
    var c = est.crianza;
    var padre, ditto;
    if (c) {
      padre = { slot: c.padres[0], dex: this.dexDeSlot(c.padres[0]), nivel: this.nivelDeSlot(c.padres[0]) };
      ditto = { slot: c.padres[1], dex: this.dexDeSlot(c.padres[1]), nivel: this.nivelDeSlot(c.padres[1]) };
    } else {
      padre = est.padres.filter(function (y) { return y.slot === self.padre; })[0] || null;
      ditto = this.parejas(est).filter(function (y) { return y.slot === self.ditto; })[0] || null;
    }
    var huevoDe = c ? c.huevo : padre ? padre.bebe : null;
    var listo = c && c.combates >= c.necesarios;
    var progreso = c ? c.combates / c.necesarios : 0;
    var accion = c
      ? this.api.boton(x.eclosionar, function () { self.eclosionar(); }, { rol: "primario", tecla: "H" })
      : this.api.boton(x.dejar, function () { self.confirmarDejar(padre, ditto); }, { rol: "primario", tecla: "D" });
    accion.dataset.foco = "lab:crianza";
    accion.disabled = est.enGimnasio || (c ? !listo : !(padre && ditto));
    var huevo = el("div", "huevo-lab" + (c ? " puesto" : "") + (listo ? " listo" : ""), null,
      el("span", "caja-huevo", { "data-forma": "/8 /8" },
        el("img", "img-huevo", { src: "/items/huevo.png", alt: "", width: "48", height: "48", draggable: "false" })),
      el("div", "datos-huevo", null,
        el("span", "ti-slot", null, huevoDe ? x.huevoDe(this.nombre(huevoDe).toUpperCase()) : x.huevo),
        el("span", "barra-huevo", { role: "progressbar", "aria-valuemin": "0", "aria-valuemax": c ? String(c.necesarios) : "1", "aria-valuenow": c ? String(c.combates) : "0" },
          el("i", null, { style: "width:" + Math.round(progreso * 100) + "%" })),
        el("b", "estado-huevo", null, c ? (listo ? x.listo : x.combates(c.combates, c.necesarios)) : x.sinHuevo)));
    return el("section", "panel-lab", { "data-forma": "/24 /24" },
      el("span", "marca-ctx", { "data-forma": "/ /" }, x.crianza),
      el("span", "ayuda-recuadro", null, this.api.ayuda(x.crianzaNota(est.combatesHuevo), { lado: "abajo", alinear: "der" })),
      el("div", "fila-slots", null,
        this.slot("lab:elegir-padre", x.tuPokemon, padre, x.elegi, function () {
          self.elegir(est.padres, x.nadiePadre, function (y) { return x.bebe(self.nombre(y.bebe).toUpperCase()); }, function (slot) { self.padre = slot; self.pintar(); });
        }, function () { self.padre = self.ditto = null; self.pintar(); self.enfocar("lab:elegir-padre"); }, !!c || est.enGimnasio),
        this.slot("lab:elegir-ditto", x.ditto, ditto, padre ? x.elegiDitto : x.primeroElPadre, function () {
          self.elegir(self.parejas(est), x.nadieDitto, function (y) { return y.dex === 132 ? "" : x.bebe(self.nombre(y.bebe).toUpperCase()); }, function (slot) { self.ditto = slot; self.pintar(); });
        }, function () { self.ditto = null; self.pintar(); self.enfocar("lab:elegir-ditto"); }, !!c || est.enGimnasio || !padre)),
      huevo,
      el("div", "acciones-lab", null, accion));
  };

  // First one's partner: Dittos and others of the same line (Pikachu: Raichu or Ditto)
  Lab.prototype.parejas = function (est) {
    var self = this;
    var p = est.padres.filter(function (y) { return y.slot === self.padre; })[0];
    if (!p) return [];
    return est.dittos.concat(est.padres.filter(function (y) { return y.bebe === p.bebe && y.slot !== p.slot; }));
  };

  Lab.prototype.enfocar = function (foco) {
    var b = this.el.querySelector('[data-foco="' + foco + '"]');
    if (b) b.focus({ preventScroll: true });
  };

  // ---- Berry garden: the planted berry, the bar (like the egg's), the harvest and GROW ----
  Lab.prototype.icono = function (id, tam) {
    var o = id ? this.api.objeto(id, tam || 2) : null;
    return o ? o.icono : null;
  };
  Lab.prototype.nombreBaya = function (id) {
    var o = this.api.objeto(id);
    return o ? o.nombre : "#" + id;
  };

  Lab.prototype.panelHuerto = function (est) {
    var self = this;
    var x = t();
    var h = est.huerto;
    var baya = h ? h.baya : this.bayaElegida;
    var listo = !!h && h.cultivando && h.combates >= h.necesarios;
    var progreso = h && h.cultivando ? Math.min(1, h.combates / h.necesarios) : 0;
    var bloqueado = est.enGimnasio;

    // The planted (or chosen) one: if not planted it opens the list; if planted, it is taken out
    var plantada = el("button", "caja-baya" + (baya ? " llena" : "") + (!h && baya ? " elegida" : ""), {
      type: "button", "data-foco": "lab:baya", "data-forma": "/8 /8",
      "aria-label": baya ? this.nombreBaya(baya) : x.elegiBaya,
    }, baya ? this.icono(baya, 3) : el("span", "vacio-slot", null, el("b", null, null, "+")));
    plantada.disabled = bloqueado;
    plantada.addEventListener("click", function () {
      if (h) self.confirmarSacar(h.baya);
      else self.elegirBaya(est);
    });

    // The harvest: off until the bar fills
    var cosecha = el("button", "caja-baya cosecha" + (listo ? " lista" : ""), {
      type: "button", "data-foco": "lab:cosecha", "data-forma": "/8 /8",
      "aria-label": listo ? x.bayaLista : x.huerto,
    }, baya ? this.icono(baya, 3) : null);
    cosecha.disabled = bloqueado || !listo;
    cosecha.addEventListener("click", function () { self.cosechar(); });

    var estado = !baya ? x.elegiBaya
      : listo ? x.bayaLista
      : h && h.cultivando ? x.combates(h.combates, h.necesarios)
      : h ? x.plantada : x.sinBaya;
    var datos = el("div", "datos-huevo datos-huerto", null,
      el("span", "ti-slot", null, baya ? this.nombreBaya(baya).toUpperCase() : x.baya),
      el("span", "barra-huevo", { role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(est.combatesBaya), "aria-valuenow": h && h.cultivando ? String(h.combates) : "0" },
        el("i", null, { style: "width:" + Math.round(progreso * 100) + "%" })),
      el("b", "estado-huevo" + (listo ? " listo" : ""), null, estado));

    var boton = this.api.boton(listo ? x.cosechar : x.cultivar, function () {
      if (listo) self.cosechar();
      else self.cultivar();
    }, { rol: "primario", tecla: "B" });
    boton.dataset.foco = "lab:cultivar";
    // Ready: harvest (same as the berry on the right). Growing and not ready: off.
    // Not planted or after harvesting: GROW if a berry is chosen / planted idle.
    boton.disabled = bloqueado || (listo ? false : (h ? h.cultivando : !this.bayaElegida));

    return el("section", "panel-lab panel-huerto", { "data-forma": "/24 /24" },
      el("span", "marca-ctx", { "data-forma": "/ /" }, x.huerto),
      el("span", "ayuda-recuadro", null, this.api.ayuda(x.huertoNota(est.combatesBaya), { lado: "abajo", alinear: "der" })),
      el("div", "fila-huerto", null, plantada, datos, cosecha, el("div", "acciones-lab", null, boton)));
  };

  // List of unequipped berries (icon, name and how many there are)
  Lab.prototype.elegirBaya = function (est) {
    var self = this;
    var x = t();
    var cuerpo;
    if (!est.bayas.length) {
      cuerpo = [el("p", "nota", null, x.nadieBaya)];
    } else {
      var grilla = el("div", "lista-bayas");
      est.bayas.forEach(function (b) {
        var op = el("button", "opcion-baya" + (b.id === self.bayaElegida ? " activa" : ""), { type: "button", "data-foco": "lab-baya:" + b.id, "data-forma": "/ /" },
          self.icono(b.id, 2), el("span", "nom-baya", null, self.nombreBaya(b.id)), el("small", null, null, "×" + b.cantidad));
        op.addEventListener("click", function () {
          cerrar();
          self.bayaElegida = b.id;
          self.aviso = "";
          self.pintar();
          self.enfocar("lab:cultivar");
        });
        grilla.append(op);
      });
      cuerpo = [grilla];
    }
    var cuadro = this.api.modal(this.el, { titulo: x.elegirBaya, clase: "cuadro-lab", cuerpo: cuerpo, acciones: [] });
    var cerrar = function () { if (cuadro && cuadro.cerrar) cuadro.cerrar(); };
    var primero = this.el.querySelector(".cuadro-lab .opcion-baya.activa") || this.el.querySelector(".cuadro-lab .opcion-baya");
    if (primero) primero.focus({ preventScroll: false });
  };

  Lab.prototype.resultadoHuerto = function (r, texto) {
    var x = t();
    if (r.error) return this.decir(r.error === "lleno" ? x.lleno(this.nombreBaya(r.baya)) : x.error);
    this.aviso = texto || "";
    this.lineaVista = null;
    this.pintar();
  };

  Lab.prototype.cultivar = function () {
    var r = this.lab.cultivar(this.bayaElegida);
    if (!r.error) this.bayaElegida = null;
    this.resultadoHuerto(r);
  };

  Lab.prototype.cosechar = function () {
    var r = this.lab.cosechar();
    this.resultadoHuerto(r, r.error ? "" : t().cosechaste(this.nombreBaya(r.baya)));
    if (!r.error) this.enfocar("lab:cultivar");
  };

  Lab.prototype.confirmarSacar = function (id) {
    var self = this;
    var x = t();
    var n = this.nombreBaya(id);
    this.confirmar(x.huerto, x.confirmarSacar(n), x.confirmarSacarNota, x.sacar, function () {
      var r = self.lab.retirarBaya();
      self.resultadoHuerto(r, r.error ? "" : x.sacaste(n));
    });
  };

  Lab.prototype.miembro = function (slot) {
    var e = this.api.historia.estado;
    return ((e && e.coleccion) || []).filter(function (m) { return m.slot === slot; })[0] || null;
  };
  Lab.prototype.dexDeSlot = function (slot) { var m = this.miembro(slot); return m ? m.dex : 0; };
  Lab.prototype.nivelDeSlot = function (slot) { var m = this.miembro(slot); return m ? m.nivel : 1; };

  // Modal with the list to choose from (the game's cards, in a grid)
  Lab.prototype.elegir = function (lista, vacio, extra, alElegir) {
    var self = this;
    var x = t();
    var cuerpo;
    if (!lista.length) {
      cuerpo = [el("p", "nota", null, vacio)];
    } else {
      var orden = lista.slice().sort(function (a, b) { return (a.dex % 1000) - (b.dex % 1000) || a.dex - b.dex; });
      var grilla = el("div", "lista-lab");
      orden.forEach(function (m) {
        var b = el("button", "opcion-lab", { type: "button", "data-foco": "lab-op:" + m.slot }, self.cromo(m),
          extra ? el("small", "extra-op", null, extra(m)) : null);
        b.addEventListener("click", function () { cerrar(); alElegir(m.slot); });
        grilla.append(b);
      });
      cuerpo = [grilla];
    }
    var cuadro = this.api.modal(this.el, { titulo: x.elegirTitulo, clase: "cuadro-lab", cuerpo: cuerpo, acciones: [] });
    var cerrar = function () { if (cuadro && cuadro.cerrar) cuadro.cerrar(); };
    var primero = this.el.querySelector(".cuadro-lab .opcion-lab");
    if (primero) primero.focus({ preventScroll: true });
  };

  Lab.prototype.confirmar = function (titulo, frase, nota, verbo, si) {
    var cuadro;
    var b = this.api.boton(verbo, function () { if (cuadro && cuadro.cerrar) cuadro.cerrar(); si(); }, { rol: "primario", tecla: "ENTER" });
    b.dataset.foco = "primario";
    cuadro = this.api.modal(this.el, { titulo: titulo, clase: "cuadro-compra", cuerpo: [el("p", null, null, frase), el("p", "nota", null, nota)], acciones: [b] });
    b.focus({ preventScroll: true });
  };

  Lab.prototype.confirmarMandar = function (m) {
    if (!m) return;
    var self = this;
    var x = t();
    var n = this.nombre(m.dex);
    this.confirmar(x.intercambio, x.confirmarMandar(n), x.confirmarMandarNota, document.documentElement.lang === "en" ? "TRADE" : "INTERCAMBIAR", function () {
      var yaEnDex = self.lab.pokedex();
      var r = self.lab.intercambiar(m.slot);
      if (r.error) return self.decir(x.error);
      self.mandar = null;
      self.animar("/items/poke-ball.png", r.dex, r.nivel, x.llego, r.shiny, yaEnDex.indexOf(r.dex) === -1);
    });
  };

  Lab.prototype.confirmarDejar = function (padre, ditto) {
    if (!padre || !ditto) return;
    var self = this;
    var x = t();
    this.confirmar(x.crianza, x.confirmarDejar(this.nombre(padre.dex), this.nombre(ditto.dex)), x.confirmarDejarNota, document.documentElement.lang === "en" ? "LEAVE" : "DEJAR", function () {
      var r = self.lab.dejar(padre.slot, ditto.slot);
      if (r.error) return self.decir(r.error === "ultimos" ? x.ultimos : x.error);
      self.padre = self.ditto = null;
      self.pintar();
    });
  };

  Lab.prototype.eclosionar = function () {
    var x = t();
    var yaEnDex = this.lab.pokedex();
    var r = this.lab.eclosionar();
    if (r.error) return this.decir(x.error);
    this.animar("/items/huevo.png", r.dex, r.nivel, x.nacio, r.shiny, yaEnDex.indexOf(r.dex) === -1);
  };

  Lab.prototype.decir = function (texto) {
    this.linea.textContent = texto;
    this.linea.classList.add("falta");
    this.lineaVista = texto;
    if (window.__PR_MENSAJE) window.__PR_MENSAJE.mostrar(this.linea);
  };

  // Like the safari: the ball (or the egg) floats, shakes and opens with rays and a flash;
  // then the Pokémon appears in the center, like in the evolution
  Lab.prototype.animar = function (imagen, dex, nivel, titulo, shiny, nuevo) {
    var self = this;
    var x = t();
    var key = this.key(dex);
    var nombre = this.nombreDeLlegada(dex);
    var region = this.regionDe(dex);
    this.animando = true;
    var bolaEl = el("div", "bola-safari", null, el("i", "rayos-safari"), bola(imagen), el("i", "sombra-bola"));
    var centro = el("div", "centro-safari centro-lab", null, el("i", "rayos-safari fijos"), bolaEl);
    var texto = el("div", "texto-lab");
    var capa = el("div", "capa-lab", { role: "dialog", "aria-modal": "true", "aria-label": titulo(nombre, region) }, centro, texto);
    this.el.append(capa);
    var cerrar = function () {
      capa.remove();
      self.animando = false;
      self.cerrarCapa = null;
      self.pintar();
    };
    (async function () {
      await espera(600);
      bolaEl.classList.add("tirando");
      await espera(1150);
      bolaEl.classList.remove("tirando");
      bolaEl.classList.add("abierta");
      centro.append(el("i", "destello-safari"));
      await espera(450);
      bolaEl.classList.add("ida");
      var sprite = key ? self.api.sprite(key, SPRITE_CENTRO, !!shiny) : null;
      centro.append(el("div", "pokemon-lab", null, sprite));
      var seguir = self.api.boton(x.seguir, cerrar, { rol: "primario", tecla: "ENTER" });
      seguir.dataset.foco = "primario";
      texto.append(
        el("h2", "px24 txt-duro", null, titulo(nombre, region)),
        el("div", "evo-dos", null, nuevo ? el("span", "nuevo-dex", null, x.nuevoDex) : null, el("span", "nv-lab", null, x.nivel(nivel))),
        seguir);
      self.api.formar(capa);
      self.cerrarCapa = cerrar;
      seguir.focus({ preventScroll: true });
    })();
  };

  Lab.prototype.teclado = function (e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (this.animando) {
      if (this.cerrarCapa && (e.key === "Enter" || e.key === "Escape")) { e.preventDefault(); this.cerrarCapa(); }
      return;
    }
    if (this.el.querySelector(".velo-cuadro")) return;
    if (e.key === "Escape") return this.api.alHub();
    // Garden row: left/right move only along that row (if nothing is enabled beside it,
    // focus stays instead of jumping to the header) and down has nowhere to go
    var fila = document.activeElement && document.activeElement.closest ? document.activeElement.closest(".fila-huerto") : null;
    if (fila && (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowDown")) {
      e.preventDefault();
      if (e.key === "ArrowDown") return;
      var botones = [].slice.call(fila.querySelectorAll("[data-foco]")).filter(function (b) { return !b.disabled; });
      var i = botones.indexOf(document.activeElement);
      var otro = botones[i + (e.key === "ArrowRight" ? 1 : -1)];
      if (otro) otro.focus({ focusVisible: true });
      return;
    }
    // Arrow keys move between the buttons like on the other screens (the gamepad already did, with its own search)
    if (window.__PR_UI && window.__PR_UI.navegar && window.__PR_UI.navegar(this.el, e.key, document.activeElement)) {
      e.preventDefault();
      return;
    }
    var k = e.key.toLowerCase();
    var tocar = function (foco) {
      var b = document.querySelector('.historia-lab [data-foco="' + foco + '"]');
      if (b && !b.disabled) b.click();
    };
    if (k === "m") tocar("lab:mandar");
    else if (k === "d" || k === "h") tocar("lab:crianza");
    else if (k === "b") tocar("lab:cultivar");
  };

  function bola(src) {
    var parte = function (clase) {
      return el("span", clase, null, el("img", null, { src: src, alt: "", width: "120", height: "120", draggable: "false" }));
    };
    return el("span", "safari-ball", null, parte("tapa"), parte("base"));
  }

  // ---------- Background: a pixel-art laboratory drawn in code (240x135, like the
  // safari's): wall with panels, shelves with jars, table with a computer, the trade
  // machine, a plant and a tiled floor. The lights flicker on another layer. ----------
  var ANCHO = 240, ALTO = 135;
  function lienzo(clase) {
    var c = document.createElement("canvas");
    c.width = ANCHO;
    c.height = ALTO;
    c.className = clase;
    c.setAttribute("aria-hidden", "true");
    return c;
  }
  function dibujarLab(ctx) {
    var r = function (x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); };
    var i;
    // Wall
    r(0, 0, ANCHO, 84, "#26344a");
    r(0, 0, ANCHO, 6, "#1b2638");
    for (i = 0; i < ANCHO; i += 32) { r(i, 6, 1, 76, "#1f2b3f"); r(i + 1, 6, 1, 76, "#2e3e57"); }
    r(0, 44, ANCHO, 1, "#1f2b3f");
    r(0, 78, ANCHO, 6, "#18202e");
    r(0, 78, ANCHO, 1, "#3a4a63");
    // Poké Ball emblem on the wall
    var cx = 120, cy = 24;
    for (var yy = -9; yy <= 9; yy++) {
      for (var xx = -9; xx <= 9; xx++) {
        var d = xx * xx + yy * yy;
        if (d > 81) continue;
        var color = d > 64 ? "#141a24" : yy < -1 ? "#c8343a" : yy > 1 ? "#d9dde6" : "#141a24";
        if (d <= 9) color = d <= 4 ? "#eef1f6" : "#141a24";
        r(cx + xx, cy + yy, 1, 1, color);
      }
    }
    // Shelves with jars (left)
    r(8, 14, 46, 64, "#5a3d27");
    r(10, 16, 42, 60, "#3a2818");
    var frascos = ["#d94a4a", "#4ad97a", "#4a9ad9", "#e8c84a", "#b05ad9", "#4ad9c8"];
    [30, 46, 62].forEach(function (y, fila) {
      r(10, y, 42, 2, "#6b4a2f");
      for (var k = 0; k < 6; k++) {
        var h = 6 + ((k + fila) % 3) * 2;
        r(13 + k * 6, y - h, 4, h, "#9fb3c8");
        r(14 + k * 6, y - h + 2, 2, h - 3, frascos[(k + fila * 2) % frascos.length]);
      }
    });
    // Table with computer and papers (center)
    r(66, 64, 70, 4, "#7a5636");
    r(68, 68, 4, 12, "#5a3d27");
    r(130, 68, 4, 12, "#5a3d27");
    r(86, 46, 26, 16, "#3a4252");
    r(88, 48, 22, 11, "#0d3a4a");
    r(97, 62, 4, 2, "#3a4252");
    r(74, 60, 9, 4, "#e9ecef");
    r(116, 58, 8, 6, "#c8343a");
    // Trade machine (right)
    r(150, 22, 54, 58, "#5d6678");
    r(152, 24, 50, 54, "#7d8698");
    r(158, 30, 38, 18, "#0d3a4a");
    r(160, 32, 34, 14, "#0f5a72");
    r(156, 54, 42, 18, "#6a7386");
    r(163, 57, 12, 12, "#2a3140");
    r(179, 57, 12, 12, "#2a3140");
    r(164, 58, 10, 10, "#d9dde6");
    r(180, 58, 10, 10, "#d9dde6");
    r(140, 30, 10, 3, "#4a5466");
    r(204, 30, 10, 3, "#4a5466");
    // Plant (far right)
    r(220, 66, 12, 12, "#8a5a36");
    r(221, 64, 10, 3, "#6b4a2f");
    [[224, 50], [219, 54], [229, 53], [226, 58], [216, 60], [232, 60]].forEach(function (h) { r(h[0], h[1], 4, 8, "#3f8a4a"); r(h[0] + 1, h[1] + 1, 2, 5, "#5bb066"); });
    // Tiled floor
    for (var y = 84; y < ALTO; y += 9) {
      for (var x = ((y / 9) % 2) * 10 - 10; x < ANCHO; x += 20) {
        r(x, y, 20, 9, ((x + y) / 1) % 2 ? "#b9bfcc" : "#aeb4c2");
        r(x, y, 20, 1, "#c9cfda");
        r(x, y, 1, 9, "#9aa1b1");
      }
    }
    r(0, 84, ANCHO, 2, "#7f8797");
  }
  function dibujarLuces(ctx) {
    var r = function (x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); };
    r(162, 34, 30, 2, "#5be0ff");
    r(162, 39, 20, 2, "#5be0ff");
    r(90, 50, 14, 2, "#5be0ff");
    r(90, 54, 9, 2, "#5be0ff");
    r(196, 26, 2, 2, "#ff5a5a");
    r(192, 26, 2, 2, "#5aff8a");
    r(156, 26, 2, 2, "#ffd23f");
  }
  function fondoLab() {
    var base = lienzo("lab");
    dibujarLab(base.getContext("2d"));
    var luces = lienzo("luces");
    dibujarLuces(luces.getContext("2d"));
    return el("div", "fondo-lab", { "aria-hidden": "true" }, base, luces, el("div", "velo-lab"));
  }

  window.__PR_LABORATORIO = {
    abrir: function (api) {
      if (!window.__PR_LAB) return;
      new Lab(api).mostrar();
    },
  };
})();
