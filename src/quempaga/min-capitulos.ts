// Os capítulos de «O mínimo de 2027» (17/12). Quem coordena acrescenta o capítulo aqui quando o montador entrega.
// Enquanto um capítulo não existe, o arquivo dele exporta SHOTS vazio.
import type { Shot } from "./motor";
import { SHOTS as C1 } from "./min1";
import { SHOTS as C2 } from "./min2";
import { SHOTS as C3 } from "./min3";
import { SHOTS as C4 } from "./min4";
import { SHOTS as C5 } from "./min5";
const CAPS: Shot[][] = [C1, C2, C3, C4, C5];
export default CAPS;
