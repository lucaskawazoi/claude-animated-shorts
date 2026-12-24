// TP2 «mais FORTE a cada pessoa que ACREDITA em você» · o episódio na linha do tempo da voz (`NARRACAO-v4.txt`, `tempos.json`). Cada cena mora no seu `cenaNN.tsx`.
// As cenas 2 (de «Você tenta todo dia» em diante), 3 e 4 foram escritas na linha antiga (`NARRACAO.txt`): tocam `DESLOCA` segundos depois, e por dentro o tempo é o de antes.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Filme, Plano, fonteVoz } from "../v4/palco";
import VOZB from "./voz.json";
import TEMPOS from "./tempos.json";
import { C01 } from "./cena01";
import { C02 } from "./cena02";
import { C03 } from "./cena03";
import { C04 } from "./cena04";
import { C02N } from "./cena02n";
import { comArte } from "../pecas/arte";
export const FIMB = TEMPOS.fim;
const T = TEMPOS.cenas as Record<string, number>, DESLOCA = 16.88;
/** toca o plano entre `a` e `b` (filme), como se fosse o trecho `x` a `y` da linha antiga: fala, boca e poeira não mudam. `voz.json` até 172 s também é o da linha antiga */
const anda = (p: Plano, d = DESLOCA, k = 1, x = p.t0): Plano => ({ ...p, t0: x + d + (p.t0 - x) / k, f: (c) => { const t = x + (c.t - x - d) * k; return p.f({ t, tt: c.tt * k, d: c.d * k, f: Math.round(t * 25) }); } });
/** as três tentativas ganham 0,6 s: a frase nova é mais longa */
const C02V = C02.map((p) => (p.t0 < 46.5 ? p : p.t0 < 48.05 ? anda(p, 16.3, 0.7212, 46.6) : anda(p)));
const LISTAS: [string, Plano[]][] = [["01", C01], ["02", [...C02V, ...C02N]], ["03", C03.map((p) => anda(p))], ["04", C04.map((p) => anda(p))]];
/** cena ainda sem desenho: um cartão liso com o número */
const vazia = (n: string): Plano => ({ id: `vazia-${n}`, t0: T[n], f: () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <AbsoluteFill style={{ background: "#2f86e6", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#fff", fontWeight: 800 }}>{n}</AbsoluteFill> }) });
export const TODOSB: Plano[] = comArte(LISTAS.flatMap(([n, l]) => (l.length ? l : [vazia(n)])).sort((a, b) => a.t0 - b.t0));
{ const ids = new Set<string>(); for (const p of TODOSB) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
export const EpB: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { fonteVoz.v = VOZB as number[]; return <Filme planos={TODOSB} fim={FIMB} leve={leve} lista={lista} />; };
