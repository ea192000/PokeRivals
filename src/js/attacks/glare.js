import {
  e4_glare as reglas,
  Xi as dirDe,
  ja as pantalla
} from "/js/rules/regions.js";
import {
  $ as rivales,
  gt as lista,
  y as paralizar
} from "/js/game/curves.js";
import {
  p as direccion,
  t as texturas
} from "/js/game/textures.js";
import {
  l as tocables
} from "/js/game/indicator-shapes.js";
import {
  n as Lienzo
} from "/js/engine/canvas-renderer.js";
import {
  t as ReglaPorFases
} from "/js/rules/phase-rule.js";
import {
  t as VistaDeRegla
} from "/js/rules/rule-visual.js";
import {
  a as faseDe,
  i as enCono,
  n as TOTAL,
  o as frente,
  r as alcanza,
  t as CONO
} from "/js/effects/scary-face-shared.js";

// Glare: Scary Face's cone and timings, but it paralyzes (Electric types cannot be paralyzed)
var COLOR = {
    cono: 16774604,
    borde: 16247416,
    ojo: 15325763,
    ojoBorde: 6045974,
    pupila: 1315860,
    brillo: 16777215
  },
  APAGA = .2,
  ABRE = .12,
  OJOS = .6;

class Deslumbrar extends ReglaPorFases {
  fase = `carga`;
  fizzledAt = -1;
  afectados = new Set;
  destello = !1;
  constructor(ctx, caster, move, punto) {
    super(ctx, caster, move);
    this.origen = caster.pos;
    this.dir = direccion(caster.pos, punto, dirDe(caster.direction));
    this.radio = move.radio ?? 90;
    caster.lockControl(!0), caster.faceTowardWorld(punto), caster.playOnce(`Charge`, `Emit`, `Idle`);
  }
  update(e) {
    this.t += e;
    let f = faseDe(this.t);
    if (this.fase = f, f === `carga` && this.fizzledAt < 0 && this.cortadoEnElAviso) return this.fizzledAt = this.t, this.liberar(), this.emitirFase(`ahogo`), !0;
    f !== `carga` && !this.destello && this.destellar();
    (f === `onda` || f !== `carga` && this.t - CONO.carga < CONO.expansion + e) && this.alcanzar();
    this.t >= TOTAL && this.liberar();
    return this.t >= TOTAL;
  }
  destellar() {
    this.destello = !0, this.caster.isAlive && this.caster.playOnce(`Attack`, `Strike`, `Idle`), this.emitirFase(`destello`, {
      en: this.origen
    });
  }
  alcanzar() {
    let r = frente(Math.min(this.t - CONO.carga, CONO.expansion), this.radio);
    for (let e of rivales(this.ctx, this.caster)) {
      if (e.isInvulnerable || this.afectados.has(e) || !alcanza(this.origen, this.dir, e.pos, e.estado, r)) continue;
      this.afectados.add(e), e.__golpeador = e.__statusFrom = this.caster, paralizar(this.ctx, e, this.caster), e.__golpeador = e.__statusFrom = null, this.emitirFase(`paraliza`, {
        a: e,
        en: e.pos
      });
    }
  }
}

