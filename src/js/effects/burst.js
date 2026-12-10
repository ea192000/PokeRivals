import { $ as rivales, v as golpear, gt as reglasDe, ht as nuevoId, yt as emitir } from "/js/game/curves.js";
import { r as alcanza } from "/js/game/indicator-shapes.js";
import { t as texturas } from "/js/game/textures.js";
import { dibujarEstallido } from "/js/effects/burst-visual.js";
import { a as idioma } from "/js/game/language.js";
import { rarely } from "/js/effects/instant-kill.js";

// Explosion and Self-Destruct: like Discharge (discharge-*.js), charges for a moment standing still and hits
// all rivals within a radius around, including those that fly. Afterwards the user is left
// fainted even if it hits nobody. Damp on the field prevents it (pasivas-combate.js).
var CARGA = 0.45;
var EMPUJE = 70;
var ATURDE = 0.35;
var HUMEDAD = idioma("¡La humedad lo impide!", "The dampness prevents it!");
// Official Z power of Final Gambit (its base power is 0)
var PODER_Z_VIDA = 180;

class Estallido {
  constructor(ctx, caster, move, radio, opciones = {}, conZ = false) {
    this.id = nuevoId();
    this.ctx = ctx;
    this.caster = caster;
    this.move = move;
    this.radio = move.radio ?? radio;
    this.opciones = opciones;
    this.conZ = conZ;
    this.t = 0;
    this.suelto = false;
    caster.lockControl(true);
    caster.play("Charge", true) || caster.play("Attack", true);
  }

  update(dt) {
    // Quick Draw: the charge runs faster for the moves listed in battle-passives.js (CARGA_LENTA)
    this.t += dt * (window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1);
    if (!this.caster.isAlive || this.caster.isRetired) {
      this.soltar();
      return true;
    }
    if (this.t < CARGA) {
      this.brillo();
      return false;
    }
    this.estallar();
    return true;
  }

  destroy() {
    this.soltar();
  }

  estallar() {
    var c = this.caster.pos;
    // Final Gambit (`vida`): it deals as much damage as the HP the user has left (x2.5: every fixed hit ends up at 40 % of the
    // catalog scale), and it never faints who has Sturdy. As a Z-Move (All-Out Pummeling) it is a plain power 180 hit.
    var porVida = this.opciones.vida && !this.conZ ? { danoFijo: this.caster.hp * 2.5, noMata: true } : {};
    var poder = this.opciones.vida && this.conZ ? PODER_Z_VIDA
      : this.move.poder * (this.opciones.factor && !this.conZ ? this.opciones.factor(this.ctx, this.caster) : 1);
    for (var e of rivales(this.ctx, this.caster)) {
      if (!e || e.isInvulnerable || e.estado === "subsuelo") continue;
      if (Math.hypot(e.pos.x - c.x, e.pos.z - c.z) > this.radio) continue;
      golpear(this.ctx, this.caster, e, {
        moveId: this.move.id,
        poder: poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: "proyectil",
        knockback: EMPUJE,
        stun: ATURDE,
        ...porVida,
      }, c);
    }
    this.dibujar();
    emitir(this.ctx, { tipo: "fase", quien: this.caster, movimiento: this.move.id, proceso: this.id, nombre: "suelta", t: this.t, en: c });
    this.soltar();
    // Always faints: not even Magic Guard prevents it (true = damage that no passive stops). The Z-Move version does not.
    if (this.caster.isAlive && !this.conZ) this.caster.takeStatusDamage(this.caster.hp, undefined, true);
  }

