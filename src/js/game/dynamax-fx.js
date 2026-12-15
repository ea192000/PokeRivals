import { t as texturas } from "/js/game/textures.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { gt as lista } from "/js/game/curves.js";

// Dynamax notice: flash + expanding rings (growth) + sparks + mega sound.
// Countdown over the HP bar, same style as Perish Song.
var COLORES = [16728128, 16746530, 16766522, 16777215];
var CARTEL = 16728128;
var azar = (a, b) => a + Math.random() * (b - a);

function sonar(ctx) {
  if (ctx.ensayo) return;
  try {
    var S = window.__PR_SFX_FONDO,
      motor = S && S.motor();
    motor && motor.tocar(`megaevolucion`, 0);
  } catch (e) {}
}

function chispas(fx, tx, p, s, haciaDentro) {
  for (let k = 0; k < 36; k++) {
    let o = azar(0, Math.PI * 2),
      v = azar(90, 220) * s,
      vx = Math.cos(o) * v,
      vy = Math.sin(o) * v * .75 - 40 * s;
    if (haciaDentro) {
      // They start far away and move in towards the center
      fx.particles.spawn({
        texture: tx.spark,
        x: p.x + Math.cos(o) * 70 * s,
        y: p.y + Math.sin(o) * 55 * s,
        vx: -vx * .55,
        vy: -vy * .55,
        drag: 2.4,
        life: azar(.4, .7),
        scaleFrom: .18 * s,
        scaleTo: .04 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: COLORES[k % COLORES.length],
        blend: `add`,
        depthScale: s
      });
    } else {
      fx.particles.spawn({
        texture: tx.spark,
        x: p.x, y: p.y,
        vx, vy,
        drag: 2,
        life: azar(.4, .7),
        scaleFrom: .18 * s,
        scaleTo: .04 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: COLORES[k % COLORES.length],
        blend: `add`,
        depthScale: s
      });
    }
  }
}

export function avisar(ctx, actor, texto) {
  if (!ctx || !ctx.fx || !actor) return;
  let fx = ctx.fx,
    tx = texturas(),
    p = actor.bodyScreenPoint || actor.spriteScreenCenter || actor.feetScreenPoint || { x: 0, y: 0 },
    s = actor.depthScale || 1;
  try {
    actor.flashTint && actor.flashTint(16746530, .5);
    fx.flash && fx.flash(16728128, .28, .25);
    // Rings that grow a lot: a feeling of getting bigger
    for (let k = 0; k < 6; k++) {
      fx.particles.spawn({
        texture: tx.ring || tx.glow,
        x: p.x, y: p.y,
        life: .55 + k * .1,
        scaleFrom: .08 * s,
        scaleTo: (1.2 + k * .45) * s,
        alphaFrom: .95,
        alphaTo: 0,
        tint: COLORES[k % COLORES.length],
        blend: `add`,
        depthScale: s
      });
    }
    fx.particles.spawn({
      texture: tx.glow,
      x: p.x, y: p.y,
      life: .5,
      scaleFrom: .4 * s,
      scaleTo: 2.2 * s,
      alphaFrom: 1,
      alphaTo: 0,
      tint: 16746530,
      blend: `add`,
      depthScale: s
    });
    chispas(fx, tx, p, s, false);
  } catch (e) {}
  sonar(ctx);
  if (window.__PR_CLIMA && window.__PR_CLIMA.cartel) window.__PR_CLIMA.cartel(ctx, actor, texto, CARTEL);
}

// On returning to normal size: glow + closing rings
export function avisarSalida(ctx, actor, texto) {
  if (!ctx || !ctx.fx || !actor) return;
  let fx = ctx.fx,
    tx = texturas(),
    p = actor.bodyScreenPoint || actor.spriteScreenCenter || actor.feetScreenPoint || { x: 0, y: 0 },
    s = actor.depthScale || 1;
  try {
    actor.flashTint && actor.flashTint(16746530, .5);
    fx.flash && fx.flash(16728128, .28, .25);
    for (let k = 0; k < 6; k++) {
      fx.particles.spawn({
        texture: tx.ring || tx.glow,
        x: p.x, y: p.y,
        life: .5 + k * .08,
        scaleFrom: (1.6 + k * .35) * s,
        scaleTo: .06 * s,
        alphaFrom: .9,
        alphaTo: 0,
        tint: COLORES[k % COLORES.length],
        blend: `add`,
        depthScale: s
      });
    }
    fx.particles.spawn({
      texture: tx.glow,
      x: p.x, y: p.y,
      life: .45,
      scaleFrom: 2 * s,
      scaleTo: .2 * s,
      alphaFrom: 1,
      alphaTo: 0,
      tint: 16746530,
      blend: `add`,
      depthScale: s
    });
    chispas(fx, tx, p, s, true);
  } catch (e) {}
  sonar(ctx);
  if (texto && window.__PR_CLIMA && window.__PR_CLIMA.cartel) window.__PR_CLIMA.cartel(ctx, actor, texto, CARTEL);
}

