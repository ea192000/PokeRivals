import { t as texturas } from "/js/game/textures.js";

// The Self-Destruct drawing, without damage. Used by the attack and Explosion.
// paleta (optional): { destello, chispas: [a, b], humo: [a, b], rocas: false } (Misty Explosion: pink, no debris)
export function dibujarEstallido(ctx, actor, radio, paleta) {
  var fx = ctx && ctx.fx;
  if (!fx || !actor) return;
  var pal = paleta || {};
  var chispas = pal.chispas || [16737843, 16762931];
  var humo = pal.humo || [5263440, 7368816];
  var p = actor.bodyScreenPoint || actor.feetScreenPoint;
  var s = actor.depthScale || 1;
  var tam = (radio || 115) / 110;
  try { fx.shake && fx.shake(9 * tam, 0.45); } catch (e) {}
  if (!p || !fx.particles) return;
  var tex = texturas();
  var i, a, v;
  fx.particles.spawn({
    texture: tex.glow, x: p.x, y: p.y, vx: 0, vy: 0, life: 0.22,
    scaleFrom: 1.6 * tam * s, scaleTo: 2.6 * tam * s, alphaFrom: 1, alphaTo: 0,
    tint: pal.destello || 16777181, blend: "add", depthScale: 1,
  });
  for (i = 0; i < 26; i++) {
    a = Math.random() * Math.PI * 2;
    v = (140 + Math.random() * 260) * tam;
    fx.particles.spawn({
      texture: tex.glow, x: p.x, y: p.y,
      vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.55 - 40, drag: 2.2,
      life: 0.35 + Math.random() * 0.3, scaleFrom: (0.5 + Math.random() * 0.4) * s, scaleTo: 0.1 * s,
      alphaFrom: 0.95, alphaTo: 0, tint: Math.random() < 0.5 ? chispas[0] : chispas[1], blend: "add", depthScale: 1,
    });
  }
  for (i = 0; i < 14; i++) {
    a = Math.random() * Math.PI * 2;
    v = (60 + Math.random() * 120) * tam;
    fx.particles.spawn({
      texture: tex.puff, x: p.x, y: p.y,
      vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.5 - 30, drag: 1.4,
      life: 0.9 + Math.random() * 0.6, scaleFrom: 0.35 * s, scaleTo: (0.8 + Math.random() * 0.4) * tam * s,
      alphaFrom: 0.7, alphaTo: 0, tint: Math.random() < 0.5 ? humo[0] : humo[1], blend: "normal", depthScale: 1,
    });
  }
  if (pal.rocas === false) return;
  for (i = 0; i < 10; i++) {
    a = Math.random() * Math.PI * 2;
    v = (180 + Math.random() * 200) * tam;
    fx.particles.spawn({
      texture: tex.rock, x: p.x, y: p.y,
      vx: Math.cos(a) * v, vy: -120 - Math.random() * 160, gravity: 700,
      life: 0.6 + Math.random() * 0.3, scaleFrom: (0.12 + Math.random() * 0.1) * s, scaleTo: 0.08 * s,
      alphaFrom: 1, alphaTo: 0.2, tint: 6908265, blend: "normal",
      rotation: Math.random() * 6.28, rotationSpeed: (Math.random() - 0.5) * 14, depthScale: 1,
    });
  }
}
