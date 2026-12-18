// Os capítulos de «O 13º e o governo» (QP1812 v4, 18/12). Quem coordena acrescenta o capítulo aqui quando o montador entrega.
// Enquanto um capítulo não existe, o arquivo dele exporta SHOTS vazio.
import type { Shot } from "./motor";
import { SHOTS as C1 } from "./trz1";
import { SHOTS as C2 } from "./trz2";
import { SHOTS as C3 } from "./trz3";
import { SHOTS as C4 } from "./trz4";
import { SHOTS as C5 } from "./trz5";
import { SHOTS as C6 } from "./trz6";
import { SHOTS as C7 } from "./trz7";
const CAPS: Shot[][] = [C1, C2, C3, C4, C5, C6, C7];
export default CAPS;
