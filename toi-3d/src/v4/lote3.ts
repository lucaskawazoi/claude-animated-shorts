// Lote 3 · cenas 6, 11, 22, 29 (quartos e patos). Só a sessão do lote mexe aqui.
import { Plano } from "./palco";
import { CENA6A } from "./cena06";
import { CENA6B } from "./cena06b";
import { CENA6C } from "./cena06c";
export const LOTE3: Plano[] = [...CENA6A, ...CENA6B, ...CENA6C];
