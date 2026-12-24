// a cantina inteira no estúdio: ALVO=src/pecas/cantina/estudio.ts src/pecas/estudio/ver.sh cam0-2@0.5,cam1-2@0.5 x.jpg   (cam0..7; -1 = hoje, -2 = nova)
import { dePlanos } from "../estudio/planos";
import { PLANOS } from "./Sala";
export const estudio = dePlanos(PLANOS);
