import { t as texturas } from "/js/game/textures.js";
import { c as colorTipo } from "/js/game/charge-aura.js";

// Z-Move burst: expanding type-colored rings from the Pokémon (same gesture as mega /
// Dynamax / Tera entry), sparkle sound, floating "Movimiento Z: …" label.
var azar = (a, b) => a + Math.random() * (b - a);

function sonar(ctx) {
  if (ctx && ctx.ensayo) return;
  try {
    var S = window.__PR_SFX_FONDO,
      motor = S && S.motor();
    // Same bright cue as mega / Dynamax / Tera
    motor && motor.tocar(`megaevolucion`, 0);
  } catch (e) {}
}

export function avisar(ctx, actor, texto, tipo) {
  if (!ctx || !ctx.fx || !actor) return;
  var fx = ctx.fx,
    tx = texturas(),
    p = actor.bodyCenter || actor.spriteScreenCenter || actor.feetScreenPoint || { x: 0, y: 0 },
    s = actor.depthScale || 1,
    color = (tipo && colorTipo[tipo]) || 16777215,
    hi = 16777215;
  try {
    actor.reproject && actor.reproject();
    p = actor.bodyCenter || actor.spriteScreenCenter || actor.feetScreenPoint || p;
    s = actor.depthScale || s;
    actor.flashTint && actor.flashTint(color, 0.5);
    fx.flash && fx.flash(color, 0.22, 0.2);
    // Circles that grow out from the Pokémon
    for (var k = 0; k < 6; k++) {
      fx.particles.spawn({
        texture: tx.ring || tx.glow,
        x: p.x,
        y: p.y,
        life: 0.5 + k * 0.09,
        scaleFrom: 0.08 * s,
        scaleTo: (1.0 + k * 0.32) * s,
        alphaFrom: 0.95,
        alphaTo: 0,
        tint: k % 2 === 0 ? color : hi,
        blend: `add`,
        depthScale: s
      });
    }
    fx.particles.spawn({
      texture: tx.glow,
      x: p.x,
      y: p.y,
      life: 0.45,
      scaleFrom: 0.45 * s,
      scaleTo: 2.0 * s,
      alphaFrom: 1,
      alphaTo: 0,
      tint: color,
      blend: `add`,
      depthScale: s
    });
    for (var i = 0; i < 32; i++) {
      var o = azar(0, Math.PI * 2),
        v = azar(80, 200) * s;
      fx.particles.spawn({
        texture: tx.spark || tx.glow,
        x: p.x,
        y: p.y,
        vx: Math.cos(o) * v,
        vy: Math.sin(o) * v * 0.75 - 35 * s,
        drag: 2.2,
        life: azar(0.35, 0.65),
        scaleFrom: 0.16 * s,
        scaleTo: 0.03 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: i % 3 === 0 ? hi : color,
        blend: `add`,
        depthScale: s
      });
    }
    if (texto && fx.floatingText) {
      fx.floatingText({ ...actor.bodyScreenPoint, x: p.x, y: p.y - 44 * s }, texto, color, s * 1.08);
    }
  } catch (e) {}
  sonar(ctx);
}
