import {
  prGrassKnot,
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
  gt as procesos,
  vt as eventos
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
  powerByFoeWeight
} from "/js/effects/basics.js";
import {
  t as Liana
} from "/js/effects/power-whip-art.js";
import {
  grassyFieldLook,
  drawGrassPlant
} from "/js/effects/weather.js";

// Grass Knot (Hierba Lazo): grass grows in a circle on the floor; once it is grown, if the foe is still there,
// thick vines (Bind's) wrap it, lift it (lower than Psychic) and slam it on the floor: the damage lands there.
// Power from the foe's weight (Low Kick's table). Shorter and faster than Psychic. It comes out of the floor:
// it does not catch who is jumping or flying.
var GRASS_KNOT = {
    semillas: .3,    // the seeds fly to the spot (they land one after the other)
    crece: .3,       // the grass grows: the vines come out at the end
    sube: .26,       // lift
    arriba: .1,      // held up
    cae: .07,        // slam
    altura: 38,      // Psychic: 78
    aturde: .35,
    seca: .45,       // the grass and the vines go away
    vacio: .3
  },
  VUELTA = 12,
  VINE_WIDTH = 2.6,  // Bind's vine: 2
  GRASS = {
    pasto: 26,
    flores: 4
  },
  SEEDS = {
    cuantas: 12,     // they land on the edge of the circle and mark it until the grass grows
    vuelo: .22,      // each seed's flight; the last one lands at GRASS_KNOT.semillas
    gravedad: 900,
    color: 8050234   // Leech Seed's
  };

// Grass Knot only catches who is on the floor (the vines come out of it)
function atrapable(e) {
  return !e.isInvulnerable && golpeable(`melee`, e.estado) > 0
}

