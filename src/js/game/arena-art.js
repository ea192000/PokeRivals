// Art of the arenas that is not drawn by code: layer definitions and images (embedded in the code).
import { ARENA_IMAGES } from "/js/game/arena-images.js";
import { ARENA_LAYERS } from "/js/game/arena-layers.js";

// The usual floor (the stadium's) as a data URI
export const DEFAULT_FLOOR = ARENA_IMAGES.common["piso-arena"];

export function arenaLayers(folder) {
  const layers = ARENA_LAYERS[folder];
  if (!layers) throw Error(window.PR_CONSOLA.texto(`arenaSinCapas`, [folder]));
  return layers;
}

export function arenaImage(folder, name) {
  const image = ARENA_IMAGES[folder]?.[name];
  if (!image) throw Error(window.PR_CONSOLA.texto(`arenaSinImagen`, [folder, name]));
  return image;
}
