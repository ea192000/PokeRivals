import { e2_fang as reglas, uo as cuerpo } from "/js/rules/regions.js";
import { f as texturas } from "/js/game/textures.js";
import { o as n, s as r } from "/js/game/indicator-shapes.js";
import { r as alcance } from "/js/rules/bite-rule.js";
import { t as Boca } from "/js/effects/crunch-shared.js";
import { n as mordisco, t as lanzar } from "/js/rules/fang-rule.js";

var normal = {
  palette: {
    smoke: [112 / 255, 64 / 255, 40 / 255],
    smokeLight: [196 / 255, 128 / 255, 78 / 255],
    boneDark: [.7, .58, .4],
    bone: [.98, .92, .78],
    glow: [1, .78, .46],
    bocaNegra: 0
  },
  humo: {
    black: 10053120,
    dark: 12622848,
    grey: 14524638,
    cold: 16764032
  },
  lanzador: 14524638,
  mordido: 16764032,
  pantalla: 16767158,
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
