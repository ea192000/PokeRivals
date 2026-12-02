// Dynamax Band (item 134). On entering with it: ×3 size (animated growth) and HP ×2,
// ×0.25 movement, no dodge/jump/switch, 30 s, once per battle (like the mega).
// Damage attacks → the type's Max effect; status attacks → their effect + Protect-like
// barrier while casting. Counter over the HP (Perish Song style).
// At the end: glow + animated shrink back to normal size.
(function () {
  "use strict";

  var ID = 134;
  var DURA = 30;
  var TAM = 3;
  var VEL = 0.25;
  var PS = 2;
  var CRECE_S = 0.55;
  // Trembling when walking (only if it touches the ground: not Flying / Levitating / in the air).
  var PASO_SHAKE = 5.5;
  var PASO_SHAKE_S = 0.1;

  // Max effect by attack type (stages +1/−1 or weather 60 s)
  var MAX_EFECTO = {
    normal: { rival: "velocidad", delta: -1 },
    fighting: { propio: "ataque", delta: 1 },
    flying: { propio: "velocidad", delta: 1 },
    poison: { propio: "ataqueEspecial", delta: 1 },
    ground: { propio: "defensaEspecial", delta: 1 },
    rock: { clima: "arena" },
    bug: { rival: "ataqueEspecial", delta: -1 },
    ghost: { rival: "defensa", delta: -1 },
    steel: { propio: "defensa", delta: 1 },
    fire: { clima: "sol" },
    water: { clima: "lluvia" },
    grass: { clima: "templado" },
    electric: { clima: "electrico" },
    psychic: { clima: "psiquico" },
    ice: { clima: "nieve" },
    dragon: { rival: "ataque", delta: -1 },
    dark: { rival: "defensaEspecial", delta: -1 },
    fairy: { clima: "niebla" }
  };

  function llevaBanda(actor) {
    var eq = actor && actor.objetos && actor.objetos.equipable;
    if (!eq) return false;
    if (eq.id === ID) return true;
    return !!(eq.efecto && eq.efecto.k === "dinamax");
  }

  function activo(actor) {
    return !!(actor && actor.__dinamax);
  }

  // Does not tremble if it flies, floats or is in the air / underground
  function pisaSuelo(actor) {
    if (!actor) return false;
    if (actor.estado === "aire" || actor.estado === "subsuelo") return false;
    if ((actor.tipos || []).indexOf("flying") >= 0) return false;
    if (actor.pasiva === "levitate") return false;
    return true;
  }

  function temblorAlAndar(ctx, actor, d) {
    if (!ctx || !ctx.fx || !d || d.achicando) return;
    if (!(d.crece >= d.creceFor)) return;
    if (!pisaSuelo(actor)) {
      d.pasoAnim = null;
      d.pasoTiempo = null;
      return;
    }
    var anim = actor.anim;
    if (!actor.isWalking) {
      if (d.pasoAnim && anim && anim.nombre === actor.idleName) {
        ctx.fx.shake(PASO_SHAKE, PASO_SHAKE_S);
      }
      d.pasoAnim = null;
      d.pasoTiempo = null;
      return;
    }
    var datos = anim && actor.data && actor.data.animaciones && actor.data.animaciones[anim.nombre];
    if (!datos || !datos.duraciones || datos.frames < 2 ||
        !Number.isInteger(anim.frame) || anim.frame < 0 || anim.frame >= datos.frames ||
        !Number.isFinite(anim.tick)) {
      d.pasoAnim = null;
      d.pasoTiempo = null;
      return;
    }
    var total = 0, actual = anim.tick;
    for (var i = 0; i < datos.frames; i++) {
      var duracion = datos.duraciones[i] > 0 ? datos.duraciones[i] : 1;
      if (i < anim.frame) actual += duracion;
      total += duracion;
    }
    if (d.pasoAnim === anim.nombre && d.pasoTiempo != null) {
      if (actual < d.pasoTiempo || (d.pasoTiempo < total / 2 && actual >= total / 2)) {
        ctx.fx.shake(PASO_SHAKE, PASO_SHAKE_S);
      }
    }
    d.pasoAnim = anim.nombre;
    d.pasoTiempo = actual;
  }

  function esDano(move) {
    if (!move) return false;
    if (move.poder > 0 || (move.danoFijo != null && move.danoFijo !== 0)) return true;
    var f = window.__PR_FICHAS && move.id && window.__PR_FICHAS[move.id];
    return !!(f && (f.poder > 0 || f.danoFijo));
  }

  function tipoDe(move) {
    if (move && move.tipo) return move.tipo;
    var f = window.__PR_FICHAS && move && move.id && window.__PR_FICHAS[move.id];
    return (f && f.tipo) || "";
  }

  function etapa(ctx, actor, stat, delta) {
    if (window.__PR_ETAPA) return window.__PR_ETAPA(ctx, actor, stat, delta) || 0;
    return actor && actor.changeStat ? actor.changeStat(stat, delta) : 0;
  }

  function vivo(a) {
    return !!(a && a.isAlive && !a.fainted && !a.isRetired);
  }

  function enCampo(ctx) {
    var P = window.__PR_PASIVAS_COMBATE;
    if (P && P.campoDe) return (P.campoDe(ctx) || []).filter(vivo);
    var sim = ctx && ctx.__sim;
    return sim && sim.arena ? sim.arena.filter(vivo) : [];
  }

  function mismoLado(sim, a, b) {
    if (!sim || !sim.ladoDeActor) return false;
    return sim.ladoDeActor.get(a) === sim.ladoDeActor.get(b);
  }

  // Living ally(ies) on the field (doubles: the partner)
  function aliadosEnCampo(ctx, actor) {
    var sim = ctx && ctx.__sim;
    return enCampo(ctx).filter(function (a) {
      return a !== actor && (!sim || !sim.ladoDeActor || mismoLado(sim, actor, a));
    });
  }

  // All living rivals on the field (1 or 2), not just the one in the lane
  function rivalesEnCampo(ctx, actor) {
    var sim = ctx && ctx.__sim;
    return enCampo(ctx).filter(function (a) {
      if (a === actor) return false;
      if (sim && sim.ladoDeActor) return !mismoLado(sim, actor, a);
      return true;
    });
  }

  function aplicarMax(ctx, actor, move) {
    if (!activo(actor) || !esDano(move)) return;
    var tipo = tipoDe(move);
    var ef = MAX_EFECTO[tipo];
    if (!ef) return;
    // Only once per cast
    if (actor.__dinamaxMaxId === move.id && actor.__dinamaxMaxT === actor.clock) return;
    actor.__dinamaxMaxId = move.id;
    actor.__dinamaxMaxT = actor.clock;
    if (ef.clima && window.__PR_CLIMA && window.__PR_CLIMA.poner) {
      window.__PR_CLIMA.poner(ctx, ef.clima, actor);
      // Same banner as the weather attack (sun, grass, psychic, etc.)
      if (window.__PR_CLIMA.avisarClima) window.__PR_CLIMA.avisarClima(ctx, actor, ef.clima);
      return;
    }
    // Buff: the Dynamax + ally on the field. Debuff: all rivals on the field.
    if (ef.propio) {
      etapa(ctx, actor, ef.propio, ef.delta);
      aliadosEnCampo(ctx, actor).forEach(function (a) {
        etapa(ctx, a, ef.propio, ef.delta);
      });
    }
    if (ef.rival) {
      rivalesEnCampo(ctx, actor).forEach(function (r) {
        etapa(ctx, r, ef.rival, ef.delta);
      });
    }
  }

  function easeInOut(k) {
    return k * k * (3 - 2 * k);
  }

  function entrar(actor, ctx) {
    var C;
    if (!actor || !llevaBanda(actor) || actor.__dinamaxUsada || actor.__dinamax) return false;
    // Magic Room: no dynamax on entry; do not mark as used (it can on a later entry).
    C = window.__PR_CLIMA;
    if (C && C.ignoraObjetos && C.ignoraObjetos()) return false;
    actor.__dinamaxUsada = true;
    var ratio = actor.maxHp > 0 ? actor.hp / actor.maxHp : 1;
    var sizeAntes = actor.sizeFactor || 1;
    var maxHpAntes = actor.maxHp;
    var maxHpDina = Math.max(1, Math.round(maxHpAntes * PS));
    actor.__dinamax = {
      sizeAntes: sizeAntes,
      sizeMeta: sizeAntes * TAM,
      maxHpAntes: maxHpAntes,
      maxHpDina: maxHpDina,
      queda: DURA,
      crece: 0,
      creceFor: CRECE_S,
      achicando: false,
      achica: 0,
      achicaFor: CRECE_S,
      ctx: ctx || null
    };
    // Starts at normal size; the tick takes it to ×3
    actor.sizeFactor = sizeAntes;
    actor.maxHp = maxHpDina;
    actor.hp = Math.max(1, Math.min(actor.maxHp, Math.ceil(ratio * actor.maxHp)));
    if (actor.drawBars) { actor.barsKey = ""; actor.drawBars(); }
    actor.__dinamaxAviso = {
      es: "¡" + ((actor.data && (actor.data.nombreEs || actor.data.nombre)) || "Pokémon") + " dinamaxizó!",
      en: ((actor.data && (actor.data.nombre || actor.data.nombreEs)) || "Pokémon") + " Dynamaxed!"
    };
    return true;
  }

  // Closes stats/HP instantly (on leaving the field or when the shrink animation ends)
  function finalizar(actor) {
    if (!actor || !actor.__dinamax) return;
    var d = actor.__dinamax;
    actor.__dinamax = null;
    actor.__dinamaxAviso = null;
    actor.__dinamaxSalida = null;
    if (actor.__dinamaxBarrera) {
      try {
        import("/js/game/dynamax-barrier.js").then(function (m) { m.quitar && m.quitar(actor); })
          .catch(function () { actor.__dinamaxBarrera = null; });
      } catch (e) { actor.__dinamaxBarrera = null; }
    }
    // Always relative to the stored Dynamax ceiling (not the live maxHp, in case something overwrote it)
    var techo = d.maxHpDina > 0 ? d.maxHpDina : (actor.maxHp > 0 ? actor.maxHp : 1);
    var ratio = Math.max(0, Math.min(1, actor.hp / techo));
    if (d.sizeAntes != null) actor.sizeFactor = d.sizeAntes;
    actor.maxHp = d.maxHpAntes;
    actor.hp = Math.max(0, Math.min(actor.maxHp, Math.ceil(ratio * actor.maxHp)));
    if (actor.hp <= 0 && actor.faint) actor.faint();
    else if (actor.drawBars) { actor.barsKey = ""; actor.drawBars(); }
  }

  // When time runs out: glow + shrink. If it is no longer on the field → direct close.
  function empezarSalida(actor, ctx) {
    if (!actor || !actor.__dinamax || actor.__dinamax.achicando) return;
    var d = actor.__dinamax;
    d.queda = 0;
    d.achicando = true;
    d.achica = 0;
    // Make sure we start from Max size
    actor.sizeFactor = d.sizeMeta;
    actor.__dinamaxSalida = {
      es: "¡" + ((actor.data && (actor.data.nombreEs || actor.data.nombre)) || "Pokémon") + " volvió a la normalidad!",
      en: ((actor.data && (actor.data.nombre || actor.data.nombreEs)) || "Pokémon") + " returned to normal!"
    };
    if (ctx) d.ctx = ctx;
  }

  function avisoFx(ctx, actor, texto, salida) {
    import("/js/game/dynamax-fx.js").then(function (m) {
      if (salida) {
        if (m.avisarSalida) m.avisarSalida(ctx, actor, texto);
        else if (m.avisar) m.avisar(ctx, actor, texto);
      } else {
        if (m.avisar) m.avisar(ctx, actor, texto);
        if (m.empezarCuenta) m.empezarCuenta(ctx, actor);
      }
    }).catch(function (e) { console.warn("[dinamax] fx", e); });
  }

  window.__PR_DINAMAX = {
    id: ID,
    lleva: llevaBanda,
    activo: activo,

    alEntrar: function (actor, ctx) {
      entrar(actor, ctx);
    },

    alSalir: function (actor) {
      // On returning to the ball or fainting: it is cut off right away (no shrink animation)
      finalizar(actor);
    },

    // KO while Dynamaxed: the body shrinks with the same animation as when the time runs out
    // (no message) while the faint animation plays; stats go back to normal when it ends.
    alDebilitarse: function (actor) {
      var d = actor && actor.__dinamax;
      if (!d) return;
      // No tick running on it yet (it never had a ctx) or it already left: direct close
      if (!d.ctx || actor.retired || actor.isRetired) { finalizar(actor); return; }
      if (!d.achicando) {
        d.queda = 0;
        d.achicando = true;
        d.achica = 0;
        d.porKO = true;
        actor.sizeFactor = d.sizeMeta;
      }
    },

    tick: function (ctx, actores, dt) {
      (actores || []).forEach(function (a) {
        if (!a || !a.isAlive || a.isRetired) return;
        if (a.__dinamaxAviso) {
          var aviso = a.__dinamaxAviso;
          a.__dinamaxAviso = null;
          var texto = document.documentElement.lang === "en" ? aviso.en : aviso.es;
          if (ctx && ctx.fx) avisoFx(ctx, a, texto, false);
        }
        if (a.__dinamaxSalida) {
          var sal = a.__dinamaxSalida;
          a.__dinamaxSalida = null;
          var textoS = document.documentElement.lang === "en" ? sal.en : sal.es;
          if (ctx && ctx.fx) avisoFx(ctx, a, textoS, true);
        }
      });
      (actores || []).forEach(function (a) {
        if (!a || !a.__dinamax) return;
        // KO / out: cut right away (clock + size), no shrink animation
        if (!a.isAlive || a.fainted || a.isRetired) {
          // KO: finish the shrink that alDebilitarse started (if it was cut by anything else, direct close)
          if (!(a.__dinamax.porKO && a.__dinamax.achicando) || a.retired || a.isRetired) { finalizar(a); return; }
        }
        if (!(dt > 0)) return;
        if (ctx) a.__dinamax.ctx = ctx;
        var d = a.__dinamax;
        // Shrink at the end
        if (d.achicando) {
          d.achica += dt;
          var ka = Math.min(1, d.achica / d.achicaFor);
          a.sizeFactor = d.sizeMeta + (d.sizeAntes - d.sizeMeta) * easeInOut(ka);
          if (ka >= 1) finalizar(a);
          return;
        }
        // Fast growth up to ×3
        if (d.crece < d.creceFor) {
          d.crece += dt;
          var k = Math.min(1, d.crece / d.creceFor);
          a.sizeFactor = d.sizeAntes + (d.sizeMeta - d.sizeAntes) * easeInOut(k);
        } else if (a.sizeFactor !== d.sizeMeta) {
          a.sizeFactor = d.sizeMeta;
        }
        // Protect-like barrier (shell + real block) while you cast a status move
        if (a.isLocked && a.lockIsAttack && a.__dinamaxMove && !esDano(a.__dinamaxMove)) {
          if (!a.__dinamaxBarrera && !a.__dinamaxBarreraPendiente) {
            a.__dinamaxBarreraPendiente = true;
            import("/js/game/dynamax-barrier.js").then(function (m) {
              a.__dinamaxBarreraPendiente = false;
              if (m.poner && a.isLocked && a.__dinamaxMove && !esDano(a.__dinamaxMove)) m.poner(ctx, a);
            }).catch(function (e) {
              a.__dinamaxBarreraPendiente = false;
              console.warn("[dinamax] barrera", e);
            });
          }
        } else if (a.__dinamaxBarrera && (!a.isLocked || !a.__dinamaxMove || esDano(a.__dinamaxMove))) {
          import("/js/game/dynamax-barrier.js").then(function (m) { m.quitar && m.quitar(a); })
            .catch(function () {});
        }
        if (!a.isLocked) a.__dinamaxMove = null;
        temblorAlAndar(ctx, a, d);
        a.__dinamax.queda -= dt;
        if (a.__dinamax.queda <= 0) empezarSalida(a, ctx);
      });
    },

    // On spending a move (spend in curvas): records the move and fires Max if it is damage
    alLanzar: function (actor, move, ctx) {
      if (!activo(actor) || !move) return;
      if (actor.__dinamax && actor.__dinamax.achicando) return;
      actor.__dinamaxMove = move;
      if (esDano(move)) aplicarMax(ctx || (actor.__dinamax && actor.__dinamax.ctx), actor, move);
    },

    factorVelocidad: function (actor) {
      return activo(actor) ? VEL : 1;
    },

    bloqueaEsquiva: function (actor) {
      return activo(actor);
    },

    bloqueaCambio: function (actor) {
      return activo(actor);
    }
  };
})();
