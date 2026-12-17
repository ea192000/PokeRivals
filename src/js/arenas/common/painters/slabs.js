// Floor painter: stone slabs with joints (nido, guarida). (canvas, palette)
import { punto as j, ruidoFractal as Xr, tono as Yr, azarDePunto as Jr, azarConSemilla as Ir, TAM_PISO as Z } from "/js/arenas/common/pixels.js";

function JT(e, t) {
  let n = Z / 40,
    r = Ir(16848),
    i = Array.from({
      length: 25
    }, (e, t) => ({
      x: t % n * 40 + 6 + r() * 28,
      y: Math.floor(t / n) * 40 + 6 + r() * 28,
      v: .3 + r() * .36
    })),
    a = Xr(16849, Z, 5, 2);
  for (let r = 0; r < Z; r++)
    for (let o = 0; o < Z; o++) {
      let s = YT(i, n, 40, o + .5, r + .5);
      if (s.junta < 1.2) {
        j(e, o, r, t[0]);
        continue
      }
      let c = (Jr(o, r, 16850) - .5) * .22 + (a(o, r) - .5) * .2;
      j(e, o, r, Yr(t, Math.max(.26, Math.min(.99, s.v + c)), o, r, .6))
    }
}

function YT(e, t, n, r, i) {
  let a = 1 / 0,
    o = 1 / 0,
    s = .5,
    c = Math.floor(r / n),
    l = Math.floor(i / n);
  for (let n = 0; n < 9; n++) {
    let u = c + n % 3 - 1,
      d = l + Math.floor(n / 3) - 1,
      f = e[(d % t + t) % t * t + (u % t + t) % t];
    if (!f) continue;
    let p = r - (f.x + Math.floor(u / t) * Z),
      m = i - (f.y + Math.floor(d / t) * Z),
      ee = p * p + m * m;
    ee < a ? (o = a, a = ee, s = f.v) : ee < o && (o = ee)
  }
  return {
    v: s,
    junta: Math.sqrt(o) - Math.sqrt(a)
  }
}

export default JT;
