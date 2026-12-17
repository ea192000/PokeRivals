// Every arena of the game, one file each (js/arenas/<english name>.js; the id inside is the one the game uses). To add
// an arena: write its file, import it here and put it in ARENAS, and give it a name in the language files
// (arenas.<id>). What several arenas share (pixel helpers, floors, pieces, textures) is in js/arenas/common. The order of ARENAS is the order in the game
// (selectors and the random pick: changing it changes which arena "random" gives).
import estadio from "/js/arenas/default.js";
import roca from "/js/arenas/rock.js";
import agua from "/js/arenas/water.js";
import electrica from "/js/arenas/electric.js";
import planta from "/js/arenas/grass.js";
import veneno from "/js/arenas/poison.js";
import psiquica from "/js/arenas/psychic.js";
import fuego from "/js/arenas/fire.js";
import tierra from "/js/arenas/ground.js";
import hielo from "/js/arenas/ice.js";
import dojo from "/js/arenas/dojo.js";
import cementerio from "/js/arenas/graveyard.js";
import nido from "/js/arenas/nest.js";
import futbol from "/js/arenas/stadium.js";
import bosque from "/js/arenas/forest.js";
import jardin from "/js/arenas/garden.js";
import faro from "/js/arenas/lighthouse.js";
import guarida from "/js/arenas/den.js";
import emboscada from "/js/arenas/ambush.js";
import penumbra from "/js/arenas/gloom.js";
import geiseres from "/js/arenas/geysers.js";
import salas from "/js/arenas/training.js";
import copas from "/js/arenas/square.js";
import meteoro from "/js/arenas/mount.js";
import mina from "/js/arenas/mine.js";
import velas from "/js/arenas/sanctuary.js";
import torre from "/js/arenas/tower.js";
import derrumbe from "/js/arenas/collapse.js";
import remolinos from "/js/arenas/whirlpools.js";
import movedizas from "/js/arenas/desert.js";

export const ARENAS = [
  estadio, roca, agua, electrica, planta, veneno, psiquica, fuego,
  tierra, hielo, dojo, cementerio, nido, futbol, bosque, jardin,
  faro, guarida, emboscada, penumbra, geiseres, salas, copas, meteoro,
  mina, velas, torre, derrumbe, remolinos, movedizas
];

const porId = new Map(ARENAS.map(a => [a.id, a]));
// Decorations by id
const decorados = new Map();
for (const a of ARENAS)
  if (a.decorado) decorados.set(a.id, a.decorado);

// Floors drawn by code, by name (each arena brings the ones it uses; a shared one is the same object in several)
export const PISOS = { paletas: {}, oscuros: {}, pintores: {} };
for (const a of ARENAS)
  for (const p of a.pisos ?? []) {
    PISOS.paletas[p.nombre] = p.paleta, PISOS.oscuros[p.nombre] = p.oscuro, PISOS.pintores[p.nombre] = p.pintar;
  }

// Pieces drawn by code, by recipe name (decorado.porCodigo.muros names them): recipe(width, seed) -> { lienzo, pieX, baseAncho }
export const PIEZAS = {};
for (const a of ARENAS)
  for (const p of a.piezas ?? []) PIEZAS[p.nombre] = p.receta;

// Art that is not drawn by code, by folder (decorado.carpeta): layer definitions and images (data URIs)
export const ARTE = {};
for (const a of ARENAS)
  if (a.arte) ARTE[a.arte.carpeta] = a.arte;

// Parts of an arena drawn by code apart from the common ones: (mapa, decorado, ...layers) -> [{ update, destroy }]
export function partes(id) {
  return arena(id)?.partes ?? null;
}

// Floor layers of an arena drawn by code, added after its ground layer: (floor, mapa, decorado, textures)
export function armarPiso(id) {
  return arena(id)?.armarPiso ?? null;
}

// Earthquake cracks by id: face colours, dark colour and material
const grietasPorId = new Map();
for (const a of ARENAS) {
  const g = a.grietas;
  if (!g) continue;
  const v = g.piso ? { cara: [PISOS.paletas[g.piso][2], PISOS.paletas[g.piso][1]], oscuro: PISOS.oscuros[g.piso], material: g.material } : g;
  grietasPorId.set(a.id, v);
}
export function grietas(id) {
  return grietasPorId.get(id) ?? null;
}

// Ids in game order
export const IDS = ARENAS.map(a => a.id);

// The arena with that id, or null
function arena(id) {
  return typeof id === "string" ? porId.get(id) ?? null : null;
}

// Its fight data (what the battle reads), or null
export function mapa(id) {
  return arena(id)?.mapa ?? null;
}

// The decoration of that id, or null
export function decorado(id) {
  return typeof id === "string" ? decorados.get(id) ?? null : null;
}

// For the scripts that are not modules (src/server): music, battle set-up, training, passives
window.__PR_ARENAS = { ids: IDS, arena, mapa, decorado };
