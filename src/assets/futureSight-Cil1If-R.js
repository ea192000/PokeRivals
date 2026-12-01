import { Pi as e } from "./regiones-Cx0SmwiM.js";
import { Ui as t, zi as n, Ri as r } from "./regiones-Cx0SmwiM.js";
import { $ as i } from "./curvas-BnplgdOw.js";
import { y as a, v as o } from "./index-BQ8Az2p1.js";
import { t as s } from "./reglaPorFases-ZUVsn6_W.js";
import { t as c } from "./descargaDeArriba-BEIlmEAK.js";
var l = {
  carga: e.corto,
  espera: 2,
  empuje: 34,
  aturdimiento: .24
};

function u(e, r, i, a) {
  return t(`proyectil`, a) > 0 && n(e, i) <= r
}
var d = class extends s {
  target;
  radio;
  fase = `carga`;
  tMina = 0;
  pego = !1;
  espera;
  constructor(e, t, n, r, i = l.espera) {
    super(e, t, n), this.target = r, this.espera = i, this.radio = n.radio ?? 46, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Emit`, `Idle`), a(e).add(this)
  }
  amenazaPara(e, t = 0) {
    if (this.fase !== `mina` || !i(this.ctx, this.caster).includes(e)) return null;
    let n = o(this.target, this.radio + t, e.pos, r(this.caster.pos, this.target));
    return n ? {
      salidas: n,
      falta: Math.max(0, this.espera - this.tMina)
    } : null
  }
  destroy() {
    a(this.ctx).delete(this), super.destroy()
  }
  update(e) {
    return this.fase === `estalla` || this.fase === `ahogo` || (this.t += e, this.fase === `carga` ? this.cortadoEnElAviso ? this.ahogar() : (this.t >= l.carga && this.plantar(), !1) : this.caster.isAlive ? (this.tMina += e, this.tMina < this.espera ? !1 : (this.estallar(), !0)) : this.ahogar())
  }
  plantar() {
    this.fase = `mina`, this.caster.playOnce(`Shoot`, `Attack`, `Special`), this.liberar(), this.emitirFase(`mina`, {
      en: this.target
    })
  }
  estallar() {
    this.fase = `estalla`, a(this.ctx).delete(this), this.pego = c(this.ctx, this.caster, this.move, this.target, {
      alcanza: e => u(this.target, this.radio, e.pos, e.estado),
      empuje: l.empuje,
      aturdimiento: l.aturdimiento
    }), this.emitirFase(`estalla`, {
      en: this.target
    })
  }
  ahogar() {
    return this.fase = `ahogo`, a(this.ctx).delete(this), this.emitirFase(`ahogo`, {
      en: this.target
    }), this.liberar(), !0
  }
};
export {
  l as n, d as t
};