// A solid horn drawn as a shape (outline, bone body, light stripe, dark tip), curved upwards on the screen.
// base / punta: screen points; ancho: width at the base in px; colores: { borde, cuerpo, luz, punta }.
var CUERNO_HUESO = {
  borde: 2762260,
  cuerpo: 15259824,
  luz: 16775400,
  sombra: 12097680,
  punta: 4864048
};

function puntoCurva(b, c, p, t) {
  var u = 1 - t;
  return {
    x: u * u * b.x + 2 * u * t * c.x + t * t * p.x,
    y: u * u * b.y + 2 * u * t * c.y + t * t * p.y
  };
}

// Points of one side of the horn between t0 and t1 (lado ±1), at fraction f of the width
function borde(b, c, p, ancho, lado, t0, t1, f, n) {
  var out = [];
  for (var i = 0; i <= n; i++) {
    var t = t0 + (t1 - t0) * i / n;
    var q = puntoCurva(b, c, p, t);
    var d = puntoCurva(b, c, p, Math.min(1, t + .01));
    var e = puntoCurva(b, c, p, Math.max(0, t - .01));
    var tx = d.x - e.x, ty = d.y - e.y, l = Math.hypot(tx, ty) || 1;
    var w = ancho * .5 * Math.pow(1 - t, .85) * f;
    out.push(q.x - ty / l * w * lado, q.y + tx / l * w * lado);
  }
  return out;
}

function invertir(pts) {
  var out = [];
  for (var i = pts.length - 2; i >= 0; i -= 2) out.push(pts[i], pts[i + 1]);
  return out;
}

function dibujarCuernoSolido(g, base, punta, ancho, curva, alfa, colores) {
  var k = colores || CUERNO_HUESO;
  var dx = punta.x - base.x, dy = punta.y - base.y, largo = Math.hypot(dx, dy);
  if (largo < 1 || alfa <= 0) return;
  // Bend towards the top of the screen
  var nx = -dy / largo, ny = dx / largo;
  if (ny > 0) { nx = -nx; ny = -ny; }
  var c = { x: base.x + dx * .5 + nx * largo * curva, y: base.y + dy * .5 + ny * largo * curva };
  var n = 14;
  var cuerpo = borde(base, c, punta, ancho, 1, 0, 1, 1, n).concat(invertir(borde(base, c, punta, ancho, -1, 0, 1, 1, n)));
  g.poly(cuerpo, !0).fill({ color: k.cuerpo, alpha: alfa }).stroke({ width: Math.max(1, ancho * .12), color: k.borde, alpha: alfa });
  // Shaded half and light stripe along the upper side
  var sombra = borde(base, c, punta, ancho, -1, 0, .95, .9, n).concat(invertir(borde(base, c, punta, ancho, -1, 0, .95, .1, n)));
  g.poly(sombra, !0).fill({ color: k.sombra, alpha: alfa * .8 });
  var luz = borde(base, c, punta, ancho, 1, .05, .7, .7, n).concat(invertir(borde(base, c, punta, ancho, 1, .05, .7, .3, n)));
  g.poly(luz, !0).fill({ color: k.luz, alpha: alfa * .9 });
  // Dark tip
  var tip = borde(base, c, punta, ancho, 1, .62, 1, .98, 8).concat(invertir(borde(base, c, punta, ancho, -1, .62, 1, .98, 8)));
  g.poly(tip, !0).fill({ color: k.punta, alpha: alfa });
}

export {
  dibujarCuernoSolido
};
