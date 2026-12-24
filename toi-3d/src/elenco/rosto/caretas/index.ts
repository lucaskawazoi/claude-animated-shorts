// AS CARETAS DO HERÓI · a cara esperta salta para uma que ninguém espera e volta em meio segundo. Pedido: `arte-primeiro/heroi/CARETAS.md`. O princípio é do gênero (a cara muda de forma); nenhum desenho é copiado.
// Na cena: `{ ct: "nojo", cf: 1 }` numa tecla de `seq` com 0,08 s para entrar, segura 12 a 20 quadros, volta em 0,16 s. As poses com o corpo estão em `POSES`.
import { CARETAS } from "../../../v4/careta";
import { FACE0 } from "../../../v4/rosto";
import type { PoseP } from "../../../v4/atuar";
import { AZUL, BOCA, IRIS, LINGUA, P2, banho, bola, brilho, cl, curva, dentes, dentro, forma, gota, lingua, mix, olhoBola, passa, risco, sm, sobr, treme } from "./pena";

import "./nanquim"; // de lá valem só `nojo` e `semGraca`
import "./bonitas"; // as outras: bonitas (Lucas, 24/12 04h02)
export { POSES_SONO } from "./sono"; // bocejo, engole, cochila: servem em qualquer pessoa
const seno = Math.sin;
// ---------------- com o corpo ----------------
const c = (ct: string, o: PoseP): PoseP => ({ ...FACE0, ct, cf: 1, ...o });
export const POSES: Record<string, PoseP> = {
  choque: c("choque", { m0: [0.62, 0.0, 0.4], m1: [0.62, 0.0, 0.4], h0: "aberta", h1: "aberta", cp: -0.16, sh: 0.7, b0: 1, b1: 1, a0: 0.2, a1: 0.2, tu: 1 }),
  nojo: c("nojo", { m0: [0.36, -0.1, 0.72], m1: [0.72, -0.12, 0.45], h0: "aberta", h1: "aberta", cp: -0.2, cr: 0.12, sh: 0.7, np: -0.05, tu: 0.4 }),
  raiva: c("raiva", { m0: [0.42, -0.06, 0.6], m1: [0.42, -0.06, 0.6], h0: "punho", h1: "punho", cp: 0.12, sh: 0.8, tu: 1.2 }),
  choro: c("choro", { m0: [0.2, -0.9, 0.2], m1: [0.2, -0.9, 0.2], h0: "punho", h1: "punho", cp: -0.08, sh: 0.7, tu: -0.6 }),
  mentindo: c("mentindo", { m0: [0.1, -0.7, -0.4], m1: [0.1, -0.7, -0.4], h0: "solta", h1: "solta", cp: -0.12, cr: 0.08, sh: 0.4, b0: 0.8, b1: 0.8, tu: 0.3 }),
  babando: c("babando", { m0: [0.5, -0.42, 0.42], m1: [0.62, -0.3, 0.4], h0: "aberta", h1: "aberta", cp: 0.22, sh: 0.2, tu: 0.5 }),
  tramando: c("tramando", { m0: [0.42, -0.5, 0.05], m1: [0.34, -0.02, 0.62], h0: "punho", h1: "punho", cp: 0.16, sh: 0.9, tu: 0.6 }),
  feliz: c("feliz", { m0: [0.66, 0.66, 0.12], m1: [0.66, 0.66, 0.12], h0: "aberta", h1: "aberta", cp: -0.18, tu: 0.7 }),
  zoeira: c("zoeira", { m0: [0.4, 0.62, 0.1], m1: [0.4, 0.62, 0.1], h0: "aberta", h1: "aberta", cp: -0.12, cr: -0.1, sh: 0.3, tu: 0.2 }),
  alma: c("alma", { m0: [0.08, -0.98, 0.2], m1: [0.08, -0.98, 0.2], h0: "solta", h1: "solta", cp: 0.3, sh: -0.4, tu: -0.8 }),
  convencido: c("convencido", { m0: [0.3, -0.62, 0.14], m1: [0.3, -0.62, 0.14], h0: "punho", h1: "punho", e0: 0.5, e1: 0.5, cp: -0.24, cr: 0.08, sh: 0.1, tu: 0.4 }),
  semGraca: c("semGraca", { m0: [0.1, -0.98, 0.06], m1: [0.1, -0.98, 0.06], h0: "solta", h1: "solta", sh: -0.3, cp: 0.05, tu: -1 }),
};
