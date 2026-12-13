// Natures and EV (Natures and Effort Training, 13/12/2026). Shared by the server (collection, rivals, network
// validation) and by the fight (tracking.js applies them to each fighter; stats-calc.js reads them).
// In this game 1 EV = 1 stat point at level 100, like the IV: 0–63 per stat and 127 in total (the official 252 / 510).
// The nature is +10% to one stat and −10% to another, as in the originals; «neutral» changes nothing.
(function () {
  "use strict";
  var STATS = ["ps", "ataque", "defensa", "ataqueEspecial", "defensaEspecial", "velocidad"];
  var TOPE_STAT = 63;
  var TOPE_TOTAL = 127;
  // Official names. Ids are the English names in lowercase.
  var DATOS = {
    lonely: { es: "Huraña", en: "Lonely", mas: "ataque", menos: "defensa" },
    adamant: { es: "Firme", en: "Adamant", mas: "ataque", menos: "ataqueEspecial" },
    naughty: { es: "Pícara", en: "Naughty", mas: "ataque", menos: "defensaEspecial" },
    brave: { es: "Audaz", en: "Brave", mas: "ataque", menos: "velocidad" },
    bold: { es: "Osada", en: "Bold", mas: "defensa", menos: "ataque" },
    impish: { es: "Agitada", en: "Impish", mas: "defensa", menos: "ataqueEspecial" },
    lax: { es: "Floja", en: "Lax", mas: "defensa", menos: "defensaEspecial" },
    relaxed: { es: "Plácida", en: "Relaxed", mas: "defensa", menos: "velocidad" },
    modest: { es: "Modesta", en: "Modest", mas: "ataqueEspecial", menos: "ataque" },
    mild: { es: "Afable", en: "Mild", mas: "ataqueEspecial", menos: "defensa" },
    rash: { es: "Alocada", en: "Rash", mas: "ataqueEspecial", menos: "defensaEspecial" },
    quiet: { es: "Mansa", en: "Quiet", mas: "ataqueEspecial", menos: "velocidad" },
    calm: { es: "Serena", en: "Calm", mas: "defensaEspecial", menos: "ataque" },
    gentle: { es: "Amable", en: "Gentle", mas: "defensaEspecial", menos: "defensa" },
    careful: { es: "Cauta", en: "Careful", mas: "defensaEspecial", menos: "ataqueEspecial" },
    sassy: { es: "Grosera", en: "Sassy", mas: "defensaEspecial", menos: "velocidad" },
    timid: { es: "Miedosa", en: "Timid", mas: "velocidad", menos: "ataque" },
    hasty: { es: "Activa", en: "Hasty", mas: "velocidad", menos: "defensa" },
    jolly: { es: "Alegre", en: "Jolly", mas: "velocidad", menos: "ataqueEspecial" },
    naive: { es: "Ingenua", en: "Naive", mas: "velocidad", menos: "defensaEspecial" },
    neutral: { es: "Neutra", en: "Neutral", mas: null, menos: null },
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

  // ---- Earning EV (every finished battle against the CPU; user, 13/12/2026) ----
  // c = what one of your Pokémon did in the fight (arena.js): f / e physical / special damaging moves used, df / de
  // physical / special hits received, vel jumps + dodges, ps HP lost in % of its max HP (summed over the fight), ko.
  // Score: Attack f, Sp. Atk e, Defense df, Sp. Def de, Speed vel, HP one per 10% lost (user, 13/12/2026; it was 20%) + 1 if knocked out.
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
    if (!ok) console.error("[EV] Pokémon sin EV o naturaleza válidos:", m.key, m.ev, m.naturaleza);
    var ev = ok ? copiaEv(m.ev) : vacio();
    var nat = ok ? m.naturaleza : "neutral";
    actor.__ev = ev;
    actor.__naturaleza = multiplicadores(nat);
    actor.__naturalezaId = nat;
    var base = actor.stats && actor.stats.ps > 0 ? actor.stats.ps : 1;
    var n = actor.nivel > 0 ? actor.nivel : 50;
    actor.maxHp = Math.floor((2 * base + 31 + ev.ps) * n / 100) + n + 10;
    actor.hp = actor.maxHp;
  }

  // Real stat of a team member out of battle (team editor): the same formulas as the fight
  // (HP as aplicarACombatiente, the rest as stats-calc.js sinModificar), IV 31
  function statReal(stat, base, nivel, ev, nat) {
    var b = base > 0 ? base : 1, n = nivel > 0 ? nivel : 50, e = ev > 0 ? ev : 0;
    if (stat === "ps") return Math.floor((2 * b + 31 + e) * n / 100) + n + 10;
    var m = multiplicadores(nat)[stat] || 1;
    return Math.floor((Math.floor((2 * b + 31 + e) * n / 100) + 5) * m);
  }

  // ---- Shop, «Training» tab (user, 13/12/2026): bought and used on the spot on a Pokémon of the collection ----
  // 21 mints (change the nature), 6 vitamins (+3 EV to one stat, only what fits under 63 / 127) and the Fresh-Start
  // Mochi (all EV to 0). Medal needed (user, 13/12): vitamins the 1st (Boulder), mints and Mochi the 8th (Earth).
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
  // Mint order on the shelf (user): the neutral one first, then grouped by colour (stat it raises)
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
  // Several vitamins at once (×1 / ×5 / ×10, user 13/12/2026): how many of «cant» still do something (the rest are
  // not bought) and the EV they add in total. Same rule as using them one by one.
  var MAX_VITAMINAS = 10;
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
    if (it.k === "vitamina") { var n = vitaminaEntra(m.ev, it.stat); m.ev[it.stat] += n; return { suma: n }; }
    var tenia = total(m.ev); m.ev = vacio(); return { quito: tenia };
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
    aplicarACombatiente: aplicarACombatiente,
    nombre: function (id, lang) { var d = DATOS[id]; return d ? d[lang === "en" ? "en" : "es"] : ""; },
  };
})();
