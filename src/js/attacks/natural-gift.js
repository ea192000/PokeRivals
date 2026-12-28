// Natural Gift: Hidden Power's shot, but with spheres of light: they float around the body, fly one after another and
// scatter. Its type and its power come from the berry the fighter holds, which it does not spend (battle-passives.js
// naturalGift, read by effects/move-types.js)
import { Pi as windups, prNaturalGift as card } from "/js/rules/regions.js";
import { c as lerp, gt as processes, o as easeOut, t as clamp } from "/js/game/curves.js";
import { k as aimFor } from "/js/rules/rules.js";
import { f as reach } from "/js/game/textures.js";
import { BALL, EnergyBall } from "/js/effects/ball-art.js";
import { t as EnergyOrb } from "/js/effects/energy-orb.js";
import { n as StraightRule, t as straightAim } from "/js/effects/orb.js";
import { n as eased, r as toScreen } from "/js/effects/orb-shared.js";
import { typeTones } from "/js/attacks/hidden-power.js";

const PROFILE = { carga: windups.corto, giroMax: 8, mano: 14, empuje: 16, aturdimiento: .16, poseCarga: [`Charge`, `Shoot`, `Attack`], poseSuelta: [`Shoot`, `Attack`] },
  // The first sphere is the shot; these float with it. ring: around the body; gap and float: behind the first
  SPHERES = { count: 5, size: .66, ring: 26, gap: 11, float: 7 },
  COMES_DOWN = 100;

class Straight extends StraightRule {
  golpeados = [];
  alPegar(foe) {
    this.golpeados.push(foe)
  }
}

class LightSpheres extends EnergyBall {
  turn = Math.random() * 6.28;
  constructor(ctx, rule) {
    super(ctx, rule, { tones: typeTones[rule.move.tipo] ?? typeTones.normal, size: rule.radio * 1.5, blast: rule.radio * 2.6 });
    let { luz, medio } = this.tones;
    this.floating = Array.from({ length: SPHERES.count }, () => this.pieza(new EnergyOrb({ core: 16777215, body: medio, halo: luz, veins: .25 })));
    ctx.fx.world.addChild(...this.floating.map(orb => orb.mesh)), this.caster.flashTint(medio, PROFILE.carga)
  }
  // The straight rule calls its moments by other names
  alFase(e) {
    super.alFase({ ...e, nombre: { travel: `vuelo`, golpe: `estalla`, disipa: `estalla` }[e.nombre] ?? e.nombre })
  }
  flown() {
    let { pos, origen } = this.regla;
    return Math.hypot(pos.x - origen.x, pos.z - origen.z)
  }
  // It comes down to the rival's height in its first steps (from a Dynamaxed body it leaves high)
  flying() {
    let { pos } = this.regla;
    return { ...toScreen(this.ctx.fx.camX, pos, lerp(this.leaves, BALL.height, eased(this.flown(), COMES_DOWN))), dir: this.onScreen(pos), z: pos.z }
  }
  ball(p, grow, alpha) {
    super.ball(p, grow, alpha);
    this.phase === `gather` ? this.around(p, grow) : this.behind(p)
  }
  // They turn around the body, floating, and join the first one in its hands
  around(p, grow) {
    let c = this.caster, s = c.depthScale || 1, body = c.bodyScreenPoint, join = clamp((grow - .3) / .7) ** 3;
    this.floating.forEach((orb, i) => {
      let a = this.spin * 2.6 + i / SPHERES.count * Math.PI * 2, near = Math.sin(a), float = Math.sin(this.time * 8 + i * 2) * 5;
      this.sphere(orb, lerp(body.x + Math.cos(a) * SPHERES.ring * s, p.x, join), lerp(body.y + (near * SPHERES.ring * .42 + float) * s, p.y, join), p.scale * grow, 1, -c.z + near * .01)
    })
  }
  // One after another behind the first, up and down around its line
  behind(p) {
    let s = p.scale, { x, y } = p.dir, far = this.flown();
    this.floating.forEach((orb, i) => {
      let back = Math.min((i + 1) * SPHERES.gap, far) * s, side = Math.sin(this.time * 11 - i * 1.7) * SPHERES.float * Math.min(1, back / 20) * s;
      this.sphere(orb, p.x - x * back - y * side, p.y - y * back + x * side, s * (1 - i * .08), 1, -p.z + .005 - i * .001)
    })
  }
  sphere(orb, x, y, scale, power, zIndex) {
    orb.draw({ x, y, radius: this.size * SPHERES.size * scale, power, trail: 0, backX: -1, backY: 0, burst: 0, stretch: 0, squash: 1, time: this.time }), orb.mesh.zIndex = zIndex
  }
  // The first one opens in a ring; the others scatter and go up, floating, until they go out
  burst(t) {
    let p = toScreen(this.ctx.fx.camX, this.center, this.height), k = clamp(t / .6), open = easeOut(k);
    this.floating.forEach((orb, i) => {
      let a = this.turn + i / SPHERES.count * Math.PI * 2, r = this.blast * (.3 + .9 * open) * p.scale, float = Math.sin(t * 9 + i * 2) * 3 - 16 * k * k;
      this.sphere(orb, p.x + Math.cos(a) * r, p.y + Math.sin(a) * r * .6 + float * p.scale, p.scale * (1 - .4 * k), 1 - k * k, -this.center.z + .012)
    });
    return super.burst(t)
  }
}

export default {
  ...card,
  cast(ctx, caster, move, aim) {
    // It hits with the type and the power it came out with
    let fixed = { ...move }, rule = new Straight(ctx, caster, fixed, aimFor(ctx, caster, fixed, aim), PROFILE);
    processes(ctx).add(rule), ctx.fx.add(new LightSpheres(ctx, rule));
    return !0
  },
  bot: {
    wants: (move, { d }) => d <= reach(move) * .9,
    alcanzaAire: !0
  },
  indicator: straightAim
};
