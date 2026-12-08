// Draco Meteor: a circle on the floor (the area rule of Night Shade) where a meteor falls like the ones of the comet arena
// and breaks into pieces when it lands. Everyone inside the circle at the impact is hit.
// Like Overheat, when it hits it lowers your Special Attack by 2 stages.
import { prDracoMeteor as rules, ja as project } from "/js/rules/regions.js";
import { S as lowerStat, gt as registry, vt as events, yt as emit } from "/js/game/curves.js";
import { f as reach, t as textures } from "/js/game/textures.js";
import { n as Floor } from "/js/engine/canvas-renderer.js";
import { n as strokeCircle, t as fillCircle } from "/js/game/floor-shapes.js";
import { s as Sprite } from "/js/engine/filter.js";
import { n as pickOne, t as between } from "/js/game/visual-random.js";
import { n as landing } from "/js/effects/landing.js";
import { l as aim } from "/js/rules/rules.js";
import { u as AreaRule } from "/js/game/index.js";

// seconds: the caster charges inside the circle (call), the meteor falls (fall) and the hit lands when it touches the floor
var TIME = {
    call: .45,
    fall: .55,
    pour: .14
  },
  LOOK = {
    height: 120,
    side: .5,
    fade: 1,
    fire: [16773808, 16756800, 16738844, 13119514],
    violet: 9067775,
    smoke: 3813944,
    dust: 11839652,
    rocks: [6112848, 8018510, 3812404, 16746042]
  },
  clamp01 = e => Math.min(1, Math.max(0, e)),
  count = e => {
    let t = Math.floor(e);
    return Math.random() < e - t ? t + 1 : t
  };

