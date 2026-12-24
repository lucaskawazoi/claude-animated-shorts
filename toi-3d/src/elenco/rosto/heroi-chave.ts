// QUAL HERÓI: uma chave só, para todos os filmes. O Lucas escolheu o A («A, o topete ao vento», 24/12, 02h). "hoje" = o de antes. Vale só com a arte 2 (`arte: 2`).
export type HeroiV = "hoje" | "A" | "B" | "C";
export const HEROI_V = { v: "A" as HeroiV };
/** troca o herói em todos os planos */
export const poeHeroi = (v: HeroiV) => { HEROI_V.v = v; };
