import { e4_sing as reglas, Pi as aviso, Ui as tocaPor, uo as cuerpo, ja as pantalla } from "/js/rules/regions.js";
import { $ as rivales, gt as lista, x as dormir } from "/js/game/curves.js";
import { l as tocables } from "/js/game/indicator-shapes.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { n as aroPiso } from "/js/game/floor-shapes.js";
import { t as ReglaPorFases } from "/js/rules/phase-rule.js";
import { t as VistaDeRegla } from "/js/rules/rule-visual.js";

// Sing: sings for a while and puts to sleep those who are or enter within the radius (once each).
// If hit while singing, it is cut off. Soundproof stops it (SONIDO in pasivas-combate.js).
var T = { expansion: .3, canta: 2, recupera: .25, duerme: 5 },
  NOTAS = [16758465, 12114943, 16774042, 13434828, 16758465, 12114943, 16774042, 13434828],
  APAGA = .35;

// op (Perish Song): sings, sinDormir, alTerminar(ctx, caster) when the song ends without being cut off
class Canto extends ReglaPorFases {
  dormidos = new Set;
  constructor(ctx, caster, move, punto, op = {}) {
    super(ctx, caster, move);
    this.op = op;
    this.canta = op.canta ?? T.canta;
    this.carga = aviso.corto;
    this.radio = move.radio ?? 80;
    this.origen = caster.pos;
    caster.lockControl(!0), caster.playOnce(`Charge`, `Emit`, `Idle`);
  }
  get frente() {
    let k = Math.min(1, Math.max(0, (this.t - this.carga) / T.expansion));
    return this.radio * (1 - (1 - k) * (1 - k));
  }
  update(e) {
    this.t += e;
    if (this.t < this.carga) return this.cortadoEnElAviso ? (this.ahogado = !0, this.liberar(), this.emitirFase(`ahogo`), !0) : !1;
    this.cantando || (this.cantando = !0, this.caster.isAlive && this.caster.playOnce(`Attack`, `Emit`, `Idle`), this.emitirFase(`canta`, { en: this.origen }));
    if (this.finCanto === void 0) {
      if (this.cortadoEnElAviso) this.finCanto = this.t, this.cortado = !0, this.liberar();
      else if (this.t >= this.carga + this.canta) this.finCanto = this.t, this.liberar(), this.op.alTerminar?.(this.ctx, this.caster);
      else this.op.sinDormir || this.alcanzar(), this.seguirSonando();
      return !1;
    }
    return this.t >= this.finCanto + T.recupera;
  }
  // Soundproof checks whether a rival cast a sound recently: while singing, it keeps being "recently"
  seguirSonando() {
    let s = this.ctx.__sonido;
    s && s.quien === this.caster && (s.hasta = Math.max(s.hasta, (typeof this.ctx.reloj == `function` ? this.ctx.reloj() : performance.now() / 1e3) + .5));
  }
  alcanzar() {
    let r = this.frente;
    for (let e of rivales(this.ctx, this.caster)) {
      if (e.isInvulnerable || this.dormidos.has(e) || tocaPor(`proyectil`, e.estado) === 0) continue;
      if (Math.hypot(e.x - this.origen.x, e.z - this.origen.z) > r + cuerpo.bodyRadius) continue;
      this.dormidos.add(e), e.__golpeador = e.__statusFrom = this.caster, dormir(this.ctx, e, T.duerme, this.caster), e.__golpeador = e.__statusFrom = null, this.emitirFase(`duerme`, { a: e, en: e.pos });
    }
  }
}

