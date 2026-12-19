import { un as e, dn as a, cn as s } from "/js/game/curves.js";
import { no as t, $a as n, prGanchoGolpe as r, prSkyUppercut as i, prGanchoAltura as o, prGancho as c } from "/js/rules/regions.js";
import { ja as l, Ui as u, uo as d, Xi as f, Vi as p } from "/js/rules/regions.js";
import { c as m, gt as h, o as g, vt as _, t as v } from "/js/game/curves.js";
import { s as y } from "/js/engine/filter.js";
import { t as b } from "/js/game/textures.js";
import { J as x, xn as S, v as C, $ as w } from "/js/game/curves.js";
import { n as T, t as E } from "/js/effects/range.js";
import { a as D } from "/js/game/stream.js";
import { s as O, o as k } from "/js/game/indicator-shapes.js";
import { at as A } from "/js/rules/rules.js";
import { r as j } from "/js/game/release.js";
import { i as M } from "/js/effects/beam-shared.js";
import { t as N } from "/js/effects/superpower-shapes.js";
import { r as P } from "/js/effects/superpower-art.js";
import { t as F } from "/js/rules/phase-rule.js";
import { c as I, i as L, l as R } from "/js/effects/hoenn-fist-bursts.js";
var z = {
    bajo: .3,
    alto: 1.75,
    vanish: .2,
    burstRadius: 30,
    burstTime: .5,
    aura: .75,
    rise: 70,
    sparks: 30,
    pasa: .35,
    estelaAncho: .9,
    estelaSeVa: .28
  },
  B = 14231066,
  V = class {
    ctx;
    regla;
    caster;
    host;
    fist = new I;
    burst = new L;
    aura = new P;
    estela;
    soltarOyente;
    time = 0;
    mirror = 1;
    acc = 0;
    end = null;
    impact = null;
    estelaFija = null;
    lastDs = 1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.host = t.caster.container.parent ?? e.fx.world, this.estela = new y(b().streak), this.estela.anchor.set(.5), this.estela.rotation = Math.PI / 2, this.estela.blendMode = `add`, this.estela.tint = N.hot, this.estela.visible = !1, this.host.addChild(this.aura.mesh, this.estela, this.fist.mesh), e.fx.world.addChild(this.burst.mesh), this.caster.flashTint(16763024, c.carga + c.zancada), this.soltarOyente = _(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && (e.nombre === `golpe` && e.a ? this.alGolpe(e.a) : e.nombre === `ahogo` && this.alCorte())
      })
    }
    update(e) {
      if (this.time += e, this.caster.isRetired) return !0;
      let t = this.regla;
      this.caster.isRetired || this.caster.reproject(), t.fase === `carga` ? this.dibujarCarga(v(t.t / c.carga)) : t.fase === `zancada` ? this.dibujarZancada(e) : t.fase === `sube` ? this.dibujarSubida(e, v(t.t / c.sube)) : !this.end && !this.caster.isRetired && this.terminar(this.regla.golpe ? `hit` : `miss`);
      let n = this.updateEstela(),
        r = this.updateEnd() || this.updateImpact() || n;
      return t.fase === `fin` && !r && this.soltarOyente(), t.fase === `fin` && !r
    }
    destroy() {
      this.soltarOyente(), this.caster.isRetired || this.caster.setSquash(1, 1), this.fist.destroy(), this.estela.destroy(), this.burst.destroy(), this.aura.destroy()
    }
    get ds() {
      return this.caster.isRetired || (this.lastDs = this.caster.depthScale), this.lastDs
    }
    dibujarCarga(e) {
      let t = this.pose(0, z.bajo * (1 - .25 * g(e)));
      this.caster.setSquash(1 - .12 * e, 1 + .08 * e), this.drawFist(t, .3 + .7 * g(e), 0, 0, .3 * e, 1), this.drawAura(z.aura * e)
    }
    dibujarZancada(e) {
      this.caster.setSquash(.92, 1.05);
      let t = this.pose(this.regla.k, z.bajo * .8);
      this.drawFist(t, 1, .25, 0, .5, 1), this.drawAura(z.aura), this.emitRise(e, t, .4)
    }
    dibujarSubida(e, t) {
      this.caster.setSquash(m(1.14, 1.04, t), m(.92, .98, t));
      let n = z,
        r = this.regla.fallo ? 1 : this.regla.k,
        i = this.cuerpoPx() * n.bajo * .8,
        a = this.poseEnPx(r, m(i, this.cimaPx(), g(t)));
      this.drawFist(a, 1, .5 + .5 * Math.sin(Math.min(1, t * 1.3) * Math.PI * .5), 0, this.regla.golpe ? 1 : .6, 1), this.drawEstela(a, 1), this.drawAura(n.aura * (1 - .5 * t)), this.emitRise(e, a, 1)
    }
    alGolpe(e) {
      let t = this.regla.golpe;
      t?.out && t.out.dano > 0 && e.flashTint(16751226, .22), this.impact = {
        at: this.time,
        a: e,
        pos: e.pos,
        altura: H(e)
      }, this.emitSparks(e), this.ctx.fx.shake(8, .16), this.ctx.fx.flash(N.core, .08, .05)
    }
    alCorte() {
      let e = this.pose(0, z.bajo);
      this.end = {
        at: this.time,
        x: e.x,
        y: e.y,
        r: e.r,
        kind: `choke`
      }, this.caster.isRetired || this.caster.setSquash(1, 1)
    }
    terminar(e) {
      let t = this.poseEnPx(this.regla.fallo ? 1 : this.regla.k, this.cimaPx());
      this.end = {
        at: this.time,
        x: t.x,
        y: t.y,
        r: t.r,
        kind: e
      }, this.soltarEstela(t), this.caster.setSquash(1, 1)
    }
    updateEnd() {
      let e = this.end;
      if (!e) return !1;
      let t = v((this.time - e.at) / z.vanish);
      if (this.caster.isAlive && !this.caster.isRetired && t < 1 ? this.drawAura(z.aura * .5 * (1 - t)) : this.aura.hide(), t >= 1) return this.fist.hide(), this.aura.hide(), !1;
      let n = {
        x: e.x,
        y: e.y - t * e.r * .6,
        r: e.r
      };
      return this.drawFist(n, 1 - .4 * t, e.kind === `choke` ? 0 : .5 * (1 - t), (e.kind === `hit` ? .4 : .7) * t, .5 * (1 - t), 1 - t), !0
    }
    updateImpact() {
      let e = this.impact;
      if (!e) return !1;
      let t = z,
        n = (this.time - e.at) / t.burstTime;
      e.a.isAlive && !e.a.isRetired && (e.pos = e.a.pos, e.altura = H(e.a));
      let r = l(e.pos.x, e.pos.z, this.ctx.fx.camX);
      return this.burst.draw({
        x: r.sx,
        y: r.sy - e.altura * r.scale,
        radius: t.burstRadius * r.scale,
        squash: 1,
        dirX: 0,
        dirY: -1,
        k: n,
        time: this.time,
        alpha: 1
      }), this.burst.mesh.zIndex = 1e6, n < 1
    }
    pose(e, t) {
      return this.poseEnPx(e, this.cuerpoPx() * t)
    }
    poseEnPx(t, n) {
      let r = this.regla,
        i = e(r.origen, r.dir, r.alcance, t, c.paso).punta,
        a = this.ctx.fx.camX,
        o = l(i.x, i.z, a),
        s = l(i.x + r.dir.x, i.z + r.dir.z, a);
      return this.mirror = s.sx - o.sx < 0 ? -1 : 1, {
        x: o.sx,
        y: o.sy - n * o.scale,
        r: r.radio * o.scale
      }
    }
    cuerpoPx() {
      if (this.caster.isRetired) return 10;
      let e = this.caster.feetScreenPoint,
        t = this.caster.spriteScreenCenter;
      return Math.max(10, (e.y - t.y) * 2 / Math.max(1e-6, this.ds))
    }
    cimaPx() {
      let e = this.cuerpoPx() * z.alto,
        t = this.regla.golpe?.a;
      return !t || t.isRetired || !t.isAlive ? e : Math.max(e, H(t) + M(t) * z.pasa)
    }
    drawEstela(e, t) {
      this.ponerEstela(e.x, this.pisoY(e.y), e.y, e.r, t)
    }
    pisoY(e) {
      return this.caster.isRetired ? e : l(this.regla.origen.x, this.regla.origen.z, this.ctx.fx.camX).sy
    }
    ponerEstela(e, t, n, r, i) {
      let a = t - n;
      this.estela.visible = a > r && i > .01, this.estela.visible && (this.estela.position.set(e, (t + n) / 2), this.estela.scale.set(a / 96, r * z.estelaAncho / 24), this.estela.alpha = .75 * i, this.estela.zIndex = this.caster.isRetired ? 0 : this.caster.container.zIndex + .0015)
    }
    soltarEstela(e) {
      this.estelaFija = {
        at: this.time,
        x: e.x,
        y0: this.pisoY(e.y),
        y1: e.y,
        r: e.r
      }
    }
    updateEstela() {
      let e = this.estelaFija;
      if (!e) return !1;
      let t = v((this.time - e.at) / z.estelaSeVa);
      return this.ponerEstela(e.x, e.y0, e.y1, e.r * (1 - .6 * t), (1 - t) * (1 - t)), t >= 1 && (this.estela.visible = !1), t < 1
    }
    ejes() {
      return {
        u: {
          x: 0,
          y: -1
        },
        n: {
          x: this.mirror,
          y: 0
        },
        acorte: 1,
        frente: 0
      }
    }
    drawFist(e, t, n, r, i, a) {
      let o = this.caster.isRetired ? e.y : this.caster.feetScreenPoint.y;
      n = Math.min(n, R((o - e.y) / Math.max(1e-6, e.r))), this.fist.draw({
        x: e.x,
        y: e.y,
        radius: e.r,
        ejes: this.ejes(),
        mirror: this.mirror,
        power: t,
        smear: n,
        burst: r,
        heat: i,
        time: this.time,
        alpha: a
      }), this.fist.mesh.zIndex = this.caster.container.zIndex + .002
    }
    drawAura(e) {
      if (!this.caster.isAlive || this.caster.isRetired || e <= .01) {
        this.aura.hide();
        return
      }
      let t = this.caster.spriteScreenCenter,
        n = this.caster.renderScale;
      this.aura.draw({
        cx: t.x,
        cy: t.y,
        scaleX: n.x,
        scaleY: n.y,
        texture: this.caster.currentTexture,
        time: this.time,
        power: e,
        pulse: .4,
        sputter: 0,
        windX: 0,
        windY: -3 * e,
        alpha: 1
      }), this.aura.mesh.zIndex = this.caster.container.zIndex + .001
    }
    emitRise(e, t, n) {
      let r = b(),
        i = this.ds;
      for (this.acc += e * z.rise * n; this.acc >= 1;) {
        --this.acc;
        let e = t.x + (Math.random() - .5) * t.r * 1.4,
          n = t.y + t.r * (.3 + Math.random() * 1.6);
        this.ctx.fx.particles.spawn({
          texture: r.spark,
          x: e,
          y: n,
          vx: (Math.random() - .5) * 30 * i,
          vy: -(160 + Math.random() * 160) * i,
          drag: 2,
          life: .18 + Math.random() * .12,
          scaleFrom: .1 * i,
          scaleTo: .02,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .3 ? B : N.hot,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: i
        })
      }
    }
    emitSparks(e) {
      let t = b(),
        n = e.depthScale,
        r = e.bodyScreenPoint;
      for (let e = 0; e < z.sparks; e++) {
        let e = -Math.PI / 2 + (Math.random() - .5) * 1.8,
          i = (220 + Math.random() * 280) * n;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i,
          gravity: 380 * n,
          drag: 2,
          life: .3 + Math.random() * .2,
          scaleFrom: .15 * n,
          scaleTo: .02,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .25 ? N.core : Math.random() < .55 ? N.hot : B,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: n
        })
      }
    }
  };

