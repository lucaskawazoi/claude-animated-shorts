// Lote 2 · cenas 5, 19, 20, 21 (cozinha). Só a sessão do lote mexe aqui.
import { Plano } from "./palco";
import { CENA5A } from "./cena05";
import { CENA5B } from "./cena05b";
import { CENA5C } from "./cena05c";
import { CENA19A } from "./cena19"; import { CENA19B } from "./cena19b"; import { CENA20A } from "./cena20";
import { CENA20B } from "./cena20b";
import { CENA21A } from "./cena21";
import { CENA21B } from "./cena21b";
export const LOTE2: Plano[] = [...CENA5A, ...CENA5B, ...CENA5C, ...CENA19A, ...CENA19B, ...CENA20A, ...CENA20B, ...CENA21A, ...CENA21B];
