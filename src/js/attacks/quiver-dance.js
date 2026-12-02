import {
  e1_quiv as reglas
} from "/js/rules/regions.js";
import {
  w as subida
} from "/js/rules/rules.js";
import {
  n as armar
} from "/js/effects/boost-aura.js";
import { t as Base } from "/js/effects/boost-text.js";
import {
  l as avance
} from "/js/game/curves.js";
import {
  s as Sprite
} from "/js/engine/filter.js";
import {
  t as texturas
} from "/js/game/textures.js";
import {
  w as Textura
} from "/js/engine/canvas-pool.js";
import {
  sprite
} from "/js/effects/rise-pieces.js";

function texturaPluma() {
  if (texturaPluma.lista) return texturaPluma.lista;
  let e = document.createElement(`canvas`);
  e.width = e.height = 64;
  let t = e.getContext(`2d`);
  t.translate(32, 32), t.fillStyle = `#fff`, t.beginPath(), t.moveTo(22, 0), t.quadraticCurveTo(8, 13, -16, 3), t.lineTo(-22, 0), t.lineTo(-16, -3), t.quadraticCurveTo(8, -13, 22, 0), t.fill(), t.fillStyle = `#cfcfcf`, t.fillRect(-20, -1.1, 42, 2.2), texturaPluma.lista = Textura.from(e);
  return texturaPluma.lista
}

var azar = (a, b) => a + Math.random() * (b - a);
var COLORES_PLUMA = [16777215, 16316643, 15917662, 13232106];
var POLVO = [14209984, 12547752, 15263976];
// Wind rings on the floor: radius (times the Pokémon's), strokes, spin speed
var ANILLOS = [
  [.55, 7, 2.4],
  [.82, 9, -1.7],
  [1.1, 11, 1.2]
];
// The body spins until this time after applying the boost
var GIRA_TRAS = .35;

