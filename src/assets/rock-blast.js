import roca from "./rock-throw.js";
import { r as caida } from "rockThrow.js";
import { e3_rblast as reglas } from "regiones.js";
import { rafaga } from "./rafagaDeDisparos.js";
var r = rafaga({ ...roca, ...reglas }, { golpes: `tabla`, arco: !0, eta: caida, sonidoAntes: 10 / 60, pausa: .08, dispersion: 18 });
export { r as default };
