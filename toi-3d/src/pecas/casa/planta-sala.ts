// A PLANTA DA SALA (metros). x −2,4..2,4 · z −1,7..1,7 · pé-direito 2,5. N (z −1,7) = parede da cortina · S (z 1,7) = parede da rua · O (x −2,4) = passagem da cozinha · L (x 2,4) = espelho e cômoda.
// Filmes leem daqui (`tp5/lugar-sala5.tsx` só repassa). Não mude número nenhum: a mão, a gente e as câmeras já estão marcadas.
import type { V3 } from "../../v4/num";
import type { Cam } from "../../v4/palco";
export const SX = 2.4, SZ = 1.7, SH = 2.5, ESP = 0.14;
/** a marca redonda gasta na parede: a testa da Lia, toda noite */
export const MARCA: V3 = [-1.55, 0.77, -SZ];
export const CORT = { x: 1.45, w: 1.06, y0: 0.2, y1: 1.3, z: -SZ + 0.1 }, ESCONDE: V3 = [1.45, 0, -SZ - 0.4];
export const PORTA5 = { x: 0.95, w: 0.94, h: 1.9 }, JAN5 = { x: -1.3, w: 1.15, y0: 0.62, y1: 1.72 };
export const LAMP5: V3 = [0.76, 1.36, -1.36], MESINHA: V3 = [-0.72, 0, -1.3], TAMPO5 = 0.4, POLT: V3 = [0.12, 0, -1.02], TAPETE: V3 = [-0.1, 0, 0.25], CAO: V3 = [-1.5, 0, 0.1];
/** o enquadramento da cortina: 04d, 04h e a 18. Não mexer: é o fim do filme */
export const MESTRE: Cam = { p: [0.0, 1.02, 3.75], l: [0.0, 0.93, -1.7], fov: 25.5 };
/** arco do vão dos casacos: de A0 a A1, altura HA · porta da rua de P0 a P1 · janela de J0 a J1 */
export const A0 = CORT.x - 0.5, A1 = CORT.x + 0.5, HA = 2.02, P0 = PORTA5.x - PORTA5.w / 2, P1 = PORTA5.x + PORTA5.w / 2, J0 = JAN5.x - JAN5.w / 2, J1 = JAN5.x + JAN5.w / 2;
/** passagem da cozinha na parede O: centro e meia largura em z da parede (z do mundo = +0,55 − …) */
export const PASSA = { z: 0.55, w: 0.96, h: 1.92 };
/** topo do lambri */
export const LAMBRI = 0.53;
