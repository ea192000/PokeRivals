// Ráfaga Escamas (scale-shot): 2–5 glass crystals (Icicle Spear burst). +Spe / −Def after a hit lands.
import { prScaleShot as e } from "/js/rules/regions.js";
import { ja as t } from "/js/rules/regions.js";
import { a as n } from "/js/game/curves.js";
import { s as r } from "/js/engine/filter.js";
import { t as i } from "/js/game/textures.js";
import { t as a } from "/js/game/visual-random.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { n as m, r as h, t as g } from "/js/effects/projectile-burst.js";

// Glass / crystal palette (not ice blue)
var VIDRIO = [14680063, 12320767, 15790335, 11599871, 14807295, 16777215],
  b = {
    radio: 11,
    sobre: 28,
    separacion: 14,
    abanico: .16,
    chispas: 50
  };

function formaCristal(rnd) {
  // Bigger, jagged shard: uneven tips and unequal sides (not a regular gem).
  let j = (a = 1) => (rnd() - .5) * a,
    largo = 7.2 + rnd() * 3.4,
    ancha = 1.6 + rnd() * 1.8;
  return [
    { x: largo, y: j(.35) },
    { x: largo * (.55 + rnd() * .2), y: -ancha * (.7 + rnd() * .5) + j(.3) },
    { x: largo * (.15 + rnd() * .15), y: -ancha * (1.05 + rnd() * .45) + j(.25) },
    { x: -largo * (.25 + rnd() * .2), y: -ancha * (.45 + rnd() * .4) + j(.35) },
    { x: -largo * (.55 + rnd() * .25), y: j(.5) },
    { x: -largo * (.2 + rnd() * .2), y: ancha * (.5 + rnd() * .45) + j(.35) },
    { x: largo * (.2 + rnd() * .2), y: ancha * (1 + rnd() * .5) + j(.3) },
    { x: largo * (.6 + rnd() * .2), y: ancha * (.45 + rnd() * .4) + j(.3) }
  ];
}

function dibujarCristal(g, cx, cy, s, ang, color, alfa, forma) {
  let cs = Math.cos(ang), sn = Math.sin(ang),
    pts = [],
    escala = s * 1.55;
  for (let p of forma) {
    let x = p.x * escala, y = p.y * escala;
    pts.push(cx + x * cs - y * sn, cy + x * sn + y * cs);
  }
  g.poly(pts, !0).fill({ color, alpha: alfa * .62 });
  g.poly(pts, !0).stroke({ width: Math.max(1.2, 1.5 * s), color: 16777215, alpha: alfa * .85 });
  // inner facet (offset, not centered — less regular)
  let fx = forma[0].x * .35 + (forma[2]?.x ?? 0) * .15,
    fy = (forma[1]?.y ?? 0) * .25,
    ix = cx + (fx * cs - fy * sn) * escala,
    iy = cy + (fx * sn + fy * cs) * escala;
  g.ellipse(ix, iy, 2.1 * s, .9 * s).fill({ color: 16777215, alpha: alfa * .28 });
}

