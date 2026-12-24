// TP2 · cenas 1 a 4 (0 a 188 s) no tempo do filme, separadas do resto: os 2 primeiros minutos se fotografam e renderizam sem depender das cenas em obra (`est/ini.ts`).
import type { Plano } from "../v4/palco";
import type { PlanoR } from "./tela";
import { C01 } from "./cena01";
import { C02 } from "./cena02";
import { C02N } from "./cena02n";
import { C03 } from "./cena03";
import { C04 } from "./cena04";
const DESLOCA = 16.88;
/** toca o plano entre `a` e `b` (filme), como se fosse o trecho `x` a `y` da linha antiga: fala, boca e poeira não mudam. `voz.json` até 172 s também é o da linha antiga */
const anda = (p: Plano, d = DESLOCA, k = 1, x = p.t0): Plano => ({ ...p, t0: x + d + (p.t0 - x) / k, f: (c) => { const t = x + (c.t - x - d) * k; return p.f({ t, tt: c.tt * k, d: c.d * k, f: Math.round(t * 25) }); } });
/** as três tentativas ganham 0,6 s: a frase nova é mais longa */
const C02V = C02.map((p) => (p.t0 < 46.5 ? p : p.t0 < 48.05 ? anda(p, 16.3, 0.7212, 46.6) : anda(p)));
export const INICIO: [string, PlanoR[]][] = [["01", C01], ["02", [...C02V, ...C02N]], ["03", C03.map((p) => anda(p))], ["04", C04.map((p) => anda(p))]];
