// Fotos de plano no estúdio: ALVO=src/tp10/estudio.ts src/pecas/estudio/ver.sh 14b@0.5,14k@0.8 folha.jpg   (plano de cidade não passa por aqui)
import { dePlanos } from "../pecas/estudio/planos";
import type { Plano } from "../v4/palco";
import { TODOS10 } from "./Ep";
export const estudio = dePlanos(TODOS10 as Plano[]);
