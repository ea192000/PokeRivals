// The P1 / P2 mark over a fighter (battle-scene.js, marcarIguales), in the style of the trainers' bubbles (trainer-speech.js): their
// border, their see-through inside, their letters and their stepped tail, here pointing down. The circle has smooth edges: in
// steps, its thin line looks broken when the window shows the game at a size that is not a whole number
import { l as Container, s as Sprite } from "/js/engine/filter.js";
import { w as Texture } from "/js/engine/canvas-pool.js";
import { t as SceneText } from "/js/engine/text.js";

// In px of the game: always the same size on the screen, like the bubbles, wherever the fighter is and however close the camera
var RADIUS = 18,
  // How thick each of the three lines of the border is
  LINE = 1.5,
  // How far over the bar the tail ends, in px of the bar
  OVER_BAR = 3,
  // The colours of the HP bars: your side and the rivals'
  COLORS = [null, `#19e6ff`, `#ff2d95`],
  BLACK = `#07080c`,
  INSIDE = `rgba(17, 16, 27, .7)`,
  // How far the tail comes out in each column from its middle: the bubbles' one, a px further in so that it leaves the
  // circle without a shoulder
  TAIL = [4, 2, 2, 0, 0],
  // By side and size
  frames = new Map;

// The circle and its tail. line: px of the canvas per px of the game
function frameTexture(side, line) {
  let key = `${side},${line}`;
  if (frames.has(key)) return frames.get(key);
  let canvas = document.createElement(`canvas`),
    size = RADIUS * 2 * line;
  canvas.width = size + 2, canvas.height = size + (TAIL[0] + 1) * line + 1;
  let g = canvas.getContext(`2d`),
    disc = (inset, color, mode = `source-over`) => {
      g.globalCompositeOperation = mode, g.fillStyle = color, g.beginPath(), g.arc(0, 0, (RADIUS - inset) * line, 0, 2 * Math.PI), g.fill()
    },
    // around: its black border, a px on each side and below
    tail = (around, color) => {
      g.fillStyle = color;
      for (let e = 0; e < TAIL.length; e++) g.fillRect((-e - 1 - around) * line, 0, 2 * (e + 1 + around) * line, (RADIUS + TAIL[e]) * line), g.fillRect((-e - 1) * line, 0, 2 * (e + 1) * line, (RADIUS + TAIL[e] + around) * line)
    };
  g.translate(RADIUS * line + 1, RADIUS * line + 1);
  disc(0, BLACK), tail(1, BLACK), disc(LINE, COLORS[side]), tail(0, COLORS[side]), disc(2 * LINE, BLACK), disc(3 * LINE, BLACK, `destination-out`), disc(2.5 * LINE, INSIDE, `destination-over`);
  let texture = Texture.from(canvas);
  return frames.set(key, texture), texture
}

class PlayerMark {
  container = new Container;
  frame = new Sprite;
  text = null;
  // 1: your side, 2: the rivals, 0: none
  side = 0;
  // What is drawn now
  drawn = ``;
  // Where the bar is, in the fighter's container (follow)
  x = 0;
  y = 0;
  scale = 1;
  constructor() {
    this.container.label = `player-mark`, this.container.visible = !1, this.container.addChild(this.frame)
  }
  // y: the top of the bar
  follow(x, y, scale, visible) {
    this.x = x, this.y = y, this.scale = scale, this.container.visible = visible && this.side > 0
  }
  // Every frame, once the camera is placed: a line between two px of the canvas would look thick and blurred
  place(resolution) {
    let c = this.container;
    if (!c.visible || !c.parent) return;
    let t = c.parent.getGlobalTransform(),
      zoom = Math.hypot(t.a, t.b);
    if (!(zoom > 0)) return;
    this.draw(resolution);
    let snap = (at, origin) => (Math.round((at * zoom + origin) * resolution) / resolution - origin) / zoom;
    c.scale.set(1 / (zoom * resolution)), c.position.set(snap(this.x, t.tx), snap(this.y - OVER_BAR * this.scale, t.ty))
  }
  // line: px of the canvas per px of the game. The tip of the tail is at 0, 0
  draw(line) {
    let key = `${this.side},${line}`;
    if (key === this.drawn) return;
    this.drawn = key;
    let middle = -(RADIUS + TAIL[0] + 1) * line;
    this.frame.texture = frameTexture(this.side, line), this.frame.position.set(-RADIUS * line - 1, middle - RADIUS * line - 1);
    this.text?.destroy(), this.text = new SceneText({
      text: `P${this.side}`,
      resolution: 1,
      style: {
        fontFamily: [`Oxanium`, `system-ui`, `sans-serif`],
        fontSize: 16 * line,
        fontWeight: `700`,
        fill: 16777215,
        // Without the empty room around the letters: centered by what is seen
        trim: !0
      }
    }), this.container.addChild(this.text), this.text.position.set(-Math.round(this.text.width / 2), middle - Math.round(this.text.height / 2))
  }
}

export { PlayerMark };
