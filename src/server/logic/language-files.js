// The player's language, loaded before anything else from src/languages: languages.json lists the
// languages (name and flag) and <code>.json holds the texts. A key that is missing gives null; a saved
// language that is not in the list falls back to the default one (English). The test language (soloPrueba) only exists
// outside the exe. First start (nothing chosen yet): the system's language (the browser's, or Windows'
// in the exe); if it has no file, the language marked "predeterminado" in languages.json; with none
// marked, the system's language anyway (no texts: what is missing shows up).
(function () {
  "use strict";

  var CLAVE = "poketournament.idioma";
  // Same keys as local-server.js, which later keeps each profile's settings apart
  var CUENTA = "pokerivals.cuentaLocal";
  var PREFIJO = "pr-local:";
  var enExe = !!window.__TAURI_INTERNALS__;
  var leer = Storage.prototype.getItem;

  // Two tries: without its texts the game cannot start, and a busy local server can drop one request
  function leerJson(ruta) {
    for (var intento = 0; intento < 2; intento++) {
      try {
        var x = new XMLHttpRequest();
        x.open("GET", ruta, false);
        x.send(null);
        if ((x.status === 200 || x.status === 0) && x.responseText) return JSON.parse(x.responseText);
        if (x.status === 404) return null;
      } catch (e) { /* dropped request, or a broken file */ }
    }
    return null;
  }

  var lista = leerJson("languages/languages.json") || {};
  var codigos = Object.keys(lista).filter(function (c) { return !(lista[c].soloPrueba && enExe); });

  function guardado() {
    try {
      var cuenta = leer.call(window.localStorage, CUENTA);
      // A profile copied from another device is written later (local-server.js): its language comes from the copy
      var copia = cuenta ? leer.call(window.localStorage, "pr-syncpending:" + cuenta) : null;
      if (copia) {
        try { var idioma = JSON.parse(copia)[CLAVE]; if (idioma) return idioma; } catch (e) { /* broken copy */ }
      }
      return leer.call(window.localStorage, cuenta ? PREFIJO + cuenta + ":" + CLAVE : CLAVE);
    } catch (e) {
      return null;
    }
  }

  function delSistema() {
    var pedidos = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    return String(pedidos[0] || "").toLowerCase().split("-")[0];
  }

  function textosDe(codigo) {
    return codigos.indexOf(codigo) !== -1 ? leerJson("languages/" + codigo + ".json") : null;
  }

  function predeterminado() {
    for (var i = 0; i < codigos.length; i++) if (lista[codigos[i]].predeterminado) return codigos[i];
    return null;
  }

  var sistema = delSistema();
  // A saved language that no longer exists (a removed one, or the test one in the exe) falls back to the
  // default (English); the system's language is only for the first start
  var elegido = guardado();
  var codigo = codigos.indexOf(elegido) !== -1 ? elegido : elegido ? predeterminado() || sistema : codigos.indexOf(sistema) !== -1 ? sistema : predeterminado() || sistema;
  var textos = textosDe(codigo);
  document.documentElement.lang = codigo;

  // Spanish is the reference: it decides the shape of each section (which entries are functions)
  var base = codigo === "es" ? textos : textosDe("es");
  var REFERENCIA = /\{@([A-Za-z_][\w.-]*)((?:\|[a-z]+)*)\}/g;
  var VARIABLE = /\{(\d+|[A-Za-z_]\w*)((?:\|[a-z]+)*)\}/g;
  // A word that agrees with the gender of an argument given as { ref }: {0#ENVOYÉ|f:ENVOYÉE|fp:ENVOYÉES|mp:ENVOYÉS}.
  // The text after # is for the masculine (and for a ref without gender); each |gender:text, for that gender
  var GENERO = /\{(\d+)#([^{}|]*)((?:\|[a-z]+:[^{}|]*)*)\}/g;
  var TIENE_VARIABLE = /\{(\d+|[A-Za-z_]\w*)((?:\|[a-z]+)*)\}/;

  function buscar(fuente, clave) {
    var v = fuente;
    var partes = String(clave).split(".");
    for (var i = 0; i < partes.length && v !== null && v !== undefined; i++) v = v[partes[i]];
    return v;
  }

  // A text that Spanish has and this language does not (missing or empty) shows its key: {{seccion.clave}}.
  // On screen it says what is missing and where to look for it. A key that Spanish does not have either is not
  // a text of the game: it stays null (code that asks for an optional key).
  function falta(clave) {
    return "{{" + clave + "}}";
  }
  function faltaEnEsteIdioma(clave) {
    var b = buscar(base, clave);
    return typeof b === "string" && b !== "";
  }

  // Each {@seccion.clave} becomes that text (and the references inside it), with the same modifiers as a variable
  // ({@seccion.clave|mayus}, |inicial…; see modificar). A word with plural forms ({ "one": …, "other": … }) is its
  // "one" form; |plural takes its "other" form: {@names.movimiento|plural}.
  // A missing text shows its key ({{seccion.clave}}); a cycle or a key Spanish does not have stays written as is.
  function resolver(texto, pila, fuente) {
    fuente = fuente || textos;
    return texto.replace(REFERENCIA, function (todo, clave, mods) {
      if (pila.indexOf(clave) !== -1) {
        window.PR_CONSOLA.error("referenciaCircular", [pila.concat(clave).join(" -> ")]);
        return todo;
      }
      var v = buscar(fuente, clave);
      if (v && typeof v === "object" && typeof v.other === "string") v = /\|plural(?!\w)/.test(mods) ? v.other : v.one !== undefined ? v.one : v.other;
      if (typeof v !== "string" || v === "") return fuente === textos && faltaEnEsteIdioma(clave) ? falta(clave) : todo;
      return modificar(resolver(v, pila.concat(clave), fuente), mods, clave);
    });
  }

  // {0}, {1}… take the arguments in order; {nombre} takes that field of the first argument. A value can be a text,
  // a number or { ref: "seccion.clave" } (that text; its gender, for the article, is in the section "genders").
  // Modifiers, applied in order: |articulo / |definido put the language's indefinite / definite article before
  // the word, |mayus: in capitals, |minus: lowercase, |inicial: the first letter in capitals, |inicialminus: the first
  // letter in lowercase. Example: {0|articulo|mayus}. Words by gender: GENERO.
  function rellenar(plantilla, args) {
    return plantilla.replace(GENERO, function (todo, k, normal, formas) {
      var v = args[+k];
      var genero = v && typeof v === "object" && v.ref ? buscar(textos, "genders." + v.ref) : undefined;
      var elegida = normal;
      formas.split("|").forEach(function (f) {
        var i = f.indexOf(":");
        if (i > 0 && f.slice(0, i) === genero) elegida = f.slice(i + 1);
      });
      return elegida;
    }).replace(VARIABLE, function (todo, k, mods) {
      var v = /^\d+$/.test(k) ? args[+k] : (args[0] !== null && args[0] !== undefined && !args[0].ref ? args[0][k] : undefined);
      var ref = v && typeof v === "object" && v.ref ? String(v.ref) : null;
      return modificar(ref ? (window.PR_IDIOMA.t(ref) || "") : v === undefined || v === null ? "" : String(v), mods, ref);
    });
  }
  // The modifiers of a variable or a reference, in order ("|articulo|mayus"); ref: the key of the word, for its gender
  function modificar(texto, mods, ref) {
    mods.split("|").forEach(function (m) {
      if (m === "articulo" || m === "definido") texto = conArticulo(texto, m === "articulo" ? "indefinido" : "definido", ref);
      else if (m === "mayus") texto = texto.toUpperCase();
      else if (m === "minus") texto = texto.toLowerCase();
      else if (m === "inicial") texto = texto.charAt(0).toUpperCase() + texto.slice(1);
      else if (m === "inicialminus") texto = texto.charAt(0).toLowerCase() + texto.slice(1);
      else if (m === "ordinal") texto = ordinal(texto);
      // Thousands with the language's separator (languages.json "miles": "1.000", "1,000")
      // Decimal point with the language's sign (languages.json "decimal": "0,5", "0.5")
      else if (m === "decimal") texto = texto.replace(".", (lista[codigo] && lista[codigo].decimal) || ".");
      else if (m === "miles") texto = window.PR_IDIOMA.miles(texto);
    });
    return texto;
  }
  // A number as an ordinal: languages.json, "ordinales" of the language, one text per form of Intl.PluralRules
  // with type "ordinal" (one, two, few, other: 1st, 2nd, 3rd, 4th), "other" for the rest. No rule: the number alone.
  var reglasOrdinal = null;
  function ordinal(n) {
    var formas = lista[codigo] && lista[codigo].ordinales;
    if (!formas) return n;
    if (!reglasOrdinal) {
      try { reglasOrdinal = new Intl.PluralRules(codigo, { type: "ordinal" }); } catch (e) { reglasOrdinal = new Intl.PluralRules("en", { type: "ordinal" }); }
    }
    var f = formas[reglasOrdinal.select(Number(n))];
    if (f === undefined) f = formas.other;
    return f === undefined ? n : f.replace("{0}", n);
  }
  // The article each language puts before a word: languages.json, "articulos" of the language, with a list of rules
  // for "indefinido" (a / an, un / una) and one for "definido" (the, el / la). A rule is { "si": expression the word
  // must match, "genero": gender the word must have, "articulo": text }; the first that matches wins (a rule without
  // conditions matches any word). The gender of a word given as { ref } is in the section "genders" under the same
  // key ("genders.items.-201": "f"). An article ending in an apostrophe goes without a space (l'). No rule: the word alone.
  function conArticulo(palabra, tipo, ref) {
    var reglas = (lista[codigo] && lista[codigo].articulos && lista[codigo].articulos[tipo]) || [];
    var genero = ref ? buscar(textos, "genders." + ref) : undefined;
    for (var i = 0; i < reglas.length; i++) {
      var r = reglas[i];
      if (r.si && !new RegExp(r.si, "i").test(palabra)) continue;
      if (r.genero && r.genero !== genero) continue;
      var a = r.articulo || "";
      return a ? a + (/['’]$/.test(a) ? "" : " ") + palabra : palabra;
    }
    return palabra;
  }

  // A counted text: { "zero": …, "one": …, "other": … } with the language's plural forms (Intl.PluralRules:
  // one, two, few, many, other) and "zero" for exactly 0. The count is the first argument, {0}.
  var FORMAS_PLURAL = ["zero", "one", "two", "few", "many", "other"];
  function esPlural(forma) {
    if (!forma || typeof forma !== "object" || Array.isArray(forma) || typeof forma.other !== "string") return false;
    for (var k in forma) if (FORMAS_PLURAL.indexOf(k) === -1 || typeof forma[k] !== "string") return false;
    return true;
  }
  var reglasPlural = null;
  function formaPlural(n) {
    if (!reglasPlural) {
      try { reglasPlural = new Intl.PluralRules(codigo); } catch (e) { reglasPlural = new Intl.PluralRules("en"); }
    }
    return reglasPlural.select(Number(n));
  }

  // The section as the code uses it: texts, and functions where the Spanish text has variables or plural forms.
  // A text missing in this language (no fallback to another language) is its key, {{seccion.clave}}: a language
  // without a file, or with texts still missing, shows what is missing instead of breaking.
  function armar(forma, valor, ruta) {
    if (esPlural(forma)) {
      var formas = {};
      for (var f in valor || {}) if (typeof valor[f] === "string" && valor[f] !== "") formas[f] = resolver(valor[f], [ruta + "." + f]);
      if (!Object.keys(formas).length) return function () { return falta(ruta); };
      return function (n) {
        var texto = Number(n) === 0 && formas.zero !== undefined ? formas.zero : formas[formaPlural(n)];
        if (texto === undefined) texto = formas.other;
        return texto === undefined ? "" : rellenar(texto, arguments);
      };
    }
    if (typeof forma === "string") {
      if (forma !== "" && (typeof valor !== "string" || valor === "")) {
        var clave = ruta;
        return TIENE_VARIABLE.test(resolver(forma, [ruta], base)) ? function () { return falta(clave); } : falta(clave);
      }
      var texto = typeof valor === "string" ? resolver(valor, [ruta]) : "";
      // A reference can bring the variables ("{@common.nivel}" is "NV {0}")
      if (!TIENE_VARIABLE.test(resolver(forma, [ruta], base))) return texto;
      return function () { return rellenar(texto, arguments); };
    }
    if (Array.isArray(forma)) {
      return forma.map(function (f, i) { return armar(f, valor ? valor[i] : undefined, ruta + "." + i); });
    }
    if (forma && typeof forma === "object") {
      var r = {};
      for (var k in forma) r[k] = armar(forma[k], valor ? valor[k] : undefined, ruta + "." + k);
      return r;
    }
    return forma;
  }

  var secciones = {};
  function seccion(nombre) {
    if (!Object.prototype.hasOwnProperty.call(secciones, nombre)) {
      secciones[nombre] = armar(base ? base[nombre] : undefined, textos ? textos[nombre] : undefined, nombre);
    }
    return secciones[nombre];
  }

  window.PR_IDIOMA = {
    codigo: function () { return codigo; },
    // Languages the player can choose, in the order of languages.json
    lista: function () { return codigos.slice(); },
    // Name and flag of a language
    datos: function (c) { return lista[c] || null; },
    // "seccion.clave" → text; {{seccion.clave}} if this language is missing it; null if Spanish does not have it either
    t: function (clave) {
      var v = buscar(textos, clave);
      if (typeof v === "string" && v !== "") return resolver(v, [String(clave)]);
      return faltaEnEsteIdioma(clave) ? falta(clave) : null;
    },
    // "seccion.clave" with its values ({0}, {1}…), for texts kept as key + values (banners, combat log)
    armar: function (clave, valores) {
      var partes = String(clave).split(".");
      var v = seccion(partes[0]);
      for (var i = 1; i < partes.length && v !== null && v !== undefined; i++) v = v[partes[i]];
      if (typeof v === "function") return v.apply(null, valores || []);
      return typeof v === "string" ? v : null;
    },
    // The name of a thing with its article: conArticulo("items.-201", "definido") → "la Proteína"
    conArticulo: function (ref, tipo) {
      return conArticulo(window.PR_IDIOMA.t(ref) || "", tipo === "indefinido" ? "indefinido" : "definido", ref);
    },
    // The name of a Pokémon or an attack by its key (sections "pokemon" and "moves"); a key in neither: the key
    // with capitals ("ice-beam" → "Ice Beam")
    nombre: function (clave) {
      var n = seccion("pokemon")[clave];
      if (n === undefined) n = seccion("moves")[clave];
      if (n !== undefined) return n;
      return String(clave || "").split("-").map(function (p) { return p.charAt(0).toUpperCase() + p.slice(1); }).join(" ");
    },
    // A list of words joined the way the language does it ("A, B y C", "A, B, and C"): Intl.ListFormat
    unir: function (palabras) {
      palabras = (palabras || []).map(String);
      try { return new Intl.ListFormat(codigo, { type: "conjunction" }).format(palabras); } catch (e) { return palabras.join(", "); }
    },
    // A number with the language's decimal sign (languages.json "decimal"), the same as the |decimal modifier
    decimal: function (n) {
      return String(n).replace(".", (lista[codigo] && lista[codigo].decimal) || ".");
    },
    // A whole number with the language's thousands sign (languages.json "miles"), the same as the |miles modifier
    miles: function (n) {
      return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, (lista[codigo] && lista[codigo].miles) || "");
    },
    // The locale dates are written with (languages.json "fechas": "es-AR" → 14/12): the language's code if it has none
    fechas: function () {
      return (lista[codigo] && lista[codigo].fechas) || codigo;
    },
    // Every date the game shows, with the language's own format (fechas), asked with two digits:
    // que "dia" (day/month/year), "diaMes" (day/month), "diaHora" (day/month and the time) or "completa" (all of it)
    fecha: function (ms, que) {
      var f = { day: "2-digit", month: "2-digit" };
      if (que !== "diaMes" && que !== "diaHora") f.year = "numeric";
      if (que === "diaHora" || que === "completa") { f.hour = "2-digit"; f.minute = "2-digit"; }
      return new Date(ms).toLocaleString(this.fechas(), f);
    },
    // A text with its values ({0}, {0#él|f:ella}…), for a text read with t
    rellenar: function (texto, valores) {
      return rellenar(String(texto || ""), valores || []);
    },
    // A section of the language files, built as the code uses it (see armar)
    seccion: seccion,
    // What a script keeps instead of its old es / en pair: a function that gives its section in the current language
    dicc: function (nombre) {
      return function () { return seccion(nombre); };
    },
    cambiar: function (c) {
      if (c === codigo) return;
      codigo = c;
      textos = textosDe(c);
      secciones = {};
      reglasPlural = null;
      document.documentElement.lang = c;
    }
  };
})();
