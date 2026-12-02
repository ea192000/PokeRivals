/* RESERVADO / sinAprendiz: nadie en el roster actual lo aprende.
 * El movimiento existe para cuando se agregue la especie que lo use.
 * NO agregarlo a MissingNo. ni a movimientosArena de mones que no lo aprendan.
 * En manifest.json la ficha lleva "sinAprendiz": true. Al sumar esa especie, quitar el flag.
 */
import {
  $ as e,
  ja as t
} from "/js/rules/regions.js";
import {
  D as n,
  Q as r,
  gt as i,
  l as a,
  o,
  vt as s
} from "/js/game/curves.js";
import {
  f as c,
  o as l,
  t as u,
  u as d
} from "/js/game/textures.js";
import {
  l as f
} from "/js/rules/rules.js";
import {
  t as p
} from "/js/game/battle-events.js";
import {
  t as m
} from "/js/game/visual-random.js";
import {
  r as h
} from "/js/game/shader-mesh.js";
import {
  o as g,
  s as _,
  t as v
} from "/js/rules/dust-cloud-rule.js";
import {
  n as y,
  t as b
} from "/js/effects/johto-meshes.js";
import {
  t as x
} from "/js/effects/landing.js";
var S = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uBaja;
${d}
${l}
// un copo redondo: 1 adentro, 0 afuera, con su luz propia (arriba a la izquierda) en .y
vec2 copo(vec2 p, vec2 c, float r) {
  vec2 d = (p - c) * vec2(1.0, 1.12);
  float k = 1.0 - smoothstep(r * 0.5, r, length(d));
  return vec2(k, clamp(0.62 - (d.y + d.x * 0.35) / r * 0.55, 0.0, 1.0));
}
void main() {
  vec2 p = vUV;
  // siete copos en una fila baja, más altos al centro, que respiran; uBaja los asienta al apagarse
  float dens = 0.0;
  float luz = 0.0;
  for (int i = 0; i < 7; i++) {
    float f = float(i);
    float x = -0.62 + f * 0.207;
    float r = (0.38 - abs(x) * 0.2 + 0.035 * sin(uTime * 0.7 + f * 1.7 + uSeed)) * (1.0 - uBaja * 0.35);
    vec2 c = vec2(x + 0.035 * sin(uTime * 0.4 + f * 2.1), 0.36 + abs(x) * 0.3 - 0.05 * cos(uTime * 0.5 + f * 2.3) + uBaja * 0.25);
    vec2 k = copo(p, c, r);
    luz = k.x > dens ? k.y : luz;
    dens = max(dens, k.x);
  }
  dens *= 1.0 - smoothstep(0.74, 0.86, p.y);
  // el borde se deshilacha con ruido; adentro queda un velo que deja ver al que está en la nube
  float n = fbm(p * vec2(5.0, 6.0) + vec2(uTime * 0.08 + uSeed, -uTime * 0.05));
  float cuerpo = smoothstep(0.12, 0.55, dens + (n - 0.5) * 0.55);
  float canto = cuerpo * (1.0 - smoothstep(0.45, 0.95, dens));
  luz = clamp(luz + (n - 0.5) * 0.5, 0.0, 1.0);
  vec3 col = mix(vec3(0.7, 0.67, 0.63), vec3(1.0, 0.995, 0.98), luz);
  float alfa = (cuerpo * 0.42 + canto * 0.42) * uPower;
  finalColor = vec4(col * alfa, alfa);
}
`,
  C = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uHalf;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uR;
uniform float uDis;
${d}
${l}
void main() {
  vec2 w = vUV * uHalf;
  float r = length(w);
  float a = atan(w.y, w.x);
  float borde = uR * (0.86 + 0.24 * fbm(vec2(a * 2.6 + uSeed, uTime * 0.12)));
  float dentro = 1.0 - smoothstep(borde * 0.82, borde, r);
  float pelusa = fbm(w * 0.16 + vec2(uSeed, uTime * 0.05));
  float manchas = smoothstep(0.3, 0.62, pelusa) * dentro;
  float halo = (1.0 - smoothstep(borde * 0.9, borde * 1.25, r)) * (1.0 - manchas);
  float queda = smoothstep(uDis - 0.08, uDis + 0.08, pelusa);
  vec3 col = mix(vec3(0.82, 0.8, 0.77), vec3(0.99, 0.985, 0.97), smoothstep(0.4, 0.8, pelusa));
  float aBlanco = manchas * 0.85;
  float aSombra = halo * 0.28;
  float alfa = (aBlanco + aSombra * (1.0 - aBlanco)) * queda * uPower;
  vec3 c = mix(vec3(0.3, 0.29, 0.27), col, aBlanco / max(1e-4, aBlanco + aSombra * (1.0 - aBlanco)));
  vec2 e = abs(vUV);
  alfa *= 1.0 - smoothstep(0.9, 1.0, max(e.x, e.y));
  finalColor = vec4(c * alfa, alfa);
}
`,
  w = [16777215, 16250094, 15525854, 13814978],
  T = () => w[Math.floor(m(0, w.length))] ?? 16777215,
  E = {
    alto: .8,
    growFrom: .4,
    chorro: 70,
    semillas: 18
  },
  D = class {
    ctx;
    regla;
    caster;
    volumen = new y(S, `esporagodon-nube`, {
      uTime: h(0),
      uSeed: h(Math.random() * 30),
      uPower: h(0),
      uBaja: h(0)
    });
    alfombra = new b(C, `esporagodon-piso`, {
      uTime: h(0),
      uSeed: h(Math.random() * 30),
      uPower: h(0),
      uR: h(1),
      uDis: h(-1)
    });
    marks;
    from;
    soltarOyente;
    t = 0;
    squashReset = !1;
    chorroAcc = 0;
    semillaAcc = 0;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster;
      let r = t.tiempos,
        i = r.sacude + r.vuelo;
      this.marks = {
        sacude: r.sacude,
        desde: i,
        hasta: i + r.activa,
        fin: i + r.activa + r.apaga
      }, this.from = this.caster.bodyScreenPoint, e.fx.floor.addChild(this.alfombra.mesh), (this.caster.container.parent ?? e.fx.world).addChild(this.volumen.mesh), this.soltarOyente = s(e).escuchar(r => {
        r.tipo === `fase` && r.proceso === t.id && r.a && (r.nombre === `entra` ? this.mechonesEn(r.a, 16) : r.nombre === `inmune` && e.fx.floatingText(n(r.a), p().sinEfecto, 12303291, r.a.depthScale * .85))
      })
    }
    update(e) {
      this.t += e;
      let t = this.regla;
      return t.fizzled ? (this.mechonesEn(this.caster, 10), !0) : t.fase === `sacude` ? (this.sacudir(e), !1) : (this.squashReset ||= (this.caster.setSquash(1), !0), t.fase === `vuelo` && this.chorro(e), (t.fase === `nube` || t.fase === `apaga`) && this.semillas(e), this.dibujarNube(), t.fase === `fin`)
    }
    destroy() {
      this.soltarOyente(), this.squashReset || this.caster.setSquash(1), this.volumen.destroy(), this.alfombra.destroy()
    }
    sacudir(e) {
      let t = a(this.t, 0, this.marks.sacude),
        n = Math.sin(this.t * 55) * .05 * (1 - t * .5);
      for (this.caster.setSquash(1 - Math.abs(n) * .6, 1 + n), this.chorroAcc += e * 40; this.chorroAcc >= 1;) --this.chorroAcc, this.mechon(this.caster.bodyScreenPoint.x, this.caster.bodyScreenPoint.y, this.caster.depthScale, 40)
    }
    dibujarNube() {
      let e = this.t,
        n = this.marks,
        r = a(e, n.sacude, n.desde),
        i = a(e, n.hasta, n.fin),
        s = E.growFrom + (1 - E.growFrom) * o(r),
        c = Math.min(1, o(r) * 1.3),
        l = this.regla.radio * s * (1 + .03 * Math.sin(e * 2.4)),
        u = this.regla.centro,
        d = this.alfombra.uniforms;
      d.uTime = e, d.uR = l, d.uPower = c, d.uDis = i <= 0 ? -1 : -.4 + 1.5 * i, this.alfombra.apoyar(u, l * 1.35, this.ctx.fx.camX);
      let f = t(u.x, u.z, this.ctx.fx.camX),
        p = l * 1.1 * f.scale,
        m = l * E.alto * f.scale * (.55 + .45 * s);
      this.volumen.ubicar(f.sx, f.sy - m * .7, p, m, 0, -u.z + l * .4);
      let h = this.volumen.uniforms;
      h.uTime = e, h.uPower = c * (1 - i * i), h.uBaja = i
    }
    chorro(e) {
      let n = t(this.regla.centro.x, this.regla.centro.z, this.ctx.fx.camX),
        r = this.caster.isAlive ? this.caster.bodyScreenPoint : this.from,
        i = a(this.t, this.marks.sacude, this.marks.desde);
      for (this.chorroAcc += e * E.chorro; this.chorroAcc >= 1;) {
        --this.chorroAcc;
        let e = m(0, Math.min(1, i * 1.25)),
          t = Math.sin(e * Math.PI) * 34 * n.scale;
        this.mechon(r.x + (n.sx - r.x) * e + m(-8, 8) * n.scale, r.y + (n.sy - 14 * n.scale - r.y) * e - t, n.scale, 14)
      }
    }
    semillas(e) {
      let n = 1 - a(this.t, this.marks.hasta, this.marks.fin);
      this.semillaAcc += e * E.semillas * n;
      let r = u();
      for (; this.semillaAcc >= 1;) {
        --this.semillaAcc;
        let e = m(0, Math.PI * 2),
          n = Math.sqrt(m(0, 1)) * this.regla.radio,
          i = t(this.regla.centro.x + Math.cos(e) * n, this.regla.centro.z + Math.sin(e) * n, this.ctx.fx.camX),
          a = i.scale;
        this.ctx.fx.particles.spawn({
          texture: r.puff,
          x: i.sx,
          y: i.sy - m(20, 48) * a,
          vx: m(-12, 12) * a,
          vy: -m(4, 14) * a,
          gravity: 10 * a,
          drag: .6,
          life: m(1.1, 1.8),
          scaleFrom: m(.05, .09) * a,
          scaleTo: .03 * a,
          alphaFrom: .95,
          alphaTo: 0,
          tint: T(),
          blend: `normal`,
          rotation: m(0, 6.28),
          rotationSpeed: m(-2, 2),
          depthScale: a
        })
      }
    }
    mechonesEn(e, t) {
      let n = e.bodyScreenPoint;
      for (let r = 0; r < t; r++) this.mechon(n.x + m(-10, 10) * e.depthScale, n.y + m(-10, 8) * e.depthScale, e.depthScale, 16, .9)
    }
    mechon(e, t, n, r, i = .7) {
      let a = m(0, Math.PI * 2),
        o = m(.4, 1) * r * n;
      this.ctx.fx.particles.spawn({
        texture: u().puff,
        x: e,
        y: t,
        vx: Math.cos(a) * o,
        vy: Math.sin(a) * o * .6 - 6 * n,
        drag: 2.2,
        gravity: 14 * n,
        life: i * m(.7, 1.2),
        scaleFrom: m(.08, .14) * n,
        scaleTo: m(.16, .24) * n,
        alphaFrom: .95,
        alphaTo: 0,
        tint: T(),
        blend: `normal`,
        rotation: m(0, 6.28),
        rotationSpeed: m(-1.5, 1.5),
        depthScale: n
      })
    }
  };

function O(e, t, n, r, a) {
  let o = new v(e, t, n, f(e, t, r, c(n)), `cotton-spore`);
  return a?.(o), i(e).add(o), !0
}
var k = {
  ...e,
  cast: (e, t, n, r) => O(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n
    }) => t <= c(e) && n.stageOf(`velocidad`) > -2 && !_(n.tipos)
  },
  cast: (e, t, n, r) => O(e, t, n, r, t => e.fx.add(new D(e, t))),
  indicator: {
    draw: x(52, c),
    wouldHit(e) {
      let t = f(e.ctx, e.caster, e.cursor, c(e.move));
      return r(e.ctx, e.caster).some(n => !n.isInvulnerable && g(t, e.move.radio ?? 52, n.pos, n.estado, n.tipos))
    }
  }
};
export {
  k as
  default
};
