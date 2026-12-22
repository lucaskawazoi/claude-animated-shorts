// Lote 3 · cenas 6, 11, 22, 29 (quartos e patos). Só a sessão do lote mexe aqui.
import { Plano } from "./palco";
import { CENA6A } from "./cena06";
import { CENA6B } from "./cena06b";
import { CENA6C } from "./cena06c";
import { CENA11A } from "./cena11";
import { CENA11B } from "./cena11b";
import { CENA22A } from "./cena22";
import { CENA22B } from "./cena22b";
import { CENA29 } from "./cena29";
export const LOTE3: Plano[] = [...CENA6A, ...CENA6B, ...CENA6C, ...CENA11A, ...CENA11B, ...CENA22A, ...CENA22B, ...CENA29];
