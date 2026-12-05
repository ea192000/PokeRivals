// Bola Voltio (electro-ball): Electric special, the mirror of Giro Bola (gyro-ball).
// Power scales with relative Speed (FASTER user → harder hit), capped at 150.
// Look: the plasma ORB of Cambio Voltio (volt-switch): one ball of sparks that flies and bursts. It is NOT a beam.
// It is NOT a Volt Switch clone: no retreat jump after the hit, a short wind-up, a bigger slower ball,
// reach 220 (under Thunderbolt 230) and recharge 4 s. It only pays off against slower Pokémon.
import { prElectroBall as reglas, Pi as avisos } from "/js/rules/regions.js";
import { gt as lista } from "/js/game/curves.js";
import { f as alcanceDe } from "/js/game/textures.js";
import { l as Capa } from "/js/engine/filter.js";
import { k as apuntar } from "/js/rules/rules.js";
import { t as azarEnRango } from "/js/game/visual-random.js";
import { n as ArcosElectricos } from "/js/game/electric-arcs.js";
import { i as alturaDe } from "/js/effects/beam-shared.js";
import { t as ReglaVisual } from "/js/rules/rule-visual.js";
import { n as lucecita, o as pintarLuz } from "/js/effects/shot-particles.js";
import { r as aPantalla } from "/js/effects/orb-shared.js";
import { n as colores, o as chispas, t as estiloArco } from "/js/effects/electric-kit.js";
import { n as OrbeBase, t as indicador } from "/js/effects/orb.js";
import { t as OrbePlasma } from "/js/effects/plasma-orb.js";
import { velDe } from "/js/effects/relative-speed.js";

// Power: 25 × own Speed ÷ foe Speed, plus 1 (so it is never 0), between 1 and 150.
// (Gyro Ball is the opposite ratio: 25 × foe Speed ÷ own Speed.)
function poderDe(caster, rival) {
  let us = velDe(caster),
    ts = velDe(rival);
  return Math.max(1, Math.min(150, Math.floor(25 * us / ts) + 1));
}

// Charge profile of the orb: like Volt Switch (the ball leaves the hand), but with a short wind-up.
var perfil = {
  carga: avisos.corto,
  giroMax: 8,
  mano: 14,
  empuje: 18,
  aturdimiento: .14,
  poseCarga: [`Shock`, `Shoot`, `Attack`],
  poseSuelta: [`Shock`, `Shoot`, `Attack`]
};

// The visual numbers (screen pixels at depth scale 1, seconds).
// Visual radius: Volt Switch uses 7; this ball reads clearly bigger (~2×).
var VISTA = {
  cabeza: 16,
  salta: 30,
  estallido: .22,
  apagado: .16
};

function acotar(x) {
  return Math.min(1, Math.max(0, x));
}

// Orb that asks for the power when it connects (`blanco` is the foe it touched), then explodes. No retreat.
class OrbeBola extends OrbeBase {
  constructor(ctx, caster, move, aim) {
    super(ctx, caster, move, aim, perfil);
  }
  explotar() {
    if (this.blanco) {
      this.move = {
        ...this.move,
        poder: poderDe(this.caster, this.blanco)
      };
    }
    return super.explotar();
  }
}

