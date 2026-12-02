// Giro Bola (gyro-ball): spin-in-place like Giro Vil (night-slash), metallic ribbons.
// Power scales with relative Speed (slower user → harder hit), capped at 150.
import { prGyroBall as reglas } from "/js/rules/regions.js";
import { giroEnElSitio } from "/js/effects/spin-in-place.js";

// Speed as the stat: stat stages, paralysis (x0.5), speed passives (Swift Swim, Quick Feet...) and the
// Choice Scarf (x1.5 with a single move) and Quick Powder (Ditto). Left out on purpose: Trick Room,
// dash momentum, terrain and the Dynamax slow-down, which only change how fast Pokémon move.
function velDe(a) {
  let base = Math.max(1, a?.combatStats?.velocidad ?? a?.stats?.velocidad ?? 50);
  if (!a) return base;
  let pasivas = window.__PR_PASIVAS_COMBATE?.factorVelocidad?.(a) ?? 1,
    dinamax = window.__PR_DINAMAX?.factorVelocidad?.(a) || 1,
    panuelo = a.objetos?.lleva?.(`panuelo`) && a.moves?.length === 1 ? 1.5 : 1;
  return Math.max(1, base * (a.isParalyzed ? .5 : 1) * pasivas / dinamax * panuelo * (window.__PR_POLVO_VELOZ?.(a) ?? 1));
}

// Power: 25 × foe Speed ÷ own Speed, plus 1 (so it is never 0), between 1 and 150
function poderDe(_ctx, caster, rival) {
  let us = velDe(caster),
    ts = velDe(rival);
  return Math.max(1, Math.min(150, Math.floor(25 * ts / us) + 1));
}

var r = giroEnElSitio(reglas, `metal`, { poderDe });
export { r as default };
