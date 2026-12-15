// Os capítulos de «A 5x2 e a Gol» (16/12). Quem coordena acrescenta o capítulo aqui quando o montador entrega.
// Enquanto um capítulo não existe, o arquivo dele exporta SHOTS vazio.
import type { Shot } from "./motor";
import { SHOTS as C1 } from "./cinco1";
import { SHOTS as C2 } from "./cinco2";
import { SHOTS as C3 } from "./cinco3";
import { SHOTS as C4 } from "./cinco4";
const CAPS: Shot[][] = [C1, C2, C3, C4];
export default CAPS;
