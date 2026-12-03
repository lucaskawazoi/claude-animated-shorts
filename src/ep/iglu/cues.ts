// E27 — Iglú (ecos-del-tiempo, Shorts). Pontos da história = palavras ditas (sem React: a mixagem lê este arquivo).
// Nenhum segundo literal: tudo sai de find()/endOf() — a voz real troca words.json. Único «zero» é o quadro zero.
import { CUTS, DURATION_S, WINS, endOf, find } from "../../toy/cues";

export const T = {
  // abertura e «último bloque»
  masEnd: endOf("lo va a tapar"), ultimo: find("es el ultimo bloque"), casa: find("casa de nieve"), cazador: find("un cazador"), cazEnd: endOf("un cazador"),
  // «no es de hielo. Es nieve. Nieve dura.»
  ojo: find("y ojo"), hielo: find("de hielo"), hieloEnd: endOf("de hielo"), esNieve: find("es nieve"), nieveDura: find("nieve dura"), duraEnd: endOf("nieve dura"),
  // o truco
  trucoNo: find("el truco no es"), nieveLa: find("la nieve"), truco: find("el truco es como"), pone: find("pone los bloques"),
  cada: find("cada bloque nuevo"), apoya: find("se apoya"), abajo: find("el de abajo"), alLado: find("al lado"), dos: find("dos apoyos"), dosEnd: endOf("dos apoyos"),
  queda: find("y queda un"), inclinado: find("inclinado"), adentro: find("hacia adentro"), adentroEnd: endOf("hacia adentro"),
  asi: find("asi vuelta"), cerrando: find("cerrando"), cabeza: find("su cabeza"), cabezaEnd: endOf("su cabeza"), mas: find("mas y mas"), masFin: endOf("mas y mas"),
  hasta: find("hasta que arriba"), arriba: find("arriba solo"), agujero: find("un agujero"), agujeroEnd: endOf("un agujero"),
  // a pergunta, «¿Lo pones encima? Se cae adentro.»
  como: find("como lo tapas"), ahi: find("por ahi"), ahiEnd: endOf("por ahi"), lo: find("lo pones encima"), encima: find("encima"), cae: find("se cae adentro"), caeEnd: endOf("se cae adentro"),
  // a solução
  mira: find("mira"), mano: find("con una mano"), saca: find("saca el bloque"), afuera: find("hacia afuera"), afueraEnd: endOf("hacia afuera"),
  otra: find("con la otra"), cuchillo: find("su cuchillo"), talla: find("lo talla"), cuna: find("de cuna"), cunaEnd: endOf("de cuna"),
  baja: find("lo baja"), desp1: find("despacito", 0), desp2: find("despacito", 1), encaja: find("y encaja"), tapon: find("un tapon"), taponEnd: endOf("un tapon"),
  perfecto: find("perfecto"), perfectoEnd: endOf("perfecto"),
  // encerrado, sem porta, a porta
  yEl: find("y el se queda"), encerrado: find("encerrado"), encEnd: endOf("encerrado"), sin: find("sin puerta"), sinEnd: endOf("sin puerta"),
  cuch: find("con el cuchillo abre"), abre: find("abre la puerta"), puerta: find("la puerta"), desde: find("desde adentro"), desdeEnd: endOf("desde adentro"),
  // fecho
  asiLo: find("asi lo vio"), inuit: find("los inuit"), inuitW: find("inuit"), hace: find("hace mas de cien"),
  bloque2: find("bloque por bloque"), ult: find("y el ultimo"), asiFin: find("ultimo asi"),
  end: DURATION_S,
};
export { CUTS, WINS };
const [C1, C2, C3, C4, C5, C6, C7] = CUTS;
/** cortes duros extras (um a cada 4–5 s, começos de frase), longe dos 7 da régua */
export const XCUTS = [T.ultimo, T.trucoNo, T.cada, T.asi, T.hasta, T.lo, T.otra, T.baja, T.yEl, T.cuch, T.inuit];

