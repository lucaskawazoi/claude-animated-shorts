import React from "react";
import { fonteVoz, type Plano } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import { dePlanos } from "../pecas/estudio/planos";
import { ESBOCO } from "./esboco";
import { FIM12, TODOS12, vozDe } from "./Ep";
const LISTA = [...(TODOS12 as Plano[]), { ...ESBOCO[0], id: "fim", t0: FIM12 }, ...ESBOCO.map((p) => ({ ...p, t0: p.t0 + 9000 }))];
(globalThis as any).__planos = LISTA.map((p) => [p.id, p.t0]); // o modo filme (arte-primeiro/ferramentas/filme) pergunta à página
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((x) => { const [id, u] = x.split("@"), i = TODOS12.findIndex((p) => p.id === id), p = TODOS12[i]; if (!p?.cidade) return dePlanos(LISTA, () => { fonteVoz.v = vozDe(p); })([x], o); const t = p.t0 + Math.min(6, (TODOS12[i + 1]?.t0 ?? p.t0 + 2) - p.t0) * Number(u ?? 0.5); return [{ id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => { fonteVoz.v = vozDe(p); return <FilmeCidade planos={TODOS12 as unknown as PlanoC[]} fim={FIM12} leve={leve} lista={[t]} hora={3} />; } }] as any; });
