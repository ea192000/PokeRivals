import {
  e5_dream as reglas,
  Pi as aviso,
  Ui as tocaPor,
  uo as cuerpo,
  ja as pantalla,
  zi as entre,
  Xi as dirDe
} from "/js/rules/regions.js";
import {
  l as enAlcance
} from "/js/rules/rules.js";
import {
  $ as rivales,
  gt as lista,
  v as golpear,
  h as curarDe
} from "/js/game/curves.js";
import {
  p as direccion,
  f as alcanceDe,
  m as enCarril,
  t as texturas
} from "/js/game/textures.js";
import {
  CreepingShadow
} from "/js/effects/creeping-shadow.js";
import {
  o as anchoDeGuia
} from "/js/game/indicator-shapes.js";
import {
  t as ReglaPorFases
} from "/js/rules/phase-rule.js";
import {
  t as VistaDeRegla
} from "/js/rules/rule-visual.js";
import {
  zoneScale
} from "/js/effects/range.js";

// Dream Eater: the Pokémon stays still. A shadow leaves it along the ground to the rival and
// comes back. Only if the rival is asleep: it gets under them, grows and holds them asleep while Astonish's shadow
// rises behind them (pink smoke and two glowing eyes), damages them, comes back as a cloud and, on arrival, heals half (drain; Sheer Force removes it and Liquid Ooze flips it, like Leech Life).
var V = {
    ida: 420,
    vuelta: 300,
    vueltaVacia: 900,
    toca: 14,
    asoma: .6,
    // The rival is held (still and asleep) this long, renewed on every tick while the shadow is under it: if the move
    // is cut short, nobody renews it and it wakes up by itself
    retiene: .15,
    // The shadow under the target: how long it takes to get there, and how far it shows around it
    meterse: .16,
    charco: 16,
    // What it takes to fade once it is back
    apaga: .14
  },
  COLOR = {
    // The pink of the Psychic type
    rim: 0xe02f92,
    core: 0x8a1258,
    nube: [0xf0509c, 0xb8347e, 0xff9ccc]
  },
  HUMO = {
    humo: 0x9a2468,
    claro: 0xee68a8,
    ojo: 16763135
  };

// The marked point, no farther than the range: the shadow goes up to there
function puntoDe(ctx, caster, punto, move) {
  return enAlcance(ctx, caster, punto, alcanceDe(move) || 200)
}

