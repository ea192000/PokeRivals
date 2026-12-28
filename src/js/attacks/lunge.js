import {
  $a as e,
  Pi as t,
  Ta as n,
  U as r,
  Zr as i
} from "/js/rules/regions.js";
import {
  Gt as a,
  S as o,
  gt as s,
  l as c,
  o as l,
  t as u,
  vt as d
} from "/js/game/curves.js";
import {
  f,
  n as p,
  t as m,
  u as h
} from "/js/game/textures.js";
import {
  kt as g,
  r as _
} from "/js/rules/rules.js";
import {
  t as v
} from "/js/game/earthquake-palette.js";
import {
  d as y
} from "/js/effects/charge-shared.js";
import {
  t as b
} from "/js/effects/charge-lane.js";
import {
  i as x,
  n as S,
  r as C,
  t as w
} from "/js/effects/oriented-piece.js";
import {
  zoneScale
} from "/js/effects/range.js";
var T = {
    aviso: t.corto,
    alcance: 120,
    velocidad: 620,
    empuje: i.empuje * .8,
    parada: .05,
    impacto: .2,
    recuperaGolpe: .16,
    recuperaFallo: .38
  },
  E = {
    nombres: {
      aviso: `aviso`,
      carrera: `carrera`,
      impacto: `impacto`,
      recupera: `recupera`,
      fin: `fin`
    },
    aviso: T.aviso,
    giroMax: i.giroMax,
    alcancePorDefecto: T.alcance,
    velocidadPorDefecto: T.velocidad,
    contacto: `melee`,
    choque: i.choque,
    paso: `carril`,
    empuje: T.empuje,
    parada: T.parada,
    rebote: T.impacto,
    puntoDeRebote: (e, t) => ({
      x: e.x - t.x * i.rebote,
      z: e.z - t.z * i.rebote
    }),
    recuperaGolpe: T.recuperaGolpe,
    recuperaFallo: T.recuperaFallo,
    alPegar(e, t, r, i, s) {
      let c = r.bajar;
      s && s.dano > 0 && c && n(c.prob, a(e).siguiente) && o(e, i, c.stat, c.etapas, c.segundos)
    },
    animarAviso(e) {
      e.playHold(`Attack`, .12)
    },
    animarCarrera(e) {
      e.playHold(`Attack`, .5)
    },
    caeEnCarrera: `fallo`,
    alErrar: `suelta`
  };

function D(e, t, n, r) {
  return new g(e, t, n, r, E)
}
var O = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uStretch;
uniform float uHit;

const vec3 DEEP = vec3(0.05, 0.27, 0.07);
const vec3 BODY = vec3(0.22, 0.58, 0.13);
const vec3 LIME = vec3(0.70, 1.00, 0.28);
const vec3 SHEEN = vec3(0.86, 1.00, 0.62);
const vec3 WHITE = vec3(1.0, 1.0, 1.0);
${h}
${p}

// medio ancho del caparazón en s (radios): bola con uStretch 0, élitros con cola y aguijón con 1
float perfil(float s) {
  float bola = sqrt(max(0.0, 1.25 * 1.25 - s * s));
  float nose = mix(0.0, 1.9, uStretch);
  float tail = mix(1.25, 2.4, uStretch);
  float cuerpo = 1.2 * sqrt(max(0.0, 1.0 - pow(max(-s, 0.0) / tail, 2.0)));
  float punta = 1.2 * pow(max(0.0, 1.0 - max(s, 0.0) / max(nose, 1e-3)), 0.85);
  float lanza = s >= 0.0 ? punta : cuerpo;
  return mix(bola, lanza, uStretch);
}

