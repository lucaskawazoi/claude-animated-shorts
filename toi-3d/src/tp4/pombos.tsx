// casca: os pombos moram em src/pecas/bichos; aqui só o que fala com a voz deste filme
import { sm } from "../v4/num";
import { voz } from "../v4/palco";
import { Tf, T, silabas } from "./tempo";
export * from "../pecas/bichos/pombos";
/** 0..1: bico abrindo com as sílabas da frase (e com a força da voz, quando ela existe) */
export const bico = (t: number, ...ids: string[]): number => { let m = 0; for (const id of ids) { if (t < T(id) - 0.05 || t > Tf(id) + 0.1) continue; for (const s of silabas(id)) if (t >= s) m = Math.max(m, Math.exp(-(t - s) * 7) * sm(0, 0.05, t - s)); m = Math.max(m, 0.9 * voz(t)); } return Math.min(1, m * 1.1); };
