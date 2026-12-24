// a capa no estúdio: ALVO=src/tp6/arte/estudio-capa.ts src/pecas/estudio/ver.sh capaA,capaB,capaC <folha.jpg>
import { dePlanos } from "../../pecas/estudio/planos";
import type { Plano } from "../../v4/palco";
import { CAPAS } from "../capa";
export const estudio = dePlanos(CAPAS.map((f, i) => ({ id: `capa${"ABC"[i]}`, t0: i * 6, f })) as Plano[]);
