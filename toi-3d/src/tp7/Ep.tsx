// TP7 · o filme na linha do tempo da voz. Cada cena mora no seu `cenaNN.tsx`; cena sem desenho vira um cartão azul com o número.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Filme, Plano, fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import type { Plano7 } from "./ep7";
import { FIM7, LINHAS } from "./tempo";
export { FIM7 };
import VOZ7 from "./voz.json";
import { Banco7 } from "./plataforma7";
import { ARTE7 } from "./arte7";
import { MUNDO } from "../pecas/estacao/medidas";
import { Plataforma } from "../pecas/estacao/plataforma";
import { LAMA_VELHA, SAI02 } from "./lama-velha";
import { C01 } from "./cena01"; import { C02 } from "./cena02"; import { C03 } from "./cena03"; import { C04 } from "./cena04"; import { C05 } from "./cena05"; import { C06 } from "./cena06"; import { C07 } from "./cena07"; import { C08 } from "./cena08"; import { C09 } from "./cena09"; import { C10 } from "./cena10"; import { C11 } from "./cena11"; import { C12 } from "./cena12"; import { C13 } from "./cena13"; import { C14 } from "./cena14"; import { C15 } from "./cena15"; import { C16 } from "./cena16"; import { C17 } from "./cena17"; import { C18 } from "./cena18"; import { C19 } from "./cena19";
/** 27/12: a cena da lama tem direção nova com a mesma voz */
const C02N = [...C02.filter((p) => !SAI02.includes(p.id)), ...LAMA_VELHA];
const L: Plano7[][] = [C01, C02N, C03, C04, C05, C06, C07, C08, C09, C10, C11, C12, C13, C14, C15, C16, C17, C18, C19];
/** começo da cena: um respiro antes da primeira linha */
export const INI = L.map((_, i) => (i ? Math.max(0, LINHAS.find((l) => l.c === String(i + 1).padStart(2, "0"))!.a - 0.3) : 0));
const cartao = (n: number): Plano7 => ({ id: `vazia-${n}`, t0: INI[n], f: () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <AbsoluteFill style={{ background: "#2f86e6", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#fff", fontWeight: 800 }}>{n + 1}</AbsoluteFill> }) });
/** plano na plataforma = o que esvazia «soltos» e tem a cena 13 em diante: leva o banco junto; na arte 2, troca a plataforma da cidade pela nova */
export const naEstacao = (p: Plano7) => !!p.cidade && Number(p.id.slice(0, 2)) >= 13 && !!p.semGente?.includes("soltos");
export const Estacao7: React.FC<{ t: number }> = ({ t }) => <group position={MUNDO}><Plataforma t={t} /></group>;
const veste = (p: Plano7): Plano7 => ({ ...p, sem: naEstacao(p) && ARTE7 === 2 ? [...(p.sem ?? []), "estacao-plataforma"] : p.sem, f: (c: any) => { const s = p.f(c); return { arte: ARTE7, ...s, nos: naEstacao(p) ? <>{s.nos}<Banco7 />{ARTE7 === 2 ? <Estacao7 t={c.t} /> : null}</> : s.nos }; } });
export const TODOS7: Plano7[] = L.flatMap((l, i) => (l.length ? l.map(veste) : [cartao(i)])).sort((a, b) => a.t0 - b.t0);
/** a cidade também tem a vó no quintal e a Duda e o Teo no passeio: onde a cena traz os dela, a cidade esconde os seus (gestora, 25/12) */
const SOME7: Record<string, string[]> = { "01b3": ["avo"], "02e": ["duda", "teo"], "19d2": ["avo"], "19i4": ["avo"] };
for (const p of TODOS7) if (SOME7[p.id]) (p as any).some = [...((p as any).some ?? []), ...SOME7[p.id]];
{ const ids = new Set<string>(); for (const p of TODOS7) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
/** plano de cidade (`cidade: true`) é filmado por `FilmeCidade`, com a cidade em volta; os outros, por `Filme`. Os dois recebem a lista inteira: a duração de cada plano é a mesma nos dois */
export const Ep7: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { fonteVoz.v = VOZ7 as number[]; const fr = useCurrentFrame(), { fps } = useVideoConfig(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps; let i = TODOS7.length - 1; while (i > 0 && t < TODOS7[i].t0 - 1e-6) i--;
  return TODOS7[i].cidade ? <FilmeCidade planos={TODOS7 as unknown as PlanoC[]} fim={FIM7} leve={leve} lista={lista} hora={8.2} /> : <Filme planos={TODOS7 as Plano[]} fim={FIM7} leve={leve} lista={lista} />; };
