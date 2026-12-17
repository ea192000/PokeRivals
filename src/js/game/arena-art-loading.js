// Loading of an arena's art: image layers and pieces drawn by code
import { o as Dn } from "/js/game/earthquake-palette.js";
import { arenaImage, arenaLayers } from "/js/game/arena-art.js";
import { S as xt } from "/js/game/ambush.js";

async function Lr(e, t) {
  if (e.pisoDeEstadio) return {
    piezas: {},
    texturas: {}
  };
  if (!e.porCodigo) return Rr(e);
  let n = await Dn(t, e),
    r = e.porCodigo.imagenes ?? [];
  if (r.length === 0) return n;
  let i = await Rr(e, r);
  return {
    piezas: {
      ...n.piezas,
      ...i.piezas
    },
    texturas: {
      ...n.texturas,
      ...i.texturas
    }
  }
}

async function Rr(e, t) {
  let n = e.carpeta,
    r = arenaLayers(n);
  let i = t ? Object.fromEntries(t.map(e => {
      let t = r[e];
      if (!t) throw Error(window.PR_CONSOLA.texto(`capasSinPieza`, [n, e]));
      return [e, t]
    })) : r,
    a = Object.keys(i),
    o = await Promise.all(a.map(e => xt.load(arenaImage(n, e)))),
    s = {};
  return a.forEach((e, t) => {
    let r = o[t];
    if (!r) throw Error(window.PR_CONSOLA.texto(`noImagen`, [e, n]));
    r.source.scaleMode = `nearest`, s[e] = r
  }), {
    piezas: i,
    texturas: s
  }
}

export { Lr };
