// Passives (the "abilities" of the original games) of the Pokémon in the collection.
// A separate module from the attacks: in the bundle, "habilidades" is the attack catalog.
// Each Pokémon stores in the collection:
//   pasiva     id of the one it has set
//   pasivas    unlocked ids (the set one is always among them)
//   pasivaDex  species they were chosen for (if it changes, it evolved and they are carried over by slot)
// Data comes from datos-pasivas.js (herramientas/generar-pasivas.py). Combat does not use them yet.
(function () {
  var D = window.__PR_PASIVAS_DATOS || { pasivas: {}, especies: {}, megas: {} };
  var MISSINGNO = 1000;
  var PRECIO_PARCHE = 500;
  // Sold from the 5th medal (Soul), in the shop's «Training» tab (user, 13/12)
  var DESDE_PARCHE = 5;
  // MissingNo. only has "Error" (which becomes a random one on entering battle, see battle-passives.js)
  var PASIVA_MISSINGNO = "error";

  function idioma() { return document.documentElement.lang === "en" ? "en" : "es"; }
  function azar(lista) { return lista[(Math.random() * lista.length) | 0]; }

  // Slot -> id (1 common, 2 second common, 3 hidden). MissingNo. only has Error.
  function lugares(dex) {
    if (dex === MISSINGNO) return D.pasivas[PASIVA_MISSINGNO] ? { "1": PASIVA_MISSINGNO } : null;
    return D.especies[String(dex)] || null;
  }
  function idsDe(dex) {
    var l = lugares(dex);
    return l ? Object.keys(l).map(function (k) { return l[k]; }) : [];
  }
  function lugarDe(dex, id) {
    var l = lugares(dex);
    if (!l) return null;
    for (var k in l) if (l[k] === id) return k;
    return null;
  }
  // Showcase order (Pokédex): the hidden one first, then the common ones
  function deEspecie(dex) {
    var l = lugares(dex);
    if (!l) return [];
    return ["3", "1", "2"].filter(function (k) { return l[k]; }).map(function (k) { return l[k]; });
  }

  // Completes or fixes a Pokémon's passives. Returns true if something changed.
  function completar(m) {
    if (!m || typeof m.dex !== "number") return false;
    var todas = idsDe(m.dex);
    if (!todas.length) return false;
    var antes = JSON.stringify([m.pasiva, m.pasivas, m.pasivaDex]);
    var abiertas;
    if (m.dex === MISSINGNO) {
      abiertas = todas.slice();
    } else if (m.pasivaDex === m.dex && Array.isArray(m.pasivas)) {
      abiertas = m.pasivas.filter(function (id, i) { return todas.indexOf(id) !== -1 && m.pasivas.indexOf(id) === i; });
    } else if (typeof m.pasivaDex === "number" && Array.isArray(m.pasivas) && lugares(m.pasivaDex)) {
      // Evolved: each unlocked one becomes the one in the same slot; if the new species does not have that
      // slot, a random one among those it does not have yet is taken
      var vieja = m.pasivaDex, activa = null;
      abiertas = [];
      m.pasivas.forEach(function (id) {
        var lug = lugarDe(vieja, id), nueva = lug && lugares(m.dex)[lug];
        if (!nueva || abiertas.indexOf(nueva) !== -1) {
          var libres = todas.filter(function (x) { return abiertas.indexOf(x) === -1; });
          nueva = libres.length ? azar(libres) : null;
        }
        if (nueva) {
          abiertas.push(nueva);
          if (id === m.pasiva) activa = nueva;
        }
      });
      m.pasiva = activa;
    } else {
      abiertas = [];
    }
    if (!abiertas.length) abiertas = [azar(todas)];
    if (abiertas.indexOf(m.pasiva) === -1) m.pasiva = m.dex === MISSINGNO || abiertas.length > 1 ? azar(abiertas) : abiertas[0];
    m.pasivas = abiertas;
    m.pasivaDex = m.dex;
    return JSON.stringify([m.pasiva, m.pasivas, m.pasivaDex]) !== antes;
  }
  function completarTodos(coleccion) {
    var cambio = false;
    (coleccion || []).forEach(function (m) { if (completar(m)) cambio = true; });
    return cambio;
  }
  // The ones left to unlock
  function bloqueadas(m) {
    if (!m) return [];
    var abiertas = m.pasivas || [];
    return idsDe(m.dex).filter(function (id) { return abiertas.indexOf(id) === -1; });
  }
  // Ability Patch: unlocks another at random (does not set it). Returns the id or null.
  function desbloquear(m) {
    var libres = bloqueadas(m);
    if (!libres.length) return null;
    var id = azar(libres);
    m.pasivas = (m.pasivas || []).concat([id]);
    return id;
  }
  // Training rival: has all of its species' for choosing
  function abrirTodas(m) {
    completar(m);
    var todas = idsDe(m.dex);
    if (todas.length) m.pasivas = todas;
  }
  function equipar(m, id) {
    if (!m || !Array.isArray(m.pasivas) || m.pasivas.indexOf(id) === -1) return false;
    if (m.pasiva === id) return false;
    m.pasiva = id;
    return true;
  }

  function nombre(id) {
    var p = D.pasivas[id];
    return p ? p[idioma()] || p.es : id || "";
  }
  function texto(id) {
    var p = D.pasivas[id], l = idioma();
    if (!p) return { id: id, nombre: id || "", que: "", cuando: "" };
    return { id: id, nombre: p[l] || p.es, que: p.que[l] || p.que.es || "", cuando: p.cuando[l] || p.cuando.es || "" };
  }

  var MEGA_DEX = {
    "venusaur-mega": 7003, "charizard-mega-x": 7006, "charizard-mega-y": 8006,
    "blastoise-mega": 7009, "beedrill-mega": 7015, "pidgeot-mega": 7018,
    "alakazam-mega": 7065, "slowbro-mega": 7080, "gengar-mega": 7094,
    "kangaskhan-mega": 7115, "pinsir-mega": 7127, "gyarados-mega": 7130,
    "aerodactyl-mega": 7142, "mewtwo-mega-x": 7150, "mewtwo-mega-y": 8150,
    "steelix-mega": 7208, "scizor-mega": 7212, "raichu-mega-x": 7026,
    "raichu-mega-y": 8026, "clefable-mega": 7036, "victreebel-mega": 7071,
    "starmie-mega": 7121, "dragonite-mega": 7149
  };
  function habilidadDeMega(clave) {
    var dex = MEGA_DEX[clave];
    var id = dex && D.megas[String(dex)];
    if (!id) return null;
    var t = texto(id);
    return { nombre: t.nombre, que: t.que };
  }

  window.__PR_PASIVAS = {
    PRECIO_PARCHE: PRECIO_PARCHE,
    DESDE_PARCHE: DESDE_PARCHE,
    nombre: nombre,
    texto: texto,
    deEspecie: deEspecie,
    deMega: function (dex) { return D.megas[String(dex)] || null; },
    habilidadDeMega: habilidadDeMega,
    completar: completar,
    completarTodos: completarTodos,
    bloqueadas: bloqueadas,
    desbloquear: desbloquear,
    abrirTodas: abrirTodas,
    equipar: equipar,
  };
})();
