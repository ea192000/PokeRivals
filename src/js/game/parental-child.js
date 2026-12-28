import {
  gt as processes,
  prAddChild as addChild,
  prDropChild as dropChild
} from "/js/game/curves.js";
import {
  t as textures
} from "/js/game/textures.js";
import {
  Vt as Actor
} from "/js/game/index.js";
import {
  t as GhostArt
} from "/js/game/substitute-art.js";

// The child of a Pokémon that fights with it (Parental Bond, Mega Kangaskhan). Its sheets come prepared in
// data.hijoActor (server/logic/megas.js) and its size in its own JSON (escala). It has its own life, as much as
// the mother's; it stays next to her, takes the same hits as the decoy and repeats her attacks
// (which ones and how hard: battle-passives.js hijoRepite, HIJO_DANO). If it falls, she goes on; if she falls or
// withdraws, it goes with her. It walks around her and comes close when she attacks.
var OUT_S = .35,
  BACK_S = .25,
  GONE_S = .5,
  // Less than a jump: it catches whoever jumped over her attack, before a second one
  ECHO_S = .3,
  WAIT_S = 1,
  SIDE = 30,
  BEHIND = 20,
  // It walks around her all the time: radius, turns per second (radians), how long it keeps going one way
  ORBIT = 36,
  TURN = 1.5,
  WALK_S = [2.5, 6],
  // While she charges or attacks it runs up to her side, so that its hit reaches whoever hers pushes away
  NEAR = 14,
  RUN = 190,
  // It always walks back to her. Only if for this long it gets no nearer (no way through) does it show up next to her
  LOST = 60,
  LOST_S = 5,
  BAR = .6;

