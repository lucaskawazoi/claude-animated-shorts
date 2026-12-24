// O tipo de plano do TP5: o de sempre (`Plano` da v4) ou, com `cidade`, o da cidade (`PlanoC`: hora, lugar, sem, semGente, deixas).
import type { Ctx } from "../v4/palco";
import type { SaidaC } from "../cidade/cena";
export type Plano5 = { id: string; t0: number; f: (c: Ctx) => SaidaC; cidade?: boolean; hora?: number | ((tt: number) => number); lugar?: any; sem?: string[]; semGente?: string[]; /** segundos somados ao relógio da cidade só neste plano: escolhe quem passa na calçada, para ninguém atravessar a cena (`linha/tp5/passa.tsx` acha o número) */ atraso?: number; deixas?: Record<string, number>; marcas?: string[] };
