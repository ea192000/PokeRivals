import {
  c as e,
  l as t,
  t as n
} from "/js/game/curves.js";
import {
  l as r
} from "/js/engine/filter.js";
import {
  t as i
} from "/js/game/textures.js";
import {
  a,
  n as o,
  r as s,
  t as c
} from "/js/effects/beam-shared.js";
var l = class {
  ctx;
  regla;
  geo;
  t = 0;
  haz;
  m;
  fases;
  flareNode = new r;
  flare;
  fase = `carga`;
  apagadoEn = -1;
  pego = !1;
  constructor(e, t, n, r) {
    this.ctx = e, this.regla = t, this.haz = n, this.m = r, this.geo = new c(e, t, r.alturaFin), this.geo.locateMouth(), this.flare = s(i().glow, r.boca), this.flareNode.addChild(this.flare), e.fx.world.addChildAt(n.mesh, 0), e.fx.world.addChild(this.flareNode), this.fases = new o(e, t, {
      ahogo: () => a(e, this.geo.screenAt(0), r.chispas),
      golpe: () => this.alPegar(),
      apaga: () => this.apagar()
    })
  }
  update(e) {
    if (this.fases.ahogada) return !0;
    if (this.t += e, this.fase === `carga`) this.cargando(e);
    else if (this.fase === `rayo`) this.encendido(e);
    else return this.t - this.apagadoEn >= this.m.cola;
    return !1
  }
  destroy() {
    this.fases.destroy(), this.haz.destroy(), this.flareNode.destroy({
      children: !0
    })
  }
  puntoDelHaz(t, n, r) {
    let i = Math.random(),
      a = e(t.scale, n.scale, i),
      o = Math.hypot(n.x - t.x, n.y - t.y) || 1,
      s = -(n.y - t.y) / o,
      c = (n.x - t.x) / o,
      l = (Math.random() - .5) * 2 * this.m.radioVisual * r * a;
    return {
      x: e(t.x, n.x, i) + s * l,
      y: e(t.y, n.y, i) + c * l,
      s: a,
      nx: s,
      ny: c
    }
  }
  cargando(e) {
    this.geo.locateMouth();
    let n = t(this.t, 0, this.regla.perfil.carga),
      r = this.geo.screenAt(0);
    this.ponerFlare(r, .3 + .5 * n), this.alCargar(e, r, n), this.fases.soltando && (this.fase = `rayo`, this.geo.locateMouth(), this.regla.previsto && this.geo.aimHeightAt(this.regla.previsto), this.ctx.fx.flash(this.m.destello, .08, .08), this.ctx.fx.shake(1.2, .1))
  }
  encendido(e) {
    let t = this.regla.sostiene - this.regla.ts,
      r = n(1 - t / this.m.apagado);
    this.haz.draw(this.geo.beamFrame(this.m.radioVisual), 0, this.geo.frente, this.t, r);
    let i = this.geo.screenAt(0);
    this.ponerFlare(i, .8 * (1 - r)), this.aLoLargo(e, i, this.geo.screenAt(this.geo.frente)), this.ctx.fx.shake(.8, .06)
  }
  alPegar() {
    let e = this.regla.toque,
      t = this.regla.resultado;
    e && t && (this.pego = !0, this.geo.aimHeightAt(e), this.ctx.fx.flash(this.m.destello, .12, .1), this.ctx.fx.shake(t.efectividad > 1 ? 3.5 : 2.2, .12), this.alGolpear(e.id, t.efectividad > 1))
  }
  apagar() {
    this.fase = `resto`, this.apagadoEn = this.t, this.haz.hide(), this.flareNode.visible = !1, !this.pego && this.geo.frente > 0 && this.alDeshacerse(this.geo.screenAt(this.geo.frente))
  }
  ponerFlare(e, t) {
    this.flareNode.visible = t > 0, !(t <= 0) && (this.flareNode.position.set(e.x, e.y), this.flare.scale.set(.45 * e.scale * t), this.flare.alpha = .75)
  }
};
export {
  l as t
};
