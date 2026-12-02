import { ja as pantalla } from "/js/rules/regions.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { t as texturas } from "/js/game/textures.js";

// Drawing of a big pincer for the bite rule (rules/bite-rule.js), used by Guillotine: it appears at full size, opens at once, waits
// open while the attack charges, goes forward with the lunge, snaps shut and fades out, in an aura of dark gas. Vector drawing
// over the field, behind the Pokémon. The outline is drawn first and the fills on top, so the parts do not cross each other's lines.
var ROJO = 0xE0482F,
  ROJO_OSC = 0xB8361F,
  CLARO = 0xF57F62,
  CREMA = 0xFFF1DE,
  CREMA_OSC = 0xE3B79A,
  OSCURO = 0x4A120B,
  SOMBRA = 0x12061A,
  SOMBRA_CLARA = 0x2A0A2E,
  MORADO = 0x3B1247,
  BRASA = 0xFF2A2A,
  ABERTURA = .55,
  APARECE = .12,
  ABRE_EN = .07,
  TAMANO = .7,
  CENTRO = 14,
  ADELANTE = 34,
  ARRIBA = 6;

// One blade in the pincer's frame (x forward, y down). `lado` -1 is the upper one and 1 the lower one; `abre` goes from 0 to 1.
function hoja(lado, abre) {
  let n = 12, exterior = [], interior = [], giro = lado * abre * ABERTURA, c = Math.cos(giro), s = Math.sin(giro), px = 6, py = lado * 4,
    gira = (x, y) => [px + (x - px) * c - (y - py) * s, py + (x - px) * s + (y - py) * c];
  for (let i = 0; i <= n; i++) {
    let t = i / n, x = 4 + 38 * t;
    exterior.push(gira(x, lado * ((1 - t) * 9 + t * 1.4 + 6.5 * Math.sin(Math.PI * t) * (1 - .3 * t))));
    interior.push(gira(x, lado * ((1 - t) * 3 + t * .8)));
  }
  return { forma: exterior.concat([...interior].reverse()), interior, nx: lado * s, ny: -lado * c };
}

function circulo(cx, cy, r, n = 20) {
  return Array.from({ length: n }, (_, i) => [cx + Math.cos(i / n * Math.PI * 2) * r, cy + Math.sin(i / n * Math.PI * 2) * r]);
}

