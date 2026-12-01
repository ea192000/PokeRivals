import { prPunoSombra as e, $a as t, prPunoSombraViaje as n, prShadowPunch as r, Ua as i } from "./regiones-Cx0SmwiM.js";
import { ja as a, uo as o, Xi as s, zi as c } from "./regiones-Cx0SmwiM.js";
import { c as l, gt as u, o as d, vt as f, t as p } from "./curvas-BnplgdOw.js";
import { s as m } from "./Filter-DcApWjwm.js";
import { o as h, t as g, u as _ } from "./textures-B2S6_JIH.js";
import { Q as v, v as y } from "./curvas-BnplgdOw.js";
import { n as b, t as x } from "./range-DC-rMSFh.js";
import { r as S } from "./soltar-C-BGb-xG.js";
import { i as C, n as w, r as T } from "./shaderMesh-IfYWiGQI.js";
import { a as E, r as D, t as O } from "./aerialAce-Ce__u40v.js";
import { t as k } from "./reglaPorFases-ZUVsn6_W.js";
import { i as A, n as j, t as M } from "./darkFist-e2aTtj03.js";
import { l as N, n as P, o as F } from "./punosHoennBursts-DqKHFcic.js";
var I = 14,
  L = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uLargo;
uniform float uK;
uniform float uAlpha;
uniform vec4 uColor;

${_}
${h}

