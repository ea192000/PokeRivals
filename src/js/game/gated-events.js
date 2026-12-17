// Event target whose listeners only fire while a condition holds


function Qa(e) {
  let t = t => ({
    addEventListener: (n, r, i) => {
      t.addEventListener(n, t => {
        e() && r(t)
      }, i)
    }
  });
  return {
    ...t(window),
    document: t(document)
  }
}

export { Qa };
