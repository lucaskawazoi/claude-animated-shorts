// O bolo do piquenique dentro das cenas do filme: ALVO=src/pecas/comida/planos-bolo.ts src/pecas/estudio/ver.sh 28.1@0.5,23.2a@0.5 folha.jpg
import { CENA22B } from "../../v4/cena22b";
import { CENA23A } from "../../v4/cena23";
import { CENA23B } from "../../v4/cena23b";
import { CENA28 } from "../../v4/cena28";
import { dePlanos } from "../estudio/planos";
export const estudio = dePlanos([...CENA22B, ...CENA23A, ...CENA23B, ...CENA28]);