class Comesuenos extends ReglaPorFases {
  fase = `carga`;
  constructor(ctx, caster, move, punto) {
    super(ctx, caster, move);
    this.carga = aviso.corto;
    this.dir = direccion(caster.pos, punto, dirDe(caster.direction));
    this.alcance = entre(caster.pos, punto);
    this.zone = zoneScale(caster);
    this.origen = caster.pos;
    this.pos = caster.pos;
    this.recorrido = 0;
    caster.lockControl(!0), caster.faceTowardWorld(punto), caster.playOnce(`Charge`, `Emit`, `Idle`);
  }
  update(e) {
    this.t += e;
    let c = this.caster;
    if (!c.isAlive) return this.liberar(), !0;
    if (this.fase === `carga`) {
      if (this.cortadoEnElAviso) return this.ahogado = !0, this.liberar(), this.emitirFase(`ahogo`), !0;
      this.t >= this.carga && (this.fase = `ida`, c.playOnce(`Shoot`, `Attack`, `Idle`), this.emitirFase(`sale`));
      return !1;
    }
    if (this.fase === `ida`) {
      this.recorrido = Math.min(this.alcance, this.recorrido + V.ida * e);
      this.pos = {
        x: this.origen.x + this.dir.x * this.recorrido,
        z: this.origen.z + this.dir.z * this.recorrido
      };
      let b = this.tocado();
      b ? this.llegar(b) : this.recorrido >= this.alcance && this.volver(!1);
      return !1;
    }
    if (this.fase === `asoma`) {
      let b = this.blanco;
      b?.isAlive && this.retener(b);
      (this.t - this.asomaDesde >= V.asoma || !b?.isAlive) && this.comer(b);
      return !1;
    }
    // return: goes towards where the caster is now
    let dx = c.x - this.pos.x,
      dz = c.z - this.pos.z,
      d = Math.hypot(dx, dz),
      paso = (this.conNube ? V.vuelta : V.vueltaVacia) * e;
    if (d <= paso + 4) {
      this.conNube && this.dano > 0 && (this.move.drenar ?? 0) > 0 && curarDe(this.ctx, c, this.dano, this.move.drenar, this.blanco);
      this.emitirFase(`vuelve`, {
        cura: this.conNube
      });
      return this.liberar(), !0;
    }
    this.pos = {
      x: this.pos.x + dx / d * paso,
      z: this.pos.z + dz / d * paso
    };
    return !1;
  }
  tocado() {
    for (let e of rivales(this.ctx, this.caster)) {
      if (e.isInvulnerable || tocaPor(`proyectil`, e.estado) === 0) continue;
      if (Math.hypot(e.x - this.pos.x, e.z - this.pos.z) <= V.toca * this.zone + cuerpo.bodyRadius) return e;
    }
    return null;
  }
  llegar(b) {
    if (!b.isAsleep) return this.blanco = b, this.emitirFase(`despierto`, {
      a: b,
      en: b.pos
    }), this.volver(!1);
    this.blanco = b, this.fase = `asoma`, this.asomaDesde = this.t, this.toque = this.pos, this.retener(b), this.emitirFase(`asoma`, {
      a: b,
      en: b.pos
    });
  }
  // Once the shadow has reached it, the rival stays asleep until the damage: neither the end of its sleep nor
  // somebody else's hit saves it
  retener(b) {
    b.immobilize(V.retiene), b.isAsleep ? b.sleepLeft = Math.max(b.sleepLeft, V.retiene) : b.sleep(V.retiene), this.pos = b.pos
  }
  comer(b) {
    if (!b?.isAlive || !b.isAsleep) return this.emitirFase(`despierto`, {
      a: b,
      en: b?.pos
    }), this.volver(!1);
    let r = golpear(this.ctx, this.caster, b, {
      moveId: this.move.id,
      poder: this.move.poder,
      clase: this.move.clase,
      tipo: this.move.tipo,
      contacto: `proyectil`,
      knockback: 0,
      stun: .1
    }, this.toque);
    this.dano = r?.dano ?? 0;
    this.emitirFase(`come`, {
      a: b,
      en: b.pos,
      dano: this.dano
    });
    this.volver(this.dano > 0);
  }
  volver(conNube) {
    this.fase = `vuelta`, this.conNube = conNube;
  }
}

