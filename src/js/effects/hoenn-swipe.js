import { no as e, $a as t, Pi as n } from "/js/rules/regions.js";
import { K as r } from "/js/game/index.js";
import { Ta as i, uo as a, Xi as o, Vi as s } from "/js/rules/regions.js";
import { Gt as c } from "/js/game/curves.js";
import { gt as l, o as u, t as d } from "/js/game/curves.js";
import { Y as f, v as m, S as h } from "/js/game/curves.js";
import { n as g, fanScale } from "/js/effects/range.js";
import { l as _ } from "/js/game/indicator-shapes.js";
import { r as v } from "/js/game/release.js";
import { i as y, n as b, r as x } from "/js/effects/oriented-piece.js";
import { t as S } from "/js/rules/rule-visual.js";
import { t as C } from "/js/rules/phase-rule.js";
import { d as w } from "/js/effects/charge-shared.js";
var T = .22,
  E = class extends S {
    salio = -1;
    desde = null;
    constructor(e, t) {
      super(e, t)
    }
    alFase(e) {
      e.nombre === `sale` ? (this.salio = this.time, this.desde = this.caster.pos, this.alSalir()) : e.nombre === `zarpazo` && e.a ? this.alGolpe(e.a, e.dano ?? 0) : e.nombre === `fallo` && e.en ? this.alFallo(e.en) : e.nombre === `desarme` && e.a ? this.alDesarme(e.a) : e.nombre === `castigo` && e.a && this.alCastigo(e.a)
    }
    dibujar(e) {
      if (this.salio < 0) return this.regla.fase === `fin` ? (this.ocultar(), this.restosTerminados()) : (this.alCargar(e), !1);
      let t = this.time - this.salio,
        n = this.regla.perfil.tajo,
        r = u(d(t / n)),
        i = d((t - n) / T);
      return this.alTajear(r, (1 - i) * (1 - i), t, e), this.regla.fase === `fin` && i >= 1 && this.restosTerminados()
    }
    apoyo(e, t, n, r = b(this.caster)) {
      let i = this.desde ?? this.caster.pos,
        a = this.regla,
        o = {
          x: i.x + a.dir.x * a.alcance * e,
          z: i.z + a.dir.z * a.alcance * e
        },
        s = x(o, r, this.ctx.fx.camX),
        c = w(o, a.dir, this.ctx.fx.camX),
        l = a.alcance * t * s.s;
      return {
        marco: {
          cx: s.x,
          cy: s.y,
          ax: c.x,
          ay: c.y,
          halfAlong: l * y(c.foreshorten),
          halfAcross: l,
          uv: n
        },
        zIndex: Math.max(this.caster.container.zIndex, -o.z) + .002,
        s: s.s,
        axis: c,
        centro: o
      }
    }
    alCargar(e) {}
    alSalir() {}
    alFallo(e) {}
    alDesarme(e) {}
    alCastigo(e) {}
    restosTerminados() {
      return !0
    }
  };

// Knock Off hits harder a foe that holds something it can throw away
var O = e => !!window.__PR_PASIVAS_COMBATE?.huecoTirable?.(e),
  k = {
    carga: n.corto,
    alcance: 46,
    arco: Math.PI * .62,
    paso: 16,
    empuje: 30,
    aturdimiento: .22,
    tajo: .2,
    recuperaGolpe: .16,
    recuperaFallo: .32
  },
  A = {
    carga: n.instantaneo,
    alcance: 42,
    arco: Math.PI * .56,
    paso: 12,
    empuje: 18,
    aturdimiento: .2,
    tajo: .18,
    recuperaGolpe: .14,
    recuperaFallo: .3
  },
  j = {
    carga: n.corto,
    alcance: 50,
    arco: Math.PI * .6,
    paso: 14,
    empuje: 22,
    aturdimiento: .26,
    tajo: .2,
    recuperaGolpe: .18,
    recuperaFallo: .34
  },
  M = {
    factor: 1.5
  },
  N = {
    factor: 2,
    alcanceExtra: 8
  },
  P = {
    "knock-off": k,
    payback: A,
    "crush-claw": j
  };
Object.keys(P);

function F(e) {
  return P[e] ?? j
}

function L(e, t, actor) {
  return (F(e.id).alcance + (t ? N.alcanceExtra : 0)) * fanScale(actor, e)
}

function R(e, t, n) {
  return e === `knock-off` ? n ? M.factor : 1 : e === `payback` && t ? N.factor : 1
}

function z(e, t, n, i, a, o) {
  return r(t, n, i, F(e).arco, a, o)
}

