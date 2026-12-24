// TP2 «mais FORTE a cada pessoa que ACREDITA em você» · o episódio na linha do tempo da voz (`NARRACAO-v4.txt`, `tempos.json`). Cada cena mora no seu `cenaNN.tsx`.
// As cenas 2 (de «Você tenta todo dia» em diante), 3 e 4 foram escritas na linha antiga (`NARRACAO.txt`): tocam `DESLOCA` segundos depois, e por dentro o tempo é o de antes.
import React from "react";
import { AbsoluteFill } from "remotion";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts } from "../Beats";
import { Plano, planoEm } from "../v4/palco";
import { PlanoR, TelaR } from "./tela";
import TEMPOS from "./tempos.json";
import { INICIO } from "./inicio";
import { C05 } from "./cena05";
import { C5C } from "./cena5c";
import { C06 } from "./cena06";
import { C07 } from "./cena07";
import { C08 } from "./cena08";
import { C09 } from "./cena09";
import { C10 } from "./cena10";
import { C11 } from "./cena11";
import { C12 } from "./cena12";
import { C13 } from "./cena13";
import { C14 } from "./cena14";
import { C15 } from "./cena15";
import { C16 } from "./cena16";
import { C17 } from "./cena17";
import { C18 } from "./cena18";
import { C19 } from "./cena19";
import { C20 } from "./cena20";
import { C21 } from "./cena21";
import { C22 } from "./cena22";
import { C23 } from "./cena23";
export const FIMB = TEMPOS.fim;
const T = TEMPOS.cenas as Record<string, number>;
const LISTAS: [string, PlanoR[]][] = [...INICIO, ["05", C05], ["5c", C5C], ["06", C06], ["07", C07], ["08", C08], ["09", C09], ["10", C10], ["11", C11], ["12", C12], ["13", C13], ["14", C14], ["15", C15], ["16", C16], ["17", C17], ["18", C18], ["19", C19], ["20", C20], ["21", C21], ["22", C22], ["23", C23]];
/** cena ainda sem desenho: um cartão liso com o número */
const vazia = (n: string): Plano => ({ id: `vazia-${n}`, t0: T[n], f: () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <AbsoluteFill style={{ background: "#2f86e6", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#fff", fontWeight: 800 }}>{n}</AbsoluteFill> }) });
export const TODOSB: PlanoR[] = LISTAS.flatMap(([n, l]) => (l.length ? l : [vazia(n)])).sort((a, b) => a.t0 - b.t0);
{ const ids = new Set<string>(); for (const p of TODOSB) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
export const EpB: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { const fr = useCurrentFrame(), { fps, width, height } = useVideoConfig(), ok = useFonts(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps, [p, c] = planoEm(TODOSB as Plano[], t, FIMB); c.f = Math.round(t * 25);
  return ok ? <TelaR p={p as PlanoR} c={c} leve={leve} fixa={leve || !!lista} w={width} h={height} /> : <AbsoluteFill />; };
/** nomes que os conferidores da oficina procuram (`EP=tp2b … ferramentas/pes.tsx`) */
export const TODOS2 = TODOSB, FIM2 = FIMB;
