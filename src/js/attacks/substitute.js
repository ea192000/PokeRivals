import {
  Hr as e
} from "/js/rules/regions.js";
import {
  D as t,
  Dn as n,
  En as r,
  Mn as i,
  Ot as a,
  dt as o,
  gt as s,
  ht as c,
  jn as l,
  kn as u,
  l as d,
  lt as f,
  vt as p,
  yt as m
} from "/js/game/curves.js";
import {
  t as h
} from "/js/game/textures.js";
import {
  Vt as g
} from "/js/game/index.js";
import {
  u as _
} from "/js/game/indicator-shapes.js";
import {
  t as v
} from "/js/game/battle-events.js";
import {
  t as y
} from "/js/game/substitute-art.js";
var b = 13483263,
  x = new Set([`desprende`, `no-alcanza`, `paga`]),
  S = class {
    id = c();
    caster;
    move;
    anchor;
    decoy = null;
    fase = `peel`;
    t = 0;
    ctx;
    crear;
    registrado = !1;
    liberada = !1;
    anunciada = !1;
    fin = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.crear = r, this.anchor = t.pos, l(t.hp, t.maxHp) ? t.lockControl(!0) : this.fase = `done`
    }
    get terminada() {
      return this.fin
    }
    update(e) {
      if (this.t += e, this.caster.isRetired) return this.terminar();
      switch (this.anunciada || (this.anunciada = !0, this.fase === `peel` && this.avisar(`desprende`)), this.fase) {
        case `peel`:
          this.updatePeel();
          break;
        case `stand`:
          this.updateStand(e);
          break;
        case `gone`:
          this.updateGone(e)
      }
      return this.fase === `done` && !this.caster.invisiblePorSustituto && this.terminar()
    }
    destroy() {
      let d = this.decoy;
      this.desregistrar(), this.liberar(), this.soltarSenuelo();
      // Battle closed while it stood: nobody fades it out any more, so it leaves the scene here
      d?.container && !d.container.destroyed && d.container.parent?.removeChild(d.container)
    }
    updatePeel() {
      this.caster.isAlive ? d(this.t, 0, r.carga) >= 1 && this.aparecerSenuelo() : (this.fase = `done`, this.liberar())
    }
    updateStand(e) {
      let t = this.decoy;
      t && (this.caster.isAlive ? (this.paso(t, e), t.isAlive ? (this.descubrir(t), this.t >= r.duracion && this.terminarSenuelo(!1)) : this.terminarSenuelo(!0)) : this.terminarSenuelo(!1))
    }
    // First hit (or Flash, flash.js: __destapado): the copy turns into the Substitute doll (prepared by megas.js alCrear)
    descubrir(t) {
      if (this.descubierto || t.hitsTaken <= this.golpesIni && !t.__destapado) return;
      this.descubierto = !0;
      let f = this.caster.__sustituto;
      f && t.transformarEn && (t.transformarEn(f), t.play(`Hurt`, !1)), this.avisar(`descubierto`, t)
    }
    updateGone(e) {
      let t = this.decoy;
      t ? (this.paso(t, e), d(this.t, 0, r.deshace) >= 1 && (this.soltarSenuelo(), this.fase = `done`)) : this.fase = `done`
    }
    // The decoy copies the user's current size (Dynamax, Minimize) and keeps it while it stands
    aparecerSenuelo() {
      let e = this.caster;
      if (!l(e.hp, e.maxHp)) {
        this.fase = `done`, this.liberar(), this.avisar(`no-alcanza`);
        return
      }
      let t = e.hp,
        a = n(e.maxHp),
        o = this.crear(e);
      o.sizeFactor = e.sizeFactor, o.radioDeGolpe = e.radioDeGolpe, o.x = this.anchor.x, o.z = this.anchor.z, o.direction = e.direction, o.play(e.isWalking ? `Idle` : e.currentAnim, !0), o.hp = a, o.energia = e.energia, o.disguiseHp(i(t, a, o.hp) - o.hp), this.decoy = o, e.__senuelo = o, this.golpesIni = o.hitsTaken ?? 0, f(e, o), this.registrado = !0, this.avisar(`sale`, o), e.takeStatusDamage(a, b, !0), this.avisar(`paga`, void 0, a), e.makeInvisible(r.invisible), this.fase = `stand`, this.t = 0, this.liberar()
    }
    paso(e, t) {
      e.update(t * 60), e.x += (this.anchor.x - e.x) * Math.min(1, t * 12), e.z += (this.anchor.z - e.z) * Math.min(1, t * 12)
    }
    terminarSenuelo(e) {
      this.fase = `gone`, this.t = 0, this.desregistrar(), this.liberar();
      let t = this.decoy;
      t && this.avisar(e ? `roto` : `apagado`, t)
    }
    soltarSenuelo() {
      let e = this.decoy;
      e && (this.decoy = null, this.caster.__senuelo === e && (this.caster.__senuelo = null), this.desregistrar(), e.retire(), this.avisar(`desvanece`, e))
    }
    desregistrar() {
      this.registrado && this.decoy && (this.registrado = !1, o(this.caster, this.decoy))
    }
    liberar() {
      this.liberada || (this.liberada = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    terminar() {
      return this.fin = !0, !0
    }
    avisar(e, t, n) {
      let r = x.has(e) ? this.caster : void 0;
      m(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        dano: n,
        visiblePara: r
      })
    }
  },
  C = {
    ghost: 14214911,
    lavender: 13220095,
    white: 16777215,
    cost: b
  },
  w = .7,
  T = .3,
  E = class {
    ctx;
    regla;
    caster;
    ghost = new y;
    soltarOyente;
    time = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, e.fx.world.addChild(this.ghost.mesh), this.soltarOyente = p(e).escuchar(e => this.alFase(e))
    }
    update(e) {
      if (this.time += e, this.caster.isRetired) return !0;
      switch (this.regla.fase) {
        case `peel`:
          this.drawPeel();
          break;
        case `stand`:
          this.regla.decoy && this.regla.decoy.applyProjection(this.ctx.fx.camX);
          break;
        case `gone`:
          this.drawGone()
      }
      return this.drawCaster(), this.regla.terminada
    }
    destroy() {
      this.soltarOyente(), this.caster.container.alpha = 1, this.ghost.destroy()
    }
    alFase(e) {
      if (e.tipo === `fase` && e.proceso === this.regla.id) switch (e.nombre) {
        case `desprende`:
          this.ownerIsWatching && this.emitPeel();
          return;
        case `no-alcanza`:
          this.ownerIsWatching && this.ctx.fx.floatingText(t(this.caster), v().noLeAlcanza, C.cost, this.caster.depthScale * .85);
          return;
        case `sale`:
          if (!e.a) return;
          e.a.applyProjection(this.ctx.fx.camX), this.caster.container.parent?.addChild(e.a.container);
          return;
        case `paga`:
          this.ownerIsWatching && this.ctx.fx.floatingText(this.caster.bodyScreenPoint, `${e.dano}`, C.cost, this.caster.depthScale);
          return;
        case `roto`:
        case `apagado`:
          e.a && this.romper(e.a, e.nombre === `roto`);
          return;
        case `descubierto`:
          e.a && this.humo(e.a);
          return;
        case `desvanece`:
          e.a?.destroy();
          return
      }
    }
    romper(e, n) {
      // Broken: it plays its hurt animation and vanishes at the end of the fade (desvanece); timed out: it goes at once
      n ? e.play(`Hurt`, !1) : e.container.visible = !1, this.emitBreak(e, n), n && (this.ctx.fx.shake(2, .1), this.ctx.fx.floatingText(t(e), v().sustitutoRoto, C.lavender, e.depthScale * .85))
    }
    // Small cloud of smoke when the copy turns into the doll
    humo(e) {
      let n = h(),
        r = e.spriteScreenCenter,
        i = e.depthScale;
      this.ctx.fx.smoke.burst(10, () => ({
        texture: n.puff,
        x: r.x + (Math.random() - .5) * 22 * i,
        y: r.y + (Math.random() - .5) * 22 * i,
        vx: (Math.random() - .5) * 70 * i,
        vy: -(20 + Math.random() * 40) * i,
        drag: 2,
        life: .5 + Math.random() * .3,
        scaleFrom: .2 * i,
        scaleTo: .5 * i,
        alphaFrom: .8,
        alphaTo: 0,
        tint: Math.random() < .5 ? C.white : 14211288,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 3,
        depthScale: i
      }))
    }
    // Someone of its side plays on this PC: the same rule as the holes of AMBUSH (fog-veil.js)
    get ownerIsWatching() {
      return !!this.ctx.showsInvisible?.(this.caster)
    }
    drawPeel() {
      let e = d(this.regla.t, 0, r.carga);
      this.caster.isAlive && this.ownerIsWatching ? this.drawGhostOn(this.caster, w * e, 0) : this.ghost.hide()
    }
    drawGone() {
      let e = this.regla.decoy;
      e ? (e.applyProjection(this.ctx.fx.camX), this.drawGhostOn(e, 1, d(this.regla.t, 0, r.deshace))) : this.ghost.hide()
    }
    drawCaster() {
      let e = this.caster.isInvisible,
        t = this.ownerIsWatching;
      this.caster.container.alpha = u(e, t);
      let n = this.regla.fase;
      e && t && n !== `gone` ? this.drawGhostOn(this.caster, T, 0) : (n === `stand` || n === `done`) && this.ghost.hide()
    }
    drawGhostOn(e, t, n) {
      let r = e.spriteScreenCenter,
        i = e.renderScale;
      this.ghost.draw({
        cx: r.x,
        cy: r.y,
        scaleX: i.x,
        scaleY: i.y,
        texture: e.currentTexture,
        time: this.time,
        alpha: t,
        hit: 0,
        dissolve: n
      })
    }
    emitPeel() {
      let e = h(),
        t = this.caster.bodyScreenPoint,
        n = this.caster.depthScale;
      this.ctx.fx.particles.burst(8, () => ({
        texture: e.spark,
        x: t.x + (Math.random() - .5) * 26 * n,
        y: t.y + (Math.random() - .3) * 20 * n,
        vx: (Math.random() - .5) * 30 * n,
        vy: -(40 + Math.random() * 50) * n,
        drag: 2,
        life: .35 + Math.random() * .2,
        scaleFrom: .22 * n,
        scaleTo: .05 * n,
        alphaFrom: .7,
        alphaTo: 0,
        tint: Math.random() < .5 ? C.white : C.ghost,
        depthScale: n
      }))
    }
    emitBreak(e, t) {
      let n = h(),
        r = e.spriteScreenCenter,
        i = e.depthScale;
      this.ctx.fx.particles.spawn({
        texture: n.glow,
        x: r.x,
        y: r.y,
        life: .3,
        scaleFrom: .6 * i,
        scaleTo: (t ? 1.8 : 1.2) * i,
        alphaFrom: t ? .7 : .35,
        alphaTo: 0,
        tint: C.lavender,
        depthScale: i
      }), this.ctx.fx.particles.burst(t ? 18 : 8, () => {
        let e = Math.random() * Math.PI * 2,
          a = (t ? 140 : 60) * (.5 + Math.random()) * i;
        return {
          texture: n.spark,
          x: r.x + Math.cos(e) * 8 * i,
          y: r.y + Math.sin(e) * 10 * i,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a * .6 - 50 * i,
          drag: 2.5,
          life: .45 + Math.random() * .3,
          scaleFrom: .32 * i,
          scaleTo: .06 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? C.white : C.lavender,
          depthScale: i
        }
      }), this.ctx.fx.smoke.burst(t ? 8 : 4, () => ({
        texture: n.puff,
        x: r.x + (Math.random() - .5) * 24 * i,
        y: r.y + (Math.random() - .5) * 20 * i,
        vx: (Math.random() - .5) * 40 * i,
        vy: -(40 + Math.random() * 40) * i,
        drag: 1.5,
        life: .7 + Math.random() * .3,
        scaleFrom: .15 * i,
        scaleTo: .42 * i,
        alphaFrom: .35,
        alphaTo: 0,
        tint: Math.random() < .5 ? C.ghost : C.lavender,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2,
        depthScale: i
      }))
    }
  },
  D = e => new a(e.key, e.data, [], e.nivel);

function O(e, t, n, r) {
  if (!l(t.hp, t.maxHp)) return r?.noLeAlcanza(), !1;
  let i = new S(e, t, n, r?.senuelo ?? D);
  return r?.ver(i), s(e).add(i), !0
}
var k = {
    ...e,
    cast: (e, t, n, r) => O(e, t, n)
  },
  A = e => new g(e.key, e.data, e.sheets, [], e.nivel),
  j = {
    ...k,
    cast: (e, n, r) => O(e, n, r, {
      senuelo: A,
      ver: t => e.fx.add(new E(e, t)),
      noLeAlcanza: () => e.fx.floatingText(t(n), v().noLeAlcanza, 13483263, n.depthScale * .85)
    }),
    indicator: _(1.5, e => l(e.caster.hp, e.caster.maxHp))
  };
export {
  j as
  default
};
