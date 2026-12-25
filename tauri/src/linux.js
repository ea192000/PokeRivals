// Linux only (lib.rs adds it): what WebKitGTK draws differently from Chromium.
// WebKitGTK ignores mix-blend-mode on an element that gets its own graphics layer, and an element gets one when what is
// under it has one, as a canvas drawn by the graphics card does. The menus' stadium is darkened with a "multiply" layer
// over the canvas of its lights: it was painted as a solid color and hid the stadium. Without the graphics card that
// canvas (small, redrawn a few times per second) has no layer of its own, and the stadium is seen.
(function () {
  var getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, options) {
    if (type === "2d" && this.classList.contains("capa")) options = Object.assign({ willReadFrequently: true }, options);
    return getContext.call(this, type, options);
  };
})();
