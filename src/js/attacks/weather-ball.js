// Weather Ball: a ball to a point that explodes (orb-to-point-rule.js), slower and shorter than Focus Blast's and with a
// wider burst, with the type and the power of the active weather (effects/field-moves.js). The ball and its burst are of
// another element in each weather: fire in the sun (Flame Burst's art, with a bigger ball), water in the rain, a rock in a
// sandstorm, ice in the snow; with none, energy.
import { prWeatherBall as card } from "/js/rules/regions.js";
import { gt as processes, l as ramp, o as easeOut, t as clamp } from "/js/game/curves.js";
import { f as reach, t as textures } from "/js/game/textures.js";
import { l as Container, s as Sprite } from "/js/engine/filter.js";
import { n as pick, t as range } from "/js/game/visual-random.js";
import { d as facing, n as facets, u as coreOf } from "/js/game/ice-shapes.js";
import { t as IceBlock } from "/js/game/ice-block.js";
import { a as iceShards, i as coldMist, o as iceSparkles, t as ICE } from "/js/game/ice-shards.js";
import { t as Puddle } from "/js/game/water-puddle.js";
import { BallArt, EnergyBall, ballGuide, ballProfile } from "/js/effects/ball-art.js";
import { fieldsToDraw, fixedMove } from "/js/effects/field-moves.js";
import { t as GroundBreak } from "/js/effects/ground-break-art.js";
import { t as Crystals } from "/js/effects/ice-crystals.js";
import { r as toScreen } from "/js/effects/orb-shared.js";
import { n as rockChips, t as ROCK } from "/js/effects/rock-art.js";
import { n as drawChip, r as moveBody, t as drawPiece } from "/js/effects/rock-debris.js";
import { i as turned, n as RockMesh, r as rockLook } from "/js/effects/rock-mesh.js";
import { i as dustPuffs } from "/js/effects/shot-particles.js";
import { t as SplashCrown } from "/js/effects/splash-crown.js";
import { t as floorOval } from "/js/effects/ultimates-visual.js";
import { t as OrbRule } from "/js/rules/orb-to-point-rule.js";
import { FireOrbArt } from "/js/attacks/flame-burst.js";
import { WaterBall } from "/js/attacks/hydro-cannon.js";

const PROFILE = ballProfile(card.rules.radioBola, 44, .3), SIZE = 17;

// Rain: a sphere of water that breaks in a splash and leaves a puddle
class RainBall extends BallArt {
  look = { tints: [15398655, 10475775, 4892912, 2783440], flash: 10475775, mote: `drop`, bit: `drop`, blend: `normal`, falls: 560 };
  water = this.pieza(new WaterBall);
  back = this.pieza(new SplashCrown(-1));
  front = this.pieza(new SplashCrown(1));
  puddle = this.pieza(new Puddle);
  constructor(ctx, rule, size) {
    super(ctx, rule, size), ctx.fx.floor.addChild(this.puddle.mesh), ctx.fx.world.addChild(this.back.mesh, this.front.mesh, this.water.mesh)
  }
  ball(p, grow, alpha) {
    let r = this.size * p.scale * grow, flies = this.phase === `flight`;
    this.water.draw({
      x: p.x, y: p.y, radius: r, angle: Math.atan2(p.dir.y, p.dir.x), tail: flies ? Math.min(this.regla.recorrido * p.scale, r * 2.4) : 0, stretch: flies ? 1.12 : 1,
      spin: 4, time: this.time, alpha
    }), this.water.mesh.zIndex = -p.z + .01
  }
  hideBall() {
    this.water.hide()
  }
  trail(dt, p) {
    let t = textures(), s = p.scale, r = this.size * s;
    this.every(dt, 80, () => this.ctx.fx.particles.spawn({
      texture: t.drop, x: p.x + range(-.5, .5) * r, y: p.y + range(-.5, .5) * r, vx: range(-30, 30) * s, vy: -range(10, 60) * s, gravity: 520 * s, life: range(.3, .5),
      scaleFrom: range(.12, .2) * s, scaleTo: .05 * s, alphaFrom: .9, alphaTo: 0, tint: pick(this.look.tints), faceVelocity: !0, depthScale: s
    }))
  }
  open(p, k) {
    this.puff(p, k), this.puff(p, .8 * k), dustPuffs(this.ctx.fx, p.x, p.y, p.scale, { n: Math.round(9 * k), tinte: 13625855, alfa: .5, tam: .7, vel: 110, vida: .7 })
  }
  burst(t) {
    let r = this.regla.radio, o = floorOval(this.center, r, this.ctx.fx.camX), dry = clamp((t - 1) / .8);
    if (t < .75) {
      let up = 1 - (1 - clamp(t / .14)) ** 3,
        crown = {
          x: o.x, y: o.y, radius: o.rx * (.4 + .5 * (1 - (1 - clamp(t / .75)) ** 2)), squash: o.squash, height: o.rx * 1.3 * up * (1 - .3 * clamp((t - .16) / .59)),
          flare: .5, breakup: clamp((t - .16) / .39), time: this.time, alpha: 1 - clamp((t - .4) / .35)
        };
      this.back.draw(crown), this.front.draw(crown), this.back.mesh.zIndex = -this.center.z - r * .5, this.front.mesh.zIndex = -this.center.z + r * .5
    } else this.back.hide(), this.front.hide();
    this.puddle.draw({ center: this.center, radio: r, camX: this.ctx.fx.camX, time: this.time, spread: easeOut(clamp(t / .22)), dry, foam: Math.max(0, 1 - t / .6), alpha: 1 });
    return dry >= 1
  }
}

