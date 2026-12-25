import {
  e6_nightmare as reglas,
  Pi as aviso,
  Ui as tocaPor,
  uo as cuerpo,
  ja as pantalla,
  Xi as dirDe
} from "/js/rules/regions.js";
import {
  $ as rivales,
  gt as lista,
  v as golpear
} from "/js/game/curves.js";
import {
  p as direccion,
  f as alcanceDe,
  t as texturas
} from "/js/game/textures.js";
import {
  n as Lienzo
} from "/js/engine/canvas-renderer.js";
import {
  t as discoPiso
} from "/js/game/floor-shapes.js";
import {
  t as ReglaPorFases
} from "/js/rules/phase-rule.js";
import {
  t as VistaDeRegla
} from "/js/rules/rule-visual.js";

// Nightmare: like Dream Eater (dream-eater.js), with the shadow in red. Only if the rival is asleep:
// it leaves them motionless while the shadow (smoke and two eyes) rises behind them, takes a FRACTION of their
// max HP as fixed damage (the hit wakes them) and the shadow returns. It does not heal.
var V = {
    ida: 420,
    vuelta: 900,
    toca: 14,
    asoma: .6
  },
  PARTE = .25,
  // Fixed damage is written divided by 0.4 (curvas-*.js, Di)
  BASE = .4,
  COLOR = {
    sombra: 5900303
  },
  HUMO = {
    humo: 6029324,
    claro: 11678752,
    ojo: 16733525
  };

class Pesadilla extends ReglaPorFases {
  fase = `carga`;
  constructor(ctx, caster, move, punto) {
    super(ctx, caster, move);
    this.carga = aviso.corto;
    this.dir = direccion(caster.pos, punto, dirDe(caster.direction));
    this.alcance = alcanceDe(move) || 200;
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
      b ? this.llegar(b) : this.recorrido >= this.alcance && this.volver();
      return !1;
    }
    if (this.fase === `asoma`) {
      let b = this.blanco;
      b?.isAlive && b.immobilize(.15);
      (this.t - this.asomaDesde >= V.asoma || !b?.isAlive) && this.atormentar(b);
      return !1;
    }
    // return: goes towards where the caster is now
    let dx = c.x - this.pos.x,
      dz = c.z - this.pos.z,
      d = Math.hypot(dx, dz),
      paso = V.vuelta * e;
    if (d <= paso + 4) return this.emitirFase(`vuelve`), this.liberar(), !0;
    this.pos = {
      x: this.pos.x + dx / d * paso,
      z: this.pos.z + dz / d * paso
    };
    return !1;
  }
  tocado() {
    for (let e of rivales(this.ctx, this.caster)) {
      if (e.isInvulnerable || tocaPor(`proyectil`, e.estado) === 0) continue;
      if (Math.hypot(e.x - this.pos.x, e.z - this.pos.z) <= V.toca + cuerpo.bodyRadius) return e;
    }
    return null;
  }
  llegar(b) {
    if (!b.isAsleep) return this.blanco = b, this.emitirFase(`despierto`, {
      a: b,
      en: b.pos
    }), this.volver();
    this.blanco = b, this.fase = `asoma`, this.asomaDesde = this.t, b.immobilize(.15), this.emitirFase(`asoma`, {
      a: b,
      en: b.pos
    });
  }
  atormentar(b) {
    if (!b?.isAlive || !b.isAsleep) return this.emitirFase(`despierto`, {
      a: b,
      en: b?.pos
    }), this.volver();
    let r = golpear(this.ctx, this.caster, b, {
      moveId: this.move.id,
      poder: 0,
      clase: this.move.clase,
      tipo: this.move.tipo,
      contacto: `proyectil`,
      knockback: 0,
      stun: .1,
      danoFijo: Math.max(1, b.maxHp * PARTE) / BASE,
      // It always wakes them, also from Rest
      wakes: !0
    }, this.pos);
    this.emitirFase(`pesadilla`, {
      a: b,
      en: b.pos,
      dano: r?.dano ?? 0
    });
    this.volver();
  }
  volver() {
    this.fase = `vuelta`;
  }
}

