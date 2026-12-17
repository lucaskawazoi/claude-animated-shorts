// Os capítulos de «A 2ª parcela do 13º» (18/12). Quem coordena acrescenta o capítulo aqui quando o montador entrega.
// Enquanto um capítulo não existe, o arquivo dele exporta SHOTS vazio.
import type { Shot } from "./motor";
import { SHOTS as C1 } from "./dec1";
import { SHOTS as C2 } from "./dec2";
import { SHOTS as C3 } from "./dec3";
import { SHOTS as C4 } from "./dec4";
import { SHOTS as C5 } from "./dec5";
import { SHOTS as C6 } from "./dec6";
const CAPS: Shot[][] = [C1, C2, C3, C4, C5, C6];
export default CAPS;
