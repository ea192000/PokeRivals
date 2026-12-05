// Carga Tóxica (venoshock): Poison special, power 65, ×2 when the foe is poisoned or badly poisoned.
// A straight shot of the basic shot family (the same cast, hit and bot code as Sludge / Scorching Sands), so it can be
// dodged and blocked like any other projectile. The doubling is decided at the moment of the hit: the foe's status is
// read just before the damage is computed (see `DisparoVeneno`), and the power it sends is 130 instead of 65.
// Look: the cloud of Toxic (toxic.js, same gas puffs and colours), but tighter and denser, and it travels faster
// (440 speed vs 280, 180 reach vs 200), so it reads as a compressed ball of venom rather than a slow drifting cloud.
import { prVenoshock as reglas } from "/js/rules/regions.js";
import { gt as lista } from "/js/game/curves.js";
import { k as apuntar } from "/js/rules/rules.js";
import { t as ReglaDeDisparo } from "/js/rules/shot-rule.js";
import { t as VistaDeCuerpo } from "/js/effects/body-shot.js";
import { n as disparoCon, s as disparoBase } from "/js/effects/basics.js";
import { t as texturas } from "/js/game/textures.js";
import { t as azar } from "/js/game/visual-random.js";
import {
  a as burbujas,
  c as brillo,
  l as bocanada,
  n as paleta,
  o as gotas,
  s as nube,
  t as morado
} from "/js/game/toxic-fx.js";

// Poisoned = normal poison or badly poisoned (`isPoisoned` already covers both; the second check is for clarity).
function estaEnvenenado(actor) {
  return !!actor && (actor.isPoisoned || actor.isBadlyPoisoned);
}

var D = {
  // Puffs per second in flight (Toxic throws 90 in a wider cloud) and how far from the centre they appear
  // (fraction of the radius; Toxic uses 0.75): many small puffs packed in a tight ball.
  bocanadas: 150,
  dispersion: .5,
  tam: .03,
  gotas: 12,
  burbujas: 6,
  reunir: 60
};

// The basic shot rule, plus "double the power if the foe is poisoned".
class DisparoVeneno extends ReglaDeDisparo {
  doble = false;
  golpear(blanco, en) {
    // Read the status BEFORE the hit: the damage asks for `poder` right after this (see `lanzar`).
    this.doble = estaEnvenenado(blanco);
    return super.golpear(blanco, en);
  }
  terminar(nombre, en, extra = {}) {
    // The hit phase carries `doble` so the sound (battle-scene) and the art can react to it.
    return super.terminar(nombre, en, nombre === `golpe` ? {
      ...extra,
      doble: this.doble
    } : extra);
  }
}

