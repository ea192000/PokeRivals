// Art of the arenas that is not drawn by code: layer definitions and images. They come from the arena files
// (field "arte", by folder) and the usual floor from js/arenas/common/images.
import { ARTE } from "/js/arenas/index.js";
import { IMAGENES as PISO_COMUN } from "/js/arenas/common/images/stadium-floor.js";

// The usual floor (the stadium's) as an image (drawn from its pixel map the first time)
export const DEFAULT_FLOOR = PISO_COMUN["piso-arena"];

export function arenaLayers(folder) {
  const layers = ARTE[folder]?.capas;
  if (!layers) throw Error(window.PR_CONSOLA.texto(`arenaSinCapas`, [folder]));
  return layers;
}

export function arenaImage(folder, name) {
  const image = ARTE[folder]?.imagenes?.[name];
  if (!image) throw Error(window.PR_CONSOLA.texto(`arenaSinImagen`, [folder, name]));
  return image;
}