var Plumas = class extends Base {
  anillos = [];
  aire = [];
  giro = 0;
  giroCuerpo = 0;
  girando = !0;
  soltadas = !1;
  accPluma = 0;
  accPolvo = 0;
  corto = -1;
  constructor(e, t, n, r) {
    super(e, t, n, r), t.sprite && (t.sprite.rotation = 0);
    let i = texturas(),
      a = e.fx.floor;
    ANILLOS.forEach(([radio, n, vel], k) => {
      for (let j = 0; j < n; j++) {
        let s = sprite(i.streak, [16316643, 13232106, 15917662][(j + k) % 3]);
        s.anchor.set(.5, .5), a.addChild(s), this.anillos.push({
          sprite: s,
          radio,
          vel,
          fase: j / n * Math.PI * 2 + k
        })
      }
    })
  }
  draw(e) {
    this.aborted && this.corto < 0 && (this.corto = this.t);
    let t = this.caster;
    t.sprite && (t.sprite.rotation = 0);
    let n = this.apagado(),
      vivo = n > .02 && t.isAlive,
      r = t.feetScreenPoint,
      c = t.spriteScreenCenter,
      s = t.depthScale,
      h = Math.max(20 * s, r.y - c.y),
      i = Math.max(36 * s, h * .9);
    this.giro += e * (1.8 + this.windup * 5);
    this.girarCuerpo(e, t);
    for (let a of this.anillos) {
      let o = this.giro * a.vel + a.fase,
        rad = i * a.radio * (.9 + .1 * Math.sin(this.t * 3 + a.fase));
      a.sprite.visible = vivo, a.sprite.position.set(r.x + Math.cos(o) * rad, r.y + Math.sin(o) * rad * .28 - (1 - a.radio) * 3 * s), a.sprite.rotation = o + Math.sign(a.vel) * Math.PI / 2, a.sprite.scale.set(rad * .5 / 96, 2.2 * s / 96), a.sprite.alpha = .65 * n * (1.15 - a.radio * .4)
    }
    if (vivo && this.girando) {
      for (this.accPluma += e * 16; this.accPluma >= 1;) --this.accPluma, this.pluma(t, c, h, s);
      for (this.accPolvo += e * 34; this.accPolvo >= 1;) --this.accPolvo, this.polvo(r, i, s)
    }!this.soltadas && !this.aborted && this.applied && this.lanzar(t, c, h, s), this.caen(e, s)
  }
  // Spins on its axis: the sprite's width goes back and forth (cos), as if turning in place
  girarCuerpo(e, t) {
    if (!this.girando) return;
    if (this.aborted || !t.isAlive || this.applied && this.sinceApply >= GIRA_TRAS) {
      this.girando = !1, t.isAlive && t.setSquash(1, 1);
      return
    }
    this.giroCuerpo += e * (6 + this.windup * 10);
    let x = Math.cos(this.giroCuerpo);
    t.setSquash(1, (x < 0 ? -1 : 1) * Math.max(.12, Math.abs(x)))
  }
  nuevaPluma(x, y, vx, vy, s, dura) {
    let p = new Sprite(texturaPluma()),
      host = this.caster.container.parent ?? this.ctx.fx.world;
    p.anchor.set(.5, .5), p.blendMode = `normal`, p.tint = COLORES_PLUMA[Math.floor(Math.random() * COLORES_PLUMA.length)], host.addChild(p);
    this.aire.push({
      sprite: p,
      x,
      y,
      vx,
      vy,
      rot: azar(0, 6.28),
      vr: azar(-3, 3),
      vida: 0,
      dura,
      fase: azar(0, 6.28),
      tam: azar(.15, .22) * s
    })
  }
  // While spinning, feathers come off and go out to the side of the spin
  pluma(t, c, h, s) {
    let lado = Math.sin(this.giroCuerpo) < 0 ? -1 : 1;
    this.nuevaPluma(c.x + lado * azar(4, 10) * s, c.y + azar(-.45, .3) * h, lado * azar(30, 70) * s, -azar(20, 55) * s, s, azar(1, 1.3))
  }
  // Dust raised by the wind spinning on the floor
  polvo(r, i, s) {
    let o = azar(0, Math.PI * 2),
      rad = i * azar(.5, 1.15),
      v = azar(50, 90) * s;
    this.ctx.fx.smoke.spawn({
      texture: texturas().puff,
      x: r.x + Math.cos(o) * rad,
      y: r.y + Math.sin(o) * rad * .28,
      vx: -Math.sin(o) * v,
      vy: Math.cos(o) * v * .28 - azar(6, 18) * s,
      drag: 2.2,
      life: azar(.4, .65),
      scaleFrom: .12 * s,
      scaleTo: .34 * s,
      alphaFrom: .38,
      alphaTo: 0,
      tint: POLVO[Math.floor(Math.random() * POLVO.length)],
      rotation: azar(0, 6.28),
      rotationSpeed: azar(-2, 2),
      depthScale: s
    })
  }
  // On applying the boost: a round of feathers that bursts upward
  lanzar(t, c, h, s) {
    this.soltadas = !0;
    for (let o = 0; o < 10; o++) {
      let a = o / 10 * Math.PI * 2;
      this.nuevaPluma(c.x + Math.cos(a) * 6 * s, c.y - h * .4, Math.cos(a) * azar(40, 70) * s, -azar(55, 85) * s, s, azar(1.2, 1.45))
    }
  }
  // They fall swaying from side to side, without over-accelerating
  caen(e, t) {
    for (let n of this.aire) {
      if (n.vida >= n.dura) {
        n.sprite.visible = !1;
        continue
      }
      n.vida += e, n.vy = Math.min(n.vy + 90 * t * e, 26 * t), n.vx *= Math.exp(-1.6 * e), n.x += (n.vx + Math.sin(n.vida * 5 + n.fase) * 22 * t) * e, n.y += n.vy * e, n.rot += (n.vr + Math.cos(n.vida * 5 + n.fase) * 1.5) * e;
      let r = n.vida / n.dura;
      n.sprite.visible = !0, n.sprite.position.set(n.x, n.y), n.sprite.rotation = n.rot, n.sprite.scale.set(n.tam, n.tam), n.sprite.alpha = .8 * (r < .65 ? 1 : Math.max(0, 1 - (r - .65) / .35)), n.sprite.zIndex = 8
    }
  }
  onApply() {
    this.caster.flashTint(16316643, .1)
  }
  onAbort() {
    this.caster.sprite && (this.caster.sprite.rotation = 0), this.caster.isAlive && this.caster.setSquash(1, 1)
  }
  isQuiet() {
    return this.aborted ? this.t - this.corto >= .25 : this.applied && this.sinceApply >= 1.85
  }
  dispose() {
    this.caster.sprite && (this.caster.sprite.rotation = 0), this.caster.isAlive && this.caster.setSquash(1, 1);
    for (let e of this.anillos) e.sprite.destroy();
    for (let e of this.aire) e.sprite.destroy()
  }
  apagado() {
    return this.aborted ? 1 - avance(this.t - this.corto, 0, .25) : this.applied ? 1 - avance(this.sinceApply, .35, .75) : 1
  }
};

function plumas(e, t, n, r) {
  return new Plumas(e, t, n, r)
}

var r = {
  ...reglas,
  ...subida,
  ...armar((a, b, c, d) => plumas(a, b, c, d))
};
export {
  r as
  default
};
