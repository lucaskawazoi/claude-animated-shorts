// TP7 · a cena da lama (02h a 02l) com as palavras aprovadas em 24/12 e a direção nova (ficha: linha/tp7/refazer/direcao.md). Os planos são os de `tp7n/lama.tsx`, tocados no tempo da voz velha, sem fala dos bonecos.
// Quer: cair com eles. Atrapalha: quem mais o ama. Sente: alegria, tranco, orgulho emprestado, inveja.
import type { Ctx } from "../v4/palco";
import type { Plano7 } from "./ep7";
import { p02i1 } from "./cena02";
import { PLANO } from "../tp7n/lama";
import { em, palavra } from "./tempo";
/** o plano `id` a partir do segundo `ini` dele, a `v` de velocidade; `d` = a duração que ele acha que tem */
const toca = (id: string, t0: number, ini = 0, v = 1, d?: number): Plano7 => { const P = PLANO[id]; return { ...P, id: `02L-${id}`, t0, f: (c: Ctx) => { const tt = ini + c.tt * v; return P.f({ ...c, t: P.t0 + tt, tt, d: d ?? ini + c.d * v, mudo: true } as Ctx); } }; };
// 27/12, 3 rodadas com 8 leitores: a cena toda na direção nova empatou 2 vezes (4 de 8); a emenda (nova até a medalha, velha dali em diante: a turma de costas, os óculos no chão antes do pulo) ganhou 7 de 8.
export const SAI02 = ["02h1", "02h2", "02i1", "02i2", "02j"];
export const LAMA_VELHA: Plano7[] = [
  toca("a1", em(2, 9, 0, -0.08), 0.1), toca("b2", em(2, 9, 0, 1.0), 0), toca("c5", palavra(2, 9, "Menos") - 0.14, 0.02), toca("c6", palavra(2, 9, "Menos") + 0.44, 0.1, 1, 2),
  { ...PLANO.b3, id: "02L-b3", t0: em(2, 10, 0, -0.1), f: (c: Ctx) => p02i1({ ...c, tt: c.tt + 0.35 }) }, toca("c7a", palavra(2, 10, "uns") - 0.12, 0.35, 1.25, 2.6),
  toca("c8", em(2, 11, 0, -0.06), 0.55, 1, 3.6),
];
