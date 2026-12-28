// Terrain Pulse: a wave that opens all around its user (Boomburst's wall, but shorter, quicker and only on the foes). Its
// type, its power and what it does come from the active terrain (effects/field-moves.js): Electric can paralyze, Grassy
// gives HP back, Misty lowers Sp. Atk and Psychic can confuse. The wave is of that element: lightning, grass and leaves,
// pink mist, rings that bend the air; with no terrain, a white shock wave.
import { prTerrainPulse as card, Ta as chance, Vi as extraBody } from "/js/rules/regions.js";
import {
  $ as rivals, gt as processes, Gt as random, h as drainHeal, p as confuse, S as changeStat, t as clamp, v as hit, y as paralyze
} from "/js/game/curves.js";
import { t as textures } from "/js/game/textures.js";
import { n as Graphics } from "/js/engine/canvas-renderer.js";
import { n as ElectricArcs } from "/js/game/electric-arcs.js";
import { n as floorRing } from "/js/game/floor-shapes.js";
import { r as inReach } from "/js/game/indicator-shapes.js";
import { n as Scorch } from "/js/game/thunder-shaders.js";
import { n as pick, t as range } from "/js/game/visual-random.js";
import { i as bodyHeight } from "/js/effects/beam-shared.js";
import { i as drawBolts, n as BOLT, o as sparks, s as floorBolts } from "/js/effects/electric-kit.js";
import { fieldsToDraw, fixedMove } from "/js/effects/field-moves.js";
import { t as starTexture } from "/js/effects/gleam-textures.js";
import { a as leafTexture } from "/js/effects/hoenn-grass-bug.js";
import { t as MistCloud } from "/js/effects/mist-cloud.js";
import { r as toScreen } from "/js/effects/orb-shared.js";
import { i as dustPuffs } from "/js/effects/shot-particles.js";
import { drawGrassPlant, grassyFieldLook } from "/js/effects/weather.js";
import { t as PhaseRule } from "/js/rules/phase-rule.js";
import { t as RuleVisual } from "/js/rules/rule-visual.js";
import { SoundRing } from "/js/attacks/boomburst.js";

const WINDUP = card.rules.avisoSegundos, RADIUS = card.rules.radio, CONTACT = `proyectil`, TURN = Math.PI * 2,
  WAVE = { opens: .3, rests: .16, from: 14, push: 26, stun: .24 };

// Radius of the front `t` seconds after it leaves (fast at first, slower at the edge)
const frontAt = (t, radius) => t > 0 ? WAVE.from + (radius - WAVE.from) * (1 - (1 - clamp(t / WAVE.opens)) ** 2) : 0;
// When the front gets to a distance (the grass sprouts there then)
const reachesAt = (d, radius) => WAVE.opens * (1 - Math.sqrt(1 - clamp((d - WAVE.from) / (radius - WAVE.from))));