var GrassKnotRule = class {
  id = nuevoId();
  fase = `aviso`;
  t = 0;
  held = null;
  lifted = !1;
  pego = !1;
  casterLocked = !0;
  constructor(e, t, n, r) {
    this.ctx = e, this.caster = t, this.move = n, this.punto = r, this.radio = n.radio ?? 24, this.casterHits = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Emit`, `Idle`), this.emitirFase(`aviso`)
  }
  update(e) {
    switch (this.t += e, this.fase) {
      case `aviso`:
        if (!this.caster.isAlive || this.caster.hitsTaken > this.casterHits) return this.unlockCaster(), this.fase = `vacio`, this.t = 0, this.emitirFase(`corta`), !1;
        this.t >= GRASS_KNOT.semillas + GRASS_KNOT.crece && this.grab();
        return !1;
      case `sube`:
        return this.updateLift(), !1;
      case `golpe`:
      case `vacio`:
        return this.t >= (this.fase === `golpe` ? GRASS_KNOT.seca : GRASS_KNOT.vacio) && this.terminar();
      case `fin`:
        return !0
    }
  }
  destroy() {
    this.letGo(), this.unlockCaster()
  }
  elegido() {
    let e = null,
      t = 1 / 0;
    for (let n of rivales(this.ctx, this.caster)) {
      if (!atrapable(n)) continue;
      let r = Math.hypot(n.x - this.punto.x, n.z - this.punto.z);
      r <= this.radio + cuerpo.bodyRadius && r < t && (t = r, e = n)
    }
    return e
  }
  grab() {
    this.unlockCaster();
    let e = this.elegido();
    if (!e) return this.fase = `vacio`, this.t = 0, this.emitirFase(`vacio`), void 0;
    this.held = e, this.lifted = e.canBeLaunched, this.fase = `sube`, this.t = 0, this.caster.playOnce(`Shoot`, `Attack`), this.lifted ? (e.startLaunchGrace(GRASS_KNOT.sube + GRASS_KNOT.arriba + GRASS_KNOT.cae + .1), e.immobilize(.15), e.cortarPorAgarre(), e.play(`Hurt`, !1), this.emitirFase(`agarre`, e)) : (this.emitirFase(`agarre`, e), this.slam())
  }
  // Height of the foe while lifted: rises fast, stays a moment, falls hard
  alturaEn(e) {
    let {
      sube: t,
      arriba: n,
      cae: r,
      altura: i
    } = GRASS_KNOT;
    if (e < t) {
      let n = e / t;
      return i * (1 - (1 - n) * (1 - n) * (1 - n))
    }
    if (e < t + n) return i;
    let a = Math.min(1, (e - t - n) / r);
    return i * (1 - a * a)
  }
  updateLift() {
    let e = this.held;
    if (!e || !e.isAlive || e.isRetired) return this.letGo(), this.fase = `vacio`, this.t = 0, void 0;
    e.immobilize(.15), e.altura = this.alturaEn(this.t), this.t >= GRASS_KNOT.sube + GRASS_KNOT.arriba + GRASS_KNOT.cae && this.slam()
  }
  slam() {
    let e = this.held;
    e.altura = 0;
    let t = danar(this.ctx, this.caster, e, {
      moveId: this.move.id,
      poder: powerByFoeWeight(this.caster, e),
      clase: this.move.clase,
      tipo: this.move.tipo,
      contacto: `proyectil`,
      knockback: 0,
      stun: GRASS_KNOT.aturde,
      lanza: this.lifted ? `levanta` : void 0
    }, this.punto);
    this.pego = !!(t && t.dano > 0), this.fase = `golpe`, this.t = 0, this.lifted && e.startLaunchGrace(), this.emitirFase(`azote`, e, t?.dano ?? 0)
  }
  letGo() {
    let e = this.held;
    e && (this.held = null, this.lifted && !e.isRetired && (e.altura = 0))
  }
  unlockCaster() {
    this.casterLocked && (this.casterLocked = !1, this.caster.isAlive && this.caster.lockControl(!1))
  }
  terminar() {
    return this.letGo(), this.unlockCaster(), this.fase = `fin`, !0
  }
  emitirFase(e, t, n) {
    emitir(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: e,
      t: this.t,
      a: t,
      dano: n,
      en: this.punto
    })
  }
};

// Grass of Grassy Terrain in a circle, the floor's shade and the thick vines
var GrassKnotFx = class {
  plantas = [];
  vides = [];
  time = 0;
  apagado = -1;
  slamAt = -1;
  constructor(e, t) {
    this.ctx = e, this.regla = t;
    let n = e.fx.flashRect && e.fx.flashRect.constructor;
    this.g = n ? new n : null, this.g && (this.g.blendMode = `normal`, e.fx.floor.addChild(this.g));
    let r = t.radio,
      i = grassyFieldLook,
      P = t.punto;
    for (let e = 0; e < GRASS.pasto + GRASS.flores; e++) {
      let flor = e >= GRASS.pasto,
        n = Math.sqrt(Math.random()) * r * .95,
        a = Math.random() * Math.PI * 2;
      this.plantas.push({
        x: P.x + Math.cos(a) * n,
        z: P.z + Math.sin(a) * n * .9,
        tipo: flor ? `flor` : `pasto`,
        hojas: flor ? 1 : 3 + (Math.random() * 3 | 0),
        hojasFlor: [{ u: .3, lado: Math.random() < .5 ? -1 : 1, largo: .8 }],
        alto: flor ? 4 + Math.random() * 2 : 4 + Math.random() * 5,
        ancho: 1.4 + Math.random() * 1.2,
        verde: i.verdes[Math.random() * i.verdes.length | 0],
        flor: flor ? i.flores[Math.random() * i.flores.length | 0] : 0,
        petalos: 5,
        fase: Math.random() * Math.PI * 2,
        delay: Math.random() * .25,
        inclina: (Math.random() - .5) * .6
      })
    }
    this.plantas.sort((e, t) => t.z - e.z);
    // Seeds thrown from the user to the edge of the circle before the grass grows (they mark the spot)
    this.semillas = [];
    for (let e = 0; e < SEEDS.cuantas; e++) {
      let n = r * .95,
        a = e / SEEDS.cuantas * Math.PI * 2 + (Math.random() - .5) * .3;
      this.semillas.push({
        at: (GRASS_KNOT.semillas - SEEDS.vuelo) * e / (SEEDS.cuantas - 1),
        x: P.x + Math.cos(a) * n,
        z: P.z + Math.sin(a) * n * .9
      })
    }
    for (let t = 0; t < 8; t++) {
      let n = new Liana(VUELTA, 0, t * 7.3);
      e.fx.world.addChild(n.mesh), this.vides.push(n)
    }
    this.soltarOyente = eventos(e).escuchar(e => {
      e.tipo === `fase` && e.proceso === t.id && e.nombre === `azote` && this.golpe(e.a)
    })
  }
  update(e) {
    this.time += e, this.lanzarSemillas();
    let t = this.regla,
      n = t.fase === `fin` || t.fase === `vacio` || t.fase === `golpe`;
    n && this.apagado < 0 && (this.apagado = this.time);
    let r = this.apagado < 0 ? 1 : 1 - Math.min(1, (this.time - this.apagado) / (t.fase === `vacio` ? GRASS_KNOT.vacio : GRASS_KNOT.seca));
    return this.dibujarPasto(r), this.dibujarVides(r), r <= 0 && t.fase === `fin`
  }
  lanzarSemillas() {
    let e = this.regla.caster;
    for (let t of this.semillas) {
      if (t.lanzada || t.at > this.time) continue;
      if (t.lanzada = !0, !e.isAlive || this.regla.fase !== `aviso`) {
        t.perdida = !0;
        continue
      }
      let n = e.bodyScreenPoint,
        r = pantalla(t.x, t.z, this.ctx.fx.camX || 0),
        i = e.depthScale || 1,
        a = SEEDS.vuelo,
        o = SEEDS.gravedad * i;
      this.ctx.fx.particles.spawn({
        texture: texturas().disc,
        x: n.x,
        y: n.y,
        vx: (r.sx - n.x) / a,
        vy: (r.sy - n.y) / a - o * a / 2,
        gravity: o,
        life: a,
        scaleFrom: .07 * i,
        scaleTo: .06 * i,
        alphaFrom: 1,
        alphaTo: 1,
        tint: SEEDS.color,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 14,
        depthScale: i
      })
    }
  }
  destroy() {
    this.soltarOyente?.(), this.g && !this.g.destroyed && this.g.destroy();
    for (let e of this.vides) e.destroy()
  }
  dibujarPasto(e) {
    let t = this.g;
    if (!t) return;
    if (t.clear(), e <= 0) return;
    let n = this.ctx.fx.camX || 0,
      r = this.regla,
      i = pantalla(r.punto.x, r.punto.z, n),
      a = pantalla(r.punto.x, r.punto.z - r.radio, n),
      o = pantalla(r.punto.x, r.punto.z + r.radio, n),
      brota = Math.max(0, this.time - GRASS_KNOT.semillas),
      s = Math.min(1, brota / GRASS_KNOT.crece);
    t.ellipse(i.sx, (a.sy + o.sy) / 2, r.radio * i.scale * 1.05, Math.max(1, (a.sy - o.sy) / 2) * 1.05).fill({
      color: grassyFieldLook.tint,
      alpha: .22 * e * s
    });
    // The plants grow in the warning time (Grassy Terrain's take 0.6 s: their clock runs faster)
    // The seeds that landed stay on the floor
    for (let r of this.semillas) {
      if (r.perdida || !r.lanzada || this.time < r.at + SEEDS.vuelo) continue;
      let o = pantalla(r.x, r.z, n),
        l = o.scale || 1;
      t.ellipse(o.sx, o.sy, 2.2 * l, 1.5 * l).fill({
        color: SEEDS.color,
        alpha: e
      })
    }
    let c = brota * (.6 / GRASS_KNOT.crece);
    for (let r of this.plantas) drawGrassPlant(t, r, n, e, c)
  }
  // Vines holding the foe tight (3 coils, like Bind's) while it is held; two of them come up from the grass
  dibujarVides(e) {
    let t = this.regla,
      n = t.held ?? this.objetivo;
    if (!n || e <= 0 || !n.isAlive || t.fase !== `sube` && t.fase !== `golpe`) {
      for (let e of this.vides) e.hide();
      return
    }
    t.fase === `sube` && (this.objetivo = n);
    let r = n.feetScreenPoint,
      i = n.depthScale || 1,
      // the body's own size (from the sprite's center), so the coils hold it tight
      a = Math.max(12 * i, (r.y - n.spriteScreenCenter.y) * 1.8),
      o = a * .55,
      s = pantalla(n.x, n.z, this.ctx.fx.camX || 0),
      c = Math.min(1, (t.fase === `sube` ? t.t : 1) / .12);
    this.vides.forEach((t, l) => {
      if (l >= 6) {
        // From the grass to the lowest coil
        let c = l === 6 ? -1 : 1,
          u = [];
        for (let e = 0; e < VUELTA; e++) {
          let t = e / (VUELTA - 1),
            n = s.sx + c * o * .45 * (1 - t * .3) + Math.sin(t * 5 + this.time * 3 + l) * 2 * i,
            d = s.sy + (r.y - a * .2 - s.sy) * t;
          u.push({
            x: n,
            y: d,
            hw: VINE_WIDTH * i,
            u: t
          })
        }
        t.draw(u, {
          time: this.time + l,
          alpha: e * .95,
          aspect: Math.hypot(s.sx - r.x, s.sy - r.y + a * .2) / (6 * i) + 1
        }), t.mesh.zIndex = n.container.zIndex + .002;
        return
      }
      let u = l >> 1,
        d = l & 1,
        f = c * Math.min(1, Math.max(0, (c - u * .15) / .7)),
        p = this.time * 4 + u * 2.1,
        m = o * .66,
        h = r.y - a * (.2 + .25 * u) + Math.sin(p) * 1.2 * i,
        g = d ? 0 : Math.PI,
        _ = [];
      for (let e = 0; e < VUELTA; e++) {
        let t = g + Math.PI * (d ? e / (VUELTA - 1) : 1 - e / (VUELTA - 1));
        _.push({
          x: r.x + Math.cos(t) * m,
          y: h + Math.sin(t) * o * .2 - t / (2 * Math.PI) * a * .14,
          hw: VINE_WIDTH * i,
          u: e / (VUELTA - 1)
        })
      }
      t.draw(_, {
        time: this.time + u,
        alpha: Math.min(1, f * 2) * e * (d ? .95 : .7),
        aspect: Math.PI * m / (6 * i)
      }), t.mesh.zIndex = n.container.zIndex + (d ? .002 : -.002)
    })
  }
  // The slam on the floor: shake, dust and leaves
  golpe(e) {
    if (!e) return;
    let t = texturas(),
      n = e.feetScreenPoint,
      r = e.depthScale || 1;
    this.ctx.fx.shake(this.regla.pego ? 16 : 4, this.regla.pego ? .4 : .22), this.ctx.fx.smoke.burst(14, e => {
      let i = e / 14 * Math.PI * 2 + Math.random() * .3,
        a = (90 + Math.random() * 70) * r;
      return {
        texture: t.puff,
        x: n.x,
        y: n.y,
        vx: Math.cos(i) * a,
        vy: Math.sin(i) * a * .3 - 10 * r,
        drag: 3,
        life: .45 + Math.random() * .3,
        scaleFrom: .16 * r,
        scaleTo: .45 * r,
        alphaFrom: .55,
        alphaTo: 0,
        tint: Math.random() < .5 ? 13219210 : 15129284,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 3,
        depthScale: r
      }
    }), this.ctx.fx.particles.burst(10, () => {
      let e = -Math.PI / 2 + (Math.random() - .5) * 2.4,
        i = (120 + Math.random() * 120) * r;
      return {
        texture: t.disc,
        x: n.x + (Math.random() - .5) * 20 * r,
        y: n.y,
        vx: Math.cos(e) * i,
        vy: Math.sin(e) * i,
        gravity: 700 * r,
        drag: .6,
        life: .5 + Math.random() * .25,
        scaleFrom: .07 * r,
        scaleTo: .05 * r,
        alphaFrom: 1,
        alphaTo: 0,
        tint: grassyFieldLook.verdes[Math.random() * grassyFieldLook.verdes.length | 0],
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 10,
        depthScale: r
      }
    })
  }
};

function puntoDe(e, t, n, r) {
  return dentroDeArena(arena(e), apuntar(e, t, n, r), cuerpo.bodyRadius)
}

function lanzar(e, t, n, r, i) {
  let a = new GrassKnotRule(e, t, n, puntoDe(e, t, r, alcanceDe(n)));
  return i?.(a), procesos(e).add(a), !0
}

export default {
  ...prGrassKnot,
  cast: (e, t, n, r) => lanzar(e, t, n, r, t => e.fx.add(new GrassKnotFx(e, t))),
  bot: {
    wants: (e, {
      d: t
    }) => t <= alcanceDe(e) + (e.radio ?? 24) * .6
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
      e.rangeCircle(n.pos, o), e.target(puntoDe(t, n, i, o), a, r.radio ?? 24, {
        gap: 0,
        fill: .22
      })
    },
    wouldHit: e => alcanzaZona(e, `melee`, puntoDe(e.ctx, e.caster, e.cursor, alcanceDe(e.move)), e.move.radio ?? 24, !0)
  }
};
