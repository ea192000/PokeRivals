import { e3_bmer as reglas, ja as proyectar, uo as cuerpo, Xi as frente, Ui as alcanza } from "/js/rules/regions.js";
import { $ as rivales, v as pegar, gt as lista, ht as nuevoId } from "/js/game/curves.js";
import { p as direccion } from "/js/game/textures.js";
import { n as Lienzo } from "/js/engine/canvas-renderer.js";
import { n as conVista, s as disparo } from "/js/effects/basics.js";
import { HUESO, dibujarHueso, Giro, polvo } from "/js/effects/bones.js";

// Bonemerang: the bone slows down on the way out and speeds up when coming back to whoever threw it. It hits once on the way out
// and once on the way back each rival. It spins according to its progress: the turns (and their sound)
// spread apart when braking and bunch together when speeding up.
var IDA = .42,
  VUELTA = .42,
  ALTURA = 16,
  RAD_POR_UNIDAD = 1 / 7,
  // Same wind-up as Shadow Bone (short charge): the bone leaves once the throw animation is done
  SALE = .2;

class Huesomerang {
  constructor(ctx, caster, move, punto) {
    this.ctx = ctx;
    this.caster = caster;
    this.move = move;
    this.id = nuevoId();
    this.dir = direccion(caster.pos, punto, frente(caster.direction));
    this.origen = { ...caster.pos };
    this.alcance = move.alcance ?? 160;
    this.radio = (move.radio ?? 16) + cuerpo.bodyRadius;
    this.pos = { ...this.origen };
    this.t = 0;
    this.fase = `ida`;
    this.golpeados = { ida: new Set, vuelta: new Set };
    this.suelto = !1;
    this.g = new Lienzo();
    ctx.fx.world.addChild(this.g);
    this.giro = new Giro(ctx, caster, move.id, this.id, 2);
    caster.lockControl(!0);
    caster.faceTowardWorld(punto);
    caster.playOnce(`Shoot`, `Attack`);
  }
  update(e) {
    if (!this.suelto) {
      this.t += e;
      if (this.t < SALE) return !1;
      // The flight starts here, from where the thrower stands now
      this.t = 0, this.origen = { ...this.caster.pos }, this.pos = { ...this.origen }, this.giro.sonar(), this.soltar();
    }
    this.t += e;
    let antes = { ...this.pos };
    if (this.fase === `ida`) {
      let k = Math.min(1, this.t / IDA),
        d = this.alcance * (1 - (1 - k) * (1 - k));
      this.pos = { x: this.origen.x + this.dir.x * d, z: this.origen.z + this.dir.z * d };
      k >= 1 && (this.fase = `vuelta`, this.desde = { ...this.pos }, this.tVuelta = this.t);
    } else {
      let k = Math.min(1, (this.t - this.tVuelta) / VUELTA),
        c = this.caster.isAlive ? this.caster.pos : this.origen,
        q = k * k;
      this.pos = { x: this.desde.x + (c.x - this.desde.x) * q, z: this.desde.z + (c.z - this.desde.z) * q };
      if (k >= 1) return this.terminar(), !0;
    }
    this.giro.avanzar(Math.hypot(this.pos.x - antes.x, this.pos.z - antes.z) * RAD_POR_UNIDAD);
    this.golpear();
    this.dibujar();
    return !1;
  }
  golpear() {
    let ya = this.golpeados[this.fase];
    for (let r of rivales(this.ctx, this.caster)) {
      if (!r || ya.has(r) || r.isInvulnerable || alcanza(`proyectil`, r.estado) <= 0) continue;
      if (Math.hypot(r.x - this.pos.x, r.z - this.pos.z) > this.radio) continue;
      ya.add(r);
      let o = pegar(this.ctx, this.caster, r, {
        moveId: this.move.id,
        poder: this.move.poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `proyectil`,
        knockback: 14,
        stun: .14
      }, this.pos);
      if (o && o.dano > 0) {
        let p = proyectar(this.pos.x, this.pos.z, this.ctx.fx.camX);
        polvo(this.ctx.fx, p.sx, p.sy - ALTURA * p.scale, p.scale, HUESO.polvo, 8, 1.2);
        r.flashTint?.(HUESO.destello, .16);
        this.ctx.fx.shake(1.4, .07);
      }
    }
  }
  dibujar() {
    let p = proyectar(this.pos.x, this.pos.z, this.ctx.fx.camX);
    this.g.clear();
    dibujarHueso(this.g, p.sx, p.sy - ALTURA * p.scale, this.giro.angulo, p.scale, HUESO);
  }
  soltar() {
    if (this.suelto) return;
    this.suelto = !0;
    this.caster.isAlive && this.caster.lockControl(!1);
  }
  terminar() {
    this.soltar();
    this.g.clear();
  }
  destroy() {
    this.soltar();
    this.g.destroy();
  }
}

var r = {
  ...reglas,
  ...disparo,
  indicator: conVista(class {}).indicator,
  cast(e, t, n, i) {
    return lista(e).add(new Huesomerang(e, t, n, i)), !0
  }
};
export { r as default };
