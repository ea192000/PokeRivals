import {
  q as e
} from "/js/engine/canvas-pool.js";
import {
  co as t,
  i as n,
  t as r,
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
  }),
  s = `Correr tools/juego/exportar_sprites_web.py gen1`;
async function c() {
  let e = await fetch(a(`${i}manifest.json`));
  if (!e.ok) throw Error(`No se pudo cargar el manifest de sprites (${e.status})`);
  return m(await e.json())
}
var l = [`fisico`, `especial`, `estado`],
  u = [`ps`, `ataque`, `defensa`, `ataqueEspecial`, `defensaEspecial`, `velocidad`],
  d = e => typeof e == `number` && Number.isFinite(e),
  f = e => Array.isArray(e) && e.every(e => typeof e == `string`),
  p = e => !!e && typeof e == `object` && !Array.isArray(e);

function m(e) {
  let t = e;
  if (!p(t) || !p(t.pokemon)) throw Error(`manifest.json sin la clave 'pokemon'`);
  if (!p(t.efectividad) || !p(t.movimientos)) throw Error(`manifest.json sin 'efectividad' o 'movimientos'. ${s}`);
  h(t.movimientos);
  for (let [e, n] of Object.entries(t.efectividad))
    if (!p(n) || !Object.values(n).every(d)) throw Error(`manifest.json: efectividad de '${e}' inválida`);
  return g(t.pokemon), t
}

function h(e) {
  for (let [t, n] of Object.entries(e))
    if (!p(n) || typeof n.tipo != `string` || !l.includes(n.clase) || !d(n.poder)) throw Error(`manifest.json: ficha del movimiento '${t}' inválida (tipo, clase o poder)`)
}

function g(e) {
  let t = new Set;
  for (let [i, a] of Object.entries(e)) {
    if (!_.test(i)) throw Error(`manifest.json: clave inválida '${i}'`);
    if (!a || !Number.isInteger(a.dex) || typeof a.nombre != `string`) throw Error(`manifest.json: '${i}' sin dex o nombre`);
    if (a.dex < 1 || a.dex > 9999 || t.has(a.dex)) throw Error(`manifest.json: '${i}' con dex ${a.dex} fuera del juego o repetido`);
    if (t.add(a.dex), !p(a.stats) || !u.every(e => d(a.stats[e])) || !f(a.tipos)) throw Error(`manifest.json: '${i}' sin stats o tipos válidos`);
    if (!n(a.arquetipo)) throw Error(`manifest.json: '${i}' sin arquetipo válido. ${s}`);
    if (a.alturaM !== void 0 && !d(a.alturaM)) throw Error(`manifest.json: '${i}' con alturaM inválida`);
    if (a.movimientosArena !== void 0 && !f(a.movimientosArena)) throw Error(`manifest.json: '${i}' con movimientosArena inválido`);
    if (a.movimientosBasicos !== void 0 && !f(a.movimientosBasicos)) throw Error(`manifest.json: '${i}' con movimientosBasicos inválido`)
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
  if (!_.test(e)) throw Error(`Clave de Pokémon inválida: '${e}'`);
  return a(`${i}pokemon/${e}.json`)
}
async function T(e) {
  let t = await fetch(w(e));
  if (!t.ok) throw Error(`No se pudo cargar pokemon/${e}.json (${t.status}). ${s}`);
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
  if (!p(n) || !p(n.animaciones) || !p(n.alias)) throw Error(`${r}: sin animaciones o alias`);
  if (!d(n.pies) || !d(n.sombra) || !f(n.creditos)) throw Error(`${r}: sin pies, sombra o créditos`);
  if (!O(n.altoPx)) throw Error(`${r}: altoPx inválido`);
  if (!O(n.anchoPx)) throw Error(`${r}: anchoPx inválido`);
  if (n.sombraPx !== void 0 && !(Array.isArray(n.sombraPx) && n.sombraPx.every(d))) throw Error(`${r}: sombraPx inválido`);
  for (let [e, t] of Object.entries(n.animaciones))
    if (!y.test(e) || !D(t)) throw Error(`${r}: hoja '${e}' inválida (nombre, ruta o medidas)`);
  if (!Object.entries(n.alias).every(([e, t]) => y.test(e) && typeof t == `string` && y.test(t))) throw Error(`${r}: alias inválidos`);
  if (!j(n, `Idle`)) throw Error(`${r}: sin animación Idle ni alias`);
  let {
    sombra: i,
    pies: a,
    alias: o,
    creditos: s,
    altoPx: c,
    anchoPx: l,
    sombraPx: u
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
    ...u !== void 0 && {
      sombraPx: u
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
  o as a, T as i, S as n, j as o, c as r, C as t
};
