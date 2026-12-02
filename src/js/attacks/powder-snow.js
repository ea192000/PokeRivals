import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  Br as n,
  O as r,
  Pi as i,
  Ta as a,
  Ui as o,
  Xi as s,
  ja as c,
  uo as l,
  zi as u
} from "/js/rules/regions.js";
import {
  $ as d,
  Gt as f,
  _ as p,
  gt as m,
  ht as h,
  l as g,
  v as _,
  yt as v
} from "/js/game/curves.js";
import {
  _ as y,
  d as b,
  g as x,
  o as S,
  p as C,
  t as w,
  u as T
} from "/js/game/textures.js";
import {
  g as E,
  h as D,
  y as O
} from "/js/game/index.js";
import {
  l as k
} from "/js/game/indicator-shapes.js";
import {
  t as A
} from "/js/game/visual-random.js";
import {
  i as j,
  o as M,
  t as N
} from "/js/game/ice-shards.js";
import {
  n as P
} from "/js/effects/flamethrower-shared.js";
import {
  t as F
} from "/js/rules/rule-visual.js";
import {
  t as I
} from "/js/effects/axis-quad.js";
var L = {
    carga: i.instantaneo,
    inicio: 10,
    expansion: .24,
    recupera: .12,
    arco: 60 * Math.PI / 180,
    empuje: 10,
    aturdimiento: l.hitStun,
    contacto: `proyectil`
  },
  R = L.carga + L.expansion + L.recupera;

function z(e, t) {
  if (!(e > 0)) return 0;
  let n = Math.min(1, e / L.expansion);
  return L.inicio + (t - L.inicio) * (1 - (1 - n) * (1 - n))
}

function B(e, t, r, i) {
  return n(e, t, r, i, L.arco)
}

function V(e, t, n, r, i) {
  return o(L.contacto, r) > 0 && B(e, t, n, i)
}
var H = class {
    caster;
    move;
    id = h();
    origen;
    dir;
    radio;
    fase = `aviso`;
    t = 0;
    ctx;
    pasaron = new Set;
    hitsAtStart;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.origen = t.pos, this.dir = C(t.pos, r, s(t.direction)), this.radio = n.radio ?? 100, this.hitsAtStart = t.hitsTaken, t.lockControl(!0), t.faceTowardWorld(r), t.playOnce(`Shoot`, `Special`, `Attack`), O(e).add(this)
    }
    amenazaPara(e, t = 0) {
      if (this.fase !== `aviso` && this.fase !== `soplo` || this.pasaron.has(e) || !d(this.ctx, this.caster).includes(e)) return null;
      let n = E(this.origen, this.dir, this.radio + t, L.arco, e.pos);
      if (!n) return null;
      let r = D(u(this.origen, e.pos), L.inicio, this.radio, L.expansion);
      return {
        salidas: n,
        falta: Math.max(0, L.carga + r - this.t)
      }
    }
    update(e) {
      if (this.t += e, this.fase === `aviso`) return !this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart ? (this.fase = `cancelada`, this.emitirFase(`ahogo`), this.soltar(), !0) : (this.t >= L.carga && (this.fase = `soplo`, this.emitirFase(`suelta`)), !1);
      if (this.fase !== `soplo`) return !0;
      let t = this.t - L.carga;
      return this.golpear(t, z(t, this.radio)), this.t < R ? !1 : (this.soltar(), this.fase = `fin`, !0)
    }
    destroy() {
      O(this.ctx).delete(this), this.soltar()
    }
    golpear(e, t) {
      if (!(e > L.expansion + .05))
        for (let e of d(this.ctx, this.caster)) {
          if (this.pasaron.has(e) || !V(this.origen, this.dir, e.pos, e.estado, t)) continue;
          this.pasaron.add(e);
          let n = _(this.ctx, this.caster, e, {
            moveId: this.move.id,
            poder: this.move.poder,
            clase: this.move.clase,
            tipo: this.move.tipo,
            contacto: L.contacto,
            knockback: L.empuje,
            stun: L.aturdimiento
          }, this.origen);
          n && !n.bloqueado && this.emitirFase(`golpe`, e, e.pos, n.dano)
        }
    }
    soltar() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
    emitirFase(e, t, n, r) {
      v(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        a: t,
        en: n,
        dano: r
      })
    }
  },
  U = {
    deshace: .42,
    vidaCopo: .9,
    granos: 90,
    copos: 64,
    frena: 4
  },
  W = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uLen;      // largo del cono (mundo)
uniform float uTan;      // tangente del medio ángulo
uniform float uFront;    // hasta dónde llegó el frente (mundo)
uniform float uGone;     // 0..1 se deshace
uniform float uSeed;
uniform vec4 uColor;

${T}
${S}

