import {
  e4_kin as reglas,
  Pi as aviso,
  Ui as tocaPor,
  uo as cuerpo
} from "/js/rules/regions.js";
import {
  $ as rivales,
  gt as lista
} from "/js/game/curves.js";
import {
  f as alcanceDe
} from "/js/game/textures.js";
import {
  l as alAlcance,
  Pt as cegar
} from "/js/rules/rules.js";
import {
  n as Lienzo
} from "/js/engine/canvas-renderer.js";
import {
  n as aroPiso,
  t as discoPiso
} from "/js/game/floor-shapes.js";
import {
  n as marcaEnPunto
} from "/js/effects/landing.js";
import {
  t as ReglaPorFases
} from "/js/rules/phase-rule.js";
import {
  t as VistaDeRegla
} from "/js/rules/rule-visual.js";

// Kinesis: Psychic's circle, with the same long warning, but without damage: on closing it lowers
// the accuracy (Sand Attack's blindness) of everyone inside.
var COLOR = {
    piso: 10040319,
    borde: 7808720,
    aro: 12735487,
    cuchara: 13421772,
    brillo: 16777215,
    sombra: 6710886
  },
  DESPUES = .9,
  CUCHARA = .7;

class Kinetico extends ReglaPorFases {
  afectados = [];
  constructor(ctx, caster, move, punto) {
    super(ctx, caster, move);
    this.radio = move.radio ?? 36;
    this.target = alAlcance(ctx, caster, punto, alcanceDe(move));
    this.carga = aviso.largo;
    caster.lockControl(!0), caster.faceTowardWorld(this.target), caster.playOnce(`Charge`, `Emit`, `Idle`);
  }
  update(e) {
    this.t += e * (this.cerrado === void 0 ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1);
    if (this.cerrado === void 0) {
      if (this.cortadoEnElAviso) return this.cerrado = !1, this.liberar(), this.emitirFase(`ahogo`), !0;
      this.t >= this.carga && this.cerrar();
      return !1;
    }
    return this.t >= this.carga + DESPUES;
  }
  cerrar() {
    this.cerrado = !0, this.liberar(), this.caster.isAlive && this.caster.playOnce(`Shoot`, `Attack`, `Idle`);
    for (let e of rivales(this.ctx, this.caster)) {
      if (e.isInvulnerable || tocaPor(`proyectil`, e.estado) === 0) continue;
      if (Math.hypot(e.x - this.target.x, e.z - this.target.z) > this.radio + cuerpo.bodyRadius * .5) continue;
      e.__golpeador = this.caster, cegar(this.ctx, e, 1), e.__golpeador = null, this.afectados.push(e), this.emitirFase(`agarre`, {
        a: e,
        en: e.pos
      });
    }
    this.afectados.length || this.emitirFase(`cierre-en-falso`, {
      en: this.target
    });
  }
}

function dibujarCuchara(g, x, y, s, dobla, alfa) {
  let largo = 9 * s,
    a = -Math.PI / 2,
    b = a + dobla * 1.1,
    mx = x + Math.cos(a) * largo,
    my = y + Math.sin(a) * largo,
    px = mx + Math.cos(b) * largo * .7,
    py = my + Math.sin(b) * largo * .7;
  g.poly([x - 1.1 * s, y, x + 1.1 * s, y, mx + 1 * s, my, mx - 1 * s, my], !0).fill({
    color: COLOR.cuchara,
    alpha: alfa
  });
  g.poly([mx - 1 * s, my, mx + 1 * s, my, px + .9 * s, py, px - .9 * s, py], !0).fill({
    color: COLOR.cuchara,
    alpha: alfa
  });
  let bx = px + Math.cos(b) * 3.2 * s,
    by = py + Math.sin(b) * 3.2 * s;
  g.ellipse(bx, by, 2.6 * s, 3.6 * s).fill({
    color: COLOR.cuchara,
    alpha: alfa
  }).stroke({
    width: .8 * s,
    color: COLOR.sombra,
    alpha: alfa
  });
  g.circle(bx - .8 * s, by - 1 * s, .8 * s).fill({
    color: COLOR.brillo,
    alpha: .8 * alfa
  });
}

class VistaKinetico extends VistaDeRegla {
  constructor(ctx, regla) {
    super(ctx, regla);
    this.piso = this.pieza(new Lienzo());
    this.cucharas = this.pieza(new Lienzo());
    ctx.fx.floor.addChild(this.piso);
    ctx.fx.world.addChild(this.cucharas);
  }
  dibujar() {
    let r = this.regla,
      t = this.time,
      cam = this.ctx.fx.camX,
      g = this.piso;
    if (g.clear(), this.cucharas.clear(), r.cerrado === !1) return !0;
    if (r.cerrado === void 0) {
      let k = Math.min(1, t / r.carga);
      discoPiso(g, r.target, r.radio * (.4 + .6 * k), cam, COLOR.piso, .06 + .12 * k);
      aroPiso(g, r.target, r.radio, cam, {
        width: 1.5,
        color: COLOR.borde,
        alpha: .35 + .45 * k
      });
      // Concentric rings that close towards the center while charging, like Psychic
      for (let i = 0; i < 3; i++) {
        let f = (t * 2.2 + i / 3) % 1;
        aroPiso(g, r.target, r.radio * (1.6 - 1.4 * f), cam, {
          width: 2,
          color: COLOR.aro,
          alpha: (.2 + .6 * k) * Math.sin(f * Math.PI)
        });
      }
      return !1;
    }
    let d = t - r.carga,
      k = Math.min(1, d / .25);
    k < 1 && (discoPiso(g, r.target, r.radio * (1 + .25 * k), cam, COLOR.piso, .35 * (1 - k)), aroPiso(g, r.target, r.radio * (1 + .25 * k), cam, {
      width: 2,
      color: COLOR.brillo,
      alpha: .8 * (1 - k)
    }));
    let c = Math.min(1, d / CUCHARA),
      alfa = d < CUCHARA ? Math.min(1, d / .1) : Math.max(0, 1 - (d - CUCHARA) / (DESPUES - CUCHARA));
    this.altos ??= new Map;
    for (let e of r.afectados) {
      if (!e.isAlive || e.isRetired) continue;
      let s = e.depthScale ?? 1,
        p = e.feetScreenPoint;
      this.altos.has(e) || this.altos.set(e, altoSobreLaCabeza(e) + 14);
      dibujarCuchara(this.cucharas, p.x, p.y - this.altos.get(e) * s, s, 1 - (1 - c) * (1 - c), alfa);
      this.cucharas.zIndex = Math.max(this.cucharas.zIndex ?? -1e9, e.container.zIndex + .01);
    }
    return d >= DESPUES && (g.clear(), this.cucharas.clear(), !0);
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
  let a = new Kinetico(e, t, n, r);
  return ver?.(a), lista(e).add(a), !0;
}
var d = {
  ...reglas,
  cast: (e, t, n, r) => lanzar(e, t, n, r, t => e.fx.add(new VistaKinetico(e, t))),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= alcanceDe(e) && (n.menores?.ceguera ?? 0) < 3
  },
  indicator: marcaEnPunto(`proyectil`, 36, alcanceDe)
};
export {
  d as
  default
};
