// TP6 · o filme na linha do tempo da voz. Cada cena mora no seu `cenaNN.tsx`; cena sem desenho vira um cartão azul com o número.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Filme, Plano, fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import { FIM6, Plano6 } from "./t6";
import TEMPOS from "./tempos.json";
import VOZ6 from "./voz.json";
import { C01 } from "./cena01";
import { C02 } from "./cena02";
import { C03 } from "./cena03";
import { C03N } from "./cena03n";
import { C04 } from "./cena04";
import { C04N } from "./cena04n";
import { C05 } from "./cena05";
import { C05N } from "./cena05n";
import { C06 } from "./cena06";
import { C06N } from "./cena06n";
import { C07 } from "./cena07";
import { C07N } from "./cena07n";
import { C08 } from "./cena08";
import { C08N } from "./cena08n";
import { C09 } from "./cena09";
import { C10 } from "./cena10";
import { C10N } from "./cena10n";
import { C11 } from "./cena11";
import { C12 } from "./cena12";
import { C13 } from "./cena13";
import { C13N } from "./cena13n";
import { C14 } from "./cena14";
import { C15 } from "./cena15";
import { C16 } from "./cena16";
import { C16N } from "./cena16n";
import { C17 } from "./cena17";
import { respira } from "./u6";
const T = TEMPOS.cenas as Record<string, number>, L: Record<number, Plano6[]> = { 1: C01, 2: C02, 3: [...C03, ...C03N].sort((a, b) => a.t0 - b.t0), 4: [...C04N, ...C04], 5: [...C05, ...C05N], 6: [...C06, ...C06N], 7: [...C07, ...C07N], 8: [...C08, ...C08N], 9: C09, 10: [...C10, ...C10N], 11: C11, 12: C12, 13: [...C13, ...C13N], 14: C14, 15: C15, 16: [...C16, ...C16N], 17: C17 };
const cartao = (n: number): Plano6 => ({ id: `vazia-${n}`, t0: T[n], f: () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <AbsoluteFill style={{ background: "#2f86e6", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#fff", fontWeight: 800 }}>{n}</AbsoluteFill> }) });
export const TODOS6: Plano6[] = Object.keys(T).map(Number).flatMap((n) => (L[n]?.length ? L[n] : [cartao(n)])).sort((a, b) => a.t0 - b.t0).map((p) => (p.t0 < 133.4 ? p : respira(p))); // a abertura aprovada fica como está
{ const ids = new Set<string>(); for (const p of TODOS6) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
/** plano de cidade é filmado por `FilmeCidade`; os outros, por `Filme`. Os dois recebem a lista inteira, então a duração de cada plano é a mesma */
export const Ep6: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { fonteVoz.v = VOZ6 as number[]; const fr = useCurrentFrame(), { fps } = useVideoConfig(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps; let i = TODOS6.length - 1; while (i > 0 && t < TODOS6[i].t0 - 1e-6) i--;
  return TODOS6[i].cidade ? <FilmeCidade planos={TODOS6 as unknown as PlanoC[]} fim={FIM6} leve={leve} lista={lista} hora={2.9} base={TODOS6[i].id === "7l" ? 48 : 40 /* na 7l um passante atravessava a lente */} /> : <Filme planos={TODOS6 as Plano[]} fim={FIM6} leve={leve} lista={lista} />; };