// The area rule of Night Shade with its own timings: a short charge, a visible fall and a single hit at the impact
var DracoRule = class extends AreaRule {
  update(e) {
    if (this.fase === `call` && !this.caster.isAlive) return this.cortada = !0, this.terminar();
    switch (this.t += e, this.fase) {
      case `call`:
        if (this.t - e < TIME.call && this.caster.hitsTaken > this.hitsAtStart) return this.cortada = !0, this.terminar();
        return this.t >= TIME.call && (this.entrar(`fall`), this.soltar(), this.caster.playOnce(`Shoot`, `Attack`)), !1;
      case `fall`:
        return this.t >= TIME.fall && this.tocarElPiso(), !1;
      case `pour`:
        return this.hitNewcomers(), this.t >= TIME.pour && (this.golpeados.size > 0 && lowerStat(this.ctx, this.caster, `ataqueEspecial`, -2), this.entrar(`fin`), emit(this.ctx, this.evento(`fin`)), this.terminar());
      case `fin`:
        return !0
    }
  }
  // the bots read how long is left before the hit
  amenazaPara(e, t = 0) {
    let n = super.amenazaPara(e, t);
    return n && (n.falta = Math.max(0, this.fase === `call` ? TIME.call - this.t + TIME.fall : this.fase === `fall` ? TIME.fall - this.t : 0)), n
  }
};
var Visual = class {
  ctx;
  rule;
  t = 0;
  impactAt = -1;
  floor = new Floor;
  acc = {
    fire: 0,
    smoke: 0
  };
  constructor(e, t) {
    this.ctx = e, this.rule = t;
    let n = textures();
    e.fx.floor.addChild(this.floor), this.glowOuter = this.sprite(n.glow, 16742948, `add`), this.glowInner = this.sprite(n.glow, 16770720, `add`), this.rock = this.sprite(n.rock, 6112848, `normal`), this.off = events(e).escuchar(e => e.tipo === `fase` && e.proceso === t.id && e.nombre === `golpe` && this.impact())
  }
  sprite(e, t, n) {
    let r = new Sprite(e);
    return r.anchor.set(.5), r.tint = t, r.blendMode = n, r.visible = !1, r.zIndex = 1e6, this.ctx.fx.world.addChild(r), r
  }
  hide() {
    this.glowOuter.visible = this.glowInner.visible = this.rock.visible = !1
  }
  update(e) {
    if (this.rule.cortada) return !0;
    this.t += e, this.floor.clear();
    let t = this.rule;
    if (this.impactAt < 0) {
      let n = clamp01(t.fase === `call` ? t.t / TIME.call : 1),
        r = t.fase === `fall` ? clamp01(t.t / TIME.fall) : 0;
      this.warning(n, r), this.meteor(t.fase === `fall` ? r : -1, e)
    } else this.aftermath();
    return this.impactAt >= 0 && this.t - this.impactAt >= LOOK.fade
  }
  destroy() {
    this.off(), this.floor.destroy(), this.glowOuter.destroy(), this.glowInner.destroy(), this.rock.destroy()
  }
  // the circle on the floor: a ring that closes on the area and the shadow of the meteor that grows as it gets close
  warning(e, t) {
    let n = this.rule,
      r = this.ctx.fx.camX,
      i = e * .6 + t * .4;
    fillCircle(this.floor, n.target, n.radio, r, 0, .06 + .1 * i), fillCircle(this.floor, n.target, n.radio * (.25 + .75 * t), r, 0, .12 + .3 * t * t), fillCircle(this.floor, n.target, n.radio * (.2 + .4 * t), r, 8010256, .14 * t), strokeCircle(this.floor, n.target, n.radio * (1 + .35 * (1 - i)), r, {
      width: 2.2,
      color: 16742446,
      alpha: .35 + .5 * i
    }), strokeCircle(this.floor, n.target, n.radio, r, {
      width: 1.6,
      color: 16765066,
      alpha: .25 + .4 * i
    })
  }
  // the meteor comes down from the upper left, like the ones of the comet arena (f goes from 0 to 1; -1: it is not falling)
  meteor(e, t) {
    if (e < 0) {
      this.hide();
      return
    }
    let n = textures(),
      r = this.rule,
      i = project(r.target.x, r.target.z, this.ctx.fx.camX),
      a = i.scale,
      o = r.radio * .75,
      s = i.sy + LOOK.height,
      c = 1 - e * e,
      l = i.sx - s * LOOK.side * c,
      u = i.sy - s * c - o * a,
      d = a * (.7 + .3 * e);
    this.glowOuter.visible = this.glowInner.visible = this.rock.visible = !0, this.glowOuter.position.set(l, u), this.glowOuter.scale.set(o * 5 * d / n.glow.width), this.glowOuter.alpha = .6, this.glowInner.position.set(l, u), this.glowInner.scale.set(o * 2.4 * d / n.glow.width), this.glowInner.alpha = .9, this.rock.position.set(l, u), this.rock.scale.set(o * 1.7 * d / n.rock.width), this.rock.rotation = this.t * 5;
    for (let e = count(90 * t); e > 0; e--) this.ctx.fx.particles.spawn({
      texture: n.glow,
      x: l + (Math.random() - .5) * 8 * d,
      y: u + (Math.random() - .5) * 8 * d,
      vx: -(40 + Math.random() * 50) * LOOK.side * d,
      vy: -(40 + Math.random() * 50) * d,
      drag: 2,
      life: .25 + Math.random() * .2,
      scaleFrom: .5 * d,
      scaleTo: .08 * d,
      alphaFrom: .9,
      alphaTo: 0,
      tint: pickOne(LOOK.fire),
      blend: `add`,
      depthScale: d
    });
    for (let e = count(14 * t); e > 0; e--) this.ctx.fx.particles.spawn({
      texture: n.glow,
      x: l,
      y: u,
      vx: (Math.random() - .5) * 60 * d,
      vy: -(20 + Math.random() * 40) * d,
      drag: 2.4,
      life: .3 + Math.random() * .2,
      scaleFrom: .3 * d,
      scaleTo: .06 * d,
      alphaFrom: .7,
      alphaTo: 0,
      tint: LOOK.violet,
      blend: `add`,
      depthScale: d
    });
    for (let e = count(36 * t); e > 0; e--) this.ctx.fx.smoke.spawn({
      texture: n.puff,
      x: l,
      y: u,
      vx: (Math.random() - .5) * 14 * d,
      vy: -(16 + Math.random() * 18) * d,
      drag: .8,
      life: 1.1 + Math.random() * .6,
      scaleFrom: .26 * d,
      scaleTo: .7 * d,
      alphaFrom: .45,
      alphaTo: 0,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - .5) * 1.2,
      tint: LOOK.smoke,
      depthScale: d
    })
  }
  // the meteor breaks: rocks and embers fly out, dust rises and a shock wave leaves the point
  impact() {
    this.impactAt = this.t, this.hide();
    let e = this.ctx.fx,
      t = textures(),
      n = this.rule,
      r = project(n.target.x, n.target.z, e.camX),
      i = r.scale,
      a = n.radio * i;
    e.shake(9, .32), e.flash(16769720, .3, .14), e.smoke.burst(28, () => {
      let e = Math.random() * Math.PI * 2;
      return {
        texture: t.puff,
        x: r.sx + Math.cos(e) * a * .4,
        y: r.sy + Math.sin(e) * a * .2,
        vx: Math.cos(e) * (70 + Math.random() * 90) * i,
        vy: Math.sin(e) * (24 + Math.random() * 30) * i - 20 * i,
        drag: 2.2,
        life: .9 + Math.random() * .8,
        scaleFrom: .45 * i,
        scaleTo: 1.3 * i,
        alphaFrom: .6,
        alphaTo: 0,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - .5) * 2,
        tint: LOOK.dust,
        depthScale: i
      }
    }), e.particles.burst(16, () => {
      let e = Math.random() * Math.PI * 2;
      return {
        texture: t.glow,
        x: r.sx + Math.cos(e) * a * .2,
        y: r.sy - (6 + Math.random() * 12) * i,
        vx: Math.cos(e) * 50 * i,
        vy: -(20 + Math.random() * 50) * i,
        drag: 3,
        life: .3 + Math.random() * .2,
        scaleFrom: .6 * i,
        scaleTo: 1.5 * i,
        alphaFrom: .85,
        alphaTo: 0,
        tint: pickOne(LOOK.fire),
        blend: `add`,
        depthScale: i
      }
    }), e.particles.burst(14, () => {
      let e = Math.random() * Math.PI * 2;
      return {
        texture: t.glow,
        x: r.sx,
        y: r.sy - 8 * i,
        vx: Math.cos(e) * (120 + Math.random() * 140) * i,
        vy: Math.sin(e) * (60 + Math.random() * 70) * i - 30 * i,
        drag: 3.2,
        life: .4 + Math.random() * .25,
        scaleFrom: .38 * i,
        scaleTo: .08 * i,
        alphaFrom: .9,
        alphaTo: 0,
        tint: LOOK.violet,
        blend: `add`,
        depthScale: i
      }
    }), e.particles.burst(30, () => {
      let e = Math.random() * Math.PI * 2;
      return {
        texture: t.rock,
        x: r.sx + Math.cos(e) * a * .15,
        y: r.sy - 6 * i,
        vx: Math.cos(e) * (60 + Math.random() * 140) * i,
        vy: -(150 + Math.random() * 210) * i,
        gravity: 560 * i,
        drag: .3,
        life: .8 + Math.random() * .5,
        scaleFrom: (.1 + Math.random() * .16) * i,
        scaleTo: .06 * i,
        alphaFrom: 1,
        alphaTo: .5,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - .5) * 16,
        tint: pickOne(LOOK.rocks),
        depthScale: i
      }
    }), e.particles.burst(36, () => {
      let e = Math.random() * Math.PI * 2;
      return {
        texture: t.spark,
        x: r.sx,
        y: r.sy - 8 * i,
        vx: Math.cos(e) * (90 + Math.random() * 150) * i,
        vy: -(60 + Math.random() * 180) * i,
        gravity: 320 * i,
        drag: .8,
        life: .4 + Math.random() * .35,
        scaleFrom: .16 * i,
        scaleTo: .04 * i,
        alphaFrom: 1,
        alphaTo: 0,
        tint: LOOK.fire[1],
        blend: `add`,
        faceVelocity: !0,
        depthScale: i
      }
    })
  }
  // after the impact: the scorch and the ring of the shock wave fade out, with a flash of light at the start
  aftermath() {
    let e = this.rule,
      t = this.ctx.fx.camX,
      n = clamp01((this.t - this.impactAt) / LOOK.fade),
      r = e.radio * (.5 + 1.2 * Math.sqrt(n));
    if (fillCircle(this.floor, e.target, e.radio * .75, t, 1313808, .5 * (1 - n)), fillCircle(this.floor, e.target, e.radio * .45, t, 8010256, .35 * (1 - n) * (1 - n)), strokeCircle(this.floor, e.target, r, t, {
        width: 3 * (1 - n) + 1,
        color: 16771512,
        alpha: .8 * (1 - n)
      }), strokeCircle(this.floor, e.target, r * .8, t, {
        width: 2,
        color: LOOK.violet,
        alpha: .45 * (1 - n)
      }), n * LOOK.fade < .25) {
      let n = project(e.target.x, e.target.z, t),
        r = 1 - (this.t - this.impactAt) / .25;
      this.glowOuter.visible = !0, this.glowOuter.position.set(n.sx, n.sy - 6 * n.scale), this.glowOuter.scale.set(e.radio * 3.2 * n.scale / textures().glow.width), this.glowOuter.alpha = .55 * Math.max(0, r)
    } else this.glowOuter.visible = !1
  }
};

function cast(e, t, n, r) {
  let i = new DracoRule(e, t, n, aim(e, t, r, n.alcance ?? 230));
  return e.fx.add(new Visual(e, i)), registry(e).add(i), !0
}
var DracoMeteor = {
  ...rules,
  cast,
  bot: {
    wants: (e, {
      d: t
    }) => t <= reach(e) * .85
  },
  indicator: landing(`picado`, 46, e => reach(e) || 230)
};
export {
  DracoMeteor as
  default
};