// Sandstorm: a rock that rolls through the air and breaks into pieces
const DEBRIS = { gravity: 1100, bounce: .32 };
class SandBall extends BallArt {
  look = { tints: [ROCK.dust, ROCK.dustDark, 14076077], flash: 16773328, mote: `disc`, bit: `rock`, blend: `normal`, falls: 620 };
  seed = Math.floor(Math.random() * 1e3);
  rock = this.pieza(new RockMesh(rockLook(`roca`, this.seed)));
  ground = this.pieza(new GroundBreak);
  pieces = new Container;
  bodies = [];
  constructor(ctx, rule, size) {
    super(ctx, rule, size), this.pieces.sortableChildren = !0, ctx.fx.floor.addChild(this.ground.mesh), ctx.fx.world.addChild(this.rock.mesh, this.pieces)
  }
  destroy() {
    for (let b of this.bodies) b.piece?.destroy(), b.sprite?.destroy();
    this.bodies.length = 0, this.pieces.destroy({ children: !0 }), super.destroy()
  }
  ball(p, grow, alpha) {
    let { dir } = this.regla;
    this.rock.draw({ floorX: p.x, floorY: p.y + 200, unit: this.size * p.scale * grow, height: 200, rot: turned(Math.atan2(dir.x, dir.z), this.spin), dust: .4, crack: .7, alpha });
    this.rock.mesh.zIndex = -p.z + .01
  }
  hideBall() {
    this.rock.hide()
  }
  trail(dt, p) {
    let s = p.scale;
    this.every(dt, 45, () => dustPuffs(this.ctx.fx, p.x - p.dir.x * 12 * s, p.y - p.dir.y * 12 * s, s, { n: 1, tinte: pick(this.look.tints), alfa: .5, tam: .32, vel: 14, vida: .4 }))
  }
  open(p, k) {
    let at = this.center, chips = rockChips(), n = Math.round(6 * k);
    for (let i = 0; i < n + 14; i++) {
      let big = i < n, a = big ? this.spin + i / n * 6.28 + range(-.3, .3) : range(0, 6.28), v = big ? range(35, 85) : range(70, 200),
        body = {
          x: at.x + Math.cos(a) * 6, z: at.z + Math.sin(a) * 4, h: Math.max(4, this.height * .6), vx: Math.cos(a) * v, vz: Math.sin(a) * v * .6, vh: range(150, 290),
          rot: this.spin, spin: range(-12, 12), age: 0, life: big ? range(.8, 1.1) : range(.5, .8), size: big ? this.size * range(.3, .45) : range(1.6, 3.6), bounces: 0, yaw: range(0, 6.28)
        };
      big ? (body.piece = new RockMesh(rockLook(i % 3 ? `roca` : `esquirla`, this.seed + 31 + i)), this.pieces.addChild(body.piece.mesh))
        : (body.sprite = new Sprite(pick(chips)), body.sprite.anchor.set(.5), this.pieces.addChild(body.sprite)), this.bodies.push(body)
    }
    dustPuffs(this.ctx.fx, p.x, p.y, p.scale, { n: Math.round(16 * k), tinte: ROCK.dust, alfa: .65, tam: .8, vel: 130, vida: .8 })
  }
  // A piece that lands
  dustAt(b) {
    let p = toScreen(this.ctx.fx.camX, b, 0);
    dustPuffs(this.ctx.fx, p.x, p.y, p.scale, { n: 1, tinte: ROCK.dust, alfa: .5, tam: .3, vel: 14, vida: .5 })
  }
  burst(t, dt) {
    let camX = this.ctx.fx.camX, open = easeOut(clamp(t / .1)), fade = 1 - ramp(t, .9, 1.4);
    this.bodies = this.bodies.filter(b => moveBody(b, dt, DEBRIS, () => this.dustAt(b)));
    for (let b of this.bodies) b.piece ? drawPiece(b, camX) : drawChip(b, camX);
    this.ground.draw([{ at: this.center, radius: this.regla.radio * .9, open, crater: .7 * open, heave: open, glow: 0, seed: this.seed * .37, fade }], camX, 1, this.time);
    return t >= 1.4 && !this.bodies.length
  }
}

