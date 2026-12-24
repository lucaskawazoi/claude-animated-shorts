// TP11 · o filme na linha do tempo da voz. Cada cena mora no seu `cenaNN.tsx` e exporta `CENANN` (ids começam com o número da cena); o que ainda não tem desenho vira um cartão.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Filme, Plano, fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import { FIM11, Plano11, cena } from "./util";
import TEMPOS from "./tempos.json";
import VOZ11 from "./voz.json";
import { CENA01 } from "./cena01";
import { CENA02 } from "./cena02";
import { CENA03 } from "./cena03";
import { CENA04 } from "./cena04";
import { CENA05 } from "./cena05";
import { CENA06 } from "./cena06";
import { CENA07 } from "./cena07";
import { CENA08 } from "./cena08";
export { FIM11 };
const FEITOS: Plano11[] = [...CENA01, ...CENA02, ...CENA03, ...CENA04, ...CENA05, ...CENA06, ...CENA07, ...CENA08];
const cartao = (id: string, t0: number) => cena([[id, t0, () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <AbsoluteFill style={{ background: "#fff6e6", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#2a2356", fontWeight: 800 }}>{id}</AbsoluteFill> })]])[0];
const T0 = TEMPOS.cenas as Record<string, number>, tem = new Set(FEITOS.map((p) => parseInt(p.id)));
export const TODOS11: Plano11[] = [...FEITOS, ...Object.keys(T0).filter((n) => !tem.has(+n)).map((n) => cartao(n, T0[n]))].sort((a, b) => a.t0 - b.t0);
{ const ids = new Set<string>(); for (const p of TODOS11) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
export const Ep11: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { fonteVoz.v = VOZ11; const fr = useCurrentFrame(), { fps } = useVideoConfig(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps; let i = TODOS11.length - 1; while (i > 0 && t < TODOS11[i].t0 - 1e-6) i--;
  return TODOS11[i].cidade ? <FilmeCidade planos={TODOS11 as unknown as PlanoC[]} fim={FIM11} leve={leve} lista={lista} hora={10.25} /> : <Filme planos={TODOS11 as Plano[]} fim={FIM11} leve={leve} lista={lista} />; };
