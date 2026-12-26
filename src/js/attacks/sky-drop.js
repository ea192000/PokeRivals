import {
  prSkyDrop,
  $a as arena,
  Ui as golpeable,
  eo as dentroDeArena,
  ja as pantalla,
  uo as cuerpo
} from "/js/rules/regions.js";
import {
  $ as rivales,
  v as danar,
  yt as emitir,
  ht as nuevoId,
  gt as procesos
} from "/js/game/curves.js";
import {
  t as texturas,
  f as alcanceDe
} from "/js/game/textures.js";
import {
  l as apuntar
} from "/js/rules/rules.js";
import {
  r as alcanzaZona
} from "/js/game/indicator-shapes.js";
import {
  n as Rafaga
} from "/js/effects/air-blade.js";
import {
  t as Estela
} from "/js/effects/fly-art.js";

// Sky Drop (Caída Libre): a small circle. The user goes over one of the foes inside and shoots up like Fly;
// every foe in the circle goes up with it. The user comes down slowly, they fall fast and take the damage when
// they hit the floor, which shakes. Those of 200 kg or more are too heavy: they are not lifted.
var SKY_DROP = {
    aviso: .2,
    va: .14,          // the user moves over the chosen foe
    salto: 10,        // height it arrives with
    bajaFallo: .4,    // missed: it comes down slowly from there
    sube: .4,          // up and out of the screen, like Fly
    arriba: .2,
    cae: .22,         // the foes fall fast
    bajaUsuario: .75, // the user comes down slowly
    alturaUsuario: 420,
    alturaRival: 400,
    pesoMax: 200,
    aturde: .3,
    fin: .35
  },
  GUST_TIME = .38;

function levantable(e, t) {
  return !e.isInvulnerable && golpeable(`melee`, e.estado) > 0 && e.canBeLaunched && !((window.__PR_PASIVAS_COMBATE?.pesoKg?.(e, t) ?? 0) >= SKY_DROP.pesoMax)
}

function suave(e) {
  return e = Math.min(1, Math.max(0, e)), e * e * (3 - 2 * e)
}

