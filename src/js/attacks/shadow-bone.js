import { e3_sbone as reglas } from "/js/rules/regions.js";
import { n as conVista, s as disparo } from "/js/effects/basics.js";
import { SOMBRA, vistaHueso } from "/js/effects/bones.js";
var r = { ...reglas, ...disparo, ...conVista(vistaHueso(SOMBRA)) };
export { r as default };
