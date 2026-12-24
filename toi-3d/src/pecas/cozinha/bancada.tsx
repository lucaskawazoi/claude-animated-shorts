import type { Peca } from "../Bancada";
import { PECAS as geladeira } from "./bancada-geladeira";
import { PECAS as mesa } from "./bancada-mesa";
import { PECAS as fogao } from "./bancada-fogao";
import { PECAS as janela } from "./bancada-janela";
import { PECAS as pia } from "./bancada-pia";
import { PECAS as sala } from "./bancada-sala";
export const PECAS: Peca[] = [...geladeira, ...mesa, ...fogao, ...janela, ...pia, ...sala];
