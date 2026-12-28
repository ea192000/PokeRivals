import { prFissure as reglas, ja as pantalla, uo as cuerpo, Ui as contactoCon, Xi as vectorDe } from "/js/rules/regions.js";
import { $ as rivales, gt as reglasDe, v as golpear } from "/js/game/curves.js";
import { f as alcanceDe, p as haciaPunto, t as texturas } from "/js/game/textures.js";
import { s as alcanza } from "/js/game/indicator-shapes.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { t as ReglaPorFases } from "/js/rules/phase-rule.js";
import { blindSelf, contactState, grounded, killParams, rarely, acierta } from "/js/effects/instant-kill.js";
import { MiniTerremoto } from "/js/effects/mini-quake.js";

// Fissure: the user stands still for a moment and a crack opens in the ground and slowly travels forward. The first grounded
// rival it reaches is hit (effects/instant-kill.js: the user blinds itself to level 4 right before, Sturdy cannot be fainted)
// and a small earthquake shakes where the crack ends, on a rival or not. Those who fly or are underground are not reached.
var CARGA = .45,
  VELOCIDAD = 190,
  RADIO = 14,
  ABRE = .7,
  CONTACTO = `emerger`,
  TIERRA = 3344393,
  BORDE = 6045210,
  POLVO = 9071173,
  TEMBLOR = 42;

function azar(i) {
  let x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
  return x - Math.floor(x);
}

class Fisura extends ReglaPorFases {
  fase = `carga`;
  frente = 0;
  blanco = null;
  tFase = 0;
  constructor(ctx, caster, move, aim) {
    super(ctx, caster, move);
    this.origen = { x: caster.pos.x, z: caster.pos.z };
    this.dir = haciaPunto(caster.pos, aim, vectorDe(caster.direction));
    this.alcance = alcanceDe(move) || 180;
    this.radio = move.radio ?? RADIO;
    // Kept from the cast: the user may already be throwing another attack when the crack arrives
    this.zPower = window.__PR_Z?.fixedPower?.(caster, move.id) ?? 0;
    caster.lockControl(true);
    caster.faceTowardWorld(aim);
    caster.playOnce(`Charge`, `Attack`);
  }
  update(dt) {
    this.tFase += dt * (this.fase === `carga` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1);
    if (this.fase === `carga`) {
      if (this.cortadoEnElAviso) {
        this.liberar();
        this.fase = `fin`;
        this.emitirFase(`ahogo`);
        return true;
      }
      if (this.tFase >= CARGA) {
        this.liberar();
        this.fase = `avanza`;
        this.tFase = 0;
        this.emitirFase(`avanza`);
      }
      return false;
    }
    if (this.fase === `avanza`) {
      this.frente = Math.min(this.alcance, this.tFase * VELOCIDAD);
      let objetivo = this.alcanzado();
      if (objetivo) this.golpear(objetivo);
      else if (this.frente >= this.alcance) this.abrir();
      return false;
    }
    if (this.fase === `abre` && this.tFase >= ABRE) this.fase = `fin`;
    return this.fase === `fin`;
  }
  // The closest grounded rival the crack has already reached
  alcanzado() {
    let mejor = null, dmin = 1 / 0;
    for (let e of rivales(this.ctx, this.caster)) {
      if (!e.isAlive || e.isInvulnerable || !grounded(e, this.caster) || contactoCon(CONTACTO, contactState(e)) <= 0) continue;
      let dx = e.pos.x - this.origen.x, dz = e.pos.z - this.origen.z,
        largo = dx * this.dir.x + dz * this.dir.z,
        lado = Math.abs(dx * this.dir.z - dz * this.dir.x);
      if (largo < 0 || largo > this.frente || lado > this.radio + cuerpo.bodyRadius) continue;
      largo < dmin && (dmin = largo, mejor = e);
    }
    return mejor;
  }
  golpear(objetivo) {
    this.blanco = objetivo;
    this.frente = Math.min(this.alcance, Math.max(0, (objetivo.pos.x - this.origen.x) * this.dir.x + (objetivo.pos.z - this.origen.z) * this.dir.z));
    let salida = golpear(this.ctx, this.caster, objetivo, {
      moveId: this.move.id,
      poder: this.zPower || this.move.poder,
      clase: this.move.clase,
      tipo: this.move.tipo,
      contacto: CONTACTO,
      knockback: 0,
      ...this.zPower ? {} : killParams(objetivo)
    }, this.origen);
    this.emitirFase(`golpe`, { a: objetivo, en: objetivo.pos, dano: salida?.dano ?? 0 });
    this.abrir();
  }
  abrir() {
    this.fase = `abre`;
    this.tFase = 0;
    this.emitirFase(`abre`, { en: this.punta });
  }
  get punta() {
    return { x: this.origen.x + this.dir.x * this.frente, z: this.origen.z + this.dir.z * this.frente };
  }
}

