import {
  q as e
} from "/js/engine/canvas-pool.js";
import {
  co as t,
  i as n,
  yo as i
} from "/js/rules/regions.js";
import {
  t as a
} from "/js/game/public-version.js";
var o = e({
    archivoDeHoja: () => C,
    archivoShiny: () => S,
    detailUrl: () => w,
    loadManifest: () => c,
    loadPokemonDetail: () => T,
    parseManifest: () => m,
    parsePokemonDetail: () => k,
    resolveAnimName: () => j,
    validarFichas: () => h
  });
async function c() {
  let e = await fetch(a(`${i}manifest.json`));
  if (!e.ok) throw Error(window.PR_CONSOLA.texto(`noManifest`, [e.status]));
  return m(await e.json())
}
var l = [`fisico`, `especial`, `estado`],
  u = [`ps`, `ataque`, `defensa`, `ataqueEspecial`, `defensaEspecial`, `velocidad`],
  d = e => typeof e == `number` && Number.isFinite(e),
  f = e => Array.isArray(e) && e.every(e => typeof e == `string`),
  p = e => !!e && typeof e == `object` && !Array.isArray(e);

function m(e) {
  let t = e;
  if (!p(t) || !p(t.pokemon)) throw Error(window.PR_CONSOLA.texto(`manifestSinPokemon`));
  if (!p(t.efectividad) || !p(t.movimientos)) throw Error(window.PR_CONSOLA.texto(`manifestSinEfectividad`));
  h(t.movimientos);
  for (let [e, n] of Object.entries(t.efectividad))
    if (!p(n) || !Object.values(n).every(d)) throw Error(window.PR_CONSOLA.texto(`manifestEfectividad`, [e]));
  g(t.pokemon, t.movimientos);
  // Each entry knows its key: names come from the language files by key (PR_IDIOMA.nombre)
  for (let [e, n] of Object.entries(t.pokemon)) n.clave = e;
  for (let [e, n] of Object.entries(t.movimientos)) n.clave = e;
  // MissingNo. outside a team takes the type of the form it shows now (window.__PR_MISSING_TIPO, rolled on every
  // screen by the game); a team slot and a battle give it their own
  let m = t.pokemon.missingno;
  m && Object.defineProperty(m, `tipos`, {
    get: () => [window.__PR_MISSING_TIPO || `ghost`],
    enumerable: !0,
    configurable: !0
  });
  return t
}

function h(e) {
  for (let [t, n] of Object.entries(e)) {
    if (!p(n) || typeof n.tipo != `string` || !l.includes(n.clase) || !d(n.poder)) throw Error(window.PR_CONSOLA.texto(`manifestFicha`, [t]));
    if (n.sinAprendiz !== void 0 && typeof n.sinAprendiz != `boolean`) throw Error(window.PR_CONSOLA.texto(`manifestSinAprendiz`, [t]))
  }
}

function g(e, t) {
  let r = new Set,
    // Movimientos reservados: hay código/ficha, pero todavía no hay especie que los aprenda.
    // MissingNo. NEVER lists them (it is not “the whole catalog”).
    i = new Set(Object.entries(t || {}).filter(([, e]) => e?.sinAprendiz === !0).map(([e]) => e));
  for (let [a, o] of Object.entries(e)) {
    if (!_.test(a)) throw Error(window.PR_CONSOLA.texto(`manifestClave`, [a]));
    if (!o || !Number.isInteger(o.dex) || typeof o.nombre != `string`) throw Error(window.PR_CONSOLA.texto(`manifestSinDex`, [a]));
    if (o.dex < 1 || o.dex > 9999 || r.has(o.dex)) throw Error(window.PR_CONSOLA.texto(`manifestDex`, [a, o.dex]));
    if (r.add(o.dex), !p(o.stats) || !u.every(e => d(o.stats[e])) || !f(o.tipos)) throw Error(window.PR_CONSOLA.texto(`manifestStats`, [a]));
    if (!n(o.arquetipo)) throw Error(window.PR_CONSOLA.texto(`manifestArquetipo`, [a]));
    if (o.alturaM !== void 0 && !d(o.alturaM)) throw Error(window.PR_CONSOLA.texto(`manifestAltura`, [a]));
    // Official weight (kg)
    if (!d(o.pesoKg) || o.pesoKg <= 0) throw Error(window.PR_CONSOLA.texto(`manifestPeso`, [a]));
    // Sex: male / female (only ever that one), none (genderless) or any (either)
    if (![`male`, `female`, `none`, `any`].includes(o.gender)) throw Error(window.PR_CONSOLA.texto(`manifestGenero`, [a]));
    if (o.movimientosArena !== void 0 && !f(o.movimientosArena)) throw Error(window.PR_CONSOLA.texto(`manifestMovArena`, [a]));
    if (o.movimientosBasicos !== void 0 && !f(o.movimientosBasicos)) throw Error(window.PR_CONSOLA.texto(`manifestMovBasicos`, [a]));
    if (a === `missingno` && o.movimientosArena) {
      let e = o.movimientosArena.filter(e => i.has(e));
      if (e.length) throw Error(window.PR_CONSOLA.texto(`manifestMissingNo`, [window.PR_IDIOMA.unir(e)]))
    }
  }
}
var _ = /^[a-z0-9-]+$/,
  v = /^(?:[0-9A-Za-z_!-]+\/)+[0-9A-Za-z_-]+\.webp$/,
  y = /^[A-Za-z][A-Za-z0-9]*$/,
  b = 64,
  x = 512;