class VistaComesuenos extends VistaDeRegla {
  acc = 0;
  // The radius of the shadow's head, how far its edge has crawled and how long it has been fading
  cabeza = 0;
  corre = 0;
  apagada = 0;
  constructor(ctx, regla) {
    super(ctx, regla);
    this.sombra = this.pieza(new CreepingShadow(ctx, COLOR));
  }
  dibujar(dt) {
    this.dt = dt;
    let r = this.regla,
      z = r.zone,
      cam = this.ctx.fx.camX;
    if (r.liberada && (this.apagada += dt) >= V.apaga) return !0;
    let carga = r.fase === `carga`,
      k = carga ? Math.min(1, r.t / r.carga) : 1,
      b = r.fase === `asoma` ? r.blanco : null,
      m = b ? Math.min(1, (r.t - r.asomaDesde) / V.meterse) : 1,
      // It gathers under the Pokémon, goes out with a small head and opens under the target
      radio = carga ? (10 + 6 * k) * z : b ? this.radioBajo(b, z) : 9 * z;
    this.cabeza += (radio - this.cabeza) * Math.min(1, dt * 16);
    this.corre += dt * (r.fase === `vuelta` ? -90 : 90);
    this.sombra.draw(r.fase === `ida` || b ? r.origen : this.caster.pos, m < 1 ? {
      // From where it touched it to right under it
      x: r.toque.x + (r.pos.x - r.toque.x) * m,
      z: r.toque.z + (r.pos.z - r.toque.z) * m
    } : carga ? this.caster.pos : r.pos, {
      tail: 6.5 * z,
      head: this.cabeza,
      crawl: this.corre,
      alpha: k * (1 - this.apagada / V.apaga)
    }, cam);
    if (r.liberada) return !1;
    b && this.silueta(r);
    if (r.fase === `vuelta` && r.conNube) {
      let q = pantalla(r.pos.x, r.pos.z, cam),
        s = q.scale * r.zone,
        tx = texturas();
      for (this.acc += dt * 60; this.acc >= 1;) {
        --this.acc;
        this.ctx.fx.smoke.spawn({
          texture: tx.puff,
          x: q.sx + (Math.random() - .5) * 14 * s,
          y: q.sy - (14 + Math.random() * 10) * s,
          vx: (Math.random() - .5) * 10 * s,
          vy: -(6 + Math.random() * 10) * s,
          drag: 1.4,
          life: .45 + Math.random() * .3,
          scaleFrom: .14 * s,
          scaleTo: .34 * s,
          alphaFrom: .55,
          alphaTo: 0,
          tint: COLOR.nube[Math.floor(Math.random() * COLOR.nube.length)],
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.4,
          depthScale: q.scale
        });
      }
    }
    return !1;
  }
  // Astonish's shadow: pink smoke rising behind the sleeping rival and two glowing eyes
  silueta(r) {
    let b = r.blanco;
    if (!b?.isAlive) return;
    let tx = texturas(),
      k = (r.t - r.asomaDesde) / V.asoma,
      depth = b.depthScale ?? 1,
      s = depth * r.zone,
      p = b.feetScreenPoint,
      cuerpo = 14 + 16 * Math.min(1, k * 2);
    for (this.humo = (this.humo ?? 0) + this.dt * 70; this.humo >= 1;) {
      --this.humo;
      let a = Math.random() * Math.PI * 2,
        v = (.3 + Math.random() * .7) * 40 * s;
      this.ctx.fx.smoke.spawn({
        texture: tx.puff,
        x: p.x + Math.cos(a) * 10 * s,
        y: p.y - cuerpo * s + Math.sin(a) * 6 * s,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v * .6 - 22 * s,
        drag: 2.4,
        life: .5 + Math.random() * .25,
        scaleFrom: .3 * s,
        scaleTo: .8 * s,
        alphaFrom: .75,
        alphaTo: 0,
        tint: Math.random() < .7 ? HUMO.humo : HUMO.claro,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 2.8,
        depthScale: depth
      });
    }
    if (!this.ojos && k > .25) {
      this.ojos = !0;
      for (let l of [-1, 1]) this.ctx.fx.particles.spawn({
        texture: tx.glow,
        x: p.x + l * 9 * s,
        y: p.y - (cuerpo + 12) * s,
        life: .4,
        scaleFrom: .08 * s,
        scaleTo: .3 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: HUMO.ojo,
        blend: `add`,
        depthScale: depth
      });
    }
  }
  // Under the target: wider than its drawing, whatever its size
  radioBajo(b, z) {
    return (b.data?.anchoPx ?? 28) / 2 * (b.sizeFactor || 1) + V.charco * z
  }
}

function lanzar(e, t, n, r, ver) {
  let a = new Comesuenos(e, t, n, puntoDe(e, t, r, n));
  return ver?.(a), lista(e).add(a), !0;
}
var d = {
  ...reglas,
  cast: (e, t, n, r) => lanzar(e, t, n, r, t => e.fx.add(new VistaComesuenos(e, t))),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= (alcanceDe(e) || 200) * .9 && n.isAsleep
  },
  indicator: {
    draw(e, {
      ctx: t,
      caster: n,
      move: r,
      cursor: i,
      toCursor: a
    }) {
      let o = puntoDe(t, n, i, r),
        s = zoneScale(n);
      e.rangeCircle(n.pos, alcanceDe(r) || 200), e.flatLane(n.pos, a, entre(n.pos, o), 6 * s), e.target(o, a, anchoDeGuia(V.toca * s), {
        gap: 0,
        fill: .2
      }), e.feetRing(n, a)
    },
    // The same measure the shadow touches with
    wouldHit({
      ctx: e,
      caster: t,
      move: n,
      cursor: r,
      toCursor: i
    }) {
      let a = entre(t.pos, puntoDe(e, t, r, n)),
        o = V.toca * zoneScale(t) + cuerpo.bodyRadius;
      return rivales(e, t).some(e => !e.isInvulnerable && tocaPor(`proyectil`, e.estado) !== 0 && enCarril(t.pos, i, a, () => o, e.pos))
    }
  }
};
export {
  d as
  default
};