class VistaPesadilla extends VistaDeRegla {
  constructor(ctx, regla) {
    super(ctx, regla);
    this.g = this.pieza(new Lienzo());
    ctx.fx.floor.addChild(this.g);
  }
  dibujar(dt) {
    this.dt = dt;
    let r = this.regla,
      g = this.g,
      cam = this.ctx.fx.camX;
    if (g.clear(), r.ahogado || r.liberada && r.fase === `vuelta` && !r.pos) return !0;
    if (r.fase === `carga`) {
      let k = Math.min(1, r.t / r.carga);
      return discoPiso(g, this.caster.pos, 10 + 6 * k, cam, COLOR.sombra, .35 * k), !1;
    }
    if (r.liberada) return !0;
    // The shadow extends from the Pokémon and turns the whole path dark red; on the way back it is gathered up
    let desde = r.fase === `vuelta` ? this.caster.pos : r.origen,
      lat = 1 + .12 * Math.sin(this.time * 14);
    this.banda(g, desde, r.pos, 7 * lat, cam, .5);
    this.banda(g, desde, r.pos, 3.5 * lat, cam, .45, 0);
    discoPiso(g, r.pos, 9 * lat, cam, COLOR.sombra, .55);
    r.fase === `asoma` && this.silueta(r);
    return !1;
  }
  // Red smoke rising behind the sleeping rival and two glowing eyes
  silueta(r) {
    let b = r.blanco;
    if (!b?.isAlive) return;
    let tx = texturas(),
      k = (r.t - r.asomaDesde) / V.asoma,
      s = b.depthScale ?? 1,
      p = b.feetScreenPoint,
      alto = 14 + 16 * Math.min(1, k * 2);
    for (this.humo = (this.humo ?? 0) + this.dt * 70; this.humo >= 1;) {
      --this.humo;
      let a = Math.random() * Math.PI * 2,
        v = (.3 + Math.random() * .7) * 40 * s;
      this.ctx.fx.smoke.spawn({
        texture: tx.puff,
        x: p.x + Math.cos(a) * 10 * s,
        y: p.y - alto * s + Math.sin(a) * 6 * s,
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
        depthScale: s
      });
    }
    if (!this.ojos && k > .25) {
      this.ojos = !0;
      for (let l of [-1, 1]) this.ctx.fx.particles.spawn({
        texture: tx.glow,
        x: p.x + l * 9 * s,
        y: p.y - (alto + 12) * s,
        life: .4,
        scaleFrom: .08 * s,
        scaleTo: .3 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: HUMO.ojo,
        blend: `add`,
        depthScale: s
      });
    }
  }
  banda(g, a, b, ancho, cam, alfa, color = COLOR.sombra) {
    let dx = b.x - a.x,
      dz = b.z - a.z,
      d = Math.hypot(dx, dz);
    if (d < 1) return;
    let nx = -dz / d * ancho,
      nz = dx / d * ancho,
      p = [pantalla(a.x + nx, a.z + nz, cam), pantalla(b.x + nx, b.z + nz, cam), pantalla(b.x - nx, b.z - nz, cam), pantalla(a.x - nx, a.z - nz, cam)];
    g.poly(p.flatMap(q => [q.sx, q.sy]), !0).fill({
      color,
      alpha: alfa
    });
  }
}

function lanzar(e, t, n, r, ver) {
  let a = new Pesadilla(e, t, n, r);
  return ver?.(a), lista(e).add(a), !0;
}
var d = {
  ...reglas,
  cast: (e, t, n, r) => lanzar(e, t, n, r, t => e.fx.add(new VistaPesadilla(e, t))),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= (alcanceDe(e) || 200) * .9 && n.isAsleep
  },
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.arrow(t.pos, r, alcanceDe(n) || 200, 10)
    },
    wouldHit: () => !0
  }
};
export {
  d as
  default
};
