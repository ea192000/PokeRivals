// Pika Papow: Thunderbolt's lightning, between it and Thunder in circle, warning, push and thickness. At once in the
// rain, like them. Its power is the friendship (effects/move-types.js). It is drawn with Thunder's cloud, smaller and
// higher, and three bolts out of it: the central one is the hit, the two at the sides are only for show and come down
// one after the other, a moment later
import { azarConSemilla as seeded } from "/js/arenas/common/pixels.js";
import { prPikaPapow as rules, ja as project } from "/js/rules/regions.js";
import { t as clamp } from "/js/game/curves.js";
import { t as textures } from "/js/game/textures.js";
import { o as boltPath } from "/js/game/lightning-path.js";
import { t as Bolt } from "/js/game/thunder-shaders.js";
import { a as pace, c as glow, i as strikeAt, l as strokes, s as descent, u as lastStroke } from "/js/effects/thunder-shared.js";
import { StormCloud } from "/js/attacks/thunder.js";
import { BoltDrawing, lightning } from "/js/attacks/thunderbolt.js";

// On the screen. y: its middle; base: where the bolts come out; room: what it takes past the circle; tall: of its width;
// gathers: of the warning; stays and fades: seconds after the hit
const CLOUD = { y: 46, base: 68, room: 85, min: 100, max: 225, tall: .34, minTall: 48, gathers: .75, stays: .6, fades: .7 };
// Where each one falls, in radiuses from the hit (always inside the circle), and how much later than the hit
const SIDES = [{ x: -.56, z: -.22, late: .16 }, { x: .56, z: .22, late: .34 }];
// from: where they come out, in halves of the cloud; thin: of the central one
const SIDE = { from: .36, thin: .6, thick: { leader: 13, stroke: 30 }, core: .13, body: .3 };

class PikaPapowDrawing extends BoltDrawing {
  topY = CLOUD.base;
  lit = 0;
  litAt = { x: 0, y: 0 };
  constructor(ctx, rule) {
    super(ctx, rule);
    const { world, camX } = ctx.fx, at = project(this.target.x, this.target.z, camX);
    this.cloud = new StormCloud;
    this.sides = SIDES.map(side => {
      const x = this.target.x + side.x * this.radio, z = this.target.z + side.z * this.radio, land = project(x, z, camX);
      const { tronco, ramas } = boltPath(seeded(Math.floor(this.rng() * 1e9)));
      // Leans the whole bolt so that it comes out of its side of the cloud
      const out = this.cloudX(at) + Math.sign(side.x) * SIDE.from * this.cloudHalf(at);
      const lean = (out - land.sx) / this.heightOf(land) - tronco.points[0].x;
      const parts = [tronco, ...ramas.filter(part => part.nivel === 1)].map(part => ({ ...part, points: part.points.map(p => ({ x: p.x - p.y * lean, y: p.y })) }));
      return { x, z, late: side.late, bolt: new Bolt(parts), strokes: strokes(this.rng), landed: !1 };
    });
    // Behind the central bolt
    let place = world.getChildIndex(this.branches.mesh);
    for (const { mesh } of [this.cloud, ...this.sides.map(side => side.bolt)]) world.addChildAt(mesh, place++);
  }
  heightOf(at) {
    return Math.max(40, at.sy - CLOUD.base);
  }
  cloudX(at) {
    return at.sx + this.topX * this.heightOf(at);
  }
  cloudHalf(at) {
    return Math.min(CLOUD.max, Math.max(CLOUD.min, (this.radio + CLOUD.room) * at.scale));
  }
  update(dt) {
    const done = super.update(dt);
    if (this.ahogada) return done;
    const since = this.regla.fase === `golpe` ? this.t - (this.regla.instantaneo ? 0 : strikeAt) : -1;
    this.drawCloud(dt, since);
    for (const side of this.sides) this.drawSide(side, since);
    return done;
  }
  destroy() {
    super.destroy();
    this.cloud.destroy();
    for (const side of this.sides) side.bolt.destroy();
  }
  // What stays of a bolt in the eye after its last stroke
  after(time, strokes) {
    return .8 * clamp(1 - (time - lastStroke(strokes)) / pace.persistencia);
  }
  // since: seconds after the hit, below 0 in the warning
  drawCloud(dt, since) {
    const at = project(this.target.x, this.target.z, this.ctx.fx.camX), halfW = this.cloudHalf(at);
    let gather = 1, alpha = 1;
    if (since < 0) {
      gather = 1 - (1 - clamp(this.t / strikeAt / CLOUD.gathers)) ** 2;
      this.lit = Math.max(0, this.lit - dt * 9);
      if (this.rng() < dt * (4 + 14 * gather)) this.lit = .5 + this.rng() * .6, this.litAt = { x: (this.rng() - .5) * 1.1, y: (this.rng() - .3) * .6 };
    } else {
      this.lit = Math.max(glow(since, this.golpes) * 1.6, .3 * this.after(since, this.golpes), ...this.sides.map(side => glow(since - side.late, side.strokes)));
      alpha = 1 - clamp((since - CLOUD.stays) / CLOUD.fades);
    }
    this.cloud.draw({
      x: this.cloudX(at), y: CLOUD.y, halfW, halfH: Math.max(CLOUD.minTall, halfW * CLOUD.tall),
      gather, lit: this.lit, litX: this.litAt.x, litY: this.litAt.y, time: this.t, alpha
    });
  }
  // Each one comes down in its own time
  drawSide(side, since) {
    const land = project(side.x, side.z, this.ctx.fx.camX), time = (since < 0 ? this.t - strikeAt : since) - side.late, hit = time >= 0;
    const stroke = hit ? .8 * glow(time, side.strokes) : 0;
    const down = hit ? 1 : .9 * descent(time + pace.lider);
    side.bolt.draw({
      x: land.sx, y: land.sy, height: this.heightOf(land), core: SIDE.core, body: SIDE.body,
      half: (SIDE.thick.leader + (SIDE.thick.stroke - SIDE.thick.leader) * Math.min(1, stroke * 1.4)) * land.scale * this.thick * SIDE.thin,
      progress: down, leader: hit ? 0 : .6 + .2 * this.rng(), stroke, after: hit ? this.after(time, side.strokes) : 0
    });
    if (hit && !side.landed) side.landed = !0, this.burstSparks(land, .35);
  }
  // The cloud has its own light
  placeCloudGlow() {
    this.cloudGlow.visible = !1;
  }
  emitCloud(dt, at, height, rate) {
    const x = this.cloudX(at), s = at.scale;
    for (this.acc.cloud += dt * 22 * rate; this.acc.cloud >= 1; this.acc.cloud--) {
      const side = Math.random() < .5 ? -1 : 1, from = side * this.cloudHalf(at) * (.9 + Math.random() * .5), life = .7 + Math.random() * .3;
      this.ctx.fx.smoke.spawn({
        texture: textures().puff, x: x + from, y: CLOUD.y - 14 + Math.random() * 30, vx: -from / life * .8, vy: (Math.random() - .5) * 10, drag: .4, life,
        scaleFrom: .4 * s, scaleTo: .85 * s, alphaFrom: .5, alphaTo: 0, tint: 0x1d2030, rotation: Math.random() * 6.28, rotationSpeed: side * 1.4, depthScale: s
      });
    }
  }
}

export default lightning(rules, { warning: rules.rules.avisoSegundos, push: 18, stun: .33, thick: 1.3, drawing: PikaPapowDrawing });