// It was hit a moment ago (revengeWindow, regions.js): the attack that hits back does ×2
function B(e, t) {
  return e.revengeWindow > 0 && t.menores.golpeadoHace(e.revengeWindow)
}
var V = class extends C {
    fase = `carga`;
    perfil;
    dir;
    castiga;
    alcance;
    conecto = !1;
    desarmados = new Map;
    recuperaHasta = 0;
    constructor(e, t, n, r) {
      super(e, t, n), this.perfil = F(n.id), this.castiga = B(n, t), this.alcance = L(n, this.castiga, t), this.dir = g(t.pos, r, o(t.direction)), t.lockControl(!0), t.faceTowardWorld(r), t.playHold(`Attack`, .1)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          return this.cortadoEnElAviso ? (this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0) : (this.t >= this.perfil.carga && this.zarpazo(), !1);
        case `tajo`:
          return this.t >= this.perfil.tajo && (this.fase = `recupera`, this.recuperaHasta = this.t + (this.conecto ? this.perfil.recuperaGolpe : this.perfil.recuperaFallo), this.caster.releaseHold()), !1;
        case `recupera`:
          return this.t >= this.recuperaHasta && (this.fase = `fin`, this.liberar()), this.fase === `fin`;
        case `fin`:
          return !0
      }
    }
    alSoltar() {
      v(this.caster)
    }
    zarpazo() {
      if (!this.caster.isAlive) {
        this.fase = `fin`, this.liberar();
        return
      }
      this.fase = `tajo`, this.t = 0;
      let n = {
          x: this.caster.x + this.dir.x * this.perfil.paso,
          z: this.caster.z + this.dir.z * this.perfil.paso
        },
        r = e(t(this.ctx), this.caster.pos, n, a.bodyRadius);
      this.caster.x = r.x, this.caster.z = r.z, this.caster.playHold(`Attack`, .7), this.emitirFase(`sale`);
      let i = this.caster.pos;
      for (let e of f(this.ctx, this.caster)) z(this.move.id, i, this.dir, this.alcance, a.bodyRadius + s(e), e.pos) && this.pegar(e.id, i);
      this.conecto || this.emitirFase(`fallo`, {
        en: {
          x: i.x + this.dir.x * this.alcance * .7,
          z: i.z + this.dir.z * this.alcance * .7
        }
      })
    }
    pegar(e, t) {
      let n = this.move,
        r = m(this.ctx, this.caster, e, {
          moveId: n.id,
          poder: n.poder,
          clase: n.clase,
          tipo: n.tipo,
          contacto: `melee`,
          factor: R(n.id, this.castiga, O(e)),
          knockback: this.perfil.empuje,
          stun: this.perfil.aturdimiento
        }, t),
        a = r !== null && !r.bloqueado && !r.fallo;
      if (a && (this.conecto = !0), this.emitirFase(`zarpazo`, {
          a: e,
          en: e.pos,
          dano: r?.dano ?? 0
        }), !a || r.dano <= 0) return;
      let o = n.id === `knock-off` ? window.__PR_PASIVAS_COMBATE?.quitarEquipable?.(this.ctx, this.caster, e) : void 0;
      o !== void 0 && (this.desarmados.set(e, o), this.emitirFase(`desarme`, {
        a: e,
        en: e.pos
      })), this.castiga && this.emitirFase(`castigo`, {
        a: e,
        en: e.pos
      });
      let s = n.bajar;
      s && e.isAlive && i(s.prob, c(this.ctx).siguiente) && h(this.ctx, e, s.stat, s.etapas, s.segundos)
    }
  },
  H = (e, t, n, r, i) => {
    let a = new V(e, t, n, r);
    return i?.(a), l(e).add(a), !0
  },
  U = {
    cast: (e, t, n, r) => H(e, t, n, r),
    bot: {
      wants: (e, {
        d: t,
        self: n,
        player: r,
        ctx: i
      }) => {
        let o = B(e, n);
        return t > L(e, o, n) + a.bodyRadius + s(r) ? !1 : e.id !== `payback` || o || c(i).siguiente() < .34
      }
    }
  },
  W = {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = L(n, B(n, t), t);
      e.ring(t.pos, r, i + a.bodyRadius, {
        gap: 0,
        fill: .22,
        sector: F(n.id).arco / 2
      })
    },
    wouldHit(e) {
      let t = L(e.move, B(e.move, e.caster), e.caster);
      return _(e, `melee`).some(n => z(e.move.id, e.caster.pos, e.toCursor, t, a.bodyRadius + s(n), n.pos))
    }
  };

function G(e) {
  return {
    cast: (t, n, r, i) => H(t, n, r, i, n => t.fx.add(new e(t, n))),
    indicator: W
  }
}
export {
  U as n, E as r, G as t
};