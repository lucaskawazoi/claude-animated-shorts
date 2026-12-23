// TP3 «ninguém PISA no CHÃO» · o episódio na linha do tempo da voz (`tempos.json`). Cada cena mora no seu `cenaNN.tsx`; cena sem desenho vira cartão.
import React from "react";
import { Filme3, Plano3 } from "./palco3";
import { FIM3, INI } from "./tempo";
import { C01 } from "./cena01";
const LISTAS: Record<string, Plano3[]> = { "01": C01 };
const vazia = (n: string): Plano3 => ({ id: `vazia-${n}`, t0: INI[n], v4: () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <div style={{ position: "absolute", inset: 0, background: "#2f86e6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#fff" }}>{n}</div> }) });
export const TODOS3: Plano3[] = Object.keys(INI).flatMap((n) => LISTAS[n] ?? [vazia(n)]).sort((a, b) => a.t0 - b.t0);
{ const ids = new Set<string>(); for (const p of TODOS3) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
export const Ep3: React.FC<{ leve?: boolean; lista?: number[]; de?: number }> = (p) => <Filme3 planos={TODOS3} {...p} />;
export { FIM3 };
