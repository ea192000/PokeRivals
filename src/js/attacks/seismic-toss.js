import { e5_seismic as reglas } from "/js/rules/regions.js";
import terremoto from "/js/attacks/earthquake.js";

// Seismic Toss: Earthquake's tremor in a radius of 80. The damage equals the level
// (danoFijo `nivel` in the earthquake-*.js rule); it does nothing to whoever flies.
var d = { ...terremoto, ...reglas };
export { d as default };