class Vista {
  constructor(ctx, regla) {
    this.ctx = ctx;
    this.regla = regla;
    this.g = new Lienzo();
    this.polvo = 0;
    this.abrio = false;
    ctx.fx.floor.addChild(this.g);
  }
  update(dt) {
    let r = this.regla;
    this.g.clear();
    if (r.fase === `fin` || (r.fase === `carga` && r.cortadoEnElAviso)) return true;
    if (r.fase === `carga`) return this.pelo(r), false;
    let cam = this.ctx.fx.camX,
      abre = r.fase === `abre` ? Math.min(1, r.tFase / ABRE) : 0,
      alfa = r.fase === `abre` ? 1 - Math.max(0, (abre - .6) / .4) : 1;
    this.grieta(r, cam, abre, alfa);
    if (r.fase === `abre`) this.abrio || (this.abrio = true, this.sacudon(r));
    else this.polvillo(r, cam, dt);
    return false;
  }
  // The ground trembles a little where the crack is about to start
  pelo(r) {
    let p = pantalla(r.origen.x + r.dir.x * 14, r.origen.z + r.dir.z * 14, this.ctx.fx.camX);
    this.g.poly([p.sx - 6 * p.scale, p.sy, p.sx + 6 * p.scale, p.sy], false).stroke({ color: TIERRA, width: 2 * p.scale, alpha: .6 });
  }
  // The main crack: a jagged line from the user to the front
  grieta(r, cam, abre, alfa) {
    let pasos = Math.max(2, Math.ceil(r.frente / 12)), puntos = [];
    for (let i = 0; i <= pasos; i++) {
      let d = r.frente * i / pasos, lado = (azar(i) - .5) * 9 * (i === 0 ? 0 : 1),
        p = pantalla(r.origen.x + r.dir.x * d - r.dir.z * lado, r.origen.z + r.dir.z * d + r.dir.x * lado, cam);
      puntos.push(p.sx, p.sy);
    }
    let escala = pantalla(r.origen.x, r.origen.z, cam).scale,
      ancho = (3 + 6 * abre) * escala;
    this.g.poly(puntos, false).stroke({ color: BORDE, width: ancho + 4 * escala, alpha: .55 * alfa, join: `round`, cap: `round` });
    this.g.poly(puntos, false).stroke({ color: TIERRA, width: ancho, alpha: .95 * alfa, join: `round`, cap: `round` });
  }
  polvillo(r, cam, dt) {
    this.polvo += dt * 40;
    let punta = r.punta, p = pantalla(punta.x, punta.z, cam), tex = texturas();
    for (; this.polvo >= 1;) {
      --this.polvo;
      this.ctx.fx.particles.spawn({
        texture: tex.puff, x: p.sx + (Math.random() - .5) * 10 * p.scale, y: p.sy - 2 * p.scale,
        vx: (Math.random() - .5) * 30 * p.scale, vy: -(10 + Math.random() * 25) * p.scale, drag: 1.5,
        life: .45, scaleFrom: .12 * p.scale, scaleTo: .3 * p.scale, alphaFrom: .5, alphaTo: 0, tint: POLVO, depthScale: p.scale
      });
    }
  }
  // Where the crack ends, on someone or not: a small earthquake
  sacudon(r) {
    this.ctx.fx.add(new MiniTerremoto(this.ctx, r.caster, r.punta, TEMBLOR));
    let p = pantalla(r.punta.x, r.punta.z, this.ctx.fx.camX), tex = texturas();
    for (let i = 0; i < 10; i++) {
      let a = Math.random() * Math.PI * 2, v = (40 + Math.random() * 80) * p.scale;
      this.ctx.fx.particles.spawn({
        texture: tex.puff, x: p.sx, y: p.sy, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .5 - 40 * p.scale, drag: 1.4,
        life: .6, scaleFrom: .16 * p.scale, scaleTo: .4 * p.scale, alphaFrom: .6, alphaTo: 0, tint: POLVO, depthScale: p.scale
      });
    }
  }
  destroy() {
    this.g.destroy();
  }
}

function lanzar(ctx, caster, move, aim, ver) {
  blindSelf(ctx, caster, move);
  let regla = new Fisura(ctx, caster, move, aim);
  ver?.(regla);
  reglasDe(ctx).add(regla);
  return true;
}

var Fissure = {
  ...reglas,
  cast: (ctx, caster, move, aim) => lanzar(ctx, caster, move, aim, regla => ctx.fx.add(new Vista(ctx, regla))),
  bot: {
    wants: (move, { self, d, ctx, player }) => !player?.__dinamax && d <= (alcanceDe(move) || 180) && rarely(ctx, acierta(self, move) ? .5 : .015)
  },
  indicator: {
    draw(g, { caster, move, toCursor }) {
      let largo = alcanceDe(move) || 180, ancho = move.radio ?? RADIO;
      g.flatLane(caster.pos, toCursor, largo, ancho), g.target({
        x: caster.x + toCursor.x * largo,
        z: caster.z + toCursor.z * largo
      }, toCursor, ancho + cuerpo.bodyRadius, {
        gap: 0,
        fill: .14
      }), g.feetRing(caster, toCursor)
    },
    wouldHit: o => alcanza(o, `melee`, o.caster.pos, o.toCursor, alcanceDe(o.move) || 180, () => (o.move.radio ?? RADIO) + cuerpo.bodyRadius)
  }
};
export { Fissure as default };
