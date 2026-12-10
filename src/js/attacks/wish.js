import { prWish as reglas, ja as pantalla } from "/js/rules/regions.js";
import { D as punto, On as puntos, gt as lista, yt as emitir } from "/js/game/curves.js";
import { t as texturas } from "/js/game/textures.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { t as discoPiso } from "/js/game/floor-shapes.js";
import { t as ReglaPorFases } from "/js/rules/phase-rule.js";

// You stand still for a moment. If you are hit, the wish is cancelled.
// Two seconds later a star falls on that spot and heals the closest ally
// inside the circle (yourself, if you stayed) for half of the CASTER's max HP (as in the games:
// the amount comes from who made the wish, not from who receives it). Weather does not change it.
// If nobody is there, the star stays on the ground for QUEDA s and heals the first ally that steps in.
var QUIETO = .45,
  CAE = 2,
  QUEDA = 5,
  RADIO = 30,
  ORO = 16774876,
  CLARO = 16777215;

function aliados(ctx, caster) {
  let lado = ctx.ladoDe?.(caster);
  return ctx.actors.filter(a => a.isAlive && !a.isRetired && (a === caster || (lado !== void 0 && ctx.ladoDe?.(a) === lado)));
}

function cercano(lugar, radio, lista) {
  let mejor = null, dmin = 1 / 0;
  for (let a of lista) {
    let d = Math.hypot(a.pos.x - lugar.x, a.pos.z - lugar.z);
    d <= radio && d < dmin && (mejor = a, dmin = d);
  }
  return mejor;
}

// Pending stars (waiting to fall or on the ground). The AI (battle-scene rodear) walks to the one of its side when hurt.
var pendientes = new Set();
globalThis.__PR_ESTRELLA_DESEO = actor => {
  if (!actor || !(actor.hp < actor.maxHp)) return null;
  let mejor = null, dmin = 1 / 0;
  for (let d of pendientes) {
    if (!d.ctx.actors?.includes(d.caster)) {
      pendientes.delete(d);
      continue;
    }
    if (d.fase !== `espera` && d.fase !== `suelo` || !aliados(d.ctx, d.caster).includes(actor)) continue;
    let dist = Math.hypot(actor.pos.x - d.lugar.x, actor.pos.z - d.lugar.z);
    dist < dmin && (mejor = d, dmin = dist);
  }
  return mejor && dmin > mejor.radio * .5 ? mejor.lugar : null;
};

class Deseo extends ReglaPorFases {
  fase = `pide`;
  cortado = false;
  recibio = null;
  curado = 0;
  constructor(ctx, caster, move) {
    super(ctx, caster, move);
    this.lugar = { x: caster.pos.x, z: caster.pos.z };
    this.radio = move.radio || RADIO;
    caster.lockControl(!0);
    caster.playOnce(`Pose`, `Charge`, `Attack`);
    pendientes.add(this);
  }
  update(dt) {
    let fin = this.paso(dt);
    fin && pendientes.delete(this);
    return fin;
  }
  paso(dt) {
    this.t += dt;
    let c = this.caster;
    if (this.fase === `pide`) {
      if (!c.isAlive || c.isRetired || c.hitsTaken > this.hitsAtStart) {
        this.cortado = true;
        this.liberar();
        this.fase = `fin`;
        return true;
      }
      if (this.t >= QUIETO) this.liberar(), this.fase = `espera`;
      return false;
    }
    if (this.fase === `espera` && this.t >= CAE) this.caer();
    else if (this.fase === `suelo`) this.t >= CAE + QUEDA ? this.fase = `fin` : this.curar();
    return this.fase === `fin`;
  }
  caer() {
    this.fase = `suelo`;
    this.curar();
  }
  curar() {
    let quien = cercano(this.lugar, this.radio, aliados(this.ctx, this.caster));
    if (!quien) return;
    this.fase = `fin`;
    this.curado = quien.heal(puntos(this.caster.maxHp, this.move.curar || .5));
    this.recibio = quien;
    this.curado > 0 && emitir(this.ctx, { tipo: `cura`, a: quien, cuanto: this.curado });
  }
}

