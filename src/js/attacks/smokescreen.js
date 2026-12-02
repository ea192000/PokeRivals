import { e4_smoke as reglas } from "/js/rules/regions.js";
import { c as estado } from "/js/rules/rules.js";
import { t as conVista } from "/js/effects/status.js";
import { vistaNube } from "/js/effects/status-cloud.js";

var Vista = vistaNube({ colores: [3816258, 5263440, 2763306], centro: 4342338, opaca: .62, bocanadas: 90, beso: !1 }),
  d = {
    ...reglas,
    ...estado(`smokescreen`),
    ...conVista(Vista, `smokescreen`)
  };
export { d as default };
