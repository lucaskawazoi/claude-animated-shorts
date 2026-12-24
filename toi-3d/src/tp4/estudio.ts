// Fotos de plano no estúdio, de rua também: ALVO=src/tp4/estudio.ts src/pecas/estudio/ver.sh q11.2@0.5 folha.jpg
import React from "react";
import { dePlanos } from "../pecas/estudio/planos";
import { fonteVoz, type Plano } from "../v4/palco";
import VOZ from "./voz.json";
import { poeArte } from "../pecas/arte";
import { ARTE4, Quadro4, Saida4, TODOS4 } from "./Ep";
const dentro = dePlanos(TODOS4 as Plano[], () => { fonteVoz.v = VOZ as number[]; poeArte(2); });
import { CAPA4 } from "./capa";
const NAO = () => { throw new Error("a rua tem tela própria"); };
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((x) => { if (x.startsWith("capa")) return [{ id: x, s: NAO, tela: (w: number, h: number, leve: boolean) => { ARTE4.v = 2; return React.createElement(Quadro4, { t: 3, leve, fixa: true, w, h, plano: CAPA4 }); } }]; const [id, u] = x.split("@"), i = TODOS4.findIndex((p) => p.id === id); if (i < 0) throw new Error("plano não existe: " + id); const p = TODOS4[i], d = Math.min(6, (TODOS4[i + 1]?.t0 ?? p.t0 + 2) - p.t0), tt = d * Number(u ?? 0.5); poeArte(2); return !(p.f({ t: p.t0 + tt, tt, d, f: 0 }) as Saida4).rua ? dentro([x], o) : [{ id: `${x}-a2`, s: NAO, tela: (w: number, h: number, leve: boolean) => { ARTE4.v = 2; return React.createElement(Quadro4, { t: p.t0 + tt, leve, fixa: true, w, h }); } }]; }) as ReturnType<typeof dentro>;