  // While charging: sparks that gather over the body
  brillo() {
    var fx = this.ctx.fx;
    if (!fx || !fx.particles || Math.random() > 0.5) return;
    var p = this.caster.bodyScreenPoint || this.caster.feetScreenPoint;
    if (!p) return;
    var s = this.caster.depthScale || 1;
    var a = Math.random() * Math.PI * 2, r = (18 + Math.random() * 14) * s;
    fx.particles.spawn({
      texture: texturas().glow,
      x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r * 0.6,
      vx: -Math.cos(a) * r * 3, vy: -Math.sin(a) * r * 1.8,
      life: 0.18, scaleFrom: 0.16 * s, scaleTo: 0.05 * s,
      alphaFrom: 0.9, alphaTo: 0, tint: 16764006, blend: "add", depthScale: 1,
    });
  }

  // The blast: flash, fireball, smoke and debris, plus a camera shake
  dibujar() {
    dibujarEstallido(this.ctx, this.caster, this.radio, this.opciones.paleta);
  }

  soltar() {
    if (this.suelto) return;
    this.suelto = true;
    this.caster.releaseHold && this.caster.releaseHold();
    if (this.caster.isAlive) {
      this.caster.lockControl(false);
      this.caster.play("Idle", true);
    }
  }
}

function humedad(ctx, caster) {
  var PC = typeof window !== "undefined" && window.__PR_PASIVAS_COMBATE;
  return PC && PC.humedadEnCampo ? PC.humedadEnCampo(ctx, caster) : null;
}

// The type chart gives no damage to the rival (Final Gambit is Fighting: Ghost types)
function inmune(ctx, move, rival) {
  var fila = ctx && ctx.matriz && ctx.matriz[move.tipo], PC = window.__PR_PASIVAS_COMBATE;
  return !!fila && (PC && PC.tiposDefensa ? PC.tiposDefensa(rival) : rival.tipos || []).some(function (t) { return fila[t] === 0; });
}

// id: "explosion", "self-destruct", "final-gambit" or "misty-explosion"; blast radius; opciones: { vida: damage = HP left,
// raro: the AI uses it rarely, factor(ctx, caster): power multiplier, paleta: burst-visual.js colours }
export function estallido(id, radio, opciones = {}) {
  function cast(ctx, caster, move) {
    if (!caster.isAlive || caster.isRetired) return false;
    // Z crystal reserved for this cast (battle-scene prepares it before cast): Damp does not stop the Z-Move
    var conZ = !!(caster.__zCast && caster.__zCast.moveId === move.id);
    var h = conZ ? null : humedad(ctx, caster);
    if (h) {
      try {
        var p = h.bodyScreenPoint || h.feetScreenPoint;
        ctx.fx.floatingText({ x: p.x, y: p.y - 28 * (h.depthScale || 1) }, HUMEDAD(), 8908799, (h.depthScale || 1) * 0.9);
      } catch (e) {}
      return false;
    }
    reglasDe(ctx).add(new Estallido(ctx, caster, move, radio, opciones, conZ));
    return true;
  }
  return {
    id: id,
    radio: radio,
    cast: cast,
    bot: {
      // Last resort: with low HP and the rival on top
      wants: function (move, args) {
        var self = args && args.self;
        if (!self || !(args.d < (move.radio ?? radio) * 0.8) || humedad(args.ctx, self)) return false;
        if (opciones.vida) {
          // Final Gambit: only if it kills the rival (its damage is the HP the user has left) and the rival cannot dodge it:
          // asleep, frozen or held in place. Otherwise it would throw the Pokémon away.
          var rival = args.player;
          return !!rival && rival.hp <= self.hp && !inmune(args.ctx, move, rival) &&
            (rival.isAsleep || rival.isFrozen || !!(rival.menores && rival.menores.trabado) || rival.raizLeft > 0);
        }
        return self.hp / Math.max(1, self.maxHp) <= 0.35 && (!opciones.raro || rarely(args.ctx, opciones.raro));
      },
      alcanzaAire: true,
    },
    indicator: {
      draw: function (g, o) { g.ring(o.caster.pos, o.facing, o.move.radio ?? radio, { gap: 0, fill: 0.2 }); },
      wouldHit: function (o) { return alcanza(o, "proyectil", o.caster.pos, o.move.radio ?? radio); },
    },
  };
}
