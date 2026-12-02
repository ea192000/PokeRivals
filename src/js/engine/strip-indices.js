function e(e) {
  let t = new Uint32Array(e * 6);
  for (let n = 0; n < e; n++) {
    let e = n * 2;
    t.set([e, e + 1, e + 3, e, e + 3, e + 2], n * 6)
  }
  return t
}
export {
  e as t
};
