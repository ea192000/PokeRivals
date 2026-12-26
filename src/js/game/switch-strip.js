// Team strip to switch Pokemon and the zone drawn on the floor
import { xt as $t, Ct as Lt, frontTexture, prKeyHud } from "/js/game/index.js";
import { l as C, s as w } from "/js/engine/filter.js";
import { n as E } from "/js/engine/canvas-renderer.js";
import { t as It } from "/js/engine/text.js";
import { vt as S } from "/js/game/hud-stages.js";
import { ja as _, _o as g } from "/js/rules/regions.js";
import { w as o } from "/js/engine/canvas-pool.js";
import { x as tn } from "/js/game/shape-anchor.js";
import { t as un } from "/js/game/battle-events.js";
import { currentVisualMargin } from "/js/game/visual-margin.js";

var D = 40;

var Un = 4;

var Gn = 16765503;

var Kn = 16777215;

var qn = 8255999;

var Jn = [`Oxanium`, `system-ui`, `sans-serif`];

var Yn = class {
    tira = new C;
    piso = new C;
    tactil = !1;
    fondo = new E;
    retratos = [];
    cartel = new It({
      text: ``,
      style: {
        fontFamily: Jn,
        fontWeight: `800`,
        fontSize: 10,
        fill: 16777215,
        stroke: {
          color: 0,
          width: 3
        }
      }
    });
    zona = new E;
    marca = new E;
    // How long it has been open (s)
    t = 0;
    ultimaZona = ``;
    constructor() {
      this.tira.addChild(this.fondo, this.cartel), this.tira.zIndex = 1e5, this.piso.addChild(this.zona, this.marca), this.hide()
    }
    hide() {
      // Measured again when it opens: a height kept from before (another fight, 2 bars) put it lower for a moment
      this.yCache = null, this.t = 0, this.tira.visible = !1, this.piso.visible = !1
    }
    // In a replay, as a spectator or in WATCH BATTLE nobody plays here: no strip nor floor zone, not even when the CPU
    // has to pick after a KO (arena.js alCambiarDeEntrada: mira)
    mira = !1;
    draw(e, t) {
      if (this.mira) return this.hide();
      this.t += t, this.espejo = e.espejo === !0 || e.espejo !== !1 && e.jugador?.ladoId === 1, this.tira.visible = !this.tactil, this.piso.visible = !0, this.tactil || this.dibujarTira(e), this.dibujarPiso(e)
    }
    dibujarTira(e) {
      let t = e.jugador.equipo.length;
      for (; this.retratos.length < t;) this.retratos.push(this.nuevoRetrato());
      // Always the same place, single or multiplayer: right below the HP bars, flush with its side's edge of the screen
      let n = t * D + (t - 1) * Un,
        margen = 6 - currentVisualMargin().x,
        pad = 4,
        anchoMin = 223,
        anchoFondo = Math.max(n + pad * 2, anchoMin),
        i = e.ladoDerecho || this.espejo ? Math.round(g.width - margen - anchoFondo + pad) : margen + pad,
        fondoTop = this.yBarras(),
        a = fondoTop + 22;
      this.fondo.clear(), this.fondo.rect(i - pad, fondoTop, anchoFondo, 72).fill({
        color: 723732,
        alpha: .55
      }), e.jugador.equipo.forEach((t, n) => {
        let r = this.retratos[n];
        if (!r) return;
        let s = this.espejo ? i + (e.jugador.equipo.length - 1 - n) * 44 : i + n * 44,
          c = e.actores[n],
          l = n === e.jugador.activo,
          u = l && c?.isAlive ? c.hp : t.hp,
          d = t.ko ? 0 : Math.max(0, Math.min(1, u / t.maxHp)),
          f = l ? Gn : n === e.marcado ? Kn : 3359829;
        r.caja.clear(), r.caja.rect(s, a, D, D).fill({
          color: t.ko ? 1710626 : 1581626
        }).stroke({
          color: f,
          width: l || n === e.marcado ? 2 : 1
        });
        let p = d > .5 ? 6086748 : d > .25 ? 15909198 : 14701133;
        r.caja.rect(s, a + D + 2, D, 4).fill({
          color: 0,
          alpha: .8
        }), d > 0 && r.caja.rect(s, a + D + 2, Math.max(1, Math.round(D * d)), 4).fill(p);
        // Always the Pokédex's picture of what it is now (mega, Dynamax, transformed, Pikachu's cap), not what it is doing
        let pic = frontTexture(c ? prKeyHud(c) : t.key, c ? e.brilla(c) : t.shiny === !0);
        // Until the picture of a new form is ready, the one it had
        pic ? (r.last = pic, r.lastOwner = c ?? t) : r.lastOwner === (c ?? t) && (pic = r.last);
        if (r.sprite.texture = pic ?? o.EMPTY, pic) {
          // Only the giants are made smaller; one a bit too wide loses its edges
          let k = Math.min(1, D * 1.25 / Math.max(pic.width, pic.height));
          r.sprite.scale.set(k), r.sprite.position.set(Math.round(s + (D - pic.width * k) / 2) + pic.width * k / 2, Math.round(a + (D - pic.height * k) / 2 + 1) + pic.height * k / 2)
        }
        r.sprite.tint = t.ko ? 5592416 : 16777215, r.sprite.alpha = t.ko ? .55 : 1, r.mascara.clear(), r.mascara.rect(s + 1, a + 1, 38, 38).fill(16777215), r.numero.text = `${n+1}`, r.numero.position.set(s + 2, a + 2), r.caja.visible = r.sprite.visible = r.numero.visible = !0
      });
      for (let e = t; e < this.retratos.length; e++) {
        let t = this.retratos[e];
        t && (t.caja.visible = t.sprite.visible = t.numero.visible = !1)
      }
      let s = un().tira,
        c = e.eligeEn === null ? e.espera > 0 ? s.cambioEn(S(e.espera)) : s.elegir($t(Lt(t), `–`)) : s.eligeOtro(S(e.eligeEn));
      this.cartel.text = c.toUpperCase(), this.cartel.position.set(i, a - 21), this.cartel.style.fill = e.espera > 0 && e.eligeEn === null ? 16747136 : 15263984
    }
    yBarras() {
      if (this.yCache !== null && this.t - this.ultY < .25) return this.yCache;
      this.ultY = this.t;
      let my = currentVisualMargin().y,
        y = 170 - my;
      try {
        let h = document.querySelector(`.hud-a`);
        if (h) {
          let hr = h.getBoundingClientRect(),
            k = hr.width / g.width,
            m = -my;
          h.querySelectorAll(`.lado`).forEach(l => {
            m = Math.max(m, (l.getBoundingClientRect().bottom - hr.top) / k)
          }), m > 40 - my && m < 260 - my && (y = Math.round(m))
        }
      } catch {}
      return this.yCache = y
    }
    dibujarPiso(e) {
      let t = tn(e.jugador.ladoId, e.mapa),
        n = `${e.mapa?.id}|${e.jugador.ladoId}|${Math.round(e.camX)}`;
      n !== this.ultimaZona && (this.ultimaZona = n, Xn(this.zona, t, e.camX)), this.marca.visible = !this.tactil || e.arrastre === !0;
      let r = {
          x: Math.min(t.xMax, Math.max(t.xMin, e.caida.x)),
          z: Math.min(t.zMax, Math.max(t.zMin, e.caida.z))
        },
        i = _(r.x, r.z, e.camX),
        a = 1 + .08 * Math.sin(this.t * 9),
        o = 16 * i.scale * a;
      this.marca.clear(), this.marca.ellipse(i.sx, i.sy, o, o * .5).stroke({
        color: 16777215,
        width: 2,
        alpha: .95
      }), this.marca.ellipse(i.sx, i.sy, o * .35, o * .17).fill({
        color: 16732240,
        alpha: .9
      }), this.marca.moveTo(i.sx - o * 1.3, i.sy).lineTo(i.sx - o * .7, i.sy).moveTo(i.sx + o * .7, i.sy).lineTo(i.sx + o * 1.3, i.sy).stroke({
        color: 16777215,
        width: 1.5,
        alpha: .8
      })
    }
    nuevoRetrato() {
      let e = new E,
        t = new w;
      t.anchor.set(.5, .5);
      let n = new E;
      t.mask = n;
      let r = new It({
        text: ``,
        style: {
          fontFamily: Jn,
          fontWeight: `800`,
          fontSize: 10,
          fill: 16765503,
          stroke: {
            color: 0,
            width: 3
          }
        }
      });
      return this.tira.addChild(e, t, n, r), {
        caja: e,
        sprite: t,
        mascara: n,
        numero: r
      }
    }
    destroy() {
      this.tira.destroy({
        children: !0
      }), this.piso.destroy({
        children: !0
      })
    }
  };

function Xn(e, t, n) {
  let r = [_(t.xMin, t.zMin, n), _(t.xMax, t.zMin, n), _(t.xMax, t.zMax, n), _(t.xMin, t.zMax, n)];
  e.clear(), e.poly(r.flatMap(e => [e.sx, e.sy])).fill({
    color: qn,
    alpha: .08
  }).stroke({
    color: qn,
    width: 2,
    alpha: .7
  })
}

export { Yn };