class VistaPinza {
  constructor(ctx, regla) {
    this.ctx = ctx;
    this.regla = regla;
    this.g = new Lienzo();
    this.golpeo = false;
    this.humo = 0;
    this.t = 0;
    ctx.fx.behind.addChild(this.g);
  }
  update(dt) {
    let r = this.regla, g = this.g;
    g.clear();
    if (r.fase === `done`) return true;
    this.t += dt;
    let fase = r.fase, cam = this.ctx.fx.camX, c = r.caster, s = c.depthScale ?? 1,
      p = pantalla(c.pos.x, c.pos.z, cam),
      q = pantalla(c.pos.x + r.dir.x * 10, c.pos.z + r.dir.z * 10, cam),
      ang = Math.atan2(q.sy - p.sy, q.sx - p.sx),
      cuerpo = c.bodyScreenPoint,
      suelo = c.feetScreenPoint,
      esc = s * TAMANO,
      // Centered on the Pokémon's body (from its position this frame, so it goes along in the lunge), ahead of it
      avance = ADELANTE * s - CENTRO * esc,
      cx = p.sx + Math.cos(ang) * avance,
      cy = p.sy + (cuerpo.y - suelo.y) + Math.sin(ang) * avance - ARRIBA * s,
      abre = 1, alfa = 1;
    if (fase === `charge`) alfa = Math.min(1, r.tFase / APARECE), abre = r.tFase < APARECE ? 0 : Math.min(1, (r.tFase - APARECE) / ABRE_EN);
    else if (fase === `snap`) abre = Math.max(0, 1 - r.tFase / .05);
    else if (fase === `recover`) abre = 0, alfa = Math.max(0, 1 - r.tFase / Math.max(.01, r.recoverFor));
    if (fase === `recover` && !this.golpeo) this.golpeo = true, this.cierre(r, { sx: cx, sy: cy, scale: s });
    g.alpha = alfa;
    this.dibujar(g, cx, cy, ang, esc, abre);
    this.sombras(cx, cy, ang, esc, dt, alfa);
    return false;
  }
  dibujar(g, cx, cy, ang, esc, abre) {
    let ca = Math.cos(ang), sa = Math.sin(ang),
      tr = pts => pts.flatMap(([x, y]) => [cx + (x * ca - y * sa) * esc, cy + (x * sa + y * ca) * esc]),
      arriba = hoja(-1, abre),
      abajo = hoja(1, abre),
      palma = circulo(-4, 0, 12),
      borde = Math.max(1.2, esc * 2.2);
    for (let f of [arriba.forma, abajo.forma, palma]) g.poly(tr(f), true).stroke({ width: borde, color: OSCURO, join: `round` });
    for (let h of [arriba, abajo]) g.poly(tr(h.forma), true).fill({ color: CREMA });
    g.poly(tr(palma), true).fill({ color: ROJO });
    g.poly(tr(circulo(-7, -4, 5.5, 12)), true).fill({ color: CLARO, alpha: .55 });
    g.poly(tr(palma.filter(([, y]) => y > 4)), true).fill({ color: ROJO_OSC, alpha: .35 });
    for (let h of [arriba, abajo]) {
      g.poly(tr(h.interior), false).stroke({ width: Math.max(1, esc * 1.1), color: CREMA_OSC, alpha: .9, cap: `round` });
      for (let i of [4, 6, 8]) {
        let a = h.interior[i - 1], b = h.interior[i], c = h.interior[i + 1], punta = [b[0] + h.nx * 3, b[1] + h.ny * 3];
        g.poly(tr([a, c, punta]), true).fill({ color: CREMA }).stroke({ width: Math.max(.8, esc * .7), color: OSCURO, join: `round` });
      }
    }
  }
  // An evil aura: dark gas that rises and spreads from the whole pincer, with a few red embers in it
  sombras(cx, cy, ang, esc, dt, alfa) {
    let tex = texturas(), ca = Math.cos(ang), sa = Math.sin(ang);
    for (this.humo += dt * 80 * alfa; this.humo >= 1;) {
      --this.humo;
      let lx = -14 + Math.random() * 58, ly = (Math.random() - .5) * 34, ascua = Math.random() < .12,
        x = cx + (lx * ca - ly * sa) * esc, y = cy + (lx * sa + ly * ca) * esc;
      this.ctx.fx.particles.spawn({
        texture: ascua ? tex.spark : tex.puff, x, y,
        vx: (Math.random() - .5) * 18 * esc, vy: -(14 + Math.random() * 30) * esc, drag: .8,
        life: ascua ? .5 : .8 + Math.random() * .5,
        scaleFrom: ascua ? .08 * esc : .3 * esc, scaleTo: ascua ? .02 * esc : .85 * esc,
        alphaFrom: ascua ? 1 : .42, alphaTo: 0,
        tint: ascua ? BRASA : [SOMBRA, SOMBRA_CLARA, MORADO][Math.floor(Math.random() * 3)],
        blend: ascua ? `add` : `normal`, rotation: Math.random() * 6.28, depthScale: esc
      });
    }
  }
  // Snaps shut: sparks where it closes, bigger if it caught someone
  cierre(r, p) {
    let acierta = r.fin?.tipo === `golpe`, n = acierta ? 12 : 4, tex = texturas(), s = p.scale;
    for (let i = 0; i < n; i++) {
      let a = Math.random() * Math.PI * 2, v = (50 + Math.random() * 90) * s;
      this.ctx.fx.particles.spawn({
        texture: tex.spark, x: p.sx, y: p.sy - 22 * s, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .6, drag: 2,
        life: .3, scaleFrom: .12 * s, scaleTo: .03 * s, alphaFrom: 1, alphaTo: 0, tint: Math.random() < .4 ? CREMA : BRASA, depthScale: s
      });
    }
    acierta && this.ctx.fx.shake(2.4, .1);
  }
  destroy() {
    this.g.destroy();
  }
}

export { VistaPinza };
