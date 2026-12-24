// As caras do TP8. Lucas, 24/12 4h02: «as expressões devem ser mais bonitinhas». O susto e o medo da v4 (olho branco sem íris, grade de dentes, chuva de suor) saem; entram olho grande com brilho, boca pequena e um pingo só.
import { F as F4 } from "../v4/atuar";
import type { PoseP } from "../v4/atuar";
export const F: Record<string, PoseP> = { ...F4, // desde c22c0bb2 a base traz susto, pânico e nervoso bonitos (íris inteira, boca pequena); aqui só menos suor e nenhum dente no pânico
  susto: { ...F4.susto, sweat: 0.2 }, panico: { ...F4.panico, te: 0, sweat: 0.4, mo: 0.33, mw: 0.44, mc: -0.12, o0: 1.06, o1: 1.06 }, nervoso: { ...F4.nervoso, sweat: 0.25 } };
