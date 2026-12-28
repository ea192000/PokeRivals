// What the balls thrown to a point share (Weather Ball, Tera Blast; their rule is orb-to-point-rule.js): gathering in the
// hands, the flight, the burst and going out. Each one draws its ball and its burst. Also their aim, with the width of
// each ball (ballProfile, ballGuide)
import { ja as project, zi as distance, Mi as toTheWall, Ni as firstTouched, uo as body } from "/js/rules/regions.js";
import { c as lerp, l as ramp, o as easeOut, t as clamp } from "/js/game/curves.js";
import { t as textures, f as reach, p as towards } from "/js/game/textures.js";
import { o as laneWidth, r as inReach, s as onTheWay } from "/js/game/indicator-shapes.js";
import { n as pick, t as range } from "/js/game/visual-random.js";
import { i as bodyHeight } from "/js/effects/beam-shared.js";
import { n as eased, r as toScreen } from "/js/effects/orb-shared.js";
import { a as landing, o as CAST, r as FOCUS } from "/js/rules/orb-to-point-rule.js";
import { t as RuleVisual } from "/js/rules/rule-visual.js";
import { t as EnergyOrb } from "/js/effects/energy-orb.js";
import { t as ringFlash } from "/js/effects/shot-particles.js";

export const BALL = { size: 20, ahead: 20, height: 18, fade: .22 };

// Focus Blast's cast with the attack's own ball (what it touches on its way), push and stun. It explodes centred on the
// body it touches (the drawing and the hit area match), and that body is pushed the way the ball came
export const ballProfile = (radius, push, stun) => ({
  ...FOCUS, alCuerpo: !0, pushFromBall: !0, radioOrbe: radius, empuje: push, aturdimiento: stun,
  choque: (from, dir, step, foes, bodyRadius) => firstTouched(from, dir, step, foes, radius, bodyRadius)
});

// The guide on the floor (the ball's lane and the burst where it lands) and what it would hit
export function ballGuide({ contacto, minimo, radioOrbe }) {
  let flight = ({ caster, move, cursor, toCursor }) => {
    let from = caster.pos, far = reach(move), to = landing(from, cursor, far, toCursor, minimo), dir = towards(from, to, toCursor),
      length = Math.min(distance(from, to), toTheWall(from, dir, far, caster.mapa));
    return { from, dir, length, center: { x: from.x + dir.x * length, z: from.z + dir.z * length } }
  };
  return {
    draw(guide, e) {
      let { from, dir, length, center } = flight(e);
      guide.arrow(from, dir, length, laneWidth(radioOrbe)), guide.target(center, dir, e.move.radio, { gap: 0, fill: .24 })
    },
    wouldHit(e) {
      let { from, dir, length, center } = flight(e);
      return onTheWay(e, contacto, from, dir, length, () => radioOrbe + body.bodyRadius) || inReach(e, contacto, center, e.move.radio)
    }
  }
}

// look: { tints, flash, mote, bit, blend, falls } (its sparks or drops)
export class BallArt extends RuleVisual {
  phase = `gather`;
  since = 0;
  leaves = 30;
  acc = 0;
  spin = Math.random() * 6.28;
  center = { x: 0, z: 0 };
  height = BALL.height;
  constructor(ctx, rule, size = BALL.size) {
    super(ctx, rule), this.size = size
  }
  alFase({ nombre, en, a }) {
    nombre === `vuelo` ? this.launch() : nombre === `estalla` ? this.explode(en, a) : nombre === `apaga` ? this.go(`out`) : nombre === `ahogo` && (this.puff(this.inHands(), .6), this.go(`end`))
  }
  go(phase) {
    this.phase = phase, this.since = 0
  }
  dibujar(dt) {
    this.since += dt, this.spin += dt * (this.phase === `flight` ? 9 : 3);
    if (this.phase === `gather`) {
      let k = ramp(this.regla.t, 0, CAST.carga), p = this.inHands();
      return this.ball(p, .3 + .7 * easeOut(k), 1), this.gather(dt, p, k), !1
    }
    if (this.phase === `flight`) {
      let p = this.flying();
      return this.ball(p, 1, 1), this.trail(dt, p), !1
    }
    if (this.phase === `burst`) return this.burst(this.since, dt);
    if (this.phase === `out`) {
      let k = clamp(this.since / BALL.fade);
      return this.ball(this.flying(), 1 - .6 * k, 1 - k), k >= 1
    }
    return !0
  }
  // On the screen, in front of its hands (Focus Blast's place). In a Dynamaxed body too it has the size it flies with
  inHands() {
    let c = this.caster, s = c.depthScale || 1, body = c.bodyScreenPoint, d = this.onScreen(c.pos);
    return { x: body.x + d.x * BALL.ahead * s, y: body.y + d.y * BALL.ahead * s * .6 - 4 * s, scale: project(c.x, c.z, this.ctx.fx.camX).scale, dir: d, z: c.z }
  }
  flying() {
    let r = this.regla, at = r.at(r.recorrido);
    return { ...toScreen(this.ctx.fx.camX, at, lerp(this.leaves, BALL.height, eased(r.recorrido, r.largo))), dir: this.onScreen(at), z: at.z }
  }
  // Which way it flies, seen on the screen from a point of the floor
  onScreen(at) {
    let { dir } = this.regla, camX = this.ctx.fx.camX, a = project(at.x, at.z, camX), b = project(at.x + dir.x * 20, at.z + dir.z * 20, camX),
      l = Math.hypot(b.sx - a.sx, b.sy - a.sy) || 1;
    return { x: (b.sx - a.sx) / l, y: (b.sy - a.sy) / l }
  }
  // Its own things that go in pieces (drops, dust, sparks): `rate` per second
  every(dt, rate, make) {
    for (this.acc += dt * rate; this.acc >= 1;) --this.acc, make()
  }
  gather(dt, p, k) {
    let t = textures(), fx = this.ctx.fx, s = p.scale;
    this.every(dt, 70 + 60 * k, () => {
      let a = range(0, 6.28), r = range(34, 58) * s, life = range(.18, .26);
      fx.particles.spawn({
        texture: t[this.look.mote], x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r * .8, vx: -Math.cos(a) * r / life, vy: -Math.sin(a) * r * .8 / life,
        life, scaleFrom: .05 * s, scaleTo: .1 * s, alphaFrom: .4, alphaTo: 1, tint: pick(this.look.tints), blend: this.look.blend, depthScale: s
      })
    })
  }
  launch() {
    let p = this.inHands(), { origen } = this.regla;
    this.leaves = (project(origen.x, origen.z, this.ctx.fx.camX).sy - p.y) / p.scale, this.go(`flight`), this.ctx.fx.shake(3, .12), this.puff(p, .6)
  }
  explode(at, body) {
    let r = this.regla, hit = r.golpeados.length > 0;
    this.go(`burst`), this.center = at, this.height = body ? bodyHeight(body) : BALL.height;
    for (let foe of r.golpeados) foe.flashTint(this.look.flash, .18);
    this.ctx.fx.flash(this.look.flash, hit ? .18 : .1, .14), this.ctx.fx.shake(hit ? r.fuerte ? 11 : 8 : 5, .28);
    this.hideBall(), this.open(toScreen(this.ctx.fx.camX, at, this.height), hit ? 1 : .7)
  }
  // Sparks or drops of its colour that jump out of a point
  puff(p, k) {
    let t = textures(), s = p.scale;
    this.ctx.fx.particles.burst(Math.round(26 * k), () => {
      let a = range(0, 6.28), v = range(120, 320) * s * k;
      return {
        texture: t[this.look.bit], x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .7 - 60 * s * k, gravity: this.look.falls * s, drag: 1.6,
        life: range(.3, .6), scaleFrom: range(.12, .22) * s, scaleTo: .03 * s, alphaFrom: 1, alphaTo: 0, tint: pick(this.look.tints),
        blend: this.look.blend, faceVelocity: !0, stretch: 1.4, depthScale: s
      }
    })
  }
}

