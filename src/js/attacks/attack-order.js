/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
// Not learned by any Pokémon nor used by any trainer: kept in case it is used in the future (see server/data/move-data.js)
import { Ya as e, $a as t, prAttackOrder as n, Pi as r, Ia as i, Fa as a, Mi as o } from "/js/rules/regions.js";
import { Lt as s } from "/js/game/curves.js";
import { ja as c, Ui as l, uo as u, Xi as d, zi as f, Vi as p } from "/js/rules/regions.js";
import { gt as m, o as h, t as g } from "/js/game/curves.js";
import { n as _, t as v, u as y } from "/js/game/textures.js";
import { Q as b, v as x, $ as S } from "/js/game/curves.js";
import { n as C, t as w } from "/js/effects/projectiles.js";
import { i as ee, n as T, t as E, zoneScale } from "/js/effects/range.js";
import { a as D } from "/js/game/stream.js";
import { s as O, o as te } from "/js/game/indicator-shapes.js";
import { n as k, t as A } from "/js/game/visual-random.js";
import { i as j, n as M, r as N } from "/js/game/shader-mesh.js";
import { i as P } from "/js/effects/beam-shared.js";
import { t as F } from "/js/effects/target-center.js";
import { t as I } from "/js/rules/rule-visual.js";
import { i as L } from "/js/effects/shot-particles.js";
import { t as R } from "/js/rules/phase-rule.js";
import { n as z, r as B, t as V } from "/js/effects/aura-sphere-shared.js";
import { n as H, t as U } from "/js/effects/hoenn-grass-bug.js";
import { i as W, r as G } from "/js/effects/orb-shared.js";
var K = {
  carga: r.corto,
  radio: 16,
  velocidad: 560,
  alcance: 200,
  mano: 16,
  envuelve: .6,
  picaduras: [0, .3, .6],
  factor: 1 / 3,
  critico: s.alto,
  empuje: 6,
  contacto: `proyectil`
};

function q(zone) {
  return K.radio * zone + u.bodyRadius
}

function J(e, t) {
  let n = [];
  return K.picaduras.forEach((r, i) => {
    r > e + 1e-9 && r <= t + 1e-9 && n.push(i)
  }), n
}
var Y = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uEnvuelve;
uniform float uPower;
uniform float uAlpha;
uniform vec4 uColor;

${y}
${_}
${H}

// un bicho por celda: un punto que tiembla en su celda (su propio ruido), con brillo y halo de alas
float bichos(vec2 p, float t, float seed, out float alas) {
  vec2 c = floor(p);
  vec2 f = fract(p);
  float mejor = 0.0;
  alas = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 o = vec2(float(i), float(j));
      vec2 h = hash2(c + o + seed);
      if (h.x < 0.25) continue;
      vec2 pos = o + 0.5 + 0.38 * vec2(sin(t * (7.0 + 5.0 * h.x) + h.y * 6.28), cos(t * (8.0 + 4.0 * h.y) + h.x * 6.28));
      float d = length(f - pos);
      mejor = max(mejor, exp(-d * d * 150.0));
      alas = max(alas, exp(-d * d * 40.0) * (0.6 + 0.4 * sin(t * 90.0 + h.x * 40.0)));
    }
  }
  return mejor;
}

