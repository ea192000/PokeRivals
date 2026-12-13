import { yt as emitir } from "/js/game/curves.js";
import { t as texturas } from "/js/game/textures.js";
import { u as indicadorPropio } from "/js/game/indicator-shapes.js";
import { a as idioma } from "/js/game/language.js";
import { rarely, tieneFulminante } from "/js/effects/instant-kill.js";

// Mind Reader and Lock-On: the user focuses on its target. The blindness it has is removed and, for 10 seconds, its attacks of the
// class (Mind Reader: special; Lock-On: physical) do not miss because of blindness. That includes the instant-kill ones,
// which do not blind it either (effects/instant-kill.js). Switching out ends it.
var SEGUNDOS = 10,
  AVISO = idioma(`¡Apunta sin fallar!`, `Aims without missing!`);

class Mira {
  constructor(ctx, caster, color) {
    this.ctx = ctx;
    this.caster = caster;
    this.color = color;
    this.t = 0;
    this.anillos = 0;
  }
  update(dt) {
    this.t += dt;
    let c = this.caster;
    if (!c.isAlive || this.t > .7) return true;
    let p = c.bodyScreenPoint, s = c.depthScale ?? 1, tex = texturas();
    this.anillos += dt;
    if (this.anillos >= .18) {
      this.anillos = 0;
      this.ctx.fx.particles.spawn({
        texture: tex.ring, x: p.x, y: p.y, life: .4, scaleFrom: .9 * s, scaleTo: .2 * s,
        alphaFrom: 0, alphaTo: .9, tint: this.color, blend: `add`, depthScale: s
      });
    }
    this.ctx.fx.particles.spawn({
      texture: tex.glow, x: p.x, y: p.y, life: .12, scaleFrom: .3 * s, scaleTo: .15 * s,
      alphaFrom: .6, alphaTo: 0, tint: this.color, blend: `add`, depthScale: s
    });
    return false;
  }
  destroy() {}
}

export function createAimLock(reglas, clase, color) {
  return {
    ...reglas,
    cast(ctx, caster, move) {
      caster.menores.fijar(clase, SEGUNDOS);
      caster.drawBars?.();
      emitir(ctx, { tipo: `fase`, quien: caster, movimiento: move.id, nombre: `fija`, t: 0 });
      emitir(ctx, { tipo: `cartel`, a: caster, cual: `fijado` });
      ctx.fx.add(new Mira(ctx, caster, color));
      ctx.fx.floatingText?.(caster.bodyScreenPoint, AVISO(), color, (caster.depthScale ?? 1) * .9);
      return true;
    },
    // The AI uses them if it is blind, or (Lock-On) before one of the instant-kill attacks it carries; not if the effect is already on
    bot: {
      wants: (move, { self, ctx }) => !self.menores?.fijadoDe(clase) && ((self.menores?.ceguera ?? 0) > 0 && rarely(ctx, .3) || clase === `fisico` && tieneFulminante(self) && rarely(ctx, .5))
    },
    indicator: indicadorPropio(1.5, o => !o.caster.menores.fijadoDe(clase))
  };
}
