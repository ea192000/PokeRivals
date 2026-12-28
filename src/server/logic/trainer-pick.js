// Choosing trainers, the same in TRAINING and in the network rooms: RANDOM first and then the ones there are to choose.
// Nobody can put the same one twice, as their trainer and as its partner.
(function () {
  "use strict";

  var RANDOM = "azar";

  // The option beside "now" in options (dir 1 or -1; 0: "now" itself if it can stay), skipping the partner. RANDOM can
  // always be chosen: with a single trainer to choose, the partner is RANDOM
  function step(options, now, partner, dir) {
    var n = options.length, i = options.indexOf(now);
    var fits = function (id) { return id === RANDOM || id !== partner; };
    if (!dir && i !== -1 && fits(now)) return now;
    var d = dir || 1;
    for (var k = 1; k <= n; k++) {
      var id = options[(((i === -1 ? 0 : i) + d * k) % n + n) % n];
      if (fits(id)) return id;
    }
    return RANDOM;
  }

  // Who comes out in each seat of a fight. seats: [{ side, choice, pool }], pool: the trainers RANDOM can be. A chosen one
  // stays: in a room two people can bring the same one. A random one is nobody who already is in the fight; if its pool
  // has no one else, at least not its partner; else, whoever it is. The ones with fewer to choose from go first
  function draw(seats) {
    var out = seats.map(function (s) { return s.choice === RANDOM ? null : s.choice; });
    seats.map(function (s, i) { return i; }).sort(function (a, b) { return seats[a].pool.length - seats[b].pool.length; }).forEach(function (i) {
      var s = seats[i];
      if (out[i] !== null) return;
      var without = function (ids) { return s.pool.filter(function (id) { return ids.indexOf(id) === -1; }); };
      var free = without(out);
      if (!free.length) free = without(out.filter(function (id, j) { return seats[j].side === s.side; }));
      if (!free.length) free = s.pool;
      out[i] = free[Math.floor(Math.random() * free.length)];
    });
    return out;
  }

  // Trainer name in capitals: section "trainers"; the selector's short forms ("PROF. OAK") are in
  // onlineScreen.entrenadorCorto. Anything missing falls back to the id
  function nameOf(id) {
    return window.PR_IDIOMA.t("onlineScreen.entrenadorCorto." + id) || String(window.PR_IDIOMA.t("trainers." + id) || id || "").toUpperCase();
  }

  // RANDOM is shown as an unknown trainer (a silhouette)
  function figureOf(id) { return id === RANDOM ? "unknown" : id; }

  // A selector with arrows: ‹ name › (online-screen.css). cfg: { clase, foco, etiquetaAntes, etiquetaDespues, nombre(),
  // mover(-1 or 1) }
  function selector(api, cfg) {
    var box = document.createElement("div"), name = document.createElement("span");
    box.className = "selector-online " + (cfg.clase || "");
    name.className = "nombre-selector-online";
    name.textContent = cfg.nombre();
    var arrow = function (text, dir, focus, label) {
      var b = api.boton(text, function () {
        cfg.mover(dir);
        name.textContent = cfg.nombre();
        // Changing the picture or the name repaints only part of the screen: with a non-whole scale (exe in
        // fullscreen) that leaves 1px semi-transparent lines, so the whole background is repainted (fondo-arena.js)
        if (window.__PR_FONDO && window.__PR_FONDO.repintar) window.__PR_FONDO.repintar();
        var again = box.querySelector('[data-foco="' + focus + '"]');
        if (again && document.activeElement === document.body) again.focus({ focusVisible: true });
      }, { chico: true, clase: "flecha-online", etiqueta: label });
      b.dataset.foco = focus;
      return b;
    };
    box.append(arrow("‹", -1, cfg.foco + "-antes", cfg.etiquetaAntes), name, arrow("›", 1, cfg.foco + "-despues", cfg.etiquetaDespues));
    return box;
  }

  window.__PR_TRAINER_PICK = { RANDOM: RANDOM, step: step, draw: draw, name: nameOf, figure: figureOf, selector: selector };
})();
