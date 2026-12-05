import {
  a as e
} from "/js/game/language.js";
var t = e({
  estados: {
    quemadura: `¡Quemado!`,
    gmax: `¡G-Max!`,
    congelado: `¡Congelado!`,
    veneno: `¡Envenenado!`,
    "veneno-grave": `¡Intoxicado!`,
    mofa: `¡Mofado!`,
    paralisis: `¡Paralizado!`,
    confusion: `¡Confundido!`,
    sueno: `¡Dormido!`
  },
  menores: {
    falla: `¡Falló!`,
    critico: `¡Golpe crítico!`,
    anulado: `¡Anulado!`,
    cegado: `Precisión bajó`,
    enfocado: `¡Se concentra!`,
    enfurecido: `¡Se enfurece!`,
    trabado: `¡No puede huir!`,
    revelados: `Enemigos revelados`
  },
  stats: {
    ataque: `Ataque`,
    defensa: `Defensa`,
    ataqueEspecial: `At. Esp.`,
    defensaEspecial: `Def. Esp.`,
    velocidad: `Velocidad`
  },
  statCambio: (e, t, n = 1) => `${e} ${t?`bajó`:`subió`}${n>=3?` muchísimo`:n===2?` mucho`:``}`,
  noPuedeSubir: `¡No puede subir más!`,
  inmune: `Inmune`,
  desperto: `¡Despertó!`,
  resiste: `¡Resiste!`,
  mofaBloquea: `¡No puede por la Mofa!`,
  sinEfecto: `No le afecta`,
  objeto: e => `¡${e}!`,
  retrocede: `¡Retrocede!`,
  critico: `¡Crítico!`,
  cambiosBorrados: `Cambios borrados`,
  seEstrello: `¡Se estrelló!`,
  sembrado: `¡Sembrado!`,
  semillaRenovada: `Semilla renovada`,
  bloqueado: `¡Bloqueado!`,
  rota: `¡Rota!`,
  trampaRocas: `¡Trampa Rocas!`,
  puasToxicas: `¡Púas Tóxicas!`,
  noLeAlcanza: `¡No le alcanza!`,
  sustitutoRoto: `¡Sustituto roto!`,
  castigo: `¡Castigo!`,
  contraataque: `¡Contraataque!`,
  mantoEspejo: `¡Manto espejo!`,
  reflejo: `¡Reflejo!`,
  pantallaDeLuz: `¡Pantalla de Luz!`,
  recargando: `Recargando`,
  tira: {
    eligeOtro: e => `elige otro · sale solo en ${e}`,
    cambioEn: e => `cambio en ${e}`,
    elegir: e => `${e} o rueda · CLICK IZQ.: tirar`
  },
  sinCambio: {
    yaCambia: `ya está cambiando`,
    nadieAhi: `no hay nadie en ese lugar`,
    estaKo: `está KO: no vuelve`,
    yaEnArena: `ya está en la arena`,
    enCombate: e => `en combate: cambio en ${e}`,
    cambioEn: e => `cambio en ${e}`,
    nadieParaCambiar: `no hay a quién cambiar`,
    terminaElMovimiento: `termina el movimiento para cambiar`
  },
  sinPp: e => `${e}: sin PP`
}, {
  estados: {
    quemadura: `Burned!`,
    gmax: `G-Max!`,
    congelado: `Frozen!`,
    veneno: `Poisoned!`,
    "veneno-grave": `Badly poisoned!`,
    mofa: `Taunted!`,
    paralisis: `Paralyzed!`,
    confusion: `Confused!`,
    sueno: `Asleep!`
  },
  menores: {
    falla: `Missed!`,
    critico: `Critical hit!`,
    anulado: `Disabled!`,
    cegado: `Accuracy fell`,
    enfocado: `Focusing!`,
    enfurecido: `Enraged!`,
    trabado: `Can't escape!`,
    revelados: `Foes revealed`
  },
  stats: {
    ataque: `Attack`,
    defensa: `Defense`,
    ataqueEspecial: `Sp. Atk`,
    defensaEspecial: `Sp. Def`,
    velocidad: `Speed`
  },
  statCambio: (e, t, n = 1) => `${e} ${t?(n>=3?`fell severely`:n===2?`fell harshly`:`fell`):(n>=3?`rose drastically`:n===2?`rose sharply`:`rose`)}`,
  noPuedeSubir: `Can't go higher!`,
  inmune: `Immune`,
  desperto: `Woke up!`,
  resiste: `Resisted!`,
  mofaBloquea: `Blocked by Taunt!`,
  sinEfecto: `No effect`,
  objeto: e => `${e}!`,
  retrocede: `Flinched!`,
  critico: `Critical!`,
  cambiosBorrados: `Changes erased`,
  seEstrello: `Crashed!`,
  sembrado: `Seeded!`,
  semillaRenovada: `Seed renewed`,
  bloqueado: `Blocked!`,
  rota: `Broken!`,
  trampaRocas: `Stealth Rock!`,
  puasToxicas: `Toxic Spikes!`,
  noLeAlcanza: `Not enough HP!`,
  sustitutoRoto: `Substitute broken!`,
  castigo: `Punished!`,
  contraataque: `Counter!`,
  mantoEspejo: `Mirror Coat!`,
  reflejo: `Reflect!`,
  pantallaDeLuz: `Light Screen!`,
  recargando: `Recharging`,
  tira: {
    eligeOtro: e => `pick another · auto in ${e}`,
    cambioEn: e => `switch in ${e}`,
    elegir: e => `${e} or wheel · LEFT CLICK: throw`
  },
  sinCambio: {
    yaCambia: `already switching`,
    nadieAhi: `nobody in that slot`,
    estaKo: `KO'd: can't return`,
    yaEnArena: `already in the arena`,
    enCombate: e => `in combat: switch in ${e}`,
    cambioEn: e => `switch in ${e}`,
    nadieParaCambiar: `nobody to switch to`,
    terminaElMovimiento: `finish the move to switch`
  },
  sinPp: e => `${e}: no PP`
});
export {
  t
};
