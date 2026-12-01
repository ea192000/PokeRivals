import { e3_sbone as reglas } from "regiones.js";
import { n as conVista, s as disparo } from "basicos.js";
import { SOMBRA, vistaHueso } from "./huesos.js";
var r = { ...reglas, ...disparo, ...conVista(vistaHueso(SOMBRA)) };
export { r as default };
