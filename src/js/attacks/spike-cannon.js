import { e3_spike as reglas } from "/js/rules/regions.js";
import { n as conVista, s as disparo } from "/js/effects/basics.js";
import { vistaPunta } from "/js/effects/spikes-shared.js";
import { rafaga } from "/js/effects/shot-burst.js";
var r = rafaga({ ...reglas, ...disparo, ...conVista(vistaPunta(`pua`)) }, { golpes: `tabla`, intervalo: .12 });
export { r as default };
