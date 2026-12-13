import {
  ea as e,
  ma as t
} from "/js/rules/regions.js";
import {
  S as n
} from "/js/game/curves.js";

// Stage whose movement factor is at least n (kept for compatibility; the moves no longer use it since the stats rework)
function r(n) {
  if (!(n > 0) || n >= 1) return 0;
  let r = -1;
  for (let i = -2; i >= -e.max && !(t(i) < n - 1e-9); i--) r = i;
  return r
}

// Official Speed drop (stats rework, 12/12/2026, decision B): r stages on the stat, for the seconds the move gives.
// It goes through the stage system: Clear Body blocks it; Defiant, Competitive and White Herb react to it.
function o(e, t, r, i) {
  return r > 0 ? n(e, t, `velocidad`, -Math.trunc(r), i) : 0
}

// The game's own slow-downs (Slack Off, Spikes, traps, Roar of Time, Sheer Cold; decision C): they slow the
// MOVEMENT to the factor n for r seconds and never touch the stat. If several are on, the strongest counts.
// cual: the banner (13/12/2026). Default «¡Ralentizado!», only if it was not slowed already; null: none.
function a(e, t, n, r, cual) {
  let antes = window.__PR_STATS?.factorFrenada?.(t) ?? 1,
    ok = window.__PR_STATS?.frenar?.(t, n, r);
  return ok && cual !== null && (cual || antes >= 1) && window.__PR_EFECTOS?.cartel?.(e, t, cual || `ralentizado`), ok ? 1 : 0
}
export {
  o as e, a as n, r as t
};
