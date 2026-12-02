import {
  t as e
} from "/js/effects/powder-cloud.js";
var t = {
    alto: 46,
    density: 1,
    growFrom: .35,
    stream: 170,
    spores: 60
  },
  n = {
    name: `stun-spore`,
    palette: {
      deep: 9398800,
      body: 16770140,
      light: 16776160,
      glint: 16777215
    },
    specks: [16769354, 16765503, 16774340, 16757274, 16777215],
    fx: t
  },
  r = class extends e {
    constructor(e, t) {
      super(e, t, n)
    }
  };
export {
  r as n, t
};
