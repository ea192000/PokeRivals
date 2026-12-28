// EFFECT ICONS: the timed effects that are not one of the 8 main statuses (burn, poison… shown as QUE/ENV…) also get
// a chip in the top bar (arena.js K → hud-stages.js It/Pt, colors in effect-icons.css) and a square next to the HP
// bar (index.js dibujarBarras). Which effects, their icon, letters and color.
// One chip can stand for several effects that do the same kind of thing (Disable and Taunt, Slack Off and the
// slow-downs…). Everything is read from the actor's own state, so it is the same in both PCs of a network battle.
(function () {
  "use strict";

  // Order = order of the chips and of the squares. color: the square next to the HP bar (same as the chip's CSS).
  // centro: a lighter 2×2 pixel inside the square (the old Taunt and Cute Charm squares had one).
  var EFECTOS = [
    { id: "atadura", color: 0x78c850, hay: function (a) { return a.raizLeft > 0 || !!(a.menores && a.menores.trabado); } },
    { id: "aturdido", color: 0xff8fe6, hay: function (a) { return a.stunLeft > 0 && a.stunLargoLeft > 0; } },
    { id: "ceguera", color: 0x9a6a3a, hay: function (a) { return !!(a.menores && a.menores.ceguera > 0); } },
    { id: "bloqueo", color: 0x4f6a9a, centro: 0x050507, hay: function (a) { return !!a.isTaunted || !!(a.menores && a.menores.anulado != null); } },
    { id: "enamorado", color: 0xf0399a, centro: 0xffc2e6, hay: function (a) { return !!(a.menores && a.menores.enamorado); } },
    { id: "lento", color: 0x6890f0, hay: function (a) { var S = window.__PR_STATS; return !!(S && S.factorFrenada && S.factorFrenada(a) < 1); } },
    // Its next hit is stronger: Rage, the streak, Charge and Payback ready (menores.fury, curves.js), Analytic
    { id: "furia", color: 0x8c1c2c, hay: function (a) { return !!(a.menores && a.menores.fury) || !!a.__calculoPendiente; } },
    { id: "foco", color: 0xff2a2a, hay: function (a) { var m = a.menores; return !!(m && (m.enfocado || (m.fijadoDe && (m.fijadoDe("fisico") || m.fijadoDe("especial"))))); } },
    { id: "revelado", color: 0xffffff, hay: function (a) { return a.__destelloHasta > (a.clock || 0); } },
    { id: "invisible", color: 0xd0d0d0, hay: function (a) { return a.invisibleLeft > 0 || !!a.hundido; } },
  ];

  // Invisible (Substitute, the holes of AMBUSH) must not tell the rival: its chip and square only show for whoever plays it on this
  // screen. arena.js marks those Pokémon every frame it builds their panel.
  var PROPIOS = new WeakMap();
  function esPropio(actor) {
    var t = PROPIOS.get(actor);
    return !!t && Date.now() - t < 1000;
  }
  function cuadritos(actor) {
    return activos(actor).filter(function (e) { return e.id !== "invisible" || esPropio(actor); });
  }

  function activos(actor) {
    var r = [];
    if (!actor || actor.isFainted || actor.fainted) return r;
    for (var i = 0; i < EFECTOS.length; i++) {
      try { if (EFECTOS[i].hay(actor)) r.push(EFECTOS[i]); } catch (e) { /* an actor without that part */ }
    }
    return r;
  }

  // Banners of these effects: takeHit (curves.js) has no battle ctx, so each actor's ctx is kept
  // when it enters (alEntrar of battle-passives.js).
  var CTX = new WeakMap();
  function enganchar() {
    var P = window.__PR_PASIVAS_COMBATE;
    if (!P) return false;
    if (P.__efectos) return true;
    P.__efectos = true;
    var entrar = P.alEntrar;
    P.alEntrar = function (actor, ctx) {
      if (actor && ctx) CTX.set(actor, ctx);
      return entrar ? entrar.apply(this, arguments) : undefined;
    };
    return true;
  }
  if (!enganchar()) {
    var espera = setInterval(function () { if (enganchar()) clearInterval(espera); }, 200);
  }

  window.__PR_EFECTOS = {
    // «¡Aturdido!»… : same event as the other small banners (battle-events.js menores, battle-scene.js colors, log)
    cartel: function (ctx, actor, cual) {
      ctx = ctx || CTX.get(actor);
      if (!ctx || !actor || !ctx.eventos) return false;
      ctx.eventos.emitir({ tipo: "cartel", a: actor, cual: cual });
      return true;
    },
    // Top bar chips (keys of hud-stages.js It / Pt)
    lista: function (actor) { return activos(actor).map(function (e) { return e.id; }); },
    // Squares next to the HP bar: { color, centro }. Invisible only on the Pokémon of whoever plays on this screen.
    cuadritos: function (actor) { return cuadritos(actor); },
    // For the HP bar's redraw key
    clave: function (actor) { return cuadritos(actor).map(function (e) { return e.id; }).join(","); },
    // arena.js: the Pokémon shown in a panel of this screen's players (own, ally, local P2)
    marcarPropio: function (actor) { if (actor) PROPIOS.set(actor, Date.now()); },
  };
})();
