import { e3_spike as reglas } from "regiones-Cx0SmwiM.js";
import { n as conVista, s as disparo } from "basicos-BDjRIbS5.js";
import { vistaPunta } from "./puntas.js";
import { rafaga } from "./rafagaDeDisparos.js";
var r = rafaga({ ...reglas, ...disparo, ...conVista(vistaPunta(`pua`)) }, { golpes: `tabla`, intervalo: .12 });
export { r as default };
