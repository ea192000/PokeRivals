import "/js/rules/regions.js";
import {
  S as n
} from "/js/game/curves.js";


// Official Speed drop: r stages on the stat, for the seconds the move gives.
// It goes through the stage system: Clear Body blocks it; Defiant, Competitive and White Herb react to it.
function o(e, t, r, i) {
  return r > 0 ? n(e, t, `velocidad`, -Math.trunc(r), i) : 0
}

// The game's own slow-downs (Slack Off, Spikes, traps, Roar of Time, Sheer Cold): they slow the
// MOVEMENT to the factor n for r seconds and never touch the stat. If several are on, the strongest counts.
// cual: the banner. Default «¡Ralentizado!», only if it was not slowed already; null: none.
function a(e, t, n, r, cual) {
  let antes = window.__PR_STATS?.factorFrenada?.(t) ?? 1,
    ok = window.__PR_STATS?.frenar?.(t, n, r);
  return ok && cual !== null && (cual || antes >= 1) && window.__PR_EFECTOS?.cartel?.(e, t, cual || `ralentizado`), ok ? 1 : 0
}
export {
  o as e, a as n
};
