// Giro Bola (gyro-ball): spin-in-place like Giro Vil (brutal-swing), metallic ribbons.
// Power scales with relative Speed (slower user → harder hit), capped at 150.
import { prGyroBall as reglas } from "/js/rules/regions.js";
import { giroEnElSitio } from "/js/effects/spin-in-place.js";
import { velDe } from "/js/effects/relative-speed.js";

// Power: 25 × foe Speed ÷ own Speed, plus 1 (so it is never 0), between 1 and 150
function poderDe(_ctx, caster, rival) {
  let us = velDe(caster),
    ts = velDe(rival);
  return Math.max(1, Math.min(150, Math.floor(25 * ts / us) + 1));
}

var r = giroEnElSitio(reglas, `metal`, { poderDe });
export { r as default };
