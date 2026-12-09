import { yt as emitir, vt as eventos, ht as nuevoId, gt as lista, Gt as azar } from "/js/game/curves.js";
import { N as tablaFuria, J as sortear } from "/js/game/index.js";

// Several shots in a row using the engine of an attack that fires only one (base.cast): Pin Missile,
// Icicle Spear, Rock Throw… For the straight ones it stays still facing the same point until the last:
// it cannot be corrected along the way. Each piece sounds on its own (`sonido-pieza` phase, in ensayo-*.js).
// op.golpes: a fixed number, or `tabla` to roll from 2 to 5 like Fury Attack (Chained: 5).
// op.desvio: random angle of each shot after the first (with op.desvioTodos, the first one too).
// op.arco: fires the next when the previous lands, and each goes where it is aimed at that moment
// (they last long: it does not leave it pinned). op.eta(distance) says how long it takes to land and
// op.sonidoAntes how long before the hit the sound has to start playing.
class Rafaga {
  constructor(ctx, caster, move, punto, base, op) {
    this.ctx = ctx;
    this.caster = caster;
    this.move = move;
    this.punto = { x: punto.x, z: punto.z };
    this.base = base;
    this.op = op;
    this.id = nuevoId();
    this.t = 0;
    this.proximo = 0;
    this.hechos = 0;
    this.sonidos = [];
    this.cayo = !0;
    this.limite = 0;
    let cuenta = op.golpes;
    if (op.golpes === `tabla`) {
      let tope = 0;
      for (let fila of tablaFuria.tabla) fila.golpes > tope && (tope = fila.golpes);
      cuenta = sortear(azar(ctx).siguiente());
      cuenta = window.__PR_PASIVAS_COMBATE?.alMaximo?.(caster, tope, cuenta) ?? cuenta;
    }
    this.cuenta = cuenta;
    this.soltarOyente = op.arco ? eventos(ctx).escuchar(e => {
      e.tipo === `fase` && e.nombre === `cae` && e.quien === caster && e.movimiento === move.id && (this.cayo = !0, this.proximo = Math.max(this.proximo, this.t + (op.pausa ?? .06)))
    }) : null;
    op.arco || caster.lockControl(!0);
  }
  update(e) {
    this.t += e;
    let c = this.caster;
    if (this.hechos < this.cuenta) {
      !this.op.arco && c.isAlive && (c.lockControl(!0), c.faceTowardWorld(this.punto));
      // If the piece does not report that it landed, it continues anyway after a while
      this.op.arco && !this.cayo && this.t >= this.limite && (this.cayo = !0);
      for (; this.hechos < this.cuenta && this.t >= this.proximo && this.cayo && this.animLista();) this.disparar();
      this.hechos >= this.cuenta && this.soltar();
    }
    for (let i = this.sonidos.length - 1; i >= 0; i--) this.t >= this.sonidos[i] && (this.sonar(), this.sonidos.splice(i, 1));
    return this.hechos >= this.cuenta && this.sonidos.length === 0;
  }
  // op.esperaAnim: the next piece waits for the previous throw animation to end (Bone Rush)
  animLista() {
    let a = this.caster.anim;
    return !this.op.esperaAnim || this.hechos === 0 || !a || a.loop || a.done || !this.caster.isAlive;
  }
  destroy() {
    this.soltar();
    this.soltarOyente?.();
    this.soltarOyente = null;
  }
  soltar() {
    if (this.suelto) return;
    this.suelto = !0;
    !this.op.arco && this.caster.isAlive && this.caster.lockControl(!1);
  }
  sonar() {
    emitir(this.ctx, {
      tipo: `fase`,
      quien: this.caster,
      movimiento: this.move.id,
      proceso: this.id,
      nombre: `sonido-pieza`,
      t: this.t
    });
  }
  disparar() {
    let c = this.caster;
    if (!c.isAlive || c.isRetired) {
      this.hechos = this.cuenta;
      return;
    }
    let apunta = this.op.arco && this.hechos > 0 ? this.ctx.aimOf?.(c) ?? this.punto : this.punto,
      dx = apunta.x - c.x,
      dz = apunta.z - c.z;
    if (this.op.desvio && (this.hechos > 0 || this.op.desvioTodos)) {
      let a = (azar(this.ctx).siguiente() - .5) * 2 * this.op.desvio,
        cs = Math.cos(a),
        sn = Math.sin(a);
      apunta = { x: c.x + dx * cs - dz * sn, z: c.z + dx * sn + dz * cs };
    }
    if (this.op.dispersion && this.hechos > 0) {
      let a = azar(this.ctx).siguiente() * Math.PI * 2,
        r = azar(this.ctx).siguiente() * this.op.dispersion;
      apunta = { x: apunta.x + Math.cos(a) * r, z: apunta.z + Math.sin(a) * r };
    }
    this.base.cast(this.ctx, c, this.move, apunta);
    this.op.arco || c.lockControl(!0);
    if (this.op.arco) {
      let d = Math.hypot(apunta.x - c.x, apunta.z - c.z),
        eta = this.op.eta(Math.min(this.move.alcance ?? d, d));
      this.sonidos.push(this.t + Math.max(0, eta - (this.op.sonidoAntes ?? 0)));
      this.cayo = !1;
      this.limite = this.t + eta + .4;
    } else this.op.sonidoTras ? this.sonidos.push(this.t + this.op.sonidoTras) : this.sonar(), this.proximo += this.op.intervalo;
    this.hechos += 1;
  }
}

function rafaga(base, op) {
  return {
    ...base,
    cast(e, t, n, r) {
      return lista(e).add(new Rafaga(e, t, n, r, base, op)), !0
    }
  }
}
export { rafaga };
