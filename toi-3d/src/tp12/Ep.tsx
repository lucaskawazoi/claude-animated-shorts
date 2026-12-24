// TP12 · o filme na linha do tempo da voz. Cada cena mora no seu `cenaNN.tsx`; cena sem desenho vira um cartão com o número.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Filme, Plano, fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import type { Plano12 } from "./util";
import VOZ12 from "./voz.json";
import VOZ12B from "./voz2.json";
import DESL from "./desloca.json";
import { SUBIDA12 } from "./subida";
import { CENA01 } from "./cena01";
import { CENA02, CENA06, CENA08, CENA17 } from "./cena02";
import { CENA03A, CENA07, CENA18 } from "./cena03";
import { CENA03B, CENA04 } from "./cena04";
import { CENA05 } from "./cena05";
import { CENA09, CENA10 } from "./cena09";
import { CENA11 } from "./cena11";
import { CENA12 } from "./cena12";
import { CENA13 } from "./cena13";
import { CENA14 } from "./cena14";
import { CENA15 } from "./cena15";
import { CENA13B, CENA16, CENA19 } from "./cena16";
/** as falas novas empurram o que vem depois: `[segundo do filme antigo, quanto entrou]`. As cenas 1 a 19 seguem escritas no relógio antigo; `subida*.tsx` já nasce no novo (`voz/tempos2.json`) */
export const novo = (t: number) => (DESL as [number, number][]).reduce((s, [x, e]) => s + (x <= t + 1e-6 ? e : 0), t);
const empurraPlano = (p: Plano12): Plano12 => { const k = novo(p.t0) - p.t0; return k ? { ...p, t0: p.t0 + k, f: (c) => p.f({ ...c, t: c.t - k }) } : p; };
export const FIM12 = novo(842.88);
/** começo de cada cena na voz */
export const INI = [0, 29.93, 86.29, 138.9, 175.87, 315.13, 340.2, 358.49, 390.99, 411.05, 453.85, 534.83, 552.46, 637.69, 655.75, 740.4, 754.33, 792.59, 807.2];
const L: Record<number, Plano12[]> = { 1: CENA01, 2: CENA02, 3: [...CENA03A, ...CENA03B], 4: CENA04, 5: CENA05, 6: CENA06, 7: CENA07, 8: CENA08, 9: CENA09, 10: CENA10, 11: CENA11, 12: CENA12, 13: [...CENA13, ...CENA13B], 14: CENA14, 15: CENA15, 16: CENA16, 17: CENA17, 18: CENA18, 19: CENA19 };
const cartao = (n: number): Plano12 => ({ id: `vazia-${n}`, t0: INI[n - 1], f: () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <AbsoluteFill style={{ background: "#f4f0e4", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#8a84a8", fontWeight: 800 }}>{n}</AbsoluteFill> }) });
export const TODOS12: Plano12[] = [...INI.flatMap((_, i) => L[i + 1] ?? [cartao(i + 1)]).map(empurraPlano), ...SUBIDA12.map((p) => ({ ...p, novo: true }))].sort((a, b) => a.t0 - b.t0);
/** a energia da voz de cada plano: a dos planos antigos está no relógio antigo */
export const vozDe = (p?: { novo?: boolean }) => ((p?.novo ? VOZ12B : VOZ12) as number[]);
{ const ids = new Set<string>(); for (const p of TODOS12) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
export const Ep12: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { const fr = useCurrentFrame(), { fps } = useVideoConfig(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps; let i = TODOS12.length - 1; while (i > 0 && t < TODOS12[i].t0 - 1e-6) i--; fonteVoz.v = vozDe(TODOS12[i]);
  return TODOS12[i].cidade ? <FilmeCidade planos={TODOS12 as unknown as PlanoC[]} fim={FIM12} leve={leve} lista={lista} hora={3} /> : <Filme planos={TODOS12 as Plano[]} fim={FIM12} leve={leve} lista={lista} />; };
