import { Fi as avisoSegundos, Qr as retroceso, Ta as probabilidad } from "/js/rules/regions.js";
import { Gt as azar, S as cambiarEtapa } from "/js/game/curves.js";
import { _t as tiemposEnvite, ht as tiempos, m as lanzar, r as anticipar } from "/js/rules/rules.js";
import { t as Agua } from "/js/effects/water-jet.js";
import acuaJet from "/js/attacks/aqua-jet.js";

class AguaConSalpicadura extends Agua {
  alFase(nombre, objetivo) {
    super.alFase(nombre, objetivo);
    if (nombre !== "golpe" || !objetivo || !(this.regla.golpe?.dano > 0)) return;
    const punto = objetivo.bodyScreenPoint;
    for (let i = 0; i < 6; i++) {
      this.ctx.fx.lens.add({
        x: punto.x + (Math.random() - .5) * 520,
        y: 30 + Math.random() * Math.max(60, punto.y - 30),
        r: 14 + Math.random() * 20,
        slide: Math.random() < .4 ? 12 + Math.random() * 28 : 0,
        life: 1.2 + Math.random() * 1.2
      });
    }
  }
}

export function crearEmbestidaAcuatica() {
  return {
    ...acuaJet,
    bot: {
      ...acuaJet.bot,
      lead: (move, objetivo) => anticipar(avisoSegundos(move), move.velocidad ?? tiempos.velocidad, objetivo)
    },
    cast(ctx, caster, move, objetivo) {
      return lanzar(ctx, caster, move, objetivo, regla => {
        regla.perfil.aviso = avisoSegundos(move);
        if (move.id === "wave-crash") {
          regla.perfil.parada = tiemposEnvite.impacto;
          regla.perfil.recuperaGolpe = tiemposEnvite.recuperaGolpe;
          regla.perfil.recuperaFallo = tiemposEnvite.recuperaFallo;
        }
        regla.alPegar = (rival, golpe) => {
          if (!golpe || !(golpe.dano > 0)) return;
          if (move.bajar && !window.__PR_PASIVAS_COMBATE?.sinEfectoExtra?.(caster, { moveId: move.id }, rival) &&
              probabilidad(move.bajar.prob, azar(ctx).siguiente)) {
            // Pass the rule duration (stage rebalance 12/12/2026); undefined keeps the standard default
            cambiarEtapa(ctx, rival, move.bajar.stat, move.bajar.etapas, move.bajar.segundos);
          }
          if (move.retroceso && caster.isAlive && !window.__PR_PASIVAS_COMBATE?.sinRetroceso?.(caster)) {
            const dano = caster.takeStatusDamage(retroceso(golpe.dano, move.retroceso));
            if (dano > 0) regla.emitirFase("retroceso", { a: caster, dano });
          }
        };
        ctx.fx.add(new AguaConSalpicadura(ctx, regla));
      });
    }
  };
}
