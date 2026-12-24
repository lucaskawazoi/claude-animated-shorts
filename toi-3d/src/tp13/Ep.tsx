// TP13 · o filme na linha do tempo da voz. Cada cena mora no seu `cenaNN.tsx`; plano da direção ainda sem desenho vira um cartão com o código.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Filme, Plano, fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import { FIM13, Plano13, cena } from "./util";
import TEMPOS from "./tempos.json";
import { CENA01 } from "./cena01";
import { CENA02 } from "./cena02";
import { CENA03 } from "./cena03";
export { FIM13 };
const FEITOS: Plano13[] = [...CENA01, ...CENA02, ...CENA03];
const tem = new Set(FEITOS.map((p) => p.id));
const cartao = (id: string) => cena([[id, () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <AbsoluteFill style={{ background: "#fff6e6", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#2a2356", fontWeight: 800 }}>{id}</AbsoluteFill> })]])[0];
export const TODOS13: Plano13[] = [...FEITOS, ...Object.keys(TEMPOS.t0).filter((id) => !tem.has(id)).map(cartao)].sort((a, b) => a.t0 - b.t0);
{ const ids = new Set<string>(); for (const p of TODOS13) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
export const Ep13: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { fonteVoz.v = []; const fr = useCurrentFrame(), { fps } = useVideoConfig(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps; let i = TODOS13.length - 1; while (i > 0 && t < TODOS13[i].t0 - 1e-6) i--;
  return TODOS13[i].cidade ? <FilmeCidade planos={TODOS13 as unknown as PlanoC[]} fim={FIM13} leve={leve} lista={lista} hora={9} /> : <Filme planos={TODOS13 as Plano[]} fim={FIM13} leve={leve} lista={lista} />; };
