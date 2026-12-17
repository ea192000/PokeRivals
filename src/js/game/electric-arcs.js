import { azarConSemilla as e } from "/js/arenas/common/pixels.js";

import {
  o as t
} from "/js/game/lightning-path.js";
import {
  t as n
} from "/js/game/thunder-shaders.js";
var r = {
  tramos: 8,
  desvio: .75,
  inercia: .3,
  tiron: .6,
  inclinacionMax: 1,
  inicioX: 0,
  subdiv: 1,
  rugosidad: .22,
  probRama: .55,
  largoRama: {
    min: .16,
    max: .38
  },
  anchoRama: .55,
  probRamita: .35,
  largoRamita: {
    min: .06,
    max: .14
  },
  anchoRamita: .35,
  techoSuelo: -.06
};

function i(e, n = r) {
  let i = t(e, n),
    a = [i.tronco, ...i.ramas],
    o = Math.max(1, ...a.flatMap(e => e.arrive));
  return a.map(e => {
    let t = e.points.length;
    return {
      points: e.points.map(e => ({
        x: e.x,
        y: -1 - e.y
      })),
      arrive: e.arrive.map(e => e / o),
      width: e.width.map((n, r) => e.nivel === 0 ? n * (.45 + .55 * Math.sqrt(Math.sin(Math.PI * r / Math.max(1, t - 1)))) : n),
      nivel: e.nivel
    }
  })
}
var a = class {
  arcs;
  used = 0;
  base = 0;
  constructor(t, a, o = Math.floor(Math.random() * 1e6), s = r) {
    let c = e(o);
    this.arcs = Array.from({
      length: a
    }, () => new n(i(c, s)));
    for (let e of this.arcs) t.addChild(e.mesh)
  }
  begin(e = 0) {
    this.used = 0, this.base = Math.floor(e);
    for (let e of this.arcs) e.hide()
  }
  drawNext(e) {
    this.used >= this.arcs.length || this.draw(this.base + this.used, e)
  }
  draw(e, t) {
    let n = Math.hypot(t.bx - t.ax, t.by - t.ay);
    if (n < 1) return;
    let r = this.arcs[(e % this.arcs.length + this.arcs.length) % this.arcs.length];
    r && (this.used++, r.draw({
      x: 0,
      y: 0,
      height: n,
      half: t.half,
      core: t.core ?? .1,
      body: t.body ?? .22,
      progress: t.progress ?? 1,
      leader: 0,
      stroke: t.stroke,
      after: 0
    }), r.mesh.position.set(t.ax, t.ay), r.mesh.rotation = Math.atan2(t.bx - t.ax, -(t.by - t.ay)))
  }
  get size() {
    return this.arcs.length
  }
  setZ(e) {
    for (let t of this.arcs) t.mesh.zIndex = e
  }
  destroy() {
    for (let e of this.arcs) e.destroy()
  }
};
export {
  a as n, r as t, i
};
