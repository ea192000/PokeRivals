import {
  ja as e
} from "/js/rules/regions.js";
import {
  a as t,
  c as n,
  l as r,
  o as i,
  vt as a
} from "/js/game/curves.js";
import {
  o,
  t as s,
  u as c
} from "/js/game/textures.js";
import {
  a as l,
  c as u,
  l as d,
  n as f,
  o as p,
  r as m,
  s as h
} from "/js/effects/fire-torpedo.js";
import {
  a as g
} from "/js/effects/crabhammer-shapes.js";
import {
  i as _
} from "/js/effects/charge-shared.js";
import {
  a as v,
  i as y,
  o as b
} from "/js/effects/round-trip.js";
import {
  t as x
} from "/js/effects/splash-crown.js";
var S = `
const vec3 DEEP  = vec3(0.05, 0.25, 0.52);
const vec3 WATER = vec3(0.20, 0.56, 0.90);
const vec3 FOAM  = vec3(0.90, 0.96, 1.00);
const vec3 SKY   = vec3(0.80, 0.91, 1.00);
${o}
`,
  C = 2.4;

function w(e) {
  return 1.08 + 1.3199999999999998 * (Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 0)
}

function T(e) {
  let t = Math.hypot(e.axisX, e.axisY) || 1,
    n = e.axisX / t,
    r = e.axisY / t,
    i = Math.max(.3, Math.min(1, e.foreshorten)),
    a = -(m(e.tail, e.stretch) + f.cola),
    o = w(e.stretch) + f.nariz,
    s = f.ancho,
    c = (t, a) => [e.cx + n * t * e.radius * i - r * a * e.radius, e.cy + r * t * e.radius * i + n * a * e.radius];
  return {
    positions: new Float32Array([...c(a, -s), ...c(o, -s), ...c(o, s), ...c(a, s)]),
    uvs: new Float32Array([a, -s, o, -s, o, s, a, s])
  }
}
var E = `${p}
${c}
${S}

// largo de la nariz en radios: media bola al encenderse, ojiva larga con envión (= cometNose de TS)
float cometNose(float st) {
  return mix(1.08, ${C.toFixed(2)}, st);
}

// medio ancho en s (radios), cola que se afina hacia atrás; adelante, de bola (encendido) a ojiva:
// 1 - (s/L)^k arranca liso desde el cuerpo y termina en punta (pendiente finita en s = L)
float profile(float s, float nose, float lt, float st) {
  if (s >= 0.0) {
    float ball = sqrt(max(0.0, 1.0 - (s / 1.08) * (s / 1.08)));
    float ogive = max(0.0, 1.0 - pow(min(s / nose, 1.0), mix(2.0, 1.55, st)));
    return mix(ball, ogive, smoothstep(0.15, 0.75, st));
  }
  float x = clamp(-s / lt, 0.0, 1.0);
  return pow(max(0.0, 1.0 - pow(x, mix(2.0, 1.15, st))), mix(0.5, 1.0, st));
}

void main() {
  float s = vUV.x;
  float r = vUV.y;
  float t = uTime;
  float st = clamp(uStretch, 0.0, 1.0);
  float nose = cometNose(st);
  float lt = mix(1.08, max(1.08, uTail), st);
  float tailF = clamp(-s / lt, 0.0, 1.0);
  // la ojiva: 0 en el cuerpo, 1 en la punta (solo con envión)
  float tipF = clamp(s / nose, 0.0, 1.0) * smoothstep(0.15, 0.75, st);

  // agua que corre hacia atrás: vetas largas torcidas por un segundo ruido
  vec2 q = vec2(s * 1.3 + t * mix(5.0, 14.0, st), r * 2.2 + uSeed);
  vec2 w = vec2(fbm(q), fbm(q + vec2(5.2, 1.3)));
  float n = fbm(q * 1.2 + (w - 0.5) * 1.6);
  float streak = fbm(vec2(s * 0.8 + t * mix(6.0, 16.0, st), r * 7.0 + (w.x - 0.5) * 2.0));

  float body0 = profile(s, nose, lt, st);
  // la punta es lisa (el ruido del borde se apaga hacia ella): se lee el cono
  float rough = 1.0 - 0.85 * tipF;
  float rho = body0 * (1.0 + (n - 0.5) * mix(0.3, 1.1, tailF) * rough);
  // borde por distancia y blando: se deshace en espuma; en la punta, banda angosta (si no se redondea)
  float edge = rho - abs(r);
  float body = smoothstep(-0.08 * rough - 0.02, mix(0.5, 0.1, tipF), edge + (n - 0.5) * 0.35 * rough);
  body *= smoothstep(0.0, 0.35, n + 0.95 - tailF * 1.2);

  // el agua como volumen: normal de un cilindro a lo largo del eje, con el relieve de las vetas
  float ay = clamp(r / max(rho, 0.05), -1.0, 1.0);
  vec3 nrm = normalize(vec3((streak - 0.5) * 0.5, ay, sqrt(max(0.0, 1.0 - ay * ay))));
  float diff = clamp(0.35 + 0.65 * dot(nrm, normalize(vec3(-0.3, -0.6, 0.75))), 0.0, 1.0);
  float spec = pow(max(0.0, dot(nrm, normalize(vec3(-0.2, -0.75, 0.65)))), 24.0) * smoothstep(-0.6, 0.6, s + 0.4);
  float fres = pow(1.0 - nrm.z, 2.5);

  // espuma batida en la nariz (sin envión) y en el borde que se rompe; la ojiva queda limpia
  float foam = smoothstep(0.55, 1.0, s / nose + (n - 0.5) * 0.6) * (1.0 - smoothstep(0.1, 0.6, st));
  foam += smoothstep(0.12, 0.0, edge) * 0.6 * body * rough;
  foam = clamp(foam + smoothstep(0.66, 0.9, streak) * 0.25 * rough, 0.0, 1.0);
  // el agua gira alrededor del cuerpo: hélices de espuma que nacen detrás de la punta y corren hacia la
  // cola, más apretadas y marcadas en el hombro de la ojiva
  float ang = asin(ay);
  float shoulder = smoothstep(0.85, 0.35, tipF) * smoothstep(-1.8, -0.1, s) * smoothstep(0.15, 0.75, st);
  // en el hombro: anillos finos y seguidos que se curvan alrededor del cuerpo (espiral); atrás, las
  // dos hélices anchas de siempre que se van apagando hacia la cola
  float helix = sin(s * mix(3.2, 13.0, shoulder) - t * mix(10.0, 22.0, st) + ang * mix(2.0, 4.5, shoulder) + (n - 0.5) * mix(2.5, 1.2, shoulder));
  float swirl = smoothstep(mix(0.55, 0.8, shoulder), 0.98, helix) * smoothstep(-0.2, 0.3, edge) * (1.0 - 0.6 * tailF) * (1.0 - smoothstep(0.5, 0.85, tipF));
  foam = clamp(foam + swirl * mix(0.55, 0.8, shoulder), 0.0, 1.0);

  vec3 col = mix(DEEP, WATER, 0.1 + 0.8 * diff);
  col += SKY * fres * 0.2;
  // la punta: agua clara y densa (azul, no blanca: contra la arena se tiene que leer el cono), con un
  // filo de luz en el lomo y la punta misma encendida
  col = mix(col, mix(WATER, SKY, 0.15 + 0.35 * diff), tipF * 0.6);
  col = mix(col, FOAM, foam * 0.85);
  float lomo = smoothstep(0.14, 0.02, edge) * smoothstep(0.2, 0.6, tipF);
  col += vec3(spec * 0.9 + lomo * 0.45 + pow(tipF, 4.0) * 0.5 * smoothstep(0.0, 0.3, edge));

  // traslúcida al medio (se ve el cuerpo), más densa en el borde y en la espuma
  float a = body * (0.6 + 0.3 * abs(ay) * abs(ay) + 0.4 * foam + 0.25 * spec + 0.45 * tipF + 0.3 * lomo) * (1.0 - 0.35 * tailF);
  a = clamp(a, 0.0, 0.95) * uAlpha;
  finalColor = vec4(min(col, vec3(1.0)) * a, a) * uColor;
}
`,
  D = class extends l {
    constructor(e = Math.random() * 50) {
      super(E, `water-comet`, T, e)
    }
  },
  O = `${h}
${c}
${S}

void main() {
  float bt = vUV.x;
  float v = vUV.y;
  float age = max(0.0, uTime - bt);
  float f = clamp(age / uLife, 0.0, 1.0);
  // puntas: la más vieja se afina (sin corte recto); la nueva queda debajo del chorro
  float ends = smoothstep(uBirth0, uBirth0 + 0.05, bt) * (1.0 - smoothstep(uBirth1 - 0.025, uBirth1 + 0.001, bt) * 0.6);
  // el agua corre a lo largo (hacia atrás, hacia lo viejo) y se riza
  float n = fbm(vec2(bt * 26.0 + uSeed + uTime * 4.0, v * 1.4 + uTime * 0.4));
  float n2 = fbm(vec2(bt * 40.0 + uTime * 7.0, v * 3.2 - uSeed));

  if (uFloor > 0.5) {
    // la arena mojada: más oscura y azulada al medio, con un borde de espuma que se seca
    float wet = exp(-v * v * 1.8) * (1.0 - smoothstep(0.35, 1.0, f)) * ends;
    float rim = smoothstep(0.45, 0.0, abs(abs(v) - 0.75 + (n - 0.5) * 0.4)) * (1.0 - f) * ends;
    float a = clamp(wet * (0.35 + 0.15 * n) + rim * 0.25, 0.0, 0.6) * uAlpha;
    vec3 col = mix(vec3(0.16, 0.20, 0.26), FOAM, clamp(rim * 1.2 - wet * 0.3, 0.0, 1.0));
    finalColor = vec4(col * a, a) * uColor;
    return;
  }

  // el chorro se afina con la edad y el borde se disuelve en espuma (banda blanda, sin línea)
  float thick = (1.0 - 0.7 * f) * ends;
  float edge = thick - abs(v) + (n - 0.5) * (0.35 + 0.7 * f) + (n2 - 0.5) * 0.2;
  float m = smoothstep(0.0, 0.45, edge);
  // con la edad se rompe en jirones y gotas
  m *= smoothstep(f * 1.1 - 0.12, f * 1.1 + 0.22, n + 0.12);
  float ay = clamp(v / max(thick, 0.05), -1.0, 1.0);
  float diff = clamp(0.4 + 0.6 * (1.0 - abs(ay)) - 0.3 * ay, 0.0, 1.0);
  float spec = pow(max(0.0, 1.0 - abs(ay + 0.4)), 10.0) * smoothstep(0.4, 0.75, n2) * (1.0 - f);
  float foam = clamp(smoothstep(0.62, 0.9, n2) * 0.7 + smoothstep(0.15, 0.0, edge) * 0.7 + f * 0.5, 0.0, 1.0);
  vec3 col = mix(DEEP, WATER, 0.3 + 0.7 * diff);
  col = mix(col, FOAM, foam * 0.8);
  col += vec3(spec * 0.8);
  float a = m * (0.62 + 0.3 * foam) * (1.0 - f * f) * uAlpha;
  finalColor = vec4(min(col, vec3(1.0)) * a, a * 0.9) * uColor;
}
`,
  k = class extends u {
    constructor(e, t = Math.random() * 50) {
      super(e, O, `water-trail`, t)
    }
  },
  A = {
    deep: 2060226,
    water: 4169704,
    sheet: 8374527,
    foam: 15399167,
    mist: 13231871,
    flash: 14677247
  },
  j = {
    radiusOfFrame: .56,
    tailMin: 1,
    tailMax: 3.2,
    tailGrowth: 60,
    stretchIn: .06,
    trailLife: .8,
    trailHalf: 22,
    floorHalf: 30,
    fade: .18,
    splash: 22,
    viraje: .66
  },
  M = {
    aire: j.trailHalf,
    piso: j.floorHalf,
    vida: j.trailLife,
    vidaPiso: j.trailLife * 1.6
  },
  N = {
    gather: 80,
    spray: 150,
    drops: 26
  },
  P = class {
    ctx;
    regla;
    tam;
    estelas;
    caster;
    comet = new D;
    trail = new k(!1);
    floorTrail = new k(!0);
    crownBack = new x(-1);
    crownFront = new x(1);
    samples = [];
    acc = {
      gather: 0,
      spray: 0,
      drops: 0
    };
    pendientes = [];
    soltarOyente;
    time = 0;
    outStart = -1;
    stretch = 0;
    fadeFrom = -1;
    splash = null;
    ahogado = !1;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, this.tam = t.move.id === `flip-turn` ? j.viraje : 1, this.estelas = {
        ...M,
        aire: M.aire * this.tam,
        piso: M.piso * this.tam
      };
      let n = this.caster.container.parent ?? e.fx.world;
      e.fx.floor.addChild(this.floorTrail.mesh), e.fx.behind.addChild(this.trail.mesh), n.addChild(this.crownBack.mesh, this.crownFront.mesh), e.fx.world.addChild(this.comet.mesh), this.soltarOyente = a(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push({
          nombre: e.nombre,
          a: e.a
        })
      })
    }
    update(e) {
      this.time += e;
      let a = this.regla.fase;
      (a === `out` || a === `stop` || a === `back`) && this.caster.isAlive && this.caster.applyProjection(this.ctx.fx.camX);
      for (let e of this.pendientes.splice(0)) this.alFase(e.nombre, e.a);
      if (this.ahogado) return !0;
      switch (a) {
        case `charge`: {
          let n = r(this.regla.tFase, 0, this.regla.perfil.aviso);
          this.stretch = .3 * i(n), this.drawComet(.55 + .45 * t(n, 1.8), Math.min(1, n * 2.5)), this.emitGather(e);
          break
        }
        case `out`: {
          let t = i(r(this.time - this.outStart, 0, j.stretchIn));
          this.stretch = n(.3, 1, t), this.pushSample(), this.drawComet(1, 1), this.emitPath(e);
          break
        }
        case `stop`:
          this.drawComet(1, 1);
          break;
        case `back`:
          this.pushSample(), this.drawComet(1, 1), this.emitPath(e);
          break;
        case `recover`:
        case `linger`:
          this.drawCometFade()
      }
      return this.drawTrail(), this.drawSplash(), a === `linger` && this.soltarOyente(), a === `linger` && this.isFaded()
    }
    destroy() {
      this.soltarOyente(), this.comet.destroy(), this.trail.destroy(), this.floorTrail.destroy(), this.crownBack.destroy(), this.crownFront.destroy()
    }
    alFase(e, t) {
      switch (e) {
        case `ahogo`:
          this.comet.hide(), this.ahogado = !0;
          break;
        case `out`:
          this.outStart = this.time, this.splash = {
            at: this.regla.origen,
            start: this.time,
            size: .8
          }, this.emitLaunch();
          break;
        case `golpe`:
          if (!t) break;
          this.pushSample(), this.ctx.fx.shake(this.regla.perfil.vuelta ? 6 : 7, .22), this.ctx.fx.flash(A.flash, .1, .1), this.emitImpact(t);
          break;
        case `fallo`:
          this.pushSample();
          break;
        case `aterriza`:
          this.pushSample(), this.splash = {
            at: this.caster.pos,
            start: this.time,
            size: .7
          }, this.emitLaunch();
          break;
        case `recover`:
          this.fadeFrom = this.time
      }
    }
    isFaded() {
      let e = this.samples[this.samples.length - 1],
        t = !e || this.time - e.t >= j.trailLife,
        n = this.fadeFrom >= 0 && this.time - this.fadeFrom >= j.fade,
        r = !this.splash || g(this.time - this.splash.start).alpha <= 0;
      return t && n && r
    }
    pushSample() {
      y(this.samples, this.caster, this.ctx.fx.camX, this.time)
    }
    groundScale() {
      return v(this.caster, this.ctx.fx.camX)
    }
    screenAxis(e) {
      return b(this.caster, this.ctx.fx.camX, e)
    }
    bodyRadiusOnScreen() {
      return _(this.caster, j.radiusOfFrame * this.tam)
    }
    drawComet(e, t) {
      if (!this.caster.isAlive) {
        this.comet.hide();
        return
      }
      let r = this.caster.spriteScreenCenter,
        i = this.screenAxis(this.regla.heading),
        a = this.bodyRadiusOnScreen() * e,
        o = this.regla.fase === `back` ? 60 + this.regla.tFase * 300 : this.regla.recorrido,
        s = n(j.tailMin, j.tailMax, Math.min(1, o / j.tailGrowth));
      this.comet.draw({
        cx: r.x + i.x * a * .1 * this.stretch,
        cy: r.y - a * .15,
        axisX: i.x,
        axisY: i.y,
        radius: a,
        foreshorten: i.foreshorten,
        tail: s,
        stretch: this.stretch,
        time: this.time,
        alpha: t
      })
    }
    drawCometFade() {
      if (this.fadeFrom < 0) return;
      let e = r(this.time, this.fadeFrom, this.fadeFrom + j.fade);
      e >= 1 || !this.caster.isAlive ? this.comet.hide() : (this.stretch = Math.min(this.stretch, 1 - e), this.drawComet(1 + .3 * e, (1 - e) * (1 - e)))
    }
    drawTrail() {
      d(this.trail, this.floorTrail, this.samples, this.ctx.fx.camX, this.time, this.estelas)
    }
    drawSplash() {
      let t = this.splash;
      if (!t) return;
      let n = g(this.time - t.start);
      if (n.alpha <= 0) {
        this.crownBack.hide(), this.crownFront.hide();
        return
      }
      let r = this.ctx.fx.camX,
        i = j.splash * t.size,
        a = e(t.at.x, t.at.z, r),
        o = e(t.at.x, t.at.z + i, r),
        s = a.scale,
        c = {
          x: a.sx,
          y: a.sy,
          radius: i * n.radius * s,
          squash: Math.max(.2, (a.sy - o.sy) / Math.max(1, i * s)),
          height: i * n.height * s,
          flare: .42,
          breakup: n.breakup,
          time: this.time,
          alpha: n.alpha
        };
      this.crownBack.draw(c), this.crownFront.draw(c), this.crownBack.mesh.zIndex = -t.at.z - i * .6, this.crownFront.mesh.zIndex = -t.at.z + i * .6
    }
    emitGather(e) {
      if (!this.caster.isAlive) return;
      let t = s(),
        n = this.groundScale(),
        r = this.caster.spriteScreenCenter;
      for (this.acc.gather += e * N.gather; this.acc.gather >= 1;) {
        --this.acc.gather;
        let e = Math.random() * Math.PI * 2,
          i = (24 + Math.random() * 16) * n,
          a = .08 + Math.random() * .04;
        this.ctx.fx.particles.spawn({
          texture: t.drop,
          x: r.x + Math.cos(e) * i,
          y: r.y + Math.sin(e) * i * .8,
          vx: -Math.cos(e) * i / a,
          vy: -Math.sin(e) * i * .8 / a,
          life: a,
          scaleFrom: .09 * n,
          scaleTo: .05 * n,
          alphaFrom: .6,
          alphaTo: 1,
          tint: Math.random() < .5 ? A.sheet : A.foam,
          faceVelocity: !0,
          depthScale: n
        })
      }
    }
    emitLaunch() {
      if (!this.caster.isAlive) return;
      let e = s(),
        t = this.groundScale(),
        n = this.caster.feetScreenPoint,
        r = this.screenAxis(this.regla.heading);
      this.ctx.fx.particles.burst(12, () => {
        let i = -Math.PI / 2 + (Math.random() - .5) * 2.4,
          a = (120 + Math.random() * 160) * t;
        return {
          texture: e.drop,
          x: n.x + (Math.random() - .5) * 16 * t,
          y: n.y - 2 * t,
          vx: Math.cos(i) * a - r.x * 60 * t,
          vy: Math.sin(i) * a,
          gravity: 900 * t,
          drag: .6,
          life: .35 + Math.random() * .2,
          scaleFrom: (.05 + Math.random() * .05) * t,
          scaleTo: .03 * t,
          alphaFrom: 1,
          alphaTo: .3,
          tint: Math.random() < .3 ? A.sheet : A.foam,
          faceVelocity: !0,
          depthScale: t
        }
      })
    }
    emitPath(e) {
      if (!this.caster.isAlive) return;
      let t = s(),
        n = this.groundScale(),
        r = this.caster.spriteScreenCenter,
        i = this.screenAxis(this.regla.heading);
      for (this.acc.spray += e * N.spray; this.acc.spray >= 1;) {
        --this.acc.spray;
        let e = (Math.random() - .5) * 30 * n,
          a = (160 + Math.random() * 160) * n;
        this.ctx.fx.particles.spawn({
          texture: t.streak,
          x: r.x - i.y * e - i.x * 10 * n,
          y: r.y + i.x * e - i.y * 10 * n,
          vx: -i.x * a,
          vy: -i.y * a + 20 * n,
          drag: 4,
          life: .16 + Math.random() * .1,
          scaleFrom: .34 * n,
          scaleTo: .1 * n,
          alphaFrom: .6,
          alphaTo: 0,
          tint: Math.random() < .5 ? A.foam : A.sheet,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: n
        })
      }
      for (this.acc.drops += e * N.drops; this.acc.drops >= 1;) {
        --this.acc.drops;
        let e = (Math.random() - .5) * 26 * n,
          a = Math.random() * Math.PI * 2,
          o = (30 + Math.random() * 70) * n;
        this.ctx.fx.particles.spawn({
          texture: t.drop,
          x: r.x - i.y * e,
          y: r.y + i.x * e,
          vx: Math.cos(a) * o - i.x * 50 * n,
          vy: Math.sin(a) * o - 60 * n,
          gravity: 800 * n,
          life: .3 + Math.random() * .2,
          scaleFrom: (.06 + Math.random() * .05) * n,
          scaleTo: .03 * n,
          alphaFrom: .9,
          alphaTo: .2,
          tint: Math.random() < .6 ? A.sheet : A.foam,
          faceVelocity: !0,
          depthScale: n
        })
      }
    }
    emitImpact(e) {
      let t = s(),
        r = this.caster.spriteScreenCenter,
        i = e.bodyScreenPoint,
        a = n(r.x, i.x, .6),
        o = n(r.y, i.y, .6),
        c = this.groundScale(),
        l = this.screenAxis(this.regla.dir),
        u = Math.atan2(l.y, l.x);
      this.ctx.fx.particles.burst(30, e => {
        let n = u + (Math.random() - .5) * (e % 3 == 0 ? 3.4 : 1.8),
          r = (180 + Math.random() * 260) * c;
        return {
          texture: t.drop,
          x: a,
          y: o,
          vx: Math.cos(n) * r,
          vy: Math.sin(n) * r * .7 - 120 * c,
          gravity: 900 * c,
          drag: .8,
          life: .45 + Math.random() * .3,
          scaleFrom: (.09 + Math.random() * .08) * c,
          scaleTo: .04 * c,
          alphaFrom: 1,
          alphaTo: .25,
          tint: e % 4 == 0 ? A.foam : e % 2 ? A.water : A.sheet,
          faceVelocity: !0,
          depthScale: c
        }
      }), this.ctx.fx.particles.burst(14, e => {
        let n = u + (e / 13 - .5) * 2.2 + (Math.random() - .5) * .2,
          r = (300 + Math.random() * 160) * c;
        return {
          texture: t.streak,
          x: a - l.x * 6 * c,
          y: o - l.y * 6 * c,
          vx: Math.cos(n) * r,
          vy: Math.sin(n) * r * .7,
          drag: 5,
          life: .24 + Math.random() * .08,
          scaleFrom: .5 * c,
          scaleTo: .16 * c,
          alphaFrom: .75,
          alphaTo: 0,
          tint: A.foam,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: c
        }
      }), this.ctx.fx.smoke.burst(10, e => {
        let n = u + (e / 9 - .5) * 2 + (Math.random() - .5) * .3,
          r = (90 + Math.random() * 90) * c;
        return {
          texture: t.puff,
          x: a,
          y: o,
          vx: Math.cos(n) * r,
          vy: Math.sin(n) * r * .6 - 14 * c,
          drag: 2.6,
          life: .45 + Math.random() * .25,
          scaleFrom: .2 * c,
          scaleTo: .6 * c,
          alphaFrom: .6,
          alphaTo: 0,
          tint: e % 2 ? A.mist : A.foam,
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: c
        }
      })
    }
  };
export {
  P as t
};
