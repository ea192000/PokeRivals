import { si as dobleFilo, ja as proyectar } from "/js/rules/regions.js";
import { Mt as tiempos, a as anticipar } from "/js/rules/rules.js";
import { t as crearCarga } from "/js/effects/loading.js";
import { t as DobleFilo } from "/js/effects/double-edge-shared.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { dibujarCuernoSolido } from "/js/effects/solid-horn.js";

// The comet's light, middle and deep tone by type (Normal keeps the usual gold). The hue is the type's in the menus
// (index.css --t-*), a little more vivid so it reads over the arena
const TONES = {
  fighting: [0xffe0cc, 0xf26b47, 0xc03028],
  fire: [0xffedb8, 0xff8c29, 0xf04210],
  water: [0xdbf5ff, 0x5cadff, 0x2461eb],
  electric: [0xfffccc, 0xffe640, 0xf7b80d],
  flying: [0xf2f0ff, 0xbaa8ff, 0x806be6],
  fairy: [0xffebf7, 0xff9ed1, 0xed5ca3]
};

const BRILLO = .5;

class FuriaTaurina extends DobleFilo {
  // Asked while the base class is being built (double-edge-shared.js)
  get colors() {
    const t = TONES[this.regla.move.tipo];
    // Light added over the sand always turns golden: with its own tones the rays cover it
    return t && { hot: t[0], gold: t[1], amber: t[2], flash: t[0], blend: `normal` };
  }
  constructor(ctx, regla) {
    super(ctx, regla);
    // The glow at 50%, so the horns show through
    this.comet.mesh.alpha = this.orb.mesh.alpha = BRILLO;
    // Two bull horns ahead of the charge
    this.cuernos = [new Lienzo(), new Lienzo()];
    ctx.fx.world.addChild(...this.cuernos);
  }
  update(dt) {
    const fin = super.update(dt);
    this.dibujarCuernos();
    return fin;
  }
  destroy() {
    super.destroy();
    for (const c of this.cuernos) c.destroy();
  }
  dibujarCuernos() {
    const fase = this.phase;
    const visible = !this.ahogado && (fase === `charge` || fase === `rush` || fase === `impact`);
    const f = visible ? this.cometFrame(1) : null;
    if (!f) {
      for (const c of this.cuernos) c.clear();
      return;
    }
    // Placed in the world, beside the head and pointing along the charge, then projected: they follow the
    // perspective whatever the direction (from the side, towards the camera or away from it)
    const camX = this.ctx.fx.camX, cx = this.caster.x, cz = this.caster.z;
    const dx = this.dir.x, dz = this.dir.z, lx = -dz, lz = dx;
    const p0 = proyectar(cx, cz, camX), esc = p0.scale || 1;
    const centro = this.caster.spriteScreenCenter, r = f.radius;
    const crece = fase === `charge` ? Math.min(1, .3 + this.time * 2) : 1;
    const ancho = r * .13 / esc, largo = r * .8 * crece / esc, alto = r * .45, frente = r * .45 / esc;
    const pantalla = (adelante, lado, sube) => {
      const q = proyectar(cx + dx * adelante + lx * lado, cz + dz * adelante + lz * lado, camX);
      return { x: centro.x + q.sx - p0.sx, y: centro.y + q.sy - p0.sy - sube };
    };
    // Towards or away from the camera the forward part shortens: then they open more to the sides and up
    const corto = 1 - Math.min(1, Math.hypot(proyectar(cx + dx * 10, cz + dz * 10, camX).sx - p0.sx, (proyectar(cx + dx * 10, cz + dz * 10, camX).sy - p0.sy) * 1) / (10 * esc));
    const cuernos = [-1, 1].map((lado) => {
      const base = pantalla(frente, lado * ancho, alto);
      const punta = pantalla(frente + largo, lado * ancho * (2.6 + 2 * corto), alto + r * (.18 + .3 * corto) * crece);
      // Seen end-on they would be a dot: they keep a minimum length on the screen, growing upwards
      const minimo = r * .7 * crece, falta = minimo - Math.hypot(punta.x - base.x, punta.y - base.y);
      if (falta > 0) punta.y -= falta;
      return { base, punta };
    }).sort((a, b) => a.base.y - b.base.y);
    cuernos.forEach(({ base, punta }, i) => {
      const c = this.cuernos[i];
      c.clear();
      dibujarCuernoSolido(c, base, punta, r * .19, .22, 1);
      // Behind the glow, which covers them a little
      c.zIndex = Math.min(this.comet.mesh.zIndex, this.orb.mesh.zIndex) - .02 + i * .01;
    });
  }
}

export default crearCarga({
  ...dobleFilo,
  ...anticipar(tiempos.carga, 720)
}, FuriaTaurina);