// Digital clock segments (like perish-song.js)
var SEGMENTOS = [`abcdef`, `bc`, `abged`, `abgcd`, `fgbc`, `afgcd`, `afgedc`, `abc`, `abcdefg`, `abcdfg`];
var DIG = { ancho: 5, alto: 4.6, trazo: 1.6, entre: 1.8 };

function digito(g, x, y, s, n, color, alfa) {
  let w = DIG.ancho * s,
    h = DIG.alto * s,
    t = DIG.trazo * s,
    H = h * 2,
    top = y - H,
    mitad = top + (H - t) / 2,
    seg = {
      a: [x, top, w, t],
      b: [x + w - t, top, t, mitad + t - top],
      c: [x + w - t, mitad, t, y - mitad],
      d: [x, y - t, w, t],
      e: [x, mitad, t, y - mitad],
      f: [x, top, t, mitad + t - top],
      g: [x, mitad, w, t]
    };
  for (let k of SEGMENTOS[n]) {
    let [a, b, c, d] = seg[k];
    g.rect(a - .7 * s, b - .7 * s, c + 1.4 * s, d + 1.4 * s).fill({ color: 1052688, alpha: .85 * alfa });
  }
  for (let k of SEGMENTOS[n]) {
    let [a, b, c, d] = seg[k];
    g.rect(a, b, c, d).fill({ color, alpha: alfa });
  }
}

class CuentaDinamax {
  constructor(ctx, caster) {
    this.ctx = ctx;
    this.caster = caster;
    this.g = new Lienzo();
    (caster.container.parent ?? ctx.fx.world).addChild(this.g);
  }
  update(_dt) {
    let c = this.caster,
      d = c && c.__dinamax;
    if (!c || c.fainted || !c.isAlive || c.isRetired || !d || d.achicando || d.queda <= 0) return !0;
    let queda = Math.max(0, d.queda),
      g = this.g,
      s = c.depthScale ?? 1,
      barra = c.barScreenAnchor,
      pies = c.feetScreenPoint,
      // The bar does not grow with Dynamax (bars.scale = 1/sizeFactor); the body does.
      // Raises clock+number up to double the base height when the body reaches x3.
      size = Math.max(0.001, c.sizeFactor || 1),
      base = Math.max(0.001, d.sizeAntes || size),
      ratio = Math.max(1, size / base),
      cam = s / size,
      lift = (ratio - 1) * .5 * Math.abs(c.barTop || 36) * cam,
      cx = pies.x,
      y = (barra ? barra.y : pies.y - 40 * s) - 4 * s - lift,
      n = Math.ceil(queda),
      urge = queda <= 5,
      color = urge ? 16729156 : 16746530,
      latido = urge ? .75 + .25 * Math.sin((30 - queda) * 12) : 1,
      totalDura = 30;
    g.clear();
    let txt = String(n),
      paso = (DIG.ancho + DIG.entre) * s,
      radio = 4.6 * s,
      total = radio * 2 + 2.5 * s + txt.length * paso - DIG.entre * s,
      x0 = cx - total / 2,
      rx = x0 + radio,
      ry = y - DIG.alto * s;
    g.circle(rx, ry, radio).fill({ color: 2236962, alpha: .9 }).stroke({ width: 1.4 * s, color, alpha: latido });
    let a = -Math.PI / 2 + (1 - queda / totalDura) * Math.PI * 2;
    g.moveTo(rx, ry).lineTo(rx + Math.cos(a) * 3.4 * s, ry + Math.sin(a) * 3.4 * s).stroke({ width: 1.2 * s, color, alpha: latido });
    for (let i = 0; i < txt.length; i++) digito(g, x0 + radio * 2 + 2.5 * s + i * paso, y, s, +txt[i], color, latido);
    g.zIndex = c.container.zIndex + .02;
    return !1;
  }
  destroy() {
    this.g.destroy();
  }
}

export function empezarCuenta(ctx, actor) {
  if (!ctx || !actor) return;
  try {
    lista(ctx).add(new CuentaDinamax(ctx, actor));
  } catch (e) {
    window.PR_CONSOLA.warn(`dinamaxFxCuenta`, null, e);
  }
}
