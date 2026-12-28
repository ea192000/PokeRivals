// Tera Blast: a big, fast ball of energy with a long reach. Crystallized (Tera Shard / Orb) it is of that type, goes to
// the aimed point and bursts in crystals; if not, it flies straight with Hidden Power's type. Type and class:
// effects/move-types.js
import { Pi as windups, prTeraBlast as card } from "/js/rules/regions.js";
import { c as lerp, gt as processes, o as easeOut, t as clamp } from "/js/game/curves.js";
import { k as aimFor } from "/js/rules/rules.js";
import { f as reach } from "/js/game/textures.js";
import { s as Sprite } from "/js/engine/filter.js";
import { n as pick, t as range } from "/js/game/visual-random.js";
import { a as shards, glassShards } from "/js/game/ice-shards.js";
import { teraColors } from "/js/game/tera-aura.js";
import { BALL, EnergyBall, ballGuide, ballProfile } from "/js/effects/ball-art.js";
import { t as Crystals } from "/js/effects/ice-crystals.js";
import { n as StraightRule, t as straightAim } from "/js/effects/orb.js";
import { n as eased, r as toScreen } from "/js/effects/orb-shared.js";
import { t as PointRule } from "/js/rules/orb-to-point-rule.js";
import { typeTones } from "/js/attacks/hidden-power.js";

const POINT = ballProfile(card.rules.radioBola, 36, .26), crystalGuide = ballGuide(POINT),
  STRAIGHT = { carga: windups.corto, giroMax: 8, mano: 18, empuje: 26, aturdimiento: .2, poseCarga: [`Charge`, `Shoot`, `Attack`], poseSuelta: [`Shoot`, `Attack`] },
  WHITE = [1, 1, 1], COMES_DOWN = 100;

const crystallized = actor => !!window.__PR_PASIVAS_COMBATE?.tipoTera?.(actor);
// How much bigger than its card it is now (Dynamax, abilities, items)
const growth = move => (move.radio ?? card.rules.radio) / card.rules.radio;
// The card's radius is the burst's; the ball that flies straight has its own
const ballRadius = move => card.rules.radioBola * growth(move);

const rgb = hex => [hex >> 16 & 255, hex >> 8 & 255, hex & 255].map(v => v / 255),
  hexOf = c => c.reduce((n, v) => n << 8 | Math.round(v * 255), 0),
  mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
// The crystal's color, the one its body has, with its light and its shade
const crystalTones = type => {
  let medio = teraColors[type] ?? teraColors.normal, c = rgb(medio);
  return { luz: hexOf(mix(c, WHITE, .55)), medio, hondo: hexOf(mix(c, [0, 0, 0], .55)) }
};

class Straight extends StraightRule {
  golpeados = [];
  alPegar(foe) {
    this.golpeados.push(foe)
  }
}

// The ball in the tones of its type (Hidden Power's)
class TeraBall extends EnergyBall {
  constructor(ctx, rule, tones = typeTones[rule.move.tipo] ?? typeTones.normal) {
    // rule.pos: the straight one, whose radius is the ball's
    let k = growth(rule.move);
    super(ctx, rule, { tones, ...rule.pos ? { size: rule.radio * 1.5, blast: rule.radio * 2.4 } : { size: card.rules.radioBola * 1.5 * k } });
    this.caster.flashTint(this.tones.medio, STRAIGHT.carga)
  }
  // The straight rule calls its moments by other names
  alFase(e) {
    super.alFase({ ...e, nombre: { travel: `vuelo`, golpe: `estalla`, disipa: `estalla` }[e.nombre] ?? e.nombre })
  }
  // Straight, it comes down to the rival's height in its first steps (from a Dynamaxed body it leaves high)
  flying() {
    let { pos, origen } = this.regla;
    if (!pos) return super.flying();
    let height = lerp(this.leaves, BALL.height, eased(Math.hypot(pos.x - origen.x, pos.z - origen.z), COMES_DOWN));
    return { ...toScreen(this.ctx.fx.camX, pos, height), dir: this.onScreen(pos), z: pos.z }
  }
}

