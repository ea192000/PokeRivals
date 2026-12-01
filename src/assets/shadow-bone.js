import { e3_sbone as reglas } from "regiones-Cx0SmwiM.js";
import { n as conVista, s as disparo } from "basicos-BDjRIbS5.js";
import { SOMBRA, vistaHueso } from "./huesos.js";
var r = { ...reglas, ...disparo, ...conVista(vistaHueso(SOMBRA)) };
export { r as default };
