import roca from "/js/attacks/rock-throw.js";
import { r as caida } from "/js/effects/rock-throw-shared.js";
import { e3_rblast as reglas } from "/js/rules/regions.js";
import { rafaga } from "/js/effects/shot-burst.js";
var r = rafaga({ ...roca, ...reglas }, { golpes: `tabla`, arco: !0, eta: caida, sonidoAntes: 10 / 60, pausa: .08, dispersion: 18 });
export { r as default };