class Pulse extends PhaseRule {
  phase = `windup`;
  passed = new Set;
  constructor(ctx, caster, move) {
    super(ctx, caster, move), this.center = caster.pos, this.radius = move.radio ?? RADIUS;
    caster.lockControl(!0), caster.playOnce(`Charge`, `Emit`, `Idle`)
  }
  update(dt) {
    this.t += dt;
    if (this.phase === `windup`) {
      if (this.cortadoEnElAviso) return this.phase = `end`, this.emitirFase(`ahogo`), !0;
      if (this.t < WINDUP) return !1;
      this.phase = `wave`, this.center = this.caster.pos, this.caster.playOnce(`Shoot`, `Attack`, `Special`), this.emitirFase(`suelta`)
    }
    let wave = this.t - WINDUP;
    return wave <= WAVE.opens + .05 && this.sweep(frontAt(wave, this.radius)), wave >= WAVE.opens + WAVE.rests && (this.phase = `end`, !0)
  }
  // The front touches each foe once: when it gets to its middle (a big body, a bit before: extraBody). It counts as passed
  // even if the hit does nothing (a dodge avoids it)
  sweep(front) {
    let { ctx, caster, center, move } = this;
    for (let foe of rivals(ctx, caster)) {
      if (this.passed.has(foe) || Math.hypot(foe.pos.x - center.x, foe.pos.z - center.z) - extraBody(foe) > front) continue;
      this.passed.add(foe);
      let r = hit(ctx, caster, foe, {
        moveId: move.id, poder: move.poder, clase: move.clase, tipo: move.tipo, contacto: CONTACT, knockback: WAVE.push, stun: WAVE.stun
      }, center);
      r && (this.emitirFase(`golpe`, { a: foe, dano: r.dano }), r.dano > 0 && this.effect(foe, r.dano))
    }
  }
  effect(foe, damage) {
    let { ctx, caster, move } = this, { bajar } = move, comesOut = prob => chance(prob, random(ctx).siguiente);
    switch (move.field) {
      case `electrico`:
        return comesOut(move.paralizar) && paralyze(ctx, foe);
      case `psiquico`:
        return comesOut(move.confundir) && confuse(ctx, foe);
      case `niebla`:
        return comesOut(bajar.prob) && changeStat(ctx, foe, bajar.stat, bajar.etapas, bajar.segundos);
      case `templado`:
        return drainHeal(ctx, caster, damage, move.drenar, foe)
    }
  }
}

// The ring wall is Boomburst's, painted (crest, body, edge and foot); rings: the front one on the floor and the ones behind
const LOOK = {
    none: { wall: { WHITE: [1, 1, 1], CREAM: [.93, .96, 1], GOLD: [.76, .83, .93], OCHRE: [.42, .5, .62] }, rings: [16777215, 12968172], flash: 15265010 },
    electrico: { wall: { WHITE: [1, 1, .92], CREAM: [1, .95, .55], GOLD: [1, .8, .22], OCHRE: [.72, .45, .08] }, rings: [BOLT.ring, BOLT.glow], flash: BOLT.flash },
    templado: { wall: { WHITE: [.96, 1, .86], CREAM: [.76, .95, .46], GOLD: [.36, .74, .28], OCHRE: [.1, .38, .15] }, rings: [12447592, 5875264], flash: 13824634 },
    niebla: { wall: { WHITE: [1, .97, 1], CREAM: [1, .85, .95], GOLD: [.98, .62, .85], OCHRE: [.72, .38, .66] }, rings: [16765426, 14328040], flash: 16764133 },
    psiquico: { wall: { WHITE: [1, .94, 1], CREAM: [.88, .7, 1], GOLD: [.66, .4, .96], OCHRE: [.32, .14, .62] }, rings: [13081599, 8007935], flash: 15261439 }
  },
  FADE = .24, FLOOR_RINGS = 4;

