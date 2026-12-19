import { prHeavySlam } from "/js/rules/regions.js";
import { createBodySlam, powerByWeightRatio } from "/js/attacks/body-slam.js";

// Heavy Slam (Cuerpo Pesado): Body Slam with more reach and a longer, higher jump; white glow of the charges
// while falling. Power from how many times heavier the user is than the foe.
export var HEAVY_JUMP = { salto: .4, altura: 62 };

export default createBodySlam(prHeavySlam, {
  tiempos: HEAVY_JUMP,
  poder: powerByWeightRatio,
  glow: `blanco`
});
