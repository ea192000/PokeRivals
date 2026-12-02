import "/js/game/curves.js";
import {
  s as e
} from "/js/engine/filter.js";

function t(t, n, r = `add`) {
  let i = new e(t);
  return i.anchor.set(.5), i.tint = n, i.blendMode = r, i
}
export {
  t
};
