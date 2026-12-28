import { prSheerCold as reglas, ja as proyectar } from "/js/rules/regions.js";
import { $ as rivales, gt as reglasDe, _ as congelar, v as golpear, useGem } from "/js/game/curves.js";
import { f as alcanceDe, t as texturas } from "/js/game/textures.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { n as anillo, t as disco } from "/js/game/floor-shapes.js";
import { n as aterrizaje } from "/js/effects/landing.js";
import { l as puntoDeApunte } from "/js/rules/rules.js";
import { t as ReglaPorFases } from "/js/rules/phase-rule.js";
import { killOutright, rarely } from "/js/effects/instant-kill.js";

// Sheer Cold: a circle on the ground where it snows. Whoever stays inside is slowed down more and more and, if it stays long
// enough, freezes. A frozen Pokémon that is not Ice type and does not thaw soon after faints (Sturdy or a Focus Sash leave it at 1 HP),
// which leaves a second or two to take it out. Ice types are immune. With its Z crystal it hits with power instead of fainting.
var CARGA = .5,
  DURACION = 8,
  RADIO = 50,
  ALCANCE = 220,
  LENTO_1 = 1.2,
  LENTO_2 = 2.4,
  CONGELA = 3.6,
  MUERE = 1.5,
  FRENADA = 6,
  AZUL = 11196415,
  BLANCO = 16316671;

function esDeHielo(e) {
  return (window.__PR_PASIVAS_COMBATE?.tiposDefensa?.(e) ?? e.tipos).includes(`ice`);
}

class Polar extends ReglaPorFases {
  fase = `carga`;
  // Per rival: seconds inside (exp), slowdown steps given (lento) and seconds since it froze (hielo, -1: not frozen)
  rivales = new Map();
  constructor(ctx, caster, move, centro) {
    super(ctx, caster, move);
    this.centro = centro;
    this.radio = move.radio || RADIO;
    // Kept from the cast: the user throws other attacks while it snows
    this.zPower = window.__PR_Z?.fixedPower?.(caster, move.id) ?? 0;
    caster.lockControl(true);
    caster.faceTowardWorld(centro);
    caster.playOnce(`Charge`, `Emit`, `Idle`);
  }
  update(dt) {
    this.t += dt * (this.fase === `carga` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1);
    if (this.fase === `carga`) {
      if (this.cortadoEnElAviso) {
        this.liberar();
        this.fase = `fin`;
        this.emitirFase(`ahogo`);
        return true;
      }
      if (this.t >= CARGA) {
        this.liberar();
        this.fase = `nieva`;
        this.t = 0;
        this.emitirFase(`nieva`, { en: this.centro });
      }
      return false;
    }
    this.afectar(dt);
    // It ends when the snow stops and nobody is left frozen waiting
    let esperando = [...this.rivales.values()].some(s => s.hielo >= 0);
    if (this.t >= DURACION && !esperando) this.fase = `fin`;
    return this.fase === `fin`;
  }
  // Quick Draw: it slows, freezes and finishes off faster
  afectar(dt) {
    let nieva = this.t < DURACION, rapido = dt * (window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1);
    for (let e of rivales(this.ctx, this.caster)) {
      if (!e.isAlive || e.isRetired || e.isInvulnerable || e.estado === `subsuelo` || esDeHielo(e) || e.__dinamax && !this.zPower) continue;
      let s = this.rivales.get(e);
      if (!s) this.rivales.set(e, s = { exp: 0, lento: 0, hielo: -1 });
      if (s.zHit) continue;
      if (s.hielo >= 0) {
        this.vigilar(e, s, rapido);
        continue;
      }
      if (!nieva) continue;
      let dentro = Math.hypot(e.pos.x - this.centro.x, e.pos.z - this.centro.z) <= this.radio;
      s.exp = dentro ? s.exp + rapido : Math.max(0, s.exp - dt * .5);
      if (s.exp >= LENTO_1 && s.lento < 1 || s.exp >= LENTO_2 && s.lento < 2) {
        s.lento++;
        e.__golpeador = this.caster;
        // The game's own slow-down, on the movement (×0.8, then ×0.7), not a stage
        window.__PR_STATS?.frenar?.(e, s.lento >= 2 ? .7 : .8, FRENADA);
        s.lento === 1 && window.__PR_EFECTOS?.cartel?.(this.ctx, e, `ralentizado`);
        e.__golpeador = null;
      }
      e.__golpeador = this.caster;
      let congelado = s.exp >= CONGELA && congelar(this.ctx, e);
      e.__golpeador = null;
      if (congelado) {
        s.hielo = 0;
        this.emitirFase(`congela`, { a: e, en: e.pos });
      }
    }
  }
  // Frozen: if it thaws in time it is saved; if not, it faints (with the Z crystal, a hit with power, once per rival)
  vigilar(e, s, dt) {
    if (!e.isFrozen) return s.hielo = -1, s.exp = 0;
    s.hielo += dt;
    if (s.hielo < MUERE) return;
    s.hielo = -1;
    s.exp = 0;
    if (this.zPower) {
      s.zHit = true;
      let salida = golpear(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: this.zPower,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `proyectil`,
        knockback: 0
      }, this.centro);
      this.emitirFase(`golpe`, { a: e, en: e.pos, dano: salida?.dano ?? 0 });
      return;
    }
    useGem(this.ctx, this.caster, this.move.tipo);
    e.__golpeador = this.caster;
    let dano = killOutright(this.ctx, e);
    e.__golpeador = null;
    // Moxie and Innards Out react to the faint like to any other
    !e.isAlive && window.__PR_PASIVAS_COMBATE?.alDebilitar?.(this.ctx, this.caster, e, { moveId: this.move.id, tipo: `ice`, clase: this.move.clase });
    this.emitirFase(`golpe`, { a: e, en: e.pos, dano });
  }
}

