import {
  Ta as e,
  Xi as t,
  fr as n
} from "/js/rules/regions.js";
import {
  $ as r,
  Gt as i,
  S as a,
  gt as o,
  ht as s,
  l as c,
  v as l,
  yt as u,
  p as confundir
} from "/js/game/curves.js";
import {
  p as d
} from "/js/game/textures.js";
import {
  a as f,
  n as p,
  r as m,
  t as h
} from "/js/effects/bug-buzz-shared.js";
var g = class {
  caster;
  move;
  origen;
  dir;
  radio;
  id = s();
  fase = `carga`;
  t = 0;
  liberado = !1;
  cortado = !1;
  ctx;
  hitsAtStart;
  passed = new Set;
  constructor(e, n, r, i, arco) {
    this.arco = arco, this.ctx = e, this.caster = n, this.move = r, this.origen = n.pos, this.dir = d(n.pos, i, t(n.direction)), this.radio = r.radio ?? 118, this.hitsAtStart = n.hitsTaken, n.lockControl(!0), n.faceTowardWorld(i), n.playOnce(`Charge`, `Emit`, `Idle`)
  }
  update(e) {
    return this.t += e, this.fase === `carga` ? this.updateCarga() : this.fase !== `onda` || this.updateOnda()
  }
  destroy() {
    this.release()
  }
  updateCarga() {
    return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.cortado = !0, this.emitirFase(`ahogo`), this.terminar()) : (c(this.t, 0, p.carga) >= 1 && this.onda(), !1)
  }
  onda() {
    this.fase = `onda`, this.caster.playOnce(`Shoot`, `Attack`, `Special`), this.emitirFase(`onda`)
  }
  updateOnda() {
    let e = this.t - p.carga;
    return !this.liberado && this.t >= h && this.release(), this.updateHits(e), e >= 1.35 && this.terminar()
  }
  updateHits(t) {
    if (t > p.expansion + .05) return;
    let n = f(t, this.radio);
    for (let t of r(this.ctx, this.caster)) {
      if (this.passed.has(t) || !m(this.origen, this.dir, t.pos, t.estado, n, this.arco)) continue;
      this.passed.add(t);
      let r = l(this.ctx, this.caster, t, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: p.contacto,
        knockback: p.empuje,
        stun: p.aturdimiento,
        ...this.move.danoFijo ? { danoFijo: this.move.danoFijo } : {}
      }, this.origen);
      if (!r) continue;
      this.emitirFase(`golpe`, t, r.dano);
      let o = this.move.bajar;
      r.dano > 0 && o && e(o.prob, i(this.ctx).siguiente) && a(this.ctx, t, o.stat, o.etapas, o.segundos);
      if (r.dano > 0 && this.move.confundirSiBoost) {
        let sube = !1;
        if (t.stages) for (let v of t.stages.values()) if ((v?.etapas ?? 0) > 0) { sube = !0; break; }
        sube && !window.__PR_PASIVAS_COMBATE?.sinEfectoExtra?.(this.caster, { moveId: this.move.id }, t) && confundir(this.ctx, t)
      }
    }
  }
  release() {
    this.liberado || (this.liberado = !0, this.caster.isAlive && this.caster.lockControl(!1))
  }
  emitirFase(e, t, n) {
    u(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: e,
      t: this.t,
      a: t,
      dano: n
    })
  }
  terminar() {
    return this.fase = `fin`, !0
  }
};

// arco: the cone's opening if the attack has its own (else the shared one, bug-buzz-shared.js)
function _(e, t, n, r, i, arco) {
  let a = new g(e, t, n, r, arco);
  return i?.(a), o(e).add(a), !0
}
var v = {
  ...n,
  cast: (e, t, n, r) => _(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= (e.radio ?? 118) * .8
  }
};
export {
  v as n, _ as t
};
