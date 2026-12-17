// Who the camera looks at, and the camera mode
import { lo as ce } from "/js/rules/regions.js";

function Zn(e, t = ce.modo) {
  return e === `ambos` || e === `propio` ? e : t
}

var go = class {
    vista = null;
    ajustar(e, t, n) {
      if (!t) return this.vista = e.rival, e;
      // In the fog: the rival's card as it was last seen; if this one was never seen (start of the fight, a switch
      // inside the fog), its own card. Always see-through (en-niebla), never gone
      let r = this.vista && (n === void 0 || this.vista.key === n) ? this.vista : e.rival;
      return {
        ...e,
        rival: r ? {
          ...r,
          enNiebla: !0
        } : null
      }
    }
  };

export { Zn, go };
