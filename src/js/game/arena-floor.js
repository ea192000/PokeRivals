// Arena floor: ground layers, decals, cracks, walls and the parts drawn by code (common ones and each arena's)
import { d as At, g as Mt, _ as kt } from "/js/game/textures.js";
import { l as C, s as w } from "/js/engine/filter.js";
import { b as Ct, y as Ot } from "/js/game/ambush.js";
import { gt as Dt } from "/js/game/scatter-points.js";
import { n as E } from "/js/engine/canvas-renderer.js";
import { oo as En, ho as kn } from "/js/arenas/common/cracks.js";
import { mt as Et, J as St, ft as Tt } from "/js/game/shape-bounds.js";
import { PR_ens_yl as F, PR_ens_xl as I, PR_ens_vl as P } from "/js/arenas/common/art-base.js";
import { Hr } from "/js/arenas/common/parts/water-surface.js";
import { n as In } from "/js/game/earthquake-shared.js";
import { Ki } from "/js/arenas/common/parts/wind.js";
import { t as Ln } from "/js/game/substitute-art.js";
import { Ri } from "/js/arenas/common/parts/fog.js";
import { XT as Xt } from "/js/game/pixels-to-canvas.js";
import { Yr } from "/js/arenas/common/parts/electric-fence.js";
import { ja as _, ao as ae, Ka as ee, Ra as h, Za as ie, Ja as m, La as te, ka as v } from "/js/rules/regions.js";
import { armarPiso as armarPisoDeArena, partes as partesDeArena } from "/js/arenas/index.js";
import { k } from "/js/arenas/common/piece-texture.js";
import { a as n, w as o } from "/js/engine/canvas-pool.js";
import { g as on } from "/js/game/layers.js";
import { azarConSemilla as st } from "/js/arenas/common/pixels.js";
import { ti } from "/js/arenas/common/parts/belts.js";

var jr = {
    suelta: [170, 300],
    alPie: [70, 140],
    rama: [40, 80]
  };

function Mr(e, t) {
  return Math.abs(t.x) > e.halfWidth - 4 || t.z < 4 || t.z > e.depth - 4 || ee(e, t) || m(e, t) < 1 || te(e, t) !== null || ae(e, t, 2) ? !1 : e.obstaculos.every(e => e.tipo !== `hoyo`) || ie({
    ...e,
    obstaculos: e.obstaculos.filter(e => e.tipo === `hoyo`)
  }, t, 2)
}

function Nr(e, t) {
  let n = [];
  for (let r of t) {
    if (!Mr(e, r)) break;
    n.push(r)
  }
  return n
}

function Pr(e, [t, n]) {
  return t + e() * (n - t)
}

function Fr(e, t, n, r, i) {
  let a = Nr(e, In(n, r, i, t, n, i * 1.5));
  if (a.length < 3) return [];
  let o = [a];
  if (t() < .5) {
    let n = a[1 + Math.floor(t() * (a.length - 2))],
      i = t() < .5 ? -1 : 1,
      s = Pr(t, jr.rama),
      c = Nr(e, In(n, r + i * (.6 + t() * .5), s, t, n, s * 1.5));
    c.length >= 3 && o.push(c)
  }
  return o
}

