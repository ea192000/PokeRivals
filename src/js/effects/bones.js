import {
  yt as emitir
} from "/js/game/curves.js";
import {
  t as texturas
} from "/js/game/textures.js";
import {
  n as Lienzo
} from "/js/engine/canvas-renderer.js";
import {
  t as VistaDisparo
} from "/js/effects/body-shot.js";

// The bone of Bone Club, Bonemerang and Shadow Bone: a stick with two little balls at each end,
// that spins. Each turn it makes sounds (`sonido-pieza` phase, in ensayo-*.js).
var HUESO = {
    hueso: 15656655,
    borde: 9206626,
    polvo: 13216888,
    destello: 16777215
  },
  SOMBRA = {
    hueso: 5914234,
    borde: 2365743,
    polvo: 3875664,
    destello: 12160255
  },
  VUELTA = Math.PI * 2;

function dibujarHueso(g, x, y, ang, s, c) {
  let L = 10 * s,
    w = 2 * s,
    r = 2.8 * s,
    cx = Math.cos(ang),
    sy = Math.sin(ang),
    nx = -sy,
    ny = cx;
  for (let k of [-1, 1])
    for (let m of [-1, 1]) g.circle(x + cx * L * k + nx * r * .8 * m, y + sy * L * k + ny * r * .8 * m, r).fill({
      color: c.hueso
    }).stroke({
      width: Math.max(.8, s),
      color: c.borde
    });
  g.poly([x - cx * L + nx * w, y - sy * L + ny * w, x + cx * L + nx * w, y + sy * L + ny * w, x + cx * L - nx * w, y + sy * L - ny * w, x - cx * L - nx * w, y - sy * L - ny * w], !0).fill({
    color: c.hueso
  });
  g.moveTo(x - cx * L + nx * w, y - sy * L + ny * w).lineTo(x + cx * L + nx * w, y + sy * L + ny * w).moveTo(x - cx * L - nx * w, y - sy * L - ny * w).lineTo(x + cx * L - nx * w, y + sy * L - ny * w).stroke({
    width: Math.max(.8, s),
    color: c.borde
  });
}

// Counts the turns and sounds every `cada` turns
class Giro {
  constructor(ctx, caster, movimiento, proceso, cada = 1) {
    this.ctx = ctx;
    this.cada = cada;
    this.caster = caster;
    this.movimiento = movimiento;
    this.proceso = proceso;
    this.angulo = 0;
    this.vueltas = 0;
  }
  sonar() {
    emitir(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.movimiento,
      proceso: this.proceso,
      nombre: `sonido-pieza`,
      t: 0
    });
  }
  avanzar(rad) {
    this.angulo += rad;
    let v = Math.floor(this.angulo / (VUELTA * this.cada));
    v > this.vueltas && (this.vueltas = v, this.sonar());
  }
}

function polvo(fx, x, y, s, tinte, n, fuerza) {
  let tex = texturas();
  for (let i = 0; i < n; i++) {
    let a = Math.random() * Math.PI * 2,
      v = (40 + Math.random() * 80) * s * fuerza;
    fx.particles.spawn({
      texture: tex.disc,
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v * .6 - 30 * s,
      gravity: 220 * s,
      drag: 1.4,
      life: .35 + Math.random() * .2,
      scaleFrom: .07 * s,
      scaleTo: .02 * s,
      alphaFrom: .9,
      alphaTo: 0,
      tint: tinte,
      depthScale: s
    });
  }
}

// Drawing for the straight-shot engine (Bone Club, Shadow Bone). Spins 4 turns per second.
function vistaHueso(colores) {
  return class extends VistaDisparo {
    cola = .3;
    constructor(e, t) {
      super(e, t);
      this.g = this.pieza(new Lienzo());
      e.fx.world.addChild(this.g);
      this.giro = new Giro(e, t.caster, t.move.id, t.id);
      this.salio = !1;
      this.acc = 0;
    }
    enCarga() {
      this.g.clear();
    }
    enVuelo(p, dt) {
      this.salio || (this.salio = !0, this.giro.sonar());
      this.giro.avanzar(dt * 25);
      this.g.clear();
      dibujarHueso(this.g, p.x, p.y, this.giro.angulo, p.s, colores);
      for (this.acc += dt * 26; this.acc >= 1;) --this.acc, this.ctx.fx.particles.spawn({
        texture: texturas().puff,
        x: p.x - p.ax * 8 * p.s,
        y: p.y - p.ay * 8 * p.s,
        vx: -p.ax * 30 * p.s,
        vy: -p.ay * 30 * p.s - 6 * p.s,
        drag: 2,
        life: .3,
        scaleFrom: .1 * p.s,
        scaleTo: .24 * p.s,
        alphaFrom: colores === SOMBRA ? .55 : .3,
        alphaTo: 0,
        tint: colores.polvo,
        depthScale: p.s
      });
    }
    alGolpear(p) {
      this.g.clear();
      polvo(this.ctx.fx, p.x, p.y, p.s, colores.polvo, 10, 1.3);
      this.ctx.fx.particles.spawn({
        texture: texturas().glow,
        x: p.x,
        y: p.y,
        life: .14,
        scaleFrom: .3 * p.s,
        scaleTo: .5 * p.s,
        alphaFrom: .8,
        alphaTo: 0,
        tint: colores.destello,
        blend: `add`,
        depthScale: p.s
      });
      p.blanco && p.dano && p.blanco.flashTint(colores.destello, .18);
      this.ctx.fx.shake(1.6, .08);
    }
    alDisipar(p) {
      this.g.clear();
      polvo(this.ctx.fx, p.x, p.y, p.s, colores.polvo, 5, .7);
    }
    esconder() {
      this.g.clear();
    }
  };
}

export {
  HUESO,
  SOMBRA,
  dibujarHueso,
  Giro,
  polvo,
  vistaHueso
};
