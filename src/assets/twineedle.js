import { e3_twin as reglas } from "regiones-Cx0SmwiM.js";
import { n as conVista, s as disparo } from "basicos-BDjRIbS5.js";
import { vistaPunta } from "./puntas.js";
import { rafaga } from "./rafagaDeDisparos.js";
var r = rafaga({ ...reglas, ...disparo, ...conVista(vistaPunta(`veneno`)) }, { golpes: 2, intervalo: .1, desvio: .07 });
export { r as default };
