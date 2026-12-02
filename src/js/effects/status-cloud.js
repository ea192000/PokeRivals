import { t as texturas } from "/js/game/textures.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { n as VistaEstado } from "/js/effects/status.js";

// The slow cloud that travels like Toxic's, in other colors. Lovely Kiss puts a drawn kiss
// in the middle. The rule is that of traveling statuses (dr in reglas-*.js).
function labios(g, x, y, s, alfa) {
  let w = 7 * s,
    h = 4.2 * s,
    arriba = [],
    abajo = [];
  for (let i = 0; i <= 14; i++) {
    let u = i / 14,
      px = (u * 2 - 1) * w,
      v = Math.abs(u * 2 - 1);
    arriba.push(x + px, y - h * (.25 + .75 * Math.sin(Math.PI * Math.min(1, v * 1.15 + .05))) * (1 - v * v * .6));
    abajo.push(x + px, y + h * .95 * Math.sqrt(Math.max(0, 1 - v * v)));
  }
  let contorno = arriba.slice();
  for (let i = abajo.length - 2; i >= 0; i -= 2) contorno.push(abajo[i], abajo[i + 1]);
  g.poly(contorno, !0).fill({ color: 15015799, alpha: alfa }).stroke({ width: 1 * s, color: 10620224, alpha: alfa });
  g.poly([x - w, y, x - w * .4, y + h * .15, x, y - h * .05, x + w * .4, y + h * .15, x + w, y], !1).stroke({ width: 1.1 * s, color: 10620224, alpha: alfa });
  g.ellipse(x - w * .35, y - h * .45, w * .18, h * .14).fill({ color: 16777215, alpha: .7 * alfa });
}

function vistaNube(op) {
  return class extends VistaEstado {
    acc = 0;
    ultimo = null;
    cierre = null;
    constructor(e, t) {
      super(e, t);
      this.dibujo = new Lienzo();
      this.host.addChild(this.dibujo);
    }
    destroy() {
      super.destroy(), this.dibujo.destroy();
    }
    cruiseHeight() {
      return 20;
    }
    onWindup(e, t) {
      let n = this.mouthScreen();
      this.bocanadas(e, 30 * t, n.x, n.y, n.scale, .5 + .5 * t), this.nucleo(n.x, n.y, n.scale, .4 + .6 * t, t), this.dibujo.zIndex = -this.caster.z + .003;
    }
    onFlight(e, t) {
      this.ultimo = t, this.bocanadas(e, op.bocanadas, t.x, t.y, t.scale, 1), this.nucleo(t.x, t.y, t.scale, 1, 1), this.dibujo.zIndex = this.zOf(this.pos);
    }
    onImpact(e, t) {
      let n = this.target;
      if (n && !this.cierre) {
        let p = n.bodyScreenPoint ?? n.spriteScreenCenter;
        this.cierre = { x: p.x, y: p.y, s: n.depthScale ?? 1 }, this.estallido(this.cierre.x, this.cierre.y, this.cierre.s), this.dibujo.zIndex = -n.z + .003;
      }
      let r = this.cierre ?? this.alUltimo(),
        k = Math.min(1, t / .35);
      return !r || k >= 1 ? (this.dibujo.clear(), !0) : (this.nucleo(r.x, r.y, r.s, 1 + .6 * k, 1 - k), !1);
    }
    onFizzle(e, t) {
      let n = this.cierre ?? this.alUltimo();
      this.cierre = n;
      let k = Math.min(1, t / .4);
      return !n || k >= 1 ? (this.dibujo.clear(), !0) : (this.nucleo(n.x, n.y, n.s, 1 + .4 * k, 1 - k), !1);
    }
    alUltimo() {
      return this.ultimo ? { x: this.ultimo.x, y: this.ultimo.y, s: this.ultimo.scale } : null;
    }
    nucleo(x, y, s, tam, alfa) {
      let g = this.dibujo,
        r = this.radio * s * tam;
      g.clear();
      for (let i = 0; i < 5; i++) {
        let a = this.time * 1.6 + i / 5 * Math.PI * 2;
        g.circle(x + Math.cos(a) * r * .45, y + Math.sin(a) * r * .3, r * (.55 + .08 * Math.sin(this.time * 5 + i))).fill({ color: op.colores[i % op.colores.length], alpha: op.opaca * alfa });
      }
      g.circle(x, y, r * .6).fill({ color: op.centro, alpha: op.opaca * alfa });
      op.beso && labios(g, x, y + Math.sin(this.time * 7) * 1.2 * s, s * Math.max(.6, tam * .9), Math.min(1, alfa * 1.2));
    }
    bocanadas(e, cuantas, x, y, s, alfa) {
      let tx = texturas();
      for (this.acc += e * cuantas; this.acc >= 1;) {
        --this.acc;
        let a = Math.random() * Math.PI * 2,
          d = Math.random() * this.radio * .7 * s;
        this.ctx.fx.smoke.spawn({
          texture: tx.puff,
          x: x + Math.cos(a) * d,
          y: y + Math.sin(a) * d * .6,
          vx: Math.cos(a) * 10 * s,
          vy: -(4 + Math.random() * 10) * s,
          drag: 1.4,
          life: .45 + Math.random() * .35,
          scaleFrom: .12 * s,
          scaleTo: .34 * s,
          alphaFrom: .5 * alfa,
          alphaTo: 0,
          tint: op.colores[Math.floor(Math.random() * op.colores.length)],
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.4,
          depthScale: s
        });
      }
    }
    estallido(x, y, s) {
      let tx = texturas();
      for (let i = 0; i < 16; i++) {
        let a = i / 16 * Math.PI * 2;
        this.ctx.fx.smoke.spawn({
          texture: tx.puff,
          x: x + Math.cos(a) * 6 * s,
          y: y + Math.sin(a) * 4 * s,
          vx: Math.cos(a) * 38 * s,
          vy: Math.sin(a) * 20 * s - 14 * s,
          drag: 1.6,
          life: .7 + Math.random() * .4,
          scaleFrom: .18 * s,
          scaleTo: .5 * s,
          alphaFrom: .55,
          alphaTo: 0,
          tint: op.colores[i % op.colores.length],
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.2,
          depthScale: s
        });
      }
    }
  };
}
export { vistaNube };
