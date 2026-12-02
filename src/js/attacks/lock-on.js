import { prLockOn as reglas } from "/js/rules/regions.js";
import { createAimLock } from "/js/effects/aim-lock.js";

// Lock-On: for 10 s its physical attacks do not miss because of blindness (effects/aim-lock.js)
var LockOn = createAimLock(reglas, `fisico`, 16744256);
export { LockOn as default };
