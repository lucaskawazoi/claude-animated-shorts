// Küster Konrad ep. 5, capítulo 6: ESBOÇO do dono (um plano parado). O montador reescreve este arquivo inteiro.
import type { Shot } from "../../ponzi/motor";
import { abertura, Q } from "./comum";

export const CAP6: Shot[] = [
  { a: Q[5] / 30, b: Q[6] / 30, cam: [[Q[5] / 30, 0, 0, 0, 0]], focus: 10, fade: 0, layers: [...abertura()] },
];
