// fotos de planos do filme no estúdio: ALVO=src/tp6/estudio.ts src/pecas/estudio/ver.sh 03a1,05k2@0.3 <folha.jpg>
import { dePlanos } from "../pecas/estudio/planos";
import type { Plano } from "../v4/palco";
import { TODOS6 } from "./Ep6";
export const estudio = dePlanos(TODOS6 as unknown as Plano[]);
