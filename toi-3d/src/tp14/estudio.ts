// Planos do TP14 no estúdio, de interior e de rua: linha/tp14/maquina/foto14.sh q1.1@0.5,q2.1@0.3 x.jpg (ou ALVO=src/tp14/estudio.ts src/pecas/estudio/ver.sh …)
import React from "react";
import type { Plano } from "../v4/palco";
import { fonteVoz } from "../v4/palco";
import { dePlanos } from "../pecas/estudio/planos";
import VOZ from "./voz.json";
import { Quadro14, Saida14, TODOS14 } from "./Ep";
import { CAPAS } from "./capa";
const TODOS = [...TODOS14, ...CAPAS.map((f, i) => ({ id: `qcapa${i}`, t0: 9000 + 3 * i, f: () => f({ t: 3, tt: 3, d: 6, f: 75 }) }))] as Plano[]; /* qcapa0..2 = as capas */ (globalThis as any).__planos = TODOS.map((p) => [p.id, p.t0]); // o render de quadros (linha/tp14/maquina/foto.mjs) pergunta à página
const base = dePlanos(TODOS, () => { fonteVoz.v = VOZ as number[]; });
/** plano com `rua` na Saida usa a tela da cidade; o resto, o palco */
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => base(ids, o).map((x) => { if (!(x.s() as Saida14).rua) return x; const [id, u] = x.id.replace(/-a\d$/, "").split("@"), i = TODOS.findIndex((p) => p.id === id), p = TODOS[i], d = Math.min(6, (TODOS[i + 1]?.t0 ?? p.t0 + 2) - p.t0), t = p.t0 + Math.max(1e-4, d * Number(u ?? 0.5)); return { ...x, tela: (w: number, h: number, leve: boolean) => React.createElement(Quadro14, { t, leve, fixa: true, w, h }) }; });
