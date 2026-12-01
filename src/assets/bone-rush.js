import { e6_bonerush as reglas } from "regiones-Cx0SmwiM.js";
import { n as conVista, s as disparo } from "basicos-BDjRIbS5.js";
import { HUESO, vistaHueso } from "./huesos.js";
import { rafaga } from "./rafagaDeDisparos.js";
// Bone Rush: the Bone Club's bone, 2 to 5 in a row like Pin Missile
var r = rafaga({ ...reglas, ...disparo, ...conVista(vistaHueso(HUESO)) }, { golpes: `tabla`, intervalo: .35, desvio: .26, desvioTodos: !0 });
export { r as default };
