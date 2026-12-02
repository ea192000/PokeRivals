import { e5_sfang as reglas, uo as cuerpo } from "/js/rules/regions.js";
import { f as texturasDe, t as texturas } from "/js/game/textures.js";
import { o as n, s as r } from "/js/game/indicator-shapes.js";
import { r as alcance } from "/js/rules/bite-rule.js";
import { t as Boca } from "/js/effects/crunch-shared.js";
import { n as mordisco, t as lanzar } from "/js/rules/fang-rule.js";

// Super Fang: Hyper Fang's mouth, bigger and with a long warning (cargaMordida in the
// rules). Right before biting its eyes glow. Takes half of the rival's remaining
// HP (danoFijo `mitadVida` in mordidaRegla-*.js).
var paleta = {
    palette: {
      smoke: [96 / 255, 64 / 255, 52 / 255],
      smokeLight: [190 / 255, 150 / 255, 120 / 255],
      boneDark: [.72, .62, .46],
      bone: [1, .96, .84],
      glow: [1, .9, .6],
      bocaNegra: 0
    },
    humo: { black: 7350848, dark: 10508352, grey: 13945256, cold: 16772812 },
    lanzador: 13945256,
    mordido: 16772812,
    pantalla: 16773336,
    tamano: .7,
    sombra: 0,
    destello: .24
  },
  ANTES = .18;

// The eyes' glow: two short flashes over the biter's face
class Ojos {
  constructor(ctx, caster, cuando) {
    this.ctx = ctx;
    this.caster = caster;
    this.cuando = Math.max(0, cuando);
    this.t = 0;
    this.golpes = caster.hitsTaken;
  }
  update(dt) {
    this.t += dt;
    let c = this.caster;
    if (!c.isAlive || c.hitsTaken > this.golpes) return !0;
    if (this.t < this.cuando) return !1;
    let tx = texturas(),
      s = c.depthScale ?? 1,
      p = c.spriteScreenCenter,
      lado = c.renderScale?.x < 0 ? -1 : 1;
    for (let i of [-1, 1]) {
      let x = p.x + lado * 6 * s + i * 4 * s,
        y = p.y - 6 * s;
      this.ctx.fx.particles.spawn({ texture: tx.glow, x, y, life: .2, scaleFrom: .12 * s, scaleTo: .4 * s, alphaFrom: 1, alphaTo: 0, tint: 16777147, blend: `add`, depthScale: s });
      this.ctx.fx.particles.spawn({ texture: tx.streak ?? tx.glow, x, y, life: .16, scaleFrom: .3 * s, scaleTo: .08 * s, alphaFrom: .9, alphaTo: 0, tint: 16777215, blend: `add`, depthScale: s });
    }
    return !0;
  }
  destroy() {}
}

var l = {
  ...mordisco,
  ...reglas,
  cast(e, t, n, i) {
    let ok = lanzar(e, t, n, i, t => e.fx.add(new Boca(e, t, paleta)));
    ok && (t.allowMoveWhileLocked = !1, t.speedFactor = 1);
    return ok && e.fx.add(new Ojos(e, t, (n.cargaMordida ?? .45) - ANTES)), ok
  },
  indicator: {
    draw(e, { caster: a, move: o, toCursor: s }) {
      let c = alcance(texturasDe(o)),
        l = n(o.radio ?? 16);
      e.flatLane(a.pos, s, c, l), e.target({ x: a.x + s.x * c, z: a.z + s.z * c }, s, l, { gap: 0, fill: .22 }), e.feetRing(a, s)
    },
    wouldHit(i) {
      let a = (i.move.radio ?? 16) + cuerpo.bodyRadius;
      return r(i, `melee`, i.caster.pos, i.toCursor, alcance(texturasDe(i.move)), () => a)
    }
  }
};
export { l as default };
