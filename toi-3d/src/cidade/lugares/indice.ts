// Todos os endereços prontos. Lugar novo: crie o arquivo e ponha uma linha aqui.
import { LUGAR as serra } from "./serra"; import { LUGAR as lago } from "./lago"; import { LUGAR as casa } from "./casa"; import { LUGAR as mercado } from "./mercado"; import { LUGAR as avenida } from "./avenida"; import { LUGAR as ponte } from "./ponte"; import { LUGAR as teatro } from "./teatro"; import { LUGAR as escola } from "./escola"; import { LUGAR as praca } from "./praca"; import { LUGAR as passeio } from "./passeio"; import { LUGAR as soltos } from "./soltos"; import { LUGAR as vida } from "./vida";
import type { LugarDef } from "../lugar"; import type { Quem } from "../direcao";
export const LUGARES: LugarDef[] = [serra, lago, casa, mercado, avenida, ponte, teatro, escola, praca, passeio, soltos, vida];
export const QUEM: Quem = Object.assign({}, ...LUGARES.map((l) => l.quem));
