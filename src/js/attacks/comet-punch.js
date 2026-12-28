import { e3_comet as reglas } from "/js/rules/regions.js";
import { ja as pantalla } from "/js/rules/regions.js";
import { vt as eventos } from "/js/game/curves.js";
import { a as zarpazo, u as rafagaDeGolpes } from "/js/effects/basics.js";
import { a as Puno, i as Cupula, rampaNormal } from "/js/effects/superpower-art.js";
import { s as ejesDe, t as kiRojo } from "/js/effects/superpower-shapes.js";
import { fanScale } from "/js/effects/range.js";

// Normal type: the fighting punch's shape in cream and white (superpower-art.js rampaNormal)
var colores = { ...kiRojo, core: 16777215, hot: 16773586, body: 14207920, deep: 11053224 };
import { t as texturas } from "/js/game/textures.js";

// The punch of the other hits, at half size: they are quick hits, not so strong
var RADIO = 7,
  VIDA = .16,
  DELANTE = 22,
  ESPERA = 2.5,
  CUPULA = .26;

class PunosCometa {
  constructor(ctx, caster, move) {
    this.ctx = ctx;
    this.caster = caster;
    this.escala = fanScale(caster, move);
    this.t = 0;
    this.ultimo = -1;
    this.vivos = [];
    this.libres = [];
    this.cupulas = [];
    this.host = caster.container.parent ?? ctx.fx.world;
    this.soltarOyente = eventos(ctx).escuchar(e => {
      if (e.tipo !== `fase` || e.quien !== caster || e.movimiento !== move.id) return;
      if (e.nombre === `zarpazo` || e.nombre === `fallo`) this.golpe(e.en, e.nombre === `zarpazo`);
      else e.nombre === `ahogo` && (this.fin = !0);
    });
  }
  golpe(en, pego) {
    if (!en || this.t - this.ultimo < .02) return;
    this.ultimo = this.t;
    let c = this.caster,
      dx = en.x - c.x,
      dz = en.z - c.z,
      d = Math.hypot(dx, dz) || 1;
    dx /= d, dz /= d;
    let lejos = Math.min(DELANTE * this.escala, Math.max(8, d - 6)),
      puno = this.libres.pop() ?? new Puno(void 0, rampaNormal);
    puno.mesh.parent !== this.host && this.host.addChild(puno.mesh);
    this.vivos.push({ puno, t: 0, x: c.x + dx * lejos, z: c.z + dz * lejos, dx, dz, alto: this.alto(), chispas: pego });
  }
  // Dizzy Punch's sparks and red dome on impact, at half size
  chispas(x, y, sdx, sdy) {
    let tx = texturas(),
      n = this.caster.depthScale ?? 1,
      base = Math.atan2(sdy, sdx),
      cupula = new Cupula(void 0, rampaNormal);
    this.ctx.fx.world.addChild(cupula.mesh);
    this.cupulas.push({ cupula, t: 0, x, y, dx: sdx, dy: sdy, s: n });
    for (let i = 0; i < 13; i++) {
      let a = base + (Math.random() - .5) * 2.2,
        v = (140 + Math.random() * 180) * n;
      this.ctx.fx.particles.spawn({
        texture: tx.spark,
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 40 * n,
        gravity: 260 * n,
        drag: 2.5,
        life: .2 + Math.random() * .16,
        scaleFrom: .11 * n,
        scaleTo: .02,
        alphaFrom: 1,
        alphaTo: 0,
        tint: Math.random() < .3 ? colores.core : Math.random() < .6 ? colores.hot : colores.body,
        blend: `add`,
        faceVelocity: !0,
        stretch: 2.4,
        depthScale: n
      });
    }
  }
  alto() {
    let c = this.caster,
      pies = c.feetScreenPoint,
      cuerpo = c.bodyScreenPoint;
    return pies && cuerpo ? Math.max(6 * (c.depthScale ?? 1), pies.y - cuerpo.y) : 14;
  }
  update(dt) {
    this.t += dt;
    let cam = this.ctx.fx.camX;
    for (let i = this.vivos.length - 1; i >= 0; i--) {
      let v = this.vivos[i];
      v.t += dt;
      let k = v.t / VIDA;
      if (k >= 1) {
        v.puno.hide(), this.libres.push(v.puno), this.vivos.splice(i, 1);
        continue;
      }
      let empuje = 4 * Math.sin(Math.min(1, k * 2) * Math.PI * .5),
        x = v.x + v.dx * empuje,
        z = v.z + v.dz * empuje,
        s = pantalla(x, z, cam),
        a = pantalla(x + v.dx, z + v.dz, cam),
        b = pantalla(x + 10, z, cam),
        u = Math.abs(b.sx - s.sx) / 10,
        sx = a.sx - s.sx,
        sy = a.sy - s.sy,
        py = s.sy - v.alto * (s.scale / Math.max(1e-6, this.caster.depthScale ?? 1));
      if (v.chispas && k >= .25) {
        v.chispas = !1;
        let l = Math.hypot(sx, sy) || 1;
        this.chispas(s.sx + sx / l * RADIO * this.escala * u, py + sy / l * RADIO * this.escala * u, sx / l, sy / l);
      }
      v.puno.draw({
        x: s.sx,
        y: py,
        radius: RADIO * this.escala * u,
        ejes: ejesDe(sx, sy, s.scale, v.dz),
        mirror: sx < 0 ? -1 : 1,
        power: 1,
        smear: .4 * (1 - k),
        burst: 0,
        heat: .6,
        time: this.t,
        alpha: 1 - k * k
      });
      v.puno.mesh.zIndex = Math.max(this.caster.container.zIndex, -z) + .002;
    }
    for (let i = this.cupulas.length - 1; i >= 0; i--) {
      let c = this.cupulas[i];
      c.t += dt;
      let k = c.t / CUPULA;
      if (k >= 1) {
        c.cupula.destroy(), this.cupulas.splice(i, 1);
        continue;
      }
      c.cupula.draw({ x: c.x, y: c.y, radius: 13 * c.s, dirX: c.dx, dirY: c.dy, stretch: 1 + .6 * Math.abs(c.dx), k, time: this.t, alpha: .8 });
      c.cupula.mesh.zIndex = 1e6;
    }
    this.t > ESPERA && (this.fin = !0);
    return this.fin && this.vivos.length === 0 && this.cupulas.length === 0;
  }
  destroy() {
    this.soltarOyente?.(), this.soltarOyente = null;
    for (let c of this.cupulas) c.cupula.destroy();
    this.cupulas = [];
    for (let v of this.vivos) v.puno.destroy();
    for (let p of this.libres) p.destroy();
    this.vivos = [], this.libres = [];
  }
}

var r = {
  ...reglas,
  ...rafagaDeGolpes,
  ...zarpazo,
  cast(e, t, n, i) {
    let ok = zarpazo.cast(e, t, n, i);
    return ok && e.fx.add(new PunosCometa(e, t, n)), ok
  }
};
export { r as default };
