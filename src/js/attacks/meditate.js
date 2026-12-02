import { e1_medi as e } from "/js/rules/regions.js";
import { w as t } from "/js/rules/rules.js";
import { auraRosa, n } from "/js/effects/boost-aura.js";
var r = { ...e, ...t, ...n((a, b, c, d) => new auraRosa(a, b, c, d)) };
export { r as default };
