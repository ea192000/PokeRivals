// Triple Dive (triple-dive): Water, three hops in place. Every landing is a splash that hits everyone
// around the caster (radio) for the move's power, and wets the screen (effects/water-lens.js).
// Each landing also leaves a short puddle on the floor and plays the splash SFX (so ground hops read as water).
import { prTripleDive as reglas, Vi as radioDe, uo as constantes } from "/js/rules/regions.js";
import { gt as lista, u as golpearArea, yt as emitir } from "/js/game/curves.js";
import { r as hayAlcance } from "/js/game/indicator-shapes.js";
import { salpicar } from "/js/effects/water-lens.js";

var T = {
  aviso: .18,
  salto: .34,
  altura: 17,
  golpes: 3,
  empuje: 14,
  recupera: .12
};

class Inmersion {
  constructor(ctx, caster, move) {
    this.ctx = ctx;
    this.caster = caster;
    this.move = move;
    this.t = 0;
    this.hechos = 0;
    this.suelto = !1;
    caster.lockControl(!0);
    caster.playHold(`Attack`, .2);
  }
  get radio() {
    return this.move.radio ?? 56;
  }
  update(e) {
    if (!this.caster.isAlive) return this.soltar(), !0;
    this.t += e;
    let t = this.t - T.aviso;
    if (t < 0) return !1;
    // each hop ends with a splash (the hit); the next one starts right away
    for (; this.hechos < T.golpes && t >= (this.hechos + 1) * T.salto;) {
      this.hechos += 1;
      this.aterrizar();
      this.hechos < T.golpes && this.caster.playHold(`Attack`, .25);
    }
    let n = this.hechos >= T.golpes ? 0 : Math.sin((t - this.hechos * T.salto) / T.salto * Math.PI);
    this.caster.altura = Math.max(0, n) * T.altura * (this.caster.depthScale || 1);
    return this.hechos >= T.golpes && t >= T.golpes * T.salto + T.recupera ? (this.soltar(), !0) : !1;
  }
  destroy() {
    this.soltar();
  }
  aterrizar() {
    let e = this.ctx,
      t = this.caster,
      n = this.move,
      r = golpearArea(e, t, t.pos, this.radio, {
        moveId: n.id,
        poder: n.poder,
        clase: n.clase,
        tipo: n.tipo,
        contacto: `melee`,
        knockback: T.empuje
      });
    for (let i of r) i.dano > 0 && i.defender?.flashTint?.(6737151, .1);
    salpicar(e, t, { gotas: 14, fuerza: 1.25, lente: r.length ? 8 : 5, radio: this.radio * .55 });
    emitir(e, { tipo: `sonido`, cual: `splash` });
    e.fx.shake?.(r.length ? 3 : 1.5, .08);
  }
  soltar() {
    if (this.suelto) return;
    this.suelto = !0;
    this.caster.altura = 0, this.caster.isAlive && (this.caster.lockControl(!1), this.caster.play(`Idle`, !0));
  }
}

var o = {
  ...reglas,
  cast(e, t, n) {
    return lista(e).add(new Inmersion(e, t, n)), !0
  },
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= (e.radio ?? 56) + constantes.bodyRadius + radioDe(n)
  },
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      facing: r
    }) {
      e.ring(t.pos, r, n.radio ?? 56, {
        gap: 0,
        fill: .2
      })
    },
    wouldHit: e => hayAlcance(e, `melee`, e.caster.pos, e.move.radio ?? 56, !0)
  }
};
export { o as default };
