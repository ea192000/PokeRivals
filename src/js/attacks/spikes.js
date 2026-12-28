import {
  $a as e,
  Ui as n,
  X as r,
  Xi as i,
  eo as a,
  ja as o,
  uo as s,
  zi as c
} from "/js/rules/regions.js";
import {
  $ as l,
  D as u,
  Q as d,
  gt as f,
  ht as p,
  vt as m,
  yt as h
} from "/js/game/curves.js";
import {
  s as g
} from "/js/engine/filter.js";
import {
  f as _,
  n as v,
  p as y,
  t as b,
  u as x
} from "/js/game/textures.js";
import {
  t as S
} from "/js/game/battle-events.js";
import {
  t as C
} from "/js/game/visual-random.js";
import {
  r as w
} from "/js/game/shader-mesh.js";
import {
  t as T
} from "/js/game/earthquake-palette.js";
import {
  n as E
} from "/js/effects/slow-down.js";
import {
  n as D,
  r as O,
  t as k
} from "/js/effects/johto-meshes.js";
import {
  i as A
} from "/js/effects/rock-throw-shared.js";
import {
  i as j,
  n as M,
  r as N
} from "/js/effects/floor-traps.js";
var P = {
  carga: .2,
  vuelo: .34,
  duracion: 12,
  fraccion: 1 / 10,
  porRival: 1.2,
  renguea: {
    factor: .55,
    segundos: 1
  },
  radio: 80,
  contacto: `picado`
};

function F(e, t, r, i) {
  return n(P.contacto, i) > 0 && c(e, r) <= t
}

function L(e) {
  return e > 0 ? Math.max(1, Math.round(e * P.fraccion)) : 0
}

function R(e, t, n, r) {
  return e.findIndex(e => F(e, t, n, r))
}

function z(e, t, n, r) {
  return t >= 0 && t !== e && r - n >= P.porRival
}
var B = 13218958;

function V(e) {
  return j(e, `spikes`)
}

function H(t, n, r, o) {
  let c = d(t, n).map(e => e.pos),
    l = e(t);
  return a(l, A(l, n.pos, o, c, _(r) || 200, s.aimAssistRadius, i(n.direction)), 0)
}

function U(t, n) {
  return [a(e(t), n, 0)]
}
var W = class {
    id = p();
    caster;
    move;
    centro;
    parches;
    radio;
    fase = `carga`;
    t = 0;
    armedAt = 0;
    endAt = 0;
    ctx;
    hitsAtStart;
    pisaba = new Map;
    ultimo = new Map;
    released = !1;
    constructor(e, t, n, r) {
      this.ctx = e, this.caster = t, this.move = n, this.centro = r, this.radio = n.radio ?? P.radio, this.parches = U(e, r), this.hitsAtStart = t.hitsTaken, M(this), t.faceTowardWorld(r), t.playOnce(`Charge`, `Shoot`, `Attack`), t.lockControl(!0)
    }
    get moveId() {
      return this.move.id
    }
    get zonas() {
      return this.parches.map(e => ({
        centro: e,
        radio: this.radio
      }))
    }
    update(e) {
      switch (this.t += e, this.fase) {
        case `carga`:
          if (!this.caster.isAlive || this.caster.hitsTaken > this.hitsAtStart) {
            this.fase = `cancelada`, this.avisar(`ahogo`, {
              en: this.caster.pos
            }), this.release(), N(this);
            break
          }
          this.t >= P.carga && (this.release(), this.caster.playOnce(`Shoot`, `Attack`), this.fase = `vuelo`, this.avisar(`vuelo`));
          break;
        case `vuelo`:
          this.t >= P.carga + P.vuelo && (this.fase = `armada`, this.armedAt = this.t, this.avisar(`armada`));
          break;
        case `armada`:
          this.revisarPisadas(), this.t - this.armedAt >= P.duracion && this.collapse();
          break;
        case `cae`:
        case `cancelada`:
          return !0
      }
      return !1
    }
    destroy() {
      this.release(), N(this)
    }
    collapse() {
      this.fase !== `cae` && this.fase !== `cancelada` && (this.release(), N(this), this.fase === `armada` ? (this.fase = `cae`, this.endAt = this.t, this.avisar(`cae`)) : (this.fase = `cancelada`, this.avisar(`cancelada`)))
    }
    revisarPisadas() {
      for (let e of l(this.ctx, this.caster)) {
        let t = this.pisaba.get(e) ?? -1,
          n = e.isInvulnerable ? -1 : R(this.parches, this.radio, e.pos, e.estado);
        this.pisaba.set(e, n), z(t, n, this.ultimo.get(e) ?? -1 / 0, this.t) && (this.ultimo.set(e, this.t), this.pinchar(e))
      }
    }
    pinchar(e) {
      let t = e.pos;
      if (e.objetos?.lleva?.(`botas`)) {
        this.avisar(`inmune`, {
          en: t,
          a: e,
          dano: 0
        });
        return
      }
      // The official rule: neither the Flying type nor Levitate, except with Gravity
      if (!window.__PR_CLIMA.spikesReach(e)) {
        this.avisar(`inmune`, {
          en: t,
          a: e,
          dano: 0
        });
        return
      }
      let n = e.takeStatusDamage(L(e.maxHp), B);
      e.isAlive && E(this.ctx, e, P.renguea.factor, P.renguea.segundos), this.avisar(`pincha`, {
        en: t,
        a: e,
        dano: n
      })
    }
    avisar(e, t = {}) {
      h(this.ctx, {
        tipo: `fase`,
        quien: this.caster,
        movimiento: this.move.id,
        proceso: this.id,
        nombre: e,
        t: this.t,
        ...t
      })
    }
    release() {
      this.released || (this.released = !0, this.caster.isAlive && this.caster.lockControl(!1))
    }
  },
  G = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uSeed;
