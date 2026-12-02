// Muddy Water: the wave of Surf (createWaveAttack in surf.js) with mud-colored water. Each hit has a chance (rule `bajar.prob`) of
// lowering the accuracy. The chance is a normal field of the move so that Serene Grace and Sheer Force act on it,
// and Shield Dust (sinEfectoExtra) and the blindness blocks (Clear Body, fog, Illuminate) apply when blinding.
import { prMuddyWater as rules, Ta as chance } from "/js/rules/regions.js";
import { Pt as blind } from "/js/rules/rules.js";
import { Gt as randomOf } from "/js/game/curves.js";
import { paintShader } from "/js/effects/shader-palette.js";
import { createWaveAttack, waveShader } from "/js/attacks/surf.js";

var MUD_LOOK = {
  shader: paintShader(waveShader, {
    DEEP: [0.20, 0.12, 0.05],
    WATER: [0.50, 0.34, 0.15],
    FOAM: [0.76, 0.66, 0.48],
    SKY: [0.72, 0.60, 0.42],
    HILITE: [0.55, 0.42, 0.22]
  }),
  palette: {
    foam: 0xB89A6A,
    mist: 0xA88B5E,
    spray: 0xD8C09A,
    sheet: 0x7A5A32,
    flash: 0xE8D2A8,
    call: 0x8A6A3E
  },
  puddle: {
    TINT: [0.45, 0.30, 0.14],
    SKY: [0.62, 0.50, 0.34],
    FOAM: [0.70, 0.60, 0.44],
    WET: [0.22, 0.14, 0.07]
  },
  alGolpear: (ctx, caster, target, move) => {
    const drop = move.bajar;
    if (!drop || !(drop.prob > 0)) return;
    if (window.__PR_PASIVAS_COMBATE?.sinEfectoExtra?.(caster, { moveId: move.id }, target)) return;
    if (!chance(drop.prob, randomOf(ctx).siguiente)) return;
    target.__golpeador = caster;
    blind(ctx, target, 1);
    target.__golpeador = null;
  }
};
var MuddyWater = createWaveAttack(rules, MUD_LOOK);
export {
  MuddyWater as
  default
};
