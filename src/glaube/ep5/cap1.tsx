// Küster Konrad ep. 5, capítulo 1: ESBOÇO do dono (um plano parado). O montador reescreve este arquivo inteiro.
import type { Shot } from "../../ponzi/motor";
import { abertura, Q } from "./comum";

export const CAP1: Shot[] = [
  { a: Q[0] / 30, b: Q[1] / 30, cam: [[Q[0] / 30, 0, 0, 0, 0]], focus: 10, fade: 0, layers: [...abertura()] },
];
