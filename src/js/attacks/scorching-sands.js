// Arenas Ardientes (scorching-sands): Ground special, power 70, 30% chance to burn.
// A damaging sand cone: the same cast / indicator / expanding front as Sand Attack (cone-stage family in
// effects/basics.js), but instead of blinding it deals the move damage once to every foe the front reaches and
// rolls `quemar` from the rule (hot orange wave + embers, colours in the `nt` table of basics.js).
// It is NOT Sand Attack (no damage, lowers accuracy, 8 s) nor Earth Power (an eruption on the aimed spot,
// power 90, lowers Sp. Def): this one is a wider, faster cone with medium damage and burn.
import { prScorchingSands as reglas } from "/js/rules/regions.js";
import {
  o as lanzar,
  t as indicador
} from "/js/effects/basics.js";
// Same order as Sand Attack: bot from `lanzar` (pn), cast+indicator from the cone visual (`indicador` = yn).
var r = {
  ...reglas,
  ...lanzar,
  ...indicador
};
export {
  r as
  default
};