// The part every wave has: the glow while it gathers, two walls and the rings on the floor. With no terrain, that and dust
class Wave extends RuleVisual {
  left = -1;
  acc = 0;
  cut = !1;
  tall = 1;
  floor = new Graphics;
  constructor(ctx, rule, field) {
    super(ctx, rule), this.look = LOOK[field ?? `none`], this.walls = [0, 1].map(() => this.pieza(new SoundRing(void 0, this.look.wall)));
    ctx.fx.floor.addChild(this.floor), ctx.fx.world.addChild(...this.walls.map(w => w.mesh)), this.caster.flashTint(this.look.flash, WINDUP)
  }
  destroy() {
    this.floor.destroy(), super.destroy()
  }
  alFase({ nombre, a }) {
    if (nombre === `ahogo`) this.cut = !0;
    else if (nombre === `suelta`) this.left = this.time, this.ctx.fx.shake(6, .26), this.ctx.fx.flash(this.look.flash, .12, .12), this.leave();
    else if (nombre === `golpe`) {
      let p = toScreen(this.ctx.fx.camX, a.pos, bodyHeight(a) * .6);
      a.flashTint(this.look.flash, .18), this.ctx.fx.shake(4.6, .2), this.touch(p);
      dustPuffs(this.ctx.fx, p.x, p.y, p.scale, { n: 4, tinte: pick(this.look.rings), alfa: .4, tam: .28, vel: 60, vida: .45 })
    }
  }
  dibujar(dt) {
    let { camX } = this.ctx.fx, { center, radius, t: clock } = this.regla;
    if (this.floor.clear(), this.cut) return !0;
    if (this.left < 0) {
      let k = clamp(clock / WINDUP);
      return floorRing(this.floor, this.caster.pos, 46 - 32 * k, camX, { width: 2 + 2 * k, color: this.look.rings[0], alpha: .7 * k }), !1
    }
    let t = this.time - this.left, gone = clamp((t - WAVE.opens) / FADE), front = frontAt(t, radius);
    this.walls.forEach((wall, i) => {
      let r = front - i * 8;
      wall.draw({ origen: center, radio: r, alto: (10 + r * .08) * this.tall, power: (i ? .75 : 1) * (1 - gone), rasgo: gone, camX, time: this.time })
    });
    for (let i = 0; i < FLOOR_RINGS; i++) {
      let r = frontAt(t - i * .07, radius) - i * 2, alpha = (.6 - i * .11) * (1 - gone);
      r > 8 && alpha > .02 && floorRing(this.floor, center, r, camX, { width: 3.6 - i * .4, color: this.look.rings[+(i > 0)], alpha })
    }
    return this.element(t, dt, front, gone), t >= this.lasts
  }
  // What each terrain adds: when it leaves, on each foe it touches and every step (`lasts` seconds in all)
  lasts = WAVE.opens + FADE;
  leave() {}
  touch() {}
  element(t, dt, front, gone) {
    this.along(dt, 70 * (1 - gone), front, p => dustPuffs(this.ctx.fx, p.x, p.y, p.scale, { n: 1, tinte: pick(this.look.rings), alfa: .4, tam: .3, vel: 26, vida: .45 }))
  }
  // `rate` points a second at a distance from the center, on the screen, with the way out (dx, dy)
  along(dt, rate, r, make) {
    let { center } = this.regla, at = (a, r) => toScreen(this.ctx.fx.camX, { x: center.x + Math.cos(a) * r, z: center.z + Math.sin(a) * r }, 0);
    for (this.acc += dt * rate; this.acc >= 1;) {
      --this.acc;
      let a = range(0, TURN), p = at(a, r), q = at(a, r + 10), l = Math.hypot(q.x - p.x, q.y - p.y) || 1;
      make({ ...p, dx: (q.x - p.x) / l, dy: (q.y - p.y) / l })
    }
  }
}

// Electric Terrain: a ring of lightning that runs with the front, bolts over the floor and a scorched circle
class LightningWave extends Wave {
  lasts = 1.6;
  ring = this.pieza(new ElectricArcs(this.ctx.fx.world, 16));
  bolts = this.pieza(new ElectricArcs(this.ctx.fx.world, 6));
  scorch = this.pieza(new Scorch);
  shape = -1;
  constructor(ctx, rule, field) {
    super(ctx, rule, field), ctx.fx.floor.addChild(this.scorch.mesh)
  }
  leave() {
    let p = this.caster.bodyScreenPoint, s = this.caster.depthScale;
    sparks(this.ctx, p.x, p.y, 16 * s, s, 40, 1.5)
  }
  touch(p) {
    sparks(this.ctx, p.x, p.y, 12 * p.scale, p.scale, 16, 1.1)
  }
  element(t, dt, front, gone) {
    let { center, radius } = this.regla, { camX } = this.ctx.fx, live = 1 - gone, shape = Math.floor(this.time / .05);
    this.ring.begin(shape * 5), this.bolts.begin(shape * 3);
    if (live > 0) {
      // Another shape every .05 s
      shape !== this.shape && (this.shape = shape, this.jumps = Array.from({ length: 16 }, () => [range(-.07, .07), range(-5, 5), range(2, 16)]));
      let points = this.jumps.map(([turn, out, h], i) => {
        let a = i / 16 * TURN + turn, r = Math.max(6, front + out);
        return toScreen(camX, { x: center.x + Math.cos(a) * r, z: center.z + Math.sin(a) * r }, h)
      });
      drawBolts(this.ring, points.map((a, i) => ({ a, b: points[(i + 1) % 16] })), 4.6 * points[0].scale, live);
      drawBolts(this.bolts, floorBolts(Math.random, center, front * .3, front, 6, camX), 3.6 * points[0].scale, live * .8)
    }
    this.scorch.draw({ center, radio: radius, camX, heat: Math.exp(-t / .4), ring: live, ringR: front, flash: clamp(1 - t / .14), fade: clamp((t - .8) / .8), alpha: .55 });
    this.along(dt, 26 * live, front, p => sparks(this.ctx, p.x, p.y, 6 * p.scale, p.scale, 3, .8))
  }
}

