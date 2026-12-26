// Combat log: a readable history of what happens in the battle, written while it is played.
// It listens to the real fight's event bus (reglas.eventos, never the rehearsal sim: ctx.ensayo) and to the
// passives hooks for entries, switches and KOs. It stores events with ids, not sentences: the text is built
// when shown, in the chosen language. Opened from the pause (pause.js) as a chat: each side on its own side,
// with the Pokémon's picture every time the one acting changes.
(function () {
  "use strict";

  var tx = window.PR_IDIOMA.dicc("combatLog");

  // Hits of the same move on the same target closer than this (seconds of battle) are one line (multi-hit moves);
  // heals and zone damage of the same Pokémon too (Leftovers, lava ticks)
  var JUNTAR_S = 1.2;

  // ---- The log of the battle in progress ----
  // reg = { sim, ctx, quitar, actores: [{ lado, key, es, en, shiny }], entradas: [{ s, t, a, ... }] }
  var reg = null;
  var critico = new Map(); // defender index -> battle second of a critical hit banner waiting for its damage
  var ultimo = null; // the previous battle's (in memory; saved to disk in a later step)
  var indice = new Map(); // actor object -> index in reg.actores

  function reloj() {
    var s = reg && reg.sim ? Number(reg.sim.reloj) : 0;
    return isFinite(s) ? Math.round(s * 10) / 10 : 0;
  }
  function idActor(actor) {
    if (!reg || !actor) return -1;
    var i = indice.get(actor);
    if (i !== undefined) return i;
    var d = actor.data || {};
    // The child of Mega Kangaskhan (js/game/parental-child.js) is not in the team: side and name come from its mother
    var madre = actor.__madre, dueno = madre || actor;
    if (madre) d = madre.data || d;
    var lado = reg.sim && reg.sim.ladoDeActor ? reg.sim.ladoDeActor.get(dueno) : undefined;
    reg.actores.push({
      lado: lado === 1 ? 1 : 0,
      key: actor.key || "",
      // Key of its name (PR_IDIOMA.nombre): the text is built when the log is shown
      n: (madre ? actor.key.replace(/(-mega)?-child$/, "") : d.clave) || actor.key || "",
    });
    if (madre) reg.actores[reg.actores.length - 1].hijo = 1;
    i = reg.actores.length - 1;
    indice.set(actor, i);
    return i;
  }
  // Picture key of the form the actor has now. actor.key never changes: transformarEn (Mega, Gigamax, Imposter,
  // Transform) only swaps the sprite sheets. The sheets of every form it changes into are noted (hojas); a Mega
  // done before the first hook is found by its Pokédex number.
  var hojas = new WeakMap();
  var envueltoTransformar = false;
  function vigilarFormas(actor) {
    if (envueltoTransformar || !actor) return;
    var proto = Object.getPrototypeOf(actor);
    if (!proto || typeof proto.transformarEn !== "function") return;
    envueltoTransformar = true;
    var original = proto.transformarEn;
    proto.transformarEn = function (e) {
      try { if (e && e.key && e.sheets) hojas.set(e.sheets, e.key); } catch (err) { /* log only */ }
      return original.apply(this, arguments);
    };
  }
  function claveForma(actor) {
    var k = actor.sheets ? hojas.get(actor.sheets) : null;
    if (k) return k;
    var M = window.__PR_MEGA_COMBATE, d = actor.data || {};
    if (M && M.piedraDe && M.piedra && d.dex >= 7000 && d.dex < 9000) {
      var id = M.piedraDe(d.dex), p = id != null ? M.piedra(id) : null;
      if (p && p.key) return p.key;
    }
    // Pikachu's cap, like the picture of the battle card
    return (!actor.__transformado && d.dex < 7000 && actor.__gorra) || actor.key || "";
  }
  // Like the picture of the battle card (arena.js prShinyHud): its own shine, unless it is hidden for the form it has
  function brilla(actor) {
    var oculto = window.__PR_SHINY_OCULTO, dex = actor.__transformado ? actor.__dexBase : actor.data && actor.data.dex;
    return !!(actor.__shiny && !(oculto && oculto.has && oculto.has(dex)));
  }
  // After the end only what happened in the same instant gets in (the bus hands the last hit over later in the same
  // frame), and it goes above the end line. Anything later is left out: the battle is over (a confusion after the
  // winning hit, for example).
  var FIN_MARGEN = .1;
  function despuesDelFin() {
    return !!(reg && reg.fin && reloj() - reg.finS > FIN_MARGEN);
  }
  function meter(datos) {
    var i = reg.fin ? reg.entradas.indexOf(reg.finX) : -1;
    if (i >= 0) reg.entradas.splice(i, 0, datos); else reg.entradas.push(datos);
  }
  function anotar(actor, datos) {
    if (!reg || despuesDelFin()) return null;
    var a = idActor(actor);
    if (a < 0) return null;
    datos.a = a;
    datos.s = reloj();
    // Current picture and name (Mega, Gigamax, Ditto transformed…)
    datos.k = actor.__madre ? actor.key : claveForma(actor) || reg.actores[a].key;
    if (brilla(actor)) datos.sh = 1;
    var d = actor.data || {}, rec = reg.actores[a];
    if (!rec.hijo && d.clave && d.clave !== (rec.n || rec.key)) datos.nf = d.clave;
    // Life left at that moment (0-100), for the bar under the picture
    if (actor.maxHp > 0) datos.v = Math.max(0, Math.min(100, Math.round(actor.hp / actor.maxHp * 100)));
    meter(datos);
    return datos;
  }
  // The game takes the HP and the Pokémon faints (alCaer, at once), but the bus hands its events over later in the
  // same frame: the KO would come before the damage that caused it (a hit, poison, burn, lava, or the user's own
  // Explosion). If that Pokémon has a KO line from this same instant, it goes below the damage.
  function koDespues(b) {
    var ahora = reloj();
    for (var i = reg.entradas.length - 1; i >= 0; i--) {
      var x = reg.entradas[i];
      if (ahora - x.s > .1) return;
      if (x.a === b && x.t === "ko") {
        if (i < reg.entradas.length - 1) { reg.entradas.splice(i, 1); meter(x); }
        return;
      }
    }
  }
  // Whether this actor's last line is its KO
  function ultimoFueKo(actor) {
    var a = idActor(actor);
    for (var i = reg.entradas.length - 1; i >= 0; i--) {
      if (reg.entradas[i].a === a) return reg.entradas[i].t === "ko";
    }
    return false;
  }
  // A recent line of the same kind, actor and target to merge into (hits of the same move, heals, zone damage).
  // The line keeps the time of its first hit (s) so the log stays in order; u is the time of its latest one, and
  // what counts to merge. It looks back over the last lines: the other side's lines can be in between.
  function paraJuntar(t, a, extra) {
    if (!reg) return null;
    var ahora = reloj();
    for (var i = reg.entradas.length - 1, vistos = 0; i >= 0 && vistos < 40; i--, vistos++) {
      var u = reg.entradas[i];
      if (ahora - (u.u != null ? u.u : u.s) > JUNTAR_S) continue;
      if (u.t !== t || u.a !== a) continue;
      var igual = true;
      for (var k in extra) if (u[k] !== extra[k]) igual = false;
      if (igual) return u;
    }
    return null;
  }

  function alEvento(e) {
    if (!reg || !e) return;
    try {
      switch (e.tipo) {
        case "lanzo":
          if (e.quien && e.move) anotar(e.quien, { t: "usa", m: e.move.id });
          break;
        case "impacto": {
          if (!e.quien || !e.a || !(e.dano > 0)) break;
          var a = idActor(e.quien), b = idActor(e.a);
          // The critical banner comes in the same frame, just before the damage
          var cr = critico.has(b) && Math.abs(reloj() - critico.get(b)) < .2;
          critico.delete(b);
          var u = paraJuntar("dano", a, { b: b, m: e.movimiento || "" });
          // The attacker's KO too: Explosion / Self-Destruct faint the user right after their hits
          if (u) { u.n += e.dano; u.g = (u.g || 1) + 1; u.u = reloj(); if (cr) u.cr = 1; koDespues(b); koDespues(a); break; }
          var nd = anotar(e.quien, { t: "dano", b: b, m: e.movimiento || "", n: e.dano, ef: e.efectividad });
          if (nd && cr) nd.cr = 1;
          koDespues(b);
          koDespues(a);
          break;
        }
        case "esquiva":
          if (e.quien) anotar(e.quien, { t: "dash" });
          break;
        case "estado":
          if (e.a && e.nuevo !== false) anotar(e.a, { t: "estado", c: e.cual });
          break;
        case "etapa":
          if (e.a && e.cambio) anotar(e.a, { t: "etapa", st: e.stat, c: e.cambio });
          break;
        case "objeto":
          if (e.a && e.objeto) anotar(e.a, { t: "objeto", o: e.objeto });
          break;
        case "cura": {
          if (!e.a || !(e.cuanto > 0)) break;
          var uc = paraJuntar("cura", idActor(e.a), {});
          if (uc) { uc.n += e.cuanto; uc.u = reloj(); break; }
          anotar(e.a, { t: "cura", n: e.cuanto });
          break;
        }
        case "lava": case "cerco": case "golpe": case "dano-de-estado": {
          if (!e.a || !(e.dano > 0)) break;
          var cual = e.tipo === "golpe" ? "" : e.tipo === "dano-de-estado" ? (e.cual === "quemadura" ? "quemadura" : "veneno") : e.tipo;
          var uz = paraJuntar("zona", idActor(e.a), { z: cual });
          if (uz) { uz.n += e.dano; uz.u = reloj(); koDespues(idActor(e.a)); break; }
          anotar(e.a, { t: "zona", z: cual, n: e.dano });
          // Poison, burn, lava…: the KO of that tick goes below its damage
          koDespues(idActor(e.a));
          break;
        }
        case "inmune":
          if (e.defender || e.a) anotar(e.defender || e.a, { t: "inmune", m: e.movimiento || "", b: e.quien ? idActor(e.quien) : -1 });
          break;
        case "resiste":
          if (e.a) anotar(e.a, { t: "resiste" });
          break;
        case "desperto":
          if (e.a) anotar(e.a, { t: "desperto" });
          break;
        case "cartel":
          if (!e.a) break;
          if (e.cual === "critico") { critico.set(idActor(e.a), reloj()); break; }
          anotar(e.a, { t: "menor", c: e.cual });
          break;
        case "mofa-bloquea": case "bloqueado": case "sin-efecto":
          if (e.a) anotar(e.a, { t: e.tipo });
          break;
        case "z-move":
          if (e.a) anotar(e.a, { t: "z", z: e.z || null });
          break;
        case "pasiva":
          if (e.a && e.c) anotar(e.a, { t: "aviso", c: e.c, w: guardarValores(e.v) });
          break;
      }
    } catch (err) {
      window.PR_CONSOLA.warn("registroEvento", null, e && e.tipo, err);
    }
  }

  // A new real battle starts (first Pokémon entering with a sim we did not see)
  function empezar(sim, ctx) {
    terminar();
    indice = new Map();
    critico = new Map();
    var partida = window.__PR_RED_PARTIDA;
    reg = { sim: sim, ctx: ctx, quitar: null, actores: [], entradas: [], fecha: Date.now(), repeticion: !!(partida && partida.repeticion) || !!window.__PR_REPRO_ACTIVA, inicio: inicioDe(sim) };
    vigilarFin(sim);
    enganchar();
  }
  // ---- Weather, terrain and room: a centred line (a: -3) when one starts or ends ----
  // They affect both sides, so they are an event of their own, not of a Pokémon (whoever set it may be out; the move
  // that set it is already in the log). Seen every frame from the passives' tick (weather.js tick calls it).
  var CAMPOS = ["clima", "terreno", "sala"];
  function vigilarCampo(ctx) {
    if (!reg || !ctx || ctx !== reg.ctx || reg.fin) return;
    var prev = reg.campos || (reg.campos = { clima: null, terreno: null, sala: null });
    CAMPOS.forEach(function (cat) {
      var m = ctx[cat], id = m && m.id ? m.id : null;
      if (id === prev[cat]) return;
      if (prev[cat]) anotarCampo(prev[cat], 0, null);
      if (id) anotarCampo(id, 1);
      prev[cat] = id;
    });
  }
  function anotarCampo(id, on) {
    if (despuesDelFin()) return;
    meter({ t: "campo", a: -3, s: reloj(), c: id, on: on });
  }
  // Weather, terrain and room: src/languages, section "fields" (the same banner the battle shows)
  function textoCampo(r, x) {
    var f = window.PR_IDIOMA.seccion("fields")[x.c];
    return f ? (x.on ? f.empieza : f.termina) : x.c;
  }

  // ---- End of the battle: a centred line (a: -1, no Pokémon) ----
  // The fight sets terminada in verFin() when resultado() has a winner or a draw: this fight's own verFin is wrapped
  // to see that moment. It only looks: nothing of the battle changes (the network lockstep is untouched).
  function vigilarFin(sim) {
    var original = sim && sim.verFin;
    if (typeof original !== "function") return;
    sim.verFin = function () {
      var antes = this.terminada;
      var r = original.apply(this, arguments);
      try {
        if (!antes && this.terminada && reg && reg.sim === this) {
          var res = this.resultado ? this.resultado() : null;
          anotarFin({ f: res && res.empate ? "empate" : "gana", g: res && res.ganador != null ? res.ganador : null });
        }
      } catch (e) { window.PR_CONSOLA.warn("registroFin", null, e); }
      return r;
    };
  }
  function anotarFin(datos) {
    if (!reg || reg.fin) return;
    datos.t = "fin";
    datos.a = -1;
    datos.s = reloj();
    reg.entradas.push(datos);
    reg.fin = true;
    reg.finS = datos.s;
    reg.finX = datos;
    guardarLuego();
  }
  // Who fights and where: trainer skins per side (names come from the game's list when shown) and the arena id
  function inicioDe(sim) {
    try {
      var lados = [[], []];
      (sim.jugadores || []).forEach(function (j) {
        var d = j && j.def;
        if (!d || (d.ladoId !== 0 && d.ladoId !== 1)) return;
        lados[d.ladoId].push({ skin: d.skin || "", local: !!d.local });
      });
      return { lados: lados, mapa: (sim.mapa && sim.mapa.id) || "" };
    } catch (e) { return null; }
  }
  // Listens to the bus; it is created lazily by the battle, so it is retried on the next hook
  // ---- Technical lines (hidden): warnings, errors and uncaught exceptions while a battle is logged ----
  // VER REGISTRO skips them; they go in the saved log and in texto(), to look into what went wrong.
  // { t: "tec", a: -2, s, nv: "warn" | "error", x: text, r: repeats of the same line in a row }
  var TEC_MAX = 200, TEC_LARGO = 400;
  var anotandoTec = false;
  function textoTec(v) {
    if (v instanceof Error) {
      var pila = v.stack ? String(v.stack).split("\n").slice(1, 4).map(function (l) { return l.trim(); }) : [];
      return [v.name + ": " + v.message].concat(pila).join(" | ");
    }
    if (v == null || typeof v !== "object") return String(v);
    // Big objects (an actor, the simulation) only by their keys: stringifying them would be slow
    var claves = Object.keys(v);
    if (claves.length > 30) return "{" + claves.slice(0, 12).join(",") + ",…}";
    try { return JSON.stringify(v); } catch (e) { return "{" + claves.slice(0, 12).join(",") + "}"; }
  }
  function anotarTec(nivel, args) {
    if (!reg || anotandoTec) return;
    anotandoTec = true;
    try {
      var x = Array.prototype.map.call(args, textoTec).join(" ");
      if (x.length > TEC_LARGO) x = x.slice(0, TEC_LARGO) + "…";
      var u = reg.ultTec;
      if (u && u.x === x && u.nv === nivel && reg.entradas[reg.entradas.length - 1] === u) { u.r = (u.r || 0) + 1; return; }
      reg.cuantosTec = (reg.cuantosTec || 0) + 1;
      if (reg.cuantosTec > TEC_MAX) return;
      if (reg.cuantosTec === TEC_MAX) x = window.PR_IDIOMA.armar("combatLog.topeTecnicas", [TEC_MAX]) + " " + x;
      reg.ultTec = { t: "tec", a: -2, s: reloj(), nv: nivel, x: x };
      reg.entradas.push(reg.ultTec);
    } catch (e) {
      /* never let the log break the game */
    } finally {
      anotandoTec = false;
    }
  }
  ["warn", "error"].forEach(function (nivel) {
    var original = console[nivel];
    if (typeof original !== "function") return;
    console[nivel] = function () {
      anotarTec(nivel, arguments);
      return original.apply(console, arguments);
    };
  });
  window.addEventListener("error", function (e) { anotarTec("error", [e.error || e.message || "error"]); });
  window.addEventListener("unhandledrejection", function (e) { anotarTec("error", ["(promesa)", e.reason]); });

  function enganchar() {
    if (!reg || reg.quitar) return;
    var bus = reg.ctx && reg.ctx.eventos;
    if (bus && typeof bus.escuchar === "function") reg.quitar = bus.escuchar(alEvento);
  }
  function terminar() {
    if (!reg) return;
    if (reg.quitar) { try { reg.quitar(); } catch (e) { /* already gone */ } }
    // A replay is not a battle of the player: it does not replace the last one
    if (reg.entradas.length && !reg.repeticion) { ultimo = soloDatos(reg); guardar(ultimo); }
    reg = null;
  }

  // ---- Saved: the last battle's log, in the profile's storage (local-server.js prefixes the key per profile) ----
  // Logging during the fight only pushes small objects; drawing happens when the box is opened. Saving (JSON) is
  // never done on every event: after a KO (the last KO ends the battle), when the box opens, when the next battle
  // starts and when the page closes, and always in an idle moment of the browser.
  var CLAVE = "pr.registroCombate";
  var cargado = false;
  function guardar(r) {
    try { if (r && r.entradas.length) localStorage.setItem(CLAVE, JSON.stringify(r)); } catch (e) { window.PR_CONSOLA.warn("registroGuardar", null, e); }
  }
  var programado = false;
  function guardarLuego() {
    if (programado || !reg || reg.repeticion) return;
    programado = true;
    var hacer = function () { programado = false; if (reg && !reg.repeticion) guardar(soloDatos(reg)); };
    if (window.requestIdleCallback) window.requestIdleCallback(hacer, { timeout: 4000 });
    else setTimeout(hacer, 500);
  }
  function cargar() {
    if (cargado) return;
    cargado = true;
    if (ultimo) return;
    try {
      var v = localStorage.getItem(CLAVE);
      var r = v ? JSON.parse(v) : null;
      if (r && Array.isArray(r.entradas) && Array.isArray(r.actores)) ultimo = r;
    } catch (e) { /* nothing saved */ }
  }
  window.addEventListener("pagehide", function () { if (reg && !reg.repeticion) guardar(soloDatos(reg)); });
  // Network battle: the other side left and this one wins (arena.js, redCortada)
  // quienes: player ids of the humans who left; their trainers are noted (in a 2v2 one person leaves, not their
  // CPU ally, and with ALLIES mode the one who leaves is on your side). None: a spectator who only knows it was cut
  function desconexion(ladoGanador, quienes) {
    if (!reg) return;
    var skins = [];
    try {
      (reg.sim.jugadores || []).forEach(function (j) {
        if (j && j.def && (quienes || []).indexOf(j.def.id) !== -1) skins.push(j.def.skin || "");
      });
    } catch (e) { /* only the side then */ }
    anotarFin(quienes && !quienes.length ? { f: "corte" } : { f: "desconecto", g: ladoGanador, q: skins });
  }
  // The fight closes (arena.js avisarFin): if nothing marked the end yet (time ran out), the result does now
  function fin(res) {
    if (!reg || reg.fin || !res) return;
    anotarFin({ f: res.empate ? "empate" : "gana", g: res.ganador != null ? res.ganador : null });
  }
  // LEAVE from the pause (pause.js): the local player leaves
  function abandono() {
    // Leaving a replay is not leaving a battle
    if (!reg || reg.repeticion) return;
    anotarFin({ f: "abandono" });
    if (!reg.repeticion) guardar(soloDatos(reg));
  }
  function soloDatos(r) {
    return { fecha: r.fecha, inicio: r.inicio || null, actores: r.actores.slice(), entradas: r.entradas.map(function (x) { return Object.assign({}, x); }) };
  }
  function esReal(ctx, sim) {
    return !!(ctx && sim && !ctx.ensayo);
  }

  // ---- Hooks: entries, switches and KOs (battle-passives.js) ----
  function envolver() {
    var P = window.__PR_PASIVAS_COMBATE;
    if (!P || P.__registro) return !!P;
    P.__registro = true;
    var entrar = P.alEntrar, cambio = P.alEmpezarCambio, caer = P.alCaer, tick = P.tick;
    P.tick = function (ctx) {
      try { vigilarCampo(ctx); } catch (e) { /* log only */ }
      return tick ? tick.apply(this, arguments) : undefined;
    };
    P.alEntrar = function (actor, ctx, sim) {
      try {
        if (esReal(ctx, sim)) {
          if (!reg || reg.sim !== sim) empezar(sim, ctx);
          enganchar();
          vigilarFormas(actor);
          anotar(actor, { t: "entra" });
          // Mega Evolution happens just before (megas.js): its banner text is still waiting for the next tick
          var av = actor.__megaAviso;
          if (av) anotar(actor, { t: "aviso", c: av.c, w: guardarValores(av.v) });
        }
      } catch (e) { window.PR_CONSOLA.warn("registroEntrada", null, e); }
      return entrar ? entrar.apply(this, arguments) : undefined;
    };
    P.alEmpezarCambio = function (actor) {
      // A fainted one is also taken out: its KO line already says it
      try { if (reg && indice.has(actor) && !ultimoFueKo(actor)) { enganchar(); anotar(actor, { t: "sale" }); } } catch (e) { /* log only */ }
      return cambio ? cambio.apply(this, arguments) : undefined;
    };
    P.alCaer = function (caido) {
      try { if (reg && (indice.has(caido) || indice.has(caido.__madre))) { anotar(caido, { t: "ko" }); guardarLuego(); } } catch (e) { /* log only */ }
      return caer ? caer.apply(this, arguments) : undefined;
    };
    return true;
  }
  if (!envolver()) document.addEventListener("DOMContentLoaded", envolver);

  // Ability banners (battle-passives.js cartel): a key of src/languages "banners" (c) and its values (w; v is the life).
  // Pokémon, items and moves are kept by their number or id, so the text is built in the language of the moment.
  function cartel(ctx, actor, clave, valores) {
    if (!reg || !actor || ctx !== reg.ctx) return;
    anotar(actor, { t: "aviso", c: clave, w: guardarValores(valores) });
  }
  function guardarValores(valores) {
    return (valores || []).map(function (v) {
      if (v === null || typeof v !== "object") return v;
      if ("poke" in v) return { a: idActor(v.poke) };
      if ("objeto" in v) return { o: v.objeto ? v.objeto.id : null };
      if ("mov" in v) return { m: (v.mov && v.mov.id) || "" };
      return v; // passive, types and slot: already ids
    });
  }
  function textoAviso(r, x) {
    var P = window.__PR_PASIVAS_COMBATE;
    var valores = (x.w || []).map(function (v) {
      if (v === null || typeof v !== "object") return v;
      if ("a" in v) return v.a >= 0 ? nombreEntrada(r, v.a) : "";
      if ("o" in v) return v.o === null ? "" : nombreObjeto(v.o);
      if ("m" in v) return nombreMov(v.m);
      return P && P.nombrarValor ? P.nombrarValor(v) : "";
    });
    return window.PR_IDIOMA.armar("banners." + x.c, valores) || "";
  }

  // ---- Names ----
  var nombresObjeto = null;
  function cargarNombres() {
    if (nombresObjeto) return;
    nombresObjeto = {};
    Promise.all([import("/js/game/catalog.js"), import("/js/game/names.js")]).then(function (m) {
      var lista = m[0].t || [], nombre = m[1].r;
      nombresObjeto.lista = lista;
      nombresObjeto.nombre = nombre;
    }).catch(function (e) { window.PR_CONSOLA.warn("registroObjetos", null, e); });
  }
  cargarNombres();
  function nombreObjeto(id) {
    var o = nombresObjeto && nombresObjeto.lista ? nombresObjeto.lista.find(function (x) { return x.id === id; }) : null;
    if (!o) return "#" + id;
    try { return nombresObjeto.nombre ? nombresObjeto.nombre(o) : o.nombre; } catch (e) { return o.nombre; }
  }
  function nombreMov(id) {
    return window.PR_IDIOMA.nombre(id || "");
  }
  function nombreActor(r, i) {
    var a = r.actores[i];
    var nombre = a ? window.PR_IDIOMA.nombre(a.n || a.key) : "?";
    return a && a.hijo ? window.PR_IDIOMA.seccion("combatLog").hijo(nombre) : nombre;
  }
  // Name in one line: the form it had then (Mega…), if it is not the one it was first seen with
  function nombreDe(r, x) {
    return x.nf ? window.PR_IDIOMA.nombre(x.nf) : nombreActor(r, x.a);
  }
  // Name of another Pokémon (a target) by its latest form in the log
  function nombreEntrada(r, i) {
    for (var j = r.entradas.length - 1; j >= 0; j--) {
      var x = r.entradas[j];
      if (x.a === i) return nombreDe(r, x);
    }
    return nombreActor(r, i);
  }

  // Label from a text table; a key the table does not have gets the fallback (an empty text stays empty)
  function de(tabla, k, respaldo) {
    var v = tabla[k];
    return v === undefined ? respaldo : v;
  }
  // Each player by the trainer they use (the player is Red offline; in a network battle, the one they picked):
  // "Red and Misty", "Blue and Brock"
  function nombreEntrenador(k) {
    // Trainer names: section "trainers"
    var E = window.PR_IDIOMA.seccion("trainers") || {};
    k = k || "";
    return de(E, k, k ? k.charAt(0).toUpperCase() + k.slice(1) : "");
  }
  function nombresLado(ini, lado) {
    var t = tx();
    var n = (ini.lados[lado] || []).map(function (j) { return nombreEntrenador(j.skin); }).filter(Boolean);
    return n.length ? window.PR_IDIOMA.unir(n) : t.rival;
  }
  // The local player's trainer name (who leaves from the pause)
  function nombreLocal(ini) {
    for (var l = 0; l < 2; l++) {
      var j = (ini.lados[l] || []).find(function (x) { return x.local; });
      if (j) return nombreEntrenador(j.skin);
    }
    return nombresLado(ini, 0);
  }
  function textoFin(r, x) {
    var t = tx(), ini = r.inicio;
    if (x.f === "empate") return t.empate;
    if (!ini || !ini.lados) return x.f === "empate" ? t.empate : "";
    if (x.f === "abandono") return t.abandono(nombreLocal(ini));
    if (x.f === "corte") return window.PR_IDIOMA.t("onlineScreen.seCorto");
    var gana = x.g === 0 || x.g === 1 ? nombresLado(ini, x.g) : t.rival;
    if (x.f === "desconecto") {
      var quien = (x.q || []).map(nombreEntrenador).filter(Boolean);
      quien = window.PR_IDIOMA.unir(quien);
      return t.desconecto(quien || nombresLado(ini, x.g === 0 ? 1 : 0), gana);
    }
    return t.gana(gana);
  }
  // ", en Géiseres" / ", in Geysers"
  function enArena(ini) {
    var z = nombreArena(ini);
    return z ? tx().en(z) : "";
  }
  function nombreArena(ini) {
    var M = window.PR_IDIOMA.seccion("arenas") || {};
    var z = M[ini.mapa] || "";
    // The game writes them in capitals (HUD): in a sentence, only the first letter
    return z ? z.charAt(0) + z.slice(1).toLowerCase() : "";
  }
  function textoInicio(ini) {
    if (!ini || !ini.lados) return "";
    var M = window.PR_IDIOMA.seccion("arenas") || {};
    var z = M[ini.mapa] || "";
    // The game writes them in capitals (HUD): in a sentence, only the first letter
    if (z) z = z.charAt(0) + z.slice(1).toLowerCase();
    return z ? tx().inicioEnArena(nombresLado(ini, 0), nombresLado(ini, 1), z) : tx().inicio(nombresLado(ini, 0), nombresLado(ini, 1));
  }

  // ---- Text of one line ----
  function linea(r, x) {
    var t = tx();
    switch (x.t) {
      case "usa": return t.usa(nombreMov(x.m));
      case "dano": return t.dano(nombreMov(x.m), x.n, nombreActor(r, x.b));
      case "dash": return t.dash;
      case "entra": return t.entra;
      case "sale": return t.sale;
      case "ko": return t.ko;
      case "inmune": return x.m ? (x.b >= 0 ? t.inmuneADe(nombreMov(x.m), nombreEntrada(r, x.b)) : t.inmuneA(nombreMov(x.m))) : t.inmune;
      case "resiste": return t.resiste;
      case "desperto": return t.desperto;
      case "cura": return t.cura(x.n);
      case "menor": return de(t.menores, x.c, x.c);
      case "mofa-bloquea": return t.mofaBloquea;
      case "bloqueado": return t.bloqueado;
      case "sin-efecto": return t.sinEfecto;
      case "objeto": return t.objeto(nombreObjeto(x.o));
      case "etapa": return (x.c > 0 ? t.etapaSube : t.etapaBaja)(de(t.stats, x.st, x.st), Math.abs(x.c));
      case "zona": return x.z ? t.zonaPor(x.n, de(t.zonas, x.z, x.z)) : t.zona(x.n);
      case "estado": return de(t.estados, x.c, t.estado(x.c));
      case "aviso": return textoAviso(r, x);
      // Z move: its name (zMoves.nombres) in the label; "texto": logs saved before, with the label already written
      case "z": return window.PR_IDIOMA.armar("zMoves.rotulo", [(x.z && window.PR_IDIOMA.t("zMoves.nombres." + x.z)) || window.PR_IDIOMA.t("zMoves.generico") || ""]) || "";
      case "texto": return x.es || x.en || "";
    }
    return x.t;
  }
  // What goes in brackets on a second line (hits, critical, effectiveness)
  function extras(x) {
    var t = tx(), e = [];
    if (x.t !== "dano") return e;
    if (x.g > 1) e.push(t.golpes(x.g));
    if (x.cr) e.push(t.critico);
    if (x.ef > 1) e.push(t.superEficaz);
    else if (x.ef > 0 && x.ef < 1) e.push(t.pocoEficaz);
    return e;
  }
  function lineaEntera(r, x) {
    var e = extras(x);
    return linea(r, x) + (e.length ? " " + tx().extras(e.join(", ")) : "");
  }
  // Which lines are about losing / KO (colour only)
  var CLASE = { ko: "malo", sale: "neutro", entra: "neutro", dano: "dano", usa: "usa", texto: "pasiva", aviso: "pasiva", objeto: "objeto", cura: "cura", estado: "malo", zona: "malo", menor: "malo" };

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }
  function tiempo(s) {
    s = Math.max(0, Math.floor(s || 0));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  var MEDIDA = { w: 48, h: 40, piso: 2, escala: 1 };

  // The chat: a new group (picture + name) every time the one acting changes. Groups go in rows of two columns
  // (left side | right side): a group shares the row with one of the other side that started in the same second.
  function vista(r) {
    var lista = el("div", "registro-lista");
    // The battle input takes the wheel on the whole window (to switch moves) and cancels scrolling: keep it here
    lista.addEventListener("wheel", function (e) { e.stopPropagation(); }, { passive: true });
    if (!r || !r.entradas.length) {
      lista.appendChild(el("p", "registro-vacio", tx().vacio));
      return lista;
    }
    var ui = window.__PR_UI;
    var g = null, actual = -1, claveActual = "";
    // One block per second of battle with two columns (left side | right side): everything that starts in the same
    // second goes side by side, each column stacking its groups in order (in a 2v2 the four entries sit together)
    var bloque = null, bloqueSeg = -1;
    var ini = textoInicio(r.inicio);
    if (ini) lista.appendChild(el("p", "registro-inicio", ini));
    r.entradas.forEach(function (x) {
      if (x.t === "tec") return;
      if (x.t === "campo") {
        // Weather, terrain or room: centred, it cuts the table like the start and the end
        lista.appendChild(el("p", "registro-inicio registro-campo", tiempo(x.s) + " · " + textoCampo(r, x)));
        bloque = null; g = null; actual = -1;
        return;
      }
      if (x.a < 0) {
        // End of the battle: centred, like the start
        lista.appendChild(el("p", "registro-inicio registro-fin", tiempo(x.s) + " · " + textoFin(r, x)));
        bloque = null; g = null; actual = -1;
        return;
      }
      var act = r.actores[x.a] || { lado: 0 };
      if (x.a !== actual || x.k !== claveActual || !g) {
        actual = x.a;
        claveActual = x.k;
        var lado = act.lado === 1 ? "der" : "izq";
        var seg = Math.floor(x.s || 0);
        if (!bloque || seg !== bloqueSeg) {
          bloque = { el: el("div", "registro-fila"), col: {}, ultimo: {} };
          bloque.col.izq = el("div", "registro-col izq");
          bloque.col.der = el("div", "registro-col der");
          bloque.el.append(bloque.col.izq, bloque.col.der);
          lista.appendChild(bloque.el);
          bloqueSeg = seg;
        }
        var previo = bloque.ultimo[lado];
        if (previo && previo.a === x.a && previo.k === x.k) {
          // Same Pokémon again in the same second: it keeps its group
          g = previo;
        } else {
          g = grupoNuevo(r, x, act, lado, ui);
          g.nom.appendChild(el("span", "registro-tiempo", tiempo(x.s)));
          bloque.ultimo[lado] = g;
          bloque.col[lado].appendChild(g.el);
        }
      }
      var li = el("li", "registro-linea " + (CLASE[x.t] || ""), linea(r, x));
      var e = extras(x);
      if (e.length) li.appendChild(el("span", "registro-extra", tx().extras(e.join(", "))));
      g.ul.appendChild(li);
      // The bar shows the life at the group's latest line
      if (x.v != null) vida(g.barra, x.v);
    });
    return lista;
  }
  function grupoNuevo(r, x, act, lado, ui) {
    var grupo = el("div", "registro-grupo " + lado);
    var cab = el("div", "registro-cab");
    var foto = el("span", "registro-foto");
    if (ui && ui.sprite && x.k) {
      try { foto.appendChild(ui.sprite(x.k, act.lado === 1 ? "rival" : "propio", MEDIDA, !!x.sh)); } catch (e) { /* no picture */ }
    }
    var barra = el("span", "registro-vida");
    barra.appendChild(el("span", "lleno"));
    foto.appendChild(barra);
    var nom = el("div", "registro-nombre");
    nom.appendChild(el("b", null, nombreDe(r, x)));
    cab.append(foto, nom);
    var ul = el("ul", "registro-lineas");
    grupo.append(cab, ul);
    return { el: grupo, ul: ul, nom: nom, barra: barra, a: x.a, k: x.k };
  }
  // Same thresholds and colours as the battle's life bar (js/game/life.js)
  function vida(barra, v) {
    barra.className = "registro-vida" + (v > 50 ? "" : v >= 20 ? " media" : " baja");
    barra.firstChild.style.width = v + "%";
  }

  // Box on top of the pause
  function abrir(contenedor) {
    var ui = window.__PR_UI;
    if (!ui) return null;
    cargar();
    guardarLuego();
    var r = reg || ultimo;
    var cuerpo = vista(r);
    var c = ui.modal(contenedor || document.body, { titulo: tx().titulo, clase: "cuadro-registro", cuerpo: [cuerpo], acciones: [] });
    if (ui.formar) ui.formar(c.el);
    // Focusable list: clicking it to scroll keeps the focus inside the box, so ESC (and the pad's B) still close it
    cuerpo.tabIndex = -1;
    // Up / down (keys, or the pad's d-pad, which sends arrow keys to the focused button) scroll the list. If the list
    // itself has the focus the browser already scrolls it.
    c.el.addEventListener("keydown", function (e) {
      if (e.target === cuerpo) return;
      var K = window.__PR_KEYS;
      // Arrows a little, page keys a lot (both are the fixed SCROLL THE LOG keys)
      var pagina = e.key === K.tecla("registroAbajo") || e.key === K.tecla("registroArriba") ? 90 : 300;
      var paso = K.es(e, "registroAbajo") ? pagina : K.es(e, "registroArriba") ? -pagina : 0;
      if (!paso) return;
      cuerpo.scrollTop += paso;
      e.preventDefault();
    });
    // Scroll to the latest
    requestAnimationFrame(function () { cuerpo.scrollTop = cuerpo.scrollHeight; });
    return c;
  }

  // ACCOUNT box (index.js Nw): LAST BATTLE row with who fought and VIEW LOG. contenedor: the box it opens over.
  function filaCuenta(contenedor) {
    var ui = window.__PR_UI;
    if (!ui) return [];
    cargar();
    var t = tx(), r = reg && reg.entradas.length ? soloDatos(reg) : ultimo;
    var fila = el("div", "fila-usuario fila-registro");
    fila.appendChild(el("span", "etiqueta", t.ultimoCombate));
    var ini = r && r.inicio && r.inicio.lados ? r.inicio : null;
    fila.appendChild(el("span", "nota-cuenta", ini ? nombresLado(ini, 0) + t.contra + nombresLado(ini, 1) + enArena(ini) : r ? "" : t.sinCombate));
    var b = ui.boton(t.ver, function () { abrir(contenedor); }, { clase: "chico" });
    if (!r) b.disabled = true;
    fila.appendChild(b);
    // VIEW REPLAY (a file) goes below (replay-files.js)
    var otras = window.__PR_REPETICION && window.__PR_REPETICION.filaCuenta ? window.__PR_REPETICION.filaCuenta(contenedor) : [];
    return [fila].concat(otras);
  }

  window.__PR_REGISTRO = {
    filaCuenta: filaCuenta,
    desconexion: desconexion,
    abandono: abandono,
    fin: fin,
    abrir: abrir,
    textos: tx,
    cartel: cartel,
    actual: function () { return reg ? soloDatos(reg) : null; },
    ultimo: function () { cargar(); return ultimo; },
    texto: function (r) { cargar(); r = r || (reg ? soloDatos(reg) : ultimo); return r ? textoInicio(r.inicio) + "\n" + r.entradas.map(function (x) { if (x.t === "tec") return tiempo(x.s) + " [" + x.nv + "] " + x.x + (x.r ? " (x" + (x.r + 1) + ")" : ""); if (x.t === "campo") return tiempo(x.s) + " " + textoCampo(r, x); if (x.a < 0) return tiempo(x.s) + " " + textoFin(r, x); return tiempo(x.s) + " [" + (r.actores[x.a] || {}).lado + "] " + nombreDe(r, x) + (x.v != null ? " " + x.v + "%" : "") + ": " + lineaEntera(r, x); }).join("\n") : ""; },
  };
})();
