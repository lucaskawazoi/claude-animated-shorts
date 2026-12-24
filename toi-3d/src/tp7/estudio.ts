// Fotos de planos do TP7 no estúdio sempre ligado: ALVO=src/tp7/estudio.ts src/pecas/estudio/ver.sh 06j1@0.3,06j2 folha.jpg (só plano sem cidade)
import { dePlanos } from "../pecas/estudio/planos";
import type { Plano } from "../v4/palco";
import { TODOS7 } from "./Ep";
export const estudio = dePlanos(TODOS7 as unknown as Plano[]);
