// Raw state of keys, mouse buttons and wheel
import { wt as Qt, Tt as Wt } from "/js/game/index.js";

function so(e) {
  return e instanceof HTMLSelectElement || e instanceof HTMLInputElement
}

var co = class {
    down = new Set;
    pressed = new Set;
    released = new Set;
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
        e.altKey || e.ctrlKey || e.metaKey || so(e.target) || ((e.code === `Tab` || e.code === `Space` || e.code.startsWith(`Arrow`) || Wt(e.code)) && e.preventDefault(), e.shiftKey || Qt(e.code, e.key), e.repeat || this.pressed.add(e.code), this.down.add(e.code))
      }, t), e.addEventListener(`keyup`, e => {
        this.down.delete(e.code) && this.released.add(e.code)
      }, t), e.addEventListener(`blur`, () => {
        for (let e of this.down) this.released.add(e);
        this.down.clear(), this.mouseHeld = !1, this.aimHeld = !1
      }, t), e.document.addEventListener(`visibilitychange`, () => {
        e.document.hidden && this.down.clear()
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
