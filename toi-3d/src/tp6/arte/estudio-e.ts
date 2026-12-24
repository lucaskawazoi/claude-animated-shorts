// fotos do lote E (a escola): ALVO=src/tp6/arte/estudio-e.ts src/pecas/estudio/ver.sh 6n14@0.5 folha.jpg
import { dePlanos } from "../../pecas/estudio/planos";
import type { Plano } from "../../v4/palco";
import { C06 } from "../cena06";
import { C06N } from "../cena06n";
import { C08 } from "../cena08";
import { C08N } from "../cena08n";
import { C16 } from "../cena16";
import { C16N } from "../cena16n";
import { C17 } from "../cena17";
export const TODOS_E = [...C06, ...C06N, ...C08, ...C08N, ...C16, ...C16N, ...C17].sort((a, b) => a.t0 - b.t0);
export const estudio = dePlanos(TODOS_E as unknown as Plano[]);