function dibujarNota(g, x, y, s, color, alfa, doble) {
  g.ellipse(x, y, 3.2 * s, 2.4 * s).fill({ color, alpha: alfa });
  g.rect(x + 2.4 * s, y - 10 * s, 1.1 * s, 10 * s).fill({ color, alpha: alfa });
  if (doble) {
    g.ellipse(x + 8 * s, y - 1.5 * s, 3.2 * s, 2.4 * s).fill({ color, alpha: alfa });
    g.rect(x + 10.4 * s, y - 11.5 * s, 1.1 * s, 10 * s).fill({ color, alpha: alfa });
    g.poly([x + 2.4 * s, y - 10 * s, x + 11.5 * s, y - 11.5 * s, x + 11.5 * s, y - 9.3 * s, x + 2.4 * s, y - 7.8 * s], !0).fill({ color, alpha: alfa });
  } else g.poly([x + 3.5 * s, y - 10 * s, x + 7.5 * s, y - 6.5 * s, x + 6.6 * s, y - 5.4 * s, x + 3.5 * s, y - 7.6 * s], !0).fill({ color, alpha: alfa });
}

// Notes spinning around the Pokémon at mid height, marking how far the song reaches
class VistaCanto extends VistaDeRegla {
  constructor(ctx, regla, op = {}) {
    super(ctx, regla);
    this.notasDe = op.notas ?? NOTAS;
    this.aroDe = op.aro ?? 16761035;
    this.piso = this.pieza(new Lienzo());
    this.notas = this.pieza(new Lienzo());
    ctx.fx.floor.addChild(this.piso);
    ctx.fx.world.addChild(this.notas);
  }
  dibujar() {
    let r = this.regla,
      t = this.time,
      cam = this.ctx.fx.camX,
      g = this.notas;
    if (this.piso.clear(), g.clear(), r.ahogado) return !0;
    r.finCanto !== void 0 && this.apagaDesde === void 0 && (this.apagaDesde = this.time);
    let apaga = this.apagaDesde === void 0 ? 1 : 1 - Math.min(1, (this.time - this.apagaDesde) / APAGA),
      radio = t < r.carga ? 12 + 10 * (t / r.carga) : Math.max(12, r.frente),
      c = this.caster;
    if (apaga <= 0) return !0;
    t >= r.carga && aroPiso(this.piso, r.origen, radio, cam, { width: 2, color: this.aroDe, alpha: .45 * apaga });
    let centro = c.isAlive ? c.spriteScreenCenter : null,
      s = c.depthScale ?? 1;
    for (let i = 0; i < this.notasDe.length; i++) {
      let a = this.time * 1.8 + i / this.notasDe.length * Math.PI * 2,
        p = { x: r.origen.x + Math.cos(a) * radio, z: r.origen.z + Math.sin(a) * radio * .9 },
        alto = (centro ? 22 : 16) + Math.sin(this.time * 6 + i) * 4,
        q = this.alPiso(p, cam, alto),
        alfa = (t < r.carga ? .5 + .5 * (t / r.carga) : 1) * apaga;
      dibujarNota(g, q.x, q.y, q.scale * .9, this.notasDe[i], alfa, i % 3 === 1);
    }
    g.zIndex = -r.origen.z + .01;
    return !1;
  }
  alPiso(p, cam, alto) {
    let q = pantalla(p.x, p.z, cam);
    return { x: q.sx, y: q.sy - alto * q.scale, scale: q.scale };
  }
}

function lanzar(e, t, n, r, ver) {
  let a = new Canto(e, t, n, r);
  return ver?.(a), lista(e).add(a), !0;
}
var d = {
  ...reglas,
  cast: (e, t, n, r) => lanzar(e, t, n, r, t => e.fx.add(new VistaCanto(e, t))),
  bot: {
    wants: (e, { d: t, player: n }) => t <= (e.radio ?? 80) * .8 && !n.isAsleep
  },
  indicator: {
    draw(e, { caster: t, move: n, toCursor: r }) {
      e.ring(t.pos, r, n.radio ?? 80, { gap: 0, fill: .22 })
    },
    wouldHit: e => tocables(e, `proyectil`).some(t => Math.hypot(t.pos.x - e.caster.pos.x, t.pos.z - e.caster.pos.z) <= (e.move.radio ?? 80))
  }
};
export { d as default, Canto, VistaCanto };