// Snow: a faceted ball of ice that shatters and leaves crystals
class SnowBall extends BallArt {
  look = { tints: [16777215, ICE.light, ICE.mid], flash: ICE.light, mote: `spark`, bit: `spark`, blend: `add`, falls: 60 };
  ice = this.pieza(new IceBlock);
  crystals = [-1, 1, 0].map(() => this.pieza(new Crystals(`brote`)));
  shape = facing(facets(Array.from({ length: 16 }, (e, i) => ({ x: Math.cos(i / 8 * Math.PI), y: Math.sin(i / 8 * Math.PI) })), Math.random, {
    caras: 9, margen: [.02, .1], margenArriba: .06, margenPiso: .04
  }));
  constructor(ctx, rule, size) {
    super(ctx, rule, size), ctx.fx.world.addChild(this.ice.mesh, ...this.crystals.map(c => c.mesh))
  }
  ball(p, grow, alpha) {
    let c = Math.cos(this.spin * .5) * this.size, s = Math.sin(this.spin * .5) * this.size, poly = this.shape.map(q => ({ x: q.x * c - q.y * s, y: q.x * s + q.y * c }));
    this.ice.setShape(poly, coreOf(poly), []);
    this.ice.draw({ cx: p.x, cy: p.y, scaleX: p.scale * grow, scaleY: p.scale * grow, solid: 1, frost: .3, time: this.time * 3, grow: 1, damage: 0, flash: 0, alpha });
    this.ice.mesh.zIndex = -p.z + .01
  }
  hideBall() {
    this.ice.hide()
  }
  trail(dt, p) {
    let fx = this.ctx.fx, s = p.scale, x = p.x - p.dir.x * 12 * s, y = p.y - p.dir.y * 12 * s;
    this.every(dt, 40, () => Math.random() < .6 ? iceSparkles(fx.particles, x, y, s, 1, 50) : coldMist(fx.smoke, x, y, s, 1, 12))
  }
  open(p, k) {
    let fx = this.ctx.fx, s = p.scale;
    iceShards(fx.particles, { x: p.x, y: p.y, s, count: Math.round(22 * k), speed: 230, size: .36, spread: 16 });
    iceSparkles(fx.particles, p.x, p.y, s, Math.round(18 * k), 190), coldMist(fx.smoke, p.x, p.y, s, Math.round(10 * k), 50)
  }
  burst(t) {
    let r = this.regla.radio, grow = easeOut(clamp(t / .16)), shatter = clamp((t - .75) / .35);
    this.crystals.forEach((c, i) => {
      let at = { x: this.center.x + (i - 1) * r * .5, z: this.center.z + (i === 1 ? -r * .3 : r * .15) }, p = toScreen(this.ctx.fx.camX, at, 0), size = r * (i === 1 ? .5 : .4) * p.scale;
      c.draw({ x: p.x, y: p.y - size * .45, radius: size, grow, shatter, spin: 0, alpha: 1 }), c.mesh.zIndex = -at.z
    });
    return shatter >= 1
  }
}

const WHITE = { luz: 15135487, medio: 15135480 };
const ART = {
  none: (ctx, rule, size) => new EnergyBall(ctx, rule, { tones: WHITE, size, blend: `add` }),
  sol: (ctx, rule, size) => new FireOrbArt(ctx, rule, size * .75),
  lluvia: (ctx, rule, size) => new RainBall(ctx, rule, size),
  arena: (ctx, rule, size) => new SandBall(ctx, rule, size),
  nieve: (ctx, rule, size) => new SnowBall(ctx, rule, size)
};

export default {
  ...card,
  cast(ctx, caster, move, aim) {
    let rule = new OrbRule(ctx, caster, fixedMove(ctx, move), aim, PROFILE), size = SIZE * rule.radio / card.rules.radio;
    processes(ctx).add(rule);
    // The ball grows with its burst (Dynamax, abilities)
    for (let field of fieldsToDraw(ctx, rule.move)) ctx.fx.add((ART[field] ?? ART.none)(ctx, rule, size));
    return !0
  },
  bot: {
    wants: (move, { d }) => d >= 50 && d <= reach(move) * .95,
    alcanzaAire: !0
  },
  indicator: ballGuide(PROFILE)
};
