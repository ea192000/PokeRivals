import { e5_pwave as reglas } from "/js/rules/regions.js";
import { n as conVista, s as disparo } from "/js/effects/basics.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { t as VistaDisparo } from "/js/effects/body-shot.js";

// Psywave: five psychic rings, one for each pulse of the sound, leaving the Pokémon one
// after another (every CADA seconds) and traveling like a train. The first one is the one that hits; the
// others continue to the same point. The damage is random between half and one and a half times the
// level (`psicoonda` profile in disparoRegla-*.js).
var COLORES = [16747775, 12611583, 16759039],
  ANILLOS = 5,
  CADA = .11;

class VistaPsicoonda extends VistaDisparo {
  cola = ANILLOS * CADA + .45;
  constructor(c, r) {
    super(c, r);
    this.g = this.pieza(new Lienzo());
    c.fx.world.addChild(this.g);
  }
  enCarga() {
    this.g.clear();
  }
  enVuelo() {
    this.desde ??= this.time;
    this.anillos(this.regla.alcance);
  }
  despues() {
    this.anillos(this.limite ?? this.regla.alcance);
  }
  anillos(limite) {
    let g = this.g,
      r = this.regla;
    if (g.clear(), this.desde === void 0 || !r.origen) return;
    let edad = this.time - this.desde,
      vel = r.velocidad ?? 520;
    for (let i = 0; i < ANILLOS; i++) {
      let d = (edad - i * CADA) * vel;
      if (d < 0 || d > limite) continue;
      let p = this.enPantalla({ x: r.origen.x + r.dir.x * d, z: r.origen.z + r.dir.z * d }),
        k = Math.min(1, d / 60),
        radio = (4 + 6 * k) * p.s;
      g.circle(p.x, p.y, radio).stroke({ width: 2.2 * p.s, color: COLORES[i % COLORES.length], alpha: .9 * (1 - .5 * Math.max(0, d - limite * .85) / (limite * .15 + 1)) });
    }
  }
  alGolpear(p) {
    let r = this.regla;
    this.limite = r.origen && p.en ? Math.hypot(p.en.x - r.origen.x, p.en.z - r.origen.z) : r.alcance;
    p.blanco && p.dano && p.blanco.flashTint(16747775, .12);
  }
  alDisipar() {
    this.limite = this.regla.alcance;
  }
  esconder() {}
}

var d = { ...reglas, ...disparo, ...conVista(VistaPsicoonda) };
export { d as default };