uniform float uGrow;
uniform float uR;
uniform vec3 uFisura;
uniform vec3 uLabio;
uniform vec3 uSombra;
${x}
${v}
void main() {
  vec2 w = vUV * uHalf;
  float r = length(w);
  float a = atan(w.y, w.x);
  float R = uR * uGrow;
  // el asiento hundido de las púas, lobulado
  float borde = R * (0.82 + 0.3 * fbm(vec2(a * 2.2 + uSeed, 1.7)));
  float asiento = 1.0 - smoothstep(borde * 0.6, borde, r);
  // grietas cortas en zigzag que salen del asiento
  float n = 7.0;
  float sec = a / 6.28318 * n;
  float id = floor(sec);
  float f = fract(sec) - 0.5 + (hash(vec2(id, uSeed)) - 0.5) * 0.5 + (noise(vec2(r * 0.4, id + uSeed)) - 0.5) * 0.45;
  float largo = R * (1.15 + 0.6 * hash(vec2(id + 9.0, uSeed)));
  float ancho = mix(1.4, 0.3, smoothstep(R * 0.5, largo, r));
  float grieta = (1.0 - smoothstep(ancho * 0.5, ancho, abs(f) * r * 0.9)) * smoothstep(R * 0.45, R * 0.7, r) * (1.0 - smoothstep(largo * 0.8, largo, r));
  float labio = (1.0 - smoothstep(0.0, 2.4, abs(r - borde))) * 0.55;
  vec3 col = mix(uSombra, uFisura, smoothstep(0.0, 0.7, r / max(R, 1e-3)));
  float a0 = max(asiento * 0.75, grieta * 0.95);
  col = mix(col, uLabio, labio * (1.0 - a0));
  float alfa = clamp(a0 + labio * 0.5, 0.0, 1.0) * smoothstep(0.0, 0.25, uGrow);
  vec2 e = abs(vUV);
  alfa *= 1.0 - smoothstep(0.9, 1.0, max(e.x, e.y));
  finalColor = vec4(col * alfa, alfa);
}
`,
  K = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uSeed;
uniform float uGrow;
uniform float uSacude;
uniform float uTime;
uniform vec3 uLuz;
uniform vec3 uCara;
uniform vec3 uPunta;
${x}
void main() {
  vec2 p = vUV;
  vec3 col = vec3(0.0);
  float alfa = 0.0;
  // siete espinas de atrás para adelante: la de adelante pinta encima
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float hx = hash(vec2(fi, uSeed));
    float hy = hash(vec2(fi + 4.0, uSeed));
    float x0 = (hx - 0.5) * 1.3;
    float base = 0.72 + fi * 0.03;
    float alto = (0.75 + 0.95 * hy) * uGrow * (1.0 - 0.2 * abs(x0));
    float incl = (hash(vec2(fi + 8.0, uSeed)) - 0.5) * 0.5 + x0 * 0.25 + sin(uTime * 40.0 + fi) * 0.04 * uSacude;
    float v = (base - p.y) / max(alto, 1e-3);
    float dx = p.x - (x0 + incl * v * alto);
    float w = fwidth(dx) * 1.5 + 0.008;
    if (v < 0.0 || v > 1.0) continue;
    float semi = (0.15 + 0.07 * hx) * pow(1.0 - v, 1.15);
    float dentro = 1.0 - smoothstep(semi - w, semi + w, abs(dx));
    if (dentro <= 0.0) continue;
    // luz rasante de la izquierda: una cara clara y una en sombra, la punta oscura y grano de tierra
    float lado = smoothstep(-semi, semi, dx);
    vec3 c = mix(uLuz, uCara, lado);
    c = mix(c, uPunta, smoothstep(0.55, 1.0, v));
    c *= 0.85 + 0.3 * noise(vec2(dx * 40.0, v * 25.0) + fi);
    c *= 0.8 + 0.2 * (fi / 6.0);
    col = mix(col, c, dentro);
    alfa = max(alfa, dentro);
  }
  // la base se funde con el polvo del piso
  alfa *= 1.0 - smoothstep(0.78, 0.95, p.y);
  finalColor = vec4(col * alfa, alfa);
}
`,
  q = {
    grieta: .1,
    salen: .18,
    brota: .16,
    sacude: .35,
    hunden: .55
  },
  J = {
    anillos: [{
      n: 5,
      r: .44
    }, {
      n: 8,
      r: .8
    }],
    radioMata: 18,
    sacudeHasta: 34
  };

