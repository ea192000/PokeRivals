import { e5_perish as reglas } from "/js/rules/regions.js";
import { gt as lista, yt as emitir } from "/js/game/curves.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { u as indicadorPropio } from "/js/game/indicator-shapes.js";
import { Canto, VistaCanto } from "/js/attacks/sing.js";

// Perish Song: Sing's song, in dark and without sleep. If it ends without being interrupted, it starts
// a 60 s count above the head of whoever used it. If they faint or leave the field, the count
// goes away. On reaching 0 everyone on the field faints, except those with Soundproof.
var CUENTA = 60,
  CANTA = 1.4,
  OSCURO = { notas: [6044813, 3803258, 8270013, 4403345, 6044813, 3803258, 8270013, 4403345], aro: 5917068 },
  // Segments of each digit, like a digital clock: a b c d e f g
  SEGMENTOS = [`abcdef`, `bc`, `abged`, `abgcd`, `fgbc`, `afgcd`, `afgedc`, `abc`, `abcdefg`, `abcdfg`];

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
  // First a dark border, then the color: this way it reads on any background
  for (let k of SEGMENTOS[n]) {
    let [a, b, c, d] = seg[k];
    g.rect(a - .7 * s, b - .7 * s, c + 1.4 * s, d + 1.4 * s).fill({ color: 1052688, alpha: .85 * alfa });
  }
  for (let k of SEGMENTOS[n]) {
    let [a, b, c, d] = seg[k];
    g.rect(a, b, c, d).fill({ color, alpha: alfa });
  }
}

// How tall the Pokémon is from feet to head, on screen and without the depth scale
function altoSobreLaCabeza(c) {
  let tex = c.currentTexture,
    alto = tex?.frame?.height ?? tex?.height ?? 40,
    rs = Math.abs(c.renderScale?.y ?? 1),
    s = c.depthScale ?? 1;
  return Math.max(16, (c.feetScreenPoint.y - (c.spriteScreenCenter.y - alto * rs / 2)) / s);
}

class Cuenta {
  constructor(ctx, caster) {
    this.ctx = ctx;
    this.caster = caster;
    this.t = 0;
    this.g = new Lienzo();
    (caster.container.parent ?? ctx.fx.world).addChild(this.g);
  }
  update(dt) {
    this.t += dt;
    let c = this.caster;
    if (!c.isAlive || c.isRetired) return !0;
    let queda = Math.max(0, CUENTA - this.t);
    if (queda <= 0) return this.debilitarATodos(), !0;
    // Right above the HP bar and centered over the Pokémon (the bar's anchor is offset)
    let g = this.g,
      s = c.depthScale ?? 1,
      barra = c.barScreenAnchor,
      pies = c.feetScreenPoint;
    this.alto ??= altoSobreLaCabeza(c) + 26;
    let cx = pies.x,
      y = barra ? barra.y - 4 * s : pies.y - this.alto * s,
      n = Math.ceil(queda),
      urge = queda <= 10,
      color = urge ? 16729156 : 15329769,
      latido = urge ? .75 + .25 * Math.sin(this.t * 12) : 1;
    g.clear();
    let txt = String(n),
      paso = (DIG.ancho + DIG.entre) * s,
      radio = 4.6 * s,
      total = radio * 2 + 2.5 * s + txt.length * paso - DIG.entre * s,
      x0 = cx - total / 2,
      rx = x0 + radio,
      ry = y - DIG.alto * s;
    g.circle(rx, ry, radio).fill({ color: 2236962, alpha: .9 }).stroke({ width: 1.4 * s, color, alpha: latido });
    let a = -Math.PI / 2 + (1 - queda / CUENTA) * Math.PI * 2;
    g.moveTo(rx, ry).lineTo(rx + Math.cos(a) * 3.4 * s, ry + Math.sin(a) * 3.4 * s).stroke({ width: 1.2 * s, color, alpha: latido });
    for (let i = 0; i < txt.length; i++) digito(g, x0 + radio * 2 + 2.5 * s + i * paso, y, s, +txt[i], color, latido);
    g.zIndex = c.container.zIndex + .02;
    return !1;
  }
  debilitarATodos() {
    let P = window.__PR_PASIVAS_COMBATE,
      todos = P?.campoDe?.(this.ctx) ?? [this.caster];
    for (let a of todos) {
      if (!a.isAlive) continue;
      if (P?.esInsonoro?.(a)) {
        emitir(this.ctx, { tipo: `sin-efecto`, a });
        continue;
      }
      P?.debilitar ? P.debilitar(this.ctx, a) : (a.hp = 0, a.drawBars?.(), a.faint?.());
    }
  }
  destroy() {
    this.g.destroy();
  }
}

function lanzar(e, t, n, r) {
  let a = new Canto(e, t, n, r, { canta: CANTA, sinDormir: !0, alTerminar: (ctx, c) => lista(ctx).add(new Cuenta(ctx, c)) });
  return e.fx.add(new VistaCanto(e, a, OSCURO)), lista(e).add(a), !0;
}
var d = {
  ...reglas,
  cast: lanzar,
  bot: {
    wants: (e, { self: t, player: n }) => t.hp / t.maxHp < .3 && n.hp / n.maxHp > .5
  },
  indicator: indicadorPropio(1.5, () => !0)
};
export { d as default };
