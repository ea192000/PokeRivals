import { si as dobleFilo, ja as proyectar } from "/js/rules/regions.js";
import { Mt as tiempos, a as anticipar } from "/js/rules/rules.js";
import { t as crearCarga } from "/js/effects/loading.js";
import { t as DobleFilo } from "/js/effects/double-edge-shared.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { dibujarCuernoSolido } from "/js/effects/solid-horn.js";

const COLORES = {
  normal: 0xffffff,
  fighting: 0xe45b35,
  fire: 0xff5722,
  water: 0x4ab7ff,
  electric: 0xffd633,
  flying: 0xb9a7ff,
  fairy: 0xff86d0
};

const BRILLO = .5;

class FuriaTaurina extends DobleFilo {
  constructor(ctx, regla) {
    super(ctx, regla);
    const golpe = window.__PR_PASIVAS_COMBATE?.tipoDelGolpe?.(
      regla.caster, { moveId: regla.move.id, tipo: regla.move.tipo }
    );
    const color = COLORES[golpe?.tipo ?? regla.move.tipo] ?? COLORES.normal;
    this.comet.mesh.tint = color;
    this.orb.mesh.tint = color;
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
