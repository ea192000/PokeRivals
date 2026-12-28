// Gigamax effects (G-Max). A Pokémon with its Gigantamax form active (megas.js + dynamax.js) that lands a damaging
// attack of ITS G-Max TYPE gets, on top of the normal Max effect of the type, the G-Max effect of its species.
// It is an extra effect, not a different attack. Fired from alRecibirGolpe (battle-passives.js) = when the attack hits.
// Everything reuses what the game already has: statuses (window.__PR_ESTADO), stages, Mal de Ojo, Foco Energía,
// infatuation and the Pay Day gold. The effects reach ALL the rivals on the field (no aiming).
(function () {
  "use strict";

  // Kanto number -> type of the attack that triggers its G-Max effect
  var TIPO = {
    3: "grass", 6: "fire", 9: "water", 12: "bug", 25: "electric", 52: "normal",
    68: "fighting", 94: "ghost", 99: "water", 131: "ice", 133: "normal", 143: "normal"
  };
  var COLOR = 14100991;       // violet banner of the G-Max effects
  var TRABAR_S = 8;           // Mal de Ojo (curvas.js, Nn.malDeOjo)
  var FOCO_S = 12;            // Foco Energía (An.segundos)
  var ENAMORAR_S = 6;         // Cute Charm (battle-passives.js, ENAMORADO)

  // Atlas cards (index.js, prAtlasItems): section "gmaxMoves" of the language files, the official name of each
  // G-Max move and what it does here. Keep it in step with LANZAMIENTO / POR_GOLPE below.
  // The loading rehearsal (ctx.ensayo) must not take draws from the network battle's seeded stream
  function azar(ctx) { var f = !(ctx && ctx.ensayo) && window.__PR_AZAR_SIM; return f ? f() : Math.random(); }

  // clave: the banner's text in the section "banners"
  function cartel(ctx, actor, clave, color) {
    if (window.__PR_CLIMA && window.__PR_CLIMA.cartel) window.__PR_CLIMA.cartel(ctx, actor, window.PR_IDIOMA.t("banners." + clave) || "", color || COLOR);
  }

  // Short notice on the one that casts it, so the player knows the extra effect is from the Gigamax
  function avisar(ctx, atacante) {
    cartel(ctx, atacante, "efectoGmax", COLOR);
  }

  function evento(ctx, actor, cual) {
    try {
      if (ctx && ctx.eventos && ctx.eventos.emitir) ctx.eventos.emitir({ tipo: "cartel", a: actor, cual: cual });
    } catch (e) { /* only a visual notice */ }
  }

  function rivales(ctx, a) {
    return window.__PR_DINAMAX && window.__PR_DINAMAX.rivales ? window.__PR_DINAMAX.rivales(ctx, a) : [];
  }
  function aliados(ctx, a) {
    return window.__PR_DINAMAX && window.__PR_DINAMAX.aliados ? window.__PR_DINAMAX.aliados(ctx, a) : [];
  }

  // Resonance (Lapras) needs the two existing domes: Reflect (physical half) and Light Screen (special half). They are
  // loaded when its form is prepared, so they go up in the same tick as the hit: with a promise in between, the tick
  // depended on how many each PC ran per frame (network battles, replays)
  var domes = null;
  function preload(dex) {
    if (dex !== 131 || domes) return Promise.resolve();
    return Promise.all([import("/js/attacks/reflect.js"), import("/js/attacks/light-screen.js")]).then(function (mods) {
      domes = mods.map(function (m) { return m.default; });
    });
  }

  // ---------------------------------------------------------------- effects: once per cast
  // Vine Lash / Wildfire / Cannonade: the MAX status (damage over time like the burn) on the rivals of another type
  function marcar(tipo) {
    return function (ctx, a) {
      rivales(ctx, a).forEach(function (r) { window.__PR_ESTADO.gmax(ctx, r, tipo); });
    };
  }

  var LANZAMIENTO = {
    3: marcar("grass"),    // Vine Lash (Venusaur)
    6: marcar("fire"),     // Wildfire (Charizard)
    9: marcar("water"),    // Cannonade (Blastoise)
    // Resonance (Lapras): the dome halves BOTH damages for 8 s (the one of Reflect and the one of Light Screen, together)
    131: function (ctx, a) {
      (domes || []).forEach(function (dome) {
        // The id tells which half it is (curves.js)
        var move = Object.assign({ id: dome.id, look: "ice" }, window.__PR_FICHAS && window.__PR_FICHAS[dome.id], dome.rules);
        // The size it would have cast as one of its moves: it grows with the Dynamax
        move.radio = window.__PR_PASIVAS_COMBATE.radiusFor(a, move);
        try { dome.cast(ctx, a, move, null); } catch (e) { window.PR_CONSOLA.warn("gigamaxCupula", null, dome.id, e); }
      });
    },
    // Volt Crash (Pikachu): paralyzes the rivals
    25: function (ctx, a) {
      rivales(ctx, a).forEach(function (r) { window.__PR_ESTADO.paralizar(ctx, r); });
    },
    // Befuddle (Butterfree): each rival gets one of poison, paralysis or sleep, at random
    12: function (ctx, a) {
      var E = window.__PR_ESTADO;
      rivales(ctx, a).forEach(function (r) {
        var cual = (azar(ctx) * 3) | 0;
        if (cual === 0) E.envenenar(ctx, r);
        else if (cual === 1) E.paralizar(ctx, r);
        else E.dormir(ctx, r);
      });
    },
    // Gold Rush (Meowth): confuses the rivals (the gold comes per hit, below)
    52: function (ctx, a) {
      rivales(ctx, a).forEach(function (r) { window.__PR_ESTADO.confundir(ctx, r); });
    },
    // Chi Strike (Machamp): Foco Energía for the user and its ally
    68: function (ctx, a) {
      [a].concat(aliados(ctx, a)).forEach(function (x) {
        if (x.menores && x.menores.enfocar) { x.menores.enfocar(FOCO_S); evento(ctx, x, "enfocado"); }
      });
    },
    // Terror (Gengar): the rivals cannot switch (Mal de Ojo; Ghost types are immune)
    94: function (ctx, a) {
      rivales(ctx, a).forEach(function (r) {
        if ((r.tipos || []).indexOf("ghost") >= 0 || !r.menores || !r.menores.trabar) return;
        r.menores.trabar(TRABAR_S, "gmaxMoves.94.nombre");
        evento(ctx, r, "trabado");
      });
    },
    // Foam Burst (Kingler): −2 Speed to the rivals
    99: function (ctx, a) {
      // Standard low stage duration from regions.js (it was the 8 s default)
      var seg = window.__PR_DURACIONES ? window.__PR_DURACIONES.baja : undefined;
      rivales(ctx, a).forEach(function (r) { window.__PR_ETAPA(ctx, r, "velocidad", -2, seg); });
    },
    // Cuddle (Eevee): infatuates the rivals for 6 s (they cannot attack), with Cute Charm's chance by sex
    133: function (ctx, a) {
      var P = window.__PR_PASIVAS_COMBATE;
      rivales(ctx, a).forEach(function (r) {
        if (azar(ctx) >= (P && P.chanceEnamorar ? P.chanceEnamorar(a, r) : 1)) return;
        if (!r.menores || !r.menores.enamorarse || !r.menores.enamorarse(ENAMORAR_S)) return;
        if (r.drawBars) r.drawBars();
        if (window.__PR_AMOR) window.__PR_AMOR(ctx, r);
      });
    },
    // Replenish (Snorlax): 50 % per Pokémon on its side (the user and its ally) that already ate its berry: it comes back
    143: function (ctx, a) {
      var P = window.__PR_PASIVAS_COMBATE;
      if (!P || !P.devolverBaya) return;
      [a].concat(aliados(ctx, a)).forEach(function (x) {
        if (azar(ctx) < 0.5) P.devolverBaya(ctx, x);
      });
    }
  };

  // ---------------------------------------------------------------- effects: on every hit
  var POR_GOLPE = {
    // Gold Rush (Meowth): 1 gold per rival hit, with the coin of Pay Day bouncing off the rival and its falling sound
    52: function (ctx, a, defensor) {
      if (window.__PR_PASIVAS_COMBATE && window.__PR_PASIVAS_COMBATE.diaDePago) window.__PR_PASIVAS_COMBATE.diaDePago(ctx, a);
      try {
        if (ctx && ctx.eventos && ctx.eventos.emitir) ctx.eventos.emitir({ tipo: "sonido", cual: "pay-day-cae" });
      } catch (e) { /* only sound */ }
      import("/js/attacks/pay-day.js").then(function (m) {
        if (ctx && ctx.fx && defensor.bodyScreenPoint) ctx.fx.add(new m.MonedaRebote(ctx, defensor, a));
      }).catch(function (e) { window.PR_CONSOLA.warn("gigamaxMoneda", null, e); });
    }
  };

  window.__PR_GIGAMAX = {
    tipoDe: function (dex) { return TIPO[dex] || null; },

    // What the effect of this species needs loaded, by Kanto number (megas.js, when its form is prepared)
    preload: preload,

    // For the Atlas: one card per G-Max effect, in the language of the page
    fichas: function () {
      // Texts: section "gmaxMoves", by Pokédex number
      var t = window.PR_IDIOMA.seccion("gmaxMoves");
      return Object.keys(t).map(function (dex) {
        var f = t[dex];
        return {
          dex: 9000 + Number(dex),
          tipo: TIPO[dex],
          nombre: f.nombre,
          que: f.que,
          cuando: f.cuando
        };
      });
    },

    // The Gigamax's own move, for an attack of its type (attack bar); "" if it does not add it
    nameFor: function (actor, move) {
      var D = window.__PR_DINAMAX;
      var g = actor && actor.__gmax;
      if (!g || !g.data || !actor.__antesDeGigamax || !move || !D.adds(actor) || D.isStatus(move)) return "";
      var dex = g.data.dex - 9000;
      return TIPO[dex] && move.tipo === TIPO[dex] ? window.PR_IDIOMA.seccion("gmaxMoves")[dex].nombre : "";
    },

    // Called when `atacante` lands a damaging hit on `defensor` (golpe: { moveId, tipo, clase }). A status move adds the
    // Max Guard (dynamax-barrier.js), never this, not even if it takes HP
    alGolpear: function (ctx, atacante, defensor, golpe) {
      var D = window.__PR_DINAMAX;
      var g = atacante && atacante.__gmax;
      if (!g || !g.data || !atacante.__antesDeGigamax || !D || !D.activo(atacante)) return;
      if (!defensor || defensor === atacante || !golpe || D.isStatus(golpe)) return;
      var dex = g.data.dex - 9000;
      if (!TIPO[dex] || golpe.tipo !== TIPO[dex]) return;
      if (POR_GOLPE[dex]) POR_GOLPE[dex](ctx, atacante, defensor);
      // The rest: once per cast (a multi-hit attack does not stack it)
      var lanzo = atacante.__dinamaxMaxT;
      if (!LANZAMIENTO[dex] || atacante.__gmaxLanzo === lanzo) return;
      atacante.__gmaxLanzo = lanzo;
      avisar(ctx, atacante);
      LANZAMIENTO[dex](ctx, atacante);
    }
  };
})();
