import { e1_work as e } from "/js/rules/regions.js";
import { w as t } from "/js/rules/rules.js";
import { n } from "/js/effects/boost-aura.js";
import { i as Clase, n as verde } from "/js/effects/aura-rise.js";
var r = { ...e, ...t, ...n((a, b, c, d) => new Clase(a, b, c, d, verde)) };
export { r as default };
