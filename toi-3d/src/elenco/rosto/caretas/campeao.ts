// A CARETA DO TP15 · «a cara que já fez um urso pedir desculpa». Nasce no Bigorna, e a Lia, de boca cheia, faz a mesma, melhor: `{ ct: "urso", cf: 1 }` nele, `cf: 1.2` nela (`POSES_CAMPEAO.urso` e `URSO_DA_LIA` em `elenco/campeao.ts`).
// Mesma régua de `bonitas.ts`: bonita, limpa, uma coisa só no ar. Um olho enorme que não pisca, o outro esmagado pela sobrancelha, uma bochecha só, cheia como quem guardou o pão ali. Não é a `raiva` (duas sobrancelhas em V e fogo) nem a `lia-motor` (as duas bochechas e vapor).
import { CARETAS } from "../../../v4/careta";
import type { G } from "../../../paint";
import { P2, bola, cl, mix, risco, sm } from "./pena";
import { naBoca } from "./dele";
import { corado, cores, gotaB, olhoB, sobrB } from "./bonitas";
const S = Math.sin;
/** o urso: só cabeça e patas juntas, curvando-se para pedir desculpa. `u` = quanto ele abaixa */
const urso = (g: G, x: number, y: number, r: number, u: number, I: string) => { const P = "#a9683a", C = "#f2d3a8"; g.save(); g.translate(x, y + r * 0.55 * u); g.rotate(-0.1);
  for (const s of [-1, 1]) { bola(g, s * r * 0.74, -r * 0.72, r * 0.36, r * 0.36, P, I, 0.022); bola(g, s * r * 0.74, -r * 0.7, r * 0.17, r * 0.17, "#e58f8f"); }
  bola(g, 0, 0, r * 1.06, r * 0.94, P, I, 0.024); bola(g, 0, r * (0.36 + 0.14 * u), r * 0.52, r * 0.38, C); bola(g, 0, r * (0.18 + 0.14 * u), r * 0.17, r * 0.12, I);
  for (const s of [-1, 1]) { const ey = r * (-0.08 + 0.16 * u); risco(g, [[s * r * 0.64, ey - r * 0.02], [s * r * 0.44, ey + r * 0.13], [s * r * 0.26, ey - r * 0.02]], 0.02, I, 0.3, 0.3); risco(g, [[s * r * 0.24, ey - r * 0.42], [s * r * 0.62, ey - r * 0.22]], 0.026, "#5a3018", 0.5, 0.3, false); }
  risco(g, [[-r * 0.12, r * (0.5 + 0.14 * u)], [0, r * (0.42 + 0.14 * u)], [r * 0.12, r * (0.5 + 0.14 * u)]], 0.017, I, 0.3, 0.3);
  for (const s of [-1, 1]) bola(g, s * r * 0.2, r * 1.06, r * 0.25, r * 0.31, P, I, 0.022, s * 0.3);
  g.restore(); gotaB(g, x + r * 1.02, y - r * 0.5 + r * 0.5 * u, r * 0.26, I, -0.2); };
CARETAS.urso = { cabelo: { pe: 0.3 },
  grupo: (k, t) => ({ p: [0.006 * k * S(t * 53), -0.02 * k, 0.14 * k], r: [0.11 * k, 0, -0.07 * k + 0.007 * k * S(t * 47)], s: [1 + 0.05 * k, 1 + 0.03 * k, 1] }),
  /* a bochecha da direita da tela vira uma bola */
  forma: (o, x, y, z, k, t) => { const az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)), b = k * (1 + 0.1 * S(t * 11)) * /* chata em cima: com ponta, de frente, virava bico */ Math.exp(-((((az - 1.05) / 0.72) ** 2 + ((el + 0.36) / 0.5) ** 2) ** 2)); o[0] += 0.105 * b; o[2] += 0.04 * b; },
  pele: (g, d, k) => { corado(g, 0.34, 0.17, 0.2, 1.05 * cl(k), false); corado(g, -0.35, 0.13, 0.1, 0.6 * cl(k), false);
    // a bola da bochecha: a curva de dentro e o brilho, na pele, para o bigode passar por cima
    g.save(); g.globalAlpha = cl(k); risco(g, [[0.2, 0.17], [0.172, 0.215], [0.176, 0.275], [0.215, 0.325]], 0.022, d.ink, 0.15, 0.15); bola(g, 0.33, 0.105, 0.045, 0.026, "rgba(255,255,255,0.9)", undefined, 0, 0.35); g.restore(); },
  casca: (g, d, k, t) => { const { I, IR, p } = cores(d), q = cl(k), mais = Math.max(0, k - 1);
    // o que encara
    olhoB(g, 0.195, -0.06, 0.142 * (1 + 0.5 * mais), 0.162 * (1 + 0.5 * mais), 1, I, { cor: IR, ir: 0.7, px: -0.04, py: 0.03, t, treme: 1 }); sobrB(g, [[0.07, -0.265], [0.2, -0.36 - 0.1 * mais], [0.34, -0.275]], 0.056, 0.75, 0.25, p, I);
    // o que mede
    olhoB(g, -0.185, -0.03, 0.124, 0.12, -1, I, { cor: IR, ir: 0.86, px: 0.12, py: 0.06, ci: 0.56, co: 0.44, t }); sobrB(g, [[-0.34, -0.135], [-0.2, -0.135], [-0.055, -0.075]], 0.064, 0.25, 0.85, p, I);
    // beiço de baixo por cima do de cima, puxado para o lado vazio, mastigando devagar: ele encara e não para de comer
    naBoca(g, () => { const m = 0.012 * S(t * 11), j = 0.006 * S(t * 22); risco(g, [[-0.15 + m, 0.282], [-0.12 + m, 0.24], [-0.06 + m, 0.224 + j], [0 + m, 0.238], [0.032 + m, 0.274]], 0.04, I, 0.4, 0.4); risco(g, [[-0.1 + m, 0.31], [-0.06 + m, 0.301 + j], [-0.018 + m, 0.31]], 0.016, I, 0.15, 0.15); });
    // e o urso, lá em cima, pedindo desculpa
    g.save(); g.globalAlpha = sm(0.55, 0.95, q); urso(g, 0.96, mix(0.0, -0.12, q), 0.17 * (1 + 0.35 * mais), 0.5 - 0.5 * Math.cos(t * 7), I); g.restore(); } };
