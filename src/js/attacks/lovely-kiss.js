import { e4_lkiss as reglas } from "/js/rules/regions.js";
import { c as estado } from "/js/rules/rules.js";
import { t as conVista } from "/js/effects/status.js";
import { vistaNube } from "/js/effects/status-cloud.js";

var Vista = vistaNube({ colores: [16751052, 16764125, 16738740], centro: 16772595, opaca: .5, bocanadas: 70, beso: !0 }),
  d = {
    ...reglas,
    ...estado(`lovely-kiss`),
    ...conVista(Vista, `lovely-kiss`)
  };
export { d as default };
