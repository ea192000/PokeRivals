import { si as dobleFilo } from "regiones-Cx0SmwiM.js";
import { Mt as tiempos, a as anticipar } from "reglas-BWspsJum.js";
import { t as crearCarga } from "carga-9grF_tMK.js";
import { t as DobleFilo } from "doubleEdge-IJLyPoHE.js";

const COLORES = {
  normal: 0xffffff,
  fighting: 0xe45b35,
  fire: 0xff5722,
  water: 0x4ab7ff,
  electric: 0xffd633,
  flying: 0xb9a7ff,
  fairy: 0xff86d0
};

class FuriaTaurina extends DobleFilo {
  constructor(ctx, regla) {
    super(ctx, regla);
    const golpe = window.__PR_PASIVAS_COMBATE?.tipoDelGolpe?.(
      regla.caster, { moveId: regla.move.id, tipo: regla.move.tipo }
    );
    const color = COLORES[golpe?.tipo ?? regla.move.tipo] ?? COLORES.normal;
    this.comet.mesh.tint = color;
    this.orb.mesh.tint = color;
  }
}

export default crearCarga({
  ...dobleFilo,
  ...anticipar(tiempos.carga, 720)
}, FuriaTaurina);
