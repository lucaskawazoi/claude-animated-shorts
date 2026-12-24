// A PLANTA da casa: medidas que a gente, a mão e a câmera já usam (metros; chão em 0; z cresce do quarto para o banheiro). Uma só, para todos os filmes. Quem muda um número aqui muda a marcação dos filmes.
// janela do quarto em z −1,7 · parede da porta do quarto 2,2 · corredor 2,26 a 7,76 (x −0,95 a 0,95, onze tábuas de 0,5 m) · parede do banheiro 7,82 · fundo do banheiro 10,3.
import type { V3 } from "../../v4/num";
export const Z = { porta: 2.2, c0: 2.26, c1: 7.76, banho: 7.82, fim: 10.3 }, LARG = 0.95, ALT = 2.45;
/** centro da tábua i (1 a 11); o corredor tem onze passos */
export const tabua = (i: number) => Z.c0 + (i - 0.5) * 0.5;
/** o cabide de pé, e as duas trilhas de quem vai de mãos dadas (ele e a Lia) */
export const CABIDE: V3 = [0.62, 0, 6.5], TRILHA = { ele: -0.27, lia: 0.3 };
/** as portas do corredor: vão (meio em x 0), folha, altura do vão, espessura da parede. A folha prende em x −0,45 e abre para fora do corredor */
export const PORTA = { vao: 0.92, folha: 0.9, alto: 2.0, parede: 0.12, dobradica: -0.45 };
/** banheiro: x de −1,3 a 1,0 */
export const BX0 = -1.3, BX1 = 1.0, PIA: V3 = [-0.95, 0, 8.55], BANH: V3 = [0.2, 0, 9.72], TAMPA: V3 = [0.62, 0.3, 9.72], BANCO: V3 = [-0.43, 0, 8.55];
/** meio do vidro do espelho (0,55 × 0,70 m, virado para +x); a cena 10 depende dele */
export const ESPELHO: V3 = [-1.24, 1.42, 8.55];
