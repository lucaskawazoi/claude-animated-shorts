// Episódio «ovo-en» (amostra em inglês do MEP30 ovo, 08/12): mesmas cenas e efeitos; só as âncoras mudam para as frases em inglês.
// Caminho dos explicadores, alavanca 1 (a peça já trabalha no 1º quadro). Fatos: videos/mep-shorts/e24-ovo/FONTES.md.
import { DURATION_S, endOf, find } from "../../toy/cues";

export const T = {
  hook: 0, seuOvo: find("of your egg"), naoOsso: find("not so much"), reserva: find("backup bone"), reservaFim: endOf("backup bone"),
  dia: find("an egg takes"), day: find("day"), vinte: find("about twenty hours"), noite: find("built mostly at night"),
  empresta: find("so she borrows"), terco: find("about a third"), manha: find("in the morning"),
  muito: find("ten shells"), decimo: find("about as much"), cor: find("brown eggs get"),
  quebra: find("crack one"), igual: find("its the same egg"), terco2: find("and about a third"), eraOsso: find("was bone"), amanha: find("tomorrow another egg"), porIsso: find("thats why"),
  end: DURATION_S,
};
/** os cortes duros: uma ideia por plano */
export const CUTS = [T.naoOsso, T.dia, T.noite, T.empresta, T.manha, T.muito, T.cor, T.quebra, T.terco2, T.amanha];

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -18]);
// grilos nas cenas da noite no galinheiro (o fim emenda no começo)
for (const [a, b] of [[0, T.dia], [T.noite, T.manha], [T.cor, T.quebra], [T.amanha, DURATION_S - 0.2]] as [number, number][]) // sem grilos depois do galo
  for (let x = a; x < b - 0.6; x += 1.5) S.push(["crickets", x, -25]);
for (let x = T.dia + 0.3; x < T.noite - 0.4; x += 0.3) S.push(["tick", x, -17]); // o relógio do ovo
S.push(
  ["cluck", 1.0, -19], ["chime", 0.5, -24], ["stamp", T.reservaFim + 0.05, -10],
  ["cluck", T.noite + 0.6, -16], ["chime", T.empresta + 0.3, -21], ["chime", T.terco + 0.3, -18],
  ["rooster", T.manha + 0.02, -15], ["peck", T.manha + 0.6, -14], ["peck", T.manha + 1.3, -15],
  ["thud", T.muito + 0.2, -15], ["pop", T.decimo + 0.3, -12], ["whoosh", T.decimo + 1.1, -19],
  ["sizzle", T.cor + 0.35, -23],
  ["eggcrack", T.quebra + 0.25, -10], ["eggcrack", T.quebra + 0.34, -12], ["chime", T.terco2 + 0.05, -13],
);
export const SFX = S;