// A sphere of energy that opens into a ring. tones: its light and its body ({ luz, medio }); blast: radius of the burst
export class EnergyBall extends BallArt {
  constructor(ctx, rule, { tones, size = BALL.size, blast = rule.radio, blend = `normal` }) {
    super(ctx, rule, size);
    let { luz, medio } = this.tones = tones;
    this.look = { tints: [16777215, luz, luz, medio], flash: luz, mote: `disc`, bit: `streak`, blend, falls: 0 }, this.blast = blast;
    this.orb = this.pieza(new EnergyOrb({ core: 16777215, body: medio, halo: luz, veins: .8 }));
    this.light = this.pieza(new EnergyOrb({ core: luz, body: medio, halo: luz, veins: .2 }));
    ctx.fx.floor.addChild(this.light.mesh), ctx.fx.world.addChild(this.orb.mesh)
  }
  ball(p, grow, alpha) {
    this.orb.draw({
      x: p.x, y: p.y, radius: this.size * p.scale * grow, power: alpha, trail: this.phase === `flight` ? 1 : 0, backX: -p.dir.x, backY: -p.dir.y,
      burst: 0, stretch: 0, squash: 1, time: this.time
    }), this.orb.mesh.zIndex = -p.z + .01
  }
  hideBall() {}
  trail(dt, p) {
    let t = textures(), s = p.scale, r = this.size * .45 * s;
    this.every(dt, 60, () => this.ctx.fx.particles.spawn({
      texture: t.disc, x: p.x + range(-r, r), y: p.y + range(-r, r), vx: range(-15, 15) * s, vy: -range(8, 30) * s, drag: 1.2, life: range(.3, .5),
      scaleFrom: .05 * s, scaleTo: .01 * s, alphaFrom: .9, alphaTo: 0, tint: pick(this.look.tints), blend: this.look.blend, depthScale: s
    }))
  }
  open(p, k) {
    let { luz } = this.tones, normal = this.look.blend === `normal`;
    this.puff(p, k), ringFlash(this.ctx.fx, p.x, p.y, p.scale, { vida: .3, desde: .3, hasta: this.blast * 2.2 / 128, alfa: .8 * k, tinte: luz, normal })
  }
  burst(t) {
    let { camX } = this.ctx.fx, p = toScreen(camX, this.center, this.height), f = toScreen(camX, this.center, 0), fade = clamp(t / .6);
    this.orb.draw({ x: p.x, y: p.y, radius: this.blast * .6 * p.scale, power: 1, trail: 0, backX: -1, backY: 0, burst: Math.max(.02, easeOut(clamp(t / .45))), stretch: 0, squash: 1, time: this.time });
    this.orb.mesh.zIndex = -this.center.z + .01;
    this.light.draw({ x: f.x, y: f.y, radius: this.blast * f.scale, power: 1 - fade, trail: 0, backX: -1, backY: 0, burst: 0, stretch: 0, squash: .42, time: this.time });
    return fade >= 1
  }
}