// Grassy Terrain: grass that sprouts as the front goes by and leaves it carries along; green motes bring the HP to the user
class GrassWave extends Wave {
  lasts = 1.2;
  tall = .7;
  plants = [];
  leave() {
    let { center, radius } = this.regla;
    this.plants = Array.from({ length: 60 }, (e, i) => {
      let a = range(0, TURN), d = Math.sqrt(range(.03, 1)) * radius;
      return {
        x: center.x + Math.cos(a) * d, z: center.z + Math.sin(a) * d, tipo: i % 9 ? `pasto` : `flor`, hojas: 3 + i % 3, hojasFlor: [{ u: .3, lado: i % 2 ? 1 : -1, largo: .8 }],
        petalos: 5, alto: range(6, 12), ancho: range(1.4, 2.6), verde: pick(grassyFieldLook.verdes), flor: pick(grassyFieldLook.flores), fase: range(0, TURN),
        delay: reachesAt(d, radius) * 4, inclina: range(-.3, .3)
      }
    }).sort((a, b) => b.z - a.z)
  }
  touch(p) {
    for (let i = 0; i < 8; i++) this.leaf({ ...p, dx: range(-1, 1), dy: range(-1, .2) });
    let to = this.caster.bodyScreenPoint, s = p.scale;
    this.ctx.fx.particles.burst(12, () => {
      let life = range(.35, .6);
      return {
        texture: textures().glow, x: p.x + range(-8, 8) * s, y: p.y + range(-8, 8) * s, vx: (to.x - p.x) / life, vy: (to.y - p.y) / life, life, scaleFrom: .16 * s, scaleTo: .06 * s,
        alphaFrom: 1, alphaTo: .6, tint: pick([7328330, 13824634]), blend: `add`, depthScale: s
      }
    })
  }
  leaf(p) {
    let s = p.scale, v = range(60, 170) * s, size = range(.4, .75) * s;
    this.ctx.fx.particles.spawn({
      texture: leafTexture(), x: p.x, y: p.y - range(2, 14) * s, vx: p.dx * v, vy: p.dy * v - range(30, 90) * s, gravity: 150 * s, drag: 1.5, life: range(.5, .9), scaleFrom: size,
      scaleTo: size * .8, alphaFrom: 1, alphaTo: 0, tint: pick(grassyFieldLook.verdes), rotation: range(0, TURN), rotationSpeed: range(-9, 9), blend: `normal`, depthScale: s
    })
  }
  element(t, dt, front, gone) {
    // Their own clock is slow (.6 s to grow): four times faster here, like the delay above
    for (let plant of this.plants) drawGrassPlant(this.floor, plant, this.ctx.fx.camX, 1 - clamp((t - .7) / .5), t * 4);
    this.along(dt, 110 * (1 - gone), front, p => this.leaf(p))
  }
}

