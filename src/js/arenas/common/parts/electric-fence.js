// Electric fence: posts, wires and sparks (arenas with fences)
import { n as E } from "/js/engine/canvas-renderer.js";
import { ja as _, ka as v } from "/js/rules/regions.js";
import { ot as cn } from "/js/arenas/common/fence-wires.js";
import { n as dn } from "/js/game/electric-arcs.js";
import { s as w } from "/js/engine/filter.js";

var Kr = 42;

var qr = {
    color: 1711394,
    alpha: .9
  };

var Jr = {
    velocidad: 320,
    chispazos: .18,
    chispazoDura: .09,
    medio: 3.2,
    titila: .05
  };

var Yr = class {
    postes = [];
    tramos = [];
    frente;
    fondo;
    perimetro;
    alto;
    tiempo = 0;
    pulso = 0;
    constructor(e, t, n) {
      let r = Xr(e.obstaculos.filter(e => e.tipo === `cerco` && e.forma.forma === `rect`)) / 2,
        i = e.halfWidth - r,
        a = [{
          x: -i,
          z: r
        }, {
          x: i,
          z: r
        }, {
          x: i,
          z: e.depth - r
        }, {
          x: -i,
          z: e.depth - r
        }],
        o = [];
      a.forEach((e, t) => {
        let n = a[(t + 1) % a.length],
          r = Math.max(1, Math.round(Math.hypot(n.x - e.x, n.z - e.z) / Kr));
        for (let t = 0; t < r; t++) o.push({
          x: e.x + (n.x - e.x) * t / r,
          z: e.z + (n.z - e.z) * t / r
        })
      }), this.alto = t.height;
      for (let e of o) {
        let r = new w(t);
        r.anchor.set(.5, 1), r.zIndex = -e.z, n.addChild(r), this.postes.push({
          en: e,
          sprite: r
        })
      }
      o.forEach((e, t) => {
        let i = (t + 1) % o.length,
          a = o[i],
          s = new E;
        s.zIndex = -Math.max(e.z, a.z) - .001, n.addChild(s), this.tramos.push({
          a: t,
          b: i,
          hilos: s,
          alFrente: e.z <= r + 1 && a.z <= r + 1,
          chispazo: 0
        })
      }), this.perimetro = 2 * (2 * i + (e.depth - 2 * r)), this.frente = new dn(n, 4, 844224), this.frente.setZ(-r + .002), this.fondo = new dn(n, 6, 844225), this.fondo.setZ(-e.depth)
    }
    update(e, t) {
      this.tiempo = (this.tiempo + t) % 3600;
      let n = cn.map(e => this.alto - e),
        r = this.postes.map(t => {
          let n = _(t.en.x, t.en.z, e),
            r = v(t.en.z);
          return t.sprite.position.set(n.sx, n.sy), t.sprite.scale.set(r), {
            x: n.sx,
            y: n.sy,
            s: r
          }
        });
      for (let e of this.tramos) {
        let t = r[e.a],
          i = r[e.b];
        if (t && i) {
          e.hilos.clear();
          for (let r of n) e.hilos.moveTo(t.x, t.y - r * t.s).lineTo(i.x, i.y - r * i.s);
          e.hilos.stroke({
            width: 1,
            color: qr.color,
            alpha: qr.alpha
          })
        }
      }
      this.dibujarCorriente(t, r, n[0] ?? 20)
    }
    dibujarCorriente(e, t, n) {
      this.pulso = (this.pulso + Jr.velocidad * e) % this.perimetro;
      let r = this.tramos.length,
        i = new Set([Math.floor(this.pulso / this.perimetro * r) % r, (r - 1 - Math.floor(this.pulso / this.perimetro * r) % r + r) % r]),
        a = Math.floor(this.tiempo / Jr.titila);
      this.frente.begin(a), this.fondo.begin(a), this.tramos.forEach((r, a) => {
        if (r.chispazo = Math.max(0, r.chispazo - e), Math.random() < Jr.chispazos * e && (r.chispazo = Jr.chispazoDura), !i.has(a) && r.chispazo <= 0) return;
        let o = t[r.a],
          s = t[r.b];
        if (!o || !s) return;
        let c = (o.s + s.s) / 2;
        (r.alFrente ? this.frente : this.fondo).drawNext({
          ax: o.x,
          ay: o.y - n * o.s,
          bx: s.x,
          by: s.y - n * s.s,
          half: Jr.medio * c,
          stroke: i.has(a) ? .95 : .7
        })
      })
    }
    destroy() {
      for (let e of this.postes) e.sprite.destroy();
      for (let e of this.tramos) e.hilos.destroy();
      this.frente.destroy(), this.fondo.destroy()
    }
  };

function Xr(e) {
  let t = e[0]?.forma;
  return t?.forma === `rect` ? Math.min(t.xMax - t.xMin, t.zMax - t.zMin) : 18
}

export { Yr };
