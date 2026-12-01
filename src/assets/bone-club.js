import { e3_bclub as reglas } from "regiones.js";
import { n as conVista, s as disparo } from "basicos.js";
import { HUESO, vistaHueso } from "./huesos.js";
var r = { ...reglas, ...disparo, ...conVista(vistaHueso(HUESO)) };
export { r as default };
