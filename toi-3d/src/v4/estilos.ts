// Cabelos da arte 2, por estilo (`Def.hair`). Quem preenche é `elenco/cabelo/index.ts`; sem a chave, ou sem estilo aqui, vale o cabelo de sempre (`ator.tsx`).
import type React from "react";
import type { Def } from "./atuar";
export type CabP = { d: Def; /** balanço da cabeça */ sx: number; sz: number; /** susto: o cabelo sobe */ tu: number; semBone?: boolean; inc?: number; /** 0 de perto · 1 médio · 2 longe */ lod: number; gira?: number; rx?: number };
export const ESTILO2: Record<string, React.FC<CabP>> = {};
