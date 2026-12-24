// TP10 · o filme na linha do tempo da voz. Cada cena mora no seu `cenaNN.tsx`; cena sem desenho vira um cartão azul com o número.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Filme, Plano, fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import type { Plano10 } from "./ep10";
import { FIM10, LINHAS } from "./tempo";
import VOZ10 from "./voz.json";
import { C01 } from "./cena01"; import { C02 } from "./cena02"; import { C02B } from "./cena02b"; import { C03 } from "./cena03"; import { C04 } from "./cena04"; import { C05 } from "./cena05"; import { C06 } from "./cena06"; import { C06A } from "./cena06a"; import { C07 } from "./cena07"; import { C08 } from "./cena08"; import { C09 } from "./cena09"; import { C10 } from "./cena10"; import { C11 } from "./cena11"; import { C12 } from "./cena12"; import { C13 } from "./cena13"; import { C14 } from "./cena14"; import { C15 } from "./cena15"; import { C16 } from "./cena16"; import { C17 } from "./cena17"; import { C18 } from "./cena18";
const L: Plano10[][] = [C01, C02, C03, C04, C05, C06, C07, C08, C09, C10, C11, C12, C13, C14, C15, C16, C17, C18];
/** começo da cena: um respiro antes da primeira linha */
export const INI = L.map((_, i) => (i ? Math.max(0, LINHAS.find((l) => l.c === String(i + 1).padStart(2, "0"))!.a - 0.3) : 0));
const cartao = (n: number): Plano10 => ({ id: `vazia-${n}`, t0: INI[n], f: () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <AbsoluteFill style={{ background: "#2f86e6", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#fff", fontWeight: 800 }}>{n + 1}</AbsoluteFill> }) });
export const TODOS10: Plano10[] = [...L.flatMap((l, i) => (l.length ? l : [cartao(i)])), ...C02B, ...C06A].sort((a, b) => a.t0 - b.t0);
{ const ids = new Set<string>(); for (const p of TODOS10) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
/** plano de cidade (`cidade: true`) é filmado por `FilmeCidade`, com a cidade em volta; os outros, por `Filme`. Os dois recebem a lista inteira: a duração de cada plano é a mesma nos dois */
export const Ep10: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { fonteVoz.v = VOZ10 as number[]; const fr = useCurrentFrame(), { fps } = useVideoConfig(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps; let i = TODOS10.length - 1; while (i > 0 && t < TODOS10[i].t0 - 1e-6) i--;
  return TODOS10[i].cidade ? <FilmeCidade planos={TODOS10 as unknown as PlanoC[]} fim={FIM10} leve={leve} lista={lista} hora={21} /> : <Filme planos={TODOS10 as Plano[]} fim={FIM10} leve={leve} lista={lista} />; };
