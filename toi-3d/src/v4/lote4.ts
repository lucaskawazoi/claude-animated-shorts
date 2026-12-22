// Lote 4 · cenas 7, 13, 16 (rua do gigante). Só a sessão do lote mexe aqui.
import { Plano } from "./palco";
import { CENA7A } from "./cena07";
import { CENA7B } from "./cena07b";
import { CENA7C } from "./cena07c";
import { CENA13A } from "./cena13";
import { CENA13B } from "./cena13b";
import { CENA16 } from "./cena16";
export const LOTE4: Plano[] = [...CENA7A, ...CENA7B, ...CENA7C, ...CENA13A, ...CENA13B, ...CENA16];
