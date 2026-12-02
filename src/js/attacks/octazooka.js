import {
  N as e
} from "/js/rules/regions.js";
import {
  a as t,
  t as n,
  vt as r
} from "/js/game/curves.js";
import {
  _ as i,
  t as a,
  u as o
} from "/js/game/textures.js";
import {
  n as s
} from "/js/engine/canvas-renderer.js";
import {
  t as c
} from "/js/game/floor-shapes.js";
import {
  n as l,
  t as u
} from "/js/game/visual-random.js";
import {
  t as d
} from "/js/game/water-puddle.js";
import {
  t as f
} from "/js/engine/tinted-sprite.js";
import {
  n as p,
  r as m
} from "/js/game/shader-mesh.js";
import "/js/effects/beam-shared.js";
import {
  t as h
} from "/js/effects/body-shot.js";
import {
  n as g,
  s as _
} from "/js/effects/basics.js";
import {
  i as v,
  n as y
} from "/js/effects/crabhammer-shapes.js";
import {
  n as b
} from "/js/effects/water-jet-shared.js";
var x = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uUp;     // qué lado de y mira hacia arriba
uniform float uAspect;
uniform vec4 uColor;

const vec3 INK   = vec3(0.035, 0.04, 0.085);
const vec3 INK_B = vec3(0.12, 0.14, 0.28);
const vec3 DEEP  = vec3(0.04, 0.20, 0.46);
const vec3 WATER = vec3(0.18, 0.52, 0.90);
const vec3 FOAM  = vec3(0.91, 0.97, 1.00);

${o}

float fbm(vec2 p) {
  return 0.6 * noise(p) + 0.4 * noise(p * 2.13 + vec2(7.3, 1.7));
}