// The yellowish-white cone on the floor and, behind the Pokémon, two reptile eyes that open
class VistaDeslumbrar extends VistaDeRegla {
  constructor(ctx, regla) {
    super(ctx, regla);
    this.piso = this.pieza(new Lienzo());
    this.ojos = this.pieza(new Lienzo());
    ctx.fx.floor.addChild(this.piso);
    (this.caster.container.parent ?? ctx.fx.world).addChild(this.ojos);
  }
  dibujar() {
    let r = this.regla,
      t = this.time,
      cam = this.ctx.fx.camX;
    if (r.fizzledAt >= 0) return this.piso.clear(), this.ojos.clear(), !0;
    let fin = Math.max(0, t - TOTAL),
      apaga = 1 - Math.min(1, fin / APAGA),
      carga = Math.min(1, t / CONO.carga),
      onda = t < CONO.carga ? 0 : Math.min(1, (t - CONO.carga) / CONO.expansion),
      alcanceVisto = t < CONO.carga ? r.radio : frente(Math.min(t - CONO.carga, CONO.expansion), r.radio);
    this.cono(cam, r.radio, COLOR.cono, (.08 + .1 * carga) * apaga);
    onda > 0 && this.cono(cam, alcanceVisto, COLOR.cono, (.5 - .25 * onda) * apaga, !0);
    this.dibujarOjos(Math.min(1, t / ABRE), apaga);
    return fin >= APAGA && (this.piso.clear(), this.ojos.clear(), !0);
  }
  cono(cam, radio, color, alfa, sumar = !1) {
    let r = this.regla,
      g = this.piso,
      base = Math.atan2(r.dir.z, r.dir.x),
      medio = CONO.arco / 2,
      o = pantalla(r.origen.x, r.origen.z, cam),
      pts = [o.sx, o.sy];
    for (let i = 0; i <= 18; i++) {
      let a = base - medio + medio * 2 * i / 18,
        p = pantalla(r.origen.x + Math.cos(a) * radio, r.origen.z + Math.sin(a) * radio, cam);
      pts.push(p.sx, p.sy);
    }
    sumar || g.clear();
    g.poly(pts, !0).fill({
      color,
      alpha: alfa
    });
    sumar && g.poly(pts, !0).stroke({
      width: 1.5,
      color: COLOR.borde,
      alpha: Math.min(1, alfa * 1.6)
    });
  }
  dibujarOjos(abre, apaga) {
    let g = this.ojos,
      c = this.caster;
    if (g.clear(), !c.isAlive || apaga <= 0) return;
    this.alto ??= altoSobreLaCabeza(c) + 10;
    let pies = c.feetScreenPoint,
      s = c.depthScale ?? 1,
      x = pies.x,
      y = pies.y - this.alto * s,
      ancho = 13 * s,
      alto = 7 * s * Math.min(1, abre * 1.4),
      sep = 17 * s;
    g.zIndex = c.container.zIndex + .01;
    abre >= 1 && !this.resplandor && (this.resplandor = !0, this.resplandecer(x, y, sep, s));
    for (let lado of [-1, 1]) {
      let cx = x + lado * sep,
        cy = y + lado * -1.5 * s,
        pts = [];
      for (let i = 0; i <= 16; i++) {
        let u = i / 16 * Math.PI * 2;
        pts.push(cx + Math.cos(u) * ancho, cy + Math.sin(u) * alto * (1 - .35 * Math.abs(Math.cos(u))));
      }
      g.poly(pts, !0).fill({
        color: COLOR.ojo,
        alpha: OJOS * apaga
      }).stroke({
        width: 1.5 * s,
        color: COLOR.ojoBorde,
        alpha: OJOS * apaga
      });
      alto > 1.2 * s && g.ellipse(cx, cy, 1.8 * s, alto * .92).fill({
        color: COLOR.pupila,
        alpha: OJOS * apaga
      });
      alto > 2 * s && g.circle(cx - 3.5 * s, cy - alto * .35, 1.3 * s).fill({
        color: COLOR.brillo,
        alpha: .6 * OJOS * apaga
      });
    }
  }
  // When fully open, a short flash in each eye
  resplandecer(x, y, sep, s) {
    let tx = texturas();
    for (let lado of [-1, 1]) {
      this.ctx.fx.particles.spawn({
        texture: tx.glow,
        x: x + lado * sep,
        y: y + lado * -1.5 * s,
        life: .2,
        scaleFrom: .25 * s,
        scaleTo: .7 * s,
        alphaFrom: .9,
        alphaTo: 0,
        tint: 16775840,
        blend: `add`,
        depthScale: s
      });
      this.ctx.fx.particles.spawn({
        texture: tx.streak ?? tx.glow,
        x: x + lado * sep,
        y: y + lado * -1.5 * s,
        life: .16,
        scaleFrom: .5 * s,
        scaleTo: .15 * s,
        alphaFrom: .8,
        alphaTo: 0,
        tint: 16777215,
        blend: `add`,
        depthScale: s
      });
    }
  }
}

// How tall the Pokémon is from feet to head, on screen and without the depth scale
function altoSobreLaCabeza(c) {
  let tex = c.currentTexture,
    alto = tex?.frame?.height ?? tex?.height ?? 40,
    rs = Math.abs(c.renderScale?.y ?? 1),
    s = c.depthScale ?? 1,
    cima = c.spriteScreenCenter.y - alto * rs / 2;
  return Math.max(16, (c.feetScreenPoint.y - cima) / s);
}

function lanzar(e, t, n, r, ver) {
  let a = new Deslumbrar(e, t, n, r);
  return ver?.(a), lista(e).add(a), !0;
}
var d = {
  ...reglas,
  cast: (e, t, n, r) => lanzar(e, t, n, r, t => e.fx.add(new VistaDeslumbrar(e, t))),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= (e.radio ?? 90) * .8 && !n.isParalyzed && !(n.tipos ?? []).includes(`electric`)
  },
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.ring(t.pos, r, n.radio ?? 90, {
        gap: 0,
        fill: .22,
        sector: CONO.arco / 2
      })
    },
    wouldHit: e => tocables(e, CONO.contacto).some(t => enCono(e.caster.pos, e.toCursor, t.pos, e.move.radio ?? 90))
  }
};
export {
  d as
  default
};
