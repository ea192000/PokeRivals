import { t as texturas } from "/js/game/textures.js";

// Dynamax notice: flash + expanding rings (growth) + sparks + mega sound.
var COLORES = [16728128, 16746530, 16766522, 16777215];
var CARTEL = 16728128;
var azar = (a, b) => a + Math.random() * (b - a);

function sonar(ctx) {
  if (ctx.ensayo) return;
  try {
    var S = window.__PR_SFX_FONDO,
      motor = S && S.motor();
    motor && motor.tocar(`megaevolucion`, 0);
  } catch (e) {}
}

function chispas(fx, tx, p, s, haciaDentro) {
  for (let k = 0; k < 36; k++) {
    let o = azar(0, Math.PI * 2),
      v = azar(90, 220) * s,
      vx = Math.cos(o) * v,
      vy = Math.sin(o) * v * .75 - 40 * s;
    if (haciaDentro) {
      // They start far away and move in towards the center
      fx.particles.spawn({
        texture: tx.spark,
        x: p.x + Math.cos(o) * 70 * s,
        y: p.y + Math.sin(o) * 55 * s,
        vx: -vx * .55,
        vy: -vy * .55,
        drag: 2.4,
        life: azar(.4, .7),
        scaleFrom: .18 * s,
        scaleTo: .04 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: COLORES[k % COLORES.length],
        blend: `add`,
        depthScale: s
      });
    } else {
      fx.particles.spawn({
        texture: tx.spark,
        x: p.x, y: p.y,
        vx, vy,
        drag: 2,
        life: azar(.4, .7),
        scaleFrom: .18 * s,
        scaleTo: .04 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: COLORES[k % COLORES.length],
        blend: `add`,
        depthScale: s
      });
    }
  }
}

export function avisar(ctx, actor, texto) {
  if (!ctx || !ctx.fx || !actor) return;
  actor.reproject && actor.reproject();
  let fx = ctx.fx,
    tx = texturas(),
    p = actor.bodyCenter || actor.spriteScreenCenter || actor.feetScreenPoint || { x: 0, y: 0 },
    s = actor.depthScale || 1;
  try {
    actor.flashTint && actor.flashTint(16746530, .5);
    fx.flash && fx.flash(16728128, .28, .25);
    // Rings that grow a lot: a feeling of getting bigger
    for (let k = 0; k < 6; k++) {
      fx.particles.spawn({
        texture: tx.ring || tx.glow,
        x: p.x, y: p.y,
        life: .55 + k * .1,
        scaleFrom: .08 * s,
        scaleTo: (1.2 + k * .45) * s,
        alphaFrom: .95,
        alphaTo: 0,
        tint: COLORES[k % COLORES.length],
        blend: `add`,
        depthScale: s
      });
    }
    fx.particles.spawn({
      texture: tx.glow,
      x: p.x, y: p.y,
      life: .5,
      scaleFrom: .4 * s,
      scaleTo: 2.2 * s,
      alphaFrom: 1,
      alphaTo: 0,
      tint: 16746530,
      blend: `add`,
      depthScale: s
    });
    chispas(fx, tx, p, s, false);
  } catch (e) {}
  sonar(ctx);
  if (window.__PR_CLIMA && window.__PR_CLIMA.cartel) window.__PR_CLIMA.cartel(ctx, actor, texto, CARTEL);
}

// On returning to normal size: glow + closing rings
export function avisarSalida(ctx, actor, texto) {
  if (!ctx || !ctx.fx || !actor) return;
  actor.reproject && actor.reproject();
  let fx = ctx.fx,
    tx = texturas(),
    p = actor.bodyCenter || actor.spriteScreenCenter || actor.feetScreenPoint || { x: 0, y: 0 },
    s = actor.depthScale || 1;
  try {
    actor.flashTint && actor.flashTint(16746530, .5);
    fx.flash && fx.flash(16728128, .28, .25);
    for (let k = 0; k < 6; k++) {
      fx.particles.spawn({
        texture: tx.ring || tx.glow,
        x: p.x, y: p.y,
        life: .5 + k * .08,
        scaleFrom: (1.6 + k * .35) * s,
        scaleTo: .06 * s,
        alphaFrom: .9,
        alphaTo: 0,
        tint: COLORES[k % COLORES.length],
        blend: `add`,
        depthScale: s
      });
    }
    fx.particles.spawn({
      texture: tx.glow,
      x: p.x, y: p.y,
      life: .45,
      scaleFrom: 2 * s,
      scaleTo: .2 * s,
      alphaFrom: 1,
      alphaTo: 0,
      tint: 16746530,
      blend: `add`,
      depthScale: s
    });
    chispas(fx, tx, p, s, true);
  } catch (e) {}
  sonar(ctx);
  if (texto && window.__PR_CLIMA && window.__PR_CLIMA.cartel) window.__PR_CLIMA.cartel(ctx, actor, texto, CARTEL);
}
