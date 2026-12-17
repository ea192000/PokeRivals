import { azarConSemilla as c } from "/js/arenas/common/pixels.js";
import {
  $a as e,
  Pi as t,
  T as n,
  Ua as r,
  no as i,
  uo as a
} from "/js/rules/regions.js";
import {
  gt as o,
  o as s,
  t as l
} from "/js/game/curves.js";
import {
  l as u
} from "/js/engine/filter.js";
import {
  f as d
} from "/js/game/textures.js";
import {
  O as f,
  k as p
} from "/js/rules/rules.js";
import {
  t as m
} from "/js/game/visual-random.js";
import "/js/game/lightning-path.js";
import {
  t as h
} from "/js/game/afterimage.js";
import {
  n as g
} from "/js/game/electric-arcs.js";
import {
  i as _
} from "/js/effects/beam-shared.js";
import {
  t as v
} from "/js/rules/rule-visual.js";
import {
  n as y,
  o as b
} from "/js/effects/shot-particles.js";
import {
  r as x
} from "/js/effects/orb-shared.js";
import {
  i as S,
  n as C,
  o as w,
  s as T,
  t as E
} from "/js/effects/electric-kit.js";
import {
  n as D,
  t as O
} from "/js/effects/orb.js";
import {
  t as k
} from "/js/effects/plasma-orb.js";
var A = {
  orbe: {
    carga: t.instantaneo,
    giroMax: 8,
    mano: 12,
    empuje: 14,
    aturdimiento: .16,
    poseCarga: [`Shock`, `Shoot`, `Attack`],
    poseSuelta: [`Shock`, `Shoot`, `Attack`]
  },
  saltoSiPego: 110,
  saltoSiErro: 60,
  duracionSalto: .22,
  invulnerable: .11
};

function j(e, t) {
  let n = t > 0 ? Math.min(1, Math.max(0, e / t)) : 1;
  return 1 - (1 - n) * (1 - n) * (1 - n)
}

