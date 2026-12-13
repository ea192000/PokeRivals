// Stats of a Pokémon in battle, computed as in the main games (rework of 12/12/2026, see
// private/analisis-velocidad.xlsx):
//   1. Unmodified stat: floor((floor((2·base + IV + EV) · level / 100) + 5) · nature). IV is 31 for everyone;
//      EV and nature are read from actor.__ev / actor.__naturaleza when they exist (0 and 1 until then).
//      In this game 1 EV is 1 point, like the IV (0–63 per stat, 127 in total; user, 12/12/2026): no division by 4.
//      A transformed Pokémon (Transform / Imposter) uses the rival's level for these stats (actor.__nivelStats), so it
//      gets the rival's stats as they are, as in the originals.
//   2. Current stat: official stage table (+1 ×1.5 … +6 ×4; −1 ×2/3 … −6 ×1/4), then the modifiers that change the
//      stat in the originals (abilities, held items, weather, paralysis), with floor in a fixed order (lockstep).
// Movement speed is converted from the current Speed stat, normalized by level (the same Pokémon moves the same at
// any level), then Trick Room inverts it, and the game's own movement mechanics (terrain, water, momentum, Dynamax,
// slow-downs of moves) multiply it after that (getter speed in curves.js).
(function () {
  "use strict";
  var IV = 31;
  var STATS = ["ataque", "defensa", "ataqueEspecial", "defensaEspecial", "velocidad"];
  var MAX_ETAPA = 6;

  // Share of each stage's EXTRA that is removed for Attack, Defense, Sp. Atk and Sp. Def (user, 12/12/2026):
  // +n → ×(1 + n/2 · (1 − 0.65)), so +1 = ×1.175 and +6 = ×2.05; −n is the mirror (÷ the same), so +n and −n
  // still cancel as in the official table. Speed keeps the official table (its movement conversion already softens
  // it). Texts keep describing the official values, like move power. EVs are NOT reduced (user, 12/12/2026).
  var REDUCCION_ETAPA = 0.65;
  var STATS_REDUCIDAS = { ataque: 1, defensa: 1, ataqueEspecial: 1, defensaEspecial: 1 };

  // Stage multiplier: official for Speed (and when no stat is given), reduced for the four combat stats
  function factorEtapa(e, nombre) {
    e = Math.max(-MAX_ETAPA, Math.min(MAX_ETAPA, Math.trunc(e) || 0));
    if (nombre && STATS_REDUCIDAS[nombre]) {
      var k = 1 + Math.abs(e) / 2 * (1 - REDUCCION_ETAPA);
      return e >= 0 ? k : 1 / k;
    }
    return e >= 0 ? (2 + e) / 2 : 2 / (2 - e);
  }

  function baseDe(actor, stat) {
    var s = actor && actor.stats;
    return s && s[stat] > 0 ? s[stat] : 1;
  }
  function nivelDe(actor) { return actor && actor.nivel > 0 ? actor.nivel : 50; }
  // Level used for the stats: the copied rival's while transformed (official Transform), otherwise its own
  function nivelStatsDe(actor) { return actor && actor.__nivelStats > 0 ? actor.__nivelStats : nivelDe(actor); }
  // Future (Natures / Effort Training): per-stat EV points (0–63, 1 EV = 1 point) and nature multiplier (0.9 / 1 / 1.1)
  function evDe(actor, stat) { var e = actor && actor.__ev; return e && e[stat] > 0 ? e[stat] : 0; }
  function natDe(actor, stat) { var n = actor && actor.__naturaleza; return n && n[stat] > 0 ? n[stat] : 1; }

  // Step 1: the stat with level, IV, EV and nature, without anything from the battle
  function sinModificar(actor, stat) {
    var n = nivelStatsDe(actor);
    return Math.floor((Math.floor((2 * baseDe(actor, stat) + IV + evDe(actor, stat)) * n / 100) + 5) * natDe(actor, stat));
  }
  // Reference for the movement normalization: the same Pokémon with IV 31, no EV, neutral nature and no modifiers
  function referencia(actor, stat) {
    return Math.floor((2 * baseDe(actor, stat) + IV) * nivelStatsDe(actor) / 100) + 5;
  }

  // op.sinEtapas (Unaware), op.sinBajadas / op.sinSubidas (critical hit), op.base (Wonder Room: base of another stat)
  function etapaDe(actor, stat, op) {
    var e = actor && actor.stageOf ? actor.stageOf(stat) || 0 : 0;
    if (op.sinEtapas || (op.sinBajadas && e < 0) || (op.sinSubidas && e > 0)) return 0;
    return e;
  }

  function PC() { return window.__PR_PASIVAS_COMBATE; }

  // Step 2: current stat. op.sinModificadores: stages only (Download, Protosynthesis / Quark Drive choice).
  function stat(actor, nombre, op) {
    op = op || {};
    if (!actor) return 1;
    var s = sinModificar(actor, op.base || nombre);
    s = Math.floor(s * factorEtapa(etapaDe(actor, nombre, op), nombre));
    if (op.sinModificadores) return Math.max(1, s);
    var m = 1;
    var pc = PC();
    m *= (pc && pc.multStat ? pc.multStat(actor, nombre) : 1);
    m *= (window.__PR_STAT_OBJETO ? window.__PR_STAT_OBJETO(actor, nombre) : 1);
    m *= climaStat(actor, nombre);
    s = Math.floor(s * m);
    // Paralysis: Speed ×0.5 after every other modifier. Quick Feet cancels it.
    if (nombre === "velocidad" && actor.isParalyzed && !(pc && pc.anulaParalisis && pc.anulaParalisis(actor)))
      s = Math.floor(s * 0.5);
    return Math.max(1, s);
  }

  // Sandstorm: Sp. Def ×1.5 for Rock types. Snow: Defense ×1.5 for Ice types. On the stat, as in the originals.
  function climaStat(actor, nombre) {
    var C = window.__PR_CLIMA;
    if (!C || !C.hay) return 1;
    var tipos = actor.tipos || [];
    if (nombre === "defensaEspecial" && tipos.indexOf("rock") >= 0 && C.hay("arena")) return 1.5;
    if (nombre === "defensa" && tipos.indexOf("ice") >= 0 && C.hay("nieve")) return 1.5;
    return 1;
  }

  function todas(actor, op) {
    var r = {};
    STATS.forEach(function (k) { r[k] = stat(actor, k, op); });
    return r;
  }

  // Wonder Room: Defense and Sp. Def swap their values, but each stage stays with its own name
  function defensas(actor, op, zonaExtrana) {
    op = op || {};
    if (!zonaExtrana) return { defensa: stat(actor, "defensa", op), defensaEspecial: stat(actor, "defensaEspecial", op) };
    return {
      defensa: stat(actor, "defensa", Object.assign({}, op, { base: "defensaEspecial" })),
      defensaEspecial: stat(actor, "defensaEspecial", Object.assign({}, op, { base: "defensa" }))
    };
  }

  // ---- Movement speed
  // Conversion of the game (hr in regions.js): 150 · (0.7 + 0.6 · base / 130). It does not change.
  function movDeBase(b) { return 150 * (0.7 + 0.6 * b / 130); }
  // Speed stat → movement, normalized by level: R = S / S_ref, equivalent base = (R · (2·base + 36) − 36) / 2.
  // Without modifiers (and without EV or nature) R = 1 and the movement is the same as before the rework.
  function movimientoDeStat(actor, s) {
    var b = baseDe(actor, "velocidad");
    var r = s / referencia(actor, "velocidad");
    return movDeBase((r * (2 * b + 36) - 36) / 2);
  }
  // Trick Room range: the fastest and slowest movement possible without battle modifiers (base 150 with 63 EV
  // points and a + nature; base 5 without EV and a − nature). Thanks to the normalization it does not depend on level.
  function movExtremo(base, ev, nat) {
    var s = Math.floor((Math.floor((2 * base + IV + ev) * 100 / 100) + 5) * nat);
    return movDeBase((s - 36) / 2);
  }
  var MOV_MAX = movExtremo(150, 63, 1.1);
  var MOV_MIN = movExtremo(5, 0, 0.9);

  function salaRara() {
    var C = window.__PR_CLIMA;
    return !!(C && C.hay && C.hay("raro"));
  }
  // Movement from the current Speed stat, with Trick Room. The game's own movement mechanics go after this.
  function movimiento(actor) {
    var v = movimientoDeStat(actor, stat(actor, "velocidad"));
    if (salaRara() && v > 0) v = MOV_MAX * MOV_MIN / v;
    return v;
  }

  // ---- Slow-downs of moves that are the game's own (Slack Off, Spikes, traps, Roar of Time…): they slow the
  // movement, never the stat. If several are on, the strongest counts. They follow the actor's battle clock.
  function frenar(actor, factor, segundos) {
    if (!actor || !(factor > 0) || factor >= 1 || !(segundos > 0)) return false;
    var reloj = actor.clock || 0;
    var l = actor.__frenadas || (actor.__frenadas = []);
    l.push({ f: factor, hasta: reloj + segundos });
    return true;
  }
  function factorFrenada(actor) {
    var l = actor && actor.__frenadas;
    if (!l || !l.length) return 1;
    var reloj = actor.clock || 0, f = 1, vivas = [];
    for (var i = 0; i < l.length; i++) {
      if (l[i].hasta > reloj) { vivas.push(l[i]); if (l[i].f < f) f = l[i].f; }
    }
    actor.__frenadas = vivas;
    return f;
  }

  window.__PR_STATS = {
    factorEtapa: factorEtapa,
    sinModificar: sinModificar,
    stat: stat,
    todas: todas,
    defensas: defensas,
    movimiento: movimiento,
    movimientoDeStat: movimientoDeStat,
    rangoMovimiento: function () { return { max: MOV_MAX, min: MOV_MIN }; },
    frenar: frenar,
    factorFrenada: factorFrenada
  };
})();
