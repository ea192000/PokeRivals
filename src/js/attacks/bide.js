import {
  e5_bide as reglas,
  Pi as aviso,
  $a as mapaDe,
  no as dentroDelMapa,
  Ui as tocaPor,
  uo as cuerpo,
  Xi as dirDe
} from "/js/rules/regions.js";
import {
  $ as rivales,
  gt as lista,
  v as golpear,
  yt as emitir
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
  t as ReglaPorFases
} from "/js/rules/phase-rule.js";
import {
  t as VistaDeRegla
} from "/js/rules/rule-visual.js";
import {
  zoneScale,
  chargeReach
} from "/js/effects/range.js";

// Bide: when cast you choose a direction. It holds for 1.2 s inside a red sphere: it takes the
// damage, but is neither interrupted nor pushed. Then it shoots off towards where it aimed and returns
// double what it received to the first one it touches (fixed damage: the text ÷ 0.4). If nobody is there, it fails.
// With its Z crystal it does not wait to receive a hit: it shoots off after a short warning and hits with power.
var T = {
    aguanta: 1.2,
    velocidad: 720,
    choque: 2.2,
    devuelve: 2,
    recupera: .2
  },
  COLOR = {
    esfera: 16729156,
    borde: 16742263,
    brillo: 16764108
  };

class Venganza extends ReglaPorFases {
  fase = `aguanta`;
  recibido = 0;
  constructor(ctx, caster, move, punto) {
    super(ctx, caster, move);
    this.dir = direccion(caster.pos, punto, dirDe(caster.direction));
    this.alcance = alcanceDe(move) || 180;
    this.vidaAntes = caster.hp;
    this.touch = chargeReach(caster, T.choque);
    this.zPower = window.__PR_Z?.fixedPower?.(caster, move.id) ?? 0;
    this.holds = this.zPower ? aviso.corto : T.aguanta;
    caster.lockControl(!0), caster.faceTowardWorld(punto), caster.setArmored(!0), caster.playHold?.(`Charge`, 0);
    this.emitirFase(`aguanta`);
  }
  update(e) {
    this.t += e;
    let c = this.caster;
    if (!c.isAlive) return this.terminar(), !0;
    if (this.fase === `aguanta`) {
      c.setArmored(!0), c.lockControl(!0);
      c.hp < this.vidaAntes && (this.recibido += this.vidaAntes - c.hp);
      this.vidaAntes = c.hp;
      this.t >= this.holds && (this.fase = `carrera`, this.t = 0, this.origen = c.pos, c.setArmored(!1), c.releaseHold?.(), c.playHold?.(`Attack`, .5), this.emitirFase(`sale`));
      return !1;
    }
    if (this.fase === `carrera`) {
      let hecho = Math.min(this.alcance, T.velocidad * this.t),
        quiero = {
          x: this.origen.x + this.dir.x * hecho,
          z: this.origen.z + this.dir.z * hecho
        },
        p = dentroDelMapa(mapaDe(this.ctx), c.pos, quiero, cuerpo.bodyRadius),
        trabado = p.x !== quiero.x || p.z !== quiero.z;
      c.x = p.x, c.z = p.z;
      let b = this.tocado();
      if (b) return this.chocar(b), !1;
      (hecho >= this.alcance || trabado) && this.fallar();
      return !1;
    }
    return this.t >= T.recupera && (this.terminar(), !0);
  }
  tocado() {
    for (let e of rivales(this.ctx, this.caster)) {
      if (e.isInvulnerable || tocaPor(`melee`, e.estado) === 0) continue;
      if (Math.hypot(e.x - this.caster.x, e.z - this.caster.z) <= this.touch) return e;
    }
    return null;
  }
  chocar(b) {
    let dano = this.zPower || this.recibido * T.devuelve / .4;
    let r = dano > 0 ? golpear(this.ctx, this.caster, b, {
      moveId: this.move.id,
      poder: this.zPower,
      clase: this.move.clase,
      tipo: this.move.tipo,
      contacto: `melee`,
      knockback: 40,
      stun: .25,
      ...this.zPower ? {} : { danoFijo: dano }
    }, this.caster.pos) : null;
    dano > 0 || emitir(this.ctx, {
      tipo: `cartel`,
      a: this.caster,
      cual: `falla`
    });
    this.emitirFase(`golpe`, {
      a: b,
      en: b.pos,
      dano: r?.dano ?? 0
    });
    this.fase = `recupera`, this.t = 0;
  }
  fallar() {
    this.emitirFase(`fallo`), this.fase = `recupera`, this.t = 0;
  }
  terminar() {
    this.fase = `fin`, this.caster.isAlive && (this.caster.setArmored(!1), this.caster.releaseHold?.()), this.liberar();
  }
  destroy() {
    this.caster.isAlive && this.caster.setArmored(!1), super.destroy();
  }
}

