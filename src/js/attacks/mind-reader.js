import { prMindReader as reglas } from "/js/rules/regions.js";
import { createAimLock } from "/js/effects/aim-lock.js";

// Mind Reader: for 10 s its special attacks do not miss because of blindness (effects/aim-lock.js)
var MindReader = createAimLock(reglas, `especial`, 16755455);
export { MindReader as default };
