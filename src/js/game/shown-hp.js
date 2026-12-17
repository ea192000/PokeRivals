// Life shown for a fighter (an invisible rival shows the last life seen)
import { ft as at } from "/js/game/curves.js";

function Tr(e, t) {
  return e === t || !e.isInvisible ? e.hp : at(e)?.shownHp ?? e.hp
}

export { Tr };