class Vista {
  constructor(ctx, regla) {
    this.ctx = ctx;
    this.regla = regla;
    this.g = new Lienzo();
    this.acc = 0;
    this.cola = 0;
    this.estallo = false;
    ctx.fx.floor.addChild(this.g);
  }
  update(dt) {
    let r = this.regla;
    this.g.clear();
    if (r.cortado) return this.g.clear(), true;
    if (r.fase === `fin`) {
      if (!this.estallo) this.estallo = true, this.estallido(!!r.recibio);
      this.cola += dt;
      return this.cola > .55;
    }
    if (r.fase === `pide`) this.juntar();
    else if (r.fase === `suelo`) this.enSuelo(dt);
    else this.esperar(dt);
    return false;
  }
  // The star waits on the ground, pulsing, and fades out in its last second
  enSuelo(dt) {
    let r = this.regla,
      cam = this.ctx.fx.camX,
      queda = CAE + QUEDA - r.t,
      k = Math.min(1, queda),
      pulso = .75 + .25 * Math.sin(r.t * 7);
    this.aterrizo || (this.aterrizo = true, this.estallido(false));
    discoPiso(this.g, r.lugar, r.radio, cam, ORO, .3 * k * pulso);
    let p = pantalla(r.lugar.x, r.lugar.z, cam);
    this.luz(p.sx, p.sy - 12 * p.scale, p.scale, .7 * k * pulso);
  }
  juntar() {
    let c = this.regla.caster;
    if (!c?.isAlive) return;
    let pies = c.feetScreenPoint, s = c.depthScale || 1;
    this.luz(pies.x, pies.y - 28 * s, s, .35);
  }
  esperar(dt) {
    let r = this.regla,
      cam = this.ctx.fx.camX,
      falta = Math.max(0, CAE - r.t);
    discoPiso(this.g, r.lugar, r.radio, cam, ORO, .28 * (1 - falta / CAE));
    let p = pantalla(r.lugar.x, r.lugar.z, cam),
      alto = falta < .25 ? 18 + (falta / .25) * 70 : 88;
    this.luz(p.sx, p.sy - alto * p.scale, p.scale, falta < .25 ? 1 : .55);
    this.acc += dt * 10;
    let tex = texturas();
    for (; this.acc >= 1;) {
      --this.acc;
      let a = Math.random() * Math.PI * 2,
        d = Math.random() * r.radio,
        q = pantalla(r.lugar.x + Math.cos(a) * d, r.lugar.z + Math.sin(a) * d, cam);
      this.ctx.fx.particles.spawn({
        texture: tex.spark, x: q.sx, y: q.sy, vy: -22 * q.scale, drag: .4,
        life: .5, scaleFrom: .07 * q.scale, scaleTo: .02 * q.scale,
        alphaFrom: .7, alphaTo: 0, tint: ORO, depthScale: q.scale
      });
    }
  }
  luz(x, y, s, k) {
    let tex = texturas();
    this.ctx.fx.particles.spawn({
      texture: tex.glow, x, y, life: .12, scaleFrom: .28 * s * k, scaleTo: .16 * s,
      alphaFrom: .8, alphaTo: 0, tint: ORO, blend: `add`, depthScale: s
    });
    this.ctx.fx.particles.spawn({
      texture: tex.spark, x, y, life: .12, scaleFrom: .45 * s * k, scaleTo: .2 * s,
      alphaFrom: 1, alphaTo: 0, tint: CLARO, blend: `add`, rotation: this.regla.t * 2, depthScale: s
    });
  }
  estallido(entro) {
    let r = this.regla,
      p = pantalla(r.lugar.x, r.lugar.z, this.ctx.fx.camX),
      s = p.scale,
      tex = texturas();
    this.ctx.fx.particles.spawn({
      texture: tex.glow, x: p.sx, y: p.sy - 16 * s, life: .35,
      scaleFrom: .5 * s, scaleTo: 1.2 * s, alphaFrom: .85, alphaTo: 0,
      tint: ORO, blend: `add`, depthScale: s
    });
    for (let i = 0; i < (entro ? 14 : 8); i++) {
      let a = Math.random() * Math.PI * 2, v = (40 + Math.random() * 70) * s;
      this.ctx.fx.particles.spawn({
        texture: tex.spark, x: p.sx, y: p.sy - 20 * s,
        vx: Math.cos(a) * v, vy: Math.sin(a) * v * .45 - 30 * s,
        drag: 1.2, life: .4, scaleFrom: .1 * s, scaleTo: .02 * s,
        alphaFrom: 1, alphaTo: 0, tint: ORO, blend: `add`, depthScale: s
      });
    }
    if (r.recibio && r.curado > 0) {
      r.recibio.flashTint?.(ORO, .25);
      this.ctx.fx.floatingText?.(punto(r.recibio), `+` + r.curado, ORO, (r.recibio.depthScale || 1) * 1.15);
    }
  }
  destroy() {
    this.g.destroy();
  }
}

function lanzar(ctx, caster, move, ver) {
  let a = new Deseo(ctx, caster, move);
  ver?.(a);
  lista(ctx).add(a);
  return true;
}

var r = {
  ...reglas,
  cast: (ctx, caster, move) => lanzar(ctx, caster, move, a => ctx.fx.add(new Vista(ctx, a))),
  bot: {
    wants: (move, { self: yo }) => yo.hp / Math.max(1, yo.maxHp) < .6
  },
  indicator: {
    draw(e, { caster, move }) {
      e.ring(caster.pos, { x: 1, z: 0 }, move.radio || RADIO, { gap: 0, fill: .22 });
      e.feetRing(caster, caster.pos);
    },
    wouldHit: e => e.caster.hp < e.caster.maxHp
  }
};
export { r as default };
