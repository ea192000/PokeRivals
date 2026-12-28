// Natures and EV (Natures and Effort Training). Shared by the server (collection, rivals, network
// validation) and by the fight (tracking.js applies them to each fighter; stats-calc.js reads them).
// In this game 1 EV = 1 stat point at level 100, like the IV: 0–63 per stat and 127 in total (the official 252 / 510).
// The nature is +10% to one stat and −10% to another, as in the originals; «neutral» changes nothing.
(function () {
  "use strict";
  var STATS = ["ps", "ataque", "defensa", "ataqueEspecial", "defensaEspecial", "velocidad"];
  var TOPE_STAT = 63;
  var TOPE_TOTAL = 127;
  // Ids are the official English names in lowercase. Names: src/languages, section "natures".
  var DATOS = {
    lonely: { mas: "ataque", menos: "defensa" },
    adamant: { mas: "ataque", menos: "ataqueEspecial" },
    naughty: { mas: "ataque", menos: "defensaEspecial" },
    brave: { mas: "ataque", menos: "velocidad" },
    bold: { mas: "defensa", menos: "ataque" },
    impish: { mas: "defensa", menos: "ataqueEspecial" },
    lax: { mas: "defensa", menos: "defensaEspecial" },
    relaxed: { mas: "defensa", menos: "velocidad" },
    modest: { mas: "ataqueEspecial", menos: "ataque" },
    mild: { mas: "ataqueEspecial", menos: "defensa" },
    rash: { mas: "ataqueEspecial", menos: "defensaEspecial" },
    quiet: { mas: "ataqueEspecial", menos: "velocidad" },
    calm: { mas: "defensaEspecial", menos: "ataque" },
    gentle: { mas: "defensaEspecial", menos: "defensa" },
    careful: { mas: "defensaEspecial", menos: "ataqueEspecial" },
    sassy: { mas: "defensaEspecial", menos: "velocidad" },
    timid: { mas: "velocidad", menos: "ataque" },
    hasty: { mas: "velocidad", menos: "defensa" },
    jolly: { mas: "velocidad", menos: "ataqueEspecial" },
    naive: { mas: "velocidad", menos: "defensaEspecial" },
    neutral: { mas: null, menos: null },
  };
  var IDS = Object.keys(DATOS);

  function valida(id) { return typeof id === "string" && Object.prototype.hasOwnProperty.call(DATOS, id); }
  function vacio() { var o = {}; STATS.forEach(function (k) { o[k] = 0; }); return o; }
  function total(ev) { return STATS.reduce(function (s, k) { return s + ((ev && ev[k]) | 0); }, 0); }
  // Valid EV: an object with the six stats, whole numbers 0–63, 127 at most in total
  function evValido(ev) {
    if (!ev || typeof ev !== "object") return false;
    for (var i = 0; i < STATS.length; i++) {
      var v = ev[STATS[i]];
      if (!Number.isInteger(v) || v < 0 || v > TOPE_STAT) return false;
    }
    return total(ev) <= TOPE_TOTAL;
  }
  function copiaEv(ev) { var o = {}; STATS.forEach(function (k) { o[k] = ev[k] | 0; }); return o; }
  function azar(rng) { rng = rng || Math.random; return IDS[Math.floor(rng() * IDS.length) % IDS.length]; }

  // Route rivals: a random amount from 0 to 127, spread at random point by point (never past 63 in a stat)
  function evAzar(rng) {
    rng = rng || Math.random;
    var ev = vacio(), n = Math.floor(rng() * (TOPE_TOTAL + 1));
    for (var i = 0; i < n; i++) {
      var libres = STATS.filter(function (k) { return ev[k] < TOPE_STAT; });
      if (!libres.length) break;
      ev[libres[Math.floor(rng() * libres.length) % libres.length]]++;
    }
    return ev;
  }
  // Title defense and tournaments: always 127. Of its 3 highest base stats one (at random) gets 63 and the other
  // 64 are split at random between the other two (1–63 each).
  function evMaximo(base, rng) {
    rng = rng || Math.random;
    var orden = STATS.slice().sort(function (a, b) { return ((base && base[b]) | 0) - ((base && base[a]) | 0) || (rng() < 0.5 ? -1 : 1); });
    var top = orden.slice(0, 3);
    var i = Math.floor(rng() * 3) % 3;
    var lleno = top[i], otros = top.filter(function (_, j) { return j !== i; });
    var a = 1 + Math.floor(rng() * TOPE_STAT) % TOPE_STAT;
    var ev = vacio();
    ev[lleno] = TOPE_STAT; ev[otros[0]] = a; ev[otros[1]] = TOPE_TOTAL - TOPE_STAT - a;
    return ev;
  }

  // Fixed rivals: fixed-ev-data.js (the source, edited by hand).
  // clave = "entrenador:brock", "evento:ladrones-jessie", "evento:<mission>:extra0", "ultima:<n>:<side>",
  // "legendario:mewtwo"; i = position in that team. Returns null if missing or the species does not match.
  function fijo(clave, i, especie) {
    var t = window.__PR_EV_FIJOS && window.__PR_EV_FIJOS[clave];
    var f = t && t[i];
    if (!f || f[0] !== especie || !valida(f[1])) return null;
    var ev = {};
    STATS.forEach(function (k, j) { ev[k] = f[2][j] | 0; });
    return evValido(ev) ? { naturaleza: f[1], ev: ev } : null;
  }

  // ---- Earning EV (every finished battle against the CPU) ----
  // c = what one of your Pokémon did in the fight (arena.js): f / e physical / special damaging moves used, df / de
  // physical / special hits received, vel jumps + dodges + status moves used, ps HP lost in % of its max HP (summed over the fight), ko.
  // Score: Attack f, Sp. Atk e, Defense df, Sp. Def de, Speed vel, HP one per 10% lost (it was 20%) + 1 if knocked out.
  function puntaje(c) {
    var n = function (v) { return Number.isFinite(v) && v > 0 ? Math.min(Math.floor(v), 100000) : 0; };
    return {
      ps: Math.floor(n(c.ps) / 10) + (c.ko ? 1 : 0), ataque: n(c.f), defensa: n(c.df),
      ataqueEspecial: n(c.e), defensaEspecial: n(c.de), velocidad: n(c.vel),
    };
  }
  // It fought if it did anything (receiving one hit is enough)
  function participo(c) {
    return !!c && (c.ko === true || ["f", "e", "df", "de", "vel", "ps"].some(function (k) { return c[k] > 0; }));
  }
  // The stat that gets the point: the highest score among the stats with room (below 63); a tie (also all at 0)
  // is broken at random. null when the 127 are full.
  function statGanada(ev, p, rng) {
    rng = rng || Math.random;
    if (total(ev) >= TOPE_TOTAL) return null;
    var libres = STATS.filter(function (k) { return (ev[k] | 0) < TOPE_STAT; });
    if (!libres.length) return null;
    var mejor = Math.max.apply(null, libres.map(function (k) { return p[k] | 0; }));
    var empate = libres.filter(function (k) { return (p[k] | 0) === mejor; });
    return empate[Math.floor(rng() * empate.length) % empate.length];
  }

  // ---- Friendship ----
  // Hidden value of each Pokémon of a collection: it starts at 1 and goes up to 100. Every finished battle against the CPU
  // gives 1 to those that fought, takes 1 from those of the team that did nothing (the same as for the EV: participo) and
  // takes 2 from those that fainted. Each vitamin and each Rare Candy gives 1. The Fresh-Start Mochi takes it back to 1.
  // Return, Frustration, Pika Papow and Veevee Volley take their power from it (js/effects/move-types.js). The CPU's
  // Pokémon have none: with them those attacks always hit the hardest
  var FRIENDSHIP_MIN = 1, FRIENDSHIP_MAX = 100;
  function validFriendship(v) { return Number.isInteger(v) && v >= FRIENDSHIP_MIN && v <= FRIENDSHIP_MAX; }
  function changeFriendship(v, delta) {
    v = validFriendship(v) ? v : FRIENDSHIP_MIN;
    return Math.max(FRIENDSHIP_MIN, Math.min(FRIENDSHIP_MAX, v + delta));
  }
  // After a battle. c: what it did there, one entry of esfuerzo (battle-loop.js)
  function nextFriendship(v, c) {
    return changeFriendship(v, (participo(c) ? 1 : -1) - (c.ko === true ? 2 : 0));
  }

  // Multipliers of a nature by stat (only the two it changes), as stats-calc.js reads them
  function multiplicadores(id) {
    var d = DATOS[id], o = {};
    if (d && d.mas) { o[d.mas] = 1.1; o[d.menos] = 0.9; }
    return o;
  }

  // Fight: puts the EV and the nature of the team member on the fighter and redoes its max HP with the HP EV
  // (official formula: floor((2·base + 31 + EV) · level / 100) + level + 10). Called by tracking.js before the
  // reinforcement and the starting HP. A member without them is a bug of whoever built the fight: it is logged
  // and fights with 0 EV and a neutral nature (the same on both PCs of a network battle).
  function aplicarACombatiente(actor, m) {
    if (!actor || !m || typeof m !== "object") return;
    var ok = evValido(m.ev) && valida(m.naturaleza);
    if (!ok) window.PR_CONSOLA.error("sinEsfuerzoNaturaleza", null, m.key, m.ev, m.naturaleza);
    var ev = ok ? copiaEv(m.ev) : vacio();
    var nat = ok ? m.naturaleza : "neutral";
    actor.__ev = ev;
    actor.__naturaleza = multiplicadores(nat);
    actor.__naturalezaId = nat;
    if (validFriendship(m.friendship)) actor.__friendship = m.friendship;
    var base = actor.stats && actor.stats.ps > 0 ? actor.stats.ps : 1;
    var n = actor.nivel > 0 ? actor.nivel : 50;
    actor.maxHp = Math.floor((2 * base + 31 + ev.ps) * n / 100) + n + 10;
    actor.hp = actor.maxHp;
    // Before any boss reinforcement: only the species, the level and the HP EV count (Transform and Mega keep the HP)
    actor.__costoSalto = costoSalto(actor.maxHp, n);
    // With the form it enters the fight with: Mega Evolution or Transform do not change it afterwards
    var vel = actor.stats && actor.stats.velocidad > 0 ? actor.stats.velocidad : 1;
    actor.__esquivaTotal = esquivaSegundos(statReal("velocidad", vel, n, ev.velocidad, nat), n);
  }

  // ---- Jump cost: the more max HP, the more of the energy bar a jump takes ----
  // Rule of three between the extremes of the game at the fighter's level: the species with the least base HP and no
  // EV spends SALTO.piso, the one with the most base HP and every HP EV (TOPE_STAT) spends the whole bar. The extremes
  // come from the species data (crearActor in index.js passes it), so a new species moves them by itself.
  // Gigantamax forms do not count (Dynamax cannot jump), nor MissingNo. The bar does not refill in the air (curves.js).
  var SALTO = { piso: 0.05 };
  var psExtremos = null, velExtremos = null, especiesVistas = null;
  function conocerEspecies(pokemon) {
    if (!pokemon || pokemon === especiesVistas) return;
    var ps = { min: Infinity, max: 0 }, vel = { min: Infinity, max: 0 };
    function medir(r, v) { if (v > 0) { r.min = Math.min(r.min, v); r.max = Math.max(r.max, v); } }
    Object.keys(pokemon).forEach(function (k) {
      var st = pokemon[k] && pokemon[k].stats;
      if (!st || k === "missingno" || /-gmax$/.test(k)) return;
      medir(ps, st.ps);
      medir(vel, st.velocidad);
    });
    if (ps.max > 0 && vel.max > 0) { psExtremos = ps; velExtremos = vel; especiesVistas = pokemon; }
  }
  // Share of the bar a jump takes with that max HP at that level (null until the species data is known)
  function costoSalto(maxHp, nivel) {
    if (!psExtremos) return null;
    var bajo = statReal("ps", psExtremos.min, nivel, 0), alto = statReal("ps", psExtremos.max, nivel, TOPE_STAT);
    var t = alto > bajo ? (maxHp - bajo) / (alto - bajo) : 1;
    return Math.max(SALTO.piso, Math.min(1, t));
  }

  // Pokédex (DETALLES ADICIONALES): how tiring a jump is for the species, by its base HP. Fixed cuts and not a share
  // of the range: Chansey and Blissey (250, 255) stretch it so far that only they would be at the top
  var CANSA_PS = { mucho: 110, nada: 30 };
  function cansancioSalto(baseHp) {
    return baseHp >= CANSA_PS.mucho ? "mucho" : baseHp <= CANSA_PS.nada ? "nada" : null;
  }

  // ---- Dodge recharge: the faster the Pokémon, the sooner its dodge comes back ----
  // One straight line between the extremes of the game at the fighter's level, without nature: the species with the
  // least base Speed and no EV waits ESQUIVA.lento seconds, the one with the most base Speed and every Speed EV
  // (TOPE_STAT) waits ESQUIVA.rapido. The fighter's own Speed does count its nature, so it can land a bit outside.
  // Speed changes in battle (stages, abilities, items, paralysis) do not count; what recharges the dodge itself
  // (Sand Veil, Snow Cloak, Tangled Feet, Double Team, Z effect, Choice Scarf's extra dodge) works on top of it.
  var ESQUIVA = { lento: 12, rapido: 4 };
  // Seconds of recharge with that Speed at that level (null until the species data is known)
  function esquivaSegundos(velocidad, nivel) {
    if (!velExtremos) return null;
    var bajo = statReal("velocidad", velExtremos.min, nivel, 0), alto = statReal("velocidad", velExtremos.max, nivel, TOPE_STAT);
    var t = alto > bajo ? (velocidad - bajo) / (alto - bajo) : 0;
    return ESQUIVA.lento - (ESQUIVA.lento - ESQUIVA.rapido) * t;
  }
  // Pokédex (DETALLES ADICIONALES): by base Speed, the species that recover the dodge the fastest ("rapida", from
  // ESQUIVA_DEX.rapida up) or the slowest ("lenta", up to ESQUIVA_DEX.lenta)
  var ESQUIVA_DEX = { rapida: 110, lenta: 30 };
  function esquivaDex(baseSpeed) {
    return baseSpeed >= ESQUIVA_DEX.rapida ? "rapida" : baseSpeed <= ESQUIVA_DEX.lenta ? "lenta" : null;
  }
  // Trick Room turns the line around while it lasts: each fighter recharges as if it were at the mirrored point
  // (the slowest as the fastest and back). The recharge just runs at another pace, so the bar keeps its total.
  function ritmoEsquiva(actor) {
    var C = window.__PR_CLIMA, total = actor && actor.__esquivaTotal;
    if (!(total > 0) || !(C && C.hay && C.hay("raro"))) return 1;
    return total / Math.max(0.5, ESQUIVA.lento + ESQUIVA.rapido - total);
  }

  // Real stat of a team member out of battle (team editor): the same formulas as the fight
  // (HP as aplicarACombatiente, the rest as stats-calc.js sinModificar), IV 31
  function statReal(stat, base, nivel, ev, nat) {
    var b = base > 0 ? base : 1, n = nivel > 0 ? nivel : 50, e = ev > 0 ? ev : 0;
    if (stat === "ps") return Math.floor((2 * b + 31 + e) * n / 100) + n + 10;
    var m = multiplicadores(nat)[stat] || 1;
    return Math.floor((Math.floor((2 * b + 31 + e) * n / 100) + 5) * m);
  }

  // ---- Shop, «Training» tab: bought and used on the spot on a Pokémon of the collection ----
  // 21 mints (change the nature), 6 vitamins (+3 EV to one stat, only what fits under 63 / 127) and the Fresh-Start
  // Mochi (all EV to 0). Medal needed: vitamins the 1st (Boulder), mints and Mochi the 8th (Earth).
  // Negative ids so they never
  // clash with the catalog. Mint icon/colour by the stat it raises, as in the originals (6 mints for 21 natures).
  var TIENDA = { desde: { vitamina: 1, menta: 8, mochi: 8 }, menta: 350, vitamina: 50, mochi: 250, puntos: 3 };
  var ID_MENTA = -100, ID_VITAMINA = -200, ID_MOCHI = -300;
  var COLOR_MENTA = {
    neutral: "#f7eba5", ataque: "#f74942", defensa: "#5e73fb", ataqueEspecial: "#29b6de",
    defensaEspecial: "#f779bd", velocidad: "#65c65d",
  };
  var ICONO_STAT = {
    ps: "ps", ataque: "ataque", defensa: "defensa", ataqueEspecial: "ataque-especial",
    defensaEspecial: "defensa-especial", velocidad: "velocidad",
  };
  // Mint order on the shelf: the neutral one first, then grouped by colour (stat it raises)
  var ORDEN_MENTAS = ["neutral"].concat(STATS.slice(1).reduce(function (a, s) {
    return a.concat(IDS.filter(function (id) { return DATOS[id].mas === s; }));
  }, []));
  function itemTienda(id) {
    if (typeof id !== "number") return null;
    if (id <= ID_MENTA && id > ID_MENTA - IDS.length) {
      var nat = ORDEN_MENTAS[ID_MENTA - id], mas = DATOS[nat].mas;
      return { id: id, k: "menta", naturaleza: nat, precio: TIENDA.menta, desde: TIENDA.desde.menta, color: COLOR_MENTA[mas || "neutral"],
        icono: "menta-" + (mas ? ICONO_STAT[mas] : "neutra") };
    }
    if (id <= ID_VITAMINA && id > ID_VITAMINA - STATS.length) {
      var st = STATS[ID_VITAMINA - id];
      return { id: id, k: "vitamina", stat: st, precio: TIENDA.vitamina, desde: TIENDA.desde.vitamina, icono: "vitamina-" + ICONO_STAT[st] };
    }
    if (id === ID_MOCHI) return { id: id, k: "mochi", precio: TIENDA.mochi, desde: TIENDA.desde.mochi, icono: "mochi-reinicio" };
    return null;
  }
  // Shelf: vitamins and Mochi as big cards, the 21 mints as small ones
  function idsGrandes() { return STATS.map(function (s, i) { return ID_VITAMINA - i; }).concat([ID_MOCHI]); }
  function idsMentas() { return ORDEN_MENTAS.map(function (n, i) { return ID_MENTA - i; }); }
  // EV a vitamin adds to that stat: 3, or less if the stat (63) or the total (127) is near its cap
  function vitaminaEntra(ev, stat) {
    var e = ev && ev[stat] > 0 ? ev[stat] : 0;
    return Math.max(0, Math.min(TIENDA.puntos, TOPE_STAT - e, TOPE_TOTAL - total(ev)));
  }
  // Several vitamins at once (the shop's amount): how many of «cant» still do something (the rest are
  // not bought) and the EV they add in total. Same rule as using them one by one. Above what any stat can take.
  var MAX_VITAMINAS = 99;
  function vitaminasUtiles(ev, stat, cant) {
    var c = Math.max(1, Math.min(MAX_VITAMINAS, cant | 0));
    var copia = copiaEv(ev || vacio()), usadas = 0, suma = 0;
    for (var i = 0; i < c; i++) {
      var n = vitaminaEntra(copia, stat);
      if (n <= 0) break;
      copia[stat] = (copia[stat] | 0) + n;
      usadas++;
      suma += n;
    }
    return { usadas: usadas, suma: suma };
  }
  // Whether the item does something on that member (otherwise it is not sold to it)
  function sirveEn(it, m) {
    if (!it || !m) return false;
    if (it.k === "menta") return m.naturaleza !== it.naturaleza;
    if (it.k === "vitamina") return vitaminaEntra(m.ev, it.stat) > 0;
    return total(m.ev) > 0;
  }
  // Uses it on the member (the server, after checking it serves); returns what changed
  function aplicarTienda(it, m) {
    if (it.k === "menta") { var antes = m.naturaleza; m.naturaleza = it.naturaleza; return { antes: antes }; }
    if (it.k === "vitamina") { var n = vitaminaEntra(m.ev, it.stat); m.ev[it.stat] += n; m.friendship = changeFriendship(m.friendship, 1); return { suma: n }; }
    var tenia = total(m.ev); m.ev = vacio(); m.friendship = FRIENDSHIP_MIN; return { quito: tenia };
  }

  window.__PR_NATURALEZAS = {
    statReal: statReal,
    TIENDA: TIENDA, itemTienda: itemTienda, idsGrandes: idsGrandes, idsMentas: idsMentas,
    vitaminaEntra: vitaminaEntra, vitaminasUtiles: vitaminasUtiles, MAX_VITAMINAS: MAX_VITAMINAS,
    sirveEn: sirveEn, aplicarTienda: aplicarTienda,
    STATS: STATS, TOPE_STAT: TOPE_STAT, TOPE_TOTAL: TOPE_TOTAL, IDS: IDS, datos: DATOS,
    valida: valida, vacio: vacio, total: total, evValido: evValido, copiaEv: copiaEv, azar: azar,
    evAzar: evAzar, evMaximo: evMaximo, fijo: fijo, multiplicadores: multiplicadores,
    puntaje: puntaje, participo: participo, statGanada: statGanada,
    FRIENDSHIP_MAX: FRIENDSHIP_MAX, validFriendship: validFriendship, changeFriendship: changeFriendship, nextFriendship: nextFriendship,
    aplicarACombatiente: aplicarACombatiente, conocerEspecies: conocerEspecies, costoSalto: costoSalto, cansancioSalto: cansancioSalto, esquivaDex: esquivaDex, ritmoEsquiva: ritmoEsquiva,
    nombre: function (id) { return valida(id) ? (window.PR_IDIOMA.seccion("natures") || {})[id] || "" : ""; },
  };
})();
