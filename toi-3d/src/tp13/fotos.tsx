// Fotos de plano no estúdio, de cidade também: ALVO=src/tp13/fotos.tsx src/pecas/estudio/ver.sh 01a@0.8,02c@0.3 folha.jpg (seis por pedido)
import React from "react";
import { fonteVoz, type Plano } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import { dePlanos } from "../pecas/estudio/planos";
import { FIM13, TODOS13 } from "./Ep";
const normal = dePlanos(TODOS13 as Plano[], () => { fonteVoz.v = []; });
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((x) => { const [id, u] = x.split("@"), i = TODOS13.findIndex((p) => p.id === id), p = TODOS13[i]; if (!p?.cidade) return normal([x], o); const t = p.t0 + ((TODOS13[i + 1]?.t0 ?? p.t0 + 2) - p.t0) * Number(u ?? 0.5); return [{ id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={TODOS13 as unknown as PlanoC[]} fim={FIM13} leve={leve} lista={[t]} hora={9} /> }] as any; });
