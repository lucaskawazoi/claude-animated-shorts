// TP9 · o filme na linha do tempo da voz. Cada cena mora no seu `cenaNN.tsx`; cena sem desenho vira um cartão azul com o número.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Filme, Plano, fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import type { Plano9 } from "./ep9";
import { FIM9, LINHAS } from "./tempo";
import VOZ9 from "./voz.json";
import { C01 } from "./cena01"; import { C02 } from "./cena02"; import { C03 } from "./cena03"; import { C03B } from "./cena03b"; import { C04 } from "./cena04"; import { C05 } from "./cena05"; import { C06 } from "./cena06"; import { C07 } from "./cena07"; import { C08 } from "./cena08"; import { C09 } from "./cena09"; import { C10 } from "./cena10"; import { C11 } from "./cena11"; import { C12 } from "./cena12"; import { C13 } from "./cena13"; import { C14 } from "./cena14"; import { C15 } from "./cena15"; import { C16 } from "./cena16";
const L: Plano9[][] = [C01, C02, [...C03, ...C03B], C04, C05, C06, C07, C08, C09, C10, C11, C12, C13, C14, C15, C16];
/** começo da cena: um respiro antes da primeira linha */
export const INI = L.map((_, i) => (i ? Math.max(0, LINHAS.find((l) => l.c === String(i + 1).padStart(2, "0"))!.a - 0.3) : 0));
const cartao = (n: number): Plano9 => ({ id: `vazia-${n + 1}`, t0: INI[n], f: () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <AbsoluteFill style={{ background: "#2f86e6", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#fff", fontWeight: 800 }}>{n + 1}</AbsoluteFill> }) });
export const TODOS9: Plano9[] = L.flatMap((l, i) => (l.length ? l : [cartao(i)])).sort((a, b) => a.t0 - b.t0);
{ const ids = new Set<string>(); for (const p of TODOS9) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
/** quantos segundos a mais no relógio da rua: outro pedestre passa, e ninguém atravessa boneco nem cola na lente (`arte-primeiro/ferramentas/pedestres.tsx`, 24/12) */
const ATRASO9: Record<string, number> = { "03a": 1, "05n": 2.5, "05p": 0.5, "05r": 2, "05s": 2.5, "05w": 5, "05x": 6.5, "05z": 31, "05D3": 5, "05E2": 27.5, "07a": 3.5, "14z": 4 };
for (const p of TODOS9) if (ATRASO9[p.id]) p.atraso = ATRASO9[p.id];
/** duas fotos de cada plano, a 35 e a 85 por cento dele: a composição `TP9f` */
export const FOTOS9: number[] = TODOS9.flatMap((p, i) => { const d = (TODOS9[i + 1]?.t0 ?? FIM9) - p.t0; return [p.t0 + 0.35 * d, p.t0 + 0.85 * d]; });
/** plano de cidade (`cidade: true`) é filmado por `FilmeCidade`; os outros, por `Filme`. Os dois recebem a lista inteira: a duração de cada plano é a mesma nos dois */
export const Ep9: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { fonteVoz.v = VOZ9 as number[]; const fr = useCurrentFrame(), { fps } = useVideoConfig(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps; let i = TODOS9.length - 1; while (i > 0 && t < TODOS9[i].t0 - 1e-6) i--;
  return TODOS9[i].cidade ? <FilmeCidade planos={TODOS9 as unknown as PlanoC[]} fim={FIM9} leve={leve} lista={lista} hora={16} base={40 + (TODOS9[i].atraso ?? 0)} /> : <Filme planos={TODOS9 as Plano[]} fim={FIM9} leve={leve} lista={lista} />; };
