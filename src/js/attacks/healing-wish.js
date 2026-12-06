import { prHealingWish as reglas, ja as pantalla } from "/js/rules/regions.js";
import { gt as reglasDe, yt as emitir } from "/js/game/curves.js";
import { t as texturas } from "/js/game/textures.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { n as anillo, t as disco } from "/js/game/floor-shapes.js";
import { t as ReglaPorFases } from "/js/rules/phase-rule.js";
import { rarely, sacrificio } from "/js/effects/instant-kill.js";

// Healing Wish: the user stands still for a moment, a light rises and the user faints. The light stays on the floor where it fell
// for 30 seconds: the first ally that steps in (the one that takes its place, for example) recovers ALL its HP and
// loses its statuses, and the light goes out. If it is hit while it asks for it, the wish is cancelled and nothing happens.
// Like Wish (attacks/wish.js), but it heals everything and costs the user's life.
var QUIETO = .5,
  DURA = 30,
  RADIO = 36,
  ROSA = 16751103,
  CLARO = 16777215,
  ESTADOS = [`quemadura`, `veneno`, `paralisis`, `confusion`, `congelado`];

function necesita(a) {
  return a.hp < a.maxHp || a.isBurned || a.isPoisoned || a.isParalyzed || a.isAsleep || a.isFrozen;
}

class DeseoCura extends ReglaPorFases {
  fase = `pide`;
  cortado = false;
  recibio = null;
  curado = 0;
  constructor(ctx, caster, move, opts) {
    super(ctx, caster, move);
    this.lugar = (opts && opts.lugar) || { x: caster.pos.x, z: caster.pos.z };
    this.radio = move.radio || RADIO;
    this.lado = (opts && opts.lado != null) ? opts.lado : ctx.ladoDe?.(caster);
    // Z Memento (and helpers): start already as the floor light, no cast ritual
    if (opts && opts.yaLuz) {
      this.fase = `luz`;
      this.t = 0;
      return;
    }
    caster.lockControl(true);
    caster.playOnce(`Pose`, `Charge`, `Attack`);
  }
  update(dt) {
    this.t += dt * (this.fase === `pide` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1);
    let c = this.caster;
    if (this.fase === `pide`) {
      if (!c.isAlive || c.isRetired || c.hitsTaken > this.hitsAtStart) {
        this.cortado = true;
        this.liberar();
        this.fase = `fin`;
        return true;
      }
      if (this.t >= QUIETO) this.entregar();
      return false;
    }
    if (this.fase === `luz`) {
      let quien = this.aliado();
      if (quien) this.curar(quien);
      else if (this.t >= DURA) this.fase = `fin`;
      return false;
    }
    // The light that was used up still shines a moment
    return this.fase === `usada` ? this.t >= this.cierre : true;
  }
  // The user faints (not even Magic Guard prevents it) and the light stays where it was
  entregar() {
    this.liberar();
    this.fase = `luz`;
    this.t = 0;
    let c = this.caster;
    if (c.isAlive) c.takeStatusDamage(c.hp, undefined, true);
    this.emitirFase(`luz`, { en: this.lugar });
  }
  aliado() {
    let mejor = null, dmin = 1 / 0;
    for (let a of this.ctx.actors) {
      if (a === this.caster || !a.isAlive || a.isRetired || this.ctx.ladoDe?.(a) !== this.lado || !necesita(a)) continue;
      let d = Math.hypot(a.pos.x - this.lugar.x, a.pos.z - this.lugar.z);
      d <= this.radio && d < dmin && (mejor = a, dmin = d);
    }
    return mejor;
  }
  curar(quien) {
    for (let e of ESTADOS) quien.curarEstado(e);
    quien.isAsleep && quien.wake?.();
    this.curado = quien.heal(quien.maxHp - quien.hp);
    this.recibio = quien;
    this.fase = `usada`;
    this.t = 0;
    this.cierre = .6;
    this.curado > 0 && emitir(this.ctx, { tipo: `cura`, a: quien, cuanto: this.curado });
    this.emitirFase(`cura`, { a: quien, en: this.lugar });
  }
}

