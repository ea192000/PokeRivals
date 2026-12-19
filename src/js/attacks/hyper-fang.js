import { e2_fang as reglas, uo as cuerpo } from "/js/rules/regions.js";
import { f as texturas } from "/js/game/textures.js";
import { o as n, s as r } from "/js/game/indicator-shapes.js";
import { r as alcance } from "/js/rules/bite-rule.js";
import { t as Boca } from "/js/effects/crunch-shared.js";
import { n as mordisco, t as lanzar } from "/js/rules/fang-rule.js";

// Normal type: the same colors as Super Fang (not the brown of the ground ones)
var normal = {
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
  tamano: .55,
  sombra: 0,
  destello: .18
};

var l = {
  ...mordisco,
  ...reglas,
  cast(e, t, n, r) {
    let ok = lanzar(e, t, n, r, t => e.fx.add(new Boca(e, t, normal)));
    // Still while charging: the bite family lets you walk, this one does not
    return ok && (t.allowMoveWhileLocked = !1, t.speedFactor = 1), ok
  },
  indicator: {
    draw(e, {
      caster: a,
      move: o,
      toCursor: s
    }) {
      let c = alcance(texturas(o)),
        l = n(o.radio ?? 16);
      e.flatLane(a.pos, s, c, l), e.target({
        x: a.x + s.x * c,
        z: a.z + s.z * c
      }, s, l, {
        gap: 0,
        fill: .22
      }), e.feetRing(a, s)
    },
    wouldHit(i) {
      let a = (i.move.radio ?? 16) + cuerpo.bodyRadius;
      return r(i, `melee`, i.caster.pos, i.toCursor, alcance(texturas(i.move)), () => a)
    }
  }
};
export { l as default };