void main() {
  float s = vUV.x;
  float r = vUV.y;
  // medio ancho del cono en este punto: nace en la boca y se abre hasta el borde
  float hw = 5.0 + max(s, 0.0) * uTan;
  // la nube corre hacia afuera a ~90 u/s: viaja, no es una máscara que destapa una nube quieta
  vec2 q = vec2(s * 0.15 - uTime * 13.5, r * 0.19 + uSeed);
  vec2 warp = vec2(fbm(q * 1.3 + 4.1), fbm(q * 1.3 - 2.7)) - 0.5;
  float n = fbm(q + warp * 1.4);
  float lado = 1.0 - smoothstep(0.55, 1.05, abs(r) / hw + (n - 0.5) * 0.5);
  // el frente: cúmulos que se abren al llegar; lo de atrás ya es más fino
  // frente y borde son arcos (distancia a la boca, como el área de la regla), no una recta que corta la nube
  float dist = length(vec2(s, r));
  float frente = smoothstep(uFront + 8.0, uFront - 12.0, dist + (n - 0.5) * 20.0);
  float boca = smoothstep(-4.0, 8.0, s);
  float cola = 1.0 - smoothstep(uLen * 0.78, uLen * 1.04, dist + (n - 0.5) * 18.0);
  float cuerpo = lado * frente * boca * cola;
  // grumos con aire entre medio (polvo, no una masa); más densa cerca del frente: la bocanada se adelanta
  float grumo = smoothstep(0.36, 0.74, n);
  float densidad = cuerpo * (0.14 + 0.86 * grumo) * (0.7 + 0.3 * smoothstep(uFront - 40.0, uFront, s));
  // se deshace en jirones: el ruido se come la nube de lo fino a lo denso
  densidad *= smoothstep(uGone * 1.15, uGone * 1.15 + 0.25, n + 0.12);
  // nunca tapa del todo al que está adentro: lo denso llega a 0,8
  float a = clamp(densidad * 0.95, 0.0, 0.8);
  // blanco en lo denso, celeste helado en lo fino, sombra azul abajo (volumen sin contorno)
  vec3 fino = vec3(0.80, 0.92, 1.00);
  vec3 denso = vec3(1.0);
  vec3 sombra = vec3(0.52, 0.70, 0.94);
  vec3 col = mix(fino, denso, smoothstep(0.3, 0.75, a));
  col = mix(col, sombra, smoothstep(0.1, 1.0, r / hw) * 0.35 * (1.0 - smoothstep(0.7, 1.0, a)));
  // granos de hielo que titilan adentro de lo denso
  vec2 cel = floor(vec2(s, r) * 0.42 + uSeed);
  float g = hash(cel);
  vec2 fr = fract(vec2(s, r) * 0.42 + uSeed) - 0.5;
  float grano = step(0.86, g) * smoothstep(0.16, 0.0, length(fr)) * (0.5 + 0.5 * sin(uTime * 22.0 + g * 40.0));
  col = mix(col, vec3(1.0), grano * 0.8);
  a = max(a, grano * cuerpo * 0.7);
  finalColor = vec4(col * a, a) * uColor;
}
`,
  G = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n) {
      this.geometry = new y({
        positions: new Float32Array(8),
        uvs: new Float32Array(8),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: b,
          fragment: W,
          name: `powder-snow-puff`
        },
        resources: {
          puffUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uLen: {
              value: 100,
              type: `f32`
            },
            uTan: {
              value: .47,
              type: `f32`
            },
            uFront: {
              value: 0,
              type: `f32`
            },
            uGone: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            }
          }
        }
      }), this.u = this.shader.resources.puffUniforms.uniforms, this.mesh = new x({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      if (this.mesh.visible = e.front > 0 && e.gone < 1, !this.mesh.visible) return;
      let t = 6 + e.len * e.tan + 10,
        n = I({
          cx: e.cx,
          cy: e.cy,
          axisX: e.ax,
          axisY: e.ay,
          unit: e.unit,
          foreshorten: e.acorte
        }, -6, e.len + 12, t);
      this.geometry.positions = n.positions, this.geometry.uvs = n.uvs;
      let r = this.u;
      r.uTime = e.time, r.uLen = e.len, r.uTan = e.tan, r.uFront = e.front, r.uGone = e.gone
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  K = class extends F {
    puff;
    sueltaEn = -1;
    cortada = !1;
    acc = {
      grano: 0,
      copo: 0
    };
    constructor(e, t) {
      super(e, t), this.puff = this.pieza(new G(Math.random() * 30)), e.fx.world.addChild(this.puff.mesh), this.caster.flashTint(15268095, .08)
    }
    alFase(e) {
      if (e.nombre === `ahogo`) this.cortada = !0;
      else if (e.nombre === `suelta`) {
        this.sueltaEn = this.time;
        let {
          boca: e
        } = P(this.caster, this.regla.dir, this.ctx.fx.camX), t = this.pantalla(e, 0);
        j(this.ctx.fx.smoke, t.x, t.y, t.s, 3, 8), M(this.ctx.fx.particles, t.x, t.y, t.s, 5, 70)
      } else if (e.nombre === `golpe` && e.a) {
        let t = e.a.bodyScreenPoint,
          n = c(e.a.x, e.a.z, this.ctx.fx.camX).scale;
        j(this.ctx.fx.smoke, t.x, t.y, n, 5, 18), M(this.ctx.fx.particles, t.x, t.y, n, 7, 90), (e.dano ?? 0) > 0 && e.a.flashTint(15268095, .14)
      }
    }
    dibujar(e) {
      if (this.cortada) return !0;
      if (this.sueltaEn < 0) return !1;
      let t = this.time - this.sueltaEn,
        n = this.regla.radio,
        r = z(t, n),
        i = g(t, L.expansion * .85, L.expansion * .85 + U.deshace),
        {
          boca: a,
          altura: o
        } = P(this.caster, this.regla.dir, this.ctx.fx.camX),
        s = a,
        l = this.pantalla(s, o),
        u = this.regla.dir,
        d = c(s.x, s.z, this.ctx.fx.camX),
        f = c(s.x + u.x * 40, s.z + u.z * 40, this.ctx.fx.camX),
        p = f.sx - d.sx,
        m = f.sy - d.sy,
        h = Math.min(1, Math.hypot(p, m) / (40 * l.s));
      return this.puff.draw({
        cx: l.x,
        cy: l.y,
        ax: p,
        ay: m,
        unit: l.s,
        acorte: h,
        len: n,
        tan: Math.tan(L.arco / 2),
        front: r,
        gone: i,
        time: this.time
      }), i < 1 && this.particulas(e, s, o, i), t >= R - L.carga + U.deshace + U.vidaCopo
    }
    particulas(e, t, n, r) {
      let i = w(),
        a = this.ctx.fx.camX,
        o = this.regla.dir,
        s = U.frena,
        l = c(t.x, t.z, a),
        u = l.sy - n * l.scale,
        d = n => {
          let r = A(-.45, .45) * L.arco,
            i = Math.cos(r),
            d = Math.sin(r),
            f = c(t.x + (o.x * i - o.z * d) * 10, t.z + (o.x * d + o.z * i) * 10, a),
            p = n * s / 10,
            m = (f.sx - l.sx) * p,
            h = (f.sy - l.sy) * p,
            g = A(0, e);
          return {
            x: l.sx + m * g,
            y: u + h * g,
            vx: m,
            vy: h
          }
        };
      for (this.acc.grano += e * U.granos * (1 - r); this.acc.grano >= 1;) {
        --this.acc.grano;
        let e = d(this.regla.radio * A(.7, 1.05));
        this.ctx.fx.particles.spawn({
          texture: i.spark,
          x: e.x,
          y: e.y,
          vx: e.vx,
          vy: e.vy,
          drag: s,
          life: A(.35, .55),
          scaleFrom: A(.07, .12) * l.scale,
          scaleTo: .02 * l.scale,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .6 ? 16777215 : N.sparkle,
          blend: `add`,
          depthScale: l.scale
        })
      }
      for (this.acc.copo += e * U.copos * (1 - r); this.acc.copo >= 1;) {
        --this.acc.copo;
        let e = d(this.regla.radio * A(.45, 1));
        this.ctx.fx.smoke.spawn({
          texture: i.puff,
          x: e.x,
          y: e.y,
          vx: e.vx,
          vy: e.vy,
          drag: s * .85,
          gravity: 46 * l.scale,
          life: A(.55, U.vidaCopo),
          scaleFrom: A(.035, .055) * l.scale,
          scaleTo: A(.07, .1) * l.scale,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .7 ? 16777215 : N.mist,
          rotation: A(0, 6.28),
          depthScale: l.scale
        })
      }
    }
    pantalla(e, t) {
      let n = c(e.x, e.z, this.ctx.fx.camX);
      return {
        x: n.sx,
        y: n.sy - t * n.scale,
        s: n.scale
      }
    }
  };

function q(e, t, n, r, i) {
  let a = new H(e, t, n, r);
  return i?.(a), m(e).add(a), !0
}
var J = {
  ...r,
  cast: (e, t, n, r) => q(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= (e.radio ?? 100) * .85,
    alcanzaAire: !0
  },
  cast: (e, t, n, r) => q(e, t, n, r, t => e.fx.add(new K(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.ring(t.pos, r, n.radio ?? 100, {
        gap: 0,
        fill: .2,
        sector: L.arco / 2
      })
    },
    wouldHit: e => k(e, L.contacto).some(t => B(e.caster.pos, e.toCursor, t.pos, e.move.radio ?? 100))
  }
};
export {
  J as
  default
};