// Crystallized: gems that turn around the ball and, when it bursts, crystals that sprout and fly off
class CrystalBall extends TeraBall {
  constructor(ctx, rule) {
    super(ctx, rule, crystalTones(rule.move.tipo));
    let { luz, medio, hondo } = this.tones, [l, m, h] = [luz, medio, hondo].map(rgb),
      tones = { lit: mix(l, WHITE, .6), mid: mix(m, l, .5), shade: mix(m, h, .25), line: h, halo: l };
    this.tint = () => pick([16777215, luz, luz, medio]);
    this.gems = Array.from({ length: 6 }, (e, i) => {
      let gem = this.pieza(new Sprite(glassShards()[i % 5]));
      return gem.anchor.set(.5), gem.tint = i % 2 ? luz : medio, gem.visible = !1, gem
    });
    this.crystals = [-1, 1, 0].map(() => this.pieza(new Crystals(`brote`, void 0, tones)));
    ctx.fx.world.addChild(...this.gems, ...this.crystals.map(c => c.mesh))
  }
  ball(p, grow, alpha) {
    super.ball(p, grow, alpha);
    let r = this.size * p.scale * (2.1 - .75 * grow);
    this.gems.forEach((gem, i) => {
      let a = this.spin * .7 + i / 6 * Math.PI * 2, near = Math.sin(a);
      gem.visible = !0, gem.alpha = alpha, gem.position.set(p.x + Math.cos(a) * r, p.y + near * r * .42 - Math.cos(a) * r * .18);
      gem.scale.set((.26 + .05 * near) * p.scale * this.size / 24 * grow), gem.rotation = this.spin + i, gem.zIndex = -p.z + .01 + near * .005
    })
  }
  hideBall() {
    for (let gem of this.gems) gem.visible = !1
  }
  dibujar(dt) {
    return (this.phase === `end`) && this.hideBall(), super.dibujar(dt)
  }
  gather(dt, p, k) {
    super.gather(dt, p, k);
    Math.random() < dt * 34 && this.shard(p, range(44, 66) * p.scale, -1)
  }
  trail(dt, p) {
    super.trail(dt, p);
    Math.random() < dt * 30 && this.shard(p, 6 * p.scale, .5)
  }
  // A small crystal that comes to the ball (way -1) or stays behind it
  shard(p, r, way) {
    let a = range(0, 6.28), s = p.scale, life = way < 0 ? .22 : range(.35, .6), v = way < 0 ? r / life : range(20, 60) * s;
    this.ctx.fx.particles.spawn({
      texture: pick(glassShards()), x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r * .8, vx: Math.cos(a) * v * way, vy: Math.sin(a) * v * .8 * way, gravity: way < 0 ? 0 : 260 * s,
      life, scaleFrom: range(.12, .2) * s, scaleTo: .06 * s, alphaFrom: way < 0 ? .5 : 1, alphaTo: way < 0 ? 1 : .2, tint: this.tint(), rotation: a, rotationSpeed: range(-9, 9), depthScale: s
    })
  }
  open(p, k) {
    super.open(p, k);
    let at = { x: p.x, y: p.y, s: p.scale, textures: glassShards(), tint: this.tint }, big = Math.sqrt(this.blast / 55);
    shards(this.ctx.fx.particles, { ...at, count: Math.round(16 * k), speed: 300 * big, size: .85 * big, spread: 16 });
    shards(this.ctx.fx.particles, { ...at, count: Math.round(26 * k), speed: 230 * big, size: .45 * big, spread: 22 })
  }
  burst(t) {
    let grow = easeOut(clamp(t / .14)), shatter = clamp((t - .55) / .4), r = this.blast;
    super.burst(t), this.crystals.forEach((c, i) => {
      let at = { x: this.center.x + (i - 1) * r * .52, z: this.center.z + (i === 1 ? -r * .3 : r * .15) }, p = toScreen(this.ctx.fx.camX, at, 0), size = r * (i === 1 ? .62 : .46) * p.scale;
      c.draw({ x: p.x, y: p.y - size * .45, radius: size, grow, shatter, spin: 0, alpha: 1 }), c.mesh.zIndex = -at.z
    });
    return shatter >= 1
  }
}

// The straight ball's guide and aim ask for its own radius
const asBall = e => ({ ...e, move: Object.create(e.move, { radio: { value: ballRadius(e.move) } }) });

export default {
  ...card,
  cast(ctx, caster, move, aim) {
    // The loading rehearsal draws both, so that their shaders are ready in the fight
    let crystal = ctx.ensayo || crystallized(caster), fixed = { ...move },
      rule = crystal ? new PointRule(ctx, caster, fixed, aim, POINT) : new Straight(ctx, caster, { ...fixed, radio: ballRadius(move) }, aimFor(ctx, caster, fixed, aim), STRAIGHT);
    processes(ctx).add(rule);
    crystal && ctx.fx.add(new CrystalBall(ctx, rule));
    (!crystal || ctx.ensayo) && ctx.fx.add(new TeraBall(ctx, rule));
    return !0
  },
  bot: {
    wants: (move, { d }) => d <= reach(move) * .88,
    alcanzaAire: !0
  },
  indicator: {
    draw(guide, e) {
      crystallized(e.caster) ? crystalGuide.draw(guide, e) : straightAim.draw(guide, asBall(e))
    },
    wouldHit: e => crystallized(e.caster) ? crystalGuide.wouldHit(e) : straightAim.wouldHit(asBall(e))
  }
};