void main() {
  float t = uTime;
  float X = vUV.x * uAspect;
  float Y = vUV.y;
  float xc = uAspect - 1.0;
  float up = Y * uUp;

  // la cabeza: esfera de tinta con el borde que tiembla apenas
  vec2 hp = vec2(X - xc, up);
  float r = length(hp);
  float hn = noise(vec2(atan(hp.y, hp.x) * 1.6 + t * 4.0, t * 6.0 + uSeed));
  float head = 1.0 - smoothstep(0.84, 1.0, r + (hn - 0.5) * 0.14);
  float nz = sqrt(max(0.0, 1.0 - r * r));
  float diff = clamp(dot(vec3(hp, nz), normalize(vec3(-0.25, 0.7, 0.65))), 0.0, 1.0);
  float marmol = fbm(hp * 2.2 + vec2(t * 1.5, uSeed));
  vec3 hc = mix(INK, INK_B, diff * 0.7 + smoothstep(0.55, 0.8, marmol) * 0.35);
  float rim = pow(1.0 - nz, 2.2);
  hc = mix(hc, WATER, rim * 0.75);
  float brillo = 1.0 - smoothstep(0.0, 0.3, length(hp - vec2(-0.28, 0.42)));
  hc = mix(hc, FOAM, brillo * 0.85);

  // la cola: el chorro que empuja, del centro de la cabeza hacia atrás
  float u = clamp((xc - X) / max(xc + uAspect, 0.01), 0.0, 1.0);
  float wob = (noise(vec2(X * 1.3 - t * 14.0, uSeed)) - 0.5) * 0.5 * u;
  float tw = mix(0.7, 0.14, u);
  float tn = fbm(vec2(X * 1.4 + t * 18.0, Y * 2.6 + uSeed));
  float dd = abs(Y - wob) / tw + (tn - 0.5) * 0.7;
  float tail = (1.0 - smoothstep(0.55, 1.0, dd)) * (1.0 - step(xc, X - 0.2)) * (1.0 - smoothstep(0.6, 1.0, u + (tn - 0.5) * 0.35));
  float alma = 1.0 - smoothstep(0.15, 0.5, dd + u * 0.25);
  float vena = smoothstep(0.62, 0.82, noise(vec2(X * 3.0 + t * 26.0, Y * 6.0 + uSeed)));
  vec3 tc = mix(DEEP, WATER, 0.4 + 0.6 * clamp(0.5 + 0.5 * up / max(tw, 0.05), 0.0, 1.0));
  tc = mix(tc, FOAM, vena * (1.0 - alma) * 0.7);
  tc = mix(tc, mix(INK, INK_B, tn), alma * 0.9);
  float ta = tail * mix(0.62, 0.95, alma);

  vec3 col = mix(tc, hc, head);
  float a = max(head, ta) * uAlpha;
  finalColor = vec4(min(col, vec3(1.0)) * a, a) * uColor;
}
`,
  S = class extends p {
    constructor(e = Math.random() * 50) {
      super(new i({
        positions: new Float32Array(8),
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), {
        fragment: x,
        name: `octazooka`,
        grupo: `octazookaUniforms`,
        uniforms: {
          uTime: m(0),
          uSeed: m(e),
          uAlpha: m(1),
          uUp: m(1),
          uAspect: m(3)
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.ancho > .5;
      if (this.mesh.visible = t, !t) return;
      let n = Math.max(e.ancho, e.largo),
        r = e.x - e.ax * (n - e.ancho),
        i = e.y - e.ay * (n - e.ancho),
        a = -e.ay,
        o = e.ax,
        s = e.ax * n,
        c = e.ay * n,
        l = a * e.ancho,
        u = o * e.ancho;
      this.geometry.positions = new Float32Array([r - s - l, i - c - u, r + s - l, i + c - u, r + s + l, i + c + u, r - s + l, i - c + u]);
      let d = this.u;
      d.uTime = e.time, d.uAlpha = e.alpha, d.uAspect = n / e.ancho, d.uUp = o <= 0 ? 1 : -1
    }
  },
  C = {
    negra: 1053471,
    honda: 1909302,
    diluida: 3949922,
    mancha: 1580076,
    cara: 4871543
  },
  w = {
    espuma: 15399167,
    bruma: 14085375,
    fogonazo: 13627135
  },
  T = {
    ancho: 12,
    largo: 42,
    acorteMin: .45,
    infla: .08,
    retroceso: .2,
    vuelveRetroceso: .24,
    jirones: 40,
    charco: 30,
    manchas: 13,
    radioMancha: [3, 9],
    secado: 2.4,
    nube: 1.3,
    manchasCiego: 6,
    ciego: 2.6
  },
  E = class extends h {
    cola = Math.max(y * .7, T.secado, T.ciego) + .1;
    bala = this.pieza(new S);
    charco = this.pieza(new d);
    piso = this.pieza(new s);
    manchas = [];
    cegados = new Set;
    cara = [];
    golpe = null;
    salioEn = -1;
    aplastado = !1;
    acc = 0;
    accCarga = 0;
    accNube = 0;
    accCara = 0;
    constructor(e, t) {
      super(e, t), e.fx.floor.addChild(this.charco.mesh, this.piso), e.fx.world.addChild(this.bala.mesh), this.pieza({
        destroy: () => this.aplastar(1, 1)
      });
      let n = r(e).escuchar(e => {
        e.tipo === `cartel` && e.cual === `cegado` && this.cegados.add(e.a)
      });
      this.pieza({
        destroy: n
      })
    }
    enCarga(e, n, r) {
      let i = t(n, 1.6);
      this.aplastar(1 + T.infla * n, 1 - T.infla * .6 * n), this.dibujarBala(e, .7 * i, 0, .9 * Math.min(1, n * 3));
      let o = this.ctx.fx,
        s = a();
      for (this.accCarga += r * 40; this.accCarga >= 1;) {
        --this.accCarga;
        let t = u(0, Math.PI * 2),
          n = u(18, 30) * e.s,
          r = u(.16, .24),
          i = u(0, 1) < .6;
        o.particles.spawn({
          texture: i ? s.puff : s.disc,
          x: e.x + Math.cos(t) * n,
          y: e.y + Math.sin(t) * n,
          vx: -Math.cos(t) * n / r,
          vy: -Math.sin(t) * n / r,
          life: r,
          scaleFrom: (i ? .14 : .05) * e.s,
          scaleTo: .03 * e.s,
          alphaFrom: i ? .55 : .9,
          alphaTo: .2,
          tint: i ? l([C.negra, C.honda]) : w.espuma,
          rotation: u(0, 6.28),
          depthScale: e.s
        })
      }
    }
    alSalir(e) {
      this.salioEn = this.time;
      let t = this.ctx.fx,
        n = a();
      t.shake(3.2, .16), t.particles.spawn({
        texture: n.glow,
        x: e.x + e.ax * 8 * e.s,
        y: e.y + e.ay * 8 * e.s,
        life: .12,
        scaleFrom: .55 * e.s,
        scaleTo: .25 * e.s,
        alphaFrom: .9,
        alphaTo: 0,
        tint: w.fogonazo,
        blend: `add`,
        depthScale: e.s
      }), t.particles.burst(18, () => {
        let t = e.ang + u(-.5, .5),
          n = u(180, 340) * e.s;
        return b(e.x, e.y, Math.cos(t) * n, Math.sin(t) * n - 25 * e.s, e.s, .9, w.espuma)
      }), t.particles.burst(8, () => {
        let t = e.ang + u(-.35, .35),
          r = u(260, 420) * e.s;
        return {
          texture: n.streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * r,
          vy: Math.sin(t) * r,
          drag: 5,
          life: u(.12, .2),
          scaleFrom: .3 * e.s,
          scaleTo: .06 * e.s,
          alphaFrom: .95,
          alphaTo: 0,
          tint: w.espuma,
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: e.s
        }
      });
      for (let r = 0; r < 12; r++) {
        let i = r / 12 * Math.PI * 2,
          a = Math.cos(i),
          o = Math.sin(i) * .45,
          s = e.nx * a + e.ax * o,
          c = e.ny * a + e.ay * o,
          d = u(90, 130) * e.s;
        (o < 0 ? t.smoke : t.particles).spawn({
          texture: n.puff,
          x: e.x + s * 6 * e.s,
          y: e.y + c * 6 * e.s,
          vx: s * d + e.ax * 40 * e.s,
          vy: c * d + e.ay * 40 * e.s - 8 * e.s,
          drag: 3.2,
          life: u(.5, .7),
          scaleFrom: .2 * e.s,
          scaleTo: u(.5, .65) * e.s,
          alphaFrom: .65,
          alphaTo: 0,
          tint: l([C.negra, C.honda, C.diluida]),
          rotation: u(0, 6.28),
          rotationSpeed: u(-2, 2),
          depthScale: e.s
        })
      }
      t.particles.spawn({
        texture: n.ring,
        x: e.x + e.ax * 6 * e.s,
        y: e.y + e.ay * 6 * e.s,
        life: .2,
        scaleFrom: .1 * e.s,
        scaleTo: .62 * e.s,
        alphaFrom: .85,
        alphaTo: 0,
        tint: w.espuma,
        blend: `add`,
        depthScale: e.s
      }), t.particles.burst(10, () => {
        let t = e.ang + Math.PI + u(-.9, .9),
          n = u(90, 180) * e.s;
        return b(e.x, e.y, Math.cos(t) * n, Math.sin(t) * n - 70 * e.s, e.s, .7, w.espuma)
      });
      for (let r = 0; r < 3; r++) t.smoke.spawn({
        texture: n.puff,
        x: e.x - e.ax * 6 * e.s,
        y: e.y - e.ay * 6 * e.s,
        vx: -e.ax * u(30, 60) * e.s,
        vy: -e.ay * u(30, 60) * e.s - 10 * e.s,
        drag: 2.5,
        life: u(.4, .6),
        scaleFrom: .12 * e.s,
        scaleTo: .35 * e.s,
        alphaFrom: .35,
        alphaTo: 0,
        tint: C.diluida,
        rotation: u(0, 6.28),
        depthScale: e.s
      })
    }
    enVuelo(e, t) {
      this.retroceder(), this.dibujarBala(e, 1, 1, 1);
      let n = this.ctx.fx,
        r = a(),
        i = this.largoDe(e),
        o = e.x - e.ax * i * 1.6,
        s = e.y - e.ay * i * 1.6;
      for (this.acc += t * T.jirones; this.acc >= 1;) {
        --this.acc;
        let t = u(0, 1);
        if (t < .45) n.smoke.spawn({
          texture: r.puff,
          x: o + e.nx * u(-5, 5) * e.s,
          y: s + e.ny * u(-5, 5) * e.s,
          vx: -e.ax * u(10, 40) * e.s,
          vy: -e.ay * u(10, 40) * e.s - u(0, 12) * e.s,
          drag: 2,
          life: u(.5, .85),
          scaleFrom: .12 * e.s,
          scaleTo: u(.34, .5) * e.s,
          alphaFrom: u(.3, .45),
          alphaTo: 0,
          tint: l([C.honda, C.diluida, C.diluida]),
          rotation: u(0, 6.28),
          rotationSpeed: u(-2, 2),
          depthScale: e.s
        });
        else if (t < .75) n.particles.spawn({
          texture: r.streak,
          x: o + e.nx * u(-4, 4) * e.s,
          y: s + e.ny * u(-4, 4) * e.s,
          vx: e.ax * u(30, 80) * e.s,
          vy: e.ay * u(30, 80) * e.s,
          drag: 3,
          life: u(.14, .22),
          scaleFrom: .24 * e.s,
          scaleTo: .05 * e.s,
          alphaFrom: .75,
          alphaTo: 0,
          tint: l([C.honda, w.espuma]),
          faceVelocity: !0,
          stretch: 1.5,
          depthScale: e.s
        });
        else if (t < .92) {
          let t = u(0, 1) < .5 ? -1 : 1;
          n.particles.spawn(b(o, s, (-e.ax * 40 + e.nx * t * u(30, 70)) * e.s, e.ny * t * u(30, 70) * e.s - u(10, 40) * e.s, e.s, .8, w.espuma))
        } else this.gotaDeTinta(o, s, u(-30, 30) * e.s, -u(0, 30) * e.s, e.s)
      }
      this.dibujarPiso()
    }
    alGolpear(e) {
      this.golpe = e, this.reventar(e, 1);
      let t = e.blanco;
      if (!t) return;
      e.dano && t.flashTint(C.cara, .24);
      let n = t.bodyScreenPoint;
      this.tinta(n.x, n.y - 4 * e.s, e.s, 12, .42, 95)
    }
    alDisipar(e) {
      this.golpe = e, this.reventar(e, .6)
    }
    esconder() {
      this.bala.hide()
    }
    despues(e, t) {
      this.retroceder();
      let n = this.golpe;
      if (n) {
        let r = v(t * 1.4);
        this.charco.draw({
          center: n.en,
          radio: T.charco,
          camX: this.ctx.fx.camX,
          time: this.time,
          spread: r.spread,
          dry: r.dry,
          foam: r.foam,
          alpha: r.alpha * .9
        });
        let i = n.blanco;
        if (i && this.dibujarCara(i, e, t), i && t < T.nube)
          for (this.accNube += e * 10; this.accNube >= 1;) {
            --this.accNube;
            let e = i.bodyScreenPoint,
              t = i.depthScale;
            this.gotaDeTinta(e.x + u(-12, 12) * t, e.y + u(-8, 4) * t, u(-10, 10) * t, u(0, 20) * t, t)
          }
      }
      this.dibujarPiso()
    }
    dibujarCara(e, t, r) {
      if (!(this.cegados.has(e) && e.isAlive && e.menores.ceguera > 0 && r < T.ciego)) {
        for (let e of this.cara) e.nucleo.visible = e.halo.visible = !1;
        return
      }
      this.cara.length === 0 && this.crearCara();
      let i = e.depthScale || 1,
        a = e.feetScreenPoint,
        o = Math.max(10 * i, a.y - (e.barScreenAnchor.y + 8 * i)),
        s = {
          x: a.x,
          y: a.y - o * .68
        },
        c = n(r / .08),
        d = n((T.ciego - r) / .6);
      for (let e of this.cara) {
        let t = s.x + e.dx * o,
          n = s.y + e.dy * o + r * 4 * i,
          a = e.radio * i * (.6 + .4 * c);
        e.halo.visible = e.nucleo.visible = !0, e.halo.position.set(t, n), e.halo.scale.set(a * 3.4 / e.halo.texture.width), e.halo.alpha = .55 * c * d, e.nucleo.position.set(t, n), e.nucleo.scale.set(a * 2 / e.nucleo.texture.width), e.nucleo.alpha = .92 * c * d
      }
      for (this.accCara += t * 9 * d; this.accCara >= 1;) {
        --this.accCara;
        let e = l(this.cara);
        this.gotaDeTinta(e.nucleo.x, e.nucleo.y, u(-6, 6) * i, u(10, 30) * i, i)
      }
    }
    crearCara() {
      let e = a(),
        t = [],
        n = [];
      for (let r = 0; r < T.manchasCiego; r++) {
        let r = this.pieza(f(e.puff, C.diluida, `normal`)),
          i = this.pieza(f(e.disc, l([C.negra, C.honda]), `normal`));
        r.rotation = u(0, 6.28), t.push(r), n.push(i), this.cara.push({
          nucleo: i,
          halo: r,
          dx: u(-.2, .2),
          dy: u(-.12, .1),
          radio: u(3.5, 6.5)
        })
      }
      this.ctx.fx.world.addChild(...t, ...n)
    }
    largoDe(e) {
      return Math.max(T.ancho * 1.2, T.largo * Math.max(T.acorteMin, e.acorte)) * e.s
    }
    dibujarBala(e, t, n, r) {
      let i = 1 + .04 * Math.sin(this.time * 43),
        a = T.ancho * e.s * t * i,
        o = a + (this.largoDe(e) - T.ancho * e.s) * n;
      this.bala.draw({
        x: e.x,
        y: e.y,
        ax: e.ax,
        ay: e.ay,
        largo: o,
        ancho: a,
        time: this.time,
        alpha: r
      })
    }
    retroceder() {
      if (this.salioEn < 0 || !this.aplastado) return;
      let e = n((this.time - this.salioEn) / T.vuelveRetroceso);
      if (e >= 1) {
        this.aplastar(1, 1);
        return
      }
      let r = T.retroceso * (1 - t(e, 2));
      this.aplastar(1 + r * .7, 1 - r)
    }
    aplastar(e, t) {
      !this.caster.isRetired && this.caster.isAlive && (this.aplastado = e !== 1 || t !== 1, this.caster.setSquash(e, t))
    }
    reventar(e, t) {
      let n = this.ctx.fx,
        r = a();
      n.particles.spawn({
        texture: r.ring,
        x: e.x,
        y: e.y,
        life: .3,
        scaleFrom: .12 * e.s,
        scaleTo: .8 * e.s * t,
        alphaFrom: .75,
        alphaTo: 0,
        tint: C.honda,
        depthScale: e.s
      }), n.particles.burst(Math.round(22 * t), () => {
        let t = u(0, Math.PI * 2),
          n = u(130, 270) * e.s;
        return {
          texture: r.streak,
          x: e.x,
          y: e.y,
          vx: Math.cos(t) * n,
          vy: Math.sin(t) * n * .8,
          drag: 4,
          life: u(.18, .3),
          scaleFrom: .3 * e.s,
          scaleTo: .06 * e.s,
          alphaFrom: .95,
          alphaTo: 0,
          tint: l([C.negra, C.honda, C.honda, w.espuma]),
          faceVelocity: !0,
          stretch: 1.6,
          depthScale: e.s
        }
      }), n.particles.burst(Math.round(26 * t), () => {
        let t = e.ang + Math.PI + u(-1.6, 1.6),
          n = u(120, 260) * e.s;
        return b(e.x, e.y, Math.cos(t) * n, Math.sin(t) * n - 50 * e.s, e.s, 1, w.espuma)
      });
      for (let n = 0; n < Math.round(11 * t); n++) this.gotaDeTinta(e.x, e.y, u(-140, 140) * e.s, -u(50, 160) * e.s, e.s);
      let i = this.time;
      for (let n = 0; n < Math.round(T.manchas * t); n++) {
        let n = u(0, Math.PI * 2),
          r = u(0, 26) * t;
        this.manchas.push({
          en: {
            x: e.en.x + Math.cos(n) * r,
            z: e.en.z + Math.sin(n) * r
          },
          r: u(...T.radioMancha) * t,
          t: i
        })
      }
    }
    tinta(e, t, n, r, i, o) {
      let s = this.ctx.fx;
      for (let c = 0; c < r; c++) {
        let r = c % 2 == 0,
          d = u(0, Math.PI * 2),
          f = u(.3, 1) * o * n;
        (r ? s.smoke : s.particles).spawn({
          texture: a().puff,
          x: e + u(-6, 6) * n,
          y: t + u(-6, 6) * n,
          vx: Math.cos(d) * f,
          vy: Math.sin(d) * f * .6 - u(5, 20) * n,
          drag: 2,
          life: u(.9, 1.5),
          scaleFrom: .3 * n,
          scaleTo: u(.9, 1.3) * n,
          alphaFrom: r ? i : i * .5,
          alphaTo: 0,
          tint: l([C.negra, C.honda, C.diluida]),
          rotation: u(0, 6.28),
          rotationSpeed: u(-1.5, 1.5),
          depthScale: n
        })
      }
    }
    gotaDeTinta(e, t, n, r, i) {
      this.ctx.fx.particles.spawn({
        texture: a().drop,
        x: e,
        y: t,
        vx: n,
        vy: r,
        gravity: 700 * i,
        drag: .5,
        life: u(.35, .6),
        scaleFrom: u(.08, .13) * i,
        scaleTo: .05 * i,
        alphaFrom: 1,
        alphaTo: .4,
        tint: C.honda,
        faceVelocity: !0,
        stretch: 1.6,
        depthScale: i
      })
    }
    dibujarPiso() {
      let e = this.piso;
      e.clear();
      let t = this.ctx.fx.camX;
      for (let n of this.manchas) {
        let r = (this.time - n.t) / T.secado;
        if (r >= 1) continue;
        let i = Math.min(1, (this.time - n.t) / .1);
        c(e, n.en, n.r * (.5 + .5 * i), t, C.mancha, .5 * (1 - r * r)), c(e, {
          x: n.en.x + n.r * .3,
          z: n.en.z - n.r * .2
        }, n.r * .5 * i, t, C.negra, .35 * (1 - r))
      }
    }
  },
  D = {
    ...e,
    ..._,
    ...g(E)
  };
export {
  D as
  default
};
