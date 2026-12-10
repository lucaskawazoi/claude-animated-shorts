// Os capítulos que já existem. Quem coordena acrescenta o capítulo aqui quando o montador entrega (o montador não edita).
// Enquanto um capítulo não existe, o arquivo dele exporta SHOTS vazio (pixN.tsx de partida).
import type { Shot } from "./motor";
import { SHOTS as C1 } from "./pix1";
import { SHOTS as C2 } from "./pix2";
import { SHOTS as C3 } from "./pix3";
import { SHOTS as C4 } from "./pix4";
const CAPS: Shot[][] = [C1, C2, C3, C4];
export default CAPS;
