// Leaf Storm: a bigger, faster and more violent Razor Leaf (createLeafAttack in razor-leaf.js): the six leaves leave very close
// together (a concentrated stream, like a tornado going forward) wrapped in gusts of wind that push whoever they hit back,
// after a longer charge in which the leaves whirl around the caster, with more particles and a harder shake when they land.
// Like Overheat, when it hits it lowers your Special Attack by 2 stages (once per cast).
import { prLeafStorm as e } from "/js/rules/regions.js";
import { S as lowerStat } from "/js/game/curves.js";
import { p as razorFan } from "/js/game/indicator-shapes.js";
import { createLeafAttack } from "/js/attacks/razor-leaf.js";

var FAN = {
  ...razorFan,
  paso: .035,
  carga: .62,
  entreCuchillas: .03,
  salida: 16,
  empuje: 34,
  aturdimiento: .18,
  fx: 2.2,
  sacude: 1.8,
  remolino: 70,
  rafagas: 95,
  // half-angle (rad): tight forward cone (not a wide fan)
  rafagasCono: .38,
  alGolpear: (cast, hit) => {
    if (cast.bajaPropia || !(hit?.dano > 0) || hit.bloqueado || hit.fallo) return;
    cast.bajaPropia = !0, lowerStat(cast.ctx, cast.caster, `ataqueEspecial`, -2)
  }
};
var LeafStorm = createLeafAttack(e, FAN);
export {
  LeafStorm as
  default
};
