// Episódio «sauva» (MEP34, qua 09/12): a saúva corta folha e não come; o formigueiro é uma horta de fungo, e a tanajura
// leva na boca uma muda da horta da mãe. Caminho dos explicadores, alavanca 5 (público e tema: agro). Fatos: videos/mep-shorts/e27-sauva/FONTES.md.
import { DURATION_S, endOf, find } from "../../toy/cues";

export const T = {
  hook: 0, naoCome: find("e nao come"), nenhum: find("nenhum pedaco"),
  leva: find("ela leva a folha"), baixo: find("pra baixo da terra"),
  la: find("la formigas menores"), mastigam: find("mastigam a folha"), pasta: find("virar pasta"), plantam: find("e plantam"), fungo: find("um fungo em cima"),
  horta: find("o formigueiro e uma horta"), adubo: find("a folha e o adubo"), comida: find("e o fungo e a comida"),
  sem: find("sem a horta"), fome: find("passa fome"),
  porIsso: find("por isso"), tanajura: find("a tanajura"), voando: find("sai voando"), boca: find("leva na boca"), mae: find("da horta da mae"),
  cava: find("ela cava"), cospe: find("cospe essa muda"), cuida: find("e cuida dela"), fechada: find("fechada la embaixo"), meses: find("dois meses"),
  filha: find("a primeira filha nasce"), sobe: find("sobe na primeira"), planta: find("primeira planta"), pronto: find("e pronto"),
  end: DURATION_S,
};

const q = (x: number) => Math.round(x * 30) / 30;
/** corte seco a cada ângulo novo (Lucas, 03/12: «dopamina, não infantil»: imagem nova a cada corte, nada deslizando) */
export const CUTS: number[] = [T.leva, T.la, T.plantam, T.horta, T.adubo, T.sem, T.porIsso, T.voando, T.boca, T.cava, T.cospe - 0.3, T.filha, T.sobe, T.end - 0.65].map(q); // o último (T.end − 0,65 = tCut do mundo): a filha já serrando

const S: [string, number, number, number?][] = [];
// sem whoosh no respiro antes de «Por isso», no corte da volta e no da câmara nova (cobria «buraco»)
for (const c of CUTS) if (c !== q(T.porIsso) && c !== q(T.end - 0.65) && c !== q(T.cospe - 0.3)) S.push(["whoosh", c - 0.22, -28]);
// alavanca 4 mantida: cada peça soa quando age (todos do acervo do canal, sem custo novo); 4º campo 1 = não abaixa com a voz
S.push(["crickets", 0, -24], ["crickets", 1.6, -26], ["crickets", T.sobe, -24], ["crickets", T.sobe + 1.6, -26]); // a noite
S.push(["chisel", 0.2, -13, 1], ["chisel", 2.0, -14, 1], ["crack", T.nenhum - 0.17, -8, 1]); // a mandíbula serrando; o pedaço solta
S.push(["drag", T.baixo, -20]); // o carreiro de folhas (o «paper» ficava 20 dB abaixo de voz + trilha: saiu)
S.push(["mud", T.pasta, -14]); // vira pasta (o «squelch» em «mastigam» sumia debaixo da voz: saiu)
for (let k = 0; k < 5; k++) S.push(["pop1", T.fungo + 0.05 + k * 0.12, -17, 1]); // cada tufo do fungo brota
S.push(["pop", T.adubo, -6, 1], ["pop", T.comida, -6, 1]); // as pílulas (o «click» ficava 30 dB abaixo); o «drain» da fome abafava a palavra «fome» (crítico 1): saiu
S.push(["buzz", T.tanajura, -6, 1], ["wind", T.voando - 0.1, -15], ["buzz", T.boca, -9, 1]); // as asas
S.push(["dig", T.cava + 0.25, -16, 1], ["pop", T.cospe + 0.25, -9, 1], ["thud", T.fechada - 0.07, -20, 1]); // cava, cospe, fecha
for (let k = 0; k < 4; k++) S.push(["tick", T.fechada + 0.55 + k * 0.6, -23]); // os dias passando
S.push(["chime", T.filha + 0.35, -11, 1], ["chisel", T.end - 0.35, -14, 1]); // nasce a filha; ela começa a serrar (emenda no começo)
export const SFX = S;
/** a trilha respira nas viradas: silêncio seco antes de «E não come», antes da tanajura e antes do «E pronto» */
export const BED: [number, number, number][] = [[endOf("cortando folha") - 0.02, endOf("nenhum pedaco") + 0.1, -60], [endOf("passa fome") - 0.28, T.porIsso + 0.05, -60], [T.pronto - 0.05, T.pronto + 0.55, -60]];
