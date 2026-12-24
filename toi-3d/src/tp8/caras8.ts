// As caras do TP8. Lucas, 24/12 4h02: «as expressões devem ser mais bonitinhas». O susto e o medo da v4 (olho branco sem íris, grade de dentes, chuva de suor) saem; entram olho grande com brilho, boca pequena e um pingo só.
import { F as F4 } from "../v4/atuar";
import type { PoseP } from "../v4/atuar";
export const F: Record<string, PoseP> = { ...F4,
  susto: { ...F4.susto, shk: 0, o0: 1.2, o1: 1.2, es: 1.08, mo: 0.42, mr: 0.95, mw: 0.42, mc: 0, b0: 0.95, b1: 0.95, a0: 0.3, a1: 0.3, sweat: 0 },
  panico: { ...F4.panico, shk: 0, o0: 1.14, o1: 1.14, es: 1.06, mo: 0.3, mr: 0.8, mw: 0.46, mc: -0.2, te: 0, b0: 0.7, b1: 0.7, a0: 0.62, a1: 0.62, sweat: 0.3 },
  nervoso: { ...F4.nervoso, mv: 0.6, mw: 0.48, sweat: 0.25 } };
