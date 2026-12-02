import { e3_twin as reglas } from "/js/rules/regions.js";
import { n as conVista, s as disparo } from "/js/effects/basics.js";
import { vistaPunta } from "/js/effects/spikes-shared.js";
import { rafaga } from "/js/effects/shot-burst.js";
var r = rafaga({ ...reglas, ...disparo, ...conVista(vistaPunta(`veneno`)) }, { golpes: 2, intervalo: .1, desvio: .07 });
export { r as default };