class Vista {
  constructor(ctx, regla) {
    this.ctx = ctx;
    this.regla = regla;
    this.g = new Lienzo();
    this.copos = 0;
    ctx.fx.floor.addChild(this.g);
  }
  update(dt) {
    let r = this.regla;
    this.g.clear();
    if (r.fase === `fin` || (r.fase === `carga` && r.cortadoEnElAviso)) return true;
    let cam = this.ctx.fx.camX,
      k = r.fase === `carga` ? Math.min(1, r.t / CARGA) * .35 : Math.min(1, r.t / .6) * Math.min(1, Math.max(0, (DURACION + .4 - r.t) / .8)),
      onda = 1 + .03 * Math.sin(r.t * 5);
    disco(this.g, r.centro, r.radio * onda, cam, AZUL, .2 * k);
    disco(this.g, r.centro, r.radio * .6, cam, BLANCO, .12 * k);
    anillo(this.g, r.centro, r.radio * onda, cam, { width: 2.5, color: BLANCO, alpha: .7 * k });
    if (r.fase === `nieva`) this.nevar(r, cam, dt, k);
    return false;
  }
  nevar(r, cam, dt, k) {
    this.copos += dt * 38 * k;
    let tex = texturas();
    for (; this.copos >= 1;) {
      --this.copos;
      let a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random()) * r.radio,
        p = proyectar(r.centro.x + Math.cos(a) * d, r.centro.z + Math.sin(a) * d * .8, cam);
      this.ctx.fx.particles.spawn({
        texture: tex.spark, x: p.sx + (Math.random() - .5) * 6, y: p.sy - (60 + Math.random() * 40) * p.scale,
        vx: (Math.random() - .5) * 14 * p.scale, vy: (55 + Math.random() * 30) * p.scale,
        life: .9, scaleFrom: .08 * p.scale, scaleTo: .05 * p.scale, alphaFrom: .9, alphaTo: .1,
        tint: BLANCO, depthScale: p.scale
      });
    }
  }
  destroy() {
    this.g.destroy();
  }
}

function lanzar(ctx, caster, move, punto) {
  let regla = new Polar(ctx, caster, move, puntoDeApunte(ctx, caster, punto, alcanceDe(move) || ALCANCE));
  ctx.fx.add(new Vista(ctx, regla));
  reglasDe(ctx).add(regla);
  return true;
}

var SheerCold = {
  ...reglas,
  cast: (ctx, caster, move, punto) => lanzar(ctx, caster, move, punto),
  bot: {
    wants: (move, { d, ctx, player }) => !player?.__dinamax && d <= (alcanceDe(move) || ALCANCE) * .85 && rarely(ctx, player?.isAsleep ? .7 : .015)
  },
  indicator: aterrizaje(`proyectil`, RADIO, move => alcanceDe(move) || ALCANCE)
};
export { SheerCold as default };
