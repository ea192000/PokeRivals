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
  return g(t.pokemon, t.movimientos), t
}

function h(e) {
  for (let [t, n] of Object.entries(e)) {
    if (!p(n) || typeof n.tipo != `string` || !l.includes(n.clase) || !d(n.poder)) throw Error(`manifest.json: ficha del movimiento '${t}' inválida (tipo, clase o poder)`);
    if (n.sinAprendiz !== void 0 && typeof n.sinAprendiz != `boolean`) throw Error(`manifest.json: '${t}' sinAprendiz inválido`)
  }
}

function g(e, t) {
  let r = new Set,
    // Movimientos reservados: hay código/ficha, pero todavía no hay especie que los aprenda.
    // MissingNo. NUNCA los lista (no es “todo el catálogo”).
    i = new Set(Object.entries(t || {}).filter(([, e]) => e?.sinAprendiz === !0).map(([e]) => e));
  for (let [a, o] of Object.entries(e)) {
    if (!_.test(a)) throw Error(`manifest.json: clave inválida '${a}'`);
    if (!o || !Number.isInteger(o.dex) || typeof o.nombre != `string`) throw Error(`manifest.json: '${a}' sin dex o nombre`);
    if (o.dex < 1 || o.dex > 9999 || r.has(o.dex)) throw Error(`manifest.json: '${a}' con dex ${o.dex} fuera del juego o repetido`);
    if (r.add(o.dex), !p(o.stats) || !u.every(e => d(o.stats[e])) || !f(o.tipos)) throw Error(`manifest.json: '${a}' sin stats o tipos válidos`);
    if (!n(o.arquetipo)) throw Error(`manifest.json: '${a}' sin arquetipo válido. ${s}`);
    if (o.alturaM !== void 0 && !d(o.alturaM)) throw Error(`manifest.json: '${a}' con alturaM inválida`);
    if (o.movimientosArena !== void 0 && !f(o.movimientosArena)) throw Error(`manifest.json: '${a}' con movimientosArena inválido`);
    if (o.movimientosBasicos !== void 0 && !f(o.movimientosBasicos)) throw Error(`manifest.json: '${a}' con movimientosBasicos inválido`);
    if (a === `missingno` && o.movimientosArena) {
      let e = o.movimientosArena.filter(e => i.has(e));
      if (e.length) throw Error(`manifest.json: MissingNo. no puede listar sinAprendiz (${e.join(`, `)}). Son reservas hasta que exista quien los aprenda.`)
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
  // Forced scale in the Pokédex showcase (index.js activar); without it the scale is computed as always
  if (n.escalaDex !== void 0 && !E(n.escalaDex, 8)) throw Error(`${r}: escalaDex inválida`);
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
    sombraPx: u,
    escalaDex: PRe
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
  o as a, T as i, S as n, j as o, c as r, C as t
};
