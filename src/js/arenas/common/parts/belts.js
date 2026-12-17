// Conveyor belts (arenas with belts)
import { ya as An, A as _n } from "/js/arenas/common/textures/parts.js";
import { PR_ens_vl as P } from "/js/arenas/common/art-base.js";
import { uo as y } from "/js/rules/regions.js";

var ti = class {
  mallas = [];
  tiempo = 0;
  cuadro = -1;
  constructor(e, t) {
    for (let n of e.obstaculos) {
      let e = n.tipo === `cinta` ? ni(n) : null;
      if (!e) continue;
      let r = new P(An(e.largo, e.ancho), [e.parche]);
      this.mallas.push(r), t.addChild(r.mesh)
    }
  }
  update(e, t) {
    this.tiempo = (this.tiempo + t) % 3600;
    let n = Math.floor(this.tiempo * y.cinta.velocidad) % _n.periodo,
      r = n !== this.cuadro;
    this.cuadro = n;
    for (let t of this.mallas) t.update(e), r && t.correrUv(0, n / _n.periodo)
  }
};

function ni(e) {
  let t = e.direccion,
    n = e.forma;
  if (!t || n.forma !== `rect`) return null;
  let r = [{
      x: n.xMin,
      z: n.zMin
    }, {
      x: n.xMax,
      z: n.zMin
    }, {
      x: n.xMax,
      z: n.zMax
    }, {
      x: n.xMin,
      z: n.zMax
    }],
    i = {
      x: t.z,
      z: -t.x
    },
    a = r.map(e => e.x * t.x + e.z * t.z),
    o = r.map(e => e.x * i.x + e.z * i.z),
    s = Math.min(...a),
    c = Math.min(...o),
    l = Math.round(Math.max(...a) - s),
    u = Math.round(Math.max(...o) - c);
  if (!(l > 0 && u > 0)) return null;
  let d = u * _n.periodo;
  return {
    parche: {
      mundo: r,
      uv: r.map((e, t) => ({
        x: ((a[t] ?? s) - s) / l,
        z: ((o[t] ?? c) - c) / d
      }))
    },
    largo: l,
    ancho: u
  }
}

export { ti };