class Child {
  fase = `sale`;
  t = 0;
  fin = !1;
  lado = 1;
  angle = 0;
  turn = 1;
  goS = 0;
  walking = !1;
  stuck = 0;
  lost = 0;
  nearest = 1 / 0;
  pending = null;
  puffs = 0;
  // brain: the CPU's, to dodge, jump and find its way like any other
  constructor(ctx, mother, brain) {
    this.ctx = ctx, this.mother = mother, this.brain = brain;
    let form = mother.data.hijoActor,
      a = this.actor = new Actor(form.key, form.data, form.sheets, mother.moves.slice(), mother.nivel),
      k = form.data.escala ?? 1;
    a.__madre = mother, a.pasiva = null, a.stats = mother.stats, a.tipos = mother.tipos, a.__nivelStats = mother.__nivelStats, a.__shiny = mother.__shiny;
    a.sizeFactor *= k, a.radioDeGolpe *= k, a.maxHp = mother.maxHp, a.hp = a.maxHp;
    // Its bar is smaller: at that size, just above its head
    a.tamBarra *= BAR;
    a.mapa = mother.mapa, a.azar = mother.azar, a.x = mother.x, a.z = mother.z, a.direction = mother.direction, a.prev = mother.pos, a.play(`Idle`, !0);
    this.lado = this.freeSide(), this.startOrbit(), addChild(mother, a)
  }
  // The walk around her goes on from where it stands
  startOrbit() {
    let p = this.spot();
    this.angle = Math.atan2(p.z - this.mother.z, p.x - this.mother.x)
  }
  between([min, max]) {
    return min + (max - min) * this.mother.azar.siguiente()
  }
  orbit(dt) {
    let m = this.mother,
      map = m.mapa,
      within = (v, min, max) => Math.min(max, Math.max(min, v)),
      at = angle => {
        let x = m.x + Math.cos(angle) * ORBIT,
          z = m.z + Math.sin(angle) * ORBIT,
          p = {
            x: within(x, 12 - map.halfWidth, map.halfWidth - 12),
            z: within(z, 12, map.depth - 12)
          };
        return p.out = Math.hypot(x - p.x, z - p.z), p
      };
    if ((this.goS -= dt) <= 0) {
      this.goS = this.between(WALK_S), this.mother.azar.siguiente() < .5 && (this.turn = -this.turn)
    }
    // The circle leaves the arena: back the other way. Already on that part (she walked to the edge): quickly past it
    let away = at(this.angle).out > 4,
      step = TURN * dt * (away ? 8 : 1),
      next = at(this.angle + this.turn * step);
    if (!away && next.out > 4) this.turn = -this.turn, next = at(this.angle + this.turn * step);
    return this.angle += this.turn * step, next
  }
  // Next to her, on the side it is
  beside() {
    let m = this.mother,
      a = this.actor,
      r = this.rival(),
      dx = r ? r.x - m.x : 1,
      dz = r ? r.z - m.z : 0,
      d = Math.hypot(dx, dz) || 1,
      side = (a.z - m.z) * dx - (a.x - m.x) * dz >= 0 ? 1 : -1;
    return {
      x: m.x - dz / d * NEAR * side,
      z: m.z + dx / d * NEAR * side
    }
  }
  // Where it stands: at her side, seen from the rival
  spot(lado = this.lado) {
    let m = this.mother,
      r = this.rival(),
      dx = r ? r.x - m.x : 1,
      dz = r ? r.z - m.z : 0,
      d = Math.hypot(dx, dz) || 1;
    return {
      x: m.x - dz / d * SIDE * lado - dx / d * BEHIND,
      z: m.z + dx / d * SIDE * lado - dz / d * BEHIND
    }
  }
  // The side nearer to the camera, so that she does not cover it, unless the edge is there
  freeSide() {
    let m = this.mother.mapa,
      room = s => {
        let p = this.spot(s);
        return Math.min(m.halfWidth - Math.abs(p.x), p.z, m.depth - p.z)
      };
    let near = this.spot(1).z <= this.spot(-1).z ? 1 : -1;
    return room(near) > 20 || room(near) >= room(-near) ? near : -near
  }
  rivals() {
    let c = this.ctx,
      s = c.ladoDe?.(this.mother);
    return c.actors.filter(a => a !== this.mother && a.isAlive && !a.isRetired && (s === void 0 || c.ladoDe(a) !== s))
  }
  rival() {
    let best = null,
      dm = 1 / 0;
    for (let r of this.rivals()) {
      let d = Math.hypot(r.x - this.mother.x, r.z - this.mother.z);
      d < dm && (dm = d, best = r)
    }
    return best
  }
  // Her attack, a little later (ECHO_S)
  repeat(move, aim, cast) {
    this.fase === `stand` && (this.pending = {
      move,
      aim: {
        ...aim
      },
      from: this.mother.pos,
      cast,
      t: 0
    })
  }
  // To the rival she attacked, where it stands now. If she attacked nobody: to the same point or, if that point is
  // between the two, parallel to her
  aimFor(p) {
    let a = this.actor,
      dx = p.aim.x - p.from.x,
      dz = p.aim.z - p.from.z,
      l = Math.hypot(dx, dz) || 1,
      best = null,
      cos = .8;
    for (let r of this.rivals()) {
      if (r.isInvisible) continue;
      let x = r.x - p.from.x,
        z = r.z - p.from.z,
        c = (x * dx + z * dz) / (l * (Math.hypot(x, z) || 1));
      c > cos && (cos = c, best = r)
    }
    if (best) return best.pos;
    return (p.aim.x - a.x) * dx + (p.aim.z - a.z) * dz > 0 ? p.aim : {
      x: a.x + dx,
      z: a.z + dz
    }
  }
  comeBack() {
    (this.fase === `stand` || this.fase === `sale`) && this.to(`vuelve`)
  }
  to(fase) {
    this.fase = fase, this.t = 0, this.pending = null, fase !== `stand` && dropChild(this.mother, this.actor)
  }
  update(dt) {
    let m = this.mother,
      a = this.actor;
    this.t += dt;
    if (m.isRetired) return this.end();
    a.mapa = m.mapa, a.peleaTerminada = m.peleaTerminada;
    (this.fase === `sale` || this.fase === `stand`) && (!m.isAlive || !a.isAlive || !m.data.hijoActor) && this.to(`gone`);
    switch (this.fase) {
      case `sale`: {
        let k = Math.min(1, this.t / OUT_S),
          p = this.spot();
        a.setInvulnerable(.1), a.move((p.x - m.x) * 1, (p.z - m.z) * 1, dt, Math.hypot(p.x - m.x, p.z - m.z) / OUT_S), this.face(), a.update(dt * 60), k >= 1 && this.to(`stand`);
        break
      }
      case `stand`:
        this.follow(dt), a.update(dt * 60), this.echo(dt);
        break;
      case `vuelve`: {
        let k = Math.min(1, dt / Math.max(dt, BACK_S - this.t + dt));
        a.x += (m.x - a.x) * k, a.z += (m.z - a.z) * k, a.update(dt * 60);
        if (this.t >= BACK_S) return this.end();
        break
      }
      case `gone`:
        a.update(dt * 60);
        if (this.t >= GONE_S) return this.end()
    }
    return !1
  }
  echo(dt) {
    let p = this.pending;
    if (!p || (p.t += dt) < ECHO_S) return;
    if (this.actor.isBusy) return void(p.t > WAIT_S && (this.pending = null));
    this.pending = null, this.walking = !1, this.actor.play(`Idle`, !0);
    let aim = this.aimFor(p);
    this.actor.faceTowardWorld?.(aim), p.cast(this.ctx, this.actor, p.move, aim)
  }
  rejoin() {
    let a = this.actor,
      m = this.mother;
    a.x = m.x, a.z = m.z, a.prev = m.pos, this.stuck = this.lost = 0, this.nearest = 1 / 0, this.puffs++, this.lado = this.freeSide(), this.startOrbit()
  }
  follow(dt) {
    let a = this.actor,
      m = this.mother;
    // Charging an attack that lets it walk: it keeps up with her too
    let charging = a.isLocked && a.allowMoveWhileLocked;
    if (!m.isAlive) return;
    if (this.brain.watch(dt, a, this.ctx)) return void(this.stuck = 0, a.canMove && !a.isLocked && !a.isJumping && a.play(a.walkAnim, !0));
    if (a.isBusy && !charging && !a.isJumping || !a.canMove) return;
    let close = charging || m.isLocked || !!this.pending,
      p = close ? this.beside() : this.orbit(dt),
      dx = p.x - a.x,
      dz = p.z - a.z,
      d = Math.hypot(dx, dz);
    if (d < LOST) this.lost = 0, this.nearest = 1 / 0;
    else if (d < this.nearest - 4) this.lost = 0, this.nearest = d;
    else if ((this.lost += dt) > LOST_S && !charging) return this.rejoin();
    this.walking = d > (this.walking && !close ? .1 : 4);
    if (this.walking) {
      let v = close ? Math.max(RUN, m.speed * 1.35) : Math.max(60, m.speed) * (d > 60 ? 1.35 : 1.05),
        x = a.x,
        z = a.z,
        want = Math.min(d, v * dt);
      d > SIDE ? this.brain.walkTo(dt, a, this.ctx, p, v) : a.move(dx, dz, dt, want / dt);
      let ok = Math.hypot(a.x - x, a.z - z) > want * .25;
      this.stuck = ok ? 0 : this.stuck + dt;
      if (ok) return void(charging || a.play(a.walkAnim, !0));
      this.stuck > .3 && this.stuck - dt <= .3 && (this.turn = -this.turn)
    } else this.stuck = 0;
    if (charging) return;
    a.isWalking && a.play(`Idle`, !0), this.face()
  }
  face() {
    let r = this.rival();
    r && this.actor.faceTowardWorld?.(r.pos)
  }
  // Off the field, like any other that leaves: its statuses and their drawings end with it
  end() {
    return this.actor.retire(), this.fin = !0, !0
  }
  destroy() {
    this.fin = !0, dropChild(this.mother, this.actor), this.mother.__hijo === this && (this.mother.__hijo = null)
  }
}