function Ir(e, t) {
  let {
    semilla: n,
    sueltas: r,
    alPie: i,
    espejo: PRespejo
  } = t.fisuras, a = st(n), o = [];
  for (let t = 0, n = 0; t < r && n < r * 30; n++) {
    let n = {
      x: (a() - .5) * 2 * (e.halfWidth - 40),
      z: 30 + a() * (e.depth - 60)
    };
    if (!Mr(e, n) || !ie(e, n, 4)) continue;
    let r = Fr(e, a, n, a() * Math.PI * 2, Pr(a, jr.suelta));
    // espejo: each loose crack also on the rival's side, crossed ((x, z) -> (-x, depth - z)), so both sides match
    r.length !== 0 && (o.push(...r), PRespejo && o.push(...r.map(t => t.map(t => ({
      ...t,
      x: -t.x,
      z: e.depth - t.z
    })))), t++)
  }
  for (let n of t.muros) {
    let t = e.obstaculos[n.obstaculo];
    if (!t) continue;
    let r = h(t.forma),
      s = St(t.forma);
    for (let t = 0; t < i; t++) {
      let t = -Math.PI / 2 + (a() - .5) * Math.PI * 1.4,
        n = (s.xMax - s.xMin) / 2 + 1,
        i = (s.zMax - s.zMin) / 2 + 1,
        c = {
          x: r.x + Math.cos(t) * n,
          z: r.z + Math.sin(t) * i
        };
      o.push(...Fr(e, a, c, t + (a() - .5) * .4, Pr(a, jr.alPie)))
    }
  }
  return o
}

var va = class {
    partes = [];
    constructor(e, t, n, r, i, a) {
      let o = t => e.obstaculos.some(e => e.tipo === t);
      if (e.superficie === `agua` && this.partes.push(new Hr(e, r, i)), e.niebla) {
        let t = new Ri(e, i, a.behind),
          PRa = 0,
          PRt = 0;
        t.capa.visible = !1;
        this.partes.push({
          update: (e, n, r, i, mine, s) => {
            if (PRa < 1) {
              let PRh = performance.now(),
                PRp = PRt ? Math.min(.1, (PRh - PRt) / 1e3) / 1.5 : 0;
              PRt = PRh;
              PRa = Math.min(1, PRa + PRp);
              let PRv = PRa > .001;
              t.capa.visible = PRv;
              for (let PRx of t.capa.filters || []) "alpha" in PRx && (PRx.alpha = PRa);
              if (!PRv) {
                for (let PRg of t.fantasmas) PRg.sprite.visible = !1;
                return
              }
            }
            t.update(e, n, r, mine[0], s)
          },
          destroy: () => t.destroy()
        })
      }
      if ((e.viento || t.abismo) && !t.rafaga && this.partes.push(new Ki(e, n, r, a)), o(`cinta`)) {
        let t = new ti(e, r);
        this.partes.push({
          update: (e, n) => t.update(e, n)
        })
      }
      if (o(`cerco`) && !e.obstaculos.some(e => e.tipo === `cerco` && e.dana === !1)) {
        let t = new Yr(e, k(n, `poste`), i);
        this.partes.push({
          update: (e, n) => t.update(e, n),
          destroy: () => t.destroy()
        })
      }
      // Each arena's own parts (field "partes" of its file)
      this.partes.push(...(partesDeArena(e.id)?.(e, t, n, r, i, a) ?? []))
    }
    get vacio() {
      return this.partes.length === 0
    }
    update(e, t, n, r, i, s) {
      for (let a of this.partes) a.update(e, t, n, r, i, s)
    }
    destroy() {
      for (let e of this.partes) e.destroy?.()
    }
  };

