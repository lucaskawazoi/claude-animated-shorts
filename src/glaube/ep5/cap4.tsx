// Küster Konrad ep. 5, capítulo 4: ESBOÇO do dono (um plano parado). O montador reescreve este arquivo inteiro.
import type { Shot } from "../../ponzi/motor";
import { BGP, nitido } from "../kit";
import { Q } from "./comum";

export const CAP4: Shot[] = [
  { a: Q[3] / 30, b: Q[4] / 30, cam: [[Q[3] / 30, 0, 0, 0, 0]], focus: 10, fade: 0, layers: [...nitido(BGP("rauheshaus"))] },
];
