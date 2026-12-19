import { prHeatCrash } from "/js/rules/regions.js";
import { createBodySlam, powerByWeightRatio } from "/js/attacks/body-slam.js";
import { HEAVY_JUMP } from "/js/attacks/heavy-slam.js";

// Heat Crash (Golpe Calor): Heavy Slam with Flare Blitz's fire glow while falling
export default createBodySlam(prHeatCrash, {
  tiempos: HEAVY_JUMP,
  poder: powerByWeightRatio,
  glow: `fuego`
});
