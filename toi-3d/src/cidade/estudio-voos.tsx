// O passeio inteiro (voo 1, voo 2, corrida e voo 3) no estúdio de fotos e no render de filme (`ferramentas/filme/filme.sh`): ALVO=src/cidade/estudio-voos.tsx
// Fotos: ver.sh VOO1@12.3,VOO3@4 folha.jpg (segundos do voo) ou P@61.5 (segundo do passeio inteiro). O filme pede por pedaço de 4 s, `VOO1_03@u`, um por aba.
import React from "react";
import { CorridaFilme, DUR } from "./voos/corrida";
import { VooFilme, VOOS } from "./voos/filme";
import { fonteVoz } from "../v4/palco";
fonteVoz.v = []; /* o passeio não tem fala: ninguém segue a voz de episódio nenhum */
const PARTES: [string, number][] = [["VOO1", VOOS.VOO1.f.dur], ["VOO2", VOOS.VOO2.f.dur], ["CORRIDA", DUR], ["VOO3", VOOS.VOO3.f.dur]], PEDACO = 4;
/** pedaços: nome, início no passeio, voo, início no voo */
export const PEDACOS = (() => { const L: { id: string; t0: number; v: string; de: number }[] = []; let q = 0; for (const [v, dur] of PARTES) { const f = Math.round(dur * 25); for (let i = 0; i * PEDACO * 25 < f; i++) L.push({ id: `${v}_${String(i).padStart(2, "0")}`, t0: (q + i * PEDACO * 25) / 25, v, de: i * PEDACO }); q += f; } return L; })();
export const FIM = PARTES.reduce((a, [, d]) => a + Math.round(d * 25), 0) / 25;
if (typeof window !== "undefined") (window as any).__planos = [...PEDACOS.map((p) => [p.id, p.t0]), ["fim", FIM]];
const onde = (x: string): [string, number] => { const [id, u] = x.split("@"), n = Number(u ?? 0), i = PEDACOS.findIndex((p) => p.id === id); if (i >= 0) return [PEDACOS[i].v, Math.round((PEDACOS[i].de + n * Math.min(6, (PEDACOS[i + 1]?.t0 ?? FIM) - PEDACOS[i].t0)) * 1000) / 1000];
  if (id === "P") { const p = [...PEDACOS].reverse().find((q) => q.t0 <= n + 1e-6)!; return [p.v, p.de + n - p.t0]; } return [id, n]; };
export const estudio = (ids: string[], _o: { arte?: 1 | 2 }) => ids.map((x) => { const [v, t] = onde(x); return { id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => (v === "CORRIDA" ? <CorridaFilme leve={leve} lista={[t]} /> : <VooFilme id={v} leve={leve} lista={[t]} />) }; });
