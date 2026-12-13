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

  // Atlas cards (index.js, prAtlasItems): the official name of each G-Max move (es / en) and what it does here.
  // Keep it in step with LANZAMIENTO / POR_GOLPE below.
  var FICHAS = {
    3: { nombre: ["Gigalianas", "G-Max Vine Lash"],
      que: ["Los rivales pierden un 5% de su vida cada 1,5 s durante 6 s. Planta inmune. Se aplica al acertar un movimiento de tipo Planta con la forma Gigamax.",
        "The foes lose 5% of their HP every 1.5 s for 6 s. Grass immune. It applies when you land a Grass-type move with your Gigantamax form."],
      cuando: ["Utilízalo para seguir dañando sin golpear.",
        "Use it to keep damaging without hitting."] },
    6: { nombre: ["Gigallamarada", "G-Max Wildfire"],
      que: ["Los rivales pierden un 5% de su vida cada 1,5 s durante 6 s. Fuego inmune. Se aplica al acertar un movimiento de tipo Fuego con la forma Gigamax.",
        "The foes lose 5% of their HP every 1.5 s for 6 s. Fire immune. It applies when you land a Fire-type move with your Gigantamax form."],
      cuando: ["Utilízalo para seguir dañando sin golpear.",
        "Use it to keep damaging without hitting."] },
    9: { nombre: ["Gigacañonazo", "G-Max Cannonade"],
      que: ["Los rivales pierden un 5% de su vida cada 1,5 s durante 6 s. Agua inmune. Se aplica al acertar un movimiento de tipo Agua con la forma Gigamax.",
        "The foes lose 5% of their HP every 1.5 s for 6 s. Water immune. It applies when you land a Water-type move with your Gigantamax form."],
      cuando: ["Utilízalo para seguir dañando sin golpear.",
        "Use it to keep damaging without hitting."] },
    12: { nombre: ["Gigaestupor", "G-Max Befuddle"],
      que: ["Cada rival recibe un estado negativo al azar. Se aplica al acertar un movimiento de tipo Bicho con la forma Gigamax.",
        "Each foe gets a random negative status. It applies when you land a Bug-type move with your Gigantamax form."],
      cuando: ["Utilízalo para debilitar a todos los rivales a la vez.",
        "Use it to weaken all the foes at once."] },
    25: { nombre: ["Gigatronada", "G-Max Volt Crash"],
      que: ["Paralizas a los rivales. Eléctrico inmune. Se aplica al acertar un movimiento de tipo Eléctrico con la forma Gigamax.",
        "You paralyze the foes. Electric immune. It applies when you land an Electric-type move with your Gigantamax form."],
      cuando: ["Utilízalo para frenar a todos los rivales a la vez.",
        "Use it to slow all the foes down at once."] },
    52: { nombre: ["Gigamonedas", "G-Max Gold Rush"],
      que: ["Confundes a los rivales. Cada golpe añade 1 de oro a la recompensa del combate. Se aplica al acertar un movimiento de tipo Normal con la forma Gigamax.",
        "You confuse the foes. Every hit adds 1 gold to the battle's reward. It applies when you land a Normal-type move with your Gigantamax form."],
      cuando: ["Utilízalo para confundir a todos y ganar más oro.",
        "Use it to confuse everyone and earn more gold."] },
    68: { nombre: ["Gigapuñición", "G-Max Chi Strike"],
      que: ["Tu próximo golpe con daño sale crítico (+50%) si lo usas antes de 12 s. Tu aliado recibe lo mismo. Se aplica al acertar un movimiento de tipo Lucha con la forma Gigamax.",
        "Your next damaging hit is a crit (+50%) if you use it within 12 s. Your ally gets the same. It applies when you land a Fighting-type move with your Gigantamax form."],
      cuando: ["Utilízalo antes de tu golpe más fuerte para buscar críticos.",
        "Use it before your strongest hit to fish for crits."] },
    94: { nombre: ["Gigaaparición", "G-Max Terror"],
      que: ["Los rivales quedan trabados 8 s: no pueden cambiar ni esquivar. Fantasma inmune. Se aplica al acertar un movimiento de tipo Fantasma con la forma Gigamax.",
        "The foes are locked for 8 s: they can't switch or dodge. Ghost immune. It applies when you land a Ghost-type move with your Gigantamax form."],
      cuando: ["Utilízalo para que no se te escapen del combate ni de tu golpe fuerte.",
        "Use it so they can't escape the battle or your strong hit."] },
    99: { nombre: ["Gigaespuma", "G-Max Foam Burst"],
      que: ["Disminuyes 2 niveles (-50%) la Velocidad de todos los rivales durante 4 s. Se aplica al acertar un movimiento de tipo Agua con la forma Gigamax.",
        "Lowers the Speed of all the foes by 2 stages (-50%) for 4 s. It applies when you land a Water-type move with your Gigantamax form."],
      cuando: ["Utilízalo contra rivales rápidos.",
        "Use it against fast foes."] },
    131: { nombre: ["Gigamelodía", "G-Max Resonance"],
      que: ["Creas una barrera fija en el suelo: dentro recibes la mitad del daño físico y del especial durante 8 s. Algunos golpes del rival pueden romperla. Se crea al acertar un movimiento de tipo Hielo con la forma Gigamax.",
        "You create a fixed barrier on the floor: inside it you take half physical and special damage for 8 s. Some of the rival's hits can break it. It is created when you land an Ice-type move with your Gigantamax form."],
      cuando: ["Es tu casa: pelea desde adentro y sal solo para castigar.",
        "Your \"home\": fight from inside and step out only to punish."] },
    133: { nombre: ["Gigaternura", "G-Max Cuddle"],
      que: ["Los rivales se enamoran y no pueden atacar por 6 s. Se aplica al acertar un movimiento de tipo Normal con la forma Gigamax.",
        "The foes fall in love and cannot attack for 6 s. It applies when you land a Normal-type move with your Gigantamax form."],
      cuando: ["Utilízalo cuando necesites un respiro.",
        "Use it when you need a breather."] },
    143: { nombre: ["Gigarreciclaje", "G-Max Replenish"],
      que: ["Tu baya ya consumida y la de tu aliado vuelven con un 50% de probabilidad. Se aplica al acertar un movimiento de tipo Normal con la forma Gigamax.",
        "Your consumed berry and your ally's come back with a 50% chance. It applies when you land a Normal-type move with your Gigantamax form."],
      cuando: ["Utilízalo si llevas una baya que quieres recuperar.",
        "Use it if you hold a berry you want to get back."] }
  };

  function en() { return document.documentElement.lang === "en"; }
  // The loading rehearsal (ctx.ensayo) must not take draws from the network battle's seeded stream
  function azar(ctx) { var f = !(ctx && ctx.ensayo) && window.__PR_AZAR_SIM; return f ? f() : Math.random(); }

  function cartel(ctx, actor, es, ingles, color) {
    if (window.__PR_CLIMA && window.__PR_CLIMA.cartel) window.__PR_CLIMA.cartel(ctx, actor, en() ? ingles : es, color || COLOR);
  }

  // Short notice on the one that casts it, so the player knows the extra effect is from the Gigamax
  function avisar(ctx, atacante) {
    cartel(ctx, atacante, "¡Efecto G-Max!", "G-Max effect!", COLOR);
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

  // Resonance (Lapras) needs the two existing domes: Reflect (physical half) and Light Screen (special half)
  var cupulas = null;
  function cargarCupulas() {
    if (!cupulas) {
      cupulas = Promise.all([import("/js/attacks/reflect.js"), import("/js/attacks/light-screen.js")]);
    }
    return cupulas;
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
      cargarCupulas().then(function (mods) {
        ["reflect", "light-screen"].forEach(function (id, i) {
          var move = Object.assign({ id: id }, (window.__PR_FICHAS && window.__PR_FICHAS[id]) || {});
          try { mods[i].default.cast(ctx, a, move, null); } catch (e) { console.warn("[gigamax] cúpula", id, e); }
        });
      }).catch(function (e) { console.warn("[gigamax] cúpulas", e); });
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
        r.menores.trabar(TRABAR_S);
        evento(ctx, r, "trabado");
      });
    },
    // Foam Burst (Kingler): −2 Speed to the rivals
    99: function (ctx, a) {
      // Standard low stage duration from regions.js (stage rebalance 12/12/2026; it was the 8 s default)
      var seg = window.__PR_DURACIONES ? window.__PR_DURACIONES.baja : undefined;
      rivales(ctx, a).forEach(function (r) { window.__PR_ETAPA(ctx, r, "velocidad", -2, seg); });
    },
    // Cuddle (Eevee): always infatuates the rivals for 6 s (they cannot attack)
    133: function (ctx, a) {
      rivales(ctx, a).forEach(function (r) {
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
      }).catch(function (e) { console.warn("[gigamax] moneda", e); });
    }
  };

  window.__PR_GIGAMAX = {
    tipoDe: function (dex) { return TIPO[dex] || null; },

    // For the Atlas: one card per G-Max effect, in the language of the page
    fichas: function () {
      var i = en() ? 1 : 0;
      return Object.keys(FICHAS).map(function (dex) {
        var f = FICHAS[dex];
        return {
          dex: 9000 + Number(dex),
          tipo: TIPO[dex],
          nombre: f.nombre[i],
          que: f.que[i],
          cuando: f.cuando[i]
        };
      });
    },

    // Called when `atacante` lands a damaging hit on `defensor` (golpe: { moveId, tipo, clase })
    alGolpear: function (ctx, atacante, defensor, golpe) {
      var D = window.__PR_DINAMAX;
      var g = atacante && atacante.__gmax;
      if (!g || !g.data || !atacante.__antesDeGigamax || !D || !D.activo(atacante)) return;
      if (!defensor || defensor === atacante || !golpe) return;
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
