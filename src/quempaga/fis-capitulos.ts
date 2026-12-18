// Os capítulos de «O fiscal de graça» (QP1912, 19/12). Quem coordena acrescenta o capítulo aqui quando o montador entrega.
// Enquanto um capítulo não existe, o arquivo dele exporta SHOTS vazio.
import type { Shot } from "./motor";
import { SHOTS as C1 } from "./fis1";
import { SHOTS as C2 } from "./fis2";
import { SHOTS as C3 } from "./fis3";
import { SHOTS as C4 } from "./fis4";
import { SHOTS as C5 } from "./fis5";
import { SHOTS as C6 } from "./fis6";
const CAPS: Shot[][] = [C1, C2, C3, C4, C5, C6];
export default CAPS;
