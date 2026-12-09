import { e6_bonerush as reglas } from "/js/rules/regions.js";
import { n as conVista, s as disparo } from "/js/effects/basics.js";
import { HUESO, vistaHueso } from "/js/effects/bones.js";
import { rafaga } from "/js/effects/shot-burst.js";
// Bone Rush: the Bone Club's bone, 2 to 5 in a row like Pin Missile
var r = rafaga({ ...reglas, ...disparo, ...conVista(vistaHueso(HUESO)) }, { golpes: `tabla`, intervalo: .35, desvio: .26, desvioTodos: !0, esperaAnim: !0, sonidoTras: .2 });
export { r as default };
