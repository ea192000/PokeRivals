import { $a as e } from "/js/rules/regions.js";
import { uo as r, Xi as i } from "/js/rules/regions.js";
import "/js/game/curves.js";
import "/js/game/curves.js";
import { Q as f } from "/js/game/curves.js";
import "/js/game/index.js";
import { t as _ } from "/js/effects/range.js";
import { n as b } from "/js/effects/rock-slide-shared.js";

function w(t, n, a, o) {
  let s = f(t, n).map(e => e.pos);
  return b(e(t), n.pos, o, s, _(a) || 210, r.aimAssistRadius, i(n.direction))
}
export {
  w as n
};