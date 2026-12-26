// What the trainers say during a fight, in a bubble next to them (or next to their portrait, when they are out of view).
// The phrases are in src/languages, section trainerLines: a language without them shows no bubbles. Off in SETTINGS >
// INTERFACE (TRAINER DIALOGS). Only the screen: it never touches the fight nor its randomness. Each trainer has its
// own bubble.
import { l as Container } from "/js/engine/filter.js";
import { n as Graphics } from "/js/engine/canvas-renderer.js";
import { t as SceneText } from "/js/engine/text.js";
import { ft as bodyOf, vt as fightBus } from "/js/game/curves.js";
import { currentVisualMargin } from "/js/game/visual-margin.js";
import { _o as screenSize } from "/js/rules/regions.js";

var LOOK = {
    width: 172,
    padX: 8,
    padY: 5,
    gap: 9,
    // Same room as the portraits (offscreen-indicator.js): the HP bars above, the moves below
    top: 170,
    bottom: 70,
    // Opacity over a fighter: 1, the same as anywhere (lower it to let the fighter be seen)
    covering: 1,
    // The colours of the HP bars: your side and the other
    mine: 1697535,
    rival: 16723349
  },
  TIME = {
    // How long a phrase stays: a base plus its length, never less than min
    base: .9,
    perLetter: .021,
    min: 1.3,
    // The next phrase of a trainer waits at least this
    turn: 1.1,
    // A phrase that could not be said by then is dropped
    wait: 2.6,
    fadeIn: .12,
    fadeOut: .25
  },
  // How often a favourite gets its own phrase: as a species or family, or by its type
  OWN_PHRASE = { species: .85, type: .6 };

// Species of the same family: evolutions, regional and convergent forms (Mega and Gigantamax are not sent out)
function familyRoots(species) {
  let parent = new Map,
    root = e => {
      for (; parent.has(e);) e = parent.get(e);
      return e
    },
    join = (e, t) => {
      let n = root(e), r = root(t);
      n !== r && parent.set(r, n)
    };
  for (let [e, t] of Object.entries(window.__PR_EVOLUCIONA ?? {}))
    for (let n of [].concat(t)) join(+e, +(n?.a ?? n));
  for (let [e, t] of Object.entries(species)) {
    let n = species[e.replace(/-(alola|galar|hisui|paldea).*$/, ``)];
    n && n !== t && join(n.dex, t.dex), t.convergeDe && join(t.convergeDe, t.dex)
  }
  return root
}

// One bubble. The tail points at the trainer: side -1, it is on its left; 1, on its right
class Bubble {
  container = new Container;
  frame = new Graphics;
  text = new SceneText({
    text: ``,
    style: {
      fontFamily: [`Oxanium`, `system-ui`, `sans-serif`],
      fontSize: 12,
      fontWeight: `700`,
      fill: 16777215,
      lineHeight: 15,
      wordWrap: !0,
      wordWrapWidth: LOOK.width
    }
  });
  width = 0;
  height = 0;
  scale = 0;
  constructor(layer) {
    this.container.label = `trainer-speech`, this.container.visible = !1, this.container.addChild(this.frame, this.text), layer.addChild(this.container)
  }
  // color: its team's. The shape is the one of the HP bars: straight on the trainer's side, slanted on the other. scale: px of
  // the canvas per game px. The frame is drawn on whole px of the canvas: a line between two of them would look thick
  // and blurred, and change as the bubble moves with the camera
  write(text, side, color, scale) {
    this.text.resolution = scale, this.text.text = text, this.scale = scale;
    let px = e => Math.round(e * scale),
      line = Math.max(1, px(1)),
      black = 460812,
      h = px(Math.ceil(this.text.height) + 2 * LOOK.padY),
      slant = Math.floor((h - 1) / 2),
      w = px(Math.ceil(this.text.width) + 2 * LOOK.padX) + slant,
      g = this.frame.clear(),
      rect = (e, t, n, r, i, a = 1) => n > 0 && g.rect(side < 0 ? e : w - e - n, t, n, r).fill({ color: i, alpha: a });
    this.frame.scale.set(1 / scale), this.width = w / scale, this.height = h / scale, this.text.position.set((px(LOOK.padX) + (side < 0 ? 0 : slant)) / scale, px(LOOK.padY) / scale);
    // The tail, in three steps like the arrow of the portraits: how far out it gets in the row that is e px inside it
    let step = 2 * line,
      mid = Math.round(h / 2),
      reach = e => e < 0 ? 0 : step * Math.min(3, Math.floor(e / step) + 1) - line;
    // By rows, from the straight edge to the slanted one: black, color, black, the inside, and the same back
    for (let e = 0; e < h; e++) {
      let t = Math.min(e, h - 1 - e),
        end = w - Math.floor(e / 2),
        inTail = Math.min(e - mid + 5 * line, mid + 5 * line - 1 - e),
        out = reach(inTail),
        around = Math.max(out, reach(inTail + line) + line);
      inTail >= -line && (rect(-around, e, around - out, 1, black), rect(-out, e, out, 1, color));
      if (t < line) rect(0, e, end, 1, black);
      else if (t < 2 * line) rect(0, e, line, 1, black), rect(line, e, end - 2 * line, 1, color), rect(end - line, e, line, 1, black);
      else if (t < 3 * line) rect(0, e, line, 1, black), rect(line, e, line, 1, color), rect(2 * line, e, end - 4 * line, 1, black), rect(end - 2 * line, e, line, 1, color), rect(end - line, e, line, 1, black);
      else rect(0, e, line, 1, inTail < 0 ? black : color), rect(line, e, line, 1, color), rect(2 * line, e, line, 1, black), rect(3 * line, e, end - 6 * line, 1, 1118235, .7), rect(end - 3 * line, e, line, 1, black), rect(end - 2 * line, e, line, 1, color), rect(end - line, e, line, 1, black)
    }
  }
}

