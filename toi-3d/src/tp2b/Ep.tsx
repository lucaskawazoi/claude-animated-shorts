// TP2 «mais FORTE a cada pessoa que ACREDITA em você» · o episódio na linha do tempo da voz (`NARRACAO.txt`, `tempos.json`). Cada cena mora no seu `cenaNN.tsx`.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Filme, Plano, fonteVoz } from "../v4/palco";
import VOZB from "./voz.json";
import TEMPOS from "./tempos.json";
import { C01 } from "./cena01";
import { C02 } from "./cena02";
import { C03 } from "./cena03";
import { C04 } from "./cena04";
export const FIMB = TEMPOS.fim;
const T = TEMPOS.cenas as Record<string, number>, LISTAS: [string, Plano[]][] = [["01", C01], ["02", C02], ["03", C03], ["04", C04]];
/** cena ainda sem desenho: um cartão liso com o número */
const vazia = (n: string): Plano => ({ id: `vazia-${n}`, t0: T[n], f: () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <AbsoluteFill style={{ background: "#2f86e6", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#fff", fontWeight: 800 }}>{n}</AbsoluteFill> }) });
export const TODOSB: Plano[] = LISTAS.flatMap(([n, l]) => (l.length ? l : [vazia(n)])).sort((a, b) => a.t0 - b.t0);
{ const ids = new Set<string>(); for (const p of TODOSB) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
export const EpB: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { fonteVoz.v = VOZB as number[]; return <Filme planos={TODOSB} fim={FIMB} leve={leve} lista={lista} />; };