function M(e) {
  return e ? A.saltoSiPego : A.saltoSiErro
}
var N = class extends D {
    saltoDesde = {
      x: 0,
      z: 0
    };
    saltoHasta = {
      x: 0,
      z: 0
    };
    golpesAlSaltar = 0;
    constructor(e, t, n, r) {
      super(e, t, n, r, A.orbe)
    }
    get soltarAlSalir() {
      return !1
    }
    despuesDelGolpe() {
      if (!this.caster.isAlive) return this.terminar();
      let t = e(this.ctx),
        n = M(this.pego);
      this.saltoDesde = {
        ...this.caster.pos
      };
      let o = r(t, {
        x: this.caster.x - this.dir.x * n,
        z: this.caster.z - this.dir.z * n
      });
      return this.saltoHasta = i(t, this.saltoDesde, o, a.bodyRadius), this.fase = `retreat`, this.tFase = 0, this.golpesAlSaltar = this.caster.hitsTaken, this.pego && this.caster.setInvulnerable(A.invulnerable), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      }), this.emitirFase(`salta`, {
        en: this.saltoHasta
      }), !1
    }
    retroceder() {
      if (!this.caster.isAlive || this.caster.hitsTaken > this.golpesAlSaltar) return this.emitirFase(`corta`, {
        en: this.caster.pos
      }), this.terminar();
      let e = j(this.tFase, A.duracionSalto);
      return this.caster.x = this.saltoDesde.x + (this.saltoHasta.x - this.saltoDesde.x) * e, this.caster.z = this.saltoDesde.z + (this.saltoHasta.z - this.saltoDesde.z) * e, e < 1 ? !1 : (this.emitirFase(`aterriza`, {
        en: this.caster.pos
      }), this.terminar())
    }
  },
  P = {
    salta: 30,
    cabeza: 7,
    tenso: .08,
    vuelve: .26,
    aterriza: .2,
    piso: 22,
    apagado: .16
  },
  F = {
    every: .028,
    life: .24,
    alpha: .5,
    maxGhosts: 7,
    tint: e => e % 2 == 0 ? C.yellow : C.glow,
    streak: C.yellow,
    blend: `normal`
  },
  I = class extends v {
    capa = new u;
    cabeza = this.pieza(new k);
    luz = this.pieza(y(C.glow, !1));
    boca = this.pieza(y(C.yellow, !1));
    arcos;
    copias;
    rng = c(Math.floor(Math.random() * 1e9));
    ultimo = {
      x: 0,
      y: 0,
      scale: 1
    };
    altura = 18;
    golpe = null;
    aterrizo = null;
    apagado = null;
    constructor(e, t) {
      super(e, t), this.arcos = new g(this.capa, 12), this.copias = new h(e, this.caster, F), this.pieza({
        destroy: () => {
          this.arcos.destroy(), this.capa.destroy(), this.copias.destroy()
        }
      }), e.fx.world.addChild(this.luz, this.boca, this.capa, this.cabeza.mesh), this.caster.flashTint(C.yellow, .16)
    }
    alFase(e) {
      let t = this.ctx.fx.camX;
      if (e.nombre === `travel`) this.altura = _(this.caster) * .85;
      else if (e.nombre === `golpe` || e.nombre === `disipa`) {
        let n = e.nombre === `golpe` && (e.dano ?? 0) > 0,
          r = e.en ?? this.regla.pos;
        this.golpe = {
          en: r,
          pego: n,
          t0: this.time,
          altura: e.a ? _(e.a) : this.altura
        }, this.cabeza.hide();
        let i = x(t, r, this.golpe.altura);
        e.a && n && e.a.flashTint(C.yellow, .22), this.ctx.fx.flash(C.flash, n ? .14 : .06, .1), this.ctx.fx.shake(n ? 3.4 : 1.4, .12), w(this.ctx, i.x, i.y, 10 * i.scale, i.scale, n ? 18 : 8, 1.1)
      } else if (e.nombre === `aterriza` || e.nombre === `corta`) {
        this.aterrizo = {
          t0: this.time,
          tramos: T(this.rng, this.caster.pos, 6, P.piso, 5, t)
        };
        let e = this.caster.feetScreenPoint;
        w(this.ctx, e.x, e.y, 10 * this.caster.depthScale, this.caster.depthScale, 10, .8)
      } else e.nombre === `ahogo` && (this.apagado = this.time)
    }
    dibujar(e) {
      this.arcos.begin(Math.floor(this.time * P.salta));
      let t = this.regla.fase === `retreat`;
      return this.copias.update(e, t), this.apagado === null ? this.golpe ? (this.descarga(t), this.terminado()) : (this.boca.visible = this.regla.fase !== `charge` || this.regla.t > .02, this.volando(), !1) : this.apagar()
    }
    enLaBoca() {
      return x(this.ctx.fx.camX, {
        x: this.caster.x + this.regla.dir.x * 6,
        z: this.caster.z + this.regla.dir.z * 6
      }, _(this.caster) * .85)
    }
    volando() {
      let e = this.ctx.fx.camX,
        t = this.enLaBoca(),
        n = x(e, this.regla.pos, this.regla.fase === `charge` ? _(this.caster) * .85 : this.altura),
        r = {
          x: this.ultimo.x - n.x,
          y: this.ultimo.y - n.y
        };
      this.ultimo = n;
      let i = P.cabeza * n.scale * (.92 + .1 * Math.sin(this.time * 47)),
        a = this.regla.fase === `charge`;
      if (this.cabeza.draw({
          x: n.x,
          y: n.y,
          radius: a ? i * .7 : i,
          power: a ? .7 : 1,
          burst: 0,
          boil: 1.6,
          backX: r.x,
          backY: r.y,
          time: this.time
        }), b(this.luz, n.x, n.y, i * 4, .55), b(this.boca, t.x, t.y, 12 * t.scale, .6), !a) {
        this.arcos.drawNext({
          ax: t.x,
          ay: t.y,
          bx: n.x,
          by: n.y,
          half: 7 * n.scale,
          stroke: .85 + .15 * Math.random(),
          ...E
        });
        for (let e = 0; e < 2; e++) {
          let e = m(0, Math.PI * 2),
            t = m(9, 16) * n.scale;
          this.arcos.drawNext({
            ax: n.x,
            ay: n.y,
            bx: n.x + Math.cos(e) * t,
            by: n.y + Math.sin(e) * t,
            half: 3.5 * n.scale,
            stroke: .7,
            ...E
          })
        }
        Math.random() < .5 && w(this.ctx, n.x, n.y, i, n.scale, 1, .6)
      }
    }
    descarga(e) {
      let t = this.golpe;
      if (!t) return;
      let n = this.ctx.fx.camX,
        r = this.time - t.t0,
        i = x(n, t.en, t.altura),
        a = x(n, this.caster.pos, _(this.caster) * .85),
        o = t.pego ? 1 : .55;
      r < P.tenso && (this.arcos.drawNext({
        ax: a.x,
        ay: a.y,
        bx: i.x,
        by: i.y,
        half: 9 * i.scale * o,
        stroke: 1,
        ...E
      }), b(this.luz, i.x, i.y, 30 * i.scale * o, .8));
      let c = l((r - P.tenso * .5) / P.vuelve);
      if (c > 0 && c < 1) {
        let e = s(l(c * 2.2));
        this.arcos.drawNext({
          ax: i.x,
          ay: i.y,
          bx: a.x,
          by: a.y,
          half: 7 * a.scale * o,
          stroke: (1 - c) * o + .1,
          progress: e,
          ...E
        }), b(this.boca, a.x, a.y, 18 * a.scale * (1 - c), .7 * (1 - c))
      } else this.boca.visible = !1;
      if (r >= P.tenso && (this.luz.visible = !1), e) {
        let e = this.caster.feetScreenPoint,
          t = this.caster.depthScale;
        for (let n = 0; n < 2; n++) {
          let n = Math.PI / 2 + m(-.9, .9);
          this.arcos.drawNext({
            ax: a.x,
            ay: a.y,
            bx: e.x + Math.cos(n) * 16 * t,
            by: e.y + Math.sin(n) * 4 * t,
            half: 4.5 * t,
            stroke: .8,
            ...E
          })
        }
        Math.random() < .7 && w(this.ctx, e.x, e.y, 8 * t, t, 2, .6)
      }
      let u = this.aterrizo;
      if (u) {
        let e = l((this.time - u.t0) / P.aterriza);
        e < 1 && S(this.arcos, u.tramos, 5 * this.caster.depthScale, (1 - e) * .9, s(l(e * 3)))
      }
    }
    terminado() {
      let e = this.aterrizo,
        t = this.golpe;
      return t ? this.time - t.t0 > P.vuelve + P.tenso && this.regla.fase === `done` && (!e || this.time - e.t0 >= P.aterriza) && this.copias.empty : !1
    }
    apagar() {
      let e = l((this.time - (this.apagado ?? 0)) / P.apagado),
        t = this.ultimo;
      return this.cabeza.draw({
        x: t.x,
        y: t.y,
        radius: P.cabeza * t.scale * (1 - e),
        power: 1 - e,
        burst: 0,
        boil: 2,
        backX: 0,
        backY: 0,
        time: this.time
      }), this.luz.visible = !1, this.boca.visible = !1, e >= 1
    }
  };

function L(e, t, n, r, i) {
  let a = new N(e, t, n, p(e, t, n, r));
  return i?.(a), o(e).add(a), !0
}
var R = {
  ...n,
  cast: (e, t, n, r) => L(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= d(e) * .9,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => L(e, t, n, r, t => e.fx.add(new I(e, t))),
  indicator: {
    draw(t, n) {
      O.draw(t, n);
      let o = f(n, n.facing),
        s = e(n.ctx),
        c = M(!0),
        l = r(s, {
          x: n.caster.x - o.x * c,
          z: n.caster.z - o.z * c
        });
      t.target(i(s, n.caster.pos, l, a.bodyRadius), o, a.bodyRadius, {
        gap: 0,
        fill: .14
      })
    },
    wouldHit: O.wouldHit
  }
};
export {
  R as
  default
};
