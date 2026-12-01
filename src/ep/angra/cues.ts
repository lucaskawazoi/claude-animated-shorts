// Episódio «angra» (MEP33, seg 07/12): a água em volta do urânio de Angra passa de 300 graus e não ferve.
// Caminho dos explicadores, alavanca 4 (som feito para a ação). Fatos: videos/mep-shorts/e26-angra/FONTES.md.
import { DURATION_S, find } from "../../toy/cues";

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

const S: [string, number, number][] = [];
for (const c of CUTS) if (c !== CUTS[CUTS.length - 1]) S.push(["whoosh", c - 0.22, -17]);
S.push(["whoosh", T.nunca + 0.1, -17]); // o corte da surpresa entra em silêncio seco; o vento vem com a câmera andando
// alavanca 4: cada peça soa quando age (todos do acervo, sem custo novo)
for (const x of [0.05, 0.3, 0.55, 0.8]) S.push(["tick", x, -19]); // o termômetro disparando
S.push(["tick", T.end - 0.4, -19]); // a pílula volta no último instante: o tique emenda no do começo
S.push(["clank", T.apertada + 0.3, -13], ["steam", T.apertada + 0.15, -20], ["steam", T.panela - 0.1, -17]);
for (let k = 0; T.apertada + 0.65 + 1.1 * k < T.tubinhos - 0.2; k++) S.push(["pop", T.apertada + 0.65 + 1.1 * k, -15]); // a bolha esmagada (fase de 1,1 s no mundo)
S.push(["stream", T.tubinhos + 0.1, -18], ["pour", T.fora + 0.15, -16]);
S.push(["bubbles", T.ferve + 0.05, -12], ["steam", T.ferve + 0.55, -15], ["steam", T.vapor + 0.1, -14], ["spin", T.turbina, -13]);
S.push(["drip", T.volta + 0.1, -14], ["drip", T.volta + 0.5, -16], ["wave", T.leva + 0.1, -13]);
S.push(["ding", T.tres, -15], ["ding", T.tres + 0.55, -14], ["ding", T.tres + 1.1, -13]); // uma por água, quando ela acende
export const SFX = S;
/** a trilha respira nas viradas: silêncio seco antes de «E não ferve», de «E essa ferve» e da surpresa (lido pela mixagem) */
export const BED: [number, number, number][] = [[T.naoFerve - 0.35, T.naoFerve + 0.05, -60], [T.ferve - 0.35, T.ferve + 0.05, -60], [T.nunca - 0.5, T.nunca + 0.05, -60]];
