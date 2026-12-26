import {
  $a as e,
  $r as t,
  Pi as n,
  Ta as r,
  Xi as i,
  no as a,
  uo as o,
  zi as s
} from "/js/rules/regions.js";
import {
  Gt as c,
  S as l,
  Y as u,
  f,
  ht as p,
  ln as m,
  v as h,
  y as g,
  yt as _
} from "/js/game/curves.js";
import {
  f as v,
  p as y
} from "/js/game/textures.js";
import {
  r as b
} from "/js/game/release.js";
import {
  a as x
} from "/js/game/stream.js";
import {
  at as S,
  et as C,
  alzar
} from "/js/rules/rules.js";
import { killParams } from "/js/effects/instant-kill.js";
var w = {
  carga: n.corto,
  zancada: .12,
  paso: 30,
  extensionInicial: .9,
  giroMax: 5,
  cierre: .05,
  empuje: 14,
  recuperaGolpe: .16,
  recuperaFallo: .34
};

function T(e, t, n, r, pm = w.paso) {
  let i = m(r),
    a = pm * i,
    o = n * (w.extensionInicial + (1 - w.extensionInicial) * i);
  return {
    cuerpo: {
      x: e.x + t.x * a,
      z: e.z + t.z * a
    },
    centro: {
      x: e.x + t.x * (a + o),
      z: e.z + t.z * (a + o)
    }
  }
}

// Lunge per move (pasoMordida in its rules); the bites without it keep the shared one
function E(e, pm = w.paso) {
  return (pm ?? w.paso) + e
}

function D(e, n, r, i, a, o, c, pm = w.paso) {
  let l = T(e, n, r, i, pm),
    u = T(e, n, r, a, pm),
    d = i <= 0 ? e : l.centro,
    f = t(d, u.centro, o, c);
  if (!f) return null;
  let p = s(d, u.centro),
    m = p > 1e-6 ? s(d, f.at) / p : 0,
    h = i <= 0 ? a * m : i + (a - i) * m;
  return {
    id: f.id,
    at: f.at,
    cuerpo: T(e, n, r, h, pm).cuerpo
  }
}
var O = [`Bite`, `Attack`, `Strike`, `Shoot`],
  k = class {
    caster;
    move;
    alcance;
    radio;
    anim;
    dir;
    origen;
    fase = `charge`;
    tFase = 0;
    tiempo = 0;
    k = 0;
    target = null;
    fin = null;
    id = p();
    ctx;
    hitsAtStart;
    lastAim;
    recoverFor = 0;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.alcance = v(n) || 30, this.paso = n.pasoMordida ?? w.paso, this.radio = n.radio ?? 24, this.dir = y(t.pos, r, i(t.direction)), this.lastAim = r, this.origen = t.pos, this.hitsAtStart = t.hitsTaken, this.anim = O.find(e => t.animNames.includes(e)) ?? `Attack`, t.lockControl(!0), S(t, n.familia, `carga`), t.faceTowardWorld(r), t.playHold(this.anim, 0), this.emitirFase(`charge`)
    }
    update(e) {
      switch (this.tFase += e * (this.fase === `charge` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.tiempo += e, this.fase) {
        case `charge`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) {
            this.release(), this.terminar(`ahogo`);
            break
          }
          this.origen = this.caster.pos, this.steer(e), this.tFase >= (this.move.cargaMordida ?? w.carga) && this.startLunge();
          break;
        case `lunge`:
          this.updateLunge();
          break;
        case `snap`:
          this.tFase >= w.cierre && this.bite();
          break;
        case `recover`:
          this.tFase >= this.recoverFor && (this.release(), this.fase = `done`)
      }
      return this.fase === `done`
    }
    destroy() {
      this.release()
    }
    startLunge() {
      this.fase = `lunge`, S(this.caster, this.move.familia, `golpe`), this.tFase = 0, this.k = 0, this.origen = this.caster.pos, this.caster.playHold(this.anim, .5), this.emitirFase(`lunge`)
    }
    updateLunge() {
      if (!this.caster.isAlive) {
        this.terminar(`cae`);
        return
      }
      let e = this.k;
      this.k = Math.min(1, this.tFase / w.zancada);
      let t = u(this.ctx, this.caster),
        n = D(this.origen, this.dir, this.alcance, e, this.k, t, this.radio + o.bodyRadius, this.paso);
      this.moveCaster(n ? n.cuerpo : T(this.origen, this.dir, this.alcance, this.k, this.paso).cuerpo), n ? this.startSnap(n.id) : this.k >= 1 && this.startSnap(null)
    }
    startSnap(e) {
      this.fase = `snap`, this.tFase = 0, this.target = e, this.emitirFase(`cierra`, e ? {
        a: e
      } : {})
    }
    bite() {
      let e = this.target,
        t = this.move.amedrentar ?? 0,
        n = !!e && t > 0 && r(t, c(this.ctx).siguiente),
        i = e ? h(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: w.empuje,
          ...this.move.danoFijo === `mitadVida` && e ? {
            danoFijo: Math.max(1, e.hp / 2) / .4
          } : {},
          ...this.move.danoFijo === `fulminante` && e ? killParams(e) : {},
          ...n ? {
            stun: C(!0, o.hitStun)
          } : {}
        }, this.caster.pos) : null;
      if (e && i) {
        if (this.fin = {
            tipo: `golpe`,
            t: this.tiempo,
            golpe: {
              a: e,
              out: i
            }
          }, this.emitirFase(`golpe`, {
            a: e,
            en: e.pos,
            dano: i.dano
          }), i.dano > 0 && this.move.alzarProb && r(this.move.alzarProb, c(this.ctx).siguiente) && !window.__PR_PASIVAS_COMBATE?.sinEfectoExtra?.(this.caster, {
            moveId: this.move.id
          }, e) && alzar(this.ctx, this.caster, e, 40), i.dano > 0) {
          let t = this.move.bajar;
          t && r(t.prob, c(this.ctx).siguiente) && l(this.ctx, e, t.stat, t.etapas, t.segundos);
          let n = c(this.ctx).siguiente;
          r(this.move.quemar ?? 0, n) && f(this.ctx, e), r(this.move.paralizar ?? 0, n) && g(this.ctx, e, this.caster)
        }
        // Bug Bite and Pluck: eat the berry even if the hit dealt 0 (same path as Covet / Thief)
        i && !i.fallo && !i.bloqueado && i.efectividad !== 0 && window.__PR_PASIVAS_COMBATE?.robarPorAtaque?.(this.ctx, this.caster, e, this.move.id), this.enterRecover(w.recuperaGolpe)
      } else this.target = null, this.fin = {
        tipo: `fallo`,
        t: this.tiempo
      }, this.emitirFase(`fallo`), this.enterRecover(w.recuperaFallo)
    }
    enterRecover(e) {
      this.fase = `recover`, this.tFase = 0, this.recoverFor = e, this.caster.releaseHold()
    }
    terminar(e) {
      this.fin = {
        tipo: e,
        t: this.tiempo
      }, this.fase = `done`, this.emitirFase(e)
    }
    release() {
      this.released || (this.released = !0, b(this.caster))
    }
    steer(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = x(this.dir, y(this.caster.pos, t, this.dir), w.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    moveCaster(t) {
      let n = a(e(this.ctx), this.caster.pos, t, o.bodyRadius);
      this.caster.x = n.x, this.caster.z = n.z
    }
    emitirFase(e, t = {}) {
      _(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo,
        ...t
      })
    }
  };
export {
  T as i, w as n, E as r, k as t
};
