// Mega Evolution in battle. Megas are separate species in the manifest (7xxx; Mega Y 8xxx) that
// never go into the collection: they are only used here and in the Pokédex.
// - alCrear: when building the teams (seguimiento.js), if the Pokémon carries its species'
//   mega stone, the mega's actor is also created (hidden) to have its sheets ready.
// - alEntrar: the FIRST time it enters the field (copiarForma in ensayo.js) it takes the mega's
//   form, like Ditto with transformarEn, plus its stats, types and name. It is registered in the
//   Pokédex (window.__PR_MEGAS, servidor-local.js) if it is yours.
// - alSalir: on returning to the bench or fainting (guardarEnBanco in curvas.js) it goes back to its form.
//   If it enters again it no longer mega evolves.
(function () {
  "use strict";

  // mega stone id -> { base: species number, key: the mega's key }
  var PIEDRAS = {
    103: { base: 3, key: "venusaur-mega", dex: 7003 }, 104: { base: 6, key: "charizard-mega-x", dex: 7006 },
    105: { base: 6, key: "charizard-mega-y", dex: 8006 }, 106: { base: 9, key: "blastoise-mega", dex: 7009 },
    107: { base: 15, key: "beedrill-mega", dex: 7015 }, 108: { base: 18, key: "pidgeot-mega", dex: 7018 },
    109: { base: 65, key: "alakazam-mega", dex: 7065 }, 110: { base: 80, key: "slowbro-mega", dex: 7080 },
    111: { base: 94, key: "gengar-mega", dex: 7094 }, 112: { base: 115, key: "kangaskhan-mega", dex: 7115 },
    113: { base: 127, key: "pinsir-mega", dex: 7127 }, 114: { base: 130, key: "gyarados-mega", dex: 7130 },
    115: { base: 142, key: "aerodactyl-mega", dex: 7142 }, 116: { base: 150, key: "mewtwo-mega-x", dex: 7150 },
    117: { base: 150, key: "mewtwo-mega-y", dex: 8150 },
    // 118-123 species exclusives; 134–136 Dynamax/Tera — do not overwrite them
    126: { base: 208, key: "steelix-mega", dex: 7208 }, 127: { base: 212, key: "scizor-mega", dex: 7212 },
    128: { base: 26, key: "raichu-mega-x", dex: 7026 }, 129: { base: 26, key: "raichu-mega-y", dex: 8026 },
    130: { base: 36, key: "clefable-mega", dex: 7036 }, 131: { base: 71, key: "victreebel-mega", dex: 7071 },
    132: { base: 121, key: "starmie-mega", dex: 7121 }, 133: { base: 149, key: "dragonite-mega", dex: 7149 },
  };

  function forma(actor) {
    var PC = window.__PR_PASIVAS_COMBATE;
    return {
      data: actor.data, sheets: actor.sheets, names: actor.names, idleName: actor.idleName,
      sizeFactor: actor.sizeFactor, alcanceFactor: actor.alcanceFactor, radioDeGolpe: actor.radioDeGolpe,
      moves: PC && PC.clonarMovimientos ? PC.clonarMovimientos(actor.moves) : (actor.moves || []).slice(),
      stats: actor.stats, tipos: actor.tipos,
    };
  }

  // Only the Kanto species mega evolves (regional forms do not)
  function esBase(dex, base) {
    return dex === base;
  }

  // A replay (file or network, arena.js) shows a past battle: its megas are not recorded in the
  // Pokédex nor its missions (the replays mission is counted when it ends, local-server.js)
  function enRepeticion() {
    return !!(window.__PR_REPRO_ACTIVA || (window.__PR_RED_PARTIDA && window.__PR_RED_PARTIDA.repeticion));
  }

  // Gigamax: Kanto number -> key of its Gigantamax form (sprites 9000 + number). A Pokémon with the
  // Dynamax Band (dynamax.js, item 134) takes that form while the Dynamax lasts.
  var BANDA_DINAMAX = 134;
  var GIGAMAX = {
    3: "venusaur-gmax", 6: "charizard-gmax", 9: "blastoise-gmax", 12: "butterfree-gmax",
    25: "pikachu-gmax", 52: "meowth-gmax", 68: "machamp-gmax", 94: "gengar-gmax",
    99: "kingler-gmax", 131: "lapras-gmax", 133: "eevee-gmax", 143: "snorlax-gmax"
  };

  // MissingNo. (dex 1000) only. The TYPE comes from the party slot: 1/4 Ghost, 2/5 Flying, 3/6 Rock.
  // The SPRITE follows the type: Ghost = its own sheets (missingno, folder 1000), Flying = missingno-flying
  // (Aerodactyl fossil, folder 2000), Rock = missingno-rock (Kabutops fossil, folder 3000). Not saved: applied when the actor is built.
  var TIPOS_MISSING = ["ghost", "flying", "rock"];
  var SPRITE_MISSING = { ghost: null, flying: "missingno-flying", rock: "missingno-rock" };

  async function aplicarMissingNo(roster, actor, def) {
    if (!actor || !actor.data || actor.data.dex !== 1000 || actor.key !== "missingno") return;
    var puesto = def && typeof def.puesto === "number" ? def.puesto : 0;
    var tipo = TIPOS_MISSING[((puesto % 3) + 3) % 3];
    var tipos = [tipo];
    actor.tipos = tipos.slice();
    actor.data = Object.assign({}, actor.data, { tipos: tipos.slice() });
    actor.__tiposDePuesto = true;
    // Ghost is the sheet it already has: nothing to swap (its portraits use missingno-ghost, never a random form)
    var sprite = SPRITE_MISSING[tipo];
    if (!sprite) actor.__spriteMissing = "missingno-ghost";
    if (!sprite || !actor.transformarEn || !roster || !roster.crearActor) return;
    try {
      var forma = await roster.crearActor(sprite, def && def.movimientos, def && def.nivel, !!(def && def.shiny));
      await roster.pedirHojas(forma, Object.keys((forma.data && forma.data.animaciones) || {}));
      if (forma.guardarEnBanco) forma.guardarEnBanco();
      if (forma.container) forma.container.visible = false;
      actor.__formaMissing = forma;
      actor.transformarEn(forma);
      actor.tipos = tipos.slice();
      actor.data = Object.assign({}, actor.data, { tipos: tipos.slice() });
      actor.__spriteMissing = sprite;
      actor.__tiposDePuesto = true;
    } catch (e) {
      window.PR_CONSOLA.warn("megasNoPreparar", null, sprite, e);
    }
  }

  // Atlas / exclusive Z: mega + Gigantamax forms of a Kanto dex (regional 1xxx do not match).
  function formasParaAtlas(dex) {
    var out = [];
    if (dex == null) return out;
    var d = dex | 0;
    if (GIGAMAX[d]) out.push({ key: GIGAMAX[d], dex: 9000 + d });
    for (var id in PIEDRAS) {
      if (PIEDRAS[id].base === d) out.push({ key: PIEDRAS[id].key, dex: PIEDRAS[id].dex });
    }
    return out;
  }

  window.__PR_MEGA_COMBATE = {
    piedra: function (id) { return PIEDRAS[id] || null; },
    // A mega's mega stone (by its Pokédex number): used by the Pokédex text
    piedraDe: function (dexMega) {
      for (var id in PIEDRAS) if (PIEDRAS[id].dex === dexMega) return Number(id);
      return null;
    },
    formasParaAtlas: formasParaAtlas,
    esBase: esBase,

    alCrear: async function (roster, actor, def, esTuyo) {
      // Before passives, so wraps land on the form's moves (MissingNo. only).
      await aplicarMissingNo(roster, actor, def);
      // Battle passive (pasivas-combate.js): the team's or a random one
      if (window.__PR_PASIVAS_COMBATE) window.__PR_PASIVAS_COMBATE.alCrear(actor, def, esTuyo);
      // Ash-Pikastal Z on Pikachu: its HUD portrait wears Ash's cap (only the portrait, see prSpriteKey)
      if (def && (def.baya === 156 || def.equipable === 156 || def.objeto === 156) && actor.key === "pikachu") actor.__gorra = "pikachu-gorra";
      // Shiny for the HUD portrait and the team minis (arena.js prShinyHud checks the Pokédex hidden-shiny per form)
      actor.__shiny = !!(def && def.shiny);
      actor.__dexBase = actor.data && actor.data.dex;
      // Transform / Imposter load the copied form with this actor's own shine (battle-passives.js transformar)
      actor.__roster = roster;
      // Substitute: the doll (sprites/0000; the other color if shiny) is loaded now; the decoy turns into it when hit
      if (def && (def.movimientos || []).indexOf("substitute") !== -1) {
        try {
          var doll = await roster.crearActor("sustituto", [], def.nivel, !!def.shiny);
          await roster.pedirHojas(doll, Object.keys((doll.data && doll.data.animaciones) || {}));
          doll.guardarEnBanco();
          // Only its sheets are used (the decoy changes into them): it never stands on the field itself
          if (doll.container) {
            doll.container.visible = false;
            if (doll.container.parent) doll.container.parent.removeChild(doll.container);
          }
          actor.__sustituto = doll;
        } catch (e) {
          window.PR_CONSOLA.warn("sustitutoNoPreparar", null, e);
        }
      }
      // Dynamax Band on a Pokémon with a Gigamax form: it is prepared like a mega and used when it Dynamaxes
      var gk = def && def.equipable === BANDA_DINAMAX && actor.data ? GIGAMAX[actor.data.dex] : null;
      if (gk) {
        try {
          var gdex = 9000 + actor.data.dex;
          var gShiny = !!(def.shiny && !(window.__PR_SHINY_OCULTO && window.__PR_SHINY_OCULTO.has(gdex)));
          var gmax = await roster.crearActor(gk, def.movimientos, def.nivel, gShiny);
          await roster.pedirHojas(gmax, Object.keys((gmax.data && gmax.data.animaciones) || {}));
          gmax.guardarEnBanco();
          if (gmax.container) gmax.container.visible = false;
          if (window.__PR_GIGAMAX) await window.__PR_GIGAMAX.preload(actor.data.dex);
          actor.__gmax = gmax;
          actor.__gmaxTuyo = !!esTuyo;
          actor.__gmaxShiny = !!def.shiny;
        } catch (e) {
          window.PR_CONSOLA.warn("gigamaxNoPreparar", null, gk, e);
        }
        return;
      }
      var p = PIEDRAS[def && def.equipable];
      if (!p || !actor.data || !esBase(actor.data.dex, p.base)) return;
      try {
        // The Pokémon's shine arrives in def.shiny. If that mega is turned off in the Pokédex,
        // it is prepared with the normal sheets. It is still recorded as shiny on entry.
        var verShiny = !!(def.shiny && !(window.__PR_SHINY_OCULTO && window.__PR_SHINY_OCULTO.has(p.dex)));
        var mega = await roster.crearActor(p.key, def.movimientos, def.nivel, verShiny);
        // The game loads the sheets on demand: the mega needs all of them before entering
        await roster.pedirHojas(mega, Object.keys((mega.data && mega.data.animaciones) || {}));
        // One that fights with its child (JSON hijo: the child's key): its sheets, used by js/game/parental-child.js
        if (mega.data.hijo) {
          var hijo = await roster.crearActor(mega.data.hijo, [], def.nivel, verShiny);
          await roster.pedirHojas(hijo, Object.keys((hijo.data && hijo.data.animaciones) || {}));
          hijo.guardarEnBanco();
          if (hijo.container) {
            hijo.container.visible = false;
            if (hijo.container.parent) hijo.container.parent.removeChild(hijo.container);
          }
          mega.data = Object.assign({}, mega.data, { hijoActor: hijo });
        }
        mega.guardarEnBanco();
        if (mega.container) mega.container.visible = false;
        actor.__mega = mega;
        actor.__megaTuyo = !!esTuyo;
        actor.__megaShiny = !!def.shiny;
      } catch (e) {
        window.PR_CONSOLA.warn("megasNoPreparar", null, p.key, e);
      }
    },

    alEntrar: function (actor) {
      var mega = actor && actor.__mega;
      var C;
      if (!mega || actor.__megaUsada || !actor.transformarEn) return;
      // Magic Room: no mega on entry; do not mark as used (it can mega on a later entry).
      C = window.__PR_CLIMA;
      if (C && C.ignoraObjetos && C.ignoraObjetos()) return;
      actor.__megaUsada = true;
      actor.__antesDeMega = forma(actor);
      var b = actor.data || {};
      actor.transformarEn(mega);
      var d = mega.data;
      // The first one enters while the fight is being set up: the notice comes out on the first tick (below)
      // Banner key + values (battle-passives.js textoCartel), like the passives' banners
      actor.__megaAviso = { c: "mega", v: [{ nombre: b.clave || actor.key }, { nombre: d.clave }] };
      actor.data = Object.assign({}, actor.data, { nombre: d.nombre, clave: d.clave, dex: d.dex, stats: d.stats, tipos: d.tipos });
      actor.stats = d.stats;
      actor.tipos = d.tipos;
      if (window.__PR_PASIVAS_COMBATE) window.__PR_PASIVAS_COMBATE.alMega(actor, d.dex);
      if (actor.drawBars) { actor.barsKey = ""; actor.drawBars(); }
      if (actor.__megaTuyo && !enRepeticion() && window.__PR_MEGAS) window.__PR_MEGAS.registrar(d.dex, actor.__megaShiny);
    },

    // Called by pasivas-combate.js on every tick: flash, sound and banner for the mega already on
    // the field (js/game/mega-evolution.js)
    tick: function (ctx, actores) {
      if (!ctx || !ctx.fx) return;
      (actores || []).forEach(function (a) {
        if (!a || !a.__megaAviso || !a.isAlive || a.isRetired) return;
        var aviso = a.__megaAviso;
        a.__megaAviso = null;
        var PC = window.__PR_PASIVAS_COMBATE;
        var texto = PC && PC.textoCartel ? PC.textoCartel(aviso.c, aviso.v) : "";
        import("/js/game/mega-evolution.js").then(function (m) { m.avisar(ctx, a, texto); })
          .catch(function (e) { window.PR_CONSOLA.warn("megasAviso", null, e); });
      });
    },

    // Called by dynamax.js when the Dynamax starts: if the Pokémon has a prepared Gigamax form it changes into it
    // (looks only: name, stats and types stay) and it is registered in the Pokédex the first time (the player's).
    // Returns the previous form, or null if there is no Gigamax.
    gigamaxEntrar: function (actor) {
      var gmax = actor && actor.__gmax;
      if (!gmax || actor.__antesDeGigamax || !actor.transformarEn) return null;
      var antes = forma(actor);
      actor.__antesDeGigamax = antes;
      actor.transformarEn(gmax);
      if (window.__PR_PASIVAS_COMBATE && window.__PR_PASIVAS_COMBATE.reenvolver) window.__PR_PASIVAS_COMBATE.reenvolver(actor);
      // Like the mega: name and Pokédex number of the form (cry, HUD name and portrait). Stats and types stay the same:
      // the extra life comes from the Dynamax
      var d = gmax.data || {};
      actor.data = Object.assign({}, actor.data, { nombre: d.nombre, clave: d.clave, dex: d.dex });
      if (actor.__gmaxTuyo && !enRepeticion() && window.__PR_MEGAS && gmax.data) window.__PR_MEGAS.registrar(gmax.data.dex, actor.__gmaxShiny);
      return antes;
    },

    // Back to the normal form when the Dynamax ends (or on leaving the field / fainting)
    gigamaxSalir: function (actor) {
      var antes = actor && actor.__antesDeGigamax;
      if (!antes) return;
      actor.__antesDeGigamax = null;
      // Reflect Type used during the Dynamax: keep the copied types (they last until the Poké Ball, see soltarClonTipos)
      var tiposClon = actor.__tiposAntesDeClon ? actor.tipos.slice() : null;
      // Keep the live moves (cooldowns, resources), not the ones from when the Dynamax started
      antes.moves = actor.moves;
      actor.transformarEn(antes);
      if (window.__PR_PASIVAS_COMBATE && window.__PR_PASIVAS_COMBATE.reenvolver) window.__PR_PASIVAS_COMBATE.reenvolver(actor);
      actor.data = antes.data;
      actor.stats = antes.stats;
      actor.tipos = antes.tipos;
      if (tiposClon) {
        actor.tipos = tiposClon;
        actor.data = Object.assign({}, actor.data, { tipos: tiposClon.slice() });
      }
    },

    alSalir: function (actor) {
      if (actor) actor.__megaAviso = actor.__hijoDe = null;
      // Copied passive (Trace, Imposter): its own comes back
      if (window.__PR_PASIVAS_COMBATE) window.__PR_PASIVAS_COMBATE.alSalir(actor);
      var antes = actor && actor.__antesDeMega;
      if (!antes) return;
      actor.__antesDeMega = null;
      actor.transformarEn(antes);
      actor.data = antes.data;
      actor.stats = antes.stats;
      actor.tipos = antes.tipos;
      if (window.__PR_PASIVAS_COMBATE) window.__PR_PASIVAS_COMBATE.alSalirDeMega(actor);
    },
  };
})();
