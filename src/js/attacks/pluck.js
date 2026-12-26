import { prPluck } from "/js/rules/regions.js";
import { createBugBite } from "/js/attacks/bug-bite.js";
import { estiloPico } from "/js/effects/megahorn-art.js";
// Pluck: Bug Bite with its stinger as a sky blue beak. The berry: battle-passives.js (eatBerry)
export default createBugBite(prPluck, { ...estiloPico, destello: 13168895 });
