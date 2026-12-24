// Planos do TP14 no estúdio (interior): ALVO=src/tp14/estudio.ts src/pecas/estudio/ver.sh q1.1@0.5,q2.1@0.3 x.jpg
import type { Plano } from "../v4/palco";
import { fonteVoz } from "../v4/palco";
import { dePlanos } from "../pecas/estudio/planos";
import VOZ from "./voz.json";
import { CENAS14 } from "./cenas";
const TODOS = [...CENAS14].sort((a, b) => a.t0 - b.t0) as Plano[]; (globalThis as any).__planos = TODOS.map((p) => [p.id, p.t0]); // o render de quadros (linha/tp14/maquina/foto.mjs) pergunta à página
export const estudio = dePlanos(TODOS, () => { fonteVoz.v = VOZ as number[]; });
