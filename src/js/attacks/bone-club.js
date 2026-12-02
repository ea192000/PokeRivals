import { e3_bclub as reglas } from "/js/rules/regions.js";
import { n as conVista, s as disparo } from "/js/effects/basics.js";
import { HUESO, vistaHueso } from "/js/effects/bones.js";
var r = { ...reglas, ...disparo, ...conVista(vistaHueso(HUESO)) };
export { r as default };
