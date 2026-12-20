import { prHeavySlam } from "/js/rules/regions.js";
import { createBodySlam, powerByWeightRatio } from "/js/attacks/body-slam.js";

// Heavy Slam (Cuerpo Pesado): Body Slam with more reach and a higher jump that stops over the point and drops
// straight down fast; white glow of the charges while falling. Power from how many times heavier the user is
// than the foe.
export var HEAVY_JUMP = { salto: .5, cima: .5, frena: .26, altura: 62 };

export default createBodySlam(prHeavySlam, {
  tiempos: HEAVY_JUMP,
  poder: powerByWeightRatio,
  glow: `blanco`
});