function S(e) {
  let t = e.lastIndexOf(`/`);
  return `${e.slice(0,t+1)}shiny/${e.slice(t+1)}`
}
var C = (e, t = !1) => t ? S(e.archivo) : e.archivo;

function w(e) {
  if (!_.test(e)) throw Error(window.PR_CONSOLA.texto(`clavePokemon`, [e]));
  return a(`${i}pokemon/${e}.json`)
}
async function T(e) {
  let t = await fetch(w(e));
  if (!t.ok) throw Error(window.PR_CONSOLA.texto(`noPokemonJson`, [e, t.status]));
  return k(await t.json(), e)
}
var E = (e, t) => Number.isInteger(e) && e > 0 && e <= t;

function D(e) {
  return !p(e) || typeof e.archivo != `string` || !v.test(e.archivo) || !E(e.frameAncho, x) || !E(e.frameAlto, x) || !E(e.frames, b) || e.filas !== 1 && e.filas !== 8 || !Array.isArray(e.duraciones) || e.duraciones.length !== e.frames || !e.duraciones.every(d) ? !1 : e.sombra === void 0 || Array.isArray(e.sombra) && e.sombra.every(e => Array.isArray(e) && e.every(e => Array.isArray(e) && e.every(d)))
}

function O(e) {
  return e === void 0 || d(e)
}

function k(e, t) {
  let n = e,
    r = `pokemon/${t}.json`;
  if (!p(n) || !p(n.animaciones) || !p(n.alias)) throw Error(window.PR_CONSOLA.texto(`sinAnimaciones`, [r]));
  if (!d(n.pies) || !d(n.sombra) || !f(n.creditos)) throw Error(window.PR_CONSOLA.texto(`sinPies`, [r]));
  if (!O(n.altoPx)) throw Error(window.PR_CONSOLA.texto(`altoPx`, [r]));
  if (!O(n.anchoPx)) throw Error(window.PR_CONSOLA.texto(`anchoPx`, [r]));
  if (n.sombraPx !== void 0 && !(Array.isArray(n.sombraPx) && n.sombraPx.every(d))) throw Error(window.PR_CONSOLA.texto(`sombraPx`, [r]));
  // Forced scale in the Pokédex showcase (index.js activar); without it the scale is computed as always
  if (n.escalaDex !== void 0 && !E(n.escalaDex, 8)) throw Error(window.PR_CONSOLA.texto(`escalaDex`, [r]));
  for (let [e, t] of Object.entries(n.animaciones))
    if (!y.test(e) || !D(t)) throw Error(window.PR_CONSOLA.texto(`hojaInvalida`, [r, e]));
  if (!Object.entries(n.alias).every(([e, t]) => y.test(e) && typeof t == `string` && y.test(t))) throw Error(window.PR_CONSOLA.texto(`aliasInvalidos`, [r]));
  if (!j(n, `Idle`)) throw Error(window.PR_CONSOLA.texto(`sinIdle`, [r]));
  let {
    sombra: i,
    pies: a,
    alias: o,
    creditos: s,
    altoPx: c,
    anchoPx: l,
    sombraPx: u,
    escalaDex: PRe,
    hijo,
    escala
  } = n;
  return {
    sombra: i,
    pies: a,
    animaciones: A(t, n.animaciones),
    alias: o,
    creditos: s,
    ...c !== void 0 && {
      altoPx: c
    },
    ...l !== void 0 && {
      anchoPx: l
    },
    // One that fights with its child (parental-child.js): the child's key, and in the child's own file how big it is drawn
    ...typeof hijo == `string` && _.test(hijo) && {
      hijo
    },
    ...escala > 0 && {
      escala
    },
    ...u !== void 0 && {
      sombraPx: u
    },
    ...PRe !== void 0 && {
      escalaDex: PRe
    }
  }
}

function A(e, n) {
  let r = Object.hasOwn(t, e) ? t[e] : void 0,
    i = r && Object.hasOwn(n, r) ? n[r] : void 0;
  return i ? {
    ...n,
    Idle: i
  } : n
}

function j(e, t) {
  if (Object.hasOwn(e.animaciones, t)) return t;
  let n = Object.hasOwn(e.alias, t) ? e.alias[t] : void 0;
  return n && Object.hasOwn(e.animaciones, n) ? n : null
}
export {
  T as i, S as n, j as o, c as r, C as t
};
