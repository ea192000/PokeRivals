// Raw state of keys, mouse buttons and wheel
import { wt as Qt, Tt as Wt, Dt as teclasDe } from "/js/game/index.js";

// A field keeps its keys. A bar only uses the arrows: the others go on working with it (the pause's, in a network battle)
function so(e, c) {
  return e instanceof HTMLSelectElement || e instanceof HTMLInputElement && (e.type !== `range` || c.startsWith(`Arrow`))
}

// What a key counts as: its place on the keyboard (code). The + and − of the main row, wherever each keyboard has them
// (on some, + goes with =), are the numeric keypad's, unless their place has an action of its own or the character is
// pause's, mute's or full screen's. On the team strip's 5 and 6 they are both (French: the − is on the 6): with the
// strip open the camera keys rest (arena.js)
function codigosDe(e) {
  let c = e.key === `+` || e.code === `Equal` && e.key === `=` ? `NumpadAdd` : e.key === `-` ? `NumpadSubtract` : null;
  return !c || window.__PR_KEYS.globalDeCodigo(e.key) ? [e.code] : !Wt(e.code) ? [c] : [`tira5`, `tira6`].some(a => teclasDe(a).includes(e.code)) ? [e.code, c] : [e.code]
}

var co = class {
    down = new Set;
    pressed = new Set;
    released = new Set;
    // What each held key was taken as (codigosDe): it stays so until released, also if its character changes meanwhile
    // (with Shift)
    tomadas = new Map;
    leftClicks = 0;
    wheelSteps = 0;
    mouseScene = {
      x: 0,
      y: 0
    };
    mouseHeld = !1;
    aimHeld = !1;
    aimReleases = 0;
    aimCancels = 0;
    corte = new AbortController;
    constructor(e = window) {
      let t = {
        signal: this.corte.signal
      };
      e.addEventListener(`keydown`, e => {
        let t = this.tomadas.get(e.code) ?? codigosDe(e);
        e.altKey || e.ctrlKey || e.metaKey || so(e.target, e.code) || (t.some(c => c === `Tab` || c === `Space` || c.startsWith(`Arrow`) || Wt(c)) && e.preventDefault(), e.shiftKey || Qt(e.code, e.key), t.forEach(c => (e.repeat || this.pressed.add(c), this.down.add(c))), this.tomadas.set(e.code, t))
      }, t), e.addEventListener(`keyup`, e => {
        for (let c of this.tomadas.get(e.code) ?? [e.code]) this.down.delete(c) && this.released.add(c);
        this.tomadas.delete(e.code)
      }, t), e.addEventListener(`blur`, () => {
        for (let e of this.down) this.released.add(e);
        this.down.clear(), this.tomadas.clear(), this.mouseHeld = !1, this.aimHeld = !1
      }, t), e.document.addEventListener(`visibilitychange`, () => {
        e.document.hidden && (this.down.clear(), this.tomadas.clear())
      }, t), e.addEventListener(`wheel`, e => {
        e.preventDefault(), this.wheelSteps += e.deltaY < 0 ? 1 : e.deltaY > 0 ? -1 : 0
      }, {
        passive: !1,
        ...t
      })
    }
    destruir() {
      this.corte.abort()
    }
    attachPointer(e) {
      let t = t => {
          // Measured from the game area, not from the visual margin around it (canvas-scale.js)
          let n = e.getBoundingClientRect(),
            m = e.__visualMargin;
          this.mouseScene = {
            x: t.clientX - n.left - (m ? m.x : 0),
            y: t.clientY - n.top - (m ? m.y : 0)
          }
        },
        // Aim/cancel buttons come from settings (default: right aims, left cancels).
        n = () => window.__PR_MOUSE_APUNTAR === 0 ? 0 : 2,
        r = () => n() === 0 ? 2 : 0;
      e.addEventListener(`pointermove`, t), e.addEventListener(`pointerdown`, e => {
        t(e);
        let i = n(),
          a = r();
        e.button === a && (this.mouseHeld = !0, this.leftClicks += 1, this.aimHeld && (this.aimCancels += 1, this.aimHeld = !1)), e.button === i && (this.aimHeld = !0)
      }), e.addEventListener(`pointerup`, e => {
        e.button === r() && (this.mouseHeld = !1)
      }), window.addEventListener(`pointerup`, e => {
        e.button === n() && this.aimHeld && (t(e), this.aimHeld = !1, this.aimReleases += 1)
      }, {
        signal: this.corte.signal
      }), e.addEventListener(`contextmenu`, e => e.preventDefault())
    }
    get mouse() {
      return this.mouseScene
    }
    get isMouseDown() {
      return this.mouseHeld
    }
    get isAiming() {
      return this.aimHeld
    }
    justReleasedAim() {
      return this.aimReleases > 0
    }
    justCancelledAim() {
      return this.aimCancels > 0
    }
    takeWheelSteps() {
      let e = this.wheelSteps;
      return this.wheelSteps = 0, e
    }
    isDown(e) {
      return (typeof e == `string` ? [e] : e).some(e => this.down.has(e))
    }
    justPressed(e) {
      return (typeof e == `string` ? [e] : e).some(e => this.pressed.has(e))
    }
    justReleased(e) {
      return (typeof e == `string` ? [e] : e).some(e => this.released.has(e))
    }
    justClicked() {
      return this.leftClicks > 0
    }
    axis(e) {
      return {
        dx: +!!this.isDown(e.right) - !!this.isDown(e.left),
        dz: +!!this.isDown(e.up) - !!this.isDown(e.down)
      }
    }
    endFrame() {
      this.pressed.clear(), this.released.clear(), this.aimReleases = 0, this.aimCancels = 0, this.leftClicks = 0
    }
  };

export { co };
