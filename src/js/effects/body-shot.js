import {
  ja as e
} from "/js/rules/regions.js";
import {
  l as t
} from "/js/game/curves.js";
import {
  n
} from "/js/effects/flamethrower-shared.js";
import {
  t as r
} from "/js/rules/rule-visual.js";
var i = class extends r {
  altura = 16;
  finEn = null;
  ahogado = !1;
  constructor(e, t) {
    super(e, t)
  }
  alFase(e) {
    if (e.nombre === `vuela`) this.altura = n(this.caster, this.regla.dir, this.ctx.fx.camX).altura * .85, this.alSalir(this.enPantalla(this.regla.origen));
    else if (e.nombre === `golpe` || e.nombre === `disipa`) {
      let t = e.en ?? this.regla.info.pos,
        n = {
          ...this.enPantalla(t),
          en: t,
          blanco: e.nombre === `golpe` ? e.a : void 0,
          dano: (e.dano ?? 0) > 0
        };
      this.esconder(), e.nombre === `golpe` ? (this.ctx.fx.shake(1.8, .1), this.alGolpear(n)) : this.alDisipar(n), this.finEn = this.time
    } else e.nombre === `ahogo` && (this.ahogado = !0, this.esconder())
  }
  dibujar(e) {
    if (this.ahogado) return !0;
    if (this.finEn !== null) {
      let t = this.time - this.finEn;
      return this.despues(e, t), t >= this.cola
    }
    if (this.regla.fase === `charge`) {
      let {
        boca: r,
        altura: i
      } = n(this.caster, this.regla.dir, this.ctx.fx.camX);
      this.altura = i, this.enCarga(this.enPantalla(r), t(this.time, 0, this.regla.perfil.carga), e)
    } else this.regla.fase === `fly` && this.regla.t > 0 && this.enVuelo(this.enPantalla(this.regla.info.pos), e);
    return !1
  }
  enPantalla(t, n = this.altura) {
    let r = this.ctx.fx.camX,
      i = e(t.x, t.z, r),
      a = this.regla.dir,
      o = e(t.x + a.x * 40, t.z + a.z * 40, r),
      s = Math.atan2(o.sy - i.sy, o.sx - i.sx),
      c = Math.max(.3, Math.min(1, Math.hypot(o.sx - i.sx, o.sy - i.sy) / (40 * i.scale))),
      l = Math.cos(s),
      u = Math.sin(s);
    return {
      x: i.sx,
      y: i.sy - n * i.scale,
      s: i.scale,
      ax: l,
      ay: u,
      nx: u,
      ny: -l,
      ang: s,
      acorte: c
    }
  }
  alSalir(e) {}
  despues(e, t) {}
};
export {
  i as t
};
