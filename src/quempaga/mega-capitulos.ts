// Os capítulos de «A Mega e as bets» (15/12). Quem coordena acrescenta o capítulo aqui quando o montador entrega.
// Enquanto um capítulo não existe, o arquivo dele exporta SHOTS vazio.
import type { Shot } from "./motor";
import { SHOTS as C1 } from "./mega1";
import { SHOTS as C2 } from "./mega2";
import { SHOTS as C3 } from "./mega3";
import { SHOTS as C4 } from "./mega4";
const CAPS: Shot[][] = [C1, C2, C3, C4];
export default CAPS;
