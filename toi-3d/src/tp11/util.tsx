// O que as cenas do TP11 têm em comum: tempos tirados da voz (`tempos.json`, montado por linha/tp11/voz/montar.py), atalhos de lugar e a assinatura do filme (a mão que fecha).
import React from "react";
import type { Cam, Ctx, Saida } from "../v4/palco";
import { voz } from "../v4/palco";
import { fala } from "../v4/atuar";
import type { SaidaC } from "../cidade/cena";
import { ancora } from "../cidade/mapa";
import { LuzQuarto } from "../v4/quarto";
import { Dir } from "../v4/luz";
import { V3 } from "../v4/num";
import { F } from "../v4/cena-util";
import { Ambiente } from "../pecas/luz";
import { Cozinha } from "../pecas/cozinha/sala";
import TEMPOS from "./tempos.json";

type Fr = { a: number; b: number; p: [string, number, number][]; txt: string };
const FR = TEMPOS.frases as unknown as Record<string, Fr>;
export const FIM11 = TEMPOS.fim;
/** começo e fim da frase «cena.frase» no relógio do filme: A("1.6") = quando ele diz «Você fecha a mão» */
export const A = (id: string) => FR[id].a, Z = (id: string) => FR[id].b;
/** começo da palavra dentro da frase: W("1.4", "dezesseis"); `n` = a n-ésima vez que ela aparece (de 0) */
export const W = (id: string, pal: string, n = 0) => { const lim = (s: string) => s.toLowerCase().replace(/[^\p{L}]/gu, ""), L = FR[id].p.filter((x) => lim(x[0]) === lim(pal)); if (!L[n]) throw new Error(`palavra «${pal}» não está na frase ${id}`); return L[n][1]; };
/** plano do filme: o de sempre ou, com `cidade`, o da cidade (hora, lugar, sem, semGente, some, deixas: `src/cidade/USO.md`). `t0` é absoluto, no relógio do filme */
export type Plano11 = { id: string; t0: number; f: (c: Ctx) => SaidaC; cidade?: boolean; hora?: number | ((tt: number) => number); lugar?: any; sem?: string[]; semGente?: string[]; some?: string[]; deixas?: Record<string, number>; marcas?: string[]; /** segundos a mais no relógio da rua, para ninguém atravessar o boneco (pedestres.tsx) */ atraso?: number };
/** `[id, t0, f, opções]` */
export const cena = (L: [string, number, (c: Ctx) => SaidaC, Partial<Plano11>?][]): Plano11[] => L.map(([id, t0, f, o = {}]) => ({ id, t0, f, ...o, some: ["mae", ...(o.some ?? [])] })); // a cidade tem uma mãe consertando a ponte; aqui ela está sempre noutro lugar

// ---------------- a torre: o largo da escola, a leste do rio. Zero no chão, no pé da torre; +z é a praça e a avenida; −z é a escola
export const TORRE = ancora([150, 0, -33.95], 0);
/** centro e raio do relógio novo, no zero da TORRE; ele cobre o velho */
export const REL: V3 = [0, 9.3, 0.16], RR = 1.62;
/** 10h15 na cidade; o relógio velho fica por baixo do novo */
export const NA_TORRE: Partial<Plano11> = { cidade: true, hora: 10.25, lugar: TORRE };

type O = Partial<Saida> & { alvo?: V3; r?: number };
/** a cozinha (planta em pecas/cozinha/planta.ts); `dia` 1 = manhã, 0 = noite */
export const naCozinha = (c: Ctx, cam: Cam, nos: React.ReactNode, o: O & { coz?: Partial<React.ComponentProps<typeof Cozinha>>; dia?: number } = {}): Saida => { const { coz, dia = 1, alvo, r = 2.8, ...s } = o; return { arte: 2, vin: 0.25, ao: 0.25, cam, luz: <><hemisphereLight args={["#fff0dc", "#d8906c", 1.25]} /><Dir dir={[-0.35, 0.9, 0.7]} alvo={alvo ?? cam.l} c="#ffe9c4" i={1.7} r={r} far={16} sombra mole={0.3} /><Ambiente a={dia ? "manha" : "neutro"} i={0.4} /></>, nos: <><Cozinha t={c.t} dia={dia} hora={7} semVapor {...coz} />{nos}</>, ...s }; };
void LuzQuarto;
/** a boca dela (ou de quem não é `Vivo`) segue a voz do filme entre `de` e `ate`; no `Vivo` é só `diz={[de, ate]}` */
export const comFala = <T extends { p: any }>(at: (u: number) => T, de: number, ate: number) => (u: number): T => { const s = at(u); return u >= de && u <= ate ? { ...s, p: fala({ ...F.neutro, ...s.p }, voz(u), u * 21) } : s; };
