// A fence part registers itself by effects layer; the fight tells it where it was hit so it vibrates


var Gc = new WeakMap;

function Kc(e, t) {
  Gc.get(e)?.vibrar(t)
}

export { Gc, Kc };
