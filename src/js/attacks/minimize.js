import { prMinimize as e } from "/js/rules/regions.js";
import { w as t } from "/js/rules/rules.js";
import { n } from "/js/effects/boost-aura.js";
import { i as r, t as i } from "/js/effects/aura-rise.js";

// Minimize (Reducción): the boost aura keeps glowing while the user shrinks; the shrinking is in curves.js (prEncoger)
var SHRINK_S = .3,
  FADE_S = .42,
  MinimizeAura = class extends r {
    get apagado() {
      return this.aborted || !this.applied ? super.apagado : 1 - Math.min(1, Math.max(0, (this.sinceApply - SHRINK_S) / FADE_S))
    }
    isQuiet() {
      return this.aborted ? super.isQuiet() : this.applied && this.sinceApply >= SHRINK_S + FADE_S
    }
  },
  a = {
    ...e,
    ...t,
    ...n((e, t, n, a) => new MinimizeAura(e, t, n, a, i))
  };
export {
  a as
  default
};
