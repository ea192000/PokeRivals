import {
  $a as e,
  Oa as t,
  Si as n,
  Ui as r,
  Va as i,
  Xi as a,
  _i as o,
  bi as s,
  gi as c,
  hi as l,
  ja as u,
  no as d,
  uo as f,
  vi as p,
  xi as m,
  yi as h
} from "/js/rules/regions.js";
import {
  $ as g,
  J as _,
  g as v,
  gt as y,
  ht as b,
  l as x,
  o as S,
  ot as C,
  ut as w,
  v as T,
  vt as E,
  xn as D,
  yt as O
} from "/js/game/curves.js";
import {
  p as k,
  t as A
} from "/js/game/textures.js";
import {
  E as j,
  it as M,
  z as N
} from "/js/rules/rules.js";
import {
  n as P
} from "/js/game/visual-random.js";
import {
  s as F
} from "/js/effects/superpower-shapes.js";
import {
  a as I,
  i as L,
  r as R
} from "/js/effects/superpower-art.js";
import {
  t as z
} from "/js/effects/ki-chop.js";
import {
  n as B,
  r as V,
  t as H
} from "/js/effects/launch-flight.js";
import {
  t as U
} from "/js/effects/thrust.js";
var W = class {
    caster;
    move;
    dir;
    sentido;
    origen;
    fase = `aviso`;
    tFase = 0;
    tiempo = 0;
    agarrado = null;
    revolea = !1;
    impacto = null;
    vuelo = null;
    kAgarre = 0;
    id = b();
    ctx;
    hitsAtStart;
    angulo0 = 0;
    radio0 = 0;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.alcance = n.alcance ?? c.alcance, this.radio = n.radio ?? c.radio, this.origen = t.pos, this.dir = k(t.pos, r, a(t.direction)), this.sentido = this.dir.x >= 0 ? -1 : 1, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Idle`), this.emitirFase(`aviso`)
    }
    update(e) {
      this.tFase += e, this.tiempo += e;
      let t = this.caster;
      switch (this.released || t.setArmored(t.isAlive && D(this.move.id, this.fase)), this.fase) {
        case `aviso`:
          this.updateAviso();
          break;
        case `agarre`:
          this.updateAgarre();
          break;
        case `giro`:
          this.updateGiro();
          break;
        case `parada`:
          this.tFase >= c.parada && this.go(`recupera`);
          break;
        case `recupera`:
          this.updateRecupera()
      }
      return this.vuelo && this.vuelo.update(e), this.fase === `fin` && (this.vuelo?.hecho ?? !0)
    }
    destroy() {
      this.soltarAgarrado(), this.release(), this.vuelo?.terminar()
    }
    get duracionDeRecupera() {
      return this.revolea || this.impacto ? c.recuperaGolpe : c.recuperaFallo
    }
    go(e) {
      this.fase = e, this.tFase = 0, (e === `agarre` || e === `recupera`) && this.emitirFase(e)
    }
    updateAviso() {
      let e = this.caster;
      if (!e.isAlive || e.isRetired || e.hitsTaken > this.hitsAtStart) return this.cortar();
      N(this.tFase, c.aviso) >= 1 && (this.origen = e.pos, e.playOnce(`Attack`, `Strike`, `Idle`), this.go(`agarre`))
    }
    updateAgarre() {
      let t = this.caster;
      if (!t.isAlive || t.isRetired || t.hitsTaken > this.hitsAtStart) return this.cortar();
      let n = N(this.tFase, c.agarre);
      this.kAgarre = n;
      let r = 1 - (1 - n) * (1 - n),
        i = d(e(this.ctx), t.pos, {
          x: this.origen.x + this.dir.x * c.paso * r,
          z: this.origen.z + this.dir.z * c.paso * r
        }, f.bodyRadius);
      t.x = i.x, t.z = i.z;
      let a = m(this.origen, this.dir, n, this.candidatos(), this.alcance, this.radio);
      if (a) return this.agarrar(a.id);
      n >= 1 && this.errar()
    }
    candidatos() {
      let t = e(this.ctx);
      return g(this.ctx, this.caster).filter(e => r(`melee`, e.estado) > 0 && !e.isInvulnerable && (!e.isArmored || w(e) !== void 0)).filter(e => !i(t, this.caster.pos, e.pos)).map(_)
    }
    agarrar(e) {
      if (C(e) || !e.canBeLaunched) {
        let t = T(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`
        }, this.caster.pos);
        this.impacto = e.pos, this.emitirFase(`seco`, {
          a: e,
          en: e.pos,
          dano: t !== null && t.dano > 0 ? t.dano : 0
        }), this.go(`parada`);
        return
      }
      w(e)?.romper();
      let n = v(this.ctx, this.caster, e, {
        moveId: this.move.id,
        contacto: `melee`,
        knockback: 0,
        stun: f.hitStun
      }, this.caster.pos);
      if (!n || n.bloqueado) return this.errar();
      this.agarrado = e, this.revolea = !0;
      let r = this.caster;
      this.angulo0 = t.atan2(e.z - r.z, e.x - r.x), this.radio0 = Math.max(f.bodyRadius * 1.5, Math.hypot(e.x - r.x, e.z - r.z)), e.immobilize(c.giro + .1), this.emitirFase(`agarra`, {
        a: e
      }), this.go(`giro`)
    }
    updateGiro() {
      let t = this.caster,
        n = this.agarrado;
      if (!t.isAlive || t.isRetired || !n || n.isRetired || !n.isAlive) {
        this.soltarAgarrado(), this.go(`recupera`);
        return
      }
      let r = N(this.tFase, c.giro),
        i = s(t.pos, this.angulo0, this.radio0, r, this.sentido),
        a = d(e(this.ctx), n.pos, i.pos, f.bodyRadius);
      n.x = a.x, n.z = a.z, n.altura = i.altura / (n.sizeFactor || 1), n.immobilize(.12), t.faceTowardWorld(n.pos), r >= 1 && this.soltar(n)
    }
    soltar(t) {
      let r = this.caster;
      t.altura = 0;
      let i = T(this.ctx, r, t, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `melee`,
        knockback: 0,
        stun: n.fueraDeJuego,
        lanza: `despide`
      }, r.pos);
      if (this.agarrado = null, this.impacto = t.pos, this.emitirFase(`suelta`, {
          a: t,
          en: t.pos,
          dano: i?.dano ?? 0
        }), i && !i.bloqueado && t.isAlive) {
        let n = o(r.pos, t.pos, this.dir, e(this.ctx));
        this.vuelo = new M(t, n, 40, e => this.emitirFase(`cae`, {
          a: e
        }))
      } else t.startLaunchGrace();
      r.faceTowardWorld({
        x: r.x + this.dir.x,
        z: r.z + this.dir.z
      }), this.go(`parada`)
    }
    errar() {
      this.emitirFase(`fallo`), this.go(`recupera`)
    }
    updateRecupera() {
      N(this.tFase, this.duracionDeRecupera) >= 1 && (this.release(), this.go(`fin`))
    }
    cortar() {
      this.emitirFase(`corta`), this.release(), this.go(`fin`)
    }
    release() {
      if (this.released) return;
      this.released = !0;
      let e = this.caster;
      e.setArmored(!1), e.isAlive && !e.isRetired && (e.lockControl(!1), (e.currentAnim === `Charge` || e.currentAnim === `Attack` || e.currentAnim === `Strike`) && e.play(`Idle`, !0))
    }
    soltarAgarrado() {
      let e = this.agarrado;
      this.agarrado = null, e && !e.isRetired && (e.altura = 0, e.startLaunchGrace(), this.emitirFase(`deja`, {
        a: e
      }))
    }
    emitirFase(e, t = {}) {
      O(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.tiempo,
        ...t
      })
    }
  },
  G = {
    mano: 12,
    separacion: 24,
    alturaVuelo: 40,
    domo: 46,
    domoT: .32,
    agacha: .1
  },
  K = {
    giro: 140,
    rastro: 70,
    polvo: 60
  },
  q = [13217929, 9073752, 12101260],
  J = [z.orange, z.amber, z.red, z.hot],
  Y = class {
    ctx;
    regla;
    caster;
    dir;
    sentido;
    aura = new R;
    fists = [new I, new I];
    dome = new L;
    acc = {
      giro: 0,
      rastro: 0,
      polvo: 0
    };
    pendientes = [];
    soltarOyente;
    time = 0;
    impacto = null;
    deshace = -1;
    ultimaMano;
    soltado = !1;
    vueloCerrado = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.dir = t.dir, this.sentido = t.sentido, this.ultimaMano = this.caster.pos;
      for (let t of this.fists) e.fx.world.addChild(t.mesh);
      e.fx.world.addChild(this.aura.mesh, this.dome.mesh), this.caster.flashTint(z.hot, c.aviso), this.soltarOyente = E(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push({
          nombre: e.nombre,
          a: e.a,
          dano: e.dano
        })
      })
    }
    get origen() {
      return this.regla.origen
    }
    get agarrado() {
      return this.regla.agarrado
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a, e.dano ?? 0);
      switch (t.fase) {
        case `aviso`:
          this.drawAviso();
          break;
        case `agarre`:
          this.drawAgarre();
          break;
        case `giro`:
          this.drawGiro(e);
          break;
        case `parada`:
          this.drawAura(.9, .4, 0, 0);
          break;
        case `recupera`:
          this.drawRecupera();
          break;
        case `fin`:
          this.alSoltar()
      }
      this.drawVuelo(e), this.drawDome(), this.drawHandsDeshaciendo(e);
      let n = !this.impacto || this.time - this.impacto.start >= G.domoT,
        r = t.fase === `fin` && (t.vuelo?.hecho ?? !0);
      return r && this.soltarOyente(), r && n && this.deshace < 0
    }
    destroy() {
      this.soltarOyente(), this.cerrarVuelo(), this.aura.destroy();
      for (let e of this.fists) e.destroy();
      this.dome.destroy()
    }
    alFase(e, t, n) {
      let r = this.caster;
      switch (e) {
        case `agarra`:
          if (!t) break;
          t.flashTint(16773862, .12), this.ctx.fx.shake(3, .1);
          break;
        case `seco`:
          if (!t) break;
          this.burstAt(t, n > 0 ? .7 : .4), this.ctx.fx.shake(n > 0 ? 5 : 2, .14), this.impacto = {
            at: t.pos,
            start: this.time
          }, this.deshace = 0;
          break;
        case `suelta`:
          if (!t) break;
          t.setSquash(1), t.reproject(), this.impacto = {
            at: t.pos,
            start: this.time
          }, this.deshace = 0, this.ctx.fx.flash(16754784, .14, .14), this.ctx.fx.shake(9, .26), this.burstAt(t, 1);
          break;
        case `deja`:
          t && !t.isRetired && (t.setSquash(1), t.reproject()), this.deshace = 0;
          break;
        case `fallo`:
          this.ultimaMano = h(this.origen, this.dir, this.regla.kAgarre, this.regla.alcance), this.deshace = 0, r.setSquash(.86, 1.12);
          break;
        case `corta`:
          this.aura.hide(), r.isAlive && !r.isRetired && this.burstAt(r, .4), this.deshace = 0, this.alSoltar();
          break;
        case `cae`:
          t && this.regla.vuelo && this.alCaer(t, this.regla.vuelo.l.contraPared)
      }
    }
    drawAviso() {
      let e = this.caster,
        t = x(this.regla.tFase, 0, c.aviso),
        n = S(t);
      e.setSquash(1 + G.agacha * n, 1 - G.agacha * n), this.drawAura(.35 + .45 * n, .3 * t, 0, 0), this.drawHands(h(this.origen, this.dir, .45, this.regla.alcance), .25 + .55 * n, 0, .2 * t, .8 + .2 * n)
    }
    drawAgarre() {
      let e = this.caster,
        t = this.regla.kAgarre;
      e.setSquash(.9, 1.08), e.reproject();
      let n = h(this.origen, this.dir, t, this.regla.alcance);
      this.ultimaMano = n, this.drawAura(.8, .5, 0, .6), this.drawHands(n, 1, .25 * (1 - t), .5, 1)
    }
    drawGiro(e) {
      let t = this.caster,
        n = this.agarrado;
      if (!n) return;
      let r = x(this.regla.tFase, 0, c.giro);
      n.setSquash(.88, 1.12), n.reproject(), t.setSquash(1.06, .95), this.drawAura(1, .6 + .4 * Math.sin(this.time * 30), 0, 0), this.drawHands(n.pos, 1, .3, .6, 1.05, !0), this.emitGiro(e, n, r)
    }
    drawRecupera() {
      let e = this.caster,
        t = this.regla.revolea || this.regla.impacto !== null,
        n = x(this.regla.tFase, 0, this.regla.duracionDeRecupera);
      if (e.isAlive && !e.isRetired) {
        let r = S(n);
        t ? e.setSquash(1 + .04 * (1 - r), 1 - .04 * (1 - r)) : e.setSquash(.86 + .14 * r, 1.12 - .12 * r)
      }
      this.drawAura(.6 * (1 - n), 0, n, 0)
    }
    alSoltar() {
      if (this.soltado) return;
      this.soltado = !0;
      let e = this.caster;
      e.isAlive && !e.isRetired && (e.setSquash(1), e.flashTint(0, 0), this.aura.hide())
    }
    drawVuelo(e) {
      let t = this.regla.vuelo;
      t && !this.vueloCerrado && (t.hecho ? this.cerrarVuelo() : (V(t), t.enElAire && this.emitRastro(t.actor, e)))
    }
    cerrarVuelo() {
      let e = this.regla.vuelo;
      e && !this.vueloCerrado && e.hecho && (this.vueloCerrado = !0, B(e.actor))
    }
    alCaer(e, t) {
      H(this.ctx, e, t);
      let n = A(),
        r = e.depthScale,
        i = {
          x: e.container.x,
          y: e.container.y
        };
      this.ctx.fx.particles.spawn({
        texture: n.ring,
        x: i.x,
        y: i.y,
        life: .3,
        scaleFrom: .2 * r,
        scaleTo: 1.2 * r,
        alphaFrom: .8,
        alphaTo: 0,
        tint: z.orange,
        blend: `add`,
        stretch: 1.8,
        depthScale: r
      }), t && this.burstAt(e, .7)
    }
    drawAura(e, t, n, r) {
      let i = this.caster;
      if (!i.isAlive || i.isRetired || e <= 0) {
        this.aura.hide();
        return
      }
      let a = i.spriteScreenCenter,
        o = i.renderScale,
        s = this.screenDir(i.pos);
      this.aura.draw({
        cx: a.x,
        cy: a.y,
        scaleX: o.x,
        scaleY: o.y,
        texture: i.currentTexture,
        time: this.time,
        power: e,
        pulse: t,
        sputter: n,
        windX: -s.x * r * 6,
        windY: -s.y * r * 6,
        alpha: 1
      }), this.aura.mesh.zIndex = i.container.zIndex + .001
    }
    drawHands(e, t, n, r, i, a = !1) {
      let o = this.ctx.fx.camX,
        s = this.agarrado,
        c = a && s ? X({
          x: s.x - this.caster.x,
          z: s.z - this.caster.z
        }) : this.dir,
        l = {
          x: -c.z,
          z: c.x
        },
        d = G.separacion * .5 * (a ? 1.3 : 1);
      this.fists.forEach((f, p) => {
        let m = p === 0 ? 1 : -1,
          h = {
            x: e.x + l.x * d * m,
            z: e.z + l.z * d * m
          },
          g = u(h.x, h.z, o),
          _ = u(h.x + c.x, h.z + c.z, o),
          v = a && s ? s.bodyScreenPoint.y - s.container.y : this.caster.bodyScreenPoint.y - this.caster.container.y,
          y = a && s ? s.depthScale : this.caster.depthScale;
        f.draw({
          x: g.sx,
          y: g.sy + v * (g.scale / (y || 1)),
          radius: G.mano * i * g.scale,
          ejes: F(_.sx - g.sx, _.sy - g.sy, g.scale, c.z),
          mirror: m,
          power: t,
          smear: n,
          burst: 0,
          heat: r,
          time: this.time + p * 3.7,
          alpha: 1
        }), f.mesh.zIndex = Math.max(this.caster.container.zIndex, -h.z) + .002
      })
    }
    drawHandsDeshaciendo(e) {
      if (this.deshace < 0) return;
      if (this.deshace += e / .22, this.deshace >= 1) {
        this.deshace = -1;
        for (let e of this.fists) e.hide();
        return
      }
      let t = this.impacto?.at ?? this.ultimaMano,
        n = this.ctx.fx.camX,
        r = this.deshace;
      this.fists.forEach((e, i) => {
        let a = i === 0 ? 1 : -1,
          o = {
            x: -this.dir.z,
            z: this.dir.x
          },
          s = {
            x: t.x + o.x * G.separacion * .5 * a,
            z: t.z + o.z * G.separacion * .5 * a
          },
          c = u(s.x, s.z, n),
          l = u(s.x + this.dir.x, s.z + this.dir.z, n),
          d = this.caster.isAlive ? this.caster.bodyScreenPoint.y - this.caster.container.y : -18 * c.scale;
        e.draw({
          x: c.sx,
          y: c.sy + d,
          radius: G.mano * c.scale,
          ejes: F(l.sx - c.sx, l.sy - c.sy, c.scale, this.dir.z),
          mirror: a,
          power: 1 - r,
          smear: 0,
          burst: r,
          heat: .6 * (1 - r),
          time: this.time + i * 3.7,
          alpha: 1 - r
        })
      })
    }
    drawDome() {
      if (!this.impacto) return;
      let e = this.time - this.impacto.start;
      if (e >= G.domoT) {
        this.dome.hide();
        return
      }
      let t = this.impacto.at,
        n = this.ctx.fx.camX,
        r = u(t.x, t.z, n),
        i = this.caster.isAlive ? this.caster.bodyScreenPoint.y - this.caster.container.y : -18 * r.scale,
        a = this.screenDir(t),
        o = 1 + .5 * Math.abs(a.x);
      this.dome.draw({
        x: r.sx,
        y: r.sy + i,
        radius: G.domo * r.scale,
        dirX: a.x,
        dirY: a.y,
        stretch: o,
        k: e / G.domoT,
        time: this.time,
        alpha: 1
      })
    }
    screenDir(e) {
      let t = this.ctx.fx.camX,
        n = u(e.x, e.z, t),
        r = u(e.x + this.dir.x * 10, e.z + this.dir.z * 10, t),
        i = Math.hypot(r.sx - n.sx, r.sy - n.sy) || 1;
      return {
        x: (r.sx - n.sx) / i,
        y: (r.sy - n.sy) / i
      }
    }
    emitGiro(e, t, n) {
      let r = A(),
        i = t.bodyScreenPoint,
        a = t.depthScale,
        o = this.caster,
        s = this.ctx.fx.camX,
        l = u(o.x, o.z, s),
        d = -(i.y - l.sy) * this.sentido,
        f = (i.x - l.sx) * this.sentido,
        p = Math.hypot(d, f) || 1,
        m = Math.sin(Math.PI * n);
      for (this.acc.giro += e * K.giro * (.4 + .6 * m); this.acc.giro >= 1;) {
        --this.acc.giro;
        let e = (90 + Math.random() * 160) * a;
        this.ctx.fx.particles.spawn({
          texture: r.streak,
          x: i.x + (Math.random() - .5) * 18 * a,
          y: i.y + (Math.random() - .5) * 14 * a,
          vx: -d / p * e,
          vy: -f / p * e,
          drag: 3,
          life: .22 + Math.random() * .14,
          scaleFrom: .3 * a,
          scaleTo: .05 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: P(J),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: a
        })
      }
      for (this.acc.polvo += e * K.polvo; this.acc.polvo >= 1;) {
        --this.acc.polvo;
        let e = Math.random() * Math.PI * 2,
          t = c.orbita * (.8 + Math.random() * .4),
          n = u(o.x + Math.cos(e) * t, o.z + Math.sin(e) * t, s),
          i = n.scale,
          a = 110 * i * this.sentido;
        this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: n.sx,
          y: n.sy - 2 * i,
          vx: Math.sin(e) * a,
          vy: -Math.cos(e) * a * .35 - 8 * i,
          drag: 2,
          life: .45 + Math.random() * .2,
          scaleFrom: .1 * i,
          scaleTo: .28 * i,
          alphaFrom: .4,
          alphaTo: 0,
          rotation: Math.random() * 6,
          tint: P(q),
          blend: `normal`,
          depthScale: i
        })
      }
    }
    emitRastro(e, t) {
      let n = A(),
        r = e.bodyScreenPoint,
        i = e.depthScale,
        a = this.screenDir(e.pos);
      for (this.acc.rastro += t * K.rastro; this.acc.rastro >= 1;) --this.acc.rastro, this.ctx.fx.particles.spawn({
        texture: n.streak,
        x: r.x + (Math.random() - .5) * 14 * i,
        y: r.y + (Math.random() - .5) * 14 * i,
        vx: -a.x * (120 + Math.random() * 80) * i,
        vy: -a.y * 90 * i - 10 * i,
        drag: 3,
        life: .22 + Math.random() * .12,
        scaleFrom: .26 * i,
        scaleTo: .04 * i,
        alphaFrom: .95,
        alphaTo: 0,
        tint: P(J),
        blend: `add`,
        faceVelocity: !0,
        stretch: 2.2,
        depthScale: i
      })
    }
    burstAt(e, t) {
      let n = A(),
        r = e.bodyScreenPoint,
        i = e.depthScale,
        a = this.ctx.fx.particles;
      a.spawn({
        texture: n.glow,
        x: r.x,
        y: r.y,
        life: .3,
        scaleFrom: .4 * i * t,
        scaleTo: 1.8 * i * t,
        alphaFrom: .9,
        alphaTo: 0,
        tint: z.orange,
        blend: `add`,
        depthScale: i
      }), a.spawn({
        texture: n.ring,
        x: r.x,
        y: r.y,
        life: .26,
        scaleFrom: .2 * i,
        scaleTo: 1.6 * i * t,
        alphaFrom: 1,
        alphaTo: 0,
        tint: z.amber,
        blend: `add`,
        depthScale: i
      }), a.burst(Math.round(24 * t), () => {
        let e = Math.random() * Math.PI * 2,
          a = (160 + Math.random() * 240) * i * t;
        return {
          texture: n.streak,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * a,
          vy: Math.sin(e) * a * .75,
          drag: 3.2,
          life: .22 + Math.random() * .14,
          scaleFrom: .32 * i,
          scaleTo: .06 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: P(J),
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: i
        }
      })
    }
  };

function X(e) {
  let t = Math.hypot(e.x, e.z) || 1;
  return {
    x: e.x / t,
    z: e.z / t
  }
}
var Z = {
  alcancePorDefecto: c.alcance,
  radioPorDefecto: c.radio,
  frente: e => e,
  paso: c.paso,
  alcanza: (e, t, n, r, i) => p(e, t, i, 1, n, r - f.bodyRadius),
  margenBot: .9
};

function Q(e, t, n, r, i) {
  let a = new W(e, t, n, r);
  return i?.(a), y(e).add(a), !0
}
var $ = {
  ...l,
  cast: (e, t, n, r) => Q(e, t, n, r),
  bot: j(Z),
  cast: (e, t, n, r) => Q(e, t, n, r, t => e.fx.add(new Y(e, t))),
  indicator: U(Z)
};
export {
  $ as
  default
};
