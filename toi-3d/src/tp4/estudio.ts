// Fotos de plano no estúdio: ALVO=src/tp4/estudio.ts src/pecas/estudio/ver.sh q11.2@0.5 folha.jpg (só planos de interior)
import { dePlanos } from "../pecas/estudio/planos";
import type { Plano } from "../v4/palco";
import { poeArte } from "../pecas/arte";
import { TODOS4 } from "./Ep";
export const estudio = dePlanos(TODOS4 as Plano[], () => poeArte(2));
