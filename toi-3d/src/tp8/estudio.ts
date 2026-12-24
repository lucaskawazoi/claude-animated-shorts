// Planos do TP8 no estúdio, de interior e de rua: ALVO=src/tp8/estudio.ts src/pecas/estudio/ver.sh m1.6@0.5,m2.6@0.3 x.jpg (m = o id do plano com «m» na frente)
import React from "react";
import type { Plano } from "../v4/palco";
import { fonteVoz } from "../v4/palco";
import { dePlanos } from "../pecas/estudio/planos";
import VOZ from "./voz.json";
import { Plano8, Quadro8, TODOS8 } from "./Ep";
const T = TODOS8 as Plano8[]; (globalThis as any).__planos = T.map((p) => [p.id, p.t0]); // o render de quadros (maquina/foto.mjs) pergunta à página
const base = dePlanos(T as unknown as Plano[], () => { fonteVoz.v = VOZ as number[]; });
/** plano de rua desenha na tela da cidade; o de interior (`casa`), no palco */
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => base(ids, o).map((x) => { const [id, u] = x.id.replace(/-a\d$/, "").split("@"), i = T.findIndex((p) => p.id === id), p = T[i]; if (p.casa) return x; const d = Math.min(6, (T[i + 1]?.t0 ?? p.t0 + 2) - p.t0), t = p.t0 + Math.max(1e-4, d * Number(u ?? 0.5)); return { ...x, tela: (w: number, h: number, leve: boolean) => React.createElement(Quadro8, { t, leve, fixa: true, w, h }) }; });
