// E26 — Catedral Metropolitana (ecos-del-tiempo, Shorts). Pontos da história = palavras ditas (sem React: a mixagem lê este arquivo).
// Nenhum segundo literal: tudo sai de find()/endOf() — a voz real troca words.json. Único «zero» é o quadro zero.
import { CUTS, DURATION_S, WINS, endOf, find } from "../../toy/cues";

export const T = {
  // abertura: o poço, o tubo, «hundieron» (o lado alto desce num tranco), gancho até «más.»
  hundieron: find("hundieron"), masEnd: endOf("hundieron mas"),
  // o lado alto
  pero: find("pero solo"), ladoAlto: find("el lado alto", 0), altoEnd: endOf("el lado alto", 0),
  // o barro do lago, a esponja, a montanha de pedra
  hecha: find("esta hecha"), barro: find("barro de un lago"), lago: endOf("de un lago"), blando: find("un barro blando"), esponja: find("esponja mojada"), mojada: endOf("esponja mojada"),
  encima: find("y encima"), piedra: find("una montana de piedra"), piedraW: find("de piedra"), cien: find("cien mil"), ton: endOf("toneladas"),
  // seção: restos de templos, chão duro, o outro lado
  deUn: find("de un lado abajo"), restos: find("restos de templos"), suelo: find("el suelo era mas duro"), duro: find("mas duro"), duroEnd: endOf("mas duro"), otro: find("del otro"), blando2: find("barro mas blando"), blando2End: endOf("barro mas blando"),
  // afunda torta, 2,4 m, terremoto
  asi: find("asi que se fue"), hundiendo: find("hundiendo chueca"), chuecaEnd: endOf("hundiendo chueca"), anos: find("con los anos"), dos: find("dos metros"), medioEnd: endOf("y medio"), otroEnd: endOf("que el otro"),
  chueca: find("chueca asi"), terremoto: find("terremoto fuerte"), verdadEnd: endOf("de verdad"),
  // a pergunta, o macaco, ✖
  como: find("como enderezas"), levantas: find("la levantas"), levantasEnd: endOf("la levantas"), demasiado: find("demasiado pesada"), pesadaEnd: endOf("demasiado pesada"),
  contrario: find("lo contrario"), bajar: find("bajar el lado alto"), bajarEnd: endOf("bajar el lado alto"),
  // poços, prédio de 8 andares, tubitos, milhão
  cavaron: find("cavaron pozos"), pozos: find("pozos hondos"), edificio: find("un edificio"), ocho: find("ocho pisos"), ochoEnd: endOf("ocho pisos"),
  desde: find("y desde el fondo"), tubitos: find("con tubitos"), sacaban: find("sacaban barro"), poquito: find("poquito a poco"), masDe: find("mas de un millon"), millon: find("un millon"), veces: endOf("de veces"),
  // sem barro, o alto desce, cinco anos, um metro
  sin: find("sin ese barro"), bajaba: find("lado alto bajaba"), despacito: find("despacito"), despEnd: endOf("despacito"),
  tomo: find("les tomo"), cinco: find("cinco anos"), cincoEnd: endOf("cinco anos"), endere: find("y la enderezaron"), casi: find("casi un metro"), metroEnd: endOf("un metro"),
  // a cidade, o Zócalo, o fecho
  todavia: find("todavia se hunde"), toda: find("toda la ciudad"), parejo: find("casi parejo"), parejoEnd: endOf("casi parejo"),
  si: find("si has ido"), zocalo: find("al zocalo"), viste: find("la viste"), chuecaFin: find("un poco chueca"),
  pozo: find("pozo por pozo"), asiFin: find("asi", 1),
  end: DURATION_S,
};
export { CUTS, WINS };
const [C1, C2, C3, C4, C5, C6, C7] = CUTS;

