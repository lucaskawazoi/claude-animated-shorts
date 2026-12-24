// Importe daqui, e não de `gente` (daria volta: a roupa do time lê `gente`).
// OS QUATRO RIVAIS, oitava série (`topete-ep2/elenco/RIVAIS.md`): corpo e roupa em `pecas/roupa/rivais.tsx`, rosto e cabelo em `rosto/<nome>.tsx`.
import type { Def } from "../v4/atuar";
import * as R from "../pecas/roupa/rivais";
import { vestir } from "./rosto/quem";
export const RIVAIS_ANTES: Record<string, Def> = Object.fromEntries((["caio", "breno", "tadeu", "iris"] as const).map((n) => [n, { ...(R as any)[n.toUpperCase()], id: `${n}-antes` }]));
export const CAIO: Def = vestir("caio", R.CAIO), BRENO: Def = vestir("breno", R.BRENO), TADEU: Def = vestir("tadeu", R.TADEU), IRIS: Def = vestir("iris", R.IRIS);
/** a postura de cada um: `P0(F.neutro, POSTURA_RIVAL.caio)` */
export const POSTURA_RIVAL = R.POSTURA;