void main() {
  // u: 0 en el lanzador, 1 en la punta; v: −1..1 de costado
  float u = vUV.x;
  float v = vUV.y;
  float t = uTime;
  vec2 w = vec2(u * uLargo * 0.06, v * 1.4);
  float n = fbm(w * 1.6 + vec2(-t * 1.8 + uSeed, 0.0));
  float n2 = noise(w * 4.0 + vec2(-t * 3.0, uSeed));
  // la mancha: densa en el medio, el borde se deshilacha y se mueve
  float m = 1.0 - smoothstep(0.45, 1.0, abs(v) + (n - 0.5) * 0.55);
  m *= smoothstep(0.0, 0.06, u) * (1.0 - smoothstep(0.97, 1.0, u));
  // se come en manchas al final
  m *= smoothstep(uK * 0.95, uK * 0.95 + 0.2, n2 * 0.6 + n * 0.4 + 0.15);
  // el hilo lila que corre hacia la punta (no es un borde: va adentro, quebrado)
  float hilo = (1.0 - smoothstep(0.0, 0.1, abs(v * 1.2 - (n - 0.5) * 0.8))) * smoothstep(0.5, 0.8, noise(vec2(u * uLargo * 0.12 - t * 9.0, uSeed)));
  hilo *= m * (1.0 - uK);
  vec3 col = mix(vec3(0.03, 0.0, 0.06), vec3(0.2, 0.06, 0.3), clamp(n * 0.8, 0.0, 1.0));
  col = mix(col, vec3(0.7, 0.52, 1.0), clamp(hilo, 0.0, 1.0) * 0.75);
  float a = clamp(m * 0.78 + hilo * 0.3, 0.0, 1.0) * uAlpha;
  finalColor = vec4(col * a, a) * uColor;
}
`;

function R(e, t) {
  let n = (e, t, n) => Math.max(0, 1 - ((e - t) / n) ** 2);
  return t * (.6 + .55 * n(e, .04, .22) + .75 * n(e, .94, .2))
}
var z = class extends w {
    constructor(e = Math.random() * 50) {
      let t = [];
      for (let e = 0; e < I; e++) {
        let n = e * 2;
        t.push(n, n + 1, n + 3, n, n + 3, n + 2)
      }
      super(C({
        positions: new Float32Array(60),
        uvs: new Float32Array(60),
        indices: new Uint32Array(t)
      }), {
        fragment: L,
        name: `shadow-punch-lane`,
        grupo: `sombraPisoUniforms`,
        uniforms: {
          uTime: T(0),
          uSeed: T(e),
          uLargo: T(1),
          uK: T(0),
          uAlpha: T(1)
        }
      })
    }
    draw(e) {
      let t = e.hasta.x - e.desde.x,
        n = e.hasta.z - e.desde.z,
        r = Math.hypot(t, n),
        i = e.alpha > 0 && e.k < 1 && r > 1;
      if (this.mesh.visible = i, !i) return;
      let o = t / r,
        s = n / r,
        c = new Float32Array(60),
        l = new Float32Array(60);
      for (let r = 0; r < 15; r++) {
        let i = r / I,
          u = R(i, e.medio),
          d = e.desde.x + t * i,
          f = e.desde.z + n * i,
          p = a(d - s * u, f + o * u, e.camX),
          m = a(d + s * u, f - o * u, e.camX);
        c.set([p.sx, p.sy, m.sx, m.sy], r * 4), l.set([i, -1, i, 1], r * 4)
      }
      this.geometry.positions = c, this.geometry.uvs = l, this.u.uTime = e.time, this.u.uLargo = r, this.u.uK = e.k, this.u.uAlpha = e.alpha
    }
  },
  B = {
    sombra: 18,
    aviso: 16,
    seCome: .5,
    sigue: .22,
    alto: .75,
    burstRadius: 30,
    burstTime: .55,
    fatuos: 22,
    sparks: 26,
    derrame: 30,
    fuerza: 2,
    sumidero: 1.8,
    tajos: 14,
    jirones: 26,
    charco: 46,
    charcoDura: .8,
    charcoAlfa: .8
  },
  V = {
    hondo: 1706024,
    violeta: 4856430,
    purpura: 8010928,
    lila: 11832575
  },
  H = class {
    ctx;
    regla;
    caster;
    sombra = new z;
    fist = new F;
    burst = new P;
    soltarOyente;
    time = 0;
    acc = 0;
    accDerrame = 0;
    accJirones = 0;
    charco = new m(g().glow);
    charcoEn = null;
    salida = null;
    impact = null;
    mirror = 1;
    constructor(t, n) {
      this.ctx = t, this.regla = n, this.caster = n.caster, t.fx.floor.addChild(this.sombra.mesh), (n.caster.container.parent ?? t.fx.world).addChild(this.fist.mesh), t.fx.world.addChild(this.burst.mesh), this.charco.anchor.set(.5), this.charco.tint = M.black, this.charco.visible = !1, t.fx.floor.addChild(this.charco), this.caster.flashTint(10121424, e.carga + .1), this.soltarOyente = f(t).escuchar(e => {
        e.tipo === `fase` && e.proceso === n.id && e.nombre === `puno` && this.alSalir(e.a, e.dano ?? 0)
      })
    }
    update(t) {
      if (this.time += t, this.caster.isRetired) return !0;
      let n = this.regla,
        r = B,
        i = this.ctx.fx.camX,
        a = 0,
        o = n.punta;
      if (n.fase === `aviso`) {
        let t = d(p(n.t / e.carga));
        o = {
          x: this.caster.x + n.dir.x * r.aviso * t,
          z: this.caster.z + n.dir.z * r.aviso * t
        }
      } else this.salida && (a = p((this.time - this.salida.at) / r.seCome));
      let s = n.fase === `aviso` ? this.caster.pos : n.desde;
      (n.fase !== `fin` || a < 1) && this.sombra.draw({
        desde: s,
        hasta: o,
        medio: r.sombra,
        camX: i,
        k: a,
        time: this.time,
        alpha: n.fase === `aviso` ? .4 + .6 * p(n.t / e.carga) : 1
      }), (n.fase === `viaje` || n.fase === `espera`) && (this.emitFatuos(t, o), this.emitDerrame(t, o), this.emitJirones(t, o)), n.fase === `puno` && this.dibujarPuno(d(p(n.t / e.sale)) * .7, n.punta, this.altoDelBlanco(), !1);
      let c = this.updateFist(),
        l = this.updateImpact() || this.updateCharco(),
        u = this.salida ? a < 1 : n.fase !== `fin`,
        f = n.fase === `fin` && !c && !l && !u;
      return f && (this.sombra.hide(), this.soltarOyente()), f
    }
    destroy() {
      this.soltarOyente(), this.sombra.destroy(), this.fist.destroy(), this.burst.destroy(), this.charco.destroy()
    }
    altoDelBlanco() {
      let e = this.regla.blanco;
      return e && !e.isRetired ? Math.max(10, (e.feetScreenPoint.y - e.bodyScreenPoint.y) / Math.max(1e-6, e.depthScale)) * 2 : 28
    }
    alSalir(e, t) {
      let n = this.regla,
        r = this.altoDelBlanco();
      if (this.salida = {
          at: this.time,
          pos: n.punta,
          alto: r,
          pego: e !== void 0
        }, !e) return;
      t > 0 && e.flashTint(11832575, .2);
      let i = (e.feetScreenPoint.y - e.bodyScreenPoint.y) / Math.max(1e-6, e.depthScale);
      this.impact = {
        at: this.time,
        pos: e.pos,
        alto: Math.max(0, i)
      }, this.emitGolpe(e), this.emitOscuridad(e), this.charcoEn = {
        at: this.time,
        pos: e.pos
      }, this.ctx.fx.shake(9, .2)
    }
    updateFist() {
      let e = this.salida;
      if (!e) return this.regla.fase === `puno`;
      let t = p((this.time - e.at) / B.sigue);
      return t >= 1 ? (this.fist.hide(), !1) : (this.dibujarPuno(l(.7, e.pego ? .85 : 1.05, d(t)), e.pos, e.alto, !0, t), !0)
    }
    dibujarPuno(t, n, r, i, s = 0) {
      let c = this.ctx.fx.camX,
        l = a(n.x, n.z, c),
        u = this.regla;
      this.mirror = u.dir.x < 0 ? -1 : 1;
      let d = {
          u: {
            x: 0,
            y: -1
          },
          n: {
            x: this.mirror,
            y: 0
          },
          acorte: 1,
          frente: 0
        },
        f = e.radio * l.scale,
        p = l.sy - r * B.alto * t * l.scale;
      this.fist.draw({
        x: l.sx,
        y: p,
        radius: f,
        ejes: d,
        mirror: this.mirror,
        power: i ? 1 - .35 * s : .4 + .6 * t / .7,
        smear: Math.min(i ? .9 * (1 - s) : 1, N((l.sy - p) / Math.max(1e-6, f))),
        burst: i ? (this.salida?.pego ? .5 : .8) * s : 0,
        heat: i ? 1 - s : .6,
        time: this.time,
        alpha: i ? 1 - s : 1
      }), this.fist.mesh.zIndex = -n.z + o.bodyRadius + .002
    }
    updateImpact() {
      let e = this.impact;
      if (!e) return !1;
      let t = B,
        n = (this.time - e.at) / t.burstTime,
        r = a(e.pos.x, e.pos.z, this.ctx.fx.camX);
      return this.burst.draw({
        x: r.sx,
        y: r.sy - e.alto * r.scale,
        radius: t.burstRadius * r.scale,
        squash: .86,
        dirX: 0,
        dirY: -1,
        k: n,
        time: this.time,
        alpha: 1
      }), this.burst.mesh.zIndex = 1e6, n < 1
    }
    emitFatuos(e, t) {
      let n = g();
      for (this.acc += e * B.fatuos; this.acc >= 1;) {
        --this.acc;
        let e = .35 + Math.random() * .65,
          r = this.regla.desde,
          i = a(l(r.x, t.x, e), l(r.z, t.z, e), this.ctx.fx.camX),
          o = i.scale;
        this.ctx.fx.particles.spawn({
          texture: n.glow,
          x: i.sx + (Math.random() - .5) * 8 * o,
          y: i.sy - (2 + Math.random() * 6) * o,
          vx: (Math.random() - .5) * 12 * o,
          vy: -(18 + Math.random() * 22) * o,
          drag: .6,
          life: .45 + Math.random() * .3,
          scaleFrom: .07 * o,
          scaleTo: .02 * o,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .5 ? V.lila : V.purpura,
          blend: `normal`,
          depthScale: o
        })
      }
    }
    updateCharco() {
      let e = this.charcoEn;
      if (!e) return !1;
      let t = B,
        n = (this.time - e.at) / t.charcoDura;
      if (n >= 1) return this.charco.visible = !1, !1;
      let r = a(e.pos.x, e.pos.z, this.ctx.fx.camX),
        i = t.charco * r.scale * (.35 + .65 * d(p(n * 2.5)));
      return this.charco.visible = !0, this.charco.position.set(r.sx, r.sy), this.charco.scale.set(i * 2 / 128, i * .9 / 128), this.charco.alpha = t.charcoAlfa * (1 - n * n), !0
    }
    emitJirones(e, t) {
      for (this.accJirones += e * B.jirones; this.accJirones >= 1;) {
        --this.accJirones;
        let e = Math.random(),
          n = this.regla.desde,
          r = a(l(n.x, t.x, e), l(n.z, t.z, e), this.ctx.fx.camX);
        A(this.ctx.fx.particles, {
          x: r.sx,
          y: r.sy - 4 * r.scale,
          escala: r.scale,
          cantidad: 1,
          dispersion: 12 * r.scale
        })
      }
    }
    emitDerrame(e, t) {
      let n = g();
      for (this.accDerrame += e * B.derrame; this.accDerrame >= 1;) {
        --this.accDerrame;
        let e = Math.random(),
          r = this.regla.desde,
          i = a(l(r.x, t.x, e), l(r.z, t.z, e), this.ctx.fx.camX),
          o = i.scale;
        this.ctx.fx.smoke.spawn({
          texture: n.puff,
          x: i.sx + (Math.random() - .5) * 10 * o,
          y: i.sy - 2 * o,
          vx: (Math.random() - .5) * 16 * o,
          vy: -(4 + Math.random() * 8) * o,
          drag: 1.6,
          life: .4 + Math.random() * .3,
          scaleFrom: .14 * o,
          scaleTo: .42 * o,
          alphaFrom: .55,
          alphaTo: 0,
          tint: Math.random() < .6 ? M.black : V.hondo,
          rotation: Math.random() * 6.28,
          depthScale: o
        })
      }
    }
    emitOscuridad(e) {
      let t = B,
        n = this.ctx.fx,
        r = g(),
        i = e.depthScale,
        a = e.bodyScreenPoint;
      j(n.particles, a.x, a.y, i, 20 * i, 0, -1, t.fuerza), n.smoke.spawn({
        texture: r.glow,
        x: a.x,
        y: a.y,
        life: .38,
        scaleFrom: .3 * i,
        scaleTo: t.sumidero * i,
        alphaFrom: .8,
        alphaTo: 0,
        tint: M.black,
        depthScale: i
      }), n.particles.burst(t.tajos, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.2,
          t = (240 + Math.random() * 260) * i;
        return {
          texture: r.streak,
          x: a.x,
          y: a.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          drag: 6,
          life: .14 + Math.random() * .08,
          scaleFrom: .34 * i,
          scaleTo: .04 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .6 ? V.lila : M.cold,
          blend: `add`,
          faceVelocity: !0,
          stretch: 2.6,
          depthScale: i
        }
      }), e.flashTint(1708068, .3), n.flash(0, .2, .14)
    }
    emitGolpe(e) {
      let t = g(),
        n = e.depthScale,
        r = e.bodyScreenPoint;
      for (let e = 0; e < B.sparks; e++) {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.4,
          i = (120 + Math.random() * 200) * n;
        this.ctx.fx.particles.spawn({
          texture: t.spark,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i,
          gravity: 120 * n,
          drag: 2.4,
          life: .28 + Math.random() * .2,
          scaleFrom: .12 * n,
          scaleTo: .02,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .5 ? V.lila : V.purpura,
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: n
        })
      }
      for (let e = 0; e < 6; e++) {
        let e = Math.random() * Math.PI * 2,
          i = (30 + Math.random() * 50) * n;
        this.ctx.fx.smoke.spawn({
          texture: t.puff,
          x: r.x,
          y: r.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i * .6 - 18 * n,
          drag: 1.8,
          life: .6 + Math.random() * .3,
          scaleFrom: .22 * n,
          scaleTo: .6 * n,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Math.random() < .6 ? V.hondo : V.violeta,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 1.5,
          depthScale: n
        })
      }
      for (let e = 0; e < 4; e++) this.ctx.fx.particles.spawn({
        texture: t.glow,
        x: r.x + (Math.random() - .5) * 20 * n,
        y: r.y + (Math.random() - .5) * 10 * n,
        vx: (Math.random() - .5) * 20 * n,
        vy: -(30 + Math.random() * 30) * n,
        drag: .5,
        life: .7 + Math.random() * .3,
        scaleFrom: .09 * n,
        scaleTo: .02 * n,
        alphaFrom: .95,
        alphaTo: 0,
        tint: V.lila,
        blend: `normal`,
        depthScale: n
      })
    }
  },
  U = class extends k {
    fase = `aviso`;
    dir;
    desde;
    punta;
    blanco = null;
    pego = !1;
    viaje = 0;
    alcance;
    esperado = 0;
    recoverFor = 0;
    constructor(t, n, r, i) {
      super(t, n, r), this.alcance = x(r) || e.alcance, this.dir = b(n.pos, i, s(n.direction)), this.desde = n.pos, this.punta = n.pos, n.lockControl(!0), n.faceTowardWorld(i), n.playHold(`Attack`, .1)
    }
    update(t) {
      switch (this.t += t, this.fase) {
        case `aviso`:
          return this.cortadoEnElAviso ? this.cortar() : (this.t >= e.carga && this.soltarSombra(), !1);
        case `viaje`:
          return this.updateViaje(), !1;
        case `espera`:
          return this.updateEspera(t), !1;
        case `puno`:
          return this.t >= e.sale && this.salePuno(), !1;
        case `recupera`:
          return this.t >= this.recoverFor && (this.fase = `fin`, this.liberar()), this.fase === `fin`;
        case `fin`:
          return !0
      }
    }
    alSoltar() {
      S(this.caster)
    }
    cortar() {
      return this.fase = `fin`, this.liberar(), this.emitirFase(`ahogo`), !0
    }
    soltarSombra() {
      this.fase = `viaje`, this.t = 0, this.desde = this.caster.pos;
      let e = v(this.ctx, this.caster).map(e => ({
        id: e,
        pos: e.pos,
        estado: e.estado
      }));
      this.blanco = D(this.desde, this.dir, e, this.alcance)?.id ?? null, this.viaje = n(c(this.desde, this.destino())), this.caster.playHold(`Attack`, .45), this.emitirFase(`viaje`, this.blanco ? {
        a: this.blanco
      } : {})
    }
    destino() {
      if (this.blanco?.isAlive) return this.blanco.pos;
      let n = this.alcance * e.sinBlanco;
      return i(t(this.ctx), {
        x: this.desde.x + this.dir.x * n,
        z: this.desde.z + this.dir.z * n
      })
    }
    updateViaje() {
      let e = Math.min(1, this.t / this.viaje),
        t = this.destino();
      if (this.punta = {
          x: this.desde.x + (t.x - this.desde.x) * e,
          z: this.desde.z + (t.z - this.desde.z) * e
        }, e < 1) return;
      let n = this.blanco;
      n?.isAlive && n.isInvulnerable ? (this.fase = `espera`, this.esperado = 0) : this.subir()
    }
    updateEspera(e) {
      let t = this.blanco;
      this.esperado += e, t?.isAlive && (this.punta = t.pos), (!t?.isAlive || !t.isInvulnerable || this.esperado >= O.espera) && this.subir()
    }
    subir() {
      this.fase = `puno`, this.t = 0
    }
    salePuno() {
      let t = this.blanco;
      if (t?.isAlive && (this.punta = t.pos), this.pego = !1, t?.isAlive && E(t.estado, t.isInvulnerable)) {
        let n = y(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `melee`,
          knockback: e.empuje,
          stun: e.aturdimiento
        }, this.desde);
        this.pego = n !== null && !n.bloqueado, this.emitirFase(`puno`, {
          a: t,
          en: this.punta,
          dano: n?.dano ?? 0
        })
      } else this.emitirFase(`puno`, {
        en: this.punta
      });
      this.fase = `recupera`, this.t = 0, this.recoverFor = this.pego ? e.recuperaGolpe : e.recuperaFallo, this.caster.releaseHold(), this.caster.isAlive && this.caster.playOnce(`Attack`, `Strike`)
    }
  };

function W(e, t, n, r) {
  let i = v(e, t).map(e => ({
    id: e,
    pos: e.pos,
    estado: e.estado
  }));
  return D(t.pos, n, i, r)?.id ?? null
}

function G(e, t, n, r, i) {
  let a = new U(e, t, n, r);
  return i?.(a), u(e).add(a), !0
}
var K = {
  ...r,
  cast: (e, t, n, r) => G(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= x(e) * .9 && n.estado === `suelo`
  },
  cast: (e, t, n, r) => G(e, t, n, r, t => e.fx.add(new H(e, t))),
  indicator: {
    draw(e, {
      ctx: t,
      caster: n,
      move: r,
      toCursor: i
    }) {
      let a = x(r);
      e.ring(n.pos, i, a, {
        gap: 0,
        fill: .16,
        sector: O.cono
      });
      let s = W(t, n, i, a);
      s && e.target(s.pos, i, o.bodyRadius * 1.3, {
        gap: 0,
        fill: .26
      })
    },
    wouldHit(e) {
      let t = W(e.ctx, e.caster, e.toCursor, x(e.move));
      return t !== null && t.estado === `suelo`
    }
  }
};
export {
  K as
  default
};