// O tipo de plano do TP10: o de sempre (`Plano` da v4) ou, com `cidade`, o da cidade (`PlanoC`: hora, lugar, sem, semGente, deixas).
import type { Ctx } from "../v4/palco";
import type { SaidaC } from "../cidade/cena";
export type Plano10 = { id: string; t0: number; f: (c: Ctx) => SaidaC; cidade?: boolean; hora?: number | ((tt: number) => number); lugar?: any; sem?: string[]; semGente?: string[]; deixas?: Record<string, number>; marcas?: string[] };
