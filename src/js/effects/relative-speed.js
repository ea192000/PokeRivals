// Speed as the stat, shared by the moves whose power depends on the relative Speed of the two Pokémon
// (Gyro Ball: slower user = more damage; Electro Ball: faster user = more damage).
//
// It counts stat stages, paralysis (x0.5), speed passives (Swift Swim, Quick Feet...) and the Choice Scarf
// (x1.5 with a single move) and Quick Powder (Ditto). Left out on purpose: Trick Room, dash momentum, terrain
// and the Dynamax slow-down, which only change how fast Pokémon move.
function velDe(a) {
  // Stats rework (12/12/2026): the current Speed stat, the same one that gives the movement (server/logic/stats-calc.js)
  if (a && window.__PR_STATS) return window.__PR_STATS.stat(a, `velocidad`);
  let base = Math.max(1, a?.combatStats?.velocidad ?? a?.stats?.velocidad ?? 50);
  if (!a) return base;
  let pasivas = window.__PR_PASIVAS_COMBATE?.factorVelocidad?.(a) ?? 1,
    dinamax = window.__PR_DINAMAX?.factorVelocidad?.(a) || 1,
    panuelo = a.objetos?.lleva?.(`panuelo`) && a.moves?.length === 1 ? 1.5 : 1;
  return Math.max(1, base * (a.isParalyzed ? .5 : 1) * pasivas / dinamax * panuelo * (window.__PR_POLVO_VELOZ?.(a) ?? 1));
}

export { velDe };
