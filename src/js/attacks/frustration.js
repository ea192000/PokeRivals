// Frustration: a dash among dark and red sparks, with anger marks. The less friendship, the more power
// (effects/move-types.js)
import { prFrustration as rules } from "/js/rules/regions.js";
import { trailDash } from "/js/effects/trail-dash.js";
import { AngerDash } from "/js/effects/anger-dash.js";

export default trailDash(rules, AngerDash);
