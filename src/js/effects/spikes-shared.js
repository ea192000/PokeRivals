import {
  t as texturas
} from "/js/game/textures.js";
import {
  n as Lienzo
} from "/js/engine/canvas-renderer.js";
import {
  t as VistaDisparo
} from "/js/effects/body-shot.js";

// Spikes that fly straight: needles (Pin Missile, Twineedle), icicles and spines (Spike Cannon).
var ESTILOS = {
  aguja: {
    relleno: 15790264,
    borde: 9079434,
    largo: 9,
    ancho: 1.1,
    estela: 15132350
  },
  // Twineedle: stingers, longer and a bit thicker than Pin Missile's needles
  veneno: {
    relleno: 15790264,
    borde: 7027599,
    largo: 13,
    ancho: 1.8,
    estela: 11562208
  },
  carambano: {
    relleno: 12576767,
    borde: 8370400,
    largo: 10,
    ancho: 3,
    estela: 15269887
  },
  pua: {
    relleno: 11053224,
    borde: 6316128,
    largo: 9,
    ancho: 2.4,
    estela: 13421772
  }
};

function dibujarPunta(g, x, y, ax, ay, s, e) {
  let L = e.largo * s,
    w = e.ancho * s,
    nx = -ay,
    ny = ax;
  g.poly([x + ax * L, y + ay * L, x + nx * w, y + ny * w, x - ax * L * .7, y - ay * L * .7, x - nx * w, y - ny * w], !0).fill({
    color: e.relleno
  }).stroke({
    width: Math.max(.7, .8 * s),
    color: e.borde
  });
}

function vistaPunta(nombre) {
  let e = ESTILOS[nombre];
  return class extends VistaDisparo {
    cola = .15;
    constructor(c, r) {
      super(c, r);
      this.g = this.pieza(new Lienzo());
      c.fx.world.addChild(this.g);
      this.acc = 0;
    }
    enCarga() {
      this.g.clear();
    }
    enVuelo(p, dt) {
      this.g.clear();
      dibujarPunta(this.g, p.x, p.y, p.ax, p.ay, p.s, e);
      for (this.acc += dt * 60; this.acc >= 1;) --this.acc, this.ctx.fx.particles.spawn({
        texture: texturas().streak,
        x: p.x - p.ax * e.largo * .8 * p.s,
        y: p.y - p.ay * e.largo * .8 * p.s,
        vx: -p.ax * 60 * p.s,
        vy: -p.ay * 60 * p.s,
        drag: 4,
        life: .12,
        scaleFrom: .12 * p.s,
        scaleTo: .03 * p.s,
        alphaFrom: .7,
        alphaTo: 0,
        tint: e.estela,
        blend: `add`,
        faceVelocity: !0,
        stretch: 2.4,
        depthScale: p.s
      });
    }
    alGolpear(p) {
      this.g.clear();
      let tex = texturas();
      for (let i = 0; i < 6; i++) {
        let a = Math.atan2(-p.ay, -p.ax) + (Math.random() - .5) * 2.2,
          v = (90 + Math.random() * 110) * p.s;
        this.ctx.fx.particles.spawn({
          texture: tex.streak,
          x: p.x,
          y: p.y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v,
          drag: 4,
          life: .16,
          scaleFrom: .16 * p.s,
          scaleTo: .03 * p.s,
          alphaFrom: 1,
          alphaTo: 0,
          tint: e.estela,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: p.s
        });
      }
      p.blanco && p.dano && p.blanco.flashTint(e.estela, .12);
    }
    alDisipar() {
      this.g.clear();
    }
    esconder() {
      this.g.clear();
    }
  };
}

export {
  vistaPunta, dibujarPunta, ESTILOS as estilosPunta
};
