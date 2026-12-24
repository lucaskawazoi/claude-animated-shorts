// Fotografa plano do filme no estúdio; plano de cidade abre a cidade inteira. Porta: estudio.ts
import React from "react";
import { Plano, fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import { dePlanos } from "../pecas/estudio/planos";
import { TODOS9 } from "./Ep";
import { PROVAS } from "./provas9";
import { FIM9 } from "./tempo";
import VOZ9 from "./voz.json";
const TUDO = [...TODOS9, ...PROVAS], normal = dePlanos(TUDO as Plano[]);
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => { fonteVoz.v = VOZ9 as number[]; return ids.flatMap((x) => { const [id, u] = x.split("@"), i = TUDO.findIndex((p) => p.id === id), p = TUDO[i]; if (!p?.cidade) return normal([x], o); const t = p.t0 + Math.min(6, (TUDO[i + 1]?.t0 ?? p.t0 + 2) - p.t0) * Number(u ?? 0.5); return [{ id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={TUDO as unknown as PlanoC[]} fim={FIM9 + 999} leve={leve} lista={[t]} hora={16} base={40 + (p.atraso ?? 0)} /> }] as any; }); };
