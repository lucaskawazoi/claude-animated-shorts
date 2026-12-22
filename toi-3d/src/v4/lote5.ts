// Lote 5 · cenas 14, 15, 30, 31 (mercado e fecho). Só a sessão do lote mexe aqui.
import { Plano } from "./palco";
import { CENA14 } from "./cena14";
import { CENA15A } from "./cena15";
import { CENA15B } from "./cena15b";
import { CENA30 } from "./cena30";
import { CENA31 } from "./cena31";
export const LOTE5: Plano[] = [...CENA14, ...CENA15A, ...CENA15B, ...CENA30, ...CENA31];