class VistaVeneno extends VistaDeCuerpo {
  cola = .45;
  acc = {
    gas: 0,
    gota: 0,
    burbuja: 0,
    reunir: 0
  };
  enCarga(e, t, dt) {
    let fx = this.ctx.fx;
    for (this.acc.reunir += dt * D.reunir; this.acc.reunir >= 1;) {
      --this.acc.reunir;
      let a = azar(0, Math.PI * 2),
        r = azar(18, 30) * e.s,
        vida = .16 + Math.random() * .08;
      bocanada(fx, {
        x: e.x + Math.cos(a) * r,
        y: e.y + Math.sin(a) * r * .7,
        vx: -Math.cos(a) * r / vida,
        vy: -Math.sin(a) * r * .7 / vida,
        from: .2 * e.s,
        to: .07 * e.s,
        life: vida,
        alpha: .65,
        depth: e.s,
        drag: 0,
        front: Math.random() < .5
      });
    }
    brillo(fx, {
      x: e.x,
      y: e.y,
      tamano: (.1 + .3 * t) * e.s,
      vida: .06,
      alfa: .6,
      profundidad: e.s
    });
  }
  enVuelo(e, dt) {
    let fx = this.ctx.fx,
      s = e.s,
      radio = this.regla.radio,
      R = radio * s,
      tam = radio * D.tam;
    // Dense head of the cloud: small puffs packed close together, pulled back along the path at high speed.
    for (this.acc.gas += dt * D.bocanadas; this.acc.gas >= 1;) {
      --this.acc.gas;
      let a = azar(0, Math.PI * 2),
        r = Math.sqrt(Math.random()) * D.dispersion * R,
        atras = azar(70, 150),
        cola = azar(0, R * .9);
      bocanada(fx, {
        x: e.x + Math.cos(a) * r - e.ax * cola,
        y: e.y + Math.sin(a) * r * .8 - e.ay * cola,
        vx: (-e.ax * atras + azar(-12, 12)) * s,
        vy: (-e.ay * atras - azar(0, 12)) * s,
        from: tam * .7 * s,
        to: tam * azar(1.3, 1.9) * s,
        life: .28 + Math.random() * .22,
        alpha: .8,
        depth: s,
        drag: 2.2,
        front: Math.random() < .45,
        tint: Math.random() < .12 ? morado.light : void 0
      });
    }
    // Dark core of the cloud (so the head reads as a solid mass) and the same glow Toxic has.
    bocanada(fx, {
      x: e.x,
      y: e.y,
      vx: -e.ax * 20 * s,
      vy: -e.ay * 20 * s,
      // Particle from/to are SPRITE SCALES (not pixels): same small base as Toxic (radio * puffSize ~ 0.4), a bit bigger
      // than a normal puff so the head reads as a solid mass. (Was R * .55 -> R * .85 = 7.7 -> 11.9, which filled the screen.)
      from: tam * 1.1 * s,
      to: tam * 2.2 * s,
      life: .16,
      alpha: .85,
      depth: s,
      drag: 1,
      front: !1,
      tint: morado.deep
    });
    brillo(fx, {
      x: e.x,
      y: e.y,
      tamano: radio / 26 * s,
      vida: .08,
      alfa: .55,
      profundidad: s
    });
    for (this.acc.gota += dt * D.gotas; this.acc.gota >= 1;) {
      --this.acc.gota;
      gotas(fx, e.x + azar(-.5, .5) * R, e.y + R * .3, s, {
        count: 1,
        angle: Math.PI / 2,
        spread: .6,
        speedMin: 20,
        speedMax: 60,
        sizeMin: .1,
        sizeMax: .18,
        gravity: 420,
        life: .5
      });
    }
    for (this.acc.burbuja += dt * D.burbujas; this.acc.burbuja >= 1;) {
      --this.acc.burbuja;
      burbujas(fx, e.x, e.y, s, 1, radio * .8, .22);
    }
  }
  alGolpear(e) {
    let fx = this.ctx.fx,
      s = e.s,
      blanco = e.blanco,
      // `doble` was decided by the rule just before the damage; only celebrate it if the hit did damage.
      doble = !!e.dano && this.regla.doble;
    nube(fx, {
      x: e.x,
      y: e.y,
      radius: (doble ? 46 : 32) * s,
      depth: s,
      count: doble ? 30 : 18,
      life: doble ? 1.1 : .9,
      alpha: .75
    });
    brillo(fx, {
      x: e.x,
      y: e.y,
      tamano: (doble ? 1.5 : .9) * s,
      vida: .3,
      alfa: .8,
      profundidad: s
    });
    for (let i = 0; i < (doble ? 2 : 1); i++) fx.particles.spawn({
      texture: texturas().ring,
      x: e.x,
      y: e.y,
      life: .35 + i * .12,
      scaleFrom: .3 * s,
      scaleTo: (doble ? 1.7 + i * .5 : 1.2) * s,
      alphaFrom: .9,
      alphaTo: 0,
      tint: i ? morado.mid : paleta.magenta,
      blend: `add`,
      depthScale: s
    });
    gotas(fx, e.x, e.y, s, {
      count: doble ? 22 : 12,
      angle: e.ang + Math.PI,
      spread: 3.2,
      speedMin: 70,
      speedMax: 210,
      sizeMin: .14,
      sizeMax: .3,
      lift: 70,
      stretch: 1.8
    });
    burbujas(fx, e.x, e.y, s, doble ? 16 : 8, 24, .3);
    if (blanco && e.dano) blanco.flashTint(paleta.magenta, doble ? .38 : .2);
    if (doble) {
      fx.flash(paleta.bright, .1, .1);
      fx.shake(2.6, .14);
    }
  }
  alDisipar(e) {
    nube(this.ctx.fx, {
      x: e.x,
      y: e.y,
      radius: 20 * e.s,
      depth: e.s,
      count: 8,
      life: .7,
      alpha: .4
    });
  }
  esconder() {}
  despues() {}
}

function lanzar(ctx, caster, move, aim, extra) {
  let regla = null,
    // The shot asks for the power when it connects (right after `golpear` sets `doble`).
    ficha = Object.defineProperty({
      ...move
    }, `poder`, {
      enumerable: !0,
      configurable: !0,
      get: () => regla?.doble ? move.poder * 2 : move.poder
    });
  regla = new DisparoVeneno(ctx, caster, ficha, apuntar(ctx, caster, ficha, aim));
  extra?.(regla);
  lista(ctx).add(regla);
  return !0;
}

var o = {
  ...reglas,
  ...disparoBase,
  cast: (ctx, caster, move, aim) => lanzar(ctx, caster, move, aim, regla => ctx.fx.add(new VistaVeneno(ctx, regla))),
  indicator: disparoCon(VistaVeneno).indicator
};
export {
  o as default
};