void main() {
  // p: en radios de la nube; x adelante del rumbo (en vuelo), y de costado
  vec2 p = vUV;
  float t = uTime;
  float e = clamp(uEnvuelve, 0.0, 1.0);
  float r = length(p);
  float ang = atan(p.y, p.x);
  // la forma: en vuelo, una nube estirada hacia atrás; envolviendo, un anillo hueco alrededor del cuerpo
  vec2 pv = vec2((p.x - 0.25) * (p.x > 0.25 ? 1.5 : 0.62), p.y * 1.05);
  float nv = fbm(p * 2.2 + vec2(t * 3.0, uSeed));
  float nube = 1.0 - smoothstep(0.45, 0.95, length(pv) + (nv - 0.5) * 0.45);
  float ne = fbm(vec2(ang * 1.5 + t * 2.0, r * 3.0 + uSeed));
  float anillo = (1.0 - smoothstep(0.18, 0.42, abs(r - 0.66) + (ne - 0.5) * 0.25)) * (1.0 - smoothstep(0.88, 1.0, r));
  float forma = mix(nube, anillo, e);
  // los bichos: en vuelo corren hacia adelante; envolviendo, orbitan (más rápido adentro)
  vec2 qv = p * 7.0 + vec2(-t * 9.0, 0.0);
  float giro = t * (4.5 - 2.0 * r);
  vec2 qe = vec2((ang + giro) * 4.2, r * 9.0);
  float alasV;
  float alasE;
  float bv = bichos(qv, t, uSeed, alasV);
  float be = bichos(qe, t, uSeed + 7.0, alasE);
  float b = mix(bv, be, e);
  float alas = mix(alasV, alasE, e);
  // cuántos bichos quedan sueltos en el borde (la nube se deshace en bichos, no en un borde liso)
  float suelto = smoothstep(0.0, 0.35, forma + 0.08);
  float aBicho = b * suelto * 0.95;
  float aAlas = alas * 0.3 * suelto;
  float aCalina = forma * 0.4 * (0.6 + 0.4 * nv);
  vec3 cBicho = mix(B_LIMA, B_NUCLEO, smoothstep(0.6, 1.0, b));
  vec3 cAlas = mix(B_CUERPO, B_NUCLEO, 0.35);
  vec3 cCalina = mix(B_HONDO, B_CUERPO, 0.35 + 0.3 * nv);
  vec3 rgb = cBicho * aBicho;
  float a = aBicho;
  rgb += cAlas * aAlas * (1.0 - a);
  a += aAlas * (1.0 - a);
  rgb += cCalina * aCalina * (1.0 - a);
  a += aCalina * (1.0 - a);
  float k = uPower * uAlpha * (1.0 - smoothstep(0.95, 1.0, max(abs(p.x), abs(p.y))));
  finalColor = vec4(rgb * k, clamp(a, 0.0, 1.0) * k) * uColor;
}
`,
  X = class extends M {
    constructor(e = Math.random() * 50) {
      super(j({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: Y,
        name: `attack-order-swarm`,
        grupo: `alAtaqueEnjambreUniforms`,
        uniforms: {
          uTime: N(0),
          uSeed: N(e),
          uEnvuelve: N(0),
          uPower: N(0),
          uAlpha: N(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > 0 && e.radio > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.radio,
        r = e.dirX * n,
        i = e.dirY * n,
        a = -e.dirY * n * e.achata,
        o = e.dirX * n * e.achata,
        s = (t, n) => [e.x + r * t + a * n, e.y + i * t + o * n];
      this.geometry.positions = new Float32Array([...s(-1, -1), ...s(1, -1), ...s(1, 1), ...s(-1, 1)]), this.geometry.uvs = new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), this.u.uTime = e.time, this.u.uEnvuelve = e.envuelve, this.u.uPower = e.power, this.u.uAlpha = e.alpha
    }
  },
  Z = {
    nube: 2.1,
    remolino: .95,
    abre: .12,
    dispersa: .35,
    llama: 110,
    acompanan: 60,
    picadura: 10,
    sacudida: 2.2,
    sacudidaUltima: 3.6
  },
  ne = class extends I {
    nube = this.pieza(new X);
    altura;
    tocoAt = -1;
    finAt = -1;
    ultimo = null;
    acc = {
      llama: 0,
      acompanan: 0
    };
    rumbo = {
      x: 1,
      y: 0,
      achata: 1
    };
    constructor(e, t) {
      super(e, t), this.altura = P(t.caster) * .8, e.fx.world.addChild(this.nube.mesh), this.caster.flashTint(U.lima, K.carga + .06)
    }
    alFase(e) {
      e.nombre === `toca` ? this.tocoAt = this.time : e.nombre === `pica` && e.a ? this.alPicar(e.a, (e.dano ?? 0) > 0) : e.nombre === `falla` ? this.ctx.fx.shake(.6, .05) : e.nombre === `ahogo` && this.ultimo ? this.bichosSueltos(this.ultimo, 10, 70, .3) : e.nombre === `fin` && (this.finAt = this.time, this.ultimo && this.bichosSueltos(this.ultimo, 24, 160, .5))
    }
    dibujar(e) {
      let t = this.regla,
        n = W(this.ctx.fx.camX, t.pos, K.radio * t.zone) * Z.nube;
      if (this.finAt >= 0) {
        let e = g((this.time - this.finAt) / Z.dispersa);
        if (this.ultimo && e < 1) {
          let t = this.ultimo,
            r = +(this.tocoAt >= 0);
          this.nube.draw({
            x: t.x,
            y: t.y,
            radio: this.radioActual(n) * (1 + .6 * e),
            dirX: r ? 1 : this.rumbo.x,
            dirY: r ? 0 : this.rumbo.y,
            achata: r ? .8 : this.rumbo.achata,
            envuelve: r,
            power: 1 - e,
            time: this.time,
            alpha: 1
          })
        } else this.nube.hide();
        return e >= 1
      }
      if (t.fase === `envuelve` && t.tocado) return this.dibujarEnvuelve(n, t.tocado);
      let r = G(this.ctx.fx.camX, t.pos, this.altura);
      if (this.ultimo = r, this.rumbo = this.dirEnPantalla(t.pos, t.dir), t.fase === `junta`) {
        let i = g(t.t / Math.max(.01, K.carga));
        return this.nube.draw({
          x: r.x,
          y: r.y,
          radio: n * (.3 + .7 * h(i)),
          dirX: this.rumbo.x,
          dirY: this.rumbo.y,
          achata: this.rumbo.achata,
          envuelve: 0,
          power: h(g(i * 2)),
          time: this.time,
          alpha: 1
        }), this.llamar(e, r, i), !1
      }
      return this.nube.draw({
        x: r.x,
        y: r.y,
        radio: n,
        dirX: this.rumbo.x,
        dirY: this.rumbo.y,
        achata: this.rumbo.achata,
        envuelve: 0,
        power: 1,
        time: this.time,
        alpha: 1
      }), this.nube.mesh.zIndex = 1e6, this.acompanar(e, r, n), !1
    }
    radioActual(e) {
      let t = this.regla.tocado;
      return this.tocoAt < 0 || !t || t.isRetired ? e : Math.max(e, P(t) * t.depthScale * Z.remolino)
    }
    dibujarEnvuelve(e, t) {
      let n = F(t);
      if (!n) return this.nube.hide(), !1;
      let r = n.pantalla;
      this.ultimo = r;
      let i = h(g((this.time - this.tocoAt) / Z.abre)),
        a = e + (this.radioActual(e) - e) * i;
      return this.nube.draw({
        x: r.x,
        y: r.y,
        radio: a,
        dirX: 1,
        dirY: 0,
        achata: .8,
        envuelve: i,
        power: 1,
        time: this.time,
        alpha: 1
      }), this.nube.mesh.zIndex = 1e6, !1
    }
    dirEnPantalla(e, t) {
      let n = this.ctx.fx.camX,
        r = c(e.x, e.z, n),
        i = c(e.x + t.x * 10, e.z + t.z * 10, n),
        a = i.sx - r.sx,
        o = i.sy - r.sy,
        s = Math.hypot(a, o);
      if (s < 1e-4) return {
        x: 1,
        y: 0,
        achata: .8
      };
      let l = Math.min(1, s / Math.max(1e-6, 10 * r.scale));
      return {
        x: a / s,
        y: o / s,
        achata: .6 + .4 * (1 - l)
      }
    }
    llamar(e, t, n) {
      this.acc.llama += e * Z.llama * (.5 + n);
      let r = t.scale;
      for (; this.acc.llama >= 1;) {
        --this.acc.llama;
        let e = A(0, Math.PI * 2),
          n = A(40, 80) * r * this.regla.zone,
          i = A(.16, .24);
        this.ctx.fx.particles.spawn({
          texture: v().spark,
          x: t.x + Math.cos(e) * n,
          y: t.y + Math.sin(e) * n * .65 - A(0, 20) * r,
          vx: -Math.cos(e) * n / i,
          vy: -Math.sin(e) * n * .65 / i,
          life: i,
          scaleFrom: .07 * r,
          scaleTo: .05 * r,
          alphaFrom: .3,
          alphaTo: 1,
          tint: k([U.lima, U.nucleo, U.cuerpo]),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: r
        })
      }
    }
    acompanar(e, t, n) {
      this.acc.acompanan += e * Z.acompanan;
      let r = t.scale;
      for (; this.acc.acompanan >= 1;) {
        --this.acc.acompanan;
        let e = A(0, Math.PI * 2),
          i = A(60, 140) * r;
        this.ctx.fx.particles.spawn({
          texture: v().spark,
          x: t.x + Math.cos(e) * n * .6,
          y: t.y + Math.sin(e) * n * .4,
          vx: Math.cos(e + 1.6) * i - this.rumbo.x * 40 * r,
          vy: Math.sin(e + 1.6) * i * .6 - this.rumbo.y * 40 * r,
          drag: 2.5,
          life: A(.16, .3),
          scaleFrom: .07 * r,
          scaleTo: .03 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: k([U.lima, U.nucleo, U.cuerpo]),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 1.8,
          depthScale: r
        })
      }
    }
    alPicar(e, t) {
      let n = F(e);
      if (!n) return;
      let r = n.pantalla,
        i = this.regla.te >= K.picaduras[K.picaduras.length - 1] - 1e-6;
      t && (e.flashTint(U.nucleo, .1), this.ctx.fx.shake(i ? Z.sacudidaUltima : Z.sacudida, i ? .14 : .07), L(this.ctx.fx, r.x + A(-6, 6) * r.scale, r.y + A(-6, 6) * r.scale, r.scale, {
        n: i ? 10 : 6,
        tinte: U.cuerpo,
        alfa: .5,
        tam: i ? .34 : .24,
        vel: i ? 110 : 70,
        vida: .3
      }), this.bichosSueltos(r, Z.picadura + (i ? 10 : 0), i ? 220 : 150, .3))
    }
    bichosSueltos(e, t, n, r) {
      let i = e.scale;
      for (let a = 0; a < t; a++) {
        let t = A(0, Math.PI * 2),
          a = A(.4, 1) * n * i;
        this.ctx.fx.particles.spawn({
          texture: v().spark,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * a,
          vy: Math.sin(t) * a * .7,
          drag: 2.6,
          life: A(r * .6, r),
          scaleFrom: .1 * i,
          scaleTo: .03 * i,
          alphaFrom: 1,
          alphaTo: 0,
          tint: k([U.lima, U.nucleo, U.cuerpo, U.hondo]),
          blend: `normal`,
          faceVelocity: !0,
          stretch: 2,
          depthScale: i
        })
      }
    }
  },
  re = class extends R {
    fase = `junta`;
    dir;
    pos;
    origen = {
      x: 0,
      z: 0
    };
    blanco = null;
    tocado = null;
    te = 0;
    picadas = 0;
    speed;
    alcance;
    info;
    lastAim;
    presupuesto = V.presupuesto;
    guiando = !0;
    constructor(e, t, n, r) {
      super(e, t, n), this.zone = zoneScale(t), this.speed = n.velocidad ?? K.velocidad, this.alcance = E(n) || K.alcance, this.dir = T(t.pos, r, d(t.direction)), this.lastAim = r, this.pos = this.mano(), this.info = {
        owner: t,
        move: n,
        pos: this.pos,
        vel: {
          x: 0,
          z: 0
        },
        radio: K.radio * this.zone
      }, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Special`, `Shoot`)
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `junta`:
          return this.updateJunta(e);
        case `vuelo`:
          return this.updateVuelo(e);
        case `envuelve`:
          return this.updateEnvuelve(e);
        case `fin`:
          return !0
      }
    }
    destroy() {
      C(this.ctx).delete(this.info), super.destroy()
    }
    mano() {
      return {
        x: this.caster.x + this.dir.x * K.mano,
        z: this.caster.z + this.dir.z * K.mano
      }
    }
    updateJunta(e) {
      if (this.cortadoEnElAviso || this.caster.isRetired) return this.emitirFase(`ahogo`, {
        en: this.pos
      }), this.terminar();
      let t = this.ctx.aimOf?.(this.caster) ?? this.lastAim;
      if (this.dir = D(this.dir, T(this.caster.pos, t, this.dir), 4 * e), this.lastAim = t, this.caster.faceTowardWorld({
          x: this.caster.x + this.dir.x * 50,
          z: this.caster.z + this.dir.z * 50
        }), this.pos = this.mano(), this.t < K.carga) return !1;
      this.fase = `vuelo`, this.t = 0, this.origen = {
        ...this.caster.pos
      };
      let n = b(this.ctx, this.caster).map(e => ({
        id: e,
        pos: e.pos,
        estado: e.estado
      }));
      return this.blanco = z(this.origen, this.dir, n, this.alcance)?.id ?? null, this.info.vel = {
        x: this.dir.x * this.speed,
        z: this.dir.z * this.speed
      }, C(this.ctx).add(this.info), this.caster.playOnce(`Shoot`, `Special`, `Attack`), this.liberar(), this.emitirFase(`vuelo`, {
        en: this.pos,
        ...this.blanco ? {
          a: this.blanco
        } : {}
      }), !1
    }
    updateVuelo(n) {
      if (!this.caster.isAlive) return this.disipar();
      let r = this.blanco;
      if (this.guiando && r && r.isAlive && !r.isRetired && r.estado !== `subsuelo`) {
        let e = B(this.pos, this.dir, r.pos, this.presupuesto, n);
        this.dir = e.dir, this.presupuesto = e.presupuesto, this.guiando = e.guiando
      }
      let o = {
          x: this.pos.x + this.dir.x * this.speed * n,
          z: this.pos.z + this.dir.z * this.speed * n
        },
        s = ee(this.origen, this.pos, o, this.alcance),
        c = e(t(this.ctx), this.pos, s.pos),
        l = this.primerChoque(this.pos, c.pos);
      return this.pos = l ? l.at : c.pos, this.info.pos = this.pos, this.info.vel = {
        x: this.dir.x * this.speed,
        z: this.dir.z * this.speed
      }, l ? this.envolver(l.r) : s.agotado || c.choco || i(t(this.ctx), this.pos, a.cuerpo) ? this.disipar() : !1
    }
    envolver(e) {
      return C(this.ctx).delete(this.info), this.fase = `envuelve`, this.tocado = e, this.te = 0, this.emitirFase(`toca`, {
        a: e,
        en: this.pos
      }), this.picar(0)
    }
    updateEnvuelve(e) {
      let t = this.tocado;
      if (!t || !t.isAlive || t.isRetired || !this.caster.isAlive) return this.terminar();
      this.pos = t.pos;
      let n = this.te;
      this.te += e;
      for (let e of J(n, this.te))
        if (this.picar(e)) return !0;
      return this.te >= K.envuelve && this.terminar()
    }
    picar(e) {
      let t = this.tocado;
      if (!t) return this.terminar();
      if (t.isInvulnerable || l(K.contacto, t.estado) === 0) this.emitirFase(`falla`, {
        a: t,
        en: t.pos
      });
      else {
        let e = x(this.ctx, this.caster, t, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: K.contacto,
          factor: K.factor,
          knockback: K.empuje,
          critico: K.critico
        }, t.pos);
        if (e?.bloqueado) return this.emitirFase(`disipa`, {
          en: t.pos
        }), this.terminar();
        e && e.dano > 0 && this.picadas++, this.emitirFase(`pica`, {
          a: t,
          en: t.pos,
          dano: e?.dano ?? 0
        })
      }
      return e >= K.picaduras.length - 1 && this.terminar()
    }
    disipar() {
      return C(this.ctx).delete(this.info), this.emitirFase(`disipa`, {
        en: this.pos
      }), this.terminar()
    }
    terminar() {
      return C(this.ctx).delete(this.info), this.fase !== `fin` && (this.fase = `fin`, this.emitirFase(`fin`, {
        en: this.pos
      })), this.liberar(), !0
    }
    primerChoque(e, t) {
      let n = null;
      for (let r of S(this.ctx, this.caster)) {
        if (r.isInvulnerable || l(K.contacto, r.estado) === 0) continue;
        let i = w(e, t, r.pos),
          a = {
            x: e.x + (t.x - e.x) * i,
            z: e.z + (t.z - e.z) * i
          };
        f(a, r.pos) <= q(this.zone) + p(r) && (!n || i < n.k) && (n = {
          r,
          at: a,
          k: i
        })
      }
      return n
    }
  };

