// Water surface: ripples and rings around fighters (arenas with water floor)
import { wa as On, Gi as Tn } from "/js/arenas/common/textures/parts.js";
import { n as E } from "/js/engine/canvas-renderer.js";
import { ja as _, to as de, Ra as h, ka as v, uo as y } from "/js/rules/regions.js";
import { s as w } from "/js/engine/filter.js";

var A = {
    vida: 1.3,
    radio: [4, 15],
    color: 5215172,
    cadaQuieto: 1.6,
    cadaBoya: 1.8
  };

var j = {
    vida: .8,
    cada: .03,
    ancho: 9,
    apertura: 24,
    minVelocidad: 20,
    nadador: .7,
    bloque: 2.5,
    tonos: [15399167, 10475248, 5215172]
  };

var Br = .38;

var Vr = {
    sumergido: .25,
    anchoCollar: 1.15,
    puntos: 14,
    titila: 5
  };

var Hr = class {
    mapa;
    world;
    trazo = new E;
    aros = new Map;
    ondas = [];
    rastros = new WeakMap;
    boyas;
    reloj = 0;
    constructor(e, t, n) {
      this.mapa = e, this.world = n, t.addChild(this.trazo), this.boyas = e.obstaculos.filter(e => e.tipo === `muro`).map((e, t) => ({
        en: h(e.forma),
        t: t * .7
      }))
    }
    update(e, t, n) {
      for (let e of this.boyas) e.t -= t, e.t <= 0 && (e.t += A.cadaBoya, this.ondas.push({
        en: e.en,
        escala: 1,
        alza: 0,
        t: 0
      }));
      this.trazo.clear();
      let r = new Set;
      // A Substitute doll is not in the actor list: it gets its float ring too (without it, it gave the trick away).
      // A body nobody sees (alpha 0, e.g. the real one behind a Substitute for the rival) gets no ring or wake.
      for (let i of [...n, ...n.map(a => a.__senuelo).filter(a => a && !a.isRetired)]) {
        if (!i.isAlive || !i.container.visible || i.container.alpha <= 0) continue;
        r.add(i);
        // Dynamax / Gigamax swim instead of using the float ring (visual only; speed keeps the base rule)
        let n = de(this.mapa, i),
          dina = !!i.__dinamax && n !== `vuela`,
          aro = n === `flotador` && !dina;
        i.sumergir(dina || n === `nadador` ? Vr.sumergido : 0), n === `vuela` ? (this.rastros.delete(i), this.esconderAro(i)) : (this.seguirRastro(i, aro ? 1 : j.nadador, e, t), aro ? this.dibujarAro(i) : this.dibujarCollar(i))
      }
      this.reloj += t;
      for (let [e, t] of this.aros) r.has(e) || (Ur(t), this.aros.delete(e));
      this.dibujarOndas(e, t)
    }
    seguirRastro(e, t, n, r) {
      let i = this.rastros.get(e) ?? {
        nodos: [],
        reloj: 0,
        ondaT: Math.random() * A.cadaQuieto,
        antes: {
          x: e.x,
          z: e.z
        }
      };
      this.rastros.set(e, i);
      let a = e.x - i.antes.x,
        o = e.z - i.antes.z,
        s = Math.hypot(a, o);
      i.antes = {
        x: e.x,
        z: e.z
      };
      let c = e.estado === `suelo` && e.altura <= 0,
        l = c && s / Math.max(r, .001) > j.minVelocidad,
        u = e.bajoElAgua ? e.lineaDeFlotacion * e.sizeFactor : 0;
      l ? (i.reloj -= r, i.reloj <= 0 && (i.reloj += j.cada, i.nodos.push({
        x: e.x,
        z: e.z,
        px: -o / s,
        pz: a / s,
        escala: t * e.sizeFactor,
        alza: u,
        t: 0
      })), this.dibujarProa(e, a / s, o / s, t * e.sizeFactor, u, n)) : (i.reloj = 0, i.ondaT -= r, i.ondaT <= 0 && c && (i.ondaT = A.cadaQuieto, this.ondas.push({
        en: {
          x: e.x,
          z: e.z
        },
        escala: t * e.sizeFactor,
        alza: u,
        t: 0
      })));
      for (let e = i.nodos.length - 1; e >= 0; e--) {
        let t = i.nodos[e];
        if (t.t += r, t.t >= j.vida) {
          i.nodos.splice(e, 1);
          continue
        }
        let a = t.t / j.vida,
          o = (j.ancho + j.apertura * a) * t.escala,
          s = j.tonos[a < .3 ? 0 : a < .65 ? 1 : 2],
          c = v(t.z),
          l = Math.max(1, Math.round((j.bloque - a * 2) * c * t.escala)),
          u = t.alza * c;
        if (this.bloque(t.x + t.px * o, t.z + t.pz * o, l, s, n, u), this.bloque(t.x - t.px * o, t.z - t.pz * o, l, s, n, u), a < .4) {
          let e = o - 3 * t.escala;
          this.bloque(t.x + t.px * e, t.z + t.pz * e, l, j.tonos[1], n, u), this.bloque(t.x - t.px * e, t.z - t.pz * e, l, j.tonos[1], n, u)
        }
      }
    }
    dibujarProa(e, t, n, r, i, a) {
      let o = v(e.z) * r,
        s = Math.max(1, Math.round(j.bloque * o)),
        c = y.bodyRadius * .85 * r,
        l = -n,
        u = t,
        d = i * v(e.z);
      for (let i of [-1, 0, 1]) this.bloque(e.x + t * c + l * i * 3 * r, e.z + n * c + u * i * 3 * r, s, j.tonos[i === 0 ? 0 : 1], a, d);
      let f = j.ancho * r;
      for (let r of [-1, 1]) this.bloque(e.x + l * r * f - t * 2, e.z + u * r * f - n * 2, s, j.tonos[1], a, d)
    }
    bloque(e, t, n, r, i, a = 0) {
      let o = _(e, t, i);
      this.trazo.rect(Math.round(o.sx - n / 2), Math.round(o.sy - a - n / 2), n, n).fill(r)
    }
    dibujarOndas(e, t) {
      let n = this.trazo;
      for (let r = this.ondas.length - 1; r >= 0; r--) {
        let i = this.ondas[r];
        if (i.t += t, i.t >= A.vida) {
          this.ondas.splice(r, 1);
          continue
        }
        let a = i.t / A.vida,
          o = _(i.en.x, i.en.z, e),
          s = v(i.en.z),
          c = (A.radio[0] + (A.radio[1] - A.radio[0]) * Math.sqrt(a)) * s * i.escala;
        n.ellipse(o.sx, o.sy - i.alza * s, c, c * Br).stroke({
          width: 1,
          color: A.color,
          alpha: .6 * (1 - a)
        })
      }
    }
    aroDe(e) {
      let t = this.aros.get(e);
      if (t) return t;
      let n = On(Tn(e.data.sombraPx?.[0] ?? 10 + e.data.sombra * 6)),
        r = {
          atras: new E,
          adelante: new E,
          flotadorAtras: new w(n.atras),
          flotadorAdelante: new w(n.adelante)
        };
      return r.flotadorAtras.anchor.set(n.centro.x / n.atras.width, 1), r.flotadorAdelante.anchor.set(n.centro.x / n.adelante.width, 0), this.world.addChild(r.atras, r.adelante, r.flotadorAtras, r.flotadorAdelante), this.aros.set(e, r), r
    }
    esconderAro(e) {
      let t = this.aros.get(e);
      t && (t.atras.visible = t.adelante.visible = t.flotadorAtras.visible = t.flotadorAdelante.visible = !1)
    }
    dibujarCollar(e) {
      let t = this.aroDe(e);
      t.flotadorAtras.visible = t.flotadorAdelante.visible = !1;
      let n = e.bajoElAgua;
      if (t.atras.visible = t.adelante.visible = n, !n) return;
      let r = e.feetScreenPoint,
        i = e.depthScale,
        a = (e.data.sombraPx?.[0] ?? 10 + e.data.sombra * 6) * Vr.anchoCollar / 2 * i,
        o = Math.max(1, a * Br * .6),
        s = r.y - e.lineaDeFlotacion * i,
        c = Math.max(1, Math.round(i * 1.5)),
        l = Math.floor(this.reloj * Vr.titila);
      t.atras.alpha = t.adelante.alpha = e.container.alpha;
      t.atras.zIndex = e.container.zIndex - 4e-4, t.adelante.zIndex = e.container.zIndex + 4e-4, t.atras.clear(), t.adelante.clear();
      for (let e = 0; e < Vr.puntos; e++) {
        let n = e / Vr.puntos * Math.PI * 2,
          i = Math.sin(n) * o,
          u = i >= 0 ? t.adelante : t.atras,
          d = (e + l) % 3 == 0 ? j.tonos[0] : j.tonos[1];
        u.rect(Math.round(r.x + Math.cos(n) * a - c / 2), Math.round(s + i - c / 2), c, c).fill(d)
      }
    }
    dibujarAro(e) {
      let t = this.aroDe(e);
      t.atras.visible = t.adelante.visible = !1;
      let n = e.estado === `suelo` && e.altura <= 2;
      if (t.flotadorAtras.visible = t.flotadorAdelante.visible = n, !n) return;
      let r = e.feetScreenPoint,
        i = e.depthScale;
      t.flotadorAtras.alpha = t.flotadorAdelante.alpha = e.container.alpha;
      t.flotadorAtras.zIndex = e.container.zIndex - 4e-4, t.flotadorAdelante.zIndex = e.container.zIndex + 4e-4;
      for (let e of [t.flotadorAtras, t.flotadorAdelante]) e.scale.set(i), e.position.set(r.x, Math.round(r.y - i))
    }
    destroy() {
      for (let e of this.aros.keys()) e.sumergir(0);
      for (let e of this.aros.values()) Ur(e);
      this.aros.clear()
    }
  };

function Ur(e) {
  for (let t of [e.atras, e.adelante, e.flotadorAtras, e.flotadorAdelante]) t.destroy()
}

export { Hr };
