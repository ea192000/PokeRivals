// Local multiplayer: settings + per-battle controls map.
// The battle start (historiaArranque / sesion.iniciar) can carry
//   controles: { local: "teclado"|"mando", bot?: "...", aliado2?: "...", bot2?: "..." }
// Who appears as human is decided by that map (reusable in Training and tournament).
// - activo: otherwise the game behaves as usual.
// - controlesP2: teclado | mando → P1 uses the other.
// - bandoP2: rival | aliado (who gets P2's device when the map is built).
(function () {
  "use strict";

  function leer(clave, opciones, porDefecto) {
    try {
      var v = localStorage.getItem(clave);
      return opciones.indexOf(v) >= 0 ? v : porDefecto;
    } catch (e) { return porDefecto; }
  }
  function guardar(clave, v) {
    try { localStorage.setItem(clave, v); } catch (e) { /* unsaved */ }
  }

  var activo = (function () {
    try { return localStorage.getItem("pr.multi.activo") === "1"; } catch (e) { return false; }
  })();
  var controlesP2 = leer("pr.multi.controlesP2", ["teclado", "mando"], "mando");
  var bandoP2 = leer("pr.multi.bandoP2", ["rival", "aliado"], "rival");
  var enPartida = false;

  function dispositivoP1() { return controlesP2 === "teclado" ? "mando" : "teclado"; }

  // Builds the start-up `controles` map. opts:
  //   tieneAliado: there is an aliado2 player in the battle
  //   forzarBando: "rival"|"aliado" (otherwise uses the settings one)
  //   forzarP2: "teclado"|"mando"
  // Returns null if multi is off or the requested side does not exist in the battle.
  function controlesDePartida(opts) {
    opts = opts || {};
    if (!activo) return null;
    var bando = opts.forzarBando === "rival" || opts.forzarBando === "aliado" ? opts.forzarBando : bandoP2;
    var p2 = opts.forzarP2 === "teclado" || opts.forzarP2 === "mando" ? opts.forzarP2 : controlesP2;
    var p1 = p2 === "teclado" ? "mando" : "teclado";
    var out = { local: p1 };
    if (bando === "aliado" && opts.tieneAliado) out.aliado2 = p2;
    else out.bot = p2; // without an ally in the battle, P2 goes to the main rival
    return out;
  }

  function esDispositivo(v) { return v === "teclado" || v === "mando"; }

  // Human ids from a controles map (for Dr / arena)
  function humanosDe(controles) {
    if (!controles || typeof controles !== "object") return null;
    var ids = [];
    for (var id in controles) if (Object.prototype.hasOwnProperty.call(controles, id) && esDispositivo(controles[id])) ids.push(id);
    return ids.length ? ids : null;
  }

  window.__PR_MULTIJUGADOR = {
    activo: function () { return activo; },
    ponerActivo: function (on) {
      activo = !!on;
      guardar("pr.multi.activo", activo ? "1" : "0");
      if (!activo) enPartida = false;
    },

    controlesP2: function () { return controlesP2; },
    ponerControlesP2: function (id) {
      if (id !== "teclado" && id !== "mando") return;
      controlesP2 = id;
      guardar("pr.multi.controlesP2", id);
    },
    controlesP1: dispositivoP1,

    bandoP2: function () { return bandoP2; },
    ponerBandoP2: function (id) {
      if (id !== "rival" && id !== "aliado") return;
      bandoP2 = id;
      guardar("pr.multi.bandoP2", id);
    },

    marcarPartida: function (on) { enPartida = !!on && activo; },
    enPartida: function () { return enPartida && activo; },

    controlesDePartida: controlesDePartida,
    humanosDe: humanosDe,
    esDispositivo: esDispositivo,
  };
})();
