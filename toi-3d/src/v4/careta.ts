// CARETAS · a cara que muda de forma (Lucas, 24/12 02h19: «caras muito engraçadas e fora do esperado»). A pose diz qual (`ct`) e quanto (`cf`, 0..1; passa de 1 no salto). Sem `ct`, nada muda.
// Aqui só o registro, para `rosto.ts` e `ator.tsx` lerem sem dar a volta. Os desenhos moram em `elenco/rosto/caretas/`.
import React from "react";
import type { G } from "../paint";
import type { Face, FaceDef } from "./rosto";
import type { V3 } from "./num";

export type Careta = {
  /** muda o ponto da cabeça já pronto. `o` = o ponto (raio 0,5, y para cima); x, y, z = a direção dele na bola (−1..1) */ forma?: (o: number[], x: number, y: number, z: number, k: number, t: number) => void;
  /** a cabeça toda, com cabelo, orelha e curativo: lugar, giro, tamanho e o quanto o que está embaixo escorrega de lado `cis` */ grupo?: (k: number, t: number) => { p?: V3; r?: V3; s?: V3; cis?: number };
  /** desenho que acompanha a pele (raio 0,5; y para BAIXO) */ pele: (g: G, d: FaceDef, k: number, t: number, f: Face) => void;
  /** desenho na frente do rosto: pode sair da cabeça até 1,3 para cada lado */ casca?: (g: G, d: FaceDef, k: number, t: number, f: Face) => void;
  /** o desenho já traz o nariz */ semNariz?: boolean; /** o desenho já traz tudo o que é em volume no rosto: óculos, bigode, orelha */ semExtras?: boolean; /** sem o curativo e as sardas */ limpa?: boolean; /** o que o topete faz, 0..1: fica em pé, murcha, vai no vento (hoje só o herói A) */ cabelo?: { pe?: number; murcha?: number; vento?: number } };
export const CARETAS: Record<string, Careta> = {};
/** A careta nunca entra seca (Lucas, 24/12 10h10, TP3 em 1:49: «a cara da pessoa muda do nada»). Na 1ª metade da rampa é o rosto DELE que aperta olho e boca; na 2ª, a careta abre a partir daí. `seq` garante 5 quadros de rampa. */
export const entra = <P extends { ct?: string; cf?: number; o0: number; o1: number; mo: number; b0: number; b1: number; hs?: number }>(p: P): P => { const f = p.cf ?? 0; if (!p.ct) return p; if (f >= 0.98) return p; const q = Math.max(0, Math.min(1, f / 0.5)); // aperta
  return f < 0.5 ? { ...p, ct: "", cf: 0, o0: p.o0 * (1 - 0.94 * q), o1: p.o1 * (1 - 0.94 * q), mo: p.mo * (1 - 0.7 * q), b0: p.b0 - 0.25 * q, b1: p.b1 - 0.25 * q } : { ...p, cf: 0.45 + (f - 0.5) * 1.1 }; };
export const careta = (f: { ct?: string; cf?: number }): Careta | undefined => (f.ct && (f.cf ?? 0) > 0.02 ? CARETAS[f.ct] : undefined);
/** no nojo o desenho da frente cobre o rosto: óculos e bigode passam para a frente dele e continuam no lugar */
export const aFrente = (p: { ct?: string; cf?: number }) => (p.ct === "nojo" ? 0.13 * Math.min(1, p.cf ?? 1) : 0);
/** a careta já desenha o nariz: o de volume sai (`elenco/rosto/volume.tsx`) */
export const SemNariz = React.createContext(false);
/** de que lado a câmera vê a cabeça (0 = de frente, ±π = de costas): a orelha muda de desenho por trás */
export const AzCabeca = React.createContext(0);
