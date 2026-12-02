import { e2_roll as reglas } from "/js/rules/regions.js";
import { giroEnElSitio } from "/js/effects/spin-in-place.js";
var r = giroEnElSitio(reglas, `giro`);
export { r as default };
