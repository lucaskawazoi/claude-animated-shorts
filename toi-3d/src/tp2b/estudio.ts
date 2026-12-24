// fotos no estúdio: ALVO=src/tp2b/estudio.ts src/pecas/estudio/ver.sh b2.1@0.5,b3.9 folha.jpg
import { dePlanos } from "../pecas/estudio/planos";
import { fonteVoz } from "../v4/palco";
import VOZB from "./voz.json";
import { TODOSB } from "./Ep";
export const estudio = dePlanos(TODOSB, () => { fonteVoz.v = VOZB as number[]; });
