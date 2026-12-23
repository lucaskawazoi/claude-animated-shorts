// Todos os endereços prontos. Lugar novo: crie o arquivo e ponha uma linha aqui.
import { LUGAR as serra } from "./serra"; import { LUGAR as lago } from "./lago"; import { LUGAR as casa } from "./casa"; import { LUGAR as mercado } from "./mercado"; import { LUGAR as avenida } from "./avenida"; import { LUGAR as ponte } from "./ponte"; import { LUGAR as teatro } from "./teatro"; import { LUGAR as escola } from "./escola"; import { LUGAR as praca } from "./praca"; import { LUGAR as passeio } from "./passeio"; import { LUGAR as soltos } from "./soltos";
import type { LugarDef } from "../lugar"; import type { Quem } from "../direcao";
export const LUGARES: LugarDef[] = [serra, lago, casa, mercado, avenida, ponte, teatro, escola, praca, passeio, soltos];
// nome repetido em dois endereços faz a deixa de um roubar a do outro: melhor parar aqui
const visto: Record<string, string> = {}; for (const l of LUGARES) for (const q of Object.keys(l.quem ?? {})) { if (visto[q]) throw new Error(`"${q}" existe em ${visto[q]} e em ${l.nome}: troque um dos dois nomes`); visto[q] = l.nome; }
export const QUEM: Quem = Object.assign({}, ...LUGARES.map((l) => l.quem));