class TrainerSpeech {
  fight;
  species;
  root;
  clock;
  layer = new Container;
  // By trainer: its bubble, what it is saying and what it will say next
  bubbles = new Map;
  lastHit = new Map;
  lastSaid = new Map;
  ended = !1;
  // Someone said its last word (with the dialogs off nobody does)
  lastWord = !1;
  // mine: the side this PC plays (the left one for whoever watches)
  // renderer: the canvas's, for its scale
  constructor(fight, ctx, manifest, stage, mine, renderer) {
    this.fight = fight, this.renderer = renderer, this.mine = mine, this.species = manifest.pokemon, this.root = familyRoots(this.species), this.lines = window.PR_IDIOMA.seccion(`trainerLines`) ?? {}, stage.addChild(this.layer);
    for (let e of fight.lados.keys()) fight.entrenadorDe(e) && this.bubbles.set(e, { bubble: new Bubble(this.layer), now: null, next: null, cover: 1 });
    this.leaveBus = fightBus(ctx).escuchar(e => {
      e.tipo === `impacto` && e.dano > 0 && e.quien && this.lastHit.set(bodyOf(e.a) ?? e.a, bodyOf(e.quien) ?? e.quien)
    });
    // The first throws were asked for before this was here
    for (let e of fight.lados.keys()) {
      let t = fight.comingOut(e);
      t && this.onSend(e, t)
    }
  }
  destroy() {
    this.leaveBus?.(), this.layer.destroy({ children: !0 }), this.layer = null
  }
  ownerOf(actor) {
    return actor && [...this.fight.lados.keys()].find(e => this.fight.actoresDe(e).includes(actor))
  }
  // The favourites a Pokémon belongs to: { species: [phrases], type: [phrases] }. Keys: only-<species>, type-<type>, or a
  // species for its whole family
  favourites(skin, actor) {
    let own = [], family = [], type = [], dex = this.species[actor.key]?.dex;
    for (let [e, t] of Object.entries(this.lines[skin]?.favorites ?? {})) e.startsWith(`only-`) ? e.slice(5) === actor.key && own.push(t) : e.startsWith(`type-`) ? actor.tipos?.includes(e.slice(5)) && type.push(t) : dex !== void 0 && this.species[e] && this.root(this.species[e].dex) === this.root(dex) && family.push(t);
    return { species: own.length ? own : family, type }
  }
  // One of the phrases, not the last one it said if there is another; with nobody out, only those that name no Pokémon.
  // A name that already ends in a full stop does not get another
  choose(id, list, actor) {
    let name = actor && window.PR_IDIOMA.nombre(actor.key),
      texts = (list ?? []).filter(e => typeof e !== `function` || name).map(e => typeof e === `function` ? e(name).replace(/(?<!\.)\.\.(?!\.)/, `.`) : e).filter(e => e && !e.startsWith(`{{`)),
      fresh = texts.filter(e => e !== this.lastSaid.get(id)),
      from = fresh.length ? fresh : texts;
    return from[Math.floor(Math.random() * from.length)]
  }
  // last: its last word, said at once
  say(id, list, actor, last = !1) {
    let trainer = this.fight.entrenadorDe(id),
      slot = this.bubbles.get(id),
      text = slot && window.__PR_TRAINER_DIALOGS !== !1 && (!this.ended || last) && this.choose(id, list, actor);
    if (!text) return;
    this.lastSaid.set(id, text), last && (this.lastWord = !0);
    let item = { id, trainer, text, asked: this.fight.reloj };
    last || !slot.now ? (slot.next = null, this.show(slot, item)) : slot.next = item
  }
  show(slot, item) {
    slot.now && (slot.now.trainer.speaking = !1), slot.now = item, item.since = this.fight.reloj, item.until = item.since + Math.max(TIME.min, TIME.base + item.text.length * TIME.perLetter), item.trainer.speaking = !0, item.wall = item.trainer.lado === `izquierda` ? -1 : 1, this.write(slot)
  }
  write({ bubble, now }) {
    bubble.write(now.text, now.wall, this.fight.lados.get(now.id) === this.mine ? LOOK.mine : LOOK.rival, this.renderer.resolution)
  }
  linesOf(id) {
    return this.lines[this.fight.entrenadorDe(id)?.skin] ?? {}
  }
  onSend(id, actor) {
    let trainer = this.fight.entrenadorDe(id);
    if (!trainer) return;
    let { species, type } = this.favourites(trainer.skin, actor),
      own = species.length && Math.random() < OWN_PHRASE.species ? species : type.length && Math.random() < OWN_PHRASE.type ? type : null;
    this.say(id, own ?? this.linesOf(id).send, actor)
  }
  // Switching: the one that leaves and, right after (TIME.turn), the one that comes out (onSend, about half a second later)
  onRecall(id, leaving) {
    this.say(id, this.linesOf(id).recall, leaving)
  }
  // The rivals answer: the one whose Pokémon landed the last hit and its partner, who praises it
  onFaint(id) {
    let fallen = this.fight.actorDe(id),
      side = this.fight.lados.get(id),
      rivals = [...this.bubbles.keys()].filter(e => this.fight.lados.get(e) !== side),
      hitter = this.ownerOf(this.lastHit.get(fallen)),
      first = rivals.includes(hitter) ? hitter : rivals[0],
      result = this.fight.resultado();
    if (result) return void this.onEnd(result.ganador);
    this.say(id, this.linesOf(id).faint, fallen);
    for (let e of rivals) e === first ? this.say(e, this.linesOf(e).beat, this.standing(e)) : this.say(e, this.linesOf(e).partner)
  }
  standing(id) {
    let e = this.fight.actorDe(id);
    return e?.isAlive ? e : null
  }
  // The last word of every trainer. winner: a side (none in a draw)
  onEnd(winner) {
    if (this.ended || winner === void 0) return;
    this.ended = !0;
    for (let [id, e] of this.bubbles) e.next = null, this.say(id, this.linesOf(id)[this.fight.lados.get(id) === winner ? `win` : `lose`], this.standing(id), !0)
  }
  // Every frame, after the portraits are placed. dt: seconds; base and zoom: where the scene is seen
  draw(portraits, actors, base, zoom, dt) {
    let clock = this.fight.reloj;
    for (let slot of this.bubbles.values()) {
      // Turned off in the middle of a fight: what was being said goes away
      window.__PR_TRAINER_DIALOGS === !1 && slot.now && (slot.now.trainer.speaking = !1, slot.now = slot.next = null);
      let { bubble, now, next } = slot;
      if (next && clock - next.asked > TIME.wait && (next = slot.next = null), now && (clock >= now.until || next && clock - now.since >= TIME.turn) && (now.trainer.speaking = !1, now = slot.now = null, next && (slot.next = null, this.show(slot, next), now = slot.now)), bubble.container.visible = !!now, !now) continue;
      // The window changed size
      bubble.scale !== this.renderer.resolution && this.write(slot);
      let place = this.placeOf(now, portraits, base, zoom),
        margin = currentVisualMargin(),
        x = now.wall < 0 ? Math.max(place.x + LOOK.gap, LOOK.gap - margin.x) : Math.min(place.x - LOOK.gap, screenSize.width + margin.x - LOOK.gap) - bubble.width,
        y = Math.min(screenSize.height + margin.y - LOOK.bottom - bubble.height, Math.max(LOOK.top - margin.y, place.y - bubble.height / 2));
      // Whole px of the canvas (the stage is moved by the margin, in game px)
      let q = this.renderer.resolution;
      x = Math.round((x + margin.x) * q) / q - margin.x, y = Math.round((y + margin.y) * q) / q - margin.y;
      let covers = actors.some(e => {
        if (!e.isAlive || e.isRetired || !this.ownerOf(e)) return !1;
        let t = e.bodyScreenPoint,
          n = base.x + t.x * zoom,
          r = base.y + t.y * zoom,
          i = 18 * zoom;
        return n > x - i && n < x + bubble.width + i && r > y - i && r < y + bubble.height + i
      });
      slot.cover += Math.sign((covers ? LOOK.covering : 1) - slot.cover) * Math.min(dt * 5, Math.abs((covers ? LOOK.covering : 1) - slot.cover)), bubble.container.position.set(x, y), bubble.container.alpha = slot.cover * Math.min(1, (clock - now.since) / TIME.fadeIn, (now.until - clock) / TIME.fadeOut)
    }
  }
  // Where the bubble comes out of: the inner edge of the portrait or of the trainer, at the height of the head
  placeOf(item, portraits, base, zoom) {
    let box = portraits.find(e => e.id === item.id)?.inset.box;
    if (box) return { x: box.x - item.wall * box.ancho / 2, y: box.y - box.alto / 2 };
    let e = item.trainer.vista(),
      tall = e.altura * e.escala * zoom;
    return { x: base.x + e.pie.x * zoom - item.wall * tall * .28, y: base.y + e.pie.y * zoom - tall * .7 }
  }
}

export { TrainerSpeech };
