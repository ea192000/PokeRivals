import bomba from "./sludge-bomb.js";
import { u as caida } from "arcoRegla.js";
import { e3_barr as reglas } from "regiones.js";
import { rafaga } from "./rafagaDeDisparos.js";
var r = rafaga({ ...bomba, ...reglas }, { golpes: `tabla`, arco: !0, eta: caida, sonidoAntes: 10 / 60, pausa: .08, dispersion: 20 });
export { r as default };
