import {
  t as texturas
} from "/js/game/textures.js";

// Mega evolution notice (called by server/logic/megas.js on the first tick with the mega on the field):
// Pokémon flash, expanding colored rings, sparks, sound and banner.
var COLORES = [16766522, 7328767, 16743129, 16777215];
var CARTEL = 16775880;
var azar = (a, b) => a + Math.random() * (b - a);

function sonar(ctx) {
  if (ctx.ensayo) return;
  try {
    var S = window.__PR_SFX_FONDO,
      motor = S && S.motor();
    motor && motor.tocar(`megaevolucion`, 0)
  } catch (e) {}
}

export function avisar(ctx, actor, texto) {
  if (!ctx || !ctx.fx || !actor) return;
  actor.reproject && actor.reproject();
  let fx = ctx.fx,
    tx = texturas(),
    p = actor.bodyCenter || actor.spriteScreenCenter || actor.feetScreenPoint || {
      x: 0,
      y: 0
    },
    s = actor.depthScale || 1;
  try {
    actor.flashTint && actor.flashTint(16777215, .45), fx.flash && fx.flash(16777215, .22, .2);
    COLORES.forEach((c, k) => fx.particles.spawn({
      texture: tx.ring || tx.glow,
      x: p.x,
      y: p.y,
      life: .45 + k * .08,
      scaleFrom: .12 * s,
      scaleTo: (.9 + k * .25) * s,
      alphaFrom: .9,
      alphaTo: 0,
      tint: c,
      blend: `add`,
      depthScale: s
    }));
    fx.particles.spawn({
      texture: tx.glow,
      x: p.x,
      y: p.y,
      life: .4,
      scaleFrom: .9 * s,
      scaleTo: .2 * s,
      alphaFrom: 1,
      alphaTo: 0,
      tint: 16777215,
      blend: `add`,
      depthScale: s
    });
    for (let k = 0; k < 30; k++) {
      let o = azar(0, Math.PI * 2),
        v = azar(70, 170) * s;
      fx.particles.spawn({
        texture: tx.spark,
        x: p.x,
        y: p.y,
        vx: Math.cos(o) * v,
        vy: Math.sin(o) * v * .8 - 30 * s,
        drag: 2.2,
        life: azar(.35, .6),
        scaleFrom: .16 * s,
        scaleTo: .03 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: COLORES[k % COLORES.length],
        blend: `add`,
        depthScale: s
      })
    }
  } catch (e) {}
  sonar(ctx);
  if (window.__PR_CLIMA && window.__PR_CLIMA.cartel) window.__PR_CLIMA.cartel(ctx, actor, texto, CARTEL)
}
