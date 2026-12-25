// TP5 · o filme na linha do tempo da voz. Cada cena mora no seu `cenaNN.tsx`; cena sem desenho vira um cartão azul com o número.
import { comeco } from "./vivo5";
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Filme, Plano, fonteVoz } from "../v4/palco";
import { FilmeCidade, PlanoC } from "../cidade/cena";
import type { Plano5 } from "./ep5";
import { FIM5, LINHAS } from "./tempo";
import VOZ5 from "./voz.json";
import { comArte, poeArte } from "../pecas/arte";
import { SE } from "./subida-escola"; import { SR } from "./subida-rua"; import { SP } from "./subida-predio"; import { SC } from "./subida-recreio";
import { C01 } from "./cena01"; import { C02 } from "./cena02"; import { C03 } from "./cena03"; import { C04 } from "./cena04"; import { C05 } from "./cena05"; import { C06 } from "./cena06"; import { C07 } from "./cena07"; import { C08 } from "./cena08"; import { C09 } from "./cena09";
import { C10 } from "./cena10"; import { C11 } from "./cena11"; import { C12 } from "./cena12"; import { C13 } from "./cena13"; import { C14 } from "./cena14"; import { C15 } from "./cena15"; import { C16 } from "./cena16"; import { C17 } from "./cena17"; import { C17B } from "./cena17b"; import { C18 } from "./cena18"; import { P14P } from "./cena14p";
const L: Plano5[][] = [C01, C02, C03, C04, C05, C06, C07, C08.filter((p) => p.id.startsWith("08")), C09, C10, C11, C12, C13, [...C14.filter((p) => p.id !== "14p" && p.id !== "14o"), ...P14P], C15, C16, [...C17, ...C17B], [...C18, ...SE, ...SR, ...SP, ...SC]];
/** começo da cena: um respiro antes da primeira linha */
export const INI = L.map((_, i) => (i ? Math.max(0, LINHAS.find((l) => l.c === String(i + 1).padStart(2, "0"))!.a - 0.3) : 0));
const cartao = (n: number): Plano5 => ({ id: `vazia-${n}`, t0: INI[n], f: () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <AbsoluteFill style={{ background: "#2f86e6", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#fff", fontWeight: 800 }}>{n + 1}</AbsoluteFill> }) });
/** o acabamento comum da arte 2 (palco) soma saturação e contraste pensados para a cozinha clara; aqui há noite e cor forte: tira de volta quase tudo */
/** segundos do relógio da cidade em cada plano de rua: escolhidos por `linha/tp5/passa.tsx` para nenhum pedestre atravessar a cena (os do bloco 1 estão em `cena01.tsx`) */
const ATRASOS: Record<string, number> = {"05a": 28.5, "05b": 27.5, "05c": 21.5, "05d": 20, "05e": 18.5, "05f": 17.5, "05g": 15, "05h": 13, "05i": 11, "05j": 3, "05k": 7, "05l": 5, "05m": 39.5, "05v": 7.5, "05w": 3.5, "05x": 2, "18a": 283, "18b": 8, "18b2": 61.5, "18m": 19};
// a lente (ou alguém) está na pista: sem os veículos e pedestres da avenida, senão um carro passa por dentro (conferência carros.tsx)
const NA_PISTA = new Set(["05b", "05j", "05p", "05q", "05r", "05u", "05v", "05w", "18a", "18b", "18b2"]);
// a lente dá um tranco de um ou dois quadros (toque, tropeço, olho que cai): com o borrão da cidade, só esses quadros saem borrados e na tela parece perda de foco. Aqui o tranco fica nítido, e tremor de impacto também (dez quadros seguidos borrados em S14c) (`linha/tp5/trancos.tsx` acha quem precisa)
const SEM_BORRAO = new Set(["S3c2", "S3i", "S3j", "S3k", "07c5", "07j", "S10a", "16v", "16w", "17f", "17g"]);
/** a mão da Lia perto do queixo: a sombra de contato larga sujava o rosto dela de cinza */
const AO_FINO = new Set(["16a", "16c", "16f", "16h", "16j", "16k", "17f", "17g"]);
/** o tremor é fração da meia altura do quadro: 0,3 pulava 400 pixels de um quadro para o outro e lia como defeito. Aqui nenhum passa de 30 pixels por eixo; os pequenos ficam como estavam */
const manso = (x: number) => 0.055 * Math.tanh(x / 0.055);
const olho5 = (p: Plano5): Plano5 => ({ ...p, ...(NA_PISTA.has(p.id) ? { semGente: ["avenida"] } : {}), atraso: p.atraso ?? ATRASOS[p.id], f: (c: any) => { comeco.t0 = c.t - c.tt; const s = p.f(c), tremor = s.tremor?.map(manso) as typeof s.tremor; return { ...s, tremor, ...(AO_FINO.has(p.id) ? { ao: 0.08 } : {}), ...(SEM_BORRAO.has(p.id) ? { rastro: 0 } : p.cidade && s.tremor?.some((x) => Math.abs(x) > 0.004) ? { rastro: 0.12 } : {}), sat: (s.sat ?? 0.08) - 0.12, contraste: (s.contraste ?? 0.03) - 0.07 }; } });
export const TODOS5: Plano5[] = comArte(L.flatMap((l, i) => (l.length ? l : [cartao(i)])).sort((a, b) => a.t0 - b.t0).map(olho5));
{ const ids = new Set<string>(); for (const p of TODOS5) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
/** plano de cidade (`cidade: true`) é filmado por `FilmeCidade`, com a cidade em volta; os outros, por `Filme`. Os dois recebem a lista inteira: a duração de cada plano é a mesma nos dois */
/* `atraso` já é somado dentro da `FilmeCidade` (desde 24/12 14h20): somar aqui também dobrava o relógio e trazia o passante de volta */
export const Ep5: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { fonteVoz.v = VOZ5 as number[]; poeArte(2); /* antes do 1º quadro: sem isto, o primeiro quadro de cada pedaço do render saía com o desenho antigo */ const fr = useCurrentFrame(), { fps } = useVideoConfig(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps; let i = TODOS5.length - 1; while (i > 0 && t < TODOS5[i].t0 - 1e-6) i--;
  return TODOS5[i].cidade ? <FilmeCidade planos={TODOS5 as unknown as PlanoC[]} fim={FIM5} leve={leve} lista={lista} hora={8.2} base={40} /> : <Filme planos={TODOS5 as Plano[]} fim={FIM5} leve={leve} lista={lista} />; };
