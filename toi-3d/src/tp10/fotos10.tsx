// Fotografa plano do filme no estúdio; plano de cidade abre a cidade inteira. Porta: estudio.ts
import React from "react";
import { Plano, fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import { dePlanos } from "../pecas/estudio/planos";
import { TODOS10 } from "./Ep";
import { CAPAS2 } from "./capa2";
import { FIM10 } from "./tempo";
import VOZ10 from "./voz.json";
const normal = dePlanos(TODOS10 as Plano[], () => { fonteVoz.v = VOZ10 as number[]; }); fonteVoz.v = VOZ10 as number[]; // a boca segue a voz deste filme (sem isto seguia a do episódio 1)
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((x) => { const [id, u] = x.split("@"), k = CAPAS2.find((p) => p.id === id); if (k) return [{ id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={[k]} fim={k.t0 + 6} leve={leve} lista={[k.t0 + 3]} hora={21} /> }] as any; const i = TODOS10.findIndex((p) => p.id === id), p = TODOS10[i]; if (!p?.cidade) return normal([x], o); const t = p.t0 + Math.min(6, (TODOS10[i + 1]?.t0 ?? p.t0 + 2) - p.t0) * Number(u ?? 0.5); return [{ id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={TODOS10 as unknown as PlanoC[]} fim={FIM10} leve={leve} lista={[t]} hora={21} /> }] as any; });