var wa = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uFase;
uniform float uModo;
uniform vec2 uTam;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec4 s = texture(uTexture, vUV);
  if (s.a < 0.5) { finalColor = vec4(0.0); return; }
  vec3 c = s.rgb / s.a;
  float lum = dot(c, vec3(0.3, 0.55, 0.15));
  vec3 col;
  float k;
  if (uModo < 0.5) {
    float banda = (vUV.x + (1.0 - vUV.y)) * 0.5;
    float t = fract(uTime / 3.6 + uFase);
    float g = 1.0 - smoothstep(0.0, 0.06, abs(banda - (t * 1.6 - 0.3)));
    vec2 texel = floor(vUV * uTam);
    float chispa = step(0.985, hash(texel)) * pow(max(0.0, sin(uTime * 2.3 + hash(texel + 7.0) * 6.2831)), 8.0);
    k = (g * 0.55 + chispa * 0.7) * smoothstep(0.5, 0.85, lum);
    col = vec3(0.86, 0.96, 1.0);
  } else if (uModo < 1.5) {
    float hot = clamp((c.r - c.b) * 2.4 - 0.5, 0.0, 1.0) * step(0.3, c.r);
    float pulso = 0.5 + 0.5 * sin(uTime * 2.0 + uFase * 6.2831);
    k = hot * (0.2 + 0.5 * pulso);
    col = vec3(1.0, 0.42, 0.08);
  } else {
    // intermitente: dark red veins (cooled lava) that light up now and then and go out again
    float vena = step(0.25, c.r - c.b);
    float ola = sin(uTime * 1.8 + uFase * 6.2831) + 0.45 * sin(uTime * 4.7 + uFase * 2.3);
    k = vena * clamp(ola + 0.1, 0.0, 1.0) * 1.1;
    col = vec3(1.0, 0.45, 0.1);
  }
  finalColor = vec4(col * k, k);
}
`;

var Ta = class {
    mesh;
    geometry;
    shader;
    u;
    pos = new Float32Array(8);
    constructor(e, t, r) {
      this.geometry = new kt({
        positions: this.pos,
        uvs: new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = n.from({
        gl: {
          vertex: At,
          fragment: wa,
          name: `muro-brillo`
        },
        resources: {
          uTexture: e.source,
          uSampler: e.source.style,
          brilloUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uFase: {
              value: r,
              type: `f32`
            },
            uModo: {
              value: t === `destello` ? 0 : t === `intermitente` ? 2 : 1,
              type: `f32`
            },
            uTam: {
              value: new Float32Array([e.width, e.height]),
              type: `vec2<f32>`
            }
          }
        }
      }), this.u = this.shader.resources.brilloUniforms.uniforms, this.mesh = new Mt({
        geometry: this.geometry,
        shader: this.shader
      }), this.mesh.blendMode = `add`
    }
    draw(e, t, n, r, i) {
      this.pos.set([e, t, n, t, n, r, e, r]), this.geometry.positions = this.pos, this.u.uTime = i
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  };

var q = {
    color: 0,
    alpha: .3,
    achatado: .3,
    margen: 1,
    corrimientoX: .3,
    corrimientoY: -.75
  };

var Ea = {
    largo: .42,
    corrimientoX: .18,
    lados: 16
  };

function Da(e, t, n) {
  let r = n / 2,
    i = n * Ea.largo,
    a = t + r,
    o = [];
  for (let e = 0; e <= Ea.lados; e++) {
    let t = e / Ea.lados * Math.PI,
      s = Math.sin(t);
    o.push(a + r * Math.cos(t) + s * n * Ea.corrimientoX, i * s)
  }
  e.poly(o).fill({
    color: q.color,
    alpha: q.alpha
  })
}

var Oa = .32;

var ka = class {
    muros = [];
    // One outline per person who plays on this PC, made the first time a wall covers them
    siluetas = [];
    constructor(e, t, n, r, i) {
      this.capa = i, t.forEach((t, a) => {
        let o = e.obstaculos[t.obstaculo];
        if (!o || o.tipo !== `muro` && o.tipo !== `cerco`) throw Error(window.PR_CONSOLA.texto(`muroNoApunta`, [t.sprite, e.id]));
        let s = k(n, t.sprite),
          c = n.piezas[t.sprite]?.pieX ?? s.width / 2,
          l = new w(s);
        l.anchor.set(c / s.width, 1), l.zIndex = Et(o.forma);
        let u = new E,
          d = s.width / 2 + q.margen,
          f = d * q.achatado;
        t.sombraPlana ? Da(u, -c + q.margen, s.width - 2 * q.margen) : u.ellipse(s.width / 2 - c + d * q.corrimientoX, f * q.corrimientoY, d, f).fill({
          color: q.color,
          alpha: q.alpha
        });
        let p = t.brillo ? new Ta(s, t.brillo, a * .37) : null;
        p && (p.mesh.zIndex = l.zIndex + 5e-4), r.addChild(u), i.addChild(l), p && i.addChild(p.mesh), this.muros.push({
          obstaculo: o,
          index: t.obstaculo,
          sprite: l,
          sombra: u,
          brillo: p,
          pieX: c
        })
      })
    }
    // mine: the fighters of whoever plays on this PC. m: the fight's map now (what is on rails may have been pushed)
    update(e, t, mine, m) {
      let front = [];
      for (let i of this.muros) {
        let now = m?.obstaculos[i.index];
        now?.rail && (i.obstaculo = now);
        let a = i.obstaculo.forma,
          o = Tt(a),
          s = _(o.x, o.z, e),
          c = v(o.z);
        i.sprite.position.set(s.sx, s.sy), i.sprite.scale.set(c), i.sombra.position.set(s.sx, s.sy), i.sombra.scale.set(c);
        let u = i.sprite.texture,
          d = Ct(o, u.width, u.height, i.pieX, e);
        i.brillo?.draw(d.x0, d.y0, d.x1, d.y1, t);
        // Of the walls that cover each one, the order of the one in front
        mine.forEach((n, j) => {
          n && this.tapaA(i, d, n) && !(front[j] >= i.sprite.zIndex) && (front[j] = i.sprite.zIndex)
        })
      }
      for (let j = 0; j < Math.max(mine.length, this.siluetas.length); j++) this.dibujarSilueta(j, mine[j], front[j], t)
    }
    tapaA(e, t, n) {
      let r = n.feetScreenPoint,
        i = Math.max(8, (r.y - n.bodyScreenPoint.y) * 2);
      return Ot(h(e.obstaculo.forma).z, t, n.z, r, i)
    }
    dibujarSilueta(j, e, t, n) {
      let s = this.siluetas[j];
      if (!e || t === void 0 || !e.isAlive || !e.container.visible || e.container.alpha < .99 || e.estado === `subsuelo`) {
        s?.hide();
        return
      }
      s || (s = this.siluetas[j] = new Ln, this.capa.addChild(s.mesh)), s.mesh.zIndex = t + .001;
      let r = e.spriteScreenCenter,
        i = e.renderScale;
      s.draw({
        cx: r.x,
        cy: r.y,
        scaleX: i.x,
        scaleY: i.y,
        texture: e.currentTexture,
        time: n,
        alpha: Oa,
        hit: 0,
        dissolve: 0
      })
    }
    destroy() {
      for (let e of this.muros) e.sprite.destroy(), e.sombra.destroy(), e.brillo?.destroy();
      this.siluetas.forEach(s => s.destroy())
    }
  };

function Aa(e) {
  let t = e.source;
  e.destroy(!1), typeof requestAnimationFrame == `function` ? requestAnimationFrame(() => requestAnimationFrame(() => t.destroy())) : t.destroy()
}

var ja = 14;

// Glow of the cracks with fisuras.late
var Ra = {
  rapida: 1.1,
  lenta: .37,
  umbral: .35,
  alpha: .7
};

var Ma = class {
    piso = new C;
    mallas = [];
    calcos = [];
    texturaDeFisuras = null;
    brilloDeFisuras = null;
    muros;
    gimnasio = null;
    tiempo = 0;
    constructor(e, t, n, r, i) {
      if (t.suelo && this.agregarCapa(n, t.suelo), armarPisoDeArena(e.id)?.(this, e, t, n), t.marcas && this.agregarCapa(n, t.marcas), t.lineaDelMedio) {
        let r = k(n, t.lineaDelMedio);
        this.agregarMalla(r, I({
          a: `z`,
          eje: 0,
          altoTex: r.width,
          filaEje: Math.floor(r.width / 2)
        }, 0, e.depth, r.height))
      }
      t.zonas && this.agregarCapa(n, t.zonas), this.texturaDeFisuras = this.agregarFisuras(e, t, n);
      for (let e of t.calcos) this.agregarCalco(k(n, e.textura), e.centro);
      let a = [];
      for (let r of t.sueltas) {
        let i = k(n, r.textura),
          o = Dt(e, r.semilla, r.cantidad, ja, !!t.lava, r.separacion, a);
        for (let e of o) this.agregarCalco(i, e);
        a.push(...o)
      }
      this.muros = new ka(e, t.muros, n, this.piso, r);
      let o = new va(e, t, n, this.piso, r, i);
      o.vacio || (this.gimnasio = o)
    }
    // r: the fighters of whoever plays on this PC, its first player first
    update(e, t, n, r, i, m, s) {
      this.tiempo = (this.tiempo + t) % 3600;
      for (let t of this.mallas) t.update(e);
      for (let t of this.calcos) t.update(e);
      if (this.brilloDeFisuras) {
        // Cracks that glow like lava now and then: two slow waves, lit only where both are high
        let t = Math.sin(this.tiempo * Ra.rapida) * Math.sin(this.tiempo * Ra.lenta);
        this.brilloDeFisuras.malla.update(e), this.brilloDeFisuras.malla.mesh.alpha = Math.max(0, (t - Ra.umbral) / (1 - Ra.umbral)) * Ra.alpha
      }
      this.muros.update(e, this.tiempo, r, m), this.gimnasio?.update(e, t, n, i, r, s)
    }
    destroy() {
      this.muros.destroy(), this.gimnasio?.destroy(), this.piso.destroy({
        children: !0
      }), this.texturaDeFisuras && Aa(this.texturaDeFisuras), this.brilloDeFisuras && Aa(this.brilloDeFisuras.textura)
    }
    agregarFisuras(e, t, n) {
      let r = Fa(n.piezas[t.suelo ?? `piso`]?.oscuro),
        {
          brasa: i,
          finas: a,
          late: PRlate
        } = t.fisuras,
        s = {
          oscuro: r,
          claro: En(r),
          ...i === void 0 ? {} : {
            brasa: Fa(i)
          },
          ...a ? {
            finas: a
          } : {},
          ...PRlate ? {
            late: !0
          } : {}
        },
        c = kn(Ir(e, t), t.fisuras.semilla, s);
      if (!c) return null;
      let l = o.from(Xt(c.lienzo));
      if (l.source.scaleMode = `nearest`, this.agregarMalla(l, [F(c.x0, c.x0 + c.lienzo.ancho, c.zMax - c.lienzo.alto, c.zMax)]), c.brillo) {
        let e = o.from(Xt(c.brillo));
        e.source.scaleMode = `nearest`;
        let t = new P(e, [F(c.x0, c.x0 + c.brillo.ancho, c.zMax - c.brillo.alto, c.zMax)]);
        t.mesh.blendMode = `add`, t.mesh.alpha = 0, this.piso.addChild(t.mesh), this.brilloDeFisuras = {
          malla: t,
          textura: e
        }
      }
      return l
    }
    agregarCapa(e, t) {
      let n = k(e, t),
        r = e.piezas[t];
      if (r?.x0 === void 0 || r.zMax === void 0) throw Error(window.PR_CONSOLA.texto(`capaSinLugar`, [t]));
      this.agregarMalla(n, [F(r.x0, r.x0 + n.width, r.zMax - n.height, r.zMax)])
    }
    agregarMalla(e, t) {
      let n = new P(e, t);
      this.mallas.push(n), this.piso.addChild(n.mesh)
    }
    agregarCalco(e, t) {
      let n = new on(e, t, e.width);
      this.calcos.push(n), this.piso.addChild(n.sprite)
    }
  };

function Fa(e) {
  return e && /^#[0-9a-f]{6}$/i.test(e) ? Number.parseInt(e.slice(1), 16) : 3158064
}

export { Ma };