void main() {
  float s = vUV.x;
  float r = vUV.y;
  float w = perfil(s);
  float ar = abs(r);
  float n = fbm(vec2(s * 2.2 - uTime * 3.0, r * 2.0 + uSeed));
  float edge = w - ar + (n - 0.5) * 0.12;
  float shell = smoothstep(-0.04, 0.06, edge);
  // fresnel: espeso en el borde, traslúcido en el medio (el cuerpo se ve adentro)
  float rim = 1.0 - smoothstep(0.0, 0.42, edge);
  // la costura de los dos élitros y sus vetas que corren hacia atrás
  float costura = exp(-pow(r / 0.07, 2.0)) * step(-0.2, s) * uStretch;
  float vetas = smoothstep(0.55, 0.85, fbm(vec2(s * 1.5 + uTime * 4.0, ar * 6.0 + uSeed)));
  // brillo tornasolado que corre a lo largo
  float sheen = exp(-pow((s - mod(uTime * 6.0, 6.0) + 3.0) * 1.2, 2.0)) * smoothstep(0.0, 0.5, edge) * (1.0 - costura);
  vec3 col = mix(DEEP, BODY, 0.4 + 0.5 * n);
  col = mix(col, LIME, rim * 0.85 + vetas * 0.25);
  col = mix(col, DEEP, costura * 0.7);
  col = mix(col, SHEEN, sheen * 0.6);
  // el aguijón: la punta adelante, lima con filo blanco
  float tipS = mix(1.25, 1.9, uStretch);
  float aguijon = smoothstep(0.35, 0.0, ar + max(tipS - 0.25 - s, 0.0) * 0.35) * smoothstep(tipS - 0.9, tipS - 0.1, s) * uStretch;
  col = mix(col, WHITE, clamp(aguijon * 0.8 + uHit * rim * 0.35, 0.0, 1.0));
  float a = shell * clamp(0.2 + 0.72 * rim + 0.25 * vetas + costura * 0.4 + aguijon, 0.0, 0.95);
  // la cola se deshace en hilos hacia atrás
  a *= smoothstep(-mix(1.3, 2.5, uStretch), -mix(0.9, 1.4, uStretch), s + (n - 0.5) * 0.4);
  float border = 1.0 - smoothstep(3.0, 3.2, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(col * a, a) * border * uAlpha;
}
`,
  k = class extends w {
    constructor() {
      super(O, `lunge-elytra`, {
        uStretch: 0,
        uHit: 0
      })
    }
  },
  A = {
    uv: 3.2,
    radio: .95,
    fade: .2,
    shake: 7,
    shakeDur: .14,
    verde: 9428032,
    lima: 12121440,
    baja: 10465996
  },
  j = class {
    ctx;
    regla;
    caster;
    caparazon = new k;
    pendientes = [];
    soltarOyente;
    time = 0;
    finDesde = -1;
    hitAt = -1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.zone = zoneScale(t.caster), e.fx.behind.addChild(this.caparazon.mesh), this.soltarOyente = d(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id ? this.pendientes.push({
          nombre: e.nombre
        }) : e.tipo === `etapa` && e.stat === `ataque` && e.cambio < 0 && this.pendientes.push({
          etapa: e.a
        })
      })
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      for (let e of this.pendientes.splice(0))`nombre` in e ? this.alFase(e.nombre) : e.etapa === this.regla.chocado && this.bajaElAtaque(e.etapa);
      switch ((t.fase === `fin` || t.fase === `recupera`) && this.finDesde < 0 && (this.finDesde = this.time), t.fase) {
        case `aviso`: {
          let e = c(t.tFase, 0, T.aviso);
          this.dibujar(0, l(e) * .9), this.motas(e);
          break
        }
        case `carrera`:
          this.dibujar(1, 1), this.rayas(), this.estela();
          break;
        case `impacto`:
          this.dibujar(1 - .5 * u(t.tFase / .12), 1);
          break;
        case `recupera`:
        case `fin`: {
          let e = this.finDesde >= 0 ? this.finDesde : this.time,
            t = u((this.time - e) / A.fade);
          this.dibujar(1 - .5 * t, (1 - t) * (1 - t));
          break
        }
      }
      return t.fase === `fin` && this.soltarOyente(), t.fase === `fin` && this.time - this.finDesde >= A.fade
    }
    destroy() {
      this.soltarOyente(), this.caparazon.destroy()
    }
    alFase(e) {
      e === `carrera` ? this.arranque() : e === `golpe` ? this.choque() : e === `fallo` ? this.polvo(10, 90) : e === `ahogo` && (this.finDesde = this.time)
    }
    dibujar(e, t) {
      if (!this.caster.isAlive || t <= 0) {
        this.caparazon.hide();
        return
      }
      let n = this.regla.pos,
        r = S(this.caster),
        i = C(n, r, this.ctx.fx.camX),
        a = y(n, this.regla.dir, this.ctx.fx.camX),
        o = Math.max(14, r * A.radio) * this.zone * i.s;
      this.caparazon.dibujar({
        cx: i.x,
        cy: i.y,
        ax: a.x,
        ay: a.y,
        halfAlong: o * A.uv * x(a.foreshorten, .45),
        halfAcross: o * A.uv,
        uv: A.uv
      }, this.time, t);
      let s = this.caparazon.uni;
      s.uStretch = e, s.uHit = this.hitAt < 0 ? 0 : Math.max(0, 1 - (this.time - this.hitAt) / .2)
    }
    choque() {
      let e = this.regla.chocado;
      if (this.hitAt = this.time, this.ctx.fx.shake(A.shake, A.shakeDur), !e) return;
      this.regla.golpe && this.regla.golpe.dano > 0 && e.flashTint(13172608, .2);
      let t = C(e.pos, S(e), this.ctx.fx.camX),
        n = t.s,
        r = m(),
        i = y(this.regla.pos, this.regla.dir, this.ctx.fx.camX),
        a = Math.atan2(i.y, i.x);
      this.ctx.fx.particles.spawn({
        texture: r.glow,
        x: t.x,
        y: t.y,
        life: .2,
        scaleFrom: .6 * this.zone * n,
        scaleTo: 1.5 * this.zone * n,
        alphaFrom: .55,
        alphaTo: 0,
        tint: 9363514,
        depthScale: n
      }), this.ctx.fx.particles.burst(26, () => {
        let e = a + (Math.random() - .5) * 2.8,
          i = (180 + Math.random() * 280) * n;
        return {
          texture: r.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i * .8 - 60 * n,
          gravity: 380 * n,
          drag: 2,
          life: .25 + Math.random() * .2,
          scaleFrom: .34 * n,
          scaleTo: .08 * n,
          alphaFrom: 1,
          alphaTo: 0,
          tint: Math.random() < .55 ? A.lima : 3111452,
          faceVelocity: !0,
          stretch: 2.2,
          depthScale: n
        }
      }), this.anillo(e), this.terrones(e), this.polvo(16, 160, e)
    }
    arranque() {
      this.polvo(14, 140);
      let t = this.caster.feetScreenPoint,
        n = this.caster.depthScale,
        r = y(this.caster.pos, this.regla.dir, this.ctx.fx.camX),
        i = v(e(this.ctx)),
        a = Math.atan2(-r.y, -r.x);
      this.ctx.fx.particles.burst(12, () => {
        let e = a + (Math.random() - .5) * 1.6,
          r = (140 + Math.random() * 160) * n;
        return {
          texture: m().streak,
          x: t.x,
          y: t.y - 2 * n,
          vx: Math.cos(e) * r,
          vy: Math.sin(e) * r * .5 - (120 + Math.random() * 90) * n,
          gravity: 520 * n,
          drag: 1.5,
          life: .35 + Math.random() * .2,
          scaleFrom: .2 * n,
          scaleTo: .12 * n,
          alphaFrom: .95,
          alphaTo: 0,
          tint: Math.random() < .5 ? i.dustDark : 7313978,
          faceVelocity: !0,
          stretch: 1.4,
          depthScale: n
        }
      })
    }
    estela() {
      if (!this.caster.isAlive || Math.random() > .7) return;
      let e = C(this.regla.pos, S(this.caster), this.ctx.fx.camX),
        t = e.s,
        n = y(this.regla.pos, this.regla.dir, this.ctx.fx.camX);
      this.ctx.fx.particles.spawn({
        texture: m().glow,
        x: e.x - n.x * 26 * this.zone * t + (Math.random() - .5) * 10 * this.zone * t,
        y: e.y - n.y * 26 * this.zone * t + (Math.random() - .5) * 10 * this.zone * t,
        life: .24,
        scaleFrom: .55 * this.zone * t,
        scaleTo: .25 * this.zone * t,
        alphaFrom: .38,
        alphaTo: 0,
        tint: A.verde,
        blend: `add`,
        depthScale: t
      })
    }
    anillo(e) {
      let t = e.feetScreenPoint,
        n = e.depthScale;
      this.ctx.fx.particles.spawn({
        texture: m().ring,
        x: t.x,
        y: t.y - 4 * n,
        life: .26,
        scaleFrom: .2 * this.zone * n,
        scaleTo: .6 * this.zone * n,
        stretch: 2.2,
        alphaFrom: .85,
        alphaTo: 0,
        tint: A.lima,
        depthScale: n
      })
    }
    terrones(t) {
      let n = t.feetScreenPoint,
        r = t.depthScale,
        i = v(e(this.ctx));
      this.ctx.fx.particles.burst(10, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 2.2,
          t = (160 + Math.random() * 160) * r;
        return {
          texture: m().puff,
          x: n.x + (Math.random() - .5) * 16 * r,
          y: n.y,
          vx: Math.cos(e) * t,
          vy: Math.sin(e) * t,
          gravity: 900 * r,
          life: .4 + Math.random() * .15,
          scaleFrom: .07 * r,
          scaleTo: .05 * r,
          alphaFrom: 1,
          alphaTo: .6,
          tint: Math.random() < .5 ? i.dustDark : i.dust,
          rotation: Math.random() * 6.28,
          rotationSpeed: 8,
          depthScale: r
        }
      })
    }
    bajaElAtaque(e) {
      if (!e.isAlive) return;
      let t = S(e),
        n = C(e.pos, t, this.ctx.fx.camX),
        r = n.s,
        i = t * r * .9;
      this.ctx.fx.particles.burst(12, e => ({
        texture: m().streak,
        x: n.x + (e / 11 - .5) * i,
        y: n.y - t * r * (.5 + Math.random() * .2),
        vx: 0,
        vy: (150 + Math.random() * 60) * r,
        drag: 1.2,
        life: .36 + Math.random() * .1,
        scaleFrom: .3 * r,
        scaleTo: .12 * r,
        alphaFrom: .9,
        alphaTo: 0,
        tint: e % 2 == 0 ? A.verde : A.baja,
        faceVelocity: !0,
        stretch: 2.6,
        depthScale: r
      })), e.flashTint(A.baja, .18)
    }
    polvo(t, n, r = this.caster) {
      let i = m(),
        a = v(e(this.ctx)),
        o = r.feetScreenPoint,
        s = r.depthScale,
        c = y(r.pos, this.regla.dir, this.ctx.fx.camX);
      this.ctx.fx.smoke.burst(t, e => {
        let r = e / t * Math.PI * 2 + Math.random() * .3,
          l = n * (.6 + Math.random() * .6) * s;
        return {
          texture: i.puff,
          x: o.x,
          y: o.y,
          vx: Math.cos(r) * l - c.x * 40 * s,
          vy: Math.sin(r) * l * .35 - 10 * s,
          drag: 3,
          life: .45 + Math.random() * .25,
          scaleFrom: .14 * s,
          scaleTo: .45 * s,
          alphaFrom: .5,
          alphaTo: 0,
          tint: Math.random() < .6 ? a.dust : a.dustDark,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: s
        }
      })
    }
    motas(e) {
      if (!this.caster.isAlive || Math.random() > .75) return;
      let t = C(this.caster.pos, S(this.caster), this.ctx.fx.camX),
        n = t.s,
        r = Math.random() * Math.PI * 2,
        i = (30 + Math.random() * 14) * n,
        a = .14;
      this.ctx.fx.particles.spawn({
        texture: m().streak,
        x: t.x + Math.cos(r) * i,
        y: t.y + Math.sin(r) * i,
        vx: -Math.cos(r) * (i / a),
        vy: -Math.sin(r) * (i / a),
        life: a,
        scaleFrom: .2 * n,
        scaleTo: .06 * n,
        alphaFrom: .4,
        alphaTo: .5 + .5 * e,
        tint: 10217532,
        faceVelocity: !0,
        stretch: 2,
        depthScale: n
      })
    }
    rayas() {
      let e = C(this.regla.pos, S(this.caster), this.ctx.fx.camX),
        t = e.s,
        n = y(this.regla.pos, this.regla.dir, this.ctx.fx.camX);
      for (let r = 0; r < 3; r++) {
        let i = (Math.random() - .5) * 44 * this.zone * t;
        this.ctx.fx.particles.spawn({
          texture: m().streak,
          x: e.x - n.y * i - n.x * 20 * this.zone * t,
          y: e.y + n.x * i - n.y * 20 * this.zone * t,
          vx: -n.x * 220 * t,
          vy: -n.y * 220 * t,
          drag: 4,
          life: .18,
          scaleFrom: .4 * t,
          scaleTo: .08 * t,
          alphaFrom: .75,
          alphaTo: 0,
          tint: r === 0 ? 15400912 : A.verde,
          faceVelocity: !0,
          stretch: 4,
          depthScale: t
        })
      }
    }
  },
  M = (e, t, n, r, i) => {
    let a = D(e, t, n, r);
    return i?.(a), s(e).add(a), !0
  },
  N = {
    ...r,
    cast: (e, t, n, r) => M(e, t, n, r),
    bot: {
      wants: (e, {
        d: t
      }) => t <= f(e) * .85,
      lead: (e, t) => _(T.aviso, e.velocidad ?? T.velocidad, t)
    },
    cast: (e, t, n, r) => M(e, t, n, r, t => e.fx.add(new j(e, t))),
    indicator: b
  };
export {
  N as
  default
};