function H(e) {
  return Math.max(0, (e.feetScreenPoint.y - e.bodyScreenPoint.y) / Math.max(1e-6, e.depthScale))
}
var U = [`Uppercut`, `Punch`, `Strike`, `Attack`],
  W = class extends F {
    fase = `carga`;
    dir;
    origen;
    k = 0;
    alcance;
    radio;
    golpe = null;
    fallo = !1;
    lastAim;
    recoverFor = 0;
    levantado = null;
    anim;
    constructor(e, t, n, i) {
      super(e, t, n), this.alcance = E(n) || r.alcance, this.radio = n.radio ?? r.radio, this.dir = T(t.pos, i, f(t.direction)), this.origen = t.pos, this.lastAim = i, this.anim = U.find(e => t.animNames.includes(e)) ?? `Attack`, t.lockControl(!0), A(t, n.familia, `carga`), t.faceTowardWorld(i), t.playHold(this.anim, 0), this.emitirFase(`carga`)
    }
    update(e) {
      switch (this.liberada || this.caster.setArmored(this.caster.isAlive && S(this.move.id, this.fase)), this.t += e, this.updateLevantado(e), this.fase) {
        case `carga`:
          if (this.cortadoEnElAviso) return this.cortar();
          this.origen = this.caster.pos, this.steer(e), this.t >= c.carga && this.empezarZancada();
          break;
        case `zancada`:
          this.updateZancada();
          break;
        case `sube`:
          this.t >= c.sube && this.recuperar();
          break;
        case `recupera`:
          this.t >= this.recoverFor && (this.liberar(), this.fase = `fin`)
      }
      return this.fase === `fin` && this.levantado === null
    }
    destroy() {
      this.soltarLevantado(), super.destroy()
    }
    alSoltar() {
      j(this.caster, !0)
    }
    cortar() {
      return this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0
    }
    empezarZancada() {
      this.fase = `zancada`, this.t = 0, this.k = 0, A(this.caster, this.move.familia, `golpe`), this.origen = this.caster.pos, this.caster.playHold(this.anim, .3), this.emitirFase(`zancada`)
    }
    candidatos() {
      return w(this.ctx, this.caster).filter(e => (window.__PR_SECRETOS?.golpe?.(this.ctx, this.move.id, e)?.k ?? (u(`proyectil`, e.estado) > 0 && !e.isInvulnerable)) > 0).map(x)
    }
    updateZancada() {
      if (!this.caster.isAlive) {
        this.cortar();
        return
      }
      let t = this.k;
      this.k = Math.min(1, this.t / c.zancada);
      let n = a(this.origen, this.dir, this.alcance, t, this.k, this.candidatos(), this.radio + d.bodyRadius, c.paso);
      this.moverLanzador(n ? n.cuerpo : e(this.origen, this.dir, this.alcance, this.k, c.paso).cuerpo), n ? this.pegar(n.id, n.at) : this.k >= 1 && this.subir(!1)
    }
    pegar(e, t) {
      let n = e.estado === `aire`,
        r = !n && e.canBeLaunched,
        i = C(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `proyectil`,
          knockback: r ? 0 : c.empuje,
          stun: r ? c.levante : c.aturdimiento,
          lanza: r ? `levanta` : void 0
        }, this.caster.pos),
        a = r && i !== null && !i.bloqueado && i.efectividad > 0 && e.isAlive;
      this.golpe = {
        a: e,
        en: t,
        out: i,
        enElAire: n,
        levanta: a
      }, a && (this.levantado = {
        a: e,
        t: 0,
        listo: !1
      }, e.estado = `aire`), this.emitirFase(`golpe`, {
        a: e,
        en: t,
        dano: i?.dano ?? 0
      }), this.subir(!0)
    }
    subir(t) {
      this.fase = `sube`, this.t = 0, this.fallo = !t, t || this.emitirFase(`fallo`, {
        en: e(this.origen, this.dir, this.alcance, 1, c.paso).punta
      }), this.caster.playHold(this.anim, .6)
    }
    recuperar() {
      this.fase = `recupera`, this.t = 0, this.recoverFor = this.fallo ? c.recuperaFallo : c.recuperaGolpe, this.caster.releaseHold()
    }
    updateLevantado(e) {
      let t = this.levantado;
      if (!t) return;
      let n = t.a;
      if (n.isRetired || !n.isAlive) {
        this.soltarLevantado();
        return
      }
      t.t += e;
      let r = o(t.t);
      n.altura = r / (n.sizeFactor || 1), n.immobilize(.12), !(r > 0) && (this.soltarLevantado(), this.emitirFase(`aterriza`, {
        a: n
      }))
    }
    soltarLevantado() {
      let e = this.levantado;
      if (!e) return;
      this.levantado = null;
      let t = e.a;
      t.isRetired || (t.altura = 0, t.estado === `aire` && (t.estado = `suelo`), t.startLaunchGrace())
    }
    steer(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = D(this.dir, T(this.caster.pos, t, this.dir), c.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      })
    }
    moverLanzador(e) {
      let r = t(n(this.ctx), this.caster.pos, e, d.bodyRadius);
      this.caster.x = r.x, this.caster.z = r.z
    }
  },
  G = e => s(E(e), c.paso);

function K(e, t, n, r, i) {
  let a = new W(e, t, n, r);
  return i?.(a), h(e).add(a), !0
}
var q = {
  ...i,
  cast: (e, t, n, r) => K(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= G(e) + (e.radio ?? 18) + d.bodyRadius * .5 + p(n),
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => K(e, t, n, r, t => e.fx.add(new V(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      let i = n.radio ?? 18;
      e.arrow(t.pos, r, G(n) + i, k(i))
    },
    wouldHit(e) {
      let t = (e.move.radio ?? 18) + d.bodyRadius;
      return O(e, `proyectil`, e.caster.pos, e.toCursor, G(e.move), () => t)
    }
  }
};
export {
  q as
  default
};