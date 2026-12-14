import { prDestinyBond as reglas } from "/js/rules/regions.js";
import { gt as reglasDe, ht as nuevoId, yt as emitir } from "/js/game/curves.js";
import { t as texturas } from "/js/game/textures.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { u as indicadorPropio } from "/js/game/indicator-shapes.js";
import { a as idioma } from "/js/game/language.js";
import { rarely } from "/js/effects/instant-kill.js";

// Destiny Bond: a dark skull with red eyes floats over the user for 10 seconds. If the user faints from a rival's hit while it
// lasts, that rival faints too (Sturdy leaves it at 1 HP). The mark is `destinoLeft` of the actor; the one who takes the rival
// down is in `ki`, game/curves.js. It ends if the user switches out or faints.
var SEGUNDOS = 10,
  MORADO = 10040319,
  OSCURO = 3736672,
  HUESO = 0x1d1a26,
  BORDE = 0x4a1a66,
  OJO = 0xff2a2a,
  DIENTE = 0x3a3446,
  AVISO = idioma(`¡Mismo Destino!`, `Destiny Bond!`);

class Marca {
  constructor(ctx, caster, move, pose = true) {
    this.id = nuevoId();
    this.ctx = ctx;
    this.caster = caster;
    this.move = move;
    this.t = 0;
    this.pulso = 0;
    this.g = new Lienzo();
    ctx.fx.world.addChild(this.g);
    caster.destinoLeft = SEGUNDOS;
    caster.__marcaDestino = this;
    pose && caster.playOnce?.(`Charge`, `Pose`, `Idle`);
  }
  update(dt) {
    let c = this.caster;
    this.t += dt;
    // A hit that faints it ends the mark inside `ki`; here, the end by time or by switching out
    if (!c.isAlive || c.isRetired || !(c.destinoLeft > 0)) return c.destinoLeft = 0, this.limpiar(), true;
    c.destinoLeft = Math.max(0, SEGUNDOS - this.t);
    if (c.destinoLeft <= 0) return this.limpiar(), true;
    this.calavera();
    this.humo(dt);
    return false;
  }
  destroy() {
    this.caster.destinoLeft = 0;
    this.limpiar();
  }
  limpiar() {
    if (this.g) this.g.destroy(), this.g = null;
    if (this.caster.__marcaDestino === this) this.caster.__marcaDestino = null;
  }
  // The skull over the HP bar (it does not cover the Pokémon): fades in, its eyes pulse, and it blinks during the last two seconds
  calavera() {
    let c = this.caster, f = c.feetScreenPoint, s = c.depthScale ?? 1, g = this.g;
    g.zIndex = c.container.zIndex + .02;
    g.clear();
    if (!f) return;
    let barra = c.barScreenAnchor, R = 12 * s, x = f.x, y = (barra ? barra.y - 4 * s : f.y - 70 * s) - R * 1.1 - 2 * s,
      entra = Math.min(1, this.t / .35), resta = SEGUNDOS - this.t,
      parpadeo = resta < 2 ? (Math.sin(this.t * 18) > 0 ? 1 : .35) : 1,
      a = entra * parpadeo, brillo = .65 + .35 * Math.sin(this.t * 7);
    y -= Math.sin(this.t * 2.5) * 2 * s;
    // A single outline for cranium, cheeks and jaw, so no parts show through each other when it turns transparent
    let P = ([px, py]) => [x + px * R, y + py * R], plano = pts => pts.flatMap(P),
      cranio = [[0, -1.05], [.5, -.97], [.86, -.66], [.98, -.2], [.9, .22], [.7, .46], [.62, .7], [.52, .98], [.26, 1.08], [-.26, 1.08], [-.52, .98], [-.62, .7], [-.7, .46], [-.9, .22], [-.98, -.2], [-.86, -.66], [-.5, -.97]];
    g.poly(plano(cranio), true).fill({ color: HUESO, alpha: .95 * a }).stroke({ width: Math.max(1, R * .08), color: BORDE, alpha: .9 * a, join: `round` });
    for (let i = -2; i <= 2; i++) g.moveTo(...P([i * .17, .68])).lineTo(...P([i * .17, 1.02]));
    g.stroke({ width: Math.max(1, R * .06), color: DIENTE, alpha: .9 * a });
    for (let lado of [-1, 1]) {
      let ojo = [[-.76, -.42], [-.12, -.06], [-.2, .26], [-.64, .2], [-.82, -.1]].map(([px, py]) => [px * -lado, py]);
      g.poly(plano(ojo), true).fill({ color: 0x000000, alpha: .97 * a });
      g.circle(...P([lado * .4, .06]), R * .2).fill({ color: OJO, alpha: .3 * a * brillo });
      g.circle(...P([lado * .4, .06]), R * .11).fill({ color: OJO, alpha: .95 * a * brillo });
    }
    g.poly(plano([[0, .2], [-.13, .5], [.13, .5]]), true).fill({ color: 0x000000, alpha: .95 * a });
  }
  // Dark wisps rising from the skull
  humo(dt) {
    let c = this.caster, p = c.feetScreenPoint, b = c.barScreenAnchor, s = c.depthScale ?? 1, tex = texturas();
    this.pulso += dt;
    if (!p || this.pulso < .14) return;
    this.pulso = 0;
    this.ctx.fx.particles.spawn({
      texture: tex.puff, x: p.x + (Math.random() - .5) * 20 * s, y: (b ? b.y : p.y - 70 * s) - 22 * s, vy: -34 * s, life: .55,
      scaleFrom: .12 * s, scaleTo: .3 * s, alphaFrom: .5, alphaTo: 0, tint: OSCURO, depthScale: s
    });
  }
}

// Puts the mark (skull and 10 s countdown) on a Pokémon; if it already has one, it starts its 10 s again instead of
// adding a second skull
function marcar(ctx, quien, move, pose = true) {
  let ya = quien.__marcaDestino;
  if (ya && ya.g) ya.t = 0, quien.destinoLeft = SEGUNDOS;
  else reglasDe(ctx).add(new Marca(ctx, quien, move, pose));
  emitir(ctx, { tipo: `fase`, quien, movimiento: move.id, nombre: `marca`, t: 0 });
  ctx.fx.floatingText?.(quien.bodyScreenPoint, AVISO(), MORADO, (quien.depthScale ?? 1) * .9);
}
// Z-Destiny Bond also marks the ally (server/logic/z-moves.js)
window.__PR_MISMO_DESTINO = {
  marcar: (ctx, quien) => quien?.isAlive && !quien.isRetired && marcar(ctx, quien, { id: `destiny-bond` }, false)
};

var DestinyBond = {
  ...reglas,
  cast(ctx, caster, move) {
    if (!caster.isAlive || caster.isRetired) return false;
    marcar(ctx, caster, move);
    return true;
  },
  // Last resort: only with less than 20% of its HP, and not every time
  bot: {
    wants: (move, { self, ctx }) => !(self.destinoLeft > 0) && self.hp / Math.max(1, self.maxHp) < .2 && rarely(ctx, .6)
  },
  indicator: indicadorPropio(1.5, o => !(o.caster.destinoLeft > 0))
};
export { DestinyBond as default };
