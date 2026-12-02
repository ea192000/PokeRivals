import { e5_sky as reglas } from "/js/rules/regions.js";
import pajaro from "/js/attacks/brave-bird.js";

// Sky Attack: Brave Bird without recoil, with 0.5 s of charge flapping and 300 of reach.
// The `sky-attack` profile in reglas-*.js sets the charge, the crit and throwing through the air.
var d = { ...pajaro, ...reglas };
export { d as default };
