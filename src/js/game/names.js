import {
  Bi as t,
  n,
  o as r
} from "/js/rules/regions.js";
import {
  b as i,
  f as a
} from "/js/game/catalog.js";
var o = .4;

function s(e, t = o) {
  let r = Object.values(e).filter(e => e.dex === void 0 || n(e.dex, `kanto`) && e.dex !== 1e3),
    i = new Map;
  for (let e of r)
    for (let t of new Set(e.movimientosArena ?? [])) i.set(t, (i.get(t) ?? 0) + 1);
  return new Set([...i].filter(([, e]) => e >= t * r.length).map(([e]) => e))
}

function c(e) {
  return e.arquetipo === `melee` || e.arquetipo === `bruiser` ? `cerca` : e.arquetipo === `rango` || e.arquetipo === `controlador` ? `lejos` : l(e.stats) === `fisico` ? `cerca` : `lejos`
}

function l(e) {
  return e.ataque > e.ataqueEspecial ? `fisico` : `especial`
}
var u = [`control`, `zona`, `sosten`, `potenciador`, `peel`],
  d = [`control`, `peel`, `sosten`],
  f = {
    melee: [`potenciador`, `peel`, `control`, `sosten`, `zona`],
    bruiser: [`control`, `peel`, `potenciador`, `sosten`, `zona`],
    rango: [`control`, `sosten`, `zona`, `potenciador`, `peel`],
    controlador: [`control`, `zona`, `sosten`, `peel`, `potenciador`],
    tanque: [`sosten`, `control`, `peel`, `zona`, `potenciador`],
    speedster: [`potenciador`, `control`, `peel`, `sosten`, `zona`]
  },
  p = new Set([`melee`, `tanque`]),
  m = 110,
  h = 3,
  g = .6,
  _ = .6,
  v = .85,
  y = 1.1,
  b = .6,
  x = .6,
  S = .5,
  C = .5,
  w = [`proyectil`, `rayo`, `area`],
  // Type names: src/languages, section "types"
  T = () => window.PR_IDIOMA.seccion(`types`),
  k = class {
    aprende;
    elegidos = [];
    estilo;
    clase;
    especie;
    tablas;
    constructor(e, t) {
      this.especie = e, this.tablas = t, this.aprende = [...new Set(e.movimientosArena ?? [])].filter(e => Object.hasOwn(i, e) && Object.hasOwn(t.fichas, e)), this.estilo = c(e), this.clase = l(e.stats)
    }
    poder(e) {
      return this.tablas.fichas[e]?.poder ?? 0
    }
    tipo(e) {
      return this.tablas.fichas[e]?.tipo ?? ``
    }
    esPropio(e) {
      return this.especie.tipos.includes(this.tipo(e))
    }
    esUniversal(e) {
      return this.tablas.universales.has(e)
    }
    yaTieneUniversalPropio() {
      return this.elegidos.some(e => this.esPropio(e.id) && this.esUniversal(e.id) && this.poder(e.id) > 0)
    }
    cuentaComoPropio(e) {
      return this.esPropio(e) && !(this.esUniversal(e) && this.poder(e) > 0 && this.yaTieneUniversalPropio())
    }
    nivel(e) {
      return (this.cuentaComoPropio(e) ? 0 : 2) + +!!this.esUniversal(e)
    }
    potenciaLaOtraClase(e) {
      let t = (i[e]?.subir ?? []).map(e => e.stat),
        n = this.clase === `fisico` ? `ataque` : `ataqueEspecial`,
        r = this.clase === `fisico` ? `ataqueEspecial` : `ataque`;
      return t.includes(r) && !t.includes(n)
    }
    esCargaLarga(e) {
      let t = i[e]?.familia;
      return t === `hiperrayo` || t === `solar`
    }
    rinde(e) {
      let t = i[e],
        n = t ? a(t) : h;
      return this.poder(e) * (h / n) ** g * (this.esCargaLarga(e) ? _ : 1)
    }
    esMovilidad(e, t) {
      return r(e).includes(t)
    }
    libres() {
      return this.aprende.filter(e => !this.elegidos.some(t => t.id === e))
    }
    elegir(e, t) {
      this.elegidos.push({
        id: e,
        hueco: t
      })
    }
  },
  A = (e, t) => [...e].sort((e, n) => {
    let r = t(e),
      i = t(n);
    for (let e = 0; e < r.length; e++)
      if ((r[e] ?? 0) !== (i[e] ?? 0)) return (r[e] ?? 0) - (i[e] ?? 0);
    return 0
  });

