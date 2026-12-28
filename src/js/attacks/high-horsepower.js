// Fuerza Equina (high-horsepower): Ground physical rush, power 95, pure damage.
// The same charge as Raging Bull (Double-Edge comet, no recoil) but with less reach (110 vs 140),
// a sandy tint, and a horseshoe that stamps on the target when the rush connects.
import { prHighHorsepower as rules, si as dobleFilo } from "/js/rules/regions.js";
import { ja as proyectar } from "/js/rules/regions.js";
import { Mt as tiempos, a as anticipar } from "/js/rules/rules.js";
import { t as crearCarga } from "/js/effects/loading.js";
import { t as DobleFilo } from "/js/effects/double-edge-shared.js";
import { w as Textura } from "/js/engine/canvas-pool.js";
import { t as texturas } from "/js/game/textures.js";

var VELOCIDAD = 680;
var ARENA = 0xe0b070;
var DORADO = 0xffd27a;

// Horseshoe drawn once: opening DOWN (∩), white body so a gold tint sticks; nail holes cut out.
var herradura = null;
function texturaHerradura() {
  if (herradura) return herradura;
  const T = 128, cx = T / 2, cy = T / 2 - 4, radio = 34;
  const lienzo = document.createElement(`canvas`);
  lienzo.width = T, lienzo.height = T;
  const c = lienzo.getContext(`2d`);
  if (!c) throw Error(window.PR_CONSOLA.texto(`sinContextoHerradura`));
  // Opening faces down: arc from ~210° to ~330° (through the top).
  const abre = 0.55;
  const a0 = Math.PI / 2 + abre, a1 = Math.PI * 2.5 - abre;
  c.lineCap = `butt`;
  c.strokeStyle = `rgba(150,120,40,1)`;
  c.lineWidth = 26;
  c.beginPath(), c.arc(cx, cy, radio, a0, a1, !1), c.stroke();
  c.strokeStyle = `rgba(255,255,255,1)`;
  c.lineWidth = 18;
  c.beginPath(), c.arc(cx, cy, radio, a0, a1, !1), c.stroke();
  c.globalCompositeOperation = `destination-out`;
  for (let i = 0; i < 6; i++) {
    const a = a0 + (a1 - a0) * (0.14 + i * 0.145 + (i >= 3 ? 0.14 : 0));
    c.beginPath(), c.arc(cx + Math.cos(a) * radio, cy + Math.sin(a) * radio, 3, 0, Math.PI * 2), c.fill();
  }
  herradura = Textura.from(lienzo);
  herradura.source.scaleMode = `linear`;
  return herradura;
}

class FuerzaEquina extends DobleFilo {
  constructor(ctx, regla) {
    super(ctx, regla);
    this.comet.mesh.tint = ARENA;
    this.orb.mesh.tint = ARENA;
  }
  explode(grande, objetivo) {
    super.explode(grande, objetivo);
    if (grande) this.estamparHerradura();
  }
  // The horseshoe appears on the impact point, drops in a bit bigger, tilts and fades; a few small ones fly off.
  estamparHerradura() {
    const fx = this.ctx.fx;
    if (!fx.particles) return;
    const g = proyectar(this.burstAt.x, this.burstAt.z, fx.camX);
    const s = g.scale;
    const x = g.sx;
    const y = g.sy - this.burstAltura * s;
    const tex = texturaHerradura();
    const t = texturas();
    const giro = (Math.random() - .5) * .5;
    fx.particles.spawn({
      texture: t.glow,
      x, y,
      life: .35,
      scaleFrom: .9 * this.zone * s,
      scaleTo: 2.2 * this.zone * s,
      alphaFrom: .6,
      alphaTo: 0,
      tint: DORADO,
      blend: `add`,
      depthScale: s
    });
    // Main stamp ~half the previous size, solid gold, opening already drawn facing down.
    fx.particles.spawn({
      texture: tex,
      x, y,
      vy: -10 * s,
      drag: 3,
      life: .65,
      scaleFrom: .75 * this.zone * s,
      scaleTo: .42 * this.zone * s,
      alphaFrom: 1,
      alphaTo: 0,
      tint: DORADO,
      rotation: giro,
      rotationSpeed: giro * .4,
      depthScale: s
    });
    fx.particles.burst(4, () => {
      const a = -Math.PI / 2 + (Math.random() - .5) * 2.4;
      const v = (110 + Math.random() * 100) * s;
      return {
        texture: tex,
        x, y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 50 * s,
        gravity: 520 * s,
        drag: 1.1,
        life: .45 + Math.random() * .2,
        scaleFrom: .14 * s,
        scaleTo: .08 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: DORADO,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 12,
        depthScale: s
      };
    });
  }
}

var base = crearCarga({
  ...dobleFilo,
  ...anticipar(tiempos.carga, VELOCIDAD)
}, FuerzaEquina);

var HighHorsepower = {
  ...base,
  ...rules
};

export {
  HighHorsepower as default
};