var SkyDropRule = class {
  id = nuevoId();
  fase = `aviso`;
  t = 0;
  llevados = [];
  elegido = null;
  pego = !1;
  aterrizaron = !1;
  constructor(e, t, n, r) {
    this.ctx = e, this.caster = t, this.move = n, this.punto = r, this.radio = n.radio ?? 30, this.casterHits = t.hitsTaken, this.origen = t.pos, this.encima = r, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Hop`, `Charge`, `Idle`)
  }
  enElAire(actor) {
    return (this.fase === `va` || this.fase === `sube` || this.fase === `cae`) && (actor === this.caster || !this.aterrizaron && this.llevados.includes(actor))
  }
  update(e) {
    let t = this.caster;
    if (!t.isAlive && this.fase !== `fin`) return this.soltar(), this.terminar();
    // Up in the air only the attacks of curves.js SECRET_VS_SKY_DROP hit them: the user until it lands, the lifted foe until it hits the floor
    if (this.enElAire(t)) {
      t.setInvulnerable(.05);
      for (let r of this.llevados) this.enElAire(r) && r.isAlive && r.setInvulnerable(.05)
    }
    switch (this.t += e, this.fase) {
      case `aviso`:
        if (t.hitsTaken > this.casterHits) return this.terminar();
        this.t >= SKY_DROP.aviso && this.ir();
        break;
      case `va`: {
        let e = suave(this.t / SKY_DROP.va);
        t.x = this.origen.x + (this.encima.x - this.origen.x) * e, t.z = this.origen.z + (this.encima.z - this.origen.z) * e, t.altura = SKY_DROP.salto * e, this.t >= SKY_DROP.va && (this.atrapa() ? this.despegar() : this.fallar());
        break
      }
      // Missed: it comes down slowly at the point, unable to act for a moment
      case `falla`:
        t.altura = SKY_DROP.salto * (1 - suave(this.t / SKY_DROP.bajaFallo)), this.t >= (this.move.penalizacion ?? .6) && this.terminar();
        break;
      case `sube`:
        this.updateSube();
        break;
      case `cae`:
        this.updateCae();
        break;
      case `fin`:
        return !0
    }
    return !1
  }
  destroy() {
    this.soltar(), this.aterrizarUsuario()
  }
  // The foe closest to the aimed point: the only one lifted; the user goes over it. With nobody in the circle it
  // still goes to the point but lands there without rising, unable to act for a moment (rules penalizacion)
  ir() {
    let e = null,
      t = 1 / 0;
    for (let n of rivales(this.ctx, this.caster)) {
      if (n.isInvulnerable || golpeable(`melee`, n.estado) === 0) continue;
      let r = Math.hypot(n.x - this.punto.x, n.z - this.punto.z);
      r <= this.radio + cuerpo.bodyRadius && r < t && (t = r, e = n)
    }
    this.elegido = e, this.encima = e ? e.pos : this.punto, this.fase = `va`, this.t = 0, this.origen = this.caster.pos, this.caster.estado = `aire`, this.emitirFase(`va`)
  }
  fallar() {
    let e = this.caster;
    e.x = this.encima.x, e.z = this.encima.z, e.estado === `aire` && (e.estado = `suelo`), e.play(`Idle`, !0), this.fase = `falla`, this.t = 0
  }
  // Whether the chosen foe is still there and can be lifted once the user is over it: it may have moved away, dodged or
  // be too heavy. If not, the user does not rise
  atrapa() {
    let t = this.elegido;
    return !!t && t.isAlive && !t.isRetired && Math.hypot(t.x - this.encima.x, t.z - this.encima.z) <= this.radio + cuerpo.bodyRadius && levantable(t, this.caster)
  }
  despegar() {
    let e = this.caster;
    e.x = this.encima.x, e.z = this.encima.z, this.fase = `sube`, this.t = 0, e.playOnce(`Hover`, `Hop`);
    let t = this.elegido,
      n = SKY_DROP.sube + SKY_DROP.arriba + SKY_DROP.cae + .1;
    t.startLaunchGrace(n), t.immobilize(.15), t.cortarPorAgarre(), t.play(`Hurt`, !1), t.estado = `aire`, this.llevados.push(t);
    this.emitirFase(`despega`)
  }
  updateSube() {
    let e = this.caster,
      t = this.t,
      {
        sube: n,
        arriba: r,
        alturaUsuario: i,
        alturaRival: a
      } = SKY_DROP,
      o = t < n ? 1 - (1 - t / n) ** 3 : 1;
    e.altura = (SKY_DROP.salto + (i - SKY_DROP.salto) * o) / (e.sizeFactor || 1);
    for (let e of this.llevados) e.isAlive && !e.isRetired && (e.immobilize(.15), e.estado = `aire`, e.altura = a * o / (e.sizeFactor || 1));
    t >= n + r && (this.fase = `cae`, this.t = 0, e.playOnce(`Attack`, `Hover`), this.emitirFase(`cae`))
  }
  updateCae() {
    let e = this.caster,
      t = this.t,
      n = Math.min(1, t / SKY_DROP.cae);
    for (let e of this.llevados) e.isAlive && !e.isRetired && (e.immobilize(.15), e.altura = SKY_DROP.alturaRival * (1 - n * n) / (e.sizeFactor || 1));
    n >= 1 && !this.aterrizaron && this.golpe();
    let r = Math.min(1, t / SKY_DROP.bajaUsuario);
    e.altura = SKY_DROP.alturaUsuario * (1 - suave(r)) / (e.sizeFactor || 1), r >= 1 && (this.aterrizarUsuario(), this.fase = `fin`)
  }
  // The foes hit the floor: the damage lands here
  golpe() {
    this.aterrizaron = !0;
    for (let e of this.llevados) {
      if (!e.isAlive || e.isRetired) continue;
      e.altura = 0, e.estado === `aire` && (e.estado = `suelo`), e.invulnerableLeft = 0;
      let t = danar(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `picado`,
        knockback: 0,
        stun: SKY_DROP.aturde,
        lanza: `levanta`
      }, e.pos);
      t && t.dano > 0 && (this.pego = !0), e.startLaunchGrace()
    }
    this.emitirFase(`impacto`, this.llevados.slice())
  }
  soltar() {
    for (let e of this.llevados) e.isRetired || (e.altura = 0, e.estado === `aire` && (e.estado = `suelo`));
    this.aterrizaron = !0
  }
  aterrizarUsuario() {
    let e = this.caster;
    this.aterrizado || (this.aterrizado = !0, e.isRetired || (e.altura = 0, e.estado === `aire` && (e.estado = `suelo`), e.isAlive && (e.lockControl(!1), e.play(`Idle`, !0))), this.emitirFase(`aterriza`))
  }
  terminar() {
    return this.soltar(), this.aterrizarUsuario(), this.fase = `fin`, !0
  }
  emitirFase(e, t) {
    emitir(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: e,
      t: this.t,
      a: t,
      en: this.encima
    })
  }
};

// Fly's gust when taking off, its wind trail while rising, and the shake and dust when the foes land
var SkyDropFx = class {
  time = 0;
  despegoEn = -1;
  cayeronEn = -1;
  constructor(e, t) {
    this.ctx = e, this.regla = t, this.caster = t.caster, this.rafagaSube = new Rafaga, this.rafagaCae = new Rafaga, this.estela = new Estela, e.fx.floor.addChild(this.rafagaSube.mesh, this.rafagaCae.mesh), e.fx.behind.addChild(this.estela.mesh)
  }
  update(e) {
    this.time += e;
    let t = this.regla,
      n = this.ctx.fx.camX || 0;
    t.fase === `sube` && this.despegoEn < 0 && (this.despegoEn = this.time, this.desde = t.encima), t.aterrizaron && this.cayeronEn < 0 && t.llevados.length && (this.cayeronEn = this.time, this.caida());
    let r = !1;
    if (this.despegoEn >= 0) {
      let e = (this.time - this.despegoEn) / GUST_TIME;
      this.rafagaSube.draw(this.desde, {
        x: 1,
        z: 0
      }, t.radio * 1.2, n, e, this.time, .9), r ||= e < 1
    }
    if (this.cayeronEn >= 0) {
      let e = (this.time - this.cayeronEn) / GUST_TIME;
      this.rafagaCae.draw(this.desde, {
        x: 1,
        z: 0
      }, t.radio * 1.1, n, e, this.time, t.pego ? 1 : .75), r ||= e < 1
    }
    return r ||= this.dibujarEstela(), t.fase === `fin` && !r
  }
  destroy() {
    this.rafagaSube.destroy(), this.rafagaCae.destroy(), this.estela.destroy()
  }
  // Wind from the floor to the user while it rises
  dibujarEstela() {
    let e = this.regla,
      t = this.caster;
    if (e.fase !== `sube` || !t.isAlive) return this.estela.hide(), !1;
    let n = t.depthScale || 1,
      r = t.spriteScreenCenter,
      i = pantalla(this.desde.x, this.desde.z, this.ctx.fx.camX || 0),
      a = Math.min(1, e.t / (SKY_DROP.sube + SKY_DROP.arriba));
    return this.estela.draw({
      tx: i.sx,
      ty: i.sy - 4 * n,
      hx: r.x,
      hy: r.y,
      half: 26 * n,
      nose: 1,
      tail: a,
      time: this.time,
      alpha: 1 - a * .6
    }), !0
  }
  caida() {
    let e = this.regla,
      t = texturas();
    this.ctx.fx.shake(e.pego ? 16 : 6, e.pego ? .4 : .22);
    for (let n of e.llevados) {
      if (n.isRetired) continue;
      let e = n.feetScreenPoint,
        r = n.depthScale || 1;
      this.ctx.fx.smoke.burst(18, n => {
        let i = n / 18 * Math.PI * 2 + Math.random() * .3,
          a = (120 + Math.random() * 90) * r;
        return {
          texture: t.puff,
          x: e.x,
          y: e.y,
          vx: Math.cos(i) * a,
          vy: Math.sin(i) * a * .3 - 14 * r,
          drag: 3,
          life: .5 + Math.random() * .35,
          scaleFrom: .18 * r,
          scaleTo: .52 * r,
          alphaFrom: .6,
          alphaTo: 0,
          tint: Math.random() < .55 ? 13219210 : 15129284,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 3,
          depthScale: r
        }
      })
    }
  }
};

function puntoDe(e, t, n, r) {
  return dentroDeArena(arena(e), apuntar(e, t, n, r), cuerpo.bodyRadius)
}

function lanzar(e, t, n, r, i) {
  let a = new SkyDropRule(e, t, n, puntoDe(e, t, r, alcanceDe(n)));
  return i?.(a), procesos(e).add(a), !0
}

export default {
  ...prSkyDrop,
  cast: (e, t, n, r) => lanzar(e, t, n, r, t => e.fx.add(new SkyDropFx(e, t))),
  bot: {
    wants: (e, {
      d: t
    }) => t <= alcanceDe(e) + (e.radio ?? 30) * .6
  },
  indicator: {
    draw(e, {
      ctx: t,
      caster: n,
      move: r,
      cursor: i,
      toCursor: a
    }) {
      let o = alcanceDe(r);
      e.rangeCircle(n.pos, o), e.target(puntoDe(t, n, i, o), a, r.radio ?? 30, {
        gap: 0,
        fill: .22
      })
    },
    wouldHit: e => alcanzaZona(e, `melee`, puntoDe(e.ctx, e.caster, e.cursor, alcanceDe(e.move)), e.move.radio ?? 30, !0)
  }
};
