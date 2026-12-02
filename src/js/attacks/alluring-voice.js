// Canto Encantador (alluring-voice): Fairy sound cone (voice-rule).
// Visual: musical notes fly forward in the cone (like Sing's notes, not the generic shout wall).
// Confuses the foe if it has any raised stat (confundirSiBoost in voice-rule).
import {
  prAlluringVoice as reglas,
  ja as pantalla
} from "/js/rules/regions.js";
import {
  l as tocables
} from "/js/game/indicator-shapes.js";
import {
  n as Lienzo
} from "/js/engine/canvas-renderer.js";
import {
  t as VistaDeRegla
} from "/js/rules/rule-visual.js";
import {
  a as radioFrente,
  i as enCono,
  n as tiempos
} from "/js/effects/bug-buzz-shared.js";
import {
  t as voz
} from "/js/rules/voice-rule.js";

// Fairy / pink note palette (Sing uses warmer yellows/blues)
var NOTAS = [16751052, 16733916, 14680191, 16766702, 15761592, 13600840, 16751052, 14680191],
  N = 14,
  ALTO = 18,
  VEL = 1.15;

function dibujarNota(g, x, y, s, color, alfa, doble) {
  g.ellipse(x, y, 3.2 * s, 2.4 * s).fill({
    color,
    alpha: alfa
  }), g.rect(x + 2.4 * s, y - 10 * s, 1.1 * s, 10 * s).fill({
    color,
    alpha: alfa
  });
  if (doble) g.ellipse(x + 8 * s, y - 1.5 * s, 3.2 * s, 2.4 * s).fill({
    color,
    alpha: alfa
  }), g.rect(x + 10.4 * s, y - 11.5 * s, 1.1 * s, 10 * s).fill({
    color,
    alpha: alfa
  }), g.poly([x + 2.4 * s, y - 10 * s, x + 11.5 * s, y - 11.5 * s, x + 11.5 * s, y - 9.3 * s, x + 2.4 * s, y - 7.8 * s], !0).fill({
    color,
    alpha: alfa
  });
  else g.poly([x + 3.5 * s, y - 10 * s, x + 7.5 * s, y - 6.5 * s, x + 6.6 * s, y - 5.4 * s, x + 3.5 * s, y - 7.6 * s], !0).fill({
    color,
    alpha: alfa
  })
}

class VistaNotas extends VistaDeRegla {
  constructor(ctx, regla) {
    super(ctx, regla), this.lienzo = this.pieza(new Lienzo()), ctx.fx.world.addChild(this.lienzo), this.soltado = !1, this.caster.flashTint(16751052, tiempos.carga)
  }
  destroy() {
    this.caster.setSquash(1, 1), super.destroy()
  }
  alFase(e) {
    e.nombre === `onda` ? (this.soltado = !0, this.ctx.fx.shake(3.2, .16)) : e.nombre === `ahogo` && (this.caster.setSquash(1, 1), this.soltado = !0)
  }
  dibujar(dt) {
    let r = this.regla,
      g = this.lienzo;
    if (g.clear(), r.cortado && !this.soltado) return !0;
    let t = r.t,
      cam = this.ctx.fx.camX;
    if (r.fase === `carga`) {
      let k = Math.min(1, t / tiempos.carga),
        squash = .08 * k;
      this.caster.setSquash(1 - squash, 1 + squash * .7);
      // Notes gather at the mouth before the release
      let origen = r.origen,
        dir = r.dir,
        ang = Math.atan2(dir.z, dir.x);
      for (let i = 0; i < 6; i++) {
        let a = ang + (i / 5 - .5) * tiempos.arco * .35,
          d = 10 + 8 * k + Math.sin(this.time * 8 + i) * 2,
          p = {
            x: origen.x + Math.cos(a) * d,
            z: origen.z + Math.sin(a) * d
          },
          q = this.alPiso(p, cam, ALTO + Math.sin(this.time * 7 + i) * 3);
        dibujarNota(g, q.x, q.y, q.scale * (.55 + .25 * k), NOTAS[i % NOTAS.length], .35 + .55 * k, i % 3 === 1)
      }
      return g.zIndex = -origen.z + .02, !1
    }
    this.soltado && this.caster.setSquash(1, 1);
    let desde = Math.max(0, t - tiempos.carga),
      radio = radioFrente(desde, r.radio),
      apaga = desde > tiempos.expansion ? 1 - Math.min(1, (desde - tiempos.expansion) / .45) : 1;
    if (apaga <= .02) return !0;
    let origen = r.origen,
      dir = r.dir,
      ang = Math.atan2(dir.z, dir.x);
    for (let i = 0; i < N; i++) {
      let u = (i + .5) / N,
        // stagger so the cone fills as the front expands
        local = Math.min(1, Math.max(0, (radio / r.radio - u * .55) / .5)),
        a = ang + (u - .5) * tiempos.arco * .92,
        dist = Math.max(8, radio * (.35 + .65 * ((i * 2.618) % 1)) * VEL * (.7 + .3 * local)),
        wobble = Math.sin(this.time * 9 + i * 1.7) * 4,
        p = {
          x: origen.x + Math.cos(a) * dist,
          z: origen.z + Math.sin(a) * dist
        },
        q = this.alPiso(p, cam, ALTO + wobble),
        alfa = apaga * (.45 + .55 * local);
      dibujarNota(g, q.x, q.y, q.scale * (.7 + .25 * local), NOTAS[i % NOTAS.length], alfa, i % 3 === 1)
    }
    return g.zIndex = -origen.z + .02, desde > tiempos.expansion + .5
  }
  alPiso(p, cam, alto) {
    let q = pantalla(p.x, p.z, cam);
    return {
      x: q.sx,
      y: q.sy - alto * q.scale,
      scale: q.scale
    }
  }
}

var d = {
  ...reglas,
  cast: (e, t, n, r) => voz(e, t, n, r, regla => e.fx.add(new VistaNotas(e, regla))),
  bot: {
    wants: (e, {
      d: t
    }) => t <= (e.radio ?? 118) * .8
  },
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.ring(t.pos, r, n.radio ?? 118, {
        gap: 0,
        fill: .2,
        sector: tiempos.arco / 2
      })
    },
    wouldHit: e => tocables(e, tiempos.contacto).some(t => enCono(e.caster.pos, e.toCursor, t.pos, e.move.radio ?? 118))
  }
};
export {
  d as
  default
};
