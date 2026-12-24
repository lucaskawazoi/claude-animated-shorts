// QUAL HERÓI: uma chave só, para todos os filmes. "hoje" = o de sempre. Vale só com a arte 2 (`arte: 2`).
export type HeroiV = "hoje" | "A" | "B" | "C";
export const HEROI_V = { v: "hoje" as HeroiV };
/** troca o herói em todos os planos */
export const poeHeroi = (v: HeroiV) => { HEROI_V.v = v; };
