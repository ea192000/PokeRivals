import {
  ir as e
} from "/js/rules/regions.js";
import "/js/game/curves.js";
import {
  s as t
} from "/js/engine/filter.js";
import {
  t as n
} from "/js/game/textures.js";
import {
  c as r
} from "/js/rules/rules.js";
import {
  n as i
} from "/js/game/visual-random.js";
import {
  n as a
} from "/js/game/paralysis.js";
import {
  n as o,
  t as s
} from "/js/effects/status.js";
import {
  n as c
} from "/js/effects/fire-blast-art.js";
import {
  t as l
} from "/js/effects/fire-burst.js";
var u = {
    halo: 16757850,
    pale: 16773320,
    embers: [16770984, 16760935, 16751164]
  },
  d = {
    wisps: 3,
    wispRadius: 11,
    orbit: .85,
    spin: .55,
    bob: 6,
    height: 22,
    alpha: .85,
    lean: .45,
    embers: 14,
    converge: .28,
    flare: .45,
    fizzle: .45
  },
  f = class extends o {
    flames;
    halos;
    burst = new l;
    prev = [];
    seeds;
    acc = 0;
    last = null;
    convergeFrom = [];
    constructor(e, r) {
      super(e, r);
      let i = d.wisps;
      this.seeds = Array.from({
        length: i
      }, () => Math.random()), this.flames = Array.from({
        length: i
      }, () => new c), this.halos = Array.from({
        length: i
      }, () => {
        let e = new t(n().glow);
        return e.anchor.set(.5), e.blendMode = `add`, e.tint = u.halo, e.visible = !1, e
      });
      for (let e = 0; e < i; e++) this.host.addChild(this.halos[e], this.flames[e].mesh);
      e.fx.world.addChild(this.burst.mesh)
    }
    destroy() {
      super.destroy();
      for (let e of this.flames) e.destroy();
      for (let e of this.halos) e.destroy();
      this.burst.destroy()
    }
    cruiseHeight() {
      return d.height
    }
    onWindup(e, t) {
      let n = a(this.caster),
        r = this.caster.depthScale,
        i = this.mouthScreen(),
        o = Math.min(1, t * 1.6),
        s = {
          x: n.x + (i.x - n.x) * t,
          y: n.y + (i.y - n.y) * t
        },
        c = n.hw * (1.4 - .6 * t);
      this.drawWisps(s.x, s.y, c / r, r, o, -this.caster.z + .003, e)
    }
    onFlight(e, t, n) {
      this.last = t;
      let r = this.radio * d.orbit;
      this.drawWisps(t.x, t.y, r, t.scale, 1, this.zOf(this.pos), e)
    }
    onImpact(e, t) {
      if (!this.affected) return this.onFizzle(e, t);
      let n = d,
        r = this.target;
      if (!r) return !0;
      let i = a(r),
        o = r.depthScale;
      if (this.convergeFrom.length === 0 && (this.convergeFrom = this.prev.map(e => ({
          ...e
        }))), t < n.converge) {
        let a = t / n.converge,
          s = a * a;
        this.flames.forEach((t, n) => {
          let a = this.convergeFrom[n] ?? {
              x: i.x,
              y: i.y
            },
            c = this.time * 9 + n / this.flames.length * Math.PI * 2,
            l = (1 - s) * i.hw * .8,
            u = a.x + (i.x - a.x) * s + Math.cos(c) * l,
            d = a.y + (i.y - a.y) * s + Math.sin(c) * l * .5;
          this.drawOne(n, u, d, o, 1 - .5 * s, -r.z + .003, e)
        })
      } else {
        this.hideWisps();
        let a = (t - n.converge) / n.flare;
        a < 1 ? this.burst.draw(i.x, i.y, Math.max(i.hw, i.hh) * 1.5, a, .75) : this.burst.hide(), t - e < n.converge && this.engulf(r)
      }
      return t >= n.converge + n.flare
    }
    onFizzle(e, t) {
      let n = this.last,
        r = 1 - t / d.fizzle;
      return !n || r <= 0 ? (this.hideWisps(), !0) : (this.drawWisps(n.x, n.y - (1 - r) * 18 * n.scale, this.radio * d.orbit, n.scale, r, this.zOf(this.pos), e), !1)
    }
    drawWisps(e, t, n, r, i, a, o) {
      let s = d,
        c = this.flames.length;
      for (let l = 0; l < c; l++) {
        let u = this.time * s.spin * Math.PI * 2 + l / c * Math.PI * 2,
          d = Math.sin(this.time * 4.3 + (this.seeds[l] ?? 0) * 6.28) * s.bob * r;
        this.drawOne(l, e + Math.cos(u) * n * r, t + Math.sin(u) * n * r * .45 + d, r, i, a + Math.sin(u) * .004, o)
      }
    }
    drawOne(e, t, n, r, i, a, o) {
      let s = d,
        c = this.flames[e],
        l = this.halos[e];
      if (!c || !l) return;
      let u = this.prev[e] ?? {
          x: t,
          y: n + 1
        },
        f = t - u.x,
        p = n - u.y,
        m = Math.hypot(f, p) || 1,
        h = f / m * s.lean,
        g = p / m * s.lean + 1,
        _ = Math.hypot(h, g) || 1;
      h /= _, g /= _, this.prev[e] = {
        x: t,
        y: n
      };
      let v = .85 + .15 * Math.sin(this.time * 23 + e * 2.1),
        y = s.wispRadius * r * (.4 + .6 * i);
      c.draw({
        x: t,
        y: n,
        radius: y,
        dirX: h,
        dirY: g,
        acorte: 1,
        power: i * v,
        tail: 1,
        swell: 0,
        time: this.time + e * 3.1,
        alpha: s.alpha * i
      }), c.mesh.zIndex = a, l.visible = i > .02, l.position.set(t, n), l.scale.set(y * 5 / 128), l.alpha = .22 * i * v, l.zIndex = a - 5e-4, this.emitEmbers(o, t, n, r, i)
    }
    hideWisps() {
      for (let e of this.flames) e.hide();
      for (let e of this.halos) e.visible = !1
    }
    engulf(e) {
      let t = a(e),
        r = e.depthScale,
        o = n();
      this.ctx.fx.particles.burst(26, () => {
        let e = -Math.PI / 2 + (Math.random() - .5) * 3,
          n = (80 + Math.random() * 160) * r;
        return {
          texture: o.disc,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * n,
          vy: Math.sin(e) * n,
          gravity: -60 * r,
          drag: 2,
          life: .4 + Math.random() * .4,
          scaleFrom: .06 * r,
          scaleTo: .015 * r,
          alphaFrom: 1,
          alphaTo: 0,
          tint: i(u.embers),
          blend: `add`,
          depthScale: r
        }
      }), this.ctx.fx.particles.spawn({
        texture: o.glow,
        x: t.x,
        y: t.y,
        life: .3,
        scaleFrom: t.hh / 64 * 2.6,
        scaleTo: t.hh / 64 * 1.4,
        alphaFrom: .8,
        alphaTo: 0,
        tint: u.pale,
        blend: `add`,
        depthScale: r
      }), this.ctx.fx.flash(u.halo, .1, .12)
    }
    emitEmbers(e, t, r, a, o) {
      let s = n();
      for (this.acc += e * d.embers * o; this.acc >= 1;) --this.acc, this.ctx.fx.particles.spawn({
        texture: s.disc,
        x: t + (Math.random() - .5) * 8 * a,
        y: r + (Math.random() - .5) * 6 * a,
        vx: (Math.random() - .5) * 20 * a,
        vy: -(20 + Math.random() * 40) * a,
        gravity: -40 * a,
        drag: 1.4,
        life: .4 + Math.random() * .4,
        scaleFrom: (.03 + Math.random() * .03) * a,
        scaleTo: .008 * a,
        alphaFrom: .9,
        alphaTo: 0,
        tint: i(u.embers),
        blend: `add`,
        depthScale: a
      })
    }
  },
  p = {
    ...e,
    ...r(`will-o-wisp`),
    ...s(f, `will-o-wisp`)
  };
export {
  p as
  default
};
