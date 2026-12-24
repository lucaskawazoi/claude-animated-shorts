import React from "react";
import { fonteVoz, type Plano } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import { dePlanos } from "../pecas/estudio/planos";
import { ESBOCO } from "./esboco";
import { FIM12, TODOS12 } from "./Ep";
import VOZ12 from "./voz.json";
const normal = dePlanos([...(TODOS12 as Plano[]), { ...ESBOCO[0], id: "fim", t0: FIM12 }, ...ESBOCO.map((p) => ({ ...p, t0: p.t0 + 900 }))], () => { fonteVoz.v = VOZ12 as number[]; });
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((x) => { const [id, u] = x.split("@"), i = TODOS12.findIndex((p) => p.id === id), p = TODOS12[i]; if (!p?.cidade) return normal([x], o); const t = p.t0 + Math.min(6, (TODOS12[i + 1]?.t0 ?? p.t0 + 2) - p.t0) * Number(u ?? 0.5); return [{ id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={TODOS12 as unknown as PlanoC[]} fim={FIM12} leve={leve} lista={[t]} hora={3} /> }] as any; });