function j(e) {
  let t = e.libres().filter(t => e.poder(t) > 0),
    n = t => {
      let n = r(t),
        i = w.some(e => n.includes(e)),
        a = e.estilo === `lejos` ? i : !i,
        o = n.includes(`carga`) || n.includes(`escape`);
      return e.rinde(t) * (o ? v : 1) * (a ? y : 1) * (e.esUniversal(t) ? b : 1)
    },
    [i] = A(t, t => [+!e.esPropio(t), +!!e.esCargaLarga(t), e.tablas.fichas[t]?.clase === e.clase ? 0 : 1, -n(t)]);
  i && e.elegir(i, `principal`)
}
var M = e => e.estilo === `cerca` ? `carga` : `escape`;

function P(e) {
  let t = M(e),
    n = t === `carga` ? `escape` : `carga`;
  if (e.elegidos.some(n => e.esMovilidad(n.id, t))) return;
  let r = r => e.esMovilidad(r, t) || e.esMovilidad(r, n) && (t === `carga` || e.esPropio(r)),
    i = n => +(t === `carga` && e.poder(n) > 0 && e.tablas.fichas[n]?.clase !== e.clase),
    [a] = A(e.libres().filter(r), n => [+!e.esMovilidad(n, t), e.nivel(n), i(n), -e.poder(n)]);
  a && e.elegir(a, `movilidad`)
}

function F(e, t = `utilidad`) {
  let n = f[e.especie.arquetipo],
    i = t => e.poder(t) >= m || e.esCargaLarga(t) || e.esMovilidad(t, `carga`) ? [] : r(t).filter(n => (e.poder(t) === 0 ? u : d).includes(n)),
    a = e => {
      let t = i(e),
        r = n.findIndex(e => t.includes(e));
      return r < 0 ? n.length : r
    },
    o = t => p.has(e.especie.arquetipo) && a(t) === 0 && e.nivel(t) < 3 ? 0 : 1,
    [s] = A(e.libres().filter(t => i(t).length > 0 && !e.potenciaLaOtraClase(t)), t => [o(t), e.nivel(t), a(t), +(e.poder(t) > 0)]);
  s && e.elegir(s, t)
}

function I(e, n = `libre`) {
  let r = e.tablas.efectividad,
    i = Object.keys(r).filter(n => t(r, n, e.especie.tipos) >= 2),
    a = new Set(e.elegidos.filter(t => e.poder(t.id) > 0).map(t => e.tipo(t.id))),
    o = n => i.filter(i => t(r, e.tipo(n), [i]) >= 2),
    s = t => e.rinde(t) * (e.tablas.fichas[t]?.clase === e.clase ? 1 : x) * (a.has(e.tipo(t)) ? S : 1) * (1 + C * o(t).length),
    [c] = A(e.libres().filter(t => e.poder(t) > 0), t => [+!!e.esUniversal(t), o(t).length > 0 ? 0 : 1, -s(t)]);
  c && e.elegir(c, n)
}
var L = new Set([`controlador`, `tanque`]);

function R(e, t) {
  let n = L.has(e.especie.arquetipo) ? [F, I] : [I, F];
  for (let t of n) e.elegidos.length < 4 && t(e, `extra`);
  for (let t of A(e.libres(), t => [+!!e.esUniversal(t), e.poder(t) > 0 ? 0 : 1, -e.poder(t)])) {
    if (e.elegidos.length >= 4) return;
    e.elegir(t, `extra`)
  }
  for (let n of t) {
    if (e.elegidos.length >= 4) return;
    e.elegidos.some(e => e.id === n) || e.elegir(n, `relleno`)
  }
}

function z(e, t, n = []) {
  let r = new k(e, t);
  for (let e of [j, P, F, I]) r.elegidos.length < 4 && e(r);
  return R(r, n), r.elegidos.slice(0, 4)
}

// Pokémon and attack names: src/languages, sections "pokemon" and "moves" (PR_IDIOMA.nombre)
function H(e) {
  return String(e).split(`-`).map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(` `)
}

function U(t) {
  return window.PR_IDIOMA.nombre(t)
}

function W(t) {
  return window.PR_IDIOMA.nombre(t)
}

function regionDe(e) {
  if (e === `perrserker` || e === `sirfetchd` || e === `mr-rime`) return `galar`;
  if (e === `kleavor`) return `hisui`;
  if (e === `wiglett` || e === `wugtrio` || e === `toedscool` || e === `toedscruel`) return `paldea`;
  let t = String(e || ``).split(`-`);
  return t.includes(`alola`) ? `alola` : t.includes(`galar`) ? `galar` : t.includes(`hisui`) ? `hisui` : t.includes(`paldea`) ? `paldea` : ``
}
// Item names: src/languages, section "items" (catalog.js reads them too)

function K(t) {
  return window.PR_IDIOMA.seccion(`items`)[t.id] ?? t.nombre
}

function q(t) {
  let n = T()[t];
  return n !== void 0 ? n : H(t)
}
export {
  z as a, q as i, U as n, K as r, regionDe as g, s, W as t
};
