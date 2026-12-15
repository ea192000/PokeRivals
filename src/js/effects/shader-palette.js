// Recolors a GLSL source: replaces the `const vec3 NAME = vec3(...)` lines with the colors of a palette ({ NAME: [r, g, b] }).
// Used by the variants of an attack that share the drawing (Surf and Muddy Water, Flash Cannon and Steel Beam).
export function paintShader(source, colors) {
  let out = source;
  for (const [name, rgb] of Object.entries(colors)) {
    const pattern = new RegExp(`const vec3 ${name}(\\s*)=(\\s*)vec3\\([^)]*\\);`);
    if (!pattern.test(out)) throw Error(window.PR_CONSOLA.texto(`sinConstante`, [name]));
    out = out.replace(pattern, `const vec3 ${name}$1=$2vec3(${rgb.map(v => v.toFixed(3)).join(`, `)});`);
  }
  return out;
}
