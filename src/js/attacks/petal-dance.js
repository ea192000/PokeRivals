import {
  e5_petal as reglas,
  Pi as aviso,
  Ui as tocaPor,
  uo as cuerpo,
  ja as pantalla
} from "/js/rules/regions.js";
import {
  $ as rivales,
  gt as lista,
  Gt as azarDe,
  v as golpear,
  p as confundir
} from "/js/game/curves.js";
import {
  t as texturas
} from "/js/game/textures.js";
import {
  l as tocables
} from "/js/game/indicator-shapes.js";
import {
  n as Lienzo
} from "/js/engine/canvas-renderer.js";
import {
  t as ReglaPorFases
} from "/js/rules/phase-rule.js";
import {
  t as VistaDeRegla
} from "/js/rules/rule-visual.js";

// Petal Dance: it stays still dancing and 3 petals spin around it (one and a half turns).
// Each petal hits the first one it touches once. At the end it is left confused for 1.5 s.
var T = {
    dura: 1.2,
    vueltas: 1.5,
    petalos: 3,
    tocaRadio: 12,
    confusion: 1.5
  },
  COLOR = {
    petalo: 16749770,
    borde: 13914738,
    centro: 16769264,
    chicos: [16749770, 16764125, 16742586, 16777215]
  };

class Danza extends ReglaPorFases {
  pegaron = [];
  constructor(ctx, caster, move) {
    super(ctx, caster, move);
    this.carga = aviso.corto;
    this.radio = move.radio ?? 50;
    // The battle's own random: the angle decides whom each petal hits, so it must be the same on every device
    this.base = azarDe(ctx).siguiente() * Math.PI * 2;
    caster.lockControl(!0), caster.playOnce(`Charge`, `Emit`, `Idle`);
  }
  posDe(i, t = this.t) {
    let k = Math.min(1, Math.max(0, (t - this.carga) / T.dura)),
      a = this.base + i / T.petalos * Math.PI * 2 + k * T.vueltas * Math.PI * 2,
      c = this.caster;
    return {
      x: c.x + Math.cos(a) * this.radio,
      z: c.z + Math.sin(a) * this.radio * .9,
      a
    };
  }
  update(e) {
    this.t += e;
    if (this.t < this.carga) return this.cortadoEnElAviso ? (this.ahogado = !0, this.liberar(), this.emitirFase(`ahogo`), !0) : !1;
    this.bailando || (this.bailando = !0, this.caster.playOnce(`Attack`, `Emit`, `Idle`), this.emitirFase(`baila`));
    if (this.t < this.carga + T.dura) return this.caster.isAlive ? (this.alcanzar(), !1) : !0;
    this.liberar(), this.caster.isAlive && confundir(this.ctx, this.caster, T.confusion, true);
    return !0;
  }
  // A petal hits when it passes through the rival's angle, if the rival is within the radius (it
  // does not need to be exactly on the ring). This way each petal hits once, one after another.
  alcanzar() {
    let c = this.caster;
    for (let i = 0; i < T.petalos; i++) {
      if (this.pegaron[i]) continue;
      let p = this.posDe(i);
      for (let e of rivales(this.ctx, c)) {
        if (e.isInvulnerable || tocaPor(`proyectil`, e.estado) === 0) continue;
        if (Math.hypot(e.x - c.x, e.z - c.z) > this.radio + cuerpo.bodyRadius) continue;
        let dif = Math.atan2(e.z - c.z, e.x - c.x) - Math.atan2(p.z - c.z, p.x - c.x);
        if (Math.abs(Math.atan2(Math.sin(dif), Math.cos(dif))) > .35) continue;
        this.pegaron[i] = !0;
        let r = golpear(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `proyectil`,
          factor: 1 / T.petalos,
          knockback: 8,
          stun: .14
        }, p);
        this.emitirFase(`petalo`, {
          a: e,
          en: e.pos,
          dano: r?.dano ?? 0,
          cual: i
        });
        break;
      }
    }
  }
}