// Misty Terrain: a pink cloud that opens with the front, full of glints
class MistWave extends Wave {
  lasts = 1.15;
  tall = .6;
  cloud = this.pieza(new MistCloud({ deep: 13927602, body: 16757999, light: 16770295, glint: 16777215 }, `terrain-pulse-mist`));
  constructor(ctx, rule, field) {
    super(ctx, rule, field), ctx.fx.floor.addChild(this.cloud.floor), ctx.fx.world.addChildAt(this.cloud.puff, 0)
  }
  touch(p) {
    for (let i = 0; i < 6; i++) this.star({ ...p, x: p.x + range(-14, 14) * p.scale, y: p.y + range(-10, 18) * p.scale })
  }
  star(p) {
    let s = p.scale;
    this.ctx.fx.particles.spawn({
      texture: starTexture(), x: p.x, y: p.y - range(4, 26) * s, vx: 0, vy: -range(10, 30) * s, life: range(.35, .7), scaleFrom: range(.08, .16) * s, scaleTo: .02 * s, alphaFrom: 1, alphaTo: 0,
      tint: pick([16777215, 16757999, 16770295]), blend: `add`, rotation: range(0, .8), rotationSpeed: range(-2, 2), depthScale: s
    })
  }
  element(t, dt, front) {
    let gone = clamp((t - .55) / .6);
    this.cloud.draw({
      center: this.regla.center, radio: front * .92, alto: 34, camX: this.ctx.fx.camX, density: .9 * clamp(t / .12) * (1 - gone), glint: 1 - gone, time: this.time
    });
    this.along(dt, 46 * (1 - gone), front * Math.sqrt(Math.random()), p => this.star(p))
  }
}

// Psychic Terrain: pink, violet and blue rings at several heights whose shape bends as they open
class MindWave extends Wave {
  tall = .8;
  air = new Graphics;
  constructor(ctx, rule, field) {
    super(ctx, rule, field), this.air.blendMode = `add`, ctx.fx.world.addChild(this.air)
  }
  destroy() {
    this.air.destroy(), super.destroy()
  }
  element(t, dt, front, gone) {
    let { center, radius } = this.regla, { camX, particles } = this.ctx.fx;
    this.air.clear();
    for (let i = 0; i < 6; i++) {
      let r = frontAt(t - i * .055, radius), alpha = .75 * (1 - gone) * (1 - i * .1), points = [];
      if (!(r > 0 && alpha > .02)) continue;
      for (let k = 0; k < 56; k++) {
        let a = k / 56 * TURN, w = r * (1 + (.035 + .02 * i) * Math.sin(5 * a + 9 * this.time + i * 1.3)),
          p = toScreen(camX, { x: center.x + Math.cos(a) * w, z: center.z + Math.sin(a) * w }, 4 + i * 7 + 3 * Math.sin(3 * a - 7 * this.time));
        points.push(p.x, p.y)
      }
      this.air.poly(points, !0).stroke({ width: 2.6 - i * .25, color: [16748518, 10505471, 8382719][i % 3], alpha, join: `round` })
    }
    this.along(dt, 60 * (1 - gone), front, p => particles.spawn({
      texture: textures().spark, x: p.x, y: p.y - range(2, 30) * p.scale, vx: p.dx * 40 * p.scale, vy: -range(10, 40) * p.scale, life: range(.3, .55), scaleFrom: range(.08, .16) * p.scale,
      scaleTo: .02 * p.scale, alphaFrom: 1, alphaTo: 0, tint: pick([13081599, 16748518, 9429247]), blend: `add`, depthScale: p.scale
    }))
  }
}

const WAVES = { electrico: LightningWave, templado: GrassWave, niebla: MistWave, psiquico: MindWave };

export default {
  ...card,
  cast(ctx, caster, move) {
    let rule = new Pulse(ctx, caster, fixedMove(ctx, move));
    processes(ctx).add(rule);
    for (let field of fieldsToDraw(ctx, rule.move)) ctx.fx.add(new (WAVES[field] ?? Wave)(ctx, rule, field));
    return !0
  },
  bot: {
    wants: (move, { d }) => d <= (move.radio ?? RADIUS) * .85,
    alcanzaAire: !0
  },
  indicator: {
    draw(guide, { caster, move, facing }) {
      guide.ring(caster.pos, facing, move.radio ?? RADIUS, { gap: 0, fill: .2 })
    },
    wouldHit: e => inReach(e, CONTACT, e.caster.pos, e.move.radio ?? RADIUS, !0)
  }
};
