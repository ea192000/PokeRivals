import { t as texturas } from "/js/game/textures.js";
import { t as Charco } from "/js/game/water-puddle.js";

// Drops on the lens: the screen looks wet. Same numbers as Surf / Waterfall / Water Charge.
// `punto` is a screen point ({x, y}); the drops land above it and a bit to the sides.
export function mojarPantalla(ctx, punto, cantidad = 6) {
  if (!punto || !ctx.fx?.lens) return;
  for (let i = 0; i < cantidad; i++) {
    ctx.fx.lens.add({
      x: punto.x + (Math.random() - .5) * 520,
      y: 30 + Math.random() * Math.max(60, punto.y - 30),
      r: 14 + Math.random() * 20,
      slide: Math.random() < .4 ? 12 + Math.random() * 28 : 0,
      life: 1.2 + Math.random() * 1.2
    });
  }
}

// Short-lived puddle on the floor at a world point (Splash / Triple Dive landings).
export function charcoBreve(ctx, pos, radio = 36) {
  if (!ctx.fx?.floor || !pos) return;
  let charco = new Charco,
    t = 0,
    SECA = .9;
  ctx.fx.floor.addChild(charco.mesh);
  ctx.fx.add({
    update(dt) {
      t += dt;
      let spread = Math.min(1, t / .16),
        dry = Math.max(0, (t - .2) / SECA),
        foam = Math.max(0, 1 - t / .4),
        alpha = dry >= 1 ? 0 : 1 - dry * .15;
      return charco.draw({
        center: pos,
        radio,
        camX: ctx.fx.camX,
        time: t,
        spread,
        dry,
        foam,
        alpha
      }), dry >= 1
    },
    destroy() {
      charco.destroy()
    }
  });
}

// A ring of drops from the caster's feet plus wet screen. Splash and Triple Dive use it on each landing.
export function salpicar(ctx, caster, { gotas = 10, fuerza = 1, lente = 5, charco = !0, radio = 36 } = {}) {
  const pie = caster.feetScreenPoint;
  if (!pie) return;
  const r = caster.depthScale || 1;
  const t = texturas();
  if (ctx.fx.particles) {
    for (let i = 0; i < gotas; i++) {
      const a = i / gotas * Math.PI * 2;
      const v = (70 + Math.random() * 40) * r * fuerza;
      ctx.fx.particles.spawn({
        texture: t.drop || t.disc,
        x: pie.x,
        y: pie.y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v * .35 - 30 * r * fuerza,
        gravity: 460 * r,
        drag: 1.2,
        life: .4,
        scaleFrom: .07 * r,
        scaleTo: .02 * r,
        alphaFrom: .9,
        alphaTo: 0,
        tint: 6737151,
        depthScale: r
      });
    }
  }
  if (ctx.fx.lens && lente > 0) mojarPantalla(ctx, pie, lente);
  if (charco) charcoBreve(ctx, { x: caster.pos.x, z: caster.pos.z }, radio);
}
