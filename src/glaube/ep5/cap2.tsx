// Küster Konrad ep. 5, capítulo 2: ESBOÇO do dono (um plano parado). O montador reescreve este arquivo inteiro.
import type { Shot } from "../../ponzi/motor";
import { BGP, nitido } from "../kit";
import { Q } from "./comum";

export const CAP2: Shot[] = [
  { a: Q[1] / 30, b: Q[2] / 30, cam: [[Q[1] / 30, 0, 0, 0, 0]], focus: 10, fade: 0, layers: [...nitido(BGP("taufbuch"))] },
];
