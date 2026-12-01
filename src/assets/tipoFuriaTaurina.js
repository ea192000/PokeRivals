export function tipoFuriaTaurina(actor) {
  return window.__PR_TIPOS_FURIA_TAURINA[actor.__transformado || actor.key] || "normal";
}

export function ajustarTipoFuriaTaurina(actor, movimientos) {
  return movimientos.map(move => move.id === "raging-bull"
    ? { ...move, tipo: tipoFuriaTaurina(actor) }
    : move);
}