function dibujarPetalo(g, x, y, s, ang, alfa) {
  let L = 7 * s,
    W = 3.2 * s,
    c = Math.cos(ang),
    sn = Math.sin(ang),
    pts = [];
  for (let i = 0; i <= 12; i++) {
    let u = i / 12 * Math.PI * 2,
      px = Math.cos(u) * L,
      py = Math.sin(u) * W * (1 - .45 * Math.cos(u));
    pts.push(x + px * c - py * sn, y + px * sn + py * c);
  }
  g.poly(pts, !0).fill({
    color: COLOR.petalo,
    alpha: alfa
  }).stroke({
    width: .8 * s,
    color: COLOR.borde,
    alpha: alfa
  });
  g.circle(x - c * L * .45, y - sn * L * .45, 1.2 * s).fill({
    color: COLOR.centro,
    alpha: alfa
  });
}

class VistaDanza extends VistaDeRegla {
  acc = 0;
  constructor(ctx, regla) {
    super(ctx, regla);
    this.g = this.pieza(new Lienzo());
    ctx.fx.world.addChild(this.g);
  }
  alFase(e) {
    if (e.nombre !== `petalo` || !e.a) return;
    let tx = texturas(),
      p = e.a.spriteScreenCenter,
      s = e.a.depthScale ?? 1;
    for (let i = 0; i < 8; i++) this.chico(tx, p.x, p.y, s, 1.4);
    e.dano && e.a.flashTint(COLOR.petalo, .1);
  }
  dibujar(dt) {
    let r = this.regla,
      g = this.g,
      c = this.caster,
      cam = this.ctx.fx.camX;
    if (g.clear(), r.ahogado) return !0;
    let t = this.time,
      fin = r.carga + T.dura;
    if (t >= fin || !c.isAlive) return c.isAlive && c.setSquash(1), g.clear(), t >= fin + .1 || !c.isAlive;
    let s = c.depthScale ?? 1,
      alto = (c.feetScreenPoint.y - c.spriteScreenCenter.y) / s + 4;
    if (t >= r.carga) {
      let k = (t - r.carga) / T.dura;
      c.setSquash(1 + .05 * Math.sin(t * 16), 1 - .05 * Math.sin(t * 16));
      for (let i = 0; i < T.petalos; i++) {
        if (r.pegaron[i]) continue;
        let p = r.posDe(i, t),
          q = pantalla(p.x, p.z, cam),
          y = q.sy - (alto + 6 * Math.sin(t * 7 + i)) * q.scale;
        dibujarPetalo(g, q.sx, y, q.scale * 1.3, p.a + Math.PI / 2 + t * 3, Math.min(1, k * 6));
      }
      g.zIndex = c.container.zIndex + .01;
      // Little petals that jump off the dancer, like Quiver Dance's feathers
      let tx = texturas(),
        cen = c.spriteScreenCenter;
      for (this.acc += dt * 26; this.acc >= 1;) --this.acc, this.chico(tx, cen.x, cen.y, s, 1);
    }
    return !1;
  }
  chico(tx, x, y, s, fuerza) {
    let a = Math.random() * Math.PI * 2,
      v = (40 + Math.random() * 70) * s * fuerza;
    this.ctx.fx.particles.spawn({
      texture: tx.glow,
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v * .6 - 40 * s,
      gravity: 90 * s,
      drag: 1.5,
      life: .6 + Math.random() * .4,
      scaleFrom: .09 * s,
      scaleTo: .05 * s,
      alphaFrom: 1,
      alphaTo: 0,
      tint: COLOR.chicos[Math.floor(Math.random() * COLOR.chicos.length)],
      rotation: Math.random() * 6.28,
      rotationSpeed: (Math.random() - .5) * 8,
      depthScale: s
    });
  }
}

function lanzar(e, t, n, r, ver) {
  let a = new Danza(e, t, n, r);
  return ver?.(a), lista(e).add(a), !0;
}
var d = {
  ...reglas,
  cast: (e, t, n, r) => lanzar(e, t, n, r, t => e.fx.add(new VistaDanza(e, t))),
  bot: {
    wants: (e, {
      d: t
    }) => t <= (e.radio ?? 50) + 16
  },
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.ring(t.pos, r, n.radio ?? 50, {
        gap: 0,
        fill: .22
      })
    },
    wouldHit: e => tocables(e, `proyectil`).some(t => Math.hypot(t.pos.x - e.caster.pos.x, t.pos.z - e.caster.pos.z) <= (e.move.radio ?? 50) + 12)
  }
};
export {
  d as
  default
};
