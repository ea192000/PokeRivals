// Aqua Tail: the tail swing of Iron Tail (createTailAttack in iron-tail.js) drawn as water: a blue arc, white foam at the tip
// and droplets that fly out where it hits.
import { prAquaTail as rules } from "/js/rules/regions.js";
import { createTailAttack } from "/js/attacks/iron-tail.js";

var WATER = {
  steelBody: 9425151,
  tailFlare: 16777215,
  tailGlow: 11059455,
  arcEdge: 16777215,
  arcBody: 3839743,
  arcOutline: 671626,
  spark: 14086399,
  drops: 8372479
};
var AquaTail = createTailAttack(rules, WATER);
export {
  AquaTail as
  default
};
