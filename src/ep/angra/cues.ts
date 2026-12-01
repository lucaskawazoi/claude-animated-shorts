// Episódio «angra» (MEP33, seg 07/12): a água em volta do urânio de Angra passa de 300 graus e não ferve.
// Caminho dos explicadores, alavanca 4 (som feito para a ação). Fatos: videos/mep-shorts/e26-angra/FONTES.md.
import { DURATION_S, find } from "../../toy/cues";

export const T = {
  hook: 0, naoFerve: find("e nao ferve"),
  apertada: find("ela esta apertada"), cem: find("mais de cem vezes"), panela: find("de uma panela"), bolha: find("assim a bolha"), some: find("some na hora"),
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
for (const c of CUTS) S.push(["whoosh", c - 0.22, -17]);
export const SFX = S;
