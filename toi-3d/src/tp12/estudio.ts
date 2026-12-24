import { dePlanos } from "../pecas/estudio/planos";
import { ESBOCO } from "./esboco";
import { CENA01 } from "./cena01";
import type { Plano } from "../v4/palco";
/** todos os planos do filme, em ordem de tempo; as provas do branco ficam depois do fim */
export const TODOS: Plano[] = [...CENA01, { ...ESBOCO[0], id: "fim", t0: 842.9 }, ...ESBOCO.map((p) => ({ ...p, t0: p.t0 + 900 }))];
export const estudio = dePlanos(TODOS);