class VistaDeBola extends ReglaVisual {
  capa = new Capa;
  cabeza = this.pieza(new OrbePlasma);
  luz = this.pieza(lucecita(colores.glow, !1));
  arcos;
  altura = 18;
  ultimo = {
    x: 0,
    y: 0,
    scale: 1
  };
  golpe = null;
  apagado = null;
  constructor(ctx, regla) {
    super(ctx, regla);
    this.arcos = new ArcosElectricos(this.capa, 10);
    this.pieza({
      destroy: () => {
        this.arcos.destroy();
        this.capa.destroy();
      }
    });
    ctx.fx.world.addChild(this.luz, this.capa, this.cabeza.mesh);
    this.caster.flashTint(colores.yellow, .16);
  }
  alFase(e) {
    let camX = this.ctx.fx.camX;
    if (e.nombre === `travel`) this.altura = alturaDe(this.caster) * .85;
    else if (e.nombre === `golpe` || e.nombre === `disipa`) {
      let pego = e.nombre === `golpe` && (e.dano ?? 0) > 0,
        en = e.en ?? this.regla.pos;
      this.golpe = {
        en,
        pego,
        t0: this.time,
        altura: e.a ? alturaDe(e.a) : this.altura
      };
      this.cabeza.hide();
      let p = aPantalla(camX, en, this.golpe.altura);
      e.a && pego && e.a.flashTint(colores.yellow, .22);
      this.ctx.fx.flash(colores.flash, pego ? .12 : .05, .1);
      this.ctx.fx.shake(pego ? 3 : 1.2, .12);
      chispas(this.ctx, p.x, p.y, 10 * p.scale, p.scale, pego ? 16 : 7, 1.1);
    } else if (e.nombre === `ahogo`) this.apagado = this.time;
  }
  dibujar() {
    this.arcos.begin(Math.floor(this.time * VISTA.salta));
    if (this.apagado !== null) return this.apagar();
    if (this.golpe) return this.estallar(), this.terminado();
    return this.luz.visible = !0, this.volando(), !1;
  }
  volando() {
    let camX = this.ctx.fx.camX,
      cargando = this.regla.fase === `charge`,
      avance = cargando ? acotar(this.regla.t / perfil.carga) : 1,
      n = aPantalla(camX, this.regla.pos, cargando ? alturaDe(this.caster) * .85 : this.altura),
      rastro = {
        x: this.ultimo.x - n.x,
        y: this.ultimo.y - n.y
      };
    this.ultimo = n;
    let radio = VISTA.cabeza * n.scale * (.92 + .1 * Math.sin(this.time * 47)) * (.45 + .55 * avance);
    this.cabeza.draw({
      x: n.x,
      y: n.y,
      radius: radio,
      power: cargando ? .6 + .4 * avance : 1,
      burst: 0,
      boil: 1.6,
      backX: rastro.x,
      backY: rastro.y,
      time: this.time
    });
    pintarLuz(this.luz, n.x, n.y, radio * 4, .55);
    if (cargando) return;
    // Little sparks that jump around the ball while it flies.
    for (let i = 0; i < 3; i++) {
      let ang = azarEnRango(0, Math.PI * 2),
        largo = azarEnRango(10, 18) * n.scale;
      this.arcos.drawNext({
        ax: n.x,
        ay: n.y,
        bx: n.x + Math.cos(ang) * largo,
        by: n.y + Math.sin(ang) * largo,
        half: 3.5 * n.scale,
        stroke: .7 + .2 * Math.random(),
        ...estiloArco
      });
    }
    Math.random() < .5 && chispas(this.ctx, n.x, n.y, radio, n.scale, 1, .6);
  }
  estallar() {
    let g = this.golpe;
    if (!g) return;
    let p = aPantalla(this.ctx.fx.camX, g.en, g.altura),
      avance = acotar((this.time - g.t0) / VISTA.estallido),
      fuerza = g.pego ? 1 : .55;
    this.cabeza.draw({
      x: p.x,
      y: p.y,
      radius: VISTA.cabeza * 1.5 * p.scale * fuerza,
      power: 1,
      burst: avance,
      boil: 2,
      backX: 0,
      backY: 0,
      time: this.time
    });
    pintarLuz(this.luz, p.x, p.y, 34 * p.scale * fuerza * (.6 + .4 * avance), .8 * (1 - avance));
    // A star of arcs that opens from the impact point and dies out.
    if (avance < .7) {
      let rayos = g.pego ? 6 : 3,
        alcance = (12 + 22 * avance) * p.scale * fuerza;
      for (let i = 0; i < rayos; i++) {
        let ang = i / rayos * Math.PI * 2 + azarEnRango(-.4, .4);
        this.arcos.drawNext({
          ax: p.x + Math.cos(ang) * 5 * p.scale,
          ay: p.y + Math.sin(ang) * 5 * p.scale,
          bx: p.x + Math.cos(ang) * alcance,
          by: p.y + Math.sin(ang) * alcance * .8,
          half: 4.5 * p.scale * fuerza,
          stroke: (1 - avance) * .9 + .1,
          ...estiloArco
        });
      }
    }
  }
  terminado() {
    let g = this.golpe;
    return g ? this.time - g.t0 > VISTA.estallido + .04 && this.regla.fase === `done` : !1;
  }
  apagar() {
    let avance = acotar((this.time - (this.apagado ?? 0)) / VISTA.apagado),
      u = this.ultimo;
    this.cabeza.draw({
      x: u.x,
      y: u.y,
      radius: VISTA.cabeza * u.scale * (1 - avance),
      power: 1 - avance,
      burst: 0,
      boil: 2,
      backX: 0,
      backY: 0,
      time: this.time
    });
    this.luz.visible = !1;
    return avance >= 1;
  }
}

function lanzar(ctx, caster, move, aim, extra) {
  let orbe = new OrbeBola(ctx, caster, move, apuntar(ctx, caster, move, aim));
  return extra?.(orbe), lista(ctx).add(orbe), !0;
}

var o = {
  ...reglas,
  bot: {
    wants: (move, {
      d: t
    }) => t <= alcanceDe(move) * .9,
    alcanzaAire: !0
  },
  cast: (ctx, caster, move, aim) => lanzar(ctx, caster, move, aim, orbe => ctx.fx.add(new VistaDeBola(ctx, orbe))),
  indicator: indicador
};
export { o as default };
