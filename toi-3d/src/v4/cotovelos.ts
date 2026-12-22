// Braço que cruza a frente do corpo. O polo padrão do cotovelo (para baixo, para fora e para TRÁS) serve ao braço solto; com a mão na frente da barriga ele enfia o
// cotovelo no tronco e sobra uma mão saindo da roupa («boneco sem braço»). Aqui cada braço que `scripts/mao-atravessa.tsx` acusou ganha um polo que passa por fora.
import { V3 } from "./num";
import { World } from "./atuar";
/** escritos para o braço 1 (x para fora do corpo); o braço 0 usa o espelho */
const ABERTO: V3 = [0.79, -0.51, 0.34], FRENTE: V3 = [0.78, -0.29, 0.55], CRUZADO: V3 = [0.49, 0.14, 0.86], LADO: V3 = [0.8, -0.59, -0.13];
const T: Record<string, [V3 | null, V3 | null]> = {
  "1.1|gui": [LADO, null], "2.2|heroi": [CRUZADO, null], "5.4b|avo-ret": [CRUZADO, CRUZADO],
  "8.5|gil8": [null, ABERTO], "8.6|gil8": [null, ABERTO], "8.7a|gil8": [null, ABERTO],
  "13.2|capitao0": [CRUZADO, CRUZADO], "13.2|fila10": [CRUZADO, CRUZADO], "13.2|fila4": [CRUZADO, CRUZADO], "13.4b|capitao0": [CRUZADO, CRUZADO],
  "13.6b|capitao0": [CRUZADO, CRUZADO], "13.6b|capitao1": [CRUZADO, CRUZADO], "13.6b|capitao2": [CRUZADO, CRUZADO], "13.9b|irmao13": [null, ABERTO],
  "20.8a|dorry": [FRENTE, FRENTE], "20.9|dorry": [FRENTE, FRENTE], "22.13|avo": [null, ABERTO], "24.7b|gil-corrida": [CRUZADO, null], "25.3b|heroi-tunel": [ABERTO, null],
  "25.7|lia-tunel": [null, null], "25.9|lia-tunel": [null, null], "25.10|lia-tunel": [null, null], "25.12|lia-tunel": [null, null], "25.13|lia-tunel": [null, null],
  "26.7b|avo": [ABERTO, ABERTO], "26.10a|avo": [ABERTO, ABERTO], "26.10b|avo": [ABERTO, ABERTO], "28.2|avo": [LADO, LADO], "28.2|bombeiro2": [ABERTO, ABERTO], "28.8|dorry": [null, FRENTE], "28.8|brogy": [FRENTE, null],
};
/** a Lia presa na argola: a mão fica a um palmo do ombro. Braço inteiro dobrava para trás e o ombro virava uma bola solta; mais curto e com o cotovelo para cima e para fora, o braço e a mão ficam de lado para a câmera */
const CURTO: Record<string, Partial<World>> = Object.fromEntries(["25.7", "25.9", "25.10", "25.12", "25.13"].map((k) => [`${k}|lia-tunel`, { al1: 0.78, pl1: [0.7, 0.65, -0.3] as V3 }]));
export const comPolo = (plano: string, id: string, w: World): World => { const r = T[`${plano}|${id}`]; return r ? { ...w, ...(r[0] ? { pl0: [-r[0][0], r[0][1], r[0][2]] as V3 } : {}), ...(r[1] ? { pl1: r[1] } : {}), ...CURTO[`${plano}|${id}`] } : w; };
