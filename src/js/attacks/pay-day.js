import { e5_payday as reglas } from "/js/rules/regions.js";
import { n as conVista, s as disparo } from "/js/effects/basics.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { t as VistaDisparo } from "/js/effects/body-shot.js";

// Pay Day: a spinning coin. On hitting it bounces off the rival's head, rises and falls to the floor.
// Each time it is used it adds 1 gold to the reward (diaDePago in pasivas-combate.js).
var ORO = { cara: 16765005, borde: 11563035, brillo: 16775885 },
  REBOTE = .65;

// Spins edge-on forward (around a horizontal axis): what shrinks is the height
function dibujarMoneda(g, x, y, s, giro, alfa = 1) {
  let r = 5.5 * s,
    alto = Math.max(.12, Math.abs(Math.cos(giro)));
  g.ellipse(x, y, r, r * alto).fill({ color: ORO.cara, alpha: alfa }).stroke({ width: 1.1 * s, color: ORO.borde, alpha: alfa });
  alto > .35 && g.rect(x - .8 * s, y - r * .55 * alto, 1.6 * s, r * 1.1 * alto).fill({ color: ORO.borde, alpha: .8 * alfa });
  g.ellipse(x - r * .35, y - r * .4 * alto, r * .22, r * .18 * alto).fill({ color: ORO.brillo, alpha: .9 * alfa });
}

class VistaMoneda extends VistaDisparo {
  cola = REBOTE;
  constructor(c, r) {
    super(c, r);
    this.g = this.pieza(new Lienzo());
    c.fx.world.addChild(this.g);
  }
  enCarga() {
    this.g.clear();
  }
  enVuelo(p) {
    this.g.clear(), dibujarMoneda(this.g, p.x, p.y, p.s, this.time * 14);
  }
  alGolpear(p) {
    this.g.clear();
    let b = p.blanco,
      piso = b?.feetScreenPoint?.y ?? p.y + 20 * p.s;
    this.rebote = { x: p.x, y: p.y, piso, s: p.s, lado: p.ax >= 0 ? -1 : 1 };
    b && p.dano && b.flashTint(ORO.brillo, .1);
  }
  despues(dt, t) {
    let r = this.rebote;
    if (this.g.clear(), !r) return;
    let k = Math.min(1, t / REBOTE),
      x = r.x + r.lado * 22 * r.s * k,
      sube = 26 * r.s,
      y = k < .4 ? r.y - sube * Math.sin(k / .4 * Math.PI * .5) : r.y - sube + (r.piso - (r.y - sube)) * ((k - .4) / .6) ** 2;
    dibujarMoneda(this.g, x, y, r.s, this.time * 10, k > .85 ? (1 - k) / .15 : 1);
  }
  alDisipar() {
    this.g.clear();
  }
  esconder() {
    this.g.clear();
  }
}

var d = {
  ...reglas,
  ...disparo,
  ...conVista(VistaMoneda),
  cast(e, t, n, r) {
    let ok = conVista(VistaMoneda).cast(e, t, n, r);
    return ok && window.__PR_PASIVAS_COMBATE?.diaDePago?.(e, t), ok
  }
};
export { d as default };
