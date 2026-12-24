import type { Peca } from "../Bancada";
import { PECAS as banheiro } from "./bancada-banheiro";
import { PECAS as corredor } from "./bancada-corredor";
import { PECAS as escada } from "./bancada-escada";
import { PECAS as porta } from "./bancada-porta";
/** a casa inteira: uma bancada por lugar */
export const PECAS: Peca[] = [...banheiro, ...corredor, ...escada, ...porta];