/** cortes duros extras (um a cada 4–5 s, nos começos de frase), cada um longe dos 7 da régua */
export const XCUTS = [T.pero, T.hecha, T.encima, T.otro, T.chueca, T.demasiado, T.cavaron, T.desde, T.masDe, T.tomo, T.endere, T.si];

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -12]);
for (const x of XCUTS) S.push(["whoosh", x - 0.2, -16]);
// quadro zero: a pá na argila ENTRA em t=0 (a mixagem a põe antes da voz); o balde sobe; «hundieron»: tranco e poeira
S.push(["dig", 0.0, -8], ["squelch", 0.5, -11], ["squelch", 1.0, -12], ["thud", T.hundieron + 0.05, -6], ["crumble", T.hundieron + 0.12, -9]);
// o lado alto, seta
S.push(["pop", T.pero + 0.1, -11], ["ss-rise", T.ladoAlto - 0.1, -13], ["stamp", T.ladoAlto + 0.35, -11]);
// água → barro, esponja, montanha de pedra
S.push(["splash", T.hecha + 0.05, -10], ["mud", T.barro + 0.1, -10], ["vn-squish", T.blando, -10], ["pop", T.esponja - 0.1, -11], ["vn-squish", T.esponja + 0.2, -9], ["drip", T.esponja + 0.55, -12], ["drip", T.mojada + 0.15, -12]);
S.push(["ss-rise", T.encima, -13], ["thud", T.piedraW + 0.1, -5], ["vn-squish", T.piedraW + 0.15, -8], ["splash", T.piedraW + 0.2, -10], ["stamp", T.cien + 0.1, -7]);
// seção: restos de templos (pedras), chão duro, barro que treme
S.push(["stone", T.restos, -11], ["stone", T.restos + 0.35, -12], ["thud", T.suelo + 0.1, -10], ["stamp", T.duro + 0.1, -9], ["vn-glub", T.blando2, -11], ["vn-squish", T.blando2 + 0.3, -11], ["stamp", T.blando2 + 0.5, -10]);
// afunda torta, régua 2,4 m
S.push(["sink", T.asi + 0.3, -9], ["creak", T.hundiendo, -9], ["vn-squish", T.hundiendo + 0.4, -10], ["creak", T.anos + 0.4, -11], ["ss-rise", T.dos - 0.2, -13], ["stamp", T.dos + 0.25, -9], ["ding", T.dos + 0.3, -12]);
// terremoto: tremor ≥1,5 s, rachaduras, ⚠
S.push(["quake", T.terremoto - 0.15, -5], ["crack", T.terremoto + 0.25, -8], ["crack", T.terremoto + 0.7, -9], ["crack", T.terremoto + 1.1, -9], ["alert", T.terremoto + 0.05, -10], ["crumble", T.terremoto + 1.2, -12]);
// macaco: sobe, range, não levanta
S.push(["pop", T.como + 0.1, -12], ["ss-rise", T.como + 0.3, -13], ["tl-pump", T.levantas - 0.1, -10], ["creak", T.levantas + 0.2, -8], ["creak", T.levantas + 0.5, -9], ["vn-lift", T.levantas + 0.25, -14]);
// ✖ e carimbo «DEMASIADO PESADA»; seta ⬇
S.push(["buzzer", T.demasiado + 0.05, -10], ["stamp", T.demasiado + 0.3, -7], ["thud", T.demasiado + 0.32, -9], ["ss-rise", T.contrario - 0.2, -11], ["stamp", T.bajar + 0.1, -9], ["thud", T.bajar + 0.2, -10]);
// poços: um a um; prédio de oito andares
S.push(["dig", T.pozos - 0.3, -10], ["pop", T.pozos + 0.0, -10], ["thud", T.pozos + 0.4, -10], ["dig", T.pozos + 0.6, -10], ["pop", T.pozos + 0.9, -10], ["thud", T.pozos + 1.2, -10], ["pop", T.ocho - 0.05, -9], ["ding", T.ocho + 0.2, -10]);
// dentro do poço: tubo, argila, balde, contador
for (let k = 0; k < 7; k++) S.push(["dig", T.desde + 0.25 + k * 1.0, -10], ["squelch", T.desde + 0.55 + k * 1.0, -11], ["vn-squish", T.desde + 0.8 + k * 1.0, -11], ["vn-rope", T.desde + 0.75 + k * 1.0, -15]);
S.push(["ss-rise", T.masDe - 0.2, -11], ["ding", T.millon + 0.1, -9], ["ding", T.veces, -9], ["stamp", T.veces + 0.1, -10]);
// sem barro, o lado alto desce devagar; AÑOS 1→5, um metro
S.push(["sink", T.bajaba - 0.1, -10], ["creak", T.bajaba + 0.3, -12], ["vn-squish", T.despacito - 0.4, -12], ["creak", T.despacito + 0.1, -12]);
for (let k = 0; k < 5; k++) S.push(["pop", T.tomo + 0.05 + k * (T.endere - T.tomo - 0.25) / 5, -12]);
S.push(["ding", T.cinco + 0.25, -10], ["ss-rise", T.casi - 0.3, -12], ["stamp", T.casi + 0.1, -7], ["fanfare", T.casi + 0.2, -16]);
// a cidade desce junto; o Zócalo; fecho
S.push(["sink", T.todavia, -10], ["creak", T.toda, -13], ["vn-squish", T.toda + 0.3, -13], ["chime", T.parejo + 0.1, -11], ["chime", T.zocalo + 0.05, -11], ["pop", T.si + 0.1, -12]);
S.push(["dig", T.pozo - 0.1, -10], ["squelch", T.pozo + 0.3, -12], ["squelch", T.pozo + 1.3, -13], ["dig", T.asiFin, -10]);
export const SFX = S;
export { C1, C2, C3, C4, C5, C6, C7 };
