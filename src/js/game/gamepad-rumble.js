// Gamepad: rumble on hits and falls, and the gamepad input
import { wt as Ke } from "/js/game/hud-stages.js";
import { Xo } from "/js/game/desktop-input.js";
import { vt as ct } from "/js/game/curves.js";

var Go = {
    ms: 420,
    fuerte: 1,
    debil: .8
  };

function Ko(e, t) {
  if (!(t > 0) || e / t < .12) return null;
  let n = Math.min(1, e / t / .35);
  return {
    ms: Math.round(90 + 110 * n),
    fuerte: .35 + .55 * n,
    debil: .5 + .4 * n
  }
}

function qo(e, t = Ke()) {
  t && t.config().vibracion && t.combateTieneElMando() && (t.padActivo()?.vibrationActuator)?.playEffect?.(`dual-rumble`, {
    duration: e.ms,
    strongMagnitude: e.fuerte,
    weakMagnitude: e.debil
  })?.catch(() => void 0)
}

var Jo = new WeakSet;

function Yo(e, t) {
  Jo.has(e) || (Jo.add(e), ct(e).escuchar(e => {
    if (e.tipo !== `impacto` || e.a !== t()) return;
    let n = Ko(e.dano, e.a.maxHp);
    n && qo(n)
  }))
}

function Zo() {
  let e = Ke();
  return e ? new Xo(e, () => qo(Go, e)) : null
}

export { Yo, Zo };
