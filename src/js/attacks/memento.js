import { prMemento as reglas, ea as PRdur } from "/js/rules/regions.js";
import { $ as rivales, gt as reglasDe, ht as nuevoId, S as cambiarEtapa, yt as emitir } from "/js/game/curves.js";
import { t as texturas } from "/js/game/textures.js";
import { u as indicadorPropio } from "/js/game/indicator-shapes.js";
import { rarely, sacrificio } from "/js/effects/instant-kill.js";
import { ponerZonaCura } from "/js/attacks/healing-wish.js";

// Memento: the user charges for a moment and faints; all the rivals on the field lose 2 stages of Attack and of Special Attack.
// It never fails, and it is not stopped by anything (not even Damp, which only stops explosions).
var CARGA = .5,
  BAJA = -2,
  MORADO = 8667258,
  OSCURO = 2755163;

class Legado {
  constructor(ctx, caster, move) {
    this.id = nuevoId();
    this.ctx = ctx;
    this.caster = caster;
    this.move = move;
    this.t = 0;
    this.suelto = false;
    caster.lockControl(true);
    caster.play(`Charge`, true) || caster.play(`Attack`, true);
  }
  update(dt) {
    this.t += dt * (window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1);
    if (!this.caster.isAlive || this.caster.isRetired) return this.soltar(), true;
    if (this.t < CARGA) return this.brillo(), false;
    this.legar();
    return true;
  }
  destroy() {
    this.soltar();
  }
  // The rivals lose their attack (Clear Body, Hyper Cutter, fog and the others react; Mold Breaker is the user's, hence
  // __golpeador); then the user faints (not even Magic Guard prevents it: true = damage no passive stops)
  legar() {
    let c = this.caster;
    for (let e of rivales(this.ctx, c)) {
      if (!e.isAlive || e.isRetired) continue;
      e.__golpeador = c;
      for (let stat of [`ataque`, `ataqueEspecial`]) cambiarEtapa(this.ctx, e, stat, BAJA, PRdur.alta);
      e.__golpeador = null;
    }
    this.onda();
    emitir(this.ctx, { tipo: `fase`, quien: c, movimiento: this.move.id, proceso: this.id, nombre: `suelta`, t: this.t, en: c.pos });
    this.soltar();
    // Z crystal (Memento): also leave Healing Wish's heal zone on the floor.
    // Same tick on both PCs — a dynamic import would land the zone later on each machine.
    if (c.__zLegado) {
      c.__zLegado = !1;
      ponerZonaCura(this.ctx, c);
    }
    if (c.isAlive) c.takeStatusDamage(c.hp, undefined, true);
  }
  brillo() {
    let p = this.caster.bodyScreenPoint, s = this.caster.depthScale || 1;
    if (!p || Math.random() > .55) return;
    let a = Math.random() * Math.PI * 2, r = (24 + Math.random() * 16) * s;
    this.ctx.fx.particles.spawn({
      texture: texturas().glow, x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r * .6,
      vx: -Math.cos(a) * r * 3, vy: -Math.sin(a) * r * 1.8, life: .2, scaleFrom: .16 * s, scaleTo: .05 * s,
      alphaFrom: .9, alphaTo: 0, tint: MORADO, blend: `add`, depthScale: 1
    });
  }
  // A dark ring that spreads from the user
  onda() {
    let p = this.caster.bodyScreenPoint, s = this.caster.depthScale || 1, tex = texturas();
    if (!p) return;
    this.ctx.fx.particles.spawn({
      texture: tex.ring, x: p.x, y: p.y, life: .55, scaleFrom: .3 * s, scaleTo: 3.2 * s,
      alphaFrom: .9, alphaTo: 0, tint: MORADO, blend: `add`, depthScale: s
    });
    for (let i = 0; i < 14; i++) {
      let a = Math.random() * Math.PI * 2, v = (60 + Math.random() * 90) * s;
      this.ctx.fx.particles.spawn({
        texture: tex.puff, x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .5, drag: 1.3,
        life: .7, scaleFrom: .18 * s, scaleTo: .4 * s, alphaFrom: .6, alphaTo: 0, tint: OSCURO, depthScale: s
      });
    }
    this.ctx.fx.shake(3, .2);
  }
  soltar() {
    if (this.suelto) return;
    this.suelto = true;
    this.caster.releaseHold && this.caster.releaseHold();
    if (this.caster.isAlive) {
      this.caster.lockControl(false);
      this.caster.play(`Idle`, true);
    }
  }
}

var Memento = {
  ...reglas,
  cast(ctx, caster, move) {
    if (!caster.isAlive || caster.isRetired) return false;
    reglasDe(ctx).add(new Legado(ctx, caster, move));
    return true;
  },
  // Last resort: with low HP, and rarely
  bot: {
    wants: (move, { self, ctx }) => sacrificio(self, ctx, () => self.hp / Math.max(1, self.maxHp) <= .3 && rarely(ctx, .4))
  },
  indicator: indicadorPropio(1.5, () => true)
};
export { Memento as default };
