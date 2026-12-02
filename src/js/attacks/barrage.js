import bomba from "/js/attacks/sludge-bomb.js";
import { u as caida } from "/js/rules/arc-rule.js";
import { e3_barr as reglas } from "/js/rules/regions.js";
import { rafaga } from "/js/effects/shot-burst.js";
var r = rafaga({ ...bomba, ...reglas }, { golpes: `tabla`, arco: !0, eta: caida, sonidoAntes: 10 / 60, pausa: .08, dispersion: 20 });
export { r as default };