class Vista {
  constructor(ctx, regla) {
    this.ctx = ctx;
    this.regla = regla;
    this.g = new Lienzo();
    this.acc = 0;
    this.estallo = false;
    ctx.fx.floor.addChild(this.g);
  }
  update(dt) {
    let r = this.regla;
    this.g.clear();
    if (r.cortado || r.fase === `fin`) return true;
    if (r.fase === `pide`) return this.juntar(), false;
    if (r.fase === `usada`) {
      if (!this.estallo) this.estallo = true, this.estallido();
      return r.t >= r.cierre;
    }
    this.brillar(dt);
    return false;
  }
  luz(x, y, s, k) {
    let tex = texturas();
    this.ctx.fx.particles.spawn({
      texture: tex.glow, x, y, life: .12, scaleFrom: .3 * s * k, scaleTo: .16 * s,
      alphaFrom: .8, alphaTo: 0, tint: ROSA, blend: `add`, depthScale: s
    });
    this.ctx.fx.particles.spawn({
      texture: tex.spark, x, y, life: .12, scaleFrom: .45 * s * k, scaleTo: .2 * s,
      alphaFrom: 1, alphaTo: 0, tint: CLARO, blend: `add`, rotation: this.regla.t * 2, depthScale: s
    });
  }
  // While it asks: the light gathers over the user
  juntar() {
    let c = this.regla.caster;
    if (!c?.isAlive) return;
    let s = c.depthScale || 1, p = c.feetScreenPoint;
    this.luz(p.x, p.y - (28 + 90 * Math.min(1, this.regla.t / QUIETO)) * s, s, .4 + this.regla.t);
  }
  // The light on the floor: disc, ring and a column that waits for whoever takes it
  brillar(dt) {
    let r = this.regla, cam = this.ctx.fx.camX, pulso = .75 + .25 * Math.sin(r.t * 4),
      cae = Math.min(1, r.t / .8),
      p = pantalla(r.lugar.x, r.lugar.z, cam);
    disco(this.g, r.lugar, r.radio, cam, ROSA, .24 * cae * pulso);
    anillo(this.g, r.lugar, r.radio, cam, { width: 2, color: CLARO, alpha: .6 * cae });
    this.luz(p.sx, p.sy - (14 + 40 * (1 - cae) * 3) * p.scale, p.scale, .5 * pulso);
    this.acc += dt * 12;
    let tex = texturas();
    for (; this.acc >= 1;) {
      --this.acc;
      let a = Math.random() * Math.PI * 2, d = Math.random() * r.radio,
        q = pantalla(r.lugar.x + Math.cos(a) * d, r.lugar.z + Math.sin(a) * d * .8, cam);
      this.ctx.fx.particles.spawn({
        texture: tex.spark, x: q.sx, y: q.sy, vy: -34 * q.scale, drag: .3, life: .7,
        scaleFrom: .08 * q.scale, scaleTo: .02 * q.scale, alphaFrom: .8, alphaTo: 0, tint: ROSA, depthScale: q.scale
      });
    }
  }
  estallido() {
    let r = this.regla, p = pantalla(r.lugar.x, r.lugar.z, this.ctx.fx.camX), s = p.scale, tex = texturas();
    this.ctx.fx.particles.spawn({
      texture: tex.glow, x: p.sx, y: p.sy - 16 * s, life: .4, scaleFrom: .5 * s, scaleTo: 1.4 * s,
      alphaFrom: .9, alphaTo: 0, tint: ROSA, blend: `add`, depthScale: s
    });
    for (let i = 0; i < 16; i++) {
      let a = Math.random() * Math.PI * 2, v = (40 + Math.random() * 80) * s;
      this.ctx.fx.particles.spawn({
        texture: tex.spark, x: p.sx, y: p.sy - 20 * s, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .45 - 30 * s,
        drag: 1.2, life: .45, scaleFrom: .1 * s, scaleTo: .02 * s, alphaFrom: 1, alphaTo: 0, tint: ROSA, blend: `add`, depthScale: s
      });
    }
    if (r.recibio && r.curado > 0) {
      r.recibio.flashTint?.(ROSA, .3);
      this.ctx.fx.floatingText?.(r.recibio.bodyScreenPoint, `+` + r.curado, ROSA, (r.recibio.depthScale || 1) * 1.15);
    }
  }
  destroy() {
    this.g.destroy();
  }
}

var HealingWish = {
  ...reglas,
  cast(ctx, caster, move) {
    if (!caster.isAlive || caster.isRetired) return false;
    let regla = new DeseoCura(ctx, caster, move);
    ctx.fx.add(new Vista(ctx, regla));
    reglasDe(ctx).add(regla);
    return true;
  },
  // Last resort: with low HP, and rarely
  bot: {
    wants: (move, { self, ctx }) => sacrificio(self, ctx, () => self.hp / Math.max(1, self.maxHp) <= .25 && rarely(ctx, .4))
  },
  indicator: {
    draw(g, { caster, move }) {
      g.ring(caster.pos, { x: 1, z: 0 }, move.radio || RADIO, { gap: 0, fill: .22 });
      g.feetRing(caster, caster.pos);
    },
    wouldHit: () => true
  }
};

// Z Memento: same floor light as Healing Wish, already active at `origen.pos`.
function ponerZonaCura(ctx, origen) {
  if (!ctx || !origen?.pos) return null;
  let move = { id: `healing-wish`, radio: RADIO };
  let regla = new DeseoCura(ctx, origen, move, {
    yaLuz: true,
    lugar: { x: origen.pos.x, z: origen.pos.z },
    lado: ctx.ladoDe?.(origen)
  });
  ctx.fx?.add(new Vista(ctx, regla));
  reglasDe(ctx).add(regla);
  return regla;
}

export { HealingWish as default, ponerZonaCura };