// Protect's red sphere while it holds, and a trail as it shoots off
class VistaVenganza extends VistaDeRegla {
  acc = 0;
  constructor(ctx, regla) {
    super(ctx, regla);
    this.zone = zoneScale(this.caster);
    this.g = this.pieza(new Lienzo());
    (this.caster.container.parent ?? ctx.fx.world).addChild(this.g);
  }
  dibujar(dt) {
    let r = this.regla,
      g = this.g,
      c = this.caster;
    if (g.clear(), r.fase === `fin` || !c.isAlive) return !0;
    // The body's center: halfway between the feet and the head (the sprite's center falls at the feet)
    let s = c.depthScale ?? 1,
      tex = c.currentTexture,
      altoTex = (tex?.frame?.height ?? tex?.height ?? 40) * Math.abs(c.renderScale?.y ?? 1),
      cima = c.spriteScreenCenter.y - altoTex / 2;
    this.medio ??= Math.max(10 * s, (c.feetScreenPoint.y - cima) / 2) / s;
    let p = {
      x: c.feetScreenPoint.x,
      y: c.feetScreenPoint.y - this.medio * s
    };
    if (r.fase === `aguanta`) {
      let k = Math.min(1, r.t / .15),
        R = 24 * s * (.7 + .3 * k) * (1 + .04 * Math.sin(this.time * 10));
      g.circle(p.x, p.y, R).fill({
        color: COLOR.esfera,
        alpha: .18 * k
      }).stroke({
        width: 2 * s,
        color: COLOR.borde,
        alpha: .75 * k
      });
      g.circle(p.x, p.y, R * .82).stroke({
        width: 1 * s,
        color: COLOR.brillo,
        alpha: .35 * k
      });
      g.ellipse(p.x - R * .38, p.y - R * .42, R * .2, R * .12).fill({
        color: 16777215,
        alpha: .45 * k
      });
      g.zIndex = c.container.zIndex + .01;
      return !1;
    }
    if (r.fase === `carrera`) {
      let tx = texturas();
      for (this.acc += dt * 60; this.acc >= 1;) --this.acc, this.ctx.fx.particles.spawn({
        texture: tx.streak ?? tx.glow,
        x: p.x + (Math.random() - .5) * 14 * s,
        y: p.y + (Math.random() - .5) * 14 * s,
        vx: -r.dir.x * 200 * s,
        vy: -r.dir.z * 120 * s,
        drag: 4,
        life: .16,
        scaleFrom: .3 * s,
        scaleTo: .06 * s,
        alphaFrom: .9,
        alphaTo: 0,
        tint: COLOR.esfera,
        blend: `add`,
        faceVelocity: !0,
        stretch: 2.2,
        depthScale: s
      });
    }
    return !1;
  }
  alFase(e) {
    if (e.nombre !== `golpe` || !e.a || !e.dano) return;
    let tx = texturas(),
      q = e.a.spriteScreenCenter,
      s = e.a.depthScale ?? 1;
    this.ctx.fx.particles.spawn({
      texture: tx.glow,
      x: q.x,
      y: q.y,
      life: .28,
      scaleFrom: .4 * this.zone * s,
      scaleTo: 1.4 * this.zone * s,
      alphaFrom: .9,
      alphaTo: 0,
      tint: COLOR.esfera,
      blend: `add`,
      depthScale: s
    });
    this.ctx.fx.shake(5, .14), e.a.flashTint(COLOR.esfera, .14);
  }
}

function lanzar(e, t, n, r, ver) {
  let a = new Venganza(e, t, n, r);
  return ver?.(a), lista(e).add(a), !0;
}
var d = {
  ...reglas,
  cast: (e, t, n, r) => lanzar(e, t, n, r, t => e.fx.add(new VistaVenganza(e, t))),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= 90 && n.isAttacking
  },
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.arrow(t.pos, r, alcanceDe(n) || 180, cuerpo.bodyRadius * zoneScale(t))
    },
    wouldHit: () => !0
  }
};
export {
  d as
  default
};