function Q(e, t, n, r, i) {
  let a = new re(e, t, n, r);
  return i?.(a), m(e).add(a), !0
}
var ie = {
  ...n,
  cast: (e, t, n, r) => Q(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= E(e) * .9,
    alcanzaAire: !0
  }
};

function $(e, t, n, r) {
  let i = b(e, t).map(e => ({
    id: e,
    pos: e.pos,
    estado: e.estado
  }));
  return z(t.pos, n, i, r)?.id ?? null
}
var ae = {
  ...ie,
  cast: (e, t, n, r) => Q(e, t, n, r, t => e.fx.add(new ne(e, t))),
  indicator: {
    draw(e, {
      ctx: n,
      caster: r,
      move: i,
      toCursor: a
    }) {
      let s = E(i);
      e.arrow(r.pos, a, o(r.pos, a, s, t(n)), te(K.radio * zoneScale(r)));
      let c = $(n, r, a, s);
      c && e.target(c.pos, a, u.bodyRadius * 1.3, {
        gap: 0,
        fill: .26
      })
    },
    wouldHit(e) {
      let n = E(e.move),
        r = $(e.ctx, e.caster, e.toCursor, n);
      return r && !r.isInvulnerable ? !0 : O(e, K.contacto, e.caster.pos, e.toCursor, o(e.caster.pos, e.toCursor, n, t(e.ctx)), () => q(zoneScale(e.caster)))
    }
  }
};
export {
  ae as
  default
};
