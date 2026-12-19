import {
  Ta as e,
  Ui as t,
  Xi as n,
  uo as r
} from "/js/rules/regions.js";
import {
  $ as i,
  Gt as a,
  J as o,
  S as s,
  b as c,
  f as l,
  l as u,
  p as d,
  v as f,
  y as p,
  yt as m
} from "/js/game/curves.js";
import {
  p as h
} from "/js/game/textures.js";
import {
  o as g
} from "/js/game/release.js";
import {
  A as _
} from "/js/game/index.js";
import {
  a as v
} from "/js/game/stream.js";
import {
  Pt as y,
  et as b
} from "/js/rules/rules.js";
import {
  t as x
} from "/js/rules/phase-rule.js";
import {
  i as S,
  n as C,
  r as w
} from "/js/effects/poison-sting-shared.js";
import {
  n as T,
  e as PRbajaVel
} from "/js/effects/slow-down.js";
import {
  t as E
} from "/js/effects/rise-on-hit.js";
var D = {
  segundos: 1.6,
  aturdimiento: .35
};

function O(e, t) {
  return t && e === `aire`
}

function k(e) {
  return e.isBurned || e.isPoisoned || e.isParalyzed || e.isAsleep || e.isFrozen
}
var A = {
    velocidad: 600,
    alcance: 200,
    radio: 8
  },
  j = class extends x {
    perfil;
    velocidad;
    alcance;
    radio;
    info;
    fase = `charge`;
    dir;
    origen;
    lastAim;
    atrapado = null;
    quemadurasQueTrae = 0;
    tAtrapa = 0;
    quemaduras = 0;
    constructor(e, t, r, i) {
      super(e, t, r);
      let a = _[r.id];
      if (!a) throw Error(window.PR_CONSOLA.texto(`noEsDisparo`, [r.id]));
      this.perfil = a, this.velocidad = r.velocidad ?? A.velocidad, this.alcance = r.alcance ?? A.alcance, this.radio = r.radio ?? A.radio, this.dir = h(t.pos, i, n(t.direction)), this.lastAim = i, this.origen = t.pos, this.info = {
        owner: t,
        move: r,
        pos: t.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: this.radio
      }, t.lockControl(!0), t.faceTowardWorld(i), t.playOnce(`Shoot`, `Attack`)
    }
    update(e) {
      return this.t += e, this.fase === `charge` ? this.cortadoEnElAviso ? (this.fase = `end`, this.liberar(), this.emitirFase(`ahogo`), !0) : (this.cargar(e), !1) : (this.fase === `fly` ? this.volar(e) : this.fase === `atrapa` && this.atrapar(e), this.fase === `end`)
    }
    destroy() {
      super.destroy(), g(this.ctx).delete(this.info)
    }
    get vuelo() {
      return S(this.velocidad, this.alcance)
    }
    cargar(e) {
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      this.lastAim = t, this.dir = v(this.dir, h(this.caster.pos, t, this.dir), this.perfil.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      }), u(this.t, 0, this.perfil.carga) >= 1 && this.salir()
    }
    salir() {
      this.fase = `fly`, this.t = 0, this.origen = {
        ...this.caster.pos
      };
      if (this.move.origenAzar) {
        let o = (a(this.ctx).siguiente() * 2 - 1) * this.move.origenAzar;
        this.origen.x += -this.dir.z * o, this.origen.z += this.dir.x * o
      }
      this.info.vel = {
        x: this.dir.x * this.velocidad,
        z: this.dir.z * this.velocidad
      }, g(this.ctx).add(this.info), this.liberar(), this.emitirFase(`vuela`, {
        en: this.origen
      })
    }
    volar(e) {
      let n = Math.max(0, this.t - e),
        a = i(this.ctx, this.caster).filter(e => (window.__PR_SECRETOS?.golpe?.(this.ctx, this.move.id, e)?.k ?? (t(`proyectil`, e.estado) > 0 && !e.isInvulnerable)) > 0).map(o),
        s = w(this.origen, this.dir, this.velocidad, this.alcance, n, Math.min(this.t, this.vuelo), a, this.radio + r.bodyRadius),
        c = s ? s.at : C(this.origen, this.dir, this.velocidad, this.alcance, this.t);
      this.info.pos = c, s ? this.golpear(s.id, c) : this.t >= this.vuelo && this.terminar(`disipa`, c)
    }
    golpear(t, n) {
      let i = this.move,
        o = e(i.amedrentar ?? 0, a(this.ctx).siguiente),
        // Gravity: Fly counts as grounded → no anti-air bonus
        s = (window.__PR_CLIMA?.estadoParaGolpe?.(t) ?? t.estado) === `aire`,
        c = s ? this.perfil.contraAire ?? 1 : 1,
        l = o ? b(!0, r.hitStun) : this.aturdimientoContra(s),
        u = f(this.ctx, this.caster, t, {
          moveId: i.id,
          poder: i.poder,
          clase: i.clase,
          tipo: i.tipo,
          contacto: `proyectil`,
          knockback: this.perfil.empuje,
          stun: l,
          ...c === 1 ? {} : {
            factor: c
          },
          ...this.perfil.danoFijo ? {
            // `nivel`: ×2.5 because every hit ends up at 40 % (catalog scale)
            danoFijo: this.perfil.danoFijo === `nivel` ? (this.caster.nivel ?? 50) * 2.5 : this.perfil.danoFijo === `psicoonda` ? (this.caster.nivel ?? 50) * (.5 + a(this.ctx).siguiente()) * 2.5 : this.perfil.danoFijo
          } : {},
          ...this.perfil.defensaContra ? {
            defensaContra: this.perfil.defensaContra
          } : {}
        }, this.origen);
      u && u.dano > 0 && this.loQueTrae(t), this.derribar(t, s, !!u && !u.bloqueado && u.dano > 0), this.terminar(`golpe`, n, {
        a: t,
        dano: u?.dano ?? 0
      });
      let d = this.perfil.atrapa;
      if (d && u && u.dano > 0 && t.isAlive) {
        let [e, n] = d.quemaduras;
        this.fase = `atrapa`, this.atrapado = t, this.tAtrapa = 0, this.quemadurasQueTrae = e + Math.floor(a(this.ctx).siguiente() * (n - e + 1)), T(this.ctx, t, d.frena, this.segundosAtrapado, `atrapado`)
      }
    }
    aturdimientoContra(e) {
      return this.perfil.derriba && e ? D.aturdimiento : this.perfil.aturdimiento
    }
    derribar(e, t, n) {
      this.perfil.derriba && O(t ? `aire` : `suelo`, n) && (e.derribar(D.segundos), this.emitirFase(`derriba`, {
        a: e,
        en: e.pos
      }))
    }
    loQueTrae(t) {
      let n = this.move,
        r = a(this.ctx).siguiente;
      e(n.quemar ?? 0, r) && l(this.ctx, t), e(n.paralizar ?? 0, r) && p(this.ctx, t, this.caster), e(n.confundir ?? 0, r) && d(this.ctx, t), e(n.envenenar ?? 0, r) && c(this.ctx, t), this.perfil.frena && PRbajaVel(this.ctx, t, this.perfil.frena.etapas, this.perfil.frena.segundos), this.perfil.ciega && (this.perfil.ciegaProb === void 0 || e(this.perfil.ciegaProb, r)) && y(this.ctx, t, this.perfil.ciega), n.bajar && e(n.bajar.prob, r) && s(this.ctx, t, n.bajar.stat, n.bajar.etapas, n.bajar.segundos), n.alzarProb && e(n.alzarProb, r) && !window.__PR_PASIVAS_COMBATE?.sinEfectoExtra?.(this.caster, { moveId: n.id }, t) && window.__PR_ALZAR?.(this.ctx, this.caster, t, 40), E(this.ctx, this.caster, n)
    }
    get segundosAtrapado() {
      return this.quemadurasQueTrae * (this.perfil.atrapa?.cada ?? 0)
    }
    atrapar(e) {
      let t = this.perfil.atrapa,
        n = this.atrapado;
      if (!t || !n) return;
      this.tAtrapa += e;
      let r = Math.min(Math.floor(this.tAtrapa / t.cada + 1e-9), this.quemadurasQueTrae);
      for (; n.isAlive && this.quemaduras < r;) {
        this.quemaduras++;
        let e = n.takeStatusDamage(Math.max(1, Math.round(n.maxHp * t.fraccionPs)));
        m(this.ctx, {
          tipo: `dano-de-estado`,
          a: n,
          cual: `quemadura`,
          dano: e,
          n: 0
        })
      }(!n.isAlive || n.isRetired || this.tAtrapa >= this.segundosAtrapado) && (this.fase = `end`, this.emitirFase(`suelta`, {
        a: n
      }))
    }
    terminar(e, t, n = {}) {
      this.fase = `end`, g(this.ctx).delete(this.info), this.emitirFase(e, {
        en: t,
        ...n
      })
    }
  };
export {
  k as n, j as t
};