class ChildView {
  ghost = new GhostArt;
  fase = ``;
  puffs = 0;
  time = 0;
  constructor(ctx, rule) {
    this.ctx = ctx, this.rule = rule, ctx.fx.world.addChild(this.ghost.mesh), rule.mother.container.parent?.addChild(rule.actor.container), this.draw()
  }
  update(dt) {
    return this.time += dt, this.rule.fin ? !0 : (this.draw(), !1)
  }
  draw() {
    let r = this.rule,
      a = r.actor,
      c = a.container,
      m = r.mother;
    if (c.destroyed) return;
    let k = r.fase === `sale` ? .25 + .75 * Math.min(1, r.t / OUT_S) : r.fase === `vuelve` ? 1 - .8 * Math.min(1, r.t / BACK_S) : 1;
    a.barraOculta = r.fase !== `stand`, a.applyProjection(this.ctx.fx.camX), k !== 1 && c.scale.set(c.scale.x * k, c.scale.y * k), a.bars.scale.set(BAR / a.sizeFactor);
    // What hides her (fog, shadows, her Substitute) hides it as much as her, or it would give her away
    let her = m.isAlive && r.fase !== `vuelve` ? m.container : null,
      alpha = her ? her.alpha : 1,
      seen = !her || her.visible && her.renderable && alpha > 0;
    c.visible = c.renderable = seen, c.alpha = r.fase === `gone` ? alpha * (1 - Math.min(1, r.t / GONE_S)) : alpha;
    if (r.fase !== this.fase) {
      this.fase = r.fase;
      seen && (r.fase === `sale` || r.fase === `vuelve` ? this.shine() : r.fase === `gone` && this.smoke())
    }
    r.puffs !== this.puffs && (this.puffs = r.puffs, seen && this.shine());
    if (r.fase === `gone` && seen) {
      let p = a.spriteScreenCenter,
        s = a.renderScale;
      this.ghost.draw({
        cx: p.x,
        cy: p.y,
        scaleX: s.x,
        scaleY: s.y,
        texture: a.currentTexture,
        time: this.time,
        alpha,
        hit: 0,
        dissolve: Math.min(1, r.t / GONE_S)
      })
    } else this.ghost.hide()
  }
  // White glow and sparks, like coming out of a Poké Ball or going back into it
  shine() {
    let tx = textures(),
      a = this.rule.actor,
      p = a.spriteScreenCenter,
      s = a.depthScale,
      fx = this.ctx.fx;
    a.flashTint(16777215, .3);
    fx.particles.spawn({
      texture: tx.glow,
      x: p.x,
      y: p.y,
      life: .3,
      scaleFrom: 1.1 * s,
      scaleTo: .2 * s,
      alphaFrom: .9,
      alphaTo: 0,
      tint: 16777215,
      blend: `add`,
      depthScale: s
    }), fx.particles.burst(9, () => {
      let o = Math.random() * Math.PI * 2,
        v = (40 + Math.random() * 60) * s;
      return {
        texture: tx.spark,
        x: p.x,
        y: p.y,
        vx: Math.cos(o) * v,
        vy: Math.sin(o) * v * .7 - 20 * s,
        drag: 2.4,
        life: .3 + Math.random() * .2,
        scaleFrom: .2 * s,
        scaleTo: .04 * s,
        alphaFrom: 1,
        alphaTo: 0,
        tint: 16777215,
        depthScale: s
      }
    })
  }
  smoke() {
    let tx = textures(),
      a = this.rule.actor,
      p = a.spriteScreenCenter,
      s = a.depthScale;
    this.ctx.fx.smoke.burst(6, () => ({
      texture: tx.puff,
      x: p.x + (Math.random() - .5) * 18 * s,
      y: p.y + (Math.random() - .5) * 14 * s,
      vx: (Math.random() - .5) * 40 * s,
      vy: -(30 + Math.random() * 35) * s,
      drag: 1.5,
      life: .6 + Math.random() * .3,
      scaleFrom: .12 * s,
      scaleTo: .34 * s,
      alphaFrom: .35,
      alphaTo: 0,
      tint: 14214911,
      rotation: Math.random() * 6.28,
      rotationSpeed: (Math.random() - .5) * 2,
      depthScale: s
    }))
  }
  destroy() {
    this.ghost.destroy();
    let c = this.rule.actor.container;
    c && !c.destroyed && (c.parent?.removeChild(c), this.rule.actor.destroy())
  }
}

// Each tick of the fight: whoever took the form of one with a child brings it out, once per form
export function childrenTick(ctx, actors, newBrain) {
  for (let a of actors) {
    let form = a.data?.hijoActor;
    if (!form || a.__hijoDe === form || !a.isAlive || a.isRetired) continue;
    a.__hijoDe = form;
    let c = a.__hijo = new Child(ctx, a, newBrain());
    processes(ctx).add(c), ctx.fx.add(new ChildView(ctx, c))
  }
}

// She cast an attack: the child repeats the ones Parental Bond repeats
export function childRepeats(ctx, mother, move, aim, cast) {
  let c = mother.__hijo;
  c && !mother.__zCast && !mother.__dinamax && window.__PR_PASIVAS_COMBATE?.hijoRepite?.(mother, move, c.rivals().length) && c.repeat(move, aim, cast)
}
