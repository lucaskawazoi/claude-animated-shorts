// A COMPANHIA DO AR EM CENA (1, 10, 11, 12, 14): quem fica onde. A 1 e a 11 são o MESMO instante; por isso o lugar, a pose e a câmera moram aqui, e não em cada cena.
import React from "react";
import type { Cam, Ctx } from "../v4/palco";
import { V3, mix } from "../v4/num";
import { Def, F, Pose, PoseP, seq, soma } from "../v4/atuar";
import { Caixa } from "../pecas/formas";
import { ESPERA } from "../pecas/comida/ar-planta";
import { Caneta } from "../pecas/comida/ar-sala";
import { P } from "../pecas/formas";
import { BoxGeometry } from "three";
import { Alguem, COBRADOR, EU, Gente, LIA9, NOIVO9, PADEIRO9, POVO, PREFEITO9, SALA_POVO, SOLUCO, VIZINHO, chapeu, senta } from "./gente9";
import { SERIO, serioPovo } from "./atua9";
import type { QualChapeu } from "../pecas/comida/chapeus";
/** a Lia em cima do degrau e do caixote, ombro na altura do tampo (0,98), virada um quarto para a sala */
export const LIA_P: V3 = [0.02, 0.5, -1.94], LIA_RY = 0.62;
/** ele, na frente dela, um palmo de distância; `DELA_PRA_ELE` = o giro com que ele a encara */
export const EU_P: V3 = [0.45, 0, -1.52], EU_RY = Math.atan2(LIA_P[0] - 0.45, LIA_P[2] + 1.52);
/** o cobrador do outro lado do guichê do meio, sentado alto; `g` = qual guichê (−1, 0, 1) */
export const COB_P = (g = 0): V3 => [2.05 * g, 0, -2.94];
const BX = new BoxGeometry(1, 1, 1);
/** o caixote que alguém pôs em cima do degrau para ela alcançar, e o papel de cancelar a risada no tampo */
export const Caixote: React.FC<{ papel?: boolean }> = ({ papel = true }) => <><group position={[LIA_P[0], 0.22, LIA_P[2] + 0.02]}><Caixa s={[0.5, 0.27, 0.34]} p={[0, 0.14, 0]} rd={0.012} m="madeiraCrua" c="#c98f54" o={{ gasto: 1 }} /></group>{papel ? <P geo={BX} m="papel" c="#fffaf0" p={[0.06, 0.985, -2.28]} r={[0, 0.12, 0]} s={[0.21, 0.002, 0.29]} /> : null}</>;
/** a caneta, de pé na linha do papel, presa entre os dedos da mão ESQUERDA dela (a do lado do balcão); a direita fica livre para a manga. `t` = ponta */
export const CanetaNoPapel: React.FC<{ t: V3 }> = ({ t }) => <Caneta p={t} r={[0.62, 0, -0.16]} s={2} />;
/** quem espera, sério, de senha na mão: seis sentados de frente para o balcão, quatro de costas para ele, cinco em pé. `at(i)` = o que cada um faz */
export const EM_PE_AR: [V3, number][] = [[[-1.55, 0, -0.75], 2.3], [[-2.35, 0, -0.35], 2.2], [[-3.0, 0, -1.05], 1.9], [[1.75, 0, -0.55], -2.4], [[2.55, 0, -1.15], -1.9]];
/** quem espera de pé: ninguém repete quem está sentado (`SALA_POVO` já usa POVO 0 a 8) */
export const EM_PE_POVO: Def[] = [POVO[9], VIZINHO, POVO[10], PADEIRO9, PREFEITO9];
export const Espera9: React.FC<{ c: Ctx; cam: Cam; at?: (i: number) => (u: number) => Pose; q?: number; sem?: number[]; ry?: (i: number) => ((u: number) => number) | undefined }> = ({ c, cam, at = (i) => serioPovo(i), q = 600, sem = [], ry }) => <Gente c={c} cam={cam} q={q} G={[...SALA_POVO.map((d, i): Alguem | null => (sem.includes(i) ? null : { d, ...senta(d, [ESPERA[i][0], 0.46, ESPERA[i][1]], ESPERA[i][2], at(i)) })), ...EM_PE_AR.map(([p, r], j): Alguem | null => { const i = 10 + j; return sem.includes(i) ? null : { d: EM_PE_POVO[j], p, ry: ry?.(i) ?? r, at: at(i) }; })]} />;
/** a Lia no balcão, com a caneta */
export const liaAr = (at: (u: number) => Pose, o: Partial<Alguem> = {}): Alguem => ({ d: LIA9, p: LIA_P, ry: LIA_RY, at, q: 1600, s: 2, ...o });
/** ele, de bolo na cabeça ou não */
export const euAr = (at: (u: number) => Pose, o: Partial<Alguem> = {}): Alguem => ({ d: EU, p: EU_P, ry: EU_RY, at, q: 1800, s: 1, ...o });
/** o cobrador atrás do guichê, mão na mesa, com o chapéu da vez */
export const cobAr = (q: QualChapeu | null, at: (u: number) => Pose = cobEspera(), o: Partial<Alguem> & { g?: number } = {}): Alguem => ({ d: COBRADOR, p: COB_P(o.g), ry: 0, at, cab: q ? chapeu(q) : undefined, q: 1100, s: 7, ...o });
/** educado, esperando: cabeça um pouco de lado, um sorriso que não força */
export const cobEspera = (o: PoseP = {}) => (u: number): Pose => soma(seq(0, [[0, [F.neutro, { mc: 0.55, mw: 0.5, o0: 0.98, o1: 0.98, la: -0.35, a0: 0.4, a1: 0.4, b0: 0.45, b1: 0.45, nr: 0.06, np: 0.06, m0: [-0.1, -0.55, 0.6], m1: [-0.1, -0.55, 0.6], h0: "solta", h1: "solta" }, o]]]), { nr: 0.02 * Math.sin(u * 1.1) });
/** a CÂMERA da abertura: rosto dela em cheio, o guichê atrás. `k` 1 = médio, 0,5 = em cheio */
export const camLia = (k = 1, dx = 0): Cam => ({ p: [mix(0.36, 0.95, k) + dx, 1.24, mix(-1.16, -0.35, k)], l: [0.03, mix(1.2, 1.12, k), -1.86], fov: 34 });
/** a câmera do que ela vê: do tampo para a sala inteira */
export const camSala = (k = 1): Cam => ({ p: [0.05, 1.42, -2.0], l: [0.1 * k, 0.95, 1], fov: 58 });
export { NOIVO9, SERIO, SOLUCO };