class VistaEscamas extends h {
  constructor(ctx, regla) {
    super(ctx, regla);
    let tex = i();
    this.escamas = regla.proyectiles.map(() => {
      let sombra = new r(tex.glow);
      sombra.anchor.set(.5), sombra.visible = !1, ctx.fx.floor.addChild(sombra);
      let lienzo = this.pieza(new Lienzo());
      return ctx.fx.world.addChild(lienzo), {
        lienzo,
        sombra,
        forma: formaCristal(Math.random),
        color: VIDRIO[Math.floor(Math.random() * VIDRIO.length)],
        acc: { chispas: 0 }
      };
    });
    this.caster.flashTint(14680063, .12);
  }
  destroy() {
    super.destroy();
    for (let p of this.escamas) p.sombra.destroy();
  }
  lugarEnTanda(e, t) {
    let n = this.enPantalla(this.boca, this.altura + b.sobre),
      r = e - (t - 1) / 2,
      i = r * b.separacion * n.s,
      a = Math.abs(r) * 4 * n.s,
      o = n.ang + r * b.abanico * (n.nx < 0 ? -1 : 1);
    return {
      ...n,
      x: n.x - n.ax * a + n.nx * i * .6,
      y: n.y - n.ay * a + Math.abs(r) * 3 * n.s - i * .25,
      ang: o,
      ax: Math.cos(o),
      ay: Math.sin(o)
    };
  }
  dibujarEnTanda(e, t) {
    let p = this.escamas[e.i];
    if (!p) return;
    let k = n(Math.max(0, Math.min(1, t.forma)), 1.6);
    p.lienzo.clear();
    dibujarCristal(p.lienzo, t.x, t.y, t.s * (.55 + .45 * Math.max(.05, k)), t.ang, p.color, Math.min(1, t.forma * 3) * (1 - t.acorte * .5), p.forma);
    p.lienzo.zIndex = this.caster.container.zIndex + .01;
    p.sombra.visible = !1;
  }
  dibujarEnVuelo(e, n) {
    let p = this.escamas[e.i];
    if (!p) return;
    p.lienzo.clear();
    dibujarCristal(p.lienzo, n.x, n.y, n.s, n.ang ?? Math.atan2(n.ay, n.ax), p.color, 1, p.forma);
    let q = t(e.pos.x, e.pos.z, this.ctx.fx.camX);
    p.lienzo.zIndex = q.sy;
    this.sombra(p, q.sx, q.sy, q.scale, 1);
    this.estela(p, n);
  }
  alSalir(e, t) {
    this.ctx.fx.particles.spawn({
      texture: i().glow,
      x: t.x, y: t.y, life: .1,
      scaleFrom: .15 * t.s, scaleTo: .4 * t.s,
      alphaFrom: .7, alphaTo: 0, tint: 16777215, blend: `add`, depthScale: t.s
    });
  }
  alGolpear(e, t) {
    let fx = this.ctx.fx;
    for (let k = 0; k < 8; k++) {
      let ang = Math.atan2(t.ay, t.ax) + a(-.8, .8),
        v = a(80, 200) * t.s;
      fx.particles.spawn({
        texture: i().streak,
        x: t.x, y: t.y,
        vx: Math.cos(ang) * v, vy: Math.sin(ang) * v,
        drag: 3.2, life: a(.12, .22),
        scaleFrom: .22 * t.s, scaleTo: .04 * t.s,
        alphaFrom: .9, alphaTo: 0,
        tint: VIDRIO[k % VIDRIO.length],
        faceVelocity: !0, stretch: 2.2, depthScale: t.s
      });
    }
    t.blanco && t.dano && t.blanco.flashTint(14680063, .1);
    fx.shake(1.4, .06);
    let p = this.escamas[e.i];
    p && (p.lienzo.clear(), p.sombra.visible = !1);
  }
  alDisipar(e, n) {
    let q = t(n.en.x, n.en.z, this.ctx.fx.camX);
    this.ctx.fx.particles.spawn({
      texture: i().glow,
      x: q.sx, y: q.sy, life: .14,
      scaleFrom: .2 * q.scale, scaleTo: .5 * q.scale,
      alphaFrom: .55, alphaTo: 0, tint: 15790335, blend: `add`, depthScale: q.scale
    });
    let p = this.escamas[e.i];
    p && (p.lienzo.clear(), p.sombra.visible = !1);
  }
  esconder(e) {
    let p = this.escamas[e.i];
    p && (p.lienzo.clear(), p.sombra.visible = !1);
  }
  sombra(e, t, n, r, i) {
    e.sombra.visible = i > 0, e.sombra.position.set(t, n), e.sombra.scale.set(b.radio * 4.5 * r / 128, b.radio * 1.1 * r / 128), e.sombra.alpha = .22 * i, e.sombra.tint = 11599871;
  }
  estela(e, t) {
    e.acc.chispas += .016 * b.chispas;
    for (; e.acc.chispas >= 1;) {
      --e.acc.chispas;
      let o = b.radio * t.s,
        s = { x: t.x - t.ax * o * 2, y: t.y - t.ay * o * 2 },
        n = a(-.5, .5) * o,
        v = a(40, 100) * t.s;
      this.ctx.fx.particles.spawn({
        texture: i().streak,
        x: s.x + (t.nx ?? 0) * n, y: s.y + (t.ny ?? 0) * n,
        vx: -t.ax * v, vy: -t.ay * v,
        drag: 4, life: a(.1, .18),
        scaleFrom: .2 * t.s, scaleTo: .04 * t.s,
        alphaFrom: .65, alphaTo: 0,
        tint: Math.random() < .5 ? 16777215 : e.color,
        faceVelocity: !0, stretch: 2, depthScale: t.s
      });
    }
  }
}

var d = {
  ...e,
  ...m,
  ...g(VistaEscamas)
};
export { d as default };
