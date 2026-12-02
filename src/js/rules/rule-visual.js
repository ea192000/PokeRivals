import {
  vt as e
} from "/js/game/curves.js";
var t = class {
  ctx;
  regla;
  caster;
  time = 0;
  soltarOyente;
  piezas = [];
  constructor(t, n) {
    this.ctx = t, this.regla = n, this.caster = n.caster, this.soltarOyente = e(t).escuchar(e => {
      e.tipo === `fase` && e.proceso === n.id && this.alFase(e)
    })
  }
  update(e) {
    return this.time += e, this.dibujar(e)
  }
  destroy() {
    this.soltarOyente();
    for (let e of this.piezas) e.destroy();
    this.piezas.length = 0
  }
  alFase(e) {}
  pieza(e) {
    return this.piezas.push(e), e
  }
};
export {
  t
};