function Y(e, t) {
  let n = [{
    x: e.x + C(-3, 3),
    z: e.z + C(-3, 3)
  }];
  for (let r of J.anillos) {
    let i = C(0, Math.PI * 2);
    for (let a = 0; a < r.n; a++) {
      let o = i + a / r.n * Math.PI * 2 + C(-.18, .18),
        s = t * r.r * C(.92, 1.06);
      n.push({
        x: e.x + Math.cos(o) * s,
        z: e.z + Math.sin(o) * s
      })
    }
  }
  return n
}
var X = class {
  ctx;
  regla;
  paleta;
  matas;
  terrones;
  desde;
  soltarOyente;
  t = 0;
  caida = -1;
  polvoAcc = 0;
  constructor(t, n) {
    this.ctx = t, this.regla = n, this.paleta = T(e(t)), this.desde = n.caster.pos;
    let r = n.caster.container.parent ?? t.fx.world,
      i = b(),
      a = n.parches[0] ?? n.centro;
    this.matas = Y(a, n.radio).map(e => {
      let i = Math.random() * 40,
        o = this.paleta.caraEn(e),
        s = new k(G, `puas-grietas`, {
          uSeed: w(i),
          uGrow: w(0),
          uR: w(J.radioMata),
          uFisura: {
            value: O(this.paleta.fissure),
            type: `vec3<f32>`
          },
          uLabio: {
            value: O(this.paleta.lip),
            type: `vec3<f32>`
          },
          uSombra: {
            value: O(this.paleta.fissureDeep),
            type: `vec3<f32>`
          }
        }, 20),
        c = new D(K, `puas-espinas`, {
          uSeed: w(i),
          uGrow: w(0),
          uSacude: w(0),
          uTime: w(0),
          uLuz: {
            value: O(o),
            type: `vec3<f32>`
          },
          uCara: {
            value: O(this.paleta.slabSideDark),
            type: `vec3<f32>`
          },
          uPunta: {
            value: O(this.paleta.fissureDeep),
            type: `vec3<f32>`
          }
        });
      return t.fx.floor.addChild(s.mesh), r.addChild(c.mesh), {
        centro: e,
        grietas: s,
        espinas: c,
        brota: Math.hypot(e.x - a.x, e.z - a.z) / Math.max(1, n.radio) * q.brota,
        sacude: -1
      }
    }), this.terrones = [0, 1, 2].map(e => {
      let t = new g(i.rock);
      t.anchor.set(.5), t.tint = this.paleta.rock, t.visible = !1, r.addChild(t);
      let o = e / 3 * Math.PI * 2 + C(-.3, .3),
        s = n.radio * .4;
      return {
        sprite: t,
        cae: {
          x: a.x + Math.cos(o) * s,
          z: a.z + Math.sin(o) * s
        }
      }
    }), this.soltarOyente = m(t).escuchar(e => {
      e.tipo === `fase` && e.proceso === n.id && e.en && (e.nombre === `pincha` ? this.pinchazo(e.en) : e.nombre === `inmune` && e.a && t.fx.floatingText(u(e.a), S().sinEfecto, 12303291, e.a.depthScale * .85))
    })
  }
  update(e) {
    this.t += e;
    let t = this.regla;
    if (t.fase === `cancelada`) return !0;
    if (t.fase === `carga`) return !1;
    if (t.fase === `vuelo`) return this.volar(t.t - P.carga), !1;
    t.fase === `cae` && this.caida < 0 && (this.caida = 0), this.caida >= 0 && (this.caida += e);
    let n = this.caida < 0 ? 0 : Math.min(1, this.caida / q.hunden),
      r = t.t - P.carga - P.vuelo;
    this.aterrizar();
    for (let t of this.matas) this.dibujarMata(t, Math.max(0, r - t.brota), n, e);
    return this.polvoAlHundirse(n, e), n >= 1
  }
  destroy() {
    this.soltarOyente();
    for (let e of this.matas) e.grietas.destroy(), e.espinas.destroy();
    for (let e of this.terrones) e.sprite.destroy()
  }
  volar(e) {
    let t = Math.min(1, Math.max(0, e / P.vuelo)),
      n = this.ctx.fx.camX;
    this.terrones.forEach(({
      sprite: e,
      cae: r
    }, i) => {
      let a = Math.min(1, t * (1 + i * .08)),
        s = this.desde.x + (r.x - this.desde.x) * a,
        c = this.desde.z + (r.z - this.desde.z) * a,
        l = o(s, c, n),
        u = (18 + Math.sin(a * Math.PI) * 34) * (1 - a * .55);
      e.visible = a < 1, e.position.set(l.sx, l.sy - u * l.scale), e.scale.set(.32 * l.scale), e.rotation = this.t * 9 + i, e.zIndex = -c + .003, C(0, 1) < .5 && this.polvo(l.sx, l.sy - u * l.scale, l.scale, 1, .35)
    })
  }
  aterrizar() {
    for (let {
        sprite: e,
        cae: t
      }
      of this.terrones) {
      if (!e.visible) continue;
      e.visible = !1;
      let n = o(t.x, t.z, this.ctx.fx.camX);
      this.polvo(n.sx, n.sy, n.scale, 10, .6)
    }
  }
  dibujarMata(e, t, n, r) {
    let i = this.ctx.fx.camX,
      a = J.radioMata,
      s = Math.min(1, t / q.grieta) * (1 - n * .85),
      c = Math.min(1, Math.max(0, (t - q.grieta * .6) / q.salen)),
      l = (c < 1 ? c * (1.15 - .15 * c) : 1) * (1 - n);
    e.grietas.uniforms.uGrow = s, e.grietas.apoyar(e.centro, a * 2.2, i), e.sacude >= 0 && (e.sacude += r);
    let u = e.sacude >= 0 && e.sacude < q.sacude ? 1 - e.sacude / q.sacude : 0,
      d = o(e.centro.x, e.centro.z, i),
      f = a * 1.05 * d.scale,
      p = a * 1.15 * d.scale;
    e.espinas.ubicar(d.sx, d.sy - p * .72, f, p, 0, -e.centro.z + .001);
    let m = e.espinas.uniforms;
    m.uGrow = l * (1 + .12 * u), m.uSacude = u, m.uTime = this.t, l <= .001 && e.espinas.hide()
  }
  polvoAlHundirse(e, t) {
    if (!(e <= 0 || e >= 1))
      for (this.polvoAcc += t * 26; this.polvoAcc >= 1;) {
        --this.polvoAcc;
        let e = this.matas[Math.floor(C(0, this.matas.length))];
        if (!e) continue;
        let t = o(e.centro.x, e.centro.z, this.ctx.fx.camX);
        this.polvo(t.sx + C(-1, 1) * J.radioMata * .6 * t.scale, t.sy, t.scale, 1, .5)
      }
  }
  pinchazo(e) {
    for (let t of this.matas) Math.hypot(t.centro.x - e.x, t.centro.z - e.z) <= J.sacudeHasta && (t.sacude = 0);
    let t = o(e.x, e.z, this.ctx.fx.camX);
    this.polvo(t.sx, t.sy - 6 * t.scale, t.scale, 12, .7);
    let n = b();
    for (let e = 0; e < 8; e++) {
      let e = C(-Math.PI, 0),
        r = C(60, 130) * t.scale;
      this.ctx.fx.particles.spawn({
        texture: n.rock,
        x: t.sx,
        y: t.sy - 6 * t.scale,
        vx: Math.cos(e) * r,
        vy: Math.sin(e) * r,
        gravity: 420 * t.scale,
        drag: .5,
        life: C(.35, .6),
        scaleFrom: C(.08, .14) * t.scale,
        scaleTo: .05 * t.scale,
        alphaFrom: 1,
        alphaTo: .6,
        tint: this.paleta.rock,
        blend: `normal`,
        rotation: C(0, 6.28),
        rotationSpeed: C(-12, 12),
        depthScale: t.scale
      })
    }
    this.ctx.fx.shake(1.6, .12)
  }
  polvo(e, t, n, r, i) {
    let a = b();
    for (let o = 0; o < r; o++) {
      let r = C(-Math.PI, 0),
        s = C(10, 45) * n;
      this.ctx.fx.smoke.spawn({
        texture: a.puff,
        x: e + C(-4, 4) * n,
        y: t,
        vx: Math.cos(r) * s,
        vy: Math.sin(r) * s * .5,
        drag: 2,
        life: i * C(.7, 1.2),
        scaleFrom: .1 * n,
        scaleTo: C(.22, .34) * n,
        alphaFrom: .55,
        alphaTo: 0,
        tint: o % 2 ? this.paleta.dust : this.paleta.dustDark,
        rotation: C(0, 6.28),
        depthScale: n
      })
    }
  }
};

function Z(e, t, n, r, i) {
  let a = new W(e, t, n, H(e, t, n, r));
  return i?.(a), f(e).add(a), !0
}
var Q = {
  ...r,
  cast: (e, t, n, r) => Z(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      self: n,
      player: r
    }) => t <= _(e) + 30 && !V(n) && window.__PR_CLIMA.spikesReach(r)
  },
  cast: (e, t, n, r) => Z(e, t, n, r, t => e.fx.add(new X(e, t))),
  indicator: {
    draw(e, {
      ctx: t,
      caster: n,
      move: r,
      cursor: i,
      toCursor: a
    }) {
      let o = H(t, n, r, i),
        s = y(n.pos, o, a);
      e.rangeCircle(n.pos, _(r));
      for (let n of U(t, o)) e.target(n, s, r.radio ?? P.radio, {
        gap: 0,
        fill: .24
      });
      e.feetRing(n, s)
    },
    wouldHit(e) {
      let t = H(e.ctx, e.caster, e.move, e.cursor),
        n = U(e.ctx, t);
      return d(e.ctx, e.caster).some(t => !t.isInvulnerable && R(n, e.move.radio ?? P.radio, t.pos, t.estado) >= 0)
    }
  }
};
export {
  Q as
  default
};
