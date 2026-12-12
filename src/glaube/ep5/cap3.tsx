// Küster Konrad ep. 5, capítulo 3: ESBOÇO do dono (um plano parado). O montador reescreve este arquivo inteiro.
import type { Shot } from "../../ponzi/motor";
import { BGP, nitido } from "../kit";
import { Q } from "./comum";

export const CAP3: Shot[] = [
  { a: Q[2] / 30, b: Q[3] / 30, cam: [[Q[2] / 30, 0, 0, 0, 0]], focus: 10, fade: 0, layers: [...nitido(BGP("sakristei"))] },
];
