import {
  $a as e,
  Fa as t,
  Ia as n,
  Ui as r,
  Vi as i,
  Xi as a,
  Ya as o,
  uo as s,
  zi as c
} from "regiones-Cx0SmwiM.js";
import {
  $ as l,
  v as u
} from "curvas-BnplgdOw.js";
import {
  f as d,
  h as f,
  p
} from "textures-wxjVGPkd.js";
import {
  a as m,
  o as h
} from "soltar-C-BGb-xG.js";
import {
  m as g
} from "index-BQ8Az2p1.js";
import {
  a as _
} from "stream-697BeKah.js";
import {
  o as v,
  s as y
} from "indicatorShapes-fElu6Hcj.js";
import {
  O as b
} from "reglas-BWspsJum.js";
import {
  t as x
} from "reglaPorFases-ZUVsn6_W.js";
var S = {
    velocidad: 600,
    radio: 10
  },
  C = class extends x {
    perfil;
    velocidad;
    radio;
    info;
    fase = `charge`;
    pos;
    dir;
    origen;
    blanco = null;
    pego = !1;
    tFase = 0;
    lastAim;
    constructor(e, t, n, r, i) {
      super(e, t, n), this.perfil = i, this.velocidad = n.velocidad ?? S.velocidad, this.radio = n.radio ?? S.radio, this.dir = p(t.pos, r, a(t.direction)), this.lastAim = r, this.origen = t.pos, this.pos = this.mano(), this.info = {
        owner: t,
        move: n,
        pos: this.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: this.radio
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(...i.poseCarga)
    }
    get soltarAlSalir() {
      return !0
    }
    // Quick Draw: only the charge clock runs faster
    update(e) {
      switch (this.t += e * (this.fase === `charge` ? window.__PR_PASIVAS_COMBATE?.factorCarga?.(this.caster, this.move.id) || 1 : 1), this.tFase += e, this.fase) {
        case `charge`:
          return this.cargar(e);
        case `travel`:
          return this.volar(e);
        case `impact`:
          return this.explotar();
        case `retreat`:
          return this.retroceder(e);
        case `done`:
          return !0
      }
    }
    destroy() {
      super.destroy(), h(this.ctx).delete(this.info)
    }
    mano() {
      return {
        x: this.caster.x + this.dir.x * this.perfil.mano,
        z: this.caster.z + this.dir.z * this.perfil.mano
      }
    }
    cargar(e) {
      if (g(this.caster, this.hitsAtStart, this.t - e, this.perfil.carga)) return this.emitirFase(`ahogo`, {
        en: this.pos
      }), this.terminar();
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      return this.lastAim = t, this.dir = _(this.dir, p(this.caster.pos, t, this.dir), this.perfil.giroMax * e), this.caster.faceTowardWorld({
        x: this.caster.x + this.dir.x * 50,
        z: this.caster.z + this.dir.z * 50
      }), this.pos = this.mano(), this.info.pos = this.pos, this.t >= this.perfil.carga && this.salir(), !1
    }
    salir() {
      this.fase = `travel`, this.tFase = 0, this.origen = {
        ...this.caster.pos
      }, this.info.vel = {
        x: this.dir.x * this.velocidad,
        z: this.dir.z * this.velocidad
      }, h(this.ctx).add(this.info), this.caster.playOnce(...this.perfil.poseSuelta), this.soltarAlSalir && this.liberar(), this.emitirFase(`travel`, {
        en: this.pos
      })
    }
    volar(r) {
      let i = e(this.ctx),
        a = {
          x: this.pos.x + this.dir.x * this.velocidad * r,
          z: this.pos.z + this.dir.z * this.velocidad * r
        },
        s = f(this.origen, this.pos, a, d(this.move)),
        c = o(i, this.pos, s.pos),
        l = this.buscarGolpe(this.pos, c.pos);
      return this.pos = l ? l.pos : c.pos, this.info.pos = this.pos, (l || c.choco || s.agotado || n(i, this.pos, t.cuerpo)) && (this.blanco = l?.target ?? null, this.fase = `impact`, this.tFase = 0), !1
    }
    explotar() {
      h(this.ctx).delete(this.info);
      let e = this.blanco,
        t = 0;
      if (e) {
        let n = this.move;
        t = u(this.ctx, this.caster, e, {
          moveId: n.id,
          poder: n.poder,
          clase: n.clase,
          tipo: n.tipo,
          contacto: `proyectil`,
          knockback: this.perfil.empuje,
          stun: this.perfil.aturdimiento
        }, this.pos)?.dano ?? 0, this.pego = t > 0, this.pego && this.alPegar(e)
      }
      return this.emitirFase(e ? `golpe` : `disipa`, {
        en: this.pos,
        ...e ? {
          a: e,
          dano: t
        } : {}
      }), this.despuesDelGolpe()
    }
    alPegar(e) {}
    despuesDelGolpe() {
      return this.terminar()
    }
    retroceder(e) {
      return this.terminar()
    }
    buscarGolpe(e, t) {
      let n = this.radio + s.bodyRadius,
        a = null;
      for (let o of l(this.ctx, this.caster)) {
        if (r(`proyectil`, o.estado) === 0 || o.isInvulnerable) continue;
        let s = m(e, t, o.pos),
          l = {
            x: e.x + (t.x - e.x) * s,
            z: e.z + (t.z - e.z) * s
          };
        c(l, o.pos) <= n + i(o) && (!a || s < a.k) && (a = {
          target: o,
          pos: l,
          k: s
        })
      }
      return a
    }
    terminar() {
      return this.fase = `done`, h(this.ctx).delete(this.info), this.liberar(), !0
    }
  },
  w = {
    draw(e, t) {
      e.arrow(t.caster.pos, b(t, t.facing), d(t.move), v(t.move.radio ?? 10))
    },
    wouldHit(e) {
      let t = (e.move.radio ?? 10) + s.bodyRadius;
      return y(e, `proyectil`, e.caster.pos, b(e, e.toCursor), d(e.move), () => t)
    }
  };
export {
  C as n, w as t
};
