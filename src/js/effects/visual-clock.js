function e(e, t, n, r) {
  return n ? e + r : t
}
var t = class {
  valor = 0;
  get t() {
    return this.valor
  }
  avanzar(t, n) {
    this.valor = e(this.valor, t.t, t.fase === `fin`, n)
  }
};
export {
  e as n, t
};
