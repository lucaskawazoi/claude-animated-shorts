// Episódio «angra» (MEP33, seg 07/12): a água em volta do urânio de Angra passa de 300 graus e não ferve.
// Caminho dos explicadores, alavanca 4 (som feito para a ação). Fatos: videos/mep-shorts/e26-angra/FONTES.md.
import { DURATION_S, endOf, find } from "../../toy/cues";

export const T = {
  hook: 0, naoFerve: find("e nao ferve"),
  apertada: find("ela esta apertada"), cem: find("mais de cem vezes"), panela: find("da panela de pressao"), bolha: find("assim a bolha"), some: find("some na hora"),
  tubinhos: find("essa agua quente"), milhares: find("milhares de tubinhos"),
  fora: find("do lado de fora"), outra: find("tem outra agua"), ferve: find("e essa ferve"), vapor: find("o vapor dela"), turbina: find("gira a turbina"),
  depois: find("depois o vapor"), canos: find("canos frios"), mar: find("agua do mar"), volta: find("e volta a ser agua"), leva: find("o mar so leva"),
  tres: find("sao tres aguas"), misturam: find("nao se misturam"),
  nunca: find("o vapor que gira"), passou: find("nunca passou pelo reator"), quem: find("quem passa la"), primeira: find("a primeira agua"), ela: find("e ela"),
  end: DURATION_S,
};

const q = (x: number) => Math.round(x * 30) / 30;
/** um corte seco por plano novo; «fora» continua o plano dos tubinhos sem corte */
export const CUTS: number[] = [T.apertada, T.tubinhos, T.vapor, T.depois, T.leva, T.tres, T.nunca].map(q);

const S: [string, number, number, number?][] = [];
for (const c of CUTS) if (c !== CUTS[CUTS.length - 1]) S.push(["whoosh", c - 0.22, -17]);
S.push(["whoosh", T.nunca + 0.1, -17]); // o corte da surpresa entra em silêncio seco; o vento vem com a câmera andando
// alavanca 4: cada peça soa quando age (todos do acervo, sem custo novo)
S.push(["tick1", 0.05, -15, 1]); // o termômetro disparando: uma corrida de tiques de 0,9 s, o tempo da contagem 100 → 320 (crítico 3: quatro corridas sobrepostas tiquetaqueavam até 2 s)
S.push(["tick", T.end - 0.4, -19]); // a pílula volta no último instante: o tique emenda no do começo
S.push(["clank", T.apertada + 0.3, -11, 1], ["steam", T.apertada + 0.15, -20], ["steam", T.panela - 0.1, -17]);
for (let k = -8; k <= 0; k++) { const x = T.some + 1.1 * k; if (x > T.apertada) S.push(["pop1", x, -3, 1]); } // a bolha esmagada (em fase com «some»); pop1 = só a 1ª batida do pop (o arquivo tem duas, a 0,17 s); 4º campo: não abaixa com a voz
S.push(["stream", T.tubinhos + 0.1, -18], ["pour", T.fora + 0.15, -16]);
S.push(["bubbles", T.ferve + 0.05, -12], ["steam", T.ferve + 0.55, -15], ["steam", T.vapor + 0.1, -14], ["spin", T.turbina, -13]);
S.push(["drip", endOf("volta a ser agua") + 0.05, -2, 1], ["wave", T.leva + 0.1, -13]); // o pingo na brecha da voz (sobre «volta» sumia)
S.push(["ding", T.tres + 0.05, -6, 1], ["ding", T.tres + 0.6, -5, 1], ["ding", T.tres + 1.15, -4, 1]); // uma por água, quando ela acende
export const SFX = S;
/** a trilha respira nas viradas: silêncio seco antes de «E não ferve», de «E essa ferve» e da surpresa (lido pela mixagem) */
// 1º: a voz não pausa antes de «E não ferve» (47 ms): o silêncio seco começa no fim de «graus» e vai até «ferve.»
export const BED: [number, number, number][] = [[endOf("trezentos graus") - 0.02, endOf("e nao ferve") + 0.1, -60], [T.ferve - 0.35, T.ferve + 0.05, -60], [T.nunca - 0.5, T.nunca + 0.05, -60]];
