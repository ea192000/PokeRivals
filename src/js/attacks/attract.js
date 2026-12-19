import { prAttract } from "/js/rules/regions.js";
import { createKiss } from "/js/attacks/sweet-kiss.js";

// Attract (Atracción): Sweet Kiss's heart in red, with half its reach; infatuates by sex like Cute Charm.
var ATTRACT_RED = {
  shader: `atraccion`,
  deep: `0.6, 0.03, 0.08`,
  rose: `0.96, 0.14, 0.2`,
  white: `1.0, 0.8, 0.8`,
  motas: [16723008, 16732272, 16765136, 12589096],
  estallido: 16728144
};

export default createKiss(prAttract, `attract`, ATTRACT_RED);
