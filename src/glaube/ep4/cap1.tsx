// TESTE do quadro 0 (reescreva: capítulo 1, batidas 1–5).
import type { Shot } from "../../ponzi/motor";
import { K, backOut, lin } from "../kit";
import { abertura } from "./comum";

const racha = (t: number) => backOut(lin(t, 3.0, 3.25), 2.2);
const s1: Shot = { a: 0, b: 6, cam: [K(0, [0, 0], 0), K(6, [0, 0], 0.3, 0, "l")], focus: 12, layers: abertura(racha, [[1.0, { expr: "ueberrascht" }]]), hits: [3.0] };
export const CAP1: Shot[] = [s1];
