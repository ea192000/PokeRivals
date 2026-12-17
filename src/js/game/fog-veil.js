// Fighters hidden or shown by the fog
import { $ as Qe, ft as at, nt as ot, Z as rt } from "/js/game/curves.js";

function ho(e, t) {
  for (let t of e.actors) t.velarEnNiebla(`nitido`);
  if (t)
    for (let n of Qe(e, t)) n.hundido && n.velarEnNiebla(`oculto`);
  let n = e.mapa;
  if (!(n?.niebla || window.__PR_NIEBLA_CLIMA) || !t) return;
  let r = rt(e, t);
  for (let i of Qe(e, t)) {
    let t = e.actors.find(e => e === i || at(e) === i) ?? i;
    i.velarEnNiebla(ot(n, r, {
      pos: i.pos,
      reveladoEnNiebla: t.reveladoEnNiebla
    }))
  }
}

export { ho };
