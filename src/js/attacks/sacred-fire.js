/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
import {
  Pi as e,
  Ri as t,
  Ta as n,
  j as r,
  ja as i,
  zi as a
} from "/js/rules/regions.js";
import {
  $ as o,
  Gt as s,
  f as c,
  gt as l,
  ht as u,
  l as d,
  o as f,
  t as p,
  v as m,
  vt as h,
  yt as g
} from "/js/game/curves.js";
import {
  _,
  f as v,
  t as y,
  u as b
} from "/js/game/textures.js";
import {
  n as x
} from "/js/engine/canvas-renderer.js";
import {
  m as S,
  v as C,
  y as w
} from "/js/game/index.js";
import {
  t as T
} from "/js/game/floor-shapes.js";
import {
  l as E
} from "/js/rules/rules.js";
import {
  n as D,
  t as O
} from "/js/game/visual-random.js";
import {
  n as k
} from "/js/game/water-puddle.js";
import {
  n as A,
  r as j
} from "/js/game/shader-mesh.js";
import {
  i as M
} from "/js/effects/beam-shared.js";
import {
  n as N
} from "/js/effects/landing.js";
var P = {
  carga: e.corto,
  corre: .2,
  brota: .08,
  arde: .62,
  alcance: 220,
  empuje: 28,
  aturde: .22
};
P.carga + P.corre + P.brota;
var F = class {
    id = u();
    caster;
    move;
    target;
    radio;
    origen;
    fase = `carga`;
    t = 0;
    golpesAlBrotar = 0;
    golpeados = new Set;
    cortada = !1;
    ctx;
    hitsAtStart;
    soltado = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.target = r, this.origen = {
        ...t.pos
      }, this.radio = n.radio ?? 46, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Charge`, `Shoot`, `Attack`), w(e).add(this)
    }
    get faltaParaBrotar() {
      return this.fase === `carga` ? P.carga - this.t + P.corre + P.brota : this.fase === `corre` ? P.corre - this.t + P.brota : this.fase === `brota` ? P.brota - this.t : 0
    }
    amenazaPara(e, n = 0) {
      if (this.fase === `fin` || this.golpeados.has(e) || !o(this.ctx, this.caster).includes(e)) return null;
      let r = C(this.target, this.radio + n, e.pos, t(this.origen, this.target));
      return r ? {
        salidas: r,
        falta: Math.max(0, this.faltaParaBrotar)
      } : null
    }
    update(e) {
      if (!this.caster.isAlive && this.fase === `carga`) return this.cortada = !0, this.terminar();
      switch (this.t += e, this.fase) {
        case `carga`:
          return S(this.caster, this.hitsAtStart, this.t - e, P.carga) ? (this.cortada = !0, this.terminar()) : (d(this.t, 0, P.carga) >= 1 && (this.origen = {
            ...this.caster.pos
          }, this.entrar(`corre`), this.caster.playOnce(`Shoot`, `Attack`), g(this.ctx, this.evento(`corre`))), !1);
        case `corre`:
          return d(this.t, 0, P.corre) >= 1 && this.entrar(`brota`), !1;
        case `brota`:
          return d(this.t, 0, P.brota) >= 1 && this.brotar(), !1;
        case `arde`:
          return this.pegarALosQueEntran(), d(this.t, 0, P.arde) >= 1 && (g(this.ctx, this.evento(`fin`)), this.terminar());
        case `fin`:
          return !0
      }
    }
    destroy() {
      w(this.ctx).delete(this), this.soltar()
    }
    entrar(e) {
      this.fase = e, this.t = 0
    }
    brotar() {
      this.entrar(`arde`), this.soltar();
      let e = this.golpeados.size;
      this.pegarALosQueEntran(), this.golpesAlBrotar = this.golpeados.size - e, g(this.ctx, this.evento(`golpe`))
    }
    pegarALosQueEntran() {
      for (let e of o(this.ctx, this.caster)) {
        if (this.golpeados.has(e) || a(this.target, e.pos) > this.radio) continue;
        let t = m(this.ctx, this.caster, e, {
          moveId: this.move.id,
          poder: this.move.poder,
          clase: this.move.clase,
          tipo: this.move.tipo,
          contacto: `emerger`,
          knockback: P.empuje,
          stun: P.aturde
        }, this.target);
        t && (this.golpeados.add(e), t.dano > 0 && n(this.move.quemar ?? 0, s(this.ctx).siguiente) && c(this.ctx, e))
      }
    }
    evento(e) {
      return {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t
      }
    }
    terminar() {
      return this.fase = `fin`, this.soltar(), !0
    }
    soltar() {
      this.soltado || (this.soltado = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
  },
  I = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uRise;   // 0..1: hasta dónde subió la columna
uniform float uFade;   // 0..1: se apaga (las lenguas se despegan y se afinan)
uniform float uFront;  // 1: la malla de adelante (solo la pared, tenue)
uniform float uAlpha;
uniform float uPie;    // lo que baja el borde de adelante de la elipse del piso, en altos de la columna
uniform float uWide;   // medio ancho del quad en radios (sobra para que el borde se deshaga con ruido)
uniform vec4 uColor;

const vec3 BLANCO = vec3(0.90, 0.96, 1.00);
const vec3 AZUL = vec3(0.36, 0.70, 1.00);
const vec3 INDIGO = vec3(0.54, 0.38, 1.00);
const vec3 VIOLETA = vec3(0.78, 0.32, 1.00);

${b}

float fbm(vec2 p) {
  return noise(p) * 0.5 + noise(p * 2.03 + 1.7) * 0.3 + noise(p * 4.1 + 5.3) * 0.2;
}

void main() {
  float x = vUV.x * uWide;    // en radios del área: ±1 es el borde que pega
  // alto sobre el piso de adelante: el pie sigue el arco de la elipse del suelo (nunca una línea recta)
  float Y = vUV.y * (1.0 + uPie) - uPie;
  float y = Y + uPie * sqrt(max(0.0, 1.0 - x * x));
  float t = uTime;
  float rise = clamp(uRise, 0.0, 1.0);
  float fade = clamp(uFade, 0.0, 1.0);
  // el fuego sube: dominio deformado que corre hacia arriba, más rápido arriba
  vec2 q = vec2(x * 2.2, y * 3.0 - t * 3.2) + uSeed;
  vec2 w = vec2(fbm(q), fbm(q + vec2(4.1, 2.7))) - 0.5;
  float n = fbm(vec2(x * 3.4 + w.x * 1.6, y * 4.2 - t * 6.5 + w.y * 1.8) + uSeed);
  // perfil a lo ancho: cilindro hueco (denso a los costados, ralo al medio) que se cierra suave en el borde
  float ax = abs(x + (w.x) * 0.25 * y) + (n - 0.5) * 0.3;
  float pared = smoothstep(0.15, 0.72, ax) * (1.0 - smoothstep(0.8, 1.1, ax));
  float relleno = mix(0.45, 1.0, pared);
  float borde = 1.0 - smoothstep(0.66, 1.12, ax);
  // a lo alto: denso abajo, lenguas que se despegan arriba; la cima sube con uRise
  float top = rise * (0.9 + 0.1 * noise(vec2(x * 3.0, t * 2.0 + uSeed)));
  float umbral = mix(0.18, 0.72, y / max(top, 0.05)) + fade * 0.45;
  float fuego = smoothstep(umbral, umbral + 0.22, n) * borde * relleno;
  fuego *= 1.0 - smoothstep(top - 0.12, top, y);
  // en el pie el fuego es más denso (sale del piso)
  fuego = max(fuego, (1.0 - smoothstep(0.0, 0.14, y)) * borde * smoothstep(0.35, 0.7, n + 0.2) * 0.85 * (1.0 - fade) * step(0.001, rise));
  // el pie se deshace en el piso con ruido (sin contorno)
  fuego *= smoothstep(-0.03, 0.04, y + (n - 0.5) * 0.06);
  // temperatura: lo más denso es blanco azulado; el resto azul, índigo y violeta en lo frío
  float temp = clamp(fuego * (1.15 - 0.45 * y) + (n - 0.5) * 0.3, 0.0, 1.0);
  vec3 col = mix(VIOLETA, INDIGO, smoothstep(0.1, 0.4, temp));
  col = mix(col, AZUL, smoothstep(0.35, 0.65, temp));
  col = mix(col, BLANCO, smoothstep(0.78, 0.96, temp) * (1.0 - uFront * 0.6));
  // motas de luz blanca azulada que suben por adentro
  vec2 mq = vec2(x * 6.0, y * 9.0 - t * 5.0);
  vec2 mc = floor(mq);
  float mh = hash(mc + uSeed);
  float md = length(fract(mq) - 0.5 - 0.3 * (hash2(mc) - 0.5));
  float mota = step(0.93, mh) * (1.0 - smoothstep(0.0, 0.14, md)) * borde * step(y, top);
  col = mix(col, BLANCO, mota * 0.8);
  // lo frío se vuelve transparente; la malla de adelante es solo la pared y tenue
  float a = smoothstep(0.08, 0.5, fuego) * (0.55 + 0.45 * temp);
  a = max(a, mota * 0.7);
  a *= mix(1.0, 0.42 * smoothstep(0.35, 0.85, ax), uFront);
  a *= uAlpha * (1.0 - 0.5 * fade);
  finalColor = vec4(col * a, a) * uColor;
}
`,
  L = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uR;      // el radio del área en unidades de la grilla (la grilla es un poco más grande)
uniform float uWarn;   // 0..1: el aviso (calor azul que se junta en el borde)
uniform float uBurn;   // 0..1: arde
uniform float uChar;   // 0..1: queda el carbón
uniform float uHeat;   // 0..1: cuánto arden las brasas del carbón
uniform float uFade;   // 0..1: el carbón se va en manchas
uniform vec4 uColor;

const vec3 AZUL = vec3(0.40, 0.70, 1.00);
const vec3 BLANCO = vec3(0.86, 0.94, 1.00);
const vec3 INDIGO = vec3(0.60, 0.36, 1.00);
const vec3 SOOT = vec3(0.10, 0.09, 0.09);
const vec3 ASH = vec3(0.34, 0.32, 0.30);
const vec3 EMBER = vec3(0.56, 0.42, 1.00);

${b}

float fbm(vec2 p) {
  return noise(p) * 0.55 + noise(p * 2.1 + 3.7) * 0.3 + noise(p * 4.3 + 9.1) * 0.15;
}

void main() {
  vec2 p = vUV;
  float r = length(p) / uR;   // 1 = el borde del radio que pega
  float th = atan(p.y, p.x);
  float t = uTime;
  float n = fbm(p * 3.2 + uSeed + vec2(0.0, t * 0.6));
  vec3 rgb = vec3(0.0);
  float a = 0.0;

  // aviso: calor azul que tiembla, más denso en el borde real (marca lo que pega) y tenue adentro
  if (uWarn > 0.0) {
    float tiembla = noise(vec2(th * 5.0 + t * 3.0, t * 4.0 + uSeed));
    float rim = exp(-pow((r - 1.0) / 0.09, 2.0)) * (0.6 + 0.4 * tiembla);
    float dentro = (1.0 - smoothstep(0.85, 1.02, r)) * (0.18 + 0.2 * n);
    float w = clamp(rim * 0.85 + dentro, 0.0, 1.0) * uWarn;
    rgb += mix(INDIGO, AZUL, 0.5 + 0.5 * tiembla) * w;
    a += w;
  }
  // arde: fuego azul y violeta sobre el piso, con borde que lame hacia afuera
  if (uBurn > 0.0) {
    float lame = r + (n - 0.5) * 0.35;
    float b = (1.0 - smoothstep(0.75, 1.05, lame)) * uBurn;
    float temp = clamp(0.4 + (n - 0.4) * 1.2 - r * 0.3, 0.0, 1.0);
    vec3 c = mix(INDIGO, AZUL, smoothstep(0.2, 0.6, temp));
    c = mix(c, BLANCO, smoothstep(0.75, 0.95, temp) * 0.6);
    rgb = rgb * (1.0 - b) + c * b;
    a = a * (1.0 - b) + b * 0.92;
  }
  // carbón: hollín neutro con borde de ceniza y brasas que se enfrían; se va en manchas
  if (uChar > 0.0) {
    float lame = r + (fbm(p * 2.4 + uSeed * 1.3) - 0.5) * 0.4;
    float mancha = 1.0 - smoothstep(0.7, 1.0, lame);
    float ceniza = smoothstep(0.55, 0.95, lame) * mancha;
    float grano = fbm(p * 14.0 + uSeed);
    float queda = smoothstep(uFade, uFade + 0.2, fbm(p * 5.0 + uSeed * 2.1) + 0.15 * (1.0 - r));
    float c = mancha * queda * uChar * 0.85;
    vec3 carbon = mix(SOOT, ASH, ceniza * 0.8 + grano * 0.15);
    float brasa = smoothstep(0.72, 0.9, grano) * (1.0 - smoothstep(0.6, 0.95, lame)) * uHeat;
    carbon = mix(carbon, EMBER, brasa);
    rgb = rgb * (1.0 - c) + carbon * c;
    a = a * (1.0 - c) + c;
  }
  a = clamp(a, 0.0, 1.0);
  finalColor = vec4(rgb, a) * uColor;
}
`,
  R = 1.18,
  z = class extends A {
    constructor(e, t) {
      super(new _({
        positions: new Float32Array(8),
        uvs: new Float32Array([-1, 1, 1, 1, 1, 0, -1, 0]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: I,
        name: `sacred-fire-column`,
        grupo: `sacredColumnUniforms`,
        uniforms: {
          uTime: j(0),
          uSeed: j(t),
          uRise: j(0),
          uFade: j(0),
          uFront: j(+!!e),
          uAlpha: j(1),
          uPie: j(0),
          uWide: j(R)
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.rise > 0 && e.alto > 1;
      if (this.mesh.visible = t, !t) return;
      let n = e.ancho * R,
        r = e.y + e.pie;
      this.geometry.positions = new Float32Array([e.x - n, e.y - e.alto, e.x + n, e.y - e.alto, e.x + n, r, e.x - n, r]);
      let i = this.u;
      i.uPie = e.pie / e.alto, i.uTime = e.time, i.uRise = e.rise, i.uFade = e.fade, i.uAlpha = e.alpha
    }
  },
  B = 1.35,
  V = 14,
  H = class extends A {
    constructor(e) {
      let t = k({
        x: 0,
        z: 0
      }, 1, 0, V);
      super(new _({
        positions: t.positions,
        uvs: t.uvs,
        indices: t.indices
      }), {
        fragment: L,
        name: `sacred-fire-floor`,
        grupo: `sacredFloorUniforms`,
        uniforms: {
          uTime: j(0),
          uSeed: j(e),
          uR: j(1 / B),
          uWarn: j(0),
          uBurn: j(0),
          uChar: j(0),
          uHeat: j(0),
          uFade: j(0)
        }
      })
    }
    draw(e, t, n, r, i) {
      let a = i.warn > 0 || i.burn > 0 || i.char > 0 && i.fade < 1;
      if (this.mesh.visible = a, !a) return;
      let o = k(e, t * B, n, V);
      this.geometry.positions = o.positions;
      let s = this.u;
      s.uTime = r, s.uWarn = i.warn, s.uBurn = i.burn, s.uChar = i.char, s.uHeat = i.heat, s.uFade = i.fade
    }
  },
  U = {
    nucleo: 14478591,
    blanco: 15923199,
    azul: 5941503,
    indigo: 7628543,
    violeta: 11555061,
    hollin: 1841689,
    humo: 3814192,
    humoOscuro: 2235675
  },
  W = {
    altoEnCuerpos: 3.6,
    altoMin: 150,
    margenArriba: 16,
    sube: .12,
    apaga: .28,
    enfria: .6,
    quieto: .9,
    seVa: 1.4,
    huella: 5,
    cadaHuella: 9,
    huellaSeVa: 1.6,
    brasasCarga: 46,
    brasasArde: 90,
    brasasCarbon: 26,
    chispas: 22,
    humo: 14,
    estallido: 90,
    aro: 28,
    calor: .6
  },
  G = class {
    ctx;
    regla;
    semilla = Math.random() * 50;
    atras = new z(!1, this.semilla);
    adelante = new z(!0, this.semilla);
    piso = new H(this.semilla);
    huellas = new x;
    marcas = [];
    soltarOyente;
    time = 0;
    corrioEn = -1;
    brotoEn = -1;
    finEn = -1;
    recorrido = 0;
    acc = 0;
    accBrasas = 0;
    accChispas = 0;
    accHumo = 0;
    cortada = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, e.fx.floor.addChild(this.piso.mesh, this.huellas), e.fx.behind.addChild(this.atras.mesh), e.fx.world.addChild(this.adelante.mesh), this.soltarOyente = h(e).escuchar(e => this.alEvento(e))
    }
    update(e) {
      if (this.time += e, this.cortada || this.regla.cortada && this.brotoEn < 0) return this.apagarCortada();
      let t = this.regla.fase;
      return t === `carga` ? this.cargando(e) : t === `corre` && this.corriendo(e), this.dibujarColumna(e), this.dibujarPiso(), this.dibujarHuellas(), this.brasasDelCarbon(e), this.finEn < 0 ? !1 : this.time - this.finEn >= Math.max(W.apaga, W.quieto + W.seVa) && this.time - this.corrioEn >= W.huellaSeVa
    }
    destroy() {
      this.ctx.fx.heat.set(this, null), this.soltarOyente(), this.atras.destroy(), this.adelante.destroy(), this.piso.destroy(), this.huellas.destroy()
    }
    alEvento(e) {
      e.tipo === `fase` && e.proceso === this.regla.id && (e.nombre === `corre` ? this.corrioEn = this.time : e.nombre === `golpe` ? this.alBrotar() : e.nombre === `fin` && (this.finEn = this.time))
    }
    cargando(e) {
      let t = this.regla.caster,
        n = t.depthScale || 1,
        r = t.feetScreenPoint,
        i = M(t) * n,
        a = p(this.regla.t / P.carga),
        o = y();
      for (this.acc += e * 60; this.acc >= 1;) --this.acc, this.lengua(r.x + O(-.45, .45) * i, r.y - O(0, .4) * i, n, .8 + .4 * a);
      for (this.accBrasas += e * W.brasasCarga * (.5 + a); this.accBrasas >= 1;) {
        --this.accBrasas;
        let e = O(0, Math.PI * 2),
          t = O(.7, 1.2) * i,
          a = O(.22, .32),
          s = r.y - i * .45;
        this.ctx.fx.particles.spawn({
          texture: o.disc,
          x: r.x + Math.cos(e) * t,
          y: s + Math.sin(e) * t * .7,
          vx: -Math.cos(e) * t / a,
          vy: -Math.sin(e) * t * .7 / a,
          life: a,
          scaleFrom: .035 * n,
          scaleTo: .015 * n,
          alphaFrom: .4,
          alphaTo: 1,
          tint: D([U.nucleo, U.azul, U.azul]),
          blend: `add`,
          depthScale: n
        }), this.brasa(r.x + O(-.5, .5) * i, r.y - O(0, .6) * i, n, .8)
      }
      this.chispa(e, r.x, r.y - i * .5, i * .7, i * .6, n, .5 + a)
    }
    corriendo(e) {
      let t = this.regla.origen,
        n = this.regla.target,
        r = f(p(this.regla.t / P.corre)),
        a = Math.hypot(n.x - t.x, n.z - t.z),
        o = {
          x: t.x + (n.x - t.x) * r,
          z: t.z + (n.z - t.z) * r
        },
        s = i(o.x, o.z, this.ctx.fx.camX);
      for (this.acc += e * 140; this.acc >= 1;) --this.acc, this.lengua(s.sx + O(-6, 6) * s.scale, s.sy - O(0, 4) * s.scale, s.scale, 1.1), O(0, 1) < .5 && this.brasa(s.sx + O(-8, 8) * s.scale, s.sy - O(0, 6) * s.scale, s.scale, 1);
      let c = a * r;
      for (; this.recorrido + W.cadaHuella <= c;) {
        this.recorrido += W.cadaHuella;
        let e = a > 0 ? this.recorrido / a : 1;
        this.marcas.push({
          en: {
            x: t.x + (n.x - t.x) * e + O(-3, 3),
            z: t.z + (n.z - t.z) * e + O(-3, 3)
          },
          r: W.huella * O(.7, 1.3),
          t: this.time
        })
      }
    }
    alBrotar() {
      this.brotoEn = this.time;
      let e = this.ctx.fx;
      e.shake(7, .28), e.flash(14083327, .2, .16);
      let t = i(this.regla.target.x, this.regla.target.z, e.camX),
        n = t.scale,
        r = this.regla.radio,
        a = y();
      e.particles.spawn({
        texture: a.glow,
        x: t.sx,
        y: t.sy - 130 * n,
        vy: -260 * n,
        life: .22,
        scaleFrom: .8 * n,
        scaleTo: .5 * n,
        alphaFrom: .8,
        alphaTo: 0,
        tint: U.nucleo,
        blend: `add`,
        stretch: 3.2,
        rotation: -Math.PI / 2,
        depthScale: n
      }), e.particles.burst(W.estallido, () => {
        let e = -Math.PI / 2 + O(-1.1, 1.1),
          i = O(160, 460) * n;
        return {
          texture: a.disc,
          x: t.sx + O(-r, r) * .8 * n,
          y: t.sy - O(0, 30) * n,
          vx: Math.cos(e) * i * .55,
          vy: Math.sin(e) * i,
          gravity: -70 * n,
          drag: 1.3,
          life: O(.6, 1.2),
          scaleFrom: O(.025, .05) * n,
          scaleTo: .008 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: D([U.blanco, U.nucleo, U.azul, U.azul, U.indigo]),
          blend: `add`,
          depthScale: n
        }
      });
      for (let i = 0; i < W.aro; i++) {
        let o = i / W.aro * Math.PI * 2 + O(-.08, .08),
          s = O(90, 150) * n;
        e.particles.spawn({
          texture: a.glow,
          x: t.sx + Math.cos(o) * r * .9 * n,
          y: t.sy + Math.sin(o) * r * .45 * n,
          vx: Math.cos(o) * s,
          vy: Math.sin(o) * s * .5 - O(40, 90) * n,
          gravity: -50 * n,
          drag: 2.2,
          life: O(.3, .45),
          scaleFrom: O(.2, .28) * n,
          scaleTo: .05 * n,
          alphaFrom: .95,
          alphaTo: 0,
          tint: D([U.azul, U.indigo, U.azul]),
          blend: `normal`,
          stretch: 1.7,
          rotation: -Math.PI / 2,
          depthScale: n
        })
      }
      for (let i = 0; i < 14; i++) {
        let o = i / 14 * Math.PI * 2;
        e.smoke.spawn({
          texture: a.puff,
          x: t.sx + Math.cos(o) * r * .9 * n,
          y: t.sy + Math.sin(o) * r * .45 * n,
          vx: Math.cos(o) * 60 * n,
          vy: -O(40, 80) * n,
          drag: 1.3,
          life: O(.9, 1.4),
          scaleFrom: .45 * n,
          scaleTo: 1.3 * n,
          alphaFrom: .4,
          alphaTo: 0,
          tint: D([U.humo, U.humoOscuro]),
          rotation: O(0, 6.28),
          rotationSpeed: O(-.8, .8),
          depthScale: n
        })
      }
    }
    apagarCortada() {
      if (!this.cortada) {
        this.cortada = !0;
        let e = this.regla.caster,
          t = e.depthScale || 1,
          n = e.bodyScreenPoint;
        for (let e = 0; e < 10; e++) this.lengua(n.x + O(-10, 10) * t, n.y + O(-8, 8) * t, t, .6)
      }
      return this.atras.hide(), this.adelante.hide(), this.piso.hide(), !0
    }
    dibujarColumna(e) {
      if (this.brotoEn < 0) {
        this.atras.hide(), this.adelante.hide();
        return
      }
      let t = this.time - this.brotoEn,
        n = this.finEn < 0 ? 0 : p((this.time - this.finEn) / W.apaga);
      if (n >= 1) {
        this.atras.hide(), this.adelante.hide(), this.ctx.fx.heat.set(this, null);
        return
      }
      let r = this.ctx.fx,
        a = i(this.regla.target.x, this.regla.target.z, r.camX),
        o = a.scale,
        s = [...this.regla.golpeados][0],
        c = s ? M(s) * (s.depthScale || 1) : 0,
        l = Math.min(Math.max(W.altoMin * o, c * W.altoEnCuerpos), a.sy - W.margenArriba),
        u = f(p(t / W.sube)),
        d = Math.max(0, i(this.regla.target.x, this.regla.target.z - this.regla.radio, r.camX).sy - a.sy),
        m = {
          x: a.sx,
          y: a.sy + 4 * o,
          ancho: this.regla.radio * o,
          alto: l,
          pie: d,
          time: this.time,
          rise: u,
          fade: n,
          alpha: 1
        };
      for (this.atras.draw(m), this.adelante.draw(m), this.acc += e * 50 * (1 - n); this.acc >= 1;) {
        --this.acc;
        let e = O(0, 1) < .5 ? -1 : 1;
        this.lengua(a.sx + e * O(.5, 1) * this.regla.radio * o, a.sy - O(0, .85) * l * u, o, 1)
      }
      let h = 1 - n,
        g = this.regla.radio * o;
      for (this.accBrasas += e * W.brasasArde * h; this.accBrasas >= 1;) {
        --this.accBrasas;
        let e = O(0, 1) < .5 ? -1 : 1;
        this.brasa(a.sx + e * O(.4, 1.05) * g, a.sy - O(0, .9) * l * u, o, 1.3)
      }
      this.chispa(e * h, a.sx, a.sy - l * .5 * u, g * 1.2, l * .5 * u, o, 1), this.humoDeLaPunta(e * h, a.sx, a.sy - l * u, g, o), this.publicarCalor(a.sx, a.sy, a.sy - l * u, g, W.calor * h), n === 0 && r.shake(1, .05)
    }
    dibujarPiso() {
      let e = this.regla.fase,
        t = e === `carga` ? p(this.regla.t / P.carga) * .75 : e === `corre` || e === `brota` ? .8 + .2 * Math.sin(this.time * 30) : 0,
        n = this.brotoEn >= 0 && this.finEn < 0,
        r = this.finEn >= 0 ? this.time - this.finEn : -1,
        i = n ? 1 : r >= 0 ? p(1 - r / W.apaga) : 0,
        a = +(this.brotoEn >= 0),
        o = r < 0 ? 1 : Math.exp(-r / W.enfria),
        s = r < W.quieto ? 0 : p((r - W.quieto) / W.seVa);
      this.piso.draw(this.regla.target, this.regla.radio, this.ctx.fx.camX, this.time, {
        warn: t,
        burn: i,
        char: a,
        heat: o,
        fade: s
      })
    }
    dibujarHuellas() {
      let e = this.huellas;
      e.clear();
      let t = this.ctx.fx.camX;
      for (let n of this.marcas) {
        let r = (this.time - n.t) / W.huellaSeVa;
        r >= 1 || (T(e, n.en, n.r, t, U.hollin, .55 * (1 - r * r)), r < .3 && T(e, n.en, n.r * .45, t, U.indigo, .6 * (1 - r / .3)))
      }
    }
    brasasDelCarbon(e) {
      if (this.finEn < 0) return;
      let t = Math.exp(-(this.time - this.finEn) / W.enfria);
      if (t < .05) return;
      let n = i(this.regla.target.x, this.regla.target.z, this.ctx.fx.camX),
        r = n.scale;
      for (this.accBrasas += e * W.brasasCarbon * t; this.accBrasas >= 1;) {
        --this.accBrasas;
        let e = O(0, Math.PI * 2),
          t = Math.sqrt(O(0, 1)) * this.regla.radio * r;
        this.brasa(n.sx + Math.cos(e) * t, n.sy + Math.sin(e) * t * .5, r, .8)
      }
    }
    humoDeLaPunta(e, t, n, r, i) {
      for (this.accHumo += e * W.humo; this.accHumo >= 1;) --this.accHumo, this.ctx.fx.smoke.spawn({
        texture: y().puff,
        x: t + O(-.8, .8) * r,
        y: n + O(0, .2) * r,
        vx: O(-20, 20) * i,
        vy: -O(50, 90) * i,
        drag: .8,
        life: O(1, 1.5),
        scaleFrom: .4 * i,
        scaleTo: 1.2 * i,
        alphaFrom: .32,
        alphaTo: 0,
        tint: D([U.humo, U.humoOscuro]),
        rotation: O(0, 6.28),
        rotationSpeed: O(-.6, .6),
        depthScale: i
      })
    }
    publicarCalor(e, t, n, r, i) {
      if (i <= 0) {
        this.ctx.fx.heat.set(this, null);
        return
      }
      let a = this.adelante.mesh,
        o = a.toGlobal({
          x: e,
          y: t
        }),
        s = a.toGlobal({
          x: e,
          y: n
        }),
        c = a.toGlobal({
          x: e + 100,
          y: t
        }),
        l = Math.hypot(c.x - o.x, c.y - o.y) / 100 || 1;
      this.ctx.fx.heat.set(this, {
        ax: o.x,
        ay: o.y,
        bx: s.x,
        by: s.y,
        ra: r * l,
        rb: r * 1.3 * l,
        strength: i
      })
    }
    brasa(e, t, n, r) {
      this.ctx.fx.particles.spawn({
        texture: y().disc,
        x: e,
        y: t,
        vx: O(-30, 30) * n,
        vy: -O(60, 150) * n * r,
        gravity: -50 * n,
        drag: .9,
        life: O(.6, 1.1),
        scaleFrom: O(.018, .034) * n,
        scaleTo: .006 * n,
        alphaFrom: 1,
        alphaTo: 0,
        tint: D([U.blanco, U.nucleo, U.azul, U.azul, U.indigo]),
        blend: `add`,
        depthScale: n
      })
    }
    chispa(e, t, n, r, i, a, o) {
      for (this.accChispas += e * W.chispas * o; this.accChispas >= 1;) {
        --this.accChispas;
        let e = O(0, Math.PI * 2),
          o = Math.sqrt(O(.2, 1));
        this.ctx.fx.particles.spawn({
          texture: y().spark,
          x: t + Math.cos(e) * o * r,
          y: n + Math.sin(e) * o * i,
          vy: -O(10, 40) * a,
          life: O(.25, .45),
          scaleFrom: O(.12, .2) * a,
          scaleTo: .02 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: D([U.blanco, U.nucleo]),
          blend: `add`,
          rotation: O(0, .8),
          rotationSpeed: O(-3, 3),
          depthScale: a
        })
      }
    }
    lengua(e, t, n, r) {
      let i = this.ctx.fx,
        a = y(),
        o = O(.3, .5);
      i.particles.spawn({
        texture: a.glow,
        x: e,
        y: t,
        vx: O(-15, 15) * n,
        vy: -O(60, 130) * n,
        gravity: -40 * n,
        drag: 1.2,
        life: o,
        scaleFrom: O(.16, .24) * n * r,
        scaleTo: .04 * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: D([U.azul, U.indigo, U.violeta, U.violeta]),
        blend: `normal`,
        stretch: 1.8,
        rotation: -Math.PI / 2,
        depthScale: n
      }), O(0, 1) < .4 && i.particles.spawn({
        texture: a.glow,
        x: e,
        y: t,
        vx: 0,
        vy: -O(80, 140) * n,
        drag: 1,
        life: o * .7,
        scaleFrom: .07 * n * r,
        scaleTo: .02 * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: U.nucleo,
        blend: `add`,
        stretch: 1.6,
        rotation: -Math.PI / 2,
        depthScale: n
      })
    }
  };

function K(e, t, n, r, i) {
  let a = new F(e, t, n, E(e, t, r, n.alcance ?? P.alcance));
  return i?.(a), l(e).add(a), !0
}
var q = {
  ...r,
  cast: (e, t, n, r) => K(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= v(e) * .85
  },
  cast: (e, t, n, r) => K(e, t, n, r, t => e.fx.add(new G(e, t))),
  indicator: N(`emerger`, 46, v)
};
export {
  q as
  default
};
