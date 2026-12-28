// Attacks whose type or power depends on who has them (or on the field). Read every time it is asked for, so the
// buttons, the drawing, the damage, the CPU, the gems and the Max effects always see the same one. Only in battle: the
// menus show the card's type

import { bindFieldPower, fieldType } from "/js/effects/field-moves.js";

// The form in use: Transform / Imposter, MissingNo.'s form or its own key
const formOf = actor => actor.__transformado || actor.__spriteMissing || actor.key;

// Drawn once when the fighter is ready (battle-passives.js fixHiddenPower). It goes with whoever uses the attack, also a
// copied one, as in the originals
const hiddenType = (actor, base) => actor.__hiddenPowerType || base;
const teraType = actor => window.__PR_PASIVAS_COMBATE?.tipoTera?.(actor);

// base: the type the attack came with (its card's or, in a copied attack, the one its owner had)
const TYPE_OF = {
  "raging-bull": (actor, base) => window.__PR_TIPOS_FURIA_TAURINA[formOf(actor)] || base,
  "hidden-power": hiddenType,
  "tera-blast": (actor, base) => teraType(actor) || hiddenType(actor, base),
  // The weather's and the terrain's, in a copied one too: Normal without them
  "weather-ball": () => fieldType("weather-ball"),
  "terrain-pulse": () => fieldType("terrain-pulse"),
  // The berry's it holds
  "natural-gift": actor => window.__PR_PASIVAS_COMBATE?.naturalGift?.(actor).type
};

// Flail and Reversal: the less HP left, the more power, from 20 with nearly full HP to 200 with almost none (the table
// of the originals). Each cast keeps the one it started with
export function powerByHp(actor) {
  const left = actor.maxHp > 0 ? actor.hp / actor.maxHp : 1;
  return left >= .6875 ? 20 : left >= .3542 ? 40 : left >= .2083 ? 80 : left >= .1042 ? 100 : left >= .0417 ? 150 : 200;
}
// How much its trainer's friend the Pokémon is, from 1 to 100 (nature-data.js). Transformed, still its own. The CPU's
// have none: each attack hits with the most it can reach
const friendship = (actor, best) => actor.__friendship ?? best;
const byFriendship = actor => friendship(actor, 100);
const POWER_OF = {
  flail: powerByHp,
  reversal: powerByHp,
  return: byFriendship,
  // From 100 with a friendship of 1 to 1 with 100
  frustration: actor => 101 - friendship(actor, 1),
  "pika-papow": byFriendship,
  "veevee-volley": byFriendship,
  "natural-gift": actor => window.__PR_PASIVAS_COMBATE?.naturalGift?.(actor).power ?? 60
};

// Aerilate, Pixilate and Galvanize: the type they give to this attack, or its own (battle-passives.js typeByAbility)
const withAbility = (actor, id, type) => window.__PR_PASIVAS_COMBATE?.typeByAbility?.(actor, id, type) ?? type;

// Bound on the attack itself, never on a copy: {...move} would turn its live reach and radius (battle-passives.js
// envolverMedidas) into fixed numbers
export function bindMoveTypes(actor, moves) {
  for (const move of moves) {
    const powerOf = POWER_OF[move.id];
    if (powerOf && !Object.getOwnPropertyDescriptor(move, "poder")?.get) {
      Object.defineProperty(move, "poder", { configurable: true, enumerable: true, get: () => powerOf(actor) });
    }
    const typeOf = TYPE_OF[move.id];
    // The Normal ones that hit, too: an ability can change them. Already bound: a child (parental-child.js) shares its
    // mother's attacks
    if (!typeOf && (move.tipo !== "normal" || move.clase === "estado") || Object.getOwnPropertyDescriptor(move, "tipo")?.get) continue;
    let base = move.tipo;
    const ownType = () => typeOf ? typeOf(actor, base, move) || "normal" : base;
    Object.defineProperty(move, "tipo", {
      configurable: true,
      enumerable: true,
      get: () => withAbility(actor, move.id, ownType()),
      set: value => { base = value; }
    });
    // Its type without the ability: what a copy of it takes, the crystal that fits it and whether a hit has the bonus
    Object.defineProperty(move, "ownType", { configurable: true, get: ownType });
    // Those two change their power as well
    bindFieldPower(move);
    if (move.id === "tera-blast") bindTeraBlast(actor, move);
  }
  return moves;
}

// Crystallized it is physical if the Attack is the higher one (with its stages, nothing else)
function bindTeraBlast(actor, move) {
  const stat = name => window.__PR_STATS.stat(actor, name, { sinModificadores: true });
  Object.defineProperty(move, "clase", {
    configurable: true,
    enumerable: true,
    get: () => teraType(actor) && stat("ataque") > stat("ataqueEspecial") ? "fisico" : "especial"
  });
}

// For the attacks copied without setMoves (battle-passives.js copiarAtaque)
window.__PR_MOVE_TYPES = { bind: bindMoveTypes };
