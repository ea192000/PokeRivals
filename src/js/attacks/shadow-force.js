/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { $a as e, eo as t, prShadowForce as n } from "/js/rules/regions.js";
import { ja as r, uo as i } from "/js/rules/regions.js";
import { a, gt as o, n as s, o as c, t as l } from "/js/game/curves.js";
import { t as u } from "/js/game/textures.js";
import { t as d } from "/js/effects/range.js";
import { r as f } from "/js/game/indicator-shapes.js";
import { t as p } from "/js/game/visual-random.js";
import { n as m } from "/js/engine/color-mix.js";
import { i as h } from "/js/effects/beam-shared.js";
import { t as g } from "/js/rules/rule-visual.js";
import { n as _, t as v } from "/js/effects/power-light.js";
import { i as y, n as b, r as x, t as S } from "/js/effects/dark-fist.js";
import { n as C, r as w, t as T } from "/js/effects/shadow-force-art.js";
import { a as E, i as D, r as O, t as k } from "/js/rules/phantom-force-rule.js";
var A = {
    aviso: O.aviso,
    sombra: 1.2,
    oculto: .6,
    zarpazo: .2,
    golpeEn: .07,
    empuje: 44,
    aturdimiento: .38,
    recuperaGolpe: .24,
    recuperaFallo: .5
  },
  j = {
    purpura: 6958760,
    lila: 13152511,
    hondo: 2757184,
    golpeado: 3811922
  },
  M = {
    sinkY: .3,
    sinkX: 1.4,
    portal: 30,
    cierra: .45,
    altoGrieta: 2.8,
    anchoGrieta: .42,
    inclina: .38,
    cierraGrieta: .32,
    barre: .14,
    seDeshace: .3,
    largoTajo: 2.6,
    humo: 26
  },
  N = class extends g {
    portal = this.pieza(new C);
    marca = this.pieza(new C);
    grieta = this.pieza(new T);
    tajo = this.pieza(new w);
    luz;
    seFueEn = -1;
    grietaEn = -1;
    salioEn = -1;
    terminoEn = -1;
    cierraEn = -1;
    acc = 0;
    constructor(e, t) {
      super(e, t), this.luz = this.pieza(new _(e, t.caster, {
        halo: j.purpura,
        nucleo: j.lila,
        sombra: 328200
      }, v.casi)), e.fx.floor.addChild(this.portal.mesh, this.marca.mesh), e.fx.world.addChild(this.grieta.mesh, this.tajo.mesh)
    }
    alFase(e) {
      let t = this.caster;
      switch (e.nombre) {
        case `corta`: {
          this.luz.cortar();
          let e = t.feetScreenPoint;
          y(this.ctx.fx.particles, {
            x: e.x,
            y: e.y,
            escala: t.depthScale,
            cantidad: 10,
            dispersion: 34 * t.depthScale
          });
          return
        }
        case `sombra`: {
          this.seFueEn = this.time, this.hundir(1), this.luz.soltar();
          let e = t.feetScreenPoint;
          x(this.ctx.fx.particles, e.x, e.y, t.depthScale, 10, 36 * t.depthScale), t.container.visible = !1, this.ctx.fx.flash(0, .22, .12);
          return
        }
        case `grieta`:
          this.grietaEn = this.time, this.ctx.fx.shake(2.5, .12);
          return;
        case `zarpazo`:
          this.salioEn = this.time, this.cierraEn = this.time, t.container.visible = !0, t.reproject(), this.hundir(.6), this.ctx.fx.flash(0, .3, .12);
          return;
        case `golpe`:
          e.a && e.a.flashTint(j.golpeado, .3);
          return;
        case `estalla`:
          this.estallar();
          return;
        case `suelta`:
        case `vuelve`:
          this.restaurar(), this.terminoEn < 0 && (this.terminoEn = this.time), this.cierraEn < 0 && (this.cierraEn = this.time);
          return;
        default:
          return
      }
    }
    dibujar(e) {
      if (this.caster.isRetired) return !0;
      let t = this.luz.update(e),
        n = this.regla,
        r = this.ctx.fx.camX,
        i = M;
      if (n.fase === `aviso`) {
        let e = l(n.t / A.aviso);
        this.luz.cargar(.4 + .6 * e), this.hundir(s(e) * .6 + .4 * e), this.portal.draw(this.caster.pos, i.portal, r, {
          time: this.time,
          power: 1,
          open: Math.max(.05, a(e, 1.4)),
          mark: 0
        });
        let t = this.caster.feetScreenPoint;
        Math.random() < .6 && x(this.ctx.fx.particles, t.x, t.y, this.caster.depthScale, 1, 40 * this.caster.depthScale)
      } else if (this.seFueEn >= 0) {
        let e = l((this.time - this.seFueEn) / i.cierra);
        this.portal.draw(n.origen, i.portal, r, {
          time: this.time,
          power: 1 - e,
          open: 1 - s(e),
          mark: 0
        })
      } else this.portal.hide();
      this.salioEn >= 0 && this.terminoEn < 0 && this.hundir(.6 * (1 - c(l((this.time - this.salioEn) / .14)))), this.dibujarGrieta(e);
      let o = this.dibujarTajo();
      return this.terminoEn >= 0 && this.time - this.terminoEn > .1 && n.fase === `done` && !o && !t && this.grieta.mesh.visible === !1 && (this.seFueEn < 0 || this.time - this.seFueEn > i.cierra)
    }
    dibujarGrieta(e) {
      let t = M;
      if (this.grietaEn < 0) {
        this.grieta.hide(), this.marca.hide();
        return
      }
      let n = this.regla,
        i = Math.max(.05, A.sombra - (A.oculto ?? 0)),
        a = c(l((this.time - this.grietaEn) / i)),
        o = this.cierraEn >= 0 ? l((this.time - this.cierraEn) / t.cierraGrieta) : 0,
        s = r(n.llegada.x, n.llegada.z, this.ctx.fx.camX),
        u = h(this.caster) * t.altoGrieta * s.scale,
        d = n.dir.x >= 0 ? 1 : -1;
      this.grieta.draw(s.sx, s.sy + 4 * s.scale, u, u * t.anchoGrieta, -d * t.inclina, {
        time: this.time,
        open: Math.max(.02, a * (1 - o)),
        alpha: 1 - o * o
      });
      let f = this.cierraEn >= 0 ? 1 - l((this.time - this.cierraEn) / .25) : .35 + .65 * a;
      if (this.marca.draw(n.punto, n.radio, this.ctx.fx.camX, {
          time: this.time,
          power: .8 * f,
          open: .35 * a,
          mark: f
        }), !(o >= 1))
        for (this.acc += e * t.humo * (1 - o); this.acc >= 1;) {
          --this.acc;
          let e = s.sy - p(.1, .9) * u;
          y(this.ctx.fx.particles, {
            x: s.sx,
            y: e,
            escala: s.scale,
            cantidad: 1,
            dispersion: u * .25,
            dirX: d,
            dirY: 0,
            tamano: 1.2
          })
        }
    }
    dibujarTajo() {
      let e = M;
      if (this.salioEn < 0) return this.tajo.hide(), !1;
      let t = this.time - this.salioEn,
        n = l(t / e.barre),
        i = l((t - e.barre) / e.seDeshace);
      if (i >= 1) return this.tajo.hide(), !1;
      let a = this.regla,
        o = this.ctx.fx.camX,
        s = r(a.punto.x, a.punto.z, o),
        c = r(a.llegada.x, a.llegada.z, o),
        u = Math.abs(r(a.punto.x + 10, a.punto.z, o).sx - s.sx) / 10,
        d = s.sx - c.sx,
        f = s.sy - c.sy,
        p = Math.hypot(d, f) || 1;
      d /= p, f /= p;
      let m = -f,
        g = d,
        _ = h(this.caster) * s.scale * .6,
        v = a.radio * e.largoTajo * u;
      return this.tajo.draw(s.sx, s.sy - _, m * .8 + d * .2, g * .8 + f * .2, v, v * .75, {
        time: this.time,
        k: n,
        alpha: 1 - i * i
      }), this.tajo.mesh.zIndex = 1e6, !0
    }
    estallar() {
      let e = this.regla,
        t = this.ctx.fx.camX,
        n = r(e.punto.x, e.punto.z, t),
        i = n.scale,
        a = h(this.caster) * i * .6;
      this.luz.impactar(e.punto, a / Math.max(.01, i), e.pego), b(this.ctx.fx.particles, n.sx, n.sy - a, i, e.radio * .8 * i, 0, -1, e.pego ? 1 : .6), this.ctx.fx.particles.burst(e.pego ? 22 : 12, () => {
        let e = p(0, Math.PI * 2),
          t = p(80, 220) * i;
        return {
          texture: u().puff,
          x: n.sx,
          y: n.sy - a,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t * .6 - 30 * i,
          drag: 2.4,
          life: p(.4, .7),
          scaleFrom: .14 * i,
          scaleTo: .36 * i,
          alphaFrom: .75,
          alphaTo: 0,
          tint: Math.random() < .5 ? j.hondo : S.smoke,
          rotation: p(0, 6.28),
          rotationSpeed: p(-2, 2),
          depthScale: i
        }
      }), e.pego ? (this.ctx.fx.shake(13, .32), this.ctx.fx.flash(0, .34, .2)) : this.ctx.fx.shake(7, .18)
    }
    hundir(e) {
      let t = l(e),
        n = M;
      this.caster.setSquash(1 - (1 - n.sinkY) * t, 1 + (n.sinkX - 1) * t), this.caster.flashTint(m(16777215, S.sunk, t), t > .01 ? .05 : 0)
    }
    restaurar() {
      let e = this.caster;
      e.isRetired || (e.container.visible = !0, this.hundir(0))
    }
  };

function P(e, t, n, r, i) {
  let a = new k(e, t, n, r, A);
  return i?.(a), o(e).add(a), !0
}
var F = {
  ...n,
  cast: (e, t, n, r) => P(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= d(e) && t >= 50
  }
};

function I(n) {
  return t(e(n.ctx), D(n.caster.pos, n.cursor, d(n.move), n.facing), i.bodyRadius)
}
var L = {
  ...F,
  cast: (e, t, n, r) => P(e, t, n, r, t => e.fx.add(new N(e, t))),
  indicator: {
    draw(n, r) {
      let a = I(r);
      n.rangeCircle(r.caster.pos, d(r.move)), n.target(a, r.toCursor, r.move.radio ?? 44, {
        gap: 0,
        fill: .22
      });
      let o = t(e(r.ctx), E(r.caster.pos, a, r.facing), i.bodyRadius);
      n.target(o, r.toCursor, i.bodyRadius * .6, {
        gap: 0,
        fill: .12
      }), n.feetRing(r.caster, r.toCursor)
    },
    wouldHit: e => f(e, `melee`, I(e), e.move.radio ?? 44)
  }
};
export {
  L as
  default
};
