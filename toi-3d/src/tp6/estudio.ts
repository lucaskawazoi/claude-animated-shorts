// planos do filme no estúdio e no render quadro a quadro (arte-primeiro/ferramentas/filme): ALVO=src/tp6/estudio.ts src/pecas/estudio/ver.sh 1a@0.5,1m@0.3 <folha.jpg>
import React from "react";
import { dePlanos } from "../pecas/estudio/planos";
import { fonteVoz } from "../v4/palco";
import type { Plano } from "../v4/palco";
import { Ep6, TODOS6 } from "./Ep6";
import VOZ6 from "./voz.json";
// a boca segue a voz DESTE filme (sem isto, segue a do episódio 1)
const base = dePlanos(TODOS6 as unknown as Plano[], () => { fonteVoz.v = VOZ6 as number[]; });
/** plano de cidade sai pela tela da cidade, com o próprio filme parado naquele segundo; o resto, pelo palco. A conta do tempo é a mesma de `dePlanos` */
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => base(ids, o).map((x) => { const [id, u] = x.id.replace(/-a\d$/, "").split("@"), i = TODOS6.findIndex((p) => p.id === id), p = TODOS6[i]; if (!p.cidade) return x; const d = Math.min(6, (TODOS6[i + 1]?.t0 ?? p.t0 + 2) - p.t0), t = p.t0 + d * Number(u ?? 0.5); return { ...x, tela: (_w: number, _h: number, leve: boolean) => React.createElement(Ep6, { leve, lista: [t] }) }; });
