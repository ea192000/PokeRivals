import {
  ht as e,
  yt as t
} from "curvas-BnplgdOw.js";
var n = class {
  id = e();
  caster;
  move;
  t = 0;
  ctx;
  hitsAtStart;
  liberado = !1;
  constructor(e, t, n) {
    this.ctx = e, this.caster = t, this.move = n, this.hitsAtStart = t.hitsTaken
  }
  destroy() {
    this.liberar()
  }
  get cortadoEnElAviso() {
    return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart
  }
  get liberada() {
    return this.liberado
  }
  liberar() {
    this.liberado || (this.liberado = !0, this.alSoltar())
  }
  alSoltar() {
    this.caster.isAlive && this.caster.lockControl(!1)
  }
  emitirFase(e, n = {}) {
    t(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: e,
      t: this.t,
      ...n
    })
  }
};
export {
  n as t
};
