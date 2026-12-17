// ESTADIO (kanto): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { punto as w, ruidoFractal as C, tono as S, TAM_PISO as X, azarDePunto as PRI_emb_o, lienzo as PRI_emb_u, punto as PRI_emb_d, ruidoFractal as PRI_emb_s, tono as PRI_emb_p } from "/js/arenas/common/pixels.js";
import { PR_ens_vl, PR_ens_yl, PR_seg_Y } from "/js/arenas/common/art-base.js";

function CF(e, t) {
  let n = C(52311, X, 12, 3);
  for (let r = 0; r < X; r++)
    for (let i = 0; i < X; i++) {
      let a = Math.floor(i / 100) % 2 === 0 ? t.slice(0, 4) : t.slice(4);
      w(e, i, r, S(a, n(i, r) * .4 + .3, i, r))
    }
}

function PRpartesFutbol(e, t, n, r, i, a) {
  let o = [];
  {
    // ESTADIO: a football pitch. A single texture the size of the arena (1 px = 1 unit) painted here: grass in
    // stripes of two alternating greens (along x, from side to side of the pitch) and white lines.
    let ancho = Math.round(e.halfWidth * 2),
      hondo = Math.round(e.depth),
      lienzo = PRI_emb_u(ancho, hondo),
      ox = -e.halfWidth,
      oscuro = [1923622, 2386221, 2914357, 3442493],
      claro = [3115578, 3709508, 4368973, 5093976],
      ruido = PRI_emb_s(52311, 64, 12, 3),
      FRANJA = 76,
      M = 14,
      L = e.halfWidth - M,
      Z0 = M,
      Z1 = e.depth - M,
      MED = e.depth / 2,
      // Each side's area: two L's, not a football box. "x" deep from the goal line and "z" half wide (like a
      // penalty box); "suelta" its gap from the goal line; "pata" the length of each L's leg along the front
      area = {
        x: 112,
        z: 137,
        suelta: 22,
        pata: 65
      },
      bola = 78,
      // line thickness (half) in units: along z the floor looks very flat, so it is wider there
      HX = 1.5,
      HZ = 3.2,
      BLANCO = 16316660,
      segs = [],
      circulos = [];
    // [x1, z1, x2, z2]
    // The halfway line stops where the big centre pokéball goes (the floor puts it: decorado.pokebola)
    segs.push([-L, Z0, L, Z0], [-L, Z1, L, Z1], [-L, Z0, -L, Z1], [L, Z0, L, Z1], [0, Z0, 0, MED - bola], [0, MED + bola, 0, Z1]);
    for (let lado of [-1, 1]) {
      let g0 = lado * (L - area.suelta),
        g1 = lado * (L - area.x);
      // ┌  ┐ : the two sides of the area (not touching the goal line) and a leg of the front from each corner
      segs.push([g0, MED - area.z, g1, MED - area.z], [g0, MED + area.z, g1, MED + area.z]);
      segs.push([g1, MED - area.z, g1, MED - area.z + area.pata], [g1, MED + area.z - area.pata, g1, MED + area.z]);
    }
    let cercaDeSeg = (px, pz, s) => {
      let dx = s[2] - s[0],
        dz = s[3] - s[1],
        l2 = dx * dx + dz * dz,
        t = l2 === 0 ? 0 : Math.min(1, Math.max(0, ((px - s[0]) * dx + (pz - s[1]) * dz) / l2));
      return Math.hypot((px - (s[0] + dx * t)) / HX, (pz - (s[1] + dz * t)) / HZ) <= 1
    };
    for (let py = 0; py < hondo; py++)
      for (let px = 0; px < ancho; px++) {
        let paleta = Math.floor(px / FRANJA) % 2 === 0 ? oscuro : claro;
        PRI_emb_d(lienzo, px, py, PRI_emb_p(paleta, ruido(px, py) * .4 + .3, px, py))
      }
    // loose tufts: a lighter or darker stroke of the same stripe
    for (let m = 0; m < 900; m++) {
      let px = Math.floor(PRI_emb_o(m, 1, 52312) * ancho),
        py = Math.floor(PRI_emb_o(m, 2, 52313) * hondo),
        paleta = Math.floor(px / FRANJA) % 2 === 0 ? oscuro : claro,
        alta = PRI_emb_o(m, 3, 52314) < .5;
      PRI_emb_d(lienzo, px, py, alta ? paleta[3] : paleta[0]), PRI_emb_d(lienzo, px, py - 1, alta ? paleta[3] : paleta[0]), PRI_emb_o(m, 4, 52315) < .5 && PRI_emb_d(lienzo, px + (PRI_emb_o(m, 5, 52316) < .5 ? -1 : 1), py - 2, alta ? paleta[2] : paleta[1])
    }
    for (let py = 0; py < hondo; py++)
      for (let px = 0; px < ancho; px++) {
        let X = px + .5 + ox,
          Z = e.depth - (py + .5),
          linea = false;
        for (let s of segs)
          if (cercaDeSeg(X, Z, s)) {
            linea = true;
            break
          }
        if (!linea)
          for (let [cx, cz, R, ok] of circulos) {
            let dx = X - cx,
              dz = Z - cz,
              r = Math.hypot(dx, dz);
            if (r === 0 || !ok(X, Z)) continue;
            let o = r - R;
            if (Math.hypot(dx / r * o / HX, dz / r * o / HZ) <= 1) {
              linea = true;
              break
            }
          }
        linea && PRI_emb_d(lienzo, px, py, BLANCO)
      }
    let tex = PR_seg_Y(`futbol:cancha`, () => lienzo),
      malla = new PR_ens_vl(tex, [PR_ens_yl(-e.halfWidth, e.halfWidth, 0, e.depth)]);
    r.addChildAt(malla.mesh, 0);
    // The centre pokéball is made by the arena floor (earthquakePalette: decorado.pokebola) under this texture:
    // it moves to this layer, over the pitch.
    window.__PR_POKEBOLA && !window.__PR_POKEBOLA.destroyed && r.addChildAt(window.__PR_POKEBOLA, 1);
    o.push({
      update: e => malla.update(e),
      destroy: () => malla.mesh.destroy()
    })
  }
  return o
}

export default {
  id: "futbol",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: { id: "futbol", halfWidth: 380, depth: 480, superficie: "normal", etapa: 13, region: "kanto", obstaculos: [] },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#c0343a",
    pokebola: true,
    carpeta: "planta",
    porCodigo: { piso: "futbol", pintura: 2914357, muros: {} },
    muros: [],
    calcos: [],
    sueltas: [],
    fisuras: { semilla: 52310, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-defense",
  // Trainers in the stands (Blue: his title fight is here)
  tribuna: ["azul"],
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "futbol", paleta: [1923622, 2386221, 2914357, 3442493, 3115578, 3709508, 4368973, 5093976], oscuro: 1923622, pintar: CF }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesFutbol,
};