// ---- a espiral de blocos (compartilhada pelo mundo e pela mixagem): 82 blocos, instante de cada um
export const NB = 82;
export const IA = 22; // bloco do «abajo» / «al lado» / «dos apoyos»
const TB0 = T.pone - 0.8, TB1 = T.agujero - 0.1;
export const TBLK: number[] = Array.from({ length: NB }, (_, i) => i <= IA ? TB0 + (i / IA) * (T.abajo - 0.25 - TB0) : (T.abajo - 0.25) + ((i - IA) / (NB - 1 - IA)) * (TB1 - (T.abajo - 0.25)));

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -12]);
for (const x of XCUTS) S.push(["whoosh", x - 0.2, -16]);
// quadro zero: a faca raspa a neve ANTES da voz; lascas; vento leve
S.push(["wind", 0.0, -20]);
for (let k = 0; k < 5; k++) S.push(["dig", 0.0 + k * 0.62, -9], ["sandfall", 0.12 + k * 0.62, -17]);
S.push(["pop", T.ultimo + 0.2, -12], ["ss-rise", T.casa - 0.1, -15]);
// corte do bloco no chão; carimbos HIELO ✖ → NIEVE ✔
for (let k = 0; k < 4; k++) S.push(["dig", C1 + 0.15 + k * 0.4, -9]);
S.push(["stamp", T.hielo + 0.05, -9], ["buzzer", T.hielo + 0.1, -16], ["stamp", T.esNieve + 0.2, -8], ["ding", T.esNieve + 0.25, -12]);
S.push(["drag", T.nieveDura - 0.1, -10], ["thud", T.duraEnd - 0.3, -9]);
// o truco: blocos um a um; apoios; inclinação
S.push(["pop", T.trucoNo + 0.4, -14], ["stamp", T.nieveLa + 0.2, -12]);
TBLK.forEach((t, i) => { if (i % 2 === 0) S.push(["clack", t, -17]); });
S.push(["pop", T.abajo + 0.1, -9], ["pop", T.alLado + 0.05, -9], ["ding", T.dos + 0.05, -10], ["ding", T.dos + 0.35, -12]);
S.push(["ss-rise", T.inclinado - 0.2, -13], ["stamp", T.asi + 0.1, -9], ["creak", T.cerrando, -16], ["creak", T.mas + 0.2, -16]);
S.push(["wind", T.arriba - 0.2, -14], ["ding", T.agujero + 0.1, -12]);
// pergunta; «lo pones encima? se cae adentro»
S.push(["pop", T.como + 0.1, -12], ["ss-rise", T.como + 0.4, -14], ["pop", T.lo + 0.2, -12], ["whoosh", T.cae - 0.1, -12], ["thud", T.cae + 0.35, -10], ["buzzer", T.cae + 0.4, -17]);
// solução: sai pelo agujero, talha, baixa, CLAC
S.push(["whoosh", T.mira, -14], ["vn-lift", T.saca - 0.1, -14], ["pop", T.afuera + 0.2, -13]);
for (let k = 0; k < 6; k++) S.push(["dig", T.otra + 0.35 + k * 0.45, -9], ["sandfall", T.otra + 0.45 + k * 0.45, -16]);
S.push(["ding", T.cunaEnd, -11], ["creak", T.baja + 0.1, -14], ["creak", T.desp1, -15], ["creak", T.desp2, -15]);
S.push(["clack", T.tapon + 0.06, -4], ["pop", T.tapon + 0.08, -6], ["thud", T.tapon + 0.1, -9], ["chime", T.perfecto + 0.1, -13], ["ss-shimmer", T.perfecto + 0.15, -14]);
// a mulher veda as frestas (silêncio depois de «Perfecto»)
for (let k = 0; k < 5; k++) S.push(["sandfall", T.perfectoEnd + 0.1 + k * 0.28, -12]);
S.push(["ss-shimmer", T.perfectoEnd + 0.3, -15]);
// encerrado, sin puerta, a porta
S.push(["thud", T.yEl, -11], ["wind", T.yEl + 0.2, -22], ["alert", T.encerrado + 0.05, -14], ["creak", T.sin, -15]);
for (let k = 0; k < 5; k++) S.push(["dig", T.cuch + 0.45 + k * 0.28, -9]);
S.push(["crumble", T.puerta + 0.5, -9], ["whoosh", T.puerta + 0.55, -13], ["ss-shimmer", T.puerta + 0.6, -13], ["wind", T.desde, -16]);
S.push(["wind", T.asiLo, -18], ["ding", T.inuitW + 0.1, -16]);
S.push(["dig", T.ult, -9], ["sandfall", T.ult + 0.12, -17]);
export const SFX = S;
export { C1, C2, C3, C4, C5, C6, C7 };
