import {
  $a as e,
  Mi as t,
  Ni as n,
  Ta as r,
  Ui as i,
  Xi as a,
  ji as o,
  uo as s
} from "/js/rules/regions.js";
import {
  $ as c,
  Gt as l,
  J as u,
  ht as d,
  v as f,
  yt as p
} from "/js/game/curves.js";
import {
  f as m,
  p as h
} from "/js/game/textures.js";
import {
  o as g,
  r as _
} from "/js/game/release.js";
import {
  a as v,
  n as y
} from "/js/game/stream.js";
import {
  et as b
} from "/js/rules/rules.js";

// alPunto (Frenzy Plant): the beam stops at the aimed point, never shorter than that minimum
function prAlPunto(e, t, n, r, i, a) {
  if (i === void 0) return a;
  let o = (r.x - e.x) * t.x + (r.z - e.z) * t.z,
    s = Math.max(0, Math.min(n, a));
  return Math.min(s, Math.max(Math.min(i, s), Number.isFinite(o) ? o : s))
}
var x = class {
  caster;
  move;
  perfil;
  id = d();
  alcance;
  radio;
  velocidad;
  sostiene;
  fase = `carga`;
  t = 0;
  ts = 0;
  dir;
  boca;
  largo;
  frente = 0;
  corte = 1 / 0;
  ancho = 1;
  previsto = null;
  blanco = null;
  toque = null;
  mordida = null;
  resultado = null;
  apagadoEn = -1;
  ctx;
  info;
  hitsAtStart;
  lastAim;
  suelto = !1;
  constructor(e, t, n, r, i) {
    this.ctx = e, this.caster = t, this.move = n, this.perfil = i, this.alcance = m(n) || i.alcance, this.radio = n.radio ?? i.radio, this.velocidad = n.velocidad ?? i.velocidad, this.sostiene = typeof i.sostiene == `function` ? i.sostiene(this.alcance, this.velocidad) : i.sostiene, this.largo = this.alcance, this.dir = h(t.pos, r, a(t.direction)), this.lastAim = r, this.boca = y(t.pos, this.dir), this.hitsAtStart = t.hitsTaken, this.info = {
      owner: t,
      move: n,
      pos: this.boca,
      vel: {
        x: this.dir.x * this.velocidad,
        z: this.dir.z * this.velocidad
      },
      radio: this.radio
    }, g(e).add(this.info), this.ubicarBoca(), t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Shoot`)
  }
  update(e) {
    let k = this.fase === `carga` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move && this.move.id) || 1 : 1;
    switch (this.t += e * k, this.fase) {
      case `carga`:
        return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.emitirFase(`ahogo`), this.terminar()) : (this.updateCarga(e), !1);
      case `rayo`:
        return this.updateRayo(e);
      case `recarga`:
        return this.updateRecarga();
      case `fin`:
        return !0
    }
  }
  destroy() {
    g(this.ctx).delete(this.info), this.soltar()
  }
  get recargando() {
    return this.fase === `recarga`
  }
  updateCarga(e) {
    this.apuntar(e), this.ubicarBoca(), this.info.pos = this.boca, this.info.vel = {
      x: this.dir.x * this.velocidad,
      z: this.dir.z * this.velocidad
    }, this.t < this.perfil.carga || this.soltarRayo()
  }
  soltarRayo() {
    this.fase = `rayo`, this.ts = 0, this.caster.playHold(`Shoot`), this.ubicarBoca(), this.previsto = n(this.boca, this.dir, this.largo, this.blancos(), this.radio, s.bodyRadius), this.emitirFase(`suelta`, this.previsto?.id), this.perfil.alSoltar?.({
      ctx: this.ctx,
      caster: this.caster
    })
  }
  updateRayo(e) {
    this.ts += e;
    let t = !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart,
      n = this.perfil.ancho ? this.perfil.ancho(this.ts) : 1;
    return this.ancho = n, this.frente = o(this.ts, this.velocidad, this.largo, this.corte), t || n <= 0 || (this.buscarGolpe(n), !this.perfil.ancho && this.sostiene - this.ts <= 0) ? this.apagar() : (this.info.pos = this.boca, !1)
  }
  apagar() {
    return this.apagadoEn = this.t, g(this.ctx).delete(this.info), this.emitirFase(`apaga`), this.perfil.recargaLista ? (this.fase = `recarga`, this.caster.releaseHold(), !this.caster.isAlive && this.terminarRecarga()) : this.terminar()
  }
  updateRecarga() {
    return !this.caster.isAlive || this.perfil.recargaLista?.(this.t, this.apagadoEn) ? this.terminarRecarga() : !1
  }
  terminarRecarga() {
    return this.emitirFase(`listo`), this.terminar()
  }
  blancos() {
    return c(this.ctx, this.caster).filter(e => i(`haz`, e.estado) > 0 && !e.isInvulnerable).map(u)
  }
  buscarGolpe(e) {
    let t = this.radio * e;
    if (this.blanco) {
      let e = this.blanco.isAlive ? n(this.boca, this.dir, this.largo, [u(this.blanco)], t, s.bodyRadius) : null;
      this.corte = e ? e.d : this.perfil.sueltaAlSalir === !1 ? this.corte : 1 / 0, this.frente = o(this.ts, this.velocidad, this.largo, this.corte);
      return
    }
    let i = n(this.boca, this.dir, this.frente, this.blancos(), t, s.bodyRadius);
    if (!i) return;
    this.perfil.antesDeGolpear?.(i.id);
    let a = i.id.pos,
      c = r(this.move.amedrentar ?? 0, l(this.ctx).siguiente),
      d = f(this.ctx, this.caster, i.id, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `haz`,
        knockback: this.perfil.empuje,
        stun: c ? b(!0, this.perfil.aturde ?? s.hitStun) : this.perfil.aturde,
        ...this.perfil.critico ? {
          critico: this.perfil.critico
        } : {}
      }, this.boca);
    d && (this.blanco = i.id, this.toque = i, this.mordida = a, this.resultado = d, this.corte = i.d, this.frente = i.d, this.emitirFase(`golpe`, i.id, i.at, d.dano), this.perfil.alGolpear?.({
      ctx: this.ctx,
      caster: this.caster,
      blanco: i.id,
      move: this.move,
      out: d,
      azar: l(this.ctx)
    }))
  }
  apuntar(e) {
    let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
    this.lastAim = t;
    let n = h(this.caster.pos, t, this.dir);
    this.dir = v(this.dir, n, this.perfil.giroMax * e), this.caster.faceTowardWorld({
      x: this.caster.x + this.dir.x * 50,
      z: this.caster.z + this.dir.z * 50
    })
  }
  ubicarBoca() {
    this.boca = y(this.caster.pos, this.dir), this.largo = prAlPunto(this.boca, this.dir, this.alcance, this.lastAim, this.perfil.alPunto, t(this.boca, this.dir, this.alcance, e(this.ctx)))
  }
  emitirFase(e, t, n, r) {
    p(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: e,
      t: this.t,
      a: t,
      en: n,
      dano: r
    })
  }
  soltar() {
    this.suelto || (this.suelto = !0, _(this.caster))
  }
  terminar() {
    return this.fase = `fin`, this.soltar(), !0
  }
};
export {
  prAlPunto as n, x as t
};
