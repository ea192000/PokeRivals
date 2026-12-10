// Arenas Ardientes (scorching-sands): Ground special, power 70, 30% chance to burn.
// Same cone as Sand Attack (cone-stage rule in effects/basics.js: cast, indicator, expanding front, damage once per
// foe + burn roll), with its own look: a gust of burning sand that sweeps forward like Icy Wind, a mix of fire and
// sand particles riding the front, and it leaves the ground scorched along the cone (effects/fire-floor.js).
import { prScorchingSands as reglas, ja as proyectar } from "/js/rules/regions.js";
import { o as lanzar, t as indicador, conoCast } from "/js/effects/basics.js";
import { t as Vista } from "/js/rules/rule-visual.js";
import { t as texturas } from "/js/game/textures.js";
import { E as cono } from "/js/game/index.js";
import { t as SueloFuego } from "/js/effects/fire-floor.js";

var ARENA = [14200172, 13149286, 12224584, 15258762],
  FUEGO = [16773296, 16765562, 16751162, 16738847],
  T = {
    fuegoPorSeg: 110,
    arenaPorSeg: 90,
    quieto: 1.4,   // the scorch stays this long after the gust
    apaga: 1.2,    // and fades out in this long
    brasasPorSeg: 10,
  };

var azar = (a, b) => a + Math.random() * (b - a);

class VistaArenas extends Vista {
  suelo = new SueloFuego(Math.random() * 50);
  salio = -1;
  cortado = !1;
  constructor(ctx, regla) {
    super(ctx, regla);
    ctx.fx.floor.addChild(this.suelo.mesh);
  }
  alFase(e) {
    if (e.nombre === `ahogo`) this.cortado = !0;
    if (e.nombre !== `onda`) return;
    let r = this.regla;
    this.salio = this.time;
    this.suelo.setShape({
      center: r.origen,
      half: r.radio + 26,
      radio: r.radio,
      sector: { dir: r.dir, half: cono.arco / 2 }
    });
    this.ctx.fx.shake(2.4, .2);
  }
  dibujar(dt) {
    if (this.cortado || this.caster.isRetired) return !0;
    if (this.salio < 0) return !1;
    let r = this.regla,
      t = this.time - this.salio,
      k = Math.min(1, t / cono.expansion),
      fin = cono.expansion + T.quieto + T.apaga;
    if (k < 1) this.rafaga(dt, k);
    else if (t < cono.expansion + T.quieto) this.brasas(dt);
    let apaga = Math.max(0, (t - cono.expansion - T.quieto) / T.apaga);
    this.suelo.draw({
      open: Math.max(.05, k),
      heat: Math.max(0, 1 - t / (cono.expansion + T.quieto)) * .9 + .1,
      scorch: .85 * Math.min(1, k * 1.4),
      fade: apaga,
      ring: k < 1 ? Math.max(.001, k) : -1,
      ringMax: r.radio,
      time: this.time,
      alpha: 1
    }, this.ctx.fx.camX);
    return t >= fin && r.fase === `fin`;
  }
  // A point inside the cone at distance d (fraction of the radius) and side a (-1..1)
  punto(d, a) {
    let r = this.regla,
      ang = Math.atan2(r.dir.z, r.dir.x) + a * cono.arco / 2,
      dist = r.radio * d;
    return { x: r.origen.x + Math.cos(ang) * dist, z: r.origen.z + Math.sin(ang) * dist, ang };
  }
  rafaga(dt, k) {
    let fx = this.ctx.fx, tex = texturas(), cam = fx.camX, vel = this.regla.radio / cono.expansion;
    // Fire: bright tongues on the front, rising a little
    for (let n = Math.round(T.fuegoPorSeg * dt * (1 + Math.random())); n > 0; n--) {
      let p = this.punto(Math.max(.08, k * azar(.55, 1)), azar(-1, 1)),
        s = proyectar(p.x, p.z, cam),
        v = vel * azar(.25, .5) * s.scale;
      fx.particles.spawn({
        texture: Math.random() < .6 ? tex.glow : tex.spark,
        x: s.sx, y: s.sy - azar(4, 18) * s.scale,
        vx: Math.cos(p.ang) * v, vy: Math.sin(p.ang) * v * .5 - azar(20, 50) * s.scale,
        drag: 2.2, life: azar(.25, .45),
        scaleFrom: azar(.18, .32) * s.scale, scaleTo: .04 * s.scale,
        alphaFrom: .95, alphaTo: 0,
        tint: FUEGO[(Math.random() * FUEGO.length) | 0],
        blend: `add`, depthScale: s.scale
      });
    }
    // Sand: low grains swept along the ground, a bit behind and spread
    for (let n = Math.round(T.arenaPorSeg * dt * (1 + Math.random())); n > 0; n--) {
      let p = this.punto(Math.max(.05, k * azar(.35, 1)), azar(-1.05, 1.05)),
        s = proyectar(p.x, p.z, cam),
        v = vel * azar(.35, .7) * s.scale;
      fx.smoke.spawn({
        texture: tex.puff,
        x: s.sx, y: s.sy - azar(0, 10) * s.scale,
        vx: Math.cos(p.ang) * v, vy: Math.sin(p.ang) * v * .5 - azar(4, 16) * s.scale,
        drag: 1.8, life: azar(.35, .6),
        scaleFrom: azar(.08, .14) * s.scale, scaleTo: azar(.22, .34) * s.scale,
        alphaFrom: .75, alphaTo: 0,
        tint: ARENA[(Math.random() * ARENA.length) | 0],
        rotation: azar(0, 6.28), rotationSpeed: azar(-2, 2),
        depthScale: s.scale
      });
    }
  }
  // Embers still crackling on the scorched ground
  brasas(dt) {
    let fx = this.ctx.fx, tex = texturas();
    for (let n = Math.random() < T.brasasPorSeg * dt ? 1 : 0; n > 0; n--) {
      let p = this.punto(azar(.15, .95), azar(-.9, .9)),
        s = proyectar(p.x, p.z, fx.camX);
      fx.particles.spawn({
        texture: tex.spark,
        x: s.sx, y: s.sy - 2 * s.scale,
        vx: azar(-8, 8) * s.scale, vy: -azar(20, 45) * s.scale,
        drag: 1.5, life: azar(.4, .7),
        scaleFrom: .1 * s.scale, scaleTo: .02 * s.scale,
        alphaFrom: .9, alphaTo: 0,
        tint: FUEGO[(Math.random() * FUEGO.length) | 0],
        blend: `add`, depthScale: s.scale
      });
    }
  }
  destroy() {
    super.destroy();
    this.suelo.destroy();
  }
}

var r = {
  ...reglas,
  ...lanzar,
  ...indicador,
  cast: (e, t, n, i) => conoCast(e, t, n, i, regla => e.fx.add(new VistaArenas(e, regla)))
};
export {
  r as
  default
};
